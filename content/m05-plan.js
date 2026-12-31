/* M5 Plan: produce, read, decide on, and approve a saved plan for Contoso Workshop Assistant without editing any source file. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var app = HVE.spec.assistant;
  var T = HVE.text;
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'plan',
    group: 'core',
    title: { en: 'Plan', vi: 'Lập kế hoạch', ko: '계획 세우기', th: 'วางแผน' },
    summary: {
      en: 'Produce a saved plan for Contoso Workshop Assistant, read it, answer a decision, and approve it without editing any source file.',
      vi: 'Lập và lưu kế hoạch cho Contoso Workshop Assistant. Đọc kế hoạch, đưa ra quyết định cho một vấn đề cần làm rõ rồi phê duyệt kế hoạch mà không sửa tệp mã nguồn nào.',
      ko: 'Contoso Workshop Assistant 계획을 작성해 저장하세요. 계획을 읽고 한 가지 사안을 직접 결정한 뒤, 소스 파일은 수정하지 않은 채 계획만 승인하세요.',
      th: 'สร้างและบันทึกแผนสำหรับ Contoso Workshop Assistant อ่านแผน ตัดสินใจหนึ่งเรื่อง แล้วอนุมัติแผนโดยไม่แก้ไขไฟล์ซอร์สโค้ด'
    },
    goal: T(
      'Read the assistant plan, answer a decision and approve the tasks before coding.',
      'Đọc kế hoạch xây dựng trợ lý, quyết định cách xử lý một vấn đề và phê duyệt các đầu việc trước khi viết mã.',
      '코드를 작성하기 전에 도우미 앱의 계획을 읽고 한 가지 사안을 직접 결정한 뒤 작업을 승인하세요.',
      'อ่านแผนสร้างแอปผู้ช่วย ตัดสินใจหนึ่งเรื่อง แล้วอนุมัติรายการงานก่อนเริ่มเขียนโค้ด'
    ),
    produces: [
      T('A plan file in .copilot-tracking/plans/<date>/', 'Một tệp kế hoạch trong .copilot-tracking/plans/<date>/', '.copilot-tracking/plans/<date>/에 저장된 계획 파일', 'ไฟล์แผนใน .copilot-tracking/plans/<date>/'),
      T('One planning decision answered and approved in your words', 'Một lựa chọn trong kế hoạch mà bạn đã nêu rõ và xác nhận bằng lời của mình', '직접 선택하고 자신의 말로 승인한 계획상의 결정 한 가지', 'ข้อสรุปหนึ่งเรื่องในแผนที่คุณเลือกและยืนยันด้วยคำพูดของตัวเอง')
    ],
    needs: [
      T('Module 4 done, or at least a Challenge file', 'Đã xong module 4, hoặc ít nhất có một tệp Challenge', '모듈 4를 완료했거나 최소한 Challenge 파일이 있음', 'จบโมดูล 4 แล้ว หรืออย่างน้อยมีไฟล์ Challenge'),
      T('The contoso-assistant folder open in a new chat', 'Thư mục contoso-assistant mở trong một cuộc chat mới', '새 채팅에서 contoso-assistant 폴더가 열려 있음', 'เปิดโฟลเดอร์ contoso-assistant ในแชตใหม่แล้ว')
    ],
    done: [
      T('The plan file exists and you found its tasks', 'Bạn đã tìm thấy các đầu việc trong tệp kế hoạch đã lưu', '계획 파일이 있고 그 안에서 작업을 찾음', 'มีไฟล์แผนและพบรายการงานในไฟล์แล้ว'),
      T('No index.html, styles.css or app.js exists yet', 'Chưa có index.html, styles.css hay app.js nào', '아직 index.html, styles.css, app.js가 없음', 'ยังไม่มี index.html, styles.css หรือ app.js')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        {
          en: 'A saved plan is a contract you can read before any code exists. Changing course now costs a sentence; changing it after Implement costs a rewrite.',
          vi: 'Hãy coi kế hoạch đã lưu là bản thỏa thuận bạn có thể đọc trước khi viết dòng mã đầu tiên. Bây giờ chỉ cần sửa một câu là có thể đổi hướng. Sau giai đoạn Implement, bạn có thể phải viết lại mã.',
          ko: '저장한 계획은 코드를 쓰기 전에 읽어 볼 수 있는 약속입니다. 지금은 문장 하나로 방향을 바꿀 수 있지만 Implement가 끝난 뒤에는 코드를 다시 써야 합니다.',
          th: 'แผนที่บันทึกไว้เป็นข้อตกลงที่คุณอ่านได้ก่อนมีโค้ด ตอนนี้เปลี่ยนทิศทางได้ด้วยประโยคเดียว แต่หลังขั้น Implement จะต้องเขียนโค้ดใหม่'
        },
        {
          en: 'Walk the structure once: Executive Summary, Phase Checklist with the change map, `Pxx` phases, then `Pxx-Txx` tasks with Goals, Requirements, Details, References, and Dependencies. Stable IDs let later phases point back to one task.',
          vi: 'Giới thiệu lần lượt cấu trúc kế hoạch: Executive Summary, Phase Checklist kèm sơ đồ thay đổi, các giai đoạn `Pxx`, rồi đến các đầu việc `Pxx-Txx` với các mục Goals, Requirements, Details, References và Dependencies. Nhờ ID cố định, các giai đoạn sau có thể tham chiếu chính xác từng đầu việc.',
          ko: '구조를 한 번 짚어 주세요. Executive Summary, 변경 사항을 도식화한 그림이 있는 Phase Checklist, `Pxx` 단계, 그리고 Goals, Requirements, Details, References, Dependencies가 있는 `Pxx-Txx` 작업 순입니다. 고정 ID가 있어 이후 단계에서 특정 작업을 다시 가리킬 수 있습니다.',
          th: 'พาดูโครงสร้างหนึ่งรอบ เริ่มจาก Executive Summary ตามด้วย Phase Checklist ที่มีแผนผังการเปลี่ยนแปลง ขั้น `Pxx` และงาน `Pxx-Txx` ที่มี Goals, Requirements, Details, References และ Dependencies แต่ละงานมีรหัสคงที่จึงอ้างถึงงานนั้นในขั้นตอนถัดไปได้'
        },
        {
          en: 'Planning Decisions (`D1`, `D2`) are where a human choice belongs. Approval is a human act in the learner\'s own words, and "Stop before editing source files" keeps the phases separate.',
          vi: 'Trong phần Planning Decisions (`D1`, `D2`), học viên phải tự chọn phương án. Họ cũng phải tự phê duyệt kế hoạch bằng lời của mình. Câu “Dừng lại trước khi sửa tệp mã nguồn” giúp tách biệt hai giai đoạn lập kế hoạch và triển khai.',
          ko: 'Planning Decisions(`D1`, `D2`)는 사람이 선택할 부분입니다. 승인은 학습자가 직접 자신의 말로 해야 합니다. “소스 파일을 수정하기 전에 멈추세요”라고 하면 단계가 섞이지 않습니다.',
          th: 'Planning Decisions (`D1`, `D2`) เป็นส่วนที่คนต้องเลือกเอง ผู้เรียนต้องอนุมัติด้วยคำพูดของตัวเอง และข้อความ “หยุดก่อนแก้ไขไฟล์ซอร์สโค้ด” ช่วยแยกขั้นตอนออกจากกัน'
        },
        {
          en: 'Critique is an optional second opinion. `PC-xxx` findings are advice about the plan, not orders. Later, `RV-xxx` findings do the same job for code.',
          vi: 'Nếu muốn có thêm góc nhìn, bạn có thể dùng Critique. Các phát hiện `PC-xxx` là góp ý về kế hoạch, không phải mệnh lệnh. Về sau, các phát hiện `RV-xxx` cũng có vai trò tương tự đối với mã nguồn.',
          ko: 'Critique는 필요할 때 다른 의견을 듣는 단계입니다. `PC-xxx` 지적 사항은 계획에 대한 조언이지 지시가 아닙니다. 나중에 `RV-xxx` 지적 사항이 코드에 대해 같은 역할을 합니다.',
          th: 'Critique เป็นขั้นเสริมสำหรับขอความเห็นอีกมุม ข้อค้นพบ `PC-xxx` เป็นคำแนะนำเกี่ยวกับแผน ไม่ใช่คำสั่ง ในภายหลังข้อค้นพบ `RV-xxx` จะทำหน้าที่เดียวกันกับโค้ด'
        },
        {
          en: 'This module does not use the RPI Workflow canvas. A single `phase=plan` run does not create an RPI session, so learners read the plan and decisions in the file and the chat. They connect the canvas to their own session in M8.',
          vi: 'Module này không dùng canvas RPI Workflow. Chạy riêng `phase=plan` không tạo phiên RPI, nên học viên sẽ đọc kế hoạch và các quyết định trong tệp và trong chat. Đến M8, họ mới kết nối canvas với phiên của mình.',
          ko: '이 모듈에서는 RPI Workflow 캔버스를 사용하지 않습니다. `phase=plan`만 실행하면 RPI 세션이 생성되지 않으므로 학습자는 파일과 채팅에서 계획과 결정 사항을 읽습니다. M8에서 자신의 세션에 캔버스를 연결합니다.',
          th: 'โมดูลนี้ไม่ใช้แคนวาส RPI Workflow การรัน `phase=plan` เพียงขั้นเดียวไม่สร้างเซสชัน RPI ผู้เรียนจึงอ่านแผนและข้อสรุปในไฟล์กับแชต แล้วค่อยเชื่อมแคนวาสกับเซสชันของตนใน M8'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which planning decision they answered, and what reason they gave.',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Khi lập kế hoạch, bạn đã quyết định vấn đề nào? Bạn đưa ra lý do gì?”',
          ko: '중간 점검: 참가자들에게 계획을 세우면서 무엇을 결정했고 그 이유를 어떻게 설명했는지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่าได้ตัดสินใจเรื่องใดในแผน และให้เหตุผลว่าอย่างไร'
        },
        {
          en: 'Checkpoint: ask the room whether every acceptance checklist item mapped to a task, and which one was hardest to find.',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Bạn có tìm được đầu việc tương ứng với từng mục trong danh sách nghiệm thu không? Mục nào khó đối chiếu nhất?”',
          ko: '중간 점검: 인수 체크리스트의 모든 항목에 대응하는 작업이 있었는지, 어떤 항목의 작업을 찾기가 가장 어려웠는지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่าทุกรายการในเช็กลิสต์ตรวจรับมีงานรองรับหรือไม่ และรายการไหนหางานที่ตรงกันยากที่สุด'
        },
        {
          en: 'Checkpoint: ask the room whether anyone\'s plan listed files beyond `index.html`, `styles.css`, and `app.js`, or started implementing, and what they did about it.',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Có ai thấy kế hoạch liệt kê thêm tệp ngoài `index.html`, `styles.css` và `app.js`, hoặc thấy Copilot bắt đầu triển khai luôn không? Bạn đã xử lý thế nào?”',
          ko: '중간 점검: 참가자들에게 계획에 `index.html`, `styles.css`, `app.js` 외의 파일이 포함되거나 구현이 시작된 경우가 있었는지, 어떻게 대응했는지 물어보세요.',
          th: 'จุดตรวจสอบ: ถามผู้เข้าร่วมว่ามีใครได้แผนที่ระบุไฟล์อื่นนอกจาก `index.html`, `styles.css` และ `app.js` หรือพบว่าระบบเริ่มลงมือสร้างแล้วบ้าง และรับมืออย่างไร'
        }
      ]
    },
    steps: [
      {
        id: 'plan-run-phase-plan',
        title: { en: 'Ask RPI for a plan', vi: 'Nhờ RPI lập kế hoạch', ko: 'RPI에 계획 요청하기', th: 'ขอแผนจาก RPI' },
        summary: {
          en: 'Send the Contoso Workshop Assistant brief and acceptance checklist to `phase=plan`.',
          vi: 'Khi chạy `phase=plan`, hãy gửi cho Copilot bản mô tả và danh sách nghiệm thu của Contoso Workshop Assistant.',
          ko: '`phase=plan`을 실행할 때 Contoso Workshop Assistant 개요와 인수 체크리스트를 함께 보내세요.',
          th: 'เมื่อรัน `phase=plan` ให้ส่งคำอธิบายย่อของ Contoso Workshop Assistant พร้อมเช็กลิสต์ตรวจรับให้ Copilot'
        },
        why: {
          en: 'A saved plan lets you check the scope before any code is written.',
          vi: 'Kế hoạch được lưu lại giúp bạn kiểm tra phạm vi trước khi có bất kỳ dòng code nào.',
          ko: '계획을 저장하면 코드를 쓰기 전에 작업 범위를 확인할 수 있습니다.',
          th: 'แผนที่บันทึกไว้ช่วยให้ตรวจสอบขอบเขตงานได้ก่อนเริ่มเขียนโค้ด'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: `phase=plan` saved a plan under `.copilot-tracking/plans/<date>/` without editing source files. The CLI and VS Code clients were not run.',
            'Khi dạy thử trên ứng dụng Copilot, người hướng dẫn đã xác nhận `phase=plan` lưu kế hoạch trong `.copilot-tracking/plans/<date>/` mà không sửa tệp mã nguồn. Chưa chạy thử CLI và VS Code.',
            '진행자의 Copilot 앱 시범 실습에서 `phase=plan`이 소스 파일을 수정하지 않고 `.copilot-tracking/plans/<date>/`에 계획을 저장하는 것을 확인했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ในการทดลองสอนด้วยแอป Copilot วิทยากรยืนยันว่า `phase=plan` บันทึกแผนใน `.copilot-tracking/plans/<date>/` โดยไม่แก้ไขไฟล์ซอร์สโค้ด ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your client and start a new chat.',
                vi: 'Mở thư mục `contoso-assistant` trong client của bạn và bắt đầu một cuộc chat mới.',
                ko: '클라이언트에서 `contoso-assistant` 폴더를 열고 새 채팅을 시작하세요.',
                th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์แล้วเริ่มแชตใหม่'
              },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.', ko: '아래 프롬프트를 붙여넣고 보내세요.', th: 'วางพรอมต์ด้านล่างแล้วส่ง' },
              {
                en: 'If Copilot asks a clarifying question, answer it in your own words.',
                vi: 'Nếu Copilot hỏi thêm để làm rõ, hãy trả lời bằng lời của bạn.',
                ko: 'Copilot이 불분명한 부분을 물어보면 자신의 말로 답하세요.',
                th: 'หาก Copilot ถามเพื่อขอความชัดเจน ให้ตอบด้วยคำพูดของคุณเอง'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Plan prompt', vi: 'Prompt lập kế hoạch', ko: 'Plan 프롬프트', th: 'พรอมต์ Plan' },
            text: {
              en: '{{skill:rpi}} phase=plan ' + app.brief.en +
                '\n\nIf my earlier Challenge or Research phases left notes in the .copilot-tracking/ folder, use them.' +
                '\n\nAcceptance checklist:\n' + app.acceptance.en +
                '\n\nSave the full source pack and checklist in the plan for the next chat. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan ' + app.brief.vi +
                '\n\nNếu thư mục .copilot-tracking/ có ghi chú từ các giai đoạn Challenge hoặc Research trước đó, hãy sử dụng những ghi chú đó.' +
                '\n\nDanh sách nghiệm thu:\n' + app.acceptance.vi +
                '\n\nLưu đầy đủ bộ tài liệu nguồn và danh sách nghiệm thu vào kế hoạch để dùng trong cuộc chat tiếp theo. Dừng lại trước khi sửa tệp mã nguồn.',
              ko: '{{skill:rpi}} phase=plan ' + app.brief.ko + '\n\n이전 Challenge 또는 Research 단계에서 .copilot-tracking/ 폴더에 남긴 메모가 있으면 활용하세요.\n\n인수 체크리스트:\n' + app.acceptance.ko + '\n\n다음 채팅에서 쓸 수 있도록 원본 자료 모음과 체크리스트 전체를 계획에 저장하세요. 소스 파일을 수정하기 전에 멈추세요.',
              th: '{{skill:rpi}} phase=plan ' + app.brief.th + '\n\nหากขั้น Challenge หรือ Research ก่อนหน้านี้มีโน้ตในโฟลเดอร์ .copilot-tracking/ ให้ใช้โน้ตเหล่านั้นด้วย\n\nเช็กลิสต์ตรวจรับ:\n' + app.acceptance.th + '\n\nบันทึกชุดเอกสารต้นทางและเช็กลิสต์ทั้งหมดไว้ในแผนสำหรับแชตถัดไป หยุดก่อนแก้ไขไฟล์ซอร์สโค้ด'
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
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and start your request at `phase=plan`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` trong bộ chọn skill rồi nhập yêu cầu bắt đầu bằng `phase=plan`.',
                    ko: 'Copilot App에서는 스킬 선택기에서 `rpi` 스킬을 선택하고 `phase=plan`부터 요청을 입력해도 됩니다.',
                    th: 'ใน Copilot App คุณเลือกสกิล `rpi` จากตัวเลือกสกิลแล้วเริ่มพิมพ์คำขอที่ `phase=plan` ได้เช่นกัน'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to run a command or edit a file, read the request first, then allow it only if it makes sense. If it asks whether to start implementing, say no: that comes in [Implement](#implement).',
              vi: 'Nếu Copilot xin phép chạy lệnh hoặc sửa tệp, hãy đọc kỹ yêu cầu và chỉ phê duyệt khi thấy hợp lý. Nếu Copilot hỏi có bắt đầu triển khai ngay không, hãy trả lời “Không”. Bạn sẽ làm việc đó ở [Implement](#implement).',
              ko: 'Copilot이 명령 실행이나 파일 편집을 요청하면 먼저 내용을 읽고 타당한 경우에만 허용하세요. 구현을 시작할지 물으면 거절하세요. 구현은 [Implement](#implement)에서 진행합니다.',
              th: 'หาก Copilot ขอรันคำสั่งหรือแก้ไขไฟล์ ให้อ่านคำขอก่อนและอนุญาตเฉพาะเมื่อเห็นว่าเหมาะสม หากถามว่าจะเริ่มลงมือสร้างเลยไหม ให้ปฏิเสธ เพราะจะทำในขั้น [Implement](#implement)'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot writes a plan under `.copilot-tracking/plans/<date>/` (a file named like `<slug>-plan.md`) and stops. If your file name or wording differs, that is fine: HVE Core changes quickly.',
              vi: 'Copilot ghi một kế hoạch vào `.copilot-tracking/plans/<date>/` (một tệp có tên dạng `<slug>-plan.md`) rồi dừng lại. Nếu tên tệp hoặc cách diễn đạt khác đi cũng không sao: HVE Core thay đổi rất nhanh.',
              ko: 'Copilot은 `.copilot-tracking/plans/<date>/`에 `<slug>-plan.md`와 같은 이름의 계획 파일을 작성하고 멈춥니다. HVE Core는 빠르게 바뀌므로 파일 이름이나 표현이 달라도 괜찮습니다.',
              th: 'Copilot เขียนแผนใน `.copilot-tracking/plans/<date>/` โดยใช้ชื่อไฟล์ลักษณะเดียวกับ `<slug>-plan.md` แล้วหยุด หากชื่อไฟล์หรือถ้อยคำต่างออกไปก็ไม่เป็นไร เพราะ HVE Core เปลี่ยนแปลงเร็ว'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-plan-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the plan prompt from my `contoso-assistant` folder.',
              vi: 'Tôi đã gửi prompt lập kế hoạch từ thư mục `contoso-assistant` của mình.',
              ko: '`contoso-assistant` 폴더에서 계획 프롬프트를 보냈습니다.',
              th: 'ฉันส่งพรอมต์วางแผนจากโฟลเดอร์ `contoso-assistant` แล้ว'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-plan-file',
            kind: 'verify',
            label: {
              en: 'A plan file exists under `.copilot-tracking/plans/<date>/`.',
              vi: 'Có một tệp kế hoạch trong `.copilot-tracking/plans/<date>/`.',
              ko: '`.copilot-tracking/plans/<date>/` 아래에 계획 파일이 있습니다.',
              th: 'มีไฟล์แผนใน `.copilot-tracking/plans/<date>/`'
            }
          }
        ]
      },
      {
        id: 'plan-read-summary',
        title: { en: 'Read the summary and phase checklist', vi: 'Đọc phần tóm tắt và danh sách kiểm tra theo giai đoạn', ko: '요약과 단계별 체크리스트 읽기', th: 'อ่านบทสรุปและเช็กลิสต์รายขั้น' },
        summary: {
          en: 'Read the top of the plan and check that it matches your idea.',
          vi: 'Đọc phần đầu của kế hoạch và kiểm tra xem nó có khớp với ý tưởng của bạn không.',
          ko: '계획 앞부분을 읽고 자신의 아이디어와 일치하는지 확인하세요.',
          th: 'อ่านส่วนต้นของแผนแล้วตรวจว่าตรงกับแนวคิดของคุณหรือไม่'
        },
        why: {
          en: 'Reading the plan is the review that matters most, because no code exists yet.',
          vi: 'Đây là lúc quan trọng nhất để review kế hoạch vì bạn vẫn chưa viết dòng mã nào.',
          ko: '아직 코드를 작성하지 않은 지금이 계획을 꼼꼼히 검토해야 할 가장 중요한 시점입니다.',
          th: 'การอ่านแผนตอนนี้เป็นการทบทวนที่สำคัญที่สุด เพราะยังไม่มีการเขียนโค้ด'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated against a plan file saved in the facilitator pilot in the Copilot app, and the RPI skill guide. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn skill RPI và tệp kế hoạch người hướng dẫn lưu trong ứng dụng Copilot khi dạy thử. Chưa chạy thử CLI và VS Code.',
            '진행자의 Copilot 앱 시범 실습에서 저장한 계획 파일 및 RPI 스킬 가이드와 대조해 검증했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจเทียบกับไฟล์แผนที่วิทยากรบันทึกระหว่างทดลองสอนในแอป Copilot และคู่มือสกิล RPI แล้ว ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open the plan file under `.copilot-tracking/plans/<date>/` in your editor. Its name ends in `-plan.md`.',
                vi: 'Mở tệp kế hoạch trong `.copilot-tracking/plans/<date>/` bằng trình soạn thảo. Tên tệp kết thúc bằng `-plan.md`.',
                ko: '편집기에서 `.copilot-tracking/plans/<date>/` 아래의 계획 파일을 여세요. 이름이 `-plan.md`로 끝납니다.',
                th: 'ใช้ตัวแก้ไขเปิดไฟล์แผนใน `.copilot-tracking/plans/<date>/` ชื่อไฟล์ลงท้ายด้วย `-plan.md`'
              },
              {
                en: 'Read the **Executive Summary**: **Bottom line**, **Why this matters**, **Planning result**, and **Confidence and uncertainty**. Does the bottom line describe Contoso Workshop Assistant the way you described it?',
                vi: 'Đọc phần **Executive Summary**: **Bottom line**, **Why this matters**, **Planning result** và **Confidence and uncertainty**. Nội dung mục Bottom line có khớp với mô tả của bạn về Contoso Workshop Assistant không?',
                ko: '**Executive Summary**의 **Bottom line**, **Why this matters**, **Planning result**, **Confidence and uncertainty**를 읽으세요. 핵심 요약이 여러분이 설명한 Contoso Workshop Assistant와 일치하나요?',
                th: 'อ่าน **Executive Summary** ในหัวข้อ **Bottom line**, **Why this matters**, **Planning result** และ **Confidence and uncertainty** ใจความสำคัญอธิบาย Contoso Workshop Assistant ตรงกับที่คุณบอกไว้ไหม'
              },
              {
                en: 'Read **What You May Not Know** right below it. It lists the limits the plan wants you to accept before Implement, for example that fixed rules cannot understand every way of asking.',
                vi: 'Đọc mục **What You May Not Know** ngay bên dưới. Đây là những giới hạn bạn cần cân nhắc và chấp nhận trước khi bước vào Implement. Ví dụ, các quy tắc cố định không thể nhận diện mọi cách đặt câu hỏi.',
                ko: '바로 아래의 **What You May Not Know**를 읽으세요. 이 항목에는 Implement 전에 받아들여야 할 제약이 나옵니다. 예를 들어 고정된 규칙만으로는 질문을 표현하는 모든 방식을 인식할 수 없습니다.',
                th: 'อ่าน **What You May Not Know** ที่อยู่ถัดลงมา ส่วนนี้ระบุข้อจำกัดที่แผนขอให้คุณยอมรับก่อนเข้าสู่ Implement เช่น กฎตายตัวไม่สามารถเข้าใจคำถามได้ทุกรูปแบบ'
              },
              {
                en: 'Find the **Phase Checklist** and count the phases (`P01`, `P02`, and so on). A small prototype can have just one phase, `P01`, split into tasks such as `P01-T01`.',
                vi: 'Tìm mục **Phase Checklist** và đếm số giai đoạn (`P01`, `P02`, v.v.). Một prototype nhỏ có thể chỉ cần một giai đoạn `P01`, chia thành các đầu việc như `P01-T01`.',
                ko: '**Phase Checklist**를 찾아 단계 수를 세어 보세요(`P01`, `P02` 등). 작은 프로토타입이라면 `P01` 한 단계만 있고 그 안에 `P01-T01` 같은 작업이 나뉘어 있을 수 있습니다.',
                th: 'หา **Phase Checklist** แล้วนับจำนวนขั้น (`P01`, `P02` เป็นต้น) ต้นแบบขนาดเล็กอาจมีแค่ขั้น `P01` ขั้นเดียวที่แบ่งเป็นงานย่อย เช่น `P01-T01`'
              },
              {
                en: 'Find the change map at the top of the Phase Checklist, under **After**. It is a Mermaid diagram with one box per file. A dashed border means a new file, and the tag such as `P01` names the phase that makes the change. If your viewer does not render Mermaid, read the file names in the phase tasks instead.',
                vi: 'Ở đầu Phase Checklist, tìm sơ đồ thay đổi bên dưới **After**. Đây là sơ đồ Mermaid, mỗi ô đại diện cho một tệp. Viền nét đứt biểu thị tệp mới, còn nhãn như `P01` cho biết thay đổi diễn ra ở giai đoạn nào. Nếu trình xem không hiển thị được sơ đồ Mermaid, hãy xem tên tệp trong phần mô tả các đầu việc của từng giai đoạn.',
                ko: 'Phase Checklist 상단의 **After** 아래에서 변경 다이어그램을 찾으세요. 파일마다 상자가 하나씩 있는 Mermaid 다이어그램입니다. 점선 테두리는 새 파일을 뜻하며 `P01` 같은 태그는 변경이 이뤄지는 단계를 나타냅니다. 뷰어가 Mermaid를 표시하지 못하면 각 단계의 작업에서 파일 이름을 확인하세요.',
                th: 'หาแผนผังการเปลี่ยนแปลงที่ด้านบนของ Phase Checklist ใต้ **After** เป็นแผนภาพ Mermaid ที่มีกล่องหนึ่งกล่องต่อไฟล์ ขอบเส้นประหมายถึงไฟล์ใหม่ ส่วนป้ายอย่าง `P01` ระบุขั้นที่ทำการเปลี่ยนแปลง หากโปรแกรมดูไฟล์ไม่แสดง Mermaid ให้อ่านชื่อไฟล์ในงานของแต่ละขั้นแทน'
              }
            ]
          },
          {
            type: 'expect',
            scene: 'plan-excerpt',
            text: {
              en: 'You see a four-line Executive Summary, a What You May Not Know section, and a Phase Checklist that opens with the change map. In the practice run, the plan had one phase, `P01`, with three tasks and three new files. Your plan can have more phases, and section names can differ a little between HVE Core versions.',
              vi: 'Bạn sẽ thấy phần Executive Summary gồm bốn dòng, mục What You May Not Know và phần Phase Checklist mở đầu bằng sơ đồ thay đổi. Trong lần thực hành thử, kế hoạch chỉ có một giai đoạn `P01` với ba đầu việc và ba tệp mới. Kế hoạch của bạn có thể có nhiều giai đoạn hơn. Tên các mục cũng có thể khác đôi chút tùy phiên bản HVE Core.',
              ko: '네 줄로 된 Executive Summary, What You May Not Know 섹션, 변경 다이어그램으로 시작하는 Phase Checklist가 보입니다. 실습에서는 계획에 `P01` 한 단계와 작업 3개, 새 파일 3개가 있었습니다. 여러분의 계획에는 단계가 더 많을 수 있으며 HVE Core 버전에 따라 섹션 이름이 조금씩 다를 수 있습니다.',
              th: 'คุณจะเห็น Executive Summary สี่บรรทัด ส่วน What You May Not Know และ Phase Checklist ที่ขึ้นต้นด้วยแผนผังการเปลี่ยนแปลง ในการทดลองทำแล็บ แผนมีขั้น `P01` ขั้นเดียว มี 3 งานและไฟล์ใหม่ 3 ไฟล์ แผนของคุณอาจมีขั้นตอนมากกว่านี้ และชื่อหัวข้ออาจต่างกันเล็กน้อยตามเวอร์ชันของ HVE Core'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Look for the three files of the app: `index.html`, `styles.css`, and `app.js`. If the change map shows other files, note them for the next steps.',
              vi: 'Hãy tìm ba tệp của ứng dụng: `index.html`, `styles.css` và `app.js`. Nếu sơ đồ thay đổi còn liệt kê tệp khác, hãy ghi chú lại để dùng ở các bước sau.',
              ko: '앱 파일 세 개(`index.html`, `styles.css`, `app.js`)를 찾으세요. 변경 다이어그램에 다른 파일도 보이면 다음 단계를 위해 적어 두세요.',
              th: 'หาไฟล์ทั้งสามของแอป ได้แก่ `index.html`, `styles.css` และ `app.js` หากแผนผังการเปลี่ยนแปลงมีไฟล์อื่น ให้จดไว้สำหรับขั้นตอนต่อไป'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'Your first full workflow (HVE Core docs)', vi: 'Lần đầu chạy workflow đầy đủ (tài liệu HVE Core)', ko: '첫 전체 워크플로(HVE Core 문서)', th: 'เวิร์กโฟลว์แบบครบทุกขั้นครั้งแรก (เอกสาร HVE Core)' }, url: U('urlFirstWorkflow') }]
          },
          {
            type: 'check',
            id: 'plan-read-summary-found',
            kind: 'verify',
            label: {
              en: 'I found the Executive Summary and the Phase Checklist in my plan.',
              vi: 'Tôi đã tìm thấy Executive Summary và Phase Checklist trong kế hoạch của mình.',
              ko: '계획에서 Executive Summary와 Phase Checklist를 찾았습니다.',
              th: 'ฉันพบ Executive Summary และ Phase Checklist ในแผนแล้ว'
            }
          },
          {
            type: 'check',
            id: 'plan-read-summary-files',
            kind: 'requirement',
            label: {
              en: 'I looked at the change map, or the file names in the tasks, and can say which files the plan will create.',
              vi: 'Tôi đã xem sơ đồ thay đổi hoặc tên tệp trong từng đầu việc và có thể nêu tên các tệp sẽ được tạo theo kế hoạch.',
              ko: '변경 다이어그램나 작업에 적힌 파일 이름을 확인해 계획대로라면 어떤 파일이 생성될지 설명할 수 있습니다.',
              th: 'ฉันดูแผนผังการเปลี่ยนแปลงหรือชื่อไฟล์ในงานแล้ว และบอกได้ว่าแผนจะสร้างไฟล์ใดบ้าง'
            }
          }
        ]
      },
      {
        id: 'plan-read-tasks',
        title: { en: 'Follow the Pxx and Pxx-Txx markers', vi: 'Theo dõi các mã Pxx và Pxx-Txx', ko: 'Pxx와 Pxx-Txx 표식 따라가기', th: 'ตามดูรหัส Pxx และ Pxx-Txx' },
        summary: {
          en: 'Open one task and match the acceptance checklist to the plan.',
          vi: 'Mở một đầu việc và đối chiếu danh sách nghiệm thu với kế hoạch.',
          ko: '작업 하나를 열고 인수 체크리스트를 계획과 대조하세요.',
          th: 'เปิดงานหนึ่งรายการแล้วเทียบเช็กลิสต์ตรวจรับกับแผน'
        },
        why: {
          en: 'Stable IDs let you point at one piece of the plan, and later phases can refer back to them.',
          vi: 'Nhờ ID cố định, bạn có thể chỉ rõ một phần cụ thể của kế hoạch và tham chiếu lại phần đó ở các giai đoạn sau.',
          ko: '고정 ID로 계획의 특정 부분을 가리킬 수 있고 이후 단계에서도 같은 ID를 참조할 수 있습니다.',
          th: 'แต่ละส่วนของแผนมีรหัสคงที่ คุณจึงระบุส่วนที่ต้องการและใช้รหัสเดิมอ้างถึงส่วนนั้นในขั้นตอนถัดไปได้'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated against a plan file saved in the facilitator pilot in the Copilot app, and the RPI skill guide. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn skill RPI và tệp kế hoạch người hướng dẫn lưu trong ứng dụng Copilot khi dạy thử. Chưa chạy thử CLI và VS Code.',
            '진행자의 Copilot 앱 시범 실습에서 저장한 계획 파일 및 RPI 스킬 가이드와 대조해 검증했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจเทียบกับไฟล์แผนที่วิทยากรบันทึกระหว่างทดลองสอนในแอป Copilot และคู่มือสกิล RPI แล้ว ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Tasks are not separate files. Stay in the plan file you opened in the previous step, `.copilot-tracking/plans/<date>/<name>-plan.md`. Each phase is a heading such as `### [ ] P01: ...` under **Phase Checklist**, and each task is a heading below it such as `#### [ ] P01-T01: ...`. A task lists its Goals, Requirements, Details, References, and Dependencies.',
              vi: 'Mỗi đầu việc không nằm trong một tệp riêng. Hãy tiếp tục đọc tệp kế hoạch bạn đã mở ở bước trước: `.copilot-tracking/plans/<date>/<tên>-plan.md`. Trong **Phase Checklist**, mỗi giai đoạn có tiêu đề dạng `### [ ] P01: ...`. Bên dưới là các đầu việc có tiêu đề dạng `#### [ ] P01-T01: ...`. Mỗi đầu việc đều có các mục Goals, Requirements, Details, References và Dependencies.',
              ko: '작업은 별도 파일이 아닙니다. 이전 단계에서 연 계획 파일 `.copilot-tracking/plans/<date>/<name>-plan.md`에서 계속 진행하세요. **Phase Checklist** 아래에 각 단계가 `### [ ] P01: ...` 같은 제목으로, 그 아래에 각 작업이 `#### [ ] P01-T01: ...` 같은 제목으로 표시됩니다. 각 작업에는 Goals, Requirements, Details, References, Dependencies가 나열됩니다.',
              th: 'งานไม่ได้แยกเป็นไฟล์ ให้ใช้ไฟล์แผน `.copilot-tracking/plans/<date>/<name>-plan.md` ที่เปิดในขั้นตอนก่อนต่อไป ใต้ **Phase Checklist** แต่ละขั้นมีหัวข้ออย่าง `### [ ] P01: ...` และแต่ละงานเป็นหัวข้อย่อยอย่าง `#### [ ] P01-T01: ...` ในงานจะระบุ Goals, Requirements, Details, References และ Dependencies'
            }
          },
          {
            type: 'table',
            head: [{ en: 'Marker', vi: 'Mã', ko: '표식', th: 'รหัส' }, { en: 'Meaning', vi: 'Ý nghĩa', ko: '의미', th: 'ความหมาย' }],
            rows: [
              [
                { en: '`Pxx`', vi: '`Pxx`', ko: '`Pxx`', th: '`Pxx`' },
                { en: 'A phase: a group of related work with its own goal.', vi: 'Một giai đoạn gồm các đầu việc liên quan và có mục tiêu riêng.', ko: '단계: 고유한 목표를 가진 관련 작업의 묶음입니다.', th: 'ขั้น: กลุ่มงานที่เกี่ยวข้องกันและมีเป้าหมายของตัวเอง' }
              ],
              [
                { en: '`Pxx-Txx`', vi: '`Pxx-Txx`', ko: '`Pxx-Txx`', th: '`Pxx-Txx`' },
                { en: 'A task inside a phase.', vi: 'Một đầu việc trong một giai đoạn.', ko: '단계에 속한 작업입니다.', th: 'งานย่อยในขั้นหนึ่ง' }
              ],
              [
                { en: '`FR-001`, `NFR-001`', vi: '`FR-001`, `NFR-001`', ko: '`FR-001`, `NFR-001`', th: '`FR-001`, `NFR-001`' },
                {
                  en: 'A functional or non-functional requirement. A task names the ones it covers under **Requirements**, and the full list is in the **Functional Requirements** and **Non-Functional Requirements** sections further down.',
                  vi: 'Một yêu cầu chức năng hoặc phi chức năng. Mục **Requirements** của từng đầu việc liệt kê ID của các yêu cầu mà đầu việc đó đáp ứng. Danh sách đầy đủ nằm trong hai mục **Functional Requirements** và **Non-Functional Requirements** ở phía dưới.',
                  ko: '기능 또는 비기능 요구 사항입니다. 각 작업의 **Requirements**에는 해당 작업에서 다루는 요구 사항이 적혀 있고, 전체 목록은 더 아래의 **Functional Requirements**와 **Non-Functional Requirements** 섹션에 있습니다.',
                  th: 'ข้อกำหนดเชิงหน้าที่หรือข้อกำหนดที่ไม่ใช่เชิงหน้าที่ แต่ละงานระบุข้อกำหนดที่รองรับไว้ใน **Requirements** ส่วนรายการทั้งหมดอยู่ใน **Functional Requirements** และ **Non-Functional Requirements** ถัดลงไป'
                }
              ],
              [
                { en: '`D1`, `D2`', vi: '`D1`, `D2`', ko: '`D1`, `D2`', th: '`D1`, `D2`' },
                {
                  en: 'A planning decision, listed in the **Planning Decisions and Feedback** table with a status such as Confirmed, Proposed, or Deferred. The numbers can skip. You look at the decisions in the next step.',
                  vi: 'Một quyết định trong quá trình lập kế hoạch, được ghi trong bảng **Planning Decisions and Feedback** với trạng thái như Confirmed, Proposed hoặc Deferred. Các số thứ tự không nhất thiết phải liên tiếp. Bạn sẽ xem những quyết định này ở bước tiếp theo.',
                  ko: '계획 관련 결정 사항입니다. **Planning Decisions and Feedback** 표에 Confirmed, Proposed, Deferred 등의 상태와 함께 표시됩니다. 번호가 연속되지 않을 수도 있습니다. 다음 단계에서 결정 사항을 살펴봅니다.',
                  th: 'ประเด็นที่ต้องตัดสินใจในแผน อยู่ในตาราง **Planning Decisions and Feedback** พร้อมสถานะ เช่น Confirmed, Proposed หรือ Deferred เลขอาจไม่เรียงต่อกัน คุณจะดูประเด็นเหล่านี้ในขั้นตอนถัดไป'
                }
              ]
            ]
          },
          {
            type: 'steps',
            items: [
              {
                en: 'In the plan file, scroll to **Phase Checklist** and find the first task heading, `P01-T01`. In VS Code you can also press `Ctrl+Shift+O` (`Cmd+Shift+O` on macOS) to jump to it.',
                vi: 'Trong tệp kế hoạch, cuộn đến **Phase Checklist** và tìm tiêu đề của đầu việc đầu tiên, `P01-T01`. Trong VS Code bạn cũng có thể nhấn `Ctrl+Shift+O` (`Cmd+Shift+O` trên macOS) để chuyển thẳng đến tiêu đề này.',
                ko: '계획 파일에서 **Phase Checklist**로 스크롤해 첫 번째 작업 제목인 `P01-T01`을 찾으세요. VS Code에서는 `Ctrl+Shift+O`(macOS에서는 `Cmd+Shift+O`)를 눌러 바로 이동할 수도 있습니다.',
                th: 'ในไฟล์แผน เลื่อนไปที่ **Phase Checklist** แล้วหาหัวข้องานแรก `P01-T01` ใน VS Code คุณกด `Ctrl+Shift+O` (`Cmd+Shift+O` บน macOS) เพื่อข้ามไปยังหัวข้อนี้ได้ด้วย'
              },
              { en: 'Read its Goals, Requirements, and Details.', vi: 'Đọc các mục Goals, Requirements và Details của đầu việc đó.', ko: '해당 작업의 Goals, Requirements, Details를 읽으세요.', th: 'อ่าน Goals, Requirements และ Details ของงานนั้น' },
              {
                en: 'Scroll to **Acceptance Criteria** in the same file. It repeats the acceptance checklist from your prompt. Pick two items and find the task that covers each one.',
                vi: 'Cuộn đến mục **Acceptance Criteria** trong cùng tệp. Mục này nhắc lại danh sách nghiệm thu trong prompt của bạn. Chọn hai mục rồi tìm đầu việc tương ứng với từng mục.',
                ko: '같은 파일에서 **Acceptance Criteria**로 스크롤하세요. 프롬프트에 넣은 인수 체크리스트가 다시 나옵니다. 두 항목을 골라 각각을 다루는 작업을 찾으세요.',
                th: 'ในไฟล์เดิม เลื่อนไปที่ **Acceptance Criteria** ซึ่งแสดงเช็กลิสต์ตรวจรับจากพรอมต์ของคุณอีกครั้ง เลือกสองรายการแล้วหางานที่รองรับแต่ละรายการ'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'If an acceptance item has no task, the plan has a gap. Note it: you can raise it when you approve, or in a critique.',
              vi: 'Nếu một mục nghiệm thu không có đầu việc tương ứng thì kế hoạch vẫn còn thiếu. Hãy ghi lại điểm này để nêu khi phê duyệt hoặc khi chạy Critique.',
              ko: '인수 항목에 대응하는 작업이 없다면 계획에서 빠진 부분입니다. 적어 두었다가 승인할 때나 Critique를 요청할 때 짚어 보세요.',
              th: 'หากรายการตรวจรับใดไม่มีงานรองรับ แสดงว่าแผนยังขาดส่วนนั้น จดไว้เพื่อยกขึ้นมาพูดตอนอนุมัติหรือในขั้น Critique'
            }
          },
          {
            type: 'check',
            id: 'plan-read-tasks-structure',
            kind: 'verify',
            label: {
              en: 'I can see Goals, Requirements, and Details inside a `Pxx-Txx` task.',
              vi: 'Tôi thấy Goals, Requirements và Details trong một đầu việc `Pxx-Txx`.',
              ko: '`Pxx-Txx` 작업에서 Goals, Requirements, Details를 확인할 수 있습니다.',
              th: 'ฉันเห็น Goals, Requirements และ Details ในงาน `Pxx-Txx`'
            }
          },
          {
            type: 'check',
            id: 'plan-read-tasks-matched',
            kind: 'requirement',
            label: {
              en: 'I matched two acceptance checklist items to tasks in the plan.',
              vi: 'Tôi đã đối chiếu hai mục trong danh sách nghiệm thu với các đầu việc trong kế hoạch.',
              ko: '인수 체크리스트 두 항목을 계획의 작업과 연결했습니다.',
              th: 'ฉันจับคู่รายการตรวจรับสองข้อกับงานในแผนแล้ว'
            }
          }
        ]
      },
      {
        id: 'plan-answer-decision',
        title: { en: 'Answer a planning decision', vi: 'Đưa ra một quyết định khi lập kế hoạch', ko: '계획에서 한 가지 사안 결정하기', th: 'ตัดสินใจหนึ่งเรื่องในแผน' },
        summary: {
          en: 'Pick `D1` or `D2` and answer it in your own words.',
          vi: 'Chọn `D1` hoặc `D2` và trả lời bằng lời của bạn.',
          ko: '`D1`이나 `D2`를 골라 자신의 말로 답하세요.',
          th: 'เลือก `D1` หรือ `D2` แล้วตอบด้วยคำพูดของคุณเอง'
        },
        why: {
          en: 'A planning decision marks a choice that shapes the work, and that choice should be yours, not a default.',
          vi: 'Mỗi quyết định khi lập kế hoạch đều ảnh hưởng đến cách triển khai. Hãy tự chọn phương án thay vì mặc nhiên dùng phương án mặc định.',
          ko: '계획의 결정 사항은 작업 방향을 정하는 선택입니다. 기본값에 맡기지 말고 직접 선택하세요.',
          th: 'สิ่งที่คุณตัดสินใจในแผนจะกำหนดทิศทางของงาน คุณจึงควรเลือกเองแทนที่จะยึดตามตัวเลือกเริ่มต้น'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide. In the Copilot app practice run the plan had no open decisions, so the assumptions fallback in this step was used instead. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn skill RPI. Trong lần thực hành thử trên ứng dụng Copilot, kế hoạch không còn vấn đề nào cần quyết định nên nhóm đã dùng cách dự phòng ở bước này: hỏi Copilot về các giả định. Chưa chạy thử CLI và VS Code.',
            'RPI 스킬 가이드와 대조해 확인했습니다. Copilot 앱 사전 실습에서는 계획에 미결 사항이 없어 대신 이 단계에서 안내하는 대로 Copilot에 어떤 가정을 했는지 물었습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ตรวจเทียบกับคู่มือสกิล RPI แล้ว ในการฝึกด้วยแอป Copilot แผนไม่มีประเด็นค้างตัดสินใจ จึงใช้วิธีสำรองในขั้นนี้คือถามถึงข้อสันนิษฐานแทน ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Find the **Planning Decisions** table in the plan (`D1`, `D2`, and so on).',
                vi: 'Tìm bảng **Planning Decisions** trong kế hoạch (`D1`, `D2`, v.v.).',
                ko: '계획에서 **Planning Decisions** 표(`D1`, `D2` 등)를 찾으세요.',
                th: 'หาตาราง **Planning Decisions** ในแผน (`D1`, `D2` เป็นต้น)'
              },
              {
                en: 'Pick one decision. Read its options and the reason Copilot gives.',
                vi: 'Chọn một vấn đề cần quyết định. Đọc các phương án và lý do Copilot đưa ra.',
                ko: '결정 사항 하나를 골라 선택지와 Copilot이 제시한 이유를 읽으세요.',
                th: 'เลือกหนึ่งประเด็น อ่านตัวเลือกและเหตุผลที่ Copilot ให้ไว้'
              },
              {
                en: 'Reply in the chat with your choice and one reason, in your own words.',
                vi: 'Trong chat, hãy dùng lời của bạn để nêu phương án đã chọn và một lý do.',
                ko: '채팅에서 자신이 선택한 내용과 이유 한 가지를 자신의 말로 답하세요.',
                th: 'ตอบในแชตด้วยคำพูดของคุณเองว่าเลือกอะไร พร้อมเหตุผลหนึ่งข้อ'
              },
              { en: 'Ask Copilot to record your answer in the plan.', vi: 'Nhờ Copilot ghi câu trả lời của bạn vào kế hoạch.', ko: 'Copilot에 답변을 계획에 기록해 달라고 요청하세요.', th: 'ขอให้ Copilot บันทึกคำตอบของคุณไว้ในแผน' }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Name the decision, your choice and one reason. Example: `D1: Match the full question after normalization. One shared keyword like "lab" must not turn a Lab 2 question into a Lab 1 answer.`',
              vi: 'Nêu rõ vấn đề cần quyết định, phương án bạn chọn và một lý do. Ví dụ: `D1: So khớp toàn bộ câu hỏi sau khi chuẩn hóa. Không được trả lời câu hỏi về Lab 2 bằng thông tin của Lab 1 chỉ vì hai câu hỏi có chung một từ khóa như "lab".`',
              ko: '결정 사항, 선택한 내용, 이유 한 가지를 적으세요. 예: `D1: 정규화한 뒤 질문 전체를 비교합니다. "lab" 같은 공통 키워드 하나 때문에 Lab 2 질문에 Lab 1 답변이 나오면 안 됩니다.`',
              th: 'ระบุประเด็น ทางเลือกของคุณ และเหตุผลหนึ่งข้อ ตัวอย่าง: `D1: จับคู่คำถามทั้งประโยคหลังปรับรูปแบบให้เป็นมาตรฐาน คำสำคัญที่ซ้ำกันเพียงคำเดียวอย่าง "lab" ต้องไม่ทำให้คำถามเกี่ยวกับ Lab 2 ได้คำตอบของ Lab 1`'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'You are the decision-maker. If you disagree with Copilot\'s default, say so and give your reason.',
              vi: 'Bạn là người quyết định. Nếu không đồng ý với phương án mặc định của Copilot, hãy nói rõ và nêu lý do.',
              ko: '결정권은 여러분에게 있습니다. Copilot의 기본 선택에 동의하지 않으면 그렇게 말하고 이유를 설명하세요.',
              th: 'คุณเป็นคนตัดสินใจ หากไม่เห็นด้วยกับตัวเลือกเริ่มต้นของ Copilot ให้บอกพร้อมอธิบายเหตุผล'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your plan has no open decisions', vi: 'Nếu kế hoạch của bạn không còn vấn đề nào cần quyết định', ko: '계획에 미결 사항이 없다면', th: 'หากแผนไม่มีประเด็นค้างตัดสินใจ' },
            text: {
              en: 'Some plans list no open decisions, or lay them out differently. In that case, ask Copilot which assumptions it made, then answer one of them.',
              vi: 'Một số kế hoạch không liệt kê những vấn đề còn chờ quyết định hoặc trình bày chúng theo cách khác. Khi đó, hãy hỏi Copilot đã dựa trên những giả định nào rồi chọn một giả định để phản hồi.',
              ko: '계획에 따라 미결 사항이 없거나 다른 형식으로 표시되기도 합니다. 그럴 때는 Copilot에 어떤 가정을 했는지 묻고 그중 하나에 답하세요.',
              th: 'บางแผนไม่แสดงประเด็นค้างตัดสินใจหรือจัดวางต่างออกไป หากเป็นเช่นนั้น ให้ถาม Copilot ว่าตั้งข้อสันนิษฐานใดไว้บ้าง แล้วเลือกตอบหนึ่งข้อ'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Ask for decisions', vi: 'Hỏi về các quyết định', ko: '결정이 필요한 사항 묻기', th: 'ถามถึงประเด็นที่ต้องตัดสินใจ' },
            text: {
              en: 'Which assumptions did you make in this plan that I should confirm? List each one as a decision with its options.',
              vi: 'Trong kế hoạch này, bạn đã đưa ra những giả định nào mà tôi nên xác nhận? Hãy trình bày từng giả định dưới dạng một vấn đề cần quyết định, kèm các phương án lựa chọn.',
              ko: '이 계획에서 제가 확인해야 할 가정은 무엇인가요? 각각을 선택지와 함께 결정 사항으로 나열해 주세요.',
              th: 'ในแผนนี้มีข้อสันนิษฐานใดที่ฉันควรยืนยันบ้าง ช่วยแจกแจงแต่ละข้อเป็นประเด็นที่ต้องตัดสินใจพร้อมตัวเลือก'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot confirms your choice and updates the plan. If it only replies in the chat, ask it to write the answer into the plan file.',
              vi: 'Copilot xác nhận lựa chọn của bạn và cập nhật kế hoạch. Nếu nó chỉ trả lời trong chat, hãy nhờ nó ghi câu trả lời vào tệp kế hoạch.',
              ko: 'Copilot이 선택을 확인하고 계획을 업데이트합니다. 채팅에만 답한다면 계획 파일에도 답변을 기록해 달라고 요청하세요.',
              th: 'Copilot จะยืนยันสิ่งที่คุณเลือกและอัปเดตแผน หากตอบในแชตอย่างเดียว ให้ขอให้เขียนคำตอบลงในไฟล์แผนด้วย'
            }
          },
          {
            type: 'check',
            id: 'plan-answer-decision-answered',
            kind: 'requirement',
            label: {
              en: 'I answered one planning decision in my own words, with a reason.',
              vi: 'Tôi đã tự nêu phương án mình chọn cho một vấn đề trong kế hoạch và giải thích một lý do.',
              ko: '계획에서 한 가지 사안에 대해 무엇을 선택했는지와 그 이유 한 가지를 제 말로 설명했습니다.',
              th: 'ฉันตอบประเด็นที่ต้องตัดสินใจในแผนหนึ่งข้อด้วยคำพูดของตัวเองพร้อมให้เหตุผลแล้ว'
            }
          },
          {
            type: 'check',
            id: 'plan-answer-decision-recorded',
            kind: 'verify',
            label: {
              en: 'I can see my answer in Copilot\'s reply or in the plan\'s Planning Decisions.',
              vi: 'Tôi thấy câu trả lời của mình trong phản hồi của Copilot hoặc trong Planning Decisions của kế hoạch.',
              ko: 'Copilot의 응답이나 계획의 Planning Decisions에서 제 답변을 확인할 수 있습니다.',
              th: 'ฉันเห็นคำตอบของตัวเองในข้อความตอบกลับของ Copilot หรือในส่วน Planning Decisions ของแผน'
            }
          }
        ]
      },
      {
        id: 'plan-run-phase-critique',
        optional: true,
        title: { en: 'Get a second opinion', vi: 'Tham khảo thêm ý kiến', ko: '다른 의견 들어보기', th: 'ขอความเห็นอีกมุม' },
        summary: {
          en: 'Ask for a critique of the plan and learn what `PC-xxx` findings mean.',
          vi: 'Yêu cầu Copilot phản biện kế hoạch và tìm hiểu ý nghĩa của những phát hiện có mã `PC-xxx`.',
          ko: '계획에 대한 비평을 요청하고 `PC-xxx` 지적 사항의 의미를 알아보세요.',
          th: 'ขอให้วิจารณ์แผนแล้วเรียนรู้ว่าข้อค้นพบ `PC-xxx` หมายถึงอะไร'
        },
        why: {
          en: 'A critique looks for gaps while changing the plan is still cheap.',
          vi: 'Critique giúp bạn tìm ra thiếu sót khi việc chỉnh sửa kế hoạch còn đơn giản.',
          ko: 'Critique를 통해 아직 계획을 쉽게 고칠 수 있을 때 빠진 부분을 찾을 수 있습니다.',
          th: 'การวิจารณ์ช่วยหาสิ่งที่ขาดไปในขณะที่ยังปรับแผนได้ง่าย'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: Critique saved a critique file with a verdict and `PC-xxx` findings, and a follow-up `phase=plan` asked about the open decisions and revised the plan without touching source files. The CLI and VS Code clients were not run.',
            'Khi dạy thử trên ứng dụng Copilot, người hướng dẫn đã xác nhận Critique lưu một tệp phản biện gồm kết luận và các phát hiện `PC-xxx`. Khi chạy tiếp `phase=plan`, Copilot hỏi về các vấn đề còn chờ quyết định rồi sửa kế hoạch mà không thay đổi tệp mã nguồn. Chưa chạy thử CLI và VS Code.',
            '진행자의 Copilot 앱 시범 실습에서 확인했습니다. Critique는 판정과 `PC-xxx` 지적 사항이 담긴 비평 파일을 저장했고, 이어서 실행한 `phase=plan`은 미결 사항을 질문하고 소스 파일을 건드리지 않은 채 계획을 수정했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ในการทดลองสอนด้วยแอป Copilot วิทยากรยืนยันว่า Critique บันทึกไฟล์คำวิจารณ์พร้อมคำตัดสินและข้อค้นพบ `PC-xxx` จากนั้น `phase=plan` ถามถึงประเด็นค้างตัดสินใจและปรับแผนโดยไม่แตะไฟล์ซอร์สโค้ด ไม่ได้รันในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'This step is optional. Skip it if time is short: you can approve the plan without a critique.',
              vi: 'Nếu ít thời gian, bạn có thể bỏ qua bước tùy chọn này và phê duyệt kế hoạch mà không cần chạy Critique.',
              ko: '이 단계는 선택 사항입니다. 시간이 부족하면 건너뛰세요. 비평을 받지 않고도 계획을 승인할 수 있습니다.',
              th: 'ขั้นนี้ไม่บังคับ หากเวลาน้อยให้ข้ามได้ คุณอนุมัติแผนได้โดยไม่ต้องขอคำวิจารณ์'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.', ko: '아래 프롬프트를 붙여넣고 보내세요.', th: 'วางพรอมต์ด้านล่างแล้วส่ง' },
              {
                en: 'Open the critique file, `.copilot-tracking/reviews/plans/<date>/<name>-plan-critique.md`. Read the **Verdict** first (for example **Revise**), then the findings. Each one has an ID and a severity, like `PC-001 [High]`.',
                vi: 'Mở tệp phản biện `.copilot-tracking/reviews/plans/<date>/<tên>-plan-critique.md`. Đọc **Verdict** trước (ví dụ **Revise**), rồi đến các phát hiện. Mỗi phát hiện có ID và mức độ nghiêm trọng, chẳng hạn `PC-001 [High]`.',
                ko: '비평 파일 `.copilot-tracking/reviews/plans/<date>/<name>-plan-critique.md`를 여세요. 먼저 **Verdict**(예: **Revise**)를 읽고 지적 사항을 확인하세요. 각 항목에는 `PC-001 [High]`처럼 ID와 심각도가 표시됩니다.',
                th: 'เปิดไฟล์คำวิจารณ์ `.copilot-tracking/reviews/plans/<date>/<name>-plan-critique.md` อ่าน **Verdict** ก่อน (เช่น **Revise**) แล้วดูข้อค้นพบ แต่ละข้อมีรหัสและระดับความรุนแรง เช่น `PC-001 [High]`'
              },
              {
                en: 'For each finding, decide whether to act on it. Critique only reports: it never edits the plan. Under **Next Steps**, Copilot suggests a prompt such as `{{skill:rpi}} phase=plan` to resolve the open decisions and revise the plan. Send it, adding the finding IDs you accept if you like.',
                vi: 'Hãy quyết định xem bạn có muốn xử lý từng phát hiện hay không. Critique chỉ báo cáo kết quả, không sửa kế hoạch. Trong mục **Next Steps**, Copilot gợi ý một prompt như `{{skill:rpi}} phase=plan` để bạn đưa ra các quyết định còn thiếu và chỉnh sửa kế hoạch. Hãy gửi prompt đó. Nếu muốn, bạn có thể thêm ID của những phát hiện bạn đồng ý xử lý.',
                ko: '각 지적 사항을 반영할지 결정하세요. Critique는 결과만 보고하며 계획은 수정하지 않습니다. **Next Steps**에서 Copilot은 미결 사항을 해결하고 계획을 수정할 수 있도록 `{{skill:rpi}} phase=plan` 같은 프롬프트를 제안합니다. 제안된 프롬프트를 보내세요. 필요하면 반영하기로 한 지적 사항의 ID를 덧붙이세요.',
                th: 'ตัดสินใจว่าจะดำเนินการกับข้อค้นพบแต่ละข้อหรือไม่ Critique เพียงรายงานผล ไม่แก้ไขแผน ใน **Next Steps** Copilot จะแนะนำพรอมต์ เช่น `{{skill:rpi}} phase=plan` เพื่อหาข้อสรุปให้ประเด็นที่ค้างและปรับแผน ส่งพรอมต์นั้น หากต้องการก็เพิ่มรหัสของข้อค้นพบที่คุณเห็นด้วยก่อนส่งได้'
              },
              {
                en: 'Answer the questions Copilot asks, one per open decision. It then updates the plan file and tells you which decisions it recorded. Source files stay untouched.',
                vi: 'Hãy trả lời từng câu hỏi của Copilot, mỗi câu tương ứng với một vấn đề còn chờ quyết định. Copilot sẽ cập nhật tệp kế hoạch và cho biết những quyết định nào đã được ghi lại. Các tệp mã nguồn vẫn được giữ nguyên.',
                ko: 'Copilot이 미결 사항마다 하나씩 묻는 질문에 답하세요. 그러면 Copilot이 계획 파일을 업데이트하고 어떤 결정을 기록했는지 알려 줍니다. 소스 파일은 그대로 유지됩니다.',
                th: 'ตอบคำถามที่ Copilot ถามทีละข้อตามประเด็นที่ยังค้างอยู่ จากนั้น Copilot จะอัปเดตไฟล์แผนและแจ้งว่าบันทึกข้อสรุปใดบ้าง โดยไม่แตะไฟล์ซอร์สโค้ด'
              },
              {
                en: 'Copilot\'s next suggestion is `{{skill:rpi}} phase=implement plan=...`. Do not send it yet: first approve the plan in the next step.',
                vi: 'Gợi ý tiếp theo của Copilot là `{{skill:rpi}} phase=implement plan=...`. Đừng gửi vội. Trước hết, hãy phê duyệt kế hoạch ở bước tiếp theo.',
                ko: 'Copilot이 다음으로 제안하는 프롬프트는 `{{skill:rpi}} phase=implement plan=...`입니다. 아직 보내지 말고 다음 단계에서 먼저 계획을 승인하세요.',
                th: 'พรอมต์ถัดไปที่ Copilot แนะนำคือ `{{skill:rpi}} phase=implement plan=...` อย่าเพิ่งส่ง ให้อนุมัติแผนในขั้นตอนถัดไปก่อน'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Critique prompt', vi: 'Prompt phản biện kế hoạch', ko: 'Critique 프롬프트', th: 'พรอมต์ Critique' },
            text: {
              en: '{{skill:rpi}} phase=critique Check the Contoso Workshop Assistant plan against all seven tests. Are all five sources present? What stops an old citation appearing on the parking answer? Flag gaps and risky assumptions. Do not edit source files.',
              vi: '{{skill:rpi}} phase=critique Đối chiếu kế hoạch Contoso Workshop Assistant với cả bảy trường hợp kiểm thử. Kế hoạch đã có đủ năm tài liệu nguồn chưa? Cơ chế nào ngăn trích dẫn từ câu trả lời trước xuất hiện trong câu trả lời về chỗ đỗ xe? Hãy chỉ ra các thiếu sót và những giả định tiềm ẩn rủi ro. Không sửa tệp mã nguồn.',
              ko: '{{skill:rpi}} phase=critique Contoso Workshop Assistant 계획을 테스트 7개 모두와 대조해 확인하세요. 출처 자료 5개가 모두 있나요? 주차 관련 답변에 앞선 답변의 출처가 남지 않도록 어떤 조치를 취했나요? 빠진 부분과 위험한 가정을 짚어 주세요. 소스 파일은 수정하지 마세요.',
              th: '{{skill:rpi}} phase=critique ตรวจแผน Contoso Workshop Assistant เทียบกับการทดสอบทั้ง 7 ข้อ มีเอกสารต้นทางครบทั้ง 5 ฉบับไหม มีวิธีป้องกันอย่างไรไม่ให้แหล่งอ้างอิงจากคำตอบก่อนหน้าติดมาในคำตอบเรื่องที่จอดรถ ระบุสิ่งที่ขาดและข้อสันนิษฐานที่มีความเสี่ยง อย่าแก้ไขไฟล์ซอร์สโค้ด'
            }
          },
          {
            type: 'table',
            head: [
              { en: 'Finding ID', vi: 'Mã phát hiện', ko: '지적 사항 ID', th: 'รหัสข้อค้นพบ' },
              { en: 'Comes from', vi: 'Giai đoạn', ko: '발생 단계', th: 'ที่มา' },
              { en: 'What it points at', vi: 'Vấn đề được nêu', ko: '대상', th: 'สิ่งที่ชี้ให้เห็น' }
            ],
            rows: [
              [
                { en: '`PC-xxx`', vi: '`PC-xxx`', ko: '`PC-xxx`', th: '`PC-xxx`' },
                { en: 'Critique (this module)', vi: 'Critique (module này)', ko: 'Critique(이 모듈)', th: 'Critique (โมดูลนี้)' },
                { en: 'A concern about the plan.', vi: 'Một vấn đề về kế hoạch.', ko: '계획에서 우려되는 점입니다.', th: 'ข้อกังวลเกี่ยวกับแผน' }
              ],
              [
                { en: '`RV-xxx`', vi: '`RV-xxx`', ko: '`RV-xxx`', th: '`RV-xxx`' },
                { en: 'Review ([Review](#review))', vi: 'Review ([Review](#review))', ko: 'Review 단계([Review](#review))', th: 'ขั้น Review ([Review](#review))' },
                { en: 'A concern about the code that was built.', vi: 'Một vấn đề trong mã đã viết.', ko: '구현한 코드에서 우려되는 점입니다.', th: 'ข้อกังวลเกี่ยวกับโค้ดที่เขียนขึ้น' }
              ]
            ]
          },
          {
            type: 'text',
            text: {
              en: 'A `PC-xxx` finding is advice about the plan, not an order. The critique record also keeps two things apart: whether the critique ran to completion, and what it found.',
              vi: 'Phát hiện `PC-xxx` là góp ý về kế hoạch, không phải mệnh lệnh. Bản ghi phản biện phân biệt hai điều: Critique đã chạy xong hay chưa và đã phát hiện những gì.',
              ko: '`PC-xxx` 지적 사항은 계획에 대한 조언이지 지시가 아닙니다. 비평 기록에서는 비평이 끝까지 실행됐는지와 무엇을 발견했는지도 구분합니다.',
              th: 'ข้อค้นพบ `PC-xxx` เป็นคำแนะนำเกี่ยวกับแผน ไม่ใช่คำสั่ง บันทึกคำวิจารณ์ยังแยกสองเรื่องออกจากกัน คือการวิจารณ์ทำจนเสร็จหรือไม่ และพบอะไรบ้าง'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'A critique file appears under `.copilot-tracking/reviews/plans/<date>/` with a Verdict and `PC-xxx` findings. In the pilot, the verdict was **Revise** with one High and one Medium finding. After the follow-up `phase=plan`, the plan\'s decisions table showed those decisions as **Confirmed**, and the plan noted each `PC-xxx` as resolved. File names and wording can vary by version.',
              vi: 'Một tệp phản biện xuất hiện trong `.copilot-tracking/reviews/plans/<date>/` với Verdict và các phát hiện `PC-xxx`. Trong lần dạy thử, kết luận là **Revise** với một phát hiện High và một phát hiện Medium. Sau lượt `phase=plan` tiếp theo, bảng quyết định trong kế hoạch hiển thị trạng thái **Confirmed** cho những vấn đề đó. Kế hoạch cũng ghi nhận từng phát hiện `PC-xxx` đã được xử lý. Tên tệp và cách diễn đạt có thể khác tùy phiên bản.',
              ko: '`.copilot-tracking/reviews/plans/<date>/` 아래에 Verdict와 `PC-xxx` 지적 사항이 담긴 비평 파일이 생깁니다. 시범 실습에서는 High 한 건과 Medium 한 건으로 **Revise** 판정을 받았습니다. 이어서 `phase=plan`을 실행하니 계획의 결정 사항 표에 해당 항목이 **Confirmed**로 표시됐고 각 `PC-xxx`가 해결됐다는 기록이 남았습니다. 파일 이름과 표현은 버전에 따라 다를 수 있습니다.',
              th: 'ไฟล์คำวิจารณ์ที่มี Verdict และข้อค้นพบ `PC-xxx` จะปรากฏใน `.copilot-tracking/reviews/plans/<date>/` ในการทดลองได้ผล **Revise** โดยมีข้อค้นพบระดับ High หนึ่งข้อและ Medium หนึ่งข้อ หลังรัน `phase=plan` ต่อ ตารางการตัดสินใจในแผนแสดงสถานะ **Confirmed** สำหรับประเด็นเหล่านั้น และแผนระบุว่าแก้ไข `PC-xxx` แต่ละข้อแล้ว ชื่อไฟล์และถ้อยคำอาจต่างกันตามเวอร์ชัน'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If you changed the plan after a finding, re-read the parts that changed before you approve it.',
              vi: 'Nếu bạn đã sửa kế hoạch sau một phát hiện, hãy đọc lại những phần đã thay đổi trước khi phê duyệt.',
              ko: '지적 사항을 반영해 계획을 수정했다면 승인하기 전에 변경된 부분을 다시 읽으세요.',
              th: 'หากปรับแผนตามข้อค้นพบ ให้อ่านส่วนที่เปลี่ยนอีกครั้งก่อนอนุมัติ'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases and finding IDs (HVE Core docs)', vi: 'Các giai đoạn của RPI và mã phát hiện (tài liệu HVE Core)', ko: 'RPI 단계와 지적 사항 ID(HVE Core 문서)', th: 'ขั้นตอนของ RPI และรหัสข้อค้นพบ (เอกสาร HVE Core)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'plan-run-phase-critique-file',
            kind: 'verify',
            label: {
              en: 'A critique file exists under `.copilot-tracking/reviews/plans/`.',
              vi: 'Có một tệp phản biện trong `.copilot-tracking/reviews/plans/`.',
              ko: '`.copilot-tracking/reviews/plans/` 아래에 비평 파일이 있습니다.',
              th: 'มีไฟล์คำวิจารณ์ใน `.copilot-tracking/reviews/plans/`'
            }
          },
          {
            type: 'check',
            id: 'plan-run-phase-critique-read',
            kind: 'requirement',
            label: {
              en: 'I read at least one `PC-xxx` finding and decided whether to act on it.',
              vi: 'Tôi đã đọc ít nhất một phát hiện `PC-xxx` và quyết định có xử lý hay không.',
              ko: '`PC-xxx` 지적 사항을 하나 이상 읽고 반영할지 결정했습니다.',
              th: 'ฉันอ่านข้อค้นพบ `PC-xxx` อย่างน้อยหนึ่งข้อแล้วตัดสินใจว่าจะดำเนินการหรือไม่'
            }
          }
        ]
      },
      {
        id: 'plan-approve',
        title: { en: 'Approve the plan in your own words', vi: 'Phê duyệt kế hoạch bằng lời của bạn', ko: '자신의 말로 계획 승인하기', th: 'อนุมัติแผนด้วยคำพูดของคุณเอง' },
        summary: {
          en: 'Say that you accept the plan and that nothing should be built yet.',
          vi: 'Nói rõ bạn đồng ý với kế hoạch nhưng Copilot chưa được bắt đầu triển khai.',
          ko: '계획을 받아들이되 아직 아무것도 구현하지 말라고 하세요.',
          th: 'บอกว่าคุณยอมรับแผน แต่ยังไม่ให้ลงมือสร้างอะไร'
        },
        why: {
          en: 'Approval is a human decision: it says you read the plan and accept its scope.',
          vi: 'Bạn là người phê duyệt. Khi phê duyệt, bạn xác nhận đã đọc kế hoạch và đồng ý với phạm vi công việc.',
          ko: '승인은 사람이 내리는 결정입니다. 계획을 읽고 그 범위를 받아들였다는 뜻입니다.',
          th: 'การอนุมัติเป็นการตัดสินใจของคน หมายความว่าคุณอ่านแผนและยอมรับขอบเขตของแผนแล้ว'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Look back at the plan. If something still bothers you, ask Copilot to change it first. Also check the plan\'s readiness note near the end: if it says the plan is not ready, or if a critique has flagged a blocking concern, resolve that before you approve.',
                vi: 'Đọc lại kế hoạch. Nếu còn băn khoăn, hãy yêu cầu Copilot chỉnh sửa trước. Kiểm tra cả ghi chú về mức độ sẵn sàng ở gần cuối kế hoạch. Nếu kế hoạch chưa sẵn sàng hoặc Critique phát hiện vấn đề khiến bạn không thể tiếp tục, hãy giải quyết vấn đề đó trước khi phê duyệt.',
                ko: '계획을 다시 살펴보세요. 아직 마음에 걸리는 부분이 있다면 먼저 Copilot에 수정을 요청하세요. 계획 끝부분의 준비 상태 메모도 확인하세요. 아직 준비되지 않았다고 적혀 있거나 비평에서 진행을 가로막는 문제가 지적됐다면 승인 전에 해결하세요.',
                th: 'ทบทวนแผนอีกครั้ง หากยังมีจุดที่กังวล ให้ขอให้ Copilot แก้ก่อน ตรวจหมายเหตุเรื่องความพร้อมใกล้ท้ายแผนด้วย หากระบุว่าแผนยังไม่พร้อม หรือคำวิจารณ์ชี้ว่ามีปัญหาที่ขัดขวางการทำงานต่อ ให้แก้ไขก่อนอนุมัติ'
              },
              {
                en: 'Write one short message in the chat that says what you approve.',
                vi: 'Viết một tin nhắn ngắn trong chat nói rõ bạn phê duyệt điều gì.',
                ko: '채팅에 무엇을 승인하는지 짧은 메시지 하나로 적으세요.',
                th: 'เขียนข้อความสั้น ๆ หนึ่งข้อความในแชตว่าคุณอนุมัติอะไร'
              },
              {
                en: 'Say clearly that Copilot must not start implementing yet.',
                vi: 'Nói rõ rằng Copilot chưa được bắt đầu triển khai.',
                ko: 'Copilot이 아직 구현을 시작하면 안 된다고 분명히 말하세요.',
                th: 'บอกให้ชัดว่า Copilot ต้องไม่เริ่มลงมือสร้างในตอนนี้'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'For example: "I read the plan and I approve it, including my answers to the open decisions. Do not implement anything yet." Use your own words instead of copying this.',
              vi: 'Ví dụ: "Tôi đã đọc và phê duyệt kế hoạch, bao gồm cả phần trả lời của tôi cho các vấn đề còn chờ quyết định. Đừng triển khai gì lúc này." Hãy diễn đạt theo cách của bạn, đừng chép nguyên văn.',
              ko: '예: “계획을 읽었으며 미결 사항에 대한 제 답변을 포함해 계획을 승인합니다. 아직 아무것도 구현하지 마세요.” 이 문장을 그대로 복사하지 말고 자신의 말로 적으세요.',
              th: 'ตัวอย่าง: “ฉันอ่านและอนุมัติแผนแล้ว รวมถึงคำตอบของฉันต่อประเด็นที่ค้างอยู่ ยังไม่ต้องลงมือสร้างอะไร” ใช้คำพูดของคุณเองแทนการคัดลอกข้อความนี้'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Approving is not implementing. Do not start the Implement phase yet. It comes next, in [Implement](#implement).',
              vi: 'Phê duyệt kế hoạch không có nghĩa là bắt đầu triển khai. Đừng chạy giai đoạn Implement lúc này. Bạn sẽ làm việc đó ở [module tiếp theo](#implement).',
              ko: '승인과 구현은 다릅니다. 아직 Implement 단계를 시작하지 마세요. 바로 다음 [Implement](#implement)에서 진행합니다.',
              th: 'การอนุมัติไม่ใช่การลงมือสร้าง อย่าเพิ่งเริ่มขั้น Implement คุณจะทำใน [Implement](#implement) ถัดไป'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot acknowledges your approval and does not create any source file. If it offers to start implementing, decline.',
              vi: 'Copilot ghi nhận bạn đã phê duyệt kế hoạch và không tạo tệp mã nguồn nào. Nếu Copilot đề nghị bắt đầu triển khai, hãy từ chối.',
              ko: 'Copilot은 승인을 확인하고 소스 파일을 만들지 않습니다. 구현을 시작하자고 제안하면 거절하세요.',
              th: 'Copilot จะรับทราบการอนุมัติโดยไม่สร้างไฟล์ซอร์สโค้ด หากเสนอให้เริ่มลงมือสร้าง ให้ปฏิเสธ'
            }
          },
          {
            type: 'check',
            id: 'plan-approve-written',
            kind: 'requirement',
            label: { en: 'I wrote my approval in my own words.', vi: 'Tôi đã tự viết tin nhắn phê duyệt theo cách của mình.', ko: '제 말로 승인 의사를 적었습니다.', th: 'ฉันเขียนข้อความอนุมัติด้วยคำพูดของตัวเองแล้ว' }
          },
          {
            type: 'check',
            id: 'plan-approve-no-start',
            kind: 'verify',
            label: {
              en: 'Copilot did not start implementing after my approval.',
              vi: 'Copilot không bắt đầu triển khai sau khi tôi phê duyệt.',
              ko: '승인 후에도 Copilot이 구현을 시작하지 않았습니다.',
              th: 'Copilot ไม่ได้เริ่มลงมือสร้างหลังจากฉันอนุมัติ'
            }
          }
        ]
      },
      {
        id: 'plan-confirm-no-source',
        title: { en: 'Confirm nothing was built yet', vi: 'Xác nhận chưa bắt đầu triển khai', ko: '아직 아무것도 구현하지 않았는지 확인하기', th: 'ยืนยันว่ายังไม่ได้สร้างอะไร' },
        summary: {
          en: 'Check that planning created no source files, and keep the plan path for the next module.',
          vi: 'Kiểm tra xem có tệp mã nguồn nào được tạo trong lúc lập kế hoạch không. Giữ lại đường dẫn đến tệp kế hoạch để dùng ở module tiếp theo.',
          ko: '계획을 세우는 동안 소스 파일이 생성되지 않았는지 확인하고 다음 모듈을 위해 계획 파일 경로를 보관하세요.',
          th: 'ตรวจสอบว่าการวางแผนไม่ได้สร้างไฟล์ซอร์สโค้ด แล้วเก็บพาธไฟล์แผนไว้สำหรับโมดูลถัดไป'
        },
        why: {
          en: 'A clean folder proves planning stayed planning, and Implement starts from the approved plan.',
          vi: 'Nếu thư mục chưa có tệp mã nguồn, bạn biết Copilot đã dừng ở bước lập kế hoạch. Giai đoạn Implement sẽ bắt đầu từ kế hoạch đã được phê duyệt.',
          ko: '폴더에 소스 파일이 없으면 계획만 세웠음을 확인할 수 있습니다. Implement는 승인된 계획에서 출발합니다.',
          th: 'โฟลเดอร์ที่ไม่มีไฟล์ซอร์สโค้ดยืนยันว่าคุณทำเพียงแค่วางแผน และขั้น Implement จะเริ่มจากแผนที่อนุมัติแล้ว'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open a separate terminal (or your editor\'s terminal) inside `contoso-assistant`.',
                vi: 'Trong thư mục `contoso-assistant`, mở một terminal riêng hoặc dùng terminal của trình soạn thảo.',
                ko: '`contoso-assistant` 안에서 별도 터미널이나 편집기의 터미널을 여세요.',
                th: 'เปิดอีกเทอร์มินัลหนึ่งหรือใช้เทอร์มินัลของตัวแก้ไขใน `contoso-assistant`'
              },
              { en: 'Run the command below.', vi: 'Chạy lệnh bên dưới.', ko: '아래 명령을 실행하세요.', th: 'รันคำสั่งด้านล่าง' },
              {
                en: 'Copy the path of your plan file under `.copilot-tracking/plans/<date>/`. You give it to Copilot in [Implement](#implement).',
                vi: 'Sao chép đường dẫn của tệp kế hoạch trong `.copilot-tracking/plans/<date>/`. Bạn sẽ đưa nó cho Copilot ở [Implement](#implement).',
                ko: '`.copilot-tracking/plans/<date>/` 아래에 있는 계획 파일의 경로를 복사하세요. [Implement](#implement)에서 Copilot에 전달합니다.',
                th: 'คัดลอกพาธไฟล์แผนใน `.copilot-tracking/plans/<date>/` คุณจะส่งพาธนี้ให้ Copilot ใน [Implement](#implement)'
              }
            ]
          },
          { type: 'command', label: { en: 'List what changed in the folder', vi: 'Liệt kê những gì đã thay đổi trong thư mục', ko: '폴더의 변경 사항 나열하기', th: 'ดูรายการสิ่งที่เปลี่ยนในโฟลเดอร์' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: '`git status` lists no `index.html`, `styles.css`, or `app.js`. You may see `.gitignore` as untracked: that is the file you made in M3. `.copilot-tracking/` is ignored, so your plan does not appear in the list.',
              vi: '`git status` không liệt kê `index.html`, `styles.css` hay `app.js`. Bạn có thể thấy `.gitignore` ở trạng thái chưa theo dõi: đó là tệp bạn tạo ở M3. `.copilot-tracking/` bị bỏ qua nên kế hoạch của bạn không xuất hiện trong danh sách.',
              ko: '`git status`에 `index.html`, `styles.css`, `app.js`가 표시되지 않습니다. 추적되지 않은 파일로 `.gitignore`가 보일 수 있는데, M3에서 만든 파일입니다. Git은 `.copilot-tracking/`을 무시하므로 계획은 목록에 표시되지 않습니다.',
              th: '`git status` ไม่แสดง `index.html`, `styles.css` หรือ `app.js` คุณอาจเห็น `.gitignore` เป็นไฟล์ที่ยังไม่ได้ติดตาม นั่นคือไฟล์ที่สร้างใน M3 ส่วน `.copilot-tracking/` ถูกข้าม แผนของคุณจึงไม่ปรากฏในรายการ'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If one of those files exists, Copilot went past planning. Ask it what created the file, then delete the file yourself so Implement starts from the plan.',
              vi: 'Nếu thấy bất kỳ tệp nào trong ba tệp trên, Copilot đã làm nhiều hơn việc lập kế hoạch. Hãy hỏi Copilot thao tác nào đã tạo ra tệp đó rồi tự xóa tệp để bắt đầu giai đoạn Implement từ kế hoạch đã duyệt.',
              ko: '앱 파일이 하나라도 있다면 Copilot이 계획 단계를 넘어간 것입니다. 어떤 작업으로 파일이 생성됐는지 Copilot에 물은 다음, Implement가 계획에서 시작할 수 있도록 직접 파일을 삭제하세요.',
              th: 'หากมีไฟล์แอปเหล่านี้แม้แต่ไฟล์เดียว แสดงว่า Copilot ทำเกินขั้นวางแผน ให้ถาม Copilot ว่าไฟล์นั้นถูกสร้างขึ้นจากขั้นตอนใด แล้วลบไฟล์ด้วยตัวเองเพื่อให้ขั้น Implement เริ่มจากแผน'
            }
          },
          {
            type: 'text',
            text: { en: 'Next: [Implement](#implement).', vi: 'Tiếp theo: [Implement](#implement).', ko: '다음: [Implement](#implement).', th: 'ถัดไป: [Implement](#implement)' }
          },
          {
            type: 'check',
            id: 'plan-confirm-no-source-clean',
            kind: 'verify',
            label: {
              en: 'No `index.html`, `styles.css`, or `app.js` exists in my `contoso-assistant` folder.',
              vi: 'Không có `index.html`, `styles.css` hay `app.js` nào trong thư mục `contoso-assistant` của tôi.',
              ko: '제 `contoso-assistant` 폴더에 `index.html`, `styles.css`, `app.js`가 없습니다.',
              th: 'ในโฟลเดอร์ `contoso-assistant` ของฉันไม่มี `index.html`, `styles.css` หรือ `app.js`'
            }
          },
          {
            type: 'check',
            id: 'plan-confirm-no-source-path',
            kind: 'requirement',
            label: {
              en: 'I copied the path of my plan file for the next module.',
              vi: 'Tôi đã sao chép đường dẫn của tệp kế hoạch để dùng cho module tiếp theo.',
              ko: '다음 모듈을 위해 계획 파일의 경로를 복사했습니다.',
              th: 'ฉันคัดลอกพาธไฟล์แผนไว้สำหรับโมดูลถัดไปแล้ว'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
