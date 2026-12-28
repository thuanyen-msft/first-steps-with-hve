/* M8: run the full RPI workflow for a second feature, optionally use the RPI Workflow canvas, and resume from saved state. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var H = HVE.refs.canvasHosts;
  var Q = HVE.spec.quiz;
  var B = Q.bestScore;

  // One verify check per Best score requirement, so the learner ticks what they saw with their own eyes.
  var acceptChecks = B.requirements.map(function (item, i) {
    return { type: 'check', id: 'full-accept-' + (i + 1), kind: 'verify', label: item };
  });

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'full',
    group: 'hero',
    title: { en: 'Full workflow and the RPI Workflow canvas', vi: 'Quy trình đầy đủ và canvas RPI Workflow' },
    summary: {
      en: 'Run the whole RPI loop in one resumable session for a second feature, optionally use the RPI Workflow canvas, and learn to resume from saved state.',
      vi: 'Chạy trọn vòng RPI trong một phiên có thể tiếp tục cho tính năng thứ hai, tùy chọn dùng canvas RPI Workflow, và học cách tiếp tục từ trạng thái đã lưu.'
    },
    goal: T(
      'Add the Best score feature with one resumable phase=full run, then resume it from saved files. The canvas is optional.',
      'Thêm tính năng Best score bằng một lượt phase=full có thể tiếp tục, rồi tiếp tục nó từ các tệp đã lưu. Canvas là tùy chọn.'
    ),
    produces: [
      T('Best score added to HVE Quiz and committed', 'Best score được thêm vào HVE Quiz và đã commit'),
      T('A *-state.json file, a plan and a changes log', 'Một tệp *-state.json, một kế hoạch và một changes log'),
      T('A resumed session picked up from saved state', 'Một phiên được tiếp tục từ trạng thái đã lưu')
    ],
    needs: [
      T('Modules 6 and 7 done: HVE Quiz committed', 'Đã xong module 6 và 7: HVE Quiz đã commit'),
      T('Optional: a client that offers canvases', 'Tùy chọn: client có hỗ trợ canvas')
    ],
    done: [
      T('Best score works and git status is clean', 'Best score chạy được và git status sạch'),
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
          en: 'Checkpoint: ask the room which they would choose on a real task, **Plan with me** or **Handle it end to end**, and what would make them switch.',
          vi: 'Điểm kiểm tra: hỏi cả lớp trong một nhiệm vụ thật họ sẽ chọn **Plan with me** hay **Handle it end to end**, và điều gì khiến họ đổi ý.'
        },
        {
          en: 'Checkpoint: ask the room who got a decision question, whether they answered it in chat or in the canvas, and why they chose that answer.',
          vi: 'Điểm kiểm tra: hỏi cả lớp ai nhận được câu hỏi quyết định, họ trả lời trong chat hay trong canvas, và vì sao chọn câu trả lời đó.'
        },
        {
          en: 'Checkpoint: ask the room to show the path of their `*-state.json` file and say what they would hand a colleague so the colleague could resume the Best score work.',
          vi: 'Điểm kiểm tra: yêu cầu cả lớp chỉ ra đường dẫn tệp `*-state.json` của mình và nói họ sẽ đưa gì cho đồng nghiệp để người đó tiếp tục phần việc Best score.'
        }
      ]
    },
    steps: [
      {
        id: 'full-set-the-scene',
        title: { en: 'Know what phase=full adds', vi: 'Hiểu phase=full bổ sung điều gì' },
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
                { en: '**Plan with me**', vi: '**Plan with me**' },
                { en: 'Without `mode=manual`, choose this to stop before implementation, read the plan and decide.', vi: 'Khi không dùng `mode=manual`, chọn mục này để dừng trước bước triển khai, đọc kế hoạch rồi mới quyết định.' }
              ],
              [
                { en: '**Handle it end to end**', vi: '**Handle it end to end**' },
                { en: 'Carries on through implementation and review. Use it only for a task you trust.', vi: 'Tiếp tục qua triển khai và review. Chỉ dùng cho nhiệm vụ bạn tin tưởng.' }
              ]
            ]
          },
          {
            type: 'text',
            text: {
              en: 'In this module you add a second feature to HVE Quiz: **Best score**. You use `mode=manual`, so you approve each handover yourself.',
              vi: 'Trong module này bạn thêm tính năng thứ hai cho HVE Quiz: **Best score**. Bạn dùng `mode=manual`, nên tự duyệt từng lần chuyển giao.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'First, check the practice folder. Open `hve-quiz` in your client and run these two commands in a terminal there.',
              vi: 'Trước tiên, hãy kiểm tra thư mục thực hành. Mở `hve-quiz` trong client của bạn và chạy hai lệnh này trong terminal tại đó.'
            }
          },
          { type: 'command', label: { en: 'See what is uncommitted', vi: 'Xem những gì chưa commit' }, ref: 'gitStatus' },
          { type: 'command', label: { en: 'See your commits', vi: 'Xem các commit của bạn' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If `git status` lists changes from [Implement](#implement) or [Review](#review), commit them or set them aside now. A clean start lets you see exactly what Best score changes.',
              vi: 'Nếu `git status` liệt kê các thay đổi từ [Implement](#implement) hoặc [Review](#review), hãy commit hoặc cất chúng đi ngay bây giờ. Bắt đầu từ trạng thái sạch giúp bạn thấy chính xác Best score thay đổi những gì.'
            }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-clean-tree',
            kind: 'requirement',
            label: { en: 'I ran `git status` in `hve-quiz` and nothing from earlier modules is left uncommitted.', vi: 'Tôi đã chạy `git status` trong `hve-quiz` và không còn thay đổi nào từ các module trước chưa được commit.' }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-first-commit',
            kind: 'verify',
            label: { en: '`git log --oneline` lists my `feat: add HVE Quiz` commit.', vi: '`git log --oneline` liệt kê commit `feat: add HVE Quiz` của tôi.' }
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
          verified: '2026-12-28'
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
                    { en: 'Use a session in `hve-quiz` where the `hve-core` plugin is installed.', vi: 'Dùng một phiên trong `hve-quiz` đã cài plugin `hve-core`.' },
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
              en: 'When the workflow reaches a decision, the canvas shows it beside the plan. You can answer it there or in chat: see [Choose Plan with me and answer a decision](#full-answer-decision). To set optional phases or how each phase runs, see [Workflow preferences](#full-canvas-preferences).',
              vi: 'Khi quy trình đến một quyết định, canvas hiển thị nó bên cạnh kế hoạch. Bạn có thể trả lời ở đó hoặc trong chat: xem [Chọn Plan with me và trả lời một quyết định](#full-answer-decision). Để đặt các phase tùy chọn hoặc cách mỗi phase chạy, xem [Workflow preferences](#full-canvas-preferences).'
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
            parts: [
              {
                n: 1,
                label: { en: 'Header and phase rail', vi: 'Header và thanh phase' },
                text: {
                  en: 'The task and its session, a badge with its handle (such as `R4P2`), the phases **Plan**, **Implement**, **Review**, and **Follow-up**, and the **Review and send** button.',
                  vi: 'Tác vụ và phiên của nó, một badge kèm mã định danh (chẳng hạn `R4P2`), các phase **Plan**, **Implement**, **Review**, **Follow-up** và nút **Review and send**.'
                }
              },
              {
                n: 2,
                label: { en: 'Navigator', vi: 'Navigator' },
                text: {
                  en: 'Outlines the phase you are reading. It starts minimized: select the top-left panel toggle, or press `b` or `/`, to open it.',
                  vi: 'Phác thảo phase bạn đang đọc. Nó bắt đầu ở dạng thu nhỏ: chọn nút bảng ở góc trên bên trái, hoặc nhấn `b` hay `/`, để mở nó.'
                }
              },
              {
                n: 3,
                label: { en: 'Document', vi: 'Document' },
                text: {
                  en: 'The phase\'s file shown as rows. IDs such as `D1` or `F2` are links, and hovering a row offers **Comment** and **Suggest an edit**.',
                  vi: 'Tệp của phase được hiển thị thành các dòng. Các ID như `D1` hay `F2` là liên kết, và khi rê chuột vào một dòng sẽ có **Comment** và **Suggest an edit**.'
                }
              },
              {
                n: 4,
                label: { en: 'Steering panel', vi: 'Steering panel' },
                text: {
                  en: 'Holds **Needs your input**, **Recorded decisions**, **Your feedback**, and **Add input**. Your answers wait here until you send them.',
                  vi: 'Chứa **Needs your input**, **Recorded decisions**, **Your feedback** và **Add input**. Các câu trả lời của bạn chờ ở đây cho đến khi bạn gửi.'
                }
              }
            ],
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
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Workflow preferences is a collapsible drawer above **Steer** in the steering panel of the RPI Workflow canvas. You do not need it for Best score: the default phases are enough.',
              'Workflow preferences là một ngăn có thể thu gọn nằm phía trên **Steer** trong bảng steering của canvas RPI Workflow. Bạn không cần nó cho Best score: các phase mặc định là đủ.'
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
              'Selecting **Request**, **Enable**, **Skip**, or **Disable** only queues a pending change, shown as `Pending: Request` (or `Pending: Disable`, `Pending: Skip`) with an **Undo** button. It raises the **Review and send** count. Nothing reaches Copilot until you send it, as in [Choose Plan with me and answer a decision](#full-answer-decision).',
              'Chọn **Request**, **Enable**, **Skip** hoặc **Disable** chỉ xếp một thay đổi vào hàng chờ, hiển thị là `Pending: Request` (hoặc `Pending: Disable`, `Pending: Skip`) kèm nút **Undo**. Nó làm tăng số trên **Review and send**. Không có gì đến được Copilot cho đến khi bạn gửi, như ở [Chọn Plan with me và trả lời một quyết định](#full-answer-decision).'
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
            parts: [
              {
                n: 1,
                label: T('Phase picker', 'Bộ chọn phase'),
                text: T(
                  'The core phases **Plan**, **Implement**, **Review**, **Follow-up** and the optional phases **Challenge**, **Critique**, **Refine**, **Research**. The ringed one is the phase you are editing.',
                  'Các phase cốt lõi **Plan**, **Implement**, **Review**, **Follow-up** và các phase tùy chọn **Challenge**, **Critique**, **Refine**, **Research**. Phase có viền nổi bật là phase bạn đang chỉnh.'
                )
              },
              {
                n: 2,
                label: T('Settings for the phase', 'Cài đặt của phase'),
                text: T(
                  'For an optional phase, a button such as **Request Challenge**. It queues a `Pending: Request` change with **Undo**.',
                  'Với một phase tùy chọn, có một nút như **Request Challenge**. Nó xếp vào hàng chờ một thay đổi `Pending: Request` kèm **Undo**.'
                )
              },
              {
                n: 3,
                label: T('Execution and subagents', 'Nơi chạy và subagent'),
                text: T(
                  '**Execution** is **This session**, **New session**, or **Coordinator**. **Subagents** is **Auto subagents**, **Always subagents**, or **No subagents**. **Model (optional)** and a button such as **Queue Plan preference** finish the setting.',
                  '**Execution** là **This session**, **New session** hoặc **Coordinator**. **Subagents** là **Auto subagents**, **Always subagents** hoặc **No subagents**. **Model (optional)** và một nút như **Queue Plan preference** hoàn tất cài đặt.'
                )
              },
              {
                n: 4,
                label: T('Make it permanent', 'Lưu lâu dài'),
                text: T(
                  '**Save to AGENTS.md** and **Save to RPI skill** queue a request to write your preferences down. Without them, a change covers only this session.',
                  '**Save to AGENTS.md** và **Save to RPI skill** xếp vào hàng chờ một yêu cầu ghi lại các tùy chọn của bạn. Nếu không dùng, một thay đổi chỉ áp dụng cho phiên này.'
                )
              }
            ],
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
        title: { en: 'Run phase=full for Best score', vi: 'Chạy phase=full cho Best score' },
        why: {
          en: 'One prompt starts the whole loop, and `mode=manual` keeps you in control of each handover.',
          vi: 'Một prompt khởi động cả vòng lặp, còn `mode=manual` giúp bạn kiểm soát từng lần chuyển giao.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide: `phase=full` opens the canvas once per conversation when the client offers canvases. The header with Live or Follow agent and the phase rail were seen in the Copilot app\'s sample session. A real `phase=full` run was not followed end to end, and the CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE: `phase=full` mở canvas một lần cho mỗi cuộc hội thoại khi client hỗ trợ canvas. Header có Live hoặc Follow agent và thanh phase đã được xem trong phiên mẫu của ứng dụng Copilot. Một lượt `phase=full` thật chưa được theo dõi từ đầu đến cuối, và client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Open your `hve-quiz` folder in your client and start a new chat.', vi: 'Mở thư mục `hve-quiz` trong client của bạn và bắt đầu một cuộc chat mới.' },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Full workflow prompt', vi: 'Prompt quy trình đầy đủ' },
            text: {
              en: '{{skill:rpi}} phase=full mode=manual ' + B.summary.en + ' HVE Quiz is already in this folder. Keep everything it does today working.\n\nAcceptance checklist:\n' + B.acceptance.en + '\n\nStop at each phase transition and wait for my approval.',
              vi: '{{skill:rpi}} phase=full mode=manual ' + B.summary.vi + ' HVE Quiz đã có sẵn trong thư mục này. Giữ nguyên mọi chức năng hiện có của nó.\n\nDanh sách nghiệm thu:\n' + B.acceptance.vi + '\n\nDừng lại ở mỗi lần chuyển phase và chờ tôi duyệt.'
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
            parts: [
              {
                n: 1,
                label: T('Phase rail and Live', 'Thanh phase và Live'),
                text: T(
                  'While **Live** shows, the rail follows the phase the agent is in. If you pick another phase, go back, or type, it stops following: press **Follow agent** or `f` to catch up.',
                  'Khi **Live** đang hiển thị, thanh phase theo phase mà agent đang làm. Nếu bạn chọn phase khác, quay lại hoặc gõ, nó ngừng theo dõi: nhấn **Follow agent** hoặc `f` để bắt kịp.'
                )
              },
              {
                n: 2,
                label: T('Outline', 'Outline'),
                text: T(
                  'The sections of the plan you are reading. Use it to jump around while the agent works. Press `b` if it is hidden.',
                  'Các mục của kế hoạch bạn đang đọc. Dùng nó để nhảy tới mục cần xem trong lúc agent làm việc. Nhấn `b` nếu nó đang ẩn.'
                )
              },
              {
                n: 3,
                label: T('Document', 'Document'),
                text: T(
                  'The plan Copilot wrote under `.copilot-tracking/plans/`, shown as rows. IDs such as `D1` and `P01` are links.',
                  'Kế hoạch Copilot ghi trong `.copilot-tracking/plans/`, hiển thị thành các dòng. Các ID như `D1` và `P01` là liên kết.'
                )
              },
              {
                n: 4,
                label: T('Steer panel', 'Steer panel'),
                text: T(
                  '**Needs your input** lists the decisions waiting for you. You answer them in the next step.',
                  '**Needs your input** liệt kê các quyết định đang chờ bạn. Bạn trả lời chúng ở bước kế tiếp.'
                )
              }
            ],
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
              en: 'Copilot starts in the Plan phase and writes a plan under `.copilot-tracking/plans/`. It may ask how to proceed: choose **Plan with me**. With `mode=manual` it already stops at each transition, so you may not see that question. If the canvas is on, it opens beside the chat.',
              vi: 'Copilot bắt đầu ở phase Plan và ghi một kế hoạch vào `.copilot-tracking/plans/`. Nó có thể hỏi cách tiếp tục: hãy chọn **Plan with me**. Với `mode=manual`, nó đã tự dừng ở mỗi lần chuyển phase, nên bạn có thể không thấy câu hỏi đó. Nếu canvas đang bật, nó mở bên cạnh khung chat.'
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
            label: { en: 'I sent the `phase=full mode=manual` prompt in a new chat in `hve-quiz`.', vi: 'Tôi đã gửi prompt `phase=full mode=manual` trong một cuộc chat mới ở `hve-quiz`.' }
          },
          {
            type: 'check',
            id: 'full-run-phase-full-plan',
            kind: 'verify',
            label: { en: 'A new plan for Best score exists under `.copilot-tracking/plans/`.', vi: 'Có một kế hoạch mới cho Best score trong `.copilot-tracking/plans/`.' }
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
        title: { en: 'Choose Plan with me and answer a decision', vi: 'Chọn Plan with me và trả lời một quyết định' },
        why: {
          en: 'Decisions are where your judgment shapes the plan, before any code exists.',
          vi: 'Quyết định là nơi phán đoán của bạn định hình kế hoạch, trước khi có bất kỳ dòng code nào.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. Decision cards (Answer, Override, Correct this) and the Review and send dialog (Send now, Queue, Discard all) were seen in the Copilot app\'s sample session. The item stages and the read-back come from the guide: no real answer was sent and followed to a read-back. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Thẻ quyết định (Answer, Override, Correct this) và hộp thoại Review and send (Send now, Queue, Discard all) đã được xem trong phiên mẫu của ứng dụng Copilot. Các giai đoạn của mục và phần read-back lấy từ hướng dẫn: chưa gửi câu trả lời thật để theo dõi đến lúc read-back. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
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
              { en: 'If Copilot asks how to proceed, choose **Plan with me**, so it stops before implementation.', vi: 'Nếu Copilot hỏi cách tiếp tục, hãy chọn **Plan with me** để nó dừng trước bước triển khai.' },
              { en: 'Open the plan file under `.copilot-tracking/plans/` and find the planning decisions.', vi: 'Mở tệp kế hoạch trong `.copilot-tracking/plans/` và tìm các quyết định lập kế hoạch.' },
              { en: 'Answer each open decision, in the chat or, if the canvas is on, in the canvas as shown below.', vi: 'Trả lời từng quyết định còn mở, trong chat hoặc, nếu canvas đang bật, trong canvas như hướng dẫn bên dưới.' },
              { en: 'Check that the plan has tasks for all four Best score requirements. If one is missing, tell Copilot.', vi: 'Kiểm tra kế hoạch có các tác vụ cho cả bốn yêu cầu của Best score. Nếu thiếu, hãy báo cho Copilot.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Reply to a decision (adapt it)', vi: 'Trả lời một quyết định (hãy điều chỉnh)' },
            text: {
              en: 'For the open decisions, go with the simplest option that satisfies the acceptance checklist. Keep the change small: only index.html, styles.css, and app.js. Then update the plan and wait for my approval.',
              vi: 'Với các quyết định còn mở, hãy chọn phương án đơn giản nhất mà vẫn đáp ứng danh sách nghiệm thu. Giữ thay đổi nhỏ: chỉ sửa index.html, styles.css và app.js. Sau đó cập nhật kế hoạch và chờ tôi duyệt.'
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
            parts: [
              {
                n: 1,
                label: T('Options', 'Các phương án'),
                text: T(
                  'The choices for the decision. One is marked **Recommended**, and the last is **Your own answer**.',
                  'Các lựa chọn cho quyết định. Một phương án được đánh dấu **Recommended**, và phương án cuối là **Your own answer**.'
                )
              },
              {
                n: 2,
                label: T('Your own answer', 'Câu trả lời của bạn'),
                text: T(
                  'A box for your own reply or a note. Say why if you pick something other than the recommended option.',
                  'Một ô để viết câu trả lời riêng hoặc ghi chú. Hãy nói lý do nếu bạn chọn phương án khác với phương án được đề xuất.'
                )
              },
              {
                n: 3,
                label: T('Answer', 'Answer'),
                text: T(
                  'Puts your answer under **Your feedback**. It is not sent to Copilot yet.',
                  'Đưa câu trả lời của bạn vào **Your feedback**. Nó chưa được gửi cho Copilot.'
                )
              },
              {
                n: 4,
                label: T('Override', 'Override'),
                text: T(
                  'On a decision Copilot made on its own, **Override** lets you replace its choice.',
                  'Với một quyết định Copilot tự đưa ra, **Override** cho phép bạn thay lựa chọn của nó.'
                )
              }
            ],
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
              en: 'A plan whose tasks (`Pxx-Txx`) cover saving the best score, showing it on both screens, the blocked-storage case, and the reset button. Copilot waits for your approval. If there were no open decisions, read the plan and move on.',
              vi: 'Một kế hoạch có các tác vụ (`Pxx-Txx`) bao phủ việc lưu điểm cao nhất, hiển thị ở cả hai màn hình, trường hợp bộ nhớ bị chặn và nút đặt lại. Copilot chờ bạn duyệt. Nếu không có quyết định nào đang mở, hãy đọc kế hoạch rồi đi tiếp.'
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
            label: { en: 'The plan has tasks that cover all four Best score requirements.', vi: 'Kế hoạch có các tác vụ bao phủ cả bốn yêu cầu của Best score.' }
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
            'Checked against the HVE canvas guide. The Task board, the filters and the Change map were seen in the Copilot app\'s sample session. Following your own live Implement run was not tried, and the CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Bảng Task board, các bộ lọc và Change map đã được xem trong phiên mẫu của ứng dụng Copilot. Việc theo dõi một lượt Implement thật của chính bạn chưa được thử, và client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Tell Copilot to go on with implementation. Paste the prompt below.', vi: 'Bảo Copilot tiếp tục sang bước triển khai. Dán prompt bên dưới.' },
              { en: 'Read each tool-approval prompt before you accept it.', vi: 'Đọc từng yêu cầu cấp quyền công cụ trước khi bạn đồng ý.' },
              { en: 'When Copilot stops, open the change log under `.copilot-tracking/changes/` and read what it changed.', vi: 'Khi Copilot dừng, mở nhật ký thay đổi trong `.copilot-tracking/changes/` và đọc những gì nó đã thay đổi.' },
              { en: 'Open `index.html` in your browser from the file system and play a round of the quiz.', vi: 'Mở `index.html` trong trình duyệt trực tiếp từ hệ thống tệp và chơi thử một lượt quiz.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Approve implementation', vi: 'Duyệt triển khai' },
            text: {
              en: 'Approved. Continue with implementation of the Best score plan. Tick the plan checkboxes as you go and write the change log. Stop when implementation is done; do not start the review yet.',
              vi: 'Đã duyệt. Tiếp tục triển khai kế hoạch Best score. Đánh dấu các ô kiểm trong kế hoạch khi làm và ghi nhật ký thay đổi. Dừng lại khi triển khai xong; chưa bắt đầu review.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Allow edits only inside `hve-quiz`. If Copilot asks to touch files elsewhere or to run a command you do not recognize, decline and ask why.',
              vi: 'Chỉ cho phép sửa tệp bên trong `hve-quiz`. Nếu Copilot xin phép đụng vào tệp ở nơi khác hoặc chạy một lệnh bạn không nhận ra, hãy từ chối và hỏi lý do.'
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
            parts: [
              {
                n: 1,
                label: T('Task board', 'Task board'),
                text: T(
                  'Shows the next task ready to start, the task Copilot is on with its latest activity, and the task finished last: **Backlog**, **In progress** and **Done**.',
                  'Hiển thị tác vụ kế tiếp sẵn sàng bắt đầu, tác vụ Copilot đang làm cùng hoạt động mới nhất, và tác vụ vừa xong gần nhất: **Backlog**, **In progress** và **Done**.'
                )
              },
              {
                n: 2,
                label: T('Filters', 'Bộ lọc'),
                text: T(
                  'Above **Phases and tasks**, the list shows **In progress** by default. Switch to **Backlog**, **Done** or **All**.',
                  'Phía trên **Phases and tasks**, danh sách mặc định hiển thị **In progress**. Có thể chuyển sang **Backlog**, **Done** hoặc **All**.'
                )
              },
              {
                n: 3,
                label: T('Changes of a task', 'Thay đổi của một tác vụ'),
                text: T(
                  'Open a task such as `P01-T02` to see the files it changed.',
                  'Mở một tác vụ như `P01-T02` để xem các tệp mà nó đã thay đổi.'
                )
              },
              {
                n: 4,
                label: T('Change map', 'Change map'),
                text: T(
                  'Marks each part of the plan **Done**, **In progress** or **Still needed**. The change log is still the record you check yourself.',
                  'Đánh dấu từng phần của kế hoạch là **Done**, **In progress** hoặc **Still needed**. Nhật ký thay đổi vẫn là bản ghi bạn tự kiểm tra.'
                )
              }
            ],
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
              en: 'Blocked storage is hard to try in a browser. If you cannot block it, ask Copilot to show where `app.js` reads and writes the best score and what happens when that fails, then read the code.',
              vi: 'Bộ nhớ bị chặn khó thử trong trình duyệt. Nếu bạn không chặn được, hãy nhờ Copilot chỉ ra chỗ `app.js` đọc và ghi điểm cao nhất cùng điều gì xảy ra khi thao tác đó thất bại, rồi đọc code.'
            }
          },
          {
            type: 'check',
            id: 'full-implement-changes-log',
            kind: 'verify',
            label: { en: 'A change log for Best score exists under `.copilot-tracking/changes/`.', vi: 'Có một nhật ký thay đổi cho Best score trong `.copilot-tracking/changes/`.' }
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
            'Checked against the HVE canvas guide. The Review view, with its findings and decision cards, and the ranked Follow-up list were seen in the Copilot app\'s sample session. Your own review and follow-up were not followed in the canvas, and the CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. View Review, với các phát hiện và thẻ quyết định, cùng danh sách Follow-up đã xếp hạng đã được xem trong phiên mẫu của ứng dụng Copilot. Review và follow-up của chính bạn chưa được theo dõi trong canvas, và client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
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
              en: 'Approved. Continue to phase=review for the Best score change, in a fresh context. Write the review log, list the findings with their severity, and stop when the review is done.',
              vi: 'Đã duyệt. Tiếp tục sang phase=review cho thay đổi Best score, trong ngữ cảnh mới. Ghi nhật ký review, liệt kê các phát hiện kèm mức độ nghiêm trọng, và dừng lại khi review xong.'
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
              en: 'Follow-up: I accept the findings that break a Best score requirement. Plan and fix those. Defer the rest and list them as follow-up items. If no finding needs a fix, close out and summarize the outcome.',
              vi: 'Follow-up: tôi chấp nhận các phát hiện làm hỏng một yêu cầu của Best score. Hãy lập kế hoạch và sửa chúng. Hoãn phần còn lại và liệt kê chúng thành các mục theo dõi. Nếu không có phát hiện nào cần sửa, hãy đóng lại và tóm tắt kết quả.'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'The review starts from a fresh context by default, so it judges the result and not the author reasoning. The review log keeps execution status (`Complete`, `Partial`, `Blocked`) apart from the outcome.',
              vi: 'Review bắt đầu từ ngữ cảnh mới theo mặc định, nên nó đánh giá kết quả chứ không đánh giá lập luận của tác giả. Nhật ký review tách trạng thái thực thi (`Complete`, `Partial`, `Blocked`) khỏi kết quả đánh giá.'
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
            parts: [
              {
                n: 1,
                label: T('Assessment', 'Assessment'),
                text: T(
                  'A badge shows where the review ran (**Fresh subagent**, **Fresh session** or **Inline**), with counts by severity.',
                  'Một huy hiệu cho biết review chạy ở đâu (**Fresh subagent**, **Fresh session** hoặc **Inline**), kèm số lượng theo mức độ nghiêm trọng.'
                )
              },
              {
                n: 2,
                label: T('A finding', 'Một phát hiện'),
                text: T(
                  'An `RV-xxx` finding shows **Expected** and **Observed** side by side. Read both before you decide.',
                  'Một phát hiện `RV-xxx` hiển thị **Expected** và **Observed** cạnh nhau. Hãy đọc cả hai trước khi quyết định.'
                )
              },
              {
                n: 3,
                label: T('Decision card', 'Thẻ quyết định'),
                text: T(
                  'The card beside it (`RD-xxx`) says what the agent decided and where the work goes next, for example into Implement.',
                  'Thẻ bên cạnh (`RD-xxx`) cho biết agent đã quyết định gì và công việc sẽ đi đâu tiếp, ví dụ vào Implement.'
                )
              },
              {
                n: 4,
                label: T('Question this decision', 'Question this decision'),
                text: T(
                  '**Question this decision** starts a comment about that finding. It waits in **Review and send** until you send it.',
                  '**Question this decision** bắt đầu một bình luận về phát hiện đó. Nó chờ trong **Review and send** cho đến khi bạn gửi.'
                )
              }
            ],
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
            parts: [
              {
                n: 1,
                label: T('Required items', 'Mục bắt buộc'),
                text: T(
                  'Ranked first. Required items keep the session open, such as the fix for `RV-001`.',
                  'Được xếp đầu. Các mục bắt buộc giữ phiên mở, ví dụ bản sửa cho `RV-001`.'
                )
              },
              {
                n: 2,
                label: T('Optional items', 'Mục tùy chọn'),
                text: T(
                  'Optional items never block the session, so you can leave them.',
                  'Các mục tùy chọn không bao giờ chặn phiên, nên bạn có thể để lại.'
                )
              },
              {
                n: 3,
                label: T('Select as next loop, Skip', 'Select as next loop, Skip'),
                text: T(
                  'Each adds a request for Copilot. It waits in **Review and send** with your other input, so nothing is sent yet.',
                  'Mỗi lựa chọn thêm một yêu cầu cho Copilot. Yêu cầu chờ trong **Review and send** cùng các đầu vào khác của bạn, nên chưa có gì được gửi.'
                )
              },
              {
                n: 4,
                label: T('Loops in this session', 'Loops in this session'),
                text: T(
                  'Lists each loop the conversation worked on, parent first.',
                  'Liệt kê từng vòng lặp mà cuộc hội thoại đã làm, vòng cha đứng trước.'
                )
              }
            ],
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
            scene: 'review-findings',
            text: {
              en: 'A review log with findings such as `RV-001`, each with a severity, and an overall outcome. Your findings will differ from the picture. A review with no findings is also a valid result.',
              vi: 'Một nhật ký review có các phát hiện như `RV-001`, mỗi phát hiện kèm mức độ nghiêm trọng, và một kết quả chung. Phát hiện của bạn sẽ khác với hình minh họa. Một lượt review không có phát hiện nào cũng là kết quả hợp lệ.'
            }
          },
          {
            type: 'check',
            id: 'full-review-follow-up-log',
            kind: 'verify',
            label: { en: 'A review log for Best score exists under `.copilot-tracking/reviews/logs/`.', vi: 'Có một nhật ký review cho Best score trong `.copilot-tracking/reviews/logs/`.' }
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
        title: { en: 'Commit Best score', vi: 'Commit tính năng Best score' },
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
          { type: 'command', label: { en: 'Commit', vi: 'Commit' }, value: 'git commit -m "feat: add best score"' },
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
              en: '`git log --oneline` lists `feat: add best score` on top of `feat: add HVE Quiz`, and maybe a fix commit from the review module in between. Your hashes will differ.',
              vi: '`git log --oneline` liệt kê `feat: add best score` nằm trên `feat: add HVE Quiz`, và có thể có thêm một commit sửa lỗi từ module review ở giữa. Mã hash của bạn sẽ khác.'
            }
          },
          {
            type: 'check',
            id: 'full-commit-made',
            kind: 'requirement',
            label: { en: 'I committed the Best score work with a Conventional Commits message.', vi: 'Tôi đã commit phần việc Best score với thông điệp theo Conventional Commits.' }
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
            'Checked against the HVE canvas guide. The Not connected page and its Show here and Open in new panel buttons were seen in the Copilot app\'s sample session. A real resume with the canvas was not run, and the CLI and VS Code clients were not run. The resume prompt works in plain chat.',
            'Đối chiếu với hướng dẫn canvas của HVE. Trang Not connected cùng các nút Show here và Open in new panel đã được xem trong phiên mẫu của ứng dụng Copilot. Chưa chạy một lần tiếp tục thật với canvas, và client CLI và VS Code chưa được chạy. Prompt tiếp tục hoạt động trong chat thông thường.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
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
              en: '{{skill:rpi}} phase=full mode=manual Resume the Best score work on HVE Quiz from the saved state file, plan and change log under .copilot-tracking/. If more than one session was saved, ask me which one before you continue. Tell me which phase is complete and which one comes next, then wait for my approval. Do not edit any files yet.',
              vi: '{{skill:rpi}} phase=full mode=manual Tiếp tục phần việc Best score của HVE Quiz từ tệp trạng thái, kế hoạch và nhật ký thay đổi đã lưu trong .copilot-tracking/. Nếu có nhiều hơn một phiên được lưu, hãy hỏi tôi chọn phiên nào trước khi tiếp tục. Cho tôi biết phase nào đã xong và phase nào đến tiếp theo, rồi chờ tôi duyệt. Chưa sửa tệp nào.'
            }
          },
          {
            type: 'text',
            text: T(
              'A canvas opened from the canvas list does not know your session yet, so it shows a **Not connected** page instead of a plan. That page also helps you find an earlier session. Resuming by chat, as above, always works without the canvas.',
              'Một canvas mở từ danh sách canvas chưa biết phiên của bạn, nên nó hiển thị trang **Not connected** thay vì kế hoạch. Trang này cũng giúp bạn tìm lại một phiên trước đó. Tiếp tục bằng chat, như ở trên, luôn dùng được mà không cần canvas.'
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
            parts: [
              {
                n: 1,
                label: T('Other sessions with RPI work', 'Other sessions with RPI work'),
                text: T(
                  'Each row shows the repository, branch and task. **Show here** binds this canvas to that session and keeps following it. **Open in new panel** opens it beside this one. Only local sessions are listed.',
                  'Mỗi dòng hiển thị repository, branch và tác vụ. **Show here** gắn canvas này với phiên đó và tiếp tục theo dõi nó. **Open in new panel** mở nó bên cạnh canvas này. Chỉ các phiên cục bộ được liệt kê.'
                )
              },
              {
                n: 2,
                label: T('Ask the agent', 'Ask the agent'),
                text: T(
                  'Sends a one-line request naming this canvas to the chat. The page changes as soon as the session connects it.',
                  'Gửi vào chat một yêu cầu một dòng nêu tên canvas này. Trang thay đổi ngay khi phiên kết nối nó.'
                )
              },
              {
                n: 3,
                label: T('Copy request', 'Copy request'),
                text: T(
                  'Copies the same request so you can paste it into any chat yourself.',
                  'Sao chép cùng yêu cầu đó để bạn tự dán vào bất kỳ cuộc chat nào.'
                )
              },
              {
                n: 4,
                label: T('Show the sample session', 'Show the sample session'),
                text: T(
                  'Opens a made-up session with every phase filled in, a safe place to look around.',
                  'Mở một phiên giả lập với mọi phase đã có dữ liệu, một nơi an toàn để xem thử.'
                )
              }
            ],
            doIt: [
              T('Look for your earlier Best score session in the list.', 'Tìm phiên Best score trước đó của bạn trong danh sách.'),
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
              en: 'Copilot reads the saved files, says which phase is complete and which comes next, and waits for you.',
              vi: 'Copilot đọc các tệp đã lưu, cho biết phase nào đã xong và phase nào đến tiếp theo, rồi chờ bạn.'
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
            label: { en: 'From the saved files alone, Copilot told me which phase is complete and which comes next.', vi: 'Chỉ dựa vào các tệp đã lưu, Copilot cho tôi biết phase nào đã xong và phase nào đến tiếp theo.' }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
