/* M0 "Start here": how the lab works, what HVE and RPI are, the roadmap, and a short safety note. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;
  var ui = HVE.ui;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'start',
    group: 'core',
    title: T('Start here', 'Bắt đầu tại đây', '여기서 시작하세요', 'เริ่มที่นี่'),
    summary: T(
      'Learn how the lab works, what HVE and RPI are, and what you will build before you install anything.',
      'Trước khi cài đặt, hãy tìm hiểu cách làm bài lab, HVE và RPI là gì và bạn sẽ xây dựng ứng dụng nào.',
      '설치에 앞서 실습 진행 방식과 HVE 및 RPI의 개념, 무엇을 만들지 알아보세요.',
      'ก่อนติดตั้งอะไร มาดูวิธีทำแล็บนี้ ทำความรู้จัก HVE และ RPI และดูว่าคุณจะสร้างอะไร'
    ),
    goal: T(
      'Explain what HVE and RPI are, pick your language and route, and know the path you will follow.',
      'Giải thích được HVE và RPI là gì, chọn ngôn ngữ và route, đồng thời nắm rõ lộ trình học.',
      'HVE와 RPI가 무엇인지 설명하고, 언어와 실습 환경을 선택한 뒤 학습 경로를 파악합니다.',
      'อธิบายได้ว่า HVE และ RPI คืออะไร เลือกภาษาและช่องทางทำแล็บ แล้วทำความเข้าใจเส้นทางการเรียน'
    ),
    produces: [
      T('Your language and route, saved in this browser', 'Ngôn ngữ và route bạn chọn được lưu trong trình duyệt này', '이 브라우저에 저장된 언어 및 실습 환경 설정', 'ภาษาและช่องทางที่เลือกไว้ในเบราว์เซอร์นี้'),
      T('A map of the Core and Hero paths', 'Sơ đồ hai lộ trình: cốt lõi (Core) và nâng cao (Hero)', '기본(Core) 및 심화(Hero) 과정 안내도', 'แผนผังเส้นทางพื้นฐาน (Core) และขั้นสูง (Hero)')
    ],
    needs: [T('Only a web browser', 'Chỉ cần một trình duyệt web', '웹 브라우저만 있으면 됩니다.', 'ใช้แค่เว็บเบราว์เซอร์')],
    done: [
      T('You chose a language and a route', 'Bạn đã chọn ngôn ngữ và route', '언어와 실습 환경을 선택했습니다.', 'เลือกภาษาและช่องทางแล้ว'),
      T('You can name the four core phases', 'Bạn nêu được tên bốn giai đoạn cốt lõi', '핵심 단계 네 가지를 말할 수 있습니다.', 'บอกชื่อขั้นตอนหลักทั้งสี่ได้')
    ],
    facilitator: {
      minutes: 10,
      preflight: [
        T('A GitHub account with Copilot access.', 'Tài khoản GitHub có quyền dùng Copilot.', 'Copilot을 사용할 수 있는 GitHub 계정', 'บัญชี GitHub ที่มีสิทธิ์ใช้ Copilot'),
        T('Network access to GitHub and the plugin marketplace.', 'Kết nối mạng cho phép truy cập GitHub và marketplace của plugin.', 'GitHub와 플러그인 마켓플레이스에 접속할 수 있는 네트워크', 'เครือข่ายที่เข้าถึง GitHub และมาร์เก็ตเพลสปลั๊กอินได้'),
        T('One client installed: Copilot App, Copilot CLI, or VS Code.', 'Đã cài một client: Copilot App, Copilot CLI hoặc VS Code.', 'Copilot App, Copilot CLI, VS Code 중 하나가 설치되어 있어야 합니다.', 'ติดตั้งไคลเอนต์หนึ่งตัวจาก Copilot App, Copilot CLI หรือ VS Code'),
        T('The organization\'s Copilot policy and usage limits are checked.', 'Đã kiểm tra chính sách Copilot và giới hạn sử dụng của tổ chức.', '조직의 Copilot 정책과 사용 한도를 확인했습니다.', 'ตรวจสอบนโยบายและขีดจำกัดการใช้ Copilot ขององค์กรแล้ว')
      ],
      talkingPoints: [
        T(
          'Show how to change language, route and appearance. On phones, open **Menu** for language and route. Each route has its own checklist in this browser.',
          'Hướng dẫn cả lớp đổi ngôn ngữ, route và giao diện. Trên điện thoại, mở **Menu** để đổi ngôn ngữ và route. Trình duyệt này lưu riêng danh sách kiểm tra cho từng route.',
          '언어, 실습 환경, 화면 모양을 바꾸는 방법을 보여 주세요. 휴대폰에서는 **' + ui.menu.ko + '**를 열어 언어와 실습 환경을 선택합니다. 체크리스트는 이 브라우저에 환경별로 저장됩니다.',
          'สาธิตวิธีเปลี่ยนภาษา ช่องทาง และรูปแบบการแสดงผล บนมือถือให้เปิด **' + ui.menu.th + '** เพื่อเลือกภาษาและช่องทาง เบราว์เซอร์นี้จะเก็บเช็กลิสต์แยกตามช่องทาง'
        ),
        T(
          'Agree on the target: Core path (M1 to M7) for everyone, Hero path (M8 to M10) for those who finish early.',
          'Thống nhất mục tiêu với cả lớp: mọi người hoàn thành lộ trình cốt lõi (M1 đến M7). Ai xong sớm thì học tiếp lộ trình nâng cao (M8 đến M10).',
          '다 함께 목표를 정하세요. 모두 기본 과정(M1~M7)을 마치고, 일찍 끝낸 분은 심화 과정(M8~M10)까지 진행합니다.',
          'ตกลงเป้าหมายร่วมกัน ทุกคนทำเส้นทางพื้นฐาน (M1 ถึง M7) ส่วนคนที่เสร็จเร็วให้ทำเส้นทางขั้นสูง (M8 ถึง M10) ต่อ'
        ),
        T(
          'Say once, in one sentence, that canvases are optional preview side panels and nobody needs one to finish. They are introduced where they first help.',
          'Chỉ cần nói một lần: “Canvas là khung thử nghiệm bên cạnh cửa sổ chat, không bắt buộc để hoàn thành bài lab.” Bài lab sẽ giới thiệu từng canvas khi người học có thể dùng nó lần đầu.',
          '“캔버스는 미리 보기로 제공되는 사이드 패널로, 사용하지 않아도 실습을 마칠 수 있습니다.”라고 한 번만 안내하세요. 각 캔버스는 실제로 도움이 되는 첫 단계에서 소개합니다.',
          'บอกเพียงครั้งเดียวว่า “แคนวาสเป็นแผงด้านข้างรุ่นทดลองที่ไม่จำเป็นต้องใช้ก็ทำแล็บจบได้” แล้วค่อยแนะนำแคนวาสแต่ละแบบเมื่อถึงขั้นตอนแรกที่ได้ใช้ประโยชน์'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who is blocked right now?" Fix sign-in and Copilot access problems before module 1.',
          'Điểm kiểm tra: hỏi cả lớp, "Ai đang bị kẹt?" Xử lý lỗi đăng nhập và quyền truy cập Copilot trước khi vào module 1.',
          '중간 점검: “지금 막힌 분 계신가요?”라고 물어보세요. 모듈 1 전에 로그인과 Copilot 액세스 문제를 해결하세요.',
          'จุดตรวจสอบ: ถามทุกคนว่า “ตอนนี้ใครติดปัญหาบ้าง” แก้ปัญหาการลงชื่อเข้าใช้และสิทธิ์ใช้ Copilot ก่อนเริ่มโมดูล 1'
        ),
        T(
          'Checkpoint: ask the room to name the four core phases out loud.',
          'Điểm kiểm tra: mời cả lớp đọc to tên bốn giai đoạn cốt lõi.',
          '중간 점검: 참가자들에게 핵심 단계 네 가지를 소리 내어 말해 보라고 하세요.',
          'จุดตรวจสอบ: ให้ทุกคนพูดชื่อขั้นตอนหลักทั้งสี่ออกมาดัง ๆ'
        )
      ]
    },
    steps: [
      {
        id: 'start-how-it-works',
        title: T('How this lab works', 'Cách thực hiện bài lab', '실습 진행 방법', 'วิธีทำแล็บนี้'),
        summary: T(
          'Contoso is a fictional technology partner that runs training and builds enterprise AI solutions. Today you are helping its trainers.',
          'Contoso là đối tác công nghệ giả định, chuyên đào tạo và xây dựng giải pháp AI cho doanh nghiệp. Hôm nay bạn hỗ trợ đội đào tạo.',
          'Contoso는 교육을 진행하고 기업용 AI 솔루션을 만드는 가상의 기술 파트너사입니다. 오늘은 이 회사의 강사들을 돕습니다.',
          'Contoso เป็นบริษัทพันธมิตรด้านเทคโนโลยีสมมติที่จัดอบรมและพัฒนาโซลูชัน AI สำหรับองค์กร วันนี้คุณจะช่วยทีมวิทยากรของบริษัทนี้'
        ),
        why: T(
          'Every step ends with check marks, so knowing how they work keeps you from getting lost.',
          'Cuối mỗi bước đều có các mục để bạn đánh dấu tích. Biết cách dùng các mục này sẽ giúp bạn theo dõi mình đã làm đến đâu.',
          '각 단계는 확인 항목으로 끝납니다. 사용법을 알아 두면 어디까지 진행했는지 놓치지 않습니다.',
          'ท้ายแต่ละขั้นตอนมีรายการให้ติ๊ก เมื่อรู้วิธีใช้ คุณก็จะรู้ว่าทำถึงไหนแล้ว'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The App side panel for canvases is stated in the canvas guide, and Node.js 22 for npm installs on the Copilot CLI install page. The lab controls are this site\'s own. No client was run.',
            'Hướng dẫn canvas mô tả khung hiển thị canvas trong App. Trang cài đặt Copilot CLI nêu yêu cầu Node.js 22 khi cài bằng npm. Các nút điều khiển bài lab do trang web này cung cấp. Chưa chạy thử client nào.',
            'App의 캔버스 사이드 패널은 캔버스 가이드에, npm 설치에 필요한 Node.js 22는 Copilot CLI 설치 페이지에 명시되어 있습니다. 실습 조작 기능은 이 사이트에서 자체 제공하며, 클라이언트는 실행하지 않았습니다.',
            'คู่มือแคนวาสระบุว่า App มีแผงด้านข้างสำหรับแคนวาส ส่วนหน้าติดตั้ง Copilot CLI ระบุว่าการติดตั้งผ่าน npm ต้องใช้ Node.js 22 ตัวควบคุมแล็บเป็นของเว็บไซต์นี้เอง ไม่ได้เปิดใช้ไคลเอนต์ใด'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: T('Contoso Workshop Assistant', 'Trợ lý workshop của Contoso', 'Contoso Workshop Assistant', 'Contoso Workshop Assistant'),
            text: T(
              '“Where is Lab 1?” Learners keep asking, and trainers keep looking up the same agenda. Test how Copilot answers from five short documents. Build an offline prototype that cites a source or says it does not know. Then the room changes.',
              '“Lab 1 ở đâu?” Học viên cứ hỏi, còn giảng viên lần nào cũng phải tra lại cùng một lịch học. Hãy thử xem Copilot trả lời thế nào dựa trên năm tài liệu ngắn. Sau đó, xây dựng một prototype chạy ngoại tuyến, biết dẫn nguồn hoặc trả lời “Tôi không biết” nếu thiếu thông tin. Rồi đến lúc lớp phải đổi phòng.',
              '“Lab 1은 어디에 있나요?” 수강생은 계속 묻고 강사는 매번 같은 일정을 찾아봅니다. 짧은 문서 다섯 개를 바탕으로 Copilot이 어떻게 답하는지 테스트하세요. 출처를 밝히거나 모르면 모른다고 답하는 오프라인 프로토타입을 만드세요. 그런데 그 후 실습 장소가 다른 강의실로 바뀝니다.',
              '“Lab 1 อยู่ที่ไหน” ผู้เรียนถามซ้ำ ๆ และวิทยากรก็ต้องเปิดดูกำหนดการเดิมทุกครั้ง ลองดูว่า Copilot ตอบอย่างไรเมื่อใช้เอกสารสั้น ๆ ห้าฉบับ สร้างต้นแบบออฟไลน์ที่อ้างอิงแหล่งข้อมูลหรือบอกว่าไม่รู้ จากนั้นก็มีการย้ายห้องเรียน'
            )
          },
          {
            type: 'steps',
            items: [
              T(
                'Choose **EN / VI / KO / TH** in the header or the mobile **Menu**. The partner workshop offers EN and VI only. Both workshops share appearance settings but keep separate checklists.',
                'Chọn **EN / VI / KO / TH** ở đầu trang hoặc trong **Menu** trên điện thoại. Workshop đối tác chỉ có EN và VI. Hai workshop dùng chung cài đặt giao diện nhưng có danh sách riêng.',
                '페이지 상단이나 모바일 **' + ui.menu.ko + '**에서 **EN / VI / KO / TH** 중 하나를 선택하세요. 파트너 워크숍은 EN / VI만 지원합니다. 두 워크숍은 화면 설정을 공유하지만 체크리스트는 따로 관리합니다.',
                'เลือก **EN / VI / KO / TH** ที่ส่วนหัวหรือใน **' + ui.menu.th + '** บนมือถือ เวิร์กช็อปสำหรับพาร์ทเนอร์รองรับเฉพาะ EN / VI ทั้งสองเวิร์กช็อปใช้การตั้งค่าการแสดงผลร่วมกัน แต่แยกรายการตรวจสอบกัน'
              ),
              T(
                'Choose your route with the **App / CLI / VS Code** buttons. Steps, commands, and prompts change to match, and progress is tracked separately for each route.',
                'Chọn route bằng các nút **App / CLI / VS Code**. Các bước, lệnh và prompt sẽ đổi theo, và tiến độ được theo dõi riêng cho từng route.',
                '**' + ui.routeAppShort.ko + ' / ' + ui.routeCliShort.ko + ' / ' + ui.routeVscodeShort.ko + '** 버튼으로 실습 환경을 선택하세요. 환경에 따라 단계, 명령, 프롬프트가 바뀌고 진행 상황도 따로 기록됩니다.',
                'เลือกช่องทางด้วยปุ่ม **' + ui.routeAppShort.th + ' / ' + ui.routeCliShort.th + ' / ' + ui.routeVscodeShort.th + '** ขั้นตอน คำสั่ง และพรอมต์จะเปลี่ยนตามช่องทางที่เลือก และระบบจะบันทึกความคืบหน้าแยกกัน'
              ),
              T(
                'Tick each check mark when it is true. A step is done when all of its checks are ticked. **Mark step complete** ticks them all for you.',
                'Đánh dấu tích vào từng mục khi bạn đã đáp ứng điều kiện tương ứng. Bước đó sẽ hoàn tất khi bạn đã đánh dấu đủ các mục. Để đánh dấu tất cả cùng lúc, hãy nhấn **' + ui.markStepDone.vi + '**.',
                '조건을 충족한 항목에 체크하세요. 모든 항목에 체크하면 해당 단계가 완료됩니다. **' + ui.markStepDone.ko + '** 버튼을 누르면 한 번에 모두 체크됩니다.',
                'ติ๊กแต่ละข้อเมื่อทำได้ตามนั้น เมื่อติ๊กครบก็ถือว่าจบขั้นตอน กด **' + ui.markStepDone.th + '** เพื่อติ๊กทุกข้อพร้อมกัน'
              ),
              T(
                'Use **Copy** on prompts and commands, then paste them into your client or terminal.',
                'Dùng nút **Sao chép** trên các prompt và lệnh, rồi dán vào client hoặc terminal của bạn.',
                '프롬프트와 명령에서 **' + ui.copy.ko + '** 버튼을 누른 뒤 클라이언트나 터미널에 붙여 넣으세요.',
                'กด **' + ui.copy.th + '** ที่พรอมต์หรือคำสั่ง แล้ววางลงในไคลเอนต์หรือเทอร์มินัล'
              ),
              T(
                'Blocked by your plan or organization? Use **Skip this step**. Skipped steps count as resolved and stay listed at the end so you can come back.',
                'Bị chặn bởi gói dịch vụ hoặc chính sách của tổ chức? Dùng **Bỏ qua bước này**. Bước đã bỏ qua được tính là đã xử lý và vẫn được liệt kê ở cuối để bạn quay lại sau.',
                '요금제나 조직 정책 때문에 진행할 수 없나요? **' + ui.skipStep.ko + '** 버튼을 누르세요. 건너뛴 단계는 처리된 것으로 간주되며 나중에 다시 볼 수 있도록 마지막 목록에 남습니다.',
                'ติดข้อจำกัดของแพ็กเกจหรือนโยบายองค์กรใช่ไหม ใช้ **' + ui.skipStep.th + '** ขั้นตอนที่ข้ามจะถือว่าจัดการแล้วและยังแสดงในรายการท้ายสุดให้กลับมาทำได้'
              ),
              T(
                'Come back later and press **Continue where I left off** at the top of the page.',
                'Khi quay lại, nhấn **' + ui.continueLab.vi + '** ở đầu trang.',
                '나중에 돌아오면 페이지 상단의 **' + ui.continueLab.ko + '** 버튼을 누르세요.',
                'เมื่อกลับมา ให้กด **' + ui.continueLab.th + '** ที่ด้านบนของหน้า'
              )
            ]
          },
          {
            type: 'table',
            head: [T('Route', 'Route', '실습 환경', 'ช่องทาง'), T('Pick it when', 'Chọn khi', '이럴 때 선택하세요', 'เลือกเมื่อ'), T('You need', 'Bạn cần', '준비물', 'สิ่งที่ต้องมี')],
            rows: [
              [
                T('GitHub Copilot App', 'GitHub Copilot App', 'GitHub Copilot App', 'GitHub Copilot App'),
                T('You want a desktop app with agentic sessions and a side panel for canvases.', 'Bạn muốn một ứng dụng desktop có phiên agent và khung bên cạnh để hiển thị canvas.', '에이전트 세션과 캔버스 사이드 패널을 지원하는 데스크톱 앱을 원할 때', 'ต้องการแอปเดสก์ท็อปที่มีเซสชันเอเจนต์และแผงด้านข้างสำหรับแคนวาส'),
                T('The app installed and signed in.', 'Đã cài ứng dụng và đăng nhập.', '앱을 설치하고 로그인한 상태', 'ติดตั้งแอปและลงชื่อเข้าใช้แล้ว')
              ],
              [
                T('Copilot CLI', 'Copilot CLI', 'Copilot CLI', 'Copilot CLI'),
                T('You like working in a terminal.', 'Bạn quen làm việc trong terminal.', '터미널에서 작업하는 것을 선호할 때', 'ชอบทำงานในเทอร์มินัล'),
                T('A terminal, and Node.js 22 or later if you install with npm.', 'Một terminal, và Node.js 22 trở lên nếu cài bằng npm.', '터미널 및 npm으로 설치할 경우 Node.js 22 이상', 'เทอร์มินัล และ Node.js 22 ขึ้นไปหากติดตั้งผ่าน npm')
              ],
              [
                T('VS Code', 'VS Code', 'VS Code', 'VS Code'),
                T('You want to stay inside your editor.', 'Bạn muốn làm việc ngay trong trình soạn thảo.', '편집기 안에서 계속 작업하고 싶을 때', 'อยากทำงานในตัวแก้ไขโค้ดที่ใช้อยู่'),
                T('VS Code with GitHub Copilot Chat, signed in.', 'VS Code có GitHub Copilot Chat và đã đăng nhập.', 'GitHub Copilot Chat을 갖춘 VS Code에 로그인한 상태', 'VS Code ที่มี GitHub Copilot Chat และลงชื่อเข้าใช้แล้ว')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Your progress is stored only in this browser (local storage). Nothing is sent anywhere. Clearing site data, or using a different browser, starts you from zero.',
              'Tiến độ của bạn chỉ được lưu trong trình duyệt này (localStorage), không gửi đi đâu khác. Nếu xóa dữ liệu trang web hoặc đổi trình duyệt, bạn sẽ phải bắt đầu lại từ đầu.',
              '진행 상황은 이 브라우저의 로컬 저장소에만 저장되며 외부로 전송되지 않습니다. 사이트 데이터를 지우거나 다른 브라우저를 사용하면 처음부터 다시 시작합니다.',
              'ความคืบหน้าจะเก็บไว้ในเบราว์เซอร์นี้เท่านั้น (local storage) ไม่มีการส่งข้อมูลไปที่อื่น หากล้างข้อมูลเว็บไซต์หรือเปลี่ยนเบราว์เซอร์ คุณจะต้องเริ่มใหม่ตั้งแต่ต้น'
            )
          },
          {
            type: 'check',
            id: 'start-how-it-works-language',
            kind: 'requirement',
            label: T('I chose my language.', 'Tôi đã chọn ngôn ngữ.', '언어를 선택했습니다.', 'ฉันเลือกภาษาแล้ว')
          },
          {
            type: 'check',
            id: 'start-how-it-works-route',
            kind: 'requirement',
            label: T('I chose my route (App, CLI, or VS Code).', 'Tôi đã chọn route (App, CLI hoặc VS Code).', '실습 환경(App, CLI 또는 VS Code)을 선택했습니다.', 'ฉันเลือกช่องทางแล้ว (App, CLI หรือ VS Code)')
          }
        ]
      },
      {
        id: 'start-what-is-hve',
        title: T('HVE and RPI at a glance', 'Tổng quan về HVE và RPI', 'HVE와 RPI 한눈에 보기', 'รู้จัก HVE และ RPI แบบย่อ'),
        summary: T(
          'HVE Core adds a structured workflow to GitHub Copilot. RPI is its main loop.',
          'HVE Core bổ sung một workflow có cấu trúc cho GitHub Copilot. RPI là vòng lặp chính của workflow này.',
          'HVE Core는 GitHub Copilot에 체계적인 워크플로를 추가합니다. 그 중심에 있는 반복 과정이 RPI입니다.',
          'HVE Core เพิ่มเวิร์กโฟลว์ที่เป็นระบบให้ GitHub Copilot โดยมี RPI เป็นวงจรหลัก'
        ),
        why: T(
          'You will type the same few commands all day, so it pays to know what each phase is for.',
          'Bạn sẽ dùng đi dùng lại một vài lệnh trong suốt buổi học, nên hãy tìm hiểu trước mục đích của từng giai đoạn.',
          '오늘은 몇 가지 명령을 계속 반복해 입력하므로 각 단계의 목적을 알아 두면 좋습니다.',
          'วันนี้คุณจะใช้คำสั่งเดิมไม่กี่คำสั่งซ้ำไปตลอด จึงควรรู้ว่าแต่ละขั้นตอนมีไว้ทำอะไร'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI guide and the install guide: what HVE Core packages, the four core phases, the saved files and fresh-context review. No client screen was run.',
            'Đã dùng hướng dẫn RPI và hướng dẫn cài đặt để kiểm tra các thành phần của HVE Core, bốn giai đoạn cốt lõi, các tệp được lưu và cách review với ngữ cảnh mới. Chưa kiểm tra trực tiếp trên giao diện client.',
            'RPI 가이드와 설치 가이드를 기준으로 HVE Core 구성 요소, 핵심 단계 네 가지, 저장 파일, 새 컨텍스트에서의 검토를 확인했습니다. 클라이언트를 실행해 화면을 직접 확인하지는 않았습니다.',
            'ตรวจสอบส่วนประกอบของ HVE Core ขั้นตอนหลักทั้งสี่ ไฟล์ที่บันทึก และการรีวิวด้วยบริบทใหม่เทียบกับคู่มือ RPI และคู่มือติดตั้งแล้ว ไม่ได้เปิดหน้าจอไคลเอนต์เพื่อลองใช้งาน'
          ),
          source: 'urlRpi',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              '**HVE Core** (Hypervelocity Engineering) packages skills, instructions, specialist subagents, and canvases for GitHub Copilot. You install it as a **plugin**, and each capability is a **skill** you call with a slash command. The skill you will use most is `rpi`.',
              '**HVE Core** (Hypervelocity Engineering) tập hợp các skill, hướng dẫn, subagent chuyên biệt và canvas dành cho GitHub Copilot. Bạn cài HVE Core dưới dạng **plugin**. Mỗi chức năng là một **skill** mà bạn gọi bằng lệnh slash. Skill bạn dùng nhiều nhất là `rpi`.',
              '**HVE Core**(Hypervelocity Engineering)는 GitHub Copilot용 스킬, 지침, 전문 하위 에이전트, 캔버스를 한데 묶은 패키지입니다. **플러그인**으로 설치하며, 각 기능은 슬래시 명령으로 호출하는 **스킬**입니다. 가장 자주 사용할 스킬은 `rpi`입니다.',
              '**HVE Core** (Hypervelocity Engineering) รวมสกิล คำแนะนำ เอเจนต์ย่อยเฉพาะทาง และแคนวาสสำหรับ GitHub Copilot ไว้ด้วยกัน คุณติดตั้งเป็น**ปลั๊กอิน** โดยแต่ละความสามารถคือ**สกิล**ที่เรียกด้วยคำสั่งสแลช สกิลที่คุณจะใช้บ่อยที่สุดคือ `rpi`'
            )
          },
          {
            type: 'text',
            text: T(
              'RPI runs one task through four core phases. Plan, Implement, and Review each save a file, so the next phase (or a fresh session) can pick up from disk instead of from chat memory.',
              'Với RPI, mỗi công việc trải qua bốn giai đoạn cốt lõi. Mỗi giai đoạn Plan, Implement và Review đều lưu một tệp. Nhờ đó, ở giai đoạn tiếp theo hoặc trong phiên mới, bạn có thể dựa vào tệp đã lưu để làm tiếp mà không cần dựa vào lịch sử chat.',
              'RPI에서는 한 작업을 네 가지 핵심 단계로 나누어 진행합니다. Plan, Implement, Review 단계에서 각각 파일을 저장하므로 다음 단계나 새 세션에서 채팅 기록에 의존하지 않고 저장된 파일을 읽어 작업을 이어 갈 수 있습니다.',
              'งานแต่ละชิ้นใน RPI มีสี่ขั้นตอนหลัก โดย Plan, Implement และ Review จะบันทึกไฟล์ไว้ขั้นตอนละหนึ่งไฟล์ เมื่อเข้าสู่ขั้นตอนถัดไปหรือเปิดเซสชันใหม่ จึงทำงานต่อจากไฟล์ที่บันทึกไว้ได้โดยไม่ต้องอาศัยประวัติแชต'
            )
          },
          {
            type: 'table',
            head: [T('Phase', 'Giai đoạn', '단계', 'ขั้นตอน'), T('What it does', 'Làm gì', '하는 일', 'ทำอะไร'), T('Saved to', 'Lưu vào', '저장 위치', 'ตำแหน่งที่บันทึก')],
            rows: [
              [
                T('Plan (`phase=plan`)', 'Plan (`phase=plan`)', 'Plan: 계획 (`phase=plan`)', 'Plan: วางแผน (`phase=plan`)'),
                T('Inspects your project and writes a plan, then stops before any edits.', 'Xem xét dự án của bạn và viết kế hoạch, rồi dừng lại trước khi sửa bất cứ thứ gì.', '프로젝트를 살펴보고 계획을 작성한 뒤, 수정에 들어가기 전에 멈춥니다.', 'ตรวจดูโปรเจกต์และเขียนแผน แล้วหยุดก่อนแก้ไขอะไร'),
                T('`.copilot-tracking/plans/`', '`.copilot-tracking/plans/`', '`.copilot-tracking/plans/`', '`.copilot-tracking/plans/`')
              ],
              [
                T('Implement (`phase=implement`)', 'Implement (`phase=implement`)', 'Implement: 구현 (`phase=implement`)', 'Implement: ลงมือทำ (`phase=implement`)'),
                T('Carries out only the approved tasks and records what it changed and checked.', 'Chỉ thực hiện các tác vụ đã được duyệt và ghi lại những gì đã đổi và đã kiểm tra.', '승인된 작업만 수행하고 변경 사항과 확인한 내용을 기록합니다.', 'ทำเฉพาะงานที่อนุมัติแล้ว พร้อมบันทึกสิ่งที่เปลี่ยนและตรวจสอบ'),
                T('`.copilot-tracking/changes/`', '`.copilot-tracking/changes/`', '`.copilot-tracking/changes/`', '`.copilot-tracking/changes/`')
              ],
              [
                T('Review (`phase=review`)', 'Review (`phase=review`)', 'Review: 검토 (`phase=review`)', 'Review: รีวิว (`phase=review`)'),
                T('By default, a reviewer with fresh context checks the work against the plan.', 'Theo mặc định, người review dùng ngữ cảnh mới để đối chiếu kết quả với kế hoạch.', '기본적으로 검토자가 새 컨텍스트에서 작업 결과를 계획과 대조합니다.', 'ตามค่าเริ่มต้น ผู้รีวิวจะใช้บริบทใหม่เพื่อตรวจผลงานเทียบกับแผน'),
                T('`.copilot-tracking/reviews/logs/`', '`.copilot-tracking/reviews/logs/`', '`.copilot-tracking/reviews/logs/`', '`.copilot-tracking/reviews/logs/`')
              ],
              [
                T('Follow-up', 'Follow-up', 'Follow-up: 후속 조치', 'Follow-up: ติดตามผล'),
                T('You decide what to fix now, what to investigate, and what to defer.', 'Bạn quyết định việc nào sửa ngay, việc nào điều tra thêm, việc nào để sau.', '지금 수정할 내용, 더 조사할 내용, 나중으로 미룰 내용을 직접 결정합니다.', 'คุณตัดสินใจว่าจะแก้อะไรตอนนี้ ตรวจสอบอะไรเพิ่มเติม และเลื่อนอะไรไปก่อน'),
                T('Back into the saved plan as new phases, or nothing saved if you close out', 'Thêm các giai đoạn mới vào kế hoạch đã lưu. Nếu kết thúc công việc thì không lưu thêm gì.', '저장된 계획에 새 단계로 추가하며, 작업을 종료하면 저장하지 않음', 'เพิ่มเป็นขั้นตอนใหม่ในแผนที่บันทึกไว้ หรือไม่บันทึกอะไรหากปิดงาน')
              ]
            ]
          },
          {
            type: 'expect',
            scene: 'rpi-rail',
            text: T(
              'Plan, Implement, Review, and Follow-up form the main row. Challenge, Research, Critique, Refine, and Walkthrough are optional phases you add when they help.',
              'Hàng chính gồm Plan, Implement, Review và Follow-up. Khi cần, bạn có thể thêm các giai đoạn tùy chọn: Challenge, Research, Critique, Refine và Walkthrough.',
              '기본 흐름은 Plan, Implement, Review, Follow-up입니다. Challenge, Research, Critique, Refine, Walkthrough는 필요할 때 추가하는 선택 단계입니다.',
              'ขั้นตอนหลักเรียงตามลำดับคือ Plan, Implement, Review และ Follow-up ส่วน Challenge, Research, Critique, Refine และ Walkthrough เป็นขั้นตอนเสริมที่เพิ่มได้เมื่อต้องการ'
            )
          },
          {
            type: 'callout',
            kind: 'why',
            title: T('Why save files?', 'Vì sao phải lưu tệp?', '파일을 저장하는 이유는 무엇인가요?', 'ทำไมต้องบันทึกไฟล์'),
            text: T(
              'Because plans and reviews live on disk, a reviewer can check the work without inheriting the author\'s reasoning. That is the point of fresh-context review.',
              'Vì kế hoạch và kết quả review nằm trên ổ đĩa, reviewer có thể kiểm tra công việc mà không bị ảnh hưởng bởi lập luận của người viết. Đó chính là ý nghĩa của review với ngữ cảnh mới.',
              '계획과 검토 결과가 디스크에 있으므로 검토자는 작성자의 사고 과정을 그대로 이어받지 않고 결과물을 확인할 수 있습니다. 이것이 새 컨텍스트에서 검토하는 이유입니다.',
              'เมื่อเก็บแผนและผลรีวิวไว้บนดิสก์ ผู้รีวิวก็ตรวจงานได้อย่างอิสระโดยไม่ต้องยึดตามแนวคิดของผู้เขียน นี่คือจุดประสงค์ของการรีวิวด้วยบริบทใหม่'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('Understanding the RPI workflow', 'Tìm hiểu workflow RPI', 'RPI 워크플로 이해하기', 'ทำความเข้าใจเวิร์กโฟลว์ RPI'), url: U('urlRpi') },
              { label: T('Why the RPI workflow works', 'Vì sao workflow RPI hiệu quả', 'RPI 워크플로가 효과적인 이유', 'ทำไมเวิร์กโฟลว์ RPI จึงได้ผล'), url: U('urlWhyRpi') }
            ]
          },
          {
            type: 'check',
            id: 'start-what-is-hve-phases',
            kind: 'verify',
            label: T(
              'I can name the four core phases: Plan, Implement, Review, and Follow-up.',
              'Tôi có thể nêu tên bốn giai đoạn cốt lõi: Plan, Implement, Review và Follow-up.',
              '핵심 단계 네 가지인 Plan, Implement, Review, Follow-up을 말할 수 있습니다.',
              'ฉันบอกชื่อขั้นตอนหลักทั้งสี่ได้ ได้แก่ Plan, Implement, Review และ Follow-up'
            )
          }
        ]
      },
      {
        id: 'start-canvases',
        title: T('Canvases: optional side panels', 'Canvas: khung tùy chọn bên cạnh cửa sổ chat', '캔버스: 선택 사항인 사이드 패널', 'แคนวาส: แผงด้านข้างที่เลือกใช้ได้'),
        summary: T(
          'HVE ships three canvases that show your work beside the chat. You never need one to finish this lab.',
          'HVE có ba canvas hiển thị công việc của bạn bên cạnh chat. Bạn không cần canvas nào để hoàn thành bài lab này.',
          'HVE는 채팅 옆에 작업 내용을 보여 주는 캔버스 세 가지를 제공합니다. 캔버스 없이도 이 실습을 마칠 수 있습니다.',
          'HVE มีแคนวาสสามแบบที่แสดงงานข้างแชต คุณทำแล็บนี้จนจบได้โดยไม่ต้องใช้แคนวาสเลย'
        ),
        why: T(
          'The word canvas appears in many steps. Knowing now what it is, and that it is optional, keeps it from becoming a blocker.',
          'Bạn sẽ gặp từ “canvas” ở nhiều bước. Hãy tìm hiểu trước canvas là gì để biết rằng bạn vẫn có thể làm tiếp dù không dùng canvas.',
          '여러 단계에서 캔버스라는 말이 나옵니다. 지금 그 의미와 필수가 아니라는 점을 알아 두면 나중에 막히지 않습니다.',
          'คุณจะเห็นคำว่าแคนวาสในหลายขั้นตอน รู้ไว้ตอนนี้ว่าคืออะไรและไม่จำเป็นต้องใช้ จะได้ไม่ติดขัดในภายหลัง'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guides. The three canvases were opened in the Copilot app and their screens were read. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn canvas của HVE và mở cả ba canvas trong ứng dụng Copilot để kiểm tra nội dung hiển thị. Chưa chạy thử CLI và VS Code.',
            'HVE 캔버스 가이드와 대조하고 Copilot 앱에서 캔버스 세 가지를 열어 화면을 확인했습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ตรวจสอบเทียบกับคู่มือแคนวาสของ HVE และเปิดดูหน้าจอแคนวาสทั้งสามในแอป Copilot แล้ว ไม่ได้เปิดใช้ไคลเอนต์ CLI หรือ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'A **canvas** is a panel that opens beside the chat. It shows files that HVE saved, such as a plan or a review, as a page that is easy to read. Some canvases also let you answer questions or leave feedback, and they pass that back to the chat.',
              '**Canvas** là khung mở bên cạnh cửa sổ chat, trình bày các tệp HVE đã lưu như kế hoạch hay kết quả review dưới dạng một trang dễ đọc. Một số canvas còn cho phép bạn trả lời câu hỏi hoặc gửi phản hồi ngay trong khung rồi chuyển nội dung đó về chat.',
              '**캔버스**는 채팅 옆에 열리는 패널입니다. HVE가 저장한 계획이나 검토 결과 등의 파일을 읽기 편한 페이지로 보여 줍니다. 일부 캔버스에서는 질문에 답하거나 피드백을 남길 수도 있으며, 이 내용은 채팅으로 전달됩니다.',
              '**แคนวาส** คือแผงที่เปิดข้างแชต แสดงไฟล์ที่ HVE บันทึกไว้ เช่น แผนหรือผลรีวิว ในรูปแบบหน้าที่อ่านง่าย แคนวาสบางแบบยังให้คุณตอบคำถามหรือแสดงความคิดเห็น แล้วส่งข้อมูลนั้นกลับไปยังแชตด้วย'
            )
          },
          {
            type: 'table',
            head: [T('Canvas', 'Canvas', '캔버스', 'แคนวาส'), T('What it shows', 'Hiển thị gì', '표시 내용', 'สิ่งที่แสดง'), T('How it opens', 'Mở bằng cách nào', '여는 방법', 'วิธีเปิด')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('The session that `{{skill:rpi}} phase=full` is working on, one phase at a time.', 'Tiến độ từng giai đoạn trong phiên đang chạy `{{skill:rpi}} phase=full`.', '`{{skill:rpi}} phase=full`이 진행 중인 세션을 한 단계씩 보여 줍니다.', 'แสดงเซสชันที่ `{{skill:rpi}} phase=full` กำลังทำงานอยู่ทีละขั้นตอน'),
                T('`{{skill:rpi}} phase=full` opens it when your client offers canvases. You can also ask Copilot to open it.', '`{{skill:rpi}} phase=full` mở nó khi client hỗ trợ canvas. Bạn cũng có thể nhờ Copilot mở.', '클라이언트가 캔버스를 지원하면 `{{skill:rpi}} phase=full`이 엽니다. Copilot에게 열어 달라고 요청해도 됩니다.', 'หากไคลเอนต์รองรับแคนวาส `{{skill:rpi}} phase=full` จะเปิดให้ หรือจะขอให้ Copilot เปิดก็ได้')
              ],
              [
                T('Code Review', 'Code Review', 'Code Review', 'Code Review'),
                T('One code review: what changed and why, how well it is covered, and the findings.', 'Một lần code review: điều gì đã thay đổi và vì sao, mức độ bao phủ, và các phát hiện.', '코드 검토 한 건의 변경 사항과 이유, 테스트 범위, 발견 사항을 보여 줍니다.', 'แสดงผลรีวิวโค้ดหนึ่งครั้ง ได้แก่ สิ่งที่เปลี่ยนและเหตุผล ความครอบคลุมของการทดสอบ และข้อค้นพบ'),
                T('`{{skill:code-review}}` opens it when your client offers canvases.', '`{{skill:code-review}}` mở nó khi client hỗ trợ canvas.', '클라이언트가 캔버스를 지원하면 `{{skill:code-review}}`가 엽니다.', 'หากไคลเอนต์รองรับแคนวาส `{{skill:code-review}}` จะเปิดให้')
              ],
              [
                T('Session Log', 'Session Log', 'Session Log', 'Session Log'),
                T('How Copilot used a session: prompts, tool calls, subagents, and context use.', 'Hoạt động của Copilot trong phiên: prompt, các lần gọi công cụ, subagent và lượng ngữ cảnh đã dùng.', 'Copilot이 세션에서 사용한 프롬프트, 도구 호출, 하위 에이전트, 컨텍스트 사용량을 보여 줍니다.', 'แสดงว่า Copilot ใช้เซสชันอย่างไร ทั้งพรอมต์ การเรียกเครื่องมือ เอเจนต์ย่อย และการใช้บริบท'),
                T('Ask Copilot to open it, or choose it from your client\'s canvas list.', 'Nhờ Copilot mở nó, hoặc chọn từ danh sách canvas của client.', 'Copilot에게 열어 달라고 요청하거나 클라이언트의 캔버스 목록에서 선택하세요.', 'ขอให้ Copilot เปิด หรือเลือกจากรายการแคนวาสของไคลเอนต์')
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('RPI Workflow, any phase', 'RPI Workflow, bất kỳ giai đoạn nào', 'RPI Workflow, 모든 단계', 'RPI Workflow ในขั้นตอนใดก็ได้'),
            role: T(
              'It shows what a canvas looks like, using the RPI Workflow canvas as the example. The other two canvases come in later modules.',
              'Hình minh họa giao diện canvas qua ví dụ RPI Workflow. Bạn sẽ làm quen với hai canvas còn lại ở các module sau.',
              'RPI Workflow 캔버스를 예로 들어 캔버스가 어떻게 생겼는지 보여 줍니다. 나머지 두 캔버스는 뒤쪽 모듈에서 다룹니다.',
              'ภาพนี้ใช้แคนวาส RPI Workflow เป็นตัวอย่างให้เห็นหน้าตาของแคนวาส ส่วนอีกสองแบบจะได้เรียนในโมดูลถัด ๆ ไป'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Match each number in the picture to its label in the list.', 'Ghép từng số trong hình với nhãn của nó trong danh sách.', '그림 속 번호를 목록에 있는 해당 이름과 연결하세요.', 'จับคู่ตัวเลขแต่ละตัวในภาพกับชื่อในรายการ'),
              T('Decide which of the three canvases you would open first for your own work.', 'Quyết định bạn sẽ mở canvas nào trong ba canvas trước tiên cho công việc của mình.', '본인의 작업이라면 세 캔버스 중 무엇을 먼저 열지 생각해 보세요.', 'ลองเลือกว่าถ้าเป็นงานของคุณเอง จะเปิดแคนวาสใดในสามแบบก่อน')
            ],
            fallback: T(
              'Every step of this lab works in plain chat. A canvas only shows the same saved files in a friendlier layout.',
              'Mọi bước của bài lab này đều chạy được trong chat thông thường. Canvas chỉ hiển thị cùng các tệp đã lưu đó theo bố cục dễ nhìn hơn.',
              '이 실습은 모든 단계를 일반 채팅으로 진행할 수 있습니다. 캔버스는 같은 저장 파일을 좀 더 보기 좋게 보여 줄 뿐입니다.',
              'ทุกขั้นตอนในแล็บนี้ทำได้ในแชตปกติ แคนวาสเพียงแสดงไฟล์เดิมที่บันทึกไว้ในรูปแบบที่อ่านง่ายขึ้น'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Optional, and a preview', 'Tùy chọn, và là bản preview', '선택 사항인 미리 보기 기능', 'ฟีเจอร์รุ่นทดลองที่เลือกใช้ได้'),
            text: {
              en: HVE.refs.canvasHosts.preview.en + ' ' + HVE.refs.canvasHosts.shippedBy.en,
              vi: HVE.refs.canvasHosts.preview.vi + ' ' + HVE.refs.canvasHosts.shippedBy.vi,
              ko: HVE.refs.canvasHosts.preview.ko + ' ' + HVE.refs.canvasHosts.shippedBy.ko,
              th: HVE.refs.canvasHosts.preview.th + ' ' + HVE.refs.canvasHosts.shippedBy.th
            }
          },
          {
            type: 'text',
            text: T(
              'You will try the RPI Workflow canvas safely in an optional step of the [install module](#install-canvas-check), and use it for real in [module 8](#full-canvas-enable).',
              'Bạn có thể thử canvas RPI Workflow một cách an toàn ở bước tùy chọn trong [module cài đặt](#install-canvas-check), rồi áp dụng vào bài thực hành ở [module 8](#full-canvas-enable).',
              '[설치 모듈](#install-canvas-check)의 선택 단계에서 RPI Workflow 캔버스를 안전하게 체험하고 [모듈 8](#full-canvas-enable)에서 실제 작업에 사용합니다.',
              'คุณจะได้ลองใช้แคนวาส RPI Workflow อย่างปลอดภัยในขั้นตอนเสริมของ[โมดูลการติดตั้ง](#install-canvas-check) แล้วใช้กับงานจริงใน[โมดูล 8](#full-canvas-enable)'
            )
          },
          {
            type: 'check',
            id: 'start-canvases-named',
            kind: 'verify',
            label: T(
              'I can name the three canvases (RPI Workflow, Code Review, and Session Log) and say that they are optional.',
              'Tôi có thể nêu tên ba canvas (RPI Workflow, Code Review và Session Log) và nói rằng chúng không bắt buộc.',
              '캔버스 세 가지(RPI Workflow, Code Review, Session Log)의 이름을 말하고 필수가 아님을 설명할 수 있습니다.',
              'ฉันบอกชื่อแคนวาสทั้งสามแบบ (RPI Workflow, Code Review และ Session Log) และอธิบายได้ว่าไม่จำเป็นต้องใช้'
            )
          }
        ]
      },
      {
        id: 'start-vocabulary',
        title: T('Six words you will see a lot', 'Sáu từ bạn sẽ gặp thường xuyên', '자주 보게 될 용어 여섯 가지', 'หกคำที่คุณจะเจอบ่อย'),
        why: T(
          'These words appear in every client, so a quick map now saves you from guessing later.',
          'Bạn sẽ gặp các thuật ngữ này trong mọi client. Tìm hiểu sơ qua ngay bây giờ để sau này không phải đoán nghĩa.',
          '모든 클라이언트에 나오는 용어입니다. 지금 간단히 익혀 두면 나중에 의미를 추측할 필요가 없습니다.',
          'คำเหล่านี้พบได้ในทุกไคลเอนต์ ทำความรู้จักไว้สักนิดจะได้ไม่ต้องเดาความหมายทีหลัง'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the install guide: plugin, marketplace, the Copilot harness and the `.copilot-tracking/` folder. The canvas preview status is in the canvas guide. No client was run.',
            'Đối chiếu với hướng dẫn cài đặt: plugin, marketplace, harness Copilot và thư mục `.copilot-tracking/`. Trạng thái preview của canvas nằm trong hướng dẫn canvas. Chưa chạy client nào.',
            '설치 가이드에서 플러그인, 마켓플레이스, Copilot 하네스, `.copilot-tracking/` 폴더를 확인했습니다. 캔버스가 미리 보기 기능이라는 점은 캔버스 가이드에 명시되어 있습니다. 클라이언트는 실행하지 않았습니다.',
            'ตรวจสอบเรื่องปลั๊กอิน มาร์เก็ตเพลส ฮาร์เนส Copilot และโฟลเดอร์ `.copilot-tracking/` เทียบกับคู่มือติดตั้งแล้ว คู่มือแคนวาสระบุว่าแคนวาสเป็นฟีเจอร์รุ่นทดลอง ไม่ได้เปิดใช้ไคลเอนต์ใด'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            head: [T('Word', 'Từ', '용어', 'คำศัพท์'), T('Meaning', 'Ý nghĩa', '뜻', 'ความหมาย')],
            rows: [
              [T('Plugin', 'Plugin', '플러그인', 'ปลั๊กอิน'), T('A bundle you install. `hve-core` is the all-in-one plugin.', 'Một bundle gồm các tính năng bạn có thể cài đặt cùng lúc. `hve-core` là plugin trọn bộ.', '한 번에 설치하는 기능 모음입니다. `hve-core`는 모든 기능을 담은 통합 플러그인입니다.', 'ชุดความสามารถที่ติดตั้งได้ในครั้งเดียว `hve-core` คือปลั๊กอินที่รวมทุกอย่างไว้ด้วยกัน')],
              [T('Skill', 'Skill', '스킬', 'สกิล'), T('One capability inside a plugin, called with a slash command such as `{{skill:rpi}}`.', 'Một chức năng trong plugin, được gọi bằng lệnh slash như `{{skill:rpi}}`.', '플러그인에 포함된 개별 기능으로, `{{skill:rpi}}` 같은 슬래시 명령으로 호출합니다.', 'ความสามารถหนึ่งในปลั๊กอินที่เรียกใช้ด้วยคำสั่งสแลช เช่น `{{skill:rpi}}`')],
              [T('Marketplace', 'Marketplace', '마켓플레이스', 'มาร์เก็ตเพลส'), T('A catalog of plugins. You add the HVE Core one from the `microsoft/hve-core` repository, and it is named `hve-core`.', 'Một danh mục các plugin. Bạn thêm marketplace của HVE Core từ repository `microsoft/hve-core`, và nó có tên `hve-core`.', '플러그인 카탈로그입니다. `microsoft/hve-core` 리포지토리에서 추가하는 HVE Core 마켓플레이스의 이름은 `hve-core`입니다.', 'แค็ตตาล็อกปลั๊กอิน คุณเพิ่มมาร์เก็ตเพลสของ HVE Core จากที่เก็บ `microsoft/hve-core` โดยมาร์เก็ตเพลสนี้มีชื่อว่า `hve-core`')],
              [T('Harness', 'Harness', '하네스', 'ฮาร์เนส'), T('The agent runtime behind a chat session. HVE Core needs the **Copilot** harness.', 'Môi trường chạy agent phía sau một phiên chat. HVE Core cần harness **Copilot**.', '채팅 세션의 기반이 되는 에이전트 실행 환경입니다. HVE Core에는 **Copilot** 하네스가 필요합니다.', 'สภาพแวดล้อมที่รันเอเจนต์เบื้องหลังเซสชันแชต HVE Core ต้องใช้ฮาร์เนส **Copilot**')],
              [T('Canvas', 'Canvas', '캔버스', 'แคนวาส'), T('A panel beside the chat that shows a plan or review. A preview feature in some clients.', 'Một khung bên cạnh chat để hiển thị kế hoạch hoặc kết quả review. Là tính năng preview ở một số client.', '채팅 옆에서 계획이나 검토 결과를 보여 주는 패널입니다. 일부 클라이언트에서 미리 보기 기능으로 제공합니다.', 'แผงข้างแชตที่แสดงแผนหรือผลรีวิว มีให้ทดลองใช้ในไคลเอนต์บางตัว')],
              [T('`.copilot-tracking/`', '`.copilot-tracking/`', '`.copilot-tracking/`', '`.copilot-tracking/`'), T('The folder where HVE saves plans, change logs, and reviews inside your project.', 'Thư mục nơi HVE lưu kế hoạch, nhật ký thay đổi và kết quả review trong dự án của bạn.', 'HVE가 계획, 변경 로그, 검토 결과를 저장하는 프로젝트 내 폴더입니다.', 'โฟลเดอร์ในโปรเจกต์ที่ HVE ใช้เก็บแผน บันทึกการเปลี่ยนแปลง และผลรีวิว')]
            ]
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: T(
              'This folder grows as you work through the modules: `plans/` comes first, then `changes/` and `reviews/` in later modules. You will keep it out of Git.',
              'Khi bạn làm bài, thư mục này sẽ có thêm các thư mục con: đầu tiên là `plans/`, sau đó là `changes/` và `reviews/` ở các module sau. Bạn sẽ thiết lập để Git không theo dõi thư mục này.',
              '모듈을 진행하면서 이 폴더에 `plans/`가 먼저 생기고, 뒤쪽 모듈에서 `changes/`와 `reviews/`가 추가됩니다. 이 폴더는 Git 추적 대상에서 제외합니다.',
              'โฟลเดอร์นี้จะมีข้อมูลเพิ่มขึ้นตามโมดูลที่ทำ เริ่มจาก `plans/` แล้วจึงมี `changes/` และ `reviews/` ในโมดูลต่อ ๆ ไป คุณจะตั้งค่าไม่ให้ Git ติดตามโฟลเดอร์นี้'
            )
          },
          {
            type: 'check',
            id: 'start-vocabulary-tracking',
            kind: 'verify',
            label: T(
              'I know plans, change logs, and reviews are saved in `.copilot-tracking/`.',
              'Tôi biết kế hoạch, nhật ký thay đổi và kết quả review được lưu trong `.copilot-tracking/`.',
              '계획, 변경 로그, 검토 결과가 `.copilot-tracking/`에 저장된다는 것을 압니다.',
              'ฉันรู้ว่าแผน บันทึกการเปลี่ยนแปลง และผลรีวิวถูกเก็บไว้ใน `.copilot-tracking/`'
            )
          }
        ]
      },
      {
        id: 'start-roadmap',
        title: T('Your roadmap from zero to hero', 'Lộ trình từ cơ bản đến nâng cao', '기초부터 심화까지의 학습 과정', 'เส้นทางการเรียนรู้จากพื้นฐานสู่ขั้นสูง'),
        summary: T(
          'Use Contoso Workshop Assistant to practice each phase. The partner workshop has its own checklist and needs no previous steps.',
          'Thực hành từng giai đoạn với Contoso Workshop Assistant. Workshop đối tác có danh sách kiểm tra riêng và bạn có thể bắt đầu ngay mà không cần làm các bước trước đó.',
          'Contoso Workshop Assistant로 각 단계를 연습하세요. 파트너 워크숍은 체크리스트가 별도이며 앞 단계를 마치지 않아도 시작할 수 있습니다.',
          'ฝึกแต่ละขั้นตอนด้วย Contoso Workshop Assistant ส่วนเวิร์กช็อปสำหรับพันธมิตรมีเช็กลิสต์แยกและเริ่มได้เลยโดยไม่ต้องทำขั้นตอนก่อนหน้า'
        ),
        why: T(
          'Seeing the whole path first makes it easier to pace yourself.',
          'Xem trước toàn bộ lộ trình giúp bạn chủ động phân bổ thời gian.',
          '전체 과정을 먼저 살펴보면 학습 속도를 조절하기 쉽습니다.',
          'การเห็นเส้นทางทั้งหมดก่อนช่วยให้คุณจัดจังหวะการเรียนได้ง่ายขึ้น'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The HVE guide describes the RPI Workflow canvas as a preview. The module order and progress rules are specific to this workshop.',
            'Hướng dẫn HVE mô tả canvas RPI Workflow là tính năng preview. Thứ tự module và cách tính tiến độ là quy ước của workshop này.',
            'HVE 가이드에서는 RPI Workflow 캔버스를 미리 보기 기능으로 소개합니다. 모듈 순서와 진행 기준은 이 워크숍에만 적용됩니다.',
            'คู่มือ HVE ระบุว่าแคนวาส RPI Workflow เป็นฟีเจอร์รุ่นทดลอง ลำดับโมดูลและเกณฑ์ความคืบหน้าเป็นของเวิร์กช็อปนี้โดยเฉพาะ'
          ),
          source: 'urlCanvas',
          verified: HVE.refs.items.urlCanvas.verified
        },
        blocks: [
          {
            type: 'table',
            head: [T('Path', 'Lộ trình', '과정', 'เส้นทาง'), T('Modules', 'Module', '모듈', 'โมดูล'), T('You will', 'Bạn sẽ', '학습 내용', 'สิ่งที่คุณจะทำ')],
            rows: [
              [
                T('Core path', 'Lộ trình cốt lõi', '기본 과정', 'เส้นทางพื้นฐาน'),
                T('[M1 Prerequisites](#prereqs), [M2 Install](#install), [M3 First {{skill:rpi}}](#first-rpi)', '[M1 Chuẩn bị](#prereqs), [M2 Cài đặt](#install), [M3 {{skill:rpi}} đầu tiên](#first-rpi)', '[M1 사전 준비](#prereqs), [M2 설치](#install), [M3 첫 {{skill:rpi}} 실행](#first-rpi)', '[M1 เตรียมความพร้อม](#prereqs), [M2 ติดตั้ง](#install), [M3 ใช้ {{skill:rpi}} ครั้งแรก](#first-rpi)'),
                T('Set up your client, install HVE Core, and prove `{{skill:rpi}}` answers.', 'Chuẩn bị client, cài HVE Core và kiểm tra xem `{{skill:rpi}}` có phản hồi không.', '클라이언트를 설정하고 HVE Core를 설치한 뒤 `{{skill:rpi}}`가 응답하는지 확인합니다.', 'ตั้งค่าไคลเอนต์ ติดตั้ง HVE Core แล้วตรวจสอบว่า `{{skill:rpi}}` ตอบกลับ')
              ],
              [
                T('Core path', 'Lộ trình cốt lõi', '기본 과정', 'เส้นทางพื้นฐาน'),
                T('[M4 Frame](#frame), [M5 Plan](#plan), [M6 Implement](#implement), [M7 Review](#review)', '[M4 Làm rõ](#frame), [M5 Lập kế hoạch](#plan), [M6 Triển khai](#implement), [M7 Review](#review)', '[M4 범위 설정](#frame), [M5 계획](#plan), [M6 구현](#implement), [M7 검토](#review)', '[M4 กำหนดกรอบ](#frame), [M5 วางแผน](#plan), [M6 ลงมือทำ](#implement), [M7 รีวิว](#review)'),
                T('Run one full pass of Plan, Implement, Review, and Follow-up on Contoso Workshop Assistant.', 'Chạy trọn một vòng Plan, Implement, Review và Follow-up trên Contoso Workshop Assistant.', 'Contoso Workshop Assistant로 Plan, Implement, Review, Follow-up을 한 차례 모두 진행합니다.', 'ทำ Plan, Implement, Review และ Follow-up ให้ครบหนึ่งรอบกับ Contoso Workshop Assistant')
              ],
              [
                T('Hero path', 'Lộ trình nâng cao', '심화 과정', 'เส้นทางขั้นสูง'),
                T('[M8 Full workflow](#full), [M9 Skills tour](#skills), [M10 Team](#team)', '[M8 Workflow đầy đủ](#full), [M9 Khám phá các skill](#skills), [M10 Nhóm](#team)', '[M8 전체 워크플로](#full), [M9 스킬 둘러보기](#skills), [M10 팀](#team)', '[M8 เวิร์กโฟลว์เต็มรูปแบบ](#full), [M9 สำรวจสกิล](#skills), [M10 ทีม](#team)'),
                T('Use the resumable full workflow, the specialist skills, and share a setup with your team.', 'Dùng workflow đầy đủ có thể tạm dừng rồi làm tiếp, thử các skill chuyên biệt và chia sẻ cấu hình với nhóm.', '중단했다 이어갈 수 있는 전체 워크플로와 전문 스킬을 사용하고 팀과 설정을 공유합니다.', 'ใช้เวิร์กโฟลว์เต็มรูปแบบที่กลับมาทำต่อได้ ใช้สกิลเฉพาะทาง และแชร์การตั้งค่ากับทีม')
              ],
              [
                T('Optional guides', 'Hướng dẫn tùy chọn', '선택 가이드', 'คู่มือเสริม'),
                T('[M11 Canvases](#canvases), [M12 Roles](#roles)', '[M11 Canvas](#canvases), [M12 Vai trò](#roles)', '[M11 캔버스](#canvases), [M12 역할](#roles)', '[M11 แคนวาส](#canvases), [M12 บทบาท](#roles)'),
                T('Look up a canvas control or a role’s responsibilities.', 'Tra cứu nút điều khiển trên canvas hoặc trách nhiệm của một vai trò.', '캔버스 조작 방법이나 역할별 책임을 찾아봅니다.', 'ค้นหาวิธีใช้ตัวควบคุมแคนวาสหรือหน้าที่ของแต่ละบทบาท')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'Short on time? Stop after M7 with a reviewed prototype. For the full checklist, finish the required steps through M10. Select the percentage in the header to see [progress](#progress) by path.',
              'Nếu không có nhiều thời gian, bạn có thể dừng sau M7 với một prototype đã được review. Để hoàn tất danh sách kiểm tra, hãy làm đủ các bước bắt buộc đến hết M10. Nhấn vào tỷ lệ phần trăm ở đầu trang để xem [tiến độ](#progress) theo từng lộ trình.',
              '시간이 부족한가요? M7에서 프로토타입 검토까지 마치고 멈추세요. 전체 체크리스트를 완료하려면 M10까지 필수 단계를 마치세요. 상단의 백분율을 선택하면 과정별 [진행 상황](#progress)을 볼 수 있습니다.',
              'เวลาน้อยใช่ไหม จบที่ M7 ก็จะได้ต้นแบบที่ผ่านการรีวิวแล้ว หากต้องการทำเช็กลิสต์ให้ครบ ให้ทำขั้นตอนบังคับจนถึง M10 เลือกเปอร์เซ็นต์ที่ส่วนหัวเพื่อดู[ความคืบหน้า](#progress)แยกตามเส้นทาง'
            )
          },
          {
            type: 'check',
            id: 'start-roadmap-seen',
            kind: 'verify',
            label: T(
              'I can find the Core path (M1–M7), the Hero exercises (M8–M10) and the optional guides (M11–M12).',
              'Tôi tìm được lộ trình cốt lõi (M1–M7), bài nâng cao (M8–M10) và hướng dẫn tùy chọn (M11–M12).',
              '기본 과정(M1–M7), 심화 실습(M8–M10), 선택 가이드(M11–M12)를 찾을 수 있습니다.',
              'ฉันหาเส้นทางพื้นฐาน (M1–M7) แบบฝึกหัดขั้นสูง (M8–M10) และคู่มือเสริม (M11–M12) ได้'
            )
          }
        ]
      },
      {
        id: 'start-find-role',
        optional: true,
        title: T('Optional: find your role in an HVE project', 'Tùy chọn: tìm vai trò của bạn trong một dự án HVE', '선택 사항: HVE 프로젝트에서 내 역할 찾기', 'ทางเลือก: ค้นหาบทบาทของคุณในโปรเจกต์ HVE'),
        summary: T(
          'HVE describes nine roles. Each has a card with what the role is, how it sees the project, and what it owns.',
          'HVE mô tả chín vai trò. Trên mỗi thẻ, bạn sẽ thấy phần giới thiệu vai trò, góc nhìn của người đảm nhận vai trò đó về dự án và phạm vi trách nhiệm của họ.',
          'HVE에서는 아홉 가지 역할을 소개합니다. 각 역할의 카드에는 역할 설명, 프로젝트를 바라보는 관점, 책임 범위가 담겨 있습니다.',
          'HVE อธิบายบทบาทไว้เก้าบทบาท แต่ละบทบาทมีการ์ดที่บอกว่าคืออะไร มองโปรเจกต์อย่างไร และรับผิดชอบอะไร'
        ),
        why: T(
          'Partners join a project in different roles. Reading your own card first shows which skills and stages matter to you.',
          'Đối tác có thể tham gia dự án với nhiều vai trò khác nhau. Đọc thẻ tương ứng với vai trò của bạn trước để biết nên tập trung vào những skill và giai đoạn nào.',
          '파트너는 다양한 역할로 프로젝트에 참여합니다. 내 역할 카드를 먼저 읽으면 어떤 스킬과 단계가 중요한지 알 수 있습니다.',
          'พันธมิตรเข้าร่วมโปรเจกต์ในบทบาทที่ต่างกัน ลองอ่านการ์ดของคุณก่อนเพื่อดูว่าสกิลและขั้นตอนไหนสำคัญกับคุณ'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The role list follows the HVE roles index page. The cards in the roles module are this lab\'s own summaries of the role guides; the UX Designer and Business Program Manager cards are alpha.',
            'Danh sách vai trò theo trang chỉ mục vai trò của HVE. Các thẻ trong module vai trò là bản tóm tắt riêng của bài lab từ các hướng dẫn vai trò; thẻ UX Designer và Business Program Manager ở mức alpha.',
            '역할 목록은 HVE 역할 색인 페이지를 따릅니다. 역할 모듈의 카드는 이 실습을 위해 역할 가이드를 요약한 것이며 UX Designer와 Business Program Manager 카드는 알파 버전입니다.',
            'รายชื่อบทบาทอิงตามหน้าดัชนีบทบาทของ HVE การ์ดในโมดูลบทบาทเป็นบทสรุปคู่มือแต่ละบทบาทที่จัดทำขึ้นสำหรับแล็บนี้ โดยการ์ด UX Designer และ Business Program Manager ยังเป็นรุ่นอัลฟา'
          ),
          source: 'urlRolesIndex',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Open [Role guides](#roles-overview) and find yourself in the table. Then read your card: **Role**, **View of the role**, and **Responsibilities**. The module is optional and read-only.',
              'Mở [Hướng dẫn theo vai trò](#roles-overview) và tìm vai trò của bạn trong bảng. Sau đó, đọc ba mục trên thẻ tương ứng: **' + ui.roleSectionRole.vi + '**, **' + ui.roleSectionView.vi + '** và **' + ui.roleSectionResp.vi + '**. Module này không bắt buộc và chỉ dành để đọc.',
              '[역할 가이드](#roles-overview)를 열고 표에서 내 역할을 찾으세요. 그런 다음 카드에서 **' + ui.roleSectionRole.ko + '**, **' + ui.roleSectionView.ko + '**, **' + ui.roleSectionResp.ko + '** 항목을 읽어 보세요. 이 모듈은 읽기 전용이며 선택 사항입니다.',
              'เปิด[คู่มือบทบาท](#roles-overview) แล้วหาบทบาทของคุณในตาราง จากนั้นอ่าน **' + ui.roleSectionRole.th + '**, **' + ui.roleSectionView.th + '** และ **' + ui.roleSectionResp.th + '** ในการ์ดของคุณ โมดูลนี้เป็นส่วนเสริมสำหรับอ่านเท่านั้น'
            )
          },
          {
            type: 'check',
            id: 'start-find-role-opened',
            kind: 'verify',
            label: T(
              'I know where the role cards are and which one is mine.',
              'Tôi biết các thẻ vai trò nằm ở đâu và thẻ nào là của tôi.',
              '역할 카드의 위치와 내 역할에 해당하는 카드를 압니다.',
              'ฉันรู้ว่าการ์ดบทบาทอยู่ที่ไหนและใบไหนคือบทบาทของฉัน'
            )
          }
        ]
      },
      {
        id: 'start-safety',
        title: T('Before you start: stay safe', 'Trước khi bắt đầu: làm việc an toàn', '시작 전: 안전한 실습을 위한 주의 사항', 'ก่อนเริ่ม: ทำแล็บอย่างปลอดภัย'),
        why: T(
          'Copilot can run commands and edit files for you, so a few habits protect your machine and your real projects.',
          'Copilot có thể chạy lệnh và sửa tệp thay bạn, nên vài thói quen sau sẽ bảo vệ máy và các dự án thật của bạn.',
          'Copilot은 대신 명령을 실행하고 파일을 수정할 수 있습니다. 몇 가지 습관으로 컴퓨터와 실제 프로젝트를 보호하세요.',
          'Copilot รันคำสั่งและแก้ไขไฟล์ให้คุณได้ จึงควรทำตามแนวทางง่าย ๆ ต่อไปนี้เป็นประจำเพื่อปกป้องเครื่องและโปรเจกต์จริงของคุณ'
        ),
        blocks: [
          {
            type: 'list',
            items: [
              T(
                'Work in a **disposable practice folder** (you create `contoso-assistant` in module 3), never in a real project.',
                'Chỉ làm bài trong **thư mục thực hành có thể xóa sau khi dùng** (bạn sẽ tạo `contoso-assistant` ở module 3). Tuyệt đối không dùng dự án thật.',
                '실제 프로젝트가 아닌 **쓰고 버려도 되는 연습용 폴더**에서 작업하세요. 모듈 3에서 `contoso-assistant`를 만듭니다.',
                'ทำงานใน**โฟลเดอร์ฝึกที่ลบทิ้งได้**เท่านั้น (คุณจะสร้าง `contoso-assistant` ในโมดูล 3) ห้ามใช้โปรเจกต์จริง'
              ),
              T(
                'Copilot may ask permission to run a command or edit a file. **Read each approval prompt before you accept it.** The practice folder is the right place to say yes.',
                'Copilot có thể xin phép chạy lệnh hoặc sửa tệp. **Hãy đọc kỹ từng yêu cầu trước khi phê duyệt.** Chỉ đồng ý khi đang làm việc trong thư mục thực hành.',
                'Copilot이 명령 실행이나 파일 수정 권한을 요청할 수 있습니다. **승인하기 전에 매번 요청 내용을 읽으세요.** 연습용 폴더에서만 승인하세요.',
                'Copilot อาจขอสิทธิ์รันคำสั่งหรือแก้ไขไฟล์ **อ่านข้อความขออนุมัติทุกครั้งก่อนยอมรับ** ควรอนุมัติเมื่อทำงานในโฟลเดอร์ฝึก'
              ),
              T(
                'Never paste passwords, tokens, or customer data into a prompt.',
                'Không bao giờ dán mật khẩu, token hay dữ liệu khách hàng vào prompt.',
                '프롬프트에 암호, 토큰, 고객 데이터를 절대 붙여 넣지 마세요.',
                'อย่าวางรหัสผ่าน โทเคน หรือข้อมูลลูกค้าลงในพรอมต์เด็ดขาด'
              ),
              T(
                'Copilot usage limits apply to your plan. If you hit a limit, tell your facilitator and use **Skip this step** where it makes sense.',
                'Mỗi gói Copilot có giới hạn sử dụng riêng. Nếu đạt giới hạn, hãy báo cho người hướng dẫn và dùng **Bỏ qua bước này** khi phù hợp.',
                '요금제에 따라 Copilot 사용 한도가 적용됩니다. 한도에 도달하면 진행자에게 알리고 필요한 경우 **' + ui.skipStep.ko + '** 버튼을 누르세요.',
                'การใช้ Copilot มีขีดจำกัดตามแผนของคุณ หากใช้ถึงขีดจำกัด ให้แจ้งผู้ดำเนินกิจกรรมและใช้ **' + ui.skipStep.th + '** เมื่อเหมาะสม'
              ),
              T(
                'AI output is a draft. You stay responsible for what you accept, run, and commit.',
                'Kết quả của AI chỉ là bản nháp. Bạn vẫn chịu trách nhiệm về những gì bạn chấp nhận, chạy và commit.',
                'AI의 결과물은 초안입니다. 무엇을 수락하고 실행하고 커밋할지는 본인 책임입니다.',
                'ผลลัพธ์จาก AI เป็นเพียงฉบับร่าง คุณยังคงรับผิดชอบสิ่งที่ยอมรับ รัน และคอมมิต'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'HVE Core changes quickly, and client screens change too. This lab was checked against the HVE Core documentation. If something on your screen looks different, trust your screen and the HVE docs, and ask your facilitator.',
              'HVE Core thay đổi nhanh, giao diện các client cũng vậy. Bài lab này đã được đối chiếu với tài liệu HVE Core. Nếu giao diện khác với mô tả, hãy làm theo hướng dẫn trên màn hình và trong tài liệu HVE, rồi hỏi người hướng dẫn.',
              'HVE Core는 빠르게 바뀌며 클라이언트 화면도 달라집니다. 이 실습은 HVE Core 문서를 기준으로 확인했습니다. 화면이 다르다면 실제 화면과 HVE 문서를 기준으로 진행하고 진행자에게 문의하세요.',
              'HVE Core เปลี่ยนแปลงเร็ว หน้าจอไคลเอนต์ก็เช่นกัน เราตรวจสอบแล็บนี้เทียบกับเอกสาร HVE Core แล้ว หากหน้าจอของคุณต่างออกไป ให้ยึดหน้าจอที่เห็นกับเอกสาร HVE และสอบถามผู้ดำเนินกิจกรรม'
            )
          },
          {
            type: 'check',
            id: 'start-safety-folder',
            kind: 'requirement',
            label: T('I will work in a practice folder, not a real project.', 'Tôi sẽ làm việc trong thư mục thực hành, không phải dự án thật.', '실제 프로젝트가 아닌 연습용 폴더에서 작업하겠습니다.', 'ฉันจะทำงานในโฟลเดอร์ฝึก ไม่ใช่โปรเจกต์จริง')
          },
          {
            type: 'check',
            id: 'start-safety-approvals',
            kind: 'requirement',
            label: T('I will read each approval prompt before I accept it.', 'Tôi sẽ đọc từng yêu cầu phê duyệt trước khi đồng ý.', '승인하기 전에 매번 요청 내용을 읽겠습니다.', 'ฉันจะอ่านข้อความขออนุมัติทุกครั้งก่อนยอมรับ')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
