/*
 * Safe renderer. Content is data; text is inserted with textContent. Inline markup is limited to
 * **bold**, `code`, and [text](https://...) or [text](#anchor). Nothing from content becomes HTML.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var doc = root.document;
  var uidCounter = 0;

  /* Basics ---------------------------------------------------------------- */

  function lang() { return HVE.store.state().lang; }
  function route() { return HVE.store.route(); }

  function t(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var l = lang();
    return obj[l] != null ? obj[l] : obj.en || '';
  }

  function fmt(s, vars) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) {
      return vars && vars[k] != null ? vars[k] : m;
    });
  }

  function ui(key, vars) {
    var v = HVE.workshop.ui[key] || HVE.ui[key];
    return fmt(v ? t(v) : key, vars);
  }

  function uid(prefix) {
    uidCounter += 1;
    return (prefix || 'u') + '-' + uidCounter;
  }

  function append(node, kids) {
    if (kids == null || kids === false) return;
    if (!Array.isArray(kids)) kids = [kids];
    kids.forEach(function (c) {
      if (c == null || c === false) return;
      if (Array.isArray(c)) { append(node, c); return; }
      node.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c);
    });
  }

  function el(tag, attrs, kids) {
    var n = doc.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'hidden') n.hidden = !!v;
        else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v);
        else n.setAttribute(k, v === true ? '' : String(v));
      });
    }
    append(n, kids);
    return n;
  }

  /* Tokens and inline markup --------------------------------------------- */

  function refValue(key) {
    var r = HVE.refs && HVE.refs.items && HVE.refs.items[key];
    if (!r) return '{{ref:' + key + '}}';
    if (r.value != null) return r.value;
    if (r.byRoute) return r.byRoute[route()] || '';
    return '';
  }

  function skillToken(name) {
    var tpl = HVE.refs.prefix[route()] || HVE.refs.prefix.cli;
    return tpl.replace('{skill}', name);
  }

  function resolveTokens(s) {
    return String(s).replace(/\{\{(skill|ref):([A-Za-z0-9_-]+)\}\}/g, function (m, kind, name) {
      return kind === 'skill' ? skillToken(name) : refValue(name);
    });
  }

  /* Text without inline markup, for attributes and labels that cannot hold elements. */
  function plain(text) {
    return resolveTokens(text)
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  }

  var INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\((?:https:\/\/[^)\s]+|#[A-Za-z0-9_-]+)\))/g;

  function inline(text) {
    var s = resolveTokens(text);
    var out = [];
    var last = 0;
    var m;
    INLINE.lastIndex = 0;
    while ((m = INLINE.exec(s))) {
      if (m.index > last) out.push(doc.createTextNode(s.slice(last, m.index)));
      var tok = m[0];
      if (tok.charAt(0) === '*') {
        out.push(el('strong', null, tok.slice(2, -2)));
      } else if (tok.charAt(0) === '`') {
        out.push(el('code', null, tok.slice(1, -1)));
      } else {
        var lm = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok);
        var a = el('a', { href: lm[2] }, lm[1]);
        if (lm[2].charAt(0) !== '#') {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        }
        out.push(a);
      }
      last = INLINE.lastIndex;
    }
    if (last < s.length) out.push(doc.createTextNode(s.slice(last)));
    return out;
  }

  /* Announcements, copy, selection --------------------------------------- */

  function announce(msg) {
    var live = doc.getElementById('live');
    if (!live) return;
    live.textContent = '';
    root.setTimeout(function () { live.textContent = msg; }, 30);
  }

  function selectNode(node) {
    try {
      var r = doc.createRange();
      r.selectNodeContents(node);
      var sel = root.getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
    } catch (e) { /* selection is best effort */ }
  }

  function copyText(text, btn, source) {
    var label = btn.querySelector('.btn-label');
    if (label && btn.getAttribute('data-copy-label') == null) btn.setAttribute('data-copy-label', label.textContent);
    var original = btn.getAttribute('data-copy-label') || '';
    function ok() {
      announce(ui('copied'));
      if (label) {
        label.textContent = ui('copied');
        btn.classList.add('is-copied');
        root.setTimeout(function () {
          label.textContent = original;
          btn.classList.remove('is-copied');
        }, 1600);
      }
    }
    function fallback() {
      selectNode(source);
      var done = false;
      try { done = !!(doc.execCommand && doc.execCommand('copy')); } catch (e) { done = false; }
      if (done) ok();
      else announce(ui('copyFailed'));
    }
    var nav = root.navigator;
    if (nav && nav.clipboard && nav.clipboard.writeText) {
      nav.clipboard.writeText(text).then(ok, fallback);
    } else {
      fallback();
    }
  }

  /* getName returns what the button copies ("prompt: Title, English"), so a screen reader hears more than "Copy". */
  function copyButton(getText, getSource, getName) {
    var btn = el('button', { type: 'button', class: 'btn btn-small btn-copy' }, [
      el('span', { class: 'btn-label' }, ui('copy'))
    ]);
    btn.refreshName = function () {
      if (getName) btn.setAttribute('aria-label', ui('copy') + ' ' + getName());
    };
    btn.refreshName();
    btn.addEventListener('click', function () { copyText(getText(), btn, getSource()); });
    return btn;
  }

  function copyName(kind, label, variant) {
    return kind + (label ? ': ' + plain(t(label)) : '') + (variant ? ', ' + variant : '');
  }

  /* Tabs ------------------------------------------------------------------ */

  function tabs(label, items, selected, onSelect) {
    var list = el('div', { class: 'tabs', role: 'tablist', 'aria-label': label });
    var buttons = {};
    var current = selected;
    function select(key, focus, quiet) {
      current = key;
      items.forEach(function (it) {
        var on = it.key === key;
        buttons[it.key].setAttribute('aria-selected', on ? 'true' : 'false');
        buttons[it.key].tabIndex = on ? 0 : -1;
        it.panel.hidden = !on;
      });
      if (focus) buttons[key].focus();
      if (onSelect && !quiet) onSelect(key);
    }
    items.forEach(function (it, i) {
      var tabId = uid('tab');
      var panelId = uid('panel');
      it.panel.id = panelId;
      it.panel.setAttribute('role', 'tabpanel');
      it.panel.setAttribute('aria-labelledby', tabId);
      var b = el('button', {
        type: 'button', class: 'tab', role: 'tab', id: tabId, 'aria-controls': panelId
      }, it.label);
      b.addEventListener('click', function () { select(it.key, false); });
      b.addEventListener('keydown', function (e) {
        var dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (e.key === 'Home') dir = -items.length;
        if (e.key === 'End') dir = items.length;
        if (!dir) return;
        e.preventDefault();
        var n = Math.max(0, Math.min(items.length - 1, i + dir));
        select(items[n].key, true);
      });
      buttons[it.key] = b;
      list.appendChild(b);
    });
    select(selected, false, true);
    return { list: list, get: function () { return current; } };
  }

  /* SVG helper handed to scene draw functions ---------------------------- */

  var SVGNS = 'http://www.w3.org/2000/svg';
  var svgHelper = {
    el: function (tag, attrs, kids) {
      var n = doc.createElementNS(SVGNS, tag);
      if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
      (kids || []).forEach(function (c) {
        n.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c);
      });
      return n;
    },
    svg: function (w, h, kids) {
      return svgHelper.el('svg', {
        viewBox: '0 0 ' + w + ' ' + h,
        class: 'scene-svg',
        focusable: 'false',
        preserveAspectRatio: 'xMidYMid meet'
      }, kids);
    },
    text: function (x, y, str, cls) {
      return svgHelper.el('text', { x: x, y: y, class: cls || 'sc-label' }, [str]);
    },
    t: function (loc) { return t(loc); }
  };

  /* Block renderers ------------------------------------------------------- */

  var CALLOUTS = {
    tip: { sym: '✦', key: 'calloutTip' },
    note: { sym: 'i', key: 'calloutNote' },
    warning: { sym: '!', key: 'calloutWarning' },
    why: { sym: '?', key: 'calloutWhy' }
  };

  function osDefault() {
    var p = ((root.navigator && (root.navigator.platform || root.navigator.userAgent)) || '').toLowerCase();
    if (p.indexOf('win') !== -1) return 'windows';
    if (p.indexOf('mac') !== -1 || p.indexOf('iphone') !== -1 || p.indexOf('ipad') !== -1) return 'mac';
    return 'linux';
  }

  function renderPrompt(b) {
    var card = el('div', { class: 'card prompt' });
    var head = el('div', { class: 'card-head' });
    if (b.label) head.appendChild(el('span', { class: 'card-title' }, inline(t(b.label))));
    var pre = {
      en: el('pre', { class: 'code prompt-text', tabindex: '0', lang: 'en' }, resolveTokens(b.text.en)),
      vi: el('pre', { class: 'code prompt-text', tabindex: '0', lang: 'vi' }, resolveTokens(b.text.vi))
    };
    var promptTabs = { en: ui('promptTabEn'), vi: ui('promptTabVi') };
    var copyBtn;
    var tb = tabs(ui('promptLanguage'), [
      { key: 'en', label: promptTabs.en, panel: pre.en },
      { key: 'vi', label: promptTabs.vi, panel: pre.vi }
    ], lang(), function () { if (copyBtn) copyBtn.refreshName(); });
    head.appendChild(tb.list);
    copyBtn = copyButton(function () { return pre[tb.get()].textContent; }, function () { return pre[tb.get()]; },
      function () { return copyName(ui('helpKindPrompt').toLowerCase(), b.label, promptTabs[tb.get()]); });
    head.appendChild(copyBtn);
    card.appendChild(head);
    card.appendChild(pre.en);
    card.appendChild(pre.vi);
    return card;
  }

  function commandSource(b) {
    if (b.byOs) return null;
    if (b.ref) return refValue(b.ref);
    return b.value;
  }

  function renderCommand(b) {
    var card = el('div', { class: 'card command' });
    var head = el('div', { class: 'card-head' });
    if (b.label) head.appendChild(el('span', { class: 'card-title' }, inline(t(b.label))));
    if (b.byOs) {
      var names = { windows: 'osWindows', mac: 'osMac', linux: 'osLinux' };
      var keys = ['windows', 'mac', 'linux'].filter(function (k) { return b.byOs[k] != null; });
      var pres = {};
      var items = keys.map(function (k) {
        pres[k] = el('pre', { class: 'code', tabindex: '0' }, resolveTokens(b.byOs[k]));
        return { key: k, label: ui(names[k]), panel: pres[k] };
      });
      var def = keys.indexOf(osDefault()) !== -1 ? osDefault() : keys[0];
      var osBtn;
      var tb = tabs(ui('osLabel'), items, def, function () { if (osBtn) osBtn.refreshName(); });
      head.appendChild(tb.list);
      osBtn = copyButton(function () { return pres[tb.get()].textContent; }, function () { return pres[tb.get()]; },
        function () { return copyName(ui('helpKindCommand').toLowerCase(), b.label, ui(names[tb.get()])); });
      head.appendChild(osBtn);
      card.appendChild(head);
      keys.forEach(function (k) { card.appendChild(pres[k]); });
      return card;
    }
    var pre = el('pre', { class: 'code', tabindex: '0' }, resolveTokens(commandSource(b)));
    head.appendChild(copyButton(function () { return pre.textContent; }, function () { return pre; },
      function () { return copyName(ui('helpKindCommand').toLowerCase(), b.label); }));
    card.appendChild(head);
    card.appendChild(pre);
    return card;
  }

  function renderCode(b) {
    var card = el('div', { class: 'card command' });
    var head = el('div', { class: 'card-head' });
    if (b.label) head.appendChild(el('span', { class: 'card-title' }, inline(t(b.label))));
    var pre = el('pre', { class: 'code', tabindex: '0' }, el('code', null, resolveTokens(b.value)));
    head.appendChild(copyButton(function () { return pre.textContent; }, function () { return pre; },
      function () { return copyName(ui('kindCode'), b.label); }));
    card.appendChild(head);
    card.appendChild(pre);
    return card;
  }

  function renderCallout(b) {
    var k = CALLOUTS[b.kind] || CALLOUTS.note;
    var body = el('div', { class: 'callout-body' });
    body.appendChild(el('strong', { class: 'callout-title' }, b.title ? inline(t(b.title)) : ui(k.key)));
    body.appendChild(el('p', null, inline(t(b.text))));
    return el('div', { class: 'callout callout-' + (b.kind || 'note'), role: 'note' }, [
      el('span', { class: 'callout-icon', 'aria-hidden': 'true' }, k.sym),
      body
    ]);
  }

  function renderCheck(b) {
    var input = el('input', { type: 'checkbox', 'data-check-id': b.id });
    input.checked = HVE.store.isChecked(b.id);
    input.addEventListener('change', function () { HVE.store.setCheck(b.id, input.checked); });
    return el('label', { class: 'check check-' + (b.kind || 'requirement') }, [
      input,
      el('span', { class: 'check-mark', 'aria-hidden': 'true' }),
      el('span', { class: 'check-body' }, [
        el('span', { class: 'check-kind' }, ui(b.kind === 'verify' ? 'checkVerify' : 'checkRequirement')),
        el('span', { class: 'check-text' }, inline(t(b.label)))
      ])
    ]);
  }

  function renderExpect(b) {
    var fig = el('figure', { class: 'expect' });
    var scene = b.scene && HVE.scenes[b.scene];
    if (scene) {
      var svg = scene.draw(svgHelper);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', t(scene.alt));
      fig.appendChild(el('div', { class: 'scene' }, svg));
    }
    if (b.shot) fig.appendChild(el('div', { class: 'scene' }, el('img', { class: 'shot', src: 'assets/shots/' + b.shot + '.jpg', alt: t(b.alt), loading: 'lazy' })));
    fig.appendChild(el('figcaption', null, [
      el('strong', { class: 'expect-label' }, ui('expected') + ': '),
      inline(t(b.text))
    ]));
    return fig;
  }

  /* A short reason stays on the page as one muted line; a long one folds into a "Why?" disclosure. */
  var WHY_INLINE_MAX = 220;

  function renderWhy(text) {
    var s = t(text);
    if (s.length <= WHY_INLINE_MAX) {
      return el('p', { class: 'why' }, [el('strong', { class: 'why-label' }, ui('why') + '. '), inline(s)]);
    }
    return el('details', { class: 'why' }, [
      el('summary', { class: 'why-summary' }, ui('whyToggle')),
      el('p', { class: 'why-body' }, inline(s))
    ]);
  }

  function renderTable(b) {
    var labels = (b.head || []).map(function (c) { return plain(t(c)); });
    var thead = el('thead', { role: 'rowgroup' }, el('tr', { role: 'row' }, (b.head || []).map(function (c) {
      return el('th', { scope: 'col', role: 'columnheader' }, inline(t(c)));
    })));
    var tbody = el('tbody', { role: 'rowgroup' }, (b.rows || []).map(function (row) {
      return el('tr', { role: 'row' }, row.map(function (c, i) {
        return i === 0
          ? el('th', { scope: 'row', role: 'rowheader' }, inline(t(c)))
          : el('td', { role: 'cell', 'data-label': labels[i] || null }, inline(t(c)));
      }));
    }));
    return el('div', {
      class: 'table-wrap', role: 'region', 'aria-label': b.label ? t(b.label) : ui('tableLabel')
    }, el('table', { role: 'table' }, [thead, tbody]));
  }

  /* Verification label: a text pill (icon plus words, never color alone) and a one-line note. */
  function refUrl(key) {
    var r = HVE.refs && HVE.refs.items && HVE.refs.items[key];
    return r && r.value ? r.value : '';
  }

  /* Only Alpha gets a pill: it warns the learner. Documented steps just show their evidence note. */
  function verifyPill(v) {
    if (v.status !== 'alpha') return null;
    return el('span', { class: 'pill-verify', 'data-status': 'alpha' }, [
      el('span', { class: 'pill-verify-icon', 'aria-hidden': 'true' }, '\u03B1'),
      ui('verifyAlpha')
    ]);
  }

  function renderVerifyNote(v) {
    var alpha = v.status === 'alpha';
    var href = refUrl(v.source);
    return el('p', { class: 'verify-note', 'data-status': alpha ? 'alpha' : 'documented' }, [
      el('strong', null, ui(alpha ? 'verifyAlpha' : 'verifyEvidence') + '. '),
      inline(t(v.note)),
      ' ',
      href ? el('a', { href: href, target: '_blank', rel: 'noopener noreferrer' }, ui('canvasSource')) : null
    ]);
  }

  /* A canvas panel: one flat region with the canvas name, the view, its role in this step, an annotated
     drawing, a numbered legend that matches the drawing, what the learner does, and a chat fallback. */
  function renderCanvas(b, step) {
    var info = (HVE.refs && HVE.refs.canvases && HVE.refs.canvases[b.canvas]) || {};
    var sc = HVE.scenes[b.scene];
    var titleId = uid('canvas');
    var href = refUrl(b.source);
    var verify = step && step.verification;

    var head = el('header', { class: 'canvas-head' }, [
      el('h4', { class: 'canvas-title', id: titleId }, ui('canvasTitle', { name: t(info.name) })),
      info.id ? el('code', { class: 'canvas-id' }, info.id) : null,
      el('span', { class: 'canvas-view' }, [el('span', { class: 'canvas-view-label' }, ui('canvasView') + ': '), inline(t(b.view))]),
      verify ? verifyPill(verify) : null
    ]);

    var figure = null;
    if (sc) {
      var svg = sc.draw(svgHelper);
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', t(sc.alt));
      figure = el('figure', { class: 'canvas-figure' }, el('div', { class: 'scene' }, svg));
    }

    var legend = el('ol', { class: 'canvas-legend', role: 'list', 'aria-label': ui('canvasLegend') }, (b.parts || []).map(function (p) {
      return el('li', { 'data-n': p.n }, [
        el('span', { class: 'canvas-n' }, String(p.n)),
        el('span', { class: 'canvas-part' }, [el('strong', null, inline(t(p.label))), ' ', inline(t(p.text))])
      ]);
    }));

    return el('section', { class: 'canvas-panel', 'data-canvas': b.canvas, 'data-sample': b.sample ? 'true' : null, 'aria-labelledby': titleId }, [
      head,
      b.sample ? el('p', { class: 'canvas-sample' }, [el('strong', null, ui('canvasSampleLabel') + '. '), ui('canvasSampleText')]) : null,
      el('p', { class: 'canvas-role' }, [el('strong', null, ui('canvasRole') + ' '), inline(t(b.role))]),
      figure,
      legend,
      el('div', { class: 'canvas-do' }, [
        el('p', { class: 'canvas-sub' }, ui('canvasDoIt')),
        el('ol', { class: 'list list-steps' }, (b.doIt || []).map(function (i) { return el('li', null, inline(t(i))); }))
      ]),
      el('p', { class: 'canvas-fallback' }, [el('strong', null, ui('canvasFallback') + ' '), inline(t(b.fallback))]),
      href ? el('p', { class: 'canvas-foot' }, [
        el('a', { href: href, target: '_blank', rel: 'noopener noreferrer' }, ui(info.screenshots ? 'canvasLinkShots' : 'canvasLinkDocs'))
      ]) : null
    ]);
  }

  /* A role guide: one flat card with three labelled sections (Role, View of the role, Responsibilities). */
  function findRole(id) {
    var list = (HVE.refs && HVE.refs.roles && HVE.refs.roles.list) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function findStep(id) {
    var mods = HVE.workshop.modules;
    for (var i = 0; i < mods.length; i++) {
      var steps = mods[i].steps || [];
      for (var j = 0; j < steps.length; j++) if (steps[j].id === id) return { step: steps[j], mod: mods[i], modIndex: i };
    }
    return null;
  }

  function stageName(n) {
    var list = (HVE.refs.roles && HVE.refs.roles.stages) || [];
    for (var i = 0; i < list.length; i++) if (list[i].n === n) return t(list[i].name);
    return String(n);
  }

  function chipRow(label, items) {
    return el('p', { class: 'role-meta' }, [
      el('strong', { class: 'role-meta-label' }, label + ' '),
      items.map(function (x, i) { return [i ? ' ' : null, el('code', null, x)]; })
    ]);
  }

  function renderRoleGuide(b) {
    var role = findRole(b.role);
    if (!role) return null;
    var v = b.view || {};
    var titleId = uid('role');
    var href = refUrl(b.source);
    var reference = role.kind === 'reference';
    var resp = b.responsibilities || [];

    var head = el('header', { class: 'role-head' }, [
      el('h4', { class: 'role-title', id: titleId }, t(role.name)),
      reference ? el('span', { class: 'badge badge-optional' }, ui('roleReference')) : null,
      href ? el('a', { class: 'role-source', href: href, target: '_blank', rel: 'noopener noreferrer' }, ui('roleSource')) : null
    ]);

    var who = el('section', { class: 'role-sec' }, [
      el('h5', { class: 'role-h' }, ui('roleSectionRole')),
      el('p', null, inline(t(b.who)))
    ]);

    var view = el('section', { class: 'role-sec' }, [
      el('h5', { class: 'role-h' }, ui('roleSectionView')),
      el('p', null, inline(t(v.summary)))
    ]);
    if ((v.stages || []).length) {
      view.appendChild(el('ul', { class: 'role-stages', 'aria-label': ui('roleStages') }, v.stages.map(function (s) {
        return el('li', null, [
          el('strong', { class: 'role-stage-n' }, ui('roleStageLine', { n: s.n, name: stageName(s.n) }) + ' \u2013 '),
          inline(t(s.text))
        ]);
      })));
    }
    if ((v.skills || []).length) view.appendChild(chipRow(ui('roleSkills'), v.skills.map(skillToken)));
    if ((role.plugins || []).length) view.appendChild(chipRow(ui('rolePlugins'), role.plugins));
    if ((v.canvases || []).length) {
      view.appendChild(el('p', { class: 'role-meta' }, [
        el('strong', { class: 'role-meta-label' }, ui('roleCanvases') + ' '),
        v.canvases.map(function (c) { return t((HVE.refs.canvases[c] || {}).name); }).join(', ')
      ]));
    }
    if ((b.handoffs || []).length) {
      view.appendChild(el('ul', { class: 'role-handoffs', 'aria-label': ui('roleHandoffs') }, b.handoffs.map(function (hd) {
        var other = findRole(hd.with);
        return el('li', null, [
          el('strong', null, ui('roleHandoffWith', { role: other ? t(other.name) : hd.with }) + ': '),
          inline(t(hd.text))
        ]);
      })));
    }

    var card = el('section', { class: 'role-card', 'data-role': role.id, 'aria-labelledby': titleId }, [head, who, view]);
    if (resp.length) {
      card.appendChild(el('section', { class: 'role-sec' }, [
        el('h5', { class: 'role-h' }, ui('roleSectionResp')),
        el('p', { class: 'role-caption' }, ui('roleRespCaption')),
        el('ul', { class: 'list' }, resp.map(function (r) { return el('li', null, inline(t(r))); })),
        el('p', { class: 'role-accountable' }, ui('roleAccountable'))
      ]));
    }
    var links = (b.practice || []).map(findStep).filter(function (e) {
      return e && HVE.progress.stepVisible(e.step, route());
    });
    card.appendChild(el('p', { class: 'role-practice' }, [
      el('strong', null, ui('rolePractice') + ': '),
      links.length
        ? links.map(function (e, i) { return [i ? ' · ' : null, el('a', { href: '#' + e.step.id }, inline(t(e.step.title)))]; })
        : ui('roleNoPractice')
    ]));
    return card;
  }

  function renderBlock(b, step) {
    if (!b) return null;
    switch (b.type) {
      case 'roleGuide': return renderRoleGuide(b);
      case 'text': return el('p', { class: 'text' }, inline(t(b.text)));
      case 'list':
        return el(b.ordered ? 'ol' : 'ul', { class: 'list' }, (b.items || []).map(function (i) { return el('li', null, inline(t(i))); }));
      case 'steps':
        return el('ol', { class: 'list list-steps' }, (b.items || []).map(function (i) { return el('li', null, inline(t(i))); }));
      case 'prompt': return renderPrompt(b);
      case 'command': return renderCommand(b);
      case 'code': return renderCode(b);
      case 'callout': return renderCallout(b);
      case 'expect': return renderExpect(b);
      case 'check': return renderCheck(b);
      case 'table': return renderTable(b);
      case 'canvas': return renderCanvas(b, step);
      case 'links':
        return el('ul', { class: 'links' }, (b.items || []).map(function (i) {
          return el('li', null, el('a', { href: i.url, target: '_blank', rel: 'noopener noreferrer' }, t(i.label)));
        }));
      case 'byRoute': {
        var blocks = b.routes && b.routes[route()];
        if (!blocks) return null;
        return el('div', { class: 'by-route' }, blocks.map(function (x) { return renderBlock(x, step); }));
      }
      default: return null;
    }
  }

  /* Steps and modules ----------------------------------------------------- */

  function renderFacilitator(mod) {
    var f = mod.facilitator || {};
    function list(items) { return el('ul', { class: 'list' }, (items || []).map(function (p) { return el('li', null, inline(t(p))); })); }
    return el('aside', { class: 'facilitator', 'aria-label': ui('facilitatorHeading') }, [
      el('h3', { class: 'facilitator-title' }, ui('facilitatorHeading')),
      el('p', { class: 'facilitator-time' }, ui('facilitatorMinutes', { minutes: f.minutes })),
      f.preflight ? el('h4', null, ui('agendaPreflight')) : null,
      f.preflight ? list(f.preflight) : null,
      el('h4', null, ui('facilitatorTalking')),
      list(f.talkingPoints),
      el('h4', null, ui('facilitatorCheckpoints')),
      list(f.checkpoints)
    ]);
  }

  /* The facilitator agenda reads only the modules' facilitator fields: target minutes, running offsets,
     totals per path, the checkpoints and the pre-flight list. */
  function renderAgenda(modules, r) {
    var at = 0;
    var totals = {};
    var pre = [];
    var rows = [];
    function clock(m) { return Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2); }
    modules.forEach(function (mod, i) {
      var f = mod.facilitator;
      if (!f || !visibleSteps(mod, r).length) return;
      var key = mod.optional ? 'optionalBadge' : mod.group === 'hero' ? 'navHero' : 'navCore';
      var g = totals[key] = totals[key] || { name: ui(key), from: i, to: i, minutes: 0 };
      g.to = i;
      g.minutes += f.minutes;
      pre = pre.concat(f.preflight || []);
      rows.push(el('li', { class: 'agenda-item' }, [
        el('p', { class: 'agenda-line' }, [
          el('a', { href: '#' + mod.id }, ['M' + i + ' · ', inline(t(mod.title))]),
          el('span', { class: 'agenda-time' }, clock(at) + '–' + clock(at + f.minutes) + ' · ' + ui('agendaMin', { n: f.minutes }))
        ]),
        el('ul', { class: 'list' }, (f.checkpoints || []).map(function (p) { return el('li', null, inline(t(p))); }))
      ]));
      at += f.minutes;
    });
    function head(key) { return el('h3', null, ui(key)); }
    function btn(scope, key) {
      return el('button', { type: 'button', class: 'btn btn-ghost no-print', 'data-print-scope': scope }, ui(key));
    }
    return el('section', { class: 'agenda', id: 'agenda', tabindex: '-1', 'aria-labelledby': 'agenda-title' }, [
      el('h2', { id: 'agenda-title' }, ui('agendaTitle')),
      el('p', { class: 'muted' }, ui('agendaIntro')),
      head('agendaPreflight'),
      el('ul', { class: 'list' }, pre.map(function (p) { return el('li', null, inline(t(p))); })),
      head('agendaSchedule'),
      el('ol', { class: 'agenda-list' }, rows),
      el('ul', { class: 'list' }, Object.keys(totals).map(function (k) { return el('li', null, ui('agendaTotal', totals[k])); })),
      head('agendaBlocked'),
      el('ul', { class: 'list' }, [1, 2, 3].map(function (n) { return el('li', null, ui('agendaBlocked' + n)); })),
      el('div', { class: 'agenda-actions' }, [btn('agenda', 'printAgenda'), btn('all', 'printAll')])
    ]);
  }

  function renderStep(mod, modIndex, step, stepIndex, flat) {
    var pos = flat.indexOf(step);
    var prev = pos > 0 ? flat[pos - 1] : null;
    var next = pos !== -1 && pos < flat.length - 1 ? flat[pos + 1] : null;
    var optional = !!(mod.optional || step.optional);

    var badges = el('span', { class: 'badges' }, [
      optional ? el('span', { class: 'badge badge-optional' }, ui('optionalBadge')) : null,
      step.verification ? verifyPill(step.verification) : null,
      el('span', { class: 'badge badge-done', hidden: true }, ui('doneBadge')),
      el('span', { class: 'badge badge-skipped', hidden: true }, ui('skippedBadge'))
    ]);

    var head = el('header', { class: 'step-head' }, [
      el('span', { class: 'step-num' }, 'M' + modIndex + ' · ' + (stepIndex + 1)),
      el('h3', { class: 'step-title', tabindex: '-1' }, inline(t(step.title))),
      badges
    ]);

    var body = el('div', { class: 'step-body' });
    if (step.summary) body.appendChild(el('p', { class: 'step-summary' }, inline(t(step.summary))));
    if (step.why) body.appendChild(renderWhy(step.why));
    if (step.verification) body.appendChild(renderVerifyNote(step.verification));
    (step.blocks || []).forEach(function (b) { append(body, renderBlock(b, step)); });

    var toggle = el('button', { type: 'button', class: 'btn btn-primary step-toggle', 'aria-pressed': 'false' }, [
      el('span', { class: 'btn-label' }, ui('markStepDone'))
    ]);
    toggle.addEventListener('click', function () {
      var done = HVE.progress.stepStatus(step, route()) === 'done';
      HVE.store.setStepChecked(step, !done);
    });
    var skip = el('button', { type: 'button', class: 'btn btn-ghost step-skip', 'aria-pressed': 'false' }, [
      el('span', { class: 'btn-label' }, ui('skipStep'))
    ]);
    skip.addEventListener('click', function () {
      HVE.store.setSkipped(step.id, !HVE.store.isSkipped(step.id));
    });

    var nav = el('div', { class: 'step-nav' }, [
      prev ? el('a', { class: 'btn btn-ghost', href: '#' + prev.id }, '← ' + ui('previousStep')) : null,
      next ? el('a', { class: 'btn btn-ghost', href: '#' + next.id }, ui('nextStep') + ' →') : null
    ]);

    var foot = el('footer', { class: 'step-foot' }, [
      el('div', { class: 'step-actions' }, [toggle, skip]),
      nav
    ]);

    return el('section', {
      class: 'step', id: step.id, 'data-step-id': step.id, 'data-status': 'todo',
      'data-optional': optional ? 'true' : 'false'
    }, [head, body, foot]);
  }

  function visibleSteps(mod, r) {
    return (mod.steps || []).filter(function (s) { return HVE.progress.stepVisible(s, r); });
  }

  function flatSteps(modules, r) {
    var out = [];
    modules.forEach(function (m) { out = out.concat(visibleSteps(m, r)); });
    return out;
  }

  function groupLabel(mod, modIndex) {
    if (modIndex === 0) return ui('navStart');
    return mod.group === 'hero' ? ui('navHero') : ui('navCore');
  }

  /* One flat card per module: the goal, then what the module produces, needs, and ends with. */
  function renderOverview(mod) {
    if (!mod.goal) return null;
    function col(key, items) {
      if (!items || !items.length) return null;
      return el('div', { class: 'overview-col' }, [
        el('p', { class: 'overview-label' }, ui(key)),
        el('ul', { class: 'list' }, items.map(function (i) { return el('li', null, inline(t(i))); }))
      ]);
    }
    return el('section', { class: 'overview', 'aria-label': ui('overviewLabel') }, [
      el('p', { class: 'overview-goal' }, [el('strong', { class: 'overview-label' }, ui('overviewGoal') + ' '), inline(t(mod.goal))]),
      el('div', { class: 'overview-cols' }, [col('overviewProduces', mod.produces), col('overviewNeeds', mod.needs), col('overviewDone', mod.done)])
    ]);
  }

  function renderModule(mod, modIndex, flat) {
    var steps = visibleSteps(mod, route());
    if (!steps.length) return null;
    var bar = el('div', { class: 'meter', role: 'presentation' }, el('span', { class: 'meter-fill' }));
    var head = el('header', { class: 'module-head' }, [
      el('p', { class: 'eyebrow' }, 'M' + modIndex + ' · ' + groupLabel(mod, modIndex) + (mod.optional ? ' · ' + ui('optionalBadge') : '')),
      el('h2', { class: 'module-title', tabindex: '-1' }, inline(t(mod.title))),
      el('p', { class: 'module-summary' }, inline(t(mod.summary))),
      el('div', { class: 'module-progress' }, [bar, el('span', { class: 'module-progress-text' })]),
      el('button', {
        type: 'button', class: 'btn btn-ghost btn-small no-print module-print', 'data-print-scope': 'module:' + mod.id,
        'aria-label': ui('printModule') + ': ' + plain(t(mod.title))
      }, ui('printModule'))
    ]);
    var sec = el('section', { class: 'module', id: mod.id, 'data-module-id': mod.id }, head);
    append(sec, renderOverview(mod));
    if (HVE.store.isFacilitator()) sec.appendChild(renderFacilitator(mod));
    steps.forEach(function (s, i) { sec.appendChild(renderStep(mod, modIndex, s, i, flat)); });
    return sec;
  }

  HVE.render = {
    t: t, ui: ui, fmt: fmt, el: el, append: append, inline: inline, resolveTokens: resolveTokens,
    announce: announce, copyText: copyText, copyButton: copyButton, tabs: tabs, svgHelper: svgHelper, plain: plain,
    renderBlock: renderBlock, renderStep: renderStep, renderModule: renderModule, renderAgenda: renderAgenda,
    visibleSteps: visibleSteps, flatSteps: flatSteps, groupLabel: groupLabel, uid: uid,
    osDefault: osDefault, commandSource: commandSource, refValue: refValue, findStep: findStep, skillToken: skillToken
  };
})(typeof window !== 'undefined' ? window : this);
