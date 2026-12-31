/*
 * Reading aids (P12): the roadmap on the home page, the help dialog, and the jump palette.
 * HVE.aids.create(env) is called once by app.js. env supplies the page state (modules, plain, goTo),
 * a hook that closes other overlays before a dialog opens, and the current module id.
 * Everything is built with textContent through render.js; nothing from content becomes HTML.
 * The dialogs are modal: the page behind them is inert, focus is trapped, Escape closes them, and focus returns
 * to the control that opened them.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var doc = root.document;

  var INERT = ['#skip-link', '#app'];
  var RESULT_LIMIT = 40;

  /* Case- and diacritic-insensitive text, so "cai dat" finds "cài đặt". */
  function fold(s) {
    var out = String(s == null ? '' : s).toLowerCase();
    if (out.normalize) out = out.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return out.replace(/\u0111/g, 'd');
  }

  /* Matches when every word of the query is a substring; a hit in the title outranks a hit in the summary. */
  function search(index, query) {
    var terms = fold(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter(function (e) { return e.kind === 'module'; });
    var hits = [];
    index.forEach(function (e, i) {
      var ok = terms.every(function (t) { return e.hay.indexOf(t) !== -1; });
      if (!ok) return;
      var score = e.kind === 'module' ? 1 : 0;
      terms.forEach(function (t) {
        var at = e.titleFold.indexOf(t);
        if (at !== -1) score += at === 0 ? 6 : 4;
      });
      hits.push({ e: e, score: score, i: i });
    });
    hits.sort(function (a, b) { return b.score - a.score || a.i - b.i; });
    return hits.slice(0, RESULT_LIMIT).map(function (h) { return h.e; });
  }

  function roleSearchText(step, route) {
    var roles = (HVE.refs && HVE.refs.roles && HVE.refs.roles.list) || [];
    var langs = (HVE.workshop && HVE.workshop.langs) || [];
    var names = [];
    function collect(blocks) {
      (blocks || []).forEach(function (block) {
        if (block.type === 'byRoute') {
          collect(block.routes && block.routes[route]);
        } else if (block.type === 'roleGuide') {
          for (var i = 0; i < roles.length; i++) {
            if (roles[i].id === block.role) {
              langs.forEach(function (code) {
                var name = roles[i].name && roles[i].name[code];
                if (typeof name === 'string') names.push(name);
              });
              break;
            }
          }
        }
      });
    }
    collect(step && step.blocks);
    return names.join(' ');
  }

  function editable(node) {
    if (!node || !node.tagName) return false;
    var tag = node.tagName;
    if (tag === 'TEXTAREA' || tag === 'SELECT' || node.isContentEditable) return true;
    if (tag !== 'INPUT') return false;
    var type = (node.getAttribute('type') || 'text').toLowerCase();
    return ['checkbox', 'radio', 'button', 'submit', 'reset', 'range', 'color'].indexOf(type) === -1;
  }

  function visible(n) {
    if (n.hidden || n.offsetParent === null) return false;
    var d = n.closest && n.closest('details');
    return !d || d.open || (n.tagName === 'SUMMARY' && n.parentNode === d);
  }

  function focusables(container) {
    var sel = 'a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(container.querySelectorAll(sel)).filter(visible);
  }

  function create(env) {
    var R = env.R;
    var el = R.el;
    var P = HVE.progress;
    var modal = null;
    var roadmap = {};

    function ui(key, vars) { return R.ui(key, vars); }
    function route() { return HVE.store.route(); }

    /* Modal shell --------------------------------------------------------- */

    function setInert(on) {
      INERT.forEach(function (sel) {
        var n = doc.querySelector(sel);
        if (!n) return;
        if (on) n.setAttribute('inert', '');
        else n.removeAttribute('inert');
      });
      doc.documentElement.classList.toggle('modal-open', on);
    }

    function closeButton() {
      var b = el('button', { type: 'button', class: 'icon-btn modal-close', 'aria-label': ui('close') }, [el('span', { 'aria-hidden': 'true' }, '\u00D7')]);
      b.addEventListener('click', function () { closeModal(true); });
      return b;
    }

    function closeModal(restore) {
      if (!modal) return;
      var m = modal;
      modal = null;
      if (m.node.parentNode) m.node.parentNode.removeChild(m.node);
      setInert(false);
      if (!restore) return;
      var target = (m.openerId && doc.getElementById(m.openerId)) || (m.opener && m.opener.isConnected ? m.opener : null) || doc.getElementById('main');
      if (target && target.focus) target.focus();
    }

    function openModal(kind, titleId, kids, opener, initial) {
      if (modal) closeModal(false);
      env.beforeOpen();
      var from = opener && opener !== doc.body ? opener : null;
      var box = el('div', { class: 'modal modal-' + kind, id: kind + '-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': titleId }, kids);
      var scrim = el('div', { class: 'modal-scrim' }, box);
      scrim.addEventListener('mousedown', function (e) { if (e.target === scrim) closeModal(true); });
      doc.body.appendChild(scrim);
      setInert(true);
      modal = { kind: kind, node: scrim, box: box, opener: from, openerId: from && from.id ? from.id : '' };
      var f = initial || focusables(box)[0];
      if (f) f.focus();
    }

    function modalHead(titleId, title) {
      return el('header', { class: 'modal-head' }, [el('h2', { class: 'modal-title', id: titleId }, title), closeButton()]);
    }

    /* Help dialog --------------------------------------------------------- */

    function commandText(b) {
      var v;
      if (b.byOs) {
        var os = R.osDefault();
        v = b.byOs[os] != null ? b.byOs[os] : b.byOs[Object.keys(b.byOs)[0]];
      } else {
        v = R.commandSource(b);
      }
      return v == null ? '' : R.resolveTokens(v);
    }

    function collect(blocks, step, out, r) {
      (blocks || []).forEach(function (b) {
        if (!b) return;
        if (b.type === 'prompt') out.push({ step: step, kind: 'prompt', label: b.label, text: R.resolveTokens(R.t(b.text)) });
        else if (b.type === 'command') out.push({ step: step, kind: 'command', text: commandText(b) });
        else if (b.type === 'byRoute') collect(b.routes && b.routes[r], step, out, r);
      });
    }

    function promptItem(it) {
      var pre = el('pre', { class: it.kind === 'prompt' ? 'code prompt-text' : 'code', tabindex: '0' }, it.text);
      var title = env.plain(R.t(it.step.title));
      if (it.label) title += ' · ' + env.plain(R.t(it.label));
      var link = el('a', { class: 'help-step-link', href: '#' + it.step.id }, title);
      link.addEventListener('click', function (e) { e.preventDefault(); closeModal(false); env.goTo(it.step.id); });
      return el('div', { class: 'help-item' }, [
        el('div', { class: 'help-item-head' }, [
          el('span', { class: 'badge' }, ui(it.kind === 'prompt' ? 'helpKindPrompt' : 'helpKindCommand')),
          link,
          R.copyButton(function () { return pre.textContent; }, function () { return pre; },
            function () { return ui(it.kind === 'prompt' ? 'helpKindPrompt' : 'helpKindCommand').toLowerCase() + ': ' + title; })
        ]),
        pre
      ]);
    }

    function promptSheet() {
      var r = route();
      var out = [el('p', { class: 'muted' }, ui('helpPromptsIntro', { route: env.routeName() }))];
      var current = env.currentModuleId();
      var groups = [];
      env.modules().forEach(function (mod, mi) {
        var items = [];
        R.visibleSteps(mod, r).forEach(function (st) { collect(st.blocks, st, items, r); });
        if (!items.length) return;
        var det = el('details', { class: 'help-mod' }, [
          el('summary', null, 'M' + mi + ' \u00B7 ' + env.plain(R.t(mod.title)) + ' (' + items.length + ')'),
          items.map(promptItem)
        ]);
        if (mod.id === current) det.setAttribute('open', '');
        groups.push(det);
      });
      if (!groups.length) return out.concat(el('p', null, ui('helpPromptsEmpty')));
      if (!groups.some(function (g) { return g.hasAttribute('open'); })) groups[0].setAttribute('open', '');
      return out.concat(groups);
    }

    function stuckList() {
      var data = HVE.workshop.stuck || (HVE.help && HVE.help.stuck) || [];
      return [el('p', { class: 'muted' }, ui('helpStuckIntro'))].concat(data.map(function (s) {
        var kids = [el('p', null, R.inline(R.t(s.a)))];
        if (doc.getElementById(s.step)) {
          var go = el('a', { class: 'btn btn-small btn-ghost', href: '#' + s.step }, ui('helpOpenStep'));
          go.addEventListener('click', function (e) { e.preventDefault(); closeModal(false); env.goTo(s.step); });
          kids.push(go);
        }
        return el('details', { class: 'help-stuck' }, [el('summary', null, R.t(s.q)), el('div', { class: 'help-answer' }, kids)]);
      }));
    }

    function keyList() {
      var rows = ((HVE.help && HVE.help.shortcuts) || []).map(function (s) {
        var keys = [];
        s.keys.forEach(function (k, i) {
          if (i) keys.push(' + ');
          keys.push(el('kbd', null, k));
        });
        return el('div', { class: 'help-key-row' }, [el('dt', null, keys), el('dd', null, R.t(s.label))]);
      });
      return [el('p', { class: 'muted' }, ui('helpKeysIntro')), el('dl', { class: 'help-keys' }, rows)];
    }

    function openHelp(opener) {
      var prompts = el('div', { class: 'help-panel' }, promptSheet());
      var stuck = el('div', { class: 'help-panel' }, stuckList());
      var keys = el('div', { class: 'help-panel' }, keyList());
      var tb = R.tabs(ui('helpTabsLabel'), [
        { key: 'prompts', label: ui('helpTabPrompts'), panel: prompts },
        { key: 'stuck', label: ui('helpTabStuck'), panel: stuck },
        { key: 'keys', label: ui('helpTabKeys'), panel: keys }
      ], 'prompts');
      openModal('help', 'help-title', [
        modalHead('help-title', ui('helpTitle')),
        tb.list,
        el('div', { class: 'modal-body' }, [prompts, stuck, keys])
      ], opener, tb.list.querySelector('[aria-selected="true"]'));
    }

    /* Jump palette -------------------------------------------------------- */

    function searchText(x) {
      return x ? HVE.workshop.langs.map(function (code) { return env.plain(x[code]); }).join(' ') : '';
    }

    function buildIndex() {
      var r = route();
      var out = [];
      env.modules().forEach(function (mod, mi) {
        var steps = R.visibleSteps(mod, r);
        if (!steps.length) return;
        var title = env.plain(R.t(mod.title));
        var summary = env.plain(R.t(mod.summary));
        out.push({
          id: mod.id, kind: 'module', num: 'M' + mi, title: title, sub: summary, optional: !!mod.optional,
          titleFold: fold(title), hay: fold(searchText(mod.title) + ' ' + searchText(mod.summary) + ' ' + searchText(mod.goal))
        });
        steps.forEach(function (st, si) {
          var stTitle = env.plain(R.t(st.title));
          out.push({
            id: st.id, kind: 'step', num: 'M' + mi + ' \u00B7 ' + (si + 1), title: stTitle, sub: ui('jumpIn', { title: title }),
            optional: !!(mod.optional || st.optional), titleFold: fold(stTitle),
            hay: fold(searchText(st.title) + ' ' + searchText(st.summary) + ' ' + searchText(mod.title) + ' ' + roleSearchText(st, r))
          });
        });
      });
      return out;
    }

    function openJump(opener) {
      var index = buildIndex();
      var results = [];
      var active = -1;
      var input = el('input', {
        type: 'text', class: 'jump-input', id: 'jump-input', role: 'combobox', autocomplete: 'off', spellcheck: 'false', autocapitalize: 'off',
        'aria-expanded': 'true', 'aria-controls': 'jump-list', 'aria-autocomplete': 'list', placeholder: ui('jumpPlaceholder')
      });
      var list = el('ul', { class: 'jump-list', id: 'jump-list', role: 'listbox', 'aria-label': ui('jumpListLabel') });
      var status = el('p', { class: 'jump-meta', id: 'jump-status', role: 'status' });

      function choose(i) {
        var e = results[i];
        if (!e) return;
        closeModal(false);
        env.goTo(e.id);
      }

      function paint() {
        var opts = list.children;
        for (var i = 0; i < opts.length; i++) opts[i].setAttribute('aria-selected', i === active ? 'true' : 'false');
        if (active >= 0 && opts[active]) {
          input.setAttribute('aria-activedescendant', opts[active].id);
          opts[active].scrollIntoView({ block: 'nearest' });
        } else {
          input.removeAttribute('aria-activedescendant');
        }
      }

      function option(e, i) {
        var li = el('li', { class: 'jump-opt', id: 'jump-opt-' + i, role: 'option', 'aria-selected': 'false', 'data-kind': e.kind, 'data-id': e.id }, [
          el('span', { class: 'jump-num' }, e.num),
          el('span', { class: 'jump-text' }, [
            el('span', { class: 'jump-title' }, e.title),
            el('span', { class: 'jump-sub' }, e.sub)
          ]),
          e.optional ? el('span', { class: 'nav-opt' }, ui('optionalBadge')) : null
        ]);
        li.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
        li.addEventListener('click', function () { choose(i); });
        return li;
      }

      function render() {
        results = search(index, input.value);
        list.textContent = '';
        results.forEach(function (e, i) { list.appendChild(option(e, i)); });
        active = results.length ? 0 : -1;
        paint();
        status.textContent = !results.length ? ui('jumpNone') : input.value.trim() ? ui('jumpResults', { n: results.length }) : ui('jumpAllModules');
      }

      input.addEventListener('input', render);
      input.addEventListener('keydown', function (ev) {
        if (ev.isComposing || ev.keyCode === 229) return;
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (!results.length) return;
          var step = ev.key === 'ArrowDown' ? 1 : -1;
          active = (active + step + results.length) % results.length;
          paint();
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          choose(active);
        }
      });

      render();
      openModal('jump', 'jump-title', [
        modalHead('jump-title', ui('jumpTitle')),
        el('label', { class: 'sr-only', for: 'jump-input' }, ui('jumpInputLabel')),
        input,
        status,
        list,
        el('p', { class: 'jump-hint' }, ui('jumpHint'))
      ], opener, input);
    }

    /* Keyboard ------------------------------------------------------------ */

    function isToggleK(e) {
      return (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === 'k' || e.key === 'K');
    }

    /* Returns true when the key was handled here. */
    function onKeydown(e) {
      if (e.isComposing || e.keyCode === 229) return false;
      if (modal) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(true); return true; }
        if (isToggleK(e)) {
          e.preventDefault();
          if (modal.kind === 'jump') closeModal(true);
          else openJump(modal.opener);
          return true;
        }
        if (e.key === '?' && !e.ctrlKey && !e.metaKey && !editable(e.target)) {
          e.preventDefault();
          if (modal.kind === 'help') closeModal(true);
          return true;
        }
        if (e.key !== 'Tab') return false;
        var f = focusables(modal.box);
        if (!f.length) { e.preventDefault(); return true; }
        var first = f[0];
        var lastEl = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); lastEl.focus(); }
        else if (!e.shiftKey && doc.activeElement === lastEl) { e.preventDefault(); first.focus(); }
        else if (!modal.box.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
        return true;
      }
      if (isToggleK(e)) { e.preventDefault(); openJump(doc.activeElement); return true; }
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !editable(e.target)) {
        e.preventDefault();
        openHelp(doc.activeElement);
        return true;
      }
      return false;
    }

    /* Header and drawer buttons -------------------------------------------- */

    function searchIcon() {
      var S = R.svgHelper;
      return S.el('svg', { viewBox: '0 0 20 20', width: '18', height: '18', 'aria-hidden': 'true', focusable: 'false' }, [
        S.el('circle', { cx: '8.5', cy: '8.5', r: '5.5', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }),
        S.el('path', { d: 'M12.6 12.6L17 17', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' })
      ]);
    }

    function headerTools() {
      var jump = el('button', {
        type: 'button', class: 'icon-btn tool-btn', id: 'btn-jump', 'aria-haspopup': 'dialog',
        'aria-label': ui('jumpButtonLabel'), title: ui('jumpButtonLabel')
      }, [searchIcon()]);
      jump.addEventListener('click', function () { openJump(jump); });
      var help = el('button', {
        type: 'button', class: 'icon-btn tool-btn', id: 'btn-help', 'aria-haspopup': 'dialog',
        'aria-label': ui('helpButtonLabel'), title: ui('helpButtonLabel')
      }, [el('span', { 'aria-hidden': 'true' }, '?')]);
      help.addEventListener('click', function () { openHelp(help); });
      return [jump, help];
    }

    /* In the narrow-screen drawer the same two actions sit below the language and route switches. */
    function navTools() {
      var menu = function () { return doc.getElementById('btn-menu'); };
      var jump = el('button', { type: 'button', class: 'btn btn-ghost', id: 'btn-jump-drawer' }, ui('jumpButton'));
      jump.addEventListener('click', function () { openJump(menu()); });
      var help = el('button', { type: 'button', class: 'btn btn-ghost', id: 'btn-help-drawer' }, ui('helpButton'));
      help.addEventListener('click', function () { openHelp(menu()); });
      return el('div', { class: 'nav-tools' }, [jump, help]);
    }

    /* Roadmap -------------------------------------------------------------- */

    function buildRoadmap() {
      roadmap = {};
      var r = route();
      var groups = [];
      env.modules().forEach(function (mod, i) {
        if (!R.visibleSteps(mod, r).length) return;
        var label = R.groupLabel(mod, i);
        var g = groups[groups.length - 1];
        if (!g || g.label !== label) { g = { label: label, nodes: [] }; groups.push(g); }
        var meta = el('span', { class: 'roadmap-meta' });
        var next = el('span', { class: 'roadmap-next', hidden: true }, ui('roadmapNext'));
        var link = el('a', { class: 'roadmap-link', href: '#' + mod.id }, [
          el('span', { class: 'roadmap-dot', 'aria-hidden': 'true' }),
          el('span', { class: 'roadmap-num' }, 'M' + i),
          el('span', { class: 'roadmap-name' }, env.plain(R.t(mod.title))),
          meta,
          next
        ]);
        var node = el('li', { class: 'roadmap-node', 'data-module': mod.id, 'data-state': 'todo' }, link);
        roadmap[mod.id] = { mod: mod, node: node, meta: meta, next: next };
        g.nodes.push(node);
      });
      var titleId = 'roadmap-title';
      return el('section', { class: 'roadmap', id: 'roadmap', 'aria-labelledby': titleId }, [
        el('div', { class: 'roadmap-head' }, [
          el('h2', { id: titleId }, ui('roadmapTitle')),
          el('p', { class: 'muted' }, ui('roadmapHelp'))
        ]),
        el('div', { class: 'roadmap-groups' }, groups.map(function (g) {
          return el('div', { class: 'roadmap-group' }, [
            el('p', { class: 'roadmap-group-label' }, g.label),
            el('ol', { class: 'roadmap-nodes', 'aria-label': g.label }, g.nodes)
          ]);
        }))
      ]);
    }

    function refreshRoadmap() {
      var r = route();
      var open = P.firstOpenStep(env.modules(), r);
      var nextId = open ? open.module.id : null;
      Object.keys(roadmap).forEach(function (id) {
        var n = roadmap[id];
        var count = P.moduleProgress(n.mod, r);
        var finished = count.done + count.skipped;
        var state = !count.total ? 'optional' : finished >= count.total ? 'done' : finished ? 'part' : 'todo';
        n.node.setAttribute('data-state', state);
        n.meta.textContent = !count.total
          ? ui('roadmapOptionalSteps', { n: R.visibleSteps(n.mod, r).length })
          : state === 'done' ? ui('doneBadge') : ui('roadmapSteps', { done: finished, total: count.total });
        n.next.hidden = id !== nextId;
        if (id === nextId) n.node.setAttribute('data-next', 'true');
        else n.node.removeAttribute('data-next');
      });
    }

    return {
      openHelp: openHelp, openJump: openJump, onKeydown: onKeydown, close: closeModal,
      isOpen: function () { return !!modal; },
      headerTools: headerTools, navTools: navTools, buildRoadmap: buildRoadmap, refreshRoadmap: refreshRoadmap
    };
  }

  HVE.aids = { create: create, fold: fold, search: search, roleSearchText: roleSearchText };
})(typeof window !== 'undefined' ? window : this);
