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
  'rpi-rail', 'tracking-tree', 'plan-excerpt', 'review-findings', 'quiz-done',
  'canvas-anatomy', 'canvas-not-connected', 'canvas-plan', 'canvas-decision', 'canvas-research', 'canvas-implement',
  'canvas-review', 'canvas-followup', 'canvas-send', 'canvas-prefs', 'codereview-stages', 'codereview-findings', 'session-log'
];
const VERIFY_STATUSES = ['documented', 'alpha'];
const CANVAS_BLOCK_KEYS = ['type', 'canvas', 'source', 'view', 'role', 'scene', 'parts', 'doIt', 'fallback'];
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

/* Canvas facts (P10-T01) ---------------------------------------------------------------------- */

const canvasKeys = Object.keys(refs.canvases || {});
if (!canvasKeys.length) err('refs.canvases', 'missing canvas fact table');
const hosts = refs.canvasHosts;
if (!hosts) err('refs.canvasHosts', 'missing');
else {
  checkSourceDate('refs.canvasHosts', hosts);
  ['shippedBy', 'preview', 'app', 'cli', 'vscode'].forEach((k) => loc(`refs.canvasHosts.${k}`, hosts[k]));
}
const locList = (where, list, { allowEmpty = false } = {}) => {
  if (!Array.isArray(list) || (!allowEmpty && !list.length)) { err(where, 'expected a non-empty array'); return; }
  list.forEach((it, i) => loc(`${where}[${i}]`, it));
};
canvasKeys.forEach((key) => {
  const c = refs.canvases[key];
  const w = `refs.canvases.${key}`;
  if (!ID_RE.test(key)) err(w, 'key must be lower-kebab-case');
  if (!c || typeof c !== 'object') { err(w, 'expected an object'); return; }
  if (!/^hve-core-[a-z-]+$/.test(c.id || '')) err(w, 'id must look like hve-core-<name>');
  checkSourceDate(w, c);
  if (typeof c.screenshots !== 'boolean') err(w, 'screenshots must be boolean');
  loc(`${w}.name`, c.name, { literalOk: true, markup: false });
  loc(`${w}.purpose`, c.purpose);
  loc(`${w}.opens`, c.opens);
  if (!Array.isArray(c.views) || !c.views.length) err(w, 'views must be a non-empty array');
  else c.views.forEach((v, i) => loc(`${w}.views[${i}].label`, v && v.label, { literalOk: true, markup: false }));
  locList(`${w}.actions`, c.actions);
  locList(`${w}.neverDoes`, c.neverDoes, { allowEmpty: true });
  if (Array.isArray(c.neverDoes) && !c.neverDoes.length) loc(`${w}.neverDoesNote`, c.neverDoesNote);
  locList(`${w}.limits`, c.limits);
  locList(`${w}.notConfirmed`, c.notConfirmed, { allowEmpty: true });
  if (Array.isArray(c.notConfirmed) && c.notConfirmed.length && !/^https:\/\//.test(c.notConfirmedSource || '')) err(w, 'notConfirmedSource must be an https:// URL');
  if (c.sample != null) loc(`${w}.sample`, c.sample);
  if (!c.crossCheck || !isDate(c.crossCheck.verified)) err(`${w}.crossCheck`, 'verified must be YYYY-MM-DD');
  else { loc(`${w}.crossCheck.confirmed`, c.crossCheck.confirmed); loc(`${w}.crossCheck.notChecked`, c.crossCheck.notChecked); }
});

/* Scenes -------------------------------------------------------------------------------------- */

SCENE_IDS.forEach((id) => {
  const sc = scenes[id];
  if (!sc) { err(`scenes.${id}`, 'missing scene'); return; }
  loc(`scenes.${id}.alt`, sc.alt, { literalOk: true, markup: false });
  if (typeof sc.draw !== 'function') err(`scenes.${id}`, 'draw must be a function');
});
Object.keys(scenes).forEach((id) => { if (!SCENE_IDS.includes(id)) warn(`scenes.${id}`, 'scene ID is not in the contract list'); });

/*
 * Marker parity (PC-025): draw every scene with a recording stub helper, once per language. The stub proves that
 * draw() works without a DOM, that every localized caption has both languages, and that the numbered markers a scene
 * draws are exactly the numbers it declares. The canvas block then ties its legend to those numbers.
 */
function recordScene(sc, lang, problems) {
  const mk = (tag, attrs, kids) => ({ tag, attrs: attrs || {}, kids: kids || [], setAttribute(k, v) { this.attrs[k] = v; } });
  const h = {
    el: mk,
    svg: (w, ht, kids) => mk('svg', { viewBox: `0 0 ${w} ${ht}` }, kids),
    text: (x, y, str, cls) => mk('text', { x, y, class: cls }, [str]),
    t: (v) => {
      if (!v || typeof v.en !== 'string' || !v.en.trim() || typeof v.vi !== 'string' || !v.vi.trim()) problems.push('a localized caption needs both en and vi');
      return v ? v[lang] : '';
    }
  };
  const root = sc.draw(h);
  const markers = [];
  const walk = (n) => {
    if (!n || typeof n !== 'object') return;
    if (n.attrs && n.attrs['data-marker'] != null) markers.push(Number(n.attrs['data-marker']));
    (n.kids || []).forEach(walk);
  };
  walk(root);
  return markers;
}
const sceneMarkers = {};
Object.keys(scenes).forEach((id) => {
  const sc = scenes[id];
  if (!sc || typeof sc.draw !== 'function') return;
  const declared = sc.markers == null ? [] : sc.markers;
  if (!Array.isArray(declared) || declared.some((n) => !Number.isInteger(n) || n < 1) || new Set(declared).size !== declared.length) {
    err(`scenes.${id}`, 'markers must be a list of unique positive integers');
    return;
  }
  sceneMarkers[id] = declared;
  ['en', 'vi'].forEach((lang) => {
    const problems = [];
    let drawn;
    try { drawn = recordScene(sc, lang, problems); } catch (e) { err(`scenes.${id}`, `draw failed without a DOM (${lang}): ${e.message}`); return; }
    [...new Set(problems)].forEach((p) => err(`scenes.${id}`, `${p} (${lang})`));
    const a = [...drawn].sort((x, y) => x - y).join(',');
    const b = [...declared].sort((x, y) => x - y).join(',');
    if (a !== b) err(`scenes.${id}`, `drawn markers [${a}] do not match declared markers [${b}] (${lang})`);
  });
});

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
    case 'canvas': {
      ctx.canvas = (ctx.canvas || 0) + 1;
      Object.keys(b).filter((k) => !CANVAS_BLOCK_KEYS.includes(k)).forEach((k) => err(where, `unexpected key ${k} (a canvas panel carries no checks)`));
      if (!refs.canvases || !refs.canvases[b.canvas]) err(where, `canvas must be one of ${Object.keys(refs.canvases || {}).join(', ')}`);
      if (!(refs.items && refs.items[b.source] && refs.items[b.source].value)) err(where, `source ${JSON.stringify(b.source)} does not resolve to a URL in refs.items`);
      loc(`${where}.view`, b.view, { literalOk: true });
      loc(`${where}.role`, b.role);
      const sc = scenes[b.scene];
      if (!sc) { err(where, `unknown scene ${b.scene}`); }
      else if (!Array.isArray(sc.markers) || !sc.markers.length) err(where, `scene ${b.scene} draws no numbered markers`);
      if (!Array.isArray(b.parts) || !b.parts.length) err(where, 'parts required');
      else {
        const ns = b.parts.map((p, i) => {
          if (!p || !Number.isInteger(p.n)) { err(`${where}.parts[${i}]`, 'n must be an integer'); return null; }
          loc(`${where}.parts[${i}].label`, p.label, { literalOk: true });
          loc(`${where}.parts[${i}].text`, p.text);
          return p.n;
        }).filter((n) => n != null);
        if (new Set(ns).size !== ns.length) err(where, 'legend numbers must be unique');
        if (sc && Array.isArray(sc.markers)) {
          const a = [...ns].sort((x, y) => x - y).join(',');
          const m = [...sc.markers].sort((x, y) => x - y).join(',');
          if (a !== m) err(where, `legend numbers [${a}] must match the markers scene ${b.scene} draws [${m}]`);
        }
      }
      if (!Array.isArray(b.doIt) || !b.doIt.length) err(where, 'doIt required');
      else b.doIt.forEach((it, i) => loc(`${where}.doIt[${i}]`, it));
      loc(`${where}.fallback`, b.fallback);
      break;
    }
    case 'byRoute': {
      if (!b.routes || typeof b.routes !== 'object') { err(where, 'routes required'); break; }
      Object.entries(b.routes).forEach(([r, blocks]) => {
        if (!ROUTES.includes(r)) { err(where, `unknown route ${r}`); return; }
        const sub = { checks: 0, canvas: 0 };
        validateBlocks(`${where}.routes.${r}`, blocks, sub);
        ctx.byRoute[r] = (ctx.byRoute[r] || 0) + sub.checks;
        ctx.canvas = (ctx.canvas || 0) + sub.canvas;
      });
      break;
    }
    default:
      err(where, `unknown block type ${JSON.stringify(b.type)}`);
  }
}

