/*
 * SVG scene registry. Each scene is { alt: localized text, markers?: [n...], draw: function (h) }.
 * draw(h) runs at render time (never at load) and returns an SVG element built with the
 * helper h = { svg(w, h, kids), el(tag, attrs, kids), text(x, y, str, cls), t(localizedText) } supplied by render.js.
 * Scenes are generic (labels, not pixel-exact client UI) and take every color from CSS classes
 * (sc-* in styles.css), so they follow the light and dark themes. The older scenes draw product terms, RPI
 * phase names, commands, and file names in English, as the clients and the RPI files show them (decision D26);
 * only their few plain captions (hero "Progress" and the request line, plan-excerpt headings) go through k.tx.
 * The canvas scenes also draw localized captions with
 * k.tx (the page language is read at draw time) and keep control names in English, as the client shows them.
 * A scene that draws numbered markers (k.marker) lists the same numbers in `markers`; the canvas block's
 * legend must match them, and scripts/validate-content.mjs proves it by drawing each scene with a stub helper.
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
    // Localized text: h.t picks the page language at draw time, so a language change only needs a redraw.
    k.tx = function (x, y, loc, cls) { return k.text(x, y, h.t(loc), cls); };
    // A numbered marker. The block legend must list exactly the numbers a scene declares in `markers`.
    k.marker = function (cx, cy, n) {
      return h.el('g', { class: 'sc-marker', 'data-marker': n }, [
        k.circle(cx, cy, 10, 'sc-marker-bg'),
        k.text(cx, cy + 4.5, String(n), 'sc-on-accent sc-middle')
      ]);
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

  /* Helpers for the canvas scenes. Control names are literal (the client shows them in English);
     captions go through k.tx so they follow the page language. */
  var L = HVE.text;
  function cw(str, mono) { return Math.round(str.length * (mono ? 7.4 : 6.3) + 14); }
  function region(k, x, y, w, ht) { return k.rect(x, y, w, ht, 'sc-panel-2', 8); }
  function chip(k, x, y, str, mono, cls) {
    return [k.rect(x, y, cw(str, mono), 20, cls || 'sc-chip', 6), k.text(x + 7, y + 14, str, mono ? 'sc-mono-muted' : 'sc-small')];
  }
  function pill(k, x, y, label, dot, cls) {
    var w = Math.round(label.length * 6.3 + (dot ? 31 : 20));
    var out = [k.rect(x, y, w, 20, cls || 'sc-chip', 10)];
    if (dot) out.push(k.circle(x + 11, y + 10, 4.5, dot));
    out.push(k.text(x + (dot ? 21 : 10), y + 14, label, 'sc-small'));
    return out;
  }
  function sbtn(k, x, y, label, w) {
    var bw = w || Math.round(label.length * 6.3 + 18);
    return [k.rect(x, y, bw, 26, 'sc-chip', 8), k.text(x + bw / 2, y + 17.5, label, 'sc-small sc-middle')];
  }
  function radio(k, cx, cy, on) {
    return on ? [k.circle(cx, cy, 6.5, 'sc-ring-accent'), k.circle(cx, cy, 3, 'sc-fill-accent')] : [k.circle(cx, cy, 6.5, 'sc-chip')];
  }
  function skels(k, x, y, widths, gap) {
    return widths.map(function (w, i) { return k.skel(x, y + i * (gap || 16), w); });
  }
  function rpiHead(k, ht) { return k.chrome(480, ht, 'RPI Workflow'); }

  HVE.scenes = {
    hero: {
      alt: {
        en: 'Illustration: Copilot plans the workshop assistant beside the RPI checklist.',
        vi: 'Hình minh họa: Copilot lập kế hoạch cho trợ lý workshop cạnh danh sách RPI.',
        ko: '그림: Copilot이 RPI 체크리스트 옆에서 워크숍 도우미의 개발 계획을 세우는 모습입니다.',
        th: 'ภาพประกอบ: Copilot วางแผนสร้างผู้ช่วยเวิร์กช็อปข้างรายการตรวจสอบ RPI'
      },
      draw: scene(480, 320, function (k) {
        var rows = ['Plan', 'Implement', 'Review', 'Follow-up'];
        var out = [
          k.chrome(480, 320, 'Copilot · hve-core'),
          k.line(306, 33, 306, 319),
          k.rect(56, 46, 242, 46, 'sc-chip-accent', 10),
          k.text(68, 64, HVE.render && HVE.render.skillToken ? HVE.render.skillToken('rpi') : '/rpi', 'sc-mono-on-accent'),
          k.tx(68, 82, L('build a workshop assistant', 'xây trợ lý workshop', '워크숍 도우미 만들기', 'สร้างผู้ช่วยเวิร์กช็อป'), 'sc-on-accent'),
          k.circle(28, 108, 10, 'sc-fill-accent2'),
          k.text(48, 114, 'Where is Lab 1?', 'sc-label'),
          k.text(48, 136, 'Room A · agenda.md', 'sc-mono-muted'),
          k.rect(48, 152, 248, 62, 'sc-chip', 10),
          k.text(62, 176, 'Plan', 'sc-label'),
          k.text(62, 198, 'P01 · P02 · P03', 'sc-mono-muted'),
          k.rect(14, 264, 284, 42, 'sc-panel-2', 10),
          k.text(28, 290, '/', 'sc-mono'),
          k.rect(38, 277, 2, 16, 'sc-fill-accent', 1),
          k.circle(274, 285, 13, 'sc-fill-accent'),
          k.path('M274 291V279M268 285l6-6 6 6', 'sc-tick'),
          k.tx(322, 62, L('Progress', 'Tiến độ', '진행 상황', 'ความคืบหน้า'), 'sc-title'),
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
    'partner-hero': {
      alt: L(
        'Illustrative account brief: a renewal in 12 days and a request for a fee comparison lead to a suggestion for the manager to review.',
        'Bản tóm tắt hồ sơ khách hàng minh họa: còn 12 ngày đến kỳ gia hạn và khách hàng đã yêu cầu so sánh phí. Từ hai dữ kiện này, trợ lý đề xuất bước tiếp theo để chuyên viên quan hệ khách hàng xem xét.'
      ),
      draw: scene(480, 320, function (k) {
        return [
          k.chrome(480, 320, 'Contoso · Relationship Manager Intelligence'),
          k.text(24, 68, 'Northwind Traders', 'sc-title'),
          pill(k, 372, 50, 'RM-7', 'sc-fill-ok'),
          k.line(24, 86, 456, 86),
          k.tx(24, 116, L('Renewal in 12 days', 'Còn 12 ngày tới kỳ gia hạn')),
          chip(k, 355, 100, 'C1 · CRM', true),
          k.tx(24, 151, L('Fee comparison requested', 'Yêu cầu so sánh phí')),
          chip(k, 355, 135, 'E1 · Email', true),
          k.tx(24, 186, L('Activity down · cause unknown', 'Giao dịch giảm · chưa rõ lý do')),
          chip(k, 355, 170, 'T1 · Data', true),
          region(k, 20, 210, 440, 90),
          k.tx(36, 238, L('Suggested next action', 'Bước tiếp theo được đề xuất'), 'sc-muted'),
          k.tx(36, 274, L('Prepare a fee comparison', 'Lập bảng so sánh phí'), 'sc-title'),
          k.rect(342, 247, 104, 34, 'sc-chip-accent'),
          k.tx(394, 269, L('Draft', 'Bản nháp'), 'sc-on-accent sc-middle')
        ];
      })
    },
    'marketplace-app': {
      alt: {
        en: 'The Copilot App Customize screen: open marketplace settings, add microsoft/hve-core, search for hve-core, then choose Install.',
        vi: 'Màn hình Customize của Copilot App: mở cài đặt marketplace, thêm microsoft/hve-core, tìm hve-core, rồi chọn Install.',
        ko: 'Copilot App의 Customize 화면에서 마켓플레이스 설정을 열고 microsoft/hve-core를 추가한 다음 hve-core를 검색해 Install을 선택하는 과정입니다.',
        th: 'หน้าจอ Customize ใน Copilot App แสดงวิธีเปิดการตั้งค่ามาร์เก็ตเพลซ เพิ่ม microsoft/hve-core ค้นหา hve-core แล้วเลือก Install'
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
        vi: 'Terminal chạy copilot plugin marketplace add, copilot plugin install hve-core@hve-core và copilot plugin list.',
        ko: 'copilot plugin marketplace add, copilot plugin install hve-core@hve-core, copilot plugin list를 실행하는 터미널입니다.',
        th: 'เทอร์มินัลที่เรียกใช้ copilot plugin marketplace add, copilot plugin install hve-core@hve-core และ copilot plugin list'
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
        vi: 'Giao diện tùy chỉnh Chat trong VS Code với Browse, Configure Marketplaces và nút Install cho hve-core.',
        ko: 'Browse, Configure Marketplaces, hve-core의 Install 버튼이 있는 VS Code Chat 사용자 지정 보기입니다.',
        th: 'มุมมองปรับแต่ง VS Code Chat ที่มี Browse, Configure Marketplaces และปุ่ม Install สำหรับ hve-core'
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
        vi: 'Bộ chọn đích của phiên chat với Copilot được chọn thay vì Local.',
        ko: 'Local 대신 Copilot이 선택된 채팅 세션 대상 선택기입니다.',
        th: 'ตัวเลือกเป้าหมายของเซสชันแชตที่เลือก Copilot แทน Local'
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
        vi: 'Gõ dấu gạch chéo trong chat sẽ mở danh sách skill, trong đó có rpi.',
        ko: '채팅에 슬래시를 입력하면 rpi가 포함된 스킬 목록이 열립니다.',
        th: 'พิมพ์เครื่องหมายทับในแชตเพื่อเปิดรายการสกิลที่มี rpi อยู่ด้วย'
      },
      draw: scene(480, 258, function (k) {
        var tok = HVE.render && HVE.render.skillToken ? HVE.render.skillToken : function (n) { return '/' + n; };
        var names = ['rpi', 'code-review', 'security', 'git-workflow'].map(tok);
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
        vi: 'Sơ đồ RPI có bốn giai đoạn chính trên cùng một hàng: Plan, Implement, Review và Follow-up. Các nhánh tùy chọn gồm Challenge, Research, Critique, Refine và Walkthrough.',
        ko: 'RPI 수명 주기: Plan, Implement, Review, Follow-up이 한 줄로 이어지고 선택 단계인 Challenge, Research, Critique, Refine, Walkthrough가 가지처럼 뻗어 있습니다.',
        th: 'วงจร RPI แสดง Plan, Implement, Review และ Follow-up เรียงกันเป็นแถว โดยมีขั้นตอนเสริม Challenge, Research, Critique, Refine และ Walkthrough แยกออกเป็นแขนง'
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
        vi: 'Cây thư mục .copilot-tracking gồm các thư mục plans, changes, reviews và rpi-sessions.',
        ko: 'plans, changes, reviews, rpi-sessions 폴더가 있는 .copilot-tracking 폴더 트리입니다.',
        th: 'โครงสร้างโฟลเดอร์ .copilot-tracking ที่มีโฟลเดอร์ plans, changes, reviews และ rpi-sessions'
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
        en: 'An excerpt of a plan: an Executive Summary with Bottom line, Why this matters, Planning result and Confidence, a What You May Not Know section, a Phase Checklist with a change map of three new files and phase P01 with tasks P01-T01 to P01-T03, and planning decisions D4 Deferred, D5 Proposed and D6 Confirmed.',
        vi: 'Đoạn trích một kế hoạch: Executive Summary với Bottom line, Why this matters, Planning result và Confidence, mục What You May Not Know, Phase Checklist với change map gồm ba tệp mới và phase P01 cùng các task P01-T01 đến P01-T03, và các quyết định D4 Deferred, D5 Proposed, D6 Confirmed.',
        ko: '계획 일부입니다. Executive Summary에는 Bottom line, Why this matters, Planning result, Confidence가 있습니다. 이어서 What You May Not Know 섹션, 새 파일 세 개의 변경 맵과 P01 단계의 작업 P01-T01~P01-T03이 있는 Phase Checklist, 계획 결정 사항 D4 Deferred, D5 Proposed, D6 Confirmed가 표시됩니다.',
        th: 'ส่วนหนึ่งของแผนแสดง Executive Summary ที่มี Bottom line, Why this matters, Planning result และ Confidence ตามด้วยส่วน What You May Not Know และ Phase Checklist ที่มีแผนผังการเปลี่ยนแปลงไฟล์ใหม่สามไฟล์และขั้น P01 พร้อมงาน P01-T01 ถึง P01-T03 รวมถึงการตัดสินใจในแผน D4 Deferred, D5 Proposed และ D6 Confirmed'
      },
      draw: scene(480, 296, function (k) {
        var out = [
          k.chrome(480, 296, 'prototype-plan.md'),
          k.text(20, 56, 'Executive Summary', 'sc-label'),
          k.text(270, 56, 'Phase Checklist', 'sc-label'),
          k.text(20, 168, 'What You May Not Know', 'sc-label'),
          k.skel(20, 178, 220), k.skel(20, 194, 180),
          k.line(256, 44, 256, 216),
          k.line(20, 226, 460, 226),
          k.text(20, 248, 'Planning Decisions', 'sc-label')
        ];
        [['Bottom line', 120], ['Why this matters', 90], ['Planning result', 100], ['Confidence', 130]].forEach(function (r, i) {
          var y = 76 + i * 22;
          out.push(k.text(20, y, r[0], 'sc-small'), k.skel(122, y - 8, r[1]));
        });
        [['index.html', 270, 76], ['styles.css', 370, 64], ['app.js', 370, 94]].forEach(function (f) {
          out.push(k.rect(f[1], f[2], 86, 24, 'sc-chip-dashed', 6), k.text(f[1] + 8, f[2] + 16, f[0], 'sc-mono-muted'));
        });
        out.push(k.line(356, 84, 370, 76, 'sc-line-strong'), k.line(356, 92, 370, 106, 'sc-line-strong'));
        out.push(k.rect(270, 130, 14, 14, 'sc-chip', 3), k.text(292, 142, 'P01', 'sc-mono'), k.skel(326, 134, 120));
        ['P01-T01', 'P01-T02', 'P01-T03'].forEach(function (id, i) {
          var y = 156 + i * 20;
          out.push(k.rect(286, y, 12, 12, 'sc-chip', 3), k.text(306, y + 10, id, 'sc-mono-muted'), k.skel(370, y + 2, 76));
        });
        [['D4', 'Deferred', 'sc-chip'], ['D5', 'Proposed', 'sc-ring-accent'], ['D6', 'Confirmed', 'sc-fill-ok']].forEach(function (d, i) {
          var x = 20 + i * 150;
          out.push(k.text(x, 278, d[0], 'sc-mono'), pill(k, x + 28, 263, d[1], d[2]));
        });
        return out;
      })
    },
    'canvas-anatomy': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The RPI Workflow canvas with four numbered regions. The simplified header shows the four core phases; optional Research and optional-phase controls are not pictured.',
        vi: 'Canvas RPI Workflow với bốn vùng được đánh số. Phần đầu chỉ hiển thị bốn giai đoạn cốt lõi, không minh họa Research hay các nút điều khiển giai đoạn tùy chọn.',
        ko: '네 영역에 번호를 매긴 RPI Workflow 캔버스입니다. 간략화한 머리글에 기본 단계 네 개가 표시되며 선택 단계인 Research와 선택 단계용 컨트롤은 그림에 없습니다.',
        th: 'แคนวาส RPI Workflow ที่แบ่งเป็นสี่ส่วนพร้อมหมายเลข ส่วนหัวแบบย่อแสดงสี่ขั้นตอนหลัก ภาพนี้ไม่แสดงขั้นตอนเสริม Research และตัวควบคุมขั้นตอนเสริม'
      },
      draw: scene(480, 280, function (k) {
        var rail = [['Plan', 156, 'sc-fill-ok'], ['Implement', 222, 'sc-fill-ok'], ['Review', 314, 'sc-ring-accent'], ['Follow-up', 390, 'sc-chip']];
        var out = [
          rpiHead(k, 280),
          region(k, 10, 40, 460, 38), region(k, 10, 86, 86, 184), region(k, 104, 86, 230, 184), region(k, 342, 86, 128, 184),
          k.skel(26, 55, 50), chip(k, 90, 49, 'R4P2', true),
          k.tx(20, 112, L('Outline', 'Mục lục', '개요', 'เค้าโครง'), 'sc-muted'),
          k.tx(124, 112, L('Document', 'Tài liệu', '문서', 'เอกสาร'), 'sc-muted'),
          k.text(356, 112, 'Steer', 'sc-muted')
        ];
        rail.forEach(function (r, i) {
          out.push(k.circle(r[1], 59, 8, r[2]), k.text(r[1] + 13, 63, r[0], 'sc-small'));
          if (i < 2) out.push(k.tick(r[1], 59));
        });
        [124, 146, 168, 190, 212].forEach(function (y, i) {
          if (i === 0) out.push(k.rect(18, y - 6, 70, 18, 'sc-chip', 6));
          out.push(k.skel(24, y, [60, 50, 64, 44, 56][i]));
        });
        [['D1', 124], ['F2', 154], ['P01', 184], ['P01-T02', 214]].forEach(function (r) {
          out.push(chip(k, 116, r[1], r[0], true), k.skel(116 + cw(r[0], true) + 10, r[1] + 6, 130 - cw(r[0], true) + 40));
        });
        out.push(
          k.text(356, 136, 'Needs your input', 'sc-small'), k.skel(356, 146, 96), k.skel(356, 160, 70),
          k.text(356, 190, 'Your feedback', 'sc-small'), k.skel(356, 200, 80),
          k.rect(354, 224, 104, 30, 'sc-chip', 8), k.text(366, 243, 'Add input', 'sc-muted'),
          k.marker(18, 44, 1), k.marker(18, 90, 2), k.marker(112, 90, 3), k.marker(350, 90, 4)
        );
        return out;
      })
    },
    'canvas-not-connected': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The RPI Workflow canvas on its Not connected page: a list of other sessions with RPI work, then the buttons Ask the agent, Copy request, and Show the sample session.',
        vi: 'Canvas RPI Workflow ở trang Not connected: danh sách các phiên khác có công việc RPI, rồi các nút Ask the agent, Copy request và Show the sample session.',
        ko: 'RPI Workflow 캔버스의 Not connected 페이지입니다. RPI 작업이 있는 다른 세션 목록 아래에 Ask the agent, Copy request, Show the sample session 버튼이 있습니다.',
        th: 'หน้า Not connected ของแคนวาส RPI Workflow แสดงเซสชันอื่นที่มีงาน RPI ตามด้วยปุ่ม Ask the agent, Copy request และ Show the sample session'
      },
      draw: scene(480, 236, function (k) {
        return [
          rpiHead(k, 236),
          k.rect(14, 44, 116, 22, 'sc-chip-dashed', 11), k.text(26, 59, 'Not connected', 'sc-small'),
          region(k, 14, 80, 452, 76),
          k.tx(32, 102, L('Other sessions with RPI work', 'Các phiên khác có công việc RPI', 'RPI 작업이 있는 다른 세션', 'เซสชันอื่นที่มีงาน RPI'), 'sc-muted'),
          skels(k, 32, 116, [160, 110], 14),
          sbtn(k, 372, 112, 'Show here', 84),
          k.button(14, 182, 112, 28, 'Ask the agent'),
          sbtn(k, 134, 182, 'Copy request', 104),
          sbtn(k, 250, 182, 'Show the sample session', 176),
          k.marker(22, 84, 1), k.marker(22, 174, 2), k.marker(142, 174, 3), k.marker(258, 174, 4)
        ];
      })
    },
    'canvas-plan': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Plan view of the RPI Workflow canvas: a summary with its readiness, a decision waiting for you, the phases and tasks, and the change map.',
        vi: 'Màn hình Plan của canvas RPI Workflow: phần tóm tắt và mức độ sẵn sàng, một vấn đề chờ bạn quyết định, các giai đoạn và tác vụ cùng sơ đồ thay đổi (change map).',
        ko: 'RPI Workflow 캔버스의 Plan 보기입니다. 요약과 준비 상태, 결정을 기다리는 항목, 단계와 작업, 변경 맵이 표시됩니다.',
        th: 'มุมมอง Plan ของแคนวาส RPI Workflow แสดงสรุปพร้อมสถานะความพร้อม ประเด็นที่รอคุณตัดสินใจ ขั้นตอนและงาน และแผนผังการเปลี่ยนแปลง'
      },
      draw: scene(480, 280, function (k) {
        var out = [
          rpiHead(k, 280),
          region(k, 10, 40, 234, 58), region(k, 10, 106, 234, 166), region(k, 252, 40, 218, 112), region(k, 252, 160, 218, 112),
          k.tx(34, 62, L('Summary', 'Tóm tắt', '요약', 'สรุป'), 'sc-muted'),
          pill(k, 28, 70, 'Ready', 'sc-fill-ok'), k.skel(110, 77, 120),
          k.tx(34, 130, L('Phases and tasks', 'Phase và tác vụ', '단계와 작업', 'ขั้นตอนและงาน'), 'sc-muted'),
          chip(k, 266, 56, 'D1', true), k.tx(306, 70, L('Needs your input', 'Cần ý kiến của bạn', '입력 필요', 'รอข้อมูลจากคุณ'), 'sc-small'),
          radio(k, 276, 92, true), k.skel(290, 88, 150), radio(k, 276, 112, false), k.skel(290, 108, 120),
          k.button(266, 120, 78, 26, 'Answer'),
          k.tx(272, 184, L('Change map', 'Sơ đồ thay đổi', '변경 맵', 'แผนผังการเปลี่ยนแปลง'), 'sc-muted'),
          k.rect(268, 198, 84, 32, 'sc-chip-dashed', 6), k.tx(310, 218, L('New', 'Mới', '신규', 'ใหม่'), 'sc-small sc-middle'),
          k.arrow(356, 214, 384),
          k.rect(388, 198, 70, 32, 'sc-ring-accent', 6), k.tx(423, 218, L('Changed', 'Đã đổi', '변경됨', 'เปลี่ยนแล้ว'), 'sc-small sc-middle'),
          chip(k, 268, 244, 'P01', true), chip(k, 388, 244, 'P01', true)
        ];
        [148, 180, 212, 244].forEach(function (y, i) {
          out.push(chip(k, 28, y, 'P01-T0' + (i + 1), true), k.skel(112, y + 6, 76 + (i % 2) * 20), k.circle(224, y + 10, 5, i < 2 ? 'sc-fill-ok' : 'sc-chip'));
        });
        out.push(k.marker(18, 44, 1), k.marker(260, 44, 2), k.marker(18, 110, 3), k.marker(260, 164, 4));
        return out;
      })
    },
    'canvas-decision': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'A decision card with three options (the first marked Recommended), a box for your own answer, and an Answer button, beside a decision the agent made with an Override button.',
        vi: 'Một thẻ quyết định với ba lựa chọn (lựa chọn đầu được đánh dấu Recommended), một ô để bạn tự viết câu trả lời và nút Answer, bên cạnh một quyết định do agent đưa ra có nút Override.',
        ko: '선택지 세 개(첫 번째에 Recommended 표시), 직접 답변을 입력하는 칸, Answer 버튼이 있는 결정 카드와 그 옆에 Override 버튼이 있는 에이전트의 결정이 표시됩니다.',
        th: 'การ์ดการตัดสินใจมีสามตัวเลือก (ตัวเลือกแรกมีป้าย Recommended) ช่องให้เขียนคำตอบเอง และปุ่ม Answer ข้างกันเป็นการตัดสินใจของเอเจนต์พร้อมปุ่ม Override'
      },
      draw: scene(480, 262, function (k) {
        var opts = ['Show the fallback', 'Guess an answer', 'Your own answer'];
        var out = [
          rpiHead(k, 262),
          region(k, 10, 40, 296, 214), region(k, 314, 40, 156, 124),
          chip(k, 24, 54, 'D1', true), k.tx(64, 68, L('A question the documents miss', 'Câu hỏi tài liệu không có', '문서에 답이 없는 질문', 'คำถามที่เอกสารไม่ตอบ'), 'sc-small')
        ];
        opts.forEach(function (label, i) {
          out.push(radio(k, 52, 106 + i * 24, i === 0), k.text(68, 110 + i * 24, label, 'sc-small'));
        });
        out.push(
          pill(k, 190, 96, 'Recommended', null, 'sc-panel-2'),
          k.rect(24, 178, 268, 26, 'sc-chip', 6), k.tx(36, 195, L('Write your answer here', 'Viết câu trả lời của bạn ở đây', '여기에 답변을 쓰세요', 'เขียนคำตอบที่นี่'), 'sc-muted'),
          k.button(24, 216, 90, 30, 'Answer'),
          chip(k, 326, 54, 'D2', true), k.tx(366, 68, L('Agent decided', 'Agent đã chọn', '에이전트가 결정함', 'เอเจนต์ตัดสินใจแล้ว'), 'sc-small'),
          skels(k, 326, 88, [120, 90], 14),
          sbtn(k, 326, 124, 'Override', 90),
          k.marker(24, 130, 1), k.marker(22, 178, 2), k.marker(128, 231, 3), k.marker(432, 137, 4)
        );
        return out;
      })
    },
    'canvas-research': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The optional Research view: a summary with its readiness, findings with evidence chips and confidence, the research lanes, and the Ask for more research button.',
        vi: 'Màn hình Research (tùy chọn): phần tóm tắt và mức độ sẵn sàng, các phát hiện kèm nhãn bằng chứng và độ tin cậy, tiến độ từng nhánh nghiên cứu và nút Ask for more research.',
        ko: '선택 단계인 Research 화면에 요약과 준비 상태, 발견 사항별 근거 링크와 신뢰도, 조사 진행 현황, Ask for more research 버튼이 표시됩니다.',
        th: 'หน้าจอ Research ซึ่งเป็นขั้นตอนเสริม แสดงข้อมูลสรุปและสถานะความพร้อม ข้อค้นพบพร้อมป้ายหลักฐานและระดับความมั่นใจ ความคืบหน้าของแต่ละงานวิจัย และปุ่ม Ask for more research'
      },
      draw: scene(480, 262, function (k) {
        var out = [
          rpiHead(k, 262),
          region(k, 10, 40, 460, 48), region(k, 10, 96, 300, 160), region(k, 318, 96, 152, 100),
          k.tx(32, 60, L('Research summary', 'Tóm tắt nghiên cứu', '조사 요약', 'สรุปการค้นคว้า'), 'sc-muted'), k.skel(32, 70, 190),
          pill(k, 392, 52, 'Ready', 'sc-fill-ok'),
          k.tx(32, 118, L('Findings', 'Phát hiện', '발견 사항', 'ข้อค้นพบ'), 'sc-muted'),
          k.tx(334, 118, L('Research lanes', 'Nhánh nghiên cứu', '조사 진행 현황', 'ช่องสถานะการค้นคว้า'), 'sc-muted')
        ];
        [['F1', 'C5', 'W2', L('High', 'Cao', '높음', 'สูง')], ['F2', 'C3', 'W1', L('Medium', 'Vừa', '중간', 'กลาง')], ['F3', 'C8', 'W4', L('Low', 'Thấp', '낮음', 'ต่ำ')]].forEach(function (r, i) {
          var y = 128 + i * 40;
          out.push(chip(k, 24, y, r[0], true), k.skel(64, y + 6, 70), chip(k, 146, y, r[1], true), chip(k, 186, y, r[2], true), k.tx(232, y + 14, r[3], 'sc-small'));
        });
        [['sc-chip', L('Queued', 'Đang chờ', '대기 중', 'รอคิว')], ['sc-ring-accent', L('Running', 'Đang chạy', '실행 중', 'กำลังทำงาน')], ['sc-fill-ok', L('Done', 'Xong', '완료', 'เสร็จแล้ว')]].forEach(function (r, i) {
          var y = 140 + i * 18;
          out.push(k.circle(336, y, 5, r[0]), k.tx(348, y + 4, r[1], 'sc-small'));
        });
        out.push(
          sbtn(k, 318, 206, 'Ask for more research', 152),
          k.marker(18, 44, 1), k.marker(18, 100, 2), k.marker(326, 100, 3), k.marker(326, 206, 4)
        );
        return out;
      })
    },
    'canvas-implement': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Implement view: a task board with the lanes Backlog, In progress, and Done, then the In progress, Backlog, Done, and All filters, the changes of a task, and the change map status.',
        vi: 'Màn hình Implement: bảng tác vụ (task board) với các làn Backlog, In progress và Done, rồi các bộ lọc In progress, Backlog, Done, All, các thay đổi của một tác vụ, và trạng thái trên sơ đồ thay đổi.',
        ko: 'Implement 보기입니다. Backlog, In progress, Done 열이 있는 작업 보드 아래에 In progress, Backlog, Done, All 필터, 작업의 변경 사항, 변경 맵 상태가 표시됩니다.',
        th: 'มุมมอง Implement แสดงกระดานงานที่มีคอลัมน์ Backlog, In progress และ Done ตามด้วยตัวกรอง In progress, Backlog, Done และ All การเปลี่ยนแปลงของงาน และสถานะในแผนผังการเปลี่ยนแปลง'
      },
      draw: scene(480, 266, function (k) {
        var cards = [['Backlog', 'P03-T02', 'sc-chip'], ['In progress', 'P02-T02', 'sc-ring-accent'], ['Done', 'P02-T01', 'sc-fill-ok']];
        var out = [rpiHead(k, 266)];
        cards.forEach(function (c, i) {
          var x = 10 + i * 154;
          out.push(region(k, x, 40, 148, 76), k.text(x + 14, 60, c[0], 'sc-muted'), chip(k, x + 14, 70, c[1], true), k.circle(x + 126, 80, 6, c[2]), k.skel(x + 14, 98, 90));
        });
        out.push(
          k.tx(16, 140, L('Phases and tasks', 'Phase và tác vụ', '단계와 작업', 'ขั้นตอนและงาน'), 'sc-small'),
          sbtn(k, 226, 126, 'In progress', 82), sbtn(k, 314, 126, 'Backlog', 62), sbtn(k, 382, 126, 'Done', 44), sbtn(k, 432, 126, 'All', 34),
          region(k, 10, 160, 300, 98), region(k, 318, 160, 152, 98),
          chip(k, 26, 174, 'P01-T02', true), k.tx(100, 188, L('Changes', 'Thay đổi', '변경 사항', 'การเปลี่ยนแปลง'), 'sc-small'),
          skels(k, 26, 212, [190, 150], 16),
          k.tx(334, 182, L('Change map', 'Sơ đồ thay đổi', '변경 맵', 'แผนผังการเปลี่ยนแปลง'), 'sc-muted')
        );
        [['sc-fill-ok', L('Done', 'Xong', '완료', 'เสร็จแล้ว')], ['sc-ring-accent', L('In progress', 'Đang làm', '진행 중', 'กำลังทำ')], ['sc-chip', L('Still needed', 'Còn thiếu', '작업 필요', 'ยังต้องทำ')]].forEach(function (r, i) {
          out.push(k.circle(342, 202 + i * 20, 5, r[0]), k.tx(354, 206 + i * 20, r[1], 'sc-small'));
        });
        out.push(k.marker(18, 44, 1), k.marker(218, 139, 2), k.marker(18, 164, 3), k.marker(326, 164, 4));
        return out;
      })
    },
    'canvas-review': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Review view: the assessment summary with severity counts, a finding with Expected and Observed side by side, and the agent\'s decision card, where the work goes next, and the Question this decision button.',
        vi: 'Màn hình Review: phần tóm tắt đánh giá cùng số lượng theo mức độ nghiêm trọng, một phát hiện với Expected và Observed đặt cạnh nhau, và thẻ cho biết quyết định của agent và bước xử lý tiếp theo, kèm nút Question this decision.',
        ko: 'Review 보기입니다. 심각도별 개수가 있는 평가 요약, Expected와 Observed가 나란히 표시된 발견 사항, 에이전트의 결정 카드, 다음 작업 단계, Question this decision 버튼이 표시됩니다.',
        th: 'มุมมอง Review แสดงสรุปการประเมินพร้อมจำนวนตามระดับความรุนแรง ข้อค้นพบที่แสดง Expected และ Observed คู่กัน การ์ดการตัดสินใจของเอเจนต์ ขั้นตอนถัดไปของงาน และปุ่ม Question this decision'
      },
      draw: scene(480, 266, function (k) {
        return [
          rpiHead(k, 266),
          region(k, 10, 40, 460, 40), region(k, 10, 88, 282, 170), region(k, 300, 88, 170, 170),
          chip(k, 28, 50, 'Fresh subagent'),
          k.circle(262, 60, 5, 'sc-fill-danger'), k.tx(272, 64, L('High 1', 'Cao 1', '높음 1', 'สูง 1'), 'sc-small'),
          k.circle(332, 60, 5, 'sc-fill-warn'), k.tx(342, 64, L('Medium 2', 'Vừa 2', '중간 2', 'กลาง 2'), 'sc-small'),
          k.circle(414, 60, 5, 'sc-fill-info'), k.tx(424, 64, L('Low 1', 'Thấp 1', '낮음 1', 'ต่ำ 1'), 'sc-small'),
          chip(k, 26, 100, 'RV-001', true), pill(k, 94, 100, 'High', 'sc-fill-danger'),
          k.rect(26, 130, 126, 112, 'sc-chip', 8), k.rect(160, 130, 120, 112, 'sc-chip', 8),
          k.tx(36, 150, L('Expected', 'Kỳ vọng', '예상 결과', 'ที่คาดไว้'), 'sc-small'), k.tx(170, 150, L('Observed', 'Thực tế', '실제 결과', 'ที่พบจริง'), 'sc-small'),
          skels(k, 36, 164, [90, 100, 70], 16), skels(k, 170, 164, [84, 96, 60], 16),
          chip(k, 312, 100, 'RD-001', true), k.tx(312, 134, L('Agent decided', 'Agent đã quyết định', '에이전트가 결정함', 'เอเจนต์ตัดสินใจแล้ว'), 'sc-muted'),
          skels(k, 312, 144, [130, 100], 14),
          k.text(312, 200, 'Fix it in Implement', 'sc-small'),
          sbtn(k, 312, 214, 'Question this decision', 148),
          k.marker(18, 44, 1), k.marker(34, 128, 2), k.marker(308, 92, 3), k.marker(452, 214, 4)
        ];
      })
    },
    'canvas-followup': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Follow-up view: ranked items, two required and one optional, each with Select as next loop and Skip, and the loops in this session below.',
        vi: 'Màn hình Follow-up: các mục được xếp hạng, hai mục bắt buộc và một mục tùy chọn, mỗi mục có Select as next loop và Skip, và bên dưới là các vòng lặp trong phiên này.',
        ko: 'Follow-up 보기입니다. 필수 항목 두 개와 선택 항목 한 개가 우선순위순으로 정렬되고 각 항목에 Select as next loop와 Skip이 있습니다. 아래에는 이 세션의 반복 작업이 표시됩니다.',
        th: 'มุมมอง Follow-up แสดงรายการที่จัดลำดับความสำคัญแล้ว เป็นรายการบังคับสองรายการและรายการเสริมหนึ่งรายการ แต่ละรายการมี Select as next loop และ Skip ด้านล่างแสดงรอบการทำงานในเซสชันนี้'
      },
      draw: scene(480, 246, function (k) {
        var out = [rpiHead(k, 246)];
        [['RV-001', 'Required', 'sc-fill-warn', null], ['RV-003', 'Required', 'sc-fill-warn', null], ['F2', 'Optional', null, 'sc-chip-dashed']].forEach(function (r, i) {
          var y = 40 + i * 44;
          out.push(
            region(k, 10, y, 460, 38), chip(k, 34, y + 9, r[0], true), k.skel(100 + (r[0] === 'F2' ? -16 : 0), y + 15, 70),
            pill(k, 178, y + 9, r[1], r[2], r[3]),
            sbtn(k, 264, y + 6, 'Select as next loop', 128), sbtn(k, 398, y + 6, 'Skip', 44)
          );
        });
        out.push(
          region(k, 10, 176, 460, 62), k.tx(34, 196, L('Loops in this session', 'Các vòng lặp trong phiên', '이 세션의 반복 작업', 'รอบการทำงานในเซสชันนี้'), 'sc-muted'),
          chip(k, 34, 206, 'L1', true), k.arrow(70, 216, 104), chip(k, 108, 206, 'L2', true, 'sc-ring-accent'),
          k.marker(16, 44, 1), k.marker(16, 132, 2), k.marker(386, 44, 3), k.marker(16, 180, 4)
        );
        return out;
      })
    },
    'canvas-send': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'Review and send: the items waiting to be sent, a message box with the exact text, the Send now, Queue, and Discard all buttons, and the five stages an item moves through.',
        vi: 'Review and send: các mục đang chờ gửi, ô lời nhắn cùng nội dung chính xác sẽ gửi, các nút Send now, Queue và Discard all, và năm giai đoạn mà một mục đi qua.',
        ko: 'Review and send에는 전송 대기 중인 항목, 전송할 문구가 그대로 담긴 메시지 상자, Send now, Queue, Discard all 버튼, 항목이 거치는 다섯 단계가 표시됩니다.',
        th: 'Review and send แสดงรายการที่รอส่ง กล่องข้อความที่แสดงข้อความจริงที่จะส่ง ปุ่ม Send now, Queue และ Discard all และห้าขั้นตอนที่แต่ละรายการต้องผ่าน'
      },
      draw: scene(480, 282, function (k) {
        var stages = ['Not sent', 'Queued', 'Sent', 'The agent has it', 'Read back'];
        var out = [
          rpiHead(k, 282),
          region(k, 10, 40, 296, 232), region(k, 314, 40, 156, 232),
          k.text(38, 64, 'Review and send', 'sc-label')
        ];
        [['Answer to D1', 76], ['Comment about F1', 108]].forEach(function (r) {
          out.push(k.rect(24, r[1], 268, 26, 'sc-chip', 6), k.text(34, r[1] + 17, r[0], 'sc-small'), pill(k, 210, r[1] + 3, 'Not sent', null, 'sc-panel-2'));
        });
        out.push(
          k.rect(24, 146, 268, 32, 'sc-chip', 6), k.tx(36, 166, L('Message to the agent (optional)', 'Lời nhắn cho agent (tùy chọn)', '에이전트에게 보낼 메시지(선택)', 'ข้อความถึงเอเจนต์ (ไม่บังคับ)'), 'sc-muted'),
          k.text(34, 200, 'Exact message Send now delivers', 'sc-muted'),
          k.button(24, 220, 100, 30, 'Send now'), sbtn(k, 132, 220, 'Queue', 76), sbtn(k, 216, 222, 'Discard all', 76),
          k.tx(330, 64, L('Item stages', 'Giai đoạn của mục', '항목 단계', 'ขั้นของรายการ'), 'sc-muted'),
          k.line(334, 94, 334, 222, 'sc-line-strong')
        );
        stages.forEach(function (s, i) {
          var y = 94 + i * 32;
          out.push(k.circle(334, y, 8, i === 4 ? 'sc-fill-ok' : i === 0 ? 'sc-chip' : 'sc-ring-accent'), k.text(352, y + 4, s, 'sc-small'));
          if (i === 4) out.push(k.tick(334, y));
        });
        out.push(k.marker(18, 44, 1), k.marker(24, 146, 2), k.marker(24, 220, 3), k.marker(322, 46, 4));
        return out;
      })
    },
    'canvas-prefs': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'Workflow preferences: the core phases Plan, Implement, Review, and Follow-up and the optional phases Challenge, Critique, Refine, and Research, the settings of the chosen phase with a Request button, the execution and subagent choices with Queue Plan preference, and the Save to AGENTS.md and Save to RPI skill buttons.',
        vi: 'Workflow preferences: các giai đoạn cốt lõi Plan, Implement, Review, Follow-up và các giai đoạn tùy chọn Challenge, Critique, Refine, Research, phần cài đặt của giai đoạn đang chọn với nút Request, các lựa chọn nơi chạy và subagent cùng nút Queue Plan preference, và các nút Save to AGENTS.md, Save to RPI skill.',
        ko: 'Workflow preferences에는 기본 단계 Plan, Implement, Review, Follow-up과 선택 단계 Challenge, Critique, Refine, Research가 표시됩니다. 선택한 단계의 설정과 Request 버튼, 실행 및 하위 에이전트 옵션과 Queue Plan preference 버튼, Save to AGENTS.md와 Save to RPI skill 버튼도 있습니다.',
        th: 'Workflow preferences แสดงขั้นตอนหลัก Plan, Implement, Review และ Follow-up และขั้นตอนเสริม Challenge, Critique, Refine และ Research พร้อมการตั้งค่าของขั้นที่เลือกและปุ่ม Request ตัวเลือกการทำงานและเอเจนต์ย่อยพร้อม Queue Plan preference และปุ่ม Save to AGENTS.md กับ Save to RPI skill'
      },
      draw: scene(480, 262, function (k) {
        var out = [
          rpiHead(k, 262),
          region(k, 10, 40, 296, 214), region(k, 314, 40, 156, 214),
          k.text(26, 60, 'Workflow preferences', 'sc-small'),
          k.tx(26, 80, L('Core phases', 'Phase cốt lõi', '기본 단계', 'ขั้นตอนหลัก'), 'sc-muted'),
          k.tx(26, 128, L('Optional phases', 'Phase tùy chọn', '선택 단계', 'ขั้นตอนเสริม'), 'sc-muted'),
          k.text(26, 180, 'Settings for Challenge', 'sc-small'),
          sbtn(k, 26, 190, 'Request Challenge', 138),
          sbtn(k, 26, 222, 'Save to AGENTS.md', 130), sbtn(k, 162, 222, 'Save to RPI skill', 126)
        ];
        var x = 26;
        [['Plan', 38], ['Implement', 70], ['Review', 54], ['Follow-up', 68]].forEach(function (p) {
          out.push(sbtn(k, x, 86, p[0], p[1])); x += p[1] + 6;
        });
        x = 26;
        [['Challenge', 66], ['Critique', 58], ['Refine', 50], ['Research', 62]].forEach(function (p, i) {
          if (i === 0) out.push(k.rect(x, 134, p[1], 26, 'sc-ring-accent', 8), k.text(x + p[1] / 2, 151.5, p[0], 'sc-small sc-middle'));
          else out.push(sbtn(k, x, 134, p[0], p[1]));
          x += p[1] + 6;
        });
        out.push(
          k.text(328, 60, 'Execution', 'sc-small'),
          k.rect(326, 68, 132, 24, 'sc-chip', 6), k.text(336, 84, 'This session', 'sc-small'), k.path('M438 77h10l-5 6z', 'sc-arrow'),
          k.rect(326, 98, 132, 24, 'sc-chip', 6), k.text(336, 114, 'Auto subagents', 'sc-small'), k.path('M438 107h10l-5 6z', 'sc-arrow'),
          k.rect(326, 128, 132, 24, 'sc-chip', 6), k.tx(336, 144, L('Model (optional)', 'Model (tùy chọn)', '모델(선택)', 'โมเดล (ไม่บังคับ)'), 'sc-muted'),
          sbtn(k, 326, 160, 'Queue Plan preference', 132),
          k.text(328, 204, 'Active & pending', 'sc-small'),
          skels(k, 328, 214, [110, 80], 14),
          k.marker(18, 44, 1), k.marker(22, 192, 2), k.marker(322, 44, 3), k.marker(22, 224, 4)
        );
        return out;
      })
    },
    'codereview-stages': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Code Review canvas: the Capture, Review, and Outcome stage rail, the Needs you counter, and the coverage board with the lanes Needs review, In progress, and Reviewed.',
        vi: 'Canvas Code Review: thanh giai đoạn Capture, Review, Outcome, bộ đếm Needs you, và bảng theo dõi phạm vi review với các cột Needs review, In progress và Reviewed.',
        ko: 'Code Review 캔버스에는 Capture, Review, Outcome 단계 표시줄과 Needs you 카운터, Needs review, In progress, Reviewed 열이 있는 검토 범위 보드가 표시됩니다.',
        th: 'แคนวาส Code Review แสดงแถบขั้นตอน Capture, Review และ Outcome ตัวนับ Needs you และกระดานขอบเขตการตรวจทานที่มีคอลัมน์ Needs review, In progress และ Reviewed'
      },
      draw: scene(480, 266, function (k) {
        var stages = [['Capture', 44, 'sc-fill-ok', L('Done', 'Xong', '완료', 'เสร็จแล้ว')], ['Review', 198, 'sc-ring-accent', L('In progress', 'Đang làm', '진행 중', 'กำลังทำ')], ['Outcome', 352, 'sc-chip', L('Not started', 'Chưa bắt đầu', '시작 전', 'ยังไม่เริ่ม')]];
        var lanes = ['Needs review', 'In progress', 'Reviewed'];
        var out = [
          k.chrome(480, 266, 'Code Review'),
          region(k, 10, 40, 460, 34), k.skel(26, 53, 110), pill(k, 356, 47, 'Needs you 2', 'sc-fill-warn'),
          region(k, 10, 82, 460, 40)
        ];
        stages.forEach(function (s, i) {
          out.push(k.circle(s[1], 102, 9, s[2]), k.text(s[1] + 14, 100, s[0], 'sc-small'), k.tx(s[1] + 14, 114, s[3], 'sc-muted'));
          if (i === 0) out.push(k.tick(s[1], 102));
        });
        out.push(k.line(112, 102, 168, 102, 'sc-line-strong'), k.line(266, 102, 322, 102, 'sc-line-strong'));
        lanes.forEach(function (name, i) {
          var x = 10 + i * 154;
          out.push(region(k, x, 130, 148, 128), k.text(x + 14, 154, name, 'sc-muted'));
          out.push(k.rect(x + 12, 166, 124, 34, 'sc-chip', 6), k.skel(x + 22, 179, 70), k.circle(x + 122, 183, 5, i === 0 ? 'sc-chip' : i === 1 ? 'sc-ring-accent' : 'sc-fill-ok'));
          if (i === 0) out.push(k.rect(x + 12, 208, 124, 34, 'sc-chip', 6), k.skel(x + 22, 221, 60), k.circle(x + 122, 225, 5, 'sc-chip'));
        });
        out.push(k.marker(18, 86, 1), k.marker(18, 134, 2), k.marker(448, 168, 3), k.marker(346, 57, 4));
        return out;
      })
    },
    'codereview-findings': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'Code Review findings: counts by severity and vector, a finding row with its vector pill, an expanded finding with evidence chips, and the Explain, Investigate, and Dispute actions.',
        vi: 'Các phát hiện trong Code Review: thống kê theo mức độ nghiêm trọng và góc độ review, một dòng có nhãn chỉ góc độ review, một phát hiện đã mở rộng để xem các liên kết đến bằng chứng và các thao tác Explain, Investigate, Dispute.',
        ko: 'Code Review 화면에 심각도와 검토 관점별 발견 사항 수, 검토 관점 태그가 붙은 항목, 근거 링크가 보이도록 펼친 항목과 Explain, Investigate, Dispute 작업이 표시됩니다.',
        th: 'หน้าจอ Code Review แสดงจำนวนข้อค้นพบแยกตามระดับความรุนแรงและด้านที่ตรวจ แถวข้อค้นพบพร้อมป้ายบอกด้านที่ตรวจ รายการที่ขยายให้เห็นป้ายหลักฐาน และคำสั่ง Explain, Investigate และ Dispute'
      },
      draw: scene(480, 272, function (k) {
        return [
          k.chrome(480, 272, 'Code Review'),
          region(k, 10, 40, 460, 40),
          k.circle(34, 60, 5, 'sc-fill-danger'), k.tx(44, 64, L('High 2', 'Cao 2', '높음 2', 'สูง 2'), 'sc-small'),
          k.circle(112, 60, 5, 'sc-fill-warn'), k.tx(122, 64, L('Medium 1', 'Vừa 1', '중간 1', 'กลาง 1'), 'sc-small'),
          chip(k, 250, 50, 'functional'), chip(k, 336, 50, 'security'),
          region(k, 10, 88, 460, 34), chip(k, 28, 95, 'RV-001', true), chip(k, 96, 95, 'security'),
          k.circle(180, 105, 5, 'sc-fill-danger'), k.skel(200, 101, 220),
          region(k, 10, 130, 460, 132),
          chip(k, 28, 140, 'RV-002', true), chip(k, 96, 140, 'functional'), k.circle(190, 150, 5, 'sc-fill-warn'),
          skels(k, 28, 174, [300, 220], 14),
          chip(k, 36, 198, 'diff L42', true), chip(k, 118, 198, 'PR comment'),
          sbtn(k, 28, 228, 'Explain', 62), sbtn(k, 96, 228, 'Investigate', 88), sbtn(k, 190, 228, 'Dispute', 62),
          k.marker(18, 44, 1), k.marker(456, 105, 2), k.marker(24, 208, 3), k.marker(270, 241, 4)
        ];
      })
    },
    'session-log': {
      markers: [1, 2, 3, 4],
      alt: {
        en: 'The Session Log canvas: a sidebar with Sessions, Outline, and Details, the log with a prompt, a tool call, and a subagent, an inspector with Activity and Context, and the Live status chip.',
        vi: 'Canvas Session Log: thanh bên với Sessions, Outline và Details, nhật ký có một prompt, một lệnh gọi tool và một subagent, bảng inspector với Activity và Context, và chip trạng thái Live.',
        ko: 'Session Log 캔버스에는 Sessions, Outline, Details가 있는 사이드바, 프롬프트와 도구 호출, 하위 에이전트가 담긴 로그, Activity와 Context가 있는 검사기, Live 상태 칩이 표시됩니다.',
        th: 'แคนวาส Session Log แสดงแถบด้านข้างที่มี Sessions, Outline และ Details บันทึกที่มีพรอมต์ การเรียกเครื่องมือ และเอเจนต์ย่อย แผงตรวจสอบที่มี Activity และ Context และชิปสถานะ Live'
      },
      draw: scene(480, 280, function (k) {
        return [
          k.chrome(480, 280, 'Session Log'),
          region(k, 10, 40, 460, 28), k.skel(26, 50, 80), pill(k, 404, 44, 'Live', 'sc-fill-ok'),
          region(k, 10, 76, 100, 194), region(k, 118, 76, 220, 194), region(k, 346, 76, 124, 194),
          k.text(22, 98, 'Sessions', 'sc-small'), skels(k, 22, 108, [74, 54, 64], 14),
          k.text(22, 166, 'Outline', 'sc-small'), skels(k, 22, 176, [64, 46], 14),
          k.text(22, 216, 'Details', 'sc-small'), k.skel(22, 226, 70),
          k.rect(146, 94, 176, 24, 'sc-chip-accent', 8), k.text(156, 110, 'Fix the failing test', 'sc-mono-on-accent'),
          skels(k, 134, 132, [190, 150], 14),
          k.rect(134, 164, 192, 44, 'sc-chip', 8), k.text(146, 182, 'view', 'sc-mono'), k.skel(190, 178, 70), k.skel(146, 194, 120), k.tick(308, 180, 'sc-tick-ok'),
          k.rect(134, 218, 192, 40, 'sc-chip-dashed', 8), k.text(146, 242, 'task: explore', 'sc-mono-muted'), k.arrow(286, 238, 314),
          k.text(356, 98, 'Activity', 'sc-small'), k.line(356, 104, 396, 104, 'sc-line-accent'), k.text(414, 98, 'Context', 'sc-muted'),
          k.skel(356, 120, 90), k.skel(356, 138, 64),
          k.rect(356, 160, 104, 8, 'sc-skel', 4), k.rect(356, 160, 54, 8, 'sc-fill-ok', 4),
          skels(k, 356, 184, [96, 80, 90, 60], 16),
          k.marker(18, 80, 1), k.marker(126, 80, 2), k.marker(354, 80, 3), k.marker(396, 55, 4)
        ];
      })
    },
    'role-stage-map': {
      alt: {
        en: 'A grid of the HVE roles (TPM, BPM, Engineer, UX Designer, Tech Lead, Security Architect, Data Scientist, SRE / Operations, New Contributor) against the nine lifecycle stages: 1 Setup, 2 Discovery, 3 Product Definition, 4 Decomposition, 5 Sprint Planning, 6 Implementation, 7 Review, 8 Delivery, 9 Operations. A filled dot marks a primary stage for the role.',
        vi: 'Lưới các vai trò HVE (TPM, BPM, Engineer, UX Designer, Tech Lead, Security Architect, Data Scientist, SRE / Operations, New Contributor) theo chín giai đoạn vòng đời: 1 Thiết lập, 2 Khám phá, 3 Định nghĩa sản phẩm, 4 Phân rã công việc, 5 Lập kế hoạch sprint, 6 Thực hiện, 7 Review, 8 Chuyển giao, 9 Vận hành. Chấm đặc đánh dấu giai đoạn chính của vai trò đó.',
        ko: 'HVE 역할(TPM, BPM, 엔지니어, UX 디자이너, 기술 리드, 보안 아키텍트, 데이터 과학자, SRE / 운영, 신규 기여자)과 수명 주기의 아홉 단계(1 설정, 2 탐색, 3 제품 정의, 4 작업 분해, 5 스프린트 계획, 6 구현, 7 검토, 8 제공, 9 운영)를 연결한 표입니다. 채워진 점은 해당 역할의 주요 단계를 나타냅니다.',
        th: 'ตารางแสดงบทบาท HVE (TPM, BPM, วิศวกร, นักออกแบบ UX, หัวหน้าทีมเทคนิค, สถาปนิกความปลอดภัย, นักวิทยาศาสตร์ข้อมูล, SRE / ฝ่ายปฏิบัติการ, ผู้ร่วมพัฒนาใหม่) เทียบกับวงจรเก้าขั้น ได้แก่ 1 ตั้งค่า 2 สำรวจ 3 กำหนดผลิตภัณฑ์ 4 แยกงาน 5 วางแผนสปรินต์ 6 พัฒนา 7 ตรวจทาน 8 ส่งมอบ 9 ดำเนินงาน จุดทึบระบุขั้นตอนหลักของแต่ละบทบาท'
      },
      // Drawn from refs.roles at draw time, so the grid cannot drift from the role cards.
      draw: function (h) {
        var k = kit(h);
        var data = (HVE.refs && HVE.refs.roles) || { stages: [], list: [] };
        var rows = data.list.filter(function (r) { return r.kind === 'role'; });
        var w = 480, x0 = 12, labelW = 132, colW = 37, top = 46, rowH = 24;
        var legendTop = top + rows.length * rowH + 16;
        var ht = legendTop + 3 * 18 + 10;
        var out = [k.rect(1, 1, w - 2, ht - 2, 'sc-panel', 12)];
        data.stages.forEach(function (s, i) {
          out.push(k.badge(x0 + labelW + i * colW + colW / 2, 26, s.n));
        });
        rows.forEach(function (r, ri) {
          var y = top + ri * rowH;
          var name = h.t(r.name);
          var m = /\(([^)]+)\)/.exec(name);
          var label = m ? m[1] : name;
          if (ri % 2 === 0) out.push(k.rect(6, y, w - 12, rowH, 'sc-panel-2', 6));
          out.push(k.text(x0, y + 16, label.length > 20 ? label.slice(0, 19) + '…' : label, 'sc-small'));
          data.stages.forEach(function (s, i) {
            var cx = x0 + labelW + i * colW + colW / 2;
            out.push(r.stages.indexOf(s.n) >= 0 ? k.circle(cx, y + rowH / 2, 6.5, 'sc-fill-accent') : k.circle(cx, y + rowH / 2, 2.5, 'sc-skel'));
          });
        });
        out.push(k.line(8, legendTop - 6, w - 8, legendTop - 6));
        data.stages.forEach(function (s, i) {
          out.push(k.text(x0 + (i % 3) * 156, legendTop + 12 + Math.floor(i / 3) * 18, s.n + ' ' + h.t(s.name), 'sc-muted'));
        });
        return h.svg(w, ht, flat(out));
      }
    },
    'review-findings': {
      alt: {
        en: 'A review log listing findings RV-001 to RV-003 with severities and an overall outcome.',
        vi: 'Nhật ký review liệt kê các phát hiện RV-001 đến RV-003 kèm mức độ nghiêm trọng và kết quả chung.',
        ko: '발견 사항 RV-001~RV-003과 각 심각도, 종합 결과가 표시된 검토 로그입니다.',
        th: 'บันทึกการตรวจทานที่แสดงข้อค้นพบ RV-001 ถึง RV-003 พร้อมระดับความรุนแรงและผลโดยรวม'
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
    }
  };

})(typeof window !== 'undefined' ? window : this);
