/* M10: share HVE Core with a team, keep it updated, fix common problems, learn the vocabulary, and pick next steps. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var T = HVE.text;
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'team',
    group: 'hero',
    title: { en: 'Team adoption and next steps', vi: 'Đưa HVE Core vào nhóm và chọn bước tiếp theo', ko: '팀 도입과 다음 단계', th: 'การนำไปใช้ในทีมและขั้นตอนถัดไป' },
    summary: {
      en: 'Share HVE Core with your team the careful way, keep it updated, fix common problems, learn the vocabulary, and pick where to go next.',
      vi: 'Tìm hiểu cách chia sẻ HVE Core với nhóm sao cho phù hợp, cập nhật phiên bản và xử lý các sự cố thường gặp. Sau đó, làm quen với các thuật ngữ và chọn bước tiếp theo.',
      ko: 'HVE Core를 팀에 도입하기 전에 무엇을 검토해야 하는지 알아보고, 업데이트 방법과 자주 겪는 문제의 해결 방법을 익힙니다. 주요 용어를 살펴본 뒤 다음에 할 일을 정하세요.',
      th: 'เรียนรู้สิ่งที่ควรตรวจสอบก่อนแชร์ HVE Core ให้ทีม วิธีอัปเดตและแก้ปัญหาที่พบบ่อย จากนั้นทำความรู้จักคำศัพท์และเลือกว่าจะทำอะไรต่อ'
    },
    goal: T(
      'Know how to offer HVE Core to a team, keep it updated, fix common problems, and choose the first real task for RPI.',
      'Biết cách đề xuất HVE Core với nhóm, cập nhật phiên bản, xử lý sự cố thường gặp và chọn công việc thực tế đầu tiên để áp dụng RPI.',
      '팀에 HVE Core를 제안하고 최신 상태로 유지하며 일반적인 문제를 해결하는 방법을 익히고 RPI를 처음 적용할 실제 작업을 고릅니다.',
      'เรียนรู้วิธีเสนอ HVE Core ให้ทีม อัปเดตให้ทันสมัย แก้ปัญหาที่พบบ่อย และเลือกงานจริงงานแรกที่จะใช้ RPI'
    ),
    produces: [
      T('A local .github/copilot/settings.json in your practice folder', 'Một tệp .github/copilot/settings.json cục bộ trong thư mục thực hành', '실습 폴더의 로컬 .github/copilot/settings.json 파일', 'ไฟล์ .github/copilot/settings.json ในโฟลเดอร์ฝึกบนเครื่อง'),
      T('A written choice: follow main or pin a tag, and one real task for RPI', 'Ghi lại lựa chọn theo main hay ghim tag và một việc thực tế để áp dụng RPI', 'main을 따라갈지 태그로 버전을 고정할지에 대한 결정 기록과 RPI를 적용할 실제 작업 한 가지', 'บันทึกว่าจะติดตาม main หรือตรึงแท็ก พร้อมงานจริงหนึ่งงานที่จะใช้ RPI')
    ],
    needs: [
      T('HVE Core installed on your route (Module 2)', 'HVE Core đã được cài trên route của bạn (Module 2)', '선택한 실습 환경에 HVE Core 설치 완료(모듈 2)', 'ติดตั้ง HVE Core ในช่องทางที่เลือกแล้ว (โมดูล 2)'),
      T('A practice folder; you do not need to commit anything', 'Một thư mục thực hành; bạn không cần commit gì cả', '실습 폴더(커밋할 필요 없음)', 'โฟลเดอร์ฝึก ไม่ต้องคอมมิตอะไร')
    ],
    done: [
      T('You can say what the settings file offers and who should review it', 'Bạn giải thích được tệp cấu hình đề xuất những gì và ai nên review nội dung đó', '설정 파일이 무엇을 제공하고 누가 검토해야 하는지 설명할 수 있음', 'อธิบายได้ว่าไฟล์การตั้งค่าเสนออะไรและใครควรตรวจ'),
      T('You can explain Plan, Implement, Review and Follow-up in one sentence each', 'Bạn giải thích được Plan, Implement, Review và Follow-up, mỗi phần một câu', 'Plan, Implement, Review, Follow-up을 각각 한 문장으로 설명할 수 있음', 'อธิบาย Plan, Implement, Review และ Follow-up ได้ขั้นตอนละหนึ่งประโยค')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        {
          en: 'A committed `.github/copilot/settings.json` offers the HVE Core marketplace and plugin to everyone who opens the repository, so the team reviews the content first and commits second.',
          vi: 'Khi nhóm commit `.github/copilot/settings.json`, bất kỳ ai mở repository cũng sẽ được đề xuất dùng marketplace và plugin HVE Core. Vì thế, cả nhóm cần review nội dung trước khi commit.',
          ko: '`.github/copilot/settings.json`을 커밋하면 저장소를 여는 모든 사람에게 HVE Core 마켓플레이스와 플러그인을 사용하라는 제안이 표시됩니다. 따라서 커밋하기 전에 팀에서 먼저 내용을 검토해야 합니다.',
          th: 'เมื่อคอมมิต `.github/copilot/settings.json` แล้ว ระบบจะแนะนำให้ทุกคนที่เปิดที่เก็บใช้มาร์เก็ตเพลสและปลั๊กอิน HVE Core ทีมจึงควรตรวจเนื้อหาให้เรียบร้อยก่อนคอมมิต'
        },
        {
          en: 'Everyone can turn the plugin off on the Plugins page, enterprise-managed settings take precedence, and the All plugin must never be combined with focused plugins.',
          vi: 'Mỗi người có thể tắt plugin trên trang Plugins. Cấu hình do doanh nghiệp quản lý luôn được ưu tiên. Không bao giờ dùng chung plugin All với các plugin chuyên biệt.',
          ko: '각자 Plugins 페이지에서 플러그인을 끌 수 있습니다. 기업에서 관리하는 설정이 우선하며 All 플러그인과 분야별 플러그인을 함께 사용하면 안 됩니다.',
          th: 'แต่ละคนปิดปลั๊กอินได้ที่หน้า Plugins การตั้งค่าที่องค์กรจัดการมีผลเหนือกว่าการตั้งค่าในที่เก็บ และห้ามใช้ปลั๊กอิน All ร่วมกับปลั๊กอินเฉพาะทาง'
        },
        {
          en: 'HVE Core changes quickly: pin a tag when the team needs one stable version, update on purpose, and expect older tags, the Stable and Prerelease catalogs, and the VS Code extension to differ from this lab.',
          vi: 'HVE Core thay đổi nhanh. Khi nhóm cần một phiên bản ổn định, hãy ghim tag và chủ động chọn thời điểm cập nhật. Lưu ý rằng các tag cũ, catalog Stable và Prerelease cũng như extension VS Code có thể khác với phiên bản dùng trong bài thực hành này.',
          ko: 'HVE Core는 빠르게 바뀝니다. 팀에 안정적인 단일 버전이 필요하면 태그로 고정하고 계획적으로 업데이트하세요. 이전 태그, Stable 및 Prerelease 카탈로그, VS Code 확장은 이 실습과 다를 수 있습니다.',
          th: 'HVE Core เปลี่ยนเร็ว หากทีมต้องใช้เวอร์ชันเดียวที่คงที่ ให้ตรึงแท็กและวางแผนอัปเดต แท็กเก่า แค็ตตาล็อก Stable และ Prerelease รวมถึงส่วนขยาย VS Code อาจต่างจากแล็บนี้'
        },
        {
          en: 'Most problems come from the wrong harness, a session that has not reloaded, or a duplicate install. The troubleshooting table covers them.',
          vi: 'Phần lớn sự cố xảy ra do chọn sai harness, chưa tải lại phiên hoặc cài trùng plugin. Bảng xử lý sự cố có hướng dẫn cho cả ba trường hợp.',
          ko: '대부분의 문제는 잘못된 하네스, 다시 로드하지 않은 세션, 중복 설치 때문에 생깁니다. 문제 해결 표에서 확인하세요.',
          th: 'ปัญหาส่วนใหญ่เกิดจากใช้ฮาร์เนสผิด ยังไม่ได้โหลดเซสชันใหม่ หรือติดตั้งซ้ำ ดูวิธีแก้ในตารางแก้ไขปัญหา'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which one real team task you will try RPI on first, and who owns it.',
          vi: 'Điểm kiểm tra: hỏi cả lớp xem nhóm sẽ thử áp dụng RPI cho công việc thực tế nào trước tiên và ai sẽ phụ trách công việc đó.',
          ko: '확인 질문: 팀의 실제 작업 중 무엇에 RPI를 먼저 적용할지, 담당자는 누구인지 참가자들에게 물어보세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมว่าทีมจะทดลองใช้ RPI กับงานจริงชิ้นไหนก่อน และใครจะรับผิดชอบงานนั้น'
        },
        {
          en: 'Checkpoint: ask the room what the team policy is for committing `.github/copilot/settings.json`: who reviews it, All or focused plugins, and `main` or a pinned tag.',
          vi: 'Điểm kiểm tra: hỏi cả lớp chính sách của nhóm khi commit `.github/copilot/settings.json` là gì: ai review, dùng plugin All hay plugin chuyên biệt, và theo `main` hay một tag đã ghim.',
          ko: '확인 질문: `.github/copilot/settings.json` 커밋에 관한 팀 방침을 물어보세요. 누가 검토하고, All과 분야별 플러그인 중 무엇을 쓰며, `main`을 따라갈지 태그로 고정할지 확인하세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมถึงนโยบายทีมในการคอมมิต `.github/copilot/settings.json` ใครตรวจ ใช้ All หรือปลั๊กอินเฉพาะด้าน และติดตาม `main` หรือตรึงแท็ก'
        },
        {
          en: 'Checkpoint: ask one person to explain Plan, Implement, Review, and Follow-up in one sentence each.',
          vi: 'Điểm kiểm tra: mời một bạn giải thích Plan, Implement, Review và Follow-up, mỗi phần một câu.',
          ko: '확인 질문: 한 사람에게 Plan, Implement, Review, Follow-up을 각각 한 문장으로 설명해 달라고 하세요.',
          th: 'จุดตรวจ: ขอให้คนหนึ่งอธิบาย Plan, Implement, Review และ Follow-up ขั้นตอนละหนึ่งประโยค'
        }
      ]
    },
    steps: [
      /* 1. Offer HVE Core to your team ------------------------------------------------------- */
      {
        id: 'team-settings-file',
        title: { en: 'Offer HVE Core to your team', vi: 'Giới thiệu HVE Core cho nhóm của bạn', ko: '팀에 HVE Core 제안하기', th: 'เสนอ HVE Core ให้ทีม' },
        summary: {
          en: 'Share a settings file so teammates are offered the HVE Core marketplace and plugin when they open the repository.',
          vi: 'Chia sẻ tệp cấu hình để khi đồng đội mở repository, họ sẽ thấy đề xuất dùng marketplace và plugin HVE Core.',
          ko: '팀원이 저장소를 열 때 HVE Core 마켓플레이스와 플러그인을 제안받도록 설정 파일을 공유하세요.',
          th: 'แชร์ไฟล์การตั้งค่าเพื่อให้เพื่อนร่วมทีมได้รับข้อเสนอให้ใช้มาร์เก็ตเพลสและปลั๊กอิน HVE Core เมื่อเปิดที่เก็บ'
        },
        why: {
          en: 'One small file in the repository can set up HVE Core for everyone, but only if the team agrees on what it offers.',
          vi: 'Chỉ cần một tệp nhỏ trong repository là có thể thiết lập HVE Core cho cả nhóm. Trước hết, mọi người cần thống nhất những gì tệp này sẽ đề xuất.',
          ko: '저장소에 작은 파일 하나만 추가하면 팀 전체가 HVE Core를 설정할 수 있습니다. 먼저 어떤 항목을 추천할지 팀에서 합의하세요.',
          th: 'ไฟล์เล็กๆ ไฟล์เดียวในที่เก็บตั้งค่า HVE Core ให้ทุกคนได้ แต่ทีมต้องตกลงกันก่อนว่าจะเสนออะไรบ้าง'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Teams share HVE Core with a settings file at `.github/copilot/settings.json`. The content below follows the HVE install guide.',
              vi: 'Nhóm có thể chia sẻ HVE Core bằng tệp `.github/copilot/settings.json`. Nội dung dưới đây lấy theo hướng dẫn cài đặt của HVE.',
              ko: '팀은 `.github/copilot/settings.json` 설정 파일로 HVE Core를 공유합니다. 아래 내용은 HVE 설치 가이드를 따릅니다.',
              th: 'ทีมแชร์ HVE Core ผ่านไฟล์การตั้งค่าที่ `.github/copilot/settings.json` เนื้อหาด้านล่างอิงตามคู่มือติดตั้ง HVE'
            }
          },
          { type: 'code', label: { en: 'Team settings file', vi: 'Tệp cài đặt của nhóm', ko: '팀 설정 파일', th: 'ไฟล์การตั้งค่าของทีม' }, value: U('settingsJson') },
          {
            type: 'list',
            items: [
              {
                en: '`extraKnownMarketplaces` tells the client about an extra marketplace. Here it is the GitHub repository `microsoft/hve-core`, registered under the name `hve-core`.',
                vi: '`extraKnownMarketplaces` khai báo thêm một marketplace cho client. Trong ví dụ này, đó là repository GitHub `microsoft/hve-core`, đăng ký dưới tên `hve-core`.',
                ko: '`extraKnownMarketplaces`는 클라이언트에 추가 마켓플레이스를 알려 줍니다. 여기서는 GitHub 저장소 `microsoft/hve-core`를 `hve-core`라는 이름으로 등록합니다.',
                th: '`extraKnownMarketplaces` แจ้งไคลเอนต์ว่ามีมาร์เก็ตเพลสเพิ่มเติม ในที่นี้คือที่เก็บ GitHub `microsoft/hve-core` ที่ลงทะเบียนชื่อ `hve-core`'
              },
              {
                en: '`enabledPlugins` says which plugins to switch on. `hve-core@hve-core` means the plugin `hve-core` from the marketplace `hve-core`.',
                vi: '`enabledPlugins` cho biết plugin nào được bật. `hve-core@hve-core` nghĩa là plugin `hve-core` lấy từ marketplace `hve-core`.',
                ko: '`enabledPlugins`는 켤 플러그인을 지정합니다. `hve-core@hve-core`는 `hve-core` 마켓플레이스의 `hve-core` 플러그인을 뜻합니다.',
                th: '`enabledPlugins` ระบุว่าจะเปิดปลั๊กอินใด `hve-core@hve-core` หมายถึงปลั๊กอิน `hve-core` จากมาร์เก็ตเพลส `hve-core`'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'Review before you share', vi: 'Xem xét trước khi chia sẻ', ko: '공유 전에 검토하기', th: 'ตรวจก่อนแชร์' },
            text: {
              en: 'A committed team settings file offers a marketplace and a plugin to everyone who opens the repository. Review the HVE Core content first, then decide as a team whether to commit the file and whether to pin a release tag. For the Copilot CLI the pin syntax is `copilot plugin marketplace add microsoft/hve-core#v4.0.0`. For pinning in team settings, see the HVE docs linked below.',
              vi: 'Tệp cài đặt nhóm đã được commit sẽ đề xuất một marketplace và một plugin cho tất cả mọi người mở repository. Hãy xem xét nội dung HVE Core trước, rồi cả nhóm cùng quyết định có commit tệp này hay không và có ghim (pin) một release tag hay không. Với Copilot CLI, cú pháp ghim là `copilot plugin marketplace add microsoft/hve-core#v4.0.0`. Về cách ghim trong cài đặt của nhóm, hãy xem tài liệu HVE ở các liên kết bên dưới.',
              ko: '팀 설정 파일을 커밋하면 저장소를 여는 모든 사람에게 마켓플레이스와 플러그인이 제안됩니다. 먼저 HVE Core 내용을 검토한 뒤 파일을 커밋할지, 릴리스 태그로 고정할지 팀에서 결정하세요. Copilot CLI의 고정 구문은 `copilot plugin marketplace add microsoft/hve-core#v4.0.0`입니다. 팀 설정에서 고정하는 방법은 아래에 연결된 HVE 문서를 참조하세요.',
              th: 'เมื่อคอมมิตไฟล์การตั้งค่าของทีม ทุกคนที่เปิดที่เก็บจะได้รับข้อเสนอให้ใช้มาร์เก็ตเพลสและปลั๊กอิน ตรวจเนื้อหา HVE Core ก่อน แล้วตัดสินใจร่วมกันว่าจะคอมมิตไฟล์และตรึงแท็กรีลีสหรือไม่ ใน Copilot CLI ใช้ `copilot plugin marketplace add microsoft/hve-core#v4.0.0` เพื่อตรึงแท็ก หากต้องการตรึงในการตั้งค่าทีม ดูเอกสาร HVE ที่ลิงก์ด้านล่าง'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE team adoption guide', vi: 'Hướng dẫn áp dụng HVE cho nhóm', ko: 'HVE 팀 도입 가이드', th: 'คู่มือนำ HVE ไปใช้ในทีม' }, url: U('urlTeamAdoption') },
              { label: { en: 'Installing HVE Core', vi: 'Cài đặt HVE Core', ko: 'HVE Core 설치하기', th: 'การติดตั้ง HVE Core' }, url: U('urlInstall') }
            ]
          },
          {
            type: 'text',
            text: {
              en: '**Practice in your own folder.** You will create the file locally in `contoso-assistant` and not commit it.',
              vi: '**Thực hành trong thư mục của bạn.** Hãy tạo tệp này trên máy trong thư mục `contoso-assistant` và đừng commit tệp.',
              ko: '**자신의 폴더에서 실습하세요.** `contoso-assistant`에 로컬로 파일을 만들고 커밋하지 않습니다.',
              th: '**ฝึกในโฟลเดอร์ของคุณเอง** คุณจะสร้างไฟล์ใน `contoso-assistant` บนเครื่องโดยไม่คอมมิต'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your client.',
                vi: 'Mở thư mục `contoso-assistant` trong client của bạn.',
                ko: '클라이언트에서 `contoso-assistant` 폴더를 여세요.',
                th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์'
              },
              {
                en: 'Create the folder `.github/copilot` with the command below, or with your editor.',
                vi: 'Tạo thư mục `.github/copilot` bằng lệnh bên dưới hoặc bằng trình soạn thảo.',
                ko: '아래 명령이나 편집기로 `.github/copilot` 폴더를 만드세요.',
                th: 'สร้างโฟลเดอร์ `.github/copilot` ด้วยคำสั่งด้านล่างหรือใช้ตัวแก้ไข'
              },
              {
                en: 'Create `settings.json` in that folder and paste the snippet from above.',
                vi: 'Tạo tệp `settings.json` trong thư mục đó rồi dán đoạn mã ở trên vào.',
                ko: '그 폴더에 `settings.json`을 만들고 위 코드 조각을 붙여 넣으세요.',
                th: 'สร้าง `settings.json` ในโฟลเดอร์นั้นแล้ววางโค้ดตัวอย่างด้านบน'
              }
            ]
          },
          {
            type: 'command',
            label: { en: 'Create the folder', vi: 'Tạo thư mục', ko: '폴더 만들기', th: 'สร้างโฟลเดอร์' },
            byOs: {
              windows: 'New-Item -ItemType Directory -Force -Path .github\\copilot',
              mac: 'mkdir -p .github/copilot',
              linux: 'mkdir -p .github/copilot'
            }
          },
          { type: 'command', label: { en: 'See that the file is not committed', vi: 'Kiểm tra tệp chưa được commit', ko: '파일이 커밋되지 않았는지 확인하기', th: 'ตรวจว่ายังไม่ได้คอมมิตไฟล์' }, ref: 'gitStatus' },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '출력 결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: '`git status` should list the new `.github/` folder as untracked. Leave it uncommitted unless your team decides to commit it. If your client lists skills twice after you add the file, delete the file and see [the troubleshooting step](#team-troubleshooting).',
              vi: '`git status` sẽ liệt kê thư mục `.github/` mới là chưa được theo dõi (untracked). Hãy để nguyên, đừng commit, trừ khi nhóm bạn quyết định commit. Nếu sau khi thêm tệp mà client liệt kê skill hai lần, hãy xóa tệp và xem [bước xử lý sự cố](#team-troubleshooting).',
              ko: '`git status`에서 새 `.github/` 폴더가 추적되지 않는 항목으로 표시되어야 합니다. 팀에서 커밋하기로 결정하지 않는 한 그대로 두세요. 파일 추가 후 스킬이 두 번씩 표시되면 파일을 삭제하고 [문제 해결 단계](#team-troubleshooting)를 참조하세요.',
              th: '`git status` ควรแสดงโฟลเดอร์ใหม่ `.github/` ว่ายังไม่ได้ติดตาม อย่าคอมมิตจนกว่าทีมจะตกลง หากเพิ่มไฟล์แล้วไคลเอนต์แสดงสกิลซ้ำสองครั้ง ให้ลบไฟล์แล้วดู[ขั้นตอนแก้ไขปัญหา](#team-troubleshooting)'
            }
          },
          {
            type: 'check',
            id: 'team-settings-file-created',
            kind: 'requirement',
            label: {
              en: 'I created `.github/copilot/settings.json` in my `contoso-assistant` folder with the snippet.',
              vi: 'Tôi đã tạo `.github/copilot/settings.json` trong thư mục `contoso-assistant` với đoạn mã mẫu.',
              ko: '코드 조각을 사용해 `contoso-assistant` 폴더에 `.github/copilot/settings.json`을 만들었습니다.',
              th: 'ฉันใช้โค้ดตัวอย่างสร้าง `.github/copilot/settings.json` ในโฟลเดอร์ `contoso-assistant` แล้ว'
            }
          },
          {
            type: 'check',
            id: 'team-settings-file-keys',
            kind: 'verify',
            label: {
              en: 'In my file, the key under `extraKnownMarketplaces` is `hve-core` and `enabledPlugins` has `hve-core@hve-core`.',
              vi: 'Trong tệp của tôi, khóa bên dưới `extraKnownMarketplaces` là `hve-core` và `enabledPlugins` có `hve-core@hve-core`.',
              ko: '내 파일에서 `extraKnownMarketplaces` 아래 키는 `hve-core`이고 `enabledPlugins`에는 `hve-core@hve-core`가 있습니다.',
              th: 'ในไฟล์ของฉัน คีย์ใต้ `extraKnownMarketplaces` คือ `hve-core` และ `enabledPlugins` มี `hve-core@hve-core`'
            }
          }
        ]
      },

      /* 2. Rules and team policy ------------------------------------------------------------- */
      {
        id: 'team-settings-rules',
        title: { en: 'Agree on the rules for your team', vi: 'Thống nhất quy tắc cho nhóm', ko: '팀 규칙 합의하기', th: 'ตกลงกติกาของทีม' },
        why: {
          en: 'A shared file only helps when everyone knows what it does and who decides.',
          vi: 'Tệp dùng chung chỉ có ích khi mọi người biết nó làm gì và ai là người quyết định.',
          ko: '공유 파일은 모든 사람이 그 역할과 결정권자를 알아야 도움이 됩니다.',
          th: 'ไฟล์ที่แชร์จะมีประโยชน์เมื่อทุกคนรู้ว่าไฟล์ทำอะไรและใครเป็นผู้ตัดสินใจ'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Keep these facts in mind before you commit the settings file:',
              vi: 'Hãy nhớ những điều sau trước khi commit tệp cài đặt:',
              ko: '설정 파일을 커밋하기 전에 다음 사항을 기억하세요.',
              th: 'ก่อนคอมมิตไฟล์การตั้งค่า โปรดจำไว้ว่า'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Each person can turn the plugin off on the **Plugins** page of their client.',
                vi: 'Mỗi người có thể tắt plugin trên trang **Plugins** của client mình.',
                ko: '각자 클라이언트의 **Plugins** 페이지에서 플러그인을 끌 수 있습니다.',
                th: 'แต่ละคนปิดปลั๊กอินได้ในหน้า **Plugins** ของไคลเอนต์ตนเอง'
              },
              {
                en: 'Enterprise-managed settings take precedence over the file in the repository.',
                vi: 'Cài đặt do doanh nghiệp quản lý được ưu tiên hơn tệp trong repository.',
                ko: '기업에서 관리하는 설정이 저장소의 파일보다 우선합니다.',
                th: 'การตั้งค่าที่องค์กรจัดการมีผลเหนือกว่าไฟล์ในที่เก็บ'
              },
              {
                en: 'The key under `extraKnownMarketplaces` must be `hve-core`. Do not rename it.',
                vi: 'Khóa bên dưới `extraKnownMarketplaces` phải là `hve-core`. Đừng đổi tên nó.',
                ko: '`extraKnownMarketplaces` 아래 키는 반드시 `hve-core`여야 합니다. 이름을 바꾸지 마세요.',
                th: 'คีย์ใต้ `extraKnownMarketplaces` ต้องเป็น `hve-core` ห้ามเปลี่ยนชื่อ'
              },
              {
                en: 'Use the All plugin (`hve-core`) or focused plugins such as `hve-base` and `hve-delivery`. A focused plugin can replace All, but never combine them: you get duplicate skills. For focused plugin names in `enabledPlugins`, see the HVE docs.',
                vi: 'Dùng plugin All (`hve-core`) hoặc các plugin chuyên biệt như `hve-base` và `hve-delivery`. Plugin chuyên biệt có thể thay thế All, nhưng không bao giờ dùng chung: bạn sẽ bị trùng skill. Về tên plugin chuyên biệt trong `enabledPlugins`, hãy xem tài liệu HVE.',
                ko: 'All 플러그인(`hve-core`)이나 `hve-base`, `hve-delivery` 같은 분야별 플러그인 중 하나를 선택하세요. 분야별 플러그인으로 All을 대체할 수 있지만 함께 사용하면 스킬이 중복됩니다. `enabledPlugins`에 쓸 분야별 플러그인 이름은 HVE 문서를 참조하세요.',
                th: 'เลือกใช้ปลั๊กอิน All (`hve-core`) หรือปลั๊กอินเฉพาะด้าน เช่น `hve-base` และ `hve-delivery` ปลั๊กอินเฉพาะด้านใช้แทน All ได้แต่ห้ามใช้คู่กัน เพราะสกิลจะซ้ำกัน ดูชื่อปลั๊กอินเฉพาะด้านสำหรับ `enabledPlugins` ในเอกสาร HVE'
              },
              {
                en: '`hve-experimentation` is opt-in and is not part of All.',
                vi: '`hve-experimentation` là tùy chọn (opt-in) và không nằm trong All.',
                ko: '`hve-experimentation`은 별도로 선택해야 하며 All에 포함되지 않습니다.',
                th: '`hve-experimentation` ต้องเลือกใช้เองและไม่รวมอยู่ใน All'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Now settle these questions with your team. In the lab, answer for yourself.',
              vi: 'Bây giờ hãy cùng nhóm trả lời các câu hỏi sau. Trong buổi lab, bạn có thể tự trả lời.',
              ko: '이제 팀과 다음 질문의 답을 정하세요. 실습에서는 직접 답해 보세요.',
              th: 'ตกลงคำตอบของคำถามต่อไปนี้กับทีม ในแล็บให้ลองตอบเอง'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Do we commit `.github/copilot/settings.json`, and who reviews it first?',
                vi: 'Chúng ta có commit `.github/copilot/settings.json` không, và ai review nó trước?',
                ko: '`.github/copilot/settings.json`을 커밋할까요? 누가 먼저 검토할까요?',
                th: 'เราจะคอมมิต `.github/copilot/settings.json` ไหม และใครจะตรวจก่อน'
              },
              {
                en: 'Do we use the All plugin or focused plugins?',
                vi: 'Chúng ta dùng plugin All hay các plugin chuyên biệt?',
                ko: 'All 플러그인을 쓸까요, 분야별 플러그인을 쓸까요?',
                th: 'เราจะใช้ปลั๊กอิน All หรือปลั๊กอินเฉพาะด้าน'
              },
              {
                en: 'Who updates HVE Core, and how do we tell the rest of the team?',
                vi: 'Ai cập nhật HVE Core, và chúng ta báo cho cả nhóm bằng cách nào?',
                ko: '누가 HVE Core를 업데이트하고 다른 팀원에게 어떻게 알릴까요?',
                th: 'ใครจะอัปเดต HVE Core และเราจะแจ้งคนอื่นในทีมอย่างไร'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Write the answers where the team will find them, such as the repository README.',
              vi: 'Hãy ghi các câu trả lời ở nơi cả nhóm dễ tìm thấy, chẳng hạn README của repository.',
              ko: '저장소 README처럼 팀이 쉽게 찾을 수 있는 곳에 답을 적으세요.',
              th: 'จดคำตอบไว้ในที่ที่ทีมหาเจอ เช่น README ของที่เก็บ'
            }
          },
          {
            type: 'check',
            id: 'team-settings-rules-policy',
            kind: 'requirement',
            label: {
              en: 'I wrote down my team\'s answers (or my own proposal) about committing the settings file, All or focused plugins, and who updates.',
              vi: 'Tôi đã ghi lại câu trả lời của nhóm (hoặc đề xuất của riêng tôi) về việc commit tệp cài đặt, dùng plugin All hay chuyên biệt, và ai là người cập nhật.',
              ko: '설정 파일 커밋 여부, All과 분야별 플러그인 중 무엇을 쓸지, 업데이트 담당자에 대한 팀의 답변(또는 내 제안)을 적었습니다.',
              th: 'ฉันจดคำตอบของทีม (หรือข้อเสนอของฉัน) ว่าจะคอมมิตไฟล์การตั้งค่าหรือไม่ ใช้ All หรือปลั๊กอินเฉพาะด้าน และใครจะอัปเดต'
            }
          }
        ]
      },

      /* 3. Pin a tag -------------------------------------------------------------------------- */
      {
        id: 'team-pin-tag',
        title: { en: 'Pin a release tag', vi: 'Ghim một release tag', ko: '릴리스 태그로 고정하기', th: 'ตรึงแท็กรีลีส' },
        why: {
          en: 'A tag keeps everyone on the same version until the team chooses to move.',
          vi: 'Ghim tag giúp cả nhóm dùng cùng một phiên bản cho đến khi quyết định nâng cấp.',
          ko: '태그로 고정하면 팀이 변경하기로 결정할 때까지 모두 같은 버전을 씁니다.',
          th: 'การตรึงแท็กทำให้ทุกคนใช้เวอร์ชันเดียวกันจนกว่าทีมจะตัดสินใจเปลี่ยน'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'A marketplace added from `microsoft/hve-core` follows the `main` branch, so an update picks up new changes. Add a tag after the `#` and the marketplace stays at that version.',
              vi: 'Khi bạn thêm marketplace từ `microsoft/hve-core`, marketplace sẽ theo branch `main` và nhận các thay đổi mới mỗi lần cập nhật. Để giữ nguyên một phiên bản, hãy thêm tag sau dấu `#`.',
              ko: '`microsoft/hve-core`에서 추가한 마켓플레이스는 `main` 브랜치를 따라가므로 업데이트할 때 새 변경 사항이 반영됩니다. `#` 뒤에 태그를 추가하면 해당 버전으로 고정됩니다.',
              th: 'มาร์เก็ตเพลสที่เพิ่มจาก `microsoft/hve-core` ติดตาม branch `main` จึงรับการเปลี่ยนแปลงใหม่เมื่ออัปเดต หากเพิ่มแท็กหลัง `#` มาร์เก็ตเพลสจะคงอยู่ที่เวอร์ชันนั้น'
            }
          },
          { type: 'command', label: { en: 'Pin to the v4.0.0 tag (Copilot CLI)', vi: 'Ghim vào tag v4.0.0 (Copilot CLI)', ko: 'v4.0.0 태그로 고정하기(Copilot CLI)', th: 'ตรึงที่แท็ก v4.0.0 (Copilot CLI)' }, ref: 'cliTagPin' },
          {
            type: 'text',
            text: {
              en: 'Other selectors after the `#` are `release/stable` and `release/prerelease`. The syntax above is for the Copilot CLI. For the App, for VS Code, and for pinning in team settings, see the HVE docs.',
              vi: 'Các selector khác sau dấu `#` là `release/stable` và `release/prerelease`. Cú pháp ở trên dành cho Copilot CLI. Với App, VS Code và việc ghim trong cài đặt của nhóm, hãy xem tài liệu HVE.',
              ko: '`#` 뒤에 `release/stable`이나 `release/prerelease`를 지정할 수도 있습니다. 위 구문은 Copilot CLI용입니다. App, VS Code, 팀 설정에서 고정하는 방법은 HVE 문서를 참조하세요.',
              th: 'หลัง `#` ยังเลือก `release/stable` หรือ `release/prerelease` ได้ ไวยากรณ์ข้างต้นใช้กับ Copilot CLI ส่วนวิธีตรึงใน App, VS Code และการตั้งค่าทีม ดูเอกสาร HVE'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'You do not need to run it in this lab', vi: 'Bạn không cần chạy lệnh này trong lab', ko: '이 실습에서는 실행하지 않아도 됩니다', th: 'ไม่ต้องรันในแล็บนี้' },
            text: {
              en: 'The lab follows `main`. Every source ref registers under the same marketplace alias, `hve-core`, so switching an existing installation to a tag means removing the current registration first, and removing it uninstalls every plugin installed from it. Do not do this in the middle of the workshop. When your team decides to pin, note your active plugins first and follow the "Replace an Earlier Registration" section of the CLI plugins guide.',
              vi: 'Bài thực hành này dùng `main`. Dù chọn nguồn nào, marketplace cũng được đăng ký dưới cùng một tên là `hve-core`. Muốn chuyển bản cài đặt hiện tại sang một tag, bạn phải hủy đăng ký cũ trước. Thao tác đó cũng gỡ toàn bộ plugin đã cài từ marketplace này. Đừng làm vậy giữa buổi workshop. Khi nhóm quyết định ghim tag, hãy ghi lại các plugin đang dùng rồi làm theo mục "Replace an Earlier Registration" trong hướng dẫn CLI plugins.',
              ko: '이 실습은 `main`을 따라갑니다. 모든 소스 참조는 같은 마켓플레이스 별칭 `hve-core`로 등록되므로 기존 설치를 태그로 전환하려면 먼저 현재 등록을 삭제해야 합니다. 이때 해당 마켓플레이스에서 설치한 모든 플러그인도 제거됩니다. 워크숍 도중에는 하지 마세요. 팀에서 고정하기로 결정하면 먼저 활성 플러그인을 기록하고 CLI 플러그인 가이드의 "Replace an Earlier Registration" 섹션을 따르세요.',
              th: 'แล็บนี้ติดตาม `main` แหล่งอ้างอิงทุกแบบลงทะเบียนด้วยชื่อมาร์เก็ตเพลสเดียวกันคือ `hve-core` หากจะเปลี่ยนการติดตั้งเดิมไปใช้แท็ก ต้องลบการลงทะเบียนปัจจุบันก่อน ซึ่งจะถอนปลั๊กอินทุกตัวที่ติดตั้งจากที่นั่นด้วย อย่าทำระหว่างเวิร์กช็อป เมื่อทีมตัดสินใจตรึงแท็ก ให้จดปลั๊กอินที่เปิดใช้อยู่ก่อนแล้วทำตามหัวข้อ “Replace an Earlier Registration” ในคู่มือปลั๊กอิน CLI'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Your result can differ from this lab', vi: 'Kết quả của bạn có thể khác với bài lab', ko: '결과가 이 실습과 다를 수 있습니다', th: 'ผลของคุณอาจต่างจากแล็บนี้' },
            text: {
              en: 'Older tags can differ from the main catalog used here. The Stable and Prerelease catalogs currently carry older plugin catalogs; Prerelease lists `hve-core-all` instead of `hve-core`. The published `v4.0.0` VS Code extension (VSIX) still uses older skill names and `/hve-core-installer` instead of `{{skill:hve-setup}}`. A plugin installed from source has no release attestation.',
              vi: 'Các tag cũ có thể khác với catalog `main` được dùng ở đây. Catalog Stable và Prerelease hiện vẫn là catalog plugin cũ; Prerelease liệt kê `hve-core-all` thay vì `hve-core`. Extension VS Code (VSIX) `v4.0.0` đã phát hành vẫn dùng tên skill cũ và `/hve-core-installer` thay cho `{{skill:hve-setup}}`. Plugin cài từ source không có chứng thực bản phát hành (release attestation).',
              ko: '이전 태그는 여기서 쓰는 main 카탈로그와 다를 수 있습니다. 현재 Stable과 Prerelease에는 이전 플러그인 카탈로그가 포함돼 있으며 Prerelease에는 `hve-core` 대신 `hve-core-all`이 나옵니다. 배포된 `v4.0.0` VS Code 확장(VSIX)은 여전히 이전 스킬 이름과 `{{skill:hve-setup}}` 대신 `/hve-core-installer`를 사용합니다. 소스에서 설치한 플러그인에는 릴리스 증명이 없습니다.',
              th: 'แท็กเก่าอาจต่างจากแค็ตตาล็อก main ที่ใช้ที่นี่ ปัจจุบัน Stable และ Prerelease ยังใช้แค็ตตาล็อกปลั๊กอินรุ่นเก่า โดย Prerelease แสดง `hve-core-all` แทน `hve-core` ส่วนขยาย VS Code (VSIX) รุ่น `v4.0.0` ที่เผยแพร่แล้วยังใช้ชื่อสกิลเก่าและ `/hve-core-installer` แทน `{{skill:hve-setup}}` ปลั๊กอินที่ติดตั้งจากซอร์สไม่มีหลักฐานรับรองรีลีส'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'Installing HVE Core', vi: 'Cài đặt HVE Core', ko: 'HVE Core 설치하기', th: 'การติดตั้ง HVE Core' }, url: U('urlInstall') },
              { label: { en: 'CLI plugins guide (replace a registration)', vi: 'Hướng dẫn CLI plugins (thay đổi đăng ký)', ko: 'CLI 플러그인 가이드(등록 교체)', th: 'คู่มือปลั๊กอิน CLI (เปลี่ยนการลงทะเบียน)' }, url: U('urlCliPlugins') },
              { label: { en: 'HVE team adoption guide', vi: 'Hướng dẫn áp dụng HVE cho nhóm', ko: 'HVE 팀 도입 가이드', th: 'คู่มือนำ HVE ไปใช้ในทีม' }, url: U('urlTeamAdoption') },
              { label: { en: 'HVE Core release v4.0.0', vi: 'Bản phát hành HVE Core v4.0.0', ko: 'HVE Core 릴리스 v4.0.0', th: 'HVE Core รีลีส v4.0.0' }, url: U('urlReleaseV4') }
            ]
          },
          {
            type: 'check',
            id: 'team-pin-tag-decision',
            kind: 'requirement',
            label: {
              en: 'I wrote down whether my team follows `main` or pins a release tag, and who decides when to move.',
              vi: 'Tôi đã ghi lại việc nhóm mình theo `main` hay ghim một release tag, và ai quyết định khi nào nâng cấp.',
              ko: '팀이 `main`을 따라갈지 릴리스 태그로 고정할지, 전환 시점은 누가 결정할지 적었습니다.',
              th: 'ฉันจดว่าทีมจะติดตาม `main` หรือตรึงแท็กรีลีส และใครจะตัดสินใจว่าจะเปลี่ยนเมื่อใด'
            }
          }
        ]
      },

      /* 4. Update ---------------------------------------------------------------------------- */
      {
        id: 'team-update-plugins',
        title: { en: 'Keep HVE Core updated', vi: 'Giữ HVE Core luôn được cập nhật', ko: 'HVE Core 최신 상태로 유지하기', th: 'อัปเดต HVE Core ให้ทันสมัยอยู่เสมอ' },
        why: {
          en: 'HVE Core changes quickly, so updating is part of using it.',
          vi: 'HVE Core thay đổi nhanh nên bạn cần thường xuyên kiểm tra bản cập nhật.',
          ko: 'HVE Core는 빠르게 바뀌므로 업데이트도 사용 과정의 일부입니다.',
          th: 'HVE Core เปลี่ยนเร็ว การอัปเดตจึงเป็นส่วนหนึ่งของการใช้งาน'
        },
        verification: {
          status: 'alpha',
          note: T(
            'The VS Code and CLI update steps match the install guide. The App update is not documented: the guide only says to open **Installed** to manage the plugin, and no App screen was run.',
            'Các bước cập nhật trong VS Code và CLI khớp với hướng dẫn cài đặt. Với App, tài liệu chỉ hướng dẫn mở **Installed** để quản lý plugin, không nêu cách cập nhật. Chưa thử trực tiếp trên giao diện App.',
            'VS Code와 CLI의 업데이트 단계는 설치 가이드와 일치합니다. App 업데이트는 문서에 없습니다. 가이드에는 **Installed**를 열어 플러그인을 관리하라는 설명만 있으며 App 화면에서 직접 실행해 보지 않았습니다.',
            'ขั้นตอนอัปเดต VS Code และ CLI ตรงกับคู่มือติดตั้ง แต่คู่มือไม่ได้ระบุวิธีอัปเดตใน App บอกเพียงให้เปิด **Installed** เพื่อจัดการปลั๊กอิน และยังไม่ได้ทดลองบนหน้าจอ App'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Follow the entry for your route. A marketplace that follows `main` picks up new changes on update; a marketplace pinned to a tag stays at that tag.',
              vi: 'Làm theo hướng dẫn cho route bạn đã chọn. Khi cập nhật, marketplace theo `main` sẽ nhận thay đổi mới, còn marketplace đã ghim tag sẽ giữ nguyên phiên bản.',
              ko: '선택한 실습 환경에 맞는 안내를 따르세요. 업데이트하면 `main`을 따르는 마켓플레이스에는 새 변경 사항이 반영되지만, 태그로 버전을 고정한 마켓플레이스는 해당 버전을 유지합니다.',
              th: 'ทำตามคำแนะนำสำหรับช่องทางที่คุณเลือก เมื่ออัปเดต มาร์เก็ตเพลสที่ติดตาม `main` จะรับการเปลี่ยนแปลงใหม่ ส่วนมาร์เก็ตเพลสที่ตรึงแท็กไว้จะยังใช้เวอร์ชันเดิม'
            }
          },
          {
            type: 'byRoute',
            routes: {
              cli: [
                { type: 'command', label: { en: 'See what is installed', vi: 'Xem những gì đã được cài', ko: '설치된 항목 확인하기', th: 'ดูสิ่งที่ติดตั้งไว้' }, ref: 'cliPluginList' },
                { type: 'command', label: { en: 'Refresh the marketplace', vi: 'Làm mới marketplace', ko: '마켓플레이스 새로 고치기', th: 'รีเฟรชมาร์เก็ตเพลส' }, ref: 'cliMarketUpdate' },
                { type: 'command', label: { en: 'Update the plugin', vi: 'Cập nhật plugin', ko: '플러그인 업데이트하기', th: 'อัปเดตปลั๊กอิน' }, ref: 'cliPluginUpdate' },
                {
                  type: 'text',
                  text: {
                    en: 'If you installed a focused plugin, use its name from the list: `copilot plugin update <installed-plugin>@hve-core`.',
                    vi: 'Nếu bạn cài plugin chuyên biệt, hãy dùng tên của nó trong danh sách: `copilot plugin update <installed-plugin>@hve-core`.',
                    ko: '분야별 플러그인을 설치했다면 목록에 나온 이름을 사용하세요. `copilot plugin update <installed-plugin>@hve-core`',
                    th: 'หากติดตั้งปลั๊กอินเฉพาะด้าน ให้ใช้ชื่อจากรายการ: `copilot plugin update <installed-plugin>@hve-core`'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-run-cli',
                  kind: 'requirement',
                  label: {
                    en: 'I ran `copilot plugin marketplace update hve-core` and `copilot plugin update hve-core@hve-core` and neither printed an error.',
                    vi: 'Tôi đã chạy `copilot plugin marketplace update hve-core` và `copilot plugin update hve-core@hve-core` và cả hai đều không báo lỗi.',
                    ko: '`copilot plugin marketplace update hve-core`와 `copilot plugin update hve-core@hve-core`를 실행했고 둘 다 오류를 출력하지 않았습니다.',
                    th: 'ฉันรัน `copilot plugin marketplace update hve-core` และ `copilot plugin update hve-core@hve-core` แล้ว ทั้งสองคำสั่งไม่แสดงข้อผิดพลาด'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-list-cli',
                  kind: 'verify',
                  label: {
                    en: '`copilot plugin list` shows my HVE Core plugin.',
                    vi: '`copilot plugin list` hiển thị plugin HVE Core của tôi.',
                    ko: '`copilot plugin list`에 내 HVE Core 플러그인이 표시됩니다.',
                    th: '`copilot plugin list` แสดงปลั๊กอิน HVE Core ของฉัน'
                  }
                }
              ],
              app: [
                {
                  type: 'steps',
                  items: [
                    { en: 'Open **Customize** and go to **Installed**, where the install guide says you manage the plugin.', vi: 'Mở **Customize** rồi chọn **Installed**. Theo hướng dẫn cài đặt, đây là nơi bạn quản lý plugin.', ko: '**Customize**를 열고 설치 가이드에서 플러그인 관리 위치로 안내하는 **Installed**로 이동하세요.', th: 'เปิด **Customize** แล้วไปที่ **Installed** ซึ่งเป็นหน้าจัดการปลั๊กอินตามคู่มือติดตั้ง' },
                    { en: 'Find `hve-core` in the list and look for an update option there. The HVE docs describe updating only for VS Code and the CLI, so your App version may not offer one.', vi: 'Tìm `hve-core` trong danh sách và xem có tùy chọn cập nhật ở đó không. Tài liệu HVE chỉ mô tả việc cập nhật cho VS Code và CLI, nên phiên bản App của bạn có thể chưa có tùy chọn này.', ko: '목록에서 `hve-core`를 찾고 업데이트 옵션이 있는지 살펴보세요. HVE 문서는 VS Code와 CLI의 업데이트만 설명하므로 사용 중인 App 버전에는 이 옵션이 없을 수 있습니다.', th: 'หา `hve-core` ในรายการแล้วดูว่ามีตัวเลือกอัปเดตไหม เอกสาร HVE อธิบายการอัปเดตเฉพาะ VS Code และ CLI จึงอาจไม่มีตัวเลือกนี้ใน App เวอร์ชันของคุณ' },
                    { en: 'Start a new session in your project so it uses the plugin you have installed.', vi: 'Mở phiên mới trong dự án để dùng plugin vừa cài.', ko: '설치한 플러그인을 사용하도록 프로젝트에서 새 세션을 시작하세요.', th: 'เริ่มเซสชันใหม่ในโปรเจกต์เพื่อใช้ปลั๊กอินที่ติดตั้งไว้' }
                  ]
                },
                {
                  type: 'callout',
                  kind: 'note',
                  title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '출력 결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
                  text: {
                    en: 'If you do not see an update option, the App may not offer one in your version. That is fine for this lab: carry on, and check the HVE install guide when your team needs to update.',
                    vi: 'Nếu không thấy tùy chọn cập nhật, phiên bản App của bạn có thể chưa có. Điều đó không sao với bài lab này: hãy đi tiếp, và xem hướng dẫn cài đặt HVE khi nhóm bạn cần cập nhật.',
                    ko: '업데이트 옵션이 보이지 않으면 사용 중인 App 버전에서 지원하지 않을 수 있습니다. 이 실습에는 문제없으니 계속 진행하고 팀에서 업데이트해야 할 때 HVE 설치 가이드를 확인하세요.',
                    th: 'หากไม่เห็นตัวเลือกอัปเดต App เวอร์ชันของคุณอาจไม่มีให้ใช้ ไม่เป็นไรสำหรับแล็บนี้ ทำต่อได้เลย แล้วดูคู่มือติดตั้ง HVE เมื่อทีมต้องอัปเดต'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-open-app',
                  kind: 'requirement',
                  label: {
                    en: 'I opened **Customize** > **Installed** and looked for an update for `hve-core`.',
                    vi: 'Tôi đã mở **Customize** > **Installed** và tìm bản cập nhật cho `hve-core`.',
                    ko: '**Customize** > **Installed**를 열고 `hve-core` 업데이트가 있는지 찾아봤습니다.',
                    th: 'ฉันเปิด **Customize** > **Installed** แล้วดูว่ามีอัปเดตสำหรับ `hve-core` ไหม'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-listed-app',
                  kind: 'verify',
                  label: {
                    en: '`hve-core` is listed under **Installed**.',
                    vi: '`hve-core` có trong danh sách **Installed**.',
                    ko: '**Installed**에 `hve-core`가 표시됩니다.',
                    th: 'มี `hve-core` อยู่ใน **Installed**'
                  }
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    {
                      en: 'Open the **Plugins** page (from **Chat: Open Customizations**) and choose **Check for and Apply Updates**.',
                      vi: 'Mở trang **Plugins** (từ **Chat: Open Customizations**) và chọn **Check for and Apply Updates**.',
                      ko: '**Chat: Open Customizations**에서 **Plugins** 페이지를 열고 **Check for and Apply Updates**를 선택하세요.',
                      th: 'เปิดหน้า **Plugins** จาก **Chat: Open Customizations** แล้วเลือก **Check for and Apply Updates**'
                    },
                    {
                      en: 'Or open the Command Palette and run **Chat: Update Plugins**.',
                      vi: 'Hoặc mở Command Palette và chạy **Chat: Update Plugins**.',
                      ko: '또는 Command Palette를 열고 **Chat: Update Plugins**를 실행하세요.',
                      th: 'หรือเปิด Command Palette แล้วรัน **Chat: Update Plugins**'
                    },
                    {
                      en: 'If the skills do not change, reload the window with the command below.',
                      vi: 'Nếu skill chưa thay đổi, hãy tải lại cửa sổ bằng lệnh bên dưới.',
                      ko: '스킬이 바뀌지 않으면 아래 명령으로 창을 다시 로드하세요.',
                      th: 'หากสกิลไม่เปลี่ยน ให้โหลดหน้าต่างใหม่ด้วยคำสั่งด้านล่าง'
                    }
                  ]
                },
                { type: 'command', label: { en: 'Reload the window (Command Palette)', vi: 'Tải lại cửa sổ (Command Palette)', ko: '창 다시 로드하기(Command Palette)', th: 'โหลดหน้าต่างใหม่ (Command Palette)' }, ref: 'vscodeReload' },
                {
                  type: 'callout',
                  kind: 'note',
                  title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '출력 결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
                  text: {
                    en: 'Menu names can change between VS Code versions. The goal is the same: check for plugin updates, apply them, then reload.',
                    vi: 'Tên menu có thể thay đổi giữa các phiên bản VS Code. Mục tiêu vẫn như nhau: kiểm tra bản cập nhật plugin, áp dụng, rồi tải lại.',
                    ko: '메뉴 이름은 VS Code 버전에 따라 다를 수 있습니다. 목표는 같습니다. 플러그인 업데이트를 확인하고 적용한 뒤 다시 로드하세요.',
                    th: 'ชื่อเมนูอาจต่างกันตามเวอร์ชัน VS Code แต่เป้าหมายเหมือนกัน คือ ตรวจหาอัปเดตปลั๊กอิน ติดตั้งอัปเดต แล้วโหลดใหม่'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-run-vscode',
                  kind: 'requirement',
                  label: {
                    en: 'I ran **Check for and Apply Updates** or **Chat: Update Plugins**.',
                    vi: 'Tôi đã chạy **Check for and Apply Updates** hoặc **Chat: Update Plugins**.',
                    ko: '**Check for and Apply Updates** 또는 **Chat: Update Plugins**를 실행했습니다.',
                    th: 'ฉันรัน **Check for and Apply Updates** หรือ **Chat: Update Plugins** แล้ว'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-listed-vscode',
                  kind: 'verify',
                  label: {
                    en: 'The **Plugins** page still lists `hve-core`.',
                    vi: 'Trang **Plugins** vẫn liệt kê `hve-core`.',
                    ko: '**Plugins** 페이지에 `hve-core`가 여전히 표시됩니다.',
                    th: 'หน้า **Plugins** ยังแสดง `hve-core`'
                  }
                }
              ]
            }
          }
        ]
      },

      /* 5. /hve-setup and /hve-builder (optional) --------------------------------------------- */
      {
        id: 'team-hve-setup',
        optional: true,
        title: { en: 'Set up and adapt HVE with its own skills', vi: 'Thiết lập và điều chỉnh HVE bằng chính các skill của nó', ko: 'HVE 자체 스킬로 설정하고 맞춤 구성하기', th: 'ตั้งค่าและปรับ HVE ด้วยสกิลของ HVE เอง' },
        why: {
          en: 'HVE can install, configure, upgrade, and validate itself, which saves your team from doing it by hand.',
          vi: 'HVE có thể tự cài đặt, cấu hình, nâng cấp và kiểm tra chính nó, giúp nhóm bạn không phải làm thủ công.',
          ko: 'HVE는 스스로 설치, 구성, 업그레이드, 검증할 수 있어 팀이 직접 작업하는 수고를 덜어 줍니다.',
          th: 'HVE ติดตั้ง กำหนดค่า อัปเกรด และตรวจสอบตัวเองได้ ทีมจึงไม่ต้องทำด้วยมือ'
        },
        blocks: [
          {
            type: 'list',
            items: [
              {
                en: '`{{skill:hve-setup}}` installs, configures, upgrades, ejects, or validates HVE Core: plugins, team defaults, a repository copy, the extension, a clone, `.gitignore`, and MCP.',
                vi: '`{{skill:hve-setup}}` cài đặt, cấu hình, nâng cấp, eject hoặc kiểm tra (validate) HVE Core: plugin, cài đặt mặc định cho nhóm, bản sao trong repository, extension, bản clone, `.gitignore` và MCP.',
                ko: '`{{skill:hve-setup}}`은 HVE Core를 설치, 구성, 업그레이드, 분리 또는 검증합니다. 플러그인, 팀 기본값, 저장소 내 복사본, 확장, 복제본, `.gitignore`, MCP를 다룹니다.',
                th: '`{{skill:hve-setup}}` ใช้ติดตั้ง กำหนดค่า อัปเกรด แยกออก หรือตรวจสอบ HVE Core ครอบคลุมปลั๊กอิน ค่าเริ่มต้นของทีม สำเนาในที่เก็บ ส่วนขยาย โคลน `.gitignore` และ MCP'
              },
              {
                en: '`{{skill:hve-builder}}` adapts or scaffolds skills.',
                vi: '`{{skill:hve-builder}}` điều chỉnh hoặc dựng khung (scaffold) cho các skill.',
                ko: '`{{skill:hve-builder}}`는 스킬을 맞춤 구성하거나 기본 틀을 만듭니다.',
                th: '`{{skill:hve-builder}}` ใช้ปรับแต่งหรือสร้างโครงสกิล'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'The docs example is `{{skill:hve-setup}} install hve-base and hve-delivery for this repository`. It installs focused plugins, so do not run it while the All plugin is installed: you would get duplicate skills. Install, upgrade, and eject change your setup, so read every approval request before you allow it.',
              vi: 'Ví dụ trong tài liệu là `{{skill:hve-setup}} install hve-base and hve-delivery for this repository`. Lệnh này cài các plugin chuyên biệt, nên đừng chạy khi plugin All đang được cài: bạn sẽ bị trùng skill. Install, upgrade và eject làm thay đổi thiết lập của bạn, vì vậy hãy đọc kỹ mọi yêu cầu cấp quyền trước khi cho phép.',
              ko: '문서의 예시는 `{{skill:hve-setup}} 이 저장소에 hve-base와 hve-delivery를 설치해 줘`입니다. 분야별 플러그인을 설치하므로 All 플러그인이 설치된 상태에서 실행하면 스킬이 중복됩니다. 설치, 업그레이드, 분리는 설정을 바꾸므로 허용하기 전에 승인 요청을 매번 읽으세요.',
              th: 'ตัวอย่างในเอกสารคือ `{{skill:hve-setup}} ติดตั้ง hve-base และ hve-delivery สำหรับที่เก็บนี้` ตัวอย่างนี้ติดตั้งปลั๊กอินเฉพาะด้าน อย่ารันขณะติดตั้ง All อยู่เพราะสกิลจะซ้ำกัน การติดตั้ง อัปเกรด และแยกออกจะเปลี่ยนการตั้งค่า จึงควรอ่านคำขออนุมัติทุกครั้งก่อนอนุญาต'
            }
          },
          {
            type: 'text',
            text: {
              en: 'This read-only prompt is safe to run in your practice folder.',
              vi: 'Prompt chỉ đọc này an toàn để chạy trong thư mục thực hành của bạn.',
              ko: '이 읽기 전용 프롬프트는 실습 폴더에서 안전하게 실행할 수 있습니다.',
              th: 'คุณรันพรอมต์แบบอ่านอย่างเดียวนี้ในโฟลเดอร์ฝึกได้อย่างปลอดภัย'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Validate prompt (read-only)', vi: 'Prompt kiểm tra (chỉ đọc)', ko: '검증 프롬프트(읽기 전용)', th: 'พรอมต์ตรวจสอบ (อ่านอย่างเดียว)' },
            text: {
              en: '{{skill:hve-setup}} validate my HVE Core setup for this repository. Tell me which plugins are installed, whether anything is duplicated or missing, and what you would change. Do not change any files.',
              vi: '{{skill:hve-setup}} kiểm tra (validate) thiết lập HVE Core cho repository này. Cho tôi biết plugin nào đã được cài, có gì bị trùng lặp hoặc còn thiếu không, và bạn sẽ thay đổi điều gì. Không thay đổi bất kỳ tệp nào.',
              ko: '{{skill:hve-setup}} 이 저장소의 HVE Core 설정을 검증해 줘. 설치된 플러그인, 중복되거나 누락된 항목, 변경을 제안할 내용을 알려 줘. 파일은 변경하지 마.',
              th: '{{skill:hve-setup}} ตรวจสอบการตั้งค่า HVE Core ของฉันสำหรับที่เก็บนี้ บอกว่าติดตั้งปลั๊กอินอะไรไว้ มีอะไรซ้ำหรือขาดไปไหม และแนะนำให้เปลี่ยนอะไร ห้ามแก้ไขไฟล์ใดๆ'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot may first ask for your consent or which install route you use: say you only want to validate. It then answers with a report about your setup and waits for you. If the wording or the checks differ, that is fine: HVE Core changes quickly.',
              vi: 'Copilot có thể hỏi bạn có đồng ý không hoặc đã cài đặt theo cách nào. Hãy nói rõ bạn chỉ muốn kiểm tra. Copilot sẽ báo cáo về cấu hình hiện tại rồi chờ bạn phản hồi. Nội dung và các mục kiểm tra có thể khác vì HVE Core thay đổi nhanh.',
              ko: 'Copilot이 먼저 동의를 구하거나 어떤 방식으로 설치했는지 물을 수 있습니다. 검증만 원한다고 답하세요. 그러면 설정 보고서를 보여 주고 기다립니다. HVE Core는 빠르게 바뀌므로 문구나 점검 항목이 달라도 괜찮습니다.',
              th: 'Copilot อาจขอความยินยอมหรือถามวิธีติดตั้งก่อน ให้ตอบว่าต้องการตรวจสอบเท่านั้น จากนั้นระบบจะแสดงรายงานการตั้งค่าแล้วรอคุณ หากถ้อยคำหรือรายการตรวจต่างออกไปก็ไม่เป็นไร เพราะ HVE Core เปลี่ยนเร็ว'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'The hve-setup skill', vi: 'Skill hve-setup', ko: 'hve-setup 스킬', th: 'สกิล hve-setup' }, url: U('urlSkillHveSetup') },
              { label: { en: 'Skills reference', vi: 'Tài liệu tham khảo về skill', ko: '스킬 참조', th: 'ข้อมูลอ้างอิงสกิล' }, url: U('urlSkills') }
            ]
          },
          {
            type: 'check',
            id: 'team-hve-setup-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the validate prompt and did not allow any file change.',
              vi: 'Tôi đã gửi prompt kiểm tra và không cho phép thay đổi tệp nào.',
              ko: '검증 프롬프트를 보내고 파일 변경은 허용하지 않았습니다.',
              th: 'ฉันส่งพรอมต์ตรวจสอบโดยไม่อนุญาตให้แก้ไขไฟล์ใดๆ'
            }
          },
          {
            type: 'check',
            id: 'team-hve-setup-report',
            kind: 'verify',
            label: {
              en: 'Copilot gave me a report about my HVE Core setup.',
              vi: 'Tôi đã nhận được báo cáo của Copilot về cấu hình HVE Core đang dùng.',
              ko: 'Copilot이 내 HVE Core 설정 보고서를 제공했습니다.',
              th: 'Copilot ให้รายงานการตั้งค่า HVE Core ของฉันแล้ว'
            }
          }
        ]
      },

      /* 6. Troubleshooting ------------------------------------------------------------------ */
      {
        id: 'team-troubleshooting',
        title: { en: 'Fix common problems', vi: 'Xử lý các sự cố thường gặp', ko: '일반적인 문제 해결하기', th: 'แก้ไขปัญหาที่พบบ่อย' },
        why: {
          en: 'Most problems come from the wrong harness, a session that has not reloaded, or a double install.',
          vi: 'Phần lớn sự cố xảy ra do chọn sai harness, chưa tải lại phiên hoặc cài trùng plugin.',
          ko: '대부분의 문제는 잘못된 하네스, 다시 로드하지 않은 세션, 중복 설치 때문에 생깁니다.',
          th: 'ปัญหาส่วนใหญ่เกิดจากใช้ฮาร์เนสผิด ยังไม่ได้โหลดเซสชันใหม่ หรือติดตั้งซ้ำ'
        },
        verification: {
          status: 'documented',
          note: T(
            'The canvas rows follow the troubleshooting tables of the three HVE canvas guides. They were not reproduced one by one on screen: the App route was only checked with the sample session, and the CLI and VS Code routes were not run.',
            'Các mục về canvas dựa trên bảng xử lý sự cố trong ba hướng dẫn canvas của HVE. Chưa tái hiện từng sự cố trên màn hình. Với route App, mới chỉ kiểm tra bằng phiên mẫu; chưa chạy thử trên route CLI và VS Code.',
            '캔버스 관련 항목은 HVE 캔버스 가이드 3개의 문제 해결 표를 참고했습니다. 모든 증상을 화면에서 하나씩 재현한 것은 아닙니다. App 실습 환경에서는 예시 세션으로만 확인했고 CLI와 VS Code에서는 실행하지 않았습니다.',
            'ข้อมูลเกี่ยวกับแคนวาสอ้างอิงจากตารางแก้ไขปัญหาในคู่มือแคนวาส HVE ทั้ง 3 ฉบับ ยังไม่ได้ลองจำลองอาการทีละข้อบนหน้าจอ สำหรับช่องทาง App ตรวจเฉพาะเซสชันตัวอย่าง ส่วน CLI และ VS Code ยังไม่ได้ทดลอง'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Find your symptom, then check the right-hand column. The table follows the HVE troubleshooting guide.',
              vi: 'Tìm sự cố bạn gặp trong bảng rồi xem cách kiểm tra ở cột bên phải. Bảng này dựa trên hướng dẫn xử lý sự cố của HVE.',
              ko: '해당 증상을 찾은 뒤 오른쪽 열을 확인하세요. 이 표는 HVE 문제 해결 가이드를 따릅니다.',
              th: 'หาอาการที่พบแล้วดูคอลัมน์ขวา ตารางนี้อิงตามคู่มือแก้ไขปัญหา HVE'
            }
          },
          {
            type: 'table',
            label: { en: 'Troubleshooting table', vi: 'Bảng xử lý sự cố', ko: '문제 해결 표', th: 'ตารางแก้ไขปัญหา' },
            head: [
              { en: 'Symptom', vi: 'Triệu chứng', ko: '증상', th: 'อาการ' },
              { en: 'What to check', vi: 'Cần kiểm tra gì', ko: '확인할 사항', th: 'สิ่งที่ต้องตรวจ' }
            ],
            rows: [
              [
                { en: 'A skill such as `rpi` is not listed', vi: 'Không thấy skill như `rpi` trong danh sách', ko: '`rpi` 같은 스킬이 목록에 없음', th: 'ไม่พบสกิล เช่น `rpi` ในรายการ' },
                {
                  en: 'In VS Code, use the **Copilot** harness, not **Local**. Run `Developer: Reload Window`. Start a new session. In the CLI, run `copilot skill list` to see what loaded.',
                  vi: 'Trong VS Code, hãy dùng harness **Copilot**, không phải **Local**. Chạy `Developer: Reload Window`. Bắt đầu một phiên mới. Trong CLI, chạy `copilot skill list` để xem skill nào đã được nạp.',
                  ko: 'VS Code에서 **Local**이 아닌 **Copilot** 하네스를 사용하세요. `Developer: Reload Window`를 실행한 뒤 새 세션을 시작하세요. CLI에서는 `copilot skill list`로 로드된 항목을 확인하세요.',
                  th: 'ใน VS Code ใช้ฮาร์เนส **Copilot** ไม่ใช่ **Local** รัน `Developer: Reload Window` แล้วเริ่มเซสชันใหม่ ใน CLI รัน `copilot skill list` เพื่อดูว่าโหลดอะไรแล้วบ้าง'
                }
              ],
              [
                { en: 'Every skill appears twice', vi: 'Mỗi skill xuất hiện hai lần', ko: '모든 스킬이 두 번씩 표시됨', th: 'ทุกสกิลแสดงซ้ำสองครั้ง' },
                {
                  en: 'Keep one install route. Never combine the All plugin with focused plugins. Check `copilot plugin list` or the **Plugins** page and remove the extra install.',
                  vi: 'Chỉ giữ một cách cài. Không bao giờ dùng chung plugin All với các plugin chuyên biệt. Kiểm tra `copilot plugin list` hoặc trang **Plugins** rồi gỡ bản cài thừa.',
                  ko: '설치 방식은 하나만 유지하세요. All 플러그인을 분야별 플러그인과 함께 쓰지 마세요. `copilot plugin list` 또는 **Plugins** 페이지에서 확인하고 중복 설치를 제거하세요.',
                  th: 'ใช้วิธีติดตั้งเพียงวิธีเดียว ห้ามใช้ปลั๊กอิน All ร่วมกับปลั๊กอินเฉพาะด้าน ตรวจด้วย `copilot plugin list` หรือหน้า **Plugins** แล้วถอนส่วนที่ติดตั้งซ้ำ'
                }
              ],
              [
                { en: '`/rpi` is not found in VS Code (missing prefix)', vi: 'Không tìm thấy `/rpi` trong VS Code (thiếu tiền tố)', ko: 'VS Code에서 `/rpi`를 찾을 수 없음(접두사 누락)', th: 'ไม่พบ `/rpi` ใน VS Code (ขาดคำนำหน้า)' },
                {
                  en: 'In VS Code the plugin prefix is part of the command: `/hve-core:rpi` with the All plugin, `/hve-base:rpi` with a focused plugin.',
                  vi: 'Trong VS Code, tiền tố plugin là một phần của lệnh: `/hve-core:rpi` với plugin All, `/hve-base:rpi` với plugin chuyên biệt.',
                  ko: 'VS Code에서는 플러그인 접두사가 명령에 포함됩니다. All 플러그인은 `/hve-core:rpi`, 분야별 플러그인은 `/hve-base:rpi`를 쓰세요.',
                  th: 'ใน VS Code คำนำหน้าปลั๊กอินเป็นส่วนหนึ่งของคำสั่ง ใช้ `/hve-core:rpi` กับปลั๊กอิน All หรือ `/hve-base:rpi` กับปลั๊กอินเฉพาะด้าน'
                }
              ],
              [
                { en: 'A canvas does not open', vi: 'Canvas không mở', ko: '캔버스가 열리지 않음', th: 'แคนวาสไม่เปิด' },
                {
                  en: 'Install the plugin, not only the VS Code extension (VSIX): canvases ship in the plugin. Enable canvases in your host: `chat.canvases.enabled` in VS Code, the right side panel in the App, `--experimental` or `/experimental on` in the CLI. Canvases are a preview feature, and every step also works in plain chat.',
                  vi: 'Hãy cài plugin, không chỉ extension VS Code (VSIX): canvas đi kèm trong plugin. Bật canvas trong môi trường của bạn: `chat.canvases.enabled` trong VS Code, bảng bên phải trong App, `--experimental` hoặc `/experimental on` trong CLI. Canvas là tính năng preview, và mọi bước đều chạy được trong chat thường.',
                  ko: 'VS Code 확장(VSIX)만 설치하지 말고 캔버스를 포함한 플러그인도 설치하세요. 호스트에서 캔버스를 켜세요. VS Code는 `chat.canvases.enabled`, App은 오른쪽 패널, CLI는 `--experimental` 또는 `/experimental on`을 사용합니다. 캔버스는 미리 보기 기능이며 모든 단계는 일반 채팅에서도 진행할 수 있습니다.',
                  th: 'อย่าติดตั้งแค่ส่วนขยาย VS Code (VSIX) ให้ติดตั้งปลั๊กอินด้วยเพราะแคนวาสอยู่ในปลั๊กอิน เปิดใช้แคนวาสในโฮสต์: VS Code ใช้ `chat.canvases.enabled` ส่วน App ใช้แผงด้านขวา และ CLI ใช้ `--experimental` หรือ `/experimental on` แคนวาสเป็นฟีเจอร์รุ่นตัวอย่าง ทุกขั้นตอนทำในแชตปกติได้เช่นกัน'
                }
              ],
              [
                T('A canvas is not listed (not in the canvas menu)', 'Không thấy canvas trong danh sách (menu canvas)', '캔버스가 목록에 없음(캔버스 메뉴에 표시되지 않음)', 'ไม่พบแคนวาสในรายการ (ไม่อยู่ในเมนูแคนวาส)'),
                T(
                  'The host must offer canvases. VS Code: turn on `chat.canvases.enabled`, start a new session with the Copilot harness, and send a first message. CLI: `--experimental` or `/experimental on`. App: use the right side panel. On every route, install the `hve-core` or `hve-base` plugin, because the VS Code extension does not carry canvases. See [Turn on the canvas](#full-canvas-enable). The App route was checked on screen. The CLI and VS Code routes follow the guides and were not run.',
                  'Môi trường bạn dùng phải hỗ trợ canvas. Trong VS Code, bật `chat.canvases.enabled`, bắt đầu phiên mới với harness Copilot rồi gửi tin nhắn đầu tiên. Trong CLI, dùng `--experimental` hoặc `/experimental on`. Trong App, mở bảng bên phải. Dù chọn route nào, bạn cũng cần cài plugin `hve-core` hoặc `hve-base` vì extension VS Code không có canvas. Xem [Bật canvas](#full-canvas-enable). Route App đã được kiểm tra trực tiếp trên màn hình. Hướng dẫn cho route CLI và VS Code dựa trên tài liệu, chưa được chạy thử.',
                  '호스트가 캔버스를 지원해야 합니다. VS Code에서는 `chat.canvases.enabled`를 켜고 Copilot 하네스로 새 세션을 시작한 뒤 첫 메시지를 보내세요. CLI에서는 `--experimental` 또는 `/experimental on`을, App에서는 오른쪽 패널을 사용하세요. VS Code 확장에는 캔버스가 없으므로 어느 실습 환경에서든 `hve-core` 또는 `hve-base` 플러그인을 설치해야 합니다. [캔버스 켜기](#full-canvas-enable)를 참고하세요. App은 화면에서 확인했지만 CLI와 VS Code는 가이드를 참고했을 뿐 직접 실행하지는 않았습니다.',
                  'โฮสต์ต้องรองรับแคนวาส ใน VS Code ให้เปิด `chat.canvases.enabled` เริ่มเซสชันใหม่ด้วยฮาร์เนส Copilot แล้วส่งข้อความแรก ใน CLI ให้ใช้ `--experimental` หรือ `/experimental on` ส่วนใน App ให้ใช้แผงด้านขวา ไม่ว่าจะเลือกช่องทางใด คุณต้องติดตั้งปลั๊กอิน `hve-core` หรือ `hve-base` เพราะส่วนขยาย VS Code ไม่มีแคนวาส ดู[เปิดใช้แคนวาส](#full-canvas-enable) สำหรับ App ได้ตรวจบนหน้าจอแล้ว ส่วน CLI และ VS Code อ้างอิงจากคู่มือและยังไม่ได้ทดลอง'
                )
              ],
              [
                T('`{{skill:rpi}} phase=full` did not open the RPI Workflow canvas', '`{{skill:rpi}} phase=full` không mở canvas RPI Workflow', '`{{skill:rpi}} phase=full`로 RPI Workflow 캔버스가 열리지 않음', '`{{skill:rpi}} phase=full` ไม่เปิดแคนวาส RPI Workflow'),
                T(
                  'Ask Copilot to open the RPI Workflow canvas (`hve-core-rpi-workflow`). If it never opens by itself, update the `hve-core` or `hve-base` plugin. The run itself carries on in chat.',
                  'Hãy nhờ Copilot mở canvas RPI Workflow (`hve-core-rpi-workflow`). Nếu nó không bao giờ tự mở, hãy cập nhật plugin `hve-core` hoặc `hve-base`. Bản thân lượt chạy vẫn tiếp tục trong chat.',
                  'Copilot에 RPI Workflow 캔버스(`hve-core-rpi-workflow`)를 열어 달라고 하세요. 자동으로 열린 적이 없다면 `hve-core` 또는 `hve-base` 플러그인을 업데이트하세요. 실행 자체는 채팅에서 계속됩니다.',
                  'ขอให้ Copilot เปิดแคนวาส RPI Workflow (`hve-core-rpi-workflow`) หากไม่เคยเปิดเอง ให้อัปเดตปลั๊กอิน `hve-core` หรือ `hve-base` งานยังดำเนินต่อในแชต'
                )
              ],
              [
                T('`{{skill:code-review}}` did not open the Code Review canvas', '`{{skill:code-review}}` không mở canvas Code Review', '`{{skill:code-review}}`로 Code Review 캔버스가 열리지 않음', '`{{skill:code-review}}` ไม่เปิดแคนวาส Code Review'),
                T(
                  '`{{skill:code-review}}` opens the canvas only when the host offers canvases, so check the row above first. To return to an earlier review, ask `{{skill:code-review}}` to reopen the canvas by pointing at that review\'s `review-state.json`. Without a canvas the review runs in chat with the same evidence.',
                  '`{{skill:code-review}}` chỉ mở canvas khi môi trường hỗ trợ canvas, nên hãy xem dòng phía trên trước. Để quay lại một lượt review trước, hãy nhờ `{{skill:code-review}}` mở lại canvas bằng cách trỏ tới `review-state.json` của lượt đó. Không có canvas thì review chạy trong chat với cùng bằng chứng.',
                  '`{{skill:code-review}}`는 호스트가 캔버스를 지원할 때만 캔버스를 여니 먼저 위 행을 확인하세요. 이전 검토로 돌아가려면 해당 검토의 `review-state.json`을 지정해 `{{skill:code-review}}`에 캔버스를 다시 열어 달라고 하세요. 캔버스가 없어도 같은 근거로 채팅에서 검토합니다.',
                  '`{{skill:code-review}}` เปิดแคนวาสเฉพาะเมื่อโฮสต์รองรับ จึงควรตรวจแถวด้านบนก่อน หากจะกลับไปดูการตรวจก่อนหน้า ให้ระบุ `review-state.json` ของครั้งนั้นแล้วขอให้ `{{skill:code-review}}` เปิดแคนวาสอีกครั้ง หากไม่มีแคนวาสจะตรวจในแชตด้วยหลักฐานเดียวกัน'
                )
              ],
              [
                T('The Session Log canvas did not open', 'Canvas Session Log không mở', 'Session Log 캔버스가 열리지 않음', 'แคนวาส Session Log ไม่เปิด'),
                T(
                  'Ask Copilot to open the Session Log canvas, or choose it from the client\'s canvas list. If the host asks which provider to use, pass the `extensionId` it reports. The same applies to the other canvases when the host reports multiple matching providers.',
                  'Hãy nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nếu môi trường hỏi dùng provider nào, hãy truyền `extensionId` mà nó báo. Điều này cũng áp dụng cho các canvas khác khi môi trường báo có nhiều provider khớp.',
                  'Copilot에 Session Log 캔버스를 열어 달라고 하거나 클라이언트의 캔버스 목록에서 선택하세요. 호스트가 사용할 공급자를 물으면 표시된 `extensionId`를 전달하세요. 다른 캔버스도 호스트가 일치하는 공급자를 여러 개 표시하면 같은 방법을 씁니다.',
                  'ขอให้ Copilot เปิดแคนวาส Session Log หรือเลือกจากรายการแคนวาสของไคลเอนต์ หากโฮสต์ถามว่าจะใช้ผู้ให้บริการรายใด ให้ระบุ `extensionId` ที่โฮสต์แจ้ง ใช้วิธีเดียวกันกับแคนวาสอื่นเมื่อโฮสต์พบผู้ให้บริการที่ตรงกันหลายราย'
                )
              ],
              [
                T('The canvas says **Not connected**', 'Canvas báo **Not connected**', '캔버스에 **Not connected**가 표시됨', 'แคนวาสแสดง **Not connected**'),
                T(
                  'The RPI Workflow canvas was opened from a list and does not know your session yet. Pick a session with **Show here**, or choose **Ask the agent** or **Copy request**. Only local sessions are listed. See [Resume from saved state](#full-resume).',
                  'Canvas RPI Workflow được mở từ một danh sách nên chưa biết phiên của bạn. Hãy chọn một phiên bằng **Show here**, hoặc chọn **Ask the agent** hay **Copy request**. Chỉ các phiên cục bộ được liệt kê. Xem [Tiếp tục từ trạng thái đã lưu](#full-resume).',
                  '목록에서 RPI Workflow 캔버스를 열어 아직 세션이 연결되지 않은 상태입니다. **Show here**로 세션을 선택하거나 **Ask the agent** 또는 **Copy request**를 선택하세요. 로컬 세션만 표시됩니다. [저장된 상태에서 재개하기](#full-resume)를 참조하세요.',
                  'แคนวาส RPI Workflow เปิดจากรายการจึงยังไม่รู้จักเซสชันของคุณ เลือกเซสชันด้วย **Show here** หรือเลือก **Ask the agent** หรือ **Copy request** รายการจะแสดงเฉพาะเซสชันในเครื่อง ดู[ทำต่อจากสถานะที่บันทึกไว้](#full-resume)'
                )
              ],
              [
                T('The canvas stopped following the agent', 'Canvas ngừng theo dõi agent', '캔버스가 에이전트 진행 상황을 따라가지 않음', 'แคนวาสหยุดติดตามเอเจนต์'),
                T(
                  'RPI Workflow: following stops when you choose another phase or start typing. Press **Follow agent** or `f`. Session Log: the **Live** chip pauses updates when you select it, and selecting it again catches up. **Follow latest** keeps the feed on the newest entry, and scrolling up turns it off.',
                  'Trong RPI Workflow, canvas ngừng theo dõi agent khi bạn chọn giai đoạn khác hoặc bắt đầu nhập. Nhấn **Follow agent** hoặc `f` để tiếp tục theo dõi. Trong Session Log, chọn chip **Live** để tạm dừng cập nhật, chọn lại để xem các mục mới nhất. **Follow latest** giữ cho mục mới nhất luôn hiển thị và tự tắt khi bạn cuộn lên.',
                  'RPI Workflow에서는 다른 단계를 선택하거나 입력을 시작하면 추적이 멈춥니다. **Follow agent** 또는 `f`를 누르세요. Session Log에서는 **Live** 칩을 선택하면 업데이트가 일시 중지되고 다시 선택하면 최신 상태로 돌아갑니다. **Follow latest**는 피드에 최신 항목을 계속 표시하며 위로 스크롤하면 꺼집니다.',
                  'ใน RPI Workflow เมื่อเลือกขั้นตอนอื่นหรือเริ่มพิมพ์ แคนวาสจะหยุดติดตามเอเจนต์ ให้กด **Follow agent** หรือ `f` เพื่อกลับมาติดตาม ใน Session Log ให้เลือก **Live** เพื่อหยุดอัปเดตชั่วคราว เลือกอีกครั้งเพื่อดูข้อมูลล่าสุด ส่วน **Follow latest** จะแสดงรายการล่าสุดเสมอจนกว่าคุณจะเลื่อนขึ้น'
                )
              ],
              [
                T('**Review and send** cannot send, or an item stays at **Sent**', '**Review and send** không gửi được, hoặc một mục kẹt ở **Sent**', '**Review and send**로 보낼 수 없거나 항목이 **Sent**에 머무름', 'ส่งผ่าน **Review and send** ไม่ได้ หรือรายการค้างที่ **Sent**'),
                T(
                  'In either canvas, use **Queue**: the session collects your items at its next checkpoint. In the RPI Workflow canvas, some hosts do not report pickups, so an item can stay at **Sent** and the read-back still arrives.',
                  'Trong cả hai canvas, hãy chọn **Queue** để phiên nhận các mục của bạn ở điểm dừng tiếp theo. Với canvas RPI Workflow, một số môi trường không báo khi agent nhận nội dung. Vì vậy, dù trạng thái vẫn là **Sent**, bạn vẫn có thể nhận được phản hồi cho biết agent đã hiểu yêu cầu ra sao.',
                  '두 캔버스 모두 **Queue**를 선택하면 다음 체크포인트에서 세션이 항목을 가져갑니다. RPI Workflow 캔버스에서는 일부 호스트가 수신 여부를 알려 주지 않습니다. 이 경우 상태가 **Sent**로 남아 있어도 에이전트가 요청을 어떻게 이해했는지 알려 주는 답변이 올 수 있습니다.',
                  'ทั้งสองแคนวาสใช้ **Queue** ได้ เซสชันจะรับรายการเมื่อถึงจุดตรวจถัดไป ในแคนวาส RPI Workflow บางโฮสต์ไม่แจ้งการรับ รายการจึงอาจค้างที่ **Sent** แม้จะได้รับข้อความทวนความเข้าใจแล้ว'
                )
              ],
              [
                T('The Session Log is empty, or a session is missing from it', 'Session Log trống, hoặc thiếu một phiên trong đó', 'Session Log가 비어 있거나 세션이 누락됨', 'Session Log ว่างหรือบางเซสชันหายไป'),
                T(
                  'Folders without recorded events are not listed. A selected session with no events yet loads on its own once it writes some, and the page retries. Remote sessions, cloud agent sessions and VS Code sessions outside the Copilot harness are not stored locally, so they do not appear. If the log looks stale, check the **Live** chip: it may be paused.',
                  'Các thư mục không có sự kiện nào được ghi sẽ không được liệt kê. Một phiên đã chọn nhưng chưa có sự kiện sẽ tự tải khi nó bắt đầu ghi, và trang sẽ thử lại. Phiên từ xa, phiên cloud agent và phiên VS Code ngoài harness Copilot không được lưu cục bộ, nên chúng không xuất hiện. Nếu log trông đã cũ, hãy kiểm tra chip **Live**: có thể nó đang bị tạm dừng.',
                  '기록된 이벤트가 없는 폴더는 표시되지 않습니다. 선택한 세션에 아직 이벤트가 없으면 페이지가 다시 시도하며 이벤트가 기록되면 자동으로 로드됩니다. 원격 세션, 클라우드 에이전트 세션, Copilot 하네스를 쓰지 않는 VS Code 세션은 로컬에 저장되지 않아 표시되지 않습니다. 로그가 오래돼 보이면 **Live** 칩이 일시 중지 상태인지 확인하세요.',
                  'โฟลเดอร์ที่ไม่มีเหตุการณ์บันทึกไว้จะไม่ปรากฏ หากเซสชันที่เลือกยังไม่มีเหตุการณ์ หน้าจะลองโหลดอีกครั้งและแสดงเองเมื่อเริ่มบันทึก เซสชันระยะไกล เซสชันเอเจนต์บนคลาวด์ และเซสชัน VS Code ที่ไม่ได้ใช้ฮาร์เนส Copilot ไม่ได้เก็บในเครื่องจึงไม่ปรากฏ หากบันทึกดูเก่า ให้ตรวจว่าชิป **Live** หยุดชั่วคราวอยู่ไหม'
                )
              ],
              [
                { en: 'The wrong harness (Local instead of Copilot)', vi: 'Sai harness (Local thay vì Copilot)', ko: '잘못된 하네스(Copilot 대신 Local)', th: 'ใช้ฮาร์เนสผิด (Local แทน Copilot)' },
                {
                  en: 'HVE Core supports only the Copilot harness. Set the chat session target to **Copilot**: the **Local** harness does not load the skills.',
                  vi: 'HVE Core chỉ hỗ trợ harness Copilot. Hãy đặt đích của phiên chat là **Copilot**: harness **Local** không nạp các skill.',
                  ko: 'HVE Core는 Copilot 하네스만 지원합니다. **Local** 하네스는 스킬을 로드하지 않으므로 채팅 세션 대상을 **Copilot**으로 설정하세요.',
                  th: 'HVE Core รองรับเฉพาะฮาร์เนส Copilot ตั้งเป้าหมายเซสชันแชตเป็น **Copilot** เพราะฮาร์เนส **Local** ไม่โหลดสกิล'
                }
              ],
              [
                { en: 'A change or an update does not show up', vi: 'Thay đổi hoặc bản cập nhật không xuất hiện', ko: '변경 사항이나 업데이트가 표시되지 않음', th: 'ไม่เห็นการเปลี่ยนแปลงหรืออัปเดต' },
                {
                  en: 'In VS Code run **Developer: Reload Window**. In the App or the CLI, start a new session. Then check the skill list again.',
                  vi: 'Trong VS Code, chạy **Developer: Reload Window**. Trong App hoặc CLI, hãy bắt đầu một phiên mới. Sau đó kiểm tra lại danh sách skill.',
                  ko: 'VS Code에서는 **Developer: Reload Window**를 실행하세요. App 또는 CLI에서는 새 세션을 시작하세요. 그런 다음 스킬 목록을 다시 확인하세요.',
                  th: 'ใน VS Code รัน **Developer: Reload Window** ใน App หรือ CLI ให้เริ่มเซสชันใหม่ แล้วตรวจรายการสกิลอีกครั้ง'
                }
              ],
              [
                { en: 'Specialist subagents are not in the picker', vi: 'Không thấy subagent chuyên biệt trong bộ chọn', ko: '전문 하위 에이전트가 선택기에 없음', th: 'ไม่มีเอเจนต์ย่อยเฉพาะทางในตัวเลือก' },
                {
                  en: 'They are not meant to be picked. Invoke the skills instead, for example `{{skill:code-review}}`.',
                  vi: 'Bạn không cần chọn trực tiếp các subagent này. Hãy gọi skill tương ứng, chẳng hạn `{{skill:code-review}}`.',
                  ko: '직접 선택하는 항목이 아닙니다. 대신 `{{skill:code-review}}`처럼 스킬을 호출하세요.',
                  th: 'เอเจนต์เหล่านี้ไม่ได้มีไว้ให้เลือกโดยตรง ให้เรียกใช้สกิลแทน เช่น `{{skill:code-review}}`'
                }
              ],
              [
                { en: '`investigation` or an experimentation skill is not offered', vi: 'Không thấy `investigation` hoặc một skill thử nghiệm', ko: '`investigation` 또는 실험용 스킬이 제안되지 않음', th: 'ไม่มี `investigation` หรือสกิลทดลองให้เลือก' },
                {
                  en: 'These skills need a direct slash command, for example `{{skill:investigation}}`. The experimentation skills (`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`) are opt-in and come from the `hve-experimentation` plugin.',
                  vi: 'Các skill này cần được gọi trực tiếp bằng lệnh slash, ví dụ `{{skill:investigation}}`. Các skill thử nghiệm (`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`) là tùy chọn (opt-in) và nằm trong plugin `hve-experimentation`.',
                  ko: '이 스킬은 `{{skill:investigation}}`처럼 슬래시 명령을 직접 입력해야 합니다. 실험용 스킬(`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`)은 선택 사항으로 `hve-experimentation` 플러그인에 포함돼 있습니다.',
                  th: 'สกิลเหล่านี้ต้องพิมพ์คำสั่งสแลชโดยตรง เช่น `{{skill:investigation}}` สกิลทดลอง (`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`) ต้องเลือกใช้เองและมาจากปลั๊กอิน `hve-experimentation`'
                }
              ],
              [
                { en: '`git commit` says "Author identity unknown"', vi: '`git commit` báo "Author identity unknown"', ko: '`git commit`에 "Author identity unknown"이 표시됨', th: '`git commit` แสดง "Author identity unknown"' },
                {
                  en: 'Set `user.name` and `user.email` as you did in [the prerequisites module](#prereqs).',
                  vi: 'Hãy đặt `user.name` và `user.email` như bạn đã làm ở [module điều kiện tiên quyết](#prereqs).',
                  ko: '[사전 준비 모듈](#prereqs)에서처럼 `user.name`과 `user.email`을 설정하세요.',
                  th: 'ตั้งค่า `user.name` และ `user.email` ตามที่ทำใน[โมดูลเตรียมความพร้อม](#prereqs)'
                }
              ],
              [
                { en: '`.copilot-tracking/` shows up in `git status`', vi: '`.copilot-tracking/` xuất hiện trong `git status`', ko: '`git status`에 `.copilot-tracking/`이 표시됨', th: '`.copilot-tracking/` ปรากฏใน `git status`' },
                {
                  en: 'Add `.copilot-tracking/` to `.gitignore`, then run `git check-ignore -v .copilot-tracking`. See [the first RPI module](#first-rpi).',
                  vi: 'Thêm `.copilot-tracking/` vào `.gitignore`, rồi chạy `git check-ignore -v .copilot-tracking`. Xem [module RPI đầu tiên](#first-rpi).',
                  ko: '`.gitignore`에 `.copilot-tracking/`을 추가한 뒤 `git check-ignore -v .copilot-tracking`을 실행하세요. [첫 RPI 모듈](#first-rpi)을 참조하세요.',
                  th: 'เพิ่ม `.copilot-tracking/` ใน `.gitignore` แล้วรัน `git check-ignore -v .copilot-tracking` ดู[โมดูล RPI แรก](#first-rpi)'
                }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '출력 결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'HVE Core changes quickly. If a fix here does not match what you see, check the HVE troubleshooting guide.',
              vi: 'HVE Core thay đổi rất nhanh. Nếu cách xử lý ở đây không khớp với những gì bạn thấy, hãy xem hướng dẫn xử lý sự cố của HVE.',
              ko: 'HVE Core는 빠르게 바뀝니다. 여기 나온 해결법이 실제 화면과 다르면 HVE 문제 해결 가이드를 확인하세요.',
              th: 'HVE Core เปลี่ยนเร็ว หากวิธีแก้ที่นี่ไม่ตรงกับสิ่งที่เห็น ให้ดูคู่มือแก้ไขปัญหา HVE'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE troubleshooting guide', vi: 'Hướng dẫn xử lý sự cố của HVE', ko: 'HVE 문제 해결 가이드', th: 'คู่มือแก้ไขปัญหา HVE' }, url: U('urlTroubleshooting') },
              { label: { en: 'RPI Workflow canvas', vi: 'Canvas RPI Workflow', ko: 'RPI Workflow 캔버스', th: 'แคนวาส RPI Workflow' }, url: U('urlCanvas') },
              { label: { en: 'Code Review canvas', vi: 'Canvas Code Review', ko: 'Code Review 캔버스', th: 'แคนวาส Code Review' }, url: U('urlCanvasCodeReview') },
              { label: { en: 'Session Log canvas', vi: 'Canvas Session Log', ko: 'Session Log 캔버스', th: 'แคนวาส Session Log' }, url: U('urlCanvasSessionLog') },
              { label: { en: 'VS Code agent harnesses', vi: 'Các agent harness của VS Code', ko: 'VS Code 에이전트 하네스', th: 'ฮาร์เนสเอเจนต์ใน VS Code' }, url: U('urlVscodeHarness') }
            ]
          },
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in your practice folder.', vi: 'Bắt đầu một cuộc chat mới trong thư mục thực hành của bạn.', ko: '실습 폴더에서 새 채팅을 시작하세요.', th: 'เริ่มแชตใหม่ในโฟลเดอร์ฝึก' },
              { en: 'Type `{{skill:rpi}}` and see whether the skill is offered.', vi: 'Gõ `{{skill:rpi}}` và xem skill có được gợi ý không.', ko: '`{{skill:rpi}}`를 입력하고 스킬이 제안되는지 확인하세요.', th: 'พิมพ์ `{{skill:rpi}}` แล้วดูว่ามีสกิลนี้ให้เลือกไหม' }
            ]
          },
          {
            type: 'check',
            id: 'team-troubleshooting-opened',
            kind: 'requirement',
            label: {
              en: 'I opened the HVE troubleshooting guide from the link above.',
              vi: 'Tôi đã mở hướng dẫn xử lý sự cố của HVE từ liên kết ở trên.',
              ko: '위 링크에서 HVE 문제 해결 가이드를 열었습니다.',
              th: 'ฉันเปิดคู่มือแก้ไขปัญหา HVE จากลิงก์ด้านบนแล้ว'
            }
          },
          {
            type: 'check',
            id: 'team-troubleshooting-skill-offered',
            kind: 'verify',
            label: {
              en: 'In a new chat, `{{skill:rpi}}` is offered when I type it.',
              vi: 'Trong cuộc chat mới, `{{skill:rpi}}` được gợi ý khi tôi gõ.',
              ko: '새 채팅에서 `{{skill:rpi}}`를 입력하면 스킬이 제안됩니다.',
              th: 'เมื่อฉันพิมพ์ `{{skill:rpi}}` ในแชตใหม่ มีสกิลนี้ให้เลือก'
            }
          }
        ]
      },

      /* 7. Glossary ---------------------------------------------------------------------------- */
      {
        id: 'team-glossary',
        title: { en: 'Glossary', vi: 'Bảng thuật ngữ', ko: '용어집', th: 'อภิธานศัพท์' },
        why: {
          en: 'A shared vocabulary makes it easier to talk about HVE with your team.',
          vi: 'Có chung bộ thuật ngữ giúp bạn trao đổi về HVE với nhóm dễ dàng hơn.',
          ko: '같은 용어를 쓰면 팀에서 HVE를 더 쉽게 논의할 수 있습니다.',
          th: 'การใช้คำศัพท์เดียวกันช่วยให้คุยเรื่อง HVE กับทีมได้ง่ายขึ้น'
        },
        verification: {
          status: 'documented',
          note: T(
            'The canvas vocabulary comes from the HVE canvas guides, and the RPI Workflow terms were checked against the sample session on screen. The Code Review and Session Log terms follow the guides only.',
            'Từ vựng về canvas lấy từ các hướng dẫn canvas của HVE, và các thuật ngữ của RPI Workflow đã được đối chiếu với phiên mẫu trên màn hình. Thuật ngữ của Code Review và Session Log chỉ dựa theo hướng dẫn.',
            '캔버스 용어는 HVE 캔버스 가이드에서 가져왔으며 RPI Workflow 용어는 화면의 예시 세션과 대조했습니다. Code Review와 Session Log 용어는 가이드만 참조했습니다.',
            'คำศัพท์แคนวาสมาจากคู่มือแคนวาส HVE โดยเทียบคำศัพท์ RPI Workflow กับเซสชันตัวอย่างบนหน้าจอแล้ว ส่วนคำศัพท์ Code Review และ Session Log อิงจากคู่มือเท่านั้น'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: { en: 'Glossary', vi: 'Bảng thuật ngữ', ko: '용어집', th: 'อภิธานศัพท์' },
            head: [
              { en: 'Term', vi: 'Thuật ngữ', ko: '용어', th: 'คำศัพท์' },
              { en: 'Meaning', vi: 'Ý nghĩa', ko: '의미', th: 'ความหมาย' }
            ],
            rows: [
              [
                { en: 'plugin', vi: 'plugin', ko: '플러그인', th: 'ปลั๊กอิน' },
                {
                  en: 'An installable bundle from a marketplace that adds skills (and canvases) to your client. `hve-core` is the All plugin: it combines `hve-base`, `hve-delivery`, `hve-planning`, and `hve-trust-and-safety`.',
                  vi: 'Một gói có thể cài từ marketplace, thêm skill (và canvas) vào client của bạn. `hve-core` là plugin All: nó gộp `hve-base`, `hve-delivery`, `hve-planning` và `hve-trust-and-safety`.',
                  ko: '마켓플레이스에서 설치해 클라이언트에 스킬과 캔버스를 추가하는 패키지입니다. All 플러그인인 `hve-core`는 `hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`를 합친 것입니다.',
                  th: 'ชุดที่ติดตั้งจากมาร์เก็ตเพลสเพื่อเพิ่มสกิลและแคนวาสให้ไคลเอนต์ `hve-core` คือปลั๊กอิน All ที่รวม `hve-base`, `hve-delivery`, `hve-planning` และ `hve-trust-and-safety`'
                }
              ],
              [
                { en: 'skill', vi: 'skill', ko: '스킬', th: 'สกิล' },
                {
                  en: 'A reusable workflow you start with a slash command, such as `{{skill:rpi}}`. In VS Code the plugin name is part of the command.',
                  vi: 'Một workflow có thể dùng lại. Bạn gọi skill bằng lệnh slash, chẳng hạn `{{skill:rpi}}`. Trong VS Code, tên plugin là một phần của lệnh.',
                  ko: '`{{skill:rpi}}` 같은 슬래시 명령으로 시작하는 재사용 가능한 워크플로입니다. VS Code에서는 플러그인 이름이 명령에 포함됩니다.',
                  th: 'เวิร์กโฟลว์ที่ใช้ซ้ำได้ เริ่มด้วยคำสั่งสแลช เช่น `{{skill:rpi}}` ใน VS Code ชื่อปลั๊กอินเป็นส่วนหนึ่งของคำสั่ง'
                }
              ],
              [
                { en: 'marketplace', vi: 'marketplace', ko: '마켓플레이스', th: 'มาร์เก็ตเพลส' },
                {
                  en: 'A catalog that lists plugins. Here it is the repository `microsoft/hve-core`. In `hve-core@hve-core`, the part after the `@` is the marketplace.',
                  vi: 'Một danh mục liệt kê các plugin. Ở đây đó là repository `microsoft/hve-core`. Trong `hve-core@hve-core`, phần sau dấu `@` là marketplace.',
                  ko: '플러그인 목록을 제공하는 카탈로그입니다. 여기서는 `microsoft/hve-core` 저장소입니다. `hve-core@hve-core`에서 `@` 뒤가 마켓플레이스입니다.',
                  th: 'แค็ตตาล็อกที่แสดงรายการปลั๊กอิน ในที่นี้คือที่เก็บ `microsoft/hve-core` ใน `hve-core@hve-core` ส่วนหลัง `@` คือมาร์เก็ตเพลส'
                }
              ],
              [
                { en: 'canvas', vi: 'canvas', ko: '캔버스', th: 'แคนวาส' },
                {
                  en: 'A visual panel that a skill can open beside the chat, such as the RPI Workflow canvas. It is a preview feature and ships in the plugin, not in the VS Code extension.',
                  vi: 'Một bảng trực quan mà skill có thể mở cạnh khung chat, chẳng hạn canvas RPI Workflow. Đây là tính năng preview và đi kèm trong plugin, không nằm trong extension VS Code.',
                  ko: 'RPI Workflow 캔버스처럼 스킬이 채팅 옆에 열 수 있는 시각적 패널입니다. 미리 보기 기능이며 VS Code 확장이 아닌 플러그인에 포함됩니다.',
                  th: 'แผงแสดงผลที่สกิลเปิดข้างแชตได้ เช่น แคนวาส RPI Workflow เป็นฟีเจอร์รุ่นตัวอย่างที่มากับปลั๊กอิน ไม่ใช่ส่วนขยาย VS Code'
                }
              ],
              [
                { en: 'harness', vi: 'harness (môi trường chạy agent)', ko: '하네스', th: 'ฮาร์เนส' },
                {
                  en: 'The agent runtime that a chat session runs on. HVE Core supports only the Copilot harness, not VS Code\'s Local harness.',
                  vi: 'Môi trường chạy agent mà một phiên chat sử dụng. HVE Core chỉ hỗ trợ harness Copilot, không hỗ trợ harness Local của VS Code.',
                  ko: '채팅 세션이 실행되는 에이전트 런타임입니다. HVE Core는 Copilot 하네스만 지원하며 VS Code의 Local 하네스는 지원하지 않습니다.',
                  th: 'สภาพแวดล้อมรันเอเจนต์ที่เซสชันแชตทำงานอยู่ HVE Core รองรับเฉพาะฮาร์เนส Copilot ไม่รองรับฮาร์เนส Local ของ VS Code'
                }
              ],
              [
                { en: 'phase', vi: 'phase (giai đoạn)', ko: '단계', th: 'ขั้นตอน' },
                {
                  en: 'One stage of RPI, chosen with `phase=...`: `plan`, `implement`, and `review`, plus the optional `challenge`, `research`, `critique`, `refine`, and `walkthrough`. `phase=full` runs the whole flow and can be resumed.',
                  vi: 'Một giai đoạn của RPI mà bạn chọn bằng `phase=...`. Các giai đoạn chính là `plan`, `implement` và `review`; các giai đoạn tùy chọn là `challenge`, `research`, `critique`, `refine` và `walkthrough`. Với `phase=full`, bạn có thể chạy toàn bộ workflow và tiếp tục từ chỗ đã dừng.',
                  ko: '`phase=...`로 선택하는 RPI의 한 단계입니다. `plan`, `implement`, `review` 외에 선택 단계인 `challenge`, `research`, `critique`, `refine`, `walkthrough`가 있습니다. `phase=full`은 전체 흐름을 실행하며 중간부터 재개할 수 있습니다.',
                  th: 'ขั้นตอนหนึ่งของ RPI ที่เลือกด้วย `phase=...` ได้แก่ `plan`, `implement`, `review` และขั้นตอนเสริม `challenge`, `research`, `critique`, `refine`, `walkthrough` ส่วน `phase=full` รันทั้งกระบวนการและกลับมาทำต่อได้'
                }
              ],
              [
                { en: 'fresh-context review', vi: 'fresh-context review (review với ngữ cảnh mới)', ko: '새 맥락에서의 검토', th: 'การตรวจด้วยบริบทใหม่' },
                {
                  en: 'A Review that starts without the chat history of the work it checks (the default for `phase=review`), so it judges the saved plan and the actual changes rather than the earlier conversation.',
                  vi: 'Lần review bắt đầu với ngữ cảnh mới, không dùng lịch sử chat của công việc cần kiểm tra. Đây là cách `phase=review` hoạt động theo mặc định: review dựa trên kế hoạch đã lưu và các thay đổi thực tế, không dựa vào cuộc trò chuyện trước đó.',
                  ko: '검토 대상 작업의 채팅 기록 없이 시작하는 검토입니다(`phase=review`의 기본값). 이전 대화가 아닌 저장된 계획과 실제 변경 사항을 기준으로 판단합니다.',
                  th: 'การตรวจที่เริ่มโดยไม่มีประวัติแชตของงานที่ตรวจ (ค่าเริ่มต้นของ `phase=review`) จึงพิจารณาแผนที่บันทึกไว้และการเปลี่ยนแปลงจริงแทนบทสนทนาก่อนหน้า'
                }
              ],
              [
                { en: 'tracking files', vi: 'tracking files (tệp theo dõi)', ko: '추적 파일', th: 'ไฟล์ติดตามงาน' },
                {
                  en: 'The files HVE writes under `.copilot-tracking/`, such as plans, change logs, and reviews. Keep the folder in `.gitignore`.',
                  vi: 'Các tệp HVE ghi trong `.copilot-tracking/`, chẳng hạn kế hoạch, nhật ký thay đổi và kết quả review. Hãy để thư mục này trong `.gitignore`.',
                  ko: '계획, 변경 로그, 검토 보고서 등 HVE가 `.copilot-tracking/` 아래에 작성하는 파일입니다. 이 폴더는 `.gitignore`에 계속 포함하세요.',
                  th: 'ไฟล์ที่ HVE เขียนไว้ใน `.copilot-tracking/` เช่น แผน บันทึกการเปลี่ยนแปลง และรายงานการตรวจ ให้คงโฟลเดอร์นี้ไว้ใน `.gitignore`'
                }
              ],
              [
                { en: 'finding', vi: 'finding (phát hiện)', ko: '지적 사항', th: 'ข้อค้นพบ' },
                {
                  en: 'A recorded issue from a review, critique, or refine pass, with an ID such as `RV-001`, `PC-001`, or `RF-001`. Accepted findings feed back into planning during Follow-up.',
                  vi: 'Một vấn đề được ghi lại từ lần review, critique hoặc refine, kèm ID như `RV-001`, `PC-001` hoặc `RF-001`. Các phát hiện được chấp nhận sẽ quay lại bước lập kế hoạch trong Follow-up.',
                  ko: '검토, 비평, 개선 과정에서 `RV-001`, `PC-001`, `RF-001` 같은 ID로 기록한 문제입니다. 수용한 지적 사항은 후속 조치 단계에서 다시 계획에 반영합니다.',
                  th: 'ปัญหาที่บันทึกจากการตรวจ วิจารณ์ หรือปรับปรุง โดยมีรหัส เช่น `RV-001`, `PC-001` หรือ `RF-001` ข้อค้นพบที่ยอมรับจะกลับเข้าสู่การวางแผนในขั้นตอนติดตามผล'
                }
              ],
              [
                T('phase rail', 'phase rail (thanh giai đoạn)', '단계 표시줄', 'แถบขั้นตอน'),
                T('The strip at the top of the RPI Workflow canvas that shows the RPI phases and which one the agent is in.', 'Thanh ở đầu canvas RPI Workflow liệt kê các giai đoạn RPI và cho biết agent đang ở giai đoạn nào.', 'RPI Workflow 캔버스 상단에서 RPI 단계와 에이전트가 현재 진행 중인 단계를 보여 주는 표시줄입니다.', 'แถบด้านบนของแคนวาส RPI Workflow ที่แสดงขั้นตอนของ RPI และขั้นตอนที่เอเจนต์กำลังทำอยู่')
              ],
              [
                T('Outline, Document, Steer panel', 'Outline, Document, Steer panel', 'Outline, Document, Steer 패널', 'แผง Outline, Document และ Steer'),
                T('The three parts of the RPI Workflow canvas. The Outline lists the sections to jump to. The Document shows the plan, research or review as readable rows. The Steer panel holds your pending input: **Workflow preferences**, **Needs your input**, **Your feedback** and **Add input**.', 'Ba phần của canvas RPI Workflow. Outline liệt kê các mục để bạn truy cập nhanh. Document trình bày kế hoạch, kết quả nghiên cứu hoặc báo cáo review theo từng dòng. Steer panel tập hợp các nội dung cần bạn xử lý: **Workflow preferences**, **Needs your input**, **Your feedback** và **Add input**.', 'RPI Workflow 캔버스의 세 부분입니다. Outline에는 바로 이동할 섹션이 나옵니다. Document는 계획, 조사, 검토 내용을 읽기 쉬운 행으로 보여 줍니다. Steer 패널에는 입력 대기 항목인 **Workflow preferences**, **Needs your input**, **Your feedback**, **Add input**이 있습니다.', 'สามส่วนของแคนวาส RPI Workflow โดย Outline แสดงหัวข้อให้ข้ามไปได้ Document แสดงแผน ผลการค้นคว้า หรือผลตรวจเป็นแถวที่อ่านง่าย แผง Steer รวบรวมข้อมูลที่รอคุณป้อน ได้แก่ **Workflow preferences**, **Needs your input**, **Your feedback** และ **Add input**')
              ],
              [
                T('decision card', 'decision card (thẻ quyết định)', '결정 카드', 'การ์ดตัดสินใจ'),
                T('A card for a planning decision such as `D1`, with options and **Your own answer**. A choice the agent made on its own carries **Override**.', 'Một thẻ cho quyết định lập kế hoạch như `D1`, có các phương án và **Your own answer**. Lựa chọn do agent tự quyết có nút **Override**.', '`D1` 같은 계획 단계의 결정 항목에 선택지와 **Your own answer**를 제공하는 카드입니다. 에이전트가 스스로 결정한 항목에는 **Override**가 표시됩니다.', 'การ์ดสำหรับการตัดสินใจระหว่างวางแผน เช่น `D1` มีตัวเลือกและ **Your own answer** หากเอเจนต์เลือกเองจะแสดง **Override**')
              ],
              [
                T('Workflow preferences', 'Workflow preferences', 'Workflow preferences', 'Workflow preferences'),
                T('A collapsible drawer in the Steer panel to request or skip optional phases and to set execution, subagents, model and the Queue preference. Changes wait in **Review and send** until you send them.', 'Mục có thể thu gọn trong Steer panel. Tại đây, bạn có thể yêu cầu hoặc bỏ qua các giai đoạn tùy chọn, chọn cách thực thi, subagent, model và thiết lập Queue. Mọi thay đổi nằm trong **Review and send** cho đến khi bạn gửi.', 'Steer 패널에서 접고 펼칠 수 있는 영역입니다. 선택 단계를 요청하거나 건너뛰고 실행 방식, 하위 에이전트, 모델, Queue 기본 설정을 지정합니다. 변경 사항은 전송할 때까지 **Review and send**에서 대기합니다.', 'ส่วนที่พับได้ในแผง Steer ใช้ขอหรือข้ามขั้นตอนเสริม และตั้งค่าการรัน เอเจนต์ย่อย โมเดล และ Queue การเปลี่ยนแปลงจะรออยู่ใน **Review and send** จนกว่าคุณจะส่ง')
              ],
              [
                T('Review and send', 'Review and send', 'Review and send', 'Review and send'),
                T('The list of everything you have not sent yet (answers, comments, requests). From it you choose **Send now**, **Queue** or **Discard all**.', 'Danh sách mọi thứ bạn chưa gửi (câu trả lời, bình luận, yêu cầu). Từ đó bạn chọn **Send now**, **Queue** hoặc **Discard all**.', '아직 보내지 않은 모든 항목(답변, 댓글, 요청)의 목록입니다. 여기서 **Send now**, **Queue**, **Discard all** 중 하나를 선택합니다.', 'รายการทั้งหมดที่ยังไม่ได้ส่ง (คำตอบ ความคิดเห็น คำขอ) เลือก **Send now**, **Queue** หรือ **Discard all** ได้จากที่นี่')
              ],
              [
                T('Send now, Queue', 'Send now, Queue', 'Send now, Queue', 'Send now, Queue'),
                T('**Send now** delivers your items at the agent\'s next step as one chat message. **Queue** waits for the next checkpoint, such as a phase change, a finished task, a question to you or the end of a turn. A queued item can be taken back.', '**Send now** gộp các mục thành một tin nhắn chat và chuyển cho agent ở bước kế tiếp. **Queue** chờ đến điểm dừng tiếp theo, chẳng hạn khi agent đổi giai đoạn, hoàn thành một tác vụ, đặt câu hỏi cho bạn hoặc kết thúc lượt. Bạn có thể rút lại mục còn trong hàng đợi.', '**Send now**를 선택하면 다음 단계에서 모든 항목이 채팅 메시지 하나로 에이전트에게 전달됩니다. **Queue**를 선택하면 단계가 바뀌거나, 작업을 마치거나, 에이전트가 질문하거나, 대화 한 턴이 끝나는 등 다음 체크포인트에 도달할 때까지 기다립니다. 대기 중인 항목은 취소할 수 있습니다.', '**Send now** จะรวมทุกรายการเป็นข้อความแชตเดียวแล้วส่งเมื่อเอเจนต์เริ่มขั้นตอนถัดไป ส่วน **Queue** จะรอจุดตรวจถัดไป เช่น เมื่อเปลี่ยนขั้นตอน ทำงานเสร็จ มีคำถามถึงคุณ หรือจบรอบการสนทนา คุณถอนรายการที่ยังอยู่ในคิวได้')
              ],
              [
                T('feedback read-back', 'feedback read-back (phần đọc lại phản hồi)', '피드백 이해 내용 확인', 'การทวนความเข้าใจข้อเสนอแนะ'),
                T('After the agent has your item, it says how it understood it. In the RPI Workflow canvas this shows under **Feedback history** with **Correct this**. The Code Review skill also reads each item back.', 'Khi nhận được phản hồi, agent sẽ nhắc lại để bạn kiểm tra xem agent đã hiểu đúng chưa. Trong canvas RPI Workflow, nội dung này hiện ở **Feedback history** kèm tùy chọn **Correct this**. Skill Code Review cũng nhắc lại từng mục.', '에이전트가 항목을 받으면 어떻게 이해했는지 알려 줍니다. RPI Workflow 캔버스에서는 **Feedback history** 아래에 **Correct this**와 함께 표시됩니다. Code Review 스킬도 항목마다 이해한 내용을 알려 줍니다.', 'เมื่อเอเจนต์รับรายการแล้วจะบอกว่าเข้าใจอย่างไร ในแคนวาส RPI Workflow ข้อความนี้อยู่ใต้ **Feedback history** พร้อม **Correct this** สกิล Code Review ก็ทวนความเข้าใจทีละรายการเช่นกัน')
              ],
              [
                T('Live, Follow agent', 'Live, Follow agent', 'Live, Follow agent', 'Live, Follow agent'),
                T('In the RPI Workflow canvas, **Live** means it is following the agent. If you pick another phase or start typing, it stops: press **Follow agent** or `f`. In the Session Log, the **Live** chip pauses updates when you select it.', 'Trong canvas RPI Workflow, **Live** nghĩa là nó đang theo dõi agent. Nếu bạn chọn giai đoạn khác hoặc bắt đầu gõ, nó dừng: nhấn **Follow agent** hoặc `f`. Trong Session Log, chip **Live** tạm dừng cập nhật khi bạn chọn nó.', 'RPI Workflow 캔버스에서 **Live**는 에이전트를 따라가는 중이라는 뜻입니다. 다른 단계를 선택하거나 입력을 시작하면 멈추므로 **Follow agent** 또는 `f`를 누르세요. Session Log에서는 **Live** 칩을 선택하면 업데이트가 일시 중지됩니다.', 'ในแคนวาส RPI Workflow **Live** หมายถึงกำลังติดตามเอเจนต์ หากเลือกขั้นตอนอื่นหรือเริ่มพิมพ์ การติดตามจะหยุด ให้กด **Follow agent** หรือ `f` ใน Session Log การเลือกชิป **Live** จะพักการอัปเดต')
              ],
              [
                T('Follow latest', 'Follow latest', 'Follow latest', 'Follow latest'),
                T('A Session Log header button that keeps the feed on the newest entry. Scrolling up turns it off.', 'Nút ở đầu Session Log giúp bạn luôn xem được mục mới nhất. Khi bạn cuộn lên, tính năng này sẽ tắt.', '피드에 최신 항목을 계속 표시하는 Session Log 헤더 버튼입니다. 위로 스크롤하면 꺼집니다.', 'ปุ่มบนส่วนหัวของ Session Log ที่ทำให้ฟีดแสดงรายการล่าสุดเสมอ เลื่อนขึ้นเพื่อปิด')
              ],
              [
                T('coverage board', 'coverage board (bảng độ bao phủ)', '검토 범위 보드', 'บอร์ดขอบเขตการตรวจ'),
                T('In the Code Review canvas, lanes for **Needs review**, **In progress** and **Reviewed**. **Reviewed** means every required perspective finished its files. It is not human approval.', 'Bảng trong canvas Code Review có ba làn: **Needs review**, **In progress** và **Reviewed**. **Reviewed** cho biết các tệp đã được kiểm tra xong theo mọi góc nhìn bắt buộc, không có nghĩa là đã được người review phê duyệt.', 'Code Review 캔버스의 **Needs review**, **In progress**, **Reviewed** 레인입니다. **Reviewed**는 모든 필수 관점에서 담당 파일 검토를 마쳤다는 뜻이지 사람이 승인했다는 뜻은 아닙니다.', 'เลน **Needs review**, **In progress** และ **Reviewed** ในแคนวาส Code Review สถานะ **Reviewed** หมายถึงตรวจไฟล์ที่เกี่ยวข้องครบทุกมุมมองที่จำเป็นแล้ว ไม่ใช่การอนุมัติโดยคน')
              ],
              [
                T('Needs you', 'Needs you', 'Needs you', 'Needs you'),
                T('In the Code Review canvas, a counter of the High and Critical findings you have not marked as seen yet.', 'Trong canvas Code Review, bộ đếm các phát hiện High và Critical mà bạn chưa đánh dấu là đã xem.', 'Code Review 캔버스에서 아직 확인했다고 표시하지 않은 High 및 Critical 등급 지적 사항의 수입니다.', 'ตัวนับข้อค้นพบระดับ High และ Critical ในแคนวาส Code Review ที่คุณยังไม่ได้ทำเครื่องหมายว่าเห็นแล้ว')
              ]
            ]
          },
          {
            type: 'check',
            id: 'team-glossary-harness',
            kind: 'verify',
            label: {
              en: 'I can say in one sentence what a harness is and which one HVE Core supports.',
              vi: 'Tôi có thể nói trong một câu harness là gì và HVE Core hỗ trợ harness nào.',
              ko: '하네스가 무엇이고 HVE Core가 어떤 하네스를 지원하는지 한 문장으로 설명할 수 있습니다.',
              th: 'ฉันอธิบายได้ในหนึ่งประโยคว่าฮาร์เนสคืออะไรและ HVE Core รองรับฮาร์เนสใด'
            }
          }
        ]
      },

      /* 8. Where to go next ------------------------------------------------------------------- */
      {
        id: 'team-next-steps',
        title: { en: 'Where to go next', vi: 'Bước tiếp theo sau bài thực hành', ko: '다음 단계', th: 'ไปต่อที่ไหนดี' },
        why: {
          en: 'The lab ends, but the habit only sticks when you use RPI on real work.',
          vi: 'Để duy trì thói quen sau khi kết thúc bài thực hành, hãy áp dụng RPI vào công việc thực tế.',
          ko: '실습은 끝나지만 실제 업무에 RPI를 적용해야 습관이 자리 잡습니다.',
          th: 'แล็บจบแล้ว แต่การใช้ RPI จะติดเป็นนิสัยได้ก็ต่อเมื่อนำไปใช้กับงานจริง'
        },
        blocks: [
          { type: 'text', text: { en: '**Start here**', vi: '**Điểm bắt đầu**', ko: '**여기서 시작하세요**', th: '**เริ่มที่นี่**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE docs site', vi: 'Trang tài liệu HVE', ko: 'HVE 문서 사이트', th: 'เว็บไซต์เอกสาร HVE' }, url: U('urlDocsSite') },
              { label: { en: 'HVE Core repository', vi: 'Repository HVE Core', ko: 'HVE Core 저장소', th: 'ที่เก็บ HVE Core' }, url: U('urlHve') },
              { label: { en: 'HVE Core release v4.0.0', vi: 'Bản phát hành HVE Core v4.0.0', ko: 'HVE Core 릴리스 v4.0.0', th: 'HVE Core รีลีส v4.0.0' }, url: U('urlReleaseV4') }
            ]
          },
          { type: 'text', text: { en: '**Guides by role**', vi: '**Hướng dẫn theo vai trò**', ko: '**역할별 가이드**', th: '**คู่มือตามบทบาท**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE guide by role', vi: 'Hướng dẫn HVE theo vai trò', ko: '역할별 HVE 가이드', th: 'คู่มือ HVE ตามบทบาท' }, url: U('urlHveGuide') },
              { label: { en: 'Engineer guide', vi: 'Hướng dẫn cho Engineer', ko: '엔지니어 가이드', th: 'คู่มือวิศวกร' }, url: U('urlEngineer') },
              { label: { en: 'Tech Lead guide', vi: 'Hướng dẫn cho Tech Lead', ko: '기술 리드 가이드', th: 'คู่มือหัวหน้าทีมเทคนิค' }, url: U('urlTechLead') },
              { label: { en: 'New Contributor guide', vi: 'Hướng dẫn cho New Contributor', ko: '신규 기여자 가이드', th: 'คู่มือผู้ร่วมพัฒนามือใหม่' }, url: U('urlNewContributor') },
              { label: { en: 'Your first workflow', vi: 'Quy trình đầu tiên của bạn', ko: '첫 워크플로', th: 'เวิร์กโฟลว์แรกของคุณ' }, url: U('urlFirstWorkflow') }
            ]
          },
          { type: 'text', text: { en: '**RPI**', vi: '**RPI**', ko: '**RPI**', th: '**RPI**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'RPI overview', vi: 'Tổng quan về RPI', ko: 'RPI 개요', th: 'ภาพรวม RPI' }, url: U('urlRpi') },
              { label: { en: 'Why RPI', vi: 'Vì sao dùng RPI', ko: 'RPI를 쓰는 이유', th: 'ทำไมต้องใช้ RPI' }, url: U('urlWhyRpi') },
              { label: { en: 'Context engineering', vi: 'Context engineering', ko: '컨텍스트 엔지니어링', th: 'วิศวกรรมบริบท' }, url: U('urlContext') },
              { label: { en: 'Using RPI together', vi: 'Dùng RPI kết hợp', ko: '함께 RPI 사용하기', th: 'ใช้ RPI ร่วมกัน' }, url: U('urlUsingTogether') }
            ]
          },
          { type: 'text', text: { en: '**Reference**', vi: '**Tài liệu tham khảo**', ko: '**참조**', th: '**ข้อมูลอ้างอิง**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'Skills reference', vi: 'Tài liệu tham khảo về skill', ko: '스킬 참조', th: 'ข้อมูลอ้างอิงสกิล' }, url: U('urlSkills') },
              { label: { en: 'HVE Core plugins', vi: 'Các plugin HVE Core', ko: 'HVE Core 플러그인', th: 'ปลั๊กอิน HVE Core' }, url: U('urlPlugins') },
              { label: { en: 'Migration guide', vi: 'Hướng dẫn chuyển đổi', ko: '마이그레이션 가이드', th: 'คู่มือการย้ายระบบ' }, url: U('urlMigration') }
            ]
          },
          { type: 'text', text: { en: '**What to do next week**', vi: '**Việc nên làm trong tuần tới**', ko: '**다음 주에 할 일**', th: '**สิ่งที่จะทำสัปดาห์หน้า**' } },
          {
            type: 'steps',
            items: [
              {
                en: 'Pick one real task that is small and clear, such as a bug or a small feature.',
                vi: 'Chọn một công việc thực tế nhỏ và rõ ràng, chẳng hạn một lỗi hoặc một tính năng nhỏ.',
                ko: '버그 수정이나 작은 기능 추가처럼 범위가 작고 명확한 실제 작업을 하나 고르세요.',
                th: 'เลือกงานจริงที่เล็กและชัดเจนหนึ่งงาน เช่น แก้บั๊กหรือเพิ่มฟีเจอร์เล็กๆ'
              },
              {
                en: 'Run `{{skill:rpi}} phase=plan` on it and read the plan before any code is written.',
                vi: 'Chạy `{{skill:rpi}} phase=plan` cho công việc đó và đọc kế hoạch trước khi viết bất kỳ dòng code nào.',
                ko: '해당 작업에 `{{skill:rpi}} phase=plan`을 실행하고 코드 작성 전에 계획을 읽으세요.',
                th: 'รัน `{{skill:rpi}} phase=plan` กับงานนั้น แล้วอ่านแผนก่อนเริ่มเขียนโค้ด'
              },
              {
                en: 'Keep `.copilot-tracking/` in the `.gitignore` of that repository.',
                vi: 'Để `.copilot-tracking/` trong `.gitignore` của repository đó.',
                ko: '해당 저장소의 `.gitignore`에 `.copilot-tracking/`을 계속 포함하세요.',
                th: 'คง `.copilot-tracking/` ไว้ใน `.gitignore` ของที่เก็บนั้น'
              },
              {
                en: 'After Implement, run `{{skill:rpi}} phase=review` and decide what to fix, investigate, or defer.',
                vi: 'Sau khi Implement, chạy `{{skill:rpi}} phase=review` và quyết định điều gì cần sửa, cần điều tra hoặc hoãn lại.',
                ko: 'Implement 후 `{{skill:rpi}} phase=review`를 실행하고 무엇을 수정, 조사, 보류할지 결정하세요.',
                th: 'หลัง Implement ให้รัน `{{skill:rpi}} phase=review` แล้วตัดสินใจว่าจะแก้ไข ตรวจสอบเพิ่มเติม หรือเลื่อนเรื่องใดไว้ก่อน'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Plan prompt for your real task (edit the description first)', vi: 'Prompt lập kế hoạch cho công việc thực tế của bạn (hãy sửa phần mô tả trước)', ko: '실제 작업의 계획 프롬프트(먼저 설명을 수정하세요)', th: 'พรอมต์วางแผนงานจริงของคุณ (แก้คำอธิบายก่อน)' },
            text: {
              en: '{{skill:rpi}} phase=plan YOUR TASK: describe it in one or two sentences here. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan YOUR TASK: mô tả công việc của bạn trong một hoặc hai câu ở đây. Dừng lại trước khi sửa tệp nguồn.',
              ko: '{{skill:rpi}} phase=plan 내 작업: 여기에 한두 문장으로 설명하세요. 소스 파일을 편집하기 전에 멈춰 줘.',
              th: '{{skill:rpi}} phase=plan งานของฉัน: อธิบายงานที่นี่ในหนึ่งหรือสองประโยค หยุดก่อนแก้ไขไฟล์ซอร์ส'
            }
          },
          {
            type: 'command',
            label: { en: 'Keep tracking files out of Git (skip if `.gitignore` already has it)', vi: 'Giữ tệp theo dõi ngoài Git (bỏ qua nếu `.gitignore` đã có)', ko: 'Git에서 추적 파일 제외하기(`.gitignore`에 이미 있다면 건너뛰세요)', th: 'ไม่ให้ Git ติดตามไฟล์บันทึกงาน (ข้ามหากมีใน `.gitignore` แล้ว)' },
            byOs: {
              windows: 'Add-Content -Path .gitignore -Value ".copilot-tracking/"',
              mac: 'echo ".copilot-tracking/" >> .gitignore',
              linux: 'echo ".copilot-tracking/" >> .gitignore'
            }
          },
          { type: 'command', label: { en: 'Check the rule', vi: 'Kiểm tra quy tắc', ko: '규칙 확인하기', th: 'ตรวจสอบกฎ' }, ref: 'gitCheckIgnore' },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Stuck on the ignore rule? The first RPI module walks through it: [First RPI](#first-rpi).',
              vi: 'Vướng ở quy tắc ignore? Module RPI đầu tiên có hướng dẫn chi tiết: [First RPI](#first-rpi).',
              ko: '제외 규칙이 어렵나요? 첫 RPI 모듈에서 단계별로 설명합니다. [첫 RPI](#first-rpi)',
              th: 'ติดปัญหาเรื่องกฎการละเว้นไหม โมดูล RPI แรกอธิบายทีละขั้นตอน: [RPI ครั้งแรก](#first-rpi)'
            }
          },
          {
            type: 'check',
            id: 'team-next-steps-task',
            kind: 'requirement',
            label: { en: 'I picked one real task to try RPI on.', vi: 'Tôi đã chọn một công việc thực tế để thử RPI.', ko: 'RPI를 적용해 볼 실제 작업을 하나 골랐습니다.', th: 'ฉันเลือกงานจริงหนึ่งงานที่จะลองใช้ RPI แล้ว' }
          },
          {
            type: 'check',
            id: 'team-next-steps-ignored',
            kind: 'verify',
            label: {
              en: 'In that repository, `git check-ignore -v .copilot-tracking` shows a `.gitignore` rule.',
              vi: 'Trong repository đó, `git check-ignore -v .copilot-tracking` hiển thị một quy tắc trong `.gitignore`.',
              ko: '해당 저장소에서 `git check-ignore -v .copilot-tracking`을 실행하면 `.gitignore` 규칙이 표시됩니다.',
              th: 'ในที่เก็บนั้น `git check-ignore -v .copilot-tracking` แสดงกฎจาก `.gitignore`'
            }
          }
        ]
      },

      /* 9. Recap ------------------------------------------------------------------------------- */
      {
        id: 'team-finish',
        title: { en: 'You finished the lab', vi: 'Bạn đã hoàn thành bài lab', ko: '실습을 마쳤습니다', th: 'คุณทำแล็บเสร็จแล้ว' },
        why: {
          en: 'Saying the loop in your own words is the quickest way to know it stuck.',
          vi: 'Cách nhanh nhất để biết bạn đã hiểu quy trình hay chưa là thử tự giải thích từng bước.',
          ko: '이 과정을 자기 말로 설명해 보면 제대로 익혔는지 가장 빨리 알 수 있습니다.',
          th: 'วิธีที่เร็วที่สุดที่จะรู้ว่าจำได้แล้วหรือยังคืออธิบายวงจรนี้ด้วยคำพูดของคุณเอง'
        },
        blocks: [
          {
            type: 'text',
            text: { en: 'Here is what you covered:', vi: 'Cùng nhìn lại những gì bạn đã làm:', ko: '지금까지 다룬 내용입니다.', th: 'เนื้อหาที่คุณเรียนมา' }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Set up: tools and HVE Core on your route ([Prerequisites](#prereqs), [Install](#install)).',
                vi: 'Thiết lập: công cụ và HVE Core trên route của bạn ([Prerequisites](#prereqs), [Install](#install)).',
                ko: '준비: 선택한 실습 환경에 맞게 도구와 HVE Core 설정([사전 준비](#prereqs), [설치](#install)).',
                th: 'เตรียมพร้อม: ตั้งค่าเครื่องมือและ HVE Core สำหรับช่องทางที่เลือก ([เตรียมความพร้อม](#prereqs), [ติดตั้ง](#install))'
              },
              {
                en: 'Work: Plan, Implement, Review, and Follow-up on a small app ([First RPI](#first-rpi), [Plan](#plan), [Implement](#implement), [Review](#review)).',
                vi: 'Làm việc: Plan, Implement, Review và Follow-up trên một ứng dụng nhỏ ([First RPI](#first-rpi), [Plan](#plan), [Implement](#implement), [Review](#review)).',
                ko: '작업: 작은 앱에서 계획, 구현, 검토, 후속 조치 진행([첫 RPI](#first-rpi), [계획](#plan), [구현](#implement), [검토](#review)).',
                th: 'ลงมือทำ: วางแผน พัฒนา ตรวจ และติดตามผลในแอปเล็กๆ ([RPI ครั้งแรก](#first-rpi), [วางแผน](#plan), [พัฒนา](#implement), [ตรวจ](#review))'
              },
              {
                en: 'Go further: the resumable full workflow and the specialist skills ([Full workflow](#full), [Skills](#skills)).',
                vi: 'Nâng cao: chạy workflow đầy đủ có thể tiếp tục từ chỗ đã dừng và dùng các skill chuyên biệt ([Full workflow](#full), [Skills](#skills)).',
                ko: '심화: 중단한 곳부터 재개할 수 있는 전체 워크플로와 전문 스킬([전체 워크플로](#full), [스킬](#skills)).',
                th: 'ต่อยอด: เวิร์กโฟลว์เต็มรูปแบบที่กลับมาทำต่อได้และสกิลเฉพาะทาง ([เวิร์กโฟลว์เต็มรูปแบบ](#full), [สกิล](#skills))'
              },
              {
                en: 'Share: team settings, pinning, updates, and troubleshooting (this module).',
                vi: 'Chia sẻ: cài đặt nhóm, ghim phiên bản, cập nhật và xử lý sự cố (module này).',
                ko: '공유: 팀 설정, 버전 고정, 업데이트, 문제 해결(이 모듈).',
                th: 'แชร์: การตั้งค่าทีม การตรึงเวอร์ชัน การอัปเดต และการแก้ไขปัญหา (โมดูลนี้)'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Now say the loop out loud, one sentence for each part. A model answer: Plan writes a saved plan before any code is written. Implement follows that plan and logs the changes. Review checks the result with a fresh context and records findings. Follow-up decides what to fix, investigate, or defer, or closes out cleanly.',
              vi: 'Hãy thử nói thành lời, mỗi giai đoạn một câu. Ví dụ: Ở Plan, bạn lập và lưu kế hoạch trước khi viết code. Ở Implement, bạn làm theo kế hoạch và ghi lại các thay đổi. Ở Review, bạn kiểm tra kết quả với ngữ cảnh mới và ghi lại các phát hiện. Ở Follow-up, bạn quyết định mục nào cần sửa, điều tra thêm hoặc hoãn lại, hay khép lại công việc nếu không còn gì cần xử lý.',
              ko: '이제 각 단계를 한 문장씩 소리 내어 설명해 보세요. 예시 답변: Plan에서는 코드를 작성하기 전에 계획을 세워 저장합니다. Implement에서는 계획에 따라 작업하고 변경 사항을 기록합니다. Review에서는 새 맥락에서 결과를 확인하고 지적 사항을 기록합니다. Follow-up에서는 무엇을 수정, 조사, 보류할지 결정하거나 남은 일 없이 마무리합니다.',
              th: 'ลองพูดอธิบายวงจรนี้ออกมาขั้นตอนละหนึ่งประโยค ตัวอย่างคำตอบ: Plan เขียนและบันทึกแผนก่อนเริ่มเขียนโค้ด Implement ทำตามแผนและบันทึกการเปลี่ยนแปลง Review ตรวจผลด้วยบริบทใหม่และบันทึกข้อค้นพบ Follow-up ตัดสินใจว่าจะแก้ไข ตรวจสอบเพิ่มเติม หรือเลื่อนเรื่องใดไว้ก่อน หรือปิดงานโดยไม่มีอะไรค้าง'
            }
          },
          {
            type: 'check',
            id: 'team-finish-explain',
            kind: 'requirement',
            label: {
              en: 'I can explain, in one sentence each, what Plan, Implement, Review, and Follow-up do.',
              vi: 'Tôi có thể giải thích Plan, Implement, Review và Follow-up, mỗi giai đoạn một câu.',
              ko: 'Plan, Implement, Review, Follow-up이 각각 하는 일을 한 문장씩 설명할 수 있습니다.',
              th: 'ฉันอธิบายได้ว่า Plan, Implement, Review และ Follow-up ทำอะไรบ้าง ขั้นตอนละหนึ่งประโยค'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
