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
  var T = HVE.text;

  HVE.help = {
    stuck: [
      {
        q: T('The rpi skill is not in the list', 'Không thấy skill rpi trong danh sách', '목록에 rpi 스킬이 없습니다', 'ไม่พบสกิล rpi ในรายการ'),
        a: T(
          'In VS Code use the **Copilot** harness, not **Local**, run `Developer: Reload Window`, and start a new session. In the CLI run `copilot skill list`. VS Code also needs the prefix: `/hve-core:rpi`.',
          'Trong VS Code hãy dùng harness **Copilot**, không phải **Local**, chạy `Developer: Reload Window` rồi bắt đầu một phiên mới. Trong CLI, chạy `copilot skill list`. VS Code còn cần tiền tố: `/hve-core:rpi`.',
          'VS Code에서는 **Copilot** 하네스를 사용하세요(**Local** 아님). `Developer: Reload Window`를 실행한 뒤 새 세션을 시작하세요. CLI에서는 `copilot skill list`를 실행하세요. VS Code에서는 접두사도 필요합니다: `/hve-core:rpi`.',
          'ใน VS Code ให้ใช้ฮาร์เนส **Copilot** แทน **Local** เรียกใช้ `Developer: Reload Window` แล้วเริ่มเซสชันใหม่ ใน CLI ให้เรียกใช้ `copilot skill list` ส่วน VS Code ต้องระบุคำนำหน้าด้วย เช่น `/hve-core:rpi`'
        ),
        step: 'install-verify'
      },
      {
        q: T('Every skill shows up twice', 'Mỗi skill xuất hiện hai lần', '모든 스킬이 두 번씩 표시됩니다', 'แต่ละสกิลปรากฏในรายการสองครั้ง'),
        a: T(
          'Keep one install route. Never combine the All plugin with focused plugins, and remove the extra install.',
          'Chỉ chọn một cách cài đặt và gỡ bản cài trùng. Không dùng plugin All cùng với các plugin chuyên biệt.',
          '설치 방법은 하나만 사용하세요. All 플러그인과 용도별 플러그인을 함께 사용하지 말고 중복 설치된 항목을 제거하세요.',
          'ใช้วิธีติดตั้งเพียงวิธีเดียว อย่าใช้ปลั๊กอิน All ร่วมกับปลั๊กอินเฉพาะด้าน และให้ถอนการติดตั้งส่วนที่ซ้ำ'
        ),
        step: 'install-choose'
      },
      {
        q: T('A canvas does not open', 'Canvas không mở', '캔버스가 열리지 않습니다', 'เปิดแคนวาสไม่ได้'),
        a: T(
          'Canvases are optional and every step also works in plain chat. Install the plugin, not only the VS Code extension, and turn canvases on in your client.',
          'Bạn có thể làm mọi bước ngay trong chat mà không cần canvas. Nếu muốn dùng canvas, hãy cài plugin rồi bật canvas trong ứng dụng. Chỉ cài extension VS Code thôi thì chưa đủ.',
          '캔버스는 선택 사항이며 모든 단계는 일반 채팅에서도 진행할 수 있습니다. VS Code 확장만 설치하지 말고 플러그인도 설치한 뒤 클라이언트에서 캔버스를 켜세요.',
          'แคนวาสเป็นตัวเลือกเสริม ทุกขั้นตอนทำได้ในแชตปกติเช่นกัน อย่าติดตั้งแค่ส่วนขยาย VS Code ให้ติดตั้งปลั๊กอินด้วย แล้วเปิดใช้แคนวาสในไคลเอ็นต์'
        ),
        step: 'start-canvases'
      },
      {
        q: T('I lost my place in the lab', 'Tôi không nhớ đã làm đến bước nào', '실습을 어디까지 했는지 모르겠습니다', 'จำไม่ได้ว่าทำแล็บถึงไหนแล้ว'),
        a: T(
          'Your progress is saved in this browser only. Use **Continue where I left off** on the home page, or open the Menu and pick a module.',
          'Tiến độ của bạn chỉ được lưu trong trình duyệt này. Trên trang chủ, chọn **' + HVE.ui.continueLab.vi + '** hoặc mở Menu rồi chọn một module.',
          '진행 상황은 이 브라우저에만 저장됩니다. 홈 페이지에서 **' + HVE.ui.continueLab.ko + '** 버튼을 누르거나 ' + HVE.ui.menu.ko + '를 열어 모듈을 선택하세요.',
          'ความคืบหน้าจะบันทึกไว้ในเบราว์เซอร์นี้เท่านั้น กด **' + HVE.ui.continueLab.th + '** ที่หน้าแรก หรือเปิด' + HVE.ui.menu.th + 'แล้วเลือกโมดูล'
        ),
        step: 'start-how-it-works'
      },
      {
        q: T('The Copy button did nothing', 'Nút Sao chép không có tác dụng', HVE.ui.copy.ko + ' 버튼을 눌러도 반응이 없습니다', 'กดปุ่ม' + HVE.ui.copy.th + 'แล้วไม่มีอะไรเกิดขึ้น'),
        a: T(
          'The text is selected for you. Press Ctrl+C (Cmd+C on a Mac) to copy it.',
          'Văn bản đã được chọn sẵn cho bạn. Nhấn Ctrl+C (Cmd+C trên Mac) để sao chép.',
          '텍스트가 이미 선택되어 있습니다. Ctrl+C(Mac에서는 Cmd+C)를 눌러 복사하세요.',
          'ระบบเลือกข้อความไว้ให้แล้ว กด Ctrl+C (Cmd+C บน Mac) เพื่อคัดลอก'
        ),
        step: 'start-how-it-works'
      },
      {
        q: T('The plan asks me a decision', 'Tôi cần đưa ra quyết định khi lập kế hoạch', '계획을 세우는 중에 결정을 내려 달라는 요청이 나옵니다', 'มีเรื่องให้ตัดสินใจระหว่างวางแผน'),
        a: T(
          'Pick one decision and answer it in your own words. The choice should be yours, not a default.',
          'Chọn một vấn đề cần quyết định rồi trả lời theo cách của bạn. Hãy tự cân nhắc thay vì mặc nhiên chấp nhận phương án có sẵn.',
          '결정할 사항을 하나 골라 자신의 말로 답하세요. 기본값을 그대로 따르지 말고 직접 선택하세요.',
          'เลือกหนึ่งประเด็นแล้วตอบด้วยคำของคุณเอง คุณควรตัดสินใจเอง ไม่ใช่ยึดตามค่าเริ่มต้น'
        ),
        step: 'plan-answer-decision'
      },
      {
        q: T('The review lists many findings', 'Review liệt kê rất nhiều phát hiện', '검토 결과에 발견 사항이 많습니다', 'ผลการตรวจทานมีข้อค้นพบมากมาย'),
        a: T(
          'Findings are advice. Go through them one by one, choose fix now or defer, and write one line saying why.',
          'Các phát hiện chỉ mang tính tham khảo. Với từng phát hiện, hãy quyết định sửa ngay hay để sau rồi viết một dòng giải thích lý do.',
          '발견 사항은 조언입니다. 하나씩 살펴보고 지금 수정할지 나중으로 미룰지 선택한 뒤 이유를 한 줄로 적으세요.',
          'ข้อค้นพบเป็นคำแนะนำ พิจารณาทีละรายการ เลือกว่าจะแก้ตอนนี้หรือเลื่อนไปก่อน แล้วเขียนเหตุผลหนึ่งบรรทัด'
        ),
        step: 'review-decide-findings'
      },
      {
        q: T('Something else is wrong', 'Có sự cố khác', '다른 문제가 있습니다', 'พบปัญหาอื่น'),
        a: T(
          'The troubleshooting table lists the common symptoms and what to check for each.',
          'Bảng xử lý sự cố liệt kê các vấn đề thường gặp và những mục cần kiểm tra trong từng trường hợp.',
          '문제 해결 표에는 자주 발생하는 증상과 증상별 확인 사항이 정리되어 있습니다.',
          'ตารางแก้ไขปัญหาแสดงอาการที่พบบ่อยและสิ่งที่ควรตรวจสอบสำหรับแต่ละอาการ'
        ),
        step: 'team-troubleshooting'
      }
    ],

    shortcuts: [
      { keys: ['?'], label: T('Open this help', 'Mở trợ giúp này', '이 도움말 열기', 'เปิดวิธีใช้นี้') },
      { keys: ['Ctrl / Cmd', 'K'], label: T('Jump to a module or step', 'Đi tới một module hoặc bước', '모듈 또는 단계로 바로 이동', 'ไปที่โมดูลหรือขั้นตอน') },
      { keys: ['Up / Down'], label: T('Move through the jump results', 'Di chuyển giữa các kết quả tìm kiếm', '바로 가기 검색 결과 탐색', 'เลื่อนดูผลการค้นหาในเมนูไปที่') },
      { keys: ['Enter'], label: T('Open the selected result', 'Mở kết quả đang chọn', '선택한 결과 열기', 'เปิดผลลัพธ์ที่เลือก') },
      { keys: ['Esc'], label: T('Close a dialog, the appearance menu, or the side menu', 'Đóng hộp thoại, menu hiển thị hoặc menu bên', '대화 상자, 화면 설정 메뉴 또는 사이드 메뉴 닫기', 'ปิดกล่องโต้ตอบ เมนูรูปลักษณ์ หรือเมนูด้านข้าง') },
      { keys: ['Left / Right'], label: T('Switch tabs (languages, systems, help sections)', 'Chuyển tab (ngôn ngữ, hệ điều hành, các phần trợ giúp)', '탭 전환(언어, 시스템, 도움말 섹션)', 'สลับแท็บ (ภาษา ระบบ ส่วนวิธีใช้)') },
      { keys: ['Tab'], label: T('Move to the next control. Shift + Tab goes back', 'Chuyển đến phần tử tiếp theo. Nhấn Shift + Tab để quay lại', '다음 컨트롤로 이동합니다. Shift + Tab은 이전 컨트롤로 이동합니다', 'ไปยังตัวควบคุมถัดไป กด Shift + Tab เพื่อย้อนกลับ') }
    ]
  };
})(typeof window !== 'undefined' ? window : this);
