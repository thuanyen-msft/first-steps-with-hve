/* M8: run the full RPI workflow for a second feature, optionally use the RPI Workflow canvas, and resume from saved state. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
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
    facilitator: {
      minutes: 30,
      talkingPoints: [
        {
          en: 'In the earlier modules you ran the phases one at a time. `phase=full` chains Plan, Implement, Review and Follow-up in one resumable run, and `mode=manual` keeps the learner as the gate at every handover.',
          vi: 'Ở các module trước, học viên chạy từng phase một. `phase=full` nối Plan, Implement, Review và Follow-up trong một lượt chạy có thể tiếp tục, còn `mode=manual` giữ học viên làm người duyệt ở mỗi lần chuyển giao.'
        },
        {
          en: 'Pick the size of the tool to match the task: `phase=full` when the task is clear enough to carry through, a single phase such as `phase=plan` or `phase=research` when you only need a plan or evidence, and `/code-review` when you only need a review.',
          vi: 'Chọn công cụ vừa với công việc: `phase=full` khi nhiệm vụ đủ rõ để làm trọn vòng, một phase riêng như `phase=plan` hoặc `phase=research` khi chỉ cần kế hoạch hay bằng chứng, và `/code-review` khi chỉ cần một lượt review.'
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
            en: 'Checked against the HVE canvas guide. The RPI Workflow canvas was also opened in the Copilot app with its sample session, which showed the Not connected page, the phase rail, the Plan, Implement, and Research views, and Review and send. The Review and Follow-up views were not started in the sample, and the CLI and VS Code clients were not run.',
            vi: 'Đối chiếu với hướng dẫn canvas của HVE. Canvas RPI Workflow cũng đã được mở trong ứng dụng Copilot cùng phiên mẫu, hiển thị trang Not connected, thanh phase, các màn hình Plan, Implement, Research và Review and send. Các màn hình Review và Follow-up chưa bắt đầu trong phiên mẫu, và client CLI, VS Code chưa được chạy.'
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
                {
                  type: 'steps',
                  items: [
                    { en: 'Use a session in `hve-quiz` where the `hve-core` plugin is installed.', vi: 'Dùng một phiên trong `hve-quiz` đã cài plugin `hve-core`.' },
                    { en: 'Look at the right side panel of the session. Canvases open there.', vi: 'Nhìn vào bảng bên phải của phiên làm việc. Canvas mở ở đó.' },
                    { en: 'Run the prompt in the next step. When the skill offers the RPI Workflow canvas, it opens in that panel.', vi: 'Chạy prompt ở bước kế tiếp. Khi skill đưa ra canvas RPI Workflow, nó mở trong bảng đó.' }
                  ]
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    { en: 'If Copilot CLI is already running, turn on experimental features with this command.', vi: 'Nếu Copilot CLI đang chạy, hãy bật các tính năng thử nghiệm bằng lệnh này.' }
                  ]
                },
                { type: 'command', label: { en: 'Turn on experimental features in a running session', vi: 'Bật tính năng thử nghiệm trong phiên đang chạy' }, ref: 'cliExperimental' },
                {
                  type: 'text',
                  text: {
                    en: 'Or quit and start Copilot CLI with the flag instead.',
                    vi: 'Hoặc thoát rồi khởi động lại Copilot CLI với cờ này.'
                  }
                },
                { type: 'command', label: { en: 'Start with the experimental flag', vi: 'Khởi động với cờ thử nghiệm' }, value: 'copilot --experimental' }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    { en: 'Open **Settings**, search for `chat.canvases.enabled` and turn it on.', vi: 'Mở **Settings**, tìm `chat.canvases.enabled` và bật nó lên.' },
                    { en: 'Start a new chat session that uses the **Copilot** harness and send a first message.', vi: 'Bắt đầu một phiên chat mới dùng harness **Copilot** và gửi tin nhắn đầu tiên.' }
                  ]
                }
              ]
            }
          },
          {
            type: 'text',
            text: {
              en: 'When the workflow reaches a decision, the canvas shows it beside the plan. To answer it:',
              vi: 'Khi quy trình đến một quyết định, canvas hiển thị nó bên cạnh kế hoạch. Để trả lời:'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Choose an option on the decision card, add a note if you want, and select **Answer**. Use **Your own answer** to write a different reply.', vi: 'Chọn một phương án trên thẻ quyết định, thêm ghi chú nếu muốn, rồi chọn **Answer**. Dùng **Your own answer** để tự viết câu trả lời khác.' },
              { en: 'To change a choice Copilot made on its own, select **Override** on that card.', vi: 'Để thay đổi lựa chọn Copilot tự quyết, chọn **Override** trên thẻ đó.' },
              { en: 'Select **Review and send** to see everything you have not sent yet.', vi: 'Chọn **Review and send** để xem mọi thứ bạn chưa gửi.' },
              { en: 'Choose **Send now** to hand your items to Copilot at its next step, or **Queue** to hold them until its next checkpoint, such as a phase change.', vi: 'Chọn **Send now** để chuyển các mục của bạn cho Copilot ở bước kế tiếp, hoặc **Queue** để giữ chúng đến điểm dừng tiếp theo của Copilot, chẳng hạn khi đổi phase.' },
              { en: 'If Copilot asks the same question in the chat, choose **Answered in the canvas**.', vi: 'Nếu Copilot hỏi cùng câu hỏi đó trong chat, hãy chọn **Answered in the canvas**.' }
            ]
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
              en: 'To try the canvas safely first, ask Copilot to open the RPI Workflow canvas and choose **Show the sample session**. It is a made-up session with every phase filled in.',
              vi: 'Để thử canvas một cách an toàn trước, hãy nhờ Copilot mở canvas RPI Workflow và chọn **Show the sample session**. Đó là một phiên giả lập có đủ mọi phase.'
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
        id: 'full-run-phase-full',
        title: { en: 'Run phase=full for Best score', vi: 'Chạy phase=full cho Best score' },
        why: {
          en: 'One prompt starts the whole loop, and `mode=manual` keeps you in control of each handover.',
          vi: 'Một prompt khởi động cả vòng lặp, còn `mode=manual` giúp bạn kiểm soát từng lần chuyển giao.'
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
              { en: 'Answer each open decision in the chat. If the canvas is on, answer in the canvas instead, as in the optional step above.', vi: 'Trả lời từng quyết định còn mở ngay trong chat. Nếu canvas đang bật, hãy trả lời trong canvas như ở bước tùy chọn phía trên.' },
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
