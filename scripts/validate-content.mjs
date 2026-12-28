#!/usr/bin/env node
/*
 * Content validator. Node built-ins only.
 *
 * Loads the content files and the SVG scene registry in a vm context that has no DOM, so any file that
 * touches document, location, or navigator at load time fails. Then checks the content contract:
 * EN/VI parity, IDs, block shapes, tokens, scene and ref references, facilitator fields, and a few
 * static safety rules for the runtime. Exit code is non-zero on any error; warnings do not fail.
 *
 * Usage: node scripts/validate-content.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const ROUTES = ['app', 'cli', 'vscode'];
const GROUPS = ['core', 'hero'];
const CALLOUT_KINDS = ['tip', 'note', 'warning', 'why'];
const CHECK_KINDS = ['requirement', 'verify'];
const OS_KEYS = ['windows', 'mac', 'linux'];
const SCENE_IDS = [
  'hero', 'marketplace-app', 'marketplace-cli', 'marketplace-vscode', 'harness-picker', 'skill-list',
  'rpi-rail', 'tracking-tree', 'plan-excerpt', 'canvas', 'review-findings', 'quiz-done'
];
const RESERVED_IDS = new Set([
  'main', 'top', 'live', 'app', 'progress', 'complete', 'site-header', 'side-nav', 'backdrop', 'skip-link',
  'routes-title', 'progress-title', 'complete-title', 'btn-start', 'btn-continue', 'btn-menu', 'btn-appearance', 'appearance-menu', 'progress-pill'
]);
const ID_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const VI_CHARS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const STALE_DAYS = 90;
const MAX_BYTES = 1024 * 1024;

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

/* index.html: script manifest and static rules ------------------------------------------------ */

