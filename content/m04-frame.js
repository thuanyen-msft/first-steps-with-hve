/* M4 Frame the idea: sharpen the HVE Quiz idea with Challenge and optional Research before planning. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var Q = HVE.spec.quiz;                                        // the one mini-app specification
  var H = HVE.refs.canvasHosts;                                 // how each client opens canvases
  var T = function (en, vi) { return { en: en, vi: vi }; };
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'frame',
    group: 'core',
    title: { en: 'Frame the idea', vi: 'Làm rõ ý tưởng' },
    summary: {
      en: 'Sharpen the HVE Quiz idea with Challenge, and optionally Research, before you plan.',
      vi: 'Làm ý tưởng HVE Quiz sắc nét hơn bằng Challenge, và tùy chọn Research, trước khi lập kế hoạch.'
    },
    goal: T(
      'Sharpen the HVE Quiz idea with a Challenge phase, and optionally Research, without writing any source code.',
      'Làm ý tưởng HVE Quiz sắc nét hơn bằng phase Challenge, và tùy chọn Research, mà không viết mã nguồn nào.'
    ),
    produces: [
      T('A Challenge file in .copilot-tracking/challenges/', 'Một tệp Challenge trong .copilot-tracking/challenges/'),
      T('Optional: a research file in .copilot-tracking/research/', 'Tùy chọn: một tệp research trong .copilot-tracking/research/')
    ],
    needs: [
      T('Module 3 done: hve-quiz is open in a session', 'Đã xong module 3: hve-quiz đang mở trong một phiên'),
      T('A new chat for this phase', 'Một cuộc chat mới cho phase này')
    ],
    done: [
      T('You answered a Challenge question in your own words', 'Bạn đã trả lời một câu hỏi Challenge bằng lời của mình'),
      T('No source files were created yet', 'Chưa có tệp mã nguồn nào được tạo')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        {
          en: 'Framing is cheap. Challenge and Research are optional RPI phases that read, think, and write notes, so a vague idea gets sharper before Plan turns it into tasks.',
          vi: 'Làm rõ ý tưởng rất rẻ. Challenge và Research là các phase RPI tùy chọn chỉ đọc, suy nghĩ và ghi chú, nên một ý tưởng còn mơ hồ sẽ rõ hơn trước khi Plan biến nó thành các đầu việc.'
        },
        {
          en: 'Challenge asks one sharp, non-leading question per turn, and every question can be skipped. The learner owns the answers; Copilot does not decide for them.',
          vi: 'Challenge đặt mỗi lượt một câu hỏi sắc bén, không dẫn dắt, và học viên có thể bỏ qua bất kỳ câu nào. Câu trả lời thuộc về học viên; Copilot không quyết định thay.'
        },
        {
          en: 'Both phases save notes under `.copilot-tracking/` and change no source files. Point out that the folder is in `.gitignore`, so it stays out of commits.',
          vi: 'Cả hai phase đều lưu ghi chú trong `.copilot-tracking/` và không sửa tệp nguồn nào. Nhắc rằng thư mục này nằm trong `.gitignore` nên không lọt vào commit.'
        },
        {
          en: 'Research is optional: skip it if time is short. The plan works without it, but it can add evidence about accessible, dependency-free patterns.',
          vi: 'Research là tùy chọn: nếu thiếu thời gian thì bỏ qua. Kế hoạch vẫn chạy được mà không cần nó, nhưng nó có thể bổ sung bằng chứng về các mẫu dễ tiếp cận và không cần thư viện phụ thuộc.'
        },
        {
          en: 'The RPI Workflow canvas is optional here. Learners who have it can see where Challenge and Research are requested; everyone else follows the same steps in plain chat.',
          vi: 'Canvas RPI Workflow là tùy chọn ở module này. Học viên có canvas có thể xem nơi yêu cầu Challenge và Research; những người khác làm các bước tương tự trong chat thông thường.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which Challenge question made them rethink part of the HVE Quiz idea, and what they answered.',
          vi: 'Điểm kiểm tra: hỏi cả lớp câu hỏi Challenge nào khiến họ nghĩ lại về một phần ý tưởng HVE Quiz, và họ đã trả lời thế nào.'
        },
        {
          en: 'Checkpoint: ask the room whether anyone skipped a question, and why.',
          vi: 'Điểm kiểm tra: hỏi cả lớp có ai bỏ qua câu hỏi nào không, và vì sao.'
        },
        {
          en: 'Checkpoint: ask the room where their Challenge file landed, and whether its name or layout differs from their neighbor\'s.',
          vi: 'Điểm kiểm tra: hỏi cả lớp tệp Challenge của họ nằm ở đâu, và tên hay cách bố trí có khác với của người ngồi cạnh không.'
        }
      ]
    },
    steps: [
      {
        id: 'frame-what-and-why',
        title: { en: 'Frame before you plan', vi: 'Làm rõ trước khi lập kế hoạch' },
        summary: {
          en: 'Two optional RPI phases help you sharpen an idea before Plan.',
          vi: 'Hai phase RPI tùy chọn giúp bạn làm ý tưởng sắc nét hơn trước khi vào Plan.'
        },
        why: {
          en: 'A plan built on a vague idea is vague too, so a little framing now saves rework later.',
          vi: 'Kế hoạch dựa trên ý tưởng mơ hồ cũng sẽ mơ hồ, nên làm rõ một chút ngay bây giờ giúp bạn đỡ phải làm lại.'
        },
        verification: {
          status: 'documented',
          note: T(
            'The Challenge and Research phases, their saved folders and the `C#` and `W#` evidence labels match the RPI guide. No client was run, and the skip wording is this lab\'s own prompt.',
            'Các phase Challenge và Research, thư mục lưu và nhãn bằng chứng `C#`, `W#` khớp với hướng dẫn RPI. Chưa chạy client nào, và cách nói về việc bỏ qua là prompt riêng của bài lab.'
          ),
          source: 'urlRpi',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'In [M3](#first-rpi) you only asked a question. From here you start real work on HVE Quiz, but you still write no code. Before Plan, RPI has two optional phases that only read, think, and write notes.',
              vi: 'Ở [M3](#first-rpi) bạn mới chỉ đặt một câu hỏi. Từ đây bạn bắt đầu làm việc thật với HVE Quiz, nhưng vẫn chưa viết dòng code nào. Trước Plan, RPI có hai phase tùy chọn chỉ đọc, suy nghĩ và ghi chú.'
            }
          },
          {
            type: 'table',
            head: [
              { en: 'Phase', vi: 'Phase' },
              { en: 'What it does', vi: 'Việc nó làm' },
              { en: 'Where the notes go', vi: 'Nơi lưu ghi chú' }
            ],
            rows: [
              [
                { en: 'Challenge (`phase=challenge`)', vi: 'Challenge (`phase=challenge`)' },
                {
                  en: 'Asks you one sharp, non-leading question per turn to test the idea. You can skip any question.',
                  vi: 'Hỏi bạn mỗi lượt một câu hỏi sắc bén, không dẫn dắt, để thử thách ý tưởng. Bạn có thể bỏ qua bất kỳ câu nào.'
                },
                { en: '`.copilot-tracking/challenges/`', vi: '`.copilot-tracking/challenges/`' }
              ],
              [
                { en: 'Research (`phase=research`)', vi: 'Research (`phase=research`)' },
                {
                  en: 'Collects evidence from your codebase (labelled `C#`) and from the web (`W#`).',
                  vi: 'Thu thập bằng chứng từ mã nguồn của bạn (gắn nhãn `C#`) và từ web (`W#`).'
                },
                { en: '`.copilot-tracking/research/`', vi: '`.copilot-tracking/research/`' }
              ]
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Both phases write only notes into the `.copilot-tracking/` folder. They do not create source files. Git ignores that folder because of the rule you added in [M3](#first-rpi).',
              vi: 'Cả hai phase chỉ ghi chú vào thư mục `.copilot-tracking/` và không tạo tệp nguồn. Git bỏ qua thư mục này nhờ quy tắc bạn đã thêm ở [M3](#first-rpi).'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Open your `hve-quiz` folder in your client.', vi: 'Mở thư mục `hve-quiz` trong client của bạn.' },
              {
                en: 'Start a new chat, so the answer from M3 does not clutter this phase.',
                vi: 'Bắt đầu một cuộc chat mới, để câu trả lời ở M3 không lẫn vào phase này.'
              }
            ]
          },
          {
            type: 'byRoute',
            routes: {
              vscode: [
                {
                  type: 'callout',
                  kind: 'tip',
                  text: {
                    en: 'In VS Code, check that the chat session target says **Copilot**, not **Local**. The Local harness does not load the HVE Core skills.',
                    vi: 'Trong VS Code, hãy kiểm tra mục tiêu phiên chat là **Copilot**, không phải **Local**. Harness Local không tải các skill của HVE Core.'
                  }
                }
              ]
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE Core docs)', vi: 'Các phase RPI (tài liệu HVE Core)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'frame-what-and-why-ready',
            kind: 'requirement',
            label: {
              en: 'My `hve-quiz` folder is open in my client, in a new chat.',
              vi: 'Thư mục `hve-quiz` của tôi đang mở trong client, trong một cuộc chat mới.'
            }
          }
        ]
      },
      {
        id: 'frame-run-phase-challenge',
        title: { en: 'Challenge the idea', vi: 'Thử thách ý tưởng' },
        summary: {
          en: 'Let Copilot question the HVE Quiz idea, one question at a time.',
          vi: 'Để Copilot đặt câu hỏi về ý tưởng HVE Quiz, mỗi lượt một câu.'
        },
        why: {
          en: 'A sharp question now is cheaper than a wrong assumption buried inside a plan.',
          vi: 'Một câu hỏi sắc bén lúc này rẻ hơn nhiều so với một giả định sai nằm sâu trong kế hoạch.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Workflow preferences drawer was also read in the Copilot app with the sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Ngăn Workflow preferences cũng đã được đọc trong ứng dụng Copilot cùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below into your new chat and send it.', vi: 'Dán prompt bên dưới vào cuộc chat mới và gửi đi.' },
              {
                en: 'Copilot may first confirm the scope of the Challenge, then asks one question at a time. Answer each question in your own words.',
                vi: 'Copilot có thể xác nhận trước phạm vi của Challenge, rồi hỏi mỗi lượt một câu. Trả lời từng câu hỏi bằng lời của bạn.'
              },
              {
                en: 'Skip any question you cannot or do not want to answer. Just tell Copilot to skip it.',
                vi: 'Bỏ qua câu hỏi nào bạn không thể hoặc không muốn trả lời. Chỉ cần bảo Copilot bỏ qua.'
              },
              {
                en: 'When you have answered enough, ask Copilot to wrap up and save the Challenge notes.',
                vi: 'Khi đã trả lời đủ, hãy nhờ Copilot kết thúc và lưu ghi chú Challenge.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Challenge prompt', vi: 'Prompt Challenge' },
            text: {
              en: '{{skill:rpi}} phase=challenge ' + Q.brief.en + '\n\nChallenge this idea. Ask me one question at a time. I may skip any question.',
              vi: '{{skill:rpi}} phase=challenge ' + Q.brief.vi + '\n\nHãy thử thách ý tưởng này. Hỏi tôi từng câu một. Tôi có thể bỏ qua bất kỳ câu nào.'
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
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and start your request at `phase=challenge`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` trong bộ chọn skill rồi nhập yêu cầu bắt đầu bằng `phase=challenge`.'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'You are the author of this idea. Short answers are fine, and "skip" is a valid answer.',
              vi: 'Bạn là tác giả của ý tưởng này. Trả lời ngắn gọn là được, và "bỏ qua" cũng là một câu trả lời hợp lệ.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to write a file or run a command, read the request first, then allow it only if it makes sense. This practice folder is the right place to allow edits.',
              vi: 'Nếu Copilot xin phép ghi tệp hoặc chạy lệnh, hãy đọc yêu cầu trước rồi chỉ cho phép khi nó hợp lý. Thư mục thực hành này là nơi phù hợp để cho phép chỉnh sửa.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot asks one question, waits for your answer, then asks the next. It does not write any app code.',
              vi: 'Copilot đặt một câu hỏi, chờ bạn trả lời rồi mới hỏi câu tiếp theo. Nó không viết code cho ứng dụng.'
            }
          },
          {
            type: 'text',
            text: T(
              'You run Challenge from the chat in this step and answer its questions there. If your client also offers the RPI Workflow canvas, it has a place to request or skip optional phases such as Challenge. The canvas is optional here. The panel below shows where, and [Turn on the RPI Workflow canvas](#full-canvas-enable) explains how to turn it on.',
              'Trong bước này bạn chạy Challenge từ chat và trả lời các câu hỏi ở đó. Nếu client của bạn cũng có canvas RPI Workflow, canvas có chỗ để yêu cầu hoặc bỏ qua các phase tùy chọn như Challenge. Canvas là tùy chọn ở đây. Panel bên dưới chỉ ra vị trí đó, còn [Bật canvas RPI Workflow](#full-canvas-enable) giải thích cách bật.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Workflow preferences, in the steering panel', 'Workflow preferences, trong bảng điều hướng'),
            role: T(
              'It is where you request or skip the optional Challenge phase. You do not need it for this step: you run Challenge with the prompt above.',
              'Đây là nơi bạn yêu cầu hoặc bỏ qua phase tùy chọn Challenge. Bạn không cần nó cho bước này: bạn chạy Challenge bằng prompt ở trên.'
            ),
            scene: 'canvas-prefs',
            parts: [
              {
                n: 1,
                label: T('Phase picker', 'Bộ chọn phase'),
                text: T(
                  'The core phases (**Plan**, **Implement**, **Review**, **Follow-up**) and the optional ones (**Challenge**, **Critique**, **Refine**, **Research**). On the phase rail, Challenge and Critique sit beneath Plan.',
                  'Các phase cốt lõi (**Plan**, **Implement**, **Review**, **Follow-up**) và các phase tùy chọn (**Challenge**, **Critique**, **Refine**, **Research**). Trên thanh phase, Challenge và Critique nằm bên dưới Plan.'
                )
              },
              {
                n: 2,
                label: T('Settings for Challenge', 'Settings for Challenge'),
                text: T(
                  'Choose **Request** before or during planning, or **Skip** if a Challenge already started from `AGENTS.md`.',
                  'Chọn **Request** trước hoặc trong lúc lập kế hoạch, hoặc **Skip** nếu một Challenge đã bắt đầu từ `AGENTS.md`.'
                )
              },
              {
                n: 3,
                label: T('Where it runs', 'Nơi phase chạy'),
                text: T(
                  'Pick **This session**, **New session** or **Coordinator**, the subagent posture, and optionally a model.',
                  'Chọn **This session**, **New session** hoặc **Coordinator**, cách dùng subagent và tùy chọn một model.'
                )
              },
              {
                n: 4,
                label: T('Save', 'Lưu'),
                text: T(
                  'Changes stay with the active session unless you choose **Save to AGENTS.md** or **Save to RPI skill**, which ask the session to write your preferences down.',
                  'Thay đổi chỉ áp dụng cho phiên đang dùng, trừ khi bạn chọn **Save to AGENTS.md** hoặc **Save to RPI skill**, các nút này nhờ phiên ghi các tùy chọn của bạn xuống.'
                )
              }
            ],
            doIt: [
              T(
                'Run Challenge from the chat with the prompt above, and answer its questions there.',
                'Chạy Challenge từ chat bằng prompt ở trên và trả lời các câu hỏi ở đó.'
              ),
              T(
                'On a canvas that follows your session, open **Workflow preferences** above **Steer**, choose **Challenge**, then **Request** or **Skip**.',
                'Trên canvas đang theo dõi phiên của bạn, mở **Workflow preferences** phía trên **Steer**, chọn **Challenge**, rồi **Request** hoặc **Skip**.'
              ),
              T(
                'A **Request** or **Skip** shows as `Pending: Request` or `Pending: Skip`, with **Undo**, and adds to the **Review and send** count. It reaches the agent when you send it.',
                'Một lựa chọn **Request** hoặc **Skip** hiện thành `Pending: Request` hoặc `Pending: Skip`, kèm **Undo**, và tăng số đếm của **Review and send**. Nó đến tay agent khi bạn gửi.'
              )
            ],
            fallback: T(
              'Stay in chat. Run the prompt above and tell Copilot in your own words if you want to skip a question or the whole Challenge.',
              'Ở lại trong chat. Chạy prompt ở trên và nói với Copilot bằng lời của bạn nếu bạn muốn bỏ qua một câu hỏi hoặc cả Challenge.'
            )
          },
          {
            type: 'check',
            id: 'frame-run-phase-challenge-answered',
            kind: 'requirement',
            label: {
              en: 'I answered at least one Challenge question in my own words.',
              vi: 'Tôi đã trả lời ít nhất một câu hỏi Challenge bằng lời của mình.'
            }
          },
          {
            type: 'check',
            id: 'frame-run-phase-challenge-no-code',
            kind: 'verify',
            label: {
              en: 'Copilot asked one question at a time and did not create `index.html`, `styles.css`, or `app.js`.',
              vi: 'Copilot hỏi từng câu một và không tạo `index.html`, `styles.css` hay `app.js`.'
            }
          }
        ]
      },
      {
        id: 'frame-read-challenge',
        title: { en: 'Find the Challenge record', vi: 'Tìm bản ghi Challenge' },
        summary: {
          en: 'Open the file that Challenge saved under `.copilot-tracking/challenges/`.',
          vi: 'Mở tệp mà Challenge đã lưu trong `.copilot-tracking/challenges/`.'
        },
        why: {
          en: 'A saved record keeps the thinking after the chat ends and lets later phases build on it.',
          vi: 'Bản ghi được lưu giữ lại phần suy nghĩ sau khi chat kết thúc và để các phase sau dựa vào đó.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In your editor or file explorer, open the `.copilot-tracking/challenges/` folder inside `hve-quiz`.',
                vi: 'Trong editor hoặc trình quản lý tệp, mở thư mục `.copilot-tracking/challenges/` bên trong `hve-quiz`.'
              },
              { en: 'Open the newest file.', vi: 'Mở tệp mới nhất.' },
              {
                en: 'Skim it. It is the saved record of this phase.',
                vi: 'Đọc lướt qua. Đây là bản ghi đã lưu của phase này.'
              }
            ]
          },
          {
            type: 'command',
            label: { en: 'Or list the files from a separate terminal, inside `hve-quiz`', vi: 'Hoặc liệt kê các tệp từ một terminal riêng, bên trong `hve-quiz`' },
            byOs: {
              windows: 'Get-ChildItem -Recurse .copilot-tracking\\challenges',
              mac: 'ls -R .copilot-tracking/challenges',
              linux: 'ls -R .copilot-tracking/challenges'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'A new file appears under `.copilot-tracking/challenges/`, possibly inside a dated subfolder.',
              vi: 'Một tệp mới xuất hiện trong `.copilot-tracking/challenges/`, có thể nằm trong một thư mục con theo ngày.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'The exact file names, folder layout, and wording depend on your HVE Core version, and HVE Core changes quickly. Look for any new file under `.copilot-tracking/`. If you cannot find one, check that your client is in the `hve-quiz` folder and ask Copilot where it saved the notes.',
              vi: 'Tên tệp, cách bố trí thư mục và cách diễn đạt chính xác phụ thuộc vào phiên bản HVE Core của bạn, và HVE Core thay đổi rất nhanh. Hãy tìm bất kỳ tệp mới nào trong `.copilot-tracking/`. Nếu không thấy, hãy kiểm tra client đang ở thư mục `hve-quiz` và hỏi Copilot nó đã lưu ghi chú ở đâu.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: '`.copilot-tracking/` is ignored by Git, so `git status` will not list it, and some tools hide or dim ignored folders. If you cannot see the folder, use the list command above.',
              vi: '`.copilot-tracking/` bị Git bỏ qua nên `git status` sẽ không liệt kê nó, và một số công cụ ẩn hoặc làm mờ thư mục bị bỏ qua. Nếu không thấy thư mục, hãy dùng lệnh liệt kê ở trên.'
            }
          },
          {
            type: 'check',
            id: 'frame-read-challenge-file',
            kind: 'verify',
            label: {
              en: 'A Challenge file exists under `.copilot-tracking/challenges/`.',
              vi: 'Có một tệp Challenge trong `.copilot-tracking/challenges/`.'
            }
          },
          {
            type: 'check',
            id: 'frame-read-challenge-opened',
            kind: 'requirement',
            label: { en: 'I opened that file and skimmed it.', vi: 'Tôi đã mở tệp đó và đọc lướt qua.' }
          }
        ]
      },
      {
        id: 'frame-run-phase-research',
        optional: true,
        title: { en: 'Research quiz patterns', vi: 'Tìm hiểu các mẫu quiz' },
        summary: {
          en: 'Collect evidence about accessible, dependency-free quiz patterns before you plan.',
          vi: 'Thu thập bằng chứng về các mẫu quiz dễ tiếp cận và không cần thư viện phụ thuộc trước khi lập kế hoạch.'
        },
        why: {
          en: 'Evidence beats guesses, and Research changes no source files.',
          vi: 'Bằng chứng đáng tin hơn phỏng đoán, và Research không sửa tệp nguồn nào.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Research view was also read in the Copilot app with the sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Research cũng đã được đọc trong ứng dụng Copilot cùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'This step is optional. Skip it if time is short: Plan works without it.',
              vi: 'Bước này là tùy chọn. Hãy bỏ qua nếu thiếu thời gian: Plan vẫn chạy được mà không cần nó.'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below into your chat and send it.', vi: 'Dán prompt bên dưới vào cuộc chat và gửi đi.' },
              {
                en: 'Read the answer, then open the research file it points to. Copilot labels evidence from your code `C#` and evidence from the web `W#`.',
                vi: 'Đọc câu trả lời, rồi mở tệp research mà nó chỉ tới. Copilot gắn nhãn `C#` cho bằng chứng từ mã nguồn của bạn và `W#` cho bằng chứng từ web.'
              },
              {
                en: 'Run the command below from a separate terminal, inside `hve-quiz`.',
                vi: 'Chạy lệnh bên dưới từ một terminal riêng, bên trong `hve-quiz`.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Research prompt', vi: 'Prompt Research' },
            text: {
              en: '{{skill:rpi}} phase=research What are good patterns for an accessible multiple-choice quiz built as a plain HTML, CSS, and JavaScript page with no dependencies? Cover keyboard use and focus, feedback after each answer, and light and dark themes that follow the system setting. Research only: do not create or change any source files.',
              vi: '{{skill:rpi}} phase=research Những mẫu nào phù hợp để xây dựng một trang quiz trắc nghiệm dễ tiếp cận chỉ bằng HTML, CSS và JavaScript thuần, không có thư viện phụ thuộc? Hãy tìm hiểu cách dùng bàn phím và focus, cách phản hồi sau mỗi câu trả lời, và giao diện sáng hoặc tối theo cài đặt của hệ thống. Chỉ nghiên cứu: không tạo hoặc sửa bất kỳ tệp nguồn nào.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks permission to use a web or file tool, read the request first, then allow it only if it makes sense.',
              vi: 'Nếu Copilot xin phép dùng công cụ web hoặc công cụ tệp, hãy đọc yêu cầu trước rồi chỉ cho phép khi nó hợp lý.'
            }
          },
          { type: 'command', label: { en: 'Check for source changes', vi: 'Kiểm tra thay đổi ở tệp nguồn' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: 'Copilot writes a research file under `.copilot-tracking/research/` and leaves your source files alone. `git status` does not list `index.html`, `styles.css`, or `app.js`. You may see `.gitignore` as untracked: that is the file you made in M3. File names and the `C#` and `W#` labels can vary by version.',
              vi: 'Copilot ghi một tệp research vào `.copilot-tracking/research/` và không đụng đến tệp nguồn của bạn. `git status` không liệt kê `index.html`, `styles.css` hay `app.js`. Bạn có thể thấy `.gitignore` ở trạng thái chưa theo dõi: đó là tệp bạn tạo ở M3. Tên tệp và nhãn `C#`, `W#` có thể khác tùy phiên bản.'
            }
          },
          {
            type: 'text',
            text: T(
              'You read your own research file in the editor. If your client offers the RPI Workflow canvas, its Research view lays out the same kind of record as a summary, findings, and lanes. The panel below shows that view; to open a made-up sample of it, see [Preview the Research view](#frame-canvas-preview).',
              'Bạn đọc tệp research của mình trong editor. Nếu client của bạn có canvas RPI Workflow, màn hình Research của nó trình bày cùng loại bản ghi đó thành phần tóm tắt, các phát hiện và các làn. Panel bên dưới cho thấy màn hình đó; để mở một bản mẫu giả lập của nó, xem [Xem trước màn hình Research](#frame-canvas-preview).'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Research (optional)', 'Research (tùy chọn)'),
            role: T(
              'It shows what a research file holds: what Research found, how well it is backed, and how to ask for more. It is a way to read, not a way to run, the research.',
              'Nó hiển thị những gì một tệp research chứa: Research tìm thấy gì, được chứng minh đến đâu và cách yêu cầu thêm. Đây là cách đọc, không phải cách chạy research.'
            ),
            scene: 'canvas-research',
            parts: [
              {
                n: 1,
                label: T('Summary', 'Tóm tắt'),
                text: T(
                  'The headline result and its readiness, for example **Ready**. The view also lists what you may not know and the questions Research asked.',
                  'Kết quả chính và mức độ sẵn sàng của nó, ví dụ **Ready**. Màn hình cũng liệt kê những điều bạn có thể chưa biết và các câu hỏi mà Research đặt ra.'
                )
              },
              {
                n: 2,
                label: T('Findings and evidence', 'Phát hiện và bằng chứng'),
                text: T(
                  'Each finding has evidence chips such as `C5` (your code) or `W2` (the web), and a confidence level. Open a chip to read its claim and source.',
                  'Mỗi phát hiện có các chip bằng chứng như `C5` (code của bạn) hoặc `W2` (web), và một mức độ tin cậy. Mở một chip để đọc nội dung và nguồn của nó.'
                )
              },
              {
                n: 3,
                label: T('Research lanes', 'Research lanes'),
                text: T(
                  'When research helpers run, each shows as queued, running, done or cancelled.',
                  'Khi các trợ lý research chạy, mỗi trợ lý hiện là queued, running, done hoặc cancelled.'
                )
              },
              {
                n: 4,
                label: T('Ask for more research', 'Ask for more research'),
                text: T(
                  '**Ask for more research** opens a comment where you say what else to look into.',
                  '**Ask for more research** mở một bình luận để bạn nói cần tìm hiểu thêm điều gì.'
                )
              }
            ],
            doIt: [
              T(
                'Open your own research file and find one `C#` and one `W#` label in it.',
                'Mở tệp research của bạn và tìm một nhãn `C#` và một nhãn `W#` trong đó.'
              ),
              T(
                'In a Research view, open an evidence chip to read its claim and source, then check the confidence beside the finding.',
                'Trong màn hình Research, mở một chip bằng chứng để đọc nội dung và nguồn của nó, rồi xem mức độ tin cậy bên cạnh phát hiện.'
              ),
              T(
                'Use **Ask for more research** to say what else to look into. The comment waits in **Review and send** until you send it.',
                'Dùng **Ask for more research** để nói cần tìm hiểu thêm điều gì. Bình luận chờ trong **Review and send** cho đến khi bạn gửi.'
              )
            ],
            fallback: T(
              'Stay in the editor and chat. Open the research file, read its findings and evidence labels, and ask Copilot in chat for any further research you want.',
              'Ở lại trong editor và chat. Mở tệp research, đọc các phát hiện và nhãn bằng chứng, rồi nhờ Copilot trong chat tìm hiểu thêm bất cứ điều gì bạn muốn.'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'Optional research (HVE Core docs)', vi: 'Research tùy chọn (tài liệu HVE Core)' }, url: U('urlFirstResearch') }]
          },
          {
            type: 'check',
            id: 'frame-run-phase-research-file',
            kind: 'verify',
            label: {
              en: 'A research file exists under `.copilot-tracking/research/`.',
              vi: 'Có một tệp research trong `.copilot-tracking/research/`.'
            }
          },
          {
            type: 'check',
            id: 'frame-run-phase-research-no-source',
            kind: 'verify',
            label: {
              en: '`git status` does not list `index.html`, `styles.css`, or `app.js`.',
              vi: '`git status` không liệt kê `index.html`, `styles.css` hay `app.js`.'
            }
          }
        ]
      },
      {
        id: 'frame-canvas-preview',
        optional: true,
        title: T('Optional: preview the Research view', 'Tùy chọn: xem trước màn hình Research'),
        summary: T(
          'Open the RPI Workflow sample session to see how the canvas lays out research. Skip this step to stay in plain chat.',
          'Mở phiên mẫu của RPI Workflow để xem canvas trình bày research ra sao. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'Seeing the layout once makes the research file you read in the editor easier to follow.',
          'Xem bố cục một lần giúp bạn dễ theo dõi tệp research mà bạn đọc trong editor.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The sample session and its Research view were read in the Copilot app, and the claims about them follow the HVE canvas guide. The docs do not say whether a canvas you open follows a manual single-phase run, so this step is labelled by that weakest claim. The CLI and VS Code routes were not run.',
            'Phiên mẫu và màn hình Research của nó đã được đọc trong ứng dụng Copilot, và các nhận định về chúng theo hướng dẫn canvas của HVE. Tài liệu không nói liệu canvas do bạn tự mở có theo dõi một lần chạy một phase thủ công hay không, nên bước này mang nhãn theo nhận định yếu nhất đó. Các cách dùng CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'This step is optional. Skip it if canvases are not available to you: nothing later depends on it.',
              'Bước này là tùy chọn. Hãy bỏ qua nếu bạn không dùng được canvas: không có gì ở phía sau phụ thuộc vào nó.'
            )
          },
          {
            type: 'text',
            text: T(
              'The RPI Workflow canvas comes with the `hve-core` plugin and has a made-up sample session. Open it next to your own work to see how research is laid out: a summary, findings with evidence chips, and lanes.',
              'Canvas RPI Workflow đi kèm plugin `hve-core` và có một phiên mẫu giả lập. Hãy mở nó cạnh công việc của bạn để xem research được trình bày thế nào: phần tóm tắt, các phát hiện kèm chip bằng chứng và các làn.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'The canvas shows the made-up sample, not your own run. A single-phase run such as `{{skill:rpi}} phase=research` does not open the canvas by itself, and the docs do not say that a canvas you open follows it. To read your own research file, use your editor or ask Copilot in chat.',
              'Canvas hiển thị phiên mẫu giả lập, không phải lần chạy của bạn. Một lần chạy một phase như `{{skill:rpi}} phase=research` không tự mở canvas, và tài liệu không nói rằng canvas do bạn mở sẽ theo dõi nó. Để đọc tệp research của chính bạn, hãy dùng editor hoặc hỏi Copilot trong chat.'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'text', text: H.app }],
              cli: [
                { type: 'text', text: H.cli },
                { type: 'command', label: T('Turn on experimental features in a running session', 'Bật tính năng thử nghiệm trong phiên đang chạy'), ref: 'cliExperimental' },
                {
                  type: 'text',
                  text: T(
                    'Where the canvas appears in a terminal client was not checked for this site. If you cannot find it, skip this step.',
                    'Vị trí canvas xuất hiện trong client terminal chưa được kiểm tra cho site này. Nếu không tìm thấy, hãy bỏ qua bước này.'
                  )
                }
              ],
              vscode: [
                { type: 'text', text: H.vscode },
                {
                  type: 'text',
                  text: T(
                    'The sample session in VS Code was not checked for this site. If it does not open, skip this step.',
                    'Phiên mẫu trong VS Code chưa được kiểm tra cho site này. Nếu nó không mở, hãy bỏ qua bước này.'
                  )
                }
              ]
            }
          },
          {
            type: 'steps',
            items: [
              T(
                'Ask Copilot to open the RPI Workflow canvas, then choose **Show the sample session**. It opens at its Implement stage.',
                'Nhờ Copilot mở canvas RPI Workflow, rồi chọn **Show the sample session**. Nó mở ở giai đoạn Implement.'
              ),
              T(
                'Send the request below to see the sample session at its Research stage.',
                'Gửi yêu cầu bên dưới để xem phiên mẫu ở giai đoạn Research.'
              ),
              T(
                'Read the view with the numbered panel below.',
                'Đọc màn hình bằng panel có đánh số bên dưới.'
              )
            ]
          },
          {
            type: 'prompt',
            label: T('Ask for the Research stage', 'Yêu cầu giai đoạn Research'),
            text: T(
              'Show the RPI Workflow sample session at its Research stage.',
              'Hãy hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn Research.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Research view of the sample session', 'Màn hình Research của phiên mẫu'),
            role: T(
              'It is a made-up session you can read safely. It does not follow your own manual run.',
              'Đây là một phiên giả lập mà bạn có thể đọc an toàn. Nó không theo dõi lần chạy thủ công của bạn.'
            ),
            scene: 'canvas-research',
            parts: [
              {
                n: 1,
                label: T('Summary', 'Tóm tắt'),
                text: T(
                  'A completed-research banner and the summary with its readiness.',
                  'Một biểu ngữ research đã hoàn tất và phần tóm tắt kèm mức độ sẵn sàng.'
                )
              },
              {
                n: 2,
                label: T('Findings', 'Phát hiện'),
                text: T(
                  'Findings with evidence chips (`C` for code, `W` for the web) and a confidence level.',
                  'Các phát hiện kèm chip bằng chứng (`C` cho code, `W` cho web) và mức độ tin cậy.'
                )
              },
              {
                n: 3,
                label: T('Research lanes', 'Research lanes'),
                text: T(
                  'Each research helper as queued, running or done.',
                  'Mỗi trợ lý research ở trạng thái queued, running hoặc done.'
                )
              },
              {
                n: 4,
                label: T('Ask for more research', 'Ask for more research'),
                text: T(
                  'Opens a comment for what else to look into.',
                  'Mở một bình luận để nói cần tìm hiểu thêm điều gì.'
                )
              }
            ],
            doIt: [
              T(
                'Open the sample session and ask for its Research stage.',
                'Mở phiên mẫu và yêu cầu giai đoạn Research của nó.'
              ),
              T(
                'Find the four numbered parts, and open one evidence chip.',
                'Tìm bốn phần được đánh số và mở một chip bằng chứng.'
              ),
              T(
                'Compare with your own research file in the editor.',
                'So sánh với tệp research của chính bạn trong editor.'
              )
            ],
            fallback: T(
              'Skip the canvas. Open your research file in the editor and look for the summary, the findings, and the `C#` and `W#` labels.',
              'Bỏ qua canvas. Mở tệp research của bạn trong editor và tìm phần tóm tắt, các phát hiện và nhãn `C#`, `W#`.'
            )
          },
          {
            type: 'check',
            id: 'frame-canvas-preview-opened',
            kind: 'requirement',
            label: T(
              'I opened the sample session\'s Research view, or I chose to stay in plain chat.',
              'Tôi đã mở màn hình Research của phiên mẫu, hoặc tôi chọn ở lại với chat thông thường.'
            )
          },
          {
            type: 'check',
            id: 'frame-canvas-preview-sample',
            kind: 'verify',
            label: T(
              'The sample Research view shows a summary, findings with evidence chips, and Research lanes.',
              'Màn hình Research của phiên mẫu hiển thị phần tóm tắt, các phát hiện kèm chip bằng chứng và Research lanes.'
            )
          }
        ]
      },
      {
        id: 'frame-carry-forward',
        title: { en: 'Take your decisions into Plan', vi: 'Mang các quyết định sang bước Plan' },
        summary: {
          en: 'Write down what Challenge settled and what you still want the plan to answer.',
          vi: 'Ghi lại những gì Challenge đã làm rõ và những gì bạn vẫn muốn kế hoạch trả lời.'
        },
        why: {
          en: 'Plan is sharper when you know what you decided, so note it while it is fresh.',
          vi: 'Plan sẽ sắc nét hơn khi bạn biết mình đã quyết định gì, nên hãy ghi lại ngay khi còn nhớ rõ.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Write one or two sentences in your own words, in a notes app or on paper. Keep them outside `hve-quiz`: the folder stays free of source files until Implement.',
              vi: 'Viết một hoặc hai câu bằng lời của bạn, trong ứng dụng ghi chú hoặc trên giấy. Giữ chúng bên ngoài `hve-quiz`: thư mục này sẽ không có tệp nguồn nào cho đến khi Implement.'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'One thing Challenge made clearer about HVE Quiz.',
                vi: 'Một điều Challenge đã làm rõ hơn về HVE Quiz.'
              },
              {
                en: 'One decision or open question you want the plan to settle.',
                vi: 'Một quyết định hoặc câu hỏi còn bỏ ngỏ mà bạn muốn kế hoạch giải quyết.'
              },
              {
                en: 'If you ran Research, one pattern you want the plan to follow.',
                vi: 'Nếu đã chạy Research, một mẫu mà bạn muốn kế hoạch tuân theo.'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Next: [Plan](#plan).',
              vi: 'Tiếp theo: [Plan](#plan).'
            }
          },
          {
            type: 'check',
            id: 'frame-carry-forward-note',
            kind: 'requirement',
            label: {
              en: 'I wrote down at least one decision or open question to take into Plan.',
              vi: 'Tôi đã ghi lại ít nhất một quyết định hoặc câu hỏi còn bỏ ngỏ để mang sang Plan.'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
