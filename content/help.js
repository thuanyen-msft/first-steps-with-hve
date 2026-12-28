/*
 * Help dialog data (P12-T03): the "Stuck?" answers and the shortcut table.
 * The prompt cheat sheet is not stored here: the app builds it from the prompt and command blocks of the steps.
 * Shape:
 *   stuck     [ { q, a, step } ]       q: the symptom (plain text); a: a short answer; step: an existing step id to open
 *   shortcuts [ { keys: [..], label } ] keys are literal key names; label is localized
 * Every answer repeats a row of the troubleshooting table in M10 or a rule the lab already teaches. No DOM access at load.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var T = function (en, vi) { return { en: en, vi: vi }; };

  HVE.help = {
    stuck: [
      {
        q: T('The rpi skill is not in the list', 'Không thấy skill rpi trong danh sách'),
        a: T(
          'In VS Code use the **Copilot** harness, not **Local**, run `Developer: Reload Window`, and start a new session. In the CLI run `copilot skill list`. VS Code also needs the prefix: `/hve-core:rpi`.',
          'Trong VS Code hãy dùng harness **Copilot**, không phải **Local**, chạy `Developer: Reload Window` rồi bắt đầu một phiên mới. Trong CLI, chạy `copilot skill list`. VS Code còn cần tiền tố: `/hve-core:rpi`.'
        ),
        step: 'install-verify'
      },
      {
        q: T('Every skill shows up twice', 'Mỗi skill xuất hiện hai lần'),
        a: T(
          'Keep one install route. Never combine the All plugin with focused plugins, and remove the extra install.',
          'Chỉ giữ một cách cài. Không dùng chung plugin All với các plugin chuyên biệt, và gỡ bản cài thừa.'
        ),
        step: 'install-choose'
      },
      {
        q: T('A canvas does not open', 'Canvas không mở'),
        a: T(
          'Canvases are optional and every step also works in plain chat. Install the plugin, not only the VS Code extension, and turn canvases on in your client.',
          'Canvas là tùy chọn và mọi bước đều chạy được trong chat thường. Hãy cài plugin, không chỉ extension VS Code, và bật canvas trong client của bạn.'
        ),
        step: 'start-canvases'
      },
      {
        q: T('I lost my place in the lab', 'Tôi bị lạc vị trí trong bài lab'),
        a: T(
          'Your progress is saved in this browser only. Use **Continue where I left off** on the home page, or open the Menu and pick a module.',
          'Tiến độ của bạn chỉ được lưu trong trình duyệt này. Dùng **Tiếp tục từ chỗ đang dừng** ở trang chủ, hoặc mở Menu rồi chọn một module.'
        ),
        step: 'start-how-it-works'
      },
      {
        q: T('The Copy button did nothing', 'Nút Sao chép không có tác dụng'),
        a: T(
          'The text is selected for you. Press Ctrl+C (Cmd+C on a Mac) to copy it.',
          'Văn bản đã được chọn sẵn cho bạn. Nhấn Ctrl+C (Cmd+C trên Mac) để sao chép.'
        ),
        step: 'start-how-it-works'
      },
      {
        q: T('The plan asks me a decision', 'Kế hoạch hỏi tôi một quyết định'),
        a: T(
          'Pick one decision and answer it in your own words. The choice should be yours, not a default.',
          'Chọn một quyết định và trả lời bằng lời của bạn. Lựa chọn đó nên do bạn đưa ra, không phải mặc định.'
        ),
        step: 'plan-answer-decision'
      },
      {
        q: T('The review lists many findings', 'Review liệt kê rất nhiều phát hiện'),
        a: T(
          'Findings are advice. Go through them one by one, choose fix now or defer, and write one line saying why.',
          'Các phát hiện chỉ là lời khuyên. Đi qua từng phát hiện, chọn sửa ngay hoặc để sau, và viết một dòng nêu lý do.'
        ),
        step: 'review-decide-findings'
      },
      {
        q: T('Something else is wrong', 'Có sự cố khác'),
        a: T(
          'The troubleshooting table lists the common symptoms and what to check for each.',
          'Bảng xử lý sự cố liệt kê các triệu chứng thường gặp và cần kiểm tra gì cho từng triệu chứng.'
        ),
        step: 'team-troubleshooting'
      }
    ],

    shortcuts: [
      { keys: ['?'], label: T('Open this help', 'Mở trợ giúp này') },
      { keys: ['Ctrl / Cmd', 'K'], label: T('Jump to a module or step', 'Đi tới một module hoặc bước') },
      { keys: ['Up / Down'], label: T('Move through the jump results', 'Di chuyển trong các kết quả đi tới') },
      { keys: ['Enter'], label: T('Open the selected result', 'Mở kết quả đang chọn') },
      { keys: ['Esc'], label: T('Close a dialog, the appearance menu, or the side menu', 'Đóng hộp thoại, menu hiển thị hoặc menu bên') },
      { keys: ['Left / Right'], label: T('Switch tabs (languages, systems, help sections)', 'Chuyển tab (ngôn ngữ, hệ điều hành, các phần trợ giúp)') },
      { keys: ['Tab'], label: T('Move to the next control. Shift + Tab goes back', 'Sang điều khiển kế tiếp. Shift + Tab để quay lại') }
    ]
  };
})(typeof window !== 'undefined' ? window : this);
