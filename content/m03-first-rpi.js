/* M3 "Your first /rpi": a practice folder, a Git repository that ignores tracking files, and a first answer from /rpi. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'first-rpi',
    group: 'core',
    title: T('Your first {{skill:rpi}}', '{{skill:rpi}} đầu tiên của bạn', '{{skill:rpi}} 처음 사용하기', 'เริ่มใช้ {{skill:rpi}} ครั้งแรก'),
    summary: T(
      'Create the practice folder for Contoso Workshop Assistant, keep tracking files out of Git, and see `{{skill:rpi}}` answer.',
      'Tạo thư mục thực hành cho Contoso Workshop Assistant, giữ các tệp theo dõi ngoài Git, và xem `{{skill:rpi}}` trả lời.',
      'Contoso Workshop Assistant 실습 폴더를 만들고 추적 파일을 Git에서 제외한 다음 `{{skill:rpi}}`의 응답을 확인하세요.',
      'สร้างโฟลเดอร์ฝึกใช้ Contoso Workshop Assistant ตั้งค่าให้ Git ไม่ติดตามไฟล์บันทึกงาน แล้วดูคำตอบจาก `{{skill:rpi}}`'
    ),
    goal: T(
      'Create the contoso-assistant practice repository, keep tracking files out of Git, and watch {{skill:rpi}} answer a question without starting work.',
      'Tạo repository thực hành contoso-assistant, giữ các tệp theo dõi ngoài Git, và xem {{skill:rpi}} trả lời một câu hỏi mà không bắt đầu công việc.',
      'contoso-assistant 실습 저장소를 만들고 추적 파일을 Git에서 제외한 다음 {{skill:rpi}}가 작업을 시작하지 않고 질문에 답하는 모습을 확인하세요.',
      'สร้างที่เก็บโค้ด contoso-assistant สำหรับฝึก ตั้งค่าให้ Git ไม่ติดตามไฟล์บันทึกงาน แล้วดูว่า {{skill:rpi}} ตอบคำถามโดยไม่เริ่มงานอย่างไร'
    ),
    produces: [
      T('A contoso-assistant folder that is a Git repository', 'Thư mục contoso-assistant là một Git repository', 'Git 저장소로 설정한 contoso-assistant 폴더', 'โฟลเดอร์ contoso-assistant ที่เป็นที่เก็บโค้ด Git'),
      T('A .gitignore that ignores .copilot-tracking/', 'Tệp .gitignore bỏ qua .copilot-tracking/', '.copilot-tracking/을 무시하도록 설정한 .gitignore', 'ไฟล์ .gitignore ที่ระบุให้ข้าม .copilot-tracking/')
    ],
    needs: [
      T('Module 2 done, so the rpi skill shows up', 'Đã xong module 2, skill rpi đã hiện ra', '모듈 2를 완료해 rpi 스킬이 표시됨', 'จบโมดูล 2 แล้วและเห็นสกิล rpi'),
      T('Git installed with your identity set', 'Git đã cài và đã đặt identity', 'Git 설치 및 사용자 정보 설정 완료', 'ติดตั้ง Git และตั้งค่าข้อมูลประจำตัวแล้ว')
    ],
    done: [
      T('git check-ignore matches the tracking folder', 'git check-ignore khớp với thư mục theo dõi', 'git check-ignore로 추적 폴더와 일치하는 규칙 확인', 'git check-ignore พบกฎที่ตรงกับโฟลเดอร์บันทึกงาน'),
      T('{{skill:rpi}} answered the verification prompt in your session', '{{skill:rpi}} đã trả lời prompt kiểm tra trong phiên của bạn', '현재 세션에서 {{skill:rpi}}가 확인용 프롬프트에 응답함', '{{skill:rpi}} ตอบพรอมต์ทดสอบในเซสชันของคุณแล้ว')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        T(
          'The order matters: git init, then the .gitignore line, then the first git add. That is the same habit you want teams to adopt for every repository that uses HVE.',
          'Thứ tự rất quan trọng: git init, rồi dòng .gitignore, rồi mới git add đầu tiên. Đây cũng là thói quen bạn muốn các nhóm áp dụng cho mọi repository dùng HVE.',
          '순서가 중요합니다. git init을 실행하고 .gitignore에 규칙을 추가한 다음 처음으로 git add를 실행하세요. HVE를 쓰는 모든 저장소에서 팀이 이 순서를 습관화하면 좋습니다.',
          'ลำดับสำคัญมาก ให้รัน git init ก่อน เพิ่มบรรทัดใน .gitignore แล้วค่อยรัน git add ครั้งแรก ควรให้ทีมทำตามลำดับนี้จนเป็นนิสัยในทุกที่เก็บโค้ดที่ใช้ HVE'
        ),
        T(
          'Explain tool approvals: the client may ask to read or write files or run commands. The practice folder is the safe place to say yes, after reading the request.',
          'Giải thích về phê duyệt công cụ: client có thể xin phép đọc hoặc ghi tệp hoặc chạy lệnh. Thư mục thực hành là nơi an toàn để đồng ý, sau khi đã đọc yêu cầu.',
          '도구 승인 절차를 설명하세요. 클라이언트가 파일 읽기나 쓰기, 명령 실행 권한을 요청할 수 있습니다. 실습 폴더에서는 요청 내용을 읽고 승인해도 안전합니다.',
          'อธิบายการอนุมัติให้ใช้เครื่องมือ ไคลเอนต์อาจขออ่านหรือเขียนไฟล์ หรือรันคำสั่ง ในโฟลเดอร์ฝึกนี้ ให้อ่านคำขอก่อนแล้วจึงอนุมัติได้อย่างปลอดภัย'
        ),
        T(
          'In the Copilot App the skill picker may show the skill with or without a plugin prefix. Either form is fine as long as it runs the rpi skill.',
          'Trong Copilot App, bộ chọn skill có thể hiển thị skill có hoặc không có tiền tố plugin. Dạng nào cũng được miễn là nó chạy skill rpi.',
          'Copilot App의 스킬 선택기에 플러그인 접두사가 표시될 수도 있고 생략될 수도 있습니다. rpi 스킬이 실행되면 어느 쪽이든 괜찮습니다.',
          'ตัวเลือกสกิลใน Copilot App อาจแสดงชื่อสกิลโดยมีหรือไม่มีชื่อปลั๊กอินนำหน้าก็ได้ ขอเพียงเรียกสกิล rpi ได้ก็ใช้ได้ทั้งสองแบบ'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room to read their `{{skill:rpi}}` answer aloud, one sentence about phase=full and one about `{{skill:code-review}}`.',
          'Điểm kiểm tra: mời cả lớp đọc to câu trả lời của `{{skill:rpi}}`, một câu về phase=full và một câu về `{{skill:code-review}}`.',
          '확인: 참가자들에게 `{{skill:rpi}}`의 답변에서 phase=full과 `{{skill:code-review}}`에 관한 문장을 하나씩 소리 내어 읽어 달라고 하세요.',
          'จุดตรวจสอบ: ให้ผู้เข้าร่วมอ่านคำตอบจาก `{{skill:rpi}}` ออกเสียงหนึ่งประโยคเกี่ยวกับ phase=full และอีกหนึ่งประโยคเกี่ยวกับ `{{skill:code-review}}`'
        ),
        T(
          'Checkpoint: ask the room, "Who got an approval prompt, and what did it ask for?"',
          'Điểm kiểm tra: hỏi cả lớp, "Ai nhận được yêu cầu phê duyệt, và nó xin phép làm gì?"',
          '확인: 참가자들에게 “승인 요청을 받은 분이 있나요? 어떤 권한을 요청했나요?”라고 물어보세요.',
          'จุดตรวจสอบ: ถามผู้เข้าร่วมว่า “ใครเห็นข้อความขออนุมัติบ้าง แล้วระบบขอทำอะไร”'
        )
      ]
    },
    steps: [
      {
        id: 'first-rpi-folder',
        title: T('Create the practice folder', 'Tạo thư mục thực hành', '실습 폴더 만들기', 'สร้างโฟลเดอร์ฝึก'),
        why: T(
          'You build Contoso Workshop Assistant in its own empty folder, away from anything important.',
          'Bạn xây Contoso Workshop Assistant trong một thư mục trống riêng, tách khỏi mọi thứ quan trọng.',
          '중요한 파일과 분리된 빈 폴더에서 Contoso Workshop Assistant를 만듭니다.',
          'คุณจะสร้าง Contoso Workshop Assistant ในโฟลเดอร์ว่างแยกจากไฟล์สำคัญ'
        ),
        blocks: [
          {
            type: 'steps',
            items: [
              T('In a terminal, go to a place for practice projects, for example your Documents folder. Do not use a folder that is already a Git project.', 'Trong terminal, đi tới nơi dành cho các dự án thực hành, ví dụ thư mục Documents. Đừng dùng thư mục đã là một dự án Git.', '터미널에서 문서 폴더처럼 실습 프로젝트를 둘 위치로 이동하세요. 이미 Git 프로젝트인 폴더는 사용하지 마세요.', 'ในเทอร์มินัล ให้ไปยังตำแหน่งที่จะเก็บโปรเจกต์ฝึก เช่น โฟลเดอร์ Documents อย่าใช้โฟลเดอร์ที่เป็นโปรเจกต์ Git อยู่แล้ว'),
              T('Run the commands below. They create the folder and go into it.', 'Chạy các lệnh bên dưới. Chúng tạo thư mục và đi vào trong đó.', '아래 명령을 실행하면 폴더가 만들어지고 그 안으로 이동합니다.', 'รันคำสั่งด้านล่างเพื่อสร้างโฟลเดอร์แล้วเข้าไปในโฟลเดอร์นั้น')
            ]
          },
          { type: 'command', label: T('Create and enter `contoso-assistant`', 'Tạo và vào thư mục `contoso-assistant`', '`contoso-assistant` 폴더 만들고 들어가기', 'สร้างและเข้าโฟลเดอร์ `contoso-assistant`'), ref: 'mkdirAssistant' },
          {
            type: 'check',
            id: 'first-rpi-folder-created',
            kind: 'requirement',
            label: T('I created an empty folder named `contoso-assistant` and my terminal is inside it.', 'Tôi đã tạo một thư mục trống tên `contoso-assistant` và terminal của tôi đang ở trong đó.', '`contoso-assistant`라는 빈 폴더를 만들고 터미널에서 해당 폴더로 이동했습니다.', 'ฉันสร้างโฟลเดอร์ว่างชื่อ `contoso-assistant` และเข้าไปในโฟลเดอร์นั้นผ่านเทอร์มินัลแล้ว')
          }
        ]
      },
      {
        id: 'first-rpi-git',
        title: T('Turn the folder into a Git repository', 'Biến thư mục thành repository Git', '폴더를 Git 저장소로 만들기', 'เปลี่ยนโฟลเดอร์เป็นที่เก็บโค้ด Git'),
        why: T(
          'The Review phase reads your Git changes, and you will commit your app later.',
          'Phase Review đọc các thay đổi Git của bạn, và bạn sẽ commit ứng dụng của mình sau đó.',
          'Review 단계에서는 Git 변경 사항을 읽습니다. 나중에 앱도 커밋하게 됩니다.',
          'ขั้น Review จะอ่านการเปลี่ยนแปลงใน Git และคุณจะคอมมิตแอปในภายหลัง'
        ),
        blocks: [
          { type: 'command', label: T('Initialize the repository', 'Khởi tạo repository', '저장소 초기화', 'เริ่มต้นที่เก็บโค้ด'), ref: 'gitInit' },
          { type: 'command', label: T('See its state', 'Xem trạng thái của nó', '저장소 상태 확인', 'ดูสถานะที่เก็บโค้ด'), ref: 'gitStatus' },
          {
            type: 'expect',
            text: T(
              'Git says there are no commits yet. Your branch may be called `main` or `master`; both are fine.',
              'Git cho biết chưa có commit nào. Nhánh của bạn có thể tên `main` hoặc `master`; cả hai đều được.',
              'Git에 아직 커밋이 없다고 표시됩니다. 브랜치 이름은 `main`이나 `master` 중 어느 쪽이든 괜찮습니다.',
              'Git จะแจ้งว่ายังไม่มีคอมมิต ชื่อสาขาจะเป็น `main` หรือ `master` ก็ได้'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('Did you skip the Git identity in module 1?', 'Bạn đã bỏ qua phần Git identity ở module 1?', '모듈 1에서 Git 사용자 정보 설정을 건너뛰셨나요?', 'ข้ามการตั้งค่าข้อมูลประจำตัว Git ในโมดูล 1 ไปหรือเปล่า'),
            text: T(
              'Set your name and email for this repository only, so global settings stay untouched: run `git config user.name "Your Name"` and `git config user.email "you@example.com"` (without `--global`) with your own values.',
              'Hãy đặt tên và email chỉ cho repository này, để cài đặt toàn cục không bị đổi: chạy `git config user.name "Your Name"` và `git config user.email "you@example.com"` (không có `--global`) với giá trị của chính bạn.',
              '전역 설정을 바꾸지 않도록 이 저장소에만 이름과 이메일을 설정하세요. 본인 정보로 바꿔 `git config user.name "Your Name"`과 `git config user.email "you@example.com"`을 실행하세요(`--global` 제외).',
              'ตั้งชื่อและอีเมลเฉพาะที่เก็บโค้ดนี้เพื่อไม่ให้กระทบการตั้งค่าส่วนกลาง รัน `git config user.name "Your Name"` และ `git config user.email "you@example.com"` โดยใช้ข้อมูลของคุณเองและไม่ใส่ `--global`'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-git-initialized',
            kind: 'verify',
            label: T('`git status` shows a new repository with no commits yet.', '`git status` cho thấy một repository mới chưa có commit nào.', '`git status`에 아직 커밋이 없는 새 저장소가 표시됩니다.', '`git status` แสดงที่เก็บโค้ดใหม่ที่ยังไม่มีคอมมิต')
          }
        ]
      },
      {
        id: 'first-rpi-ignore',
        title: T('Keep `.copilot-tracking/` out of Git', 'Giữ `.copilot-tracking/` ngoài Git', 'Git에서 `.copilot-tracking/` 제외하기', 'ตั้งค่าให้ Git ข้าม `.copilot-tracking/`'),
        why: T(
          'HVE saves plans and reviews in `.copilot-tracking/`. They are local working notes, not code you want in your history.',
          'HVE lưu kế hoạch và kết quả review trong `.copilot-tracking/`. Đó là ghi chú làm việc cục bộ, không phải mã nguồn bạn muốn đưa vào lịch sử.',
          'HVE는 계획과 검토 결과를 `.copilot-tracking/`에 저장합니다. 이는 로컬 작업 메모로, 변경 이력에 남길 코드가 아닙니다.',
          'HVE บันทึกแผนและผลการรีวิวไว้ใน `.copilot-tracking/` ข้อมูลเหล่านี้เป็นบันทึกการทำงานในเครื่อง ไม่ใช่โค้ดที่ต้องเก็บในประวัติ'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Do this **before** your first `git add`. The command adds one line to `.gitignore` and creates the file if it does not exist.',
              'Hãy làm việc này **trước** lần `git add` đầu tiên. Lệnh này thêm một dòng vào `.gitignore` và tạo tệp nếu chưa có.',
              '첫 `git add`를 실행하기 **전에** 이 단계를 진행하세요. 아래 명령은 `.gitignore`에 한 줄을 추가하며 파일이 없으면 새로 만듭니다.',
              'ทำขั้นตอนนี้**ก่อน**รัน `git add` ครั้งแรก คำสั่งนี้จะเพิ่มหนึ่งบรรทัดใน `.gitignore` และสร้างไฟล์ให้หากยังไม่มี'
            )
          },
          { type: 'command', label: T('Add the ignore rule', 'Thêm quy tắc bỏ qua', '무시 규칙 추가', 'เพิ่มกฎให้ Git ข้ามโฟลเดอร์'), byOs: HVE.refs.items.gitignoreAppend.byOs },
          { type: 'command', label: T('Check that Git will ignore the folder', 'Kiểm tra Git sẽ bỏ qua thư mục', 'Git이 폴더를 무시할지 확인하기', 'ตรวจสอบว่า Git จะข้ามโฟลเดอร์นี้'), ref: 'gitCheckIgnore' },
          {
            type: 'expect',
            text: T(
              'The check prints the rule that matches, for example `.gitignore:1:.copilot-tracking/`. If it prints nothing, the rule is missing.',
              'Lệnh kiểm tra in ra quy tắc khớp, ví dụ `.gitignore:1:.copilot-tracking/`. Nếu nó không in gì, quy tắc đang bị thiếu.',
              '확인 명령을 실행하면 `.gitignore:1:.copilot-tracking/`처럼 일치하는 규칙이 출력됩니다. 아무것도 나오지 않으면 규칙이 빠진 것입니다.',
              'คำสั่งตรวจสอบจะแสดงกฎที่ตรงกัน เช่น `.gitignore:1:.copilot-tracking/` หากไม่มีผลลัพธ์ แสดงว่ายังขาดกฎนี้'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-ignore-added',
            kind: 'requirement',
            label: T('I added `.copilot-tracking/` to `.gitignore`.', 'Tôi đã thêm `.copilot-tracking/` vào `.gitignore`.', '`.gitignore`에 `.copilot-tracking/`을 추가했습니다.', 'ฉันเพิ่ม `.copilot-tracking/` ใน `.gitignore` แล้ว')
          },
          {
            type: 'check',
            id: 'first-rpi-ignore-verified',
            kind: 'verify',
            label: T('`git check-ignore` printed the matching rule.', '`git check-ignore` đã in ra quy tắc khớp.', '`git check-ignore`가 일치하는 규칙을 출력했습니다.', '`git check-ignore` แสดงกฎที่ตรงกันแล้ว')
          }
        ]
      },
      {
        id: 'first-rpi-open',
        title: T('Open the folder in your client', 'Mở thư mục trong client của bạn', '클라이언트에서 폴더 열기', 'เปิดโฟลเดอร์ในไคลเอนต์'),
        why: T(
          'HVE works on the folder your client has open.',
          'HVE làm việc trên thư mục mà client của bạn đang mở.',
          'HVE는 클라이언트에서 열어 둔 폴더에서 작업합니다.',
          'HVE ทำงานในโฟลเดอร์ที่เปิดไว้ในไคลเอนต์'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong ứng dụng Copilot qua lượt pilot của người hướng dẫn. Client CLI và VS Code chưa được chạy thử.',
            '진행자 시범 실습에서 Copilot 앱으로 검증했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ทดสอบในแอป Copilot ระหว่างการทดลองสอนของวิทยากรแล้ว แต่ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('In the Copilot App, open the `contoso-assistant` folder as your project.', 'Trong Copilot App, mở thư mục `contoso-assistant` làm dự án của bạn.', 'Copilot App에서 `contoso-assistant` 폴더를 프로젝트로 여세요.', 'ใน Copilot App ให้เปิดโฟลเดอร์ `contoso-assistant` เป็นโปรเจกต์'),
                    T('Start a **new session** in that project so the installed plugin is loaded.', 'Bắt đầu một **phiên mới** trong dự án đó để plugin đã cài được nạp.', '설치한 플러그인을 불러오도록 해당 프로젝트에서 **새 세션**을 시작하세요.', 'เริ่ม**เซสชันใหม่**ในโปรเจกต์นั้นเพื่อโหลดปลั๊กอินที่ติดตั้งไว้')
                  ]
                },
                {
                  type: 'check',
                  id: 'first-rpi-open-app',
                  kind: 'verify',
                  label: T('My app session is open in the `contoso-assistant` folder.', 'Phiên trong app của tôi đang mở ở thư mục `contoso-assistant`.', '앱에서 `contoso-assistant` 폴더로 세션을 열었습니다.', 'ฉันเปิดเซสชันในแอปที่โฟลเดอร์ `contoso-assistant` แล้ว')
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('Make sure your terminal is still inside `contoso-assistant`.', 'Đảm bảo terminal của bạn vẫn đang ở trong `contoso-assistant`.', '터미널의 현재 위치가 여전히 `contoso-assistant`인지 확인하세요.', 'ตรวจสอบว่าเทอร์มินัลยังอยู่ใน `contoso-assistant`'),
                    T('Run `copilot` there. The folder you start it in is the folder it works on.', 'Chạy `copilot` tại đó. Thư mục bạn khởi chạy nó chính là thư mục nó làm việc.', '그곳에서 `copilot`을 실행하세요. 실행한 폴더가 작업 폴더가 됩니다.', 'รัน `copilot` ที่นั่น โปรแกรมจะทำงานในโฟลเดอร์ที่คุณเริ่มรัน')
                  ]
                },
                { type: 'command', label: T('Start Copilot CLI in the folder', 'Khởi động Copilot CLI trong thư mục', '폴더에서 Copilot CLI 시작하기', 'เริ่ม Copilot CLI ในโฟลเดอร์'), ref: 'cliStart' },
                {
                  type: 'check',
                  id: 'first-rpi-open-cli',
                  kind: 'verify',
                  label: T('I started `copilot` from inside the `contoso-assistant` folder.', 'Tôi đã chạy `copilot` từ bên trong thư mục `contoso-assistant`.', '`contoso-assistant` 폴더 안에서 `copilot`을 실행했습니다.', 'ฉันเริ่ม `copilot` จากในโฟลเดอร์ `contoso-assistant` แล้ว')
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('In VS Code choose **File > Open Folder** and select `contoso-assistant`.', 'Trong VS Code chọn **File > Open Folder** và chọn `contoso-assistant`.', 'VS Code에서 **File > Open Folder**를 선택한 다음 `contoso-assistant`를 선택하세요.', 'ใน VS Code ให้เลือก **File > Open Folder** แล้วเลือก `contoso-assistant`'),
                    T('Start a **new chat** and check that the title begins with **Copilot**, not **Local**.', 'Bắt đầu một **cuộc chat mới** và kiểm tra tiêu đề bắt đầu bằng **Copilot**, không phải **Local**.', '**새 채팅**을 시작하고 제목이 **Local**이 아닌 **Copilot**으로 시작하는지 확인하세요.', 'เริ่ม**แชตใหม่** แล้วตรวจสอบว่าชื่อแชตขึ้นต้นด้วย **Copilot** ไม่ใช่ **Local**')
                  ]
                },
                {
                  type: 'check',
                  id: 'first-rpi-open-vscode',
                  kind: 'verify',
                  label: T('VS Code has `contoso-assistant` open and my chat title starts with **Copilot**.', 'VS Code đang mở `contoso-assistant` và tiêu đề chat của tôi bắt đầu bằng **Copilot**.', 'VS Code에서 `contoso-assistant`가 열려 있고 채팅 제목이 **Copilot**으로 시작합니다.', 'VS Code เปิด `contoso-assistant` อยู่และชื่อแชตของฉันขึ้นต้นด้วย **Copilot**')
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Your client may ask whether you trust this folder. It is your own empty practice folder, so trusting it is fine.',
              'Client có thể hỏi bạn có tin cậy thư mục này không. Đây là thư mục thực hành trống của chính bạn, nên có thể tin cậy.',
              '클라이언트에서 이 폴더를 신뢰할지 물어볼 수 있습니다. 직접 만든 빈 실습 폴더이므로 신뢰해도 괜찮습니다.',
              'ไคลเอนต์อาจถามว่าคุณเชื่อถือโฟลเดอร์นี้หรือไม่ เนื่องจากเป็นโฟลเดอร์ฝึกว่างที่คุณสร้างเอง จึงเลือกเชื่อถือได้'
            )
          }
        ]
      },
      {
        id: 'first-rpi-verify',
        title: T('Send your first `{{skill:rpi}}` prompt', 'Gửi prompt `{{skill:rpi}}` đầu tiên', '첫 `{{skill:rpi}}` 프롬프트 보내기', 'ส่งพรอมต์ `{{skill:rpi}}` ครั้งแรก'),
        why: T(
          'This prompt only asks a question. It proves the skill loads and answers, without starting any work.',
          'Prompt này chỉ đặt một câu hỏi. Nó chứng minh skill nạp được và trả lời được, mà không bắt đầu công việc nào.',
          '이 프롬프트는 질문만 합니다. 작업을 시작하지 않고도 스킬이 로드되고 응답하는지 확인할 수 있습니다.',
          'พรอมต์นี้ใช้ถามคำถามเท่านั้น เพื่อยืนยันว่าสกิลโหลดและตอบได้โดยไม่เริ่มทำงาน'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong ứng dụng Copilot qua lượt pilot của người hướng dẫn. Client CLI và VS Code chưa được chạy thử.',
            '진행자 시범 실습에서 Copilot 앱으로 검증했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ทดสอบในแอป Copilot ระหว่างการทดลองสอนของวิทยากรแล้ว แต่ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlGettingStarted',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'prompt',
            label: T('Verification prompt', 'Prompt kiểm tra', '확인용 프롬프트', 'พรอมต์ทดสอบ'),
            text: T(
              '{{skill:rpi}} I am learning HVE Core. Explain when to use phase=full, when a single phase such as phase=plan or phase=research is enough, and when to use {{skill:code-review}} instead. Do not start a task yet.',
              '{{skill:rpi}} Tôi đang học HVE Core. Hãy giải thích khi nào dùng phase=full, khi nào chỉ cần một phase riêng lẻ như phase=plan hoặc phase=research, và khi nào nên dùng {{skill:code-review}} thay thế. Chưa bắt đầu tác vụ nào cả.',
              '{{skill:rpi}} HVE Core를 배우고 있습니다. 언제 phase=full을 쓰고, 언제 phase=plan이나 phase=research 같은 단일 단계로 충분한지, 또 언제 대신 {{skill:code-review}}를 써야 하는지 설명해 주세요. 아직 작업을 시작하지 마세요.',
              '{{skill:rpi}} ฉันกำลังเรียนรู้ HVE Core ช่วยอธิบายว่าเมื่อไรควรใช้ phase=full เมื่อไรใช้เพียงขั้นตอนเดียวอย่าง phase=plan หรือ phase=research ก็พอ และเมื่อไรควรใช้ {{skill:code-review}} แทน ยังไม่ต้องเริ่มงาน'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'callout',
                  kind: 'tip',
                  title: T('Copilot App: picking the skill', 'Copilot App: chọn skill', 'Copilot App: 스킬 선택하기', 'Copilot App: เลือกสกิล'),
                  text: T(
                    'If typing `{{skill:rpi}}` does not insert the skill, choose the `rpi` skill from the skill list, then type the rest of the message. If your app lists it with a plugin prefix, such as `/hve-core:rpi`, use that form.',
                    'Nếu gõ `{{skill:rpi}}` không chèn được skill, hãy chọn skill `rpi` từ danh sách skill rồi gõ phần còn lại của tin nhắn. Nếu app liệt kê nó kèm tiền tố plugin, như `/hve-core:rpi`, hãy dùng dạng đó.',
                    '`{{skill:rpi}}`를 입력해도 스킬이 삽입되지 않으면 스킬 목록에서 `rpi`를 선택한 뒤 나머지 메시지를 입력하세요. 앱에 `/hve-core:rpi`처럼 플러그인 접두사가 붙어 있으면 그 형식을 사용하세요.',
                    'หากพิมพ์ `{{skill:rpi}}` แล้วสกิลไม่แทรกลงในข้อความ ให้เลือก `rpi` จากรายการสกิลแล้วพิมพ์ข้อความที่เหลือ หากแอปแสดงชื่อปลั๊กอินนำหน้า เช่น `/hve-core:rpi` ให้ใช้รูปแบบนั้น'
                  )
                }
              ],
              cli: [],
              vscode: []
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Read each approval prompt', 'Đọc từng yêu cầu phê duyệt', '승인 요청을 하나씩 읽기', 'อ่านคำขออนุมัติทุกครั้ง'),
            text: T(
              'Copilot may ask permission to read or write files or run a command. This practice folder is the right place to allow it, but read what it asks for before you accept.',
              'Copilot có thể xin phép đọc hoặc ghi tệp hoặc chạy một lệnh. Thư mục thực hành này là nơi phù hợp để cho phép, nhưng hãy đọc nội dung yêu cầu trước khi đồng ý.',
              'Copilot이 파일을 읽거나 쓰거나 명령을 실행할 권한을 요청할 수 있습니다. 이 실습 폴더에서는 허용해도 좋지만 승인하기 전에 요청 내용을 읽어 보세요.',
              'Copilot อาจขอสิทธิ์อ่านหรือเขียนไฟล์ หรือรันคำสั่ง คุณอนุญาตได้ในโฟลเดอร์ฝึกนี้ แต่ควรอ่านคำขอก่อนยอมรับ'
            )
          },
          {
            type: 'expect',
            scene: 'skill-list',
            text: T(
              'Copilot explains the three choices: a full resumable run (`phase=full`), a single phase for a narrow job, and `{{skill:code-review}}` for an independent review of existing changes. Its wording will differ from run to run.',
              'Copilot giải thích ba lựa chọn: chạy đầy đủ có thể tiếp tục (`phase=full`), một phase riêng lẻ cho việc hẹp, và `{{skill:code-review}}` để review độc lập các thay đổi có sẵn. Cách diễn đạt sẽ khác nhau giữa các lần chạy.',
              'Copilot이 세 가지 선택지를 설명합니다. 재개할 수 있는 전체 실행(`phase=full`), 범위가 좁은 작업을 위한 단일 단계, 기존 변경 사항을 독립적으로 검토하는 `{{skill:code-review}}`입니다. 표현은 실행할 때마다 달라집니다.',
              'Copilot จะอธิบายสามทางเลือก ได้แก่ การรันครบทุกขั้นแบบกลับมาทำต่อได้ (`phase=full`) การรันขั้นเดียวสำหรับงานขอบเขตแคบ และ `{{skill:code-review}}` สำหรับรีวิวการเปลี่ยนแปลงที่มีอยู่อย่างอิสระ ถ้อยคำจะแตกต่างกันไปในแต่ละครั้ง'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-verify-sent',
            kind: 'requirement',
            label: T('I sent the verification prompt in my `contoso-assistant` session.', 'Tôi đã gửi prompt kiểm tra trong phiên `contoso-assistant` của mình.', '`contoso-assistant` 세션에서 확인용 프롬프트를 보냈습니다.', 'ฉันส่งพรอมต์ทดสอบในเซสชัน `contoso-assistant` แล้ว')
          },
          {
            type: 'check',
            id: 'first-rpi-verify-answer',
            kind: 'verify',
            label: T(
              'The answer tells apart a full run, a single phase, and `{{skill:code-review}}`.',
              'Câu trả lời phân biệt được chạy đầy đủ, một phase riêng lẻ và `{{skill:code-review}}`.',
              '응답에서 전체 실행, 단일 단계, `{{skill:code-review}}`의 차이를 설명합니다.',
              'คำตอบอธิบายความแตกต่างระหว่างการรันครบทุกขั้น การรันขั้นเดียว และ `{{skill:code-review}}`'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('No useful answer?', 'Không có câu trả lời hữu ích?', '유용한 답변을 받지 못했나요?', 'ไม่ได้คำตอบที่เป็นประโยชน์ใช่ไหม'),
            text: T(
              'Go back to the check in module 2: is `rpi` listed when you type a slash? If not, fix that first. If it is, start a new session and send the prompt again.',
              'Hãy quay lại bước kiểm tra ở module 2: `rpi` có trong danh sách khi bạn gõ dấu gạch chéo không? Nếu không, hãy sửa việc đó trước. Nếu có, hãy bắt đầu phiên mới và gửi lại prompt.',
              '모듈 2의 확인 단계로 돌아가 슬래시를 입력하면 `rpi`가 표시되는지 보세요. 표시되지 않으면 먼저 그 문제를 해결하세요. 표시되면 새 세션을 시작하고 프롬프트를 다시 보내세요.',
              'กลับไปตรวจตามโมดูล 2 เมื่อพิมพ์เครื่องหมายทับแล้วเห็น `rpi` ในรายการไหม หากไม่เห็น ให้แก้ปัญหานี้ก่อน หากเห็น ให้เริ่มเซสชันใหม่แล้วส่งพรอมต์อีกครั้ง'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Getting started with HVE Core', 'Bắt đầu với HVE Core', 'HVE Core 시작하기', 'เริ่มต้นใช้งาน HVE Core'), url: U('urlGettingStarted') }]
          }
        ]
      },
      {
        id: 'first-rpi-session-log',
        optional: true,
        title: T('Optional: read what your first `{{skill:rpi}}` did in the Session Log', 'Tùy chọn: đọc `{{skill:rpi}}` đầu tiên đã làm gì trong Session Log', '선택 사항: Session Log에서 첫 `{{skill:rpi}}` 실행 내역 읽기', 'ไม่บังคับ: ดูว่า `{{skill:rpi}}` ทำอะไรในครั้งแรกจาก Session Log'),
        summary: T(
          'The Session Log canvas shows prompts, tool calls, and context use. Skip this step to stay in plain chat.',
          'Canvas Session Log hiển thị prompt, lệnh gọi tool và mức dùng context. Bỏ qua bước này để dùng chat thông thường.',
          'Session Log 캔버스에는 프롬프트, 도구 호출, 컨텍스트 사용 내역이 표시됩니다. 일반 채팅만 사용하려면 이 단계를 건너뛰세요.',
          'แคนวาส Session Log แสดงพรอมต์ การเรียกเครื่องมือ และการใช้บริบท ข้ามขั้นตอนนี้ได้หากต้องการใช้แชตอย่างเดียว'
        ),
        why: T(
          'You can see what Copilot actually did, not only what it said. That is the fastest way to learn how HVE works under the hood.',
          'Bạn thấy được Copilot thực sự đã làm gì, chứ không chỉ những gì nó nói. Đó là cách nhanh nhất để hiểu HVE hoạt động bên trong ra sao.',
          'Copilot이 말한 내용뿐 아니라 실제로 무엇을 했는지도 볼 수 있습니다. HVE의 내부 작동 방식을 익히는 가장 빠른 방법입니다.',
          'คุณจะเห็นทั้งสิ่งที่ Copilot บอกและสิ่งที่ทำจริง นี่เป็นวิธีที่เร็วที่สุดในการเรียนรู้ว่า HVE ทำงานเบื้องหลังอย่างไร'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the Session Log guide. The canvas was opened in the Copilot app on a live session and its tabs, tool call cards, and inspector were read. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn Session Log. Canvas đã được mở trong ứng dụng Copilot trên một phiên đang chạy và các tab, thẻ lệnh gọi tool và bảng inspector đã được đọc. Client CLI và VS Code chưa được chạy.',
            'Session Log 가이드와 대조해 확인했습니다. Copilot 앱의 진행 중인 세션에서 캔버스를 열어 탭, 도구 호출 카드, 검사기 내용을 확인했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจเทียบกับคู่มือ Session Log แล้ว โดยเปิดแคนวาสในเซสชันที่ใช้งานอยู่ในแอป Copilot และดูแท็บ การ์ดเรียกเครื่องมือ และแผงตรวจสอบ ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvasSessionLog',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Canvases must be on for your client. If you skipped the [optional canvas check](#install-canvas-check), do that first. Then ask Copilot to open the Session Log canvas. It opens on your current session and refreshes while you look at it.',
              'Canvas phải được bật cho client của bạn. Nếu bạn đã bỏ qua [bước kiểm tra canvas tùy chọn](#install-canvas-check), hãy làm bước đó trước. Sau đó nhờ Copilot mở canvas Session Log. Nó mở ở phiên hiện tại của bạn và tự làm mới khi bạn đang xem.',
              '클라이언트에서 캔버스를 켜야 합니다. [선택 사항인 캔버스 확인](#install-canvas-check)을 건너뛰었다면 먼저 확인하세요. 그런 다음 Copilot에 Session Log 캔버스를 열어 달라고 요청하세요. 현재 세션이 열리고 보는 동안 내용이 갱신됩니다.',
              'ต้องเปิดใช้แคนวาสในไคลเอนต์ หากข้าม[การตรวจสอบแคนวาสที่ไม่บังคับ](#install-canvas-check) ให้ทำส่วนนั้นก่อน จากนั้นขอให้ Copilot เปิดแคนวาส Session Log แคนวาสจะแสดงเซสชันปัจจุบันและอัปเดตขณะที่คุณดู'
            )
          },
          {
            type: 'prompt',
            label: T('Open the Session Log', 'Mở Session Log', 'Session Log 열기', 'เปิด Session Log'),
            text: T(
              'Open the Session Log canvas.',
              'Hãy mở canvas Session Log.',
              'Session Log 캔버스를 열어 주세요.',
              'ช่วยเปิดแคนวาส Session Log'
            )
          },
          {
            type: 'canvas',
            canvas: 'session-log',
            source: 'urlCanvasSessionLog',
            view: T('Outline, transcript, and Activity', 'Outline, bản ghi và Activity', 'Outline, 대화 기록, Activity', 'Outline บันทึกการสนทนา และ Activity'),
            role: T(
              'It lays out your first `{{skill:rpi}}` session as a log: your prompt, what Copilot called, and what it was given.',
              'Nó trình bày phiên `{{skill:rpi}}` đầu tiên của bạn dưới dạng nhật ký: prompt của bạn, những gì Copilot đã gọi và những gì nó được cung cấp.',
              '첫 `{{skill:rpi}}` 세션에서 보낸 프롬프트, Copilot이 호출한 항목, Copilot이 받은 정보가 로그로 표시됩니다.',
              'บันทึกเซสชัน `{{skill:rpi}}` ครั้งแรกจะแสดงพรอมต์ของคุณ สิ่งที่ Copilot เรียกใช้ และข้อมูลที่ได้รับ'
            ),
            scene: 'session-log',
            parts: HVE.legends['session-log'],
            doIt: [
              T('Ask Copilot to open the Session Log canvas with the prompt above.', 'Nhờ Copilot mở canvas Session Log bằng prompt ở trên.', '위 프롬프트로 Copilot에 Session Log 캔버스를 열어 달라고 요청하세요.', 'ใช้พรอมต์ด้านบนเพื่อขอให้ Copilot เปิดแคนวาส Session Log'),
              T('Find your verification prompt in the transcript, then open a tool call card if there is one.', 'Tìm prompt kiểm tra của bạn trong bản ghi, rồi mở một thẻ lệnh gọi tool nếu có.', '대화 기록에서 확인용 프롬프트를 찾고 도구 호출 카드가 있으면 열어 보세요.', 'หาพรอมต์ทดสอบในบันทึกการสนทนา แล้วเปิดการ์ดเรียกเครื่องมือหากมี'),
              T('Open **Context** in the inspector and look at what Copilot was given.', 'Mở **Context** trong inspector và xem những gì Copilot được cung cấp.', '검사기에서 **Context**를 열어 Copilot이 어떤 정보를 받았는지 확인하세요.', 'เปิด **Context** ในแผงตรวจสอบแล้วดูว่า Copilot ได้รับข้อมูลอะไรบ้าง')
            ],
            fallback: T(
              'Ask Copilot in the chat which tools it called and which skills it loaded in this session. The answer is a summary from the model, not the full log.',
              'Hãy hỏi Copilot trong chat nó đã gọi những tool nào và nạp những skill nào trong phiên này. Câu trả lời chỉ là bản tóm tắt từ model, không phải toàn bộ nhật ký.',
              '채팅에서 Copilot에 이번 세션에서 어떤 도구를 호출하고 어떤 스킬을 불러왔는지 물어보세요. 답변은 전체 로그가 아니라 모델이 작성한 요약입니다.',
              'ถาม Copilot ในแชตว่าเซสชันนี้เรียกเครื่องมือใดและโหลดสกิลใดบ้าง คำตอบเป็นข้อมูลสรุปจากโมเดล ไม่ใช่บันทึกฉบับเต็ม'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('It can show private content', 'Nó có thể hiển thị nội dung riêng tư', '비공개 내용이 표시될 수 있습니다', 'อาจแสดงเนื้อหาส่วนตัว'),
            text: T(
              'The log shows what is in your sessions, including prompts and file contents, and **Sessions** can list your other sessions. Do not share your screen or a screenshot of it without checking what is visible first.',
              'Nhật ký hiển thị những gì có trong các phiên của bạn, kể cả prompt và nội dung tệp, và **Sessions** có thể liệt kê các phiên khác của bạn. Đừng chia sẻ màn hình hay ảnh chụp màn hình của nó khi chưa kiểm tra những gì đang hiển thị.',
              '로그에는 프롬프트와 파일 내용을 비롯한 세션 정보가 표시되고 **Sessions**에는 다른 세션도 나열될 수 있습니다. 화면이나 스크린샷을 공유하기 전에 반드시 무엇이 보이는지 확인하세요.',
              'บันทึกจะแสดงข้อมูลในเซสชัน รวมถึงพรอมต์และเนื้อหาไฟล์ ส่วน **Sessions** อาจแสดงเซสชันอื่นของคุณด้วย อย่าแชร์หน้าจอหรือภาพหน้าจอโดยไม่ตรวจสอบก่อนว่ามีอะไรปรากฏอยู่บ้าง'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('If your first prompt made no tool calls', 'Nếu prompt đầu tiên không gọi tool nào', '첫 프롬프트에서 도구를 호출하지 않았다면', 'หากพรอมต์แรกไม่ได้เรียกเครื่องมือ'),
            text: T(
              'That is fine. The prompt only asked a question, so the log may show just your prompt and the answer.',
              'Không sao. Prompt chỉ đặt một câu hỏi, nên nhật ký có thể chỉ hiển thị prompt của bạn và câu trả lời.',
              '괜찮습니다. 질문만 했으므로 로그에 프롬프트와 답변만 표시될 수 있습니다.',
              'ไม่เป็นไร พรอมต์นี้แค่ถามคำถาม บันทึกจึงอาจมีเพียงพรอมต์และคำตอบ'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log', 'Session Log 캔버스 가이드', 'คู่มือแคนวาส Session Log'), url: U('urlCanvasSessionLog') }]
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-open',
            kind: 'requirement',
            label: T(
              'I turned canvases on for my client, or I chose to stay in plain chat.',
              'Tôi đã bật canvas cho client của mình, hoặc tôi chọn ở lại với chat thông thường.',
              '클라이언트에서 캔버스를 켰거나 일반 채팅만 사용하기로 했습니다.',
              'ฉันเปิดใช้แคนวาสในไคลเอนต์หรือเลือกใช้แชตอย่างเดียวแล้ว'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-prompt',
            kind: 'verify',
            label: T(
              'I found my first prompt in the log and can tell which parts are mine and which are Copilot\'s.',
              'Tôi tìm thấy prompt đầu tiên của mình trong nhật ký và phân biệt được phần nào của tôi, phần nào của Copilot.',
              '로그에서 첫 프롬프트를 찾았고 제가 작성한 부분과 Copilot이 작성한 부분을 구분할 수 있습니다.',
              'ฉันพบพรอมต์แรกในบันทึกและแยกได้ว่าส่วนไหนเป็นของฉันและส่วนไหนเป็นของ Copilot'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-context',
            kind: 'verify',
            label: T(
              'I opened **Context** and saw what Copilot is given, such as tools and skills.',
              'Tôi đã mở **Context** và thấy những gì Copilot được cung cấp, như tool và skill.',
              '**Context**를 열어 도구와 스킬 등 Copilot에 제공되는 내용을 확인했습니다.',
              'ฉันเปิด **Context** และเห็นสิ่งที่ระบบส่งให้ Copilot เช่น เครื่องมือและสกิล'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
