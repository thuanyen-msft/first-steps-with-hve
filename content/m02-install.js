/* M2 "Install HVE Core": choose the plugin, install it on the learner's route, verify /rpi, and fix common problems. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'install',
    group: 'core',
    title: T('Install HVE Core', 'Cài đặt HVE Core', 'HVE Core 설치', 'ติดตั้ง HVE Core'),
    summary: T(
      'Install the HVE Core plugin in your client and check that the `rpi` skill shows up.',
      'Cài plugin HVE Core vào client rồi kiểm tra xem skill `rpi` có xuất hiện không.',
      '클라이언트에 HVE Core 플러그인을 설치하고 `rpi` 스킬이 표시되는지 확인하세요.',
      'ติดตั้งปลั๊กอิน HVE Core ในไคลเอนต์ แล้วตรวจสอบว่าสกิล `rpi` ปรากฏขึ้น'
    ),
    goal: T(
      'Install the hve-core plugin on your route and confirm the rpi skill appears in a new session.',
      'Cài plugin hve-core theo route của bạn và xác nhận skill rpi xuất hiện trong một phiên mới.',
      '선택한 실습 환경에 hve-core 플러그인을 설치하고 새 세션에서 rpi 스킬이 표시되는지 확인합니다.',
      'ติดตั้งปลั๊กอิน hve-core ในช่องทางที่เลือก แล้วตรวจสอบว่ามีสกิล rpi ในเซสชันใหม่'
    ),
    produces: [
      T('The hve-core plugin installed in your client', 'Plugin hve-core đã được cài trong client của bạn', '클라이언트에 설치된 hve-core 플러그인', 'ปลั๊กอิน hve-core ที่ติดตั้งในไคลเอนต์แล้ว'),
      T('The rpi skill visible when you type a slash', 'Skill rpi hiện ra khi bạn gõ dấu gạch chéo', '슬래시를 입력하면 표시되는 rpi 스킬', 'สกิล rpi ที่ปรากฏเมื่อพิมพ์เครื่องหมายสแลช')
    ],
    needs: [
      T('Module 1 done, with your client signed in', 'Đã xong module 1, client đã đăng nhập', '모듈 1을 마치고 클라이언트에 로그인한 상태', 'ทำโมดูล 1 เสร็จแล้วและลงชื่อเข้าใช้ไคลเอนต์อยู่'),
      T('Access to GitHub and the plugin marketplace', 'Truy cập được GitHub và plugin marketplace', 'GitHub 및 플러그인 마켓플레이스 접근 권한', 'สิทธิ์เข้าถึง GitHub และมาร์เก็ตเพลสปลั๊กอิน')
    ],
    done: [
      T('Your client lists the hve-core plugin', 'Client của bạn liệt kê plugin hve-core', '클라이언트의 플러그인 목록에 hve-core 플러그인이 표시됩니다.', 'ไคลเอนต์แสดงปลั๊กอิน hve-core ในรายการ'),
      T('You can see rpi when you type a slash', 'Bạn thấy rpi khi gõ dấu gạch chéo', '슬래시를 입력하면 rpi가 보입니다.', 'พิมพ์เครื่องหมายสแลชแล้วเห็น rpi')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Install one route only. Mixing All with focused plugins, or the plugin with the VS Code extension, duplicates skills.',
          'Chỉ cài theo một route. Nếu cài plugin All cùng các plugin chuyên biệt, hoặc cài cả plugin lẫn extension VS Code, bạn sẽ thấy các skill bị liệt kê hai lần.',
          '실습 환경 하나만 골라 설치하세요. All과 개별 플러그인을 함께 설치하거나 플러그인과 VS Code 확장을 함께 설치하면 스킬이 중복됩니다.',
          'ติดตั้งผ่านช่องทางเดียวเท่านั้น ถ้าใช้ All ร่วมกับปลั๊กอินเฉพาะด้าน หรือใช้ปลั๊กอินร่วมกับส่วนขยาย VS Code สกิลจะซ้ำกัน'
        ),
        T(
          'In VS Code, HVE Core works only with the Copilot harness. A chat that starts with Local does not load the skills.',
          'Trong VS Code, HVE Core chỉ hoạt động với harness Copilot. Nếu tiêu đề chat bắt đầu bằng Local, các skill của HVE Core sẽ không được nạp.',
          'VS Code에서 HVE Core는 Copilot 하네스에서만 작동합니다. 채팅 제목이 Local로 시작하면 스킬이 로드되지 않습니다.',
          'ใน VS Code นั้น HVE Core ทำงานได้เฉพาะกับฮาร์เนส Copilot แชตที่ชื่อขึ้นต้นด้วย Local จะไม่โหลดสกิล'
        ),
        T(
          'This lab installs the current main catalog. Stable and Prerelease carry older catalogs, and a plugin installed from source has no release attestation. Pinning a tag is covered in module 10.',
          'Trong bài lab này, bạn cài plugin từ danh mục hiện tại trên branch main. Stable và Prerelease dùng danh mục cũ hơn. Plugin cài từ mã nguồn không có chứng thực bản phát hành. Module 10 sẽ hướng dẫn cách ghim tag.',
          '이 실습에서는 현재 main 브랜치의 카탈로그에서 플러그인을 설치합니다. Stable과 Prerelease에는 이전 카탈로그가 들어 있으며, 소스에서 설치한 플러그인에는 릴리스 증명이 없습니다. 태그를 고정하는 방법은 모듈 10에서 다룹니다.',
          'แล็บนี้ให้ติดตั้งปลั๊กอินจากแค็ตตาล็อกปัจจุบันใน branch main โดย Stable และ Prerelease มีแค็ตตาล็อกเก่ากว่า ส่วนปลั๊กอินที่ติดตั้งจากซอร์สจะไม่มีหลักฐานรับรองการเผยแพร่รุ่น โมดูล 10 จะสอนวิธีล็อกแท็ก'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who sees rpi when they type a slash?" Help everyone else with the troubleshooting table before module 3.',
          'Điểm kiểm tra: hỏi cả lớp “Ai thấy rpi khi gõ dấu gạch chéo?” Dùng bảng xử lý sự cố để giúp những người chưa thấy rpi trước khi vào module 3.',
          '중간 점검: “슬래시를 입력하면 rpi가 보이는 분 계신가요?”라고 물어보세요. 모듈 3 전에 문제 해결 표를 참고해 나머지 참가자를 도와주세요.',
          'จุดตรวจสอบ: ถามทุกคนว่า “ใครพิมพ์เครื่องหมายสแลชแล้วเห็น rpi บ้าง” ใช้ตารางแก้ปัญหาช่วยคนที่ยังไม่เห็นก่อนเริ่มโมดูล 3'
        ),
        T(
          'Checkpoint: ask the VS Code learners, "Does your chat title start with Copilot, not Local?"',
          'Điểm kiểm tra: hỏi các học viên VS Code, "Tiêu đề chat của bạn bắt đầu bằng Copilot chứ không phải Local?"',
          '중간 점검: VS Code 사용자에게 “채팅 제목이 Local이 아니라 Copilot으로 시작하나요?”라고 물어보세요.',
          'จุดตรวจสอบ: ถามผู้ใช้ VS Code ว่า “ชื่อแชตของคุณขึ้นต้นด้วย Copilot ไม่ใช่ Local ใช่ไหม”'
        )
      ]
    },
    steps: [
      {
        id: 'install-choose',
        title: T('Choose what to install', 'Chọn plugin cần cài', '설치할 항목 선택', 'เลือกสิ่งที่จะติดตั้ง'),
        why: T(
          'One plugin gives you every skill in this lab, and installing two overlapping sets causes duplicates.',
          'Chỉ cần một plugin là bạn có đủ skill cho cả bài lab. Nếu cài hai bộ có chung một số skill, bạn sẽ thấy các skill đó xuất hiện hai lần.',
          '플러그인 하나로 이 실습에 필요한 모든 스킬을 사용할 수 있습니다. 구성이 겹치는 두 패키지를 설치하면 스킬이 중복됩니다.',
          'ปลั๊กอินตัวเดียวมีครบทุกสกิลที่ใช้ในแล็บนี้ หากติดตั้งสองชุดที่มีสกิลทับซ้อนกัน จะเกิดรายการซ้ำ'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Which plugins carry the canvases comes from the HVE canvas guide and plugin docs. The VS Code extension (VSIX) was not installed to confirm that it has none.',
            'Thông tin về những plugin có kèm canvas dựa trên hướng dẫn canvas và tài liệu plugin của HVE. Chưa cài thử extension VS Code (VSIX) để xác nhận rằng extension này không có canvas.',
            '캔버스가 포함된 플러그인은 HVE 캔버스 가이드와 플러그인 문서를 기준으로 정리했습니다. VS Code 확장(VSIX)에 캔버스가 없는지는 직접 설치해 확인하지 않았습니다.',
            'ข้อมูลว่าปลั๊กอินใดมีแคนวาสอ้างอิงจากคู่มือแคนวาส HVE และเอกสารปลั๊กอิน ไม่ได้ติดตั้งส่วนขยาย VS Code (VSIX) เพื่อยืนยันว่าไม่มีแคนวาส'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'For this workshop install the **All** plugin: `hve-core@hve-core`. It carries `hve-base`, `hve-delivery`, `hve-planning`, and `hve-trust-and-safety`, including the canvases.',
              'Trong workshop này, hãy cài plugin **All**: `hve-core@hve-core`. Plugin này bao gồm `hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety` và cả các canvas.',
              '이 워크숍에서는 **All** 플러그인 `hve-core@hve-core`를 설치하세요. 캔버스와 함께 `hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`가 모두 포함되어 있습니다.',
              'เวิร์กช็อปนี้ให้ติดตั้งปลั๊กอิน **All** ชื่อ `hve-core@hve-core` ซึ่งรวม `hve-base`, `hve-delivery`, `hve-planning` และ `hve-trust-and-safety` พร้อมแคนวาสไว้ด้วย'
            )
          },
          {
            type: 'table',
            head: [T('Option', 'Lựa chọn', '옵션', 'ตัวเลือก'), T('Install name', 'Tên cài đặt', '설치 이름', 'ชื่อที่ใช้ติดตั้ง'), T('Use it when', 'Dùng khi', '이럴 때 사용하세요', 'ใช้เมื่อ')],
            rows: [
              [
                T('All (this lab)', 'All (bài lab này)', 'All(이 실습)', 'All (แล็บนี้)'),
                T('`hve-core@hve-core`', '`hve-core@hve-core`', '`hve-core@hve-core`', '`hve-core@hve-core`'),
                T('You want every skill and canvas.', 'Bạn muốn có mọi skill và canvas.', '모든 스킬과 캔버스가 필요할 때', 'ต้องการทุกสกิลและทุกแคนวาส')
              ],
              [
                T('Focused plugins', 'Plugin chuyên biệt', '개별 플러그인', 'ปลั๊กอินเฉพาะด้าน'),
                T('`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`', '`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`', '`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`', '`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`'),
                T('You want a smaller install. Use them instead of All, never together.', 'Bạn muốn cài gọn hơn. Dùng thay cho All, không bao giờ dùng cùng lúc.', '설치 범위를 줄이고 싶을 때 사용합니다. All 대신 사용하고 둘을 함께 설치하지 마세요.', 'ต้องการติดตั้งให้น้อยลง ให้ใช้แทน All ห้ามติดตั้งร่วมกัน')
              ],
              [
                T('Experimentation (optional)', 'Experimentation (tùy chọn)', 'Experimentation(선택 사항)', 'Experimentation (ทางเลือก)'),
                T('`hve-experimentation`', '`hve-experimentation`', '`hve-experimentation`', '`hve-experimentation`'),
                T('You want experimental slash-only skills. It can sit beside either setup.', 'Bạn muốn thử các skill chỉ gọi được bằng lệnh slash. Có thể cài thêm plugin này dù bạn chọn cách nào ở trên.', '슬래시 명령으로만 호출하는 실험적 스킬이 필요할 때 사용합니다. 위 두 구성 중 어느 쪽과도 함께 설치할 수 있습니다.', 'ต้องการลองสกิลทดลองที่เรียกได้ด้วยคำสั่งสแลชเท่านั้น ติดตั้งเพิ่มได้กับทั้งสองแบบข้างต้น')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Where the canvases come from', 'Canvas đến từ đâu', '캔버스는 어디에서 제공되나요?', 'แคนวาสมาจากไหน'),
            text: {
              en: HVE.refs.canvasHosts.shippedBy.en + ' They are optional: see [Canvases](#start-canvases).',
              vi: HVE.refs.canvasHosts.shippedBy.vi + ' Chúng không bắt buộc: xem [Canvas](#start-canvases).',
              ko: HVE.refs.canvasHosts.shippedBy.ko + ' 캔버스는 선택 사항입니다. [캔버스](#start-canvases)를 참고하세요.',
              th: HVE.refs.canvasHosts.shippedBy.th + ' จะใช้แคนวาสหรือไม่ก็ได้ ดู[แคนวาส](#start-canvases)'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'Do not combine All with focused plugins or with the partner workshop’s VS Code extension. Copilot would list duplicate skills.',
              'Đừng dùng All cùng các plugin chuyên biệt hoặc extension VS Code của workshop đối tác. Copilot sẽ hiển thị skill trùng lặp.',
              'All을 개별 플러그인이나 파트너 워크숍의 VS Code 확장과 함께 설치하지 마세요. Copilot에 스킬이 중복 표시됩니다.',
              'อย่าใช้ All ร่วมกับปลั๊กอินเฉพาะด้านหรือส่วนขยาย VS Code ของเวิร์กช็อปสำหรับพันธมิตร เพราะ Copilot จะแสดงสกิลซ้ำ'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'This lab follows the `main` catalog. Release branches such as Stable and Prerelease can carry older catalogs. See module 10 for pinning a release tag.',
              'Bài lab này dùng danh mục trên branch `main`. Các branch phát hành như Stable và Prerelease có thể dùng danh mục cũ hơn. Xem cách ghim tag phát hành ở module 10.',
              '이 실습은 `main` 카탈로그를 따릅니다. Stable, Prerelease 같은 릴리스 브랜치에는 이전 카탈로그가 들어 있을 수 있습니다. 릴리스 태그 고정 방법은 모듈 10을 참고하세요.',
              'แล็บนี้อิงตามแค็ตตาล็อก `main` branch สำหรับออกรุ่น เช่น Stable และ Prerelease อาจมีแค็ตตาล็อกเก่ากว่า ดูวิธีล็อกแท็กรุ่นเผยแพร่ในโมดูล 10'
            )
          },
          {
            type: 'check',
            id: 'install-choose-all',
            kind: 'requirement',
            label: T(
              'I will install only `hve-core@hve-core` and no focused HVE plugins.',
              'Tôi sẽ chỉ cài `hve-core@hve-core` và không cài plugin HVE chuyên biệt nào.',
              '`hve-core@hve-core`만 설치하고 개별 HVE 플러그인은 설치하지 않겠습니다.',
              'ฉันจะติดตั้งเฉพาะ `hve-core@hve-core` และไม่ติดตั้งปลั๊กอิน HVE เฉพาะด้าน'
            )
          }
        ]
      },
      {
        id: 'install-vscode-harness',
        title: T('VS Code: use the Copilot harness', 'VS Code: dùng harness Copilot', 'VS Code: Copilot 하네스 사용', 'VS Code: ใช้ฮาร์เนส Copilot'),
        routes: ['vscode'],
        why: T(
          'HVE Core supports only the Copilot harness. VS Code\'s Local harness does not load its skills.',
          'HVE Core chỉ hỗ trợ harness Copilot. Harness Local của VS Code không nạp các skill của HVE Core.',
          'HVE Core는 Copilot 하네스만 지원합니다. VS Code의 Local 하네스는 HVE Core 스킬을 로드하지 않습니다.',
          'HVE Core รองรับเฉพาะฮาร์เนส Copilot โดยฮาร์เนส Local ของ VS Code จะไม่โหลดสกิลของ HVE Core'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Session Target, choosing Copilot before the first prompt, and the chat-title prefix match the HVE install guide. VS Code was not run here, and the control layout can differ.',
            'Hướng dẫn cài đặt HVE mô tả mục Session Target, cách chọn Copilot trước khi gửi prompt đầu tiên và phần đầu tiêu đề chat. Chưa chạy thử VS Code ở đây. Vị trí các nút có thể khác.',
            'HVE 설치 가이드에서 Session Target, 첫 프롬프트를 보내기 전에 Copilot을 선택하는 절차, 채팅 제목의 접두어를 확인했습니다. 여기서는 VS Code를 실행하지 않았습니다. 버전에 따라 메뉴 위치가 다를 수 있습니다.',
            'Session Target การเลือก Copilot ก่อนส่งพรอมต์แรก และคำขึ้นต้นของชื่อแชตตรงกับคู่มือติดตั้ง HVE ไม่ได้เปิดใช้ VS Code ที่นี่ ตำแหน่งตัวควบคุมอาจต่างออกไป'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Start a new chat in VS Code.', 'Bắt đầu một cuộc chat mới trong VS Code.', 'VS Code에서 새 채팅을 시작하세요.', 'เริ่มแชตใหม่ใน VS Code'),
              T('Before you send anything, open the **Session Target** control and select **Copilot** (not **Local**).', 'Trước khi gửi bất cứ thứ gì, mở mục **Session Target** và chọn **Copilot** (không chọn **Local**).', '메시지를 보내기 전에 **Session Target**을 열고 **Copilot**을 선택하세요(**Local** 아님).', 'ก่อนส่งข้อความใด ๆ ให้เปิด **Session Target** แล้วเลือก **Copilot** (ไม่ใช่ **Local**)'),
              T('Look at the start of the chat title: it should say **Copilot**.', 'Kiểm tra xem tiêu đề chat có bắt đầu bằng **Copilot** không.', '채팅 제목이 **Copilot**으로 시작하는지 확인하세요.', 'ดูว่าชื่อแชตขึ้นต้นด้วย **Copilot** หรือไม่')
            ]
          },
          {
            type: 'expect',
            scene: 'harness-picker',
            text: T(
              'The session target shows **Copilot** selected. The exact control layout can differ in your VS Code version.',
              'Trong mục Session Target, bạn sẽ thấy **Copilot** đang được chọn. Vị trí của mục này có thể khác tùy phiên bản VS Code.',
              'Session Target에서 **Copilot**이 선택되어 있습니다. VS Code 버전에 따라 메뉴 위치가 다를 수 있습니다.',
              'ใน Session Target จะเห็นว่าเลือก **Copilot** อยู่ ตำแหน่งของเมนูอาจต่างกันตามเวอร์ชัน VS Code'
            )
          },
          { type: 'links', items: [{ label: T('Choose an agent harness (VS Code docs)', 'Chọn harness cho agent (tài liệu VS Code)', '에이전트 하네스 선택(VS Code 문서)', 'เลือกฮาร์เนสเอเจนต์ (เอกสาร VS Code)'), url: U('urlVscodeHarness') }] },
          {
            type: 'check',
            id: 'install-vscode-harness-copilot',
            kind: 'verify',
            label: T('My chat title starts with **Copilot**, not **Local**.', 'Tiêu đề chat của tôi bắt đầu bằng **Copilot**, không phải **Local**.', '채팅 제목이 **Copilot**으로 시작하며 **Local**이 아닙니다.', 'ชื่อแชตของฉันขึ้นต้นด้วย **Copilot** ไม่ใช่ **Local**')
          }
        ]
      },
      {
        id: 'install-app',
        title: T('Install the plugin in the Copilot App', 'Cài plugin trong Copilot App', 'Copilot App에서 플러그인 설치', 'ติดตั้งปลั๊กอินใน Copilot App'),
        routes: ['app'],
        why: T(
          'The app installs plugins from a marketplace you add once.',
          'Ứng dụng cài plugin từ một marketplace mà bạn chỉ cần thêm một lần.',
          '앱에서는 마켓플레이스를 한 번 추가해 두면 그곳에서 플러그인을 설치할 수 있습니다.',
          'เพิ่มมาร์เก็ตเพลสเพียงครั้งเดียว แล้วแอปจะติดตั้งปลั๊กอินจากที่นั่นได้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The Customize, marketplace settings, Install and Installed order, then a new session, matches the HVE install guide. The App was not run here, so labels can differ by version.',
            'Các bước mở Customize, cấu hình marketplace, chọn Install, kiểm tra mục Installed rồi bắt đầu phiên mới đều khớp với hướng dẫn cài đặt HVE. Chưa chạy thử App ở đây. Tên các mục có thể khác tùy phiên bản.',
            'Customize, 마켓플레이스 설정, Install, Installed를 거쳐 새 세션을 시작하는 순서는 HVE 설치 가이드와 일치합니다. 여기서는 App을 실행하지 않았으므로 버전에 따라 표시 이름이 다를 수 있습니다.',
            'ลำดับ Customize การตั้งค่ามาร์เก็ตเพลส Install และ Installed แล้วเริ่มเซสชันใหม่ตรงกับคู่มือติดตั้ง HVE ไม่ได้เปิดใช้ App ที่นี่ ชื่อที่แสดงจึงอาจต่างกันตามเวอร์ชัน'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open **Customize** in the sidebar.', 'Mở **Customize** ở thanh bên.', '사이드바에서 **Customize**를 여세요.', 'เปิด **Customize** ในแถบด้านข้าง'),
              T('Select the marketplace settings control beside the marketplace dropdown and add `microsoft/hve-core`.', 'Chọn nút cài đặt marketplace cạnh danh sách marketplace và thêm `microsoft/hve-core`.', '마켓플레이스 드롭다운 옆의 마켓플레이스 설정을 선택하고 `microsoft/hve-core`를 추가하세요.', 'เลือกตัวควบคุมการตั้งค่าข้างเมนูแบบเลื่อนลงของมาร์เก็ตเพลส แล้วเพิ่ม `microsoft/hve-core`'),
              T('Search the marketplace for `hve-core` and select **Install**.', 'Tìm `hve-core` trong marketplace và chọn **Install**.', '마켓플레이스에서 `hve-core`를 검색하고 **Install**을 선택하세요.', 'ค้นหา `hve-core` ในมาร์เก็ตเพลสแล้วเลือก **Install**'),
              T('Open **Installed** to confirm the plugin is listed.', 'Mở **Installed** để xác nhận plugin đã có trong danh sách.', '**Installed**를 열어 목록에 플러그인이 있는지 확인하세요.', 'เปิด **Installed** เพื่อตรวจสอบว่ามีปลั๊กอินอยู่ในรายการ'),
              T('Start a **new session** in your project so it loads the plugin.', 'Bắt đầu một **phiên mới** trong dự án của bạn để ứng dụng nạp plugin.', '플러그인이 로드되도록 프로젝트에서 **새 세션**을 시작하세요.', 'เริ่ม**เซสชันใหม่**ในโปรเจกต์เพื่อให้โหลดปลั๊กอิน')
            ]
          },
          {
            type: 'expect',
            scene: 'marketplace-app',
            text: T(
              'You add the marketplace, search for `hve-core`, and install it. Button labels can differ slightly by app version.',
              'Bạn thêm marketplace, tìm `hve-core` và cài đặt. Nhãn nút có thể hơi khác tùy phiên bản ứng dụng.',
              '마켓플레이스를 추가한 다음 `hve-core`를 검색해 설치합니다. 앱 버전에 따라 버튼 이름이 약간 다를 수 있습니다.',
              'เพิ่มมาร์เก็ตเพลส ค้นหา `hve-core` แล้วติดตั้ง ชื่อปุ่มอาจต่างกันเล็กน้อยตามเวอร์ชันของแอป'
            )
          },
          {
            type: 'check',
            id: 'install-app-added',
            kind: 'requirement',
            label: T('I added the `microsoft/hve-core` marketplace and installed `hve-core`.', 'Tôi đã thêm marketplace `microsoft/hve-core` và cài `hve-core`.', '`microsoft/hve-core` 마켓플레이스를 추가하고 `hve-core`를 설치했습니다.', 'ฉันเพิ่มมาร์เก็ตเพลส `microsoft/hve-core` และติดตั้ง `hve-core` แล้ว')
          },
          {
            type: 'check',
            id: 'install-app-listed',
            kind: 'verify',
            label: T('`hve-core` appears under **Installed**.', '`hve-core` xuất hiện trong **Installed**.', '**Installed**에 `hve-core`가 표시됩니다.', '`hve-core` ปรากฏใน **Installed**')
          }
        ]
      },
      {
        id: 'install-cli',
        title: T('Install the plugin with Copilot CLI', 'Cài plugin bằng Copilot CLI', 'Copilot CLI로 플러그인 설치', 'ติดตั้งปลั๊กอินด้วย Copilot CLI'),
        routes: ['cli'],
        why: T(
          'Four short commands add the marketplace, browse it, install the plugin, and prove it is there.',
          'Bạn sẽ chạy bốn lệnh ngắn để thêm marketplace, xem danh mục, cài plugin và kiểm tra xem plugin đã được cài thành công chưa.',
          '짧은 명령 네 개로 마켓플레이스를 추가하고 둘러본 뒤 플러그인을 설치하고 설치 여부를 확인합니다.',
          'ใช้คำสั่งสั้น ๆ สี่คำสั่งเพื่อเพิ่มและสำรวจมาร์เก็ตเพลส ติดตั้งปลั๊กอิน แล้วตรวจสอบว่าติดตั้งแล้ว'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The four commands and the `hve-core-all` name on older catalogs match the HVE install guide. Not run against a live marketplace here.',
            'Bốn lệnh này và tên `hve-core-all` trong các danh mục cũ khớp với hướng dẫn cài đặt HVE. Chưa chạy thử với marketplace thực tế.',
            '명령 네 개와 이전 카탈로그의 `hve-core-all` 이름은 HVE 설치 가이드와 일치합니다. 여기서는 실제 마켓플레이스에서 실행하지 않았습니다.',
            'คำสั่งทั้งสี่และชื่อ `hve-core-all` ในแค็ตตาล็อกเก่าตรงกับคู่มือติดตั้ง HVE ไม่ได้ทดลองรันกับมาร์เก็ตเพลสจริงที่นี่'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Run these in a terminal, one at a time. If you are still inside the `copilot` chat from the previous module, open a second terminal window instead: do not type them into the chat.',
              'Chạy từng lệnh dưới đây trong terminal. Nếu bạn vẫn đang ở phiên chat `copilot` từ module trước, hãy mở thêm một cửa sổ terminal. Đừng nhập các lệnh này vào chat.',
              '터미널에서 다음 명령을 하나씩 실행하세요. 이전 모듈의 `copilot` 채팅에 아직 있다면 채팅에 입력하지 말고 터미널 창을 하나 더 여세요.',
              'รันคำสั่งต่อไปนี้ทีละคำสั่งในเทอร์มินัล หากยังอยู่ในแชต `copilot` จากโมดูลก่อน ให้เปิดเทอร์มินัลอีกหน้าต่างหนึ่ง อย่าพิมพ์คำสั่งเหล่านี้ลงในแชต'
            )
          },
          { type: 'command', label: T('1. Add the HVE Core marketplace', '1. Thêm marketplace HVE Core', '1. HVE Core 마켓플레이스 추가', '1. เพิ่มมาร์เก็ตเพลส HVE Core'), ref: 'cliMarketAdd' },
          { type: 'command', label: T('2. Browse it', '2. Xem danh mục', '2. 마켓플레이스 둘러보기', '2. สำรวจมาร์เก็ตเพลส'), ref: 'cliMarketBrowse' },
          { type: 'command', label: T('3. Install the All plugin', '3. Cài plugin All', '3. All 플러그인 설치', '3. ติดตั้งปลั๊กอิน All'), ref: 'cliPluginInstall' },
          { type: 'command', label: T('4. List installed plugins', '4. Liệt kê plugin đã cài', '4. 설치된 플러그인 목록 보기', '4. แสดงรายการปลั๊กอินที่ติดตั้งแล้ว'), ref: 'cliPluginList' },
          {
            type: 'expect',
            scene: 'marketplace-cli',
            text: T(
              'The last command lists `hve-core` among your installed plugins. The exact layout of the output can differ between CLI versions.',
              'Lệnh cuối liệt kê `hve-core` trong số các plugin đã cài. Cách trình bày kết quả có thể khác giữa các phiên bản CLI.',
              '마지막 명령을 실행하면 설치된 플러그인 목록에 `hve-core`가 표시됩니다. 출력 형식은 CLI 버전에 따라 다를 수 있습니다.',
              'คำสั่งสุดท้ายจะแสดง `hve-core` ในรายการปลั๊กอินที่ติดตั้งแล้ว รูปแบบผลลัพธ์อาจต่างกันตามเวอร์ชัน CLI'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'If `browse` lists `hve-core-all` as the full bundle instead of `hve-core`, you registered a branch with an older catalog. Install the name that your catalog lists.',
              'Nếu `browse` hiển thị tên bundle đầy đủ là `hve-core-all` thay vì `hve-core`, bạn đã đăng ký một branch dùng danh mục cũ hơn. Hãy cài plugin theo đúng tên trong danh mục của bạn.',
              '`browse`에 전체 패키지 이름이 `hve-core` 대신 `hve-core-all`로 표시되면 이전 카탈로그를 사용하는 브랜치를 등록한 것입니다. 카탈로그에 표시된 이름으로 설치하세요.',
              'หาก `browse` แสดงชุดเต็มเป็น `hve-core-all` แทน `hve-core` แสดงว่าคุณลงทะเบียน branch ที่มีแค็ตตาล็อกเก่ากว่า ให้ติดตั้งตามชื่อที่แค็ตตาล็อกของคุณแสดง'
            )
          },
          {
            type: 'check',
            id: 'install-cli-installed',
            kind: 'requirement',
            label: T('I ran the marketplace add and plugin install commands.', 'Tôi đã chạy lệnh thêm marketplace và lệnh cài plugin.', '마켓플레이스 추가 명령과 플러그인 설치 명령을 실행했습니다.', 'ฉันรันคำสั่งเพิ่มมาร์เก็ตเพลสและติดตั้งปลั๊กอินแล้ว')
          },
          {
            type: 'check',
            id: 'install-cli-listed',
            kind: 'verify',
            label: T('`copilot plugin list` shows `hve-core`.', '`copilot plugin list` hiển thị `hve-core`.', '`copilot plugin list`를 실행하면 `hve-core`가 표시됩니다.', '`copilot plugin list` แสดง `hve-core`')
          }
        ]
      },
      {
        id: 'install-vscode',
        title: T('Install the plugin in VS Code', 'Cài plugin trong VS Code', 'VS Code에서 플러그인 설치', 'ติดตั้งปลั๊กอินใน VS Code'),
        routes: ['vscode'],
        why: T(
          'VS Code installs plugins from a marketplace source you add once.',
          'VS Code cài plugin từ một nguồn marketplace mà bạn chỉ cần thêm một lần.',
          'VS Code에서는 마켓플레이스 소스를 한 번 추가해 두면 해당 소스에서 플러그인을 설치할 수 있습니다.',
          'เพิ่มแหล่งมาร์เก็ตเพลสเพียงครั้งเดียว แล้ว VS Code จะติดตั้งปลั๊กอินจากแหล่งนั้นได้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Chat: Open Customizations, Browse, Configure Marketplaces, the trust prompt and the `/plugin` fallback match the HVE install guide. VS Code was not run here.',
            'Các mục Chat: Open Customizations, Browse, Configure Marketplaces, yêu cầu xác nhận độ tin cậy và cách dùng lệnh `/plugin` thay cho menu đều khớp với hướng dẫn cài đặt HVE. Chưa chạy thử VS Code ở đây.',
            'Chat: Open Customizations, Browse, Configure Marketplaces, 신뢰 여부 확인 메시지, 대체 명령 `/plugin`은 HVE 설치 가이드와 일치합니다. 여기서는 VS Code를 실행하지 않았습니다.',
            'Chat: Open Customizations, Browse, Configure Marketplaces ข้อความถามความเชื่อถือ และวิธีสำรองด้วย `/plugin` ตรงกับคู่มือติดตั้ง HVE ไม่ได้เปิดใช้ VS Code ที่นี่'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open the Command Palette and run **Chat: Open Customizations**, then select **Browse**.', 'Mở Command Palette và chạy **Chat: Open Customizations**, rồi chọn **Browse**.', 'Command Palette를 열고 **Chat: Open Customizations**를 실행한 다음 **Browse**를 선택하세요.', 'เปิด Command Palette แล้วรัน **Chat: Open Customizations** จากนั้นเลือก **Browse**'),
              T('Open the source menu, choose **Configure Marketplaces**, select **Add Marketplace**, and enter `microsoft/hve-core`.', 'Mở menu nguồn, chọn **Configure Marketplaces**, chọn **Add Marketplace** và nhập `microsoft/hve-core`.', '소스 메뉴를 열고 **Configure Marketplaces**, **Add Marketplace**를 차례로 선택한 뒤 `microsoft/hve-core`를 입력하세요.', 'เปิดเมนูแหล่งที่มา เลือก **Configure Marketplaces** แล้วเลือก **Add Marketplace** และป้อน `microsoft/hve-core`'),
              T('Return to **Browse**, choose the `hve-core` marketplace, and install `hve-core`. The first install from a new marketplace asks you to trust it.', 'Quay lại **Browse**, chọn marketplace `hve-core` và cài `hve-core`. Khi bạn cài plugin từ một marketplace mới lần đầu, VS Code sẽ hỏi bạn có tin cậy marketplace đó không.', '**Browse**로 돌아가 `hve-core` 마켓플레이스를 선택하고 `hve-core`를 설치하세요. 새 마켓플레이스에서 처음 설치하면 해당 마켓플레이스를 신뢰할지 묻습니다.', 'กลับไปที่ **Browse** เลือกมาร์เก็ตเพลส `hve-core` แล้วติดตั้ง `hve-core` เมื่อติดตั้งจากมาร์เก็ตเพลสใหม่ครั้งแรก ระบบจะถามว่าคุณเชื่อถือมาร์เก็ตเพลสนั้นหรือไม่')
            ]
          },
          {
            type: 'expect',
            scene: 'marketplace-vscode',
            text: T(
              'The Browse view lists `hve-core` with an **Install** button. If your editor has no **Browse** page, select **Plugins** and then **Browse Marketplace**.',
              'Khung Browse liệt kê `hve-core` kèm nút **Install**. Nếu trình soạn thảo của bạn không có trang **Browse**, hãy chọn **Plugins** rồi **Browse Marketplace**.',
              'Browse 보기에 `hve-core`와 **Install** 버튼이 표시됩니다. 편집기에 **Browse** 페이지가 없으면 **Plugins**를 선택한 뒤 **Browse Marketplace**를 선택하세요.',
              'มุมมอง Browse จะแสดง `hve-core` พร้อมปุ่ม **Install** หากตัวแก้ไขของคุณไม่มีหน้า **Browse** ให้เลือก **Plugins** แล้วเลือก **Browse Marketplace**'
            )
          },
          {
            type: 'text',
            text: T(
              'Prefer typing? You can send these two lines in a Copilot chat session, one at a time, instead of using the menus.',
              'Thích gõ lệnh hơn? Bạn có thể gửi hai dòng này trong một phiên chat Copilot, từng dòng một, thay vì dùng menu.',
              '직접 입력하는 편이 더 편한가요? 메뉴 대신 Copilot 채팅 세션에서 다음 두 줄을 한 줄씩 보내도 됩니다.',
              'ถนัดพิมพ์มากกว่าใช่ไหม คุณส่งสองบรรทัดนี้ทีละบรรทัดในเซสชันแชต Copilot แทนการใช้เมนูได้'
            )
          },
          { type: 'command', label: T('Add the marketplace', 'Thêm marketplace', '마켓플레이스 추가', 'เพิ่มมาร์เก็ตเพลส'), ref: 'vscodeMarketAdd' },
          { type: 'command', label: T('Install the plugin', 'Cài plugin', '플러그인 설치', 'ติดตั้งปลั๊กอิน'), ref: 'vscodePluginInstall' },
          {
            type: 'check',
            id: 'install-vscode-added',
            kind: 'requirement',
            label: T('I added the `microsoft/hve-core` marketplace and installed `hve-core`.', 'Tôi đã thêm marketplace `microsoft/hve-core` và cài `hve-core`.', '`microsoft/hve-core` 마켓플레이스를 추가하고 `hve-core`를 설치했습니다.', 'ฉันเพิ่มมาร์เก็ตเพลส `microsoft/hve-core` และติดตั้ง `hve-core` แล้ว')
          },
          {
            type: 'check',
            id: 'install-vscode-listed',
            kind: 'verify',
            label: T('`hve-core` is listed and enabled on the **Plugins** page.', '`hve-core` có trong danh sách và đã bật ở trang **Plugins**.', '**Plugins** 페이지에 `hve-core`가 표시되고 활성화되어 있습니다.', '`hve-core` อยู่ในรายการและเปิดใช้งานแล้วในหน้า **Plugins**')
          }
        ]
      },
      {
        id: 'install-verify',
        title: T('Check that `rpi` shows up', 'Kiểm tra xem có `rpi` trong danh sách không', '`rpi`가 표시되는지 확인', 'ตรวจสอบว่ามี `rpi` ในรายการ'),
        why: T(
          'If `rpi` is listed, every later module will work.',
          'Nếu thấy `rpi` trong danh sách, bạn có thể thực hiện tất cả các module tiếp theo.',
          '목록에 `rpi`가 있으면 이후의 모든 모듈을 진행할 수 있습니다.',
          'หากมี `rpi` ในรายการ คุณก็ทำโมดูลที่เหลือได้ทั้งหมด'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The CLI and VS Code checks follow the install guide and were not run.',
            'Người hướng dẫn đã kiểm chứng bước này trong ứng dụng Copilot khi dạy thử. Các bước kiểm tra trong CLI và VS Code dựa trên hướng dẫn cài đặt, chưa được chạy thử.',
            '진행자가 사전 실습에서 Copilot 앱으로 확인했습니다. CLI 및 VS Code 확인 절차는 설치 가이드를 따르며 직접 실행하지 않았습니다.',
            'ตรวจสอบในแอป Copilot ระหว่างการทดลองสอนของผู้ดำเนินกิจกรรมแล้ว ขั้นตอนตรวจสอบ CLI และ VS Code อิงตามคู่มือติดตั้งและไม่ได้ทดลองรัน'
          ),
          source: 'urlInstall',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('Start a **new session** in your project.', 'Bắt đầu một **phiên mới** trong dự án của bạn.', '프로젝트에서 **새 세션**을 시작하세요.', 'เริ่ม**เซสชันใหม่**ในโปรเจกต์ของคุณ'),
                    T('Type `/` in the message box and look for the `rpi` skill. You can also pick it from the skill list.', 'Gõ `/` vào ô tin nhắn và tìm skill `rpi`. Bạn cũng có thể chọn nó từ danh sách skill.', '메시지 입력란에 `/`를 입력하고 `rpi` 스킬을 찾으세요. 스킬 목록에서 선택해도 됩니다.', 'พิมพ์ `/` ในช่องข้อความแล้วมองหาสกิล `rpi` หรือจะเลือกจากรายการสกิลก็ได้')
                  ]
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('Start `copilot`, or restart it so it loads the new plugin.', 'Chạy `copilot`, hoặc khởi động lại để nó nạp plugin mới.', '`copilot`을 시작하거나 이미 실행 중이면 다시 시작해 새 플러그인을 로드하세요.', 'เริ่ม `copilot` หรือปิดแล้วเปิดใหม่เพื่อให้โหลดปลั๊กอินใหม่'),
                    T('Type `/` and look for `rpi`. You can also run `copilot skill list` in a separate terminal.', 'Gõ `/` và tìm `rpi`. Bạn cũng có thể chạy `copilot skill list` trong một terminal khác.', '`/`를 입력하고 `rpi`를 찾으세요. 별도 터미널에서 `copilot skill list`를 실행해도 됩니다.', 'พิมพ์ `/` แล้วมองหา `rpi` หรือรัน `copilot skill list` ในอีกเทอร์มินัลหนึ่งก็ได้')
                  ]
                },
                { type: 'command', label: T('Optional: list skills from a terminal', 'Tùy chọn: liệt kê skill từ terminal', '선택 사항: 터미널에서 스킬 목록 보기', 'ทางเลือก: แสดงรายการสกิลจากเทอร์มินัล'), ref: 'cliSkillList' }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('Start a **new chat** and confirm its title begins with **Copilot**.', 'Bắt đầu một **cuộc chat mới** và xác nhận tiêu đề của nó bắt đầu bằng **Copilot**.', '**새 채팅**을 시작하고 제목이 **Copilot**으로 시작하는지 확인하세요.', 'เริ่ม**แชตใหม่** แล้วตรวจสอบว่าชื่อแชตขึ้นต้นด้วย **Copilot**'),
                    T('Type `/`. In VS Code, plugin skills carry the plugin name, so look for `/hve-core:rpi`.', 'Gõ `/`. Trong VS Code, tên skill có thêm tiền tố là tên plugin, nên hãy tìm `/hve-core:rpi`.', '`/`를 입력하세요. VS Code에서는 플러그인 스킬에 플러그인 이름이 붙으므로 `/hve-core:rpi`를 찾으세요.', 'พิมพ์ `/` ใน VS Code สกิลของปลั๊กอินจะมีชื่อปลั๊กอินกำกับ ให้มองหา `/hve-core:rpi`')
                  ]
                }
              ]
            }
          },
          {
            type: 'expect',
            scene: 'skill-list',
            text: T(
              'A list of skills opens and includes `rpi`. Other HVE skills such as `code-review` or `security` appear too.',
              'Danh sách skill hiện ra, trong đó có `rpi` và các skill HVE khác như `code-review` hay `security`.',
              '스킬 목록이 열리고 `rpi`가 표시됩니다. `code-review`나 `security` 같은 다른 HVE 스킬도 보입니다.',
              'รายการสกิลจะเปิดขึ้นและมี `rpi` อยู่ด้วย คุณจะเห็นสกิลอื่นของ HVE เช่น `code-review` หรือ `security` เช่นกัน'
            )
          },
          {
            type: 'check',
            id: 'install-verify-rpi',
            kind: 'verify',
            label: T('I can see the `rpi` skill when I type a slash.', 'Tôi thấy skill `rpi` khi gõ dấu gạch chéo.', '슬래시를 입력하면 `rpi` 스킬이 보입니다.', 'ฉันพิมพ์เครื่องหมายสแลชแล้วเห็นสกิล `rpi`')
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('If `rpi` is missing', 'Nếu thiếu `rpi`', '`rpi`가 보이지 않는 경우', 'หากไม่พบ `rpi`'),
            text: T(
              'Work down the table below. The most common causes are the Local harness in VS Code, not starting a new session, and installing two overlapping sets.',
              'Kiểm tra lần lượt từ trên xuống theo bảng dưới đây. Các nguyên nhân thường gặp là dùng harness Local trong VS Code, chưa bắt đầu phiên mới hoặc cài hai bộ plugin có chung một số skill.',
              '아래 표를 위에서부터 차례로 확인하세요. 가장 흔한 원인은 VS Code에서 Local 하네스를 사용했거나 새 세션을 시작하지 않았거나 구성이 겹치는 두 패키지를 설치한 경우입니다.',
              'ไล่ดูตารางด้านล่างจากบนลงล่าง สาเหตุที่พบบ่อยที่สุดคือใช้ฮาร์เนส Local ใน VS Code ไม่ได้เริ่มเซสชันใหม่ หรือติดตั้งสองชุดที่มีสกิลทับซ้อนกัน'
            )
          },
          {
            type: 'table',
            head: [T('Symptom', 'Triệu chứng', '증상', 'อาการ'), T('What to try', 'Cách xử lý', '해결 방법', 'วิธีที่ควรลอง')],
            rows: [
              [
                T('`rpi` is not listed', '`rpi` không có trong danh sách', '목록에 `rpi`가 없음', 'ไม่มี `rpi` ในรายการ'),
                T('Start a **new** session or chat. In VS Code, run `Developer: Reload Window`, then start a new chat.', 'Bắt đầu một phiên hoặc cuộc chat **mới**. Trong VS Code, chạy `Developer: Reload Window` rồi bắt đầu cuộc chat mới.', '**새** 세션이나 채팅을 시작하세요. VS Code에서는 `Developer: Reload Window`를 실행한 다음 새 채팅을 시작하세요.', 'เริ่มเซสชันหรือแชต**ใหม่** ใน VS Code ให้รัน `Developer: Reload Window` แล้วเริ่มแชตใหม่')
              ],
              [
                T('VS Code chat title says **Local**', 'Tiêu đề chat VS Code ghi **Local**', 'VS Code 채팅 제목에 **Local**이 표시됨', 'ชื่อแชตใน VS Code แสดง **Local**'),
                T('Start a new chat and select **Copilot** in **Session Target** before the first message.', 'Bắt đầu cuộc chat mới và chọn **Copilot** trong **Session Target** trước tin nhắn đầu tiên.', '새 채팅을 시작하고 첫 메시지를 보내기 전에 **Session Target**에서 **Copilot**을 선택하세요.', 'เริ่มแชตใหม่แล้วเลือก **Copilot** ใน **Session Target** ก่อนส่งข้อความแรก')
              ],
              [
                T('VS Code does not recognize `/rpi`', 'VS Code không nhận `/rpi`', 'VS Code가 `/rpi`를 인식하지 못함', 'VS Code ไม่รู้จัก `/rpi`'),
                T('Add the plugin prefix: `/hve-core:rpi`.', 'Thêm tiền tố plugin: `/hve-core:rpi`.', '플러그인 이름을 앞에 붙이세요: `/hve-core:rpi`.', 'เติมชื่อปลั๊กอินไว้ข้างหน้าเป็น `/hve-core:rpi`')
              ],
              [
                T('Skills appear twice', 'Skill xuất hiện hai lần', '스킬이 두 번씩 표시됨', 'สกิลปรากฏซ้ำสองครั้ง'),
                T('Keep one install route. VS Code also finds plugins installed through the Copilot CLI, so do not install the same plugin on both routes. Do not combine All with focused plugins, or the plugin with the VS Code extension.', 'Chỉ cài theo một route. VS Code cũng tìm thấy các plugin được cài qua Copilot CLI, nên đừng cài cùng một plugin trên cả hai route. Không kết hợp All với plugin chuyên biệt, hoặc plugin với extension VS Code.', '설치 방법은 한 가지만 사용하세요. VS Code는 Copilot CLI로 설치한 플러그인도 찾으므로 두 환경에 같은 플러그인을 각각 설치하지 마세요. All과 개별 플러그인, 또는 플러그인과 VS Code 확장을 함께 설치하지 마세요.', 'ใช้ช่องทางติดตั้งเพียงช่องทางเดียว VS Code มองเห็นปลั๊กอินที่ติดตั้งผ่าน Copilot CLI ด้วย จึงไม่ควรติดตั้งปลั๊กอินเดียวกันทั้งสองช่องทาง อย่าใช้ All ร่วมกับปลั๊กอินเฉพาะด้าน หรือใช้ปลั๊กอินร่วมกับส่วนขยาย VS Code')
              ],
              [
                T('VS Code shows no plugin after installing', 'VS Code không hiện plugin sau khi cài', '설치 후 VS Code에 플러그인이 표시되지 않음', 'ติดตั้งแล้วแต่ VS Code ไม่แสดงปลั๊กอิน'),
                T('Check that the setting `chat.plugins.enabled` is on, and that you opened a folder or workspace, not a single file. Then run `Developer: Reload Window`.', 'Kiểm tra cài đặt `chat.plugins.enabled` đã bật, và bạn đã mở một thư mục hoặc workspace, không phải một tệp lẻ. Sau đó chạy `Developer: Reload Window`.', '`chat.plugins.enabled` 설정이 켜져 있고 단일 파일이 아닌 폴더나 작업 영역을 열었는지 확인하세요. 그런 다음 `Developer: Reload Window`를 실행하세요.', 'ตรวจสอบว่าเปิดการตั้งค่า `chat.plugins.enabled` อยู่ และคุณเปิดโฟลเดอร์หรือพื้นที่ทำงาน ไม่ใช่ไฟล์เดี่ยว จากนั้นรัน `Developer: Reload Window`')
              ],
              [
                T('Plugin installed but not loading', 'Đã cài plugin nhưng không nạp', '플러그인이 설치되었지만 로드되지 않음', 'ติดตั้งปลั๊กอินแล้วแต่ไม่โหลด'),
                T('Check the **Plugins** page (VS Code), **Customize** then **Installed** (App), or `copilot plugin list` and `copilot skill list` (CLI).', 'Kiểm tra trang **Plugins** (VS Code), **Customize** rồi **Installed** (App), hoặc `copilot plugin list` và `copilot skill list` (CLI).', 'VS Code에서는 **Plugins** 페이지를, App에서는 **Customize** 아래의 **Installed**를, CLI에서는 `copilot plugin list`와 `copilot skill list`의 결과를 확인하세요.', 'ตรวจสอบหน้า **Plugins** ใน VS Code หรือเปิด **Customize** แล้วดู **Installed** ใน App ส่วน CLI ให้ตรวจสอบผลจาก `copilot plugin list` และ `copilot skill list`')
              ]
            ]
          },
          {
            type: 'links',
            items: [
              { label: T('Installing HVE Core', 'Cài đặt HVE Core', 'HVE Core 설치 방법', 'วิธีติดตั้ง HVE Core'), url: U('urlInstall') },
              { label: T('HVE Core troubleshooting', 'Xử lý sự cố HVE Core', 'HVE Core 문제 해결', 'การแก้ปัญหา HVE Core'), url: U('urlTroubleshooting') }
            ]
          }
        ]
      },
      {
        id: 'install-canvas-check',
        optional: true,
        title: T('Optional: check that the canvases came with the plugin', 'Tùy chọn: kiểm tra xem plugin có kèm canvas không', '선택 사항: 플러그인에 캔버스가 포함되어 있는지 확인', 'ทางเลือก: ตรวจสอบว่าปลั๊กอินมาพร้อมแคนวาส'),
        summary: T(
          'Open the RPI Workflow canvas and its made-up sample session. Skip this step to stay in plain chat.',
          'Mở canvas RPI Workflow và xem phiên mẫu dùng dữ liệu giả lập. Nếu chỉ muốn dùng chat thông thường, bạn có thể bỏ qua bước này.',
          'RPI Workflow 캔버스와 가상 예시 세션을 열어 보세요. 일반 채팅만 사용하려면 이 단계를 건너뛰세요.',
          'เปิดแคนวาส RPI Workflow และเซสชันตัวอย่างที่จำลองขึ้น หากต้องการใช้แชตปกติอย่างเดียว ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'If the canvas opens, you know the plugin shipped it and your client can show it, before any real work depends on it.',
          'Thử mở canvas trước khi cần dùng đến trong công việc thực tế. Nếu mở được, bạn biết plugin có kèm canvas và client của bạn hiển thị được canvas.',
          '캔버스가 열리면 실제 작업에 사용하기 전에 플러그인에 캔버스가 포함되어 있고 클라이언트에서 표시할 수 있다는 것을 알 수 있습니다.',
          'หากแคนวาสเปิดขึ้น ก็ยืนยันได้ก่อนเริ่มงานจริงว่าปลั๊กอินมีแคนวาสมาด้วยและไคลเอนต์แสดงได้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Not connected page and the sample session were opened in the Copilot app, but Ask the agent and Copy request were only read, not pressed. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn canvas của HVE và mở trang Not connected cùng phiên mẫu trong ứng dụng Copilot. Với hai nút Ask the agent và Copy request, mới chỉ đọc nhãn, chưa nhấn thử. Chưa chạy thử CLI và VS Code.',
            'HVE 캔버스 가이드와 대조했습니다. Copilot 앱에서 Not connected 페이지와 예시 세션을 열어 보았지만 Ask the agent와 Copy request는 문구만 확인하고 누르지 않았습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ตรวจสอบเทียบกับคู่มือแคนวาส HVE แล้ว ในแอป Copilot ได้เปิดหน้า Not connected และเซสชันตัวอย่าง ส่วน Ask the agent และ Copy request อ่านข้อความเท่านั้น ไม่ได้กด ไม่ได้เปิดใช้ไคลเอนต์ CLI หรือ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: T('Preview feature', 'Tính năng preview', '미리 보기 기능', 'ฟีเจอร์รุ่นทดลอง'),
            text: HVE.refs.canvasHosts.preview
          },
          {
            type: 'text',
            text: T(
              'First turn canvases on for your client, then ask Copilot to open the RPI Workflow canvas.',
              'Trước hết hãy bật canvas cho client của bạn, rồi nhờ Copilot mở canvas RPI Workflow.',
              '먼저 클라이언트에서 캔버스를 켠 다음 Copilot에게 RPI Workflow 캔버스를 열어 달라고 요청하세요.',
              'เปิดใช้งานแคนวาสในไคลเอนต์ก่อน แล้วขอให้ Copilot เปิดแคนวาส RPI Workflow'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'text', text: HVE.refs.canvasHosts.app }],
              cli: [
                { type: 'text', text: HVE.refs.canvasHosts.cli },
                { type: 'command', label: T('Turn on experimental features in a running session', 'Bật tính năng thử nghiệm trong phiên đang chạy', '진행 중인 세션에서 실험적 기능 켜기', 'เปิดใช้ฟีเจอร์ทดลองในเซสชันที่กำลังทำงานอยู่'), ref: 'cliExperimental' }
              ],
              vscode: [{ type: 'text', text: HVE.refs.canvasHosts.vscode }]
            }
          },
          {
            type: 'prompt',
            label: T('Open the canvas', 'Mở canvas', '캔버스 열기', 'เปิดแคนวาส'),
            text: T(
              'Open the RPI Workflow canvas.',
              'Hãy mở canvas RPI Workflow.',
              'RPI Workflow 캔버스를 열어 줘.',
              'เปิดแคนวาส RPI Workflow ให้หน่อย'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Not connected page', 'Trang Not connected', 'Not connected 페이지', 'หน้า Not connected'),
            role: T(
              'A canvas you open yourself does not know your session yet, so it starts here. This page is your proof that the plugin shipped the canvas.',
              'Khi bạn tự mở canvas, canvas chưa kết nối với phiên nào nên sẽ hiển thị trang này trước tiên. Thấy trang này nghĩa là plugin đã có sẵn canvas.',
              '캔버스를 직접 열면 아직 세션에 연결되지 않아 이 페이지가 먼저 나타납니다. 이 페이지가 보이면 플러그인에 캔버스가 포함된 것입니다.',
              'เมื่อคุณเปิดแคนวาสเอง แคนวาสจะยังไม่ได้เชื่อมต่อกับเซสชัน จึงแสดงหน้านี้ก่อน ถ้าเห็นหน้านี้ แสดงว่าปลั๊กอินมีแคนวาสมาด้วย'
            ),
            scene: 'canvas-not-connected',
            parts: HVE.legends['canvas-not-connected'],
            doIt: [
              T('Ask Copilot to open the RPI Workflow canvas with the prompt above.', 'Nhờ Copilot mở canvas RPI Workflow bằng prompt ở trên.', '위 프롬프트로 Copilot에게 RPI Workflow 캔버스를 열어 달라고 요청하세요.', 'ใช้พรอมต์ด้านบนขอให้ Copilot เปิดแคนวาส RPI Workflow'),
              T('Find the four numbered controls on the Not connected page.', 'Tìm bốn mục được đánh số trên trang Not connected.', 'Not connected 페이지에서 번호가 붙은 조작 항목 네 개를 찾으세요.', 'มองหาตัวควบคุมที่มีหมายเลขกำกับทั้งสี่ตัวในหน้า Not connected'),
              T('Select **Show the sample session** and look at the phase rail: **Plan**, **Implement**, **Review**, and **Follow-up** in a row, then **Research** on its own after a divider. Press `1` to `5` to switch between them.', 'Chọn **Show the sample session** và quan sát thanh hiển thị các giai đoạn: **Plan**, **Implement**, **Review**, **Follow-up** nối thành một hàng, rồi **Research** đứng riêng sau một vạch ngăn. Nhấn các phím từ `1` đến `5` để chuyển giữa các giai đoạn.', '**Show the sample session**을 선택하고 단계 표시줄을 살펴보세요. **Plan**, **Implement**, **Review**, **Follow-up**이 나란히 있고 구분선 뒤에 **Research**가 따로 있습니다. `1`~`5`를 눌러 단계를 전환하세요.', 'เลือก **Show the sample session** แล้วดูแถบขั้นตอน จะเห็น **Plan**, **Implement**, **Review** และ **Follow-up** เรียงกัน ตามด้วย **Research** ที่แยกอยู่หลังเส้นคั่น กด `1` ถึง `5` เพื่อสลับขั้นตอน')
            ],
            fallback: T(
              'Skip this step. Nothing later depends on it, and every step works in plain chat.',
              'Hãy bỏ qua bước này. Bạn vẫn có thể thực hiện mọi bước tiếp theo trong chat thông thường.',
              '이 단계를 건너뛰세요. 이후 단계에는 영향이 없으며 모든 단계를 일반 채팅으로 진행할 수 있습니다.',
              'ข้ามขั้นตอนนี้ได้เลย คุณยังทำขั้นตอนที่เหลือทั้งหมดในแชตปกติได้'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('The sample session', 'Phiên mẫu', '예시 세션', 'เซสชันตัวอย่าง'),
            text: HVE.refs.canvases['rpi-workflow'].sample
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('When the canvas shows your own work', 'Khi nào canvas hiện công việc của bạn', '내 작업이 캔버스에 표시되는 시점', 'แคนวาสจะแสดงงานของคุณเมื่อไร'),
            text: T(
              'From M4 to M7 you run one phase at a time, such as `phase=plan` or `phase=implement`. A single phase does not create an RPI session, so the canvas has nothing of yours to show and stays on **Not connected**. That is expected. You work in chat and the files in `.copilot-tracking/` until [Full workflow](#full) in M8, where `phase=full` creates a session the canvas can follow.',
              'Từ M4 đến M7, bạn chạy từng giai đoạn riêng lẻ, chẳng hạn `phase=plan` hoặc `phase=implement`. Cách chạy này không tạo phiên RPI nên canvas chưa có dữ liệu của bạn để hiển thị. Việc canvas vẫn ở trang **Not connected** là bình thường. Bạn sẽ làm việc trong chat và với các tệp trong `.copilot-tracking/` cho đến phần [Workflow đầy đủ](#full) ở M8. Lúc đó, `phase=full` sẽ tạo một phiên mà canvas có thể theo dõi.',
              'M4부터 M7까지는 `phase=plan`이나 `phase=implement`처럼 한 번에 한 단계씩 실행합니다. 단일 단계는 RPI 세션을 만들지 않으므로 캔버스에 표시할 내 작업이 없어 **Not connected** 상태로 유지됩니다. 정상적인 동작입니다. M8의 [전체 워크플로](#full) 전까지는 채팅과 `.copilot-tracking/`의 파일로 작업합니다. M8에서 `phase=full`이 캔버스가 추적할 수 있는 세션을 만듭니다.',
              'ตั้งแต่ M4 ถึง M7 คุณจะรันทีละขั้นตอน เช่น `phase=plan` หรือ `phase=implement` การรันขั้นตอนเดียวไม่สร้างเซสชัน RPI แคนวาสจึงยังไม่มีงานของคุณให้แสดงและคงอยู่ที่ **Not connected** ซึ่งเป็นเรื่องปกติ คุณจะทำงานในแชตและไฟล์ใน `.copilot-tracking/` จนถึง[เวิร์กโฟลว์เต็มรูปแบบ](#full) ใน M8 ซึ่ง `phase=full` จะสร้างเซสชันที่แคนวาสติดตามได้'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('If it does not open', 'Nếu không mở được canvas', '캔버스가 열리지 않는 경우', 'หากแคนวาสไม่เปิด'),
            text: T(
              'Check that you installed the plugin, not the VS Code extension, that canvases are on for your client, and then start a new session and ask again.',
              'Kiểm tra xem bạn đã cài đúng plugin (không phải extension VS Code) và đã bật canvas trong client chưa. Sau đó, hãy bắt đầu một phiên mới rồi yêu cầu Copilot mở lại canvas.',
              'VS Code 확장이 아닌 플러그인을 설치했는지, 클라이언트에서 캔버스를 켰는지 확인한 다음 새 세션을 시작하고 다시 요청하세요.',
              'ตรวจสอบว่าคุณติดตั้งปลั๊กอิน ไม่ใช่ส่วนขยาย VS Code และเปิดใช้งานแคนวาสในไคลเอนต์แล้ว จากนั้นเริ่มเซสชันใหม่แล้วขออีกครั้ง'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow', 'RPI Workflow 캔버스 가이드', 'คู่มือแคนวาส RPI Workflow'), url: U('urlCanvas') }]
          },
          {
            type: 'check',
            id: 'install-canvas-check-on',
            kind: 'requirement',
            label: T(
              'I turned canvases on for my client, or I chose to stay in plain chat.',
              'Tôi đã bật canvas cho client của mình, hoặc tôi đã chọn chỉ dùng chat thông thường.',
              '클라이언트에서 캔버스를 켰거나 일반 채팅만 사용하기로 했습니다.',
              'ฉันเปิดใช้งานแคนวาสในไคลเอนต์แล้ว หรือเลือกใช้แชตปกติต่อไป'
            )
          },
          {
            type: 'check',
            id: 'install-canvas-check-sample',
            kind: 'verify',
            label: T(
              'I opened **Show the sample session** and can see the phase rail with Plan, Implement, Review, and Follow-up, plus Research after the divider.',
              'Tôi đã chọn **Show the sample session** và thấy thanh hiển thị các giai đoạn Plan, Implement, Review và Follow-up, còn Research nằm sau vạch ngăn.',
              '**Show the sample session**을 열어 단계 표시줄에 Plan, Implement, Review, Follow-up이 있고 구분선 뒤에 Research가 보이는 것을 확인했습니다.',
              'ฉันเปิด **Show the sample session** แล้วเห็น Plan, Implement, Review และ Follow-up บนแถบขั้นตอน พร้อมกับ Research หลังเส้นคั่น'
            )
          }
        ]
      },
      {
        id: 'install-hve-setup',
        title: T('Optional: validate with `{{skill:hve-setup}}`', 'Tùy chọn: kiểm tra bằng `{{skill:hve-setup}}`', '선택 사항: `{{skill:hve-setup}}`으로 검증하기', 'ทางเลือก: ตรวจสอบด้วย `{{skill:hve-setup}}`'),
        optional: true,
        why: T(
          'The `hve-setup` skill can check your installation for you.',
          'Bạn có thể dùng skill `hve-setup` để kiểm tra xem HVE Core đã được cài đặt đúng chưa.',
          '`hve-setup` 스킬이 설치 상태를 대신 확인해 줄 수 있습니다.',
          'สกิล `hve-setup` ช่วยตรวจสอบการติดตั้งให้คุณได้'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The CLI and VS Code clients were not run.',
            'Người hướng dẫn đã kiểm chứng bước này trong ứng dụng Copilot khi dạy thử. Chưa chạy thử CLI và VS Code.',
            '진행자가 사전 실습에서 Copilot 앱으로 확인했습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ตรวจสอบในแอป Copilot ระหว่างการทดลองสอนของผู้ดำเนินกิจกรรมแล้ว ไม่ได้เปิดใช้ไคลเอนต์ CLI หรือ VS Code'
          ),
          source: 'urlSkillHveSetup',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'prompt',
            label: T('Validation prompt', 'Prompt kiểm tra', '검증 프롬프트', 'พรอมต์ตรวจสอบ'),
            text: T(
              '{{skill:hve-setup}} validate that HVE Core is installed and working in this workspace. Only report what you find. Do not change any files or settings.',
              '{{skill:hve-setup}} hãy kiểm tra xem HVE Core đã được cài và hoạt động trong workspace này chưa. Chỉ báo cáo những gì bạn thấy. Không thay đổi bất kỳ tệp hay cài đặt nào.',
              '{{skill:hve-setup}} 이 작업 영역에 HVE Core가 설치되어 정상 작동하는지 확인해 줘. 확인한 내용만 보고해 줘. 파일이나 설정은 절대 변경하지 마.',
              '{{skill:hve-setup}} ตรวจสอบว่า HVE Core ติดตั้งแล้วและทำงานได้ในพื้นที่ทำงานนี้ รายงานเฉพาะสิ่งที่พบ ห้ามเปลี่ยนไฟล์หรือการตั้งค่าใด ๆ'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              '`hve-setup` can also install and configure things, so it starts with a consent question and may ask which install route you use. Say you only want to validate, read each approval prompt, and decline anything you did not ask for. If it does not work on your client, skip this optional step.',
              'Vì `hve-setup` còn có thể cài đặt và cấu hình, skill này sẽ hỏi ý bạn trước và có thể hỏi bạn đã cài theo cách nào. Hãy nói rõ bạn chỉ muốn kiểm tra. Đọc kỹ từng yêu cầu phê duyệt và từ chối mọi thao tác bạn không yêu cầu. Nếu skill không hoạt động trong client của bạn, hãy bỏ qua bước tùy chọn này.',
              '`hve-setup`은 설치와 설정도 할 수 있으므로 먼저 동의를 구하고 어떤 방법으로 설치했는지 물을 수 있습니다. 검증만 원한다고 답하고 각 승인 요청을 읽은 뒤 요청하지 않은 작업은 모두 거절하세요. 클라이언트에서 작동하지 않으면 이 선택 단계를 건너뛰세요.',
              '`hve-setup` ติดตั้งและตั้งค่าสิ่งต่าง ๆ ได้ด้วย จึงเริ่มจากการขอความยินยอมและอาจถามว่าคุณใช้ช่องทางใดติดตั้ง ให้บอกว่าต้องการตรวจสอบเท่านั้น อ่านข้อความขออนุมัติทุกครั้ง และปฏิเสธทุกอย่างที่คุณไม่ได้ขอ หากใช้กับไคลเอนต์ของคุณไม่ได้ ให้ข้ามขั้นตอนเสริมนี้'
            )
          },
          {
            type: 'check',
            id: 'install-hve-setup-report',
            kind: 'verify',
            label: T('The skill reported on my installation, and I allowed no change.', 'Tôi đã nhận được báo cáo về tình trạng cài đặt từ skill và không cho phép thay đổi gì.', '스킬에서 설치 상태를 보고받았고 어떤 변경도 허용하지 않았습니다.', 'สกิลรายงานผลการติดตั้งให้ฉันทราบแล้ว และฉันไม่ได้อนุญาตให้เปลี่ยนแปลงอะไร')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
