import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, root), 'utf8');
const scripts = [...read('index.html').matchAll(/<script src="(content\/[^"]+|src\/(store|art|render|aids)\.js)"/g)]
  .map(([, filename]) => new vm.Script(read(filename), { filename }));

// Start a new page with the shipped lessons and a private, in-memory browser store.
function visit(saved, workshop = 'first', search = '', incomplete = false, languages = []) {
  const page = vm.createContext({
    URLSearchParams, location: { search }, navigator: { languages },
    localStorage: {
      getItem(key) {
        if (!saved) throw new Error('Storage blocked');
        return saved[key];
      },
      setItem(key, value) {
        if (!saved) throw new Error('Storage blocked');
        saved[key] = value;
      }
    }
  });
  page.window = page;
  for (const script of scripts) script.runInContext(page);
  const h = page.HVE;
  if (incomplete) h.workshops.partner.modules = [];
  h.workshop = h.workshops[workshop];
  h.store.init(h.modules.concat(h.workshops.partner.modules), { keepUnknown: incomplete });
  return h;
}

const next = (h) => h.progress.firstOpenStep(h.workshop.modules, h.store.route())?.step;
const counts = (h) => h.progress.overall(h.workshop.modules, h.store.route()).all;

test('language follows browser priority, then saved choice, then an explicit workshop URL', () => {
  const saved = {};
  assert.equal(visit(saved, 'first', '', false, ['fr', 'ko-KR', 'vi']).store.lang(), 'ko');
  assert.equal(visit(saved, 'first', '', false, ['th-TH']).store.lang(), 'ko');
  assert.equal(visit(saved, 'first', '?lang=th').store.lang(), 'th');
  assert.equal(visit({}, 'first', '', false, ['th-TH']).store.lang(), 'th');
  assert.equal(visit({}, 'first', '', false, ['en-US', 'vi-VN']).store.lang(), 'en');
});

test('partner fallback preserves First Steps language and progress across switches and reloads', () => {
  const saved = {};
  const h = visit(saved, 'first', '?lang=ko');
  h.store.setStepChecked(next(h), true);
  h.workshop = h.workshops.partner;
  assert.equal(h.store.lang(), 'en');
  h.store.setLang('th');
  h.store.setStepChecked(next(h), true);
  h.workshop = h.workshops.first;
  assert.equal(h.store.lang(), 'ko');
  assert.equal(visit(saved, 'partner', '?lang=th').store.lang(), 'en');
  const resumed = visit(saved);
  assert.equal(resumed.store.lang(), 'ko');
  resumed.store.setLang('th');
  assert.equal(counts(resumed).done, 1);
});

test('direct partner entry uses VS Code without changing the saved First Steps client', () => {
  const saved = {};
  const first = visit(saved, 'first', '?route=cli');
  first.store.setStepChecked(next(first), true);
  first.store.setTheme('dark');
  const partner = visit(saved, 'partner', '?route=app&lang=vi&facilitator=1');
  assert.equal(partner.store.route(), 'vscode');
  assert.equal(partner.store.isFacilitator(), true);
  assert.equal(partner.store.effectiveTheme(), 'dark');
  assert.equal(counts(partner).done, 0);
  partner.store.setStepChecked(next(partner), true);
  const resumed = visit(saved);
  assert.equal(resumed.store.route(), 'cli');
  assert.equal(resumed.store.state().lang, 'vi');
  assert.equal(next(resumed).id, next(first).id);
  resumed.store.setRoute('app');
  assert.equal(counts(resumed).done, 0);
  assert.equal(counts(visit(saved, 'partner')).done, 1);
});

