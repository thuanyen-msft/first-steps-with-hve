/* Shared drawing legends and the optional RPI sample tour. Lessons supply the actions and fallbacks. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  function T(en, vi) { return { en: en, vi: vi }; }
  function part(n, en, vi, text, translation) {
    return { n: n, label: T(en, vi), text: T(text, translation) };
  }

  HVE.canvasPreview = function (id, views, verify) {
    var hosts = HVE.refs.canvasHosts;
    var stages = views.map(function (v) { return v.stage; });
    var command = '`{{skill:rpi}} phase=' + stages[0].toLowerCase() + '`';
    var blocks = [
      { type: 'callout', kind: 'warning', text: T(
        'This is a fictional sample, not your ' + command + ' run. A single phase does not open the canvas automatically. Read your own files in the editor or in chat.',
        'Đây là phiên giả lập, không phải lần chạy ' + command + ' của bạn. Một phase riêng lẻ không tự mở canvas. Đọc tệp của bạn trong editor hoặc chat.'
      ) },
      { type: 'byRoute', routes: {
        app: [{ type: 'text', text: hosts.app }],
        cli: [
          { type: 'text', text: hosts.cli },
          { type: 'command', label: T('Turn on experimental features in a running session', 'Bật tính năng thử nghiệm trong phiên đang chạy'), ref: 'cliExperimental' },
          { type: 'text', text: T('The terminal layout is unverified. Skip this step if the canvas is unavailable.', 'Chưa kiểm chứng bố cục trong terminal. Bỏ qua bước này nếu không có canvas.') }
        ],
        vscode: [
          { type: 'text', text: hosts.vscode },
          { type: 'text', text: T('The sample is unverified in VS Code. Skip this step if it does not open.', 'Chưa kiểm chứng phiên mẫu trong VS Code. Bỏ qua bước này nếu không mở được.') }
        ]
      } },
      { type: 'text', text: T(
        'Ask Copilot to open the RPI Workflow canvas. Choose **Show the sample session**. It opens at **Implement**. For other stages, send the prompts below in order.',
        'Nhờ Copilot mở canvas RPI Workflow. Chọn **Show the sample session**. Phiên mở ở **Implement**. Với các giai đoạn khác, lần lượt gửi các prompt bên dưới.'
      ) }
    ];
    views.forEach(function (v) {
      if (v.stage !== 'Implement') blocks.push({
        type: 'prompt', label: T('Ask for the ' + v.stage + ' stage', 'Yêu cầu giai đoạn ' + v.stage),
        text: T('Show the RPI Workflow sample session at its ' + v.stage + ' stage.', 'Hãy hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn ' + v.stage + '.')
      });
      blocks.push({
        type: 'canvas', canvas: 'rpi-workflow', source: 'urlCanvas',
        view: T(v.stage + ' view of the sample session', 'Màn hình ' + v.stage + ' của phiên mẫu'),
        role: T('Try the controls here without changing your own work.', 'Thử các điều khiển ở đây mà không thay đổi công việc của bạn.'),
        scene: v.scene, parts: HVE.legends[v.scene], doIt: v.doIt, fallback: v.fallback
      });
    });
    blocks.push(
      { type: 'check', id: id + '-opened', kind: 'requirement', label: T('I opened the sample session or chose to stay in chat.', 'Tôi đã mở phiên mẫu hoặc chọn tiếp tục trong chat.') },
      { type: 'check', id: id + '-sample', kind: 'verify', label: verify }
    );
    return {
      id: id, optional: true,
      title: T('Optional: preview ' + stages.join(' and '), 'Tùy chọn: xem trước ' + stages.join(' và ')),
      summary: T('Explore a sample in the `hve-core` plugin. Skip this step to stay in plain chat.', 'Khám phá phiên mẫu trong plugin `hve-core`. Bỏ qua bước này để dùng chat thông thường.'),
      why: T('Compare the numbered drawing with the sample, then find the same information in your file.', 'Đối chiếu hình đánh số với phiên mẫu, rồi tìm thông tin tương ứng trong tệp của bạn.'),
      verification: {
        status: 'alpha', source: 'urlCanvas', verified: '2026-12-29',
        note: T(
          'The sample was inspected in the Copilot app, not CLI or VS Code. The guide does not say whether a manually opened canvas follows a single-phase run.',
          'Đã xem phiên mẫu trong ứng dụng Copilot, chưa thử CLI hay VS Code. Hướng dẫn không nói liệu canvas mở thủ công có theo dõi lần chạy một phase hay không.'
        )
      },
      blocks: blocks
    };
  };

  HVE.legends = {
    'canvas-anatomy': [
      part(1, 'Header and phase rail', 'Header và thanh phase',
        'The task and its session, a badge with its handle (such as `R4P2`), the phases **Plan**, **Implement**, **Review**, and **Follow-up**, and the **Review and send** button.',
        'Tác vụ và phiên của nó, một badge kèm mã định danh (chẳng hạn `R4P2`), các phase **Plan**, **Implement**, **Review**, **Follow-up** và nút **Review and send**.'),
      part(2, 'Navigator', 'Navigator',
        'Outlines the phase you are reading. It starts minimized: select the top-left panel toggle, or press `b` or `/`, to open it.',
        'Phác thảo phase bạn đang đọc. Nó bắt đầu ở dạng thu nhỏ: chọn nút bảng ở góc trên bên trái, hoặc nhấn `b` hay `/`, để mở nó.'),
      part(3, 'Document', 'Document',
        'The phase\'s file shown as rows. IDs such as `D1` or `F2` are links, and hovering a row offers **Comment** and **Suggest an edit**.',
        'Tệp của phase được hiển thị thành các dòng. Các ID như `D1` hay `F2` là liên kết, và khi rê chuột vào một dòng sẽ có **Comment** và **Suggest an edit**.'),
      part(4, 'Steering panel', 'Steering panel',
        'Holds **Needs your input**, **Recorded decisions**, **Your feedback**, and **Add input**. Your answers wait here until you send them.',
        'Chứa **Needs your input**, **Recorded decisions**, **Your feedback** và **Add input**. Các câu trả lời của bạn chờ ở đây cho đến khi bạn gửi.')
    ],
    'canvas-not-connected': [
      part(1, 'Other sessions with RPI work', 'Other sessions with RPI work',
        'Each row shows the repository, branch and task. **Show here** binds this canvas to that session and keeps following it. **Open in new panel** opens it beside this one. Only local sessions are listed.',
        'Mỗi dòng hiển thị repository, branch và tác vụ. **Show here** gắn canvas này với phiên đó và tiếp tục theo dõi nó. **Open in new panel** mở nó bên cạnh canvas này. Chỉ các phiên cục bộ được liệt kê.'),
      part(2, 'Ask the agent', 'Ask the agent',
        'Sends a one-line request naming this canvas to the chat. The page changes as soon as the session connects it.',
        'Gửi vào chat một yêu cầu một dòng nêu tên canvas này. Trang thay đổi ngay khi phiên kết nối nó.'),
      part(3, 'Copy request', 'Copy request',
        'Copies the same request so you can paste it into any chat yourself.',
        'Sao chép cùng yêu cầu đó để bạn tự dán vào bất kỳ cuộc chat nào.'),
      part(4, 'Show the sample session', 'Show the sample session',
        'Opens a made-up session with every phase filled in, a safe place to look around.',
        'Mở một phiên giả lập với mọi phase đã có dữ liệu, một nơi an toàn để xem thử.')
    ],
    'session-log': [
      part(1, 'Sidebar tabs', 'Các tab của sidebar',
        '**Sessions**, **Outline** and **Details**. **Outline** lists the Agents (the main agent and its subagents) and each of your Prompts.',
        '**Sessions**, **Outline** và **Details**. **Outline** liệt kê các Agents (agent chính và các subagent của nó) và từng Prompt của bạn.'),
      part(2, 'Transcript', 'Transcript',
        'Prompts, answers and tool call cards with their **Arguments** and **Output**. A subagent call opens that subagent\'s own log.',
        'Các prompt, câu trả lời và thẻ tool call kèm **Arguments** và **Output**. Một lệnh gọi subagent mở nhật ký riêng của subagent đó.'),
      part(3, 'Inspector tabs', 'Các tab của inspector',
        '**Activity** counts Turns, Tool calls, Subagents, Requests and Tokens. **Context** lists what the model is given: tools, skills, agents, canvases, instructions, MCP servers, hooks and plugins.',
        '**Activity** đếm Turns, Tool calls, Subagents, Requests và Tokens. **Context** liệt kê những gì model được cung cấp: tool, skill, agent, canvas, instruction, MCP server, hook và plugin.'),
      part(4, 'Live', 'Live',
        'Select the **Live** chip to pause updates, and select it again to catch up. **Follow latest** keeps the feed on the newest entry.',
        'Chọn chip **Live** để tạm dừng cập nhật, và chọn lần nữa để bắt kịp. **Follow latest** giữ khung nhìn ở mục mới nhất.')
    ],
    'canvas-prefs': [
      part(1, 'Phase picker', 'Bộ chọn phase',
        'The core phases **Plan**, **Implement**, **Review**, **Follow-up** and the optional phases **Challenge**, **Critique**, **Refine**, **Research**. The ringed one is the phase you are editing.',
        'Các phase cốt lõi **Plan**, **Implement**, **Review**, **Follow-up** và các phase tùy chọn **Challenge**, **Critique**, **Refine**, **Research**. Phase có viền nổi bật là phase bạn đang chỉnh.'),
      part(2, 'Settings for the phase', 'Cài đặt của phase',
        'For an optional phase, a button such as **Request Challenge**. It queues a `Pending: Request` change with **Undo**.',
        'Với một phase tùy chọn, có một nút như **Request Challenge**. Nó xếp vào hàng chờ một thay đổi `Pending: Request` kèm **Undo**.'),
      part(3, 'Execution and subagents', 'Nơi chạy và subagent',
        '**Execution** is **This session**, **New session**, or **Coordinator**. **Subagents** is **Auto subagents**, **Always subagents**, or **No subagents**. **Model (optional)** and a button such as **Queue Plan preference** finish the setting.',
        '**Execution** là **This session**, **New session** hoặc **Coordinator**. **Subagents** là **Auto subagents**, **Always subagents** hoặc **No subagents**. **Model (optional)** và một nút như **Queue Plan preference** hoàn tất cài đặt.'),
      part(4, 'Make it permanent', 'Lưu lâu dài',
        '**Save to AGENTS.md** and **Save to RPI skill** queue a request to write your preferences down. Without them, a change covers only this session.',
        '**Save to AGENTS.md** và **Save to RPI skill** xếp vào hàng chờ một yêu cầu ghi lại các tùy chọn của bạn. Nếu không dùng, một thay đổi chỉ áp dụng cho phiên này.')
    ],
    'canvas-research': [
      part(1, 'Summary', 'Tóm tắt',
        'The headline result and its readiness, for example **Ready**. The view also lists what you may not know and the questions Research asked.',
        'Kết quả chính và mức độ sẵn sàng của nó, ví dụ **Ready**. Màn hình cũng liệt kê những điều bạn có thể chưa biết và các câu hỏi mà Research đặt ra.'),
      part(2, 'Findings and evidence', 'Phát hiện và bằng chứng',
        'Each finding has evidence chips such as `C5` (your code) or `W2` (the web), and a confidence level. Open a chip to read its claim and source.',
        'Mỗi phát hiện có các chip bằng chứng như `C5` (code của bạn) hoặc `W2` (web), và một mức độ tin cậy. Mở một chip để đọc nội dung và nguồn của nó.'),
      part(3, 'Research lanes', 'Research lanes',
        'When research helpers run, each shows as queued, running, done or cancelled.',
        'Khi các trợ lý research chạy, mỗi trợ lý hiện là queued, running, done hoặc cancelled.'),
      part(4, 'Ask for more research', 'Ask for more research',
        '**Ask for more research** opens a comment where you say what else to look into.',
        '**Ask for more research** mở một bình luận để bạn nói cần tìm hiểu thêm điều gì.')
    ],
    'canvas-plan': [
      part(1, 'Summary', 'Summary',
        'The summary stays at the top, with its readiness.',
        'Phần tóm tắt luôn ở đầu, kèm mức độ sẵn sàng.'),
      part(2, 'Decision card', 'Thẻ quyết định',
        'A decision sits beside the task it shapes, so you can see what your answer affects.',
        'Một quyết định nằm cạnh task mà nó ảnh hưởng, nên bạn thấy câu trả lời của mình tác động đến đâu.'),
      part(3, 'Phases and tasks', 'Phases và tasks',
        'Each phase (`P01`) lists its tasks (`P01-T01`, `P01-T02`, and so on). Task IDs are links with hover previews.',
        'Mỗi phase (`P01`) liệt kê các task của nó (`P01-T01`, `P01-T02`, v.v.). Các mã task là liên kết có xem trước khi rê chuột.'),
      part(4, 'Change map', 'Change map',
        'Dashed borders mark new parts and thick borders mark changed ones. Tags such as `P01` name the phases that make the change. **Highlight** shades one phase, and selecting a changed part lists its tasks.',
        'Viền nét đứt đánh dấu phần mới và viền đậm đánh dấu phần thay đổi. Các thẻ như `P01` nêu tên phase thực hiện thay đổi. **Highlight** tô một phase, và chọn một phần thay đổi sẽ liệt kê các task của nó.')
    ],
    'canvas-decision': [
      part(1, 'Options', 'Các lựa chọn',
        'The choices for the decision, one marked **Recommended**, plus **Your own answer**.',
        'Các lựa chọn cho quyết định, một lựa chọn được đánh dấu **Recommended**, cùng **Your own answer**.'),
      part(2, 'Your own words', 'Lời của bạn',
        'Choose **Your own answer** to write a different reply. You can add an optional note to any option.',
        'Chọn **Your own answer** để viết một câu trả lời khác. Bạn có thể thêm ghi chú tùy chọn cho bất kỳ lựa chọn nào.'),
      part(3, 'Answer', 'Answer',
        'Select **Answer** to add your reply. It waits under **Your feedback** until you send it from **Review and send**.',
        'Chọn **Answer** để thêm câu trả lời của bạn. Nó chờ trong **Your feedback** cho đến khi bạn gửi từ **Review and send**.'),
      part(4, 'Override', 'Override',
        'A decision the agent made on its own shows **Agent decided** and **Override**. Select it to pick another option or say what to do instead.',
        'Một quyết định do agent tự đưa ra hiển thị **Agent decided** và **Override**. Chọn nó để chọn phương án khác hoặc nói nên làm gì thay thế.')
    ],
    'canvas-implement': [
      part(1, 'Task board', 'Task board',
        'The next task ready to start, the task the agent is on with its latest activity, and the task finished last.',
        'Task kế tiếp sẵn sàng bắt đầu, task agent đang làm kèm hoạt động mới nhất, và task vừa hoàn thành gần nhất.'),
      part(2, 'Filters', 'Bộ lọc',
        '**Phases and tasks** shows work in progress by default. Switch to **Backlog**, **Done** or **All**.',
        '**Phases and tasks** mặc định hiển thị công việc đang làm. Chuyển sang **Backlog**, **Done** hoặc **All**.'),
      part(3, 'Changes', 'Các thay đổi',
        'An expanded task shows its changes with files and validation, and its discoveries.',
        'Một task được mở rộng hiển thị các thay đổi của nó kèm tệp và cách kiểm tra, cùng các phát hiện của nó.'),
      part(4, 'Change map status', 'Trạng thái change map',
        'The change map marks each part as done, in progress, or still needed.',
        'Change map đánh dấu mỗi phần là đã xong, đang làm hoặc còn cần làm.')
    ],
    'canvas-review': [
      part(1, 'Assessment', 'Phần đánh giá',
        'A badge for how the review ran (`Fresh subagent`, `Fresh session` or `Inline`), its depth, and the counts of High, Medium and Low findings.',
        'Một huy hiệu cho biết lần review chạy thế nào (`Fresh subagent`, `Fresh session` hoặc `Inline`), độ sâu của nó, và số phát hiện mức High, Medium và Low.'),
      part(2, 'Finding', 'Phát hiện',
        'An `RV-xxx` finding shows **Expected** and **Observed** side by side.',
        'Một phát hiện `RV-xxx` hiển thị **Expected** và **Observed** cạnh nhau.'),
      part(3, 'The agent\'s decision', 'Quyết định của agent',
        'The card beside a finding gives the decision (`RD-xxx`) and where the work goes next, such as fixing it in Implement.',
        'Thẻ bên cạnh một phát hiện cho biết quyết định (`RD-xxx`) và công việc đi đâu tiếp theo, chẳng hạn sửa trong Implement.'),
      part(4, 'Question this decision', 'Question this decision',
        '**Question this decision** starts a comment about that finding.',
        '**Question this decision** bắt đầu một bình luận về phát hiện đó.')
    ],
    'canvas-followup': [
      part(1, 'Ranked items', 'Các mục được xếp hạng',
        'The follow-ups are ranked, and a Required one comes first.',
        'Các follow-up được xếp hạng, và mục Required đứng đầu.'),
      part(2, 'An optional item', 'Một mục tùy chọn',
        'An Optional item never blocks closing the session.',
        'Một mục Optional không bao giờ chặn việc đóng phiên.'),
      part(3, 'Select or skip', 'Chọn hoặc bỏ qua',
        '**Select as next loop** and **Skip** each add a request for the agent, which waits in **Review and send** with your other input.',
        '**Select as next loop** và **Skip** mỗi nút thêm một yêu cầu cho agent, yêu cầu này chờ trong **Review and send** cùng các ý kiến khác của bạn.'),
      part(4, 'Loops in this session', 'Loops in this session',
        'Each loop the conversation worked on, parent first.',
        'Mỗi vòng lặp mà cuộc hội thoại đã làm, vòng cha đứng đầu.')
    ],
    'codereview-stages': [
      part(1, 'Stage rail', 'Thanh giai đoạn',
        '**Capture**, **Review** and **Outcome**, each marked Done, In progress, Not started or Needs attention. Keys `1` to `3` switch between them.',
        '**Capture**, **Review** và **Outcome**, mỗi giai đoạn được đánh dấu Done, In progress, Not started hoặc Needs attention. Phím `1` đến `3` để chuyển qua lại.'),
      part(2, 'Coverage board', 'Coverage board',
        'Lanes for **Needs review**, **In progress** and **Reviewed**, so you can see which areas are done.',
        'Các làn **Needs review**, **In progress** và **Reviewed**, để bạn thấy khu vực nào đã xong.'),
      part(3, 'A card in Reviewed', 'Một thẻ trong Reviewed',
        '**Reviewed** means every required perspective finished its files. It is not human approval.',
        '**Reviewed** nghĩa là mọi góc nhìn bắt buộc đã xong các tệp của nó. Đó không phải sự duyệt của con người.'),
      part(4, 'Needs you', 'Needs you',
        'Counts the High and Critical findings you have not marked as seen yet.',
        'Đếm các phát hiện High và Critical mà bạn chưa đánh dấu là đã xem.')
    ],
    'codereview-findings': [
      part(1, 'Counts', 'Số lượng',
        'Findings are counted by severity and by vector. Functional is the default. Security, accessibility and others appear only if requested.',
        'Các phát hiện được đếm theo mức độ nghiêm trọng và theo vector. Functional là mặc định. Security, accessibility và các vector khác chỉ xuất hiện nếu được yêu cầu.'),
      part(2, 'A finding', 'Một phát hiện',
        'A card with severity, a vector pill such as `security`, its consequence and a suggested fix. Critical and High start expanded. Rejected ones sit under **Set aside**.',
        'Một thẻ có mức độ nghiêm trọng, nhãn vector như `security`, hậu quả và đề xuất sửa. Critical và High mở sẵn. Các phát hiện bị bác nằm dưới **Set aside**.'),
      part(3, 'Evidence chips', 'Chip bằng chứng',
        'Chips jump to the diff line or the pull request detail the finding rests on. Look there yourself first.',
        'Các chip nhảy tới dòng diff hoặc chi tiết pull request mà phát hiện dựa vào. Hãy tự nhìn ở đó trước.'),
      part(4, 'Explain, Investigate, Dispute', 'Explain, Investigate, Dispute',
        'Actions on a finding. They are documented in the guide but were not seen on screen. Your input waits in **Review and send**, and the skill reads it back.',
        'Các hành động trên một phát hiện. Chúng có trong hướng dẫn nhưng chưa được thấy trên màn hình. Đầu vào của bạn chờ trong **Review and send**, và skill đọc lại cho bạn.')
    ]
  };
})(typeof window !== 'undefined' ? window : this);
