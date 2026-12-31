#!/usr/bin/env node
/*
 * Validator self-test. Node built-ins only.
 *
 * Copies the site and scripts/validate-content.mjs into a temporary folder, breaks one rule at a time, and checks that
 * the validator reports exactly that rule. It also checks that the unbroken copy is clean, and that comment and
 * regex text does not trigger the static rules. The mutations live here, outside the shipped content, so no broken
 * content can reach the site.
 *
 * Usage: node scripts/self-test-validator.mjs
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hve-validator-'));

function copy(rel) {
  fs.cpSync(path.join(root, rel), path.join(tmp, rel), { recursive: true });
}
fs.mkdirSync(path.join(tmp, 'scripts'));
['index.html', 'styles.css', 'assets', 'src', 'content', 'scripts/validate-content.mjs'].forEach(copy);

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const contentScripts = [...html.matchAll(/<script\s+src="(content\/[^"]+)"/g)].map((m) => m[1]);
const LAST = contentScripts[contentScripts.length - 1];

function run() {
  const r = spawnSync(process.execPath, [path.join(tmp, 'scripts', 'validate-content.mjs')], { cwd: tmp, encoding: 'utf8' });
  return { code: r.status, out: `${r.stdout || ''}\n${r.stderr || ''}` };
}

/* A JavaScript snippet appended to the last content file; it runs after every module is registered. */
const HELPERS = `
var HVE = window.HVE;
var partner = HVE.workshops.partner;
function allSteps() { var a = []; HVE.modules.forEach(function (m) { m.steps.forEach(function (s) { a.push(s); }); }); return a; }
function blocksOf(s) { var a = []; (function w(bs) { (bs || []).forEach(function (b) { a.push(b); if (b.type === 'byRoute') Object.keys(b.routes).forEach(function (r) { w(b.routes[r]); }); }); })(s.blocks); return a; }
function stepWith(pred) { return allSteps().filter(pred)[0]; }
function routeStep() { return stepWith(function (s) { return Array.isArray(s.routes); }); }
function canvasStep() { return stepWith(function (s) { return blocksOf(s).some(function (b) { return b.type === 'canvas'; }); }); }
function canvasBlock() { return blocksOf(canvasStep()).filter(function (b) { return b.type === 'canvas'; })[0]; }
function guideStep() { return stepWith(function (s) { return (s.blocks || []).some(function (b) { return b.type === 'roleGuide'; }); }); }
function guideBlock() { return guideStep().blocks.filter(function (b) { return b.type === 'roleGuide'; })[0]; }
`;
const snip = (body) => `\n;(function () {${HELPERS}\n${body}\n})();\n`;

const bigComment = (bytes) => `\n/*${'x'.repeat(bytes)}*/\n`;

/* The first expect block that shows a real screenshot. */
const SHOT = 'allSteps().map(blocksOf).reduce(function (a, b) { return a.concat(b); }, []).filter(function (b) { return b.shot; })[0]';

