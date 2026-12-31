/* M9: tour of the specialist skills (code-review, security, accessibility, git-workflow) against Contoso Workshop Assistant, plus a reference table of the other skills. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;
  var app = HVE.spec.assistant;

  var skipNote = {
    type: 'callout',
    kind: 'note',
    title: { en: 'Skipping this step', vi: 'Bỏ qua bước này', ko: '이 단계 건너뛰기', th: 'การข้ามขั้นตอนนี้' },
    text: {
      en: 'If your Copilot plan or organization blocks this skill, use **Skip this step** and carry on. Nothing later depends on it.',
      vi: 'Nếu gói Copilot hoặc tổ chức của bạn chặn skill này, hãy dùng **Bỏ qua bước này** rồi đi tiếp. Các bước sau không phụ thuộc vào nó.',
      ko: 'Copilot 요금제나 조직에서 이 스킬을 차단하면 **' + HVE.ui.skipStep.ko + '** 버튼을 누르고 계속하세요. 이후 단계에는 영향이 없습니다.',
      th: 'หากแผน Copilot หรือองค์กรบล็อกสกิลนี้ ให้เลือก **' + HVE.ui.skipStep.th + '** แล้วทำต่อได้เลย ขั้นตอนถัดไปไม่ต้องใช้สกิลนี้'
    }
  };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'skills',
    group: 'hero',
    title: { en: 'Specialist skills tour', vi: 'Tham quan các skill chuyên biệt', ko: '전문 스킬 둘러보기', th: 'สำรวจสกิลเฉพาะทาง' },
    summary: {
      en: 'Run the code-review, security, accessibility and git-workflow skills against Contoso Workshop Assistant, learn to read their reports, and see the other skills at a glance.',
      vi: 'Chạy các skill code-review, security, accessibility và git-workflow trên Contoso Workshop Assistant, học cách đọc báo cáo của chúng, và xem lướt qua các skill còn lại.',
      ko: 'Contoso Workshop Assistant에서 code-review, security, accessibility, git-workflow 스킬을 실행하고 보고서 읽는 법을 익힌 뒤 다른 스킬도 한눈에 살펴보세요.',
      th: 'ลองใช้สกิล code-review, security, accessibility และ git-workflow กับ Contoso Workshop Assistant เรียนรู้วิธีอ่านรายงาน แล้วดูภาพรวมของสกิลอื่นๆ'
    },
    goal: T(
      'Run four specialist skills on Contoso Workshop Assistant and learn to read their reports, their findings and their coverage limits.',
      'Chạy bốn skill chuyên biệt trên Contoso Workshop Assistant và học cách đọc báo cáo, phát hiện và giới hạn phạm vi của chúng.',
      'Contoso Workshop Assistant에서 전문 스킬 4개를 실행하고 보고서의 지적 사항과 검토 범위의 한계를 파악하는 법을 배웁니다.',
      'ใช้สกิลเฉพาะทาง 4 สกิลกับ Contoso Workshop Assistant แล้วฝึกอ่านรายงาน ดูข้อค้นพบและข้อจำกัดของขอบเขตการตรวจ'
    ),
    produces: [
      T('Review, security and accessibility reports under .copilot-tracking/', 'Các báo cáo review, security và accessibility trong .copilot-tracking/', '.copilot-tracking/ 아래의 코드 검토, 보안, 접근성 보고서', 'รายงานการตรวจโค้ด ความปลอดภัย และการเข้าถึงใน .copilot-tracking/'),
      T('A proposed Conventional Commit message to read', 'Một thông điệp Conventional Commit được đề xuất để đọc', '읽고 검토할 Conventional Commit 메시지 초안', 'ร่างข้อความ Conventional Commit สำหรับอ่านทบทวน')
    ],
    needs: [
      T('Module 8 done: you committed the room change', 'Đã xong module 8: bạn đã commit thay đổi về phòng', '모듈 8 완료: 강의실 변경 사항을 커밋함', 'จบโมดูล 8 และคอมมิตการเปลี่ยนห้องแล้ว'),
      T('A plan that allows each skill; skip any that is blocked', 'Một gói cho phép từng skill; bỏ qua skill nào bị chặn', '각 스킬을 허용하는 요금제(차단된 스킬은 건너뛰세요)', 'แผนที่อนุญาตให้ใช้แต่ละสกิล หากสกิลใดถูกบล็อกให้ข้ามไป')
    ],
    done: [
      T('State one finding (or none) and one coverage limit per report', 'Nêu kết quả (có hay không có phát hiện) và một giới hạn của mỗi báo cáo', '보고서마다 지적 사항 한 가지(없으면 없다고)와 검토 범위의 한계 한 가지 설명하기', 'บอกข้อค้นพบหนึ่งข้อ (หรือบอกว่าไม่พบ) และข้อจำกัดของขอบเขตการตรวจหนึ่งข้อในแต่ละรายงาน'),
      T('Nothing was staged, committed or posted without your consent', 'Không có gì được staging, commit hay đăng khi chưa có sự đồng ý của bạn', '동의 없이 스테이징, 커밋, 게시한 내용이 없음', 'ไม่มีการสเตจ คอมมิต หรือโพสต์โดยไม่ได้รับความยินยอมจากคุณ')
    ],
    facilitator: {
      minutes: 30,
      talkingPoints: [
        {
          en: 'RPI is one skill among many. The specialist skills each have their own modes, scopes and reports, and you reach for one when the question is narrower than a whole workflow.',
          vi: 'RPI chỉ là một skill trong nhiều skill. Mỗi skill chuyên biệt có chế độ, phạm vi và báo cáo riêng, và bạn dùng chúng khi câu hỏi hẹp hơn cả một quy trình.',
          ko: 'RPI는 여러 스킬 중 하나입니다. 전문 스킬마다 모드, 범위, 보고서가 다릅니다. 전체 워크플로보다 좁은 주제를 다룰 때 알맞은 스킬을 골라 쓰세요.',
          th: 'RPI เป็นเพียงหนึ่งในหลายสกิล สกิลเฉพาะทางแต่ละตัวมีโหมด ขอบเขต และรายงานของตัวเอง เลือกใช้เมื่อคำถามเจาะจงกว่าการทำทั้งเวิร์กโฟลว์'
        },
        {
          en: 'A skill report is evidence to review, not a verdict. Humans stay accountable for what ships, and a finding only counts once someone has checked it.',
          vi: 'Báo cáo của skill là bằng chứng để xem xét, không phải phán quyết. Con người vẫn chịu trách nhiệm về những gì được phát hành, và một phát hiện chỉ có giá trị khi đã có người kiểm chứng.',
          ko: '스킬 보고서는 검토할 근거이지 최종 판정이 아닙니다. 배포 결과에 대한 책임은 사람에게 있으며, 지적 사항도 누군가 확인해야 유효합니다.',
          th: 'รายงานของสกิลคือหลักฐานให้พิจารณา ไม่ใช่คำตัดสิน คนยังต้องรับผิดชอบสิ่งที่เผยแพร่ และต้องมีคนตรวจสอบก่อนจึงจะถือว่าข้อค้นพบนั้นใช้ได้'
        },
        {
          en: 'Good reports state their coverage limits and do not claim tests passed unless results were captured. A static scan cannot settle keyboard behavior or what a screen reader announces, so those stay open until a person checks.',
          vi: 'Báo cáo tốt nêu rõ giới hạn phạm vi và không khẳng định test đã qua nếu chưa ghi nhận kết quả. Quét tĩnh không thể kết luận hành vi bàn phím hay nội dung trình đọc màn hình đọc ra, nên những điểm đó vẫn mở cho đến khi có người kiểm tra.',
          ko: '좋은 보고서는 검토 범위의 한계를 밝히고 결과를 기록하지 않은 테스트를 통과했다고 하지 않습니다. 키보드 동작이나 화면 읽기 프로그램이 읽어 주는 내용은 정적 검사만으로 판단할 수 없어 사람이 확인할 때까지 미결로 둡니다.',
          th: 'รายงานที่ดีระบุข้อจำกัดของการตรวจ และจะไม่อ้างว่าผ่านการทดสอบหากไม่ได้บันทึกผล การสแกนแบบสถิตยืนยันไม่ได้ว่าแป้นพิมพ์ทำงานอย่างไรหรือโปรแกรมอ่านหน้าจออ่านอะไร จึงต้องรอให้คนตรวจ'
        },
        {
          en: 'Skills that change Git, such as `git-workflow`, ask for explicit confirmation before every local-config, staging, commit, push or remote change. Read the proposal before you confirm.',
          vi: 'Các skill thay đổi Git, như `git-workflow`, xin xác nhận rõ ràng trước mỗi thay đổi cấu hình cục bộ, staging, commit, push hoặc thao tác từ xa. Hãy đọc đề xuất trước khi xác nhận.',
          ko: '`git-workflow`처럼 Git을 변경하는 스킬은 로컬 설정 변경, 스테이징, 커밋, 푸시, 원격 변경을 할 때마다 명시적 확인을 요청합니다. 확인하기 전에 제안을 읽으세요.',
          th: 'สกิลที่เปลี่ยนแปลง Git เช่น `git-workflow` จะขอให้คุณยืนยันอย่างชัดเจนทุกครั้งก่อนเปลี่ยนการตั้งค่าในเครื่อง สเตจ คอมมิต พุช หรือแก้ไขที่รีโมต อ่านข้อเสนอก่อนยืนยัน'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room for one finding they disagreed with, and how they decided it was wrong or right.',
          vi: 'Điểm kiểm tra: hỏi cả lớp về một phát hiện họ không đồng ý, và họ đã quyết định nó đúng hay sai bằng cách nào.',
          ko: '확인 질문: 참가자들에게 동의하지 않았던 지적 사항 한 가지와 그 타당성을 어떻게 판단했는지 물어보세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมถึงข้อค้นพบหนึ่งข้อที่ไม่เห็นด้วย และวิธีตัดสินว่าข้อนั้นถูกหรือผิด'
        },
        {
          en: 'Checkpoint: ask the room which coverage limits their reports stated, and which limit worries them most.',
          vi: 'Điểm kiểm tra: hỏi cả lớp những giới hạn phạm vi nào được nêu trong báo cáo của họ, và giới hạn nào khiến họ lo nhất.',
          ko: '확인 질문: 보고서에 어떤 검토 범위의 한계가 명시됐고 무엇이 가장 우려되는지 참가자들에게 물어보세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมว่ารายงานระบุข้อจำกัดของการตรวจอะไรบ้าง และกังวลกับข้อใดที่สุด'
        },
        {
          en: 'Checkpoint: ask the room which skill they would add first to their own team routine, and who signs off on its result.',
          vi: 'Điểm kiểm tra: hỏi cả lớp skill nào họ sẽ thêm đầu tiên vào quy trình của nhóm mình, và ai là người duyệt kết quả của nó.',
          ko: '확인 질문: 팀의 일상 업무에 가장 먼저 추가할 스킬과 결과를 승인할 사람이 누구인지 참가자들에게 물어보세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมว่าจะเพิ่มสกิลใดในงานประจำของทีมก่อน และใครจะเป็นผู้อนุมัติผล'
        }
      ]
    },
    steps: [
      {
        id: 'skills-orient',
        title: { en: 'Read skill reports with care', vi: 'Đọc báo cáo của skill một cách cẩn trọng', ko: '스킬 보고서 꼼꼼히 읽기', th: 'อ่านรายงานของสกิลอย่างละเอียด' },
        why: {
          en: 'The skills write reports, and you decide what to do with them.',
          vi: 'Các skill viết báo cáo, còn bạn quyết định làm gì với chúng.',
          ko: '보고서는 스킬이 작성하고, 어떻게 활용할지는 여러분이 결정합니다.',
          th: 'สกิลเขียนรายงาน ส่วนคุณตัดสินใจว่าจะนำไปใช้อย่างไร'
        },
        verification: {
          status: 'alpha',
          note: T(
            'The VS Code plugin-prefixed names, `copilot skill list` and the skill reference match the HVE docs. Typing `/` or opening the skill picker in the App is worded differently across the docs and was not run.',
            'Các tên skill có tiền tố plugin ở VS Code, `copilot skill list` và tài liệu skill khớp với tài liệu HVE. Việc gõ `/` hoặc mở bộ chọn skill ở App được diễn đạt khác nhau giữa các tài liệu và chưa được chạy thử.',
            'VS Code의 플러그인 접두사가 붙은 이름, `copilot skill list`, 스킬 참조는 HVE 문서와 일치합니다. App에서 `/`를 입력하거나 스킬 선택기를 여는 방법은 문서마다 표현이 다르며 직접 실행해 보지 않았습니다.',
            'ชื่อที่มีคำนำหน้าปลั๊กอินใน VS Code, `copilot skill list` และข้อมูลอ้างอิงสกิลตรงกับเอกสาร HVE ส่วนวิธีพิมพ์ `/` หรือเปิดตัวเลือกสกิลใน App นั้น เอกสารแต่ละฉบับใช้ถ้อยคำต่างกันและยังไม่ได้ทดลองจริง'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'In this module you run four specialist skills against the Contoso Workshop Assistant you built, so you can judge every result yourself. Keep these four ideas in mind.',
              vi: 'Trong module này bạn chạy bốn skill chuyên biệt trên Contoso Workshop Assistant do chính bạn xây dựng, nên có thể tự đánh giá mọi kết quả. Hãy nhớ bốn ý sau.',
              ko: '이 모듈에서는 직접 만든 Contoso Workshop Assistant에 전문 스킬 4개를 실행하고 각 결과를 스스로 판단합니다. 다음 네 가지를 기억하세요.',
              th: 'ในโมดูลนี้ คุณจะใช้สกิลเฉพาะทาง 4 สกิลกับ Contoso Workshop Assistant ที่สร้างไว้ แล้วตัดสินแต่ละผลด้วยตัวเอง จำหลัก 4 ข้อนี้ไว้'
            }
          },
          {
            type: 'list',
            items: [
              { en: 'A report is evidence to review, not a verdict. You stay accountable for what you ship.', vi: 'Báo cáo là bằng chứng để xem xét, không phải phán quyết. Bạn vẫn chịu trách nhiệm về những gì mình phát hành.', ko: '보고서는 검토할 근거이지 최종 판정이 아닙니다. 배포 결과에 대한 책임은 여러분에게 있습니다.', th: 'รายงานคือหลักฐานให้พิจารณา ไม่ใช่คำตัดสิน คุณยังต้องรับผิดชอบสิ่งที่เผยแพร่' },
              { en: 'Skills state their coverage limits. A report that says what it did not check or run is doing its job.', vi: 'Các skill nêu rõ giới hạn phạm vi. Một báo cáo nói rõ điều gì nó chưa kiểm tra hoặc chưa chạy là đang làm đúng việc.', ko: '스킬은 검토 범위의 한계를 밝힙니다. 확인하거나 실행하지 않은 항목을 명시한 보고서는 제 역할을 한 것입니다.', th: 'สกิลจะระบุข้อจำกัดของขอบเขตการตรวจ รายงานที่บอกว่าไม่ได้ตรวจหรือรันอะไรบ้างถือว่าทำหน้าที่ได้ดี' },
              { en: 'A skill does not claim tests passed unless it captured the results.', vi: 'Skill không khẳng định test đã qua nếu nó chưa ghi nhận được kết quả.', ko: '스킬은 결과를 기록하지 않은 테스트가 통과했다고 하지 않습니다.', th: 'สกิลจะไม่อ้างว่าการทดสอบผ่านหากไม่ได้บันทึกผล' },
              { en: 'Reports are saved as files under `.copilot-tracking/`, so you can reopen and re-read them later.', vi: 'Báo cáo được lưu thành tệp trong `.copilot-tracking/`, nên bạn có thể mở lại và đọc lại sau.', ko: '보고서는 `.copilot-tracking/` 아래에 파일로 저장되므로 나중에 다시 열어 읽을 수 있습니다.', th: 'รายงานจะบันทึกเป็นไฟล์ใน `.copilot-tracking/` ให้คุณเปิดอ่านซ้ำได้ภายหลัง' }
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Skipping a skill', vi: 'Bỏ qua một skill', ko: '스킬 건너뛰기', th: 'การข้ามสกิล' },
            text: {
              en: 'If your Copilot plan or organization blocks a skill, use **Skip this step** on that step and carry on. You can still read the reference table at the end.',
              vi: 'Nếu gói Copilot hoặc tổ chức của bạn chặn một skill, hãy dùng **Bỏ qua bước này** ở bước đó rồi đi tiếp. Bạn vẫn đọc được bảng tham chiếu ở cuối module.',
              ko: 'Copilot 요금제나 조직에서 스킬을 차단하면 해당 단계에서 **' + HVE.ui.skipStep.ko + '** 버튼을 누르고 계속하세요. 마지막 참조 표는 여전히 읽을 수 있습니다.',
              th: 'หากแผน Copilot หรือองค์กรบล็อกสกิล ให้เลือก **' + HVE.ui.skipStep.th + '** ในขั้นตอนนั้นแล้วทำต่อ คุณยังอ่านตารางอ้างอิงท้ายบทได้'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Open your `contoso-assistant` folder in your client and start a new chat.', vi: 'Mở thư mục `contoso-assistant` trong client của bạn và bắt đầu một cuộc chat mới.', ko: '클라이언트에서 `contoso-assistant` 폴더를 열고 새 채팅을 시작하세요.', th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์แล้วเริ่มแชตใหม่' },
              { en: 'Check that the four skills are available.', vi: 'Kiểm tra bốn skill có sẵn.', ko: '스킬 4개를 모두 사용할 수 있는지 확인하세요.', th: 'ตรวจว่ามีสกิลทั้ง 4 ตัวให้ใช้' }
            ]
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'text',
                  text: {
                    en: 'In the Copilot App, open the skill picker or type `/`, and look for `code-review`, `security`, `accessibility` and `git-workflow`.',
                    vi: 'Trong Copilot App, mở bộ chọn skill hoặc gõ `/`, rồi tìm `code-review`, `security`, `accessibility` và `git-workflow`.',
                    ko: 'Copilot App에서 스킬 선택기를 열거나 `/`를 입력한 뒤 `code-review`, `security`, `accessibility`, `git-workflow`를 찾으세요.',
                    th: 'ใน Copilot App ให้เปิดตัวเลือกสกิลหรือพิมพ์ `/` แล้วมองหา `code-review`, `security`, `accessibility` และ `git-workflow`'
                  }
                }
              ],
              cli: [
                { type: 'command', label: { en: 'List the skills Copilot CLI can see', vi: 'Liệt kê các skill Copilot CLI nhìn thấy', ko: 'Copilot CLI가 인식하는 스킬 목록 보기', th: 'แสดงรายการสกิลที่ Copilot CLI มองเห็น' }, ref: 'cliSkillList' }
              ],
              vscode: [
                {
                  type: 'text',
                  text: {
                    en: 'In VS Code, make sure the chat session target is **Copilot**, type `/` in the chat, and look for `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility` and `hve-core:git-workflow`. If you installed focused plugins instead of All, the prefixes are `hve-base:`, `hve-trust-and-safety:` and `hve-delivery:`.',
                    vi: 'Trong VS Code, hãy chắc chắn đích của phiên chat là **Copilot**, gõ `/` trong khung chat, rồi tìm `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility` và `hve-core:git-workflow`. Nếu bạn cài các plugin riêng lẻ thay vì All, các tiền tố là `hve-base:`, `hve-trust-and-safety:` và `hve-delivery:`.',
                    ko: 'VS Code에서 채팅 세션 대상이 **Copilot**인지 확인하고 채팅에 `/`를 입력한 뒤 `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility`, `hve-core:git-workflow`를 찾으세요. All 대신 분야별 플러그인을 설치했다면 접두사는 `hve-base:`, `hve-trust-and-safety:`, `hve-delivery:`입니다.',
                    th: 'ใน VS Code ตรวจว่าเป้าหมายของเซสชันแชตเป็น **Copilot** พิมพ์ `/` ในแชต แล้วมองหา `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility` และ `hve-core:git-workflow` หากติดตั้งปลั๊กอินเฉพาะด้านแทน All คำนำหน้าคือ `hve-base:`, `hve-trust-and-safety:` และ `hve-delivery:`'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '출력 결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'A skill missing from the list usually means the plugin is not loaded in this session. Start a new session, or see the [install module](#install) and the troubleshooting guide.',
              vi: 'Một skill thiếu trong danh sách thường nghĩa là plugin chưa được nạp trong phiên này. Hãy bắt đầu một phiên mới, hoặc xem [module cài đặt](#install) và hướng dẫn xử lý sự cố.',
              ko: '목록에 스킬이 없다면 대개 이 세션에 플러그인이 로드되지 않은 것입니다. 새 세션을 시작하거나 [설치 모듈](#install)과 문제 해결 가이드를 참조하세요.',
              th: 'หากสกิลไม่อยู่ในรายการ มักเป็นเพราะเซสชันนี้ยังไม่ได้โหลดปลั๊กอิน เริ่มเซสชันใหม่หรือดู[โมดูลการติดตั้ง](#install) และคู่มือแก้ไขปัญหา'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE Core skills reference', vi: 'Tài liệu tham chiếu các skill của HVE Core', ko: 'HVE Core 스킬 참조', th: 'ข้อมูลอ้างอิงสกิล HVE Core' }, url: U('urlSkills') },
              { label: { en: 'HVE Core troubleshooting', vi: 'Xử lý sự cố HVE Core', ko: 'HVE Core 문제 해결', th: 'การแก้ไขปัญหา HVE Core' }, url: U('urlTroubleshooting') }
            ]
          },
          {
            type: 'check',
            id: 'skills-orient-new-chat',
            kind: 'requirement',
            label: { en: 'I opened `contoso-assistant` in a new chat session.', vi: 'Tôi đã mở `contoso-assistant` trong một phiên chat mới.', ko: '새 채팅 세션에서 `contoso-assistant`를 열었습니다.', th: 'ฉันเปิด `contoso-assistant` ในเซสชันแชตใหม่แล้ว' }
          },
          {
            type: 'check',
            id: 'skills-orient-listed',
            kind: 'verify',
            label: { en: 'I can see `code-review`, `security`, `accessibility` and `git-workflow` in my client.', vi: 'Tôi thấy `code-review`, `security`, `accessibility` và `git-workflow` trong client của mình.', ko: '클라이언트에 `code-review`, `security`, `accessibility`, `git-workflow`가 보입니다.', th: 'ฉันเห็น `code-review`, `security`, `accessibility` และ `git-workflow` ในไคลเอนต์' }
          }
        ]
      },
      {
        id: 'skills-code-review',
        title: { en: 'Review Contoso Workshop Assistant with code-review', vi: 'Review Contoso Workshop Assistant bằng code-review', ko: 'code-review로 Contoso Workshop Assistant 검토하기', th: 'ตรวจ Contoso Workshop Assistant ด้วย code-review' },
        why: {
          en: 'Compare the assistant with its first commit. Did updating the room change any other answer or citation?',
          vi: 'So sánh trợ lý với commit đầu tiên. Việc đổi phòng có ảnh hưởng câu trả lời hay nguồn nào khác không?',
          ko: '도우미를 첫 커밋과 비교하세요. 강의실을 업데이트하면서 다른 답변이나 인용 출처도 바뀌었나요?',
          th: 'เปรียบเทียบผู้ช่วยกับคอมมิตแรก การอัปเดตห้องทำให้คำตอบหรือการอ้างอิงอื่นเปลี่ยนไปด้วยไหม'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app against first commit 4bbf816. The canvas opened by itself. Functional and accessibility found nothing; Copilot left security blocked, so the review ended with no outcome. In a later facilitator pilot, an optional RAI review was added from the canvas with Add and Review and send, and the card showed The agent has the request. The CLI and VS Code were not run.',
            'Chạy trong ứng dụng Copilot với commit đầu tiên 4bbf816. Canvas tự mở. Review chức năng và accessibility không thấy vấn đề; Copilot để security bị blocked, nên review kết thúc mà không có kết quả. Trong một lần facilitator chạy thử sau đó, review RAI tùy chọn được thêm từ canvas bằng Add và Review and send, và thẻ hiện The agent has the request. CLI và VS Code chưa được chạy.',
            'Copilot 앱에서 첫 커밋 4bbf816과 비교해 실행했습니다. 캔버스는 자동으로 열렸습니다. 기능과 접근성 검토에서 지적 사항은 없었지만 Copilot이 보안 검토를 차단 상태로 둬 결론 없이 끝났습니다. 이후 진행자 시범 운영에서는 캔버스의 Add와 Review and send로 선택 사항인 RAI 검토를 추가했고, 카드에 The agent has the request가 표시됐습니다. CLI와 VS Code에서는 실행하지 않았습니다.',
            'ทดสอบในแอป Copilot โดยเทียบกับคอมมิตแรก 4bbf816 แคนวาสเปิดเอง การตรวจการทำงานและการเข้าถึงไม่พบปัญหา แต่ Copilot ยังคงบล็อกการตรวจความปลอดภัยจึงจบโดยไม่มีข้อสรุป ต่อมาผู้จัดทดลองเพิ่มการตรวจเสริม RAI จากแคนวาสด้วย Add และ Review and send การ์ดแสดง The agent has the request ไม่ได้ทดลองใน CLI และ VS Code'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Find the hash of your first commit. `git log --oneline` lists the newest commit first, so the first commit is the last line.', vi: 'Tìm mã hash của commit đầu tiên. `git log --oneline` liệt kê commit mới nhất trước, nên commit đầu tiên nằm ở dòng cuối.', ko: '첫 커밋의 해시를 찾으세요. `git log --oneline`은 최신 커밋부터 표시하므로 첫 커밋은 마지막 줄입니다.', th: 'หาแฮชของคอมมิตแรก `git log --oneline` แสดงคอมมิตล่าสุดก่อน คอมมิตแรกจึงอยู่บรรทัดสุดท้าย' },
              { en: 'Paste the prompt below and replace `<first-commit-hash>` with that hash.', vi: 'Dán prompt bên dưới và thay `<first-commit-hash>` bằng mã hash đó.', ko: '아래 프롬프트를 붙여 넣고 `<first-commit-hash>`를 해당 해시로 바꾸세요.', th: 'วางพรอมต์ด้านล่างแล้วแทน `<first-commit-hash>` ด้วยแฮชนั้น' },
              { en: 'If you have uncommitted work instead, replace the whole "compared with" sentence with: review my staged and unstaged local changes. The skill can review a commit, a branch comparison, or staged, unstaged or combined local changes, so say which one you mean.', vi: 'Nếu bạn có thay đổi chưa commit, hãy thay cả câu "so với" bằng: review các thay đổi cục bộ đã staging và chưa staging của tôi. Skill có thể review một commit, một phép so sánh nhánh, hoặc các thay đổi cục bộ đã staging, chưa staging hay gộp cả hai, nên hãy nói rõ bạn muốn loại nào.', ko: '아직 커밋하지 않은 작업을 검토하려면 "비교해"가 들어간 문장 전체를 다음으로 바꾸세요. 스테이징한 로컬 변경 사항과 스테이징하지 않은 로컬 변경 사항을 모두 검토해 줘. 스킬은 커밋, 브랜치 간 차이, 스테이징한 로컬 변경 사항, 스테이징하지 않은 변경 사항 또는 둘 다를 검토할 수 있으니 대상을 명시하세요.', th: 'หากมีงานที่ยังไม่คอมมิต ให้แทนทั้งประโยคที่มีคำว่า “เทียบกับ” ด้วย: ตรวจการเปลี่ยนแปลงในเครื่องของฉันทั้งที่สเตจแล้วและยังไม่สเตจ สกิลตรวจได้ทั้งคอมมิต ผลเปรียบเทียบสาขา หรือการเปลี่ยนแปลงในเครื่องที่สเตจแล้ว ยังไม่สเตจ หรือทั้งสองแบบ จึงควรระบุให้ชัด' }
            ]
          },
          { type: 'command', label: { en: 'Find your first commit', vi: 'Tìm commit đầu tiên', ko: '첫 커밋 찾기', th: 'ค้นหาคอมมิตแรก' }, ref: 'gitLog' },
          {
            type: 'prompt',
            label: { en: 'Code review prompt', vi: 'Prompt code review', ko: '코드 검토 프롬프트', th: 'พรอมต์ตรวจโค้ด' },
            text: {
              en: '{{skill:code-review}} Review the committed ' + app.name + ' in this repository compared with its first commit <first-commit-hash>. Do the functional review, and also request the security and accessibility vectors. Write the review report and list its coverage limits. Do not stage, commit or post anything.',
              vi: '{{skill:code-review}} Review ' + app.name + ' đã commit trong repository này, so với commit đầu tiên của nó <first-commit-hash>. Thực hiện review chức năng, và yêu cầu thêm các vector security và accessibility. Ghi báo cáo review và liệt kê các giới hạn phạm vi của nó. Không staging, commit hay đăng bất cứ thứ gì.',
              ko: '{{skill:code-review}} 이 저장소에 커밋된 ' + app.name + ' 버전을 첫 커밋 <first-commit-hash>와 비교해 검토해 줘. 기능 검토를 수행하고 보안과 접근성 검토도 요청해 줘. 검토 보고서를 작성하고 검토 범위의 한계를 나열해 줘. 아무것도 스테이징하거나 커밋하거나 게시하지 마.',
              th: '{{skill:code-review}} ตรวจ ' + app.name + ' ที่คอมมิตไว้ในที่เก็บนี้เทียบกับคอมมิตแรก <first-commit-hash> ตรวจการทำงานและขอให้ตรวจด้านความปลอดภัยและการเข้าถึงด้วย เขียนรายงานพร้อมระบุข้อจำกัดของขอบเขตการตรวจ ห้ามสเตจ คอมมิต หรือโพสต์อะไร'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The original assistant is the baseline. Look for evidence that `announcements.md` overrides the room but not the start time. Add `mode=guided` to choose the review areas yourself.',
              vi: 'Trợ lý ban đầu là mốc so sánh. Tìm bằng chứng cho thấy `announcements.md` chỉ thay phòng, không thay giờ bắt đầu. Thêm `mode=guided` để tự chọn các mảng review.',
              ko: '원래 도우미가 비교 기준입니다. `announcements.md`가 강의실 정보만 덮어쓰고 시작 시간은 바꾸지 않는다는 근거를 찾으세요. 검토 영역을 직접 선택하려면 `mode=guided`를 추가하세요.',
              th: 'ใช้ผู้ช่วยเวอร์ชันเดิมเป็นเกณฑ์ หาหลักฐานว่า `announcements.md` แทนที่ข้อมูลห้องแต่ไม่เปลี่ยนเวลาเริ่ม เพิ่ม `mode=guided` เพื่อเลือกส่วนที่จะตรวจเอง'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'This skill keeps your source and Git read-only and asks for consent before it stages or posts anything. Still read every approval prompt before you accept it.',
              vi: 'Skill này giữ mã nguồn và Git ở chế độ chỉ đọc, và xin phép trước khi staging hoặc đăng bất cứ thứ gì. Dù vậy, hãy đọc từng yêu cầu cấp quyền trước khi đồng ý.',
              ko: '이 스킬은 소스와 Git을 읽기 전용으로 유지하고 스테이징하거나 게시하기 전에 동의를 구합니다. 그래도 승인 요청은 매번 읽고 수락하세요.',
              th: 'สกิลนี้อ่านซอร์สและ Git อย่างเดียว และจะขอความยินยอมก่อนสเตจหรือโพสต์ ถึงอย่างนั้นก็ควรอ่านคำขออนุมัติทุกครั้งก่อนยอมรับ'
            }
          },
          {
            type: 'text',
            text: T(
              'When your client offers canvases, `{{skill:code-review}}` opens the Code Review canvas beside the chat by itself. Without canvases, the review runs in chat with the same evidence, and the report on disk is the same. The canvas never edits your source, posts comments, submits or approves reviews, resolves threads or merges pull requests. It records your feedback in `feedback.json` in the review folder.',
              'Khi client của bạn có canvas, `{{skill:code-review}}` tự mở canvas Code Review bên cạnh khung chat. Không có canvas thì review chạy trong chat với cùng bằng chứng, và báo cáo trên đĩa vẫn như nhau. Canvas không bao giờ sửa mã nguồn của bạn, đăng bình luận, gửi hoặc duyệt review, đóng thread hay merge pull request. Nó ghi phản hồi của bạn vào `feedback.json` trong thư mục review.',
              '클라이언트가 캔버스를 지원하면 `{{skill:code-review}}`가 채팅 옆에 Code Review 캔버스를 자동으로 엽니다. 캔버스가 없으면 같은 근거로 채팅에서 검토하며 디스크에 저장되는 보고서도 같습니다. 캔버스는 소스를 편집하거나 댓글을 게시하거나 검토를 제출·승인하거나 스레드를 해결 처리하거나 끌어오기 요청을 병합하지 않습니다. 피드백은 검토 폴더의 `feedback.json`에 기록합니다.',
              'หากไคลเอนต์รองรับแคนวาส `{{skill:code-review}}` จะเปิดแคนวาส Code Review ข้างแชตเอง หากไม่มีแคนวาส ระบบจะตรวจในแชตโดยใช้หลักฐานเดียวกันและบันทึกรายงานเหมือนกัน แคนวาสจะไม่แก้ซอร์ส โพสต์ความคิดเห็น ส่งหรืออนุมัติผลตรวจ ปิดประเด็นสนทนา หรือผสานคำขอดึงโค้ด แต่จะบันทึกความเห็นของคุณใน `feedback.json` ในโฟลเดอร์ตรวจ'
            )
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Capture, Review, Outcome', 'Capture, Review, Outcome', 'Capture, Review, Outcome', 'Capture, Review, Outcome'),
            role: T(
              'It shows how far the review has got and which areas each reviewer has covered.',
              'Nó cho thấy review đã đi đến đâu và mỗi reviewer đã bao phủ những khu vực nào.',
              '검토 진행 상황과 검토자별로 확인한 영역을 보여 줍니다.',
              'แสดงความคืบหน้าและส่วนที่ผู้ตรวจแต่ละคนตรวจแล้ว'
            ),
            scene: 'codereview-stages',
            parts: HVE.legends['codereview-stages'],
            doIt: [
              T('Run the prompt above and look beside the chat for the Code Review canvas.', 'Chạy prompt phía trên và nhìn bên cạnh khung chat xem canvas Code Review có mở không.', '위 프롬프트를 실행하고 채팅 옆에서 Code Review 캔버스를 찾으세요.', 'รันพรอมต์ด้านบนแล้วมองหาแคนวาส Code Review ข้างแชต'),
              T('Check which stage is active and which lane your areas are in.', 'Kiểm tra giai đoạn nào đang chạy và các khu vực của bạn đang ở làn nào.', '현재 진행 중인 단계와 검토 영역이 어느 레인에 있는지 확인하세요.', 'ตรวจว่ากำลังอยู่ขั้นตอนไหน และส่วนที่คุณเลือกอยู่ในเลนใด')
            ],
            fallback: T(
              'Skip the canvas. Open `review.md` in the review folder, or ask Copilot in chat to list the findings, the areas reviewed and the coverage limits.',
              'Bỏ qua canvas. Mở `review.md` trong thư mục review, hoặc nhờ Copilot trong chat liệt kê các phát hiện, các khu vực đã review và các giới hạn phạm vi.',
              '캔버스는 건너뛰세요. 검토 폴더의 `review.md`를 열거나 채팅에서 Copilot에 지적 사항, 검토한 영역, 검토 범위의 한계를 나열해 달라고 하세요.',
              'ข้ามแคนวาสไป เปิด `review.md` ในโฟลเดอร์ตรวจ หรือขอให้ Copilot ในแชตระบุข้อค้นพบ ส่วนที่ตรวจ และข้อจำกัดของการตรวจ'
            )
          },
          skipNote,
          {
            type: 'expect',
            shot: 'm9-review',
            alt: T(
              'Code Review canvas for 4bbf816 to e4d2849: the Lab 1 room area is Blocked, and Outcome says No outcome yet because security is blocked.',
              'Canvas Code Review cho 4bbf816 đến e4d2849: khu vực Lab 1 room bị Blocked, và Outcome ghi No outcome yet vì security bị blocked.',
              '4bbf816부터 e4d2849까지의 Code Review 캔버스: Lab 1 강의실 영역은 Blocked이고 보안 검토가 차단돼 Outcome에 No outcome yet이 표시됩니다.',
              'แคนวาส Code Review จาก 4bbf816 ถึง e4d2849: ส่วนห้อง Lab 1 เป็น Blocked และ Outcome แสดง No outcome yet เพราะการตรวจความปลอดภัยถูกบล็อก'
            ),
            text: {
              en: 'A report at `.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md` with any findings and its coverage limits. Here security was blocked, so there was no outcome. Zero findings is not a pass. The [next step](#skills-security) covers security.',
              vi: 'Một báo cáo tại `.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md` có các phát hiện (nếu có) và giới hạn phạm vi. Ở đây security bị blocked nên không có kết quả. Không có phát hiện không có nghĩa là đạt. [Bước tiếp theo](#skills-security) xem xét bảo mật.',
              ko: '`.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md`에 지적 사항과 검토 범위의 한계가 담긴 보고서가 저장됩니다. 여기서는 보안 검토가 차단돼 결론이 없었습니다. 지적 사항이 없다고 통과한 것은 아닙니다. [다음 단계](#skills-security)에서 보안을 다룹니다.',
              th: 'รายงานที่ `.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md` ระบุข้อค้นพบและข้อจำกัดของการตรวจ กรณีนี้การตรวจความปลอดภัยถูกบล็อกจึงไม่มีข้อสรุป ไม่พบปัญหาไม่ได้แปลว่าผ่าน [ขั้นตอนถัดไป](#skills-security) จะพูดถึงความปลอดภัย'
            }
          },
          {
            type: 'text',
            text: T(
              'You can widen a running review from the canvas. Below the selected reviewers, **Optional non-functional reviews** stay off unless you request them: **RAI** (model calls, prompts, human oversight), **SSSC** (dependencies, lockfiles, SHA pinning), **Performance** and **Privacy**. **Additional functional perspectives** shows **Standards** and **Readiness**, with the reason Copilot marked them **Not needed**. Select **Add** on a card, then **Review and send**. When Copilot picks it up, the card shows **The agent has the request** and the review continues with that perspective.',
              'Bạn có thể mở rộng một review đang chạy ngay từ canvas. Bên dưới các reviewer đã chọn, **Optional non-functional reviews** luôn tắt trừ khi bạn yêu cầu: **RAI** (lời gọi model, prompt, giám sát của con người), **SSSC** (thư viện phụ thuộc, lockfile, ghim SHA), **Performance** và **Privacy**. **Additional functional perspectives** hiện **Standards** và **Readiness**, kèm lý do Copilot đánh dấu **Not needed**. Chọn **Add** trên một thẻ, rồi **Review and send**. Khi Copilot nhận yêu cầu, thẻ hiện **The agent has the request** và review tiếp tục với góc nhìn đó.',
              '캔버스에서 진행 중인 검토의 범위를 넓힐 수 있습니다. 선택한 검토자 아래의 **Optional non-functional reviews**는 요청해야 켜집니다. **RAI**(모델 호출, 프롬프트, 사람의 감독), **SSSC**(종속성, 잠금 파일, SHA 고정), **Performance**, **Privacy**가 있습니다. **Additional functional perspectives**에는 **Standards**와 **Readiness**가 표시되고 Copilot이 **Not needed**로 표시한 이유도 나옵니다. 카드에서 **Add**를 선택한 다음 **Review and send**를 선택하세요. Copilot이 요청을 받으면 카드에 **The agent has the request**가 표시되고 해당 관점이 검토에 추가됩니다.',
              'ขยายขอบเขตการตรวจที่กำลังดำเนินอยู่ได้จากแคนวาส ใต้รายชื่อผู้ตรวจที่เลือก **Optional non-functional reviews** จะปิดไว้จนกว่าคุณจะขอ ได้แก่ **RAI** (การเรียกโมเดล พรอมต์ การกำกับโดยคน), **SSSC** (การพึ่งพา ไฟล์ล็อก การตรึง SHA), **Performance** และ **Privacy** ส่วน **Additional functional perspectives** แสดง **Standards** และ **Readiness** พร้อมเหตุผลที่ Copilot ระบุว่า **Not needed** เลือก **Add** บนการ์ด แล้วเลือก **Review and send** เมื่อ Copilot รับคำขอ การ์ดจะแสดง **The agent has the request** และการตรวจจะดำเนินต่อโดยเพิ่มมุมมองนั้น'
            )
          },
          {
            type: 'expect',
            shot: 'm9-perspectives',
            alt: T(
              'Code Review canvas: Optional non-functional reviews RAI (The agent has the request), SSSC, Performance and Privacy with Add buttons, and Additional functional perspectives Standards and Readiness marked Not needed with their reasons.',
              'Canvas Code Review: Optional non-functional reviews gồm RAI (The agent has the request), SSSC, Performance và Privacy với nút Add, và Additional functional perspectives gồm Standards và Readiness được đánh dấu Not needed kèm lý do.',
              'Code Review 캔버스: Optional non-functional reviews에 RAI(The agent has the request)와 Add 버튼이 있는 SSSC, Performance, Privacy가 보이고, Additional functional perspectives에는 Standards와 Readiness가 Not needed로 표시된 이유가 나옵니다.',
              'แคนวาส Code Review: ส่วน Optional non-functional reviews แสดง RAI (The agent has the request) และ SSSC, Performance, Privacy พร้อมปุ่ม Add ส่วน Additional functional perspectives แสดง Standards และ Readiness ที่ระบุว่า Not needed พร้อมเหตุผล'
            ),
            text: T(
              'Here **RAI** was added and sent, so it shows **The agent has the request**. The other cards still offer **Add**. For a small static web app, Standards and Readiness are usually **Not needed**; add one only if you have a reason.',
              'Ở đây **RAI** đã được thêm và gửi, nên thẻ hiện **The agent has the request**. Các thẻ khác vẫn có nút **Add**. Với một ứng dụng web tĩnh nhỏ, Standards và Readiness thường là **Not needed**; chỉ thêm khi bạn có lý do.',
              '여기서는 **RAI**를 추가해 전송했으므로 **The agent has the request**가 표시됩니다. 다른 카드에는 여전히 **Add**가 있습니다. 작은 정적 웹 앱에서는 Standards와 Readiness가 대개 **Not needed**이므로 필요한 이유가 있을 때만 추가하세요.',
              'ในตัวอย่างนี้เพิ่มและส่ง **RAI** แล้ว จึงแสดง **The agent has the request** ส่วนการ์ดอื่นยังมี **Add** สำหรับเว็บแอปแบบสถิตขนาดเล็ก Standards และ Readiness มักเป็น **Not needed** ให้เพิ่มเมื่อมีเหตุผลเท่านั้น'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'code-review skill', vi: 'Skill code-review', ko: 'code-review 스킬', th: 'สกิล code-review' }, url: U('urlSkillCodeReview') }]
          },
          {
            type: 'check',
            id: 'skills-code-review-run',
            kind: 'requirement',
            label: { en: 'I ran code-review with my first commit hash and asked for the security and accessibility vectors.', vi: 'Tôi đã chạy code-review với mã hash commit đầu tiên và yêu cầu các vector security và accessibility.', ko: '첫 커밋 해시로 code-review를 실행하고 보안과 접근성 검토도 요청했습니다.', th: 'ฉันรัน code-review ด้วยแฮชของคอมมิตแรกและขอให้ตรวจด้านความปลอดภัยและการเข้าถึงด้วย' }
          },
          {
            type: 'check',
            id: 'skills-code-review-report',
            kind: 'verify',
            label: { en: 'A code review report exists under `.copilot-tracking/reviews/code-reviews/`.', vi: 'Có một báo cáo code review trong `.copilot-tracking/reviews/code-reviews/`.', ko: '`.copilot-tracking/reviews/code-reviews/` 아래에 코드 검토 보고서가 있습니다.', th: 'มีรายงานการตรวจโค้ดใน `.copilot-tracking/reviews/code-reviews/`' }
          },
          {
            type: 'check',
            id: 'skills-code-review-limit',
            kind: 'verify',
            label: { en: 'I can state one finding, or that there were none, and one limit of what it covered or ran.', vi: 'Tôi nêu được một phát hiện, hoặc rằng không có phát hiện nào, và một giới hạn về những gì nó đã bao phủ hoặc đã chạy.', ko: '지적 사항 한 가지(없으면 없다고)와 검토 또는 실행 범위의 한계 한 가지를 설명할 수 있습니다.', th: 'ฉันบอกข้อค้นพบได้หนึ่งข้อหรือบอกว่าไม่พบ และระบุข้อจำกัดของสิ่งที่ตรวจหรือรันได้หนึ่งข้อ' }
          }
        ]
      },
      {
        id: 'skills-security',
        title: T('Review how the assistant handles input', 'Review cách trợ lý xử lý dữ liệu nhập', '도우미의 입력 처리 방식 검토하기', 'ตรวจวิธีที่ผู้ช่วยจัดการข้อมูลที่ป้อน'),
        why: {
          en: 'Even a small client-side app shows how a security report separates what it checked from what it could not.',
          vi: 'Ngay cả một ứng dụng nhỏ chạy phía client cũng cho thấy một báo cáo bảo mật tách bạch điều đã kiểm tra với điều không thể kiểm tra.',
          ko: '작은 클라이언트 측 앱만으로도 보안 보고서가 확인한 내용과 확인할 수 없었던 내용을 어떻게 구분하는지 볼 수 있습니다.',
          th: 'แม้แต่แอปเล็กๆ ที่ทำงานฝั่งไคลเอนต์ก็ช่วยให้เห็นว่ารายงานความปลอดภัยแยกสิ่งที่ตรวจแล้วออกจากสิ่งที่ตรวจไม่ได้อย่างไร'
        },
        verification: {
          status: 'documented',
          note: T(
            'The Code Review canvas guide documents the optional `+ security` review. The buttons were not tried in a live review.',
            'Hướng dẫn canvas Code Review mô tả tùy chọn `+ security`. Các nút chưa được thử trong một lượt review thật.',
            'Code Review 캔버스 가이드에 선택 사항인 `+ security` 검토가 설명돼 있습니다. 실제 검토에서 버튼은 사용해 보지 않았습니다.',
            'คู่มือแคนวาส Code Review อธิบายการตรวจเสริม `+ security` แต่ยังไม่ได้ลองใช้ปุ่มในการตรวจจริง'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `contoso-assistant` so the review starts from a clean context.', vi: 'Bắt đầu một cuộc chat mới trong `contoso-assistant` để lượt review bắt đầu từ ngữ cảnh mới.', ko: '이전 맥락 없이 검토를 시작하려면 `contoso-assistant`에서 새 채팅을 시작하세요.', th: 'เริ่มแชตใหม่ใน `contoso-assistant` เพื่อเริ่มตรวจโดยไม่มีบริบทเดิม' },
              { en: 'Paste the prompt below and send it. `scope=.` means the current folder, which is `contoso-assistant`.', vi: 'Dán prompt bên dưới và gửi đi. `scope=.` nghĩa là thư mục hiện tại, tức `contoso-assistant`.', ko: '아래 프롬프트를 붙여 넣고 전송하세요. `scope=.`은 현재 폴더인 `contoso-assistant`를 뜻합니다.', th: 'วางพรอมต์ด้านล่างแล้วส่ง `scope=.` หมายถึงโฟลเดอร์ปัจจุบัน ซึ่งก็คือ `contoso-assistant`' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Security review prompt', vi: 'Prompt review bảo mật', ko: '보안 검토 프롬프트', th: 'พรอมต์ตรวจความปลอดภัย' },
            text: {
              en: '{{skill:security}} mode=review scope=. Check that questions, answers and source names display as text, and that the offline app neither saves nor sends learner input. Report the evidence and limits of your review.',
              vi: '{{skill:security}} mode=review scope=. Kiểm tra câu hỏi, câu trả lời và tên nguồn hiển thị dạng văn bản, ứng dụng ngoại tuyến không lưu hay gửi nội dung học viên nhập. Báo cáo bằng chứng và giới hạn của lượt review.',
              ko: '{{skill:security}} mode=review scope=. 질문, 답변, 출처 이름이 텍스트로 표시되는지, 오프라인 앱이 학습자의 입력을 저장하거나 전송하지 않는지 확인해 줘. 검토 근거와 한계를 보고해 줘.',
              th: '{{skill:security}} mode=review scope=. ตรวจว่าคำถาม คำตอบ และชื่อแหล่งข้อมูลแสดงเป็นข้อความ และแอปออฟไลน์ไม่บันทึกหรือส่งข้อมูลที่ผู้เรียนป้อน รายงานหลักฐานและข้อจำกัดของการตรวจ'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The `security` skill has other modes too: `planning`, `drift`, `tm7` and `code-scanning`. This lab only uses `review`. It does defensive framework reviews and runs read-only in isolated subagents, so it should not edit `contoso-assistant`.',
              vi: 'Skill `security` còn có các chế độ khác: `planning`, `drift`, `tm7` và `code-scanning`. Bài thực hành này chỉ dùng `review`. Nó thực hiện các lượt review phòng thủ theo khung chuẩn và chạy chỉ đọc trong các subagent tách biệt, nên không được sửa `contoso-assistant`.',
              ko: '`security` 스킬에는 `planning`, `drift`, `tm7`, `code-scanning` 모드도 있습니다. 이 실습에서는 `review`만 사용합니다. 방어 관점에서 프레임워크에 따라 검토하고 격리된 하위 에이전트에서 읽기 전용으로 실행하므로 `contoso-assistant`를 수정하지 않아야 합니다.',
              th: 'สกิล `security` ยังมีโหมด `planning`, `drift`, `tm7` และ `code-scanning` แล็บนี้ใช้เฉพาะ `review` ซึ่งตรวจตามกรอบงานด้านการป้องกันและทำงานแบบอ่านอย่างเดียวในเอเจนต์ย่อยที่แยกจากกัน จึงไม่ควรแก้ไข `contoso-assistant`'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Read each approval prompt before you accept it. A review should only need to read files.',
              vi: 'Hãy đọc từng yêu cầu cấp quyền trước khi đồng ý. Một lượt review chỉ cần đọc tệp.',
              ko: '승인 요청은 매번 읽고 수락하세요. 검토에는 파일 읽기만 필요합니다.',
              th: 'อ่านคำขออนุมัติทุกครั้งก่อนยอมรับ การตรวจควรต้องใช้แค่สิทธิ์อ่านไฟล์'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Security inside a code review', 'Security trong một lượt code review', '코드 검토에 보안 검토 포함하기', 'การตรวจความปลอดภัยระหว่างตรวจโค้ด'),
            text: T(
              'Security is also an opt-in vector of [code-review](#skills-code-review). In the Code Review canvas you can request it for a selected area (`+ security`) and then use **Review and send**. In plain chat, say which area you want reviewed for security. The findings carry a `security` vector pill.',
              'Security cũng là một vector tùy chọn của [code-review](#skills-code-review). Trong canvas Code Review, bạn có thể yêu cầu nó cho một khu vực đã chọn (`+ security`) rồi dùng **Review and send**. Trong chat thông thường, hãy nói rõ khu vực nào bạn muốn review bảo mật. Các phát hiện mang nhãn vector `security`.',
              '보안은 [code-review](#skills-code-review)에서도 선택할 수 있는 검토 관점입니다. Code Review 캔버스에서 선택한 영역에 보안 검토(`+ security`)를 요청한 다음 **Review and send**를 선택하세요. 일반 채팅에서는 보안을 검토할 영역을 말하세요. 지적 사항에는 `security` 배지가 붙습니다.',
              'ความปลอดภัยเป็นอีกด้านที่เลือกตรวจได้ใน [code-review](#skills-code-review) บนแคนวาส Code Review ให้ขอตรวจส่วนที่เลือกด้วย `+ security` แล้วใช้ **Review and send** ในแชตปกติ ให้ระบุส่วนที่ต้องการตรวจความปลอดภัย ข้อค้นพบจะมีป้าย `security`'
            )
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'A security report under `.copilot-tracking/` with findings for `contoso-assistant` and a statement of what it could not check. The exact folder and file name depend on your HVE Core version. A small app may get few findings, and that is fine.',
              vi: 'Một báo cáo bảo mật trong `.copilot-tracking/` với các phát hiện cho `contoso-assistant` và phần nêu rõ điều nó không thể kiểm tra. Thư mục và tên tệp cụ thể phụ thuộc vào phiên bản HVE Core của bạn. Một ứng dụng nhỏ có thể có ít phát hiện, và điều đó hoàn toàn bình thường.',
              ko: '`.copilot-tracking/` 아래에 `contoso-assistant`의 지적 사항과 확인할 수 없었던 내용을 담은 보안 보고서가 저장됩니다. 정확한 폴더와 파일 이름은 HVE Core 버전에 따라 다릅니다. 작은 앱은 지적 사항이 적어도 괜찮습니다.',
              th: 'รายงานความปลอดภัยใน `.copilot-tracking/` ระบุข้อค้นพบใน `contoso-assistant` และสิ่งที่ตรวจไม่ได้ ชื่อโฟลเดอร์และไฟล์ขึ้นอยู่กับเวอร์ชัน HVE Core แอปเล็กอาจมีข้อค้นพบน้อย ซึ่งเป็นเรื่องปกติ'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'security skill', vi: 'Skill security', ko: 'security 스킬', th: 'สกิล security' }, url: U('urlSkillSecurity') }]
          },
          {
            type: 'check',
            id: 'skills-security-run',
            kind: 'requirement',
            label: { en: 'I ran security in review mode on my `contoso-assistant` folder.', vi: 'Tôi đã chạy security ở chế độ review trên thư mục `contoso-assistant` của mình.', ko: '`contoso-assistant` 폴더에서 security를 review 모드로 실행했습니다.', th: 'ฉันรัน security ในโหมด review กับโฟลเดอร์ `contoso-assistant` แล้ว' }
          },
          {
            type: 'check',
            id: 'skills-security-report',
            kind: 'verify',
            label: { en: 'The skill printed the path of a security report it saved.', vi: 'Skill đã in ra đường dẫn của một báo cáo bảo mật mà nó đã lưu.', ko: '스킬이 저장한 보안 보고서 경로를 출력했습니다.', th: 'สกิลแสดงพาธของรายงานความปลอดภัยที่บันทึกไว้แล้ว' }
          },
          {
            type: 'check',
            id: 'skills-security-limit',
            kind: 'verify',
            label: { en: 'I can state one finding, or that there were none, and one limit on what was reviewed.', vi: 'Tôi nêu được một phát hiện hoặc xác nhận không có phát hiện nào, cùng một giới hạn về phạm vi review.', ko: '지적 사항 한 가지(없으면 없다고)와 검토 범위의 한계 한 가지를 설명할 수 있습니다.', th: 'ฉันบอกข้อค้นพบได้หนึ่งข้อหรือบอกว่าไม่พบ และระบุข้อจำกัดของการตรวจได้หนึ่งข้อ' }
          }
        ]
      },
      {
        id: 'skills-accessibility',
        title: T('Plan accessibility checks for the assistant', 'Lập kế hoạch kiểm tra khả năng truy cập cho trợ lý', '도우미 접근성 점검 계획하기', 'วางแผนตรวจการเข้าถึงของผู้ช่วย'),
        why: {
          en: 'Accessibility depends on what a person experiences, so this skill shows how a report names what only a human can verify.',
          vi: 'Khả năng truy cập phụ thuộc vào trải nghiệm của con người, nên skill này cho thấy một báo cáo nêu ra những gì chỉ con người mới kiểm chứng được.',
          ko: '접근성은 사람이 실제로 겪는 경험에 달려 있습니다. 이 스킬로 사람만 확인할 수 있는 항목을 보고서에 어떻게 명시하는지 살펴봅니다.',
          th: 'การเข้าถึงขึ้นอยู่กับประสบการณ์จริงของผู้ใช้ สกิลนี้จึงแสดงให้เห็นว่ารายงานระบุสิ่งที่มีแต่คนเท่านั้นที่ยืนยันได้อย่างไร'
        },
        verification: {
          status: 'documented',
          note: T(
            'The Code Review canvas guide documents the optional `+ accessibility` review. The buttons were not tried in a live review.',
            'Hướng dẫn canvas Code Review mô tả tùy chọn `+ accessibility`. Các nút chưa được thử trong một lượt review thật.',
            'Code Review 캔버스 가이드에 선택 사항인 `+ accessibility` 검토가 설명돼 있습니다. 실제 검토에서 버튼은 사용해 보지 않았습니다.',
            'คู่มือแคนวาส Code Review อธิบายการตรวจเสริม `+ accessibility` แต่ยังไม่ได้ลองใช้ปุ่มในการตรวจจริง'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `contoso-assistant`.', vi: 'Bắt đầu một cuộc chat mới trong `contoso-assistant`.', ko: '`contoso-assistant`에서 새 채팅을 시작하세요.', th: 'เริ่มแชตใหม่ใน `contoso-assistant`' },
              { en: 'Paste the prompt below and send it. It uses `planning` mode and `scope=.` (the current folder), so nothing is probed or run.', vi: 'Dán prompt bên dưới và gửi đi. Nó dùng chế độ `planning` và `scope=.` (thư mục hiện tại), nên không có gì bị thăm dò hay chạy.', ko: '아래 프롬프트를 붙여 넣고 전송하세요. `planning` 모드와 `scope=.`(현재 폴더)을 사용하므로 탐색 검사나 실행은 하지 않습니다.', th: 'วางพรอมต์ด้านล่างแล้วส่ง เนื่องจากใช้โหมด `planning` และ `scope=.` (โฟลเดอร์ปัจจุบัน) จึงไม่มีการตรวจเชิงสำรวจหรือรันอะไร' },
              { en: 'This skill works in stages, so Copilot may ask a few discovery questions first. Answer them briefly, or say "use sensible defaults for a small static app".', vi: 'Skill này làm việc theo từng giai đoạn, nên Copilot có thể hỏi vài câu khám phá trước. Hãy trả lời ngắn gọn, hoặc nói "dùng các giá trị mặc định hợp lý cho một ứng dụng tĩnh nhỏ".', ko: '이 스킬은 단계별로 진행하므로 Copilot이 먼저 몇 가지 질문을 할 수 있습니다. 짧게 답하거나 "작은 정적 앱에 적합한 기본값을 사용해 줘"라고 하세요.', th: 'สกิลนี้ทำงานเป็นขั้นตอน Copilot จึงอาจถามข้อมูลเบื้องต้นก่อน ตอบสั้นๆ หรือบอกว่า “ใช้ค่าเริ่มต้นที่เหมาะกับแอปแบบสถิตขนาดเล็ก”' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Accessibility planning prompt', vi: 'Prompt lập kế hoạch accessibility', ko: '접근성 점검 계획 프롬프트', th: 'พรอมต์วางแผนตรวจการเข้าถึง' },
            text: {
              en: '{{skill:accessibility}} mode=planning scope=. Plan manual checks for submitting a question by keyboard, hearing the new answer and citation, and noticing missing information. Map the checks to applicable criteria. State coverage limits. Do not run probes.',
              vi: '{{skill:accessibility}} mode=planning scope=. Lập kế hoạch kiểm tra thủ công cách gửi câu hỏi bằng bàn phím, nghe câu trả lời mới kèm nguồn và nhận biết khi thiếu dữ kiện. Đối chiếu với tiêu chí áp dụng. Nêu giới hạn. Không chạy probe.',
              ko: '{{skill:accessibility}} mode=planning scope=. 키보드로 질문을 전송하고 새 답변과 인용 출처를 소리로 듣고 정보 누락을 알아차릴 수 있는지 수동으로 점검할 계획을 세워 줘. 각 점검 항목을 해당 기준과 연결하고 점검 범위의 한계를 밝혀 줘. 탐색 검사는 실행하지 마.',
              th: '{{skill:accessibility}} mode=planning scope=. วางแผนตรวจด้วยตนเองว่าส่งคำถามด้วยแป้นพิมพ์ ได้ยินคำตอบใหม่และแหล่งอ้างอิง และสังเกตได้เมื่อข้อมูลขาดหายหรือไม่ จับคู่รายการตรวจกับเกณฑ์ที่เกี่ยวข้อง ระบุข้อจำกัดของการตรวจ ห้ามรันการตรวจเชิงสำรวจ'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Try one check yourself. Tab to the question field, enter `Where is Lab 1?` and press Enter. Can you find the new room and source without using the mouse?',
              vi: 'Tự thử một mục. Tab tới ô câu hỏi, nhập `Where is Lab 1?` rồi nhấn Enter. Bạn có tìm được phòng mới và nguồn mà không dùng chuột không?',
              ko: '한 가지를 직접 점검해 보세요. Tab으로 질문 입력란에 이동해 `Where is Lab 1?`을 입력하고 Enter를 누르세요. 마우스 없이 새 강의실과 출처를 찾을 수 있나요?',
              th: 'ลองตรวจเองหนึ่งข้อ กด Tab ไปที่ช่องคำถาม พิมพ์ `Where is Lab 1?` แล้วกด Enter คุณหาห้องใหม่และแหล่งข้อมูลได้โดยไม่ใช้เมาส์ไหม'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'A static scan cannot settle keyboard behavior or what a screen reader announces, so inconclusive results stay `cantTell`. Probes need authorized targets, and none of this replaces qualified human review. Other modes: `review`, `coverage`, `probe` and `verify-intent`.',
              vi: 'Quét tĩnh không thể kết luận hành vi bàn phím hay nội dung trình đọc màn hình đọc ra, nên các kết quả chưa rõ ràng được giữ ở `cantTell`. Probe cần các đích được ủy quyền, và không có điều nào ở đây thay thế được việc đánh giá của người có chuyên môn. Các chế độ khác: `review`, `coverage`, `probe` và `verify-intent`.',
              ko: '키보드 동작이나 화면 읽기 프로그램이 읽어 주는 내용은 정적 검사만으로 판단할 수 없어 불확실한 결과는 `cantTell`로 남습니다. 탐색 검사는 허가받은 대상에만 가능하며, 이 모든 과정도 자격을 갖춘 사람의 검토를 대신하지 못합니다. 다른 모드로 `review`, `coverage`, `probe`, `verify-intent`가 있습니다.',
              th: 'การสแกนแบบสถิตยืนยันไม่ได้ว่าแป้นพิมพ์ทำงานอย่างไรหรือโปรแกรมอ่านหน้าจออ่านอะไร ผลที่ยังสรุปไม่ได้จึงคงเป็น `cantTell` การตรวจเชิงสำรวจต้องใช้เป้าหมายที่ได้รับอนุญาต และทั้งหมดนี้แทนการตรวจโดยผู้มีคุณสมบัติเหมาะสมไม่ได้ โหมดอื่นคือ `review`, `coverage`, `probe` และ `verify-intent`'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Accessibility inside a code review', 'Accessibility trong một lượt code review', '코드 검토에 접근성 검토 포함하기', 'การตรวจการเข้าถึงระหว่างตรวจโค้ด'),
            text: T(
              'Accessibility is also an opt-in vector of [code-review](#skills-code-review). In the Code Review canvas you can request it for a selected area (`+ accessibility`) and then use **Review and send**. In plain chat, say which area you want reviewed for accessibility. The findings carry an `accessibility` vector pill.',
              'Accessibility cũng là một vector tùy chọn của [code-review](#skills-code-review). Trong canvas Code Review, bạn có thể yêu cầu nó cho một khu vực đã chọn (`+ accessibility`) rồi dùng **Review and send**. Trong chat thông thường, hãy nói rõ khu vực nào bạn muốn review accessibility. Các phát hiện mang nhãn vector `accessibility`.',
              '접근성은 [code-review](#skills-code-review)에서도 선택할 수 있는 검토 관점입니다. Code Review 캔버스에서 선택한 영역에 접근성 검토(`+ accessibility`)를 요청한 다음 **Review and send**를 선택하세요. 일반 채팅에서는 접근성을 검토할 영역을 말하세요. 지적 사항에는 `accessibility` 배지가 붙습니다.',
              'การเข้าถึงเป็นอีกด้านที่เลือกตรวจได้ใน [code-review](#skills-code-review) บนแคนวาส Code Review ให้ขอตรวจส่วนที่เลือกด้วย `+ accessibility` แล้วใช้ **Review and send** ในแชตปกติ ให้ระบุส่วนที่ต้องการตรวจการเข้าถึง ข้อค้นพบจะมีป้าย `accessibility`'
            )
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'An accessibility plan under `.copilot-tracking/` distinguishes the checks you can run by keyboard from those that need assistive technology and human review.',
              vi: 'Kế hoạch accessibility trong `.copilot-tracking/` phân biệt kiểm tra bằng bàn phím với kiểm tra cần công nghệ hỗ trợ và người review.',
              ko: '`.copilot-tracking/` 아래의 접근성 계획은 키보드로 점검할 수 있는 항목과 보조 기술 및 사람의 검토가 필요한 항목을 구분합니다.',
              th: 'แผนการเข้าถึงใน `.copilot-tracking/` แยกรายการที่ตรวจด้วยแป้นพิมพ์ได้ออกจากรายการที่ต้องใช้เทคโนโลยีช่วยเหลือและให้คนตรวจ'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'accessibility skill', vi: 'Skill accessibility', ko: 'accessibility 스킬', th: 'สกิล accessibility' }, url: U('urlSkillAccessibility') }]
          },
          {
            type: 'check',
            id: 'skills-accessibility-run',
            kind: 'requirement',
            label: { en: 'I ran accessibility in planning mode on my `contoso-assistant` folder.', vi: 'Tôi đã chạy accessibility ở chế độ planning trên thư mục `contoso-assistant` của mình.', ko: '`contoso-assistant` 폴더에서 accessibility를 planning 모드로 실행했습니다.', th: 'ฉันรัน accessibility ในโหมด planning กับโฟลเดอร์ `contoso-assistant` แล้ว' }
          },
          {
            type: 'check',
            id: 'skills-accessibility-report',
            kind: 'verify',
            label: { en: 'The skill saved its accessibility plan or state under `.copilot-tracking/` and told me where.', vi: 'Skill đã lưu kế hoạch hoặc trạng thái accessibility trong `.copilot-tracking/` và cho tôi biết ở đâu.', ko: '스킬이 접근성 계획이나 상태를 `.copilot-tracking/` 아래에 저장하고 위치를 알려 줬습니다.', th: 'สกิลบันทึกแผนหรือสถานะการตรวจการเข้าถึงใน `.copilot-tracking/` แล้วแจ้งตำแหน่งให้ฉันทราบ' }
          },
          {
            type: 'check',
            id: 'skills-accessibility-limit',
            kind: 'verify',
            label: { en: 'I can name one check that needs a human, such as a keyboard or screen reader test.', vi: 'Tôi nêu được một mục kiểm tra cần đến con người, chẳng hạn kiểm tra bằng bàn phím hoặc trình đọc màn hình.', ko: '키보드나 화면 읽기 프로그램 테스트처럼 사람이 직접 점검해야 하는 항목을 하나 들 수 있습니다.', th: 'ฉันยกตัวอย่างสิ่งที่ต้องให้คนตรวจได้หนึ่งอย่าง เช่น ทดสอบแป้นพิมพ์หรือโปรแกรมอ่านหน้าจอ' }
          }
        ]
      },
      {
        id: 'skills-git-workflow',
        title: { en: 'Get a commit message from git-workflow', vi: 'Nhờ git-workflow đề xuất thông điệp commit', ko: 'git-workflow로 커밋 메시지 받기', th: 'ขอข้อความคอมมิตจาก git-workflow' },
        why: {
          en: 'Git changes your history, so this skill proposes first and acts only after you confirm each change.',
          vi: 'Git thay đổi lịch sử của bạn, nên skill này đề xuất trước và chỉ hành động sau khi bạn xác nhận từng thay đổi.',
          ko: 'Git은 이력을 변경하므로 이 스킬은 먼저 제안하고 변경 사항마다 확인을 받은 뒤에만 실행합니다.',
          th: 'Git เปลี่ยนประวัติการทำงาน สกิลนี้จึงเสนอให้ดูก่อนและลงมือเมื่อคุณยืนยันการเปลี่ยนแปลงแต่ละครั้งเท่านั้น'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `contoso-assistant`.', vi: 'Bắt đầu một cuộc chat mới trong `contoso-assistant`.', ko: '`contoso-assistant`에서 새 채팅을 시작하세요.', th: 'เริ่มแชตใหม่ใน `contoso-assistant`' },
              { en: 'Make one tiny, harmless edit so there is something to describe: add the comment `/* Contoso Workshop Assistant */` as the first line of `styles.css`.', vi: 'Thực hiện một chỉnh sửa nhỏ, vô hại để có thứ gì đó để mô tả: thêm chú thích `/* Contoso Workshop Assistant */` làm dòng đầu tiên của `styles.css`.', ko: '설명할 내용이 생기도록 간단하고 무해한 수정을 하나 해 보세요. `styles.css`의 첫 줄에 `/* Contoso Workshop Assistant */` 주석을 추가하세요.', th: 'ลองแก้เล็กน้อยโดยไม่กระทบการทำงานเพื่อให้มีสิ่งที่จะอธิบาย เพิ่มความคิดเห็น `/* Contoso Workshop Assistant */` เป็นบรรทัดแรกของ `styles.css`' },
              { en: 'In a terminal inside `contoso-assistant`, stage it with `git add styles.css`. The skill reads the staged changes.', vi: 'Trong terminal bên trong `contoso-assistant`, staging nó bằng `git add styles.css`. Skill đọc các thay đổi đã staging.', ko: '`contoso-assistant`에서 터미널을 열고 `git add styles.css`로 스테이징하세요. 스킬은 스테이징된 변경 사항을 읽습니다.', th: 'เปิดเทอร์มินัลใน `contoso-assistant` แล้วสเตจด้วย `git add styles.css` สกิลจะอ่านการเปลี่ยนแปลงที่สเตจไว้' },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.', ko: '아래 프롬프트를 붙여 넣고 전송하세요.', th: 'วางพรอมต์ด้านล่างแล้วส่ง' },
              { en: 'Read the proposed message in full. It only proposes: `action=message-only` does not touch your staging area and does not commit.', vi: 'Đọc toàn bộ thông điệp được đề xuất. Nó chỉ đề xuất: `action=message-only` không đụng đến vùng staging của bạn và không commit.', ko: '제안된 메시지를 끝까지 읽으세요. `action=message-only`는 제안만 하며 스테이징 영역을 변경하거나 커밋하지 않습니다.', th: 'อ่านข้อความที่เสนอให้ครบ `action=message-only` แค่เสนอข้อความ ไม่แตะพื้นที่สเตจและไม่คอมมิต' },
              { en: 'Undo the experiment: `git restore --staged styles.css`, then `git restore styles.css`.', vi: 'Hoàn tác thử nghiệm: `git restore --staged styles.css`, rồi `git restore styles.css`.', ko: '실험을 되돌리려면 `git restore --staged styles.css` 다음에 `git restore styles.css`를 실행하세요.', th: 'ย้อนการทดลองด้วย `git restore --staged styles.css` แล้วตามด้วย `git restore styles.css`' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'git-workflow prompt', vi: 'Prompt git-workflow', ko: 'git-workflow 프롬프트', th: 'พรอมต์ git-workflow' },
            text: {
              en: '{{skill:git-workflow}} mode=commit action=message-only Propose a Conventional Commit message for the changes I staged in ' + app.name + '. Show me the message and wait. Do not stage, commit or push anything.',
              vi: '{{skill:git-workflow}} mode=commit action=message-only Đề xuất một thông điệp Conventional Commit cho các thay đổi tôi đã staging trong ' + app.name + '. Cho tôi xem thông điệp và chờ. Không staging, commit hay push bất cứ thứ gì.',
              ko: '{{skill:git-workflow}} mode=commit action=message-only ' + app.name + '에 스테이징한 변경 사항에 맞는 Conventional Commit 메시지를 제안해 줘. 메시지를 보여 주고 기다려 줘. 아무것도 스테이징하거나 커밋하거나 푸시하지 마.',
              th: '{{skill:git-workflow}} mode=commit action=message-only เสนอข้อความ Conventional Commit สำหรับการเปลี่ยนแปลงที่ฉันสเตจไว้ใน ' + app.name + ' แสดงข้อความแล้วรอ ห้ามสเตจ คอมมิต หรือพุชอะไร'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Every local-config, staging, commit, push and remote change needs your explicit confirmation. Your practice repository may have no remote, but if it has one, do not confirm a push.',
              vi: 'Mọi thay đổi cấu hình cục bộ, staging, commit, push và thao tác từ xa đều cần bạn xác nhận rõ ràng. Repository thực hành của bạn có thể không có remote, nhưng nếu có thì đừng xác nhận push.',
              ko: '로컬 설정 변경, 스테이징, 커밋, 푸시, 원격 변경에는 매번 명시적 확인이 필요합니다. 실습 저장소에는 원격 저장소가 없을 수도 있지만, 있더라도 푸시를 승인하지 마세요.',
              th: 'คุณต้องยืนยันอย่างชัดเจนทุกครั้งที่เปลี่ยนการตั้งค่าในเครื่อง สเตจ คอมมิต พุช หรือแก้ไขที่รีโมต ที่เก็บสำหรับฝึกอาจไม่มีรีโมต แต่ถ้ามีก็อย่ายืนยันการพุช'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Once a project has a remote, try `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main`. It writes a local pull request proposal and makes no remote writes.',
              vi: 'Khi dự án đã có remote, hãy thử `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main`. Nó ghi một đề xuất pull request cục bộ và không ghi gì lên remote.',
              ko: '프로젝트에 원격 저장소가 생기면 `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main`을 사용해 보세요. 로컬에 끌어오기 요청 초안을 작성하고 원격에는 아무것도 쓰지 않습니다.',
              th: 'เมื่อโปรเจกต์มีรีโมตแล้ว ลองใช้ `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main` ระบบจะเขียนร่างคำขอดึงโค้ดในเครื่องโดยไม่เขียนอะไรที่รีโมต'
            }
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'Copilot shows a commit message for your staged change in the `type: summary` form, such as `style: add comment to styles.css`, and leaves your staging area and history alone. Wording will differ.',
              vi: 'Copilot đưa ra một thông điệp commit cho thay đổi đã staging của bạn theo dạng `type: summary`, chẳng hạn `style: add comment to styles.css`, và không đụng đến vùng staging hay lịch sử của bạn. Cách diễn đạt sẽ khác nhau.',
              ko: 'Copilot은 스테이징된 변경 사항에 대해 `style: add comment to styles.css`처럼 `type: summary` 형식의 커밋 메시지를 보여 주고 스테이징 영역과 이력은 그대로 둡니다. 실제 문구는 다를 수 있습니다.',
              th: 'Copilot แสดงข้อความคอมมิตสำหรับการเปลี่ยนแปลงที่สเตจไว้ในรูปแบบ `type: summary` เช่น `style: add comment to styles.css` โดยไม่เปลี่ยนพื้นที่สเตจหรือประวัติ ถ้อยคำจริงจะแตกต่างกัน'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'git-workflow skill', vi: 'Skill git-workflow', ko: 'git-workflow 스킬', th: 'สกิล git-workflow' }, url: U('urlSkillGitWorkflow') }]
          },
          {
            type: 'check',
            id: 'skills-git-workflow-read',
            kind: 'requirement',
            label: { en: 'I read the whole proposed message before I did anything else.', vi: 'Tôi đã đọc toàn bộ thông điệp được đề xuất trước khi làm bất cứ việc gì khác.', ko: '다른 작업을 하기 전에 제안된 메시지를 끝까지 읽었습니다.', th: 'ฉันอ่านข้อความที่เสนอจนครบก่อนทำอย่างอื่น' }
          },
          {
            type: 'check',
            id: 'skills-git-workflow-proposal',
            kind: 'verify',
            label: { en: 'Copilot showed me a proposed commit message for my staged change and did not commit it.', vi: 'Copilot đã cho tôi xem một thông điệp commit được đề xuất cho thay đổi đã staging của tôi và không commit nó.', ko: 'Copilot이 스테이징한 변경 사항에 맞는 커밋 메시지를 제안했고 커밋은 하지 않았습니다.', th: 'Copilot เสนอข้อความคอมมิตสำหรับการเปลี่ยนแปลงที่ฉันสเตจไว้ โดยไม่ได้คอมมิต' }
          },
          {
            type: 'check',
            id: 'skills-git-workflow-limit',
            kind: 'verify',
            label: { en: 'I can say that nothing was committed or pushed, and I undid my test edit.', vi: 'Tôi nói được rằng không có gì bị commit hay push, và tôi đã hoàn tác chỉnh sửa thử nghiệm của mình.', ko: '커밋하거나 푸시한 내용이 없음을 확인했고 테스트용 수정을 되돌렸습니다.', th: 'ฉันยืนยันได้ว่าไม่มีการคอมมิตหรือพุช และได้ย้อนการแก้ไขที่ทดลองไว้แล้ว' }
          }
        ]
      },
      {
        id: 'skills-more-skills',
        title: { en: 'See the other skills at a glance', vi: 'Xem lướt qua các skill còn lại', ko: '다른 스킬 한눈에 보기', th: 'ดูภาพรวมสกิลอื่นๆ' },
        why: {
          en: 'Knowing what else exists helps you pick the right specialist when your own project needs one.',
          vi: 'Biết còn những skill nào giúp bạn chọn đúng chuyên gia khi dự án của chính bạn cần đến.',
          ko: '어떤 스킬이 더 있는지 알면 프로젝트에 필요할 때 적합한 전문 스킬을 고를 수 있습니다.',
          th: 'เมื่อรู้ว่ามีสกิลอะไรอีกบ้าง คุณจะเลือกสกิลเฉพาะทางได้ตรงกับความต้องการของโปรเจกต์'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'These skills are not hands-on here. Read the table, then copy a sample prompt into a chat when you want to try one on Contoso Workshop Assistant or on your own project.',
              vi: 'Các skill này không có bài thực hành ở đây. Hãy đọc bảng, rồi sao chép một prompt mẫu vào chat khi bạn muốn thử trên Contoso Workshop Assistant hoặc dự án của riêng bạn.',
              ko: '여기서는 이 스킬들을 실습하지 않습니다. 표를 읽고 Contoso Workshop Assistant나 자신의 프로젝트에서 사용해 보고 싶을 때 예시 프롬프트를 채팅에 복사하세요.',
              th: 'ส่วนนี้ไม่มีแบบฝึกสำหรับสกิลเหล่านี้ อ่านตารางแล้วคัดลอกพรอมต์ตัวอย่างลงแชตเมื่อต้องการลองกับ Contoso Workshop Assistant หรือโปรเจกต์ของคุณเอง'
            }
          },
          {
            type: 'table',
            label: { en: 'Other HVE Core skills with a sample prompt each', vi: 'Các skill khác của HVE Core, mỗi skill kèm một prompt mẫu', ko: '기타 HVE Core 스킬과 스킬별 예시 프롬프트', th: 'สกิล HVE Core อื่นๆ พร้อมพรอมต์ตัวอย่างของแต่ละสกิล' },
            head: [{ en: 'Skill', vi: 'Skill', ko: '스킬', th: 'สกิล' }, { en: 'Reach for it when', vi: 'Dùng khi', ko: '사용할 때', th: 'ใช้เมื่อ' }, { en: 'Sample prompt', vi: 'Prompt mẫu', ko: '예시 프롬프트', th: 'พรอมต์ตัวอย่าง' }],
            rows: [
              [
                { en: '{{skill:requirements}}', vi: '{{skill:requirements}}', ko: '{{skill:requirements}}', th: '{{skill:requirements}}' },
                { en: 'You have an idea and need clear requirements before planning.', vi: 'Bạn có ý tưởng và cần các yêu cầu rõ ràng trước khi lập kế hoạch.', ko: '아이디어가 있고 계획 전에 요구 사항을 명확히 해야 할 때', th: 'มีแนวคิดและต้องการข้อกำหนดที่ชัดเจนก่อนวางแผน' },
                T('`{{skill:requirements}} Define acceptance criteria for two conflicting room notices for the same lab.`', '`{{skill:requirements}} Xác định tiêu chí nghiệm thu khi hai thông báo mâu thuẫn về phòng của cùng một lab.`', '`{{skill:requirements}} 같은 실습의 강의실 공지 두 개가 서로 다를 때 적용할 인수 기준을 정의해 줘.`', '`{{skill:requirements}} กำหนดเกณฑ์การยอมรับกรณีประกาศห้องสองฉบับของแล็บเดียวกันขัดแย้งกัน`')
              ],
              [
                { en: '{{skill:architecture}}', vi: '{{skill:architecture}}', ko: '{{skill:architecture}}', th: '{{skill:architecture}}' },
                { en: 'You need to weigh design options or record a design decision.', vi: 'Bạn cần cân nhắc các phương án thiết kế hoặc ghi lại một quyết định thiết kế.', ko: '설계 대안을 비교하거나 설계 결정을 기록해야 할 때', th: 'ต้องเปรียบเทียบทางเลือกในการออกแบบหรือบันทึกการตัดสินใจด้านการออกแบบ' },
                T('`{{skill:architecture}} Compare embedding the source pack in app.js with loading a separate file. Keep offline use in mind.`', '`{{skill:architecture}} So sánh nhúng tài liệu vào app.js với nạp tệp riêng. Lưu ý việc dùng ngoại tuyến.`', '`{{skill:architecture}} 출처 자료 묶음을 app.js에 내장하는 방식과 별도 파일로 불러오는 방식을 비교해 줘. 오프라인 사용도 고려해 줘.`', '`{{skill:architecture}} เปรียบเทียบการฝังชุดแหล่งข้อมูลใน app.js กับการโหลดจากไฟล์แยก โดยคำนึงถึงการใช้งานออฟไลน์ด้วย`')
              ],
              [
                { en: '{{skill:design-thinking}}', vi: '{{skill:design-thinking}}', ko: '{{skill:design-thinking}}', th: '{{skill:design-thinking}}' },
                { en: 'You are still exploring who the users are and what they need.', vi: 'Bạn vẫn đang khám phá người dùng là ai và họ cần gì.', ko: '사용자가 누구이고 무엇이 필요한지 아직 알아보는 중일 때', th: 'ยังสำรวจอยู่ว่าใครเป็นผู้ใช้และต้องการอะไร' },
                { en: '`{{skill:design-thinking}} Help me explore who would use Contoso Workshop Assistant in a team workshop and what they need.`', vi: '`{{skill:design-thinking}} Giúp tôi khám phá ai sẽ dùng Contoso Workshop Assistant trong một buổi workshop nhóm và họ cần gì.`', ko: '`{{skill:design-thinking}} 팀 워크숍에서 누가 Contoso Workshop Assistant를 사용할지, 무엇이 필요할지 함께 알아봐 줘.`', th: '`{{skill:design-thinking}} ช่วยสำรวจว่าใครจะใช้ Contoso Workshop Assistant ในเวิร์กช็อปของทีมและต้องการอะไรบ้าง`' }
              ],
              [
                { en: '{{skill:backlog}}', vi: '{{skill:backlog}}', ko: '{{skill:backlog}}', th: '{{skill:backlog}}' },
                { en: 'You want work items from findings, ideas or follow-ups.', vi: 'Bạn muốn tạo các mục công việc từ phát hiện, ý tưởng hoặc việc theo dõi.', ko: '지적 사항, 아이디어, 후속 조치를 작업 항목으로 만들고 싶을 때', th: 'ต้องการสร้างรายการงานจากข้อค้นพบ แนวคิด หรืองานติดตามผล' },
                { en: '`{{skill:backlog}} Turn the follow-up items from my room update run into backlog items.`', vi: '`{{skill:backlog}} Biến các mục theo dõi từ lượt chạy đổi phòng của tôi thành các mục backlog.`', ko: '`{{skill:backlog}} 강의실 업데이트 작업에서 나온 후속 조치를 백로그 항목으로 만들어 줘.`', th: '`{{skill:backlog}} เปลี่ยนงานติดตามผลจากการอัปเดตห้องของฉันเป็นรายการในแบ็กล็อก`' }
              ],
              [
                { en: '{{skill:documentation}}', vi: '{{skill:documentation}}', ko: '{{skill:documentation}}', th: '{{skill:documentation}}' },
                { en: 'You need documentation that matches the code.', vi: 'Bạn cần tài liệu khớp với code.', ko: '코드와 일치하는 문서가 필요할 때', th: 'ต้องการเอกสารที่ตรงกับโค้ด' },
                T('`{{skill:documentation}} Write a README explaining how to open the assistant, add a room notice and verify the new citation.`', '`{{skill:documentation}} Viết README hướng dẫn mở trợ lý, thêm thông báo đổi phòng và kiểm tra nguồn mới.`', '`{{skill:documentation}} 도우미를 열고 강의실 공지를 추가한 뒤 새 인용 출처를 확인하는 방법을 README에 작성해 줘.`', '`{{skill:documentation}} เขียน README อธิบายวิธีเปิดผู้ช่วย เพิ่มประกาศห้อง และตรวจสอบการอ้างอิงใหม่`')
              ],
              [
                { en: '{{skill:supply-chain}}', vi: '{{skill:supply-chain}}', ko: '{{skill:supply-chain}}', th: '{{skill:supply-chain}}' },
                { en: 'You want to check dependencies and the software supply chain.', vi: 'Bạn muốn kiểm tra các thư viện phụ thuộc và chuỗi cung ứng phần mềm.', ko: '종속성과 소프트웨어 공급망을 점검하고 싶을 때', th: 'ต้องการตรวจการพึ่งพาและห่วงโซ่อุปทานซอฟต์แวร์' },
                { en: '`{{skill:supply-chain}} Review the supply-chain risks of Contoso Workshop Assistant and say what you could not check.`', vi: '`{{skill:supply-chain}} Đánh giá các rủi ro chuỗi cung ứng của Contoso Workshop Assistant và nêu rõ điều bạn không thể kiểm tra.`', ko: '`{{skill:supply-chain}} Contoso Workshop Assistant의 공급망 위험을 검토하고 확인할 수 없었던 내용을 알려 줘.`', th: '`{{skill:supply-chain}} ตรวจความเสี่ยงในห่วงโซ่อุปทานของ Contoso Workshop Assistant แล้วบอกว่าตรวจอะไรไม่ได้บ้าง`' }
              ],
              [
                { en: '{{skill:privacy}}', vi: '{{skill:privacy}}', ko: '{{skill:privacy}}', th: '{{skill:privacy}}' },
                { en: 'Your app handles personal data or stores data on the device.', vi: 'Ứng dụng của bạn xử lý dữ liệu cá nhân hoặc lưu dữ liệu trên thiết bị.', ko: '앱이 개인 데이터를 처리하거나 기기에 데이터를 저장할 때', th: 'แอปจัดการข้อมูลส่วนบุคคลหรือเก็บข้อมูลไว้ในอุปกรณ์' },
                { en: '`{{skill:privacy}} Review what Contoso Workshop Assistant stores in the browser and what privacy questions that raises.`', vi: '`{{skill:privacy}} Xem xét Contoso Workshop Assistant lưu gì trong trình duyệt và điều đó đặt ra những câu hỏi quyền riêng tư nào.`', ko: '`{{skill:privacy}} Contoso Workshop Assistant가 브라우저에 무엇을 저장하고 그로 인해 어떤 개인정보 보호 문제가 제기되는지 검토해 줘.`', th: '`{{skill:privacy}} ตรวจว่า Contoso Workshop Assistant เก็บอะไรในเบราว์เซอร์ และมีประเด็นความเป็นส่วนตัวอะไรตามมา`' }
              ],
              [
                { en: '{{skill:responsible-ai}}', vi: '{{skill:responsible-ai}}', ko: '{{skill:responsible-ai}}', th: '{{skill:responsible-ai}}' },
                { en: 'Your app uses AI, or you plan to add AI to it.', vi: 'Ứng dụng của bạn dùng AI, hoặc bạn dự định thêm AI vào đó.', ko: '앱에서 AI를 사용하거나 추가할 계획일 때', th: 'แอปใช้ AI หรือคุณวางแผนจะเพิ่ม AI' },
                T('`{{skill:responsible-ai}} If we replaced fixed answers with a model, how would we detect invented citations and stale rooms?`', '`{{skill:responsible-ai}} Nếu thay câu trả lời cố định bằng model, làm sao phát hiện nguồn bịa và thông tin phòng cũ?`', '`{{skill:responsible-ai}} 고정 답변을 모델로 바꾸면 지어낸 인용 출처와 오래된 강의실 정보를 어떻게 감지할 수 있을까?`', '`{{skill:responsible-ai}} ถ้าใช้โมเดลแทนคำตอบที่กำหนดไว้ เราจะตรวจพบการอ้างอิงที่แต่งขึ้นและข้อมูลห้องที่ล้าสมัยได้อย่างไร`')
              ],
              [
                { en: '{{skill:investigation}}', vi: '{{skill:investigation}}', ko: '{{skill:investigation}}', th: '{{skill:investigation}}' },
                { en: 'You need to investigate a problem from evidence such as logs. Explicit-only: you must type the slash command yourself.', vi: 'Bạn cần điều tra một vấn đề từ bằng chứng như log. Chỉ chạy khi gọi trực tiếp: bạn phải tự gõ lệnh slash.', ko: '로그 같은 근거로 문제를 조사해야 할 때. 명시적으로만 실행되므로 슬래시 명령을 직접 입력해야 합니다.', th: 'ต้องสืบหาปัญหาจากหลักฐาน เช่น บันทึกเหตุการณ์ ต้องเรียกใช้โดยตรงด้วยการพิมพ์คำสั่งสแลชเองเท่านั้น' },
                T('`{{skill:investigation}} mode=rca Investigate a simulated incident: the assistant still says Room A after the 09:45 change. Tell me what evidence you need.`', '`{{skill:investigation}} mode=rca Điều tra tình huống giả lập: trợ lý vẫn báo Room A sau thay đổi lúc 09:45. Cho tôi biết cần bằng chứng gì.`', '`{{skill:investigation}} mode=rca 모의 사고를 조사해 줘. 09:45에 변경했는데도 도우미가 여전히 Room A라고 답해. 어떤 근거가 필요한지 알려 줘.`', '`{{skill:investigation}} mode=rca ตรวจสอบเหตุการณ์จำลอง: ผู้ช่วยยังตอบว่า Room A หลังการเปลี่ยนแปลงเวลา 09:45 บอกว่าต้องการหลักฐานอะไรบ้าง`')
              ],
              [
                { en: '`/demo-setup`', vi: '`/demo-setup`', ko: '`/demo-setup`', th: '`/demo-setup`' },
                { en: 'Optional, for facilitators. It needs a customer and an industry, then sets up a repeatable local demo with a synthetic customer persona, a fast Design Thinking coach run, a static HTML prototype, a presenter guide and a demo video script, written under `.copilot-tracking/` and a prototype folder. It needs the `/design-thinking` skill. It comes from the opt-in `hve-experimentation` plugin, which the default `hve-core` bundle excludes, so install that plugin first.', vi: 'Tùy chọn, dành cho người hướng dẫn. Skill này cần một khách hàng và một ngành, rồi chuẩn bị một bản demo có thể lặp lại trên máy gồm một persona khách hàng giả lập, một phiên Design Thinking coach nhanh, một nguyên mẫu HTML tĩnh, hướng dẫn cho người trình bày và kịch bản video demo, được ghi vào `.copilot-tracking/` và một thư mục nguyên mẫu. Nó cần skill `/design-thinking`. Nó đến từ plugin `hve-experimentation` tự chọn bật, không nằm trong gói `hve-core` mặc định, nên hãy cài plugin đó trước.', ko: '진행자용 선택 스킬입니다. 고객과 업종을 지정하면 가상 고객 페르소나, 짧은 Design Thinking 코치 세션, 정적 HTML 프로토타입, 발표자 가이드, 데모 영상 대본을 포함한 반복 가능한 로컬 데모를 구성합니다. 결과는 `.copilot-tracking/`과 프로토타입 폴더에 저장됩니다. `/design-thinking` 스킬이 필요합니다. 기본 `hve-core` 번들에 없는 선택형 `hve-experimentation` 플러그인에 포함돼 있으므로 이 플러그인을 먼저 설치하세요.', th: 'สกิลเสริมสำหรับผู้จัด ระบุลูกค้าและอุตสาหกรรมเพื่อสร้างเดโมในเครื่องที่ทำซ้ำได้ มีบุคลิกลูกค้าสมมติ เซสชันสั้นกับโค้ช Design Thinking ต้นแบบ HTML แบบสถิต คู่มือผู้นำเสนอ และบทวิดีโอเดโม บันทึกใน `.copilot-tracking/` และโฟลเดอร์ต้นแบบ ต้องใช้สกิล `/design-thinking` สกิลนี้มาจากปลั๊กอินเสริม `hve-experimentation` ซึ่งไม่รวมในชุด `hve-core` เริ่มต้น จึงต้องติดตั้งปลั๊กอินนั้นก่อน' },
                { en: '`/demo-setup Customer: a community library. Industry: education. Set up a demo that shows how Contoso Workshop Assistant could help their volunteers learn.`', vi: '`/demo-setup Khách hàng: một thư viện cộng đồng. Ngành: giáo dục. Chuẩn bị một bản demo cho thấy Contoso Workshop Assistant có thể giúp các tình nguyện viên của họ học như thế nào.`', ko: '`/demo-setup Customer: 지역 도서관. Industry: 교육. Contoso Workshop Assistant가 이 도서관 자원봉사자들의 학습을 어떻게 도울 수 있는지 보여 주는 데모를 준비해 줘.`', th: '`/demo-setup Customer: ห้องสมุดชุมชน Industry: การศึกษา เตรียมเดโมที่แสดงว่า Contoso Workshop Assistant จะช่วยให้อาสาสมัครของห้องสมุดเรียนรู้ได้อย่างไร`' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'In VS Code, a plugin prefix is added to the slash command, so the optional skill is typed as `/hve-experimentation:demo-setup`. The descriptions above are short summaries; read each skill page for its exact inputs and outputs.',
              vi: 'Trong VS Code, lệnh slash có thêm tiền tố plugin, nên skill tùy chọn được gõ là `/hve-experimentation:demo-setup`. Các mô tả ở trên chỉ là tóm tắt ngắn; hãy đọc trang của từng skill để biết chính xác đầu vào và đầu ra.',
              ko: 'VS Code에서는 슬래시 명령에 플러그인 접두사가 붙으므로 이 선택 스킬은 `/hve-experimentation:demo-setup`으로 입력합니다. 위 설명은 요약이므로 정확한 입력과 출력은 각 스킬 페이지를 참조하세요.',
              th: 'ใน VS Code คำสั่งสแลชจะมีชื่อปลั๊กอินนำหน้า จึงต้องพิมพ์สกิลเสริมนี้ว่า `/hve-experimentation:demo-setup` คำอธิบายข้างต้นเป็นเพียงสรุป ดูรายละเอียดอินพุตและเอาต์พุตได้ที่หน้าของแต่ละสกิล'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Some of these skills can offer to write files. Read each request before you allow it, and try them in the practice folder first.',
              vi: 'Một số skill này có thể đề nghị ghi tệp. Hãy đọc từng yêu cầu trước khi cho phép, và thử chúng trong thư mục thực hành trước.',
              ko: '일부 스킬은 파일 작성을 제안할 수 있습니다. 허용하기 전에 요청을 하나씩 읽고 실습 폴더에서 먼저 사용해 보세요.',
              th: 'บางสกิลอาจเสนอให้เขียนไฟล์ อ่านคำขอแต่ละครั้งก่อนอนุญาต และลองในโฟลเดอร์ฝึกก่อน'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE Core skills reference', vi: 'Tài liệu tham chiếu các skill của HVE Core', ko: 'HVE Core 스킬 참조', th: 'ข้อมูลอ้างอิงสกิล HVE Core' }, url: U('urlSkills') },
              { label: { en: 'HVE Core plugins', vi: 'Các plugin của HVE Core', ko: 'HVE Core 플러그인', th: 'ปลั๊กอิน HVE Core' }, url: U('urlPlugins') }
            ]
          },
          {
            type: 'check',
            id: 'skills-more-skills-picked',
            kind: 'requirement',
            label: { en: 'I chose one skill from the table that I would try on my own project and noted its sample prompt.', vi: 'Tôi đã chọn một skill trong bảng mà tôi sẽ thử trên dự án của mình và ghi lại prompt mẫu của nó.', ko: '표에서 내 프로젝트에 써 볼 스킬을 하나 고르고 예시 프롬프트를 기록했습니다.', th: 'ฉันเลือกสกิลจากตารางหนึ่งตัวเพื่อลองกับโปรเจกต์ของฉันและจดพรอมต์ตัวอย่างไว้แล้ว' }
          }
        ]
      },
      {
        id: 'skills-judge-finding',
        optional: true,
        title: { en: 'Judge one finding yourself', vi: 'Tự đánh giá một phát hiện', ko: '지적 사항 하나 직접 판단하기', th: 'พิจารณาข้อค้นพบหนึ่งข้อด้วยตัวเอง' },
        why: {
          en: 'A report is evidence, so you decide whether a finding is real, and you stay accountable for the outcome.',
          vi: 'Báo cáo là bằng chứng, nên bạn quyết định một phát hiện có thật hay không, và bạn vẫn chịu trách nhiệm về kết quả.',
          ko: '보고서는 근거이므로 지적 사항이 실제 문제인지는 여러분이 판단하고 결과에 책임을 집니다.',
          th: 'รายงานเป็นหลักฐาน คุณจึงต้องตัดสินว่าข้อค้นพบนั้นเป็นปัญหาจริงหรือไม่ และรับผิดชอบผลที่ตามมา'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE Code Review canvas guide. The findings list with its counts and the evidence chips were seen in the Copilot app\'s sample review. The per-finding actions (Explain, Investigate, Dispute, Draft a comment) are documented but were not seen on screen, so this step is only as strong as the guide.',
            'Đối chiếu với hướng dẫn canvas Code Review của HVE. Danh sách phát hiện cùng các bộ đếm và các chip bằng chứng đã được xem trong lượt review mẫu của ứng dụng Copilot. Các hành động trên từng phát hiện (Explain, Investigate, Dispute, Draft a comment) có trong tài liệu nhưng chưa được thấy trên màn hình, nên bước này chỉ chắc chắn bằng mức hướng dẫn nêu.',
            'HVE Code Review 캔버스 가이드와 대조했습니다. Copilot 앱의 예시 검토에서 지적 사항 목록과 건수, 근거 칩을 확인했습니다. 항목별 작업(Explain, Investigate, Dispute, Draft a comment)은 문서에는 있지만 화면에서 확인하지 못했으므로 이 단계는 가이드에만 근거합니다.',
            'เทียบกับคู่มือแคนวาส HVE Code Review แล้ว ตัวอย่างการตรวจในแอป Copilot มีรายการข้อค้นพบพร้อมจำนวนและชิปหลักฐาน ส่วนคำสั่งรายข้อ (Explain, Investigate, Dispute, Draft a comment) มีในเอกสารแต่ไม่พบบนหน้าจอ ขั้นตอนนี้จึงอ้างอิงจากคู่มือเท่านั้น'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Pick one finding from any report you produced in this module.', vi: 'Chọn một phát hiện từ bất kỳ báo cáo nào bạn đã tạo trong module này.', ko: '이 모듈에서 만든 보고서 중 하나에서 지적 사항을 하나 고르세요.', th: 'เลือกข้อค้นพบหนึ่งข้อจากรายงานใดก็ได้ที่สร้างในโมดูลนี้' },
              { en: 'Open the code or the app and look for the evidence yourself, at the file and place the report points to.', vi: 'Mở code hoặc ứng dụng và tự tìm bằng chứng, tại tệp và vị trí mà báo cáo chỉ ra.', ko: '코드나 앱을 열고 보고서가 가리키는 파일과 위치에서 직접 근거를 찾으세요.', th: 'เปิดโค้ดหรือแอปแล้วหาหลักฐานด้วยตัวเองที่ไฟล์และตำแหน่งที่รายงานระบุ' },
              { en: 'Decide: confirmed, not an issue, or cannot tell. Write one sentence on why.', vi: 'Quyết định: đã xác nhận, không phải vấn đề, hoặc chưa kết luận được. Viết một câu giải thích vì sao.', ko: '확인됨, 문제 아님, 판단 불가 중 하나를 고르고 이유를 한 문장으로 적으세요.', th: 'ตัดสินว่ายืนยันได้ ไม่ใช่ปัญหา หรือยังบอกไม่ได้ แล้วเขียนเหตุผลหนึ่งประโยค' },
              { en: 'Note one thing the same report said it did not cover or run.', vi: 'Ghi lại một điều chính báo cáo đó nói là chưa bao phủ hoặc chưa chạy.', ko: '같은 보고서에서 다루거나 실행하지 않았다고 밝힌 항목을 하나 적으세요.', th: 'จดสิ่งที่รายงานเดียวกันระบุว่าไม่ได้ตรวจหรือไม่ได้รันหนึ่งอย่าง' }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'A skill can flag something harmless and miss something real. Its coverage limits tell you where to look yourself.',
              vi: 'Một skill có thể gắn cờ điều vô hại và bỏ sót điều có thật. Các giới hạn phạm vi của nó cho bạn biết nơi bạn cần tự kiểm tra.',
              ko: '스킬은 무해한 내용을 문제로 지적하거나 실제 문제를 놓칠 수 있습니다. 검토 범위의 한계를 보면 어디를 직접 확인할지 알 수 있습니다.',
              th: 'สกิลอาจเตือนเรื่องที่ไม่มีอันตรายและพลาดปัญหาจริง ข้อจำกัดของการตรวจจะบอกว่าคุณควรตรวจตรงไหนเอง'
            }
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Review: findings', 'Review: các phát hiện', '검토: 지적 사항', 'การตรวจ: ข้อค้นพบ'),
            role: T(
              'If the Code Review canvas is open, it is where you judge a finding. Each finding shows its evidence, and you can respond to it.',
              'Nếu canvas Code Review đang mở, đây là nơi bạn đánh giá một phát hiện. Mỗi phát hiện hiển thị bằng chứng của nó và bạn có thể phản hồi.',
              'Code Review 캔버스가 열려 있다면 거기서 지적 사항을 판단하세요. 각 항목에 근거가 표시되며 의견을 보낼 수 있습니다.',
              'หากแคนวาส Code Review เปิดอยู่ ให้พิจารณาข้อค้นพบที่นั่น แต่ละข้อแสดงหลักฐานและให้คุณตอบกลับได้'
            ),
            scene: 'codereview-findings',
            parts: HVE.legends['codereview-findings'],
            doIt: [
              T('Open a finding and follow an evidence chip to the diff line.', 'Mở một phát hiện và đi theo một chip bằng chứng tới dòng diff.', '지적 사항을 열고 근거 칩을 선택해 해당 변경 줄로 이동하세요.', 'เปิดข้อค้นพบแล้วเลือกชิปหลักฐานเพื่อไปยังบรรทัดใน diff'),
              T('Choose **Explain** if the finding is unclear, or **Dispute** if the evidence does not support it.', 'Chọn **Explain** nếu phát hiện chưa rõ, hoặc **Dispute** nếu bằng chứng không ủng hộ nó.', '지적 사항이 불분명하면 **Explain**을, 근거가 뒷받침하지 못하면 **Dispute**를 선택하세요.', 'เลือก **Explain** หากข้อค้นพบไม่ชัดเจน หรือ **Dispute** หากหลักฐานไม่สนับสนุนข้อค้นพบนั้น'),
              T('Check the skill\'s read-back of what you sent.', 'Kiểm tra phần read-back của skill về những gì bạn đã gửi.', '보낸 내용을 스킬이 어떻게 이해했는지 확인하세요.', 'ตรวจว่าสกิลทวนสิ่งที่คุณส่งไปว่าอย่างไร')
            ],
            fallback: T(
              'Do the same in chat: name the finding, say whether you confirm it or dispute it, and ask Copilot to explain the evidence. Plain chat gives the same decision, without the buttons.',
              'Làm tương tự trong chat: nêu rõ phát hiện, nói bạn xác nhận hay phản bác, và nhờ Copilot giải thích bằng chứng. Chat thông thường cho cùng quyết định, chỉ không có các nút.',
              '채팅에서도 똑같이 해 보세요. 지적 사항을 명시하고 동의하는지 이의를 제기하는지 밝힌 뒤 Copilot에 근거 설명을 요청하세요. 일반 채팅에서도 버튼 없이 같은 판단을 내릴 수 있습니다.',
              'ทำแบบเดียวกันในแชต ระบุข้อค้นพบ บอกว่าคุณยืนยันหรือโต้แย้ง แล้วขอให้ Copilot อธิบายหลักฐาน ในแชตปกติคุณตัดสินใจแบบเดียวกันได้โดยไม่ต้องใช้ปุ่ม'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Disputing a finding in the canvas does not change your source files. It records your feedback in `feedback.json` in the review folder, for the skill to read. Posting a comment or approving a pull request stays outside the canvas.',
              'Phản bác một phát hiện trong canvas không làm thay đổi các tệp mã nguồn của bạn. Nó ghi phản hồi của bạn vào `feedback.json` trong thư mục review, để skill đọc. Việc đăng bình luận hoặc duyệt pull request nằm ngoài canvas.',
              '캔버스에서 이의를 제기해도 소스 파일은 바뀌지 않습니다. 스킬이 읽을 수 있도록 검토 폴더의 `feedback.json`에 피드백을 기록합니다. 댓글 게시나 끌어오기 요청 승인은 캔버스 밖에서 합니다.',
              'การโต้แย้งข้อค้นพบบนแคนวาสไม่เปลี่ยนไฟล์ซอร์ส ระบบบันทึกความเห็นใน `feedback.json` ในโฟลเดอร์ตรวจเพื่อให้สกิลอ่าน ส่วนการโพสต์ความคิดเห็นหรืออนุมัติคำขอดึงโค้ดต้องทำนอกแคนวาส'
            )
          },
          {
            type: 'text',
            text: {
              en: 'If you confirm a finding, send it back through RPI. Paste the prompt below with your finding, then continue as in [Plan](#plan) or the Follow-up step of the [full workflow](#full).',
              vi: 'Nếu bạn xác nhận một phát hiện, hãy đưa nó trở lại qua RPI. Dán prompt bên dưới cùng phát hiện của bạn, rồi tiếp tục như ở [Plan](#plan) hoặc bước Follow-up của [quy trình đầy đủ](#full).',
              ko: '지적 사항이 맞다고 확인하면 RPI로 다시 보내세요. 아래 프롬프트에 지적 사항을 넣어 붙여 넣고 [계획](#plan) 또는 [전체 워크플로](#full)의 후속 조치 단계처럼 진행하세요.',
              th: 'หากยืนยันข้อค้นพบ ให้ส่งกลับเข้า RPI วางพรอมต์ด้านล่างพร้อมข้อค้นพบ แล้วทำต่อตาม[การวางแผน](#plan) หรือขั้นตอนติดตามผลของ[เวิร์กโฟลว์เต็มรูปแบบ](#full)'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Plan a fix for a confirmed finding', vi: 'Lập kế hoạch sửa một phát hiện đã xác nhận', ko: '확인된 지적 사항의 수정 계획 세우기', th: 'วางแผนแก้ไขข้อค้นพบที่ยืนยันแล้ว' },
            text: {
              en: '{{skill:rpi}} phase=plan Plan a fix for this finding from a skill report on Contoso Workshop Assistant: <paste the finding here>. Keep the change small. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan Lập kế hoạch sửa phát hiện này từ báo cáo của một skill về Contoso Workshop Assistant: <dán phát hiện vào đây>. Giữ thay đổi nhỏ. Dừng lại trước khi sửa tệp nguồn.',
              ko: '{{skill:rpi}} phase=plan Contoso Workshop Assistant 스킬 보고서의 다음 지적 사항을 수정할 계획을 세워 줘: <paste the finding here>. 변경 범위는 작게 유지하고 소스 파일을 편집하기 전에 멈춰 줘.',
              th: '{{skill:rpi}} phase=plan วางแผนแก้ไขข้อค้นพบนี้จากรายงานของสกิลเกี่ยวกับ Contoso Workshop Assistant: <paste the finding here> จำกัดการเปลี่ยนแปลงให้น้อยและหยุดก่อนแก้ไขไฟล์ซอร์ส'
            }
          },
          {
            type: 'check',
            id: 'skills-judge-finding-checked',
            kind: 'requirement',
            label: { en: 'I checked one finding against the code or the app myself and wrote down my decision with one sentence of evidence.', vi: 'Tôi đã tự đối chiếu một phát hiện với code hoặc ứng dụng và ghi lại quyết định của mình kèm một câu bằng chứng.', ko: '지적 사항 하나를 코드나 앱과 직접 대조하고 판단 결과와 근거 한 문장을 기록했습니다.', th: 'ฉันตรวจข้อค้นพบหนึ่งข้อกับโค้ดหรือแอปด้วยตัวเอง แล้วจดข้อสรุปพร้อมหลักฐานหนึ่งประโยค' }
          },
          {
            type: 'check',
            id: 'skills-judge-finding-limit',
            kind: 'verify',
            label: { en: 'I can name one thing that report did not cover or run.', vi: 'Tôi nêu được một điều mà báo cáo đó chưa bao phủ hoặc chưa chạy.', ko: '그 보고서가 다루거나 실행하지 않은 항목을 하나 들 수 있습니다.', th: 'ฉันระบุสิ่งที่รายงานนั้นไม่ได้ตรวจหรือไม่ได้รันได้หนึ่งอย่าง' }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
