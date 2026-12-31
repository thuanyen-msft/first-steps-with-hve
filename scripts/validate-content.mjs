#!/usr/bin/env node
/*
 * Content validator. Node built-ins only.
 *
 * Loads the content files and the SVG scene registry in a vm context that has no DOM, so any file that
 * touches document, location, or navigator at load time fails. Then checks the content contract:
 * Workshop language parity, IDs, block shapes, tokens, scene and ref references, facilitator fields, and a few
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
  'rpi-rail', 'tracking-tree', 'plan-excerpt', 'review-findings', 'partner-hero',
  'canvas-anatomy', 'canvas-not-connected', 'canvas-plan', 'canvas-decision', 'canvas-research', 'canvas-implement',
  'canvas-review', 'canvas-followup', 'canvas-send', 'canvas-prefs', 'codereview-stages', 'codereview-findings', 'session-log',
  'role-stage-map'
];
const VERIFY_STATUSES = ['documented', 'alpha'];
const CANVAS_BLOCK_KEYS = ['type', 'canvas', 'sample', 'source', 'view', 'role', 'scene', 'parts', 'doIt', 'fallback'];
const ROLE_BLOCK_KEYS = ['type', 'role', 'source', 'who', 'view', 'responsibilities', 'handoffs', 'practice'];
const ROLE_VIEW_KEYS = ['summary', 'stages', 'skills', 'canvases'];
const ROLE_CANVASES = ['rpi-workflow', 'code-review'];
const ROLE_CARD_WORDS = 150;
const RESERVED_IDS = new Set([
  'main', 'top', 'live', 'app', 'progress', 'complete', 'site-header', 'side-nav', 'backdrop', 'skip-link', 'workshop-title',
  'routes-title', 'progress-title', 'complete-title', 'btn-start', 'btn-continue', 'btn-menu', 'btn-appearance', 'appearance-menu', 'progress-pill',
  'roadmap', 'roadmap-title', 'btn-help', 'btn-jump', 'btn-help-drawer', 'btn-jump-drawer',
  'help-dialog', 'help-title', 'help-panel', 'jump-dialog', 'jump-title', 'jump-input', 'jump-list', 'jump-status'
]);
// P12 contract: until every module carries the new fields and labels, gaps are warnings. strictP12 makes them errors.
const strictP12 = true;
const gap = (where, msg) => (strictP12 ? err(where, msg) : warn(where, msg));
const ID_RE = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const VI_CHARS = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const STALE_DAYS = 90;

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

/*
 * Blanks comments and the bodies of regular-expression literals (line breaks stay), so a word that only appears in a
 * comment or in pattern text does not trigger a rule. String contents stay: the setAttribute rules need them.
 */