/* kind: 'error' (exit 1 and the message), 'warning' (exit 0 and the message), 'clean' (exit 0, nothing reported). */
const cases = [
  /* Static safety rules (RV-017) */
  { name: 'raw HTML insertion', file: 'src/render.js', append: '\nvar q = document.body.innerHTML;\n', kind: 'error', expect: 'raw HTML insertion' },
  { name: 'raw HTML insertion through bracket access', file: 'src/render.js', append: "\nvar q = document.body['innerHTML'];\n", kind: 'error', expect: 'through bracket access' },
  { name: 'dynamic code through bracket access', file: 'src/render.js', append: "\nvar q = window['eval']('1');\n", kind: 'error', expect: 'dynamic code evaluation through bracket access' },
  { name: 'network access through bracket access', file: 'src/render.js', append: "\nvar q = window['fetch']('x');\n", kind: 'error', expect: 'network access through bracket access' },
  { name: 'eval call', file: 'src/app.js', append: "\neval('1');\n", kind: 'error', expect: 'dynamic code evaluation' },
  { name: 'inline style attribute', file: 'src/app.js', append: "\ndocument.body.setAttribute('style', 'x');\n", kind: 'error', expect: 'inline style attribute' },
  { name: 'inline event handler attribute', file: 'src/app.js', append: "\ndocument.body.setAttribute('onclick', 'x');\n", kind: 'error', expect: 'inline event handler attribute' },
  { name: 'javascript: URL', file: 'src/app.js', append: "\nvar u = 'javascript:void(0)';\n", kind: 'error', expect: 'script-bearing URL' },
  { name: 'network access', file: 'src/store.js', append: "\nfetch('x');\n", kind: 'error', expect: 'network access' },
  { name: 'comment and regex text do not trigger the static rules', file: 'src/render.js', append: '\n// a comment may name .innerHTML and fetch( and eval(\n/* so may a block comment: document.write */\nvar re = /\\.innerHTML\\b|fetch\\(|eval\\(/;\n', kind: 'clean' },

  /* Page shell */
  { name: 'inline script in index.html', file: 'index.html', replace: ['</body>', '<script>var x = 1;</script></body>'], kind: 'error', expect: 'inline <script>' },
  { name: 'missing Content-Security-Policy', file: 'index.html', replace: ['Content-Security-Policy', 'X-Not-Csp'], kind: 'error', expect: 'Content-Security-Policy' },
  { name: 'literal color in styles.css', file: 'styles.css', append: '\n.zz { color: #fff; }\n', kind: 'error', expect: 'literal color' },
  { name: 'content file not listed in index.html', addFile: ['content/m99-extra.js', '(function () {})();\n'], kind: 'error', expect: 'content file not listed' },

  /* Size is informational. */
  { name: 'valid content above 1 MiB does not warn or fail', file: LAST, append: bigComment(1024 * 1024), kind: 'clean' },

  /* The workshops share IDs and storage, not navigation or facilitator data. */
  { name: 'disconnected First Steps list', file: LAST, append: snip('HVE.workshops.first.modules = HVE.modules.slice();'), kind: 'error', expect: 'must use HVE.modules' },
  { name: 'empty partner workshop', file: LAST, append: snip('partner.modules = [];'), kind: 'error', expect: 'expected a non-empty module list' },
  { name: 'missing workshop menu label', file: LAST, append: snip('delete HVE.ui.partner;'), kind: 'error', expect: 'missing workshop name' },
  { name: 'unknown workshop illustration', file: LAST, append: snip("partner.hero = 'missing';"), kind: 'error', expect: 'unknown hero scene' },
  { name: 'First Steps locked to one client', file: LAST, append: snip("HVE.workshops.first.route = 'cli';"), kind: 'error', expect: 'must allow route selection' },
  { name: 'wrong partner client', file: LAST, append: snip("partner.route = 'app';"), kind: 'error', expect: 'partner route must be vscode' },
  { name: 'missing partner UI', file: LAST, append: snip('delete partner.ui;'), kind: 'error', expect: 'expected UI overrides' },
  { name: 'unknown UI override', file: LAST, append: snip('partner.ui.typo = HVE.ui.language;'), kind: 'error', expect: 'unknown UI override' },
  { name: 'missing partner reset warning', file: LAST, append: snip('delete partner.ui.resetConfirm;'), kind: 'error', expect: 'missing UI override resetConfirm' },
  { name: 'untranslated partner UI', file: LAST, append: snip('delete partner.ui.pageTitle.vi;'), kind: 'error', expect: 'missing or empty "vi"' },
  { name: 'module ID collision across workshops', file: LAST, append: snip('partner.modules[0].id = HVE.modules[0].id;'), kind: 'error', expect: 'duplicate or reserved id' },
  { name: 'step ID collision across workshops', file: LAST, append: snip('partner.modules[0].steps[0].id = allSteps()[0].id;'), kind: 'error', expect: 'duplicate step id' },
  { name: 'check ID collision across workshops', file: LAST, append: snip("var check = b => b.type === 'check'; blocksOf(partner.modules[0].steps[0]).find(check).id = blocksOf(allSteps()[0]).find(check).id;"), kind: 'error', expect: 'duplicate check id' },
  { name: 'check conflicts with a content ID', file: LAST, append: snip("blocksOf(partner.modules[0].steps[0]).find(b => b.type === 'check').id = allSteps()[0].id;"), kind: 'error', expect: 'collides with a content or reserved id' },
  { name: 'partner link to First Steps', file: LAST, append: snip("partner.modules[0].summary.en += ' [other](#start)';"), kind: 'error', expect: 'internal link target not found in this workshop' },
  { name: 'First Steps role links to partner exercise', file: LAST, append: snip('guideBlock().practice = [partner.modules[0].steps[0].id];'), kind: 'error', expect: 'does not exist in this workshop' },
  { name: 'partner help points outside the workshop', file: LAST, append: snip('partner.stuck[0].step = allSteps()[0].id;'), kind: 'error', expect: 'does not exist in this workshop' },
  { name: 'missing partner troubleshooting', file: LAST, append: snip('delete partner.stuck;'), kind: 'error', expect: 'at least five' },
  { name: 'partner agenda without preflight', file: LAST, append: snip('delete partner.modules[0].facilitator.preflight;'), kind: 'error', expect: 'no module provides facilitator.preflight' },
  { name: 'partner module order', file: LAST, append: snip("partner.modules[0].group = 'hero';"), kind: 'error', expect: 'core module appears after a hero module' },
  { name: 'partner module without steps', file: LAST, append: snip('partner.modules[0].steps = [];'), kind: 'error', expect: 'steps must be a non-empty array' },
  { name: 'unreachable partner step', file: LAST, append: snip("partner.modules[0].steps[0].routes = ['cli'];"), kind: 'error', expect: 'not visible on any workshop route' },
  { name: 'unreachable partner block', file: LAST, append: snip("partner.modules[0].steps[0].blocks.push({type:'byRoute', routes:{cli:[]}});"), kind: 'error', expect: 'route cli is unreachable' },
  { name: 'partner needs checks only on its own route', file: LAST, append: snip("var s = partner.modules[0].steps[0]; s.blocks = [{type:'byRoute', routes:{vscode:s.blocks}}];"), kind: 'clean' },

  /* Content contract */
  { name: 'duplicate step id', file: LAST, append: snip('var l = allSteps(); l[1].id = l[0].id;'), kind: 'error', expect: 'duplicate step id' },
  { name: 'missing Vietnamese string', file: LAST, append: snip('delete HVE.modules[0].steps[0].title.vi;'), kind: 'error', expect: 'missing or empty "vi"' },
  { name: 'invalid native language name', file: LAST, append: snip('HVE.languages.th = 42;'), kind: 'error', expect: 'expected language codes with native names' },
  { name: 'unknown workshop language', file: LAST, append: snip("partner.langs.push('xx');"), kind: 'error', expect: 'expected distinct registered languages' },
  { name: 'missing Korean lesson', file: LAST, append: snip('delete HVE.modules[0].steps[0].title.ko;'), kind: 'error', expect: 'missing or empty "ko"' },
  { name: 'missing Thai screenshot caption', file: LAST, append: snip(`delete ${SHOT}.alt.th;`), kind: 'error', expect: 'missing or empty "th"' },
  { name: 'localized placeholder lost', file: LAST, append: snip("HVE.ui.progressText.th = 'เสร็จแล้ว';"), kind: 'error', expect: 'placeholders, tokens and link targets must match English' },
  { name: 'unknown skill token', file: LAST, append: snip("HVE.modules[0].steps[0].title.en += ' {{skill:nope}}';"), kind: 'error', expect: 'unknown skill token' },
  { name: 'dead internal link', file: LAST, append: snip("HVE.modules[1].summary.en += ' [x](#nowhere)';"), kind: 'error', expect: 'internal link target not found' },
  { name: 'non-https link', file: LAST, append: snip("HVE.modules[1].summary.en += ' [x](http://example.test)';"), kind: 'error', expect: 'link must be https://' },
  { name: 'unbalanced backtick', file: LAST, append: snip("HVE.modules[1].summary.en += ' `x';"), kind: 'error', expect: 'unbalanced backtick' },
  { name: 'anchor to a route-limited step from text shown on every route', file: LAST, append: snip("HVE.modules[1].summary.en += ' [x](#' + routeStep().id + ')';"), kind: 'error', expect: 'points to a step shown only on' },
  { name: 'anchor to a route-limited step from a byRoute block of another route', file: LAST, append: snip("var s = routeStep(); var other = ['app', 'cli', 'vscode'].filter(function (r) { return s.routes.indexOf(r) === -1; })[0]; if (!other) throw new Error('no other route'); var done = false; allSteps().forEach(function (t) { (t.blocks || []).forEach(function (b) { if (!done && b.type === 'byRoute' && b.routes[other]) { done = true; b.routes[other].push({ type: 'text', text: { en: 'See [x](#' + s.id + ').', vi: 'Xem [x](#' + s.id + ').' } }); } }); }); if (!done) throw new Error('no byRoute block');"), kind: 'error', expect: 'points to a step shown only on' },
  { name: 'url item that is not https', file: LAST, append: snip("HVE.refs.items.urlHve.value = 'http://example.test';"), kind: 'error', expect: 'a url* item must have an https:// value' },
  { name: 'item value with a javascript: URL', file: LAST, append: snip("HVE.refs.items.pluginAll.value = 'javascript:x';"), kind: 'error', expect: 'must not start with http:, javascript: or data:' },
  { name: 'unused refs.meta key', file: LAST, append: snip("HVE.refs.meta.hve = 'x';"), kind: 'error', expect: 'unused keys: hve' },
  { name: 'core module after a hero module', file: LAST, append: snip("HVE.modules[1].group = 'hero';"), kind: 'error', expect: 'core module appears after a hero module' },
  { name: 'step with no check on a route', file: LAST, append: snip("var s = routeStep(); s.blocks = s.blocks.filter(function (b) { return b.type !== 'check' && b.type !== 'byRoute'; });"), kind: 'error', expect: 'no check is visible on route' },

  /* Module overview, facilitator, help (P12) */
  { name: 'module without facilitator', file: LAST, append: snip('delete HVE.modules[2].facilitator;'), kind: 'error', expect: 'facilitator is required' },
  { name: 'pre-flight list that is empty', file: LAST, append: snip('HVE.modules[0].facilitator.preflight = [];'), kind: 'error', expect: 'preflight must be a non-empty array' },
  { name: 'no module provides a pre-flight list', file: LAST, append: snip('delete HVE.modules[0].facilitator.preflight;'), kind: 'error', expect: 'no module provides facilitator.preflight' },
  { name: 'pre-flight item without Vietnamese', file: LAST, append: snip('delete HVE.modules[0].facilitator.preflight[0].vi;'), kind: 'error', expect: 'missing or empty "vi"' },
  { name: 'module without overview goal', file: LAST, append: snip('delete HVE.modules[2].goal;'), kind: 'error', expect: 'missing overview field goal' },
  { name: 'overview with too many items', file: LAST, append: snip("var m = HVE.modules[2]; m.produces = m.produces.concat([m.produces[0], m.produces[0], m.produces[0]]);"), kind: 'error', expect: 'expected 1 to 3 items' },
  { name: 'help with too few Stuck? entries', file: LAST, append: snip('HVE.help.stuck.length = 2;'), kind: 'error', expect: 'at least five' },
  { name: 'help entry pointing at a missing step', file: LAST, append: snip("HVE.help.stuck[0].step = 'nope';"), kind: 'error', expect: 'does not exist' },

  /* Verification labels (P12) */
  { name: 'route-limited step without a label', file: LAST, append: snip('delete routeStep().verification;'), kind: 'error', expect: 'step needs a verification label' },
  { name: 'canvas step without a label', file: LAST, append: snip('delete canvasStep().verification;'), kind: 'error', expect: 'a step with a canvas panel needs a verification label' },
  { name: 'label with an unknown status', file: LAST, append: snip("routeStep().verification.status = 'maybe';"), kind: 'error', expect: 'status must be one of' },
  { name: 'label source that is not a URL item', file: LAST, append: snip("routeStep().verification.source = 'nope';"), kind: 'error', expect: 'does not resolve to a URL' },

  /* Canvas panels and scenes (P10) */
  { name: 'canvas legend does not match the scene markers', file: LAST, append: snip('canvasBlock().parts[0].n = 99;'), kind: 'error', expect: 'legend numbers' },
  { name: 'canvas panel on a scene without markers', file: LAST, append: snip("canvasBlock().scene = 'hero';"), kind: 'error', expect: 'draws no numbered markers' },
  { name: 'scene markers that disagree with the drawing', file: LAST, append: snip("HVE.scenes['canvas-plan'].markers = [1];"), kind: 'error', expect: 'drawn markers' },
  { name: 'scene caption without Thai', file: LAST, append: snip("var d = HVE.scenes.hero.draw; HVE.scenes.hero.draw = function (h) { h.t({ en: 'x', vi: 'x', ko: 'x' }); return d(h); };"), kind: 'error', expect: 'missing localized caption (th)' },
  { name: 'canvas fact table without limits', file: LAST, append: snip('delete HVE.refs.canvases[Object.keys(HVE.refs.canvases)[0]].limits;'), kind: 'error', expect: 'expected a non-empty array' },

  /* Real screenshots */
  { name: 'shot without a JPEG file', file: LAST, append: snip(`${SHOT}.shot = 'nope';`), kind: 'error', expect: 'has no assets/shots/nope.jpg' },
  { name: 'shot and scene on one block', file: LAST, append: snip(`${SHOT}.scene = 'hero';`), kind: 'error', expect: 'use scene or shot, not both' },
  { name: 'screenshot file nobody uses', addFile: ['assets/shots/unused.jpg', 'x'], kind: 'error', expect: 'screenshot is not used by any expect block' },

  /* Role guides (P12) */
  { name: 'role without a guide', file: LAST, append: snip('var s = guideStep(); s.blocks = s.blocks.filter(function (b) { return b.type !== "roleGuide"; });'), kind: 'error', expect: 'expected exactly one roleGuide block' },
  { name: 'role guide with one responsibility', file: LAST, append: snip('var g = guideBlock(); g.responsibilities = g.responsibilities.slice(0, 1);'), kind: 'error', expect: 'a role lists 2 to 5 responsibilities' },
  { name: 'role guide for an unknown role', file: LAST, append: snip("guideBlock().role = 'nobody';"), kind: 'error', expect: 'role must be one of' },
  { name: 'role table without nine stages', file: LAST, append: snip('HVE.refs.roles.stages.pop();'), kind: 'error', expect: 'expected the nine lifecycle stages' },
  { name: 'role-stage map alt that omits a stage', file: LAST, append: snip("HVE.scenes['role-stage-map'].alt.en = 'A grid.';"), kind: 'error', expect: 'alt must name stage' },

  /* Vietnamese terminology lint (P13, warnings only) */
  { name: 'lint: prompt translated', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Dán vào lời nhắc.';"), kind: 'warning', expect: 'keep "prompt" in English' },
  { name: 'lint: check mark variant', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Đặt dấu kiểm.';"), kind: 'warning', expect: 'use "dấu tích"' },
  { name: 'lint: fresh context variant', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Dùng ngữ cảnh sạch.';"), kind: 'warning', expect: 'use "ngữ cảnh mới"' },
  { name: 'lint: formal address', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Quý vị chọn một route.';"), kind: 'warning', expect: 'address the reader as "bạn"' },
  { name: 'lint: tracking files without the gloss', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Giữ tracking files ngoài Git.';"), kind: 'warning', expect: 'use "tệp theo dõi"' },
  { name: 'lint: a bracketed gloss is allowed', file: LAST, append: snip("HVE.modules[1].summary.vi += ' Giữ tracking files (tệp theo dõi) ngoài Git.';"), kind: 'clean' },
  { name: 'untranslated string warns', file: LAST, append: snip("HVE.modules[1].summary.vi = HVE.modules[1].summary.en;"), kind: 'warning', expect: 'vi equals en' },
  { name: 'untranslated Korean summary warns', file: LAST, append: snip("HVE.modules[1].summary.ko = HVE.modules[1].summary.en;"), kind: 'warning', expect: 'ko equals en' },
  { name: 'untranslated Thai summary warns', file: LAST, append: snip("HVE.modules[1].summary.th = HVE.modules[1].summary.en;"), kind: 'warning', expect: 'th equals en' },
  { name: 'literal UI summary remains exempt from translation parity', file: LAST, append: snip("HVE.ui.summary = { en: 'Workshop status summary', vi: 'Tóm tắt trạng thái workshop', ko: 'Workshop status summary', th: 'สรุปสถานะเวิร์กช็อป' };"), kind: 'clean' },
  { name: 'malformed First Steps language list reports an error without throwing', file: LAST, append: snip("HVE.workshops.first.langs = 'invalid';"), kind: 'error', expect: 'workshops.first: expected distinct registered languages including English' },
  {
    name: 'missing localized prompt source is reported at its definition',
    file: 'content/refs.js',
    replace: ["ko: 'Contoso 강사들은", "// ko: 'Contoso 강사들은"],
    kind: 'error',
    expect: 'refs.spec.assistant.brief: missing or empty "ko"'
  },
  {
    name: 'changed invocation option is reported',
    file: 'content/m08-full.js',
    replace: ["ko: '{{skill:rpi}} phase=full mode=manual ", "ko: '{{skill:rpi}} phase=full mode=autopilot "],
    kind: 'error',
    expect: 'skill invocation options must match English'
  },
  {
    name: 'dropped invocation option is reported',
    file: 'content/m09-skills.js',
    replace: ["ko: '{{skill:git-workflow}} mode=commit action=message-only ", "ko: '{{skill:git-workflow}} mode=commit "],
    kind: 'error',
    expect: 'skill invocation options must match English'
  },
  {
    name: 'equivalent invocation options may be reordered',
    file: 'content/m08-full.js',
    replace: ["ko: '{{skill:rpi}} phase=full mode=manual ", "ko: '{{skill:rpi}} mode=manual phase=full "],
    kind: 'clean'
  }
];

const original = new Map();
function read(rel) { return fs.readFileSync(path.join(tmp, rel), 'utf8'); }
function write(rel, text) { fs.writeFileSync(path.join(tmp, rel), text, 'utf8'); }

let failures = 0;
let passed = 0;
const fail = (name, why, out) => {
  failures += 1;
  console.log(`FAIL ${name}: ${why}`);
  if (out) console.log(out.split('\n').filter(Boolean).slice(0, 6).map((l) => `     ${l}`).join('\n'));
};

try {
  const base = run();
  if (base.code !== 0 || /^(?:warning|error):/m.test(base.out)) fail('baseline', 'the unbroken copy must exit 0 with no warnings', base.out);
  else if (!/verification labels: \d+ labelled steps; shown per route: .*Documented.*Alpha/.test(base.out)) fail('baseline', 'the Documented and Alpha summary line is missing', base.out);
  else { passed += 1; console.log('ok   baseline is clean and prints the Documented and Alpha summary'); }

  for (const c of cases) {
    const touched = [];
    try {
      if (c.addFile) {
        write(c.addFile[0], c.addFile[1]);
        touched.push([c.addFile[0], null]);
      } else {
        const before = read(c.file);
        touched.push([c.file, before]);
        if (c.replace) {
          if (!before.includes(c.replace[0])) { fail(c.name, `mutation target not found in ${c.file}`); continue; }
          write(c.file, before.replace(c.replace[0], c.replace[1]));
        } else {
          write(c.file, before + c.append);
        }
      }
      const r = run();
      const errors = r.out.split('\n').filter((l) => /^error:/.test(l));
      const warns = r.out.split('\n').filter((l) => /^warning:/.test(l));
      if (c.kind === 'error') {
        if (r.code !== 1) fail(c.name, `expected exit 1, got ${r.code}`, r.out);
        else if (!errors.some((l) => l.includes(c.expect))) fail(c.name, `no error contains "${c.expect}"`, r.out);
        else { passed += 1; console.log(`ok   ${c.name}`); }
      } else if (c.kind === 'warning') {
        if (r.code !== 0) fail(c.name, `expected exit 0, got ${r.code}`, r.out);
        else if (!warns.some((l) => l.includes(c.expect))) fail(c.name, `no warning contains "${c.expect}"`, r.out);
        else { passed += 1; console.log(`ok   ${c.name}`); }
      } else if (c.kind === 'clean') {
        if (r.code !== 0 || errors.length || warns.length) fail(c.name, 'expected a clean run', r.out);
        else { passed += 1; console.log(`ok   ${c.name}`); }
      }
    } finally {
      touched.forEach(([rel, text]) => {
        if (text == null) fs.rmSync(path.join(tmp, rel), { force: true });
        else write(rel, text);
      });
    }
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

console.log(`${passed} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
