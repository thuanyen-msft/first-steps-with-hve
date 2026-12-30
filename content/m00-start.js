/* M0 "Start here": how the lab works, what HVE and RPI are, the roadmap, and a short safety note. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'start',
    group: 'core',
    title: T('Start here', 'Bắt đầu tại đây'),
    summary: T(
      'Learn how the lab works, what HVE and RPI are, and what you will build before you install anything.',
      'Tìm hiểu cách dùng bài lab, HVE và RPI là gì, và bạn sẽ xây dựng gì, trước khi cài đặt bất cứ thứ gì.'
    ),
    goal: T(
      'Explain what HVE and RPI are, pick your language and route, and know the path you will follow.',
      'Giải thích HVE và RPI là gì, chọn ngôn ngữ và route, và nắm lộ trình bạn sẽ đi.'
    ),
    produces: [
      T('Your language and route, saved in this browser', 'Ngôn ngữ và route của bạn, lưu trong trình duyệt này'),
      T('A map of the Core and Hero paths', 'Bản đồ lộ trình Core và Hero')
    ],
    needs: [T('Only a web browser', 'Chỉ cần một trình duyệt web')],
    done: [
      T('You chose a language and a route', 'Bạn đã chọn ngôn ngữ và route'),
      T('You can name the four core phases', 'Bạn nêu được tên bốn phase cốt lõi')
    ],
    facilitator: {
      minutes: 10,
      preflight: [
        T('A GitHub account with Copilot access.', 'Tài khoản GitHub có quyền dùng Copilot.'),
        T('Network access to GitHub and the plugin marketplace.', 'Truy cập mạng tới GitHub và plugin marketplace.'),
        T('One client installed: Copilot App, Copilot CLI, or VS Code.', 'Đã cài một client: Copilot App, Copilot CLI hoặc VS Code.'),
        T('The organization\'s Copilot policy and usage limits are checked.', 'Đã kiểm tra chính sách Copilot và giới hạn sử dụng của tổ chức.')
      ],
      talkingPoints: [
        T(
          'Show how to change language, route and appearance. On phones, open **Menu** for language and route. Each route has its own checklist in this browser.',
          'Chỉ cách đổi ngôn ngữ, route và giao diện. Trên điện thoại, mở **Menu** để đổi ngôn ngữ và route. Mỗi route có danh sách riêng trong trình duyệt này.'
        ),
        T(
          'Agree on the target: Core path (M1 to M7) for everyone, Hero path (M8 to M10) for those who finish early.',
          'Thống nhất mục tiêu: lộ trình Core (M1 đến M7) cho tất cả mọi người, lộ trình Hero (M8 đến M10) cho ai xong sớm.'
        ),
        T(
          'Say once, in one sentence, that canvases are optional preview side panels and nobody needs one to finish. They are introduced where they first help.',
          'Chỉ nói một lần, trong một câu, rằng canvas là các bảng bên cạnh dạng preview và không bắt buộc, không ai cần dùng canvas để hoàn thành bài lab. Canvas được giới thiệu ở chỗ nó bắt đầu có ích.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who is blocked right now?" Fix sign-in and Copilot access problems before module 1.',
          'Điểm kiểm tra: hỏi cả lớp, "Ai đang bị kẹt?" Xử lý lỗi đăng nhập và quyền truy cập Copilot trước khi vào module 1.'
        ),
        T(
          'Checkpoint: ask the room to name the four core phases out loud.',
          'Điểm kiểm tra: mời cả lớp nói to bốn phase cốt lõi.'
        )
      ]
    },
    steps: [
      {
        id: 'start-how-it-works',
        title: T('How this lab works', 'Cách dùng bài lab này'),
        summary: T(
          'Contoso is a fictional technology partner that runs training and builds enterprise AI solutions. Today you are helping its trainers.',
          'Contoso là đối tác công nghệ giả định, chuyên đào tạo và xây dựng giải pháp AI cho doanh nghiệp. Hôm nay bạn hỗ trợ đội đào tạo.'
        ),
        why: T(
          'Every step ends with check marks, so knowing how they work keeps you from getting lost.',
          'Mỗi bước kết thúc bằng các dấu tích, nên hiểu cách chúng hoạt động giúp bạn không bị lạc.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The App side panel for canvases is stated in the canvas guide, and Node.js 22 for npm installs on the Copilot CLI install page. The lab controls are this site\'s own. No client was run.',
            'Khung bên cạnh của App dành cho canvas được nêu trong hướng dẫn canvas, còn Node.js 22 cho cài bằng npm nằm trong trang cài Copilot CLI. Các nút điều khiển của bài lab là của site này. Chưa chạy client nào.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: T('Contoso Workshop Assistant', 'Trợ lý workshop của Contoso'),
            text: T(
              '“Where is Lab 1?” Learners keep asking, and trainers keep looking up the same agenda. Test how Copilot answers from five short documents. Build an offline prototype that cites a source or says it does not know. Then the room changes.',
              '“Lab 1 ở đâu?” Học viên hỏi liên tục, giảng viên phải tra lịch nhiều lần. Thử cho Copilot trả lời từ năm tài liệu ngắn. Xây bản mẫu ngoại tuyến biết dẫn nguồn hoặc nói khi không biết. Sau đó phòng học thay đổi.'
            )
          },
          {
            type: 'steps',
            items: [
              T(
                'Use **EN / VI** in the header or the mobile **Menu**. Both workshops share your language and appearance, but keep separate checklists.',
                'Dùng **EN / VI** ở đầu trang hoặc trong **Menu** trên điện thoại. Hai workshop dùng chung ngôn ngữ và giao diện nhưng có danh sách riêng.'
              ),
              T(
                'Choose your route with the **App / CLI / VS Code** buttons. Steps, commands, and prompts change to match, and progress is tracked separately for each route.',
                'Chọn route bằng các nút **App / CLI / VS Code**. Các bước, lệnh và prompt sẽ đổi theo, và tiến độ được theo dõi riêng cho từng route.'
              ),
              T(
                'Tick each check mark when it is true. A step is done when all of its checks are ticked. **Mark step complete** ticks them all for you.',
                'Tích từng dấu tích khi điều đó đúng. Một bước hoàn thành khi mọi dấu tích của nó đã được tích. Nút **Đánh dấu hoàn thành bước** sẽ tích hết giúp bạn.'
              ),
              T(
                'Use **Copy** on prompts and commands, then paste them into your client or terminal.',
                'Dùng nút **Sao chép** trên các prompt và lệnh, rồi dán vào client hoặc terminal của bạn.'
              ),
              T(
                'Blocked by your plan or organization? Use **Skip this step**. Skipped steps count as resolved and stay listed at the end so you can come back.',
                'Bị chặn bởi gói dịch vụ hoặc chính sách của tổ chức? Dùng **Bỏ qua bước này**. Bước đã bỏ qua được tính là đã xử lý và vẫn được liệt kê ở cuối để bạn quay lại sau.'
              ),
              T(
                'Come back later and press **Continue where I left off** at the top of the page.',
                'Khi quay lại, nhấn **Tiếp tục từ chỗ đang dừng** ở đầu trang.'
              )
            ]
          },
          {
            type: 'table',
            head: [T('Route', 'Route'), T('Pick it when', 'Chọn khi'), T('You need', 'Bạn cần')],
            rows: [
              [
                T('GitHub Copilot App', 'GitHub Copilot App'),
                T('You want a desktop app with agentic sessions and a side panel for canvases.', 'Bạn muốn một ứng dụng desktop có phiên agent và khung bên cạnh để hiển thị canvas.'),
                T('The app installed and signed in.', 'Đã cài ứng dụng và đăng nhập.')
              ],
              [
                T('Copilot CLI', 'Copilot CLI'),
                T('You like working in a terminal.', 'Bạn quen làm việc trong terminal.'),
                T('A terminal, and Node.js 22 or later if you install with npm.', 'Một terminal, và Node.js 22 trở lên nếu cài bằng npm.')
              ],
              [
                T('VS Code', 'VS Code'),
                T('You want to stay inside your editor.', 'Bạn muốn làm việc ngay trong trình soạn thảo.'),
                T('VS Code with GitHub Copilot Chat, signed in.', 'VS Code có GitHub Copilot Chat và đã đăng nhập.')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Your progress is stored only in this browser (local storage). Nothing is sent anywhere. Clearing site data, or using a different browser, starts you from zero.',
              'Tiến độ của bạn chỉ được lưu trong trình duyệt này (local storage). Không có gì được gửi đi đâu cả. Xóa dữ liệu trang web, hoặc dùng trình duyệt khác, sẽ khiến bạn bắt đầu lại từ đầu.'
            )
          },
          {
            type: 'check',
            id: 'start-how-it-works-language',
            kind: 'requirement',
            label: T('I chose my language (EN or VI).', 'Tôi đã chọn ngôn ngữ (EN hoặc VI).')
          },
          {
            type: 'check',
            id: 'start-how-it-works-route',
            kind: 'requirement',
            label: T('I chose my route (App, CLI, or VS Code).', 'Tôi đã chọn route (App, CLI hoặc VS Code).')
          }
        ]
      },
      {
        id: 'start-what-is-hve',
        title: T('HVE and RPI at a glance', 'HVE và RPI trong một cái nhìn'),
        summary: T(
          'HVE Core adds a structured workflow to GitHub Copilot. RPI is its main loop.',
          'HVE Core bổ sung một quy trình có cấu trúc cho GitHub Copilot. RPI là vòng lặp chính của nó.'
        ),
        why: T(
          'You will type the same few commands all day, so it pays to know what each phase is for.',
          'Bạn sẽ gõ đi gõ lại vài lệnh này cả ngày, nên hiểu mỗi phase để làm gì là rất đáng.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI guide and the install guide: what HVE Core packages, the four core phases, the saved files and fresh-context review. No client screen was run.',
            'Đối chiếu với hướng dẫn RPI và hướng dẫn cài đặt: HVE Core đóng gói gì, bốn phase cốt lõi, các tệp được lưu và review với ngữ cảnh mới. Chưa chạy màn hình client nào.'
          ),
          source: 'urlRpi',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              '**HVE Core** (Hypervelocity Engineering) packages skills, instructions, specialist subagents, and canvases for GitHub Copilot. You install it as a **plugin**, and each capability is a **skill** you call with a slash command. The skill you will use most is `rpi`.',
              '**HVE Core** (Hypervelocity Engineering) đóng gói skill, instruction, subagent chuyên biệt và canvas cho GitHub Copilot. Bạn cài nó dưới dạng **plugin**, và mỗi khả năng là một **skill** gọi bằng lệnh slash. Skill bạn dùng nhiều nhất là `rpi`.'
            )
          },
          {
            type: 'text',
            text: T(
              'RPI runs one task through four core phases. Plan, Implement, and Review each save a file, so the next phase (or a fresh session) can pick up from disk instead of from chat memory.',
              'RPI đưa một tác vụ đi qua bốn phase cốt lõi. Plan, Implement và Review đều lưu lại một tệp, nên phase kế tiếp (hoặc một phiên mới) có thể làm tiếp từ ổ đĩa thay vì từ trí nhớ của chat.'
            )
          },
          {
            type: 'table',
            head: [T('Phase', 'Phase'), T('What it does', 'Làm gì'), T('Saved to', 'Lưu vào')],
            rows: [
              [
                T('Plan (`phase=plan`)', 'Plan (`phase=plan`)'),
                T('Inspects your project and writes a plan, then stops before any edits.', 'Xem xét dự án của bạn và viết kế hoạch, rồi dừng lại trước khi sửa bất cứ thứ gì.'),
                T('`.copilot-tracking/plans/`', '`.copilot-tracking/plans/`')
              ],
              [
                T('Implement (`phase=implement`)', 'Implement (`phase=implement`)'),
                T('Carries out only the approved tasks and records what it changed and checked.', 'Chỉ thực hiện các tác vụ đã được duyệt và ghi lại những gì đã đổi và đã kiểm tra.'),
                T('`.copilot-tracking/changes/`', '`.copilot-tracking/changes/`')
              ],
              [
                T('Review (`phase=review`)', 'Review (`phase=review`)'),
                T('By default, a reviewer with fresh context checks the work against the plan.', 'Mặc định, một reviewer có ngữ cảnh mới kiểm tra công việc so với kế hoạch.'),
                T('`.copilot-tracking/reviews/logs/`', '`.copilot-tracking/reviews/logs/`')
              ],
              [
                T('Follow-up', 'Follow-up'),
                T('You decide what to fix now, what to investigate, and what to defer.', 'Bạn quyết định việc nào sửa ngay, việc nào điều tra thêm, việc nào để sau.'),
                T('Back into the saved plan as new phases, or nothing saved if you close out', 'Quay lại kế hoạch đã lưu dưới dạng các phase mới, hoặc không lưu gì nếu bạn đóng việc')
              ]
            ]
          },
          {
            type: 'expect',
            scene: 'rpi-rail',
            text: T(
              'Plan, Implement, Review, and Follow-up form the main row. Challenge, Research, Critique, Refine, and Walkthrough are optional phases you add when they help.',
              'Plan, Implement, Review và Follow-up tạo thành hàng chính. Challenge, Research, Critique, Refine và Walkthrough là các phase tùy chọn, bạn thêm vào khi cần.'
            )
          },
          {
            type: 'callout',
            kind: 'why',
            title: T('Why save files?', 'Vì sao phải lưu tệp?'),
            text: T(
              'Because plans and reviews live on disk, a reviewer can check the work without inheriting the author\'s reasoning. That is the point of fresh-context review.',
              'Vì kế hoạch và kết quả review nằm trên ổ đĩa, reviewer có thể kiểm tra công việc mà không bị ảnh hưởng bởi lập luận của người viết. Đó chính là ý nghĩa của review với ngữ cảnh mới.'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('Understanding the RPI workflow', 'Tìm hiểu quy trình RPI'), url: U('urlRpi') },
              { label: T('Why the RPI workflow works', 'Vì sao quy trình RPI hiệu quả'), url: U('urlWhyRpi') }
            ]
          },
          {
            type: 'check',
            id: 'start-what-is-hve-phases',
            kind: 'verify',
            label: T(
              'I can name the four core phases: Plan, Implement, Review, and Follow-up.',
              'Tôi có thể nêu tên bốn phase cốt lõi: Plan, Implement, Review và Follow-up.'
            )
          }
        ]
      },
      {
        id: 'start-canvases',
        title: T('Canvases: optional side panels', 'Canvas: các bảng bên cạnh, không bắt buộc'),
        summary: T(
          'HVE ships three canvases that show your work beside the chat. You never need one to finish this lab.',
          'HVE có ba canvas hiển thị công việc của bạn bên cạnh chat. Bạn không cần canvas nào để hoàn thành bài lab này.'
        ),
        why: T(
          'The word canvas appears in many steps. Knowing now what it is, and that it is optional, keeps it from becoming a blocker.',
          'Từ canvas xuất hiện ở nhiều bước. Biết ngay từ bây giờ canvas là gì, và nó không bắt buộc, giúp nó không trở thành chướng ngại.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guides. The three canvases were opened in the Copilot app and their screens were read. The CLI and VS Code clients were not run.',
            'Đối chiếu với các hướng dẫn canvas của HVE. Cả ba canvas đã được mở trong ứng dụng Copilot và các màn hình của chúng đã được đọc. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'A **canvas** is a panel that opens beside the chat. It shows files that HVE saved, such as a plan or a review, as a page that is easy to read. Some canvases also let you answer questions or leave feedback, and they pass that back to the chat.',
              'Một **canvas** là một bảng mở bên cạnh chat. Nó hiển thị các tệp HVE đã lưu, như kế hoạch hay kết quả review, dưới dạng một trang dễ đọc. Một số canvas còn cho bạn trả lời câu hỏi hoặc để lại phản hồi, rồi chuyển lại cho chat.'
            )
          },
          {
            type: 'table',
            head: [T('Canvas', 'Canvas'), T('What it shows', 'Hiển thị gì'), T('How it opens', 'Mở bằng cách nào')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('The session that `{{skill:rpi}} phase=full` is working on, one phase at a time.', 'Phiên mà `{{skill:rpi}} phase=full` đang làm, từng phase một.'),
                T('`{{skill:rpi}} phase=full` opens it when your client offers canvases. You can also ask Copilot to open it.', '`{{skill:rpi}} phase=full` mở nó khi client hỗ trợ canvas. Bạn cũng có thể nhờ Copilot mở.')
              ],
              [
                T('Code Review', 'Code Review'),
                T('One code review: what changed and why, how well it is covered, and the findings.', 'Một lần code review: điều gì đã thay đổi và vì sao, mức độ bao phủ, và các phát hiện.'),
                T('`{{skill:code-review}}` opens it when your client offers canvases.', '`{{skill:code-review}}` mở nó khi client hỗ trợ canvas.')
              ],
              [
                T('Session Log', 'Session Log'),
                T('How Copilot used a session: prompts, tool calls, subagents, and context use.', 'Cách Copilot đã dùng một phiên: prompt, lệnh gọi tool, subagent và mức dùng context.'),
                T('Ask Copilot to open it, or choose it from your client\'s canvas list.', 'Nhờ Copilot mở nó, hoặc chọn từ danh sách canvas của client.')
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('RPI Workflow, any phase', 'RPI Workflow, mọi phase'),
            role: T(
              'It shows what a canvas looks like, using the RPI Workflow canvas as the example. The other two canvases come in later modules.',
              'Nó cho thấy một canvas trông như thế nào, lấy canvas RPI Workflow làm ví dụ. Hai canvas còn lại xuất hiện ở các module sau.'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Match each number in the picture to its label in the list.', 'Ghép từng số trong hình với nhãn của nó trong danh sách.'),
              T('Decide which of the three canvases you would open first for your own work.', 'Quyết định bạn sẽ mở canvas nào trong ba canvas trước tiên cho công việc của mình.')
            ],
            fallback: T(
              'Every step of this lab works in plain chat. A canvas only shows the same saved files in a friendlier layout.',
              'Mọi bước của bài lab này đều chạy được trong chat thông thường. Canvas chỉ hiển thị cùng các tệp đã lưu đó theo bố cục dễ nhìn hơn.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Optional, and a preview', 'Tùy chọn, và là bản preview'),
            text: {
              en: HVE.refs.canvasHosts.preview.en + ' ' + HVE.refs.canvasHosts.shippedBy.en,
              vi: HVE.refs.canvasHosts.preview.vi + ' ' + HVE.refs.canvasHosts.shippedBy.vi
            }
          },
          {
            type: 'text',
            text: T(
              'You will try the RPI Workflow canvas safely in an optional step of the [install module](#install-canvas-check), and use it for real in [module 8](#full-canvas-enable).',
              'Bạn sẽ thử canvas RPI Workflow một cách an toàn ở một bước tùy chọn của [module cài đặt](#install-canvas-check), và dùng nó thật ở [module 8](#full-canvas-enable).'
            )
          },
          {
            type: 'check',
            id: 'start-canvases-named',
            kind: 'verify',
            label: T(
              'I can name the three canvases (RPI Workflow, Code Review, and Session Log) and say that they are optional.',
              'Tôi có thể nêu tên ba canvas (RPI Workflow, Code Review và Session Log) và nói rằng chúng không bắt buộc.'
            )
          }
        ]
      },
      {
        id: 'start-vocabulary',
        title: T('Six words you will see a lot', 'Sáu từ bạn sẽ gặp thường xuyên'),
        why: T(
          'These words appear in every client, so a quick map now saves you from guessing later.',
          'Những từ này xuất hiện ở mọi client, nên có sẵn một bản đồ nhanh sẽ giúp bạn không phải đoán về sau.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the install guide: plugin, marketplace, the Copilot harness and the `.copilot-tracking/` folder. The canvas preview status is in the canvas guide. No client was run.',
            'Đối chiếu với hướng dẫn cài đặt: plugin, marketplace, harness Copilot và thư mục `.copilot-tracking/`. Trạng thái preview của canvas nằm trong hướng dẫn canvas. Chưa chạy client nào.'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            head: [T('Word', 'Từ'), T('Meaning', 'Ý nghĩa')],
            rows: [
              [T('Plugin', 'Plugin'), T('A bundle you install. `hve-core` is the all-in-one plugin.', 'Một gói bạn cài đặt. `hve-core` là plugin trọn bộ.')],
              [T('Skill', 'Skill'), T('One capability inside a plugin, called with a slash command such as `{{skill:rpi}}`.', 'Một khả năng nằm trong plugin, được gọi bằng lệnh slash như `{{skill:rpi}}`.')],
              [T('Marketplace', 'Marketplace'), T('A catalog of plugins. You add the HVE Core one from the `microsoft/hve-core` repository, and it is named `hve-core`.', 'Một danh mục các plugin. Bạn thêm marketplace của HVE Core từ repository `microsoft/hve-core`, và nó có tên `hve-core`.')],
              [T('Harness', 'Harness'), T('The agent runtime behind a chat session. HVE Core needs the **Copilot** harness.', 'Môi trường chạy agent phía sau một phiên chat. HVE Core cần harness **Copilot**.')],
              [T('Canvas', 'Canvas'), T('A panel beside the chat that shows a plan or review. A preview feature in some clients.', 'Một khung bên cạnh chat để hiển thị kế hoạch hoặc kết quả review. Là tính năng preview ở một số client.')],
              [T('`.copilot-tracking/`', '`.copilot-tracking/`'), T('The folder where HVE saves plans, change logs, and reviews inside your project.', 'Thư mục nơi HVE lưu kế hoạch, nhật ký thay đổi và kết quả review trong dự án của bạn.')]
            ]
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: T(
              'This folder grows as you work through the modules: `plans/` comes first, then `changes/` and `reviews/` in later modules. You will keep it out of Git.',
              'Thư mục này lớn dần khi bạn đi qua các module: `plans/` xuất hiện trước, sau đó là `changes/` và `reviews/` ở các module sau. Bạn sẽ giữ nó ngoài Git.'
            )
          },
          {
            type: 'check',
            id: 'start-vocabulary-tracking',
            kind: 'verify',
            label: T(
              'I know plans, change logs, and reviews are saved in `.copilot-tracking/`.',
              'Tôi biết kế hoạch, nhật ký thay đổi và kết quả review được lưu trong `.copilot-tracking/`.'
            )
          }
        ]
      },
      {
        id: 'start-roadmap',
        title: T('Your roadmap from zero to hero', 'Lộ trình của bạn từ con số 0 đến hero'),
        summary: T(
          'Use Contoso Workshop Assistant to practice each phase. The partner workshop has its own checklist and needs no previous steps.',
          'Dùng Contoso Workshop Assistant để luyện từng phase. Workshop cho đối tác có danh sách riêng và không yêu cầu hoàn thành phần này.'
        ),
        why: T(
          'Seeing the whole path first makes it easier to pace yourself.',
          'Nhìn thấy toàn bộ lộ trình trước giúp bạn dễ phân bổ sức hơn.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The HVE guide describes the RPI Workflow canvas as a preview. The module order and progress rules are specific to this workshop.',
            'Hướng dẫn HVE mô tả canvas RPI Workflow là tính năng preview. Thứ tự module và cách tính tiến độ là quy ước của workshop này.'
          ),
          source: 'urlCanvas',
          verified: HVE.refs.items.urlCanvas.verified
        },
        blocks: [
          {
            type: 'table',
            head: [T('Path', 'Lộ trình'), T('Modules', 'Module'), T('You will', 'Bạn sẽ')],
            rows: [
              [
                T('Core path', 'Lộ trình Core'),
                T('[M1 Prerequisites](#prereqs), [M2 Install](#install), [M3 First {{skill:rpi}}](#first-rpi)', '[M1 Chuẩn bị](#prereqs), [M2 Cài đặt](#install), [M3 {{skill:rpi}} đầu tiên](#first-rpi)'),
                T('Set up your client, install HVE Core, and prove `{{skill:rpi}}` answers.', 'Chuẩn bị client, cài HVE Core và chứng minh `{{skill:rpi}}` trả lời được.')
              ],
              [
                T('Core path', 'Lộ trình Core'),
                T('[M4 Frame](#frame), [M5 Plan](#plan), [M6 Implement](#implement), [M7 Review](#review)', '[M4 Làm rõ](#frame), [M5 Lập kế hoạch](#plan), [M6 Triển khai](#implement), [M7 Review](#review)'),
                T('Run one full pass of Plan, Implement, Review, and Follow-up on Contoso Workshop Assistant.', 'Chạy trọn một vòng Plan, Implement, Review và Follow-up trên Contoso Workshop Assistant.')
              ],
              [
                T('Hero path', 'Lộ trình Hero'),
                T('[M8 Full workflow](#full), [M9 Skills tour](#skills), [M10 Team](#team)', '[M8 Quy trình đầy đủ](#full), [M9 Tham quan skill](#skills), [M10 Nhóm](#team)'),
                T('Use the resumable full workflow, the specialist skills, and share a setup with your team.', 'Dùng quy trình đầy đủ có thể tiếp tục, các skill chuyên biệt, và chia sẻ cấu hình với nhóm.')
              ],
              [
                T('Optional guides', 'Hướng dẫn tùy chọn'),
                T('[M11 Canvases](#canvases), [M12 Roles](#roles)', '[M11 Canvas](#canvases), [M12 Vai trò](#roles)'),
                T('Look up a canvas control or a role’s responsibilities.', 'Tra cứu nút điều khiển trên canvas hoặc trách nhiệm của một vai trò.')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'Short on time? Stop after M7 with a reviewed prototype. For the full checklist, finish the required steps through M10. Select the percentage in the header to see [progress](#progress) by path.',
              'Ít thời gian? Dừng sau M7 với bản mẫu đã review. Để hoàn thành danh sách, làm các bước bắt buộc đến hết M10. Chọn phần trăm ở đầu trang để xem [tiến độ](#progress) theo lộ trình.'
            )
          },
          {
            type: 'check',
            id: 'start-roadmap-seen',
            kind: 'verify',
            label: T(
              'I can find the Core path (M1–M7), the Hero exercises (M8–M10) and the optional guides (M11–M12).',
              'Tôi tìm được lộ trình cốt lõi (M1–M7), bài nâng cao (M8–M10) và hướng dẫn tùy chọn (M11–M12).'
            )
          }
        ]
      },
      {
        id: 'start-find-role',
        optional: true,
        title: T('Optional: find your role in an HVE project', 'Tùy chọn: tìm vai trò của bạn trong một dự án HVE'),
        summary: T(
          'HVE describes nine roles. Each has a card with what the role is, how it sees the project, and what it owns.',
          'HVE mô tả chín vai trò. Mỗi vai trò có một thẻ nêu vai trò đó là gì, nhìn dự án ra sao và chịu trách nhiệm gì.'
        ),
        why: T(
          'Partners join a project in different roles. Reading your own card first shows which skills and stages matter to you.',
          'Các partner tham gia dự án với những vai trò khác nhau. Đọc thẻ của riêng bạn trước sẽ cho thấy skill và giai đoạn nào quan trọng với bạn.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The role list follows the HVE roles index page. The cards in the roles module are this lab\'s own summaries of the role guides; the UX Designer and Business Program Manager cards are alpha.',
            'Danh sách vai trò theo trang chỉ mục vai trò của HVE. Các thẻ trong module vai trò là bản tóm tắt riêng của bài lab từ các hướng dẫn vai trò; thẻ UX Designer và Business Program Manager ở mức alpha.'
          ),
          source: 'urlRolesIndex',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Open [Role guides](#roles-overview) and find yourself in the table. Then read your card: **Role**, **View of the role**, and **Responsibilities**. The module is optional and read-only.',
              'Mở [Hướng dẫn theo vai trò](#roles-overview) và tìm bản thân trong bảng. Sau đó đọc thẻ của bạn: **Role**, **View of the role** và **Responsibilities**. Module này là tùy chọn và chỉ để đọc.'
            )
          },
          {
            type: 'check',
            id: 'start-find-role-opened',
            kind: 'verify',
            label: T(
              'I know where the role cards are and which one is mine.',
              'Tôi biết các thẻ vai trò nằm ở đâu và thẻ nào là của tôi.'
            )
          }
        ]
      },
      {
        id: 'start-safety',
        title: T('Before you start: stay safe', 'Trước khi bắt đầu: làm việc an toàn'),
        why: T(
          'Copilot can run commands and edit files for you, so a few habits protect your machine and your real projects.',
          'Copilot có thể chạy lệnh và sửa tệp thay bạn, nên vài thói quen sau sẽ bảo vệ máy và các dự án thật của bạn.'
        ),
        blocks: [
          {
            type: 'list',
            items: [
              T(
                'Work in a **disposable practice folder** (you create `contoso-assistant` in module 3), never in a real project.',
                'Làm việc trong một **thư mục thực hành dùng một lần** (bạn sẽ tạo `contoso-assistant` ở module 3), không bao giờ làm trong dự án thật.'
              ),
              T(
                'Copilot may ask permission to run a command or edit a file. **Read each approval prompt before you accept it.** The practice folder is the right place to say yes.',
                'Copilot có thể xin phép chạy một lệnh hoặc sửa một tệp. **Hãy đọc từng yêu cầu phê duyệt trước khi đồng ý.** Thư mục thực hành là nơi phù hợp để đồng ý.'
              ),
              T(
                'Never paste passwords, tokens, or customer data into a prompt.',
                'Không bao giờ dán mật khẩu, token hay dữ liệu khách hàng vào prompt.'
              ),
              T(
                'Copilot usage limits apply to your plan. If you hit a limit, tell your facilitator and use **Skip this step** where it makes sense.',
                'Giới hạn sử dụng Copilot áp dụng theo gói của bạn. Nếu chạm giới hạn, hãy báo facilitator và dùng **Bỏ qua bước này** khi hợp lý.'
              ),
              T(
                'AI output is a draft. You stay responsible for what you accept, run, and commit.',
                'Kết quả của AI chỉ là bản nháp. Bạn vẫn chịu trách nhiệm về những gì bạn chấp nhận, chạy và commit.'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'HVE Core changes quickly, and client screens change too. This lab was checked against the HVE Core documentation. If something on your screen looks different, trust your screen and the HVE docs, and ask your facilitator.',
              'HVE Core thay đổi rất nhanh, giao diện của các client cũng vậy. Bài lab này được đối chiếu với tài liệu HVE Core. Nếu màn hình của bạn khác đi, hãy tin vào màn hình của bạn và tài liệu HVE, rồi hỏi facilitator.'
            )
          },
          {
            type: 'check',
            id: 'start-safety-folder',
            kind: 'requirement',
            label: T('I will work in a practice folder, not a real project.', 'Tôi sẽ làm việc trong thư mục thực hành, không phải dự án thật.')
          },
          {
            type: 'check',
            id: 'start-safety-approvals',
            kind: 'requirement',
            label: T('I will read each approval prompt before I accept it.', 'Tôi sẽ đọc từng yêu cầu phê duyệt trước khi đồng ý.')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