test('same-client completion, skips, resume and reset belong to the active workshop', () => {
  const h = visit({}, 'first', '?route=vscode');
  const { first, partner } = h.workshops;
  h.store.setStepChecked(next(h), true);
  h.store.setSkipped(next(h).id, true);
  const resume = next(h);
  h.workshop = partner;
  const start = next(h);
  h.store.setSkipped(start.id, true);
  const { total } = counts(h);
  for (let i = 1; i < total; i++) h.store.setStepChecked(next(h), true);
  assert.equal(next(h), undefined);
  assert.equal(counts(h).complete, true);
  assert.equal(counts(h).skipped, 1);
  h.workshop = first;
  assert.equal(next(h), resume);
  assert.equal(counts(h).complete, false);
  h.store.resetRoute();
  assert.equal(counts(h).done + counts(h).skipped, 0);
  h.store.setSkipped(next(h).id, true);
  h.store.setStepChecked(next(h), true);
  h.workshop = partner;
  assert.equal(counts(h).complete, true);
  h.store.setCheck(h.progress.stepChecks(start, h.store.route())[0].id, true);
  assert.equal(counts(h).skipped, 0);
  h.store.resetRoute();
  assert.equal(next(h), start);
  assert.equal(counts(h).done, 0);
  h.workshop = first;
  assert.equal(counts(h).done, 1);
  assert.equal(counts(h).skipped, 1);
  assert.equal(next(h), resume);
});

test('legacy setup survives, but the previous exercise cannot complete the new one', () => {
  const saved = {
    'hve-lab:v1': JSON.stringify({
      v: 1, route: 'app', lang: 'en', accent: 'teal',
      checks: { app: ['install-choose-all', 'first-rpi-folder-created', 'team-settings-file-created'] },
      skips: { app: ['prereqs-account', 'frame-what-and-why', 'team-settings-file'] }
    })
  };
  const h = visit(saved);
  assert.equal(h.store.appearance().accent, 'teal');
  assert.deepEqual([...h.store.state().checks.app], ['install-choose-all']);
  assert.deepEqual([...h.store.state().skips.app], ['prereqs-account']);
  h.store.setSkipped('team-settings-file', true);
  h.store.setCheck('first-rpi-folder-created', true);
  const resumed = visit(saved);
  assert.equal(resumed.store.isSkipped('team-settings-file'), true);
  assert.equal(resumed.store.isChecked('first-rpi-folder-created'), true);
});

test('a missing lesson script does not erase saved progress in the other workshop', () => {
  const saved = {};
  const h = visit(saved, 'partner');
  h.store.setStepChecked(next(h), true);
  h.store.setSkipped(next(h).id, true);
  const partial = visit(saved, 'first', '?route=vscode', true);
  partial.store.resetRoute();
  const resumed = visit(saved, 'partner');
  assert.equal(next(resumed).id, next(h).id);
  assert.equal(counts(resumed).done, 1);
  assert.equal(counts(resumed).skipped, 1);
});

test('same-page switches retain independent in-memory progress when storage is blocked', () => {
  const h = visit(null, 'first', '?route=app');
  assert.equal(h.store.storageAvailable(), false);
  h.store.setStepChecked(next(h), true);
  h.workshop = h.workshops.partner;
  h.store.setSkipped(next(h).id, true);
  h.workshop = h.workshops.first;
  assert.equal(h.store.route(), 'app');
  assert.equal(counts(h).done, 1);
  assert.equal(counts(h).skipped, 0);
  h.workshop = h.workshops.partner;
  assert.equal(counts(h).skipped, 1);
});

test('Jump indexes role-guide names from the canonical registry and only the active workshop languages', () => {
  const first = visit({});
  const rolesStep = first.workshop.modules.find((m) => m.id === 'roles')
    .steps.find((s) => s.id === 'roles-tech-lead');
  const hay = first.aids.roleSearchText(rolesStep, first.store.route());
  const entry = {
    id: rolesStep.id,
    kind: 'step',
    titleFold: first.aids.fold(first.render.plain(first.render.t(rolesStep.title))),
    hay: first.aids.fold(hay + ' ' + first.render.plain(first.render.t(rolesStep.title)))
  };
  for (const name of ['Tech Lead', '기술 리드', 'หัวหน้าทีมเทคนิค']) {
    assert.ok(first.aids.search([entry], name).some((hit) => hit.id === 'roles-tech-lead'), name);
  }

  const routeStep = {
    blocks: [{ type: 'byRoute', routes: { app: [{ type: 'roleGuide', role: 'tech-lead' }] } }]
  };
  assert.match(first.aids.roleSearchText(routeStep, 'app'), /기술 리드/);
  assert.equal(first.aids.roleSearchText(routeStep, 'vscode'), '');

  const partner = visit({}, 'partner');
  const partnerNames = partner.aids.roleSearchText(rolesStep, partner.store.route());
  assert.doesNotMatch(partnerNames, /기술 리드|หัวหน้าทีมเทคนิค/);
});
