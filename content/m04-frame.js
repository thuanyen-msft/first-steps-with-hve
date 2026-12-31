/* M4 Frame the idea: sharpen the Contoso Workshop Assistant idea with Challenge and optional Research before planning. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var app = HVE.spec.assistant;
  var experiment = app.sources + '\n\nWhere is Lab 1?\nDo I need Azure?\nIs parking free?';
  var T = HVE.text;
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'frame',
    group: 'core',
    title: { en: 'Frame the idea', vi: 'Làm rõ ý tưởng', ko: '아이디어 구체화하기', th: 'กำหนดกรอบแนวคิด' },
    summary: {
      en: 'Try answering as the assistant. Use Challenge and, optionally, Research to decide what counts as a trustworthy answer.',
      vi: 'Thử đặt mình vào vai trợ lý để trả lời câu hỏi. Dùng Challenge và, nếu cần, cả Research để xác định tiêu chí đánh giá độ tin cậy của câu trả lời.',
      ko: '도우미가 되어 질문에 답해 보세요. Challenge와 필요에 따라 Research를 활용해 신뢰할 만한 답변의 기준을 정하세요.',
      th: 'ลองสวมบทบาทเป็นผู้ช่วยแล้วตอบคำถาม ใช้ Challenge เพื่อกำหนดเกณฑ์ว่าคำตอบแบบใดน่าเชื่อถือ จะใช้ Research ร่วมด้วยก็ได้'
    },
    goal: T(
      'Sharpen the Contoso Workshop Assistant idea with a Challenge phase, and optionally Research, without writing any source code.',
      'Làm rõ ý tưởng về Contoso Workshop Assistant ở giai đoạn Challenge. Bạn có thể dùng thêm Research nếu cần. Chưa viết mã nguồn ở module này.',
      'Challenge 단계에서 Contoso Workshop Assistant 아이디어를 구체화합니다. 필요하면 Research도 진행하되 소스 코드는 작성하지 않습니다.',
      'ปรับแนวคิด Contoso Workshop Assistant ให้ชัดเจนด้วยขั้น Challenge และขั้น Research หากต้องการ โดยไม่เขียนซอร์สโค้ด'
    ),
    produces: [
      T('A comparison of AI answers with their sources', 'Kết quả đối chiếu câu trả lời của AI với tài liệu nguồn', 'AI 답변과 출처를 비교한 결과', 'ผลการเปรียบเทียบคำตอบของ AI กับแหล่งข้อมูล'),
      T('A Challenge file in .copilot-tracking/challenges/', 'Một tệp Challenge trong .copilot-tracking/challenges/', '.copilot-tracking/challenges/에 저장된 Challenge 파일', 'ไฟล์ Challenge ใน .copilot-tracking/challenges/'),
      T('Optional: a research file in .copilot-tracking/research/', 'Tùy chọn: một tệp kết quả Research trong .copilot-tracking/research/', '선택 사항: .copilot-tracking/research/에 저장된 조사 파일', 'ไม่บังคับ: ไฟล์ผลการค้นคว้าใน .copilot-tracking/research/')
    ],
    needs: [
      T('Module 3 done: contoso-assistant is open in a session', 'Đã xong module 3: contoso-assistant đang mở trong một phiên', '모듈 3 완료: 세션에서 contoso-assistant가 열려 있음', 'จบโมดูล 3 แล้ว โดยเปิด contoso-assistant อยู่ในเซสชัน'),
      T('A new chat for this phase', 'Một cuộc chat mới cho giai đoạn này', '이 단계를 위한 새 채팅', 'แชตใหม่สำหรับขั้นตอนนี้')
    ],
    done: [
      T('You answered a Challenge question in your own words', 'Bạn đã trả lời một câu hỏi Challenge bằng lời của mình', 'Challenge 질문에 자신의 말로 답함', 'ตอบคำถาม Challenge ด้วยคำพูดของตัวเองแล้ว'),
      T('No source files were created yet', 'Chưa có tệp mã nguồn nào được tạo', '아직 소스 파일이 생성되지 않음', 'ยังไม่ได้สร้างไฟล์ซอร์สโค้ด')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        {
          en: 'Framing is cheap. Challenge and Research are optional RPI phases that read, think, and write notes, so a vague idea gets sharper before Plan turns it into tasks.',
          vi: 'Làm rõ ý tưởng từ đầu không tốn nhiều công sức. Challenge và Research là hai giai đoạn tùy chọn của RPI, chỉ đọc tài liệu, phân tích và ghi chú. Nhờ đó, bạn có thể làm rõ những điểm còn mơ hồ trước khi chuyển ý tưởng thành các đầu việc ở giai đoạn Plan.',
          ko: '아이디어를 구체화하는 데는 큰 노력이 들지 않습니다. RPI의 선택 단계인 Challenge와 Research는 자료를 읽고 생각을 정리해 메모만 남깁니다. 덕분에 Plan에서 작업을 나누기 전에 막연한 아이디어가 선명해집니다.',
          th: 'การกำหนดกรอบแนวคิดใช้เวลาและแรงไม่มาก Challenge และ Research เป็นขั้นตอนเสริมของ RPI ที่เน้นอ่านข้อมูล วิเคราะห์ และจดบันทึก ช่วยให้แนวคิดชัดขึ้นก่อนจะแบ่งเป็นงานย่อยในขั้น Plan'
        },
        {
          en: 'Challenge asks one sharp, non-leading question per turn, and every question can be skipped. The learner owns the answers; Copilot does not decide for them.',
          vi: 'Mỗi lượt, Challenge chỉ hỏi một câu đi thẳng vào vấn đề mà không gợi ý câu trả lời. Học viên có thể bỏ qua bất kỳ câu hỏi nào và tự quyết định cách trả lời. Copilot không quyết định thay họ.',
          ko: 'Challenge는 답을 유도하지 않고 매번 핵심을 짚는 질문을 하나씩 합니다. 어떤 질문이든 건너뛸 수 있습니다. 답은 학습자가 정하며 Copilot이 대신 결정하지 않습니다.',
          th: 'Challenge ถามทีละข้อ ตรงประเด็นและไม่ชี้นำ ข้ามข้อใดก็ได้ ผู้เรียนเป็นคนกำหนดคำตอบเอง Copilot ไม่ตัดสินใจแทน'
        },
        {
          en: 'Both phases save notes under `.copilot-tracking/` and change no source files. Point out that the folder is in `.gitignore`, so it stays out of commits.',
          vi: 'Cả hai giai đoạn đều lưu ghi chú trong `.copilot-tracking/` và không sửa mã nguồn. Nhắc học viên rằng thư mục này đã được khai báo trong `.gitignore` nên sẽ không được đưa vào commit.',
          ko: '두 단계 모두 `.copilot-tracking/`에 메모를 저장하며 소스 파일은 변경하지 않습니다. 이 폴더는 `.gitignore`에 등록되어 커밋에서 제외된다는 점을 짚어 주세요.',
          th: 'ทั้งสองขั้นบันทึกโน้ตใน `.copilot-tracking/` โดยไม่เปลี่ยนไฟล์ซอร์สโค้ด ชี้ให้เห็นว่าโฟลเดอร์นี้อยู่ใน `.gitignore` จึงไม่รวมอยู่ในคอมมิต'
        },
        {
          en: 'Research is optional: skip it if time is short. The plan works without it, but it can add evidence about accessible, dependency-free patterns.',
          vi: 'Nếu ít thời gian, bạn có thể bỏ qua Research và vẫn lập được kế hoạch. Lợi ích của Research là bổ sung bằng chứng về các cách triển khai hỗ trợ người khuyết tật mà không cần thư viện bên ngoài.',
          ko: 'Research는 선택 사항이므로 시간이 부족하면 건너뛰세요. 이 단계 없이도 계획을 세울 수 있지만, 진행하면 접근성을 갖추고 외부 의존성이 없는 패턴에 관한 근거를 보강할 수 있습니다.',
          th: 'Research เป็นขั้นตอนเสริม ถ้าเวลาน้อยให้ข้ามได้ คุณวางแผนได้โดยไม่ต้องใช้ขั้นนี้ แต่การค้นคว้าอาจช่วยเพิ่มหลักฐานเกี่ยวกับรูปแบบที่ทุกคนเข้าถึงได้และไม่ต้องพึ่งไลบรารีภายนอก'
        },
        {
          en: 'This module does not use the RPI Workflow canvas. A single `phase=challenge` or `phase=research` run does not create an RPI session, so the canvas has nothing to connect to. Learners connect it to their own session in M8.',
          vi: 'Module này không dùng canvas RPI Workflow. Khi chạy riêng `phase=challenge` hoặc `phase=research`, RPI không tạo phiên để canvas kết nối. Đến M8, học viên mới kết nối canvas với phiên của mình.',
          ko: '이 모듈에서는 RPI Workflow 캔버스를 사용하지 않습니다. `phase=challenge`나 `phase=research`만 실행하면 RPI 세션이 생성되지 않아 캔버스를 연결할 곳이 없습니다. 학습자는 M8에서 자신의 세션에 캔버스를 연결합니다.',
          th: 'โมดูลนี้ไม่ใช้แคนวาส RPI Workflow เพราะการรัน `phase=challenge` หรือ `phase=research` เพียงขั้นเดียวไม่สร้างเซสชัน RPI จึงไม่มีเซสชันให้เชื่อมต่อ ผู้เรียนจะเชื่อมแคนวาสกับเซสชันของตนใน M8'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which Challenge question made them rethink part of the Contoso Workshop Assistant idea, and what they answered.',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Câu hỏi nào ở giai đoạn Challenge khiến bạn xem lại một phần ý tưởng về Contoso Workshop Assistant? Bạn đã trả lời thế nào?”',
          ko: '중간 점검: 참가자들에게 어떤 Challenge 질문을 받고 Contoso Workshop Assistant 아이디어의 일부를 다시 생각했는지, 어떻게 답했는지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่าคำถาม Challenge ข้อใดทำให้กลับมาทบทวนแนวคิดบางส่วนของ Contoso Workshop Assistant และตอบว่าอย่างไร'
        },
        {
          en: 'Checkpoint: ask the room whether anyone skipped a question, and why.',
          vi: 'Điểm kiểm tra: hỏi cả lớp có ai bỏ qua câu hỏi nào không, và vì sao.',
          ko: '중간 점검: 질문을 건너뛴 참가자가 있는지, 그 이유는 무엇인지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่ามีใครข้ามคำถามบ้าง เพราะอะไร'
        },
        {
          en: 'Checkpoint: ask the room where their Challenge file landed, and whether its name or layout differs from their neighbor\'s.',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Tệp Challenge của bạn được lưu ở đâu? Tên tệp hay bố cục nội dung có khác với tệp của bạn ngồi cạnh không?”',
          ko: '중간 점검: 참가자들에게 Challenge 파일이 어디에 저장됐는지, 이름이나 구성이 옆 사람의 파일과 다른지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่าไฟล์ Challenge บันทึกไว้ที่ไหน ชื่อหรือโครงสร้างต่างจากของคนข้าง ๆ หรือไม่'
        }
      ]
    },
    steps: [
      {
        id: 'frame-what-and-why',
        title: { en: 'Frame before you plan', vi: 'Làm rõ trước khi lập kế hoạch', ko: '계획을 세우기 전에 아이디어 구체화하기', th: 'กำหนดกรอบก่อนวางแผน' },
        summary: {
          en: 'Two optional RPI phases help you sharpen an idea before Plan.',
          vi: 'RPI có hai giai đoạn tùy chọn giúp bạn làm rõ ý tưởng trước khi lập kế hoạch.',
          ko: 'RPI의 두 가지 선택 단계로 Plan 전에 아이디어를 구체화할 수 있습니다.',
          th: 'ขั้นตอนเสริมสองขั้นของ RPI ช่วยให้แนวคิดชัดเจนขึ้นก่อนเข้าสู่ Plan'
        },
        why: {
          en: 'A plan built on a vague idea is vague too, so a little framing now saves rework later.',
          vi: 'Ý tưởng chưa rõ thì kế hoạch cũng khó cụ thể. Dành chút thời gian làm rõ ý tưởng ngay bây giờ sẽ giúp bạn đỡ phải làm lại về sau.',
          ko: '아이디어가 모호하면 계획도 모호해집니다. 지금 조금만 구체화해 두면 나중에 다시 할 일을 줄일 수 있습니다.',
          th: 'แนวคิดที่คลุมเครือนำไปสู่แผนที่คลุมเครือ การกำหนดกรอบสักนิดตอนนี้ช่วยลดงานแก้ภายหลัง'
        },
        verification: {
          status: 'documented',
          note: T(
            'The Copilot App practice run saved a partial Challenge: we skipped a question and carried an ambiguity into Plan. Optional Research, the App skill picker, and the CLI and VS Code routes were not tested. For saved paths and the `C#` and `W#` evidence labels, see the RPI guide.',
            'Lượt thực hành bằng Copilot App đã lưu một bản Challenge chưa hoàn chỉnh: nhóm bỏ qua một câu hỏi và chuyển một điểm chưa rõ sang Plan. Chưa thử Research tùy chọn, bộ chọn skill trong App hay các route CLI và VS Code. Xem hướng dẫn RPI để biết đường dẫn lưu và nhãn bằng chứng `C#`, `W#`.',
            'Copilot App 사전 실습에서는 질문 하나를 건너뛰고 모호한 점을 Plan에서 다루기로 해 Challenge 기록이 미완성 상태로 저장됐습니다. 선택 단계인 Research와 앱의 스킬 선택기는 테스트하지 않았습니다. CLI와 VS Code 실습 환경에서도 테스트하지 않았습니다. 저장 경로와 `C#`, `W#` 근거 레이블은 RPI 가이드를 참고하세요.',
            'ในการฝึกด้วย Copilot App เราข้ามคำถามหนึ่งข้อและนำประเด็นที่ยังไม่ชัดไปต่อใน Plan จึงบันทึก Challenge ไว้เพียงบางส่วน ไม่ได้ทดสอบ Research ที่เป็นขั้นเสริม ตัวเลือกสกิลในแอป หรือช่องทาง CLI และ VS Code ดูตำแหน่งบันทึกและป้ายกำกับหลักฐาน `C#` กับ `W#` ในคู่มือ RPI'
          ),
          source: 'urlRpi',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'In [M3](#first-rpi) you only asked a question. From here you start real work on Contoso Workshop Assistant, but you still write no code. Before Plan, RPI has two optional phases that only read, think, and write notes.',
              vi: 'Ở [M3](#first-rpi), bạn mới chỉ đặt câu hỏi. Bây giờ bạn sẽ bắt tay vào dự án Contoso Workshop Assistant nhưng chưa viết mã. Trước Plan, RPI có hai giai đoạn tùy chọn chỉ để đọc tài liệu, phân tích và ghi chú.',
              ko: '[M3](#first-rpi)에서는 질문만 했습니다. 이제 Contoso Workshop Assistant 작업을 본격적으로 시작하지만 아직 코드는 작성하지 않습니다. RPI에는 Plan 전에 자료를 읽고 생각을 정리해 메모만 남기는 선택 단계가 두 가지 있습니다.',
              th: 'ใน [M3](#first-rpi) คุณแค่ถามคำถาม จากนี้จะเริ่มทำงานจริงกับ Contoso Workshop Assistant แต่ยังไม่เขียนโค้ด ก่อนถึง Plan มีขั้นตอนเสริมของ RPI สองขั้นที่เพียงอ่าน คิด และจดบันทึก'
            }
          },
          {
            type: 'table',
            head: [
              { en: 'Phase', vi: 'Giai đoạn', ko: '단계', th: 'ขั้นตอน' },
              { en: 'What it does', vi: 'Mục đích', ko: '하는 일', th: 'สิ่งที่ทำ' },
              { en: 'Where the notes go', vi: 'Nơi lưu ghi chú', ko: '메모 저장 위치', th: 'ตำแหน่งบันทึกโน้ต' }
            ],
            rows: [
              [
                { en: 'Challenge (`phase=challenge`)', vi: 'Challenge (`phase=challenge`)', ko: 'Challenge 단계(`phase=challenge`)', th: 'ขั้น Challenge (`phase=challenge`)' },
                {
                  en: 'Asks you one sharp, non-leading question per turn to test the idea. You can skip any question.',
                  vi: 'Mỗi lượt, Copilot đặt một câu hỏi trọng tâm để kiểm tra ý tưởng mà không gợi ý câu trả lời. Bạn có thể bỏ qua bất kỳ câu nào.',
                  ko: '아이디어를 검증하기 위해 답을 유도하지 않고 핵심을 짚는 질문을 하나씩 합니다. 어떤 질문이든 건너뛸 수 있습니다.',
                  th: 'ทดสอบแนวคิดโดยถามทีละข้อ ตรงประเด็นและไม่ชี้นำ คุณข้ามข้อใดก็ได้'
                },
                { en: '`.copilot-tracking/challenges/`', vi: '`.copilot-tracking/challenges/`', ko: '`.copilot-tracking/challenges/`', th: '`.copilot-tracking/challenges/`' }
              ],
              [
                { en: 'Research (`phase=research`)', vi: 'Research (`phase=research`)', ko: 'Research 단계(`phase=research`)', th: 'ขั้น Research (`phase=research`)' },
                {
                  en: 'Collects evidence from your codebase (labelled `C#`) and from the web (`W#`).',
                  vi: 'Thu thập bằng chứng từ mã nguồn của bạn (gắn nhãn `C#`) và từ web (`W#`).',
                  ko: '코드베이스(`C#` 표시)와 웹(`W#` 표시)에서 근거를 수집합니다.',
                  th: 'รวบรวมหลักฐานจากโค้ดของคุณ (ป้าย `C#`) และจากเว็บ (`W#`)'
                },
                { en: '`.copilot-tracking/research/`', vi: '`.copilot-tracking/research/`', ko: '`.copilot-tracking/research/`', th: '`.copilot-tracking/research/`' }
              ]
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Both phases write only notes into the `.copilot-tracking/` folder. They do not create source files. Git ignores that folder because of the rule you added in [M3](#first-rpi).',
              vi: 'Cả hai giai đoạn chỉ lưu ghi chú vào thư mục `.copilot-tracking/`, không tạo tệp mã nguồn. Git bỏ qua thư mục này nhờ quy tắc bạn đã thêm ở [M3](#first-rpi).',
              ko: '두 단계 모두 `.copilot-tracking/` 폴더에 메모만 저장하며 소스 파일을 만들지 않습니다. [M3](#first-rpi)에서 추가한 규칙 덕분에 Git은 이 폴더를 무시합니다.',
              th: 'ทั้งสองขั้นเขียนเฉพาะโน้ตในโฟลเดอร์ `.copilot-tracking/` ไม่สร้างไฟล์ซอร์สโค้ด Git จะข้ามโฟลเดอร์นี้ตามกฎที่คุณเพิ่มใน [M3](#first-rpi)'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Open your `contoso-assistant` folder in your client.', vi: 'Mở thư mục `contoso-assistant` trong client của bạn.', ko: '클라이언트에서 `contoso-assistant` 폴더를 여세요.', th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์' },
              {
                en: 'Start a new chat, so the answer from M3 does not clutter this phase.',
                vi: 'Mở cuộc chat mới để câu trả lời ở M3 không lẫn vào phần trao đổi trong giai đoạn này.',
                ko: 'M3의 답변이 이번 단계에 섞이지 않도록 새 채팅을 시작하세요.',
                th: 'เริ่มแชตใหม่เพื่อไม่ให้คำตอบจาก M3 มาปะปนในขั้นตอนนี้'
              }
            ]
          },
          {
            type: 'byRoute',
            routes: {
              vscode: [
                {
                  type: 'callout',
                  kind: 'tip',
                  text: {
                    en: 'In VS Code, check that the chat session target says **Copilot**, not **Local**. The Local harness does not load the HVE Core skills.',
                    vi: 'Trong VS Code, kiểm tra xem mục Session Target của phiên chat đã chọn **Copilot** chứ không phải **Local** chưa. Harness Local không nạp các skill của HVE Core.',
                    ko: 'VS Code의 채팅에서 Session Target이 **Local**이 아니라 **Copilot**으로 설정되어 있는지 확인하세요. Local 하네스는 HVE Core 스킬을 불러오지 않습니다.',
                    th: 'ใน VS Code ให้ตรวจสอบว่า Session Target ของแชตเป็น **Copilot** ไม่ใช่ **Local** เพราะฮาร์เนส Local ไม่โหลดสกิลของ HVE Core'
                  }
                }
              ]
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE Core docs)', vi: 'Các giai đoạn của RPI (tài liệu HVE Core)', ko: 'RPI 단계(HVE Core 문서)', th: 'ขั้นตอนของ RPI (เอกสาร HVE Core)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'frame-what-and-why-ready',
            kind: 'requirement',
            label: {
              en: 'My `contoso-assistant` folder is open in my client, in a new chat.',
              vi: 'Tôi đã mở thư mục `contoso-assistant` trong client và bắt đầu một cuộc chat mới.',
              ko: '클라이언트의 새 채팅에서 `contoso-assistant` 폴더를 열었습니다.',
              th: 'ฉันเปิดโฟลเดอร์ `contoso-assistant` ในแชตใหม่ของไคลเอนต์แล้ว'
            }
          }
        ]
      },
      {
        id: 'frame-test-sources',
        title: T('Test Copilot against five workshop documents', 'Thử Copilot với năm tài liệu workshop', '워크숍 문서 5개로 Copilot 테스트하기', 'ทดสอบ Copilot ด้วยเอกสารเวิร์กช็อป 5 ฉบับ'),
        why: T(
          'A convincing answer can still be wrong. Decide what evidence you expect before you read the AI response.',
          'Câu trả lời thuyết phục vẫn có thể sai. Hãy xác định trước bằng chứng cần có rồi mới đọc câu trả lời của AI.',
          '그럴듯한 답변도 틀릴 수 있습니다. AI의 응답을 읽기 전에 어떤 근거가 있어야 할지 정하세요.',
          'คำตอบที่ดูน่าเชื่อถือก็อาจผิดได้ ก่อนอ่านคำตอบของ AI ให้กำหนดว่าคุณคาดว่าจะเห็นหลักฐานอะไร'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Read the five fictional documents below. Predict the room, the Azure requirement and whether parking is free. These are the complete documents, not files to download.',
              'Đọc năm tài liệu giả định dưới đây. Hãy thử trả lời trước: học ở phòng nào, cần đáp ứng yêu cầu gì về Azure và đỗ xe có miễn phí không? Đây là toàn văn các tài liệu, không phải tệp để tải xuống.',
              '아래 가상의 문서 5개를 읽고 어느 강의실인지, Azure 관련 필수 조건은 무엇인지, 주차가 무료인지 예상해 보세요. 아래 내용이 문서 전문이며 파일을 내려받을 필요가 없습니다.',
              'อ่านเอกสารสมมติ 5 ฉบับด้านล่าง แล้วลองคาดคำตอบว่าใช้ห้องไหน ต้องมีอะไรบ้างสำหรับ Azure และจอดรถฟรีหรือไม่ นี่คือเอกสารฉบับเต็ม ไม่ใช่ไฟล์ให้ดาวน์โหลด'
            )
          },
          { type: 'code', label: T('Contoso source pack', 'Bộ tài liệu Contoso', 'Contoso 원본 자료 모음', 'ชุดเอกสารต้นทางของ Contoso'), value: app.sources },
          {
            type: 'prompt',
            label: T('Send in Copilot Chat without a skill', 'Gửi vào Copilot Chat không dùng skill', '스킬 없이 Copilot Chat에서 보내기', 'ส่งใน Copilot Chat โดยไม่ใช้สกิล'),
            text: T(
              'Act as Contoso Workshop Assistant. Use only these documents. Answer the three questions in English with the source filename for each answer. For missing facts say "Not in the workshop materials." without a citation. No tools or edits.\n\n' + experiment,
              'Đóng vai Contoso Workshop Assistant. Chỉ dùng các tài liệu này. Trả lời ba câu hỏi bằng tiếng Anh kèm tên tệp nguồn cho từng câu. Nếu thiếu dữ kiện, nói "Not in the workshop materials." và không dẫn nguồn. Không dùng công cụ hay sửa tệp.\n\n' + experiment,
              'Contoso Workshop Assistant 역할을 맡아 주세요. 이 문서들만 사용하세요. 세 질문에 영어로 답하고 답변마다 출처 파일 이름을 표시하세요. 문서에 없는 정보는 출처 표시 없이 "Not in the workshop materials."라고 답하세요. 도구를 사용하거나 파일을 수정하지 마세요.\n\n' + experiment,
              'สวมบทบาทเป็น Contoso Workshop Assistant ใช้เฉพาะเอกสารเหล่านี้ ตอบคำถามทั้งสามข้อเป็นภาษาอังกฤษพร้อมระบุชื่อไฟล์ต้นทางของแต่ละคำตอบ หากไม่มีข้อมูล ให้ตอบว่า "Not in the workshop materials." โดยไม่อ้างอิงแหล่งที่มา ห้ามใช้เครื่องมือหรือแก้ไขอะไร\n\n' + experiment
            )
          },
          {
            type: 'expect',
            text: T(
              'Room A (`agenda.md`), no Azure subscription (`prerequisites.md`), then no parking information. If Copilot invents a price or a source, record that as a failed case. Start a fresh chat for Challenge.',
              'Đáp án lần lượt là Room A (`agenda.md`), không cần gói đăng ký Azure (`prerequisites.md`) và không có thông tin về việc đỗ xe. Nếu Copilot tự bịa ra mức phí hoặc nguồn trích dẫn, hãy ghi nhận trường hợp đó là không đạt. Mở cuộc chat mới cho Challenge.',
              '답은 차례로 Room A(`agenda.md`), Azure 구독 불필요(`prerequisites.md`), 주차 정보 없음입니다. Copilot이 요금이나 출처를 지어내면 실패 사례로 기록하세요. Challenge는 새 채팅에서 시작하세요.',
              'คำตอบตามลำดับคือ Room A (`agenda.md`) ไม่ต้องมีการสมัครใช้งาน Azure (`prerequisites.md`) และไม่มีข้อมูลที่จอดรถ หาก Copilot แต่งราคาหรือแหล่งข้อมูลขึ้นเอง ให้บันทึกว่ากรณีนั้นไม่ผ่าน เริ่มแชตใหม่สำหรับ Challenge'
            )
          },
          {
            type: 'callout', kind: 'note',
            text: T(
              'Copilot is the AI in this experiment. To make its behavior easy to test, the app you build next uses fixed matching rules and the same English sources embedded in `app.js`. It does not call a model.',
              'Trong thử nghiệm này, Copilot đóng vai trò AI. Để dễ kiểm tra cách ứng dụng phản hồi, ứng dụng bạn sắp xây dựng sẽ dùng các quy tắc so khớp cố định và chính bộ tài liệu tiếng Anh này được nhúng trong `app.js`. Ứng dụng không gọi mô hình AI.',
              '이 실험에서 AI 역할은 Copilot이 맡습니다. 다음에 만들 앱은 동작을 쉽게 테스트할 수 있도록 고정된 일치 규칙과 `app.js`에 포함된 동일한 영어 자료를 사용합니다. 모델은 호출하지 않습니다.',
              'AI ในการทดลองนี้คือ Copilot เพื่อให้ทดสอบพฤติกรรมได้ง่าย แอปที่คุณจะสร้างต่อไปใช้กฎจับคู่แบบตายตัวและเอกสารภาษาอังกฤษชุดเดิมที่ฝังใน `app.js` โดยไม่เรียกโมเดล'
            )
          },
          {
            type: 'check', id: 'frame-sources-compared', kind: 'verify',
            label: T('I checked the two citations and noted how Copilot handled missing evidence.', 'Tôi đã kiểm tra hai trích dẫn và ghi lại cách Copilot xử lý khi thiếu bằng chứng.', '출처 두 곳을 확인하고 근거가 없을 때 Copilot이 어떻게 대응했는지 기록했습니다.', 'ฉันตรวจสอบแหล่งอ้างอิงทั้งสองแห่งและจดไว้ว่า Copilot ตอบอย่างไรเมื่อไม่มีหลักฐาน')
          }
        ]
      },
      {
        id: 'frame-run-phase-challenge',
        title: { en: 'Challenge the idea', vi: 'Đặt câu hỏi để kiểm tra ý tưởng', ko: '아이디어에 질문 던지기', th: 'ตั้งคำถามกับแนวคิด' },
        summary: {
          en: 'Let Copilot question the Contoso Workshop Assistant idea, one question at a time.',
          vi: 'Để Copilot đặt câu hỏi về ý tưởng Contoso Workshop Assistant, mỗi lượt một câu.',
          ko: 'Copilot이 Contoso Workshop Assistant 아이디어에 대해 한 번에 하나씩 질문하도록 하세요.',
          th: 'ให้ Copilot ถามเกี่ยวกับแนวคิด Contoso Workshop Assistant ทีละข้อ'
        },
        why: {
          en: 'A sharp question now is cheaper than a wrong assumption buried inside a plan.',
          vi: 'Đặt câu hỏi đúng trọng tâm ngay bây giờ dễ hơn nhiều so với việc sửa kế hoạch về sau vì một giả định sai mà bạn đã bỏ sót.',
          ko: '지금 핵심을 묻는 편이 계획 속에 숨어 있는 잘못된 가정을 나중에 바로잡는 것보다 수월합니다.',
          th: 'ถามให้ตรงจุดตั้งแต่ตอนนี้ง่ายกว่าตามแก้ข้อสันนิษฐานผิด ๆ ที่ซ่อนอยู่ในแผน'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide and a Copilot app practice run, where Challenge ran in chat and saved its log under `.copilot-tracking/challenges/`. In a later pilot, a standalone Challenge did not create an RPI session, so the RPI Workflow canvas could not connect. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn skill RPI và lượt thực hành trong ứng dụng Copilot: Challenge chạy trong chat và lưu nhật ký vào `.copilot-tracking/challenges/`. Trong lần dạy thử sau đó, việc chạy riêng Challenge không tạo phiên RPI, nên canvas RPI Workflow không kết nối được. Chưa chạy thử CLI và VS Code.',
            'RPI 스킬 가이드와 Copilot 앱 실습으로 확인했습니다. 실습에서는 채팅에서 Challenge를 실행하고 `.copilot-tracking/challenges/`에 로그를 저장했습니다. 이후 시범 실습에서 Challenge만 실행했을 때는 RPI 세션이 생성되지 않아 RPI Workflow 캔버스를 연결할 수 없었습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจเทียบกับคู่มือสกิล RPI และการฝึกในแอป Copilot ซึ่งรัน Challenge ในแชตและบันทึกประวัติไว้ใน `.copilot-tracking/challenges/` ในการทดลองครั้งต่อมา การรัน Challenge เพียงขั้นเดียวไม่สร้างเซสชัน RPI จึงเชื่อมต่อแคนวาส RPI Workflow ไม่ได้ ส่วน CLI และ VS Code ยังไม่ได้ทดสอบ'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below into your new chat and send it.', vi: 'Dán prompt bên dưới vào cuộc chat mới và gửi đi.', ko: '아래 프롬프트를 새 채팅에 붙여넣고 보내세요.', th: 'วางพรอมต์ด้านล่างในแชตใหม่แล้วส่ง' },
              {
                en: 'Copilot may first confirm the scope of the Challenge, then asks one question at a time. Answer each question in your own words.',
                vi: 'Copilot có thể xác nhận trước phạm vi của Challenge, rồi hỏi mỗi lượt một câu. Trả lời từng câu hỏi bằng lời của bạn.',
                ko: 'Copilot은 먼저 Challenge의 범위를 확인한 뒤 질문을 하나씩 할 수 있습니다. 각 질문에 자신의 말로 답하세요.',
                th: 'Copilot อาจยืนยันขอบเขตของ Challenge ก่อนแล้วจึงถามทีละข้อ ตอบแต่ละข้อด้วยคำพูดของคุณเอง'
              },
              {
                en: 'Skip any question you cannot or do not want to answer. Just tell Copilot to skip it.',
                vi: 'Bỏ qua câu hỏi nào bạn không thể hoặc không muốn trả lời. Chỉ cần bảo Copilot bỏ qua.',
                ko: '답하기 어렵거나 답하고 싶지 않은 질문은 건너뛰세요. Copilot에 건너뛰라고 말하면 됩니다.',
                th: 'ข้ามข้อที่ตอบไม่ได้หรือไม่อยากตอบ เพียงบอกให้ Copilot ข้ามข้อนั้น'
              },
              {
                en: 'When you have answered enough, ask Copilot to wrap up and save the Challenge notes.',
                vi: 'Khi đã trả lời đủ, hãy nhờ Copilot kết thúc và lưu ghi chú Challenge.',
                ko: '충분히 답했다면 Copilot에 마무리하고 Challenge 메모를 저장해 달라고 요청하세요.',
                th: 'เมื่อตอบเพียงพอแล้ว ให้ขอให้ Copilot สรุปและบันทึกโน้ตของ Challenge'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Challenge prompt', vi: 'Prompt Challenge', ko: 'Challenge 프롬프트', th: 'พรอมต์ Challenge' },
            text: {
              en: '{{skill:rpi}} phase=challenge ' + app.brief.en + '\n\nChallenge this idea. Ask me one question at a time. I may skip any question.',
              vi: '{{skill:rpi}} phase=challenge ' + app.brief.vi + '\n\nHãy đặt câu hỏi để kiểm tra ý tưởng này. Mỗi lần chỉ hỏi tôi một câu. Tôi có thể bỏ qua bất kỳ câu nào.',
              ko: '{{skill:rpi}} phase=challenge ' + app.brief.ko + '\n\n이 아이디어를 비판적으로 검토해 주세요. 질문은 한 번에 하나씩 해 주세요. 어떤 질문이든 제가 건너뛸 수 있습니다.',
              th: '{{skill:rpi}} phase=challenge ' + app.brief.th + '\n\nช่วยตั้งคำถามเพื่อทดสอบแนวคิดนี้ ถามฉันทีละข้อ ฉันอาจข้ามข้อใดก็ได้'
            }
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'callout',
                  kind: 'tip',
                  text: {
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and start your request at `phase=challenge`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` trong bộ chọn skill rồi nhập yêu cầu bắt đầu bằng `phase=challenge`.',
                    ko: 'Copilot App에서는 스킬 선택기에서 `rpi` 스킬을 선택하고 `phase=challenge`부터 요청을 입력해도 됩니다.',
                    th: 'ใน Copilot App คุณเลือกสกิล `rpi` จากตัวเลือกสกิลแล้วเริ่มพิมพ์คำขอที่ `phase=challenge` ได้เช่นกัน'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'You are the author of this idea. Short answers are fine, and "skip" is a valid answer.',
              vi: 'Đây là ý tưởng của bạn. Bạn có thể trả lời ngắn gọn hoặc chỉ cần nói “bỏ qua”.',
              ko: '이 아이디어의 주인은 여러분입니다. 짧게 답해도 좋고 “건너뛰기”라고 답해도 됩니다.',
              th: 'คุณเป็นเจ้าของแนวคิดนี้ ตอบสั้น ๆ ได้ และตอบว่า “ข้าม” ก็ได้เช่นกัน'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to write a file or run a command, read the request first, then allow it only if it makes sense. This practice folder is the right place to allow edits.',
              vi: 'Nếu Copilot xin phép ghi tệp hoặc chạy lệnh, hãy đọc kỹ yêu cầu và chỉ phê duyệt khi thấy hợp lý. Bạn có thể cho phép chỉnh sửa trong thư mục thực hành này.',
              ko: 'Copilot이 파일 쓰기나 명령 실행을 요청하면 먼저 내용을 읽고 타당한 경우에만 허용하세요. 이 실습 폴더에서는 편집을 허용해도 좋습니다.',
              th: 'หาก Copilot ขอเขียนไฟล์หรือรันคำสั่ง ให้อ่านคำขอก่อนและอนุญาตเฉพาะเมื่อเห็นว่าเหมาะสม คุณอนุญาตให้แก้ไขในโฟลเดอร์ฝึกนี้ได้'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot asks one question, waits for your answer, then asks the next. It does not write any app code.',
              vi: 'Copilot đặt một câu hỏi, chờ bạn trả lời rồi mới hỏi câu tiếp theo. Nó không viết code cho ứng dụng.',
              ko: 'Copilot은 질문을 하나 하고 답변을 기다렸다가 다음 질문을 합니다. 앱 코드는 작성하지 않습니다.',
              th: 'Copilot จะถามหนึ่งข้อ รอคำตอบ แล้วจึงถามข้อต่อไป โดยไม่เขียนโค้ดของแอป'
            }
          },
          {
            type: 'check',
            id: 'frame-run-phase-challenge-answered',
            kind: 'requirement',
            label: {
              en: 'I answered at least one Challenge question in my own words.',
              vi: 'Tôi đã trả lời ít nhất một câu hỏi Challenge bằng lời của mình.',
              ko: 'Challenge 질문에 하나 이상 제 말로 답했습니다.',
              th: 'ฉันตอบคำถาม Challenge อย่างน้อยหนึ่งข้อด้วยคำพูดของตัวเองแล้ว'
            }
          },
          {
            type: 'check',
            id: 'frame-run-phase-challenge-no-code',
            kind: 'verify',
            label: {
              en: 'Copilot asked one question at a time and did not create `index.html`, `styles.css`, or `app.js`.',
              vi: 'Copilot hỏi từng câu một và không tạo `index.html`, `styles.css` hay `app.js`.',
              ko: 'Copilot은 질문을 하나씩 했으며 `index.html`, `styles.css`, `app.js`를 만들지 않았습니다.',
              th: 'Copilot ถามทีละข้อและไม่ได้สร้าง `index.html`, `styles.css` หรือ `app.js`'
            }
          }
        ]
      },
      {
        id: 'frame-read-challenge',
        title: { en: 'Find the Challenge record', vi: 'Tìm bản ghi Challenge', ko: 'Challenge 기록 찾기', th: 'ค้นหาบันทึก Challenge' },
        summary: {
          en: 'Open the file that Challenge saved under `.copilot-tracking/challenges/`.',
          vi: 'Mở tệp mà Challenge đã lưu trong `.copilot-tracking/challenges/`.',
          ko: 'Challenge가 `.copilot-tracking/challenges/`에 저장한 파일을 여세요.',
          th: 'เปิดไฟล์ที่ Challenge บันทึกไว้ใน `.copilot-tracking/challenges/`'
        },
        why: {
          en: 'A saved record keeps the thinking after the chat ends and lets later phases build on it.',
          vi: 'Khi cuộc chat kết thúc, bản ghi vẫn lưu lại những điều bạn đã cân nhắc để bạn có thể dùng tiếp trong các giai đoạn sau.',
          ko: '기록을 저장하면 채팅이 끝나도 생각한 내용이 남아 이후 단계에서 활용할 수 있습니다.',
          th: 'การบันทึกช่วยเก็บแนวคิดไว้หลังแชตจบ เพื่อให้ขั้นตอนต่อไปนำไปต่อยอดได้'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In your editor or file explorer, open the `.copilot-tracking/challenges/` folder inside `contoso-assistant`.',
                vi: 'Trong editor hoặc trình quản lý tệp, mở thư mục `.copilot-tracking/challenges/` bên trong `contoso-assistant`.',
                ko: '편집기나 파일 탐색기에서 `contoso-assistant` 안의 `.copilot-tracking/challenges/` 폴더를 여세요.',
                th: 'ใช้ตัวแก้ไขหรือโปรแกรมจัดการไฟล์เปิดโฟลเดอร์ `.copilot-tracking/challenges/` ใน `contoso-assistant`'
              },
              { en: 'Open the newest file.', vi: 'Mở tệp mới nhất.', ko: '가장 최근 파일을 여세요.', th: 'เปิดไฟล์ล่าสุด' },
              {
                en: 'Skim it. It is the saved record of this phase.',
                vi: 'Đọc lướt nội dung tệp để xem bản ghi của giai đoạn này.',
                ko: '가볍게 훑어보세요. 이번 단계에서 저장한 기록입니다.',
                th: 'อ่านคร่าว ๆ นี่คือบันทึกของขั้นตอนนี้'
              }
            ]
          },
          {
            type: 'command',
            label: { en: 'Or list the files from a separate terminal, inside `contoso-assistant`', vi: 'Hoặc liệt kê các tệp từ một terminal riêng, bên trong `contoso-assistant`', ko: '또는 별도 터미널에서 `contoso-assistant`로 이동해 파일 목록 보기', th: 'หรือดูรายการไฟล์ใน `contoso-assistant` จากอีกเทอร์มินัลหนึ่ง' },
            byOs: {
              windows: 'Get-ChildItem -Recurse .copilot-tracking\\challenges',
              mac: 'ls -R .copilot-tracking/challenges',
              linux: 'ls -R .copilot-tracking/challenges'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'A new file appears under `.copilot-tracking/challenges/`, possibly inside a dated subfolder.',
              vi: 'Một tệp mới xuất hiện trong `.copilot-tracking/challenges/`, có thể nằm trong một thư mục con theo ngày.',
              ko: '`.copilot-tracking/challenges/` 아래에 새 파일이 나타납니다. 날짜별 하위 폴더 안에 있을 수도 있습니다.',
              th: 'ไฟล์ใหม่จะปรากฏใน `.copilot-tracking/challenges/` และอาจอยู่ในโฟลเดอร์ย่อยที่ตั้งชื่อตามวันที่'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'The exact file names, folder layout, and wording depend on your HVE Core version, and HVE Core changes quickly. Look for any new file under `.copilot-tracking/`. If you cannot find one, check that your client is in the `contoso-assistant` folder and ask Copilot where it saved the notes.',
              vi: 'HVE Core thay đổi nhanh nên tên tệp, cấu trúc thư mục và cách diễn đạt có thể khác tùy phiên bản. Hãy tìm tệp mới trong `.copilot-tracking/`. Nếu không thấy, hãy kiểm tra xem client có đang mở thư mục `contoso-assistant` không rồi hỏi Copilot đã lưu ghi chú ở đâu.',
              ko: '파일 이름과 폴더 구조, 표현은 HVE Core 버전에 따라 달라지며 HVE Core는 빠르게 바뀝니다. `.copilot-tracking/` 아래에서 새 파일을 찾아보세요. 없다면 클라이언트에서 `contoso-assistant` 폴더가 열려 있는지 확인하고 Copilot에 메모를 어디에 저장했는지 물어보세요.',
              th: 'ชื่อไฟล์ โครงสร้างโฟลเดอร์ และถ้อยคำขึ้นอยู่กับเวอร์ชันของ HVE Core ซึ่งเปลี่ยนแปลงเร็ว ลองหาไฟล์ใหม่ใน `.copilot-tracking/` หากไม่พบ ให้ตรวจสอบว่าไคลเอนต์เปิดโฟลเดอร์ `contoso-assistant` อยู่ แล้วถาม Copilot ว่าบันทึกโน้ตไว้ที่ไหน'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: '`.copilot-tracking/` is ignored by Git, so `git status` will not list it, and some tools hide or dim ignored folders. If you cannot see the folder, use the list command above.',
              vi: 'Git bỏ qua `.copilot-tracking/` nên thư mục này không xuất hiện trong kết quả `git status`. Một số công cụ còn ẩn hoặc hiển thị mờ các thư mục mà Git bỏ qua. Nếu không thấy thư mục, hãy dùng lệnh liệt kê tệp ở trên.',
              ko: 'Git은 `.copilot-tracking/`을 무시하므로 `git status`에 표시되지 않습니다. 일부 도구는 무시된 폴더를 숨기거나 흐리게 표시합니다. 폴더가 보이지 않으면 위의 목록 조회 명령을 사용하세요.',
              th: 'Git ข้าม `.copilot-tracking/` จึงไม่แสดงใน `git status` เครื่องมือบางตัวซ่อนโฟลเดอร์ที่ข้ามหรือแสดงเป็นสีจาง หากไม่เห็นโฟลเดอร์ ให้ใช้คำสั่งแสดงรายการด้านบน'
            }
          },
          {
            type: 'check',
            id: 'frame-read-challenge-file',
            kind: 'verify',
            label: {
              en: 'A Challenge file exists under `.copilot-tracking/challenges/`.',
              vi: 'Có một tệp Challenge trong `.copilot-tracking/challenges/`.',
              ko: '`.copilot-tracking/challenges/` 아래에 Challenge 파일이 있습니다.',
              th: 'มีไฟล์ Challenge อยู่ใน `.copilot-tracking/challenges/`'
            }
          },
          {
            type: 'check',
            id: 'frame-read-challenge-opened',
            kind: 'requirement',
            label: { en: 'I opened that file and skimmed it.', vi: 'Tôi đã mở tệp đó và đọc lướt qua.', ko: '해당 파일을 열어 훑어보았습니다.', th: 'ฉันเปิดไฟล์นั้นและอ่านคร่าว ๆ แล้ว' }
          }
        ]
      },
      {
        id: 'frame-run-phase-research',
        optional: true,
        title: T('Research how to match questions', 'Nghiên cứu cách so khớp câu hỏi', '질문 매칭 방식 조사하기', 'ค้นคว้าวิธีจับคู่คำถาม'),
        summary: {
          en: 'Compare two ways to handle a question that almost matches a known one.',
          vi: 'So sánh hai cách xử lý một câu hỏi gần giống câu đã biết.',
          ko: '기존 질문과 거의 일치하는 질문을 처리하는 두 가지 방법을 비교하세요.',
          th: 'เปรียบเทียบสองวิธีจัดการคำถามที่เกือบตรงกับคำถามที่มีอยู่'
        },
        why: {
          en: 'Evidence beats guesses, and Research changes no source files.',
          vi: 'Bằng chứng đáng tin hơn phỏng đoán, và Research không sửa tệp nguồn nào.',
          ko: '추측보다 근거가 낫습니다. Research는 소스 파일을 변경하지 않습니다.',
          th: 'หลักฐานดีกว่าการคาดเดา และ Research ไม่เปลี่ยนไฟล์ซอร์สโค้ด'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE first-research guide. Optional Research was not run in the Copilot app practice run, and the CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn first-research của HVE. Khi thực hành trên ứng dụng Copilot, nhóm không chạy giai đoạn Research tùy chọn. Chưa chạy thử CLI và VS Code.',
            'HVE 첫 조사 가이드와 대조해 확인했습니다. Copilot 앱 실습에서 선택 사항인 Research는 실행하지 않았으며 CLI와 VS Code 클라이언트도 사용하지 않았습니다.',
            'ตรวจเทียบกับคู่มือการค้นคว้าครั้งแรกของ HVE แล้ว การฝึกในแอป Copilot ไม่ได้รัน Research ซึ่งเป็นขั้นเสริม และไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlFirstResearch',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'This step is optional. Skip it if time is short: Plan works without it.',
              vi: 'Đây là bước tùy chọn. Nếu ít thời gian, bạn có thể bỏ qua và chuyển thẳng sang Plan.',
              ko: '이 단계는 선택 사항입니다. 시간이 부족하면 건너뛰세요. 이 단계 없이도 Plan을 진행할 수 있습니다.',
              th: 'ขั้นนี้ไม่บังคับ หากเวลาน้อยให้ข้ามได้ คุณยังทำขั้น Plan ได้ตามปกติ'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below into your chat and send it.', vi: 'Dán prompt bên dưới vào cuộc chat và gửi đi.', ko: '아래 프롬프트를 채팅에 붙여넣고 보내세요.', th: 'วางพรอมต์ด้านล่างในแชตแล้วส่ง' },
              {
                en: 'Read the answer, then open the research file it points to. Copilot labels evidence from your code `C#` and evidence from the web `W#`.',
                vi: 'Đọc câu trả lời rồi mở tệp kết quả Research theo đường dẫn Copilot cung cấp. Bằng chứng từ mã nguồn của bạn được gắn nhãn `C#`, còn bằng chứng từ web được gắn nhãn `W#`.',
                ko: '답변을 읽은 다음 안내된 조사 파일을 여세요. Copilot은 코드에서 찾은 근거에는 `C#`, 웹에서 찾은 근거에는 `W#`을 붙입니다.',
                th: 'อ่านคำตอบแล้วเปิดไฟล์ผลการค้นคว้าที่ระบุไว้ Copilot ติดป้าย `C#` ให้หลักฐานจากโค้ดของคุณ และ `W#` ให้หลักฐานจากเว็บ'
              },
              {
                en: 'Run the command below from a separate terminal, inside `contoso-assistant`.',
                vi: 'Mở một terminal khác, chuyển vào thư mục `contoso-assistant` rồi chạy lệnh bên dưới.',
                ko: '별도 터미널에서 `contoso-assistant`로 이동해 아래 명령을 실행하세요.',
                th: 'เปิดอีกเทอร์มินัลหนึ่ง เข้าไปที่ `contoso-assistant` แล้วรันคำสั่งด้านล่าง'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Research prompt', vi: 'Prompt Research', ko: 'Research 프롬프트', th: 'พรอมต์ Research' },
            text: {
              en: '{{skill:rpi}} phase=research Compare matching normalized full questions with matching keywords in an offline HTML/CSS/JS assistant. How do we cite the source for Lab 1 without guessing a room for Lab 2? Cover keyboard submission and announcing changed answers. Cite evidence. Do not edit source files.',
              vi: '{{skill:rpi}} phase=research Với trợ lý HTML/CSS/JS chạy ngoại tuyến, hãy so sánh hai cách so khớp câu hỏi: so khớp toàn bộ câu hỏi sau khi chuẩn hóa và so khớp theo từ khóa. Làm thế nào để dẫn nguồn cho câu trả lời về Lab 1 mà không đoán phòng học của Lab 2? Hãy trình bày cả cách gửi câu hỏi bằng bàn phím và cách thông báo cho người dùng khi câu trả lời thay đổi. Trích dẫn bằng chứng. Không sửa tệp mã nguồn.',
              ko: '{{skill:rpi}} phase=research 오프라인 HTML/CSS/JS 도우미에서 정규화한 질문 전체를 대조하는 방식과 키워드만 대조하는 방식을 비교해 주세요. Lab 2의 강의실을 추측하지 않으면서 Lab 1의 출처를 어떻게 표시할 수 있을까요? 키보드로 질문을 제출하는 방법과 변경된 답변을 음성으로 알리는 방법도 다뤄 주세요. 근거를 인용하고 소스 파일은 수정하지 마세요.',
              th: '{{skill:rpi}} phase=research เปรียบเทียบการจับคู่คำถามทั้งประโยคหลังปรับรูปแบบให้เป็นมาตรฐานกับการจับคู่คำสำคัญในผู้ช่วย HTML/CSS/JS แบบออฟไลน์ จะอ้างอิงแหล่งข้อมูลสำหรับ Lab 1 โดยไม่เดาห้องของ Lab 2 ได้อย่างไร อธิบายวิธีส่งคำถามด้วยแป้นพิมพ์และวิธีให้โปรแกรมอ่านหน้าจอประกาศคำตอบที่เปลี่ยนไปด้วย อ้างอิงหลักฐานและอย่าแก้ไขไฟล์ซอร์สโค้ด'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks permission to use a web or file tool, read the request first, then allow it only if it makes sense.',
              vi: 'Nếu Copilot xin phép dùng công cụ truy cập web hoặc thao tác với tệp, hãy đọc kỹ yêu cầu và chỉ phê duyệt khi thấy hợp lý.',
              ko: 'Copilot이 웹 또는 파일 도구 사용 권한을 요청하면 먼저 요청을 읽고 타당한 경우에만 허용하세요.',
              th: 'หาก Copilot ขอใช้เครื่องมือสำหรับเว็บหรือไฟล์ ให้อ่านคำขอก่อนแล้วอนุญาตเฉพาะเมื่อเห็นว่าเหมาะสม'
            }
          },
          { type: 'command', label: { en: 'Check for source changes', vi: 'Kiểm tra thay đổi ở tệp nguồn', ko: '소스 변경 사항 확인하기', th: 'ตรวจสอบการเปลี่ยนแปลงของไฟล์ซอร์สโค้ด' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: 'Copilot writes a research file under `.copilot-tracking/research/` and leaves your source files alone. `git status` does not list `index.html`, `styles.css`, or `app.js`. You may see `.gitignore` as untracked: that is the file you made in M3. File names and the `C#` and `W#` labels can vary by version.',
              vi: 'Copilot lưu tệp kết quả Research vào `.copilot-tracking/research/` và không sửa tệp mã nguồn của bạn. `git status` không liệt kê `index.html`, `styles.css` hay `app.js`. Bạn có thể thấy `.gitignore` ở trạng thái chưa theo dõi: đó là tệp bạn tạo ở M3. Tên tệp và nhãn `C#`, `W#` có thể khác tùy phiên bản.',
              ko: 'Copilot은 `.copilot-tracking/research/`에 조사 파일을 작성하고 소스 파일은 그대로 둡니다. `git status`에는 `index.html`, `styles.css`, `app.js`가 표시되지 않습니다. 추적되지 않은 파일로 `.gitignore`가 보일 수 있는데, M3에서 만든 파일입니다. 파일 이름과 `C#`, `W#` 레이블은 버전에 따라 다를 수 있습니다.',
              th: 'Copilot เขียนไฟล์ผลการค้นคว้าใน `.copilot-tracking/research/` โดยไม่แตะไฟล์ซอร์สโค้ด `git status` จะไม่แสดง `index.html`, `styles.css` หรือ `app.js` คุณอาจเห็น `.gitignore` เป็นไฟล์ที่ยังไม่ได้ติดตาม นั่นคือไฟล์ที่สร้างใน M3 ชื่อไฟล์และป้าย `C#` กับ `W#` อาจต่างกันตามเวอร์ชัน'
            }
          },
          {
            type: 'text',
            text: T(
              'Read your research file in the editor: find the summary, the findings, and one `C#` and one `W#` label.',
              'Mở tệp kết quả Research trong trình soạn thảo: tìm phần tóm tắt, các phát hiện, một nhãn `C#` và một nhãn `W#`.',
              '편집기에서 조사 파일을 읽고 요약, 조사 결과, `C#`과 `W#` 레이블을 하나씩 찾아보세요.',
              'อ่านไฟล์ผลการค้นคว้าในตัวแก้ไข หาบทสรุป ข้อค้นพบ และป้าย `C#` กับ `W#` อย่างละหนึ่งรายการ'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'Optional research (HVE Core docs)', vi: 'Research tùy chọn (tài liệu HVE Core)', ko: '선택 사항인 조사 단계(HVE Core 문서)', th: 'การค้นคว้าเพิ่มเติมที่ไม่บังคับ (เอกสาร HVE Core)' }, url: U('urlFirstResearch') }]
          },
          {
            type: 'check',
            id: 'frame-run-phase-research-file',
            kind: 'verify',
            label: {
              en: 'A research file exists under `.copilot-tracking/research/`.',
              vi: 'Có một tệp kết quả Research trong `.copilot-tracking/research/`.',
              ko: '`.copilot-tracking/research/` 아래에 조사 파일이 있습니다.',
              th: 'มีไฟล์ผลการค้นคว้าใน `.copilot-tracking/research/`'
            }
          },
          {
            type: 'check',
            id: 'frame-run-phase-research-no-source',
            kind: 'verify',
            label: {
              en: '`git status` does not list `index.html`, `styles.css`, or `app.js`.',
              vi: '`git status` không liệt kê `index.html`, `styles.css` hay `app.js`.',
              ko: '`git status`에 `index.html`, `styles.css`, `app.js`가 표시되지 않습니다.',
              th: '`git status` ไม่แสดง `index.html`, `styles.css` หรือ `app.js`'
            }
          }
        ]
      },
      {
        id: 'frame-carry-forward',
        title: { en: 'Take your decisions into Plan', vi: 'Dùng các quyết định đã đưa ra để lập kế hoạch', ko: '결정 사항을 Plan에 반영하기', th: 'นำข้อสรุปไปใช้ในขั้น Plan' },
        summary: {
          en: 'Write down what Challenge settled and what you still want the plan to answer.',
          vi: 'Ghi lại những điểm đã thống nhất ở giai đoạn Challenge và những câu hỏi bạn muốn làm rõ khi lập kế hoạch.',
          ko: 'Challenge에서 결정한 내용과 Plan에서 더 확인하고 싶은 점을 적으세요.',
          th: 'จดข้อสรุปจาก Challenge และคำถามที่คุณยังอยากหาคำตอบในขั้น Plan'
        },
        why: {
          en: 'Plan is sharper when you know what you decided, so note it while it is fresh.',
          vi: 'Kế hoạch sẽ cụ thể hơn nếu bạn nắm rõ các quyết định đã đưa ra. Hãy ghi lại ngay khi còn nhớ rõ.',
          ko: '결정 사항이 명확하면 계획도 구체적이 됩니다. 기억이 생생할 때 적어 두세요.',
          th: 'เมื่อรู้ว่าตัดสินใจอะไรไปแล้ว แผนก็จะชัดขึ้น จดไว้ตอนที่ยังจำได้ดี'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Write one or two sentences in your own words, in a notes app or on paper. Keep them outside `contoso-assistant`: the folder stays free of source files until Implement.',
              vi: 'Viết một hoặc hai câu bằng lời của bạn vào ứng dụng ghi chú hoặc ra giấy. Lưu ghi chú bên ngoài `contoso-assistant` để thư mục này không có tệp mã nguồn nào cho đến giai đoạn Implement.',
              ko: '메모 앱이나 종이에 자신의 말로 한두 문장을 적으세요. Implement 전까지는 소스 파일이 없도록 `contoso-assistant` 폴더 밖에 보관하세요.',
              th: 'เขียนหนึ่งหรือสองประโยคด้วยคำพูดของคุณเองในแอปจดโน้ตหรือบนกระดาษ เก็บไว้นอก `contoso-assistant` เพื่อให้โฟลเดอร์นี้ไม่มีไฟล์ซอร์สโค้ดจนถึงขั้น Implement'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'One thing Challenge made clearer about Contoso Workshop Assistant.',
                vi: 'Một điều Challenge đã làm rõ hơn về Contoso Workshop Assistant.',
                ko: 'Challenge를 통해 Contoso Workshop Assistant에 대해 더 명확해진 점 한 가지',
                th: 'เรื่องหนึ่งเกี่ยวกับ Contoso Workshop Assistant ที่ชัดเจนขึ้นหลังทำ Challenge'
              },
              {
                en: 'One decision or open question you want the plan to settle.',
                vi: 'Một việc cần quyết định hoặc một câu hỏi còn bỏ ngỏ mà bạn muốn làm rõ khi lập kế hoạch.',
                ko: '계획을 세우면서 결정할 사항이나 아직 답을 찾지 못한 질문 한 가지',
                th: 'เรื่องที่ต้องตัดสินใจหรือคำถามที่ยังค้างอยู่หนึ่งข้อที่คุณอยากให้แผนช่วยหาข้อสรุป'
              },
              {
                en: 'If you ran Research, one pattern you want the plan to follow.',
                vi: 'Nếu đã chạy Research, hãy ghi lại một cách làm mà bạn muốn áp dụng trong kế hoạch.',
                ko: 'Research를 실행했다면 계획에 반영하고 싶은 패턴 한 가지',
                th: 'หากทำ Research ให้ระบุรูปแบบหนึ่งที่อยากให้แผนยึดตาม'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Next: [Plan](#plan).',
              vi: 'Tiếp theo: [Plan](#plan).',
              ko: '다음: [Plan](#plan).',
              th: 'ถัดไป: [Plan](#plan)'
            }
          },
          {
            type: 'check',
            id: 'frame-carry-forward-note',
            kind: 'requirement',
            label: {
              en: 'I wrote down at least one decision or open question to take into Plan.',
              vi: 'Tôi đã ghi lại ít nhất một quyết định hoặc câu hỏi còn bỏ ngỏ để dùng khi lập kế hoạch.',
              ko: 'Plan으로 가져갈 결정 사항이나 미해결 질문을 하나 이상 적었습니다.',
              th: 'ฉันจดข้อสรุปหรือคำถามที่ยังค้างอยู่อย่างน้อยหนึ่งข้อเพื่อนำไปใช้ในขั้น Plan แล้ว'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