function stripNonCode(src) {
  const blank = (s) => s.replace(/[^\n]/g, ' ');
  const REGEX_AFTER = /(?:^|[(,=:[!&|?{};+\-*%<>~^])\s*$/;
  const REGEX_KEYWORD = /(?:^|[^\w$.])(?:return|typeof|case|in|of|delete|void|throw|new|else|do)\s*$/;
  let out = '';
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    const d = src[i + 1];
    if (c === '/' && d === '/') {
      const j = src.indexOf('\n', i);
      const e = j < 0 ? src.length : j;
      out += blank(src.slice(i, e));
      i = e;
      continue;
    }
    if (c === '/' && d === '*') {
      const j = src.indexOf('*/', i + 2);
      const e = j < 0 ? src.length : j + 2;
      out += blank(src.slice(i, e));
      i = e;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < src.length && src[j] !== c) { if (src[j] === '\\') j += 1; j += 1; }
      out += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (c === '/') {
      const tail = out.slice(-40);
      if (REGEX_AFTER.test(tail) || REGEX_KEYWORD.test(tail)) {
        let j = i + 1;
        let inClass = false;
        while (j < src.length && src[j] !== '\n') {
          if (src[j] === '\\') { j += 2; continue; }
          if (src[j] === '[') inClass = true;
          else if (src[j] === ']') inClass = false;
          else if (src[j] === '/' && !inClass) break;
          j += 1;
        }
        if (src[j] === '/') { out += `/${blank(src.slice(i + 1, j))}/`; i = j + 1; continue; }
      }
    }
    out += c;
    i += 1;
  }
  return out;
}

const BRACKET = (names) => new RegExp(`[\\w\\])]\\[\\s*['"\`](?:${names})['"\`]\\s*\\]`);
const FORBIDDEN = [
  [/\.innerHTML\b|\.outerHTML\b|insertAdjacentHTML|document\.write(?:ln)?\b/, 'raw HTML insertion'],
  [BRACKET('innerHTML|outerHTML|insertAdjacentHTML|write|writeln'), 'raw HTML insertion through bracket access'],
  [/\beval\s*\(|new\s+Function\s*\(/, 'dynamic code evaluation'],
  [BRACKET('eval|Function'), 'dynamic code evaluation through bracket access'],
  [/setAttribute\(\s*['"`]style['"`]/, 'inline style attribute (blocked by CSP)'],
  [/setAttribute\(\s*['"`]on[a-z]/i, 'inline event handler attribute (blocked by CSP)'],
  [/\bsrcdoc\b|javascript:/i, 'script-bearing URL or frame content'],
  [/\bfetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|importScripts/, 'network access'],
  [BRACKET('fetch|XMLHttpRequest|sendBeacon|WebSocket|importScripts'), 'network access through bracket access']
];
function findForbidden(text) {
  const code = stripNonCode(text);
  return FORBIDDEN.filter(([re]) => re.test(code)).map(([, label]) => label);
}
['src/store.js', 'src/render.js', 'src/aids.js', 'src/app.js', 'src/art.js', ...contentFiles].forEach((f) => {
  if (!exists(f)) return;
  findForbidden(read(f)).forEach((label) => err(f, `forbidden pattern: ${label}`));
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
const languages = Object.keys(HVE.languages || {});
if (!languages.includes('en') || languages.some((code) =>
  !/^[a-z]{2}$/.test(code) || typeof HVE.languages[code] !== 'string' || !HVE.languages[code].trim())) {
  err('languages', 'expected language codes with native names and an English fallback');
}
if (!Array.isArray(HVE.modules)) err('content', 'window.HVE.modules is missing');
if (HVE.workshops?.first?.modules !== HVE.modules) err('workshops.first', 'must use HVE.modules');

// IDs persist across workshops, but only one workshop and route are in the DOM at a time.
const workshops = ['first', 'partner'].map((name) => {
  const w = HVE.workshops?.[name] || {};
  const label = `workshops.${name}`;
  const langs = Array.isArray(w.langs) ? w.langs : [];
  if (!langs.includes('en') || new Set(langs).size !== langs.length || langs.some((code) => !languages.includes(code))) {
    err(label, 'expected distinct registered languages including English');
  }
  const modules = Array.isArray(w.modules) ? w.modules : [];
  if (!modules.length) err(label, 'expected a non-empty module list');
  if (!SCENE_IDS.includes(w.hero) || !scenes[w.hero]) err(label, `unknown hero scene ${w.hero}`);
  if (name === 'first' && w.route != null) err(label, 'First Steps must allow route selection');
  if (name === 'partner' && w.route !== 'vscode') err(label, 'partner route must be vscode');
  const routes = w.route ? [w.route] : ROUTES;
  const targets = new Map();
  for (const mod of modules) {
    if (!Array.isArray(mod?.steps)) continue;
    const visible = new Set();
    for (const step of mod.steps) {
      if (!step) continue;
      const allowed = routes.filter((r) => !Array.isArray(step.routes) || step.routes.includes(r));
      targets.set(step.id, { kind: 'step', routes: allowed });
      allowed.forEach((r) => visible.add(r));
    }
    targets.set(mod.id, { kind: 'module', routes: [...visible] });
  }
  return { name, label, langs, modules, routes, targets, hero: w.hero, ui: w.ui, stuck: name === 'first' ? HVE.help?.stuck : w.stuck };
});

/* Helpers ------------------------------------------------------------------------------------- */

const stats = { strings: 0, modules: 0, steps: 0, checks: 0 };
const allModuleIds = new Set(workshops.flatMap((w) => w.modules.map((m) => m?.id)));
const contentIds = new Set(workshops.flatMap((w) => [...w.targets.keys()]));
let activeWorkshop;
let viewRoutes = ROUTES;

function checkTarget(where, id, stepOnly = false) {
  if (!stepOnly && RESERVED_IDS.has(id) && !(id === 'routes-title' && activeWorkshop?.name === 'partner')) return;
  const target = activeWorkshop?.targets.get(id);
  if (!target || (stepOnly && target.kind !== 'step')) {
    err(where, stepOnly ? `step ${JSON.stringify(id)} does not exist in this workshop` : `internal link target not found in this workshop: #${id}`);
    return;
  }
  const missing = viewRoutes.filter((r) => !target.routes.includes(r));
  if (missing.length) err(where, `link #${id} points to a ${target.kind} shown only on ${target.routes.join(', ')}, but this text is also shown on ${missing.join(', ')}`);
}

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
      checkTarget(where, target.slice(1));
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

/*
 * Vietnamese terminology lint (warnings only). Every rule comes from the README "Vietnamese terminology" section:
 * the terms it says to keep in English, its English-to-Vietnamese table, and "address the reader as bạn".
 * A rule flags a translated form of a kept term, or a variant of a table term. It never flags a table term that is
 * glossed in brackets, such as "tracking files (tệp theo dõi)". Single English words such as plan, step, finding
 * and decision are not linted: they are also literal phase names and file headings.
 */
const W = (alt) => new RegExp(`(?<![\\p{L}])(?:${alt})(?![\\p{L}])`, 'iu');
const VI_TERM_RULES = [
  [W('quý vị|quý khách|anh chị|anh/chị'), 'address the reader as "bạn"'],
  [W('tiện ích bổ sung|phần bổ trợ|trình cắm'), 'keep "plugin" in English'],
  [W('kỹ năng|kĩ năng'), 'keep "skill" in English'],
  [W('chợ ứng dụng|cửa hàng ứng dụng|chợ plugin'), 'keep "marketplace" in English'],
  [W('khung vẽ|tấm vải|bảng vẽ'), 'keep "canvas" in English'],
  [W('lời nhắc|dấu nhắc'), 'keep "prompt" in English'],
  [W('kho lưu trữ|kho mã|kho chứa'), 'keep "repository" in English'],
  [W('cam kết mã|lần cam kết'), 'keep "commit" in English'],
  [W('đầu cuối|cửa sổ dòng lệnh'), 'keep "terminal" in English'],
  [W('tác nhân phụ|agent con|trợ lý phụ'), 'keep "subagent" in English'],
  [W('dấu kiểm|dấu check|check ?mark|tích chọn|dấu chọn'), 'use "dấu tích" for "check mark"'],
  [W('acceptance checklist|danh sách kiểm tra nghiệm thu|checklist nghiệm thu'), 'use "danh sách nghiệm thu" for "acceptance checklist"'],
  [W('fresh context|bối cảnh mới|ngữ cảnh sạch'), 'use "ngữ cảnh mới" for "fresh context"'],
  [W('tập tin theo dõi|file theo dõi|tracking files?(?! \\(tệp theo dõi\\))'), 'use "tệp theo dõi" for "tracking files"'],
  [W('tập tin'), 'use "tệp", as the README table does, not "tập tin"'],
  [W('practice folder|folder thực hành|thư mục luyện tập'), 'use "thư mục thực hành" for "practice folder"'],
  [W('expected result|kết quả kỳ vọng|kết quả mong muốn'), 'use "kết quả mong đợi" for "expected result"'],
  [W('troubleshooting|khắc phục sự cố'), 'use "xử lý sự cố" for "troubleshooting"']
];
function lintVi(where, vi) {
  const text = vi.replace(/\{\{[^}]*\}\}/g, ' ').replace(/`[^`]*`/g, ' ').replace(/\]\([^)]*\)/g, ']');
  VI_TERM_RULES.forEach(([re, msg]) => { const m = re.exec(text); if (m) warn(where, `terminology: ${msg} (found "${m[0]}")`); });
}

// Word order may change, but substitutions, route commands and links must survive translation.
function references(text) {
  return (text.match(/\{\{[^}]+\}\}|\{\w+\}|\]\([^)]+\)/g) || []).sort().join(' ');
}

function invocationOptions(text) {
  const command = /^\s*\{\{skill:[A-Za-z0-9_-]+\}\}(?:\s+|$)/.exec(text);
  if (!command) return null;
  const options = [];
  let rest = text.slice(command[0].length);
  let match;
  while ((match = /^([A-Za-z][A-Za-z0-9_-]*=[^\s]+)(?:\s+|$)/.exec(rest))) {
    options.push(match[1]);
    rest = rest.slice(match[0].length);
  }
  return options.sort();
}

function validateInvocationOptions(where, value) {
  if (typeof value?.en !== 'string') return;
  const english = invocationOptions(value.en);
  if (english === null) return;
  (activeWorkshop?.langs || languages).filter((lang) => lang !== 'en').forEach((lang) => {
    if (typeof value[lang] !== 'string') return;
    const translated = invocationOptions(value[lang]);
    if (translated === null || translated.join('\n') !== english.join('\n')) {
      err(`${where}.${lang}`, 'skill invocation options must match English');
    }
  });
}

function validatePromptSource(where, value, langs) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    err(where, 'expected a localized prompt source');
    return;
  }
  langs.forEach((lang) => {
    if (typeof value[lang] !== 'string' || !value[lang].trim()) {
      err(where, `missing or empty "${lang}"`);
    }
  });
}

function validatePromptSourceList(where, value, langs) {
  if (!Array.isArray(value) || !value.length) {
    err(where, 'expected a non-empty list of localized prompt sources');
    return;
  }
  value.forEach((item, i) => validatePromptSource(`${where}[${i}]`, item, langs));
}

const firstWorkshopLanguages = workshops.find((workshop) => workshop.name === 'first')?.langs;
const firstLanguages = firstWorkshopLanguages?.length ? firstWorkshopLanguages : languages;
const assistant = HVE.spec?.assistant;
if (!assistant) err('refs.spec.assistant', 'missing localized prompt sources');
else {
  validatePromptSource('refs.spec.assistant.brief', assistant.brief, firstLanguages);
  validatePromptSourceList('refs.spec.assistant.requirements', assistant.requirements, firstLanguages);
  validatePromptSource('refs.spec.assistant.acceptance', assistant.acceptance, firstLanguages);
  const roomChange = assistant.roomChange;
  if (!roomChange) err('refs.spec.assistant.roomChange', 'missing localized prompt sources');
  else {
    validatePromptSource('refs.spec.assistant.roomChange.summary', roomChange.summary, firstLanguages);
    validatePromptSourceList('refs.spec.assistant.roomChange.requirements', roomChange.requirements, firstLanguages);
    validatePromptSource('refs.spec.assistant.roomChange.acceptance', roomChange.acceptance, firstLanguages);
  }
}

function loc(where, v, opts = {}) {
  const { literalOk = false, markup = true, langs = activeWorkshop?.langs || languages } = opts;
  if (!v || typeof v !== 'object' || Array.isArray(v)) { err(where, `expected { ${langs.join(', ')} }`); return; }
  const extra = Object.keys(v).filter((k) => !languages.includes(k));
  if (extra.length) err(where, `unexpected keys: ${extra.join(', ')}`);
  langs.forEach((lang) => {
    if (typeof v[lang] !== 'string' || !v[lang].trim()) { err(where, `missing or empty "${lang}"`); return; }
    stats.strings += 1;
    if (markup) checkTokensAndMarkup(`${where}.${lang}`, v[lang]);
    if (lang !== 'en' && typeof v.en === 'string' && references(v[lang]) !== references(v.en)) {
      err(`${where}.${lang}`, 'placeholders, tokens and link targets must match English');
    }
  });
  if (typeof v.vi === 'string') lintVi(`${where}.vi`, v.vi);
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
  if (!literalOk && where.endsWith('.summary') && typeof v.en === 'string') {
    const en = stripTokensForParity(v.en);
    langs.filter((lang) => lang !== 'en' && lang !== 'vi').forEach((lang) => {
      if (typeof v[lang] !== 'string') return;
      const translated = stripTokensForParity(v[lang]);
      if (en && en.length > 12 && /\s/.test(en) && en.toLowerCase() === translated.toLowerCase()) {
        warn(`${where}.${lang}`, `${lang} equals en (probably untranslated)`);
      }
    });
  }
}

function isDate(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)); }

/* UI strings ---------------------------------------------------------------------------------- */

Object.keys(ui).forEach((k) => loc(`ui.${k}`, ui[k], { literalOk: true, markup: false }));
if (!Object.keys(ui).length) err('content/ui.js', 'window.HVE.ui is empty');
for (const w of workshops) {
  if (!ui[w.name]) err('ui', `missing workshop name ${w.name}`);
  if (!w.ui || typeof w.ui !== 'object' || Array.isArray(w.ui)) {
    err(w.label, 'expected UI overrides object');
    continue;
  }
  for (const [key, value] of Object.entries(w.ui)) {
    if (!Object.hasOwn(ui, key)) err(w.label, `unknown UI override ${key}`);
    loc(`${w.label}.ui.${key}`, value, { markup: false, langs: w.langs });
  }
  if (w.name === 'partner') {
    for (const key of ['pageTitle', 'heroLead', 'agendaIntro', 'completeTitle', 'resetConfirm']) {
      if (!w.ui[key]) err(w.label, `missing UI override ${key}`);
    }
  }
}

/* Refs ---------------------------------------------------------------------------------------- */

if (!refs.meta) err('refs', 'missing meta');
else {
  if (!isDate(refs.meta.verified)) err('refs.meta.verified', 'expected YYYY-MM-DD');
  const extraMeta = Object.keys(refs.meta).filter((k) => k !== 'verified');
  if (extraMeta.length) err('refs.meta', `unused keys: ${extraMeta.join(', ')}`);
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
  // Link items (url*) must be https URLs; no item value may be a plain http or script URL.
  const values = e ? [e.value, ...Object.values(e.byRoute || {}), ...Object.values(e.byOs || {})].filter((v) => typeof v === 'string') : [];
  if (/^url[A-Z]/.test(key) && !(typeof (e && e.value) === 'string' && /^https:\/\/[^\s]+$/.test(e.value))) err(where, 'a url* item must have an https:// value');
  values.forEach((v) => { if (/^\s*(?:http:|javascript:|data:)/i.test(v)) err(where, 'value must not start with http:, javascript: or data:'); });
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

/* Roles (P12-T05) ----------------------------------------------------------------------------- */

const roleIds = new Set();
const roleById = {};
const roleGuideCount = {};
const roles = refs.roles;
if (!roles) gap('refs.roles', 'missing role table (P12-T05)');
else {
  const stageNs = new Set();
  if (!Array.isArray(roles.stages) || roles.stages.length !== 9) err('refs.roles.stages', 'expected the nine lifecycle stages');
  else roles.stages.forEach((s, i) => {
    const w = `refs.roles.stages[${i}]`;
    if (!s || !Number.isInteger(s.n) || s.n < 1 || s.n > 9) err(w, 'n must be an integer from 1 to 9');
    else if (stageNs.has(s.n)) err(w, `duplicate stage ${s.n}`);
    else stageNs.add(s.n);
    loc(`${w}.name`, s && s.name, { literalOk: true, markup: false });
  });
  if (!Array.isArray(roles.list) || !roles.list.length) err('refs.roles.list', 'expected a non-empty array');
  else roles.list.forEach((r, i) => {
    const w = `refs.roles.list[${i}]`;
    if (!r || typeof r !== 'object') { err(w, 'expected an object'); return; }
    if (!ID_RE.test(String(r.id))) err(w, 'id must be lower-kebab-case');
    else if (roleIds.has(r.id)) err(w, `duplicate role id ${r.id}`);
    else { roleIds.add(r.id); roleById[r.id] = r; }
    if (!['role', 'reference'].includes(r.kind)) err(w, 'kind must be role or reference');
    loc(`${w}.name`, r.name, { literalOk: true, markup: false });
    if (typeof r.file !== 'string' || !/^[a-z-]+\.md$/.test(r.file)) err(w, 'file must be a .md file name');
    if (!Array.isArray(r.stages) || r.stages.some((n) => !stageNs.has(n)) || new Set(r.stages).size !== r.stages.length) err(w, 'stages must be unique numbers from the nine lifecycle stages');
    else if (r.kind === 'role' && !r.stages.length) err(w, 'a role needs at least one stage');
    if (!Array.isArray(r.plugins) || r.plugins.some((p) => !ID_RE.test(String(p)))) err(w, 'plugins must be an array of plugin names');
    if (!Array.isArray(r.skills) || r.skills.some((s) => !(refs.skills && refs.skills[s]))) err(w, 'skills must be an array of names that exist in refs.skills');
    if (r.canvases != null && (!Array.isArray(r.canvases) || r.canvases.some((c) => !ROLE_CANVASES.includes(c) || !(refs.canvases && refs.canvases[c])))) err(w, `canvases must be a subset of ${ROLE_CANVASES.join(', ')}`);
    if (!(refs.items && refs.items[r.source] && refs.items[r.source].value)) err(w, `source ${JSON.stringify(r.source)} does not resolve to a URL in refs.items`);
    if (!isDate(r.verified)) err(w, 'verified must be YYYY-MM-DD');
    else if ((today - Date.parse(r.verified)) / 86400000 > STALE_DAYS) warn(w, `verified date is older than ${STALE_DAYS} days`);
    roleGuideCount[r.id] = 0;
  });
}

/* Help data (P12-T03) ------------------------------------------------------------------------- */

function validateStuck(label, stuck) {
  if (!Array.isArray(stuck) || stuck.length < 5) err(label, 'at least five "Stuck?" entries are required');
  else stuck.forEach((s, i) => {
    const w = `${label}[${i}]`;
    Object.keys(s || {}).filter((k) => !['q', 'a', 'step'].includes(k)).forEach((k) => err(w, `unexpected key ${k}`));
    loc(`${w}.q`, s && s.q, { markup: false });
    loc(`${w}.a`, s && s.a);
    checkTarget(w, s?.step, true);
  });
}
const help = HVE.help;
if (!help) gap('content/help.js', 'window.HVE.help is missing (P12-T03)');
else {
  if (!Array.isArray(help.shortcuts) || !help.shortcuts.length) err('help.shortcuts', 'expected a non-empty array');
  else help.shortcuts.forEach((s, i) => {
    const w = `help.shortcuts[${i}]`;
    if (!s || !Array.isArray(s.keys) || !s.keys.length || s.keys.some((x) => typeof x !== 'string' || !x.trim())) err(w, 'keys must be a non-empty array of strings');
    loc(`${w}.label`, s && s.label, { markup: false });
  });
}

/* Scenes -------------------------------------------------------------------------------------- */

function sceneLanguages(id) {
  return workshops.find((w) => w.hero === id)?.langs || languages;
}

SCENE_IDS.forEach((id) => {
  const sc = scenes[id];
  if (!sc) { err(`scenes.${id}`, 'missing scene'); return; }
  loc(`scenes.${id}.alt`, sc.alt, { literalOk: true, markup: false, langs: sceneLanguages(id) });
  if (typeof sc.draw !== 'function') err(`scenes.${id}`, 'draw must be a function');
});
Object.keys(scenes).forEach((id) => { if (!SCENE_IDS.includes(id)) warn(`scenes.${id}`, 'scene ID is not in the contract list'); });

// The role grid is drawn from refs.roles; its alt text is static, so it must name every stage and every role.
if (scenes['role-stage-map'] && roles && Array.isArray(roles.list) && Array.isArray(roles.stages)) {
  const alt = scenes['role-stage-map'].alt || {};
  languages.forEach((lang) => {
    const text = String(alt[lang] || '').toLowerCase();
    roles.stages.forEach((s) => { if (s && s.name && !text.includes(String(s.name[lang]).toLowerCase())) err('scenes.role-stage-map.alt', `${lang} alt must name stage "${s.name[lang]}"`); });
    roles.list.filter((r) => r && r.kind === 'role' && r.name).forEach((r) => {
      const n = String(r.name[lang]);
      const m = /\(([^)]+)\)/.exec(n);
      const short = (m ? m[1] : n).toLowerCase();
      if (!text.includes(short)) err('scenes.role-stage-map.alt', `${lang} alt must name role "${m ? m[1] : n}"`);
    });
  });
}

/*
 * Marker parity (PC-025): draw every scene with a recording stub helper, once per language. The stub proves that
 * draw() works without a DOM, that every caption has the workshop's languages, and that the numbered markers a scene
 * draws are exactly the numbers it declares. The canvas block then ties its legend to those numbers.
 */
function recordScene(sc, lang, problems) {
  const mk = (tag, attrs, kids) => ({ tag, attrs: attrs || {}, kids: kids || [], setAttribute(k, v) { this.attrs[k] = v; } });
  const h = {
    el: mk,
    svg: (w, ht, kids) => mk('svg', { viewBox: `0 0 ${w} ${ht}` }, kids),
    text: (x, y, str, cls) => mk('text', { x, y, class: cls }, [str]),
    t: (v) => {
      if (typeof v?.[lang] !== 'string' || !v[lang].trim()) problems.push('missing localized caption');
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
  sceneLanguages(id).forEach((lang) => {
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
const usedShots = new Set();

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
      validateInvocationOptions(`${where}.text`, b.text);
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
      if (b.shot != null) {
        if (b.scene != null) err(where, 'use scene or shot, not both');
        if (typeof b.shot !== 'string' || !ID_RE.test(b.shot) || !exists(`assets/shots/${b.shot}.jpg`)) err(where, `shot ${b.shot} has no assets/shots/${b.shot}.jpg`);
        else usedShots.add(b.shot);
        loc(`${where}.alt`, b.alt, { markup: false });
      }
      break;
    case 'check':
      stats.checks += 1;
      if (typeof b.id !== 'string' || !ID_RE.test(b.id)) err(where, 'check id must be lower-kebab-case');
      else if (contentIds.has(b.id) || RESERVED_IDS.has(b.id)) err(where, `check id ${b.id} collides with a content or reserved id`);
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
    case 'roleGuide': {
      ctx.guides = (ctx.guides || 0) + 1;
      Object.keys(b).filter((k) => !ROLE_BLOCK_KEYS.includes(k)).forEach((k) => err(where, `unexpected key ${k} (a role guide carries no checks)`));
      const role = roleById[b.role];
      if (!role) { err(where, `role must be one of ${[...roleIds].join(', ')}`); break; }
      if (activeWorkshop.name === 'first') roleGuideCount[b.role] = (roleGuideCount[b.role] || 0) + 1;
      if (b.source !== role.source) err(where, `source must equal the role's source key ${role.source}`);
      loc(`${where}.who`, b.who);
      const v = b.view;
      const words = Object.fromEntries(activeWorkshop.langs.map((l) => [l, 0]));
      const count = (x) => activeWorkshop.langs.forEach((l) => { if (typeof x?.[l] === 'string') words[l] += wordCount(x[l]); });
      count(b.who);
      if (!v || typeof v !== 'object') err(where, 'view required');
      else {
        Object.keys(v).filter((k) => !ROLE_VIEW_KEYS.includes(k)).forEach((k) => err(`${where}.view`, `unexpected key ${k}`));
        loc(`${where}.view.summary`, v.summary);
        count(v.summary);
        if (!Array.isArray(v.stages)) err(`${where}.view`, 'stages must be an array');
        else {
          if (role.kind === 'role' && !v.stages.length) err(`${where}.view`, 'a role card names at least one stage');
          const seenN = new Set();
          v.stages.forEach((s, i) => {
            const w = `${where}.view.stages[${i}]`;
            if (!s || !Number.isInteger(s.n) || !role.stages.includes(s.n)) err(w, `n must be one of the role's stages [${role.stages.join(',')}]`);
            else if (seenN.has(s.n)) err(w, `duplicate stage ${s.n}`);
            else seenN.add(s.n);
            Object.keys(s || {}).filter((k) => !['n', 'text'].includes(k)).forEach((k) => err(w, `unexpected key ${k}`));
            loc(`${w}.text`, s && s.text);
          });
        }
        if (!Array.isArray(v.skills)) err(`${where}.view`, 'skills must be an array');
        else v.skills.forEach((s) => { if (!role.skills.includes(s)) err(`${where}.view`, `skill ${s} is not listed for role ${role.id} in refs.roles`); });
        if (v.canvases != null) {
          if (!Array.isArray(v.canvases)) err(`${where}.view`, 'canvases must be an array');
          else v.canvases.forEach((c) => { if (!(role.canvases || []).includes(c)) err(`${where}.view`, `canvas ${c} is not listed for role ${role.id} in refs.roles`); });
        }
      }
      if (!Array.isArray(b.responsibilities)) err(where, 'responsibilities must be an array');
      else {
        if (role.kind === 'role' && (b.responsibilities.length < 2 || b.responsibilities.length > 5)) err(where, 'a role lists 2 to 5 responsibilities');
        b.responsibilities.forEach((r, i) => { loc(`${where}.responsibilities[${i}]`, r); count(r); });
      }
      if (!Array.isArray(b.handoffs) || b.handoffs.length > 3) err(where, 'handoffs must be an array of at most 3');
      else b.handoffs.forEach((hd, i) => {
        const w = `${where}.handoffs[${i}]`;
        Object.keys(hd || {}).filter((k) => !['with', 'text'].includes(k)).forEach((k) => err(w, `unexpected key ${k}`));
        if (!hd || !roleIds.has(hd.with) || hd.with === role.id) err(w, `with must be another role id (${[...roleIds].join(', ')})`);
        loc(`${w}.text`, hd && hd.text);
      });
      if (!Array.isArray(b.practice)) err(where, 'practice must be an array');
      else b.practice.forEach((id) => checkTarget(`${where}.practice`, id, true));
      activeWorkshop.langs.forEach((l) => { if (words[l] > ROLE_CARD_WORDS) warn(where, `role card has ${words[l]} ${l} words (aim for at most ${ROLE_CARD_WORDS})`); });
      break;
    }
    case 'byRoute': {
      if (!b.routes || typeof b.routes !== 'object') { err(where, 'routes required'); break; }
      Object.entries(b.routes).forEach(([r, blocks]) => {
        if (!ROUTES.includes(r)) { err(where, `unknown route ${r}`); return; }
        if (!viewRoutes.includes(r)) err(where, `route ${r} is unreachable in this step`);
        const sub = { checks: 0, canvas: 0, byRoute: {} };
        const outer = viewRoutes;
        viewRoutes = [r];
        validateBlocks(`${where}.routes.${r}`, blocks, sub);
        viewRoutes = outer;
        ctx.byRoute[r] = (ctx.byRoute[r] || 0) + sub.checks + (sub.byRoute[r] || 0);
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
      if (activeWorkshop.langs.includes(k) && typeof v === 'string') out.push(v);
      else localizedText(v, out);
    });
  }
  return out;
}

/*
 * Verification labels (PC-024, PC-028, P12-T04). A step needs a label when it holds a canvas panel, has a `routes`
 * field, holds a byRoute block, or mentions canvases: all four depend on what a real client shows.
 * A canvas panel without a label is always an error; the other gaps are warnings until strictP12 flips them.
 */
function hasByRoute(blocks) { return Array.isArray(blocks) && blocks.some((b) => b && b.type === 'byRoute'); }

function validateVerification(sw, step, ctx) {
  const v = step.verification;
  if (v == null) {
    const reasons = [];
    if (step.routes != null) reasons.push('has routes');
    if (hasByRoute(step.blocks)) reasons.push('has a byRoute block');
    if (localizedText({ title: step.title, summary: step.summary, why: step.why, blocks: step.blocks }).some((s) => /canvas|캔버스|แคนวาส/i.test(s))) reasons.push('mentions canvases');
    if (ctx.canvas > 0) err(sw, 'a step with a canvas panel needs a verification label');
    else if (reasons.length) gap(sw, `step needs a verification label (${reasons.join(', ')})`);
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

const wordCount = (s) => String(s).split(/\s+/).filter(Boolean).length;

/* Module overview card (P12-T01): goal, produces, needs, done. Short items only; the card is one flat block. */
function validateOverview(label, mod) {
  const present = ['goal', 'produces', 'needs', 'done'].filter((k) => mod[k] != null);
  if (!present.length) { gap(label, 'missing overview fields goal, produces, needs, done'); return; }
  if (mod.goal == null) gap(label, 'missing overview field goal');
  else {
    loc(`${label}.goal`, mod.goal);
    activeWorkshop.langs.forEach((l) => { if (mod.goal && wordCount(mod.goal[l]) > 30) warn(`${label}.goal`, `${l} goal is longer than 30 words`); });
  }
  ['produces', 'needs', 'done'].forEach((k) => {
    if (mod[k] == null) { gap(label, `missing overview field ${k}`); return; }
    if (!Array.isArray(mod[k]) || mod[k].length < 1 || mod[k].length > 3) { err(`${label}.${k}`, 'expected 1 to 3 items'); return; }
    mod[k].forEach((it, i) => {
      loc(`${label}.${k}[${i}]`, it);
      activeWorkshop.langs.forEach((l) => { if (it && wordCount(it[l]) > 18) warn(`${label}.${k}[${i}]`, `${l} item is longer than 18 words`); });
    });
  });
}

function validateModule(mod, mi) {
  const mw = `${activeWorkshop.label}.modules[${mi}]`;
  if (!mod || typeof mod !== 'object') { err(mw, 'module must be an object'); return; }
  stats.modules += 1;
  const label = `${mw}(${mod.id})`;
  if (typeof mod.id !== 'string' || !ID_RE.test(mod.id)) err(label, 'id must be lower-kebab-case');
  else if (seenModules.has(mod.id) || RESERVED_IDS.has(mod.id)) err(label, `duplicate or reserved id ${mod.id}`);
  else seenModules.add(mod.id);
  if (!GROUPS.includes(mod.group)) err(label, `group must be one of ${GROUPS.join(', ')}`);
  if (mod.optional != null && typeof mod.optional !== 'boolean') err(label, 'optional must be boolean');
  viewRoutes = activeWorkshop.targets.get(mod.id)?.routes || activeWorkshop.routes;
  loc(`${label}.title`, mod.title);
  loc(`${label}.summary`, mod.summary);
  validateOverview(label, mod);

  const f = mod.facilitator;
  if (!f) err(label, 'facilitator is required');
  else {
    if (typeof f.minutes !== 'number' || !(f.minutes > 0)) err(`${label}.facilitator.minutes`, 'positive number required');
    ['talkingPoints', 'checkpoints'].forEach((k) => {
      if (!Array.isArray(f[k]) || !f[k].length) err(`${label}.facilitator.${k}`, 'at least one item required');
      else f[k].forEach((it, i) => loc(`${label}.facilitator.${k}[${i}]`, it));
    });
    if (f.preflight != null) {
      if (!Array.isArray(f.preflight) || !f.preflight.length) err(`${label}.facilitator.preflight`, 'preflight must be a non-empty array');
      else f.preflight.forEach((it, i) => loc(`${label}.facilitator.preflight[${i}]`, it));
    }
  }

  if (!Array.isArray(mod.steps) || !mod.steps.length) { err(label, 'steps must be a non-empty array'); return; }
  mod.steps.forEach((step, si) => {
    const sw = `${label}.steps[${si}](${step && step.id})`;
    if (!step || typeof step !== 'object') { err(sw, 'step must be an object'); return; }
    stats.steps += 1;
    if (typeof step.id !== 'string' || !ID_RE.test(step.id)) err(sw, 'id must be lower-kebab-case');
    else if (seenSteps.has(step.id)) err(sw, `duplicate step id ${step.id}`);
    else seenSteps.add(step.id);
    if (RESERVED_IDS.has(step.id) || allModuleIds.has(step.id)) err(sw, `id ${step.id} collides with a module or reserved element id`);
    if (step.optional != null && typeof step.optional !== 'boolean') err(sw, 'optional must be boolean');
    viewRoutes = activeWorkshop.targets.get(step.id).routes;
    if (!viewRoutes.length) err(sw, 'step is not visible on any workshop route');
    loc(`${sw}.title`, step.title);
    if (step.summary) loc(`${sw}.summary`, step.summary);
    if (step.why) loc(`${sw}.why`, step.why);
    if (step.routes != null) {
      if (!Array.isArray(step.routes) || !step.routes.length || step.routes.some((r) => !activeWorkshop.routes.includes(r))) {
        err(sw, `routes must be a non-empty subset of ${activeWorkshop.routes.join(', ')}`);
      }
    }
    const ctx = { checks: 0, canvas: 0, byRoute: {} };
    validateBlocks(sw, step.blocks || [], ctx);
    validateVerification(sw, step, ctx);
    viewRoutes.forEach((r) => {
      const n = ctx.checks + (ctx.byRoute[r] || 0);
      if (n < 1) err(sw, `no check is visible on route "${r}" (every step needs at least one check per route it appears on)`);
    });
  });
}

for (const workshop of workshops) {
  activeWorkshop = workshop;
  viewRoutes = workshop.routes;
  validateStuck(`${workshop.label}.stuck`, workshop.stuck);
  if (workshop.name === 'first' && workshop.modules[0]?.id !== 'start') warn(workshop.label, 'first module is expected to be "start" (M0)');
  let sawHero = false;
  workshop.modules.forEach((m, i) => {
    validateModule(m, i);
    if (m?.group === 'hero') sawHero = true;
    else if (sawHero) err(`${workshop.label}.modules[${i}]`, 'core module appears after a hero module');
  });
  for (const route of workshop.routes) {
    const preflight = workshop.modules.some((m) => m?.facilitator?.preflight?.length && workshop.targets.get(m.id)?.routes.includes(route));
    if (!preflight) err(workshop.label, `no module provides facilitator.preflight on ${route}, so the agenda has no pre-flight list`);
  }
}

Object.entries(roleGuideCount).forEach(([id, n]) => { if (n !== 1) gap(`refs.roles.${id}`, `expected exactly one roleGuide block, found ${n}`); });

/* Real screenshots: every file in assets/shots is a used, reasonably small JPEG ----------------- */

const SHOT_MAX_BYTES = 200 * 1024;
if (exists('assets/shots')) {
  fs.readdirSync(path.join(root, 'assets/shots')).forEach((f) => {
    const id = f.replace(/\.jpg$/, '');
    if (id === f) err(`assets/shots/${f}`, 'only .jpg screenshots belong here');
    else if (!usedShots.has(id)) err(`assets/shots/${f}`, 'screenshot is not used by any expect block');
    if (fs.statSync(path.join(root, 'assets/shots', f)).size > SHOT_MAX_BYTES) err(`assets/shots/${f}`, `screenshot is larger than ${SHOT_MAX_BYTES} bytes`);
  });
}

/* Stylesheet manifest and informational size --------------------------------------------------- */

let bytes = 0;
const stylesheets = [...html.matchAll(/<link\s+[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
stylesheets.forEach((s) => { if (!exists(s)) err('index.html', `stylesheet not found: ${s}`); });
if (!stylesheets.includes('assets/cue-tokens.css')) err('index.html', 'assets/cue-tokens.css must be linked before styles.css');
else if (stylesheets.indexOf('assets/cue-tokens.css') > stylesheets.indexOf('styles.css')) err('index.html', 'assets/cue-tokens.css must load before styles.css');
['index.html', ...stylesheets, ...scripts].forEach((f) => { if (exists(f)) bytes += fs.statSync(path.join(root, f)).size; });

/* Styles use Cue tokens only: no literal colors outside the token file ------------------------ */

if (exists('styles.css')) {
  const css = read('styles.css').replace(/\/\*[\s\S]*?\*\//g, '');
  const literal = css.match(/[:,(\s]#[0-9a-fA-F]{3,8}\b(?![-\w])|\b(?:rgba?|hsla?)\(/);
  if (literal) err('styles.css', `literal color "${literal[0].trim()}" found; use var(--cm-*) tokens or the private aliases`);
}

/* Verification label summary (PC-024): how many steps each route shows as Documented and as Alpha ---- */

function verificationSummary(workshop) {
  const labelled = workshop.modules.flatMap((m) => Array.isArray(m?.steps) ? m.steps : []).filter((s) => s?.verification);
  const totals = workshop.routes.map((r) => {
    const visible = labelled.filter((s) => workshop.targets.get(s.id).routes.includes(r));
    const alpha = visible.filter((s) => s.verification.status === 'alpha').length;
    return `${r} ${visible.length - alpha} Documented + ${alpha} Alpha`;
  });
  return `${labelled.length} labelled steps; shown per route: ${totals.join(', ')} (${workshop.name})`;
}

/* Report -------------------------------------------------------------------------------------- */

warnings.forEach((w) => console.warn(`warning: ${w}`));
errors.forEach((e) => console.error(`error: ${e}`));
console.log(
  `validated ${stats.modules} modules, ${stats.steps} steps, ${stats.checks} checks, ${stats.strings} localized strings; ` +
  `${bytes} bytes of HTML, CSS, and JS; ${warnings.length} warnings, ${errors.length} errors`
);
for (const workshop of workshops) console.log(`verification labels: ${verificationSummary(workshop)}`);
process.exit(errors.length ? 1 : 0);
