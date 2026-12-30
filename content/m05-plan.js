/* M5 Plan: produce, read, decide on, and approve a saved plan for Contoso Workshop Assistant without editing any source file. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var app = HVE.spec.assistant;
  var T = function (en, vi) { return { en: en, vi: vi }; };
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'plan',
    group: 'core',
    title: { en: 'Plan', vi: 'Lập kế hoạch' },
    summary: {
      en: 'Produce a saved plan for Contoso Workshop Assistant, read it, answer a decision, and approve it without editing any source file.',
      vi: 'Tạo một kế hoạch được lưu cho Contoso Workshop Assistant, đọc nó, trả lời một quyết định và phê duyệt mà không sửa tệp nguồn nào.'
    },
    goal: T(
      'Read the assistant plan, answer a decision and approve the tasks before coding.',
      'Đọc kế hoạch cho trợ lý, trả lời một quyết định và phê duyệt các task trước khi viết code.'
    ),
    produces: [
      T('A plan file in .copilot-tracking/plans/<date>/', 'Một tệp kế hoạch trong .copilot-tracking/plans/<date>/'),
      T('One planning decision answered and approved in your words', 'Một quyết định lập kế hoạch đã trả lời và phê duyệt bằng lời của bạn')
    ],
    needs: [
      T('Module 4 done, or at least a Challenge file', 'Đã xong module 4, hoặc ít nhất có một tệp Challenge'),
      T('The contoso-assistant folder open in a new chat', 'Thư mục contoso-assistant mở trong một cuộc chat mới')
    ],
    done: [
      T('The plan file exists and you found its tasks', 'Tệp kế hoạch đã có và bạn đã tìm thấy các task'),
      T('No index.html, styles.css or app.js exists yet', 'Chưa có index.html, styles.css hay app.js nào')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        {
          en: 'A saved plan is a contract you can read before any code exists. Changing course now costs a sentence; changing it after Implement costs a rewrite.',
          vi: 'Kế hoạch được lưu giống một bản cam kết mà bạn đọc được trước khi có bất kỳ dòng code nào. Đổi hướng lúc này chỉ tốn một câu; đổi sau khi Implement thì phải làm lại.'
        },
        {
          en: 'Walk the structure once: Executive Summary, Phase Checklist with the change map, `Pxx` phases, then `Pxx-Txx` tasks with Goals, Requirements, Details, References, and Dependencies. Stable IDs let later phases point back to one task.',
          vi: 'Đi qua cấu trúc một lần: Executive Summary, Phase Checklist cùng change map, các phase `Pxx`, rồi các task `Pxx-Txx` với Goals, Requirements, Details, References và Dependencies. Các mã ổn định cho phép các phase sau chỉ lại đúng một task.'
        },
        {
          en: 'Planning Decisions (`D1`, `D2`) are where a human choice belongs. Approval is a human act in the learner\'s own words, and "Stop before editing source files" keeps the phases separate.',
          vi: 'Planning Decisions (`D1`, `D2`) là nơi cần một lựa chọn của con người. Phê duyệt là hành động của con người, bằng lời của chính học viên, và câu "Dừng lại trước khi sửa tệp nguồn" giữ cho các phase tách biệt.'
        },
        {
          en: 'Critique is an optional second opinion. `PC-xxx` findings are advice about the plan, not orders. Later, `RV-xxx` findings do the same job for code.',
          vi: 'Critique là ý kiến thứ hai, không bắt buộc. Các phát hiện `PC-xxx` là lời khuyên về kế hoạch chứ không phải mệnh lệnh. Về sau, các phát hiện `RV-xxx` làm việc tương tự cho code.'
        },
        {
          en: 'The RPI Workflow canvas is optional in this module. Its Plan view and decision cards show the same plan and decisions the learner reads in the file, and every step still works in plain chat and the editor.',
          vi: 'Canvas RPI Workflow là tùy chọn trong module này. Màn hình Plan và các thẻ quyết định của nó hiển thị cùng kế hoạch và quyết định mà học viên đọc trong tệp, và mọi bước vẫn chạy được trong chat thông thường và editor.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which planning decision they answered, and what reason they gave.',
          vi: 'Điểm kiểm tra: hỏi cả lớp họ đã trả lời quyết định lập kế hoạch nào, và đưa ra lý do gì.'
        },
        {
          en: 'Checkpoint: ask the room whether every acceptance checklist item mapped to a task, and which one was hardest to find.',
          vi: 'Điểm kiểm tra: hỏi cả lớp mọi mục trong danh sách nghiệm thu có khớp với một task không, và mục nào khó tìm nhất.'
        },
        {
          en: 'Checkpoint: ask the room whether anyone\'s plan listed files beyond `index.html`, `styles.css`, and `app.js`, or started implementing, and what they did about it.',
          vi: 'Điểm kiểm tra: hỏi cả lớp có kế hoạch nào liệt kê thêm tệp ngoài `index.html`, `styles.css` và `app.js`, hoặc bắt đầu triển khai không, và họ đã xử lý thế nào.'
        }
      ]
    },
    steps: [
      {
        id: 'plan-run-phase-plan',
        title: { en: 'Ask RPI for a plan', vi: 'Nhờ RPI lập kế hoạch' },
        summary: {
          en: 'Send the Contoso Workshop Assistant brief and acceptance checklist to `phase=plan`.',
          vi: 'Gửi bản mô tả và danh sách nghiệm thu của Contoso Workshop Assistant cho `phase=plan`.'
        },
        why: {
          en: 'A saved plan lets you check the scope before any code is written.',
          vi: 'Kế hoạch được lưu lại giúp bạn kiểm tra phạm vi trước khi có bất kỳ dòng code nào.'
        },
        verification: {
          status: 'alpha',
          note: T(
            'On 2026-12-29, `phase=plan` in a Copilot App session saved a plan without editing source files. The plan had no open decisions, so we used the assumptions prompt. The App skill picker and the CLI and VS Code routes were not tested.',
            'Ngày 2026-12-29, `phase=plan` trong một phiên Copilot App đã lưu kế hoạch mà không sửa tệp nguồn. Kế hoạch không còn quyết định nào đang mở nên nhóm dùng prompt về các giả định. Chưa thử bộ chọn skill trong App hay các route CLI và VS Code.'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your client and start a new chat.',
                vi: 'Mở thư mục `contoso-assistant` trong client của bạn và bắt đầu một cuộc chat mới.'
              },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.' },
              {
                en: 'If Copilot asks a clarifying question, answer it in your own words.',
                vi: 'Nếu Copilot hỏi thêm để làm rõ, hãy trả lời bằng lời của bạn.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Plan prompt', vi: 'Prompt lập kế hoạch' },
            text: {
              en: '{{skill:rpi}} phase=plan ' + app.brief.en +
                '\n\nIf my earlier Challenge or Research phases left notes in the .copilot-tracking/ folder, use them.' +
                '\n\nAcceptance checklist:\n' + app.acceptance.en +
                '\n\nSave the full source pack and checklist in the plan for the next chat. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan ' + app.brief.vi +
                '\n\nNếu các phase Challenge hoặc Research trước đó của tôi đã để lại ghi chú trong thư mục .copilot-tracking/, hãy dùng chúng.' +
                '\n\nDanh sách nghiệm thu:\n' + app.acceptance.vi +
                '\n\nLưu đủ bộ tài liệu và danh sách nghiệm thu trong kế hoạch cho chat sau. Dừng trước khi sửa tệp nguồn.'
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
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and start your request at `phase=plan`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` trong bộ chọn skill rồi nhập yêu cầu bắt đầu bằng `phase=plan`.'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to run a command or edit a file, read the request first, then allow it only if it makes sense. If it asks whether to start implementing, say no: that comes in [Implement](#implement).',
              vi: 'Nếu Copilot xin phép chạy lệnh hoặc sửa tệp, hãy đọc yêu cầu trước rồi chỉ cho phép khi nó hợp lý. Nếu nó hỏi có bắt đầu triển khai không, hãy trả lời không: việc đó sẽ làm ở [Implement](#implement).'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot writes a plan under `.copilot-tracking/plans/<date>/` (a file named like `<slug>-plan.md`) and stops. If your file name or wording differs, that is fine: HVE Core changes quickly.',
              vi: 'Copilot ghi một kế hoạch vào `.copilot-tracking/plans/<date>/` (một tệp có tên dạng `<slug>-plan.md`) rồi dừng lại. Nếu tên tệp hoặc cách diễn đạt khác đi cũng không sao: HVE Core thay đổi rất nhanh.'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-plan-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the plan prompt from my `contoso-assistant` folder.',
              vi: 'Tôi đã gửi prompt lập kế hoạch từ thư mục `contoso-assistant` của mình.'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-plan-file',
            kind: 'verify',
            label: {
              en: 'A plan file exists under `.copilot-tracking/plans/<date>/`.',
              vi: 'Có một tệp kế hoạch trong `.copilot-tracking/plans/<date>/`.'
            }
          }
        ]
      },
      {
        id: 'plan-read-summary',
        title: { en: 'Read the summary and phase checklist', vi: 'Đọc phần tóm tắt và danh sách phase' },
        summary: {
          en: 'Read the top of the plan and check that it matches your idea.',
          vi: 'Đọc phần đầu của kế hoạch và kiểm tra xem nó có khớp với ý tưởng của bạn không.'
        },
        why: {
          en: 'Reading the plan is the review that matters most, because no code exists yet.',
          vi: 'Đọc kế hoạch là bước đánh giá quan trọng nhất, vì lúc này chưa có dòng code nào.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Plan view was also read in the Copilot app with the sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Plan cũng đã được đọc trong ứng dụng Copilot cùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open the plan file under `.copilot-tracking/plans/<date>/` in your editor.',
                vi: 'Mở tệp kế hoạch trong `.copilot-tracking/plans/<date>/` bằng editor của bạn.'
              },
              {
                en: 'Read the **Executive Summary**. Does it describe Contoso Workshop Assistant the way you described it?',
                vi: 'Đọc phần **Executive Summary**. Nó có mô tả Contoso Workshop Assistant đúng như bạn đã mô tả không?'
              },
              {
                en: 'Find the **Phase Checklist** and count the phases (`P01`, `P02`, and so on).',
                vi: 'Tìm **Phase Checklist** và đếm số phase (`P01`, `P02`, v.v.).'
              },
              {
                en: 'Find the change map, a diagram of the files the plan touches. If your plan has none, or your viewer does not render Mermaid, read the file names in the phase tasks instead.',
                vi: 'Tìm change map, một sơ đồ các tệp mà kế hoạch đụng tới. Nếu kế hoạch của bạn không có sơ đồ này, hoặc trình xem của bạn không hiển thị Mermaid, hãy đọc tên các tệp trong các task của phase.'
              }
            ]
          },
          {
            type: 'expect',
            scene: 'plan-excerpt',
            text: {
              en: 'You see a short Executive Summary and a Phase Checklist of `Pxx` phases. Section names and layout may differ a little between HVE Core versions.',
              vi: 'Bạn thấy một Executive Summary ngắn và một Phase Checklist gồm các phase `Pxx`. Tên mục và cách bố trí có thể khác đôi chút giữa các phiên bản HVE Core.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Look for the three files of the app: `index.html`, `styles.css`, and `app.js`. If the change map shows other files, note them for the next steps.',
              vi: 'Hãy tìm ba tệp của ứng dụng: `index.html`, `styles.css` và `app.js`. Nếu change map cho thấy tệp khác, hãy ghi chú lại để dùng ở các bước sau.'
            }
          },
          {
            type: 'text',
            text: T(
              'You read the plan file in your editor, as above. If your client offers the RPI Workflow canvas, its Plan view opens with the same kind of top-of-plan reading. The panel below shows that view. To open a made-up sample of it, see [Preview the Plan view](#plan-canvas-preview).',
              'Bạn đọc tệp kế hoạch trong editor, như ở trên. Nếu client của bạn có canvas RPI Workflow, màn hình Plan của nó mở đầu bằng phần đọc tương tự ở đầu kế hoạch. Panel bên dưới cho thấy màn hình đó. Để mở một bản mẫu giả lập của nó, xem [Xem trước màn hình Plan](#plan-canvas-preview).'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan: Summary and readiness', 'Plan: Summary và mức độ sẵn sàng'),
            role: T(
              'It opens with the summary and whether the plan is ready, which is the part to read first. The rest of the view is covered in the next step.',
              'Nó mở đầu bằng phần tóm tắt và việc kế hoạch đã sẵn sàng chưa, là phần cần đọc trước. Phần còn lại của màn hình được nói ở bước kế tiếp.'
            ),
            scene: 'canvas-plan',
            parts: HVE.legends['canvas-plan'],
            doIt: [
              T(
                'Read the Executive Summary of your own plan in your editor, as in the steps above.',
                'Đọc Executive Summary của kế hoạch của bạn trong editor, như ở các bước trên.'
              ),
              T(
                'In a Plan view, read the summary and its readiness status before anything else.',
                'Trong màn hình Plan, hãy đọc phần tóm tắt và trạng thái sẵn sàng trước mọi thứ khác.'
              ),
              T(
                'Check whether the summary describes Contoso Workshop Assistant the way you described it.',
                'Kiểm tra xem phần tóm tắt có mô tả Contoso Workshop Assistant đúng như bạn đã mô tả không.'
              )
            ],
            fallback: T(
              'Read the plan file in your editor, or ask Copilot in chat to summarize the saved plan in a few sentences.',
              'Đọc tệp kế hoạch trong editor, hoặc nhờ Copilot trong chat tóm tắt kế hoạch đã lưu trong vài câu.'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'Your first full workflow (HVE Core docs)', vi: 'Quy trình đầy đủ đầu tiên của bạn (tài liệu HVE Core)' }, url: U('urlFirstWorkflow') }]
          },
          {
            type: 'check',
            id: 'plan-read-summary-found',
            kind: 'verify',
            label: {
              en: 'I found the Executive Summary and the Phase Checklist in my plan.',
              vi: 'Tôi đã tìm thấy Executive Summary và Phase Checklist trong kế hoạch của mình.'
            }
          },
          {
            type: 'check',
            id: 'plan-read-summary-files',
            kind: 'requirement',
            label: {
              en: 'I looked at the change map, or the file names in the tasks, and can say which files the plan will create.',
              vi: 'Tôi đã xem change map, hoặc tên các tệp trong các task, và nói được kế hoạch sẽ tạo những tệp nào.'
            }
          }
        ]
      },
      {
        id: 'plan-read-tasks',
        title: { en: 'Follow the Pxx and Pxx-Txx markers', vi: 'Theo dõi các mã Pxx và Pxx-Txx' },
        summary: {
          en: 'Open one task and match the acceptance checklist to the plan.',
          vi: 'Mở một task và đối chiếu danh sách nghiệm thu với kế hoạch.'
        },
        why: {
          en: 'Stable IDs let you point at one piece of the plan, and later phases can refer back to them.',
          vi: 'Các mã ổn định cho phép bạn chỉ vào đúng một phần của kế hoạch, và các phase sau có thể tham chiếu lại.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Plan view, its task IDs and its change map were also read in the Copilot app with the sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Plan, các mã task và change map của nó cũng đã được đọc trong ứng dụng Copilot cùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Each phase has an ID like `P01`. Each task inside a phase has an ID like `P01-T01`. A task lists its Goals, Requirements, Details, References, and Dependencies.',
              vi: 'Mỗi phase có một mã như `P01`. Mỗi task bên trong phase có một mã như `P01-T01`. Một task liệt kê Goals, Requirements, Details, References và Dependencies của nó.'
            }
          },
          {
            type: 'table',
            head: [{ en: 'Marker', vi: 'Mã' }, { en: 'Meaning', vi: 'Ý nghĩa' }],
            rows: [
              [
                { en: '`Pxx`', vi: '`Pxx`' },
                { en: 'A phase: a group of related work with its own goal.', vi: 'Một phase: nhóm công việc liên quan, có mục tiêu riêng.' }
              ],
              [
                { en: '`Pxx-Txx`', vi: '`Pxx-Txx`' },
                { en: 'A task inside a phase.', vi: 'Một task nằm trong một phase.' }
              ],
              [
                { en: '`D1`, `D2`', vi: '`D1`, `D2`' },
                {
                  en: 'A planning decision that needs your answer. You answer one in the next step.',
                  vi: 'Một quyết định lập kế hoạch cần bạn trả lời. Bạn sẽ trả lời một quyết định ở bước tiếp theo.'
                }
              ]
            ]
          },
          {
            type: 'steps',
            items: [
              { en: 'Open one `Pxx-Txx` task in your plan.', vi: 'Mở một task `Pxx-Txx` trong kế hoạch của bạn.' },
              { en: 'Read its Goals, Requirements, and Details.', vi: 'Đọc Goals, Requirements và Details của nó.' },
              {
                en: 'Pick two items from the acceptance checklist in your prompt and find the task that covers each one.',
                vi: 'Chọn hai mục từ danh sách nghiệm thu trong prompt của bạn và tìm task đảm nhiệm từng mục.'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'If an acceptance item has no task, the plan has a gap. Note it: you can raise it when you approve, or in a critique.',
              vi: 'Nếu một mục nghiệm thu không có task nào đảm nhiệm, kế hoạch đang thiếu sót. Hãy ghi chú lại: bạn có thể nêu nó khi phê duyệt, hoặc trong bước critique.'
            }
          },
          {
            type: 'text',
            text: T(
              'You follow the IDs in the plan file in your editor. If your client offers the RPI Workflow canvas, its Plan view turns the IDs into links. The panel below shows that view, and [Preview the Plan view](#plan-canvas-preview) opens a made-up sample of it.',
              'Bạn theo dõi các mã trong tệp kế hoạch ở editor. Nếu client của bạn có canvas RPI Workflow, màn hình Plan của nó biến các mã thành liên kết. Panel bên dưới cho thấy màn hình đó, và [Xem trước màn hình Plan](#plan-canvas-preview) mở một bản mẫu giả lập của nó.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan: Phases and tasks, and Change map', 'Plan: Phases và tasks, và Change map'),
            role: T(
              'It lays the plan out as phases and tasks, and draws the change map. Task IDs such as `P01-T02` are links: hover over one to preview the whole task, or select it to go there.',
              'Nó trình bày kế hoạch thành các phase và task, và vẽ change map. Các mã task như `P01-T02` là liên kết: rê chuột vào một mã để xem trước toàn bộ task, hoặc chọn để đi tới đó.'
            ),
            scene: 'canvas-plan',
            parts: HVE.legends['canvas-plan'],
            doIt: [
              T(
                'Open one `Pxx-Txx` task in your plan file, as in the steps above.',
                'Mở một task `Pxx-Txx` trong tệp kế hoạch của bạn, như ở các bước trên.'
              ),
              T(
                'In a Plan view, hover over a task ID to preview it, then select it to jump to the task.',
                'Trong màn hình Plan, rê chuột vào một mã task để xem trước, rồi chọn để nhảy tới task đó.'
              ),
              T(
                'In the change map, select a changed part to list its tasks, and try **Highlight** on one phase.',
                'Trong change map, chọn một phần thay đổi để liệt kê các task của nó, và thử **Highlight** cho một phase.'
              )
            ],
            fallback: T(
              'Use the plan file in your editor. Search for `P01-T` to jump between tasks, and ask Copilot in chat which task covers an acceptance item.',
              'Dùng tệp kế hoạch trong editor. Tìm `P01-T` để nhảy giữa các task, và hỏi Copilot trong chat task nào đảm nhiệm một mục nghiệm thu.'
            )
          },
          {
            type: 'check',
            id: 'plan-read-tasks-structure',
            kind: 'verify',
            label: {
              en: 'I can see Goals, Requirements, and Details inside a `Pxx-Txx` task.',
              vi: 'Tôi thấy Goals, Requirements và Details bên trong một task `Pxx-Txx`.'
            }
          },
          {
            type: 'check',
            id: 'plan-read-tasks-matched',
            kind: 'requirement',
            label: {
              en: 'I matched two acceptance checklist items to tasks in the plan.',
              vi: 'Tôi đã đối chiếu hai mục trong danh sách nghiệm thu với các task trong kế hoạch.'
            }
          }
        ]
      },
      {
        id: 'plan-answer-decision',
        title: { en: 'Answer a planning decision', vi: 'Trả lời một quyết định lập kế hoạch' },
        summary: {
          en: 'Pick `D1` or `D2` and answer it in your own words.',
          vi: 'Chọn `D1` hoặc `D2` và trả lời bằng lời của bạn.'
        },
        why: {
          en: 'A planning decision marks a choice that shapes the work, and that choice should be yours, not a default.',
          vi: 'Quyết định lập kế hoạch đánh dấu một lựa chọn ảnh hưởng đến cách làm, và lựa chọn đó nên do bạn đưa ra chứ không phải mặc định.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The decision cards (options, Your own answer, Answer, Override, How this was decided and Correct this) were also read in the Copilot app with the sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Các thẻ quyết định (các lựa chọn, Your own answer, Answer, Override, How this was decided và Correct this) cũng đã được đọc trong ứng dụng Copilot cùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Find the **Planning Decisions** table in the plan (`D1`, `D2`, and so on).',
                vi: 'Tìm bảng **Planning Decisions** trong kế hoạch (`D1`, `D2`, v.v.).'
              },
              {
                en: 'Pick one decision. Read its options and the reason Copilot gives.',
                vi: 'Chọn một quyết định. Đọc các lựa chọn và lý do Copilot đưa ra.'
              },
              {
                en: 'Reply in the chat with your choice and one reason, in your own words.',
                vi: 'Trả lời trong chat bằng lựa chọn của bạn kèm một lý do, theo cách nói của bạn.'
              },
              { en: 'Ask Copilot to record your answer in the plan.', vi: 'Nhờ Copilot ghi câu trả lời của bạn vào kế hoạch.' }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Name the decision, your choice and one reason. Example: `D1: Match the full question after normalization. One shared keyword like "lab" must not turn a Lab 2 question into a Lab 1 answer.`',
              vi: 'Nêu quyết định, lựa chọn và lý do. Ví dụ: `D1: Khớp cả câu sau chuẩn hóa. Không để một từ chung như "lab" khiến câu hỏi Lab 2 nhận câu trả lời Lab 1.`'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'You are the decision-maker. If you disagree with Copilot\'s default, say so and give your reason.',
              vi: 'Bạn là người quyết định. Nếu không đồng ý với mặc định của Copilot, hãy nói rõ và nêu lý do.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your plan has no open decisions', vi: 'Nếu kế hoạch của bạn không còn quyết định mở' },
            text: {
              en: 'Some plans list no open decisions, or lay them out differently. In that case, ask Copilot which assumptions it made, then answer one of them.',
              vi: 'Một số kế hoạch không liệt kê quyết định nào còn bỏ ngỏ, hoặc trình bày theo cách khác. Khi đó, hãy hỏi Copilot nó đã đưa ra những giả định nào, rồi trả lời một trong số đó.'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Ask for decisions', vi: 'Hỏi về các quyết định' },
            text: {
              en: 'Which assumptions did you make in this plan that I should confirm? List each one as a decision with its options.',
              vi: 'Trong kế hoạch này, bạn đã đưa ra những giả định nào mà tôi nên xác nhận? Hãy liệt kê từng giả định thành một quyết định kèm các lựa chọn.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot confirms your choice and updates the plan. If it only replies in the chat, ask it to write the answer into the plan file.',
              vi: 'Copilot xác nhận lựa chọn của bạn và cập nhật kế hoạch. Nếu nó chỉ trả lời trong chat, hãy nhờ nó ghi câu trả lời vào tệp kế hoạch.'
            }
          },
          {
            type: 'text',
            text: T(
              'You answer in the chat, as in the steps above. If your client offers the RPI Workflow canvas, a Plan view shows each open decision as a card beside the task it shapes. The panel below shows the card. In a `{{skill:rpi}} phase=full` run you can answer on the card instead, and then choose **Answered in the canvas** if the chat asks the same question.',
              'Bạn trả lời trong chat, như ở các bước trên. Nếu client của bạn có canvas RPI Workflow, màn hình Plan hiển thị mỗi quyết định còn bỏ ngỏ thành một thẻ cạnh task mà nó ảnh hưởng. Panel bên dưới cho thấy thẻ này. Trong lần chạy `{{skill:rpi}} phase=full`, bạn có thể trả lời trên thẻ thay vì trong chat, rồi chọn **Answered in the canvas** nếu chat hỏi cùng một câu.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan: decision cards', 'Plan: các thẻ quyết định'),
            role: T(
              'It lets you answer a planning decision, or override one the agent made, instead of typing the reply in chat. Either way the answer is yours.',
              'Nó cho phép bạn trả lời một quyết định lập kế hoạch, hoặc ghi đè một quyết định do agent đưa ra, thay vì gõ câu trả lời trong chat. Dù theo cách nào, câu trả lời vẫn là của bạn.'
            ),
            scene: 'canvas-decision',
            parts: HVE.legends['canvas-decision'],
            doIt: [
              T(
                'Answer one decision in your own words, as in the steps above. That is a complete answer on its own.',
                'Trả lời một quyết định bằng lời của bạn, như ở các bước trên. Chỉ cần vậy là một câu trả lời đầy đủ.'
              ),
              T(
                'On a canvas, choose an option, add a note with your reason, and select **Answer**. Then send it from **Review and send**.',
                'Trên canvas, chọn một lựa chọn, thêm ghi chú nêu lý do của bạn, rồi chọn **Answer**. Sau đó gửi từ **Review and send**.'
              ),
              T(
                'Once a decision is resolved, its card shows **How this was decided** and **Correct this**. Use **Correct this** if the agent understood you wrongly.',
                'Khi một quyết định đã được giải quyết, thẻ của nó hiển thị **How this was decided** và **Correct this**. Dùng **Correct this** nếu agent hiểu sai ý bạn.'
              ),
              T(
                'To change a decision the agent made for you, select **Override**.',
                'Để đổi một quyết định mà agent đã đưa ra thay bạn, hãy chọn **Override**.'
              )
            ],
            fallback: T(
              'Answer in the chat with your choice and one reason, then ask Copilot to record it in the plan.',
              'Trả lời trong chat bằng lựa chọn của bạn kèm một lý do, rồi nhờ Copilot ghi nó vào kế hoạch.'
            )
          },
          {
            type: 'check',
            id: 'plan-answer-decision-answered',
            kind: 'requirement',
            label: {
              en: 'I answered one planning decision in my own words, with a reason.',
              vi: 'Tôi đã trả lời một quyết định lập kế hoạch bằng lời của mình, kèm một lý do.'
            }
          },
          {
            type: 'check',
            id: 'plan-answer-decision-recorded',
            kind: 'verify',
            label: {
              en: 'I can see my answer in Copilot\'s reply or in the plan\'s Planning Decisions.',
              vi: 'Tôi thấy câu trả lời của mình trong phản hồi của Copilot hoặc trong Planning Decisions của kế hoạch.'
            }
          }
        ]
      },
      {
        id: 'plan-run-phase-critique',
        optional: true,
        title: { en: 'Get a second opinion', vi: 'Xin ý kiến thứ hai' },
        summary: {
          en: 'Ask for a critique of the plan and learn what `PC-xxx` findings mean.',
          vi: 'Nhờ critique kế hoạch và tìm hiểu các phát hiện `PC-xxx` có nghĩa là gì.'
        },
        why: {
          en: 'A critique looks for gaps while changing the plan is still cheap.',
          vi: 'Critique tìm ra chỗ thiếu sót khi việc sửa kế hoạch vẫn còn rẻ.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Plan view\'s Critique card and the Workflow preferences drawer were also seen in the Copilot app\'s sample session. The `Pending: Request` label and Undo come from the guide: they were not clicked on screen. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Thẻ Critique của màn hình Plan và ngăn Workflow preferences cũng đã được xem trong phiên mẫu của ứng dụng Copilot. Nhãn `Pending: Request` và Undo lấy từ hướng dẫn: chưa được bấm thử trên màn hình. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'This step is optional. Skip it if time is short: you can approve the plan without a critique.',
              vi: 'Bước này là tùy chọn. Hãy bỏ qua nếu thiếu thời gian: bạn có thể phê duyệt kế hoạch mà không cần critique.'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.' },
              {
                en: 'Read the findings. Each one has an ID like `PC-001`.',
                vi: 'Đọc các phát hiện. Mỗi phát hiện có một mã như `PC-001`.'
              },
              {
                en: 'For each finding, decide whether to act on it. Critique only reports: it never edits the plan. If you accept a finding, run `{{skill:rpi}} phase=plan` again and name the finding ID, so the plan is revised.',
                vi: 'Với mỗi phát hiện, quyết định xem có xử lý hay không. Critique chỉ báo cáo: nó không bao giờ sửa kế hoạch. Nếu bạn chấp nhận một phát hiện, hãy chạy lại `{{skill:rpi}} phase=plan` và nêu mã của phát hiện đó để kế hoạch được chỉnh sửa.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Critique prompt', vi: 'Prompt critique' },
            text: {
              en: '{{skill:rpi}} phase=critique Check the Contoso Workshop Assistant plan against all seven tests. Are all five sources present? What stops an old citation appearing on the parking answer? Flag gaps and risky assumptions. Do not edit source files.',
              vi: '{{skill:rpi}} phase=critique Đối chiếu kế hoạch Contoso Workshop Assistant với bảy phép thử. Đủ năm nguồn chưa? Làm sao tránh hiện nguồn cũ khi hỏi bãi xe? Nêu thiếu sót và giả định rủi ro. Không sửa tệp nguồn.'
            }
          },
          {
            type: 'table',
            head: [
              { en: 'Finding ID', vi: 'Mã phát hiện' },
              { en: 'Comes from', vi: 'Đến từ' },
              { en: 'What it points at', vi: 'Nó nhắm vào' }
            ],
            rows: [
              [
                { en: '`PC-xxx`', vi: '`PC-xxx`' },
                { en: 'Critique (this module)', vi: 'Critique (module này)' },
                { en: 'A concern about the plan.', vi: 'Một vấn đề về kế hoạch.' }
              ],
              [
                { en: '`RV-xxx`', vi: '`RV-xxx`' },
                { en: 'Review ([Review](#review))', vi: 'Review ([Review](#review))' },
                { en: 'A concern about the code that was built.', vi: 'Một vấn đề về phần code đã được xây dựng.' }
              ]
            ]
          },
          {
            type: 'text',
            text: {
              en: 'A `PC-xxx` finding is advice about the plan, not an order. The critique record also keeps two things apart: whether the critique ran to completion, and what it found.',
              vi: 'Một phát hiện `PC-xxx` là lời khuyên về kế hoạch, không phải mệnh lệnh. Bản ghi critique cũng tách riêng hai điều: critique đã chạy xong chưa, và nó tìm thấy gì.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'A critique file appears under `.copilot-tracking/reviews/plans/` with `PC-xxx` findings. File names and wording can vary by version.',
              vi: 'Một tệp critique xuất hiện trong `.copilot-tracking/reviews/plans/` cùng các phát hiện `PC-xxx`. Tên tệp và cách diễn đạt có thể khác tùy phiên bản.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If you changed the plan after a finding, re-read the parts that changed before you approve it.',
              vi: 'Nếu bạn đã sửa kế hoạch sau một phát hiện, hãy đọc lại những phần đã thay đổi trước khi phê duyệt.'
            }
          },
          {
            type: 'text',
            text: T(
              'You run Critique with the prompt above and read its file in your editor. If your client offers the RPI Workflow canvas, a Plan view also has an **Optional planning phases** card with **Request** for Critique, and once Critique has run, the summary shows its verdict and a Critique card lists the review findings. The panel below shows where Critique is requested in **Workflow preferences**.',
              'Bạn chạy Critique bằng prompt ở trên và đọc tệp của nó trong editor. Nếu client của bạn có canvas RPI Workflow, màn hình Plan còn có thẻ **Optional planning phases** với **Request** cho Critique, và sau khi Critique chạy, phần tóm tắt hiển thị kết luận của nó và một thẻ Critique liệt kê các phát hiện review. Panel bên dưới cho thấy nơi yêu cầu Critique trong **Workflow preferences**.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Workflow preferences, and the Plan view', 'Workflow preferences, và màn hình Plan'),
            role: T(
              'It is where you request the optional Critique phase, a fresh-context check of the plan. The drawing shows the preferences drawer, and the Critique card with the review findings sits in the Plan view.',
              'Đây là nơi bạn yêu cầu phase tùy chọn Critique, một lần kiểm tra kế hoạch trong ngữ cảnh mới. Hình vẽ cho thấy ngăn preferences, còn thẻ Critique với các phát hiện review nằm trong màn hình Plan.'
            ),
            scene: 'canvas-prefs',
            parts: HVE.legends['canvas-prefs'],
            doIt: [
              T(
                'Run Critique with the prompt above, and read the `PC-xxx` findings in the critique file in your editor.',
                'Chạy Critique bằng prompt ở trên, và đọc các phát hiện `PC-xxx` trong tệp critique ở editor của bạn.'
              ),
              T(
                'On a canvas, use **Request** next to Critique in the **Optional planning phases** card of the Plan view, or in **Workflow preferences**.',
                'Trên canvas, dùng **Request** cạnh Critique trong thẻ **Optional planning phases** của màn hình Plan, hoặc trong **Workflow preferences**.'
              ),
              T(
                'A request shows as `Pending: Request`, with **Undo**, and adds to the **Review and send** count until you send it.',
                'Một yêu cầu hiện là `Pending: Request`, kèm **Undo**, và tăng số đếm của **Review and send** cho đến khi bạn gửi.'
              ),
              T(
                'After Critique has run, find the Critique card and its review findings in the Plan view.',
                'Sau khi Critique chạy xong, tìm thẻ Critique và các phát hiện review của nó trong màn hình Plan.'
              )
            ],
            fallback: T(
              'Stay in chat. Run the critique prompt above and read the `PC-xxx` findings in the critique file.',
              'Ở lại trong chat. Chạy prompt critique ở trên và đọc các phát hiện `PC-xxx` trong tệp critique.'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases and finding IDs (HVE Core docs)', vi: 'Các phase RPI và mã phát hiện (tài liệu HVE Core)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'plan-run-phase-critique-file',
            kind: 'verify',
            label: {
              en: 'A critique file exists under `.copilot-tracking/reviews/plans/`.',
              vi: 'Có một tệp critique trong `.copilot-tracking/reviews/plans/`.'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-critique-read',
            kind: 'requirement',
            label: {
              en: 'I read at least one `PC-xxx` finding and decided whether to act on it.',
              vi: 'Tôi đã đọc ít nhất một phát hiện `PC-xxx` và quyết định có xử lý hay không.'
            }
          }
        ]
      },
      HVE.canvasPreview('plan-canvas-preview', [
        {
          stage: 'Plan', scene: 'canvas-plan',
          doIt: [
            T('Open the sample session and ask for its Plan stage.', 'Mở phiên mẫu và yêu cầu giai đoạn Plan của nó.'),
            T('Find the four numbered parts, and hover over a task ID to preview it.', 'Tìm bốn phần được đánh số, và rê chuột vào một mã task để xem trước.'),
            T('Compare with your own plan file in the editor.', 'So sánh với tệp kế hoạch của chính bạn trong editor.')
          ],
          fallback: T('Skip the canvas. Open your plan file in the editor and look for the summary, the Planning Decisions, and the `Pxx-Txx` tasks.', 'Bỏ qua canvas. Mở tệp kế hoạch của bạn trong editor và tìm phần tóm tắt, Planning Decisions và các task `Pxx-Txx`.')
        }
      ], T('The sample Plan view shows a summary, a decision card, phases with tasks, and a change map.', 'Màn hình Plan của phiên mẫu hiển thị phần tóm tắt, một thẻ quyết định, các phase kèm task và một change map.')),
      {
        id: 'plan-approve',
        title: { en: 'Approve the plan in your own words', vi: 'Phê duyệt kế hoạch bằng lời của bạn' },
        summary: {
          en: 'Say that you accept the plan and that nothing should be built yet.',
          vi: 'Nói rõ bạn chấp nhận kế hoạch và chưa được xây dựng bất cứ thứ gì.'
        },
        why: {
          en: 'Approval is a human decision: it says you read the plan and accept its scope.',
          vi: 'Phê duyệt là quyết định của con người: nó cho biết bạn đã đọc kế hoạch và chấp nhận phạm vi của nó.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Look back at the plan. If something still bothers you, ask Copilot to change it first. Also check the plan\'s readiness note near the end: if it says the plan is not ready, or if a critique has flagged a blocking concern, resolve that before you approve.',
                vi: 'Nhìn lại kế hoạch. Nếu còn điều gì khiến bạn băn khoăn, hãy nhờ Copilot sửa trước. Hãy xem cả ghi chú về mức độ sẵn sàng của kế hoạch ở gần cuối: nếu nó nói kế hoạch chưa sẵn sàng, hoặc một critique đã nêu một vấn đề chặn, hãy xử lý trước khi phê duyệt.'
              },
              {
                en: 'Write one short message in the chat that says what you approve.',
                vi: 'Viết một tin nhắn ngắn trong chat nói rõ bạn phê duyệt điều gì.'
              },
              {
                en: 'Say clearly that Copilot must not start implementing yet.',
                vi: 'Nói rõ rằng Copilot chưa được bắt đầu triển khai.'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'For example: "I read the plan and I approve it, including my answer to D1. Do not implement anything yet." Use your own words instead of copying this.',
              vi: 'Ví dụ: "Tôi đã đọc kế hoạch và tôi phê duyệt nó, gồm cả câu trả lời của tôi cho D1. Chưa triển khai bất cứ thứ gì." Hãy dùng lời của bạn thay vì chép nguyên văn.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Approving is not implementing. Do not start the Implement phase yet. It comes next, in [Implement](#implement).',
              vi: 'Phê duyệt không phải là triển khai. Chưa chạy phase Implement. Nó sẽ đến ngay sau, ở [Implement](#implement).'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot acknowledges your approval and does not create any source file. If it offers to start implementing, decline.',
              vi: 'Copilot ghi nhận sự phê duyệt của bạn và không tạo tệp nguồn nào. Nếu nó đề nghị bắt đầu triển khai, hãy từ chối.'
            }
          },
          {
            type: 'check',
            id: 'plan-approve-written',
            kind: 'requirement',
            label: { en: 'I wrote my approval in my own words.', vi: 'Tôi đã viết lời phê duyệt bằng chính lời của mình.' }
          },
          {
            type: 'check',
            id: 'plan-approve-no-start',
            kind: 'verify',
            label: {
              en: 'Copilot did not start implementing after my approval.',
              vi: 'Copilot không bắt đầu triển khai sau khi tôi phê duyệt.'
            }
          }
        ]
      },
      {
        id: 'plan-confirm-no-source',
        title: { en: 'Confirm nothing was built yet', vi: 'Xác nhận chưa có gì được xây dựng' },
        summary: {
          en: 'Check that planning created no source files, and keep the plan path for the next module.',
          vi: 'Kiểm tra rằng việc lập kế hoạch không tạo tệp nguồn nào, và giữ lại đường dẫn của kế hoạch cho module tiếp theo.'
        },
        why: {
          en: 'A clean folder proves planning stayed planning, and Implement starts from the approved plan.',
          vi: 'Thư mục sạch chứng tỏ phase lập kế hoạch chỉ dừng ở kế hoạch, và Implement sẽ bắt đầu từ kế hoạch đã được phê duyệt.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open a separate terminal (or your editor\'s terminal) inside `contoso-assistant`.',
                vi: 'Mở một terminal riêng (hoặc terminal của editor) bên trong `contoso-assistant`.'
              },
              { en: 'Run the command below.', vi: 'Chạy lệnh bên dưới.' },
              {
                en: 'Copy the path of your plan file under `.copilot-tracking/plans/<date>/`. You give it to Copilot in [Implement](#implement).',
                vi: 'Sao chép đường dẫn của tệp kế hoạch trong `.copilot-tracking/plans/<date>/`. Bạn sẽ đưa nó cho Copilot ở [Implement](#implement).'
              }
            ]
          },
          { type: 'command', label: { en: 'List what changed in the folder', vi: 'Liệt kê những gì đã thay đổi trong thư mục' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: '`git status` lists no `index.html`, `styles.css`, or `app.js`. You may see `.gitignore` as untracked: that is the file you made in M3. `.copilot-tracking/` is ignored, so your plan does not appear in the list.',
              vi: '`git status` không liệt kê `index.html`, `styles.css` hay `app.js`. Bạn có thể thấy `.gitignore` ở trạng thái chưa theo dõi: đó là tệp bạn tạo ở M3. `.copilot-tracking/` bị bỏ qua nên kế hoạch của bạn không xuất hiện trong danh sách.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If one of those files exists, Copilot went past planning. Ask it what created the file, then delete the file yourself so Implement starts from the plan.',
              vi: 'Nếu một trong các tệp đó đã tồn tại, Copilot đã đi quá phạm vi lập kế hoạch. Hãy hỏi nó điều gì đã tạo ra tệp, rồi tự xóa tệp để Implement bắt đầu từ kế hoạch.'
            }
          },
          {
            type: 'text',
            text: { en: 'Next: [Implement](#implement).', vi: 'Tiếp theo: [Implement](#implement).' }
          },
          {
            type: 'check',
            id: 'plan-confirm-no-source-clean',
            kind: 'verify',
            label: {
              en: 'No `index.html`, `styles.css`, or `app.js` exists in my `contoso-assistant` folder.',
              vi: 'Không có `index.html`, `styles.css` hay `app.js` nào trong thư mục `contoso-assistant` của tôi.'
            }
          },
          {
            type: 'check',
            id: 'plan-confirm-no-source-path',
            kind: 'requirement',
            label: {
              en: 'I copied the path of my plan file for the next module.',
              vi: 'Tôi đã sao chép đường dẫn của tệp kế hoạch để dùng cho module tiếp theo.'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
