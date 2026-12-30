/* M8: run the full RPI workflow for a second feature, optionally use the RPI Workflow canvas, and resume from saved state. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var H = HVE.refs.canvasHosts;
  var move = HVE.spec.assistant.roomChange;

  // One verify check per room update requirement, so the learner ticks what they saw with their own eyes.
  var acceptChecks = move.requirements.map(function (item, i) {
    return { type: 'check', id: 'full-accept-' + (i + 1), kind: 'verify', label: item };
  });

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'full',
    group: 'hero',
    title: { en: 'Full workflow and the RPI Workflow canvas', vi: 'Quy trình đầy đủ và canvas RPI Workflow' },
    summary: {
      en: 'Lab 1 moved, but the agenda did not change. Run one resumable RPI loop to handle conflicting sources, with or without the RPI Workflow canvas.',
      vi: 'Lab 1 đã đổi phòng nhưng lịch vẫn như cũ. Chạy một vòng RPI có thể tiếp tục để xử lý nguồn mâu thuẫn, có hoặc không có canvas RPI Workflow.'
    },
    goal: T(
      'Teach the assistant to use the new room notice with phase=full, then resume from saved files.',
      'Dùng phase=full để trợ lý biết tra thông báo đổi phòng, sau đó tiếp tục từ tệp đã lưu.'
    ),
    produces: [
      T('A commit that handles room announcements', 'Một commit xử lý thông báo đổi phòng'),
      T('A *-state.json file, a plan and a changes log', 'Một tệp *-state.json, một kế hoạch và một changes log'),
      T('A resumed session picked up from saved state', 'Một phiên được tiếp tục từ trạng thái đã lưu')
    ],
    needs: [
      T('Modules 6 and 7 done: Contoso Workshop Assistant committed', 'Đã xong module 6 và 7: Contoso Workshop Assistant đã commit'),
      T('Optional: a client that offers canvases', 'Tùy chọn: client có hỗ trợ canvas')
    ],
    done: [
      T('The room changed, the time did not, and git status is clean', 'Phòng đã đổi, giờ không đổi và git status sạch'),
      T('You found the state file and resumed after clearing the chat', 'Bạn đã tìm thấy tệp trạng thái và tiếp tục sau khi xóa chat')
    ],
    facilitator: {
      minutes: 30,
      talkingPoints: [
        {
          en: 'In the earlier modules you ran the phases one at a time. `phase=full` chains Plan, Implement, Review and Follow-up in one resumable run, and `mode=manual` keeps the learner as the gate at every handover.',
          vi: 'Ở các module trước, học viên chạy từng phase một. `phase=full` nối Plan, Implement, Review và Follow-up trong một lượt chạy có thể tiếp tục, còn `mode=manual` giữ học viên làm người duyệt ở mỗi lần chuyển giao.'
        },
        {
          en: 'Pick the size of the tool to match the task: `phase=full` when the task is clear enough to carry through, a single phase such as `phase=plan` or `phase=research` when you only need a plan or evidence, and `{{skill:code-review}}` when you only need a review. In VS Code the plugin name is part of the command.',
          vi: 'Chọn công cụ vừa với công việc: `phase=full` khi nhiệm vụ đủ rõ để làm trọn vòng, một phase riêng như `phase=plan` hoặc `phase=research` khi chỉ cần kế hoạch hay bằng chứng, và `{{skill:code-review}}` khi chỉ cần một lượt review. Trong VS Code, tên plugin là một phần của lệnh.'
        },
        {
          en: 'The RPI Workflow canvas is a preview feature and a convenience, not a requirement. It ships in the plugin, not in the VS Code extension (VSIX), and every step works in plain chat.',
          vi: 'Canvas RPI Workflow là tính năng preview và chỉ để tiện hơn, không bắt buộc. Nó đi kèm plugin chứ không có trong extension VS Code (VSIX), và mọi bước đều chạy được trong chat thông thường.'
        },
        {
          en: 'The saved files are the memory: the plan, the change log and the `*-state.json` file under `.copilot-tracking/`. That is why `/clear` is safe when the chat goes stale.',
          vi: 'Các tệp đã lưu chính là bộ nhớ: kế hoạch, nhật ký thay đổi và tệp `*-state.json` trong `.copilot-tracking/`. Vì vậy dùng `/clear` khi chat đã cũ là an toàn.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which they would choose on a real task, **Do each stage and wait for me** or **Do the whole loop through review**, and what would make them switch.',
          vi: 'Điểm kiểm tra: hỏi cả lớp trong một nhiệm vụ thật họ sẽ chọn **Làm từng giai đoạn và chờ tôi xác nhận** hay **Làm trọn quy trình đến review**, và điều gì khiến họ đổi ý.'
        },
        {
          en: 'Checkpoint: ask the room who got a decision question, whether they answered it in chat or in the canvas, and why they chose that answer.',
          vi: 'Điểm kiểm tra: hỏi cả lớp ai nhận được câu hỏi quyết định, họ trả lời trong chat hay trong canvas, và vì sao chọn câu trả lời đó.'
        },
        {
          en: 'Checkpoint: ask learners to locate `*-state.json`. What else would a colleague need to pick up the room change?',
          vi: 'Điểm kiểm tra: yêu cầu cả lớp chỉ ra đường dẫn tệp `*-state.json` của mình và nói họ sẽ đưa gì cho đồng nghiệp để người đó tiếp tục phần việc đổi phòng.'
        }
      ]
    },
    steps: [
      {
        id: 'full-set-the-scene',
        title: { en: 'Know what phase=full adds', vi: 'Hiểu phase=full bổ sung điều gì' },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: a bare `phase=full` without `mode=manual` asked how to run the loop, offering the five choices listed here. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong lượt pilot của người hướng dẫn trên ứng dụng Copilot: `phase=full` đứng một mình, không có `mode=manual`, hỏi cách chạy vòng lặp với năm lựa chọn liệt kê ở đây. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        why: {
          en: 'One resumable run keeps the plan, the code and the review connected, while you stay in charge of every handover.',
          vi: 'Một lượt chạy có thể tiếp tục giữ kế hoạch, code và review gắn kết với nhau, còn bạn vẫn nắm quyền ở mỗi lần chuyển giao.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Until now you ran the phases one at a time. `phase=full` runs Plan, Implement, Review and Follow-up as one session that saves its progress, so you can stop and pick it up again.',
              vi: 'Cho đến giờ bạn chạy từng phase một. `phase=full` chạy Plan, Implement, Review và Follow-up trong một phiên có lưu tiến độ, nên bạn có thể dừng lại rồi tiếp tục.'
            }
          },
          {
            type: 'table',
            head: [{ en: 'Option', vi: 'Tùy chọn' }, { en: 'What it does', vi: 'Tác dụng' }],
            rows: [
              [
                { en: '`phase=full`', vi: '`phase=full`' },
                { en: 'Runs the whole loop and writes a state file, so the run is resumable.', vi: 'Chạy cả vòng lặp và ghi một tệp trạng thái, nên lượt chạy có thể tiếp tục.' }
              ],
              [
                { en: '`mode=manual`', vi: '`mode=manual`' },
                { en: 'Stops for your approval at every phase transition.', vi: 'Dừng lại chờ bạn duyệt ở mỗi lần chuyển phase.' }
              ],
              [
                { en: '**Do each stage and wait for me**', vi: '**Làm từng giai đoạn và chờ tôi xác nhận**' },
                { en: 'Without `mode=manual`, Copilot asks how to run the loop. This choice matches `mode=manual`: it stops at every phase transition. Choose it in this module.', vi: 'Khi không có `mode=manual`, Copilot hỏi cách chạy vòng lặp. Lựa chọn này tương đương `mode=manual`: dừng ở mỗi lần chuyển phase. Hãy chọn nó trong module này.' }
              ],
              [
                { en: '**Review the plan together before implementing**', vi: '**Cùng duyệt kế hoạch trước khi triển khai**' },
                { en: 'Stops once, before implementation, so you can read the plan and decide.', vi: 'Dừng một lần, trước bước triển khai, để bạn đọc kế hoạch rồi quyết định.' }
              ],
              [
                { en: '**Continue, but ask me at key decisions**', vi: '**Tiếp tục, nhưng hỏi tôi ở các quyết định quan trọng**' },
                { en: 'Carries on between phases and only stops for decisions.', vi: 'Đi tiếp giữa các phase và chỉ dừng khi có quyết định.' }
              ],
              [
                { en: '**Do the whole loop through review**', vi: '**Làm trọn quy trình đến review**' },
                { en: 'Carries on through implementation and review without stopping. Use it only for a task you trust.', vi: 'Đi qua triển khai và review mà không dừng. Chỉ dùng cho nhiệm vụ bạn tin tưởng.' }
              ],
              [
                { en: '**Answered in the RPI Workflow canvas**', vi: '**Đã trả lời trong RPI Workflow canvas**' },
                { en: 'Choose this only if you already answered the same question on the canvas.', vi: 'Chỉ chọn khi bạn đã trả lời cùng câu hỏi đó trên canvas.' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The exact wording of these choices follows your chat language and HVE Core version. Match them by meaning.',
              vi: 'Cách diễn đạt chính xác của các lựa chọn phụ thuộc ngôn ngữ chat và phiên bản HVE Core. Hãy đối chiếu theo ý nghĩa.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Open your original assistant. Ask `Where is Lab 1?` and record **Room A** with `agenda.md`. The trainer now sends this notice. Before changing anything, decide which source should win for the room and which should win for the time.',
              vi: 'Mở trợ lý ban đầu. Hỏi `Where is Lab 1?` và ghi **Room A** kèm `agenda.md`. Giảng viên vừa gửi thông báo sau. Trước khi sửa, hãy quyết định nguồn nào xác định phòng và nguồn nào xác định giờ.'
            }
          },
          { type: 'code', label: T('New entry for announcements.md', 'Mục mới cho announcements.md'), value: move.announcement },
          {
            type: 'text',
            text: {
              en: 'First, check the practice folder. Open `contoso-assistant` in your client and run these two commands in a terminal there.',
              vi: 'Trước tiên, hãy kiểm tra thư mục thực hành. Mở `contoso-assistant` trong client của bạn và chạy hai lệnh này trong terminal tại đó.'
            }
          },
          { type: 'command', label: { en: 'See what is uncommitted', vi: 'Xem những gì chưa commit' }, ref: 'gitStatus' },
          { type: 'command', label: { en: 'See your commits', vi: 'Xem các commit của bạn' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Resolve any changes from [Implement](#implement) or [Review](#review) first. A clean start makes it easier to spot edits to the original agenda.',
              vi: 'Xử lý các thay đổi từ [Implement](#implement) hoặc [Review](#review) trước. Bắt đầu từ trạng thái sạch giúp bạn phát hiện chỉnh sửa lịch gốc.'
            }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-clean-tree',
            kind: 'requirement',
            label: { en: 'I ran `git status` in `contoso-assistant` and nothing from earlier modules is left uncommitted.', vi: 'Tôi đã chạy `git status` trong `contoso-assistant` và không còn thay đổi nào từ các module trước chưa được commit.' }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-first-commit',
            kind: 'verify',
            label: { en: '`git log --oneline` lists my `feat: add workshop assistant` commit.', vi: '`git log --oneline` liệt kê commit `feat: add workshop assistant` của tôi.' }
          }
        ]
      },
      {
        id: 'full-canvas-enable',
        optional: true,
        title: { en: 'Optional: turn on the RPI Workflow canvas', vi: 'Tùy chọn: bật canvas RPI Workflow' },
        summary: {
          en: 'The canvas shows phases and decisions beside the chat. Skip this step to stay in plain chat.',
          vi: 'Canvas hiển thị các phase và quyết định bên cạnh khung chat. Bỏ qua bước này để dùng chat thông thường.'
        },
        why: {
          en: 'A side panel lets you read the plan and answer decisions without scrolling through the chat.',
          vi: 'Một bảng bên cạnh giúp bạn đọc kế hoạch và trả lời quyết định mà không phải cuộn khung chat.'
        },
        verification: {
          status: 'documented',
          note: {
            en: 'Checked against the HVE canvas guide. The RPI Workflow canvas was also opened in the Copilot app with its sample session at every stage, which showed the Not connected page, the phase rail, all five views, and Review and send. The CLI and VS Code clients were not run.',
            vi: 'Đối chiếu với hướng dẫn canvas của HVE. Canvas RPI Workflow cũng đã được mở trong ứng dụng Copilot cùng phiên mẫu ở mọi giai đoạn, hiển thị trang Not connected, thanh phase, cả năm màn hình và Review and send. Client CLI và VS Code chưa được chạy.'
          },
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Preview feature', vi: 'Tính năng preview' },
            text: {
              en: 'Canvases are a preview feature, so a host update can change how they open or look. Every step in this module also works in plain chat, so skip this step whenever canvases are not available to you.',
              vi: 'Canvas là tính năng preview, nên bản cập nhật của client có thể thay đổi cách chúng mở hoặc hiển thị. Mọi bước trong module này cũng chạy được trong chat thông thường, vì vậy hãy bỏ qua bước này nếu bạn không dùng được canvas.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'The RPI Workflow canvas (`hve-core-rpi-workflow`) comes with the `hve-core` plugin you installed in the [install module](#install). When you run `{{skill:rpi}} phase=full` and your client offers canvases, it opens beside the chat and follows the session.',
              vi: 'Canvas RPI Workflow (`hve-core-rpi-workflow`) đi kèm plugin `hve-core` bạn đã cài ở [module cài đặt](#install). Khi bạn chạy `{{skill:rpi}} phase=full` và client có hỗ trợ canvas, nó mở bên cạnh khung chat và theo dõi phiên làm việc.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'The HVE Core VS Code extension (VSIX) has no canvases. If you only installed the extension, install the plugin instead, or stay in plain chat.',
              vi: 'Extension VS Code của HVE Core (VSIX) không có canvas. Nếu bạn chỉ cài extension, hãy cài plugin thay thế, hoặc dùng chat thông thường.'
            }
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                { type: 'text', text: H.app },
                {
                  type: 'steps',
                  items: [
                    { en: 'Use a session in `contoso-assistant` where the `hve-core` plugin is installed.', vi: 'Dùng một phiên trong `contoso-assistant` đã cài plugin `hve-core`.' },
                    { en: 'Run the prompt in the next step. When the skill offers the RPI Workflow canvas, it opens in the right side panel.', vi: 'Chạy prompt ở bước kế tiếp. Khi skill đưa ra canvas RPI Workflow, nó mở trong bảng bên phải.' },
                    { en: 'If the panel stays empty, ask Copilot: "Open the RPI Workflow canvas."', vi: 'Nếu bảng vẫn trống, hãy nhờ Copilot: "Open the RPI Workflow canvas."' }
                  ]
                }
              ],
              cli: [
                { type: 'text', text: H.cli },
                { type: 'command', label: { en: 'Turn on experimental features in a running session', vi: 'Bật tính năng thử nghiệm trong phiên đang chạy' }, ref: 'cliExperimental' },
                {
                  type: 'text',
                  text: {
                    en: 'Or quit and start Copilot CLI with the flag instead.',
                    vi: 'Hoặc thoát rồi khởi động lại Copilot CLI với cờ này.'
                  }
                },
                { type: 'command', label: { en: 'Start with the experimental flag', vi: 'Khởi động với cờ thử nghiệm' }, value: 'copilot --experimental' },
                {
                  type: 'text',
                  text: {
                    en: 'Where the canvas appears in a terminal client was not checked for this site. If you cannot find it, ask Copilot to open the RPI Workflow canvas, or skip it and stay in chat.',
                    vi: 'Vị trí canvas xuất hiện trong client terminal chưa được kiểm tra cho site này. Nếu không tìm thấy, hãy nhờ Copilot mở canvas RPI Workflow, hoặc bỏ qua và ở lại trong chat.'
                  }
                }
              ],
              vscode: [
                { type: 'text', text: H.vscode },
                {
                  type: 'steps',
                  items: [
                    { en: 'Open **Settings**, search for `chat.canvases.enabled` and turn it on.', vi: 'Mở **Settings**, tìm `chat.canvases.enabled` và bật nó lên.' },
                    { en: 'Start a new chat session that uses the **Copilot** harness and send a first message.', vi: 'Bắt đầu một phiên chat mới dùng harness **Copilot** và gửi tin nhắn đầu tiên.' },
                    { en: 'If the canvas does not open when you run the next step, ask Copilot to open the RPI Workflow canvas.', vi: 'Nếu canvas không mở khi bạn chạy bước kế tiếp, hãy nhờ Copilot mở canvas RPI Workflow.' }
                  ]
                }
              ]
            }
          },
          {
            type: 'text',
            text: {
              en: 'The Copilot app was checked on screen for this site. The CLI and VS Code steps follow the HVE guide and were not run here.',
              vi: 'Ứng dụng Copilot đã được kiểm tra trên màn hình cho site này. Các bước CLI và VS Code theo hướng dẫn của HVE và chưa được chạy ở đây.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'When the workflow reaches a decision, the canvas shows it beside the plan. You can answer it there or in chat: see [Answer a planning decision](#full-answer-decision). To set optional phases or how each phase runs, see [Workflow preferences](#full-canvas-preferences).',
              vi: 'Khi quy trình đến một quyết định, canvas hiển thị nó bên cạnh kế hoạch. Bạn có thể trả lời ở đó hoặc trong chat: xem [Trả lời một quyết định lập kế hoạch](#full-answer-decision). Để đặt các phase tùy chọn hoặc cách mỗi phase chạy, xem [Workflow preferences](#full-canvas-preferences).'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: { en: 'Any phase, for example Plan', vi: 'Mọi phase, ví dụ Plan' },
            role: {
              en: 'It shows the session beside the chat so you can read the files, answer decisions, and send your input. It is optional.',
              vi: 'Nó hiển thị phiên làm việc bên cạnh khung chat để bạn đọc các tệp, trả lời quyết định và gửi ý kiến của mình. Canvas là tùy chọn.'
            },
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              { en: 'Run the prompt in the next step. When your client offers the canvas, it opens beside the chat.', vi: 'Chạy prompt ở bước kế tiếp. Khi client có canvas, nó mở bên cạnh khung chat.' },
              { en: 'Find the four numbered regions on your own canvas.', vi: 'Tìm bốn vùng được đánh số trên canvas của bạn.' },
              { en: 'Press `1` to `5` to switch between Plan, Implement, Review, Follow-up, and Research.', vi: 'Nhấn `1` đến `5` để chuyển giữa Plan, Implement, Review, Follow-up và Research.' }
            ],
            fallback: {
              en: 'Skip this step and carry on in chat. Every step in this module works there.',
              vi: 'Bỏ qua bước này và tiếp tục trong chat. Mọi bước trong module này đều chạy được ở đó.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'To try the canvas safely first, ask Copilot to open the RPI Workflow canvas and choose **Show the sample session**. It is a made-up session that opens at its Implement stage. To see Research, Plan, Review, or Follow-up, ask Copilot to show the sample session at that stage. For the other canvases, see the [canvas field guide](#canvases).',
              vi: 'Để thử canvas một cách an toàn trước, hãy nhờ Copilot mở canvas RPI Workflow và chọn **Show the sample session**. Đó là một phiên giả lập, mở ở giai đoạn Implement. Để xem Research, Plan, Review hoặc Follow-up, hãy nhờ Copilot hiển thị phiên mẫu ở giai đoạn đó. Về các canvas khác, xem [hướng dẫn nhanh về canvas](#canvases).'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'Button names and layout can change with host updates. If the canvas does not open, check that you installed the plugin (not the extension), that canvases are on for your client, and then start a new session.',
              vi: 'Tên nút và bố cục có thể thay đổi theo bản cập nhật của client. Nếu canvas không mở, hãy kiểm tra bạn đã cài plugin (không phải extension), canvas đã bật cho client của bạn, rồi bắt đầu một phiên mới.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'RPI Workflow canvas guide', vi: 'Hướng dẫn canvas RPI Workflow' }, url: U('urlCanvas') },
              { label: { en: 'VS Code: use canvases with agents', vi: 'VS Code: dùng canvas với agent' }, url: U('urlVscodeCanvases') },
              { label: { en: 'Copilot App: working with canvas extensions', vi: 'Copilot App: làm việc với canvas extension' }, url: U('urlAppCanvases') },
              { label: { en: 'HVE Core troubleshooting', vi: 'Xử lý sự cố HVE Core' }, url: U('urlTroubleshooting') }
            ]
          },
          {
            type: 'check',
            id: 'full-canvas-enable-on',
            kind: 'requirement',
            label: { en: 'I turned canvases on for my client, or I chose to stay in plain chat.', vi: 'Tôi đã bật canvas cho client của mình, hoặc tôi chọn ở lại với chat thông thường.' }
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'check', id: 'full-canvas-enable-ready-app', kind: 'verify', label: { en: 'I can see the right side panel in my Copilot App session.', vi: 'Tôi thấy bảng bên phải trong phiên Copilot App của mình.' } }],
              cli: [{ type: 'check', id: 'full-canvas-enable-ready-cli', kind: 'verify', label: { en: 'My Copilot CLI session has experimental features on.', vi: 'Phiên Copilot CLI của tôi đã bật các tính năng thử nghiệm.' } }],
              vscode: [{ type: 'check', id: 'full-canvas-enable-ready-vscode', kind: 'verify', label: { en: 'The `chat.canvases.enabled` setting is on in Settings.', vi: 'Cài đặt `chat.canvases.enabled` đang bật trong Settings.' } }]
            }
          }
        ]
      },
      {
        id: 'full-canvas-preferences',
        optional: true,
        title: T('Optional: set Workflow preferences in the canvas', 'Tùy chọn: đặt Workflow preferences trong canvas'),
        summary: T(
          'Request optional phases and choose how each phase runs from the canvas. Skip this step to say the same in chat.',
          'Yêu cầu các phase tùy chọn và chọn cách mỗi phase chạy ngay trong canvas. Bỏ qua bước này để nói điều tương tự trong chat.'
        ),
        why: T(
          'Optional phases and run settings are choices you make on purpose. The canvas shows each one as a pending change you can undo before anything is sent.',
          'Các phase tùy chọn và cách chạy là những lựa chọn bạn đưa ra có chủ ý. Canvas hiển thị mỗi lựa chọn dưới dạng một thay đổi đang chờ mà bạn có thể hoàn tác trước khi gửi.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Workflow preferences drawer (optional phases, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill) was seen in the Copilot app\'s sample session. The `Pending: Request` label and Undo come from the guide: they were not clicked on screen. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Ngăn Workflow preferences (phase tùy chọn, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill) đã được xem trong phiên mẫu của ứng dụng Copilot. Nhãn `Pending: Request` và Undo lấy từ hướng dẫn: chưa được bấm thử trên màn hình. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Workflow preferences is a drawer above **Steer** in the RPI Workflow canvas. The default phases are enough for this change.',
              'Workflow preferences là ngăn phía trên **Steer** trong canvas RPI Workflow. Các phase mặc định là đủ cho thay đổi này.'
            )
          },
          {
            type: 'steps',
            items: [
              T('Open the RPI Workflow canvas as in [the canvas step above](#full-canvas-enable). The sample session is enough here.', 'Mở canvas RPI Workflow như ở [bước canvas phía trên](#full-canvas-enable). Phiên mẫu là đủ cho bài này.'),
              T('Expand **Workflow preferences** in the steering panel. You can also select **Challenge**, **Critique**, or **Refine** under **Plan** or **Review** on the phase rail.', 'Mở rộng **Workflow preferences** trong bảng steering. Bạn cũng có thể chọn **Challenge**, **Critique** hoặc **Refine** bên dưới **Plan** hay **Review** trên thanh phase.'),
              T('Choose an optional phase and select the button it offers, such as **Request**, **Skip**, or **Disable**.', 'Chọn một phase tùy chọn và bấm nút mà nó đưa ra, chẳng hạn **Request**, **Skip** hoặc **Disable**.'),
              T('Select **Undo** on the pending change if you do not want to send it.', 'Chọn **Undo** trên thay đổi đang chờ nếu bạn không muốn gửi nó.')
            ]
          },
          {
            type: 'table',
            label: T('Optional phases and the usual action', 'Các phase tùy chọn và thao tác thường dùng'),
            head: [T('Optional phase', 'Phase tùy chọn'), T('What it adds', 'Nó thêm gì'), T('Usual action', 'Thao tác thường dùng')],
            rows: [
              [T('**Challenge**', '**Challenge**'), T('Tests your assumptions.', 'Kiểm tra các giả định của bạn.'), T('**Request** before or during planning, or **Skip** a Challenge that started from `AGENTS.md`.', '**Request** trước hoặc trong lúc lập kế hoạch, hoặc **Skip** một Challenge được khởi động từ `AGENTS.md`.')],
              [T('**Research**', '**Research**'), T('Deeper investigation.', 'Điều tra sâu hơn.'), T('**Request** in Plan, or **Request research** in the Research tab.', '**Request** trong Plan, hoặc **Request research** trong tab Research.')],
              [T('**Critique**', '**Critique**'), T('A fresh-context check of the plan.', 'Kiểm tra kế hoạch trong ngữ cảnh mới.'), T('**Request** on a smaller plan, or **Disable** it when the session included it.', '**Request** với kế hoạch nhỏ hơn, hoặc **Disable** khi phiên đã gồm sẵn nó.')],
              [T('**Refine**', '**Refine**'), T('A pass that looks for what to remove.', 'Một lượt xem xét tìm những gì nên bỏ bớt.'), T('**Request** (even after `{{skill:rpi}} phase=review`), or **Disable** it when the session included it.', '**Request** (kể cả sau `{{skill:rpi}} phase=review`), hoặc **Disable** khi phiên đã gồm sẵn nó.')]
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('A pending change is not sent', 'Thay đổi đang chờ chưa được gửi'),
            text: T(
              'Selecting **Request**, **Enable**, **Skip**, or **Disable** only queues a pending change, shown as `Pending: Request` (or `Pending: Disable`, `Pending: Skip`) with an **Undo** button. It raises the **Review and send** count. Nothing reaches Copilot until you send it, as in [Answer a planning decision](#full-answer-decision).',
              'Chọn **Request**, **Enable**, **Skip** hoặc **Disable** chỉ xếp một thay đổi vào hàng chờ, hiển thị là `Pending: Request` (hoặc `Pending: Disable`, `Pending: Skip`) kèm nút **Undo**. Nó làm tăng số trên **Review and send**. Không có gì đến được Copilot cho đến khi bạn gửi, như ở [Trả lời một quyết định lập kế hoạch](#full-answer-decision).'
            )
          },
          {
            type: 'text',
            text: T(
              'A change covers only the current session (or its coordinator) unless you select **Save to AGENTS.md** or **Save to RPI skill**. Those queue a request asking Copilot to write your preferences into `AGENTS.md` or a repository skill that loads with RPI. In this lab, do not save: it would change instructions your later sessions load.',
              'Một thay đổi chỉ áp dụng cho phiên hiện tại (hoặc coordinator của nó), trừ khi bạn chọn **Save to AGENTS.md** hoặc **Save to RPI skill**. Hai nút này xếp vào hàng chờ một yêu cầu nhờ Copilot ghi các tùy chọn của bạn vào `AGENTS.md` hoặc một skill của repository được nạp cùng RPI. Trong bài lab này, đừng lưu: nó sẽ đổi các chỉ dẫn mà những phiên sau của bạn nạp.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Steering panel: Workflow preferences', 'Bảng steering: Workflow preferences'),
            role: T(
              'It lets you request optional phases and set how each phase runs without typing a prompt. Nothing is sent until you choose **Review and send**.',
              'Nó cho phép bạn yêu cầu các phase tùy chọn và đặt cách mỗi phase chạy mà không cần gõ prompt. Không có gì được gửi cho đến khi bạn chọn **Review and send**.'
            ),
            scene: 'canvas-prefs',
            parts: HVE.legends['canvas-prefs'],
            doIt: [
              T('Open the sample session and expand **Workflow preferences**.', 'Mở phiên mẫu và mở rộng **Workflow preferences**.'),
              T('Choose an optional phase, select its **Request** button, and find `Pending: Request` and a higher **Review and send** count.', 'Chọn một phase tùy chọn, bấm nút **Request** của nó, rồi tìm `Pending: Request` và số trên **Review and send** tăng lên.'),
              T('Select **Undo** so nothing stray reaches your real run.', 'Chọn **Undo** để không có thay đổi lạc nào đến lượt chạy thật của bạn.')
            ],
            fallback: T(
              'Say it in chat instead, for example "skip Challenge" or "run Review in a new session with no subagents". The canvas is a shortcut for the same request.',
              'Hãy nói thẳng trong chat, ví dụ "bỏ qua Challenge" hoặc "chạy Review trong phiên mới và không dùng subagent". Canvas chỉ là lối tắt cho cùng yêu cầu đó.'
            )
          },
          {
            type: 'expect',
            shot: 'm8-preferences',
            alt: T(
              'Workflow preferences with 4 active core phases, Settings for Implement (Execution: This session, Subagents: Auto subagents, a phase instruction, Queue Implement preference), Active & pending cards for Plan, Implement, Review and Follow-up, and Save to AGENTS.md or Save to RPI skill.',
              'Workflow preferences với 4 phase chính đang bật, Settings for Implement (Execution: This session, Subagents: Auto subagents, một chỉ dẫn cho phase, Queue Implement preference), các thẻ Active & pending cho Plan, Implement, Review và Follow-up, và Save to AGENTS.md hoặc Save to RPI skill.'
            ),
            text: T(
              'Once your own session is running, the panel shows **4 active** core phases. Select a phase to open its settings: **Execution**, **Subagents**, an optional **Model** and **Phase instruction**, then **Queue Implement preference** (named after the phase). **Active & pending** lists the rule each phase follows, for example "Do not start before direct user approval of this plan."',
              'Khi phiên của bạn đã chạy, bảng hiện **4 active** phase chính. Chọn một phase để mở phần cài đặt của nó: **Execution**, **Subagents**, **Model** và **Phase instruction** tùy chọn, rồi **Queue Implement preference** (tên nút theo phase). **Active & pending** liệt kê quy tắc mỗi phase tuân theo, ví dụ "Do not start before direct user approval of this plan."'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow'), url: U('urlCanvas') }]
          },
          {
            type: 'check',
            id: 'full-canvas-preferences-seen',
            kind: 'verify',
            label: T('I found **Workflow preferences** and saw the optional phases, **Execution**, and **Subagents**.', 'Tôi đã tìm thấy **Workflow preferences** và thấy các phase tùy chọn, **Execution** và **Subagents**.')
          },
          {
            type: 'check',
            id: 'full-canvas-preferences-pending',
            kind: 'verify',
            label: T('If I selected **Request**, the change showed as `Pending: Request` with **Undo**, and I undid it.', 'Nếu tôi đã bấm **Request**, thay đổi hiện là `Pending: Request` kèm **Undo**, và tôi đã hoàn tác nó.')
          }
        ]
      },
      {
        id: 'full-run-phase-full',
        title: T('Run phase=full for the room change', 'Chạy phase=full để xử lý đổi phòng'),
        why: {
          en: 'One prompt starts the whole loop, and `mode=manual` keeps you in control of each handover.',
          vi: 'Một prompt khởi động cả vòng lặp, còn `mode=manual` giúp bạn kiểm soát từng lần chuyển giao.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: `phase=full` saved resumable state, stopped for approval at transitions, and opened the RPI Workflow canvas by itself on the learner\'s own session, with the task board, change map and phase rail live. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong lượt pilot của người hướng dẫn trên ứng dụng Copilot: `phase=full` lưu trạng thái để tiếp tục, dừng chờ duyệt ở mỗi lần chuyển phase, và tự mở canvas RPI Workflow trên chính phiên của học viên, với task board, change map và thanh phase cập nhật trực tiếp. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Open your `contoso-assistant` folder in your client and start a new chat.', vi: 'Mở thư mục `contoso-assistant` trong client của bạn và bắt đầu một cuộc chat mới.' },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Full workflow prompt', vi: 'Prompt quy trình đầy đủ' },
            text: {
              en: '{{skill:rpi}} phase=full mode=manual ' + move.summary.en + '\nKeep the existing three-file offline app. Change the room lookup, not the original agenda. Start with a plan.\n\nAcceptance checklist:\n' + move.acceptance.en + '\n\nWait for my approval before editing and at each phase transition. Do not commit.',
              vi: '{{skill:rpi}} phase=full mode=manual ' + move.summary.vi + '\nGiữ ứng dụng ngoại tuyến ba tệp. Sửa cách tra phòng, không sửa lịch gốc. Bắt đầu bằng kế hoạch.\n\nDanh sách nghiệm thu:\n' + move.acceptance.vi + '\n\nChờ tôi duyệt trước khi sửa và mỗi lần chuyển phase. Không commit.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Send the whole prompt, not just `{{skill:rpi}} phase=full`. On its own, `phase=full` picks up the plan from M5 to M7 instead of the room change, and asks how to run because `mode=manual` is missing. If that happened, choose **Skip**, start a new chat, and send the full prompt.',
              vi: 'Hãy gửi cả prompt, không chỉ `{{skill:rpi}} phase=full`. Khi đứng một mình, `phase=full` sẽ tiếp tục kế hoạch từ M5 đến M7 thay vì việc đổi phòng, và hỏi cách chạy vì thiếu `mode=manual`. Nếu đã gặp trường hợp đó, hãy chọn **Skip**, mở chat mới và gửi cả prompt.'
            }
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'callout',
                  kind: 'tip',
                  text: {
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and type the rest of the request, starting at `phase=full mode=manual`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` từ bộ chọn skill rồi gõ phần còn lại của yêu cầu, bắt đầu từ `phase=full mode=manual`.'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to run a command or edit a file, read the request first, then allow it only if it makes sense. The practice folder is the right place to allow edits.',
              vi: 'Nếu Copilot xin phép chạy lệnh hoặc sửa tệp, hãy đọc yêu cầu trước rồi chỉ cho phép khi nó hợp lý. Thư mục thực hành là nơi phù hợp để cho phép sửa tệp.'
            }
          },
          {
            type: 'text',
            text: T(
              'If your client offers canvases, the RPI Workflow canvas opens by itself when this prompt starts the run, once per conversation. If it does not, or you chose plain chat, nothing else changes: the same plan file appears and Copilot stops for you in the chat.',
              'Nếu client của bạn có canvas, canvas RPI Workflow tự mở khi prompt này bắt đầu lượt chạy, một lần cho mỗi cuộc hội thoại. Nếu không mở, hoặc bạn chọn chat thông thường, không có gì khác đi: tệp kế hoạch vẫn xuất hiện và Copilot vẫn dừng chờ bạn trong chat.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan, as it opens', 'Plan, ngay khi canvas mở'),
            role: T(
              'What you see when it opens: your own session, live, with the phase rail moving as the agent works.',
              'Điều bạn thấy khi canvas mở: chính phiên của bạn, trực tiếp, với thanh phase di chuyển theo việc agent đang làm.'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Send the prompt above and watch the right side for the canvas.', 'Gửi prompt phía trên và nhìn sang bên phải xem canvas có mở không.'),
              T('Find **Live** or **Follow agent** in the header, and see which phase is highlighted on the rail.', 'Tìm **Live** hoặc **Follow agent** ở header, và xem phase nào đang được tô sáng trên thanh phase.'),
              T('If it did not open, ask Copilot to open the RPI Workflow canvas.', 'Nếu canvas không mở, hãy nhờ Copilot mở canvas RPI Workflow.')
            ],
            fallback: T(
              'Skip the canvas. Open the plan under `.copilot-tracking/plans/` in your editor, or ask Copilot in chat to summarize the plan and list the open decisions.',
              'Bỏ qua canvas. Mở kế hoạch trong `.copilot-tracking/plans/` bằng trình soạn thảo của bạn, hoặc nhờ Copilot trong chat tóm tắt kế hoạch và liệt kê các quyết định còn mở.'
            )
          },
          {
            type: 'expect',
            scene: 'rpi-rail',
            text: {
              en: 'Copilot starts in the Plan phase and writes a plan under `.copilot-tracking/plans/`. With `mode=manual` it stops at each transition by itself. If it still asks how to run the loop, choose **Do each stage and wait for me**. If the canvas is on, it opens beside the chat.',
              vi: 'Copilot bắt đầu ở phase Plan và ghi một kế hoạch vào `.copilot-tracking/plans/`. Với `mode=manual`, nó tự dừng ở mỗi lần chuyển phase. Nếu nó vẫn hỏi cách chạy vòng lặp, hãy chọn **Làm từng giai đoạn và chờ tôi xác nhận**. Nếu canvas đang bật, nó mở bên cạnh khung chat.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'Wording, file names and the order of questions can differ between clients and HVE Core versions. What matters: a plan file appears, and Copilot stops for you before it edits `app.js`.',
              vi: 'Cách diễn đạt, tên tệp và thứ tự câu hỏi có thể khác nhau giữa các client và phiên bản HVE Core. Điều quan trọng: có một tệp kế hoạch xuất hiện, và Copilot dừng lại chờ bạn trước khi sửa `app.js`.'
            }
          },
          {
            type: 'check',
            id: 'full-run-phase-full-sent',
            kind: 'requirement',
            label: { en: 'I sent the `phase=full mode=manual` prompt in a new chat in `contoso-assistant`.', vi: 'Tôi đã gửi prompt `phase=full mode=manual` trong một cuộc chat mới ở `contoso-assistant`.' }
          },
          {
            type: 'check',
            id: 'full-run-phase-full-plan',
            kind: 'verify',
            label: T('The room change has its own plan under `.copilot-tracking/plans/`.', 'Việc đổi phòng có kế hoạch riêng trong `.copilot-tracking/plans/`.')
          },
          {
            type: 'check',
            id: 'full-run-phase-full-stopped',
            kind: 'verify',
            label: { en: 'Copilot stopped and is waiting for me before it changes any source file.', vi: 'Copilot đã dừng và đang chờ tôi trước khi sửa bất kỳ tệp nguồn nào.' }
          }
        ]
      },
      {
        id: 'full-answer-decision',
        title: { en: 'Answer a planning decision', vi: 'Trả lời một quyết định lập kế hoạch' },
        why: {
          en: 'Decisions are where your judgment shapes the plan, before any code exists.',
          vi: 'Quyết định là nơi phán đoán của bạn định hình kế hoạch, trước khi có bất kỳ dòng code nào.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app: the decision prompt, sent in the chat, added a rule to the plan. Decision cards and Review and send come from the app\'s sample session and the HVE canvas guide. The CLI and VS Code clients were not run.',
            'Đã chạy trong ứng dụng Copilot: prompt quyết định, gửi trong chat, đã thêm một quy tắc vào kế hoạch. Thẻ quyết định và Review and send lấy từ phiên mẫu và hướng dẫn canvas của HVE. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'A plan records its choices as planning decisions such as `D1` and `D2`. Some are questions for you. Others are choices Copilot made on its own, and you can change them.',
              vi: 'Kế hoạch ghi lại các lựa chọn dưới dạng quyết định lập kế hoạch như `D1` và `D2`. Một số là câu hỏi dành cho bạn. Số khác là lựa chọn Copilot tự quyết, và bạn có thể thay đổi chúng.'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'If Copilot asks how to run the loop, choose **Do each stage and wait for me**, so it stops before implementation.', vi: 'Nếu Copilot hỏi cách chạy vòng lặp, hãy chọn **Làm từng giai đoạn và chờ tôi xác nhận** để nó dừng trước bước triển khai.' },
              { en: 'Open the plan file under `.copilot-tracking/plans/` and find the planning decisions.', vi: 'Mở tệp kế hoạch trong `.copilot-tracking/plans/` và tìm các quyết định lập kế hoạch.' },
              { en: 'Answer each open decision, in the chat or, if the canvas is on, in the canvas as shown below.', vi: 'Trả lời từng quyết định còn mở, trong chat hoặc, nếu canvas đang bật, trong canvas như hướng dẫn bên dưới.' },
              T('Look for a task for each of the four requirements. Tell Copilot what is missing.', 'Tìm task cho từng yêu cầu trong bốn yêu cầu. Báo cho Copilot nếu còn thiếu.')
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Reply to a decision (adapt it)', vi: 'Trả lời một quyết định (hãy điều chỉnh)' },
            text: {
              en: 'Use the latest notice only for the lab and field it explicitly changes. Keep the original agenda as the fallback. Derive the room and citation from the same record; do not hard-code Room B in the answer. Update the plan and wait.',
              vi: 'Chỉ dùng thông báo mới nhất cho đúng lab và thông tin được nêu rõ. Dùng lịch gốc nếu không có thay đổi. Lấy phòng và nguồn từ cùng bản ghi, không ghi cứng Room B trong câu trả lời. Cập nhật kế hoạch rồi chờ.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If a decision is unclear, ask first: "Explain D1 and the trade-off in plain words." A good answer needs you to understand the choice.',
              vi: 'Nếu một quyết định chưa rõ, hãy hỏi trước: "Giải thích D1 và sự đánh đổi bằng lời đơn giản." Muốn trả lời tốt, bạn cần hiểu lựa chọn đó.'
            }
          },
          {
            type: 'text',
            text: T(
              'If the canvas is on, you can answer in the canvas instead. The check below passes either way: the canvas is a convenience, and an answer in chat counts the same.',
              'Nếu canvas đang bật, bạn có thể trả lời trong canvas. Mục kiểm tra bên dưới đạt theo cả hai cách: canvas chỉ để tiện hơn, và câu trả lời trong chat có giá trị như nhau.'
            )
          },
          {
            type: 'steps',
            items: [
              T('On the decision card, choose an option, add a note if you want, and select **Answer**. Use **Your own answer** to write a different reply.', 'Trên thẻ quyết định, chọn một phương án, thêm ghi chú nếu muốn, rồi chọn **Answer**. Dùng **Your own answer** để tự viết câu trả lời khác.'),
              T('To change a choice Copilot made on its own, select **Override** on that card.', 'Để thay đổi lựa chọn Copilot tự quyết, chọn **Override** trên thẻ đó.'),
              T('Select **Review and send** and read what you have not sent yet.', 'Chọn **Review and send** và đọc những gì bạn chưa gửi.'),
              T('Choose **Send now** to hand your items to Copilot at its next step, or **Queue** to hold them until its next checkpoint, such as a phase change.', 'Chọn **Send now** để chuyển các mục của bạn cho Copilot ở bước kế tiếp, hoặc **Queue** để giữ chúng đến điểm dừng tiếp theo của Copilot, chẳng hạn khi đổi phase.'),
              T('If Copilot asks the same question in the chat, choose **Answered in the canvas**.', 'Nếu Copilot hỏi cùng câu hỏi đó trong chat, hãy chọn **Answered in the canvas**.')
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan: a decision card', 'Plan: một thẻ quyết định'),
            role: T(
              'It shows an open decision such as `D1` beside the plan, so you can answer it without scrolling the chat.',
              'Nó hiển thị một quyết định đang mở như `D1` bên cạnh kế hoạch, để bạn trả lời mà không phải cuộn khung chat.'
            ),
            scene: 'canvas-decision',
            parts: HVE.legends['canvas-decision'],
            doIt: [
              T('Find a decision under **Needs your input** and choose an option.', 'Tìm một quyết định trong **Needs your input** và chọn một phương án.'),
              T('Select **Answer**, or write your own reply first.', 'Chọn **Answer**, hoặc viết câu trả lời riêng trước.'),
              T('Look at the decisions Copilot made itself, and decide whether to **Override** any.', 'Xem các quyết định Copilot tự đưa ra, và quyết định có **Override** cái nào không.')
            ],
            fallback: T(
              'Answer in the chat instead: name the decision (for example `D1`) and your choice, then ask Copilot to update the plan. The prompt above does this.',
              'Hãy trả lời trong chat: nêu rõ quyết định (ví dụ `D1`) và lựa chọn của bạn, rồi nhờ Copilot cập nhật kế hoạch. Prompt phía trên làm đúng việc này.'
            )
          },
          {
            type: 'expect',
            shot: 'm8-outline',
            alt: T(
              'Plan outline with Filter this phase, Summary, task P03 at 1/1, Decisions 1, Requirements 6, Critique 0 and Plan record 7.',
              'Plan outline với Filter this phase, Summary, tác vụ P03 ở 1/1, Decisions 1, Requirements 6, Critique 0 và Plan record 7.'
            ),
            text: T(
              'The **Plan outline** on the left lists **Summary**, each phase such as `P03` with its task count, then **Decisions**, **Requirements**, **Critique** and **Plan record**. Select **Decisions** to jump to the cards. Your numbers and phase IDs will differ.',
              '**Plan outline** bên trái liệt kê **Summary**, từng phase như `P03` kèm số tác vụ, rồi **Decisions**, **Requirements**, **Critique** và **Plan record**. Chọn **Decisions** để nhảy tới các thẻ. Số liệu và mã phase của bạn sẽ khác.'
            )
          },
          {
            type: 'expect',
            shot: 'm8-decision',
            alt: T(
              'Decisions section with one decision card, D8, marked Resolved, labelled Your decision · Plan.',
              'Mục Decisions với một thẻ quyết định D8, được đánh dấu Resolved, có nhãn Your decision · Plan.'
            ),
            text: T(
              'After Copilot records your answer, the card shows **Resolved** and **Your decision · Plan**, with the choice on the last line. Decision numbers continue from earlier plans, so yours may not start at `D1`.',
              'Sau khi Copilot ghi lại câu trả lời, thẻ hiện **Resolved** và **Your decision · Plan**, với lựa chọn ở dòng cuối. Số quyết định tiếp nối các kế hoạch trước, nên của bạn có thể không bắt đầu từ `D1`.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review and send', 'Review and send'),
            role: T(
              'It is where your answers leave the canvas. It shows what Copilot will receive and lets you choose when.',
              'Đây là nơi các câu trả lời của bạn rời khỏi canvas. Nó cho thấy Copilot sẽ nhận gì và để bạn chọn thời điểm gửi.'
            ),
            scene: 'canvas-send',
            parts: [
              {
                n: 1,
                label: T('Your items', 'Các mục của bạn'),
                text: T(
                  'Everything you have not sent, each marked **Not sent**: an answer to `D1`, a comment about `F1`, and so on.',
                  'Mọi thứ bạn chưa gửi, mỗi mục được đánh dấu **Not sent**: một câu trả lời cho `D1`, một bình luận về `F1`, v.v.'
                )
              },
              {
                n: 2,
                label: T('Message to the agent', 'Message to the agent'),
                text: T(
                  'An optional message. Under it, the exact text that **Send now** delivers.',
                  'Một lời nhắn tùy chọn. Bên dưới là nội dung chính xác mà **Send now** sẽ gửi đi.'
                )
              },
              {
                n: 3,
                label: T('Send now, Queue, Discard all', 'Send now, Queue, Discard all'),
                text: T(
                  '**Send now** gives your items to Copilot at its next step, as one chat message. **Queue** keeps them until its next checkpoint, and you can take a queued item back. **Discard all** drops them.',
                  '**Send now** chuyển các mục cho Copilot ở bước kế tiếp, dưới dạng một tin nhắn chat. **Queue** giữ chúng đến điểm dừng tiếp theo, và bạn có thể lấy lại một mục đang chờ. **Discard all** bỏ tất cả.'
                )
              },
              {
                n: 4,
                label: T('Item stages and read-back', 'Giai đoạn của mục và read-back'),
                text: T(
                  'An item moves through **Not sent**, **Queued**, **Sent**, **The agent has it**, and **Read back**. The read-back shows under **Feedback history**, where **Correct this** fixes a misunderstanding.',
                  'Một mục đi qua **Not sent**, **Queued**, **Sent**, **The agent has it** và **Read back**. Phần read-back hiện trong **Feedback history**, nơi **Correct this** giúp sửa chỗ hiểu sai.'
                )
              }
            ],
            doIt: [
              T('Select **Review and send** and read the list.', 'Chọn **Review and send** và đọc danh sách.'),
              T('Choose **Send now** to have Copilot act at its next step, or **Queue** to wait for its next checkpoint.', 'Chọn **Send now** để Copilot xử lý ở bước kế tiếp, hoặc **Queue** để chờ điểm dừng tiếp theo của nó.'),
              T('Read Copilot\'s read-back to check it understood you. Select **Correct this** if it did not.', 'Đọc phần read-back của Copilot để kiểm tra nó hiểu đúng ý bạn. Chọn **Correct this** nếu chưa đúng.')
            ],
            fallback: T(
              'Type your answer as a chat message: Copilot reads it directly and the stages do not apply. If **Send now** fails in the canvas, use **Queue**.',
              'Hãy gõ câu trả lời thành một tin nhắn chat: Copilot đọc trực tiếp và các giai đoạn không áp dụng. Nếu **Send now** không gửi được trong canvas, hãy dùng **Queue**.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Some clients do not report that Copilot picked an item up, so an item can stay at **Sent**. If you doubt it arrived, ask Copilot in chat.',
              'Một số client không báo Copilot đã nhận một mục, nên mục đó có thể dừng ở **Sent**. Nếu bạn nghi ngờ nó chưa đến nơi, hãy hỏi Copilot trong chat.'
            )
          },
          {
            type: 'expect',
            scene: 'plan-excerpt',
            text: {
              en: 'Find a task (`Pxx-Txx`) for choosing the source and one for testing what stays unchanged. Reject a plan that just replaces Room A with Room B everywhere.',
              vi: 'Tìm task (`Pxx-Txx`) chọn nguồn và task kiểm tra thông tin không đổi. Không duyệt kế hoạch chỉ thay mọi Room A bằng Room B.'
            }
          },
          {
            type: 'check',
            id: 'full-answer-decision-answered',
            kind: 'requirement',
            label: { en: 'I answered the open decisions, or confirmed that the plan has none.', vi: 'Tôi đã trả lời các quyết định đang mở, hoặc xác nhận kế hoạch không có quyết định nào.' }
          },
          {
            type: 'check',
            id: 'full-answer-decision-covers',
            kind: 'verify',
            label: T('The plan covers all four requirements for the room change.', 'Kế hoạch đáp ứng cả bốn yêu cầu khi đổi phòng.')
          }
        ]
      },
      {
        id: 'full-implement',
        title: { en: 'Approve implementation and test by hand', vi: 'Duyệt triển khai và tự kiểm tra' },
        why: {
          en: 'Implement updates the plan and writes a change log, and your own test decides whether the feature really works.',
          vi: 'Implement cập nhật kế hoạch và ghi một nhật ký thay đổi, còn bài kiểm tra của chính bạn quyết định tính năng có thật sự chạy không.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app: approved in the same chat, Implement changed only `app.js`, ticked both tasks and wrote the change log. The CLI and VS Code clients were not run.',
            'Đã chạy trong ứng dụng Copilot: được duyệt ngay trong chat đó, Implement chỉ sửa `app.js`, đánh dấu cả hai tác vụ và ghi nhật ký thay đổi. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Tell Copilot to go on with implementation. Paste the prompt below.', vi: 'Bảo Copilot tiếp tục sang bước triển khai. Dán prompt bên dưới.' },
              { en: 'Read each tool-approval prompt before you accept it.', vi: 'Đọc từng yêu cầu cấp quyền công cụ trước khi bạn đồng ý.' },
              { en: 'When Copilot stops, open the change log under `.copilot-tracking/changes/` and read what it changed.', vi: 'Khi Copilot dừng, mở nhật ký thay đổi trong `.copilot-tracking/changes/` và đọc những gì nó đã thay đổi.' },
              T('Reload `index.html`. Ask about the room, time and parking in that order. Compare each answer and source with the original.', 'Tải lại `index.html`. Lần lượt hỏi về phòng, giờ và bãi xe. So sánh từng câu trả lời và nguồn với bản gốc.')
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Approve implementation', vi: 'Duyệt triển khai' },
            text: {
              en: 'Approved. Continue with implementation of the room update plan. Tick the plan checkboxes as you go and write the change log. Stop when implementation is done; do not start the review yet.',
              vi: 'Đã duyệt. Tiếp tục triển khai kế hoạch đổi phòng. Đánh dấu các ô kiểm trong kế hoạch khi làm và ghi nhật ký thay đổi. Dừng lại khi triển khai xong; chưa bắt đầu review.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Allow edits only inside `contoso-assistant`. If Copilot asks to touch files elsewhere or to run a command you do not recognize, decline and ask why.',
              vi: 'Chỉ cho phép sửa tệp bên trong `contoso-assistant`. Nếu Copilot xin phép đụng vào tệp ở nơi khác hoặc chạy một lệnh bạn không nhận ra, hãy từ chối và hỏi lý do.'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Implement', 'Implement'),
            role: T(
              'While Copilot writes code, the Implement view shows the work as a live Task board, so you can see progress without reading the chat.',
              'Trong lúc Copilot viết code, view Implement hiển thị công việc dưới dạng bảng Task board trực tiếp, để bạn thấy tiến độ mà không phải đọc khung chat.'
            ),
            scene: 'canvas-implement',
            parts: HVE.legends['canvas-implement'],
            doIt: [
              T('After you approve implementation, watch tasks move from **In progress** to **Done**.', 'Sau khi bạn duyệt triển khai, hãy xem các tác vụ chuyển từ **In progress** sang **Done**.'),
              T('If the view stops moving, press **Follow agent** or `f`.', 'Nếu view ngừng di chuyển, nhấn **Follow agent** hoặc `f`.'),
              T('Open a task and read its changes beside the change log.', 'Mở một tác vụ và đọc các thay đổi của nó cùng với nhật ký thay đổi.')
            ],
            fallback: T(
              'Open the plan under `.copilot-tracking/plans/` and look at which checkboxes are ticked, then read the change log. Both are the same record the canvas draws from.',
              'Mở kế hoạch trong `.copilot-tracking/plans/` và xem ô kiểm nào đã được đánh dấu, rồi đọc nhật ký thay đổi. Cả hai là cùng nguồn dữ liệu mà canvas dùng để vẽ.'
            )
          },
          {
            type: 'expect',
            shot: 'm8-canvas',
            alt: T('RPI Workflow canvas, Implement view: 2 of 2 tasks done.', 'Canvas RPI Workflow, view Implement: đã xong 2/2 tác vụ.'),
            text: T('When Implement stops, every task is **Done**.', 'Khi Implement dừng, mọi tác vụ đều **Done**.')
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot edits `app.js`, and maybe `index.html` and `styles.css`, ticks the tasks in the plan and writes a change log. Ideas outside the plan go under `## Follow-Up Items` in that log.',
              vi: 'Copilot sửa `app.js`, có thể cả `index.html` và `styles.css`, đánh dấu các tác vụ trong kế hoạch và ghi một nhật ký thay đổi. Những ý tưởng ngoài kế hoạch nằm dưới `## Follow-Up Items` trong nhật ký đó.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Now test the feature yourself. Tick each item only when you have seen it work.',
              vi: 'Giờ hãy tự kiểm tra tính năng. Chỉ đánh dấu từng mục khi bạn đã thấy nó chạy đúng.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'In a disposable copy, remove only the 09:45 notice and reload. The room should revert to A with `agenda.md`. If it stays B, inspect the matching rule before approving Review.',
              vi: 'Trong bản sao dùng thử, chỉ bỏ thông báo 09:45 rồi tải lại. Phòng phải trở về A kèm `agenda.md`. Nếu vẫn là B, xem lại quy tắc trước khi duyệt Review.'
            }
          },
          {
            type: 'expect',
            shot: 'm8-room',
            alt: T('Room B from announcements.md, 10:00 from agenda.md, and Room A from agenda.md without the notice.', 'Room B từ announcements.md, 10:00 từ agenda.md, và Room A từ agenda.md khi bỏ thông báo.'),
            text: T('Room B with `announcements.md`, `10:00` unchanged, and Room A in the copy.', 'Room B kèm `announcements.md`, `10:00` không đổi, và Room A trong bản sao.')
          },
          {
            type: 'check',
            id: 'full-implement-changes-log',
            kind: 'verify',
            label: T('The changes log in `.copilot-tracking/changes/` covers the room change.', 'Nhật ký trong `.copilot-tracking/changes/` ghi việc đổi phòng.')
          }
        ].concat(acceptChecks)
      },
      {
        id: 'full-review-follow-up',
        title: { en: 'Review in a fresh context, then decide the follow-up', vi: 'Review trong ngữ cảnh mới, rồi quyết định việc theo dõi' },
        why: {
          en: 'A fresh-context review catches what the author missed, and Follow-up turns each finding into a decision instead of a loose end.',
          vi: 'Review trong ngữ cảnh mới phát hiện những gì tác giả bỏ sót, còn Follow-up biến mỗi phát hiện thành một quyết định thay vì để lửng.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app during a facilitator pilot: approved in the same chat, a fresh subagent logged Conformant with no findings, and Follow-up summarized the review decisions and ranked one Optional item (earlier tasks from another plan) as Proposed. Finding cards with RV findings come from the sample session. CLI and VS Code were not run.',
            'Đã chạy trong ứng dụng Copilot khi facilitator chạy thử: được duyệt trong cùng chat, một subagent mới ghi Conformant, không có phát hiện, và Follow-up tóm tắt các quyết định review rồi xếp một mục Optional (các tác vụ cũ của kế hoạch khác) ở trạng thái Proposed. Thẻ phát hiện có RV lấy từ phiên mẫu. Chưa chạy CLI và VS Code.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Tell Copilot to continue to the review. Paste the first prompt below.', vi: 'Bảo Copilot tiếp tục sang bước review. Dán prompt đầu tiên bên dưới.' },
              { en: 'Open the review log under `.copilot-tracking/reviews/logs/` and read the `RV-xxx` findings.', vi: 'Mở nhật ký review trong `.copilot-tracking/reviews/logs/` và đọc các phát hiện `RV-xxx`.' },
              { en: 'For each finding, decide: fix it, investigate it, defer it, or close out. Paste the second prompt below, edited to match your decisions.', vi: 'Với mỗi phát hiện, hãy quyết định: sửa, điều tra, hoãn lại hoặc đóng lại. Dán prompt thứ hai bên dưới, chỉnh cho khớp với quyết định của bạn.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Approve the review', vi: 'Duyệt bước review' },
            text: {
              en: 'Approved. Continue to phase=review in a fresh context. Check the room change against the four requirements and look for unrelated answers that changed. Log findings with severity and stop.',
              vi: 'Đã duyệt. Tiếp tục sang phase=review trong ngữ cảnh mới. Đối chiếu việc đổi phòng với bốn yêu cầu và tìm câu trả lời khác bị ảnh hưởng. Ghi phát hiện cùng mức độ nghiêm trọng rồi dừng.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Follow-up is your decision point. Accepted `RV-xxx` findings go back into planning as new `Pxx` phases, evidence gaps go to research, a bigger redesign belongs in a separate RPI session, and you can also close out cleanly.',
              vi: 'Follow-up là điểm quyết định của bạn. Các phát hiện `RV-xxx` được chấp nhận quay lại bước lập kế hoạch dưới dạng các phase `Pxx` mới, khoảng trống bằng chứng chuyển sang research, một thiết kế lại lớn thuộc về một phiên RPI riêng, và bạn cũng có thể đóng lại gọn gàng.'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Follow-up decision (adapt it)', vi: 'Quyết định Follow-up (hãy điều chỉnh)' },
            text: {
              en: 'Follow-up: plan fixes for the findings I accepted and wait for approval. List deferred items separately. If nothing needs fixing, summarize the outcome and close the session.',
              vi: 'Follow-up: lập kế hoạch sửa các phát hiện tôi đã chấp nhận rồi chờ duyệt. Liệt kê riêng các mục hoãn lại. Nếu không cần sửa, tóm tắt kết quả và đóng phiên.'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'The review starts from a fresh context by default, so it judges the result and not the author reasoning. The canvas marks this with a **Fresh subagent** or **Fresh session** badge; **Inline** means it ran in the same conversation. The review log keeps execution status (`Complete`, `Partial`, `Blocked`) apart from the outcome.',
              vi: 'Review bắt đầu từ ngữ cảnh mới theo mặc định, nên nó đánh giá kết quả chứ không đánh giá lập luận của tác giả. Canvas đánh dấu điều này bằng badge **Fresh subagent** hoặc **Fresh session**; **Inline** nghĩa là nó chạy ngay trong cuộc hội thoại đó. Nhật ký review tách trạng thái thực thi (`Complete`, `Partial`, `Blocked`) khỏi kết quả đánh giá.'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review', 'Review'),
            role: T(
              'It shows the review findings and the decision beside each one, so you can read them as a list of cards.',
              'Nó hiển thị các phát hiện của review và quyết định bên cạnh từng phát hiện, để bạn đọc chúng như một danh sách thẻ.'
            ),
            scene: 'canvas-review',
            parts: HVE.legends['canvas-review'],
            doIt: [
              T('Open a finding and compare **Expected** with **Observed**.', 'Mở một phát hiện và so sánh **Expected** với **Observed**.'),
              T('If you disagree with the decision beside it, select **Question this decision**.', 'Nếu bạn không đồng ý với quyết định bên cạnh, chọn **Question this decision**.')
            ],
            fallback: T(
              'Read the findings in the review log under `.copilot-tracking/reviews/logs/`, then reply in chat with your decision for each `RV-xxx`.',
              'Đọc các phát hiện trong nhật ký review ở `.copilot-tracking/reviews/logs/`, rồi trả lời trong chat với quyết định của bạn cho từng `RV-xxx`.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Follow-up', 'Follow-up'),
            role: T(
              'It ranks the work that remains. **Select as next loop** turns an item into your next request.',
              'Nó xếp hạng phần việc còn lại. **Select as next loop** biến một mục thành yêu cầu tiếp theo của bạn.'
            ),
            scene: 'canvas-followup',
            parts: HVE.legends['canvas-followup'],
            doIt: [
              T('Read the required items first.', 'Đọc các mục bắt buộc trước.'),
              T('Choose **Select as next loop** or **Skip** for each, then open **Review and send**.', 'Chọn **Select as next loop** hoặc **Skip** cho từng mục, rồi mở **Review and send**.')
            ],
            fallback: T(
              'Use the follow-up prompt above in chat: say which findings to fix, defer or close out.',
              'Dùng prompt follow-up phía trên trong chat: nói rõ phát hiện nào cần sửa, hoãn hay đóng lại.'
            )
          },
          {
            type: 'expect',
            shot: 'm8-review',
            alt: T('RPI Workflow canvas, Review view: Conformant, no findings.', 'Canvas RPI Workflow, view Review: Conformant, không có phát hiện.'),
            text: {
              en: 'This run was **Conformant** with no findings. Yours may list findings such as `RV-001`, each with a severity. Both are valid.',
              vi: 'Lượt chạy này **Conformant**, không có phát hiện. Của bạn có thể có phát hiện như `RV-001`, kèm mức độ nghiêm trọng. Cả hai đều hợp lệ.'
            }
          },
          {
            type: 'expect',
            shot: 'm8-followup',
            alt: T(
              'RPI Workflow canvas, Follow-up view: a Summary based on RD-001 and RD-002, review Complete and Conformant for P03, and Ranked follow-ups with one Optional, Proposed item with Select as next loop and Skip.',
              'Canvas RPI Workflow, view Follow-up: Summary dựa trên RD-001 và RD-002, review Complete và Conformant cho P03, và Ranked follow-ups với một mục Optional, Proposed kèm Select as next loop và Skip.'
            ),
            text: {
              en: 'Follow-up opens with a **Summary** built from the review decisions (`RD-xxx`, Acceptance review decision): execution, outcome, and any decisions still needed. Under **Ranked follow-ups**, **Required** items keep the session open and **Optional** items never block completion. Here the only item is the earlier plan\'s open tasks, marked **Optional** and **Proposed**: choose **Skip**, because it belongs to that plan, not to the room change. Hover any ID, or press `l`, to see what it means.',
              vi: 'Follow-up mở đầu bằng **Summary** dựng từ các quyết định review (`RD-xxx`, Acceptance review decision): trạng thái thực thi, kết quả, và các quyết định còn cần. Trong **Ranked follow-ups**, mục **Required** giữ phiên mở còn mục **Optional** không bao giờ chặn việc hoàn tất. Ở đây mục duy nhất là các tác vụ còn mở của kế hoạch cũ, được đánh dấu **Optional** và **Proposed**: chọn **Skip**, vì nó thuộc kế hoạch đó chứ không thuộc việc đổi phòng. Rê chuột lên bất kỳ ID nào, hoặc nhấn `l`, để xem ý nghĩa của nó.'
            }
          },
          {
            type: 'check',
            id: 'full-review-follow-up-log',
            kind: 'verify',
            label: T('The review log in `.copilot-tracking/reviews/logs/` covers the room change.', 'Nhật ký review trong `.copilot-tracking/reviews/logs/` ghi việc đổi phòng.')
          },
          {
            type: 'check',
            id: 'full-review-follow-up-decided',
            kind: 'requirement',
            label: { en: 'I decided what to do with each finding (fix, investigate, defer or close out), or there were none.', vi: 'Tôi đã quyết định xử lý từng phát hiện (sửa, điều tra, hoãn hoặc đóng lại), hoặc không có phát hiện nào.' }
          }
        ]
      },
      {
        id: 'full-commit',
        title: T('Commit the room change', 'Commit tính năng đổi phòng'),
        why: {
          en: 'A commit is a clean checkpoint you can review against or return to.',
          vi: 'Một commit là điểm mốc sạch để bạn đối chiếu hoặc quay lại.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Check what changed. `.copilot-tracking/` must not appear in the list.', vi: 'Kiểm tra những gì đã thay đổi. `.copilot-tracking/` không được xuất hiện trong danh sách.' },
              { en: 'Stage the changes.', vi: 'Đưa các thay đổi vào vùng staging.' },
              { en: 'Commit with a Conventional Commits message.', vi: 'Commit với thông điệp theo Conventional Commits.' },
              { en: 'Look at your history.', vi: 'Xem lịch sử của bạn.' }
            ]
          },
          { type: 'command', label: { en: 'Check status', vi: 'Kiểm tra trạng thái' }, ref: 'gitStatus' },
          { type: 'command', label: { en: 'Stage everything', vi: 'Đưa mọi thứ vào staging' }, ref: 'gitAddAll' },
          { type: 'command', label: T('Commit', 'Commit'), ref: 'gitCommitMove' },
          { type: 'command', label: { en: 'See the history', vi: 'Xem lịch sử' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Commit only what you read and tested. If Git says "Author identity unknown", set your name and email as in the [prerequisites](#prereqs). If `.copilot-tracking/` shows up in the status, add it to `.gitignore` first, as you did in [First RPI](#first-rpi).',
              vi: 'Chỉ commit những gì bạn đã đọc và kiểm tra. Nếu Git báo "Author identity unknown", hãy đặt tên và email như ở phần [điều kiện tiên quyết](#prereqs). Nếu `.copilot-tracking/` xuất hiện trong trạng thái, hãy thêm nó vào `.gitignore` trước, như bạn đã làm ở [First RPI](#first-rpi).'
            }
          },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` lists `feat: apply lab room updates` on top of `feat: add workshop assistant`, and maybe a fix commit from the review module in between. Your hashes will differ.',
              vi: '`git log --oneline` liệt kê `feat: apply lab room updates` nằm trên `feat: add workshop assistant`, và có thể có thêm một commit sửa lỗi từ module review ở giữa. Mã hash của bạn sẽ khác.'
            }
          },
          {
            type: 'check',
            id: 'full-commit-made',
            kind: 'requirement',
            label: T('I committed the room change with a Conventional Commits message.', 'Tôi đã commit thay đổi phòng với thông điệp theo Conventional Commits.')
          },
          {
            type: 'check',
            id: 'full-commit-clean',
            kind: 'verify',
            label: { en: '`git status` shows a clean working tree and `git log --oneline` lists my new commit.', vi: '`git status` cho thấy thư mục làm việc sạch và `git log --oneline` liệt kê commit mới của tôi.' }
          }
        ]
      },
      {
        id: 'full-resume',
        title: { en: 'Resume from saved state', vi: 'Tiếp tục từ trạng thái đã lưu' },
        why: {
          en: 'The saved files, not the chat, are the memory of the workflow, so you can clear the context and still carry on.',
          vi: 'Các tệp đã lưu, chứ không phải khung chat, là bộ nhớ của quy trình, nên bạn có thể xóa ngữ cảnh mà vẫn tiếp tục được.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app after Follow-up: a new chat read the state file, plan and change log, reopened the canvas on the session, said no phase was left and edited nothing. Not connected was seen in a sample session. The CLI and VS Code were not run.',
            'Chạy trong ứng dụng Copilot sau Follow-up: một chat mới đọc tệp trạng thái, kế hoạch và nhật ký thay đổi, mở lại canvas đúng phiên, báo không còn phase nào và không sửa tệp nào. Trang Not connected được xem trong một phiên mẫu. CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: '`phase=full` is resumable because it saves its progress in a state file: `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json`. Together with the plan and the change log, it lets you pick the work up in a new chat.',
              vi: '`phase=full` có thể tiếp tục vì nó lưu tiến độ vào một tệp trạng thái: `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json`. Cùng với kế hoạch và nhật ký thay đổi, nó cho phép bạn làm tiếp trong một cuộc chat mới.'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Find your state file with the command below.', vi: 'Tìm tệp trạng thái của bạn bằng lệnh bên dưới.' },
              { en: 'Clear the context: type `/clear`, or start a new chat if your client has no such command.', vi: 'Xóa ngữ cảnh: gõ `/clear`, hoặc bắt đầu một cuộc chat mới nếu client của bạn không có lệnh đó.' },
              { en: 'Paste the resume prompt below. It points Copilot at the saved files instead of the old chat.', vi: 'Dán prompt tiếp tục bên dưới. Nó trỏ Copilot vào các tệp đã lưu thay vì cuộc chat cũ.' }
            ]
          },
          {
            type: 'command',
            label: { en: 'Find the state file', vi: 'Tìm tệp trạng thái' },
            byOs: {
              windows: 'Get-ChildItem -Recurse -Filter "*-state.json" .copilot-tracking\\rpi-sessions',
              mac: 'find .copilot-tracking/rpi-sessions -name "*-state.json"',
              linux: 'find .copilot-tracking/rpi-sessions -name "*-state.json"'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Resume prompt', vi: 'Prompt tiếp tục' },
            text: {
              en: '{{skill:rpi}} phase=full mode=manual Resume the Lab 1 room change in Contoso Workshop Assistant from the saved state file, plan and change log under .copilot-tracking/. If more than one session was saved, ask me which one before you continue. Tell me which phase is complete and which one comes next, then wait for my approval. Do not edit any files yet.',
              vi: '{{skill:rpi}} phase=full mode=manual Tiếp tục phần việc đổi phòng của Contoso Workshop Assistant từ tệp trạng thái, kế hoạch và nhật ký thay đổi đã lưu trong .copilot-tracking/. Nếu có nhiều hơn một phiên được lưu, hãy hỏi tôi chọn phiên nào trước khi tiếp tục. Cho tôi biết phase nào đã xong và phase nào đến tiếp theo, rồi chờ tôi duyệt. Chưa sửa tệp nào.'
            }
          },
          {
            type: 'text',
            text: T(
              'When you resume by chat, Copilot can reopen the canvas on your session. A canvas you open from the canvas list shows a **Not connected** page instead, which also helps you find an earlier session. The chat works without the canvas.',
              'Khi bạn tiếp tục bằng chat, Copilot có thể mở lại canvas đúng phiên. Canvas bạn mở từ danh sách canvas thì hiển thị trang **Not connected**, trang này cũng giúp bạn tìm lại một phiên trước đó. Chat vẫn dùng được mà không cần canvas.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Not connected', 'Not connected'),
            role: T(
              'It lists other sessions that have RPI work, so you can bring one back into view.',
              'Nó liệt kê các phiên khác có công việc RPI, để bạn đưa một phiên trở lại màn hình.'
            ),
            scene: 'canvas-not-connected',
            parts: HVE.legends['canvas-not-connected'],
            doIt: [
              T('Find the session where you moved Lab 1 to Room B.', 'Tìm phiên bạn chuyển Lab 1 sang Room B.'),
              T('Select **Show here**, or use **Ask the agent** and then send the resume prompt above.', 'Chọn **Show here**, hoặc dùng **Ask the agent** rồi gửi prompt tiếp tục ở trên.')
            ],
            fallback: T(
              'Skip the canvas and use the resume prompt above. It reads the state file, the plan and the change log directly.',
              'Bỏ qua canvas và dùng prompt tiếp tục ở trên. Nó đọc trực tiếp tệp trạng thái, kế hoạch và nhật ký thay đổi.'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Use `/clear` whenever the chat history stops helping the next phase. The plan and the change log carry what the next phase needs.',
              vi: 'Hãy dùng `/clear` mỗi khi lịch sử chat không còn giúp ích cho phase tiếp theo. Kế hoạch và nhật ký thay đổi đã chứa những gì phase tiếp theo cần.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'If you find no `*-state.json` file, your client or HVE Core version may store state differently. You can still resume a phase by giving Copilot the saved plan and the change log under `.copilot-tracking/`.',
              vi: 'Nếu bạn không thấy tệp `*-state.json` nào, client hoặc phiên bản HVE Core của bạn có thể lưu trạng thái theo cách khác. Bạn vẫn có thể tiếp tục một phase bằng cách đưa cho Copilot kế hoạch và nhật ký thay đổi đã lưu trong `.copilot-tracking/`.'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot reads the saved files, says which phase is complete and which comes next (none, if Follow-up closed the work), and waits for you.',
              vi: 'Copilot đọc các tệp đã lưu, cho biết phase nào đã xong và phase nào đến tiếp theo (không còn, nếu Follow-up đã đóng việc), rồi chờ bạn.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'Your first full workflow', vi: 'Quy trình đầy đủ đầu tiên của bạn' }, url: U('urlFirstWorkflow') },
              { label: { en: 'RPI overview', vi: 'Tổng quan về RPI' }, url: U('urlRpi') }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Next up: the [specialist skills tour](#skills).',
              vi: 'Tiếp theo: [tham quan các skill chuyên biệt](#skills).'
            }
          },
          {
            type: 'check',
            id: 'full-resume-state-file',
            kind: 'verify',
            label: { en: 'A `*-state.json` file exists under `.copilot-tracking/rpi-sessions/`.', vi: 'Có một tệp `*-state.json` trong `.copilot-tracking/rpi-sessions/`.' }
          },
          {
            type: 'check',
            id: 'full-resume-cleared',
            kind: 'requirement',
            label: { en: 'I cleared the context with `/clear` or started a new chat before resuming.', vi: 'Tôi đã xóa ngữ cảnh bằng `/clear` hoặc bắt đầu một cuộc chat mới trước khi tiếp tục.' }
          },
          {
            type: 'check',
            id: 'full-resume-picked-up',
            kind: 'verify',
            label: { en: 'From the saved files alone, Copilot told me which phase is complete and which comes next, if any.', vi: 'Chỉ dựa vào các tệp đã lưu, Copilot cho tôi biết phase nào đã xong và phase nào đến tiếp theo, nếu có.' }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