const html = read('index.html');
const scripts = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
if (/<script(?![^>]*\ssrc=)[^>]*>/i.test(html)) err('index.html', 'inline <script> is not allowed');
if (/\sstyle\s*=/i.test(html)) err('index.html', 'inline style attributes are not allowed');
if (!/Content-Security-Policy/i.test(html)) err('index.html', 'missing Content-Security-Policy meta tag');
else if (!/script-src 'self'/.test(html)) err('index.html', "CSP must restrict script-src to 'self'");
if (/(?:src|href)="https?:\/\//i.test(html)) err('index.html', 'external src/href is not allowed (no third-party loads)');

scripts.forEach((s) => { if (!exists(s)) err('index.html', `script not found: ${s}`); });
const contentFiles = fs.existsSync(path.join(root, 'content'))
  ? fs.readdirSync(path.join(root, 'content')).filter((f) => f.endsWith('.js')).map((f) => `content/${f}`)
  : [];
contentFiles.forEach((f) => { if (!scripts.includes(f)) err('index.html', `content file not listed: ${f}`); });

/* Static safety rules for runtime code -------------------------------------------------------- */

const FORBIDDEN = [
  [/\.innerHTML\b|\.outerHTML\b|insertAdjacentHTML|document\.write\b/, 'raw HTML insertion'],
  [/\beval\s*\(|new\s+Function\s*\(/, 'dynamic code evaluation'],
  [/setAttribute\(\s*['"]style['"]/, 'inline style attribute (blocked by CSP)'],
  [/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|importScripts/, 'network access']
];
['src/store.js', 'src/render.js', 'src/app.js', 'src/art.js', ...contentFiles].forEach((f) => {
  if (!exists(f)) return;
  const text = read(f);
  FORBIDDEN.forEach(([re, label]) => { if (re.test(text)) err(f, `forbidden pattern: ${label}`); });
});

/* Load in a DOM-less vm context --------------------------------------------------------------- */

const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
const loadable = scripts.filter((s) => s === 'src/store.js' || s === 'src/art.js' || s.startsWith('content/'));
loadable.forEach((s) => {
  if (!exists(s)) return;
  try {
    vm.runInContext(read(s), sandbox, { filename: s, timeout: 5000 });
  } catch (e) {
    err(s, `failed to load without a DOM: ${e.message}`);
  }
});

const HVE = sandbox.HVE || {};
const refs = HVE.refs || {};
const ui = HVE.ui || {};
const scenes = HVE.scenes || {};
const modules = Array.isArray(HVE.modules) ? HVE.modules : [];
if (!Array.isArray(HVE.modules)) err('content', 'window.HVE.modules is missing');

/* Helpers ------------------------------------------------------------------------------------- */

const stats = { strings: 0, modules: 0, steps: 0, checks: 0 };
const allModuleIds = new Set(modules.map((m) => m && m.id));
const allStepIds = new Set();
modules.forEach((m) => (m && m.steps || []).forEach((s) => s && allStepIds.add(s.id)));

function checkTokensAndMarkup(where, text) {
  const braces = text.match(/\{\{[^}]*\}\}/g) || [];
  braces.forEach((tok) => {
    const m = /^\{\{(skill|ref):([A-Za-z0-9_-]+)\}\}$/.exec(tok);
    if (!m) { err(where, `invalid token ${tok}`); return; }
    if (m[1] === 'skill' && !(refs.skills && refs.skills[m[2]])) err(where, `unknown skill token ${tok}`);
    if (m[1] === 'ref') {
      const item = refs.items && refs.items[m[2]];
      if (!item) err(where, `unknown ref token ${tok}`);
      else if (item.byOs) err(where, `ref ${m[2]} has per-OS values and cannot be used inline`);
    }
  });
  if (/\{\{/.test(text.replace(/\{\{[^}]*\}\}/g, ''))) err(where, 'unbalanced {{ in text');
  [...text.matchAll(/\[([^\]]*)\]\(([^)]*)\)/g)].forEach((m) => {
    const target = m[2];
    if (/^https:\/\/[^\s)]+$/.test(target)) return;
    if (/^#[A-Za-z0-9_-]+$/.test(target)) {
      const id = target.slice(1);
      if (!allModuleIds.has(id) && !allStepIds.has(id) && !RESERVED_IDS.has(id)) err(where, `internal link target not found: ${target}`);
      return;
    }
    err(where, `link must be https:// or an internal #anchor: ${target}`);
  });
  const bold = (text.match(/\*\*/g) || []).length;
  if (bold % 2) err(where, 'unbalanced ** in text');
  const ticks = (text.replace(/```/g, '').match(/`/g) || []).length;
  if (ticks % 2) err(where, 'unbalanced backtick in text');
}

function stripTokensForParity(s) {
  return s.replace(/\{\{[^}]*\}\}/g, '').replace(/`[^`]*`/g, '').replace(/\[[^\]]*\]\([^)]*\)/g, '').trim();
}

function loc(where, v, opts = {}) {
  const { literalOk = false, markup = true } = opts;
  if (!v || typeof v !== 'object' || Array.isArray(v)) { err(where, 'expected { en, vi }'); return; }
  const extra = Object.keys(v).filter((k) => k !== 'en' && k !== 'vi');
  if (extra.length) err(where, `unexpected keys: ${extra.join(', ')}`);
  ['en', 'vi'].forEach((lang) => {
    if (typeof v[lang] !== 'string' || !v[lang].trim()) { err(where, `missing or empty "${lang}"`); return; }
    stats.strings += 1;
    if (markup) checkTokensAndMarkup(`${where}.${lang}`, v[lang]);
  });
  if (typeof v.en === 'string' && typeof v.vi === 'string') {
    const en = stripTokensForParity(v.en);
    const vi = stripTokensForParity(v.vi);
    if (!literalOk && en && en.length > 12 && /\s/.test(en) && en.toLowerCase() === vi.toLowerCase()) {
      warn(where, 'vi equals en (probably untranslated)');
    }
    const words = vi.split(/\s+/).filter(Boolean).length;
    if (!literalOk && words >= 6 && !VI_CHARS.test(vi)) warn(where, 'vi has no Vietnamese diacritics (probably English)');
    if (!literalOk && VI_CHARS.test(en)) warn(where, 'en contains Vietnamese characters (swapped?)');
  }
}

function isDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)); }

/* UI strings ---------------------------------------------------------------------------------- */

Object.keys(ui).forEach((k) => loc(`ui.${k}`, ui[k], { literalOk: true, markup: false }));
if (!Object.keys(ui).length) err('content/ui.js', 'window.HVE.ui is empty');

/* Refs ---------------------------------------------------------------------------------------- */

if (!refs.meta) err('refs', 'missing meta');
else {
  if (!isDate(refs.meta.verified)) err('refs.meta.verified', 'expected YYYY-MM-DD');
  if (!refs.meta.hve) err('refs.meta.hve', 'missing');
  loc('refs.meta.scope', refs.meta.scope, { literalOk: true, markup: false });
}
ROUTES.forEach((r) => {
  const tpl = refs.prefix && refs.prefix[r];
  if (typeof tpl !== 'string' || !tpl.includes('{skill}')) err(`refs.prefix.${r}`, 'expected a template containing {skill}');
});
const today = Date.now();
function checkSourceDate(where, e) {
  if (!e || typeof e !== 'object') { err(where, 'expected an object'); return; }
  if (typeof e.source !== 'string' || !/^https:\/\//.test(e.source)) err(where, 'source must be an https:// URL');
  if (!isDate(e.verified)) err(where, 'verified must be YYYY-MM-DD');
  else if ((today - Date.parse(e.verified)) / 86400000 > STALE_DAYS) warn(where, `verified date is older than ${STALE_DAYS} days`);
}
Object.entries(refs.skills || {}).forEach(([name, e]) => {
  if (!ID_RE.test(name)) err(`refs.skills.${name}`, 'skill name must be lower-kebab-case');
  checkSourceDate(`refs.skills.${name}`, e);
});
Object.entries(refs.items || {}).forEach(([key, e]) => {
  const where = `refs.items.${key}`;
  const forms = ['value', 'byRoute', 'byOs'].filter((f) => e && e[f] != null);
  if (forms.length !== 1) err(where, 'exactly one of value, byRoute, byOs is required');
  if (e && e.byRoute) Object.keys(e.byRoute).forEach((r) => { if (!ROUTES.includes(r)) err(where, `unknown route ${r}`); });
  if (e && e.byOs) Object.keys(e.byOs).forEach((o) => { if (!OS_KEYS.includes(o)) err(where, `unknown OS ${o}`); });
  checkSourceDate(where, e);
});

/* Scenes -------------------------------------------------------------------------------------- */

SCENE_IDS.forEach((id) => {
  const sc = scenes[id];
  if (!sc) { err(`scenes.${id}`, 'missing scene'); return; }
  loc(`scenes.${id}.alt`, sc.alt, { literalOk: true, markup: false });
  if (typeof sc.draw !== 'function') err(`scenes.${id}`, 'draw must be a function');
});
Object.keys(scenes).forEach((id) => { if (!SCENE_IDS.includes(id)) warn(`scenes.${id}`, 'scene ID is not in the contract list'); });

/* Modules, steps, blocks ---------------------------------------------------------------------- */

const seenModules = new Set();
const seenSteps = new Set();
const seenChecks = new Set();

function validateBlocks(where, blocks, ctx) {
  if (!Array.isArray(blocks)) { err(where, 'blocks must be an array'); return; }
  blocks.forEach((b, i) => validateBlock(`${where}.blocks[${i}]`, b, ctx));
}

function validateBlock(where, b, ctx) {
  if (!b || typeof b !== 'object') { err(where, 'block must be an object'); return; }
  switch (b.type) {
    case 'text': loc(`${where}.text`, b.text); break;
    case 'list':
    case 'steps':
      if (!Array.isArray(b.items) || !b.items.length) err(where, 'items required');
      else b.items.forEach((it, i) => loc(`${where}.items[${i}]`, it));
      break;
    case 'prompt':
      if (b.label) loc(`${where}.label`, b.label);
      loc(`${where}.text`, b.text);
      break;
    case 'command': {
      if (b.label) loc(`${where}.label`, b.label);
      const forms = ['value', 'ref', 'byOs'].filter((f) => b[f] != null);
      if (forms.length !== 1) err(where, 'exactly one of value, ref, byOs is required');
      if (b.ref != null && !(refs.items && refs.items[b.ref])) err(where, `unknown ref ${b.ref}`);
      if (b.ref != null && refs.items && refs.items[b.ref] && refs.items[b.ref].byOs) err(where, 'ref with byOs cannot be used in a command block; use byOs');
      if (b.value != null) checkTokensAndMarkup(`${where}.value`, String(b.value));
      if (b.byOs) {
        Object.entries(b.byOs).forEach(([o, v]) => {
          if (!OS_KEYS.includes(o)) err(where, `unknown OS ${o}`);
          else if (typeof v !== 'string' || !v.trim()) err(where, `empty command for ${o}`);
          else checkTokensAndMarkup(`${where}.byOs.${o}`, v);
        });
      }
      break;
    }
    case 'code':
      if (b.label) loc(`${where}.label`, b.label);
      if (typeof b.value !== 'string' || !b.value.trim()) err(where, 'value required');
      break;
    case 'callout':
      if (!CALLOUT_KINDS.includes(b.kind)) err(where, `kind must be one of ${CALLOUT_KINDS.join(', ')}`);
      if (b.title) loc(`${where}.title`, b.title, { markup: false });
      loc(`${where}.text`, b.text);
      break;
    case 'expect':
      loc(`${where}.text`, b.text);
      if (b.scene != null && !scenes[b.scene]) err(where, `unknown scene ${b.scene}`);
      break;
    case 'check':
      stats.checks += 1;
      if (!ID_RE.test(String(b.id))) err(where, 'check id must be lower-kebab-case');
      else if (seenChecks.has(b.id)) err(where, `duplicate check id ${b.id}`);
      else seenChecks.add(b.id);
      if (!CHECK_KINDS.includes(b.kind)) err(where, `kind must be one of ${CHECK_KINDS.join(', ')}`);
      loc(`${where}.label`, b.label);
      ctx.checks += 1;
      break;
    case 'links':
      if (!Array.isArray(b.items) || !b.items.length) err(where, 'items required');
      else b.items.forEach((it, i) => {
        loc(`${where}.items[${i}].label`, it.label, { literalOk: true, markup: false });
        if (!/^https:\/\/[^\s]+$/.test(it.url || '')) err(`${where}.items[${i}]`, 'url must be https://');
      });
      break;
    case 'table': {
      if (b.label) loc(`${where}.label`, b.label, { markup: false });
      if (!Array.isArray(b.head) || !b.head.length) { err(where, 'head required'); break; }
      b.head.forEach((c, i) => loc(`${where}.head[${i}]`, c, { literalOk: true }));
      (b.rows || []).forEach((row, ri) => {
        if (!Array.isArray(row) || row.length !== b.head.length) err(`${where}.rows[${ri}]`, 'row length must match head');
        else row.forEach((c, ci) => loc(`${where}.rows[${ri}][${ci}]`, c, { literalOk: true }));
      });
      break;
    }
    case 'byRoute': {
      if (!b.routes || typeof b.routes !== 'object') { err(where, 'routes required'); break; }
      Object.entries(b.routes).forEach(([r, blocks]) => {
        if (!ROUTES.includes(r)) { err(where, `unknown route ${r}`); return; }
        const sub = { checks: 0 };
        validateBlocks(`${where}.routes.${r}`, blocks, sub);
        ctx.byRoute[r] = (ctx.byRoute[r] || 0) + sub.checks;
      });
      break;
    }
    default:
      err(where, `unknown block type ${JSON.stringify(b.type)}`);
  }
}

modules.forEach((mod, mi) => {
  const mw = `modules[${mi}]`;
  if (!mod || typeof mod !== 'object') { err(mw, 'module must be an object'); return; }
  stats.modules += 1;
  const label = `${mw}(${mod.id})`;
  if (!ID_RE.test(String(mod.id))) err(label, 'id must be lower-kebab-case');
  else if (seenModules.has(mod.id) || RESERVED_IDS.has(mod.id)) err(label, `duplicate or reserved id ${mod.id}`);
  else seenModules.add(mod.id);
  if (!GROUPS.includes(mod.group)) err(label, `group must be one of ${GROUPS.join(', ')}`);
  if (mod.optional != null && typeof mod.optional !== 'boolean') err(label, 'optional must be boolean');
  loc(`${label}.title`, mod.title);
  loc(`${label}.summary`, mod.summary);

  const f = mod.facilitator;
  if (!f) err(label, 'facilitator is required');
  else {
    if (typeof f.minutes !== 'number' || !(f.minutes > 0)) err(`${label}.facilitator.minutes`, 'positive number required');
    ['talkingPoints', 'checkpoints'].forEach((k) => {
      if (!Array.isArray(f[k]) || !f[k].length) err(`${label}.facilitator.${k}`, 'at least one item required');
      else f[k].forEach((it, i) => loc(`${label}.facilitator.${k}[${i}]`, it));
    });
  }

  if (!Array.isArray(mod.steps)) { err(label, 'steps must be an array'); return; }
  mod.steps.forEach((step, si) => {
    const sw = `${label}.steps[${si}](${step && step.id})`;
    if (!step || typeof step !== 'object') { err(sw, 'step must be an object'); return; }
    stats.steps += 1;
    if (!ID_RE.test(String(step.id))) err(sw, 'id must be lower-kebab-case');
    else if (seenSteps.has(step.id)) err(sw, `duplicate step id ${step.id}`);
    else seenSteps.add(step.id);
    if (RESERVED_IDS.has(step.id) || allModuleIds.has(step.id)) err(sw, `id ${step.id} collides with a module or reserved element id`);
    if (step.optional != null && typeof step.optional !== 'boolean') err(sw, 'optional must be boolean');
    loc(`${sw}.title`, step.title);
    if (step.summary) loc(`${sw}.summary`, step.summary);
    if (step.why) loc(`${sw}.why`, step.why);
    let routes = ROUTES;
    if (step.routes != null) {
      if (!Array.isArray(step.routes) || !step.routes.length || step.routes.some((r) => !ROUTES.includes(r))) err(sw, 'routes must be a non-empty subset of app, cli, vscode');
      else routes = step.routes;
    }
    const ctx = { checks: 0, byRoute: {} };
    validateBlocks(sw, step.blocks || [], ctx);
    routes.forEach((r) => {
      const n = ctx.checks + (ctx.byRoute[r] || 0);
      if (n < 1) err(sw, `no check is visible on route "${r}" (every step needs at least one check per route it appears on)`);
    });
  });
});

if (modules.length) {
  if (modules[0].id !== 'start') warn('modules', 'first module is expected to be "start" (M0)');
  let sawHero = false;
  modules.forEach((m, i) => {
    if (m.group === 'hero') sawHero = true;
    else if (sawHero && i > 0) err(`modules[${i}](${m.id})`, 'core module appears after a hero module');
  });
}

/* Size budget (NFR-008) ----------------------------------------------------------------------- */

let bytes = 0;
const stylesheets = [...html.matchAll(/<link\s+[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
stylesheets.forEach((s) => { if (!exists(s)) err('index.html', `stylesheet not found: ${s}`); });
if (!stylesheets.includes('assets/cue-tokens.css')) err('index.html', 'assets/cue-tokens.css must be linked before styles.css');
else if (stylesheets.indexOf('assets/cue-tokens.css') > stylesheets.indexOf('styles.css')) err('index.html', 'assets/cue-tokens.css must load before styles.css');
['index.html', ...stylesheets, ...scripts].forEach((f) => { if (exists(f)) bytes += fs.statSync(path.join(root, f)).size; });
if (bytes > MAX_BYTES) err('size', `HTML, CSS, and JS total ${bytes} bytes exceeds ${MAX_BYTES}`);

/* Styles use Cue tokens only: no literal colors outside the token file ------------------------ */

if (exists('styles.css')) {
  const css = read('styles.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const literal = css.match(/[:,(\s]#[0-9a-fA-F]{3,8}\b(?![-\w])|\b(?:rgba?|hsla?)\(/);
  if (literal) err('styles.css', `literal color "${literal[0].trim()}" found; use var(--cm-*) tokens or the private aliases`);
}

/* Report -------------------------------------------------------------------------------------- */

warnings.forEach((w) => console.warn(`warning: ${w}`));
errors.forEach((e) => console.error(`error: ${e}`));
console.log(
  `validated ${stats.modules} modules, ${stats.steps} steps, ${stats.checks} checks, ${stats.strings} localized strings; ` +
  `${bytes} bytes of HTML, CSS, and JS; ${warnings.length} warnings, ${errors.length} errors`
);
process.exit(errors.length ? 1 : 0);
