/* M1 "Prerequisites": accounts, Git, Git identity, a browser, and the learner's client signed in. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;

  var HELLO = T(
    'Reply with one short sentence so I know you can read this message.',
    'Hãy trả lời bằng một câu ngắn để tôi biết bạn đọc được tin nhắn này.',
    '이 메시지를 읽을 수 있는지 확인할 수 있도록 짧은 한 문장으로 답해 줘.',
    'ช่วยตอบสั้น ๆ หนึ่งประโยคเพื่อให้ฉันรู้ว่าคุณอ่านข้อความนี้ได้'
  );

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'prereqs',
    group: 'core',
    title: T('Prerequisites', 'Chuẩn bị', '사전 준비', 'เตรียมความพร้อม'),
    summary: T(
      'Get your accounts, Git, and your client ready and signed in, so nothing blocks you later.',
      'Chuẩn bị tài khoản, cài đặt Git và đăng nhập vào client để tránh gặp trở ngại khi thực hành.',
      '나중에 막히지 않도록 계정, Git, 클라이언트를 준비하고 로그인을 마치세요.',
      'เตรียมบัญชีให้พร้อม ตั้งค่า Git และลงชื่อเข้าใช้ไคลเอนต์ให้เรียบร้อย จะได้ไม่ติดขัดในขั้นตอนต่อไป'
    ),
    goal: T(
      'Get a Copilot-enabled GitHub account, Git with an identity, and one signed-in client that answers a chat message.',
      'Dùng tài khoản GitHub có quyền dùng Copilot, thiết lập tên và email trong Git, đăng nhập vào một client rồi kiểm tra phản hồi trong chat.',
      'Copilot을 사용할 수 있는 GitHub 계정과 사용자 정보를 설정한 Git을 준비하고, 클라이언트 하나에 로그인해 채팅 응답을 확인합니다.',
      'เตรียมบัญชี GitHub ที่ใช้ Copilot ได้ ตั้งชื่อและอีเมลใน Git แล้วลงชื่อเข้าใช้ไคลเอนต์หนึ่งตัวและทดสอบว่าได้รับคำตอบในแชต'
    ),
    produces: [
      T('A client signed in with your GitHub account', 'Một client đã đăng nhập bằng tài khoản GitHub của bạn', 'GitHub 계정으로 로그인한 클라이언트', 'ไคลเอนต์ที่ลงชื่อเข้าใช้ด้วยบัญชี GitHub ของคุณแล้ว'),
      T('Git installed with your name and email set', 'Git đã được cài đặt và cấu hình tên, email của bạn', '설치 후 이름과 이메일을 설정한 Git', 'ติดตั้ง Git และตั้งชื่อกับอีเมลของคุณแล้ว')
    ],
    needs: [
      T('A GitHub account with a Copilot plan or seat', 'Tài khoản GitHub có gói hoặc suất Copilot', 'Copilot 요금제나 할당된 라이선스가 있는 GitHub 계정', 'บัญชี GitHub ที่มีแผน Copilot หรือได้รับสิทธิ์ใช้งาน'),
      T('The route you chose in module 0', 'Route bạn đã chọn ở module 0', '모듈 0에서 선택한 실습 환경', 'ช่องทางที่เลือกในโมดูล 0')
    ],
    done: [
      T('Your client answered a plain test message', 'Client của bạn đã trả lời một tin nhắn thử đơn giản', '클라이언트에서 간단한 테스트 메시지에 대한 응답을 받았습니다.', 'ไคลเอนต์ตอบข้อความทดสอบง่าย ๆ แล้ว'),
      T('Git shows your name and email', 'Git hiển thị tên và email của bạn', 'Git에 내 이름과 이메일이 표시됩니다.', 'Git แสดงชื่อและอีเมลของคุณ')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Most blockers are account or policy problems, not technical ones: no Copilot seat, the Copilot CLI policy disabled by an organization owner, or usage limits. Surface them now.',
          'Phần lớn trở ngại liên quan đến tài khoản hoặc chính sách chứ không phải kỹ thuật. Hãy kiểm tra ngay xem có ai chưa được cấp quyền dùng Copilot, bị chủ sở hữu tổ chức tắt quyền dùng Copilot CLI hoặc đã đạt giới hạn sử dụng không.',
          '대부분은 기술적인 문제보다 계정이나 정책 때문에 실습이 막힙니다. Copilot 라이선스를 받지 못한 분이 있는지, 조직 소유자가 Copilot CLI 정책을 껐는지, 사용 한도에 도달한 분이 있는지 지금 확인하세요.',
          'อุปสรรคส่วนใหญ่มาจากบัญชีหรือนโยบาย ไม่ใช่ปัญหาทางเทคนิค เช่น ไม่ได้รับสิทธิ์ใช้ Copilot เจ้าขององค์กรปิดนโยบาย Copilot CLI หรือใช้ถึงขีดจำกัด ให้ตรวจสอบตั้งแต่ตอนนี้'
        ),
        T(
          'Git identity is the classic late failure: without user.name and user.email the first commit in module 6 fails with "Author identity unknown". Check it here.',
          'Nhiều người chỉ phát hiện ra mình chưa cấu hình thông tin người dùng Git khi commit lần đầu ở module 6. Nếu thiếu user.name và user.email, Git sẽ báo lỗi "Author identity unknown". Hãy kiểm tra ngay ở bước này.',
          '나중에 흔히 문제가 되는 것이 Git 사용자 정보입니다. user.name과 user.email이 없으면 모듈 6의 첫 커밋이 "Author identity unknown" 오류로 실패합니다. 여기서 확인하세요.',
          'หลายคนเพิ่งรู้ว่าลืมตั้งค่าข้อมูลผู้ใช้ Git ตอนคอมมิตครั้งแรกในโมดูล 6 หากไม่มี user.name และ user.email จะคอมมิตไม่ได้และจะเห็นข้อความ "Author identity unknown" ให้ตรวจสอบตั้งแต่ตอนนี้'
        ),
        T(
          'Pair learners who finish early with a neighbor who is stuck. Use Skip this step only for things an organization blocks.',
          'Nhờ học viên làm xong sớm hỗ trợ bạn bên cạnh nếu bạn đó đang gặp khó khăn. Chỉ dùng nút ' + HVE.ui.skipStep.vi + ' khi chính sách của tổ chức không cho phép thực hiện bước đó.',
          '일찍 끝낸 참가자는 옆에서 어려움을 겪는 참가자와 짝을 지어 주세요. 조직에서 차단한 경우에만 ' + HVE.ui.skipStep.ko + ' 버튼을 사용하세요.',
          'จับคู่คนที่ทำเสร็จเร็วกับคนข้าง ๆ ที่ยังติดปัญหา ใช้ ' + HVE.ui.skipStep.th + ' เฉพาะเมื่อองค์กรปิดกั้นเท่านั้น'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who cannot send a chat message in their client?" Note the names and fix them before module 2.',
          'Điểm kiểm tra: hỏi cả lớp “Ai chưa gửi được tin nhắn trong client của mình?” Ghi lại tên những người gặp khó khăn và giúp họ khắc phục trước khi vào module 2.',
          '중간 점검: “클라이언트에서 채팅 메시지를 보낼 수 없는 분 계신가요?”라고 물어보세요. 이름을 적어 두고 모듈 2 전에 문제를 해결하세요.',
          'จุดตรวจสอบ: ถามทุกคนว่า “ใครส่งข้อความแชตในไคลเอนต์ไม่ได้บ้าง” จดชื่อไว้แล้วช่วยแก้ปัญหาก่อนเริ่มโมดูล 2'
        ),
        T(
          'Checkpoint: ask the room, "Whose Copilot access comes from an organization?" Those learners are the most likely to hit a policy block.',
          'Điểm kiểm tra: hỏi cả lớp “Ai được tổ chức cấp quyền dùng Copilot?” Đây là nhóm dễ gặp hạn chế do chính sách của tổ chức nhất.',
          '중간 점검: “조직에서 Copilot 사용 권한을 받은 분 계신가요?”라고 물어보세요. 이분들이 정책 제한에 걸릴 가능성이 가장 높습니다.',
          'จุดตรวจสอบ: ถามทุกคนว่า “ใครได้รับสิทธิ์ใช้ Copilot จากองค์กรบ้าง” กลุ่มนี้มีโอกาสติดข้อจำกัดด้านนโยบายมากที่สุด'
        )
      ]
    },
    steps: [
      {
        id: 'prereqs-account',
        title: T('GitHub account with Copilot access', 'Tài khoản GitHub có quyền dùng Copilot', 'Copilot을 사용할 수 있는 GitHub 계정', 'บัญชี GitHub ที่มีสิทธิ์ใช้ Copilot'),
        why: T(
          'Every route signs in with GitHub and needs an active Copilot plan or seat.',
          'Dù chọn route nào, bạn cũng cần đăng nhập bằng GitHub và có gói Copilot còn hiệu lực hoặc quyền sử dụng do tổ chức cấp.',
          '어떤 실습 환경이든 GitHub로 로그인하며 활성 Copilot 요금제나 할당된 라이선스가 필요합니다.',
          'ทุกช่องทางต้องลงชื่อเข้าใช้ด้วย GitHub และมีแผนหรือสิทธิ์ใช้ Copilot ที่ยังเปิดใช้งานอยู่'
        ),
        verification: {
          status: 'documented',
          note: T(
            'A Copilot subscription and an organization policy that can disable the CLI are stated on the Copilot CLI install page. Not run against a real organization.',
            'Trang cài đặt Copilot CLI nêu yêu cầu về gói Copilot và cho biết tổ chức có thể dùng chính sách để tắt CLI. Chưa thử nghiệm trong môi trường của tổ chức thực tế.',
            'Copilot CLI 설치 페이지에 Copilot 구독과 CLI 사용을 차단할 수 있는 조직 정책이 명시되어 있습니다. 실제 조직에서는 테스트하지 않았습니다.',
            'หน้าติดตั้ง Copilot CLI ระบุเรื่องการสมัครใช้ Copilot และนโยบายองค์กรที่อาจปิดการใช้ CLI ไม่ได้ทดสอบกับองค์กรจริง'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Sign in to github.com, or create a free account.', 'Đăng nhập github.com, hoặc tạo tài khoản miễn phí.', 'github.com에 로그인하거나 무료 계정을 만드세요.', 'ลงชื่อเข้าใช้ github.com หรือสร้างบัญชีฟรี'),
              T(
                'Make sure your account has GitHub Copilot: your own plan, or a seat from your organization.',
                'Kiểm tra xem tài khoản của bạn có quyền dùng GitHub Copilot qua gói cá nhân hoặc suất do tổ chức cấp hay không.',
                '내 계정으로 GitHub Copilot을 사용할 수 있는지 확인하세요. 개인 요금제나 조직에서 할당한 라이선스가 있어야 합니다.',
                'ตรวจสอบว่าบัญชีของคุณใช้ GitHub Copilot ได้ผ่านแผนของคุณเองหรือสิทธิ์ที่องค์กรจัดสรรให้'
              ),
              T(
                'If your Copilot seat comes from an organization, ask an administrator whether the Copilot CLI policy is enabled when you plan to use the CLI route.',
                'Nếu bạn được tổ chức cấp quyền dùng Copilot và định chọn route CLI, hãy hỏi quản trị viên xem tổ chức đã bật chính sách Copilot CLI chưa.',
                '조직에서 Copilot 라이선스를 받았고 CLI로 실습할 예정이라면 관리자에게 Copilot CLI 정책이 활성화되어 있는지 문의하세요.',
                'หากได้สิทธิ์ใช้ Copilot จากองค์กรและจะใช้ช่องทาง CLI ให้ถามผู้ดูแลระบบว่าเปิดนโยบาย Copilot CLI ไว้หรือไม่'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'Copilot usage limits apply to your plan, and an organization can switch features off. If you are blocked, tell your facilitator now instead of at module 3.',
              'Giới hạn sử dụng tùy thuộc vào gói Copilot của bạn. Tổ chức cũng có thể tắt một số tính năng. Nếu không thể tiếp tục, hãy báo ngay cho người hướng dẫn thay vì đợi đến module 3.',
              '요금제에 따라 Copilot 사용 한도가 적용되며 조직에서 기능을 끌 수도 있습니다. 진행이 막히면 모듈 3까지 기다리지 말고 지금 진행자에게 알리세요.',
              'Copilot มีขีดจำกัดการใช้งานตามแผน และองค์กรอาจปิดบางฟีเจอร์ได้ หากติดปัญหาให้แจ้งผู้ดำเนินกิจกรรมทันที อย่ารอถึงโมดูล 3'
            )
          },
          {
            type: 'check',
            id: 'prereqs-account-signin',
            kind: 'requirement',
            label: T('I can sign in to github.com.', 'Tôi đăng nhập được github.com.', 'github.com에 로그인할 수 있습니다.', 'ฉันลงชื่อเข้าใช้ github.com ได้')
          },
          {
            type: 'check',
            id: 'prereqs-account-copilot',
            kind: 'verify',
            label: T('My account has Copilot access (a plan or an organization seat).', 'Tài khoản của tôi có quyền dùng Copilot (một gói hoặc một suất của tổ chức).', '내 계정에 Copilot 사용 권한이 있습니다(개인 요금제 또는 조직에서 할당한 라이선스).', 'บัญชีของฉันมีสิทธิ์ใช้ Copilot (ผ่านแผนของตัวเองหรือสิทธิ์จากองค์กร)')
          }
        ]
      },
      {
        id: 'prereqs-git',
        title: T('Install Git', 'Cài đặt Git', 'Git 설치', 'ติดตั้ง Git'),
        why: T(
          'You will keep the app you build in a Git project and commit it, and HVE reads your Git changes when it reviews.',
          'Bạn sẽ lưu ứng dụng mình xây dựng trong một dự án Git và commit các thay đổi. Khi review, HVE sẽ đọc những thay đổi đó trong Git.',
          '만든 앱을 Git 프로젝트에 저장하고 커밋합니다. HVE는 검토할 때 Git의 변경 사항을 읽습니다.',
          'คุณจะเก็บแอปที่สร้างไว้ในโปรเจกต์ Git แล้วคอมมิต เมื่อรีวิวงาน HVE จะอ่านการเปลี่ยนแปลงใน Git'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Open a terminal (Terminal on macOS and Linux, PowerShell on Windows) and run the command below. If Git is missing, install it from the link, then open a new terminal.',
              'Mở một terminal (Terminal trên macOS và Linux, PowerShell trên Windows) và chạy lệnh dưới đây. Nếu chưa có Git, hãy cài từ liên kết rồi mở terminal mới.',
              '터미널(macOS와 Linux에서는 Terminal, Windows에서는 PowerShell)을 열고 아래 명령을 실행하세요. Git이 없으면 링크에서 설치한 뒤 새 터미널을 여세요.',
              'เปิดเทอร์มินัล (Terminal บน macOS และ Linux หรือ PowerShell บน Windows) แล้วรันคำสั่งด้านล่าง หากไม่มี Git ให้ติดตั้งจากลิงก์แล้วเปิดเทอร์มินัลใหม่'
            )
          },
          { type: 'command', label: T('Check your Git version', 'Kiểm tra phiên bản Git', 'Git 버전 확인', 'ตรวจสอบเวอร์ชัน Git'), ref: 'gitVersion' },
          {
            type: 'expect',
            text: T(
              'The terminal prints a version, for example `git version 2.45.0`. Your number will differ.',
              'Terminal hiển thị số phiên bản, chẳng hạn `git version 2.45.0`. Số phiên bản trên máy bạn có thể khác.',
              '터미널에 `git version 2.45.0`과 같이 버전이 표시됩니다. 실제 버전 번호는 다를 수 있습니다.',
              'เทอร์มินัลจะแสดงเวอร์ชัน เช่น `git version 2.45.0` หมายเลขเวอร์ชันของคุณจะแตกต่างออกไป'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Download Git', 'Tải Git', 'Git 다운로드', 'ดาวน์โหลด Git'), url: U('urlGitDownload') }]
          },
          {
            type: 'check',
            id: 'prereqs-git-version',
            kind: 'verify',
            label: T('`git --version` prints a version number.', '`git --version` hiển thị số phiên bản.', '`git --version`을 실행하면 버전 번호가 표시됩니다.', '`git --version` แสดงหมายเลขเวอร์ชัน')
          }
        ]
      },
      {
        id: 'prereqs-git-identity',
        title: T('Set your Git identity', 'Thiết lập tên và email trong Git', 'Git 사용자 정보 설정', 'ตั้งค่าชื่อและอีเมลใน Git'),
        why: T(
          'Git refuses to commit until it knows who you are.',
          'Bạn cần thiết lập tên và email trong Git thì mới commit được.',
          'Git은 사용자 정보가 없으면 커밋을 허용하지 않습니다.',
          'คุณต้องตั้งชื่อและอีเมลใน Git ก่อนจึงจะคอมมิตได้'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Run both commands. Each should print a value.',
              'Chạy cả hai lệnh. Mỗi lệnh phải hiển thị một giá trị.',
              '두 명령을 모두 실행하세요. 각각 값이 표시되어야 합니다.',
              'รันทั้งสองคำสั่ง แต่ละคำสั่งควรแสดงค่าหนึ่งค่า'
            )
          },
          { type: 'command', label: T('Your Git name', 'Tên Git của bạn', 'Git 사용자 이름', 'ชื่อของคุณใน Git'), ref: 'gitUserName' },
          { type: 'command', label: T('Your Git email', 'Email Git của bạn', 'Git 이메일', 'อีเมลของคุณใน Git'), ref: 'gitUserEmail' },
          {
            type: 'text',
            text: T(
              'If either command prints nothing, set them with your own name and email (replace the example values).',
              'Nếu một trong hai lệnh không hiển thị giá trị nào, hãy thay tên và email trong ví dụ bằng thông tin của bạn rồi chạy các lệnh dưới đây.',
              '둘 중 하나라도 아무 값이 표시되지 않으면 예시 값을 본인의 이름과 이메일로 바꿔 설정하세요.',
              'หากคำสั่งใดไม่แสดงค่า ให้ตั้งชื่อและอีเมลของคุณเองแทนค่าตัวอย่าง'
            )
          },
          { type: 'command', label: T('Set your identity (edit the values first)', 'Thiết lập tên và email (thay giá trị ví dụ trước khi chạy)', '사용자 정보 설정(먼저 값을 바꾸세요)', 'ตั้งชื่อและอีเมล (แก้ค่าตัวอย่างก่อนรัน)'), ref: 'gitSetIdentity' },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Without this, commits fail', 'Thiếu bước này, commit sẽ lỗi', '이 설정이 없으면 커밋에 실패합니다', 'หากไม่ตั้งค่า จะคอมมิตไม่สำเร็จ'),
            text: T(
              'If Git does not know who you are, `git commit` stops with "Author identity unknown". On a shared or borrowed computer, do not change global settings: ask your facilitator, or set the same two values without `--global` inside the `contoso-assistant` repository in module 3.',
              'Nếu chưa thiết lập thông tin người dùng, `git commit` sẽ dừng và báo lỗi "Author identity unknown". Nếu dùng máy chung hoặc máy mượn, đừng thay đổi cấu hình toàn cục. Hãy hỏi người hướng dẫn hoặc đợi đến module 3 rồi chạy hai lệnh thiết lập tên và email trong repository `contoso-assistant`, bỏ `--global` ở cả hai lệnh.',
              'Git에 사용자 정보가 없으면 `git commit`이 "Author identity unknown"을 표시하고 중단됩니다. 공용 컴퓨터나 빌린 컴퓨터에서는 전역 설정을 변경하지 마세요. 진행자에게 문의하거나 모듈 3에서 `contoso-assistant` 리포지토리 안에 같은 두 값을 `--global` 없이 설정하세요.',
              'หากยังไม่ได้ตั้งค่าข้อมูลผู้ใช้ Git คำสั่ง `git commit` จะหยุดพร้อมข้อความ "Author identity unknown" ถ้าใช้เครื่องร่วมกับผู้อื่นหรือยืมเครื่องมา อย่าเปลี่ยนการตั้งค่าส่วนกลาง ให้ถามผู้ดำเนินกิจกรรม หรือรอจนถึงโมดูล 3 แล้วตั้งชื่อและอีเมลในที่เก็บ `contoso-assistant` โดยไม่ใส่ `--global`'
            )
          },
          {
            type: 'check',
            id: 'prereqs-git-identity-set',
            kind: 'verify',
            label: T(
              'Both commands print a value. (Shared computer? Set them without `--global` right after `git init` in module 3, then tick this.)',
              'Cả hai lệnh đều hiển thị giá trị. (Nếu dùng máy chung, hãy thiết lập tên và email mà không dùng `--global` ngay sau khi chạy `git init` ở module 3, rồi quay lại đánh dấu mục này.)',
              '두 명령 모두 값이 표시됩니다. (공용 컴퓨터라면 모듈 3에서 `git init` 직후 `--global` 없이 값을 설정한 다음 여기에 체크하세요.)',
              'ทั้งสองคำสั่งแสดงค่าแล้ว (ใช้เครื่องร่วมกับผู้อื่นอยู่ใช่ไหม ให้ตั้งค่าโดยไม่ใส่ `--global` ทันทีหลังรัน `git init` ในโมดูล 3 แล้วค่อยติ๊กข้อนี้)'
            )
          }
        ]
      },
      {
        id: 'prereqs-browser',
        title: T('A modern browser', 'Một trình duyệt hiện đại', '최신 브라우저', 'เบราว์เซอร์รุ่นใหม่'),
        why: T(
          'You will open the app you build straight from your file system.',
          'Bạn sẽ mở ứng dụng trực tiếp từ các tệp trên máy.',
          '만든 앱을 파일 시스템에서 바로 엽니다.',
          'คุณจะเปิดแอปที่สร้างจากระบบไฟล์โดยตรง'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Any current Chrome, Edge, Firefox, or Safari works. No extra software is needed, because Contoso Workshop Assistant is plain HTML, CSS, and JavaScript.',
              'Chrome, Edge, Firefox hoặc Safari bản mới đều dùng được. Không cần thêm phần mềm nào, vì Contoso Workshop Assistant chỉ là HTML, CSS và JavaScript thuần.',
              'Chrome, Edge, Firefox, Safari 중 최신 버전이면 됩니다. Contoso Workshop Assistant는 기본 HTML, CSS, JavaScript로만 만들어져 추가 소프트웨어가 필요 없습니다.',
              'ใช้ Chrome, Edge, Firefox หรือ Safari เวอร์ชันปัจจุบันได้ทั้งหมด ไม่ต้องติดตั้งซอฟต์แวร์เพิ่ม เพราะ Contoso Workshop Assistant ใช้แค่ HTML, CSS และ JavaScript พื้นฐาน'
            )
          },
          {
            type: 'check',
            id: 'prereqs-browser-ready',
            kind: 'requirement',
            label: T('I have a current browser installed.', 'Tôi đã có một trình duyệt bản mới.', '최신 브라우저가 설치되어 있습니다.', 'ฉันติดตั้งเบราว์เซอร์เวอร์ชันปัจจุบันแล้ว')
          }
        ]
      },
      {
        id: 'prereqs-app-install',
        title: T('Install the GitHub Copilot App', 'Cài đặt GitHub Copilot App', 'GitHub Copilot App 설치', 'ติดตั้ง GitHub Copilot App'),
        routes: ['app'],
        why: T(
          'The app is your workspace for this route.',
          'Ứng dụng là không gian làm việc của bạn trong route này.',
          '이 실습 환경에서는 앱이 작업 공간입니다.',
          'แอปนี้คือพื้นที่ทำงานสำหรับช่องทางนี้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. Installer and first-run screens can change between app versions, so follow what the app shows.',
            'Người hướng dẫn đã kiểm chứng bước này trong ứng dụng Copilot khi dạy thử. Giao diện cài đặt và thiết lập lần đầu có thể thay đổi theo phiên bản. Hãy làm theo hướng dẫn trên màn hình.',
            '진행자가 사전 실습에서 Copilot 앱으로 확인했습니다. 설치 및 첫 실행 화면은 앱 버전에 따라 바뀔 수 있으므로 앱에 표시되는 안내를 따르세요.',
            'ตรวจสอบในแอป Copilot ระหว่างการทดลองสอนของผู้ดำเนินกิจกรรมแล้ว หน้าจอติดตั้งและเปิดใช้ครั้งแรกอาจต่างกันตามเวอร์ชัน ให้ทำตามที่แอปแสดง'
          ),
          source: 'urlAppDownload',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Download the app from the link below and install it.', 'Tải ứng dụng từ liên kết bên dưới và cài đặt.', '아래 링크에서 앱을 다운로드해 설치하세요.', 'ดาวน์โหลดแอปจากลิงก์ด้านล่างแล้วติดตั้ง'),
              T('Open the app and sign in with your GitHub account.', 'Mở ứng dụng và đăng nhập bằng tài khoản GitHub của bạn.', '앱을 열고 GitHub 계정으로 로그인하세요.', 'เปิดแอปแล้วลงชื่อเข้าใช้ด้วยบัญชี GitHub ของคุณ'),
              T('Finish the first-run setup it shows you.', 'Hoàn tất phần thiết lập lần đầu mà ứng dụng hiển thị.', '화면 안내에 따라 첫 실행 설정을 마치세요.', 'ทำตามขั้นตอนตั้งค่าครั้งแรกที่แอปแสดงให้ครบ')
            ]
          },
          { type: 'links', items: [{ label: T('Download the GitHub Copilot App', 'Tải GitHub Copilot App', 'GitHub Copilot App 다운로드', 'ดาวน์โหลด GitHub Copilot App'), url: U('urlAppDownload') }] },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Setup screens change between app versions. If yours differs from the steps above, follow what the app shows.',
              'Các màn hình thiết lập thay đổi giữa các phiên bản ứng dụng. Nếu màn hình của bạn khác các bước trên, hãy làm theo những gì ứng dụng hiển thị.',
              '설정 화면은 앱 버전에 따라 달라집니다. 위 단계와 다르면 앱에 표시되는 안내를 따르세요.',
              'หน้าจอตั้งค่าจะแตกต่างกันตามเวอร์ชันของแอป หากไม่ตรงกับขั้นตอนข้างต้น ให้ทำตามที่แอปแสดง'
            )
          },
          {
            type: 'check',
            id: 'prereqs-app-install-signed-in',
            kind: 'requirement',
            label: T('The app is installed and I am signed in.', 'Ứng dụng đã được cài và tôi đã đăng nhập.', '앱을 설치하고 로그인했습니다.', 'ฉันติดตั้งแอปและลงชื่อเข้าใช้แล้ว')
          }
        ]
      },
      {
        id: 'prereqs-cli-install',
        title: T('Install Copilot CLI', 'Cài đặt Copilot CLI', 'Copilot CLI 설치', 'ติดตั้ง Copilot CLI'),
        routes: ['cli'],
        why: T(
          'The CLI is your workspace for this route.',
          'CLI là không gian làm việc của bạn trong route này.',
          '이 실습 환경에서는 CLI가 작업 공간입니다.',
          'CLI คือพื้นที่ทำงานสำหรับช่องทางนี้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The WinGet, Homebrew, curl and npm commands and the Node.js 22 requirement match the Copilot CLI install page. Not run on every operating system.',
            'Các lệnh WinGet, Homebrew, curl và npm cùng yêu cầu Node.js 22 khớp với trang cài Copilot CLI. Chưa chạy trên mọi hệ điều hành.',
            'WinGet, Homebrew, curl, npm 명령과 Node.js 22 요구 사항은 Copilot CLI 설치 페이지와 일치합니다. 모든 운영 체제에서 실행해 본 것은 아닙니다.',
            'คำสั่ง WinGet, Homebrew, curl และ npm รวมถึงข้อกำหนด Node.js 22 ตรงกับหน้าติดตั้ง Copilot CLI ไม่ได้ทดลองรันบนระบบปฏิบัติการทุกระบบ'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Choose the command for your system. The first tab matches your operating system.',
              'Chọn lệnh phù hợp với hệ điều hành của bạn. Tab đầu tiên hiển thị lệnh dành cho hệ điều hành bạn đang dùng.',
              '사용 중인 시스템에 맞는 명령을 선택하세요. 첫 번째 탭이 현재 운영 체제에 해당합니다.',
              'เลือกคำสั่งให้ตรงกับระบบของคุณ แท็บแรกจะตรงกับระบบปฏิบัติการที่ใช้อยู่'
            )
          },
          {
            type: 'command',
            label: T('Install Copilot CLI', 'Cài đặt Copilot CLI', 'Copilot CLI 설치', 'ติดตั้ง Copilot CLI'),
            byOs: {
              windows: U('cliInstallWinget'),
              mac: U('cliInstallBrew'),
              linux: U('cliInstallCurl')
            }
          },
          {
            type: 'command',
            label: T('Or on any system with Node.js 22 or later', 'Hoặc trên mọi hệ thống có Node.js 22 trở lên', '또는 Node.js 22 이상이 설치된 모든 시스템에서', 'หรือใช้วิธีนี้ได้ทุกระบบที่มี Node.js 22 ขึ้นไป'),
            ref: 'cliInstallNpm'
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Read a script before you pipe it into a shell', 'Đọc kỹ script trước khi chuyển qua pipe cho shell chạy', '스크립트를 파이프로 셸에 전달하기 전에 내용을 확인하세요', 'อ่านสคริปต์ก่อนส่งผ่านไพป์ไปยังเชลล์'),
            text: T(
              'The `curl ... | bash` method runs a script from the internet. Open https://gh.io/copilot-install in your browser and read it first, or choose WinGet, Homebrew, or npm instead.',
              'Cách `curl ... | bash` chạy một script tải từ internet. Hãy mở https://gh.io/copilot-install trong trình duyệt và đọc trước, hoặc chọn WinGet, Homebrew hay npm thay thế.',
              '`curl ... | bash` 방식은 인터넷에서 받은 스크립트를 실행합니다. 먼저 브라우저에서 https://gh.io/copilot-install 을 열어 내용을 읽거나 대신 WinGet, Homebrew 또는 npm을 선택하세요.',
              'วิธี `curl ... | bash` จะรันสคริปต์จากอินเทอร์เน็ต ให้เปิด https://gh.io/copilot-install ในเบราว์เซอร์เพื่ออ่านสคริปต์ก่อน หรือเลือกใช้ WinGet, Homebrew หรือ npm แทน'
            )
          },
          { type: 'links', items: [{ label: T('Installing Copilot CLI (GitHub Docs)', 'Cài đặt Copilot CLI (GitHub Docs)', 'Copilot CLI 설치 방법(GitHub Docs)', 'วิธีติดตั้ง Copilot CLI (GitHub Docs)'), url: U('urlCliInstallDocs') }] },
          {
            type: 'check',
            id: 'prereqs-cli-install-done',
            kind: 'requirement',
            label: T('The install command finished without an error.', 'Lệnh cài đặt đã chạy xong mà không báo lỗi.', '설치 명령이 오류 없이 완료되었습니다.', 'คำสั่งติดตั้งทำงานเสร็จโดยไม่มีข้อผิดพลาด')
          }
        ]
      },
      {
        id: 'prereqs-cli-login',
        title: T('Start Copilot CLI and sign in', 'Khởi động Copilot CLI và đăng nhập', 'Copilot CLI 시작 및 로그인', 'เปิด Copilot CLI และลงชื่อเข้าใช้'),
        routes: ['cli'],
        why: T(
          'The first launch needs you to sign in with GitHub.',
          'Khi khởi động CLI lần đầu, bạn cần đăng nhập bằng GitHub.',
          '처음 실행할 때 GitHub로 로그인해야 합니다.',
          'เมื่อเปิดครั้งแรก คุณต้องลงชื่อเข้าใช้ด้วย GitHub'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Starting `copilot` and running `/login` on first launch is stated on the Copilot CLI install page. The organization policy tip comes from the same page. Not run here.',
            'Trang cài đặt Copilot CLI hướng dẫn bạn chạy `copilot` rồi chạy `/login` khi mở lần đầu. Trang này cũng giải thích về chính sách của tổ chức. Chưa chạy thử ở đây.',
            'Copilot CLI 설치 페이지에는 처음에 `copilot`을 시작하고 `/login`을 실행하라고 명시되어 있습니다. 조직 정책 관련 팁도 같은 페이지를 참고했습니다. 여기서는 직접 실행하지 않았습니다.',
            'หน้าติดตั้ง Copilot CLI ระบุให้เริ่ม `copilot` แล้วรัน `/login` เมื่อเปิดครั้งแรก คำแนะนำเรื่องนโยบายองค์กรก็มาจากหน้าเดียวกัน ไม่ได้ทดลองรันที่นี่'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open a new terminal so it picks up the new command.', 'Mở một terminal mới để nhận lệnh vừa cài.', '새 명령을 인식하도록 새 터미널을 여세요.', 'เปิดเทอร์มินัลใหม่เพื่อให้รู้จักคำสั่งที่เพิ่งติดตั้ง'),
              T('Start the CLI with the command below.', 'Khởi động CLI bằng lệnh bên dưới.', '아래 명령으로 CLI를 시작하세요.', 'เริ่ม CLI ด้วยคำสั่งด้านล่าง'),
              T('If it asks you to sign in, run `/login` and follow the prompts.', 'Nếu nó yêu cầu đăng nhập, hãy chạy `/login` và làm theo hướng dẫn.', '로그인하라는 메시지가 나타나면 `/login`을 실행하고 안내를 따르세요.', 'หากระบบขอให้ลงชื่อเข้าใช้ ให้รัน `/login` แล้วทำตามคำแนะนำ')
            ]
          },
          { type: 'command', label: T('Start Copilot CLI', 'Khởi động Copilot CLI', 'Copilot CLI 시작', 'เริ่ม Copilot CLI'), ref: 'cliStart' },
          { type: 'command', label: T('Sign in (inside the CLI)', 'Đăng nhập (bên trong CLI)', '로그인(CLI 안에서)', 'ลงชื่อเข้าใช้ (ภายใน CLI)'), ref: 'cliLogin' },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'Cannot sign in, or the CLI says it is not allowed? Your organization may have turned the Copilot CLI policy off. Tell your facilitator.',
              'Bạn không đăng nhập được hoặc CLI báo không có quyền sử dụng? Có thể tổ chức của bạn đã tắt chính sách Copilot CLI. Hãy báo cho người hướng dẫn.',
              '로그인할 수 없거나 CLI에서 사용이 허용되지 않는다고 하나요? 조직에서 Copilot CLI 정책을 껐을 수 있습니다. 진행자에게 알리세요.',
              'ลงชื่อเข้าใช้ไม่ได้หรือ CLI แจ้งว่าไม่ได้รับอนุญาตใช่ไหม องค์กรของคุณอาจปิดนโยบาย Copilot CLI ไว้ ให้แจ้งผู้ดำเนินกิจกรรม'
            )
          },
          {
            type: 'check',
            id: 'prereqs-cli-login-signed-in',
            kind: 'requirement',
            label: T('Copilot CLI starts and I am signed in.', 'Copilot CLI chạy được và tôi đã đăng nhập.', 'Copilot CLI가 시작되고 로그인된 상태입니다.', 'ฉันเปิด Copilot CLI และลงชื่อเข้าใช้แล้ว')
          }
        ]
      },
      {
        id: 'prereqs-vscode-setup',
        title: T('Set up VS Code with Copilot Chat', 'Thiết lập VS Code với Copilot Chat', 'VS Code에서 Copilot Chat 설정', 'ตั้งค่า VS Code ให้ใช้ Copilot Chat'),
        routes: ['vscode'],
        why: T(
          'VS Code is your workspace for this route.',
          'VS Code là không gian làm việc của bạn trong route này.',
          '이 실습 환경에서는 VS Code가 작업 공간입니다.',
          'VS Code คือพื้นที่ทำงานสำหรับช่องทางนี้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The VS Code setup guide covers signing in from **Accounts** or **Chat**. Not run here.',
            'Hướng dẫn VS Code mô tả cách đăng nhập từ **Accounts** hoặc **Chat**. Chưa chạy ở đây.',
            'VS Code 설정 가이드에서 **Accounts** 또는 **Chat**을 통해 로그인하는 방법을 설명합니다. 여기서는 직접 실행하지 않았습니다.',
            'คู่มือตั้งค่า VS Code อธิบายวิธีลงชื่อเข้าใช้จาก **Accounts** หรือ **Chat** ไม่ได้ทดลองรันที่นี่'
          ),
          source: 'urlVscodeSetup',
          verified: HVE.refs.items.urlVscodeSetup.verified
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Install the current VS Code if you do not have it, and update it if it is old.', 'Cài VS Code bản mới nếu bạn chưa có, và cập nhật nếu bản đang dùng đã cũ.', 'VS Code가 없으면 최신 버전을 설치하고, 이전 버전이면 업데이트하세요.', 'หากยังไม่มี VS Code ให้ติดตั้งเวอร์ชันปัจจุบัน หากใช้เวอร์ชันเก่าอยู่ให้อัปเดต'),
              T('In **Accounts**, choose **Sign in to use GitHub Copilot**. Use the GitHub account with Copilot access.', 'Trong **Accounts**, chọn **Sign in to use GitHub Copilot**. Dùng tài khoản GitHub có quyền truy cập Copilot.', '**Accounts**에서 **Sign in to use GitHub Copilot**을 선택하세요. Copilot 사용 권한이 있는 GitHub 계정을 사용하세요.', 'ใน **Accounts** ให้เลือก **Sign in to use GitHub Copilot** แล้วใช้บัญชี GitHub ที่มีสิทธิ์ใช้ Copilot'),
              T('Open **Chat** with **Toggle Chat** and confirm the Copilot icon in the status bar shows you are signed in.', 'Mở **Chat** bằng **Toggle Chat** và kiểm tra biểu tượng Copilot trên thanh trạng thái cho biết bạn đã đăng nhập.', '**Toggle Chat**으로 **Chat**을 열고 상태 표시줄의 Copilot 아이콘에 로그인 상태가 표시되는지 확인하세요.', 'เปิด **Chat** ด้วย **Toggle Chat** แล้วตรวจสอบว่าไอคอน Copilot บนแถบสถานะแสดงว่าคุณลงชื่อเข้าใช้แล้ว')
            ]
          },
          { type: 'links', items: [{ label: T('Download VS Code', 'Tải VS Code', 'VS Code 다운로드', 'ดาวน์โหลด VS Code'), url: U('urlVscodeDownload') }] },
          {
            type: 'check',
            id: 'prereqs-vscode-setup-chat',
            kind: 'requirement',
            label: T('VS Code is signed in to GitHub and the Chat view opens.', 'VS Code đã đăng nhập GitHub và khung Chat mở được.', 'VS Code에서 GitHub에 로그인했고 Chat 보기가 열립니다.', 'ฉันลงชื่อเข้าใช้ GitHub ใน VS Code แล้ว และเปิดมุมมอง Chat ได้')
          }
        ]
      },
      {
        id: 'prereqs-first-message',
        title: T('Send your first chat message', 'Gửi tin nhắn chat đầu tiên', '첫 채팅 메시지 보내기', 'ส่งข้อความแชตแรก'),
        why: T(
          'A plain reply proves your sign-in, plan, and client all work before you add HVE.',
          'Trước khi thêm HVE, hãy gửi một tin nhắn đơn giản. Nếu nhận được phản hồi, bạn biết mình đã đăng nhập thành công, gói dịch vụ còn hiệu lực và client hoạt động bình thường.',
          'HVE를 추가하기 전에 간단한 응답을 받으면 로그인, 요금제, 클라이언트가 모두 정상임을 확인할 수 있습니다.',
          'ก่อนเพิ่ม HVE ลองส่งข้อความง่าย ๆ หากได้รับคำตอบ แสดงว่าคุณลงชื่อเข้าใช้สำเร็จ แพ็กเกจยังใช้ได้ และไคลเอนต์ทำงานตามปกติ'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The start-session screens in the CLI and VS Code were not run, so follow what your client shows.',
            'Người hướng dẫn đã kiểm chứng bước này trong ứng dụng Copilot khi dạy thử. Chưa thử bắt đầu phiên trong CLI và VS Code, nên hãy làm theo hướng dẫn trên màn hình client của bạn.',
            '진행자가 사전 실습에서 Copilot 앱으로 확인했습니다. CLI와 VS Code의 세션 시작 화면은 직접 확인하지 않았으므로 클라이언트에 표시되는 안내를 따르세요.',
            'ตรวจสอบในแอป Copilot ระหว่างการทดลองสอนของผู้ดำเนินกิจกรรมแล้ว ไม่ได้ลองใช้หน้าจอเริ่มเซสชันของ CLI และ VS Code ให้ทำตามที่ไคลเอนต์ของคุณแสดง'
          ),
          source: 'urlGettingStarted',
          verified: '2026-12-29'
        },
        blocks: [
          { type: 'prompt', label: T('Test message', 'Tin nhắn thử', '테스트 메시지', 'ข้อความทดสอบ'), text: HELLO },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('In the app, start a new session. If it asks you to pick a folder, any folder is fine for this test.', 'Trong ứng dụng, bắt đầu một phiên mới. Nếu nó yêu cầu chọn thư mục, thư mục nào cũng được cho lần thử này.', '앱에서 새 세션을 시작하세요. 폴더를 선택하라고 하면 이번 테스트에서는 아무 폴더나 선택해도 됩니다.', 'เริ่มเซสชันใหม่ในแอป หากระบบให้เลือกโฟลเดอร์ การทดสอบนี้ใช้โฟลเดอร์ใดก็ได้'),
                    T('Paste the test message and send it.', 'Dán tin nhắn thử và gửi đi.', '테스트 메시지를 붙여 넣고 보내세요.', 'วางข้อความทดสอบแล้วส่ง')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-app',
                  kind: 'verify',
                  label: T('The app answered my test message.', 'Ứng dụng đã trả lời tin nhắn thử của tôi.', '앱이 테스트 메시지에 답했습니다.', 'แอปตอบข้อความทดสอบของฉันแล้ว')
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('In your terminal, start `copilot` if it is not already running.', 'Trong terminal, chạy `copilot` nếu nó chưa chạy.', '터미널에서 `copilot`이 실행 중이 아니라면 시작하세요.', 'ในเทอร์มินัล ให้เริ่ม `copilot` หากยังไม่ได้เปิดอยู่'),
                    T('Paste the test message at the prompt and press Enter.', 'Dán tin nhắn thử vào ô prompt và nhấn Enter.', '프롬프트에 테스트 메시지를 붙여 넣고 Enter를 누르세요.', 'วางข้อความทดสอบที่พรอมต์แล้วกด Enter')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-cli',
                  kind: 'verify',
                  label: T('Copilot CLI answered my test message.', 'Copilot CLI đã trả lời tin nhắn thử của tôi.', 'Copilot CLI가 테스트 메시지에 답했습니다.', 'Copilot CLI ตอบข้อความทดสอบของฉันแล้ว')
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('In the Chat view, start a new chat.', 'Trong khung Chat, bắt đầu một cuộc chat mới.', 'Chat 보기에서 새 채팅을 시작하세요.', 'เริ่มแชตใหม่ในมุมมอง Chat'),
                    T('Paste the test message and send it.', 'Dán tin nhắn thử và gửi đi.', '테스트 메시지를 붙여 넣고 보내세요.', 'วางข้อความทดสอบแล้วส่ง')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-vscode',
                  kind: 'verify',
                  label: T('Copilot Chat in VS Code answered my test message.', 'Copilot Chat trong VS Code đã trả lời tin nhắn thử của tôi.', 'VS Code의 Copilot Chat이 테스트 메시지에 답했습니다.', 'Copilot Chat ใน VS Code ตอบข้อความทดสอบของฉันแล้ว')
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'No answer? Check that you are signed in, that your Copilot plan is active, and that you have not reached a usage limit. Then ask your facilitator.',
              'Không nhận được phản hồi? Hãy kiểm tra xem bạn đã đăng nhập chưa, gói Copilot còn hiệu lực không và bạn đã đạt giới hạn sử dụng chưa. Sau đó, hãy hỏi người hướng dẫn.',
              '응답이 없나요? 로그인 상태인지, Copilot 요금제가 활성화되어 있는지, 사용 한도에 도달하지 않았는지 확인하세요. 그런 다음 진행자에게 문의하세요.',
              'ไม่มีคำตอบใช่ไหม ตรวจสอบว่าลงชื่อเข้าใช้แล้ว แผน Copilot ยังใช้งานได้ และยังไม่ถึงขีดจำกัดการใช้งาน จากนั้นสอบถามผู้ดำเนินกิจกรรม'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
