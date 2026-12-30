/* M4 Frame the idea: sharpen the Contoso Workshop Assistant idea with Challenge and optional Research before planning. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var app = HVE.spec.assistant;
  var experiment = app.sources + '\n\nWhere is Lab 1?\nDo I need Azure?\nIs parking free?';
  var T = function (en, vi) { return { en: en, vi: vi }; };
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'frame',
    group: 'core',
    title: { en: 'Frame the idea', vi: 'Làm rõ ý tưởng' },
    summary: {
      en: 'Try answering as the assistant. Use Challenge and, optionally, Research to decide what counts as a trustworthy answer.',
      vi: 'Thử trả lời như một trợ lý. Dùng Challenge và tùy chọn Research để xác định khi nào câu trả lời đáng tin.'
    },
    goal: T(
      'Sharpen the Contoso Workshop Assistant idea with a Challenge phase, and optionally Research, without writing any source code.',
      'Làm ý tưởng Contoso Workshop Assistant sắc nét hơn bằng phase Challenge, và tùy chọn Research, mà không viết mã nguồn nào.'
    ),
    produces: [
      T('A comparison of AI answers with their sources', 'Đối chiếu câu trả lời của AI với nguồn'),
      T('A Challenge file in .copilot-tracking/challenges/', 'Một tệp Challenge trong .copilot-tracking/challenges/'),
      T('Optional: a research file in .copilot-tracking/research/', 'Tùy chọn: một tệp research trong .copilot-tracking/research/')
    ],
    needs: [
      T('Module 3 done: contoso-assistant is open in a session', 'Đã xong module 3: contoso-assistant đang mở trong một phiên'),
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
          en: 'This module does not use the RPI Workflow canvas. A single `phase=challenge` or `phase=research` run does not create an RPI session, so the canvas has nothing to connect to. Learners connect it to their own session in M8.',
          vi: 'Module này không dùng canvas RPI Workflow. Một lượt `phase=challenge` hay `phase=research` chạy đơn lẻ không tạo phiên RPI, nên canvas không có gì để kết nối. Học viên kết nối canvas với phiên của chính mình ở M8.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which Challenge question made them rethink part of the Contoso Workshop Assistant idea, and what they answered.',
          vi: 'Điểm kiểm tra: hỏi cả lớp câu hỏi Challenge nào khiến họ nghĩ lại về một phần ý tưởng Contoso Workshop Assistant, và họ đã trả lời thế nào.'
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
            'The Copilot App practice run saved a partial Challenge: we skipped a question and carried an ambiguity into Plan. Optional Research, the App skill picker, and the CLI and VS Code routes were not tested. For saved paths and the `C#` and `W#` evidence labels, see the RPI guide.',
            'Lượt thực hành bằng Copilot App đã lưu một bản Challenge chưa hoàn chỉnh: nhóm bỏ qua một câu hỏi và chuyển một điểm chưa rõ sang Plan. Chưa thử Research tùy chọn, bộ chọn skill trong App hay các route CLI và VS Code. Xem hướng dẫn RPI để biết đường dẫn lưu và nhãn bằng chứng `C#`, `W#`.'
          ),
          source: 'urlRpi',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'In [M3](#first-rpi) you only asked a question. From here you start real work on Contoso Workshop Assistant, but you still write no code. Before Plan, RPI has two optional phases that only read, think, and write notes.',
              vi: 'Ở [M3](#first-rpi) bạn mới chỉ đặt một câu hỏi. Từ đây bạn bắt đầu làm việc thật với Contoso Workshop Assistant, nhưng vẫn chưa viết dòng code nào. Trước Plan, RPI có hai phase tùy chọn chỉ đọc, suy nghĩ và ghi chú.'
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
              { en: 'Open your `contoso-assistant` folder in your client.', vi: 'Mở thư mục `contoso-assistant` trong client của bạn.' },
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
              en: 'My `contoso-assistant` folder is open in my client, in a new chat.',
              vi: 'Thư mục `contoso-assistant` của tôi đang mở trong client, trong một cuộc chat mới.'
            }
          }
        ]
      },
      {
        id: 'frame-test-sources',
        title: T('Test Copilot against five workshop documents', 'Thử Copilot với năm tài liệu workshop'),
        why: T(
          'A convincing answer can still be wrong. Decide what evidence you expect before you read the AI response.',
          'Câu trả lời thuyết phục vẫn có thể sai. Hãy xác định trước bằng chứng cần có rồi mới đọc câu trả lời của AI.'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Read the five fictional documents below. Predict the room, the Azure requirement and whether parking is free. These are the complete documents, not files to download.',
              'Đọc năm tài liệu giả lập dưới đây. Dự đoán phòng học, yêu cầu Azure và việc đỗ xe có miễn phí không. Đây là toàn văn, không cần tải tệp.'
            )
          },
          { type: 'code', label: T('Contoso source pack', 'Bộ tài liệu Contoso'), value: app.sources },
          {
            type: 'prompt',
            label: T('Send in Copilot Chat without a skill', 'Gửi vào Copilot Chat không dùng skill'),
            text: T(
              'Act as Contoso Workshop Assistant. Use only these documents. Answer the three questions in English with the source filename for each answer. For missing facts say "Not in the workshop materials." without a citation. No tools or edits.\n\n' + experiment,
              'Đóng vai Contoso Workshop Assistant. Chỉ dùng các tài liệu này. Trả lời ba câu hỏi bằng tiếng Anh kèm tên tệp nguồn cho từng câu. Nếu thiếu dữ kiện, nói "Not in the workshop materials." và không dẫn nguồn. Không dùng công cụ hay sửa tệp.\n\n' + experiment
            )
          },
          {
            type: 'expect',
            text: T(
              'Room A (`agenda.md`), no Azure subscription (`prerequisites.md`), then no parking information. If Copilot invents a price or a source, record that as a failed case. Start a fresh chat for Challenge.',
              'Room A (`agenda.md`), không cần đăng ký Azure (`prerequisites.md`), rồi không có thông tin bãi xe. Nếu Copilot bịa giá hoặc nguồn, ghi lại ca chưa đạt. Mở chat mới cho Challenge.'
            )
          },
          {
            type: 'callout', kind: 'note',
            text: T(
              'Copilot is the AI in this experiment. To make its behavior easy to test, the app you build next uses fixed matching rules and the same English sources embedded in `app.js`. It does not call a model.',
              'Copilot là AI trong thử nghiệm này. Để dễ kiểm tra hành vi, ứng dụng tiếp theo dùng quy tắc cố định và cùng bộ nguồn tiếng Anh nhúng trong `app.js`, không gọi model.'
            )
          },
          {
            type: 'check', id: 'frame-sources-compared', kind: 'verify',
            label: T('I checked the two citations and noted how Copilot handled missing evidence.', 'Tôi đã kiểm tra hai nguồn và ghi cách Copilot xử lý khi thiếu bằng chứng.')
          }
        ]
      },
      {
        id: 'frame-run-phase-challenge',
        title: { en: 'Challenge the idea', vi: 'Thử thách ý tưởng' },
        summary: {
          en: 'Let Copilot question the Contoso Workshop Assistant idea, one question at a time.',
          vi: 'Để Copilot đặt câu hỏi về ý tưởng Contoso Workshop Assistant, mỗi lượt một câu.'
        },
        why: {
          en: 'A sharp question now is cheaper than a wrong assumption buried inside a plan.',
          vi: 'Một câu hỏi sắc bén lúc này rẻ hơn nhiều so với một giả định sai nằm sâu trong kế hoạch.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide and a Copilot app practice run, where Challenge ran in chat and saved its log under `.copilot-tracking/challenges/`. In a later pilot, a standalone Challenge did not create an RPI session, so the RPI Workflow canvas could not connect. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn skill RPI và lượt thực hành trong ứng dụng Copilot: Challenge chạy trong chat và lưu nhật ký vào `.copilot-tracking/challenges/`. Trong một lượt pilot sau đó, Challenge chạy đơn lẻ không tạo phiên RPI, nên canvas RPI Workflow không kết nối được. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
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
              en: '{{skill:rpi}} phase=challenge ' + app.brief.en + '\n\nChallenge this idea. Ask me one question at a time. I may skip any question.',
              vi: '{{skill:rpi}} phase=challenge ' + app.brief.vi + '\n\nHãy thử thách ý tưởng này. Hỏi tôi từng câu một. Tôi có thể bỏ qua bất kỳ câu nào.'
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
                en: 'In your editor or file explorer, open the `.copilot-tracking/challenges/` folder inside `contoso-assistant`.',
                vi: 'Trong editor hoặc trình quản lý tệp, mở thư mục `.copilot-tracking/challenges/` bên trong `contoso-assistant`.'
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
            label: { en: 'Or list the files from a separate terminal, inside `contoso-assistant`', vi: 'Hoặc liệt kê các tệp từ một terminal riêng, bên trong `contoso-assistant`' },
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
              en: 'The exact file names, folder layout, and wording depend on your HVE Core version, and HVE Core changes quickly. Look for any new file under `.copilot-tracking/`. If you cannot find one, check that your client is in the `contoso-assistant` folder and ask Copilot where it saved the notes.',
              vi: 'Tên tệp, cách bố trí thư mục và cách diễn đạt chính xác phụ thuộc vào phiên bản HVE Core của bạn, và HVE Core thay đổi rất nhanh. Hãy tìm bất kỳ tệp mới nào trong `.copilot-tracking/`. Nếu không thấy, hãy kiểm tra client đang ở thư mục `contoso-assistant` và hỏi Copilot nó đã lưu ghi chú ở đâu.'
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
        title: T('Research how to match questions', 'Nghiên cứu cách đối chiếu câu hỏi'),
        summary: {
          en: 'Compare two ways to handle a question that almost matches a known one.',
          vi: 'So sánh hai cách xử lý một câu hỏi gần giống câu đã biết.'
        },
        why: {
          en: 'Evidence beats guesses, and Research changes no source files.',
          vi: 'Bằng chứng đáng tin hơn phỏng đoán, và Research không sửa tệp nguồn nào.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE first-research guide. Optional Research was not run in the Copilot app practice run, and the CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn first-research của HVE. Research tùy chọn chưa được chạy trong lượt thực hành bằng ứng dụng Copilot, và client CLI, VS Code cũng chưa được chạy.'
          ),
          source: 'urlFirstResearch',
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
                en: 'Run the command below from a separate terminal, inside `contoso-assistant`.',
                vi: 'Chạy lệnh bên dưới từ một terminal riêng, bên trong `contoso-assistant`.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Research prompt', vi: 'Prompt Research' },
            text: {
              en: '{{skill:rpi}} phase=research Compare matching normalized full questions with matching keywords in an offline HTML/CSS/JS assistant. How do we cite the source for Lab 1 without guessing a room for Lab 2? Cover keyboard submission and announcing changed answers. Cite evidence. Do not edit source files.',
              vi: '{{skill:rpi}} phase=research So sánh khớp cả câu sau chuẩn hóa với khớp từ khóa cho trợ lý HTML/CSS/JS ngoại tuyến. Làm sao dẫn nguồn Lab 1 mà không đoán phòng Lab 2? Xem xét gửi bằng bàn phím và thông báo câu trả lời mới. Dẫn bằng chứng. Không sửa tệp nguồn.'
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
              'Read your research file in the editor: find the summary, the findings, and one `C#` and one `W#` label.',
              'Đọc tệp research trong editor: tìm phần tóm tắt, các phát hiện, một nhãn `C#` và một nhãn `W#`.'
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
              en: 'Write one or two sentences in your own words, in a notes app or on paper. Keep them outside `contoso-assistant`: the folder stays free of source files until Implement.',
              vi: 'Viết một hoặc hai câu bằng lời của bạn, trong ứng dụng ghi chú hoặc trên giấy. Giữ chúng bên ngoài `contoso-assistant`: thư mục này sẽ không có tệp nguồn nào cho đến khi Implement.'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'One thing Challenge made clearer about Contoso Workshop Assistant.',
                vi: 'Một điều Challenge đã làm rõ hơn về Contoso Workshop Assistant.'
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
