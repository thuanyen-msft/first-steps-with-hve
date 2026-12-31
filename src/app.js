/*
 * Page assembly: header, hero, route cards, progress, side navigation, modules, completion card,
 * drawer, scrollspy, theme, and URL state. Runs after DOMContentLoaded; modules are registered by
 * the content files that load after this script.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var doc = root.document;

  var R;
  var stepIndex = {};
  var modIndexById = {};
  var spyItems = [];
  var drawerOpen = false;
  var drawerOpener = null;
  var navOpen = {};
  var navPinned = {};
  var spyModule = null;
  var BACKGROUND = ['#site-header', '#main', '.site-footer'];
  var last = { lang: null, route: null, theme: null, prog: null };
  var quietProgress = false;
  var rafPending = false;
  var mobileQuery = null;
  var contentIncomplete = false;
  var aids = null;

  var SHOW_PARTNER_LINK = false; // Re-enable after the partner workshop pilot.

  var ROUTE_KEYS = {
    app: { name: 'routeApp', short: 'routeAppShort', tag: 'routeAppTag' },
    cli: { name: 'routeCli', short: 'routeCliShort', tag: 'routeCliTag' },
    vscode: { name: 'routeVscode', short: 'routeVscodeShort', tag: 'routeVscodeTag' }
  };

  function $(sel, scope) { return (scope || doc).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); }
  function state() { return HVE.store.state(); }

  function plain(text) { return R.plain(text); }

  function modules() { return HVE.workshop.modules; }
  function route() { return HVE.store.route(); }
  function isPartner() { return HVE.workshop === HVE.workshops.partner; }

  function requestedWorkshop() {
    var name = new root.URLSearchParams(root.location.search).get('workshop');
    return name === 'partner' ? HVE.workshops.partner : HVE.workshops.first;
  }

  function switchWorkshop() {
    var next = requestedWorkshop();
    if (HVE.workshop === next) return;
    aids.close(false);
    closeDrawer(false);
    closeAppearance(false);
    HVE.workshop = next;
    spyModule = null;
    navOpen = {};
    navPinned = {};
    root.scrollTo({ top: 0, behavior: 'instant' });
    buildAll();
    var id = hashId();
    if (id && doc.getElementById(id)) {
      doc.getElementById(id).scrollIntoView({ behavior: 'instant' });
      focusTarget(id);
    } else focusTarget('workshop-title');
  }

  function workshopLink(name, number) {
    var current = HVE.workshop === HVE.workshops[name];
    var url = new root.URL(root.location.href);
    url.hash = '';
    if (name === 'partner') url.searchParams.set('workshop', name);
    else url.searchParams.delete('workshop');
    var link = R.el('a', {
      href: current ? '#top' : url.href, 'aria-current': current ? 'page' : null
    }, [number ? R.el('span', { 'aria-hidden': 'true' }, number) : null, R.ui(name)]);
    if (!current) link.addEventListener('click', function (e) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
      // Local file URLs do not always allow pushState with a changed query.
      if (root.location.protocol === 'file:') return;
      e.preventDefault();
      root.history.pushState(null, '', url.href);
      switchWorkshop();
    });
    return link;
  }

  function appendWorkshopMenu(parent) {
    if (!SHOW_PARTNER_LINK && !isPartner()) return;
    parent.appendChild(R.el('div', { class: 'workshops no-print', role: 'group', 'aria-label': R.ui('workshopMenu') }, [
      workshopLink('first', '01'), workshopLink('partner', '02')
    ]));
  }

  function buildIndex() {
    stepIndex = {};
    modIndexById = {};
    modules().forEach(function (mod, i) {
      modIndexById[mod.id] = i;
      (mod.steps || []).forEach(function (step) { stepIndex[step.id] = { step: step, mod: mod, modIndex: i }; });
    });
  }

  /* Appearance ------------------------------------------------------------ */

  function currentAppearanceValue(group) {
    var a = HVE.store.appearance();
    if (group === 'theme') return a.theme || 'system';
    return a[group];
  }

  function applyTheme() {
    var a = HVE.store.appearance();
    var html = doc.documentElement;
    html.setAttribute('data-theme', HVE.store.effectiveTheme());
    html.setAttribute('data-contrast', a.contrast);
    html.setAttribute('data-accent', a.accent);
    html.style.setProperty('--cm-shadow-depth', String(a.depthValue));
    $$('[data-appearance-group]').forEach(function (b) {
      var on = b.getAttribute('data-appearance-value') === currentAppearanceValue(b.getAttribute('data-appearance-group'));
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function appearanceGroup(label, group, items, pick, kind) {
    var wrap = R.el('div', { class: 'appearance-group' }, [R.el('p', { class: 'appearance-label', id: 'appearance-label-' + group }, label)]);
    var list = R.el('div', {
      class: kind === 'swatch' ? 'swatches' : 'segment', role: 'group', 'aria-labelledby': 'appearance-label-' + group
    });
    items.forEach(function (it) {
      var b = R.el('button', {
        type: 'button', class: kind === 'swatch' ? 'swatch swatch-' + it.key : 'segment-btn', id: 'btn-' + group + '-' + it.key,
        'data-appearance-group': group, 'data-appearance-value': it.key,
        'aria-pressed': it.key === currentAppearanceValue(group) ? 'true' : 'false',
        'aria-label': kind === 'swatch' ? it.label : null, title: kind === 'swatch' ? it.label : null
      }, kind === 'swatch' ? R.el('span', { class: 'swatch-check', 'aria-hidden': 'true' }) : it.label);
      b.addEventListener('click', function () { pick(it.key); });
      list.appendChild(b);
    });
    wrap.appendChild(list);
    return wrap;
  }

  function buildAppearance() {
    var S = HVE.store;
    var trigger = R.el('button', {
      type: 'button', class: 'icon-btn', id: 'btn-appearance', 'aria-controls': 'appearance-menu',
      'aria-expanded': 'false', 'aria-haspopup': 'dialog', 'aria-label': R.ui('appearance'), title: R.ui('appearance')
    }, [R.el('span', { 'aria-hidden': 'true' }, '◐')]);
    var menu = R.el('div', {
      class: 'appearance-menu', id: 'appearance-menu', role: 'dialog', 'aria-label': R.ui('appearance'), hidden: true
    }, [
      appearanceGroup(R.ui('theme'), 'theme', [
        { key: 'system', label: R.ui('themeSystem') }, { key: 'light', label: R.ui('themeLight') }, { key: 'dark', label: R.ui('themeDark') }
      ], function (k) { S.setTheme(k === 'system' ? null : k); }),
      appearanceGroup(R.ui('contrast'), 'contrast', [
        { key: 'standard', label: R.ui('contrastStandard') }, { key: 'high', label: R.ui('contrastHigh') }
      ], function (k) { S.setContrast(k); }),
      appearanceGroup(R.ui('accent'), 'accent', S.accents.map(function (k) {
        return { key: k, label: R.ui('accent' + k.charAt(0).toUpperCase() + k.slice(1)) };
      }), function (k) { S.setAccent(k); }, 'swatch'),
      appearanceGroup(R.ui('depth'), 'depth', [
        { key: 'flat', label: R.ui('depthFlat') }, { key: 'soft', label: R.ui('depthSoft') }, { key: 'raised', label: R.ui('depthRaised') }
      ], function (k) { S.setDepth(k); }),
      R.el('p', { class: 'appearance-help' }, R.ui('appearanceHelp'))
    ]);
    trigger.addEventListener('click', function () { if (menu.hidden) openAppearance(); else closeAppearance(true); });
    return R.el('div', { class: 'appearance' }, [trigger, menu]);
  }

  function openAppearance() {
    var menu = $('#appearance-menu');
    if (!menu) return;
    menu.hidden = false;
    $('#btn-appearance').setAttribute('aria-expanded', 'true');
    var first = $('[aria-pressed="true"]', menu) || $('button', menu);
    if (first) first.focus();
  }

  function closeAppearance(restore) {
    var menu = $('#appearance-menu');
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    var trigger = $('#btn-appearance');
    trigger.setAttribute('aria-expanded', 'false');
    if (restore) trigger.focus();
  }

  function onDocumentClick(e) {
    var menu = $('#appearance-menu');
    if (!menu || menu.hidden) return;
    if (e.target.closest && (e.target.closest('#appearance-menu') || e.target.closest('#btn-appearance'))) return;
    closeAppearance(false);
  }

  /* Header ---------------------------------------------------------------- */

  function segment(label, items, current, onPick, idPrefix) {
    var group = R.el('div', { class: 'segment', role: 'group', 'aria-label': label });
    items.forEach(function (it) {
      var b = R.el('button', {
        type: 'button', class: 'segment-btn', id: idPrefix + it.key,
        title: it.title, 'aria-label': it.title, lang: it.lang,
        'aria-pressed': it.key === current ? 'true' : 'false'
      }, it.label);
      b.addEventListener('click', function () { onPick(it.key); });
      group.appendChild(b);
    });
    return group;
  }

  function languagePicker(prefix) {
    return segment(R.ui('language'), HVE.workshop.langs.map(function (code) {
      return { key: code, lang: code, label: code.toUpperCase(), title: HVE.languages[code] };
    }), HVE.store.lang(), HVE.store.setLang, prefix);
  }

  function buildHeader() {
    var s = state();
    var menuBtn = R.el('button', {
      type: 'button', class: 'icon-btn menu-btn', id: 'btn-menu',
      'aria-controls': 'side-nav', 'aria-expanded': 'false', 'aria-label': R.ui('menu')
    }, [R.el('span', { 'aria-hidden': 'true' }, '☰')]);
    menuBtn.addEventListener('click', function () { openDrawer(menuBtn); });

    var pill = R.el('a', { class: 'pill', href: '#progress', id: 'progress-pill' }, [
      R.el('span', { class: 'pill-label' }, R.ui('progressLabel') + ' '),
      R.el('strong', { class: 'pill-value' }, '0%')
    ]);

    return R.el('header', { class: 'site-header', id: 'site-header' }, [
      menuBtn,
      R.el('a', { class: 'brand', href: '#top' }, [
        R.el('span', { class: 'brand-mark', 'aria-hidden': 'true' }, 'H'),
        R.el('span', { class: 'brand-name' }, R.ui('siteName'))
      ]),
      R.el('div', { class: 'header-controls' }, [
        HVE.workshop.route ? null : segment(R.ui('route'), HVE.store.routes.map(function (r) {
          return { key: r, label: R.ui(ROUTE_KEYS[r].short) };
        }), s.route, function (r) { HVE.store.setRoute(r); }, 'btn-route-'),
        languagePicker('btn-lang-')
      ]),
      R.el('div', { class: 'header-tools' }, aids.headerTools().concat([buildAppearance(), pill]))
    ]);
  }

  /* Hero, routes, progress ------------------------------------------------ */

  function firstStepId() {
    var flat = R.flatSteps(modules(), route());
    return flat.length ? flat[0].id : 'progress';
  }

  function buildResetControl() {
    var wrap = R.el('div', { class: 'reset' });
    function showButton(refocus) {
      wrap.textContent = '';
      var b = R.el('button', { type: 'button', class: 'btn btn-ghost' }, R.ui('resetRoute'));
      b.addEventListener('click', showConfirm);
      wrap.appendChild(b);
      if (refocus) b.focus();
    }
    function showConfirm() {
      wrap.textContent = '';
      var ok = R.el('button', { type: 'button', class: 'btn btn-danger' }, R.ui('resetRoute'));
      var cancel = R.el('button', { type: 'button', class: 'btn btn-ghost' }, R.ui('cancel'));
      ok.addEventListener('click', function () {
        quietProgress = true;
        try { HVE.store.resetRoute(); } finally { quietProgress = false; }
        R.announce(R.ui('resetDone'));
        // Reset removes the completion card's controls. Move focus to the remaining progress panel.
        if (wrap.isConnected) showButton(true);
        else goTo('progress');
      });
      cancel.addEventListener('click', function () { showButton(true); });
      wrap.appendChild(R.el('p', { class: 'reset-text', role: 'alert' }, R.ui('resetConfirm')));
      wrap.appendChild(ok);
      wrap.appendChild(cancel);
      ok.focus();
    }
    showButton();
    return wrap;
  }

  function buildHero() {
    var heroScene = HVE.scenes && HVE.scenes[HVE.workshop.hero];
    var art = R.el('div', { class: 'hero-art', 'aria-hidden': heroScene ? null : 'true' });
    if (heroScene) {
      var svg = heroScene.draw(R.svgHelper);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', R.t(heroScene.alt));
      art.appendChild(svg);
    }
    var start = R.el('a', { class: 'btn btn-primary btn-large', href: '#' + firstStepId(), id: 'btn-start' }, R.ui('startLab'));
    var cont = R.el('button', { type: 'button', class: 'btn btn-primary btn-large', id: 'btn-continue', hidden: true }, R.ui('continueLab'));
    cont.addEventListener('click', goContinue);

    return R.el('section', { class: 'hero', id: 'top' }, [
      R.el('div', { class: 'hero-copy' }, [
        R.el('p', { class: 'eyebrow' }, R.ui('heroEyebrow')),
        R.el('h1', { id: 'workshop-title' }, R.ui(isPartner() ? 'partner' : 'first')),
        R.el('p', { class: 'lead' }, R.ui('heroLead')),
        R.el('div', { class: 'hero-actions' }, [cont, start]),
        R.el('p', { class: 'hero-status', 'data-hero-status': '' })
      ]),
      art
    ]);
  }

  function buildRoutes() {
    var s = state();
    var grid = R.el('div', { class: 'route-seg', role: 'group', 'aria-labelledby': 'routes-title' });
    HVE.store.routes.forEach(function (r) {
      var keys = ROUTE_KEYS[r];
      var card = R.el('button', {
        type: 'button', class: 'route-opt', id: 'card-route-' + r, 'data-route': r,
        'aria-pressed': r === s.route ? 'true' : 'false'
      }, [
        R.el('span', { class: 'route-name' }, R.ui(keys.name)),
        R.el('span', { class: 'route-tag' }, R.ui(keys.tag)),
        R.el('span', { class: 'route-count' }, '')
      ]);
      card.addEventListener('click', function () { HVE.store.setRoute(r); });
      grid.appendChild(card);
    });
    return R.el('section', { class: 'routes' }, [
      R.el('div', { class: 'routes-head' }, [
        R.el('h2', { id: 'routes-title' }, R.ui('chooseRoute')),
        R.el('p', { class: 'muted' }, R.ui('chooseRouteHelp'))
      ]),
      grid
    ]);
  }

  function meter(id) {
    return R.el('div', { class: 'meter-row' }, [
      R.el('span', { class: 'meter-label', 'data-meter-label': id }),
      R.el('div', { class: 'meter', role: 'presentation' }, R.el('span', { class: 'meter-fill', 'data-meter': id })),
      R.el('span', { class: 'meter-text', 'data-meter-text': id })
    ]);
  }

  function buildProgress() {
    return R.el('section', { class: 'progress-panel', id: 'progress', tabindex: '-1', 'aria-labelledby': 'progress-title' }, [
      R.el('h2', { id: 'progress-title' }, R.ui('progressLabel')),
      R.el('p', { class: 'progress-summary', 'data-progress-summary': '' }),
      meter('all'),
      meter('core'),
      meter('hero'),
      buildResetControl()
    ]);
  }

  /* Navigation ------------------------------------------------------------ */

  function buildNavPrefs() {
    var s = state();
    return R.el('div', { class: 'nav-prefs', role: 'group', 'aria-label': R.ui('navSettings') }, [
      HVE.workshop.route ? null : segment(R.ui('route'), HVE.store.routes.map(function (r) {
        return { key: r, label: R.ui(ROUTE_KEYS[r].short) };
      }), s.route, function (r) { HVE.store.setRoute(r); }, 'nav-route-'),
      languagePicker('nav-lang-')
    ]);
  }

  function setModuleOpen(modId, open) {
    navOpen[modId] = open;
    var btn = $('[data-nav-toggle="' + modId + '"]');
    var list = doc.getElementById('nav-list-' + modId);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (list) list.hidden = !open;
  }

  function toggleModule(modId) {
    var open = !navOpen[modId];
    setModuleOpen(modId, open);
    navPinned[modId] = open;
  }

  function buildNav() {
    var nav = R.el('nav', { class: 'side-nav', id: 'side-nav', 'aria-label': R.ui('navLabel') });
    var closeBtn = R.el('button', { type: 'button', class: 'icon-btn nav-close', 'aria-label': R.ui('closeMenu') }, [R.el('span', { 'aria-hidden': 'true' }, '×')]);
    closeBtn.addEventListener('click', function () { closeDrawer(true); });
    nav.appendChild(closeBtn);
    appendWorkshopMenu(nav);
    nav.appendChild(buildNavPrefs());
    nav.appendChild(aids.navTools());

    var lastGroup = null;
    modules().forEach(function (mod, i) {
      var steps = R.visibleSteps(mod, route());
      if (!steps.length) return;
      var group = R.groupLabel(mod, i);
      if (group !== lastGroup) {
        nav.appendChild(R.el('p', { class: 'nav-group' }, group));
        lastGroup = group;
      }
      var title = plain(R.t(mod.title));
      var listId = 'nav-list-' + mod.id;
      var open = !!navOpen[mod.id];
      var toggle = R.el('button', {
        type: 'button', class: 'nav-toggle', 'data-nav-toggle': mod.id, 'aria-controls': listId,
        'aria-expanded': open ? 'true' : 'false', 'aria-label': R.ui('navToggle', { title: title })
      }, R.el('span', { class: 'nav-chev', 'aria-hidden': 'true' }));
      toggle.addEventListener('click', function () { toggleModule(mod.id); });
      var link = R.el('a', { class: 'nav-module', href: '#' + mod.id, 'data-nav-module': mod.id }, [
        R.el('span', { class: 'nav-num' }, 'M' + i),
        R.el('span', { class: 'nav-title' }, title)
      ]);
      var count = R.el('span', { class: 'nav-count', 'data-nav-count': mod.id, 'data-state': 'todo' }, [
        R.el('span', { class: 'ring', 'aria-hidden': 'true' }),
        R.el('span', { class: 'nav-count-text', 'aria-hidden': 'true' }),
        R.el('span', { class: 'sr-only nav-count-sr' })
      ]);
      var list = R.el('ul', { class: 'nav-steps', id: listId, hidden: !open });
      steps.forEach(function (step) {
        var optional = mod.optional || step.optional;
        list.appendChild(R.el('li', null, R.el('a', { class: 'nav-step', href: '#' + step.id, 'data-nav-step': step.id }, [
          R.el('span', { class: 'nav-state', 'aria-hidden': 'true' }),
          R.el('span', { class: 'nav-text' }, plain(R.t(step.title))),
          optional ? R.el('span', { class: 'nav-opt' }, R.ui('optionalBadge')) : null,
          R.el('span', { class: 'sr-only nav-status' })
        ])));
      });
      nav.appendChild(R.el('div', { class: 'nav-mod', 'data-nav-mod': mod.id }, [
        R.el('div', { class: 'nav-mod-head' }, [toggle, link, count]),
        list
      ]));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a') && isMobile()) closeDrawer(false);
    });
    return nav;
  }

  /* Main content ---------------------------------------------------------- */

  function sourceLink(guide) {
    var item = guide ? (isPartner() ? 'urlPartner' : 'urlHveGuide') : 'urlHve';
    return R.el('a', { href: HVE.refs.items[item].value, target: '_blank', rel: 'noopener noreferrer' },
      R.ui(guide ? 'completeGuides' : 'footerHve'));
  }

  function buildComplete() {
    return R.el('section', { class: 'complete-card', id: 'complete', tabindex: '-1', hidden: true, 'aria-labelledby': 'complete-title' }, [
      R.el('h2', { id: 'complete-title' }, R.ui('completeTitle')),
      R.el('p', null, R.ui('completeLead')),
      R.el('div', { class: 'complete-skipped', 'data-complete-skipped': '' }),
      R.el('h3', null, R.ui('completeNext')),
      R.el('ul', { class: 'links' }, [
        isPartner() || SHOW_PARTNER_LINK ? R.el('li', null, workshopLink(isPartner() ? 'first' : 'partner')) : null,
        R.el('li', null, sourceLink(false)),
        R.el('li', null, sourceLink(true))
      ])
    ]);
  }

  function buildMain() {
    var main = R.el('main', { id: 'main', tabindex: '-1' });
    appendWorkshopMenu(main);
    var facilitator = HVE.store.isFacilitator();
    if (facilitator) {
      main.appendChild(R.el('p', { class: 'facilitator-banner', role: 'note' }, [
        R.ui('facilitatorBanner') + '. ', R.el('a', { href: '#agenda' }, R.ui('agendaOpen'))
      ]));
    }
    main.appendChild(R.el('p', { class: 'print-head' }, [R.ui(isPartner() ? 'partner' : 'first'), R.ui(ROUTE_KEYS[route()].name), HVE.store.lang().toUpperCase()].join(' · ')));
    main.appendChild(buildHero());
    if (!HVE.workshop.route) main.appendChild(buildRoutes());
    main.appendChild(aids.buildRoadmap());
    if (facilitator) main.appendChild(R.renderAgenda(modules(), route()));
    var flat = R.flatSteps(modules(), route());
    var holder = R.el('div', { class: 'modules' });
    modules().forEach(function (mod, i) {
      var sec = R.renderModule(mod, i, flat);
      if (sec) holder.appendChild(sec);
    });
    main.appendChild(holder);
    main.appendChild(buildComplete());
    main.appendChild(buildProgress());
    return main;
  }

  /* Verification labels on the steps of the current route, for the footer. */
  function labelCounts() {
    var counts = { documented: 0, alpha: 0 };
    modules().forEach(function (mod) {
      R.visibleSteps(mod, route()).forEach(function (step) {
        if (step.verification) counts[step.verification.status === 'alpha' ? 'alpha' : 'documented'] += 1;
      });
    });
    return counts;
  }

  function buildFooter() {
    var meta = isPartner() ? HVE.refs.items.urlPartner : HVE.refs.meta;
    return R.el('footer', { class: 'site-footer' }, [
      R.el('p', null, R.ui('footerAttribution')),
      R.el('p', { class: 'muted' }, R.ui('footerVerified', { date: meta.verified })),
      R.el('p', { class: 'muted' }, R.ui('footerLabels', labelCounts())),
      R.el('p', { class: 'no-print' }, R.el('button', { type: 'button', class: 'btn btn-ghost btn-small', 'data-print-scope': 'all' }, R.ui('printAll'))),
      R.el('p', null, [
        sourceLink(isPartner()),
        R.el('span', { class: 'no-print' }, ' · '),
        R.el('a', { class: 'no-print', href: '#top' }, R.ui('scrollTop'))
      ])
    ]);
  }

  /* Print ------------------------------------------------------------------ */

  /* A print button names its scope (all, agenda, or module:<id>) and opens the browser print dialog. beforeprint applies
     the scope, the light theme and the open "Why?" notes; afterprint undoes all three. Ctrl+P with no button prints all. */
  var printScope = null;

  function onPrintClick(e) {
    var btn = e.target.closest && e.target.closest('[data-print-scope]');
    if (!btn) return;
    printScope = btn.getAttribute('data-print-scope');
    root.print();
  }

  function onBeforePrint() {
    var scope = printScope || 'all';
    var id = scope.indexOf('module:') === 0 ? scope.slice(7) : null;
    var target = id ? $('[data-module-id="' + id + '"]') : null;
    printScope = null;
    doc.documentElement.setAttribute('data-print', target ? 'module' : scope === 'agenda' ? 'agenda' : 'all');
    if (target) target.setAttribute('data-print-on', '');
    doc.documentElement.setAttribute('data-theme', 'light');
    $$('details.why:not([open])').forEach(function (d) { d.setAttribute('open', ''); d.setAttribute('data-print-open', ''); });
  }

  function onAfterPrint() {
    doc.documentElement.removeAttribute('data-print');
    $$('[data-print-on]').forEach(function (n) { n.removeAttribute('data-print-on'); });
    $$('details[data-print-open]').forEach(function (d) { d.removeAttribute('open'); d.removeAttribute('data-print-open'); });
    applyTheme();
  }

  /* Refresh of dynamic state ---------------------------------------------- */

  function setMeter(id, count, label) {
    var fill = $('[data-meter="' + id + '"]');
    var txt = $('[data-meter-text="' + id + '"]');
    var lab = $('[data-meter-label="' + id + '"]');
    var pct = count.total ? Math.round(((count.done + count.skipped) / count.total) * 100) : 0;
    if (fill) fill.style.width = pct + '%';
    if (txt) txt.textContent = pct + '%';
    if (lab) lab.textContent = label;
  }

  function refresh() {
    var route = HVE.store.route();
    var P = HVE.progress;

    $$('input[data-check-id]').forEach(function (input) {
      input.checked = HVE.store.isChecked(input.getAttribute('data-check-id'));
    });

    $$('.step').forEach(function (stepEl) {
      var entry = stepIndex[stepEl.getAttribute('data-step-id')];
      if (!entry) return;
      var status = P.stepStatus(entry.step, route);
      stepEl.setAttribute('data-status', status);
      $('.badge-done', stepEl).hidden = status !== 'done';
      $('.badge-skipped', stepEl).hidden = status !== 'skipped';
      var toggle = $('.step-toggle', stepEl);
      toggle.setAttribute('aria-pressed', status === 'done' ? 'true' : 'false');
      $('.btn-label', toggle).textContent = R.ui(status === 'done' ? 'markStepUndone' : 'markStepDone');
      var skip = $('.step-skip', stepEl);
      var skipped = HVE.store.isSkipped(entry.step.id);
      skip.setAttribute('aria-pressed', skipped ? 'true' : 'false');
      $('.btn-label', skip).textContent = R.ui(skipped ? 'unskipStep' : 'skipStep');
      skip.hidden = status === 'done';
    });

    $$('[data-nav-step]').forEach(function (a) {
      var entry = stepIndex[a.getAttribute('data-nav-step')];
      var status = entry ? P.stepStatus(entry.step, route) : 'todo';
      a.setAttribute('data-status', status);
      $('.nav-status', a).textContent = status === 'done' ? R.ui('doneBadge') : status === 'skipped' ? R.ui('skippedBadge') : '';
    });

    $$('[data-nav-count]').forEach(function (c) {
      var mod = modules()[modIndexById[c.getAttribute('data-nav-count')]];
      var count = P.moduleProgress(mod, route);
      var finished = count.done + count.skipped;
      var text = $('.nav-count-text', c);
      var sr = $('.nav-count-sr', c);
      if (!count.total) {
        c.setAttribute('data-state', 'optional');
        text.textContent = R.ui('optionalBadge');
        sr.textContent = R.ui('optionalBadge');
        return;
      }
      var pct = Math.round((finished / count.total) * 100);
      $('.ring', c).style.setProperty('--p', String(pct));
      c.setAttribute('data-state', finished >= count.total ? 'done' : finished ? 'part' : 'todo');
      text.textContent = finished + '/' + count.total + (count.skipped ? ' · ' + R.ui('navSkippedHint', { n: count.skipped }) : '');
      sr.textContent = R.ui('progressText', { done: count.done, total: count.total, skipped: count.skipped });
    });

    $$('.module').forEach(function (secEl) {
      var mod = modules()[modIndexById[secEl.getAttribute('data-module-id')]];
      var count = P.moduleProgress(mod, route);
      var pct = count.total ? Math.round(((count.done + count.skipped) / count.total) * 100) : 0;
      $('.meter-fill', secEl).style.width = pct + '%';
      $('.module-progress-text', secEl).textContent = mod.optional
        ? R.ui('optionalBadge')
        : R.ui('progressText', { done: count.done, total: count.total, skipped: count.skipped });
    });

    var o = P.overall(modules(), route);
    setMeter('all', o.all, R.ui('progressLabel'));
    setMeter('core', o.core, R.ui('progressCore'));
    setMeter('hero', o.hero, R.ui('progressHero'));
    var summary = R.ui('progressText', { done: o.all.done, total: o.all.total, skipped: o.all.skipped });
    var sumEl = $('[data-progress-summary]');
    if (sumEl) sumEl.textContent = summary;
    var pillValue = $('#progress-pill .pill-value');
    if (pillValue) {
      var pct = o.all.total ? Math.round(((o.all.done + o.all.skipped) / o.all.total) * 100) : 0;
      pillValue.textContent = pct + '%';
      $('#progress-pill').setAttribute('aria-label', R.ui('progressLabel') + ': ' + summary);
    }

    if (!HVE.workshop.route) HVE.store.routes.forEach(function (r) {
      var count = P.overall(modules(), r).all;
      var cardEl = $('#card-route-' + r + ' .route-count');
      if (cardEl) cardEl.textContent = R.ui('routeCount', { done: count.done + count.skipped, total: count.total });
    });

    var started = o.all.done + o.all.skipped > 0;
    var cont = $('#btn-continue');
    if (cont) cont.hidden = !(started && (P.firstOpenStep(modules(), route) || o.all.complete));
    var startBtn = $('#btn-start');
    if (startBtn) {
      startBtn.textContent = R.ui(started ? 'goFirstStep' : 'startLab');
      startBtn.className = 'btn btn-large ' + (started ? 'btn-secondary' : 'btn-primary');
    }
    var heroStatus = $('[data-hero-status]');
    if (heroStatus) heroStatus.textContent = summary;

    updateComplete(o);
    aids.refreshRoadmap();
  }

  function updateComplete(o) {
    var card = $('#complete');
    if (!card) return;
    var wasHidden = card.hidden;
    card.hidden = !o.all.complete;
    var box = $('[data-complete-skipped]', card);
    box.textContent = '';
    if (o.all.complete) {
      var skipped = [];
      modules().forEach(function (mod) {
        R.visibleSteps(mod, route()).forEach(function (step) {
          if (HVE.progress.isRequired(mod, step) && HVE.progress.stepStatus(step, route()) === 'skipped') skipped.push(step);
        });
      });
      if (skipped.length) {
        box.appendChild(R.el('h3', null, R.ui('completeSkipped')));
        box.appendChild(R.el('ul', { class: 'links' }, skipped.map(function (step) {
          return R.el('li', null, R.el('a', { href: '#' + step.id }, plain(R.t(step.title))));
        })));
      }
      if (!$('.reset', card)) card.appendChild(buildResetControl());
      if (wasHidden) R.announce(R.ui('completeTitle'));
    } else {
      var r = $('.reset', card);
      if (r) r.parentNode.removeChild(r);
    }
  }

  /* Navigation actions ---------------------------------------------------- */

  function goTo(id) {
    var target = doc.getElementById(id);
    if (!target) return;
    if (root.location.hash !== '#' + id) root.location.hash = '#' + id;
    else { target.scrollIntoView(); focusTarget(id); }
  }

  function goContinue() {
    var open = HVE.progress.firstOpenStep(modules(), route());
    goTo(open ? open.step.id : 'complete');
  }

  function focusTarget(id) {
    var target = doc.getElementById(id);
    if (!target) return;
    var focusEl = target;
    if (target.classList.contains('step')) focusEl = $('.step-title', target) || target;
    else if (target.classList.contains('module')) focusEl = $('.module-title', target) || target;
    if (focusEl.getAttribute('tabindex') == null) focusEl.setAttribute('tabindex', '-1');
    try { focusEl.focus({ preventScroll: true }); } catch (e) { focusEl.focus(); }
  }

  function hashId() {
    try { return decodeURIComponent((root.location.hash || '').slice(1)); } catch (e) { return ''; }
  }

  function onHash() {
    var id = hashId();
    if (id) focusTarget(id);
  }

  /* Scrollspy ------------------------------------------------------------- */

  function collectSpy() {
    spyItems = $$('.step').map(function (el) { return el; });
  }

  function updateSpy() {
    rafPending = false;
    if (!spyItems.length) return;
    var header = $('#site-header');
    var threshold = (header ? header.offsetHeight : 64) + 90;
    var current = null;
    for (var i = 0; i < spyItems.length; i++) {
      if (spyItems[i].getBoundingClientRect().top <= threshold) current = spyItems[i];
      else break;
    }
    var atBottom = root.innerHeight + root.scrollY >= doc.documentElement.scrollHeight - 2;
    if (atBottom && root.scrollY > 0) current = spyItems[spyItems.length - 1];
    $$('[aria-current="location"]').forEach(function (a) { a.removeAttribute('aria-current'); });
    $$('.nav-mod[data-current]').forEach(function (m) { m.removeAttribute('data-current'); });
    if (!current) return;
    var entry = stepIndex[current.getAttribute('data-step-id')];
    if (entry) {
      if (entry.mod.id !== spyModule) {
        if (spyModule && !navPinned[spyModule]) setModuleOpen(spyModule, false);
        spyModule = entry.mod.id;
        setModuleOpen(spyModule, true);
      }
      var curMod = $('[data-nav-mod="' + spyModule + '"]');
      if (curMod) curMod.setAttribute('data-current', 'true');
    }
    var link = $('[data-nav-step="' + current.getAttribute('data-step-id') + '"]');
    if (link) {
      link.setAttribute('aria-current', 'location');
      if (!isMobile()) keepNavVisible($('#side-nav'), link);
    }
  }

  function keepNavVisible(nav, link) {
    if (!nav || !link || link.offsetParent === null) return;
    var nr = nav.getBoundingClientRect();
    var lr = link.getBoundingClientRect();
    if (lr.top < nr.top + 40 || lr.bottom > nr.bottom - 40) nav.scrollTop += lr.top - nr.top - nr.height / 3;
  }

  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    root.requestAnimationFrame(updateSpy);
  }

  /* A scrollable table region is a tab stop only while it actually overflows. */
  function syncTableFocus() {
    $$('.table-wrap').forEach(function (w) {
      var overflows = w.scrollWidth > w.clientWidth + 1;
      if (overflows) w.setAttribute('tabindex', '0');
      else w.removeAttribute('tabindex');
    });
  }

  function onResize() {
    onScroll();
    syncTableFocus();
  }

  function currentAnchor() {
    var header = $('#site-header');
    var threshold = (header ? header.offsetHeight : 64) + 90;
    var found = null;
    for (var i = 0; i < spyItems.length; i++) {
      var top = spyItems[i].getBoundingClientRect().top;
      if (top <= threshold) found = { id: spyItems[i].id, top: top };
      else break;
    }
    return found;
  }

  /* Drawer ---------------------------------------------------------------- */

  function isMobile() { return !!(mobileQuery && mobileQuery.matches); }

  function setBackgroundInert(on) {
    BACKGROUND.forEach(function (sel) {
      var n = $(sel);
      if (!n) return;
      if (on) n.setAttribute('inert', '');
      else n.removeAttribute('inert');
    });
  }

  function syncNavMode() {
    var nav = $('#side-nav');
    var menu = $('#btn-menu');
    if (!nav) return;
    if (isMobile() && !drawerOpen) nav.setAttribute('inert', '');
    else nav.removeAttribute('inert');
    if (!isMobile()) {
      drawerOpen = false;
      setBackgroundInert(false);
      nav.classList.remove('is-open');
      nav.removeAttribute('role');
      nav.removeAttribute('aria-modal');
      var bd = $('#backdrop');
      if (bd) bd.hidden = true;
      if (menu) menu.setAttribute('aria-expanded', 'false');
    }
  }

  function focusables(container) {
    return $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', container).filter(function (n) {
      return !n.hidden && n.offsetParent !== null;
    });
  }

  function openDrawer(opener, keepFocus) {
    var nav = $('#side-nav');
    if (!nav) return;
    drawerOpen = true;
    drawerOpener = opener || null;
    nav.removeAttribute('inert');
    nav.classList.add('is-open');
    nav.setAttribute('role', 'dialog');
    nav.setAttribute('aria-modal', 'true');
    setBackgroundInert(true);
    $('#backdrop').hidden = false;
    $('#btn-menu').setAttribute('aria-expanded', 'true');
    keepNavVisible(nav, $('[aria-current="location"]', nav));
    if (keepFocus) return;
    var f = focusables(nav);
    if (f.length) f[0].focus();
  }

  function closeDrawer(restore) {
    var nav = $('#side-nav');
    if (!nav || !drawerOpen) return;
    drawerOpen = false;
    setBackgroundInert(false);
    nav.classList.remove('is-open');
    nav.removeAttribute('role');
    nav.removeAttribute('aria-modal');
    $('#backdrop').hidden = true;
    $('#btn-menu').setAttribute('aria-expanded', 'false');
    syncNavMode();
    if (restore && drawerOpener) drawerOpener.focus();
  }

  function onKeydown(e) {
    if (aids && aids.onKeydown(e)) return;
    if (e.key === 'Escape') {
      var menu = $('#appearance-menu');
      if (menu && !menu.hidden) { e.preventDefault(); closeAppearance(true); return; }
    }
    if (!drawerOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(true); return; }
    if (e.key !== 'Tab') return;
    var nav = $('#side-nav');
    var f = focusables(nav);
    if (!f.length) return;
    var first = f[0];
    var lastEl = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && doc.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    else if (!nav.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
  }

  /* Build and update ------------------------------------------------------ */

  function updateDocument() {
    doc.documentElement.setAttribute('lang', HVE.store.lang());
    doc.title = R.ui('pageTitle');
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', R.ui('pageDescription'));
    var skip = $('#skip-link');
    if (skip) skip.textContent = R.ui('skipToContent');
  }

  function buildAll() {
    var app = $('#app');
    var focusId = doc.activeElement && doc.activeElement.id ? doc.activeElement.id : null;
    var appearanceWasOpen = !!($('#appearance-menu') && !$('#appearance-menu').hidden);
    var drawerWasOpen = drawerOpen && isMobile();
    var anchor = currentAnchor();
    var scrollY = root.pageYOffset;

    buildIndex();
    updateDocument();
    app.textContent = '';
    drawerOpen = false;

    app.appendChild(buildHeader());
    var layout = R.el('div', { class: 'layout' }, [
      buildNav(), R.el('div', { class: 'backdrop', id: 'backdrop', hidden: true }), buildMain(), buildFooter()
    ]);
    app.appendChild(layout);
    $('#backdrop').addEventListener('click', function () { closeDrawer(true); });

    last.lang = HVE.store.lang();
    last.route = route();
    last.prog = progressKey();
    applyTheme();
    syncNavMode();
    if (drawerWasOpen) openDrawer($('#btn-menu'), true);
    collectSpy();
    refresh();

    if (!HVE.store.storageAvailable()) {
      var warn = R.el('p', { class: 'storage-warning', role: 'status' }, R.ui('storageBlocked'));
      var main = $('#main');
      main.insertBefore(warn, main.firstChild);
    }
    if (contentIncomplete) {
      var loadWarn = R.el('p', { class: 'storage-warning', role: 'alert' }, R.ui('loadError'));
      var mainEl = $('#main');
      mainEl.insertBefore(loadWarn, mainEl.firstChild);
    }

    if (anchor && doc.getElementById(anchor.id)) {
      var now = doc.getElementById(anchor.id).getBoundingClientRect().top;
      root.scrollBy({ top: now - anchor.top, left: 0, behavior: 'instant' });
    } else if (scrollY) {
      root.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
    }
    if (focusId && doc.getElementById(focusId)) doc.getElementById(focusId).focus({ preventScroll: true });
    if (appearanceWasOpen) {
      var rebuilt = $('#appearance-menu');
      if (rebuilt) { rebuilt.hidden = false; $('#btn-appearance').setAttribute('aria-expanded', 'true'); }
    }
    syncTableFocus();
    updateSpy();
  }

  function progressKey() {
    var o = HVE.progress.overall(modules(), route()).all;
    return o.done + '/' + o.total + '/' + o.skipped;
  }

  function onStoreChange() {
    if (HVE.store.lang() !== last.lang) {
      buildAll();
      R.announce(R.ui('pageTitle'));
      return;
    }
    if (route() !== last.route) {
      buildAll();
      return;
    }
    applyTheme();
    refresh();
    /* Only a change in the counts is announced: a theme or depth change, or a reset (which announces itself), is not progress. */
    var key = progressKey();
    if (key === last.prog) return;
    last.prog = key;
    if (quietProgress) return;
    var o = HVE.progress.overall(modules(), route()).all;
    R.announce(R.ui('progressText', { done: o.done, total: o.total, skipped: o.skipped }));
  }

  /* ?lang and ?route set the choice for the first load and are saved by the store. They are then removed
     from the address, so a later reload keeps what the learner picked instead of the link's value. */
  function dropLaunchParams() {
    try {
      var loc = root.location;
      var p = new root.URLSearchParams(loc.search);
      if (!p.has('lang') && !p.has('route')) return;
      p.delete('lang');
      p.delete('route');
      var q = p.toString();
      root.history.replaceState(null, '', loc.pathname + (q ? '?' + q : '') + loc.hash);
    } catch (e) { /* the address stays as it is */ }
  }

  function start() {
    R = HVE.render;
    if (!R || !HVE.store || !HVE.ui || !HVE.refs || !HVE.aids) {
      var app0 = doc.getElementById('app');
      if (app0) app0.textContent = 'The lab failed to load. Reload the page.';
      return;
    }
    HVE.workshop = requestedWorkshop();
    var first = HVE.workshops.first.modules;
    var partner = HVE.workshops.partner.modules;
    var expectedCount = $$('script[src^="content/m"]').length;
    contentIncomplete = !first.length || first.length < expectedCount || !partner.length;
    HVE.store.init(first.concat(partner), { keepUnknown: contentIncomplete });
    dropLaunchParams();
    aids = HVE.aids.create({
      R: R, modules: modules, plain: plain, goTo: goTo,
      beforeOpen: function () { closeAppearance(false); closeDrawer(false); },
      currentModuleId: function () { return spyModule; },
      routeName: function () { return R.ui(ROUTE_KEYS[route()].name); }
    });
    mobileQuery = root.matchMedia ? root.matchMedia('(max-width: 959px)') : null;
    buildAll();
    HVE.store.subscribe(onStoreChange);
    root.addEventListener('popstate', switchWorkshop);
    root.addEventListener('hashchange', onHash);
    root.addEventListener('scroll', onScroll, { passive: true });
    root.addEventListener('resize', onResize, { passive: true });
    doc.addEventListener('keydown', onKeydown);
    doc.addEventListener('click', onDocumentClick);
    doc.addEventListener('click', onPrintClick);
    root.addEventListener('beforeprint', onBeforePrint);
    root.addEventListener('afterprint', onAfterPrint);
    if (mobileQuery && mobileQuery.addEventListener) mobileQuery.addEventListener('change', syncNavMode);
    try {
      var scheme = root.matchMedia('(prefers-color-scheme: light)');
      if (scheme.addEventListener) scheme.addEventListener('change', function () {
        if (!state().theme) applyTheme();
      });
    } catch (e) { /* theme follows the system best effort */ }
    if (root.location.hash) {
      root.setTimeout(function () {
        var id = hashId();
        var t = id ? doc.getElementById(id) : null;
        if (t) { t.scrollIntoView(); focusTarget(id); }
      }, 0);
    }
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();

  HVE.app = { goTo: goTo, refresh: refresh };
})(typeof window !== 'undefined' ? window : this);