function localizedText(node, out = []) {
  if (Array.isArray(node)) node.forEach((n) => localizedText(n, out));
  else if (node && typeof node === 'object') {
    Object.entries(node).forEach(([k, v]) => {
      if ((k === 'en' || k === 'vi') && typeof v === 'string') out.push(v);
      else localizedText(v, out);
    });
  }
  return out;
}

/*
 * Verification labels (PC-024, PC-028). A step that holds a canvas panel must carry one. A step that only mentions
 * canvases gets a warning until P12-T04 assigns the remaining labels and turns this into an error.
 */
function validateVerification(sw, step, ctx) {
  const v = step.verification;
  if (v == null) {
    const mentions = localizedText({ title: step.title, summary: step.summary, why: step.why, blocks: step.blocks }).some((s) => /canvas/i.test(s));
    if (ctx.canvas > 0) err(sw, 'a step with a canvas panel needs a verification label');
    else if (mentions) warn(sw, 'step mentions canvases but has no verification label (P12-T04 makes this an error)');
    return;
  }
  const w = `${sw}.verification`;
  if (typeof v !== 'object') { err(w, 'expected an object'); return; }
  Object.keys(v).filter((k) => !['status', 'note', 'source', 'verified'].includes(k)).forEach((k) => err(w, `unexpected key ${k}`));
  if (!VERIFY_STATUSES.includes(v.status)) err(w, `status must be one of ${VERIFY_STATUSES.join(', ')}`);
  loc(`${w}.note`, v.note);
  if (!(refs.items && refs.items[v.source] && refs.items[v.source].value)) err(w, `source ${JSON.stringify(v.source)} does not resolve to a URL in refs.items`);
  if (!isDate(v.verified)) err(w, 'verified must be YYYY-MM-DD');
  else if ((today - Date.parse(v.verified)) / 86400000 > STALE_DAYS) warn(w, `verified date is older than ${STALE_DAYS} days`);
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
    const ctx = { checks: 0, canvas: 0, byRoute: {} };
    validateBlocks(sw, step.blocks || [], ctx);
    validateVerification(sw, step, ctx);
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
