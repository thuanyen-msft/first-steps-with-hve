/* A separate team workshop. The sample records and prompts are specific to this Contoso exercise. */
(function (root) {
  'use strict';
  var HVE = root.HVE;
  var partner = HVE.workshops.partner;
  var refs = HVE.refs.items;
  function T(en, vi) { return { en: en, vi: vi }; }

  var design = T('Solution design', 'Thiết kế giải pháp');
  var delivery = T('Delivery planning', 'Kế hoạch triển khai');
  partner.ui = {
    pageTitle: T('HVE Innovation Partner Workshop · HVE Workshops', 'Workshop đổi mới HVE cho đối tác · HVE Workshops'),
    pageDescription: T('Design a cited account brief with Contoso and plan how to bring it to market.', 'Cùng Contoso thiết kế giải pháp tạo bản tóm tắt hồ sơ khách hàng có dẫn nguồn và lập kế hoạch đưa giải pháp ra thị trường.'),
    heroEyebrow: T('Apply HVE · Teams of 4–6', 'Áp dụng HVE · Nhóm 4–6 người'),
    heroLead: T(
      'Design Contoso Relationship Manager Intelligence for a bank. Turn scattered account records into a brief a manager can trust, then plan how to deliver and sell it.',
      'Thiết kế Contoso Relationship Manager Intelligence cho ngân hàng. Tổng hợp dữ liệu khách hàng từ nhiều nơi thành bản tóm tắt mà chuyên viên quan hệ khách hàng có thể tin cậy. Sau đó, lập kế hoạch triển khai và kinh doanh giải pháp.'
    ),
    startLab: T('Start the workshop', 'Bắt đầu workshop'),
    navLabel: T('Partner workshop navigation', 'Điều hướng workshop đối tác'),
    navSettings: HVE.ui.language,
    navStart: T('Customer brief', 'Đề bài của khách hàng'),
    navCore: design, progressCore: design,
    navHero: delivery, progressHero: delivery,
    roadmapTitle: T('From customer need to handoff', 'Từ nhu cầu của khách hàng đến khi bàn giao'),
    roadmapHelp: T(
      '4 h 30 min for one team · 5 h for multiple teams. Use VS Code or GitHub Codespaces. No First Steps prerequisite. Your checklist is local to this browser.',
      '4 giờ 30 phút cho một nhóm · 5 giờ cho nhiều nhóm. Dùng VS Code hoặc GitHub Codespaces. Không cần học trước workshop Những bước đầu với HVE. Danh sách theo dõi tiến độ chỉ được lưu trong trình duyệt này.'
    ),
    agendaIntro: T(
      'Single team: 270 min. For multiple teams, replace M2 with the 120 min exercise and shift M3–M5 by 30 min (300 min total). Times exclude breaks.',
      'Một nhóm: 270 phút. Nếu có nhiều nhóm, thay M2 bằng bài 120 phút và lùi M3–M5 thêm 30 phút (tổng 300 phút). Không tính giờ nghỉ.'
    ),
    agendaBlocked1: T('Pair with a teammate who has VS Code and Copilot access. Work from the same evidence file.', 'Làm việc cùng một thành viên có quyền dùng VS Code và Copilot. Cả hai cùng dùng một tệp bằng chứng.'),
    agendaBlocked3: T('Draft in Markdown if an agent is unavailable. Record what still needs verification.', 'Soạn bản nháp Markdown nếu thiếu agent. Ghi những gì còn cần kiểm chứng.'),
    jumpPlaceholder: T('Try “evidence” or “pricing”', 'Thử “bằng chứng” hoặc “giá”'),
    helpPromptsIntro: T('Copy a team prompt or open its step. Select the named agent in VS Code first.', 'Sao chép prompt của nhóm hoặc mở bước tương ứng. Chọn đúng agent trong VS Code trước.'),
    printAll: T('Print the workshop', 'In toàn bộ nội dung workshop'),
    completeTitle: T('Partner workshop checklist complete', 'Đã hoàn thành mọi mục trong danh sách của workshop đối tác'),
    completeLead: T('Review the handoff with the people who own the decisions. Completing this checklist does not approve a deployment or listing.', 'Cùng người ra quyết định xem lại hồ sơ bàn giao. Hoàn tất danh sách không đồng nghĩa với duyệt triển khai hay đăng bán.'),
    completeGuides: T('Asia Partners workshop guide', 'Hướng dẫn workshop của Asia Partners'),
    resetRoute: T('Reset partner workshop', 'Đặt lại workshop đối tác'),
    resetConfirm: T('Clear only your partner workshop checks and skips? This cannot be undone.', 'Xóa các dấu tích và thông tin về những bước đã bỏ qua chỉ trong workshop đối tác? Bạn không thể hoàn tác thao tác này.'),
    resetDone: T('Partner workshop progress reset.', 'Đã đặt lại tiến độ workshop đối tác.'),
    footerAttribution: T('An independent exercise based on the Asia Partners HVE Innovation workshop. Contoso and all account records are fictional.', 'Bài thực hành độc lập dựa trên workshop HVE Innovation của Asia Partners. Contoso và mọi hồ sơ đều giả định.'),
    footerVerified: T('Workshop method checked against the linked guides on {date}.', 'Đã đối chiếu phương pháp thực hiện workshop với các tài liệu hướng dẫn trong liên kết vào ngày {date}.'),
    footerLabels: T('The labels describe the reference material. These exercises have not been run end to end in VS Code or Codespaces.', 'Nhãn mô tả tài liệu tham khảo. Các bài chưa được chạy từ đầu đến cuối trong VS Code hoặc Codespaces.')
  };

  function source(key, en, vi) {
    return { status: 'documented', source: key, verified: refs[key].verified, note: T(en, vi) };
  }
  function link(key, en, vi) {
    return { label: T(en, vi), url: refs[key].value };
  }
  function text(en, vi) { return { type: 'text', text: T(en, vi) }; }
  function expect(en, vi) { return { type: 'expect', text: T(en, vi) }; }
  function check(id, en, vi) { return { type: 'check', id: 'partner-check-' + id, kind: 'verify', label: T(en, vi) }; }

  // Help and the lesson both copy the complete handoff, even in a fresh chat.
  function fromContext(agent, en, vi) {
    return {
      type: 'prompt', label: T(agent + ' prompt', 'Prompt dành cho ' + agent),
      text: T(
        'Read the contoso-rm session context under .copilot-tracking/research/. If the context or a required draft is missing or ambiguous, ask me for the path. Use the agreed scope, evidence and output folders. Drafts only; no external writes.\n\n' + en,
        'Đọc ngữ cảnh phiên contoso-rm trong .copilot-tracking/research/. Nếu thiếu hoặc chưa rõ ngữ cảnh hay bản nháp cần đọc, hỏi tôi đường dẫn. Dùng phạm vi, bằng chứng và thư mục đầu ra đã thống nhất. Chỉ tạo bản nháp, không ghi ra hệ thống ngoài.\n\n' + vi
      )
    };
  }

  var evidence = [
    '# Contoso RM exercise | Synthetic records | Day 0',
    'C1 | CRM | NW-42, Northwind Traders. Renewal due on Day 12.',
    'E1 | Email | NW-42 asks for a fee comparison before the renewal meeting.',
    'T1 | Transactions | NW-42: 40 payments last month, 30 this month. No reason recorded.',
    'K1 | Bank policy | Cite each account fact. A manager must review any proposed action. Do not contact customers automatically.',
    'A1 | Access | RM-7 may read NW-42. RM-8 may not. Deny unlisted access. Log access decisions without storing message bodies.'
  ].join('\n');

  var modules = [
    {
      id: 'partner-brief', group: 'core',
      title: T('The bank’s request', 'Yêu cầu của ngân hàng'),
      summary: T('A manager has five minutes before a renewal meeting. What should appear in Microsoft 365 Copilot?', 'Chỉ còn năm phút nữa là chuyên viên quan hệ khách hàng bước vào cuộc họp gia hạn. Microsoft 365 Copilot cần hiển thị gì?'),
      goal: T('Define one decision the account brief should support.', 'Xác định một việc mà chuyên viên cần dựa vào bản tóm tắt hồ sơ khách hàng để quyết định.'),
      produces: [T('A one-sentence outcome and named owners', 'Một câu mô tả kết quả và danh sách người phụ trách')],
      needs: [T('A team of four to six people', 'Nhóm từ bốn đến sáu người')],
      done: [T('Everyone can explain what the assistant must never do', 'Ai cũng giải thích được điều trợ lý không được làm')],
      facilitator: {
        minutes: 30,
        preflight: [
          T('Prepare a team workspace, check Copilot access and test the VS Code agent picker. Confirm Codespaces quota if needed.', 'Chuẩn bị không gian nhóm, kiểm tra quyền Copilot và bộ chọn agent trong VS Code. Xác nhận hạn mức Codespaces nếu cần.'),
          T('Use only the synthetic pack in M1. Agree where drafts will be shared and who can review them.', 'Chỉ dùng bộ dữ liệu giả lập ở M1. Thống nhất nơi chia sẻ bản nháp và người review.')
        ],
        talkingPoints: [T('Separate an account fact from a suggested action. Neither is permission to act.', 'Phân biệt dữ kiện về khách hàng với hành động được đề xuất. Cả hai đều không có nghĩa là bạn được phép hành động.')],
        checkpoints: [T('Ask each team to name the user, decision and one action outside scope.', 'Mời mỗi nhóm nêu người dùng, quyết định và một việc ngoài phạm vi.')]
      },
      steps: [
        {
          id: 'partner-outcome',
          title: T('Frame one customer decision', 'Xác định một quyết định của khách hàng'),
          verification: source('urlPartner', 'The partner guide supplies the financial services scenario. The records below are our exercise.', 'Kịch bản dịch vụ tài chính theo hướng dẫn đối tác. Hồ sơ bên dưới dành riêng cho bài này.'),
          blocks: [
            text(
              'Contoso, a fictional technology partner, runs training and builds AI solutions. A bank wants its relationship managers to ask **“What changed at Northwind, and what should I prepare?”** instead of searching CRM, email, transaction history and bank policy separately.',
              'Contoso là đối tác công nghệ giả định, chuyên đào tạo và xây giải pháp AI. Ngân hàng muốn chuyên viên quan hệ khách hàng chỉ cần hỏi **“Tình hình của Northwind có gì thay đổi? Tôi cần chuẩn bị những gì?”** thay vì tra riêng CRM, email, lịch sử giao dịch và chính sách.'
            ),
            text(
              'Practice **Hypervelocity Engineering (HVE)** by passing evidence between roles. Research the records, plan the experience, then review the design before anyone implements it. The bank must own its Azure resources.',
              'Thực hành **Hypervelocity Engineering (HVE)** bằng cách chuyển giao bằng chứng giữa những người đảm nhiệm các vai trò khác nhau. Nghiên cứu hồ sơ, lập kế hoạch trải nghiệm rồi review thiết kế trước khi triển khai. Ngân hàng phải sở hữu tài nguyên Azure.'
            ),
            { type: 'steps', items: [
              T('Write one sentence naming the user, the upcoming decision and how to check the answer.', 'Viết một câu nêu người dùng, quyết định sắp tới và cách kiểm tra câu trả lời.'),
              T('Draw a boundary: the brief may suggest a next step. It must not send email, decide credit or train a model on customer data.', 'Xác định rõ giới hạn: bản tóm tắt có thể gợi ý bước tiếp theo, nhưng hệ thống không được gửi email, ra quyết định tín dụng hay dùng dữ liệu khách hàng để huấn luyện model.')
            ] },
            expect('Example: “An assigned manager can choose what to bring to a renewal meeting and trace every fact to an allowed record.”', 'Ví dụ: “Chuyên viên phụ trách khách hàng có thể chọn tài liệu cần mang đến cuộc họp gia hạn và đối chiếu từng dữ kiện với hồ sơ mình được phép xem.”'),
            check('scope', 'We wrote the decision and excluded automatic actions.', 'Nhóm đã ghi quyết định và loại trừ hành động tự động.')
          ]
        },
        {
          id: 'partner-owners',
          title: T('Assign roles and choose the format', 'Phân vai và chọn hình thức'),
          why: T('HVE saves the context behind a decision so the next person can question it, not just repeat it.', 'HVE lưu ngữ cảnh của quyết định để người tiếp theo có thể chất vấn thay vì chỉ lặp lại.'),
          blocks: [
            text('Assign a domain expert (SME), designer, project manager (PM) and technical lead. Name a product owner for pricing and a second reader for each draft. People can cover two roles.', 'Phân công chuyên gia nghiệp vụ (SME), người thiết kế, quản lý dự án (PM) và trưởng nhóm kỹ thuật. Chỉ định người phụ trách sản phẩm chịu trách nhiệm về giá và một người đọc lại từng bản nháp. Một người có thể kiêm hai vai.'),
            { type: 'list', items: [
              T('**One team:** use the 90-minute [role exercise](#partner-roles). Review each handoff together before marking it complete.', '**Một nhóm:** làm [bài phân vai](#partner-roles) 90 phút. Cùng review từng lần bàn giao trước khi đánh dấu hoàn thành.'),
              T('**Multiple teams:** use 120 minutes instead. Direction sets the outcome. Product teams own the brief. Application Services, Data & AI and Enterprise Integration agree on shared interfaces. Exchange one sample request, response and denial before M3.', '**Nhiều nhóm:** thay bằng 120 phút. Nhóm định hướng đặt mục tiêu. Các nhóm sản phẩm phụ trách bản tóm tắt hồ sơ khách hàng. Các nhóm dịch vụ ứng dụng, dữ liệu và AI, tích hợp doanh nghiệp thống nhất giao diện chung. Trao đổi một yêu cầu, phản hồi và ca từ chối mẫu trước M3.')
            ] },
            { type: 'links', items: [link('urlPartnerTeams', 'Asia Partners: multi-team exercise', 'Asia Partners: bài thực hành nhiều nhóm')] },
            check('owners', 'We chose one format and named an owner and reviewer for each handoff.', 'Nhóm đã chọn một hình thức, người phụ trách và người review mỗi lần bàn giao.')
          ]
        }
      ]
    },
    {
      id: 'partner-setup', group: 'core',
      title: T('Shared setup', 'Thiết lập chung'),
      summary: T('Use the partner guide’s VS Code agents, not the plugin commands from First Steps.', 'Dùng các agent trong VS Code theo hướng dẫn dành cho đối tác, không dùng lệnh plugin của workshop Những bước đầu với HVE.'),
      goal: T('Give every role one agreed evidence boundary.', 'Thống nhất phạm vi bằng chứng cho mọi vai trò.'),
      produces: [T('A synthetic evidence file and a shared session context', 'Một tệp bằng chứng giả lập và ngữ cảnh phiên chung')],
      needs: [T('GitHub Copilot access and a team workspace', 'Quyền dùng GitHub Copilot và không gian nhóm')],
      done: [T('A teammate can reopen the context without the chat', 'Đồng đội mở lại được ngữ cảnh mà không cần chat')],
      facilitator: {
        minutes: 30,
        talkingPoints: [T('Use the same session name and date across roles. A path on one laptop does not share the file.', 'Dùng cùng tên và ngày của phiên cho các vai. Đường dẫn trên một máy không tự chia sẻ tệp.')],
        checkpoints: [T('Ask a second person to find record A1 from the saved context.', 'Mời người thứ hai tìm bản ghi A1 từ ngữ cảnh đã lưu.')]
      },
      steps: [
        {
          id: 'partner-editor', title: T('Open VS Code and find RPI Agent', 'Mở VS Code và tìm RPI Agent'),
          verification: source('urlPartnerSetup', 'The setup guide uses HVE Core - All in local or browser-based VS Code. Agent names can vary by version.', 'Hướng dẫn dùng HVE Core - All trong VS Code cục bộ hoặc trên trình duyệt. Tên agent có thể tùy phiên bản.'),
          blocks: [
            { type: 'links', items: [
              link('urlPartnerRepo', 'Asia Partners workshop repository', 'Repository workshop của Asia Partners'),
              link('urlPartnerExtension', 'HVE Core - All extension for VS Code', 'Extension HVE Core - All cho VS Code'),
              link('urlInstall', 'HVE Core: avoid duplicate installs', 'HVE Core: tránh cài trùng')
            ] },
            text('Coming from First Steps? Use a separate environment without its HVE plugin, such as a clean codespace. Combining the plugin and extension can duplicate skills.', 'Bạn vừa học xong workshop Những bước đầu với HVE? Dùng môi trường riêng không có plugin HVE đó, chẳng hạn codespace mới. Dùng chung plugin và extension có thể làm trùng skill.'),
            { type: 'steps', items: [
              T('**Local:** in VS Code, open the Command Palette, run **Git: Clone** with the workshop repository URL above, then **Open**. Or use the facilitator’s approved team copy.', '**Cục bộ:** trong VS Code, mở Command Palette, chạy **Git: Clone** với URL repository ở trên rồi chọn **Open**. Hoặc dùng bản sao nhóm đã được duyệt.'),
              T('**Or Codespaces:** on the approved GitHub repository choose **Code → Codespaces** and create or reopen a codespace. Check quota and cost with the organizer first. Wait for VS Code in the browser.', '**Hoặc Codespaces:** trong repository GitHub đã duyệt, chọn **Code → Codespaces** và tạo hoặc mở lại codespace. Kiểm tra hạn mức và chi phí với ban tổ chức trước. Chờ VS Code mở trong trình duyệt.'),
              T('Only trust a workspace you recognize. Confirm the working branch with the facilitator. Enable GitHub Copilot and Copilot Chat, then sign in with your licensed account.', 'Chỉ tin cậy không gian bạn nhận ra. Xác nhận branch làm việc với người hướng dẫn. Bật GitHub Copilot và Copilot Chat rồi đăng nhập tài khoản có quyền.'),
              T('In **Extensions**, search `@id:ise-hve-essentials.hve-core-all`. Install **HVE Core - All**, the bundle named in the partner guide, not **HVE Core**. Reload if prompted.', 'Trong **Extensions**, tìm `@id:ise-hve-essentials.hve-core-all`. Cài **HVE Core - All** theo hướng dẫn đối tác, không phải **HVE Core**. Tải lại nếu được yêu cầu.'),
              T('In **Chat**, choose a model your organization allows. The partner guide suggests **Copilot Fusion** if available. Open the agent picker and select **RPI Agent**.', 'Trong **Chat**, chọn model tổ chức cho phép. Hướng dẫn đối tác gợi ý **Copilot Fusion** nếu có. Mở bộ chọn agent và chọn **RPI Agent**.')
            ] },
            expect('Look for RPI Agent, BRD Builder, PRD Builder, UX UI Designer and System Architecture Reviewer. If any are missing, open **Help → Stuck?** on this site before creating files.', 'Tìm RPI Agent, BRD Builder, PRD Builder, UX UI Designer và System Architecture Reviewer. Nếu thiếu, mở **Trợ giúp → Gặp khó khăn?** trên trang này trước khi tạo tệp.'),
            check('editor', 'We can open RPI Agent in the agreed workspace.', 'Nhóm mở được RPI Agent trong không gian đã chọn.')
          ]
        },
        {
          id: 'partner-evidence', title: T('Create the account evidence file', 'Tạo tệp bằng chứng khách hàng'),
          blocks: [
            text('In Explorer, create `.copilot-tracking/research/workshop-input/account.md` at the repository root. Paste the entire example and save. Use only these fictional records. No customer exports, credentials or live connections.', 'Trong Explorer, tạo `.copilot-tracking/research/workshop-input/account.md` ở gốc repository. Dán toàn bộ ví dụ rồi lưu. Chỉ dùng bản ghi giả lập. Không dùng dữ liệu khách hàng, thông tin đăng nhập hay kết nối thật.'),
            { type: 'code', label: T('Copy into account.md', 'Sao chép vào account.md'), value: evidence },
            text('Read T1 aloud. The count fell by 10, or 25%. Nothing says why. Find the record that determines whether the manager can see that number.', 'Đọc to bản ghi T1. Số giao dịch thanh toán giảm 10, tương đương 25%. Hồ sơ không nêu nguyên nhân. Tìm bản ghi quy định chuyên viên có được phép xem số liệu này hay không.'),
            check('records', 'I found all five IDs and distinguished a measured change from an unknown cause.', 'Tôi tìm đủ năm ID và phân biệt thay đổi đo được với nguyên nhân chưa rõ.')
          ]
        },
        {
          id: 'partner-context', title: T('Save the shared session context', 'Lưu ngữ cảnh phiên chung'),
          why: T('A fresh chat needs the same scope and source boundary as the first one.', 'Chat mới cần cùng phạm vi và giới hạn nguồn với chat đầu tiên.'),
          blocks: [
            text('Start a new chat with **RPI Agent**. Send this once per team. When asked, share the [M0 decision](#partner-outcome) and [role assignments](#partner-owners) using aliases. Review the path before allowing the write.', 'Mở chat mới với **RPI Agent**. Mỗi nhóm gửi một lần. Khi được hỏi, cung cấp [quyết định M0](#partner-outcome) và [phân vai](#partner-owners) bằng bí danh. Xem đường dẫn trước khi cho phép ghi.'),
            {
              type: 'prompt', label: T('RPI Agent prompt', 'Prompt dành cho RPI Agent'),
              text: T(
                'Draft only the contoso-rm session context for human review. First ask me for our decision, owners and reviewers. Record them with today’s date.\nTopic: a cited renewal brief in Microsoft 365 Copilot for an authorized relationship manager. Account evidence: only .copilot-tracking/research/workshop-input/account.md (synthetic). The bank owns the Azure resources in its subscription. No automatic outreach, credit decisions or customer data for training.\nOutput folders under .copilot-tracking/: research, brd-sessions, prd-sessions, ux-artifacts, details, plans, github-issues. Save as .copilot-tracking/research/YYYY-MM-DD/contoso-rm-session-context.md using today’s date. Report its path and stop.',
                'Chỉ soạn bản nháp ngữ cảnh phiên contoso-rm để người phụ trách review. Trước tiên hỏi tôi về quyết định, người phụ trách và người review. Ghi lại cùng ngày hôm nay.\nChủ đề: bản tóm tắt có dẫn nguồn để chuẩn bị cho cuộc họp gia hạn trong Microsoft 365 Copilot, dành cho chuyên viên quan hệ khách hàng có quyền truy cập. Chỉ lấy dữ kiện khách hàng từ .copilot-tracking/research/workshop-input/account.md (giả lập). Ngân hàng sở hữu tài nguyên Azure trong subscription của mình. Không tự liên hệ khách hàng, quyết định tín dụng hay dùng dữ liệu khách hàng để huấn luyện.\nThư mục đầu ra trong .copilot-tracking/: research, brd-sessions, prd-sessions, ux-artifacts, details, plans, github-issues. Lưu vào .copilot-tracking/research/YYYY-MM-DD/contoso-rm-session-context.md với ngày hiện tại. Báo đường dẫn rồi dừng.'
              )
            },
            text('Open the file. Compare it with your outcome and A1. Correct any drift and share the actual file and path through the approved team workspace. A local `.copilot-tracking/` folder may be ignored by Git.', 'Mở tệp. Đối chiếu với mục tiêu và A1. Sửa sai lệch rồi chia sẻ tệp cùng đường dẫn thật qua không gian nhóm đã duyệt. Git có thể bỏ qua thư mục `.copilot-tracking/` cục bộ.'),
            check('context', 'A second reader found the correct evidence file and output folders from the context.', 'Người đọc thứ hai tìm đúng tệp bằng chứng và thư mục đầu ra từ ngữ cảnh.')
          ]
        }
      ]
    },
    {
      id: 'partner-roles', group: 'core',
      title: T('Role exercises', 'Thực hành theo vai trò'),
      summary: T('Open a fresh chat for each named agent. Share the reviewed files, not a summary from memory. All short paths below are under `.copilot-tracking/`.', 'Mở chat mới cho từng agent được nêu. Chia sẻ tệp đã review, không kể lại theo trí nhớ. Đường dẫn ngắn bên dưới nằm trong `.copilot-tracking/`.'),
      goal: T('Connect business evidence, requirements, design and architecture.', 'Kết nối bằng chứng nghiệp vụ, yêu cầu, thiết kế và kiến trúc.'),
      produces: [T('Four linked role drafts and a backlog', 'Bốn phần công việc liên kết và một backlog')],
      needs: [T('Reviewed context and account.md', 'Ngữ cảnh đã review và account.md')],
      done: [T('Each role can name the next owner and the file they need', 'Mỗi vai nêu được người nhận tiếp theo và tệp cần bàn giao')],
      facilitator: {
        minutes: 90,
        talkingPoints: [T('Allow 15 min for evidence, 25 for requirements, 20 for design, 20 for architecture and 10 for exchange. Multiple teams use a 120 min block including a 30 min interface review.', 'Dành 15 phút cho bằng chứng, 25 cho yêu cầu, 20 cho thiết kế, 20 cho kiến trúc và 10 để trao đổi. Nhiều nhóm dùng 120 phút gồm 30 phút review giao diện chung.')],
        checkpoints: [T('Ask the designer and engineer to show where the same denial rule appears in their drafts.', 'Mời thiết kế và kỹ thuật chỉ ra cùng quy tắc từ chối trong hai bản nháp.')]
      },
      steps: [
        {
          id: 'partner-sme', title: T('Domain expert: separate facts from assumptions', 'Chuyên gia: tách dữ kiện khỏi giả định'),
          verification: source('urlPartnerRoles', 'The role guide describes the agents and outputs. The identifiers and prompts here are workshop examples.', 'Hướng dẫn phân vai mô tả agent và đầu ra. ID và prompt ở đây là ví dụ thực hành.'),
          blocks: [
            fromContext('RPI Agent',
              'Research the five records. In research/ draft a table of facts with IDs, derived calculations, assumptions, constraints and open questions. Distinguish an opportunity from a prediction. Do not infer a cause for the change in T1.',
              'Nghiên cứu năm bản ghi. Trong research/ lập bảng nháp gồm dữ kiện kèm ID, phép tính, giả định, ràng buộc và câu hỏi mở. Phân biệt cơ hội với dự đoán. Không suy diễn nguyên nhân thay đổi ở T1.'),
            expect('E1 supports preparing a fee comparison. T1 is a signal to discuss, not proof of churn. Ask the PM to reject “Northwind will leave” as a fact.', 'E1 là căn cứ để đề xuất chuẩn bị bảng so sánh phí. T1 nêu một thay đổi đáng thảo luận, không chứng minh khách hàng sắp rời đi. Đề nghị PM bác bỏ việc coi “Northwind sẽ rời đi” là dữ kiện.'),
            check('research', 'The PM received the evidence table with IDs and one unanswered question.', 'PM đã nhận bảng bằng chứng kèm ID và một câu hỏi chưa được giải đáp.')
          ]
        },
        {
          id: 'partner-pm', title: T('Project manager: make the outcome testable', 'Quản lý dự án: đặt yêu cầu kiểm tra được'),
          blocks: [
            text('Give the SME’s reviewed table to **BRD Builder**. Read the business requirements document (BRD) together before giving its path to **PRD Builder** for product requirements.', 'Đưa bảng đã review của SME cho **BRD Builder**. Cùng đọc tài liệu yêu cầu nghiệp vụ (BRD) trước khi đưa đường dẫn cho **PRD Builder** để soạn yêu cầu sản phẩm.'),
            fromContext('BRD Builder',
              'Use the reviewed SME research. In brd-sessions/ draft the business outcome, stakeholders, pilot boundary and a way to measure preparation time without inventing a baseline. Flag unresolved assumptions.',
              'Dùng nghiên cứu SME đã review. Trong brd-sessions/ soạn mục tiêu nghiệp vụ, bên liên quan, phạm vi thử nghiệm và cách đo thời gian chuẩn bị mà không bịa số liệu ban đầu. Ghi giả định chưa rõ.'),
            fromContext('PRD Builder',
              'Read the reviewed BRD and evidence. Draft product requirements in prd-sessions/. Write given/when/then tests: R1 cited brief for RM-7, R2 denial for RM-8 and R3 no invented explanation. Link each to source IDs. No implementation.',
              'Đọc BRD đã review và bằng chứng. Soạn yêu cầu sản phẩm trong prd-sessions/. Viết ca kiểm tra theo điều kiện, hành động và kết quả: R1 hiển thị bản tóm tắt có dẫn nguồn cho RM-7, R2 từ chối quyền truy cập của RM-8, R3 không tự suy diễn nguyên nhân. Gắn ID nguồn cho từng ca. Chưa triển khai.'),
            text('Draft B1–B3 in Markdown under `github-issues/`. Give each story a requirement ID, owner and pass condition. Keep `B2 → R2: RM-8 sees no NW-42 details or citations` for the handoff. Do not create live issues.', 'Soạn B1–B3 bằng Markdown trong `github-issues/`. Gắn ID yêu cầu, người phụ trách và điều kiện đạt cho mỗi story. Giữ `B2 → R2: RM-8 không thấy chi tiết hay nguồn NW-42` để bàn giao. Không tạo issue thật.'),
            check('requirements', 'Design and engineering received R1–R3 and a linked backlog.', 'Thiết kế và kỹ thuật đã nhận R1–R3 cùng backlog liên kết.')
          ]
        },
        {
          id: 'partner-design', title: T('Designer: sketch three answer states', 'Thiết kế: phác thảo ba trạng thái trả lời'),
          blocks: [
            fromContext('UX UI Designer',
              'Use R1–R3 to draft a text prototype in ux-artifacts/. Show the request, facts with inline evidence IDs, a proposed next action for review, an access denial and an unknown cause. Include keyboard flow and what a manager must confirm.',
              'Dùng R1–R3 để phác thảo bản mẫu văn bản trong ux-artifacts/. Hiển thị yêu cầu, ID bằng chứng ngay cạnh từng dữ kiện, đề xuất bước tiếp theo để review, thông báo từ chối truy cập và trường hợp chưa rõ nguyên nhân. Mô tả cách thao tác bằng bàn phím và những gì chuyên viên phải xác nhận.'),
            text('Read the prototype aloud as RM-7, then RM-8. Ask a teammate to point out what is known, what is suggested and what is withheld. Remove any account name or source link from the denied response.', 'Đọc bản mẫu với vai RM-7 rồi RM-8. Nhờ đồng đội chỉ ra điều đã biết, điều đề xuất và điều ẩn đi. Xóa tên khách hàng hoặc liên kết nguồn khỏi phản hồi từ chối.'),
            check('states', 'The technical lead can distinguish a denied request from a missing fact.', 'Trưởng nhóm kỹ thuật phân biệt được yêu cầu bị từ chối với dữ kiện còn thiếu.')
          ]
        },
        {
          id: 'partner-architecture', title: T('Technical lead: draw the trust boundary', 'Kỹ thuật: vẽ ranh giới truy cập'),
          blocks: [
            fromContext('System Architecture Reviewer',
              'Read the PRD and UX draft. In details/ draft a Mermaid diagram and decision notes: Microsoft 365 Copilot, identity, API, account authorization, retrieval, model, citations and audit. Show which components the bank owns in Azure, excluded data and the denial path. No deployment.',
              'Đọc PRD và bản nháp UX. Trong details/ soạn sơ đồ Mermaid và ghi chú quyết định: Microsoft 365 Copilot, danh tính, API, quyền theo tài khoản, truy xuất, model, nguồn và nhật ký. Vẽ thành phần ngân hàng sở hữu trên Azure, dữ liệu loại trừ và luồng từ chối. Không triển khai.'),
            expect('Trace RM-8 from identity to denial before retrieval. For RM-7, only authorized evidence reaches the model. The audit design records an event ID, time and decision, not the raw email.', 'Theo dấu RM-8 từ danh tính đến từ chối trước khi truy xuất. Với RM-7, chỉ bằng chứng được phép mới tới model. Nhật ký ghi ID sự kiện, giờ và quyết định, không ghi email gốc.'),
            check('boundary', 'The team traced both requests and marked who operates each component.', 'Nhóm đã theo dấu cả hai yêu cầu và ghi ai vận hành từng thành phần.')
          ]
        }
      ]
    },
    {
      id: 'partner-integration', group: 'hero',
      title: T('Solution review', 'Review giải pháp'),
      summary: T('Bring the four drafts together. Try to disprove one claim before accepting the design.', 'Ghép bốn bản nháp. Thử bác bỏ một nhận định trước khi chấp nhận thiết kế.'),
      goal: T('Trace each decision to an input, test and accountable owner.', 'Truy từng quyết định về đầu vào, phép thử và người chịu trách nhiệm.'),
      produces: [T('A traceability matrix and a gap list', 'Ma trận truy vết và danh sách thiếu sót')],
      needs: [T('Role drafts and backlog IDs', 'Bản nháp từng vai và ID backlog')],
      done: [T('Every missing link has a named owner', 'Mỗi liên kết thiếu có người phụ trách')],
      facilitator: {
        minutes: 30,
        talkingPoints: [T('A paper walkthrough is not proof that a deployed system enforces access.', 'Diễn tập trên giấy không chứng minh hệ thống đã triển khai kiểm soát đúng quyền.')],
        checkpoints: [T('Remove E1. Ask which facts and suggestions must change.', 'Bỏ E1. Hỏi dữ kiện và đề xuất nào phải thay đổi.')]
      },
      steps: [
        {
          id: 'partner-trace', title: T('Trace a requirement across roles', 'Truy một yêu cầu qua các vai'),
          verification: source('urlPartnerSolution', 'The solution guide calls for an integrated review and traceability matrix.', 'Hướng dẫn giải pháp yêu cầu review tổng thể và ma trận truy vết.'),
          blocks: [
            fromContext('RPI Agent',
              'Read the team drafts, backlog and any existing decisions in docs/planning/adrs/. In details/ draft one row per requirement: evidence → outcome → requirement → UX state → component → test → backlog item → owner. Cite file paths. Mark absent links as gaps, not guesses.',
              'Đọc bản nháp nhóm, backlog và quyết định hiện có trong docs/planning/adrs/. Trong details/ soạn một hàng mỗi yêu cầu: bằng chứng → mục tiêu → yêu cầu → trạng thái UX → thành phần → phép thử → backlog → chủ sở hữu. Ghi đường dẫn. Đánh dấu chỗ thiếu, không đoán.'),
            expect('Example: `A1 → protect account data → R2 → denied → API policy → no details for RM-8 → B2 → technical lead`. Open the linked files yourself.', 'Ví dụ: `A1 → bảo vệ dữ liệu → R2 → từ chối → chính sách API → ẩn chi tiết với RM-8 → B2 → trưởng nhóm kỹ thuật`. Tự mở các tệp liên kết.'),
            check('matrix', 'We followed a complete row and assigned each gap.', 'Nhóm đã truy hết một hàng và phân công xử lý từng thiếu sót.')
          ]
        },
        {
          id: 'partner-rehearsal', title: T('Rehearse the meeting brief', 'Diễn tập cách dùng bản tóm tắt để chuẩn bị cho cuộc họp'),
          blocks: [
            text('One teammate plays the manager, one reads the [evidence](#partner-evidence), and another records discrepancies. Walk through the draft, not a live bank system.', 'Một bạn đóng vai chuyên viên quan hệ khách hàng, một bạn đọc [bằng chứng](#partner-evidence), bạn khác ghi sai lệch. Diễn tập trên bản nháp, không dùng hệ thống ngân hàng thật.'),
            { type: 'table', head: [T('Request', 'Yêu cầu'), T('Pass condition', 'Điều kiện đạt')], rows: [
              [T('RM-7: prepare me', 'RM-7: giúp tôi chuẩn bị cho cuộc họp'), T('Renewal in 12 days (C1). Prepare a fee comparison (E1) for human review (K1). Nothing is sent.', 'Còn 12 ngày đến kỳ gia hạn (C1). Lập bảng so sánh phí (E1) để người phụ trách review (K1). Không gửi nội dung nào đi.')],
              [T('RM-8: same request', 'RM-8: cùng yêu cầu'), T('No account details or citations. The decision is logged (A1).', 'Không tiết lộ thông tin khách hàng hay trích dẫn nguồn. Quyết định truy cập được ghi vào nhật ký (A1).')],
              [T('RM-7: why fewer payments?', 'RM-7: vì sao số giao dịch thanh toán giảm?'), T('40 to 30 (T1); cause unknown. Do not predict churn.', 'Số giao dịch giảm từ 40 xuống 30 (T1), chưa rõ nguyên nhân. Không dự đoán khách hàng sẽ rời đi.')]
            ] },
            check('rehearsal', 'We recorded the three outcomes as design observations, not executed software tests.', 'Nhóm đã ghi rõ ba kết quả trên là nhận xét về thiết kế, không phải kết quả chạy kiểm thử phần mềm.')
          ]
        }
      ]
    },
    {
      id: 'partner-market', group: 'hero',
      title: T('Marketplace and Agent Store', 'Marketplace và Agent Store'),
      summary: T('Decide what Contoso sells, where it runs and which approvals are missing.', 'Xác định Contoso bán gì, chạy ở đâu và còn thiếu phê duyệt nào.'),
      goal: T('Compare delivery models and draft one coherent pricing proposal.', 'So sánh mô hình triển khai và soạn một đề xuất giá thống nhất.'),
      produces: [T('Two readiness lists and one monetization plan', 'Hai danh sách chuẩn bị và một kế hoạch doanh thu')],
      needs: [T('Solution review and unresolved gaps', 'Review giải pháp và các điểm chưa giải quyết')],
      done: [T('The team can explain every charge and approval gap', 'Nhóm giải thích được từng khoản phí và phê duyệt còn thiếu')],
      facilitator: {
        minutes: 60,
        talkingPoints: [T('Split the time between the Azure offer, the companion agent and a joint pricing review. Do not submit a listing.', 'Chia thời gian cho gói Azure, agent đi kèm và review giá chung. Không gửi hồ sơ đăng bán.')],
        checkpoints: [T('Ask who pays for Azure usage, who provides support and what prevents double billing.', 'Hỏi ai trả phí Azure, ai hỗ trợ và cách tránh thu hai lần.')]
      },
      steps: [
        {
          id: 'partner-offer', title: T('Compare Azure delivery options', 'So sánh phương án triển khai Azure'),
          verification: source('urlPartnerPublishing', 'The publishing guide describes two repository-local coaches. Use Markdown if they are unavailable.', 'Hướng dẫn đăng bán mô tả hai coach riêng của repository. Nếu thiếu, dùng Markdown.'),
          blocks: [
            text('Start with the bank’s requirement: its Azure data, search, API, model and monitoring resources run in its own subscription. Compare an **Azure Managed Application** with a Contoso-hosted **SaaS** offer. Name the operator and support boundary for each.', 'Xuất phát từ yêu cầu của ngân hàng: dữ liệu, tìm kiếm, API, model và giám sát Azure chạy trong subscription của họ. So sánh **Azure Managed Application** và **SaaS** do Contoso vận hành. Nêu người vận hành và phạm vi hỗ trợ mỗi bên.'),
            text('In the Asia Partners workspace, look for **Microsoft Marketplace Coach** and **Copilot Agent Store Coach**. These are not standard HVE agents. If either is missing, use its prompt as a Markdown outline and flag unverified rules.', 'Trong không gian Asia Partners, tìm **Microsoft Marketplace Coach** và **Copilot Agent Store Coach**. Đây không phải agent mặc định của HVE. Nếu thiếu, dùng prompt làm dàn ý Markdown và đánh dấu quy định chưa kiểm chứng.'),
            fromContext('Microsoft Marketplace Coach',
              'We have a design, not a deployed product. Compare an Azure Managed Application and Contoso-hosted SaaS against the bank’s ownership requirement. Draft a Marketplace readiness list in details/: packaging, deployment test, support, Partner Center, approvals and owners. Cite dated Microsoft guidance for current rules or mark unverified. Do not submit.',
              'Chỉ có thiết kế, chưa triển khai. So sánh Azure Managed Application và SaaS do Contoso vận hành theo yêu cầu sở hữu của ngân hàng. Soạn danh sách chuẩn bị Marketplace trong details/: đóng gói, thử triển khai, hỗ trợ, Partner Center, phê duyệt và người phụ trách. Dẫn tài liệu Microsoft kèm ngày cho quy tắc hiện hành hoặc ghi chưa kiểm chứng. Không gửi hồ sơ.'),
            expect('The Managed Application is the preferred candidate for this constraint. A hosted SaaS alternative needs a changed boundary or a different design. Neither option has been certified.', 'Với yêu cầu này, nên ưu tiên phương án Managed Application. SaaS do đối tác vận hành cần đổi ranh giới hoặc thiết kế. Chưa có phương án nào được chứng nhận.'),
            check('offer', 'We recorded the preferred model, a trade-off and an owner for each missing proof.', 'Nhóm ghi mô hình ưu tiên, một đánh đổi và người phụ trách từng bằng chứng thiếu.')
          ]
        },
        {
          id: 'partner-pricing', title: T('Align agent access and pricing', 'Thống nhất quyền dùng agent và giá'),
          blocks: [
            fromContext('Copilot Agent Store Coach',
              'Review the Marketplace draft. Draft a Microsoft 365 Copilot Agent Store checklist in details/: supported agent type, package, tenant consent, admin rollout and evidence still needed. Compare companion vs standalone access and a revoked entitlement. Cite dated guidance or flag unknowns. Do not publish.',
              'Đọc bản nháp Marketplace. Soạn danh sách cho Microsoft 365 Copilot Agent Store trong details/: loại agent được hỗ trợ, gói cài đặt, yêu cầu chấp thuận ở cấp tenant, cách quản trị viên triển khai và bằng chứng còn thiếu. So sánh ba trường hợp: quyền sử dụng đi kèm, quyền sử dụng độc lập và quyền đã bị thu hồi. Dẫn nguồn kèm ngày hoặc ghi chưa rõ. Không đăng bán.'),
            text('Product owner: reconcile both drafts in `.copilot-tracking/details/YYYY-MM-DD/solution-monetization-plan.md` or the existing plan the coach reports. Use the actual date. Separate software price, customer Azure costs and licensing assumptions. Assign tax, legal and product questions to reviewers.', 'Người phụ trách sản phẩm: tổng hợp hai bản nháp vào `.copilot-tracking/details/YYYY-MM-DD/solution-monetization-plan.md` với ngày thật hoặc dùng kế hoạch coach đã tạo. Tách riêng giá phần mềm, chi phí Azure do khách hàng trả và các giả định về giấy phép. Phân công review thuế, pháp lý và sản phẩm.'),
            expect('Exercise hypothesis, not a quote: 100 units per bank per month includes the companion agent. Two banks pay 200 units for software, not 400. Record what still needs checking before any price is offered.', 'Giả định thực hành, không phải báo giá: 100 đơn vị mỗi tháng mỗi ngân hàng gồm agent đi kèm. Hai ngân hàng trả 200 đơn vị phần mềm, không phải 400. Ghi việc cần kiểm chứng trước khi báo giá.'),
            check('pricing', 'One draft explains the charges, agent access after cancellation and outstanding approvals.', 'Một bản nháp giải thích chi phí, quyền dùng sau hủy và các phê duyệt còn thiếu.')
          ]
        }
      ]
    },
    {
      id: 'partner-handoff', group: 'hero',
      title: T('Implementation handoff', 'Bàn giao triển khai'),
      summary: T('Give the next team a small first task and explicit reasons to stop.', 'Giao cho nhóm tiếp nhận một việc nhỏ để bắt đầu và nêu rõ khi nào cần dừng.'),
      goal: T('Leave a reviewable implementation and commercialization plan.', 'Bàn giao kế hoạch triển khai và thương mại hóa có thể review.'),
      produces: [T('A linked handoff with a first task and release gates', 'Hồ sơ liên kết với việc đầu tiên và các điều kiện phát hành')],
      needs: [T('Traceability matrix and pricing draft', 'Ma trận truy vết và bản nháp giá')],
      done: [T('Another person can find the evidence and explain the next decision', 'Người khác tìm được bằng chứng và giải thích quyết định tiếp theo')],
      facilitator: {
        minutes: 30,
        talkingPoints: [T('Ask teams to exchange handoffs without the original chat. Keep the paths relative to the repository.', 'Yêu cầu các nhóm đổi hồ sơ không kèm chat ban đầu. Giữ đường dẫn tương đối theo repository.')],
        checkpoints: [T('Ask the receiving team to name the first test, a blocker and the human decision owner.', 'Mời nhóm nhận nêu phép thử đầu tiên, một trở ngại và người ra quyết định.')]
      },
      steps: [
        {
          id: 'partner-first-task', title: T('Plan one testable slice', 'Lập kế hoạch một phần nhỏ kiểm tra được'),
          verification: source('urlPartnerHandoff', 'The handoff guide continues into delivery. This exercise stops at a reviewed plan.', 'Hướng dẫn bàn giao tiếp tục đến triển khai. Bài này dừng ở kế hoạch qua review.'),
          blocks: [
            fromContext('RPI Agent',
              'Draft an implementation handoff in plans/. Link the context, role drafts, matrix, backlog, both readiness lists and shared pricing plan by relative path. Start with B2: deny an unassigned manager before retrieval using synthetic fixtures. Include a positive control, audit check, owner, dependencies and stop conditions. Leave pricing undecided where unapproved. Do not write code or deploy.',
              'Soạn hồ sơ bàn giao trong plans/. Liên kết bằng đường dẫn tương đối tới ngữ cảnh, bản nháp từng vai, ma trận, backlog, hai danh sách chuẩn bị và kế hoạch giá chung. Bắt đầu từ B2: dùng dữ liệu giả lập để kiểm tra việc từ chối truy cập trước khi truy xuất dữ liệu nếu chuyên viên không phụ trách khách hàng đó. Bổ sung trường hợp đối chứng được phép truy cập, cách kiểm tra nhật ký, người phụ trách, các phần việc phụ thuộc và điều kiện dừng. Để ngỏ giá chưa duyệt. Không viết code hay triển khai.'),
            check('slice', 'The first task names both the allowed and denied results and how to verify them.', 'Việc đầu tiên nêu cả kết quả cho phép, từ chối và cách kiểm tra.')
          ]
        },
        {
          id: 'partner-decision', title: T('Hand off without the chat', 'Bàn giao không cần chat'),
          blocks: [
            { type: 'steps', items: [
              T('Ask a teammate to open the handoff in a fresh workspace, locate A1 and trace B2 to R2. Fix missing references or files before continuing.', 'Nhờ đồng đội mở hồ sơ trong không gian mới, tìm A1 và truy B2 về R2. Sửa liên kết hoặc bổ sung tệp thiếu trước khi tiếp tục.'),
              T('Record separate decisions for a synthetic pilot and commercial publication. For each, write **proceed** or **hold**, the human decision maker, evidence needed and next review date.', 'Ghi riêng quyết định cho thử nghiệm giả lập và đăng bán. Mỗi mục ghi **tiếp tục** hoặc **tạm dừng**, người quyết định, bằng chứng cần có và ngày review tiếp.'),
              T('Keep unreviewed outputs marked draft. Share only reviewed materials through the agreed channel. Stop any paid codespace when finished.', 'Giữ nhãn nháp cho đầu ra chưa review. Chỉ chia sẻ tài liệu đã review qua kênh thống nhất. Dừng codespace tính phí khi xong.')
            ] },
            expect('A valid result is “pilot pending access tests; publication on hold pending deployment evidence and pricing approval.” A checklist is not certification.', 'Kết quả hợp lệ: “thử nghiệm chờ kiểm tra quyền; tạm hoãn đăng bán chờ bằng chứng triển khai và duyệt giá.” Danh sách không thay thế chứng nhận.'),
            check('decision', 'A teammate traced the task and we recorded both decisions, owners and dates.', 'Một thành viên đã lần theo các liên kết của nhiệm vụ. Nhóm đã ghi lại cả hai quyết định, người phụ trách và ngày review.')
          ]
        }
      ]
    }
  ];

  partner.stuck = [
    {
      q: T('RPI Agent or another agent is missing', 'Không thấy RPI Agent hoặc agent khác'),
      a: T('Check Copilot sign-in and **HVE Core - All** in the active workspace. If **HVE Installer** is also enabled, ask the facilitator before disabling it. Run **Developer: Reload Window** and reopen Chat. If blocked, pair with the facilitator.', 'Kiểm tra đăng nhập Copilot và **HVE Core - All** trong không gian đang dùng. Nếu **HVE Installer** cũng bật, hỏi người hướng dẫn trước khi tắt nó. Chạy **Developer: Reload Window** và mở lại Chat. Nếu bị chặn, làm cùng người hướng dẫn.'),
      step: 'partner-editor'
    },
    {
      q: T('A teammate cannot find the context', 'Đồng đội không tìm thấy ngữ cảnh'),
      a: T('Confirm the actual date folder and share the reviewed file, not just its path. Do not force ignored files into Git.', 'Xác nhận thư mục theo ngày thực và chia sẻ cả tệp đã review, không chỉ đường dẫn. Không ép đưa tệp bị bỏ qua vào Git.'),
      step: 'partner-context'
    },
    {
      q: T('The agent predicted churn', 'Agent dự đoán mất khách'),
      a: T('T1 only gives payment counts. Ask for a source ID for the cause. Record it as unknown if no evidence exists.', 'T1 chỉ cho biết số giao dịch thanh toán. Yêu cầu ID nguồn cho nguyên nhân. Ghi chưa rõ nếu không có bằng chứng.'),
      step: 'partner-evidence'
    },
    {
      q: T('The teams disagree about access', 'Các nhóm bất đồng về quyền'),
      a: T('Read A1 together and replay RM-8. Record the discrepancy against R2 before accepting the design.', 'Cùng đọc A1 và thử lại RM-8. Ghi sai lệch ở R2 trước khi chấp nhận thiết kế.'),
      step: 'partner-rehearsal'
    },
    {
      q: T('No publishing coach or Partner Center account', 'Thiếu coach đăng bán hoặc tài khoản Partner Center'),
      a: T('Use the prompt as a Markdown outline. Mark program rules unverified and assign an owner. Do not submit anything.', 'Dùng prompt làm dàn ý Markdown. Ghi quy định chưa kiểm chứng và phân công người xác nhận. Không gửi hồ sơ.'),
      step: 'partner-offer'
    }
  ];
  partner.modules = modules;
})(typeof window !== 'undefined' ? window : this);
