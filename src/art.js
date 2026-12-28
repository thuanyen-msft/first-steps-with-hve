/*
 * SVG scene registry. Each scene is { alt: { en, vi }, draw: function (h) }.
 * draw(h) runs at render time (never at load) and returns an SVG element built with the
 * helper h = { svg(w, h, kids), el(tag, attrs, kids), text(x, y, str, cls) } supplied by render.js.
 * Scenes are generic (labels, not pixel-exact client UI) and take every color from CSS classes
 * (sc-* in styles.css), so they follow the light and dark themes. Text inside a scene is limited to
 * product terms, commands, and file names, so the same drawing serves both languages; the
 * localized description lives in alt and in the caption next to the scene.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});

  function flat(list) {
    return list.reduce(function (out, item) {
      return out.concat(Array.isArray(item) ? flat(item) : [item]);
    }, []);
  }

  function kit(h) {
    var k = {};
    k.rect = function (x, y, w, ht, cls, rx) {
      return h.el('rect', { x: x, y: y, width: w, height: ht, rx: rx == null ? 8 : rx, class: cls || 'sc-panel' });
    };
    k.text = function (x, y, str, cls) { return h.text(x, y, str, cls || 'sc-label'); };
    k.line = function (x1, y1, x2, y2, cls) {
      return h.el('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: cls || 'sc-line' });
    };
    k.circle = function (cx, cy, r, cls) { return h.el('circle', { cx: cx, cy: cy, r: r, class: cls }); };
    k.path = function (d, cls) { return h.el('path', { d: d, class: cls }); };
    k.skel = function (x, y, w) { return k.rect(x, y, w, 8, 'sc-skel', 4); };
    k.tick = function (cx, cy, cls) {
      return k.path('M' + (cx - 4.5) + ' ' + cy + 'L' + (cx - 1) + ' ' + (cy + 3.5) + 'L' + (cx + 5) + ' ' + (cy - 3.5), cls || 'sc-tick');
    };
    k.chrome = function (w, ht, title, term) {
      var parts = [
        k.rect(1, 1, w - 2, ht - 2, 'sc-panel', 12),
        k.path('M1 32V13a12 12 0 0 1 12-12h' + (w - 26) + 'a12 12 0 0 1 12 12v19z', 'sc-bar')
      ];
      if (term) {
        parts.push(k.path('M1 32H' + (w - 1) + 'V' + (ht - 13) + 'a12 12 0 0 1-12 12H13a12 12 0 0 1-12-12z', 'sc-term-body'));
      }
      parts.push(k.line(1, 32, w - 1, 32));
      parts.push(k.circle(18, 17, 4, 'sc-dot'), k.circle(33, 17, 4, 'sc-dot'), k.circle(48, 17, 4, 'sc-dot'));
      parts.push(k.text(w / 2, 21, title, 'sc-muted sc-middle'));
      return parts;
    };
    k.button = function (x, y, w, ht, label) {
      return [k.rect(x, y, w, ht, 'sc-chip-accent', 8), k.text(x + w / 2, y + ht / 2 + 5, label, 'sc-on-accent sc-middle')];
    };
    k.badge = function (cx, cy, n) {
      return [k.circle(cx, cy, 9, 'sc-fill-accent'), k.text(cx, cy + 4.5, String(n), 'sc-on-accent sc-middle')];
    };
    k.arrow = function (x1, y, x2) {
      return [
        k.line(x1, y, x2 - 6, y, 'sc-line-strong'),
        h.el('polygon', { points: x2 + ',' + y + ' ' + (x2 - 9) + ',' + (y - 5.5) + ' ' + (x2 - 9) + ',' + (y + 5.5), class: 'sc-arrow' })
      ];
    };
    return k;
  }

  function scene(w, ht, build) {
    return function (h) { return h.svg(w, ht, flat(build(kit(h)))); };
  }

  var STATUS = ['sc-fill-ok', 'sc-fill-ok', 'sc-ring-accent', 'sc-chip'];

  /* Small dropdown triangle used by the harness picker. */
  function caret(k, x, y) {
    return k.path('M' + x + ' ' + y + 'h10l-5 6z', 'sc-arrow');
  }

  /* Score ring: 80 percent of the circle, starting at the top. */
  function scoreRing(k, cx, cy, r) {
    var c = 2 * Math.PI * r;
    var ring = k.circle(cx, cy, r, 'sc-ring-ok');
    ring.setAttribute('stroke-dasharray', (c * 0.8).toFixed(1) + ' ' + c.toFixed(1));
    ring.setAttribute('transform', 'rotate(-90 ' + cx + ' ' + cy + ')');
    return ring;
  }

  HVE.scenes = {
    hero: {
      alt: {
        en: 'A simplified Copilot chat window where the rpi skill plans a small app next to a progress checklist.',
        vi: 'Cửa sổ chat Copilot được đơn giản hóa, trong đó skill rpi lập kế hoạch cho một ứng dụng nhỏ, cạnh một danh sách tiến độ.'
      },
      draw: scene(480, 320, function (k) {
        var rows = ['Plan', 'Implement', 'Review', 'Follow-up'];
        var out = [
          k.chrome(480, 320, 'Copilot · hve-core'),
          k.line(306, 33, 306, 319),
          k.rect(56, 48, 242, 32, 'sc-chip-accent', 10),
          k.text(68, 69, '/rpi build a small quiz app', 'sc-mono-on-accent'),
          k.circle(28, 108, 10, 'sc-fill-accent2'),
          k.skel(48, 100, 220), k.skel(48, 116, 180), k.skel(48, 132, 200),
          k.rect(48, 152, 248, 62, 'sc-chip', 10),
          k.text(62, 176, 'Plan', 'sc-label'),
          k.text(62, 198, 'P01 · P02 · P03', 'sc-mono-muted'),
          k.rect(14, 264, 284, 42, 'sc-panel-2', 10),
          k.text(28, 290, '/', 'sc-mono'),
          k.rect(38, 277, 2, 16, 'sc-fill-accent', 1),
          k.circle(274, 285, 13, 'sc-fill-accent'),
          k.path('M274 291V279M268 285l6-6 6 6', 'sc-tick'),
          k.text(322, 62, 'Progress', 'sc-title'),
          k.line(332, 98, 332, 218)
        ];
        rows.forEach(function (label, i) {
          var cy = 98 + i * 40;
          out.push(k.circle(332, cy, 10, STATUS[i]));
          if (i < 2) out.push(k.tick(332, cy));
          out.push(k.text(352, cy + 5, label, 'sc-label'));
        });
        return out;
      })
    },
    'marketplace-app': {
      alt: {
        en: 'The Copilot App Customize screen: open marketplace settings, add microsoft/hve-core, search for hve-core, then choose Install.',
        vi: 'Màn hình Customize của Copilot App: mở cài đặt marketplace, thêm microsoft/hve-core, tìm hve-core, rồi chọn Install.'
      },
      draw: scene(480, 236, function (k) {
        var items = ['Skills', 'Plugins', 'Agents', 'MCP'];
        var out = [k.chrome(480, 236, 'Customize'), k.line(136, 33, 136, 235)];
        items.forEach(function (label, i) {
          var y = 46 + i * 32;
          if (i === 1) {
            out.push(k.rect(10, y, 116, 28, 'sc-chip-accent', 8), k.text(24, y + 19, label, 'sc-on-accent'));
          } else {
            out.push(k.text(24, y + 19, label, 'sc-label'));
          }
        });
        out.push(
          k.text(152, 62, 'Plugins', 'sc-title'),
          k.rect(372, 44, 96, 26, 'sc-chip', 8),
          k.text(420, 61, '+ Marketplace', 'sc-small sc-middle'),
          k.badge(356, 57, 1),
          k.rect(152, 84, 284, 32, 'sc-panel-2', 8),
          k.text(166, 105, 'hve-core', 'sc-mono'),
          k.badge(456, 100, 2),
          k.rect(152, 130, 316, 84, 'sc-chip', 10),
          k.rect(168, 148, 44, 44, 'sc-chip-accent', 10),
          k.text(190, 177, 'H', 'sc-on-accent sc-middle'),
          k.text(226, 160, 'hve-core', 'sc-label'),
          k.text(226, 182, 'microsoft/hve-core', 'sc-muted'),
          k.button(364, 156, 70, 32, 'Install'),
          k.badge(452, 172, 3)
        );
        return out;
      })
    },
    'marketplace-cli': {
      alt: {
        en: 'A terminal running copilot plugin marketplace add, copilot plugin install hve-core@hve-core, and copilot plugin list.',
        vi: 'Terminal chạy copilot plugin marketplace add, copilot plugin install hve-core@hve-core và copilot plugin list.'
      },
      draw: scene(480, 256, function (k) {
        var cmds = [
          [62, '$ copilot plugin marketplace add microsoft/hve-core', 1],
          [120, '$ copilot plugin install hve-core@hve-core', 2],
          [178, '$ copilot plugin list', 3]
        ];
        var out = [k.chrome(480, 256, 'Terminal', true)];
        cmds.forEach(function (c) {
          out.push(
            k.text(16, c[0], c[1], 'sc-mono'),
            k.badge(456, c[0] - 4, c[2]),
            k.tick(24, c[0] + 18, 'sc-tick-ok'),
            k.skel(40, c[0] + 12, 150)
          );
        });
        out.push(k.text(16, 236, '$', 'sc-mono'), k.rect(30, 223, 8, 15, 'sc-fill-accent', 1));
        return out;
      })
    },
    'marketplace-vscode': {
      alt: {
        en: 'The VS Code Chat customizations view with Browse, Configure Marketplaces, and an Install button for hve-core.',
        vi: 'Giao diện tùy chỉnh Chat trong VS Code với Browse, Configure Marketplaces và nút Install cho hve-core.'
      },
      draw: scene(480, 238, function (k) {
        return [
          k.chrome(480, 238, 'Chat'),
          k.text(20, 54, 'Browse', 'sc-label'),
          k.line(16, 62, 70, 62, 'sc-line-accent'),
          k.badge(86, 49, 2),
          k.rect(300, 40, 166, 28, 'sc-chip', 8),
          k.text(383, 58, 'Configure Marketplaces', 'sc-small sc-middle'),
          k.badge(286, 54, 1),
          k.line(1, 70, 479, 70),
          k.rect(14, 84, 452, 64, 'sc-chip', 10),
          k.rect(28, 98, 36, 36, 'sc-chip-accent', 8),
          k.text(46, 122, 'H', 'sc-on-accent sc-middle'),
          k.text(76, 112, 'hve-core', 'sc-label'),
          k.text(76, 132, 'microsoft/hve-core', 'sc-muted'),
          k.button(380, 100, 72, 32, 'Install'),
          k.badge(366, 116, 3),
          k.rect(14, 160, 452, 64, 'sc-panel-2', 10),
          k.rect(28, 174, 36, 36, 'sc-skel', 8),
          k.skel(76, 180, 160), k.skel(76, 196, 110),
          k.rect(380, 176, 72, 32, 'sc-skel', 8)
        ];
      })
    },
    'harness-picker': {
      alt: {
        en: 'A chat session target picker with Copilot selected instead of Local.',
        vi: 'Bộ chọn đích của phiên chat với Copilot được chọn thay vì Local.'
      },
      draw: scene(480, 252, function (k) {
        return [
          k.chrome(480, 252, 'Chat'),
          k.skel(20, 52, 240), k.skel(20, 68, 300), k.skel(20, 84, 200),
          k.rect(20, 100, 200, 92, 'sc-chip', 10),
          k.rect(28, 108, 184, 34, 'sc-chip-accent', 8),
          k.text(42, 130, 'Copilot', 'sc-on-accent'),
          k.tick(194, 124),
          k.text(42, 170, 'Local', 'sc-label'),
          k.rect(14, 200, 452, 46, 'sc-panel-2', 10),
          k.rect(24, 208, 112, 30, 'sc-chip', 8),
          k.text(36, 228, 'Copilot', 'sc-small'),
          caret(k, 118, 220),
          k.skel(156, 220, 200),
          k.circle(440, 223, 14, 'sc-fill-accent'),
          k.path('M440 229V217M434 223l6-6 6 6', 'sc-tick')
        ];
      })
    },
    'skill-list': {
      alt: {
        en: 'Typing a slash in chat opens a list of skills that includes rpi.',
        vi: 'Gõ dấu gạch chéo trong chat sẽ mở danh sách skill, trong đó có rpi.'
      },
      draw: scene(480, 258, function (k) {
        var names = ['/rpi', '/code-review', '/security', '/git-workflow'];
        var out = [k.chrome(480, 258, 'Chat'), k.rect(14, 46, 290, 148, 'sc-chip', 10)];
        names.forEach(function (n, i) {
          var y = 54 + i * 34;
          if (i === 0) {
            out.push(k.rect(22, y, 274, 30, 'sc-chip-accent', 8), k.text(36, y + 20, n, 'sc-mono-on-accent'));
          } else {
            out.push(k.text(36, y + 20, n, 'sc-mono'));
          }
        });
        out.push(
          k.rect(316, 46, 150, 148, 'sc-panel-2', 10),
          k.skel(330, 64, 100), k.skel(330, 88, 116), k.skel(330, 104, 90), k.skel(330, 120, 108),
          k.rect(14, 206, 452, 42, 'sc-panel-2', 10),
          k.text(28, 232, '/', 'sc-mono'),
          k.rect(38, 220, 2, 16, 'sc-fill-accent', 1)
        );
        return out;
      })
    },
    'rpi-rail': {
      alt: {
        en: 'The RPI lifecycle: Plan, Implement, Review, and Follow-up in a row, with optional Challenge, Research, Critique, Refine, and Walkthrough branching off.',
        vi: 'Vòng đời RPI: Plan, Implement, Review và Follow-up thành một hàng, cùng các pha tùy chọn Challenge, Research, Critique, Refine và Walkthrough rẽ nhánh.'
      },
      draw: scene(480, 202, function (k) {
        var main = ['Plan', 'Implement', 'Review', 'Follow-up'];
        var opt = ['Challenge', 'Research', 'Critique', 'Refine', 'Walkthrough'];
        var out = [];
        main.forEach(function (label, i) {
          var x = 12 + i * 120;
          out.push(k.rect(x, 44, 96, 44, 'sc-chip-accent', 10), k.text(x + 48, 71, label, 'sc-on-accent sc-middle'));
          if (i < 3) out.push(k.arrow(x + 100, 66, x + 118));
        });
        out.push(
          k.line(60, 88, 60, 118, 'sc-line-dashed'), k.line(56, 118, 242, 118, 'sc-line-dashed'),
          k.line(300, 88, 300, 118, 'sc-line-dashed'), k.line(300, 118, 335, 118, 'sc-line-dashed')
        );
        opt.forEach(function (label, i) {
          var x = 10 + i * 93;
          if (i < 4) out.push(k.line(x + 44, 118, x + 44, 150, 'sc-line-dashed'));
          out.push(k.rect(x, 150, 88, 34, 'sc-chip-dashed', 8), k.text(x + 44, 171, label, 'sc-small sc-middle'));
        });
        return out;
      })
    },
    'tracking-tree': {
      alt: {
        en: 'A .copilot-tracking folder tree with plans, changes, reviews, and rpi-sessions folders.',
        vi: 'Cây thư mục .copilot-tracking gồm các thư mục plans, changes, reviews và rpi-sessions.'
      },
      draw: scene(480, 236, function (k) {
        var rows = [
          [60, 16, '.copilot-tracking/', 'folder'],
          [90, 44, 'plans/', 'folder'],
          [118, 72, 'task-plan.md', 'file'],
          [146, 44, 'changes/', 'folder'],
          [174, 44, 'reviews/', 'folder'],
          [202, 44, 'rpi-sessions/', 'folder']
        ];
        var out = [
          k.chrome(480, 236, 'Explorer'),
          k.line(24, 72, 24, 198),
          k.line(52, 102, 52, 118)
        ];
        [90, 146, 174, 202].forEach(function (y) { out.push(k.line(24, y + 6, 38, y + 6)); });
        out.push(k.line(52, 118, 62, 118));
        rows.forEach(function (r) {
          var y = r[0], x = r[1];
          out.push(r[3] === 'folder' ? k.rect(x + 2, y - 3, 18, 13, 'sc-folder', 3) : k.rect(x + 4, y - 4, 13, 16, 'sc-chip', 3));
          out.push(k.text(x + 28, y + 8, r[2], 'sc-mono'));
        });
        return out;
      })
    },
    'plan-excerpt': {
      alt: {
        en: 'An excerpt of a plan with an executive summary, a phase checklist, and planning decisions D1 and D2.',
        vi: 'Đoạn trích một kế hoạch gồm phần tóm tắt, danh sách phase và các quyết định D1, D2.'
      },
      draw: scene(480, 232, function (k) {
        var out = [
          k.chrome(480, 232, 'task-plan.md'),
          k.text(20, 60, 'Plan', 'sc-title'),
          k.skel(20, 74, 280), k.skel(20, 90, 230),
          k.text(20, 124, 'Phase checklist', 'sc-label'),
          k.text(300, 124, 'Decisions', 'sc-label')
        ];
        ['P01', 'P02', 'P03'].forEach(function (id, i) {
          var y = 138 + i * 28;
          out.push(k.rect(20, y, 18, 18, i === 0 ? 'sc-chip-accent' : 'sc-chip', 5));
          if (i === 0) out.push(k.tick(29, y + 9));
          out.push(k.text(48, y + 14, id, 'sc-mono'), k.skel(88, y + 5, 150));
        });
        ['D1', 'D2'].forEach(function (id, i) {
          var y = 138 + i * 36;
          out.push(k.rect(300, y, 166, 28, 'sc-chip', 8), k.text(312, y + 19, id, 'sc-mono'), k.skel(344, y + 10, 108));
        });
        return out;
      })
    },
    canvas: {
      alt: {
        en: 'The RPI Workflow canvas beside the chat, showing phases and the decisions waiting for you.',
        vi: 'Canvas RPI Workflow bên cạnh khung chat, hiển thị các phase và những quyết định đang chờ bạn.'
      },
      draw: scene(480, 270, function (k) {
        var out = [
          k.chrome(480, 270, 'Session'),
          k.line(236, 33, 236, 269),
          k.rect(70, 48, 150, 30, 'sc-chip-accent', 10),
          k.text(84, 68, '/rpi', 'sc-mono-on-accent'),
          k.skel(22, 96, 190), k.skel(22, 112, 160), k.skel(22, 128, 176), k.skel(22, 144, 120),
          k.rect(14, 214, 210, 38, 'sc-panel-2', 10),
          k.text(252, 58, 'RPI Workflow', 'sc-title'),
          k.line(268, 88, 448, 88)
        ];
        ['P', 'I', 'R', 'F'].forEach(function (letter, i) {
          var cx = 268 + i * 60;
          out.push(k.circle(cx, 88, 12, STATUS[i]), k.text(cx, 92.5, letter, i < 2 ? 'sc-on-accent sc-middle' : 'sc-small sc-middle'));
        });
        out.push(
          k.rect(252, 118, 214, 128, 'sc-chip', 10),
          k.text(266, 142, 'Decisions', 'sc-label'),
          k.skel(266, 154, 170), k.skel(266, 170, 130),
          k.button(266, 196, 92, 32, 'Approve'),
          k.rect(366, 196, 88, 32, 'sc-panel-2', 8),
          k.text(410, 217, 'Change', 'sc-small sc-middle')
        );
        return out;
      })
    },
    'review-findings': {
      alt: {
        en: 'A review log listing findings RV-001 to RV-003 with severities and an overall outcome.',
        vi: 'Nhật ký review liệt kê các phát hiện RV-001 đến RV-003 kèm mức độ nghiêm trọng và kết quả chung.'
      },
      draw: scene(480, 244, function (k) {
        var rows = [['RV-001', 'High', 'sc-fill-danger', 230], ['RV-002', 'Medium', 'sc-fill-warn', 190], ['RV-003', 'Low', 'sc-fill-info', 150]];
        var out = [k.chrome(480, 244, 'Review log')];
        rows.forEach(function (r, i) {
          var y = 46 + i * 44;
          out.push(
            k.rect(14, y, 452, 36, 'sc-chip', 8),
            k.text(28, y + 23, r[0], 'sc-mono'),
            k.rect(112, y + 7, 92, 22, 'sc-panel-2', 11),
            k.circle(127, y + 18, 5, r[2]),
            k.text(139, y + 22, r[1], 'sc-small'),
            k.skel(220, y + 14, r[3] - 20)
          );
        });
        out.push(
          k.rect(14, 184, 452, 46, 'sc-panel-2', 10),
          k.text(28, 212, 'Outcome', 'sc-label'),
          k.rect(114, 196, 98, 26, 'sc-chip', 13),
          k.circle(130, 209, 5, 'sc-fill-warn'),
          k.text(144, 214, 'Revise', 'sc-small')
        );
        return out;
      })
    },
    'quiz-done': {
      alt: {
        en: 'The HVE Quiz results screen showing a score and a restart button.',
        vi: 'Màn hình kết quả của HVE Quiz hiển thị điểm số và nút làm lại.'
      },
      draw: scene(480, 236, function (k) {
        var dots = [[80, 96, 'sc-fill-ok'], [120, 168, 'sc-fill-warn'], [388, 92, 'sc-fill-info'], [418, 164, 'sc-fill-accent'], [58, 200, 'sc-fill-danger'], [432, 212, 'sc-fill-accent2']];
        var out = [k.chrome(480, 236, 'HVE Quiz')];
        dots.forEach(function (d) { out.push(k.circle(d[0], d[1], 5, d[2])); });
        out.push(
          k.circle(240, 108, 44, 'sc-ring-bg'),
          scoreRing(k, 240, 108, 44),
          k.text(240, 118, '4/5', 'sc-big'),
          k.button(190, 172, 100, 34, 'Restart')
        );
        return out;
      })
    }
  };

})(typeof window !== 'undefined' ? window : this);
