/*
 * State and persistence: language, route, appearance (theme, contrast, accent, depth), check marks, skipped steps.
 * One versioned localStorage key. If storage throws, state stays in memory only.
 * Also holds the pure progress helpers used by the renderer.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});

  var KEY = 'hve-lab:v1';
  var ROUTES = ['app', 'cli', 'vscode'];
  var LANGS = Object.keys(HVE.languages);
  var THEMES = ['light', 'dark'];
  var CONTRASTS = ['standard', 'high'];
  var ACCENTS = ['indigo', 'teal', 'violet', 'coral', 'graphite'];
  var DEPTHS = ['flat', 'soft', 'raised'];
  var DEPTH_VALUE = { flat: 0, soft: 1, raised: 2 };

  var storageOk = true;
  var listeners = [];
  var known = { checks: null, steps: null, stepOf: null };
  var facilitator = false;

  var state = {
    v: 1,
    route: 'app',
    lang: 'en',
    theme: null,
    contrast: 'standard',
    accent: 'indigo',
    depth: 'soft',
    checks: { app: [], cli: [], vscode: [] },
    skips: { app: [], cli: [], vscode: [] }
  };

  function getStorage() {
    try {
      return root.localStorage || null;
    } catch (e) {
      return null;
    }
  }

  function readStored() {
    var ls = getStorage();
    if (!ls) { storageOk = false; return null; }
    try {
      var raw = ls.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      storageOk = false;
      return null;
    }
  }

  function save() {
    var ls = getStorage();
    if (!ls) { storageOk = false; return; }
    try {
      ls.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      storageOk = false;
    }
  }

  function uniqueStrings(list, allowed) {
    var out = [];
    var seen = {};
    if (!Array.isArray(list)) return out;
    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      if (typeof id !== 'string' || seen[id]) continue;
      if (allowed && !allowed[id]) continue;
      seen[id] = true;
      out.push(id);
    }
    return out;
  }

  function sanitize(stored) {
    var out = {
      v: 1,
      exercise: 'assistant',
      route: 'app',
      lang: 'en',
      theme: null,
      contrast: 'standard',
      accent: 'indigo',
      depth: 'soft',
      checks: { app: [], cli: [], vscode: [] },
      skips: { app: [], cli: [], vscode: [] }
    };
    if (!stored || stored.v !== 1) return out;
    if (ROUTES.indexOf(stored.route) !== -1) out.route = stored.route;
    if (LANGS.indexOf(stored.lang) !== -1) out.lang = stored.lang;
    if (THEMES.indexOf(stored.theme) !== -1) out.theme = stored.theme;
    if (CONTRASTS.indexOf(stored.contrast) !== -1) out.contrast = stored.contrast;
    if (ACCENTS.indexOf(stored.accent) !== -1) out.accent = stored.accent;
    if (DEPTHS.indexOf(stored.depth) !== -1) out.depth = stored.depth;
    ROUTES.forEach(function (r) {
      out.checks[r] = uniqueStrings(stored.checks && stored.checks[r], known.checks);
      out.skips[r] = uniqueStrings(stored.skips && stored.skips[r], known.steps);
      if (!stored.exercise) {
        // Keep installation and reference work, not credit for a different practice project.
        var oldProject = /^(first-rpi|frame|plan|implement|review|full|skills|team-settings-file)(?:-|$)/;
        out.checks[r] = out.checks[r].filter(function (id) { return !oldProject.test(id); });
        out.skips[r] = out.skips[r].filter(function (id) { return !oldProject.test(id); });
      }
    });
    return out;
  }

  function browserLang() {
    var nav = root.navigator;
    var list = (nav && (nav.languages && nav.languages.length ? nav.languages : [nav.language])) || [];
    for (var i = 0; i < list.length; i++) {
      if (typeof list[i] !== 'string') continue;
      var code = list[i].toLowerCase().split('-')[0];
      if (LANGS.indexOf(code) !== -1) return code;
    }
    return 'en';
  }

  function emit() {
    for (var i = 0; i < listeners.length; i++) listeners[i](state);
  }

  function commit() {
    save();
    emit();
  }

  function currentRoute() {
    return HVE.workshop.route || state.route;
  }

  // A workshop with fewer translations must not overwrite the saved preference.
  function currentLang() {
    return HVE.workshop.langs.indexOf(state.lang) !== -1 ? state.lang : 'en';
  }

  function clearSkip(stepId) {
    if (!stepId) return;
    var list = state.skips[currentRoute()];
    var i = list.indexOf(stepId);
    if (i !== -1) list.splice(i, 1);
  }

  /* Pure progress helpers ------------------------------------------------- */

  function stepVisible(step, route) {
    return !step.routes || step.routes.indexOf(route) !== -1;
  }

  function collectChecks(blocks, route, out) {
    (blocks || []).forEach(function (b) {
      if (!b) return;
      if (b.type === 'check') out.push(b);
      else if (b.type === 'byRoute' && b.routes && b.routes[route]) collectChecks(b.routes[route], route, out);
    });
    return out;
  }

  function stepChecks(step, route) {
    return collectChecks(step.blocks, route, []);
  }

  function isRequired(mod, step) {
    return !mod.optional && !step.optional;
  }

  function stepStatus(step, route, checks, skips) {
    var list = stepChecks(step, route);
    var done = list.length > 0 && list.every(function (c) { return checks.indexOf(c.id) !== -1; });
    if (done) return 'done';
    if (skips.indexOf(step.id) !== -1) return 'skipped';
    return 'todo';
  }

  function emptyCount() {
    return { done: 0, skipped: 0, total: 0 };
  }

  function moduleProgress(mod, route, checks, skips) {
    var count = emptyCount();
    (mod.steps || []).forEach(function (step) {
      if (!stepVisible(step, route) || !isRequired(mod, step)) return;
      count.total += 1;
      var s = stepStatus(step, route, checks, skips);
      if (s === 'done') count.done += 1;
      else if (s === 'skipped') count.skipped += 1;
    });
    return count;
  }

  function overallProgress(modules, route, checks, skips) {
    var all = emptyCount();
    var core = emptyCount();
    var hero = emptyCount();
    modules.forEach(function (mod) {
      var c = moduleProgress(mod, route, checks, skips);
      [all, mod.group === 'hero' ? hero : core].forEach(function (t) {
        t.done += c.done;
        t.skipped += c.skipped;
        t.total += c.total;
      });
    });
    all.complete = all.total > 0 && all.done + all.skipped === all.total;
    core.complete = core.total > 0 && core.done + core.skipped === core.total;
    hero.complete = hero.total > 0 && hero.done + hero.skipped === hero.total;
    return { all: all, core: core, hero: hero };
  }

  function firstOpenStep(modules, route, checks, skips) {
    for (var i = 0; i < modules.length; i++) {
      var mod = modules[i];
      for (var j = 0; j < (mod.steps || []).length; j++) {
        var step = mod.steps[j];
        if (!stepVisible(step, route) || !isRequired(mod, step)) continue;
        if (stepStatus(step, route, checks, skips) === 'todo') return { module: mod, step: step };
      }
    }
    return null;
  }

  /* Public API ------------------------------------------------------------ */

  function collectKnown(modules) {
    var checks = {};
    var steps = {};
    var stepOf = {};
    modules.forEach(function (mod) {
      (mod.steps || []).forEach(function (step) {
        steps[step.id] = true;
        ROUTES.forEach(function (r) {
          stepChecks(step, r).forEach(function (c) { checks[c.id] = true; stepOf[c.id] = step.id; });
        });
      });
    });
    known.checks = checks;
    known.steps = steps;
    known.stepOf = stepOf;
  }

  /* With keepUnknown, saved IDs are kept as they are: content that failed to load must not erase progress. */
  function init(modules, opts) {
    collectKnown(modules || []);
    var raw = readStored();
    var hadLang = !!(raw && raw.v === 1 && LANGS.indexOf(raw.lang) !== -1);
    var allowed = { checks: known.checks, steps: known.steps };
    if (opts && opts.keepUnknown) { known.checks = null; known.steps = null; }
    state = sanitize(raw);
    known.checks = allowed.checks;
    known.steps = allowed.steps;
    if (!hadLang) state.lang = browserLang();

    var params;
    try {
      params = new root.URLSearchParams(root.location.search);
    } catch (e) {
      params = { get: function () { return null; } };
    }
    var qLang = params.get('lang');
    var qRoute = params.get('route');
    if (HVE.workshop.langs.indexOf(qLang) !== -1) state.lang = qLang;
    if (!HVE.workshop.route && ROUTES.indexOf(qRoute) !== -1) state.route = qRoute;
    facilitator = params.get('facilitator') === '1';
    save();
    return state;
  }

  HVE.store = {
    init: init,
    state: function () { return state; },
    route: currentRoute,
    subscribe: function (fn) {
      listeners.push(fn);
      return function () { listeners = listeners.filter(function (l) { return l !== fn; }); };
    },
    isFacilitator: function () { return facilitator; },
    storageAvailable: function () { return storageOk; },
    routes: ROUTES,
    lang: currentLang,
    effectiveTheme: function () {
      if (state.theme) return state.theme;
      try {
        return root.matchMedia && root.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      } catch (e) {
        return 'dark';
      }
    },
    setLang: function (lang) {
      if (HVE.workshop.langs.indexOf(lang) === -1) return;
      state.lang = lang;
      commit();
    },
    setRoute: function (route) {
      if (ROUTES.indexOf(route) === -1) return;
      state.route = route;
      commit();
    },
    /* null means "follow the system". */
    setTheme: function (theme) {
      if (theme !== null && THEMES.indexOf(theme) === -1) return;
      state.theme = theme;
      commit();
    },
    setContrast: function (contrast) {
      if (CONTRASTS.indexOf(contrast) === -1) return;
      state.contrast = contrast;
      commit();
    },
    setAccent: function (accent) {
      if (ACCENTS.indexOf(accent) === -1) return;
      state.accent = accent;
      commit();
    },
    setDepth: function (depth) {
      if (DEPTHS.indexOf(depth) === -1) return;
      state.depth = depth;
      commit();
    },
    appearance: function () {
      return {
        theme: state.theme,
        contrast: state.contrast,
        accent: state.accent,
        depth: state.depth,
        depthValue: DEPTH_VALUE[state.depth]
      };
    },
    contrasts: CONTRASTS,
    accents: ACCENTS,
    depths: DEPTHS,
    isChecked: function (id) { return state.checks[currentRoute()].indexOf(id) !== -1; },
    isSkipped: function (stepId) { return state.skips[currentRoute()].indexOf(stepId) !== -1; },
    setCheck: function (id, on) {
      var list = state.checks[currentRoute()];
      var i = list.indexOf(id);
      if (on && i === -1) list.push(id);
      if (!on && i !== -1) list.splice(i, 1);
      if (on && known.stepOf) clearSkip(known.stepOf[id]);
      commit();
    },
    /* Checks or clears every check ID of the step for the current route. */
    setStepChecked: function (step, on) {
      var list = state.checks[currentRoute()];
      stepChecks(step, currentRoute()).forEach(function (c) {
        var i = list.indexOf(c.id);
        if (on && i === -1) list.push(c.id);
        if (!on && i !== -1) list.splice(i, 1);
      });
      if (on) clearSkip(step.id);
      commit();
    },
    setSkipped: function (stepId, on) {
      var list = state.skips[currentRoute()];
      var i = list.indexOf(stepId);
      if (on && i === -1) list.push(stepId);
      if (!on && i !== -1) list.splice(i, 1);
      commit();
    },
    resetRoute: function () {
      var route = currentRoute();
      var steps = new Set();
      HVE.workshop.modules.forEach(function (mod) {
        mod.steps.forEach(function (step) { steps.add(step.id); });
      });
      state.checks[route] = state.checks[route].filter(function (id) { return !steps.has(known.stepOf[id]); });
      state.skips[route] = state.skips[route].filter(function (id) { return !steps.has(id); });
      commit();
    }
  };

  HVE.progress = {
    stepVisible: stepVisible,
    stepChecks: stepChecks,
    isRequired: isRequired,
    stepStatus: function (step, route) {
      return stepStatus(step, route, state.checks[route], state.skips[route]);
    },
    moduleProgress: function (mod, route) {
      return moduleProgress(mod, route, state.checks[route], state.skips[route]);
    },
    overall: function (modules, route) {
      return overallProgress(modules, route, state.checks[route], state.skips[route]);
    },
    firstOpenStep: function (modules, route) {
      return firstOpenStep(modules, route, state.checks[route], state.skips[route]);
    },
    /* Pure variants for tests and the validator. */
    pure: {
      stepStatus: stepStatus,
      moduleProgress: moduleProgress,
      overallProgress: overallProgress,
      firstOpenStep: firstOpenStep
    }
  };
})(typeof window !== 'undefined' ? window : this);
