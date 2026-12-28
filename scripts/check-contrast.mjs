#!/usr/bin/env node
/*
 * Contrast gate for the Cue tokens in assets/cue-tokens.css. Node built-ins only.
 *
 * Resolves the tokens for every theme (light, dark), contrast (standard, high) and accent
 * (indigo, teal, violet, coral, graphite), then checks WCAG 2.x ratios:
 *   text roles on canvas, surface, and well: 4.5:1
 *   accent text on canvas, surface, and well: 4.5:1
 *   on-accent text on the accent fill: 4.5:1
 *   control edge on canvas and surface: 3:1
 * The OS-driven @media (prefers-contrast: more) block is not modeled; it repeats the high values.
 *
 * Usage: node scripts/check-contrast.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = fs.readFileSync(path.join(root, 'assets', 'cue-tokens.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '');

const THEMES = ['light', 'dark'];
const CONTRASTS = ['standard', 'high'];
const ACCENTS = ['indigo', 'teal', 'violet', 'coral', 'graphite'];

/* Top-level rules only; the @media block is skipped. */
const rules = [];
let depth = 0;
let buf = '';
let selector = '';
let skipBlock = false;
for (const ch of css) {
  if (ch === '{') {
    if (depth === 0) { selector = buf.trim(); skipBlock = selector.startsWith('@'); buf = ''; }
    else buf += ch;
    depth += 1;
  } else if (ch === '}') {
    depth -= 1;
    if (depth === 0) {
      if (!skipBlock) rules.push({ selector, body: buf, order: rules.length });
      buf = '';
    } else buf += ch;
  } else buf += ch;
}

function parseSelector(sel) {
  const cond = { theme: null, contrast: null, accent: null, specificity: 1 };
  if (!sel.startsWith(':root')) return null;
  const rest = sel.slice(':root'.length);
  const parts = rest.match(/:not\(\[[^\]]+\]\)|\[[^\]]+\]/g) || [];
  if (parts.join('') !== rest) return null;
  for (const p of parts) {
    const negated = p.startsWith(':not(');
    const m = /\[data-(theme|contrast|accent)="([^"]+)"\]/.exec(p);
    if (!m) return null;
    cond.specificity += 1;
    if (m[1] === 'theme' && negated && m[2] === 'dark') cond.theme = 'light';
    else if (!negated) cond[m[1]] = m[2];
    else return null;
  }
  return cond;
}

const parsed = rules.map((r) => ({ ...r, cond: parseSelector(r.selector) }));
const unknown = parsed.filter((r) => !r.cond).map((r) => r.selector);
if (unknown.length) {
  console.error(`error: unrecognized selector(s) in assets/cue-tokens.css: ${unknown.join(' | ')}`);
  process.exit(1);
}

function resolve(theme, contrast, accent) {
  const matching = parsed
    .filter(({ cond }) => (!cond.theme || cond.theme === theme)
      && (!cond.contrast || cond.contrast === contrast)
      && (!cond.accent || cond.accent === accent))
    .sort((a, b) => a.cond.specificity - b.cond.specificity || a.order - b.order);
  const vars = {};
  for (const r of matching) {
    for (const m of r.body.matchAll(/(--cm-[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  }
  return vars;
}

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
};
const lum = ([r, g, b]) => {
  const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(hexToRgb(a)), lum(hexToRgb(b))].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const BACKGROUNDS = ['canvas', 'surface', 'well'];
const TEXT = ['ink', 'ink-soft', 'muted', 'success', 'warning', 'danger', 'info'];
const failures = [];
let checked = 0;
let min = { text: Infinity, edge: Infinity };

function need(mode, label, fg, bg, floor, kind) {
  if (!/^#[0-9a-fA-F]{3,8}$/.test(fg || '') || !/^#[0-9a-fA-F]{3,8}$/.test(bg || '')) {
    failures.push(`${mode}: ${label} cannot be resolved to a hex color (${fg} on ${bg})`);
    return;
  }
  const r = ratio(fg, bg);
  checked += 1;
  min[kind] = Math.min(min[kind], r);
  if (r < floor) failures.push(`${mode}: ${label} ${r.toFixed(2)}:1 is below ${floor}:1 (${fg} on ${bg})`);
}

for (const theme of THEMES) {
  for (const contrast of CONTRASTS) {
    for (const accent of ACCENTS) {
      const v = resolve(theme, contrast, accent);
      const mode = `${theme}/${contrast}/${accent}`;
      for (const bg of BACKGROUNDS) {
        const bgc = v[`--cm-color-${bg}`];
        TEXT.forEach((t) => need(mode, `${t} on ${bg}`, v[`--cm-color-${t}`], bgc, 4.5, 'text'));
        need(mode, `accent on ${bg}`, v['--cm-accent'], bgc, 4.5, 'text');
      }
      need(mode, 'on-accent on accent-fill', v['--cm-on-accent'], v['--cm-accent-fill'], 4.5, 'text');
      ['canvas', 'surface'].forEach((bg) => need(mode, `control-edge on ${bg}`, v['--cm-color-control-edge'], v[`--cm-color-${bg}`], 3, 'edge'));
    }
  }
}

failures.forEach((f) => console.error(`error: ${f}`));
console.log(
  `checked ${checked} pairs across ${THEMES.length * CONTRASTS.length * ACCENTS.length} modes; ` +
  `lowest text ratio ${min.text.toFixed(2)}:1, lowest control-edge ratio ${min.edge.toFixed(2)}:1; ${failures.length} failures`
);
process.exit(failures.length ? 1 : 0);
