/* Native language names, workshop availability and shared UI text. No DOM access at load. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  HVE.modules = HVE.modules || [];
  HVE.languages = { en: 'English', vi: 'Tiếng Việt', ko: '한국어', th: 'ไทย' };
  HVE.workshops = {
    first: { modules: HVE.modules, langs: Object.keys(HVE.languages), ui: {}, hero: 'hero' },
    partner: { modules: [], langs: ['en', 'vi'], ui: {}, hero: 'partner-hero', route: 'vscode' }
  };
  HVE.workshop = HVE.workshops.first;

  HVE.text = function (en, vi, ko, th) {
    return { en: en, vi: vi, ko: ko, th: th };
  };

  HVE.ui = {
    siteName: { en: 'HVE Workshops', vi: 'HVE Workshops', ko: 'HVE 워크숍', th: 'เวิร์กช็อป HVE' },
    workshopMenu: { en: 'Workshops', vi: 'Các workshop', ko: '워크숍', th: 'เวิร์กช็อป' },
    first: { en: 'First Steps with HVE', vi: 'Những bước đầu với HVE', ko: 'HVE 첫걸음', th: 'ก้าวแรกกับ HVE' },
    partner: { en: 'HVE Innovation Partner Workshop', vi: 'Workshop đổi mới HVE cho đối tác', ko: 'HVE 파트너 혁신 워크숍', th: 'เวิร์กช็อปนวัตกรรมสำหรับพาร์ทเนอร์ HVE' },
    pageTitle: { en: 'First Steps with HVE · HVE Workshops', vi: 'Những bước đầu với HVE · HVE Workshops', ko: 'HVE 첫걸음 · HVE 워크숍', th: 'ก้าวแรกกับ HVE · เวิร์กช็อป HVE' },
    pageDescription: {
      en: 'Learn Hypervelocity Engineering with GitHub Copilot. Build and review a workshop assistant that cites its sources.',
      vi: 'Học Hypervelocity Engineering với GitHub Copilot. Xây dựng và review trợ lý workshop có trích dẫn nguồn.',
      ko: 'GitHub Copilot으로 Hypervelocity Engineering을 배워 보세요. 출처를 밝히는 워크숍 도우미를 만들고 검토합니다.',
      th: 'เรียนรู้ Hypervelocity Engineering ด้วย GitHub Copilot สร้างและตรวจสอบผู้ช่วยเวิร์กช็อปที่อ้างอิงแหล่งข้อมูล'
    },
    skipToContent: { en: 'Skip to content', vi: 'Bỏ qua đến nội dung', ko: '본문으로 건너뛰기', th: 'ข้ามไปยังเนื้อหา' },
    heroEyebrow: { en: 'Learn HVE · Individual practice', vi: 'Học HVE · Thực hành cá nhân', ko: 'HVE 학습 · 개인 실습', th: 'เรียนรู้ HVE · ฝึกด้วยตนเอง' },
    heroLead: {
      en: 'Build Contoso Workshop Assistant with GitHub Copilot. Learn to plan, implement and review a prototype that answers learners’ questions and shows where each answer came from.',
      vi: 'Xây dựng Contoso Workshop Assistant với GitHub Copilot. Học cách lập kế hoạch, triển khai và review một bản mẫu trả lời học viên kèm nguồn cho từng câu trả lời.',
      ko: 'GitHub Copilot으로 Contoso Workshop Assistant를 만들어 보세요. 학습자의 질문에 답하고 각 답변의 출처를 보여 주는 프로토타입을 계획하고 구현하고 검토하는 방법을 배웁니다.',
      th: 'สร้าง Contoso Workshop Assistant ด้วย GitHub Copilot เรียนรู้วิธีวางแผน พัฒนา และตรวจสอบต้นแบบที่ตอบคำถามของผู้เรียนพร้อมแสดงที่มาของแต่ละคำตอบ'
    },
    startLab: { en: 'Start the lab', vi: 'Bắt đầu bài lab', ko: '실습 시작', th: 'เริ่มฝึก' },
    continueLab: { en: 'Continue where I left off', vi: 'Tiếp tục từ chỗ đang dừng', ko: '이어서 진행', th: 'ทำต่อจากครั้งก่อน' },
    chooseRoute: { en: 'Choose how you will work', vi: 'Chọn cách bạn sẽ làm việc', ko: '작업 환경 선택', th: 'เลือกวิธีทำงาน' },
    chooseRouteHelp: {
      en: 'Pick one route. Progress is tracked separately for each route.',
      vi: 'Chọn một lộ trình. Tiến độ được theo dõi riêng cho từng lộ trình.',
      ko: '한 가지 경로를 선택하세요. 진행 상황은 경로별로 저장됩니다.',
      th: 'เลือกหนึ่งเส้นทาง ระบบจะบันทึกความคืบหน้าแยกตามเส้นทาง'
    },
    language: { en: 'Language', vi: 'Ngôn ngữ', ko: '언어', th: 'ภาษา' },
    route: { en: 'Route', vi: 'Route', ko: '경로', th: 'เส้นทาง' },
    theme: { en: 'Theme', vi: 'Chủ đề màu', ko: '테마', th: 'ธีม' },
    themeSystem: { en: 'System', vi: 'Theo hệ thống', ko: '시스템', th: 'ตามระบบ' },
    themeLight: { en: 'Light', vi: 'Sáng', ko: '밝게', th: 'สว่าง' },
    themeDark: { en: 'Dark', vi: 'Tối', ko: '어둡게', th: 'มืด' },
    appearance: { en: 'Appearance', vi: 'Hiển thị', ko: '화면 설정', th: 'การแสดงผล' },
    appearanceHelp: { en: 'Saved in this browser only.', vi: 'Chỉ lưu trong trình duyệt này.', ko: '이 브라우저에만 저장됩니다.', th: 'บันทึกไว้ในเบราว์เซอร์นี้เท่านั้น' },
    contrast: { en: 'Contrast', vi: 'Độ tương phản', ko: '대비', th: 'ความเปรียบต่าง' },
    contrastStandard: { en: 'Standard', vi: 'Tiêu chuẩn', ko: '표준', th: 'มาตรฐาน' },
    contrastHigh: { en: 'High', vi: 'Cao', ko: '높음', th: 'สูง' },
    accent: { en: 'Accent color', vi: 'Màu nhấn', ko: '강조색', th: 'สีเน้น' },
    accentIndigo: { en: 'Indigo', vi: 'Chàm', ko: '남색', th: 'คราม' },
    accentTeal: { en: 'Teal', vi: 'Xanh mòng két', ko: '청록색', th: 'เขียวอมฟ้า' },
    accentViolet: { en: 'Violet', vi: 'Tím', ko: '보라색', th: 'ม่วง' },
    accentCoral: { en: 'Coral', vi: 'San hô', ko: '산호색', th: 'ปะการัง' },
    accentGraphite: { en: 'Graphite', vi: 'Than chì', ko: '흑연색', th: 'เทาเข้ม' },
    depth: { en: 'Depth', vi: 'Độ nổi', ko: '입체감', th: 'ความลึก' },
    depthFlat: { en: 'Flat', vi: 'Phẳng', ko: '평면', th: 'แบน' },
    depthSoft: { en: 'Soft', vi: 'Nhẹ', ko: '부드럽게', th: 'นุ่มนวล' },
    depthRaised: { en: 'Raised', vi: 'Nổi', ko: '볼록하게', th: 'นูน' },
    whyToggle: { en: 'Why?', vi: 'Vì sao?', ko: '왜 필요한가요?', th: 'ทำไม' },
    menu: { en: 'Menu', vi: 'Menu', ko: '메뉴', th: 'เมนู' },
    closeMenu: { en: 'Close menu', vi: 'Đóng menu', ko: '메뉴 닫기', th: 'ปิดเมนู' },
    navLabel: { en: 'Lab navigation', vi: 'Điều hướng bài lab', ko: '실습 탐색', th: 'การนำทางในบทฝึก' },
    navToggle: { en: 'Steps in {title}', vi: 'Các bước của {title}', ko: '{title}의 단계', th: 'ขั้นตอนใน {title}' },
    navSkippedHint: { en: '{n} skipped', vi: 'bỏ qua {n}', ko: '{n}개 건너뜀', th: 'ข้าม {n}' },
    navSettings: { en: 'Language and route', vi: 'Ngôn ngữ và route', ko: '언어 및 경로', th: 'ภาษาและเส้นทาง' },
    goFirstStep: { en: 'Go to the first step', vi: 'Về bước đầu tiên', ko: '첫 단계로 이동', th: 'ไปที่ขั้นตอนแรก' },
    navStart: { en: 'Start', vi: 'Bắt đầu', ko: '시작', th: 'เริ่มต้น' },
    navCore: { en: 'Core path', vi: 'Lộ trình cốt lõi', ko: '기본 과정', th: 'เส้นทางพื้นฐาน' },
    navHero: { en: 'Hero path', vi: 'Lộ trình nâng cao', ko: '심화 과정', th: 'เส้นทางขั้นสูง' },
    optionalBadge: { en: 'Optional', vi: 'Tùy chọn', ko: '선택', th: 'ไม่บังคับ' },
    skippedBadge: { en: 'Skipped', vi: 'Đã bỏ qua', ko: '건너뜀', th: 'ข้ามแล้ว' },
    doneBadge: { en: 'Done', vi: 'Hoàn thành', ko: '완료', th: 'เสร็จแล้ว' },
    progressLabel: { en: 'Progress', vi: 'Tiến độ', ko: '진행 상황', th: 'ความคืบหน้า' },
    progressText: {
      en: '{done} of {total} required steps done, {skipped} skipped',
      vi: 'Đã xong {done}/{total} bước bắt buộc, bỏ qua {skipped}',
      ko: '필수 단계 {total}개 중 {done}개 완료, {skipped}개 건너뜀',
      th: 'ทำขั้นตอนบังคับแล้ว {done} จาก {total} ขั้นตอน ข้าม {skipped} ขั้นตอน'
    },
    progressCore: { en: 'Core path', vi: 'Lộ trình cốt lõi', ko: '기본 과정', th: 'เส้นทางพื้นฐาน' },
    progressHero: { en: 'Hero path', vi: 'Lộ trình nâng cao', ko: '심화 과정', th: 'เส้นทางขั้นสูง' },
    stepLabel: { en: 'Step', vi: 'Bước', ko: '단계', th: 'ขั้นตอน' },
    moduleLabel: { en: 'Module', vi: 'Module', ko: '모듈', th: 'โมดูล' },
    why: { en: 'Why this step', vi: 'Vì sao cần bước này', ko: '이 단계가 필요한 이유', th: 'เหตุผลที่ต้องทำขั้นตอนนี้' },
    requirements: { en: 'Before you start', vi: 'Trước khi bắt đầu', ko: '시작하기 전에', th: 'ก่อนเริ่ม' },
    instructions: { en: 'Do this', vi: 'Thực hiện', ko: '실행할 작업', th: 'สิ่งที่ต้องทำ' },
    expected: { en: 'What you should see', vi: 'Bạn sẽ thấy', ko: '예상 결과', th: 'สิ่งที่ควรเห็น' },
    verify: { en: 'Check it worked', vi: 'Kiểm tra kết quả', ko: '결과 확인', th: 'ตรวจสอบผลลัพธ์' },
    markStepDone: { en: 'Mark step complete', vi: 'Đánh dấu hoàn thành bước', ko: '단계 완료 표시', th: 'ทำเครื่องหมายว่าเสร็จแล้ว' },
    markStepUndone: { en: 'Mark step incomplete', vi: 'Bỏ đánh dấu hoàn thành', ko: '단계 완료 취소', th: 'ทำเครื่องหมายว่ายังไม่เสร็จ' },
    skipStep: { en: 'Skip this step', vi: 'Bỏ qua bước này', ko: '이 단계 건너뛰기', th: 'ข้ามขั้นตอนนี้' },
    unskipStep: { en: 'Undo skip', vi: 'Hủy bỏ qua', ko: '건너뛰기 취소', th: 'ยกเลิกการข้าม' },
    previousStep: { en: 'Previous step', vi: 'Bước trước', ko: '이전 단계', th: 'ขั้นตอนก่อนหน้า' },
    nextStep: { en: 'Next step', vi: 'Bước tiếp', ko: '다음 단계', th: 'ขั้นตอนถัดไป' },
    copy: { en: 'Copy', vi: 'Sao chép', ko: '복사', th: 'คัดลอก' },
    copied: { en: 'Copied', vi: 'Đã sao chép', ko: '복사됨', th: 'คัดลอกแล้ว' },
    copyFailed: { en: 'Copy failed. The text is selected: press Ctrl+C or Cmd+C.', vi: 'Không sao chép được. Văn bản đã được chọn: nhấn Ctrl+C hoặc Cmd+C.', ko: '복사하지 못했습니다. 텍스트가 선택되어 있으니 Ctrl+C 또는 Cmd+C를 누르세요.', th: 'คัดลอกไม่สำเร็จ เลือกข้อความไว้แล้ว กด Ctrl+C หรือ Cmd+C' },
    kindCode: { en: 'code', vi: 'mã', ko: '코드', th: 'โค้ด' },
    promptLanguage: { en: 'Prompt language', vi: 'Ngôn ngữ prompt', ko: '프롬프트 언어', th: 'ภาษาของพรอมต์' },
    osLabel: { en: 'Operating system', vi: 'Hệ điều hành', ko: '운영 체제', th: 'ระบบปฏิบัติการ' },
    osWindows: { en: 'Windows', vi: 'Windows', ko: 'Windows', th: 'Windows' },
    osMac: { en: 'macOS', vi: 'macOS', ko: 'macOS', th: 'macOS' },
    osLinux: { en: 'Linux', vi: 'Linux', ko: 'Linux', th: 'Linux' },
    calloutTip: { en: 'Tip', vi: 'Mẹo', ko: '팁', th: 'เคล็ดลับ' },
    calloutNote: { en: 'Note', vi: 'Lưu ý', ko: '참고', th: 'หมายเหตุ' },
    calloutWarning: { en: 'Warning', vi: 'Cảnh báo', ko: '주의', th: 'คำเตือน' },
    calloutWhy: { en: 'Why', vi: 'Vì sao', ko: '이유', th: 'เหตุผล' },
    tableLabel: { en: 'Table', vi: 'Bảng', ko: '표', th: 'ตาราง' },
    canvasTitle: { en: '{name} canvas', vi: 'Canvas {name}', ko: '{name} 캔버스', th: 'แคนวาส {name}' },
    canvasView: { en: 'View', vi: 'Màn hình', ko: '보기', th: 'มุมมอง' },
    canvasRole: { en: 'Its role in this step:', vi: 'Vai trò ở bước này:', ko: '이 단계에서의 역할:', th: 'บทบาทในขั้นตอนนี้:' },
    canvasLegend: { en: 'What each number marks', vi: 'Mỗi con số chỉ vào đâu', ko: '각 번호의 의미', th: 'ความหมายของแต่ละหมายเลข' },
    canvasDoIt: { en: 'What you do', vi: 'Bạn làm gì', ko: '수행할 작업', th: 'สิ่งที่คุณต้องทำ' },
    canvasFallback: { en: 'No canvas?', vi: 'Không có canvas?', ko: '캔버스가 없나요?', th: 'ไม่มีแคนวาสใช่ไหม' },
    canvasLinkShots: { en: 'Official screenshots and details', vi: 'Ảnh chụp chính thức và chi tiết', ko: '공식 스크린샷 및 세부 정보', th: 'ภาพหน้าจอและรายละเอียดอย่างเป็นทางการ' },
    canvasLinkDocs: { en: 'Details in the HVE docs', vi: 'Chi tiết trong tài liệu HVE', ko: 'HVE 문서에서 자세히 보기', th: 'รายละเอียดในเอกสาร HVE' },
    canvasSource: { en: 'Source', vi: 'Nguồn', ko: '출처', th: 'แหล่งข้อมูล' },
    canvasSampleLabel: { en: 'Sample session, not your project', vi: 'Phiên mẫu, không phải dự án của bạn', ko: '내 프로젝트가 아닌 샘플 세션입니다', th: 'เซสชันตัวอย่าง ไม่ใช่โปรเจกต์ของคุณ' },
    canvasSampleText: {
      en: 'This panel shows the made-up sample session that ships with the hve-core plugin. Its research, plan, and findings are not from your repository. Your own results are in your files and your chat.',
      vi: 'Panel này cho thấy phiên mẫu giả lập đi kèm plugin hve-core. Phần research, kế hoạch và phát hiện trong đó không phải của repo bạn. Kết quả của bạn nằm trong tệp và cuộc chat của bạn.',
      ko: '이 패널에는 hve-core 플러그인에 포함된 가상 세션이 표시됩니다. 조사 내용과 계획, 검토 결과는 내 저장소에서 나온 것이 아닙니다. 실제 결과는 내 파일과 채팅에서 확인하세요.',
      th: 'แผงนี้แสดงเซสชันสมมติที่มากับปลั๊กอิน hve-core ข้อมูลวิจัย แผน และข้อค้นพบไม่ได้มาจากที่เก็บโค้ดของคุณ ดูผลลัพธ์ของคุณในไฟล์และแชตของคุณเอง'
    },
    verifyEvidence: { en: 'Evidence', vi: 'Dẫn chứng', ko: '근거', th: 'หลักฐาน' },
    verifyAlpha: { en: 'Alpha', vi: 'Alpha', ko: '알파', th: 'อัลฟา' },
    checkRequirement: { en: 'Requirement', vi: 'Yêu cầu', ko: '요구 사항', th: 'ข้อกำหนด' },
    checkVerify: { en: 'Verify', vi: 'Kiểm tra', ko: '확인', th: 'ตรวจสอบ' },
    facilitatorHeading: { en: 'Facilitator notes', vi: 'Ghi chú cho người hướng dẫn', ko: '진행자 메모', th: 'บันทึกสำหรับผู้ดำเนินกิจกรรม' },
    facilitatorMinutes: { en: 'Target time: {minutes} min', vi: 'Thời lượng mục tiêu: {minutes} phút', ko: '목표 시간: {minutes}분', th: 'เวลาเป้าหมาย: {minutes} นาที' },
    facilitatorTalking: { en: 'Talking points', vi: 'Ý chính để trình bày', ko: '주요 설명 내용', th: 'ประเด็นพูดคุย' },
    facilitatorCheckpoints: { en: 'Checkpoint: ask the room', vi: 'Điểm kiểm tra: hỏi cả lớp', ko: '확인: 참가자에게 질문하기', th: 'จุดตรวจสอบ: ถามผู้เข้าร่วม' },
    facilitatorBanner: { en: 'Facilitator mode is on', vi: 'Chế độ người hướng dẫn đang bật', ko: '진행자 모드 사용 중', th: 'เปิดโหมดผู้ดำเนินกิจกรรมอยู่' },
    printModule: { en: 'Print this module', vi: 'In module này', ko: '이 모듈 인쇄', th: 'พิมพ์โมดูลนี้' },
    printAll: { en: 'Print the whole lab', vi: 'In toàn bộ bài lab', ko: '전체 실습 인쇄', th: 'พิมพ์บทฝึกทั้งหมด' },
    printAgenda: { en: 'Print the agenda', vi: 'In chương trình', ko: '일정 인쇄', th: 'พิมพ์กำหนดการ' },
    agendaTitle: { en: 'Workshop agenda', vi: 'Chương trình workshop', ko: '워크숍 일정', th: 'กำหนดการเวิร์กช็อป' },
    agendaOpen: { en: 'Open the agenda', vi: 'Mở chương trình', ko: '일정 열기', th: 'เปิดกำหนดการ' },
    agendaIntro: {
      en: 'Times are the target times in each module\'s facilitator notes, so they are guides, not limits.',
      vi: 'Thời lượng là thời lượng mục tiêu trong ghi chú người hướng dẫn của từng module, nên chỉ là gợi ý, không phải giới hạn.',
      ko: '각 모듈의 진행자 메모에 적힌 목표 시간입니다. 제한 시간이 아니라 참고용입니다.',
      th: 'เวลาที่ระบุเป็นเป้าหมายจากบันทึกผู้ดำเนินกิจกรรมของแต่ละโมดูล ใช้เป็นแนวทาง ไม่ใช่เวลาจำกัด'
    },
    agendaPreflight: { en: 'Pre-flight, ideally the day before', vi: 'Chuẩn bị trước, tốt nhất từ hôm trước', ko: '사전 준비 (가급적 전날)', th: 'เตรียมความพร้อมล่วงหน้า หากทำได้ให้เตรียมก่อนหนึ่งวัน' },
    agendaSchedule: { en: 'Schedule', vi: 'Lịch trình', ko: '시간표', th: 'ตารางเวลา' },
    agendaMin: { en: '{n} min', vi: '{n} phút', ko: '{n}분', th: '{n} นาที' },
    agendaTotal: { en: '{name}, M{from} to M{to}: {minutes} min', vi: '{name}, M{from} đến M{to}: {minutes} phút', ko: '{name}, M{from}~M{to}: {minutes}분', th: '{name} ตั้งแต่ M{from} ถึง M{to}: {minutes} นาที' },
    agendaBlocked: { en: 'If a learner is blocked', vi: 'Khi học viên bị kẹt', ko: '학습자가 막혔을 때', th: 'เมื่อผู้เรียนไปต่อไม่ได้' },
    agendaBlocked1: {
      en: 'Switch the route in the header or mobile menu. Each route keeps its own checklist.',
      vi: 'Đổi route ở đầu trang hoặc trong menu trên điện thoại. Mỗi route có danh sách riêng.',
      ko: '헤더나 모바일 메뉴에서 경로를 바꾸세요. 체크리스트는 경로별로 유지됩니다.',
      th: 'เปลี่ยนเส้นทางที่ส่วนหัวหรือเมนูบนมือถือ แต่ละเส้นทางมีรายการตรวจสอบแยกกัน'
    },
    agendaBlocked2: {
      en: 'Use "Skip this step" where it makes sense, and open Help, Stuck?, for the common problems.',
      vi: 'Dùng "Bỏ qua bước này" khi hợp lý, và mở Trợ giúp, Bị kẹt?, cho các sự cố thường gặp.',
      ko: '필요하면 ‘이 단계 건너뛰기’를 사용하세요. 자주 발생하는 문제는 도움말의 ‘막혔나요?’에서 확인하세요.',
      th: 'ใช้ “ข้ามขั้นตอนนี้” ตามความเหมาะสม หากพบปัญหาที่พบบ่อย ให้เปิดความช่วยเหลือแล้วเลือก “ติดปัญหา?”'
    },
    agendaBlocked3: {
      en: 'Canvases are optional. If one does not open, read the same file in chat or in the editor.',
      vi: 'Canvas là tùy chọn. Nếu canvas không mở, hãy đọc cùng tệp đó trong chat hoặc trong trình soạn thảo.',
      ko: '캔버스는 선택 사항입니다. 열리지 않으면 채팅이나 편집기에서 같은 파일을 읽으세요.',
      th: 'ไม่จำเป็นต้องใช้แคนวาส หากเปิดไม่ได้ ให้อ่านไฟล์เดียวกันในแชตหรือโปรแกรมแก้ไข'
    },
    completeTitle: { en: 'First Steps with HVE complete', vi: 'Đã hoàn thành Những bước đầu với HVE', ko: 'HVE 첫걸음 완료', th: 'จบบทเรียนก้าวแรกกับ HVE แล้ว' },
    completeLead: {
      en: 'Compare the assistant’s answers with the workshop material. Then take the same evidence-first approach to a Contoso customer project with your team.',
      vi: 'Đối chiếu câu trả lời của trợ lý với tài liệu workshop. Sau đó cùng nhóm áp dụng cách làm dựa trên bằng chứng cho dự án khách hàng của Contoso.',
      ko: '도우미의 답변을 워크숍 자료와 비교하세요. 그런 다음 팀과 함께 Contoso 고객 프로젝트에도 같은 방식으로 근거를 먼저 확인해 보세요.',
      th: 'เปรียบเทียบคำตอบของผู้ช่วยกับเอกสารเวิร์กช็อป จากนั้นนำวิธีที่ยึดหลักฐานเป็นอันดับแรกไปใช้กับทีมในโปรเจกต์ลูกค้าของ Contoso'
    },
    completeSkipped: { en: 'Steps you skipped', vi: 'Các bước bạn đã bỏ qua', ko: '건너뛴 단계', th: 'ขั้นตอนที่ข้าม' },
    completeNext: { en: 'Where to go next', vi: 'Nên đi tiếp ở đâu', ko: '다음으로 할 일', th: 'ทำอะไรต่อ' },
    completeGuides: { en: 'HVE guides', vi: 'Hướng dẫn HVE', ko: 'HVE 가이드', th: 'คู่มือ HVE' },
    resetRoute: { en: 'Reset this route', vi: 'Đặt lại route này', ko: '이 경로 초기화', th: 'รีเซ็ตเส้นทางนี้' },
    cancel: { en: 'Cancel', vi: 'Hủy', ko: '취소', th: 'ยกเลิก' },
    resetConfirm: {
      en: 'Clear the checks and skips for this route in First Steps only? This cannot be undone.',
      vi: 'Chỉ xóa dấu tích và bước bỏ qua của route này trong Những bước đầu? Không thể hoàn tác.',
      ko: '첫걸음의 이 경로에서만 체크 표시와 건너뛰기 기록을 지울까요? 되돌릴 수 없습니다.',
      th: 'ล้างเครื่องหมายและขั้นตอนที่ข้ามเฉพาะเส้นทางนี้ในบทเรียนก้าวแรกใช่ไหม การดำเนินการนี้ย้อนกลับไม่ได้'
    },
    resetDone: { en: 'Progress for this route was reset.', vi: 'Đã đặt lại tiến độ của route này.', ko: '이 경로의 진행 상황을 초기화했습니다.', th: 'รีเซ็ตความคืบหน้าของเส้นทางนี้แล้ว' },
    storageBlocked: {
      en: 'Storage is blocked. Progress will be lost when you reload or leave this page.',
      vi: 'Trình duyệt chặn lưu trữ. Tiến độ sẽ mất khi bạn tải lại hoặc rời trang này.',
      ko: '저장소가 차단되었습니다. 페이지를 새로 고치거나 떠나면 진행 상황이 사라집니다.',
      th: 'เบราว์เซอร์ปิดกั้นการบันทึก ความคืบหน้าจะหายไปเมื่อโหลดหน้านี้ใหม่หรือออกจากหน้า'
    },
    routeApp: { en: 'GitHub Copilot App', vi: 'GitHub Copilot App', ko: 'GitHub Copilot App', th: 'GitHub Copilot App' },
    routeCli: { en: 'Copilot CLI', vi: 'Copilot CLI', ko: 'Copilot CLI', th: 'Copilot CLI' },
    routeVscode: { en: 'VS Code', vi: 'VS Code', ko: 'VS Code', th: 'VS Code' },
    routeAppShort: { en: 'App', vi: 'App', ko: '앱', th: 'แอป' },
    routeCliShort: { en: 'CLI', vi: 'CLI', ko: 'CLI', th: 'CLI' },
    routeVscodeShort: { en: 'VS Code', vi: 'VS Code', ko: 'VS Code', th: 'VS Code' },
    routeAppTag: { en: 'A desktop app for agentic sessions', vi: 'Ứng dụng desktop cho các phiên agent', ko: '에이전트 세션용 데스크톱 앱', th: 'แอปเดสก์ท็อปสำหรับเซสชันเอเจนต์' },
    routeCliTag: { en: 'Work from any terminal', vi: 'Làm việc từ bất kỳ terminal nào', ko: '터미널에서 작업', th: 'ทำงานจากเทอร์มินัลใดก็ได้' },
    routeVscodeTag: { en: 'Work inside your editor', vi: 'Làm việc ngay trong trình soạn thảo', ko: '편집기에서 작업', th: 'ทำงานในโปรแกรมแก้ไขโค้ด' },
    routeCount: { en: '{done}/{total} done', vi: 'Xong {done}/{total}', ko: '{done}/{total} 완료', th: 'เสร็จ {done}/{total}' },
    footerAttribution: {
      en: 'Community workshop material for HVE Core. Not an official Microsoft or GitHub product. Format inspired by the First Steps with GitHub Copilot lab; content is original. HVE Core is MIT licensed.',
      vi: 'Tài liệu workshop do cộng đồng biên soạn cho HVE Core. Không phải sản phẩm chính thức của Microsoft hay GitHub. Định dạng lấy cảm hứng từ bài lab First Steps with GitHub Copilot; nội dung là bản gốc. HVE Core dùng giấy phép MIT.',
      ko: 'HVE Core 커뮤니티 워크숍 자료입니다. Microsoft 또는 GitHub의 공식 제품이 아닙니다. 형식은 First Steps with GitHub Copilot 실습을 참고했으며 내용은 직접 작성했습니다. HVE Core는 MIT 라이선스를 따릅니다.',
      th: 'เอกสารเวิร์กช็อปของชุมชน HVE Core ไม่ใช่ผลิตภัณฑ์ทางการของ Microsoft หรือ GitHub รูปแบบได้แรงบันดาลใจจากบทฝึก First Steps with GitHub Copilot แต่เขียนเนื้อหาขึ้นใหม่ HVE Core ใช้สัญญาอนุญาต MIT'
    },
    footerVerified: { en: 'Content verified against HVE Core on {date}.', vi: 'Nội dung đã đối chiếu với HVE Core ngày {date}.', ko: '{date}에 HVE Core와 대조하여 내용을 확인했습니다.', th: 'ตรวจสอบเนื้อหาเทียบกับ HVE Core เมื่อ {date}' },
    footerHve: { en: 'HVE Core on GitHub', vi: 'HVE Core trên GitHub', ko: 'GitHub에서 HVE Core 보기', th: 'HVE Core บน GitHub' },
    scrollTop: { en: 'Back to top', vi: 'Về đầu trang', ko: '맨 위로', th: 'กลับไปด้านบน' },
    noScript: {
      en: 'This lab needs JavaScript to show the steps and save your progress.',
      vi: 'Bài lab cần JavaScript để hiển thị các bước và lưu tiến độ.',
      ko: '실습 단계를 표시하고 진행 상황을 저장하려면 JavaScript가 필요합니다.',
      th: 'บทฝึกนี้ต้องใช้ JavaScript เพื่อแสดงขั้นตอนและบันทึกความคืบหน้า'
    },
    routeOnly: { en: 'Only for: {routes}', vi: 'Chỉ dành cho: {routes}', ko: '적용 경로: {routes}', th: 'เฉพาะ: {routes}' },
    loadError: { en: 'The lab content failed to load. Reload the page.', vi: 'Không tải được nội dung bài lab. Hãy tải lại trang.', ko: '실습 내용을 불러오지 못했습니다. 페이지를 새로 고치세요.', th: 'โหลดเนื้อหาบทฝึกไม่สำเร็จ โปรดโหลดหน้าใหม่' },

    /* Module overview card */
    overviewLabel: { en: 'About this module', vi: 'Về module này', ko: '이 모듈 정보', th: 'เกี่ยวกับโมดูลนี้' },
    overviewGoal: { en: 'Goal', vi: 'Mục tiêu', ko: '목표', th: 'เป้าหมาย' },
    overviewProduces: { en: 'You will produce', vi: 'Bạn sẽ tạo ra', ko: '만들 결과물', th: 'สิ่งที่จะได้' },
    overviewNeeds: { en: 'You need first', vi: 'Bạn cần có trước', ko: '준비 사항', th: 'สิ่งที่ต้องเตรียม' },
    overviewDone: { en: 'You are done when', vi: 'Bạn xong khi', ko: '완료 기준', th: 'เกณฑ์การทำสำเร็จ' },

    /* Roadmap on the home page */
    roadmapTitle: { en: 'Your path from zero to hero', vi: 'Lộ trình từ zero đến hero', ko: '기초부터 심화까지', th: 'เส้นทางจากพื้นฐานสู่ขั้นสูง' },
    roadmapHelp: {
      en: 'Build the prototype through M7. Continue through M10 for the full checklist. M11 and M12 are optional guides.',
      vi: 'Xây bản mẫu đến hết M7. Làm tiếp đến hết M10 để hoàn thành danh sách. M11 và M12 là hướng dẫn tùy chọn.',
      ko: 'M7까지 프로토타입을 만들고 M10까지 전체 체크리스트를 완료하세요. M11과 M12는 선택 가이드입니다.',
      th: 'สร้างต้นแบบจนถึง M7 แล้วทำต่อถึง M10 เพื่อให้ครบทุกรายการ M11 และ M12 เป็นคู่มือเสริม'
    },
    roadmapNext: { en: 'Next', vi: 'Tiếp theo', ko: '다음', th: 'ถัดไป' },
    roadmapDoneAll: { en: 'All done', vi: 'Đã xong hết', ko: '모두 완료', th: 'เสร็จทั้งหมด' },
    roadmapOptionalSteps: { en: '{n} optional steps', vi: '{n} bước tùy chọn', ko: '선택 단계 {n}개', th: '{n} ขั้นตอนเสริม' },
    roadmapSteps: { en: '{done}/{total} steps', vi: '{done}/{total} bước', ko: '{done}/{total}단계', th: '{done}/{total} ขั้นตอน' },

    /* Help dialog */
    helpButton: { en: 'Help', vi: 'Trợ giúp', ko: '도움말', th: 'ความช่วยเหลือ' },
    helpButtonLabel: { en: 'Help: prompts, stuck, shortcuts (?)', vi: 'Trợ giúp: prompt, bị kẹt, phím tắt (?)', ko: '도움말: 프롬프트, 문제 해결, 단축키 (?)', th: 'ความช่วยเหลือ: พรอมต์ ปัญหา แป้นลัด (?)' },
    helpTitle: { en: 'Help', vi: 'Trợ giúp', ko: '도움말', th: 'ความช่วยเหลือ' },
    helpTabsLabel: { en: 'Help sections', vi: 'Các phần trợ giúp', ko: '도움말 항목', th: 'หัวข้อความช่วยเหลือ' },
    helpTabPrompts: { en: 'Prompt cheat sheet', vi: 'Bảng prompt', ko: '프롬프트 모음', th: 'รวมพรอมต์' },
    helpTabStuck: { en: 'Stuck?', vi: 'Bị kẹt?', ko: '막혔나요?', th: 'ติดปัญหา?' },
    helpTabKeys: { en: 'Shortcuts', vi: 'Phím tắt', ko: '단축키', th: 'แป้นลัด' },
    helpPromptsIntro: {
      en: 'Every prompt and command in the steps for {route}, grouped by module. Copy one, or open its step.',
      vi: 'Mọi prompt và lệnh trong các bước của route {route}, nhóm theo module. Hãy sao chép, hoặc mở bước chứa nó.',
      ko: '{route} 단계에 나오는 모든 프롬프트와 명령을 모듈별로 모았습니다. 복사하거나 해당 단계를 여세요.',
      th: 'พรอมต์และคำสั่งทั้งหมดในเส้นทาง {route} จัดตามโมดูล เลือกคัดลอกหรือเปิดขั้นตอนนั้น'
    },
    helpPromptsEmpty: { en: 'No prompts or commands on this route.', vi: 'Route này không có prompt hay lệnh nào.', ko: '이 경로에는 프롬프트나 명령이 없습니다.', th: 'เส้นทางนี้ไม่มีพรอมต์หรือคำสั่ง' },
    helpOpenStep: { en: 'Open step', vi: 'Mở bước', ko: '단계 열기', th: 'เปิดขั้นตอน' },
    helpKindPrompt: { en: 'Prompt', vi: 'Prompt', ko: '프롬프트', th: 'พรอมต์' },
    helpKindCommand: { en: 'Command', vi: 'Lệnh', ko: '명령', th: 'คำสั่ง' },
    helpStuckIntro: {
      en: 'Find your problem, read the short answer, then open the step that covers it.',
      vi: 'Tìm vấn đề của bạn, đọc câu trả lời ngắn, rồi mở bước nói về vấn đề đó.',
      ko: '해당 문제를 찾아 짧은 답변을 읽고 관련 단계를 여세요.',
      th: 'ค้นหาปัญหา อ่านคำตอบสั้น ๆ แล้วเปิดขั้นตอนที่เกี่ยวข้อง'
    },
    helpKeysIntro: {
      en: 'Shortcuts work on every page. They do not fire while you type in a field.',
      vi: 'Phím tắt dùng được ở mọi trang. Chúng không kích hoạt khi bạn đang gõ trong một ô nhập.',
      ko: '모든 페이지에서 단축키를 사용할 수 있습니다. 입력란에 글을 쓰는 동안에는 작동하지 않습니다.',
      th: 'ใช้แป้นลัดได้ทุกหน้า ยกเว้นขณะพิมพ์ในช่องกรอกข้อมูล'
    },
    helpKeysColumn: { en: 'Keys', vi: 'Phím', ko: '키', th: 'ปุ่ม' },
    helpActionColumn: { en: 'What it does', vi: 'Tác dụng', ko: '기능', th: 'การทำงาน' },
    close: { en: 'Close', vi: 'Đóng', ko: '닫기', th: 'ปิด' },

    /* Jump palette */
    jumpButton: { en: 'Jump to', vi: 'Đi tới', ko: '바로 가기', th: 'ไปที่' },
    jumpButtonLabel: { en: 'Jump to a module or step (Ctrl or Cmd + K)', vi: 'Đi tới module hoặc bước (Ctrl hoặc Cmd + K)', ko: '모듈 또는 단계로 바로 가기 (Ctrl 또는 Cmd + K)', th: 'ไปที่โมดูลหรือขั้นตอน (Ctrl หรือ Cmd + K)' },
    jumpTitle: { en: 'Jump to a module or step', vi: 'Đi tới module hoặc bước', ko: '모듈 또는 단계로 바로 가기', th: 'ไปที่โมดูลหรือขั้นตอน' },
    jumpInputLabel: { en: 'Search modules and steps', vi: 'Tìm module và bước', ko: '모듈 및 단계 검색', th: 'ค้นหาโมดูลและขั้นตอน' },
    jumpPlaceholder: { en: 'Type a word, for example install', vi: 'Gõ một từ, ví dụ cài đặt', ko: '검색어 입력 (예: 설치)', th: 'พิมพ์คำ เช่น ติดตั้ง' },
    jumpListLabel: { en: 'Results', vi: 'Kết quả', ko: '결과', th: 'ผลลัพธ์' },
    jumpResults: { en: '{n} results', vi: '{n} kết quả', ko: '결과 {n}개', th: 'พบ {n} รายการ' },
    jumpNone: { en: 'No match. Try a shorter word.', vi: 'Không có kết quả. Hãy thử từ ngắn hơn.', ko: '결과가 없습니다. 더 짧은 단어를 입력하세요.', th: 'ไม่พบผลลัพธ์ ลองใช้คำที่สั้นลง' },
    jumpAllModules: { en: 'All modules. Type to search the steps.', vi: 'Tất cả module. Gõ để tìm trong các bước.', ko: '전체 모듈입니다. 검색어를 입력하면 단계도 검색합니다.', th: 'แสดงทุกโมดูล พิมพ์เพื่อค้นหาขั้นตอน' },
    jumpHint: { en: 'Up and Down to move, Enter to open, Esc to close', vi: 'Lên và Xuống để di chuyển, Enter để mở, Esc để đóng', ko: '위아래 화살표로 이동, Enter로 열기, Esc로 닫기', th: 'ใช้ลูกศรขึ้นลงเพื่อเลื่อน กด Enter เพื่อเปิด และ Esc เพื่อปิด' },
    jumpModuleKind: { en: 'Module', vi: 'Module', ko: '모듈', th: 'โมดูล' },
    jumpStepKind: { en: 'Step', vi: 'Bước', ko: '단계', th: 'ขั้นตอน' },
    jumpIn: { en: 'in {title}', vi: 'trong {title}', ko: '{title}에서', th: 'ใน {title}' },

    /* Role cards */
    roleSectionRole: { en: 'Role', vi: 'Vai trò', ko: '역할', th: 'บทบาท' },
    roleSectionView: { en: 'View of the role', vi: 'Góc nhìn của vai trò', ko: '역할 개요', th: 'ภาพรวมของบทบาท' },
    roleSectionResp: { en: 'Responsibilities', vi: 'Trách nhiệm', ko: '담당 업무', th: 'ความรับผิดชอบ' },
    roleRespCaption: {
      en: 'Worded by this lab from the HVE role guide. The guide has no responsibilities list.',
      vi: 'Do bài lab này diễn đạt lại từ hướng dẫn vai trò của HVE. Hướng dẫn gốc không có danh sách trách nhiệm.',
      ko: 'HVE 역할 가이드를 바탕으로 실습용으로 정리했습니다. 원문에는 담당 업무 목록이 없습니다.',
      th: 'บทฝึกนี้เรียบเรียงจากคู่มือบทบาทของ HVE ซึ่งไม่มีรายการความรับผิดชอบแยกไว้'
    },
    roleAccountable: {
      en: 'HVE skills assist. You read the output, decide, and approve.',
      vi: 'Các skill HVE chỉ hỗ trợ. Bạn đọc kết quả, quyết định và phê duyệt.',
      ko: 'HVE 스킬은 작업을 돕습니다. 결과를 읽고 판단하고 승인하는 사람은 여러분입니다.',
      th: 'สกิล HVE เป็นตัวช่วย คุณเป็นผู้อ่านผลลัพธ์ ตัดสินใจ และอนุมัติ'
    },
    roleStages: { en: 'Where this role works', vi: 'Nơi vai trò này làm việc', ko: '이 역할이 참여하는 단계', th: 'ช่วงที่บทบาทนี้มีส่วนร่วม' },
    roleStageLine: { en: 'Stage {n}: {name}', vi: 'Giai đoạn {n}: {name}', ko: '{n}단계: {name}', th: 'ช่วงที่ {n}: {name}' },
    roleSkills: { en: 'Skills', vi: 'Skill', ko: '스킬', th: 'สกิล' },
    rolePlugins: { en: 'Plugins named in the guide', vi: 'Plugin được nêu trong hướng dẫn', ko: '가이드에 나온 플러그인', th: 'ปลั๊กอินที่ระบุในคู่มือ' },
    roleCanvases: { en: 'Canvases the guide names', vi: 'Canvas mà hướng dẫn nêu', ko: '가이드에 나온 캔버스', th: 'แคนวาสที่ระบุในคู่มือ' },
    roleHandoffs: { en: 'Hand-offs', vi: 'Bàn giao', ko: '인수인계', th: 'การส่งต่องาน' },
    roleHandoffWith: { en: 'With {role}', vi: 'Với {role}', ko: '{role}와의 협업', th: 'ร่วมกับ {role}' },
    rolePractice: { en: 'Practice in this lab', vi: 'Thực hành trong bài lab này', ko: '이 실습에서 연습하기', th: 'ฝึกปฏิบัติในบทเรียนนี้' },
    roleNoPractice: { en: 'This lab has no hands-on step for this card yet.', vi: 'Bài lab này chưa có bước thực hành riêng cho thẻ này.', ko: '이 카드에 해당하는 실습 단계는 아직 없습니다.', th: 'ยังไม่มีขั้นตอนฝึกปฏิบัติสำหรับการ์ดนี้' },
    roleSource: { en: 'Role guide in the HVE docs', vi: 'Hướng dẫn vai trò trong tài liệu HVE', ko: 'HVE 문서의 역할 가이드', th: 'คู่มือบทบาทในเอกสาร HVE' },
    roleReference: { en: 'Reference, not a role', vi: 'Tham khảo, không phải vai trò', ko: '역할이 아닌 참고 자료', th: 'ข้อมูลอ้างอิง ไม่ใช่บทบาท' },

    /* Footer label counts */
    footerLabels: {
      en: 'On this route: {documented} steps documented, {alpha} steps alpha (not yet confirmed in the docs or on a real client). The client screens were not run end to end.',
      vi: 'Ở route này: {documented} bước có trong tài liệu, {alpha} bước alpha (chưa được xác nhận trong tài liệu hay trên client thật). Các màn hình của client chưa được chạy thử từ đầu đến cuối.',
      ko: '이 경로: 문서 확인 {documented}단계, 알파 {alpha}단계(문서나 실제 클라이언트에서 아직 확인되지 않음). 클라이언트 화면을 처음부터 끝까지 실행해 보지는 않았습니다.',
      th: 'เส้นทางนี้มี {documented} ขั้นตอนที่มีเอกสารรองรับ และ {alpha} ขั้นตอนระดับอัลฟา (ยังไม่ได้ยืนยันจากเอกสารหรือไคลเอนต์จริง) ยังไม่ได้ทดสอบทุกหน้าจอในไคลเอนต์ตั้งแต่ต้นจนจบ'
    }
  };
})(typeof window !== 'undefined' ? window : this);
