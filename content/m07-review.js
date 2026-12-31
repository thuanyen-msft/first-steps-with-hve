/* M7 Review and refine: independent review, decide fix-now or defer, fix accepted findings, optional refine and walkthrough, Follow-up. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var app = HVE.spec.assistant;
  var T = HVE.text;
  var total = app.requirements.length;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'review',
    group: 'core',
    title: { en: 'Review and refine', vi: 'Review và tinh chỉnh', ko: '검토 및 다듬기', th: 'ทบทวนและปรับปรุง' },
    summary: {
      en: 'Run an independent review in a fresh context, decide which findings to fix now or defer, fix the accepted ones, and close the loop with Follow-up.',
      vi: 'Review độc lập trong ngữ cảnh mới, quyết định phát hiện nào cần xử lý ngay và phát hiện nào để sau, sửa những vấn đề đã chấp nhận rồi kết thúc quy trình bằng giai đoạn Follow-up.',
      ko: '새 컨텍스트에서 독립적으로 검토하고, 발견 사항 중 지금 수정할 것과 보류할 것을 정합니다. 수락한 항목을 수정하고 후속 조치로 마무리합니다.',
      th: 'ทบทวนอย่างอิสระในบริบทใหม่ ตัดสินใจว่าประเด็นใดจะแก้ตอนนี้หรือเลื่อนไปก่อน แก้ข้อที่ยอมรับ แล้วปิดรอบด้วยการติดตามผล'
    },
    goal: T(
      'Run a fresh-context review, decide which findings to fix now or defer, fix the accepted ones, and choose a Follow-up route.',
      'Review trong ngữ cảnh mới, chọn phát hiện cần sửa ngay hoặc để sau, sửa các vấn đề đã chấp nhận rồi chọn hướng xử lý cho Follow-up.',
      '새 컨텍스트에서 검토하고, 발견 사항 중 지금 수정할 것과 보류할 것을 정합니다. 수락한 항목을 수정하고 후속 조치 방법을 선택합니다.',
      'ทบทวนในบริบทใหม่ ตัดสินใจว่าประเด็นใดจะแก้ตอนนี้หรือเลื่อนไปก่อน แก้ข้อที่ยอมรับ แล้วเลือกแนวทางติดตามผล'
    ),
    produces: [
      T('A review log in .copilot-tracking/reviews/logs/', 'Một nhật ký review trong .copilot-tracking/reviews/logs/', '.copilot-tracking/reviews/logs/에 저장된 검토 기록', 'บันทึกการทบทวนใน .copilot-tracking/reviews/logs/'),
      T('Your fix-now or defer decisions, with reasons', 'Các quyết định sửa ngay hoặc để sau của bạn, kèm lý do', '지금 수정하거나 보류하기로 한 결정과 그 이유', 'การตัดสินใจว่าจะแก้ตอนนี้หรือเลื่อนไปก่อน พร้อมเหตุผล'),
      T('A commit with the accepted fixes', 'Một commit chứa các bản sửa đã chấp nhận', '수락한 수정 사항을 반영한 커밋', 'คอมมิตที่รวมการแก้ไขที่ยอมรับ')
    ],
    needs: [
      T('Module 6 done: Contoso Workshop Assistant committed', 'Đã xong module 6: Contoso Workshop Assistant đã được commit', '모듈 6 완료: Contoso Workshop Assistant 커밋 완료', 'จบโมดูล 6 แล้ว: คอมมิต Contoso Workshop Assistant เรียบร้อยแล้ว'),
      T('The plan and changes log still in .copilot-tracking/', 'Kế hoạch và nhật ký thay đổi vẫn còn trong .copilot-tracking/', '계획과 변경 기록이 .copilot-tracking/에 그대로 있는 상태', 'แผนและบันทึกการเปลี่ยนแปลงยังอยู่ใน .copilot-tracking/')
    ],
    done: [
      T('You read the review log and recorded fix-now and defer choices', 'Bạn đã đọc nhật ký review và ghi lại các lựa chọn sửa ngay và để sau', '검토 기록을 읽고 지금 수정할 항목과 보류할 항목을 기록했습니다.', 'อ่านบันทึกการทบทวนและจดไว้แล้วว่าข้อใดจะแก้ตอนนี้และข้อใดจะเลื่อนไปก่อน'),
      T('Fixes are committed and a Follow-up route is chosen', 'Các bản sửa đã được commit và bạn đã chọn cách xử lý ở giai đoạn Follow-up', '수정 사항을 커밋하고 후속 조치 방법을 선택했습니다.', 'คอมมิตการแก้ไขและเลือกแนวทางติดตามผลแล้ว')
    ],
    facilitator: {
      minutes: 25,
      talkingPoints: [
        {
          en: 'Review starts in a fresh context by default. A reviewer that did not write the code has no memory of the chat and none of the blind spots from building it: it reads the saved plan, the changes log and the Git changes, and judges the work from those.',
          vi: 'Mặc định, Review bắt đầu trong ngữ cảnh mới. Người review không tham gia viết code nên không nhớ cuộc chat trước đó và không bị ảnh hưởng bởi những điểm mù trong quá trình triển khai. Họ đánh giá kết quả dựa trên kế hoạch đã lưu, nhật ký thay đổi và các thay đổi trong Git.',
          ko: '기본적으로 검토는 새 컨텍스트에서 시작합니다. 코드를 작성하지 않은 검토자는 이전 채팅을 기억하지 않으며 구현 과정에서 생긴 맹점도 없습니다. 저장된 계획, 변경 기록, Git 변경 사항을 읽고 이를 근거로 결과를 판단합니다.',
          th: 'โดยค่าเริ่มต้น การทบทวนจะเริ่มในบริบทใหม่ ผู้ทบทวนที่ไม่ได้เขียนโค้ดจะไม่จำแชตเดิมและไม่มีจุดบอดจากการพัฒนา จึงประเมินงานจากแผนที่บันทึกไว้ บันทึกการเปลี่ยนแปลง และการเปลี่ยนแปลงใน Git'
        },
        {
          en: 'Findings (`RV-xxx`) are input for a human decision. The execution status (`Complete`, `Partial`, `Blocked`) says whether the review finished; the outcome says what it concluded. Learners decide what to fix now and what to defer, and say why in their own words.',
          vi: 'Con người dựa vào các phát hiện (`RV-xxx`) để ra quyết định. Trạng thái thực thi (`Complete`, `Partial`, `Blocked`) cho biết lần review đã hoàn tất chưa, còn kết quả (outcome) cho biết kết luận của lần review đó. Người học tự quyết định vấn đề nào cần sửa ngay, vấn đề nào để sau và giải thích lý do bằng lời của mình.',
          ko: '발견 사항(`RV-xxx`)은 사람이 판단할 때 참고할 자료입니다. 실행 상태(`Complete`, `Partial`, `Blocked`)는 검토가 끝났는지를, 결과는 검토에서 어떤 결론을 내렸는지를 알려 줍니다. 수강생은 지금 수정할 것과 보류할 것을 직접 결정하고 그 이유를 자신의 말로 설명합니다.',
          th: 'ประเด็นที่พบ (`RV-xxx`) เป็นข้อมูลให้คนตัดสินใจ สถานะการดำเนินงาน (`Complete`, `Partial`, `Blocked`) บอกว่าทบทวนเสร็จหรือไม่ ส่วนผลลัพธ์บอกข้อสรุปของการทบทวน ผู้เรียนตัดสินใจว่าจะแก้อะไรตอนนี้และจะเลื่อนอะไรไปก่อน พร้อมอธิบายเหตุผลด้วยคำพูดของตนเอง'
        },
        {
          en: 'Follow-up closes the loop: Plan, Implement, Review, Follow-up. Findings you want to handle later are added to the saved plan as new `Pxx` phases, evidence gaps go to Research, broader redesigns go to a separate RPI session, or you close out cleanly.',
          vi: 'Follow-up khép lại chu trình Plan, Implement, Review, Follow-up. Các phát hiện cần xử lý sau sẽ được thêm vào kế hoạch đã lưu dưới dạng các giai đoạn `Pxx` mới. Nếu thiếu bằng chứng, hãy chuyển sang Research. Nếu cần thiết kế lại trên quy mô lớn, hãy mở một phiên RPI riêng. Nếu không còn việc gì cần làm, hãy kết thúc quy trình.',
          ko: '계획, 구현, 검토, 후속 조치로 이어지는 한 주기를 후속 조치 단계에서 마무리합니다. 나중에 처리할 발견 사항은 저장된 계획에 새 `Pxx` 단계로 추가하고, 증거가 부족한 경우에는 조사 단계로, 대규모 재설계는 별도 RPI 세션으로 넘깁니다. 남은 일이 없으면 깔끔하게 마칩니다.',
          th: 'การติดตามผลปิดรอบการทำงานที่ประกอบด้วยการวางแผน พัฒนา ทบทวน และติดตามผล ให้เพิ่มประเด็นที่จะจัดการภายหลังเป็นขั้น `Pxx` ใหม่ในแผนที่บันทึกไว้ ส่งเรื่องที่หลักฐานไม่พอไปขั้นค้นคว้า แยกงานออกแบบใหม่ที่มีขอบเขตกว้างไปอีกเซสชัน RPI หรือปิดงานให้เรียบร้อย'
        },
        {
          en: 'Refine and Walkthrough are optional. Refine looks for ways to simplify (`RF-xxx`); Walkthrough helps you understand the code and saves a record only if you record a decision or request a change.',
          vi: 'Refine và Walkthrough là tùy chọn. Refine tìm cách đơn giản hóa (`RF-xxx`); Walkthrough giúp bạn hiểu code và chỉ lưu một bản ghi khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.',
          ko: '다듬기와 코드 살펴보기는 선택 사항입니다. 다듬기에서는 더 단순하게 만들 방법(`RF-xxx`)을 찾습니다. 코드 살펴보기는 코드 이해를 돕고, 결정을 기록하거나 변경을 요청한 경우에만 기록을 저장합니다.',
          th: 'ขั้นปรับปรุงและขั้นอธิบายโค้ดเป็นทางเลือก ขั้นปรับปรุงจะหาวิธีลดความซับซ้อน (`RF-xxx`) ส่วนขั้นอธิบายโค้ดช่วยให้เข้าใจโค้ดและจะเก็บบันทึกเมื่อคุณบันทึกการตัดสินใจหรือขอให้เปลี่ยนแปลงเท่านั้น'
        },
        {
          en: 'This module does not use the RPI Workflow canvas. A single `phase=review` run does not create an RPI session, so learners read their own review log in the editor. They connect the canvas to their own session in M8.',
          vi: 'Module này không dùng canvas RPI Workflow. Chạy riêng `phase=review` không tạo phiên RPI nên học viên sẽ đọc nhật ký review trong trình soạn thảo. Đến M8, học viên sẽ kết nối canvas với phiên RPI của mình.',
          ko: '이 모듈에서는 RPI Workflow 캔버스를 사용하지 않습니다. `phase=review`를 단독으로 실행하면 RPI 세션이 생성되지 않으므로 수강생은 편집기에서 자신의 검토 기록을 읽습니다. M8에서 캔버스를 자신의 세션에 연결합니다.',
          th: 'โมดูลนี้ไม่ใช้แคนวาส RPI Workflow เพราะการเรียกใช้ `phase=review` แยกต่างหากไม่สร้างเซสชัน RPI ผู้เรียนจึงอ่านบันทึกการทบทวนของตนในตัวแก้ไข และจะเชื่อมแคนวาสกับเซสชันของตนใน M8'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which finding they deferred and why. Would a teammate have made the same call?',
          vi: 'Điểm kiểm tra: hỏi cả lớp “Bạn đã quyết định để phát hiện nào lại xử lý sau? Vì sao? Đồng nghiệp của bạn có quyết định như vậy không?”',
          ko: '확인 질문: 어떤 발견 사항을 왜 보류했는지 참가자에게 물어보세요. 팀원도 같은 결정을 내렸을까요?',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่าเลื่อนประเด็นใดไปก่อนและเพราะอะไร เพื่อนร่วมทีมจะตัดสินใจเหมือนกันไหม'
        },
        {
          en: 'Checkpoint: ask the room whether anyone got a `Partial` or `Blocked` execution status. What would you do before trusting that review?',
          vi: 'Điểm kiểm tra: hỏi cả lớp có ai nhận trạng thái thực thi `Partial` hoặc `Blocked` không. Bạn sẽ làm gì trước khi tin vào lần review đó?',
          ko: '확인 질문: 실행 상태가 `Partial`이나 `Blocked`로 나온 사람이 있는지 물어보세요. 검토 결과를 신뢰하기 전에 무엇을 하겠나요?',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่ามีใครได้สถานะ `Partial` หรือ `Blocked` บ้าง คุณจะทำอะไรก่อนเชื่อผลการทบทวนนั้น'
        },
        {
          en: 'Checkpoint: ask the room where a deferred finding goes after this module.',
          vi: 'Điểm kiểm tra: hỏi cả lớp xem sau module này, những phát hiện để lại xử lý sau sẽ được chuyển đến đâu.',
          ko: '확인 질문: 이 모듈이 끝나면 보류한 발견 사항은 어디에서 처리하는지 참가자에게 물어보세요.',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่าเมื่อจบโมดูลนี้แล้ว จะนำประเด็นที่เลื่อนไว้ไปจัดการต่อที่ใด'
        }
      ]
    },
    steps: [
      {
        id: 'review-run-phase-review',
        title: { en: 'Run phase=review', vi: 'Chạy phase=review', ko: 'phase=review 실행', th: 'เรียกใช้ phase=review' },
        why: {
          en: 'Review gives you a second pair of eyes that did not write the code.',
          vi: 'Review mang đến một góc nhìn thứ hai từ người không viết ra code.',
          ko: '검토 단계에서는 코드를 작성하지 않은 검토자가 다른 시각으로 한 번 더 살펴봅니다.',
          th: 'ขั้นทบทวนช่วยให้ได้อีกมุมมองจากผู้ที่ไม่ได้เขียนโค้ดนี้'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: a fresh review saved its log under `.copilot-tracking/reviews/logs/<date>/`, created no `RV-xxx` finding, listed the open manual checks, and left source files unchanged. The CLI and VS Code clients were not run.',
            'Khi chạy thử trên ứng dụng Copilot, người hướng dẫn xác nhận rằng lần review trong ngữ cảnh mới đã lưu nhật ký trong `.copilot-tracking/reviews/logs/<date>/`, không tạo phát hiện `RV-xxx` nào, liệt kê các mục vẫn cần kiểm tra thủ công và không sửa tệp nguồn. Chưa chạy thử trên CLI và VS Code.',
            '진행자가 Copilot 앱에서 사전 실습으로 확인한 결과, 새 컨텍스트에서 실행한 검토는 `.copilot-tracking/reviews/logs/<date>/`에 기록을 저장했습니다. `RV-xxx` 항목은 생성하지 않았고, 아직 직접 확인해야 할 항목을 나열했으며 소스 파일은 변경하지 않았습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ผลการทดลองของผู้สอนในแอป Copilot: การทบทวนในบริบทใหม่เก็บบันทึกไว้ใน `.copilot-tracking/reviews/logs/<date>/` ไม่ได้สร้างประเด็น `RV-xxx` ระบุรายการที่ยังต้องตรวจด้วยตนเอง และไม่แก้ไขไฟล์ซอร์สโค้ด ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpi',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'why',
            title: { en: 'Why a fresh context?', vi: 'Vì sao cần ngữ cảnh mới?', ko: '왜 새 컨텍스트에서 시작하나요?', th: 'ทำไมต้องใช้บริบทใหม่' },
            text: {
              en: 'By default, Review starts with a fresh context. The reviewer does not remember the chat where the code was written, so it cannot repeat the writer\'s assumptions. It reads the saved plan, the changes log and the Git changes, and judges the work from those.',
              vi: 'Mặc định, Review bắt đầu với ngữ cảnh mới. Người review không nhớ nội dung chat trong lúc viết code, nên không lặp lại các giả định của người viết. Họ đọc kế hoạch đã lưu, nhật ký thay đổi và các thay đổi trong Git, rồi đánh giá công việc dựa trên đó.',
              ko: '기본적으로 검토는 새 컨텍스트에서 시작합니다. 검토자는 코드를 작성한 채팅을 기억하지 않으므로 작성자의 가정을 그대로 답습하지 않습니다. 저장된 계획, 변경 기록, Git 변경 사항을 읽고 이를 근거로 결과를 판단합니다.',
              th: 'โดยค่าเริ่มต้น การทบทวนจะเริ่มในบริบทใหม่ ผู้ทบทวนจำแชตที่ใช้เขียนโค้ดไม่ได้ จึงไม่ยึดตามข้อสันนิษฐานเดิมของผู้เขียน แต่จะอ่านแผนที่บันทึกไว้ บันทึกการเปลี่ยนแปลง และการเปลี่ยนแปลงใน Git แล้วประเมินงานจากข้อมูลเหล่านั้น'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Stay in your `contoso-assistant` folder. A new chat is fine: the review does not depend on what you said earlier.',
                vi: 'Ở lại thư mục `contoso-assistant`. Mở chat mới cũng được: lần review không phụ thuộc vào những gì bạn đã nói trước đó.',
                ko: '`contoso-assistant` 폴더에 그대로 있으세요. 검토는 이전 대화에 의존하지 않으므로 새 채팅을 시작해도 됩니다.',
                th: 'อยู่ในโฟลเดอร์ `contoso-assistant` ต่อไป คุณเริ่มแชตใหม่ได้ เพราะการทบทวนไม่ต้องอาศัยสิ่งที่คุณพูดไว้ก่อนหน้า'
              },
              {
                en: 'Paste the prompt below and send it.',
                vi: 'Dán prompt bên dưới và gửi đi.',
                ko: '아래 프롬프트를 붙여넣고 보내세요.',
                th: 'วางพรอมต์ด้านล่างแล้วส่ง'
              },
              {
                en: 'Read each permission request. Copilot may ask to read files, run commands, or write the review log.',
                vi: 'Đọc từng yêu cầu cấp quyền. Copilot có thể xin phép đọc tệp, chạy lệnh hoặc ghi nhật ký review.',
                ko: '권한 요청을 하나씩 읽으세요. Copilot이 파일 읽기, 명령 실행, 검토 기록 작성 권한을 요청할 수 있습니다.',
                th: 'อ่านคำขอสิทธิ์แต่ละรายการ Copilot อาจขออ่านไฟล์ เรียกใช้คำสั่ง หรือเขียนบันทึกการทบทวน'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Review prompt', vi: 'Prompt review', ko: '검토 프롬프트', th: 'พรอมต์สำหรับขั้นทบทวน' },
            text: {
              en: '{{skill:rpi}} phase=review Review the ' + app.name + ' implementation. Look in .copilot-tracking/plans/ for the approved plan and in .copilot-tracking/changes/ for its changes log, then read the code in this folder. Check the work against the plan and its acceptance checklist, and report what you find as RV findings. Do not edit any source files.',
              vi: '{{skill:rpi}} phase=review Hãy review bản triển khai ' + app.name + '. Tìm kế hoạch đã duyệt trong .copilot-tracking/plans/ và nhật ký thay đổi tương ứng trong .copilot-tracking/changes/, rồi đọc code trong thư mục này. Đối chiếu kết quả triển khai với kế hoạch và danh sách nghiệm thu trong kế hoạch, rồi báo cáo những gì bạn tìm thấy dưới dạng các phát hiện RV. Không sửa bất kỳ tệp nguồn nào.',
              ko: '{{skill:rpi}} phase=review ' + app.name + ' 구현을 검토해 주세요. .copilot-tracking/plans/에서 승인된 계획을, .copilot-tracking/changes/에서 해당 변경 기록을 찾은 뒤 이 폴더의 코드를 읽으세요. 계획 및 인수 체크리스트와 구현 결과를 대조하고 발견 사항을 RV 항목으로 보고하세요. 소스 파일은 일절 편집하지 마세요.',
              th: '{{skill:rpi}} phase=review ทบทวนผลการพัฒนา ' + app.name + ' หาแผนที่อนุมัติแล้วใน .copilot-tracking/plans/ และบันทึกการเปลี่ยนแปลงของแผนนั้นใน .copilot-tracking/changes/ จากนั้นอ่านโค้ดในโฟลเดอร์นี้ ตรวจงานเทียบกับแผนและรายการเกณฑ์การยอมรับ แล้วรายงานประเด็นที่พบเป็นรายการ RV ห้ามแก้ไขไฟล์ซอร์สโค้ดใด ๆ'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to read files, run commands, or write files in your practice folder. Read each prompt before you allow it.',
              vi: 'Copilot có thể xin phép đọc tệp, chạy lệnh hoặc ghi tệp trong thư mục thực hành của bạn. Hãy đọc từng yêu cầu trước khi cho phép.',
              ko: 'Copilot이 실습 폴더에서 파일을 읽거나 쓰고 명령을 실행할 권한을 요청할 수 있습니다. 허용하기 전에 각 요청을 읽으세요.',
              th: 'Copilot อาจขอสิทธิ์อ่านไฟล์ เรียกใช้คำสั่ง หรือเขียนไฟล์ในโฟลเดอร์ฝึก อ่านคำขอแต่ละรายการก่อนอนุญาต'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot saves a review log under `.copilot-tracking/reviews/logs/<date>/`, with a name like `<slug>-review.md`, and summarizes the findings in the chat. Review reports; it does not change your code.',
              vi: 'Copilot lưu một nhật ký review trong `.copilot-tracking/reviews/logs/<date>/`, với tên như `<slug>-review.md`, và tóm tắt các phát hiện trong cuộc chat. Review chỉ báo cáo; nó không thay đổi code của bạn.',
              ko: 'Copilot은 `.copilot-tracking/reviews/logs/<date>/`에 `<slug>-review.md`와 같은 이름으로 검토 기록을 저장하고 채팅에 발견 사항을 요약합니다. 검토 단계에서는 보고만 하고 코드는 변경하지 않습니다.',
              th: 'Copilot เก็บบันทึกการทบทวนไว้ใน `.copilot-tracking/reviews/logs/<date>/` ด้วยชื่อเช่น `<slug>-review.md` และสรุปประเด็นที่พบในแชต ขั้นทบทวนจะรายงานผลเท่านั้น ไม่แก้ไขโค้ด'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다를 때', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'File names and wording may differ: HVE Core changes quickly. If Copilot asks which plan or which files to review, name the plan for Contoso Workshop Assistant and the files in this folder.',
              vi: 'Tên tệp và cách diễn đạt có thể khác: HVE Core thay đổi rất nhanh. Nếu Copilot hỏi review kế hoạch nào hoặc tệp nào, hãy nêu rõ tên kế hoạch của Contoso Workshop Assistant và các tệp trong thư mục này.',
              ko: 'HVE Core는 빠르게 바뀌므로 파일 이름과 표현이 다를 수 있습니다. Copilot이 어떤 계획이나 파일을 검토할지 물으면 Contoso Workshop Assistant 계획과 이 폴더의 파일을 지정하세요.',
              th: 'ชื่อไฟล์และถ้อยคำอาจต่างออกไปเพราะ HVE Core เปลี่ยนแปลงเร็ว หาก Copilot ถามว่าจะทบทวนแผนหรือไฟล์ใด ให้ระบุแผนของ Contoso Workshop Assistant และไฟล์ในโฟลเดอร์นี้'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'In a run you drive yourself, Copilot may also walk through the findings with you, one at a time, and ask whether to accept, reject or defer each. If it does, answer there: it records your choices in the log, and the next steps still apply. This is the moment the module calls "deciding".',
              vi: 'Khi bạn tự điều phối lần chạy, Copilot có thể cùng bạn xem xét từng phát hiện và hỏi bạn muốn chấp nhận, từ chối hay để lại xử lý sau. Hãy trả lời ngay khi được hỏi để Copilot ghi lựa chọn của bạn vào nhật ký. Sau đó, bạn vẫn thực hiện các bước tiếp theo như thường lệ. Đây chính là bước “ra quyết định” trong module này.',
              ko: '직접 실행할 때는 Copilot이 발견 사항을 하나씩 함께 살펴보며 수락, 거부, 보류 중에서 선택하라고 할 수도 있습니다. 이 경우 그 자리에서 답하세요. 선택 내용이 기록에 남고 이후 단계도 그대로 진행하면 됩니다. 이 모듈에서 말하는 ‘결정’이 바로 이 과정입니다.',
              th: 'เมื่อคุณเป็นผู้ดำเนินการเอง Copilot อาจพาดูประเด็นที่พบทีละข้อแล้วถามว่าจะยอมรับ ปฏิเสธ หรือเลื่อนไปก่อน หากถาม ให้ตอบได้เลย Copilot จะเก็บคำตอบของคุณไว้ในบันทึกการทบทวน และคุณยังทำตามขั้นตอนถัดไปได้ตามเดิม นี่คือช่วงที่โมดูลนี้เรียกว่า “การตัดสินใจ”'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If there are no RV findings', vi: 'Nếu không có phát hiện RV nào', ko: 'RV 발견 사항이 없을 때', th: 'หากไม่พบประเด็น RV' },
            text: {
              en: 'Zero findings is a valid result, not a failed review. The log then says no `RV-xxx` finding was created, and lists any open work under **Risks, Blockers, and Residual Work**, for example manual checks a plan task still needs. If tasks are still `[ ]`, **Next Steps** may suggest `{{skill:rpi}} phase=implement plan=...` to finish them. That means "finish the open tasks", not "something is broken". You have two ways to close them:',
              vi: 'Một lần review không phát hiện vấn đề nào vẫn là một lần review hợp lệ. Khi đó, nhật ký cho biết không có phát hiện `RV-xxx` nào được tạo. Mục **Risks, Blockers, and Residual Work** liệt kê những việc còn lại, chẳng hạn như các bước kiểm tra thủ công cần làm để hoàn tất một tác vụ trong kế hoạch. Nếu vẫn còn tác vụ có dấu `[ ]`, mục **Next Steps** có thể gợi ý `{{skill:rpi}} phase=implement plan=...`. Đây là đề xuất hoàn thành các tác vụ còn lại, không phải thông báo lỗi. Bạn có hai cách để hoàn tất:',
              ko: '발견 사항이 0건인 것도 유효한 결과로, 검토에 실패한 것이 아닙니다. 이때 기록에는 `RV-xxx` 항목이 생성되지 않았다고 나오며, 계획상 아직 직접 확인해야 하는 항목 등 남은 작업은 **Risks, Blockers, and Residual Work**에 나옵니다. `[ ]`인 작업이 남아 있으면 **Next Steps**에서 `{{skill:rpi}} phase=implement plan=...` 실행을 제안할 수 있습니다. 이는 “남은 작업을 마치라”는 뜻이지 “문제가 있다”는 뜻이 아닙니다. 다음 두 가지 방법으로 마칠 수 있습니다.',
              th: 'การไม่พบประเด็นเป็นผลที่ถูกต้อง ไม่ได้แปลว่าการทบทวนล้มเหลว บันทึกจะระบุว่าไม่ได้สร้างรายการ `RV-xxx` และแสดงงานค้างใน **Risks, Blockers, and Residual Work** เช่น งานในแผนที่ยังต้องตรวจด้วยตนเอง หากยังมีงานที่เป็น `[ ]` ส่วน **Next Steps** อาจแนะนำ `{{skill:rpi}} phase=implement plan=...` เพื่อปิดงานเหล่านั้น ซึ่งหมายถึง “ทำงานที่ค้างให้เสร็จ” ไม่ใช่ “มีบางอย่างเสีย” คุณปิดงานได้สองวิธี:'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '**Send the suggested prompt.** Copilot resumes only the unticked tasks (such as `P01-T01` and `P01-T03`) and leaves finished ones alone. It may ask to drive a browser to check keyboard and themes: read each permission request. Checks it cannot do, such as a screen reader, stay open for you.',
                vi: '**Gửi prompt được gợi ý.** Copilot chỉ tiếp tục các tác vụ chưa được tích (như `P01-T01` và `P01-T03`) và giữ nguyên những tác vụ đã xong. Copilot có thể xin quyền điều khiển trình duyệt để kiểm tra thao tác bàn phím và các chế độ giao diện. Hãy đọc kỹ từng yêu cầu cấp quyền. Những mục Copilot không thể kiểm tra, chẳng hạn như thử dùng trình đọc màn hình, sẽ được để lại cho bạn tự kiểm tra.',
                ko: '**제안된 프롬프트를 보내세요.** Copilot은 아직 완료로 표시하지 않은 작업(예: `P01-T01`, `P01-T03`)만 이어서 진행하고 완료된 작업은 건드리지 않습니다. 키보드 조작과 테마를 확인하려고 브라우저 제어 권한을 요청할 수 있으니 각 요청을 읽으세요. 화면 읽기 프로그램처럼 Copilot이 확인할 수 없는 항목은 직접 확인하도록 남겨 둡니다.',
                th: '**ส่งพรอมต์ที่แนะนำ** Copilot จะทำต่อเฉพาะงานที่ยังไม่ได้ติ๊ก (เช่น `P01-T01` และ `P01-T03`) โดยไม่แตะงานที่เสร็จแล้ว อาจมีการขอควบคุมเบราว์เซอร์เพื่อทดสอบแป้นพิมพ์และธีม ให้อ่านคำขอสิทธิ์ทุกรายการ ส่วนที่ตรวจไม่ได้ เช่น โปรแกรมอ่านหน้าจอ จะเหลือไว้ให้คุณตรวจเอง'
              },
              {
                en: '**Check them yourself.** Do the manual checks and record them with the prompt in [Read the changes log](#implement-read-changes-log).',
                vi: '**Tự kiểm tra.** Kiểm tra thủ công rồi ghi lại kết quả bằng prompt ở [Đọc nhật ký thay đổi](#implement-read-changes-log).',
                ko: '**직접 확인하세요.** 수동 검사를 진행하고 [변경 기록 읽기](#implement-read-changes-log)의 프롬프트로 결과를 기록하세요.',
                th: '**ตรวจด้วยตนเอง** ตรวจรายการด้วยตนเองแล้วบันทึกผลด้วยพรอมต์ใน[อ่านบันทึกการเปลี่ยนแปลง](#implement-read-changes-log)'
              },
              {
                en: 'If either way changed source files, run this review again in a new chat before you continue, so the review matches the final code.',
                vi: 'Dù chọn cách nào, nếu tệp nguồn thay đổi, hãy chạy lại review trong cuộc chat mới trước khi tiếp tục để đảm bảo kết quả review phản ánh phiên bản code cuối cùng.',
                ko: '어떤 방법을 썼든 소스 파일이 변경됐다면 계속하기 전에 새 채팅에서 이 검토를 다시 실행해 최종 코드와 검토 결과가 일치하도록 하세요.',
                th: 'ไม่ว่าจะใช้วิธีใด หากไฟล์ซอร์สโค้ดเปลี่ยนไป ให้ทบทวนซ้ำในแชตใหม่ก่อนทำต่อ เพื่อให้ผลการทบทวนตรงกับโค้ดฉบับสุดท้าย'
              }
            ]
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các giai đoạn của RPI (tài liệu HVE)', ko: 'RPI 단계(HVE 문서)', th: 'ขั้นตอนของ RPI (เอกสาร HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'review-run-phase-review-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the review prompt and read every permission request myself.',
              vi: 'Tôi đã gửi prompt review và tự đọc mọi yêu cầu xin phép.',
              ko: '검토 프롬프트를 보내고 권한 요청을 빠짐없이 직접 읽었습니다.',
              th: 'ฉันส่งพรอมต์สำหรับขั้นทบทวนและอ่านคำขอสิทธิ์ทุกรายการด้วยตนเองแล้ว'
            }
          },
          {
            type: 'check',
            id: 'review-run-phase-review-log',
            kind: 'verify',
            label: {
              en: 'A review log exists under `.copilot-tracking/reviews/logs/`.',
              vi: 'Có một nhật ký review trong `.copilot-tracking/reviews/logs/`.',
              ko: '`.copilot-tracking/reviews/logs/`에 검토 기록이 있습니다.',
              th: 'มีบันทึกการทบทวนใน `.copilot-tracking/reviews/logs/`'
            }
          }
        ]
      },
      {
        id: 'review-read-log',
        title: { en: 'Read the review log', vi: 'Đọc nhật ký review', ko: '검토 기록 읽기', th: 'อ่านบันทึกการทบทวน' },
        why: {
          en: 'The log is the evidence: it shows what was found, how serious it is, and whether the review itself finished.',
          vi: 'Nhật ký cung cấp bằng chứng về các vấn đề đã phát hiện, mức độ nghiêm trọng của chúng và việc review đã hoàn tất hay chưa.',
          ko: '검토 기록이 증거입니다. 무엇을 발견했고 얼마나 심각한지, 검토 자체가 끝났는지를 보여 줍니다.',
          th: 'บันทึกคือหลักฐานที่แสดงว่าพบอะไร ร้ายแรงแค่ไหน และการทบทวนเสร็จสิ้นหรือไม่'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide and the review log saved in a Copilot app practice run, which was Conformant with zero findings. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn về skill RPI và nhật ký review lưu trong lần chạy thử trên ứng dụng Copilot. Kết quả là Conformant, không có phát hiện nào. Chưa chạy thử trên CLI và VS Code.',
            'RPI 스킬 가이드와 Copilot 앱 실습에서 저장된 검토 기록을 대조해 확인했습니다. 검토 결과는 Conformant였고 발견 사항은 0건이었습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจสอบกับคู่มือสกิล RPI และบันทึกการทบทวนจากการทดลองใช้แอป Copilot แล้ว ผลคือ Conformant โดยไม่พบประเด็นใด ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open `.copilot-tracking/reviews/logs/`, then the newest date folder, then the file whose name ends in `-review.md`.',
                vi: 'Mở `.copilot-tracking/reviews/logs/`, rồi mở thư mục ngày mới nhất, rồi mở tệp có tên kết thúc bằng `-review.md`.',
                ko: '`.copilot-tracking/reviews/logs/`를 열고 날짜가 가장 최근인 폴더에서 이름이 `-review.md`로 끝나는 파일을 여세요.',
                th: 'เปิด `.copilot-tracking/reviews/logs/` แล้วเปิดโฟลเดอร์วันที่ล่าสุด จากนั้นเปิดไฟล์ที่ชื่อลงท้ายด้วย `-review.md`'
              },
              {
                en: 'Find the execution status and the outcome in the summary.',
                vi: 'Tìm trạng thái thực thi (execution status) và kết quả (outcome) trong phần tóm tắt.',
                ko: '요약에서 실행 상태와 결과를 찾으세요.',
                th: 'หาสถานะการดำเนินงานและผลลัพธ์ในส่วนสรุป'
              },
              {
                en: 'Read each finding. Each has an ID such as `RV-001`, usually with a severity and the evidence behind it.',
                vi: 'Đọc từng phát hiện. Mỗi phát hiện có một ID như `RV-001`, thường kèm mức độ nghiêm trọng và bằng chứng đi cùng.',
                ko: '발견 사항을 하나씩 읽으세요. 각 항목에는 `RV-001` 같은 ID가 있고 보통 심각도와 근거도 함께 나옵니다.',
                th: 'อ่านประเด็นที่พบทีละข้อ แต่ละข้อมี ID เช่น `RV-001` และมักมีระดับความรุนแรงกับหลักฐานประกอบ'
              }
            ]
          },
          {
            type: 'table',
            head: [{ en: 'Term', vi: 'Thuật ngữ', ko: '용어', th: 'คำศัพท์' }, { en: 'What it tells you', vi: 'Ý nghĩa', ko: '알 수 있는 내용', th: 'สิ่งที่บอกให้ทราบ' }],
            rows: [
              [
                { en: 'Execution status: `Complete`, `Partial`, `Blocked` or `Not produced`', vi: 'Trạng thái thực thi: `Complete`, `Partial`, `Blocked` hoặc `Not produced`', ko: '실행 상태: `Complete`, `Partial`, `Blocked` 또는 `Not produced`', th: 'สถานะการดำเนินงาน: `Complete`, `Partial`, `Blocked` หรือ `Not produced`' },
                { en: 'Whether the review itself ran to the end. Anything other than `Complete` means some areas were not checked.', vi: 'Cho biết lần review đã hoàn tất chưa. Nếu trạng thái không phải `Complete` thì vẫn có phần chưa được kiểm tra.', ko: '검토가 끝까지 실행됐는지 알려 줍니다. `Complete`가 아니면 확인하지 못한 부분이 있다는 뜻입니다.', th: 'บอกว่าการทบทวนดำเนินไปจนจบหรือไม่ สถานะอื่นนอกจาก `Complete` หมายความว่ายังมีบางส่วนที่ไม่ได้ตรวจ' }
              ],
              [
                { en: 'Outcome', vi: 'Kết quả (outcome)', ko: '결과', th: 'ผลลัพธ์' },
                { en: 'What the review concluded about your work.', vi: 'Kết luận của lần review về công việc của bạn.', ko: '검토에서 내 작업에 대해 내린 결론입니다.', th: 'ข้อสรุปจากการทบทวนงานของคุณ' }
              ],
              [
                { en: '`RV-xxx` finding', vi: 'Phát hiện `RV-xxx`', ko: '`RV-xxx` 발견 사항', th: 'ประเด็น `RV-xxx` ที่พบ' },
                { en: 'One issue the reviewer found, with the evidence behind it.', vi: 'Một vấn đề người review tìm thấy, kèm bằng chứng.', ko: '검토자가 발견한 문제 한 건과 이를 뒷받침하는 근거입니다.', th: 'ปัญหาหนึ่งข้อที่ผู้ทบทวนพบพร้อมหลักฐานประกอบ' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'Execution status and outcome are kept apart on purpose. A review can be `Complete` and still report problems. A `Partial` review with few findings is not an all-clear: it covered only part of the work. If the status is not `Complete`, read the limitations section of the log to see what was missed, then send the review prompt again and name the plan and the files, or ask Copilot what blocked it.',
              vi: 'Trạng thái thực thi và kết quả được tách riêng vì chúng cho biết hai điều khác nhau. Một lần review có thể có trạng thái `Complete` mà vẫn phát hiện vấn đề. Nếu trạng thái là `Partial`, ít phát hiện không có nghĩa là mọi thứ đều ổn: chỉ một phần công việc đã được kiểm tra. Nếu trạng thái không phải `Complete`, hãy đọc phần hạn chế (limitations) trong nhật ký để biết phần nào chưa được kiểm tra. Sau đó, gửi lại prompt review và nêu rõ kế hoạch cùng các tệp cần review, hoặc hỏi Copilot điều gì khiến lần review không thể hoàn tất.',
              ko: '실행 상태와 결과는 의도적으로 구분합니다. 검토가 `Complete`여도 문제가 보고될 수 있습니다. `Partial`인 검토에서 발견 사항이 적다고 안심하지 마세요. 작업의 일부만 살펴본 것입니다. 상태가 `Complete`가 아니라면 기록의 제한 사항 섹션에서 빠진 부분을 확인하세요. 그런 다음 계획과 파일을 명시해 검토 프롬프트를 다시 보내거나 무엇이 검토를 막았는지 Copilot에 물어보세요.',
              th: 'สถานะการดำเนินงานกับผลลัพธ์แยกกันโดยตั้งใจ แม้สถานะจะเป็น `Complete` ก็ยังอาจพบปัญหาได้ การทบทวนแบบ `Partial` ที่พบเพียงไม่กี่ข้อไม่ได้แปลว่าทุกอย่างเรียบร้อย เพราะตรวจงานแค่บางส่วน หากสถานะไม่ใช่ `Complete` ให้อ่านส่วนข้อจำกัดในบันทึกเพื่อดูว่าขาดอะไร แล้วส่งพรอมต์ทบทวนอีกครั้งโดยระบุแผนและไฟล์ หรือถาม Copilot ว่าติดขัดที่ใด'
            }
          },
          {
            type: 'expect',
            scene: 'review-findings',
            text: {
              en: 'You see findings numbered `RV-001`, `RV-002` and so on, plus an execution status and an outcome. Your findings will be different from the picture. A short list is a valid result. If your headings or wording differ, that is fine.',
              vi: 'Bạn thấy các phát hiện được đánh số `RV-001`, `RV-002`, v.v., cùng trạng thái thực thi và kết quả. Các phát hiện của bạn sẽ khác ảnh minh họa. Một danh sách ngắn cũng là kết quả hợp lệ. Nếu tiêu đề hoặc cách diễn đạt khác đi cũng không sao.',
              ko: '`RV-001`, `RV-002` 등 번호가 붙은 발견 사항과 실행 상태, 결과가 보입니다. 실제 발견 사항은 그림과 다를 겁니다. 목록이 짧아도 유효한 결과입니다. 제목이나 표현이 달라도 괜찮습니다.',
              th: 'คุณจะเห็นประเด็นที่มีหมายเลข `RV-001`, `RV-002` และอื่น ๆ พร้อมสถานะการดำเนินงานและผลลัพธ์ ประเด็นที่คุณพบจะต่างจากภาพ รายการสั้นก็เป็นผลที่ถูกต้อง หัวข้อหรือถ้อยคำต่างกันได้'
            }
          },
          {
            type: 'check',
            id: 'review-read-log-read',
            kind: 'requirement',
            label: {
              en: 'I read every `RV-xxx` finding in the review log.',
              vi: 'Tôi đã đọc mọi phát hiện `RV-xxx` trong nhật ký review.',
              ko: '검토 기록의 `RV-xxx` 발견 사항을 모두 읽었습니다.',
              th: 'ฉันอ่านประเด็น `RV-xxx` ทุกข้อในบันทึกการทบทวนแล้ว'
            }
          },
          {
            type: 'check',
            id: 'review-read-log-status',
            kind: 'verify',
            label: {
              en: 'I found both the execution status and the outcome in the review log.',
              vi: 'Tôi đã tìm thấy cả trạng thái thực thi và kết quả trong nhật ký review.',
              ko: '검토 기록에서 실행 상태와 결과를 모두 찾았습니다.',
              th: 'ฉันพบทั้งสถานะการดำเนินงานและผลลัพธ์ในบันทึกการทบทวน'
            }
          }
        ]
      },
      {
        id: 'review-decide-findings',
        title: { en: 'Decide: fix now or defer', vi: 'Quyết định: sửa ngay hay để sau', ko: '결정하기: 지금 수정할지 보류할지', th: 'ตัดสินใจว่าจะแก้ตอนนี้หรือเลื่อนไปก่อน' },
        why: {
          en: 'Findings are advice, and you own the decision about what is worth fixing now.',
          vi: 'Các phát hiện chỉ mang tính tham khảo. Bạn quyết định vấn đề nào đáng sửa ngay.',
          ko: '발견 사항은 조언입니다. 무엇을 지금 수정할 가치가 있는지는 직접 결정하세요.',
          th: 'ประเด็นที่พบเป็นเพียงคำแนะนำ คุณเป็นผู้ตัดสินใจว่าเรื่องใดคุ้มที่จะแก้ตอนนี้'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Go through the findings one by one. For each, choose **fix now** or **defer**, and write one line in your own words that says why. A notes file, a sticky note or the chat all work.',
              vi: 'Xem xét lần lượt từng phát hiện. Với mỗi phát hiện, hãy chọn **sửa ngay** hoặc **để sau**, và viết một dòng bằng lời của bạn nêu lý do. Một tệp ghi chú, một tờ giấy nhớ hay chính cuộc chat đều được.',
              ko: '발견 사항을 하나씩 살펴보세요. 각 항목에 대해 **지금 수정** 또는 **보류**를 선택하고 이유를 자신의 말로 한 줄씩 적으세요. 메모 파일, 포스트잇, 채팅 중 어디에 적어도 됩니다.',
              th: 'พิจารณาทีละประเด็น เลือก **แก้ตอนนี้** หรือ **เลื่อนไปก่อน** แล้วเขียนเหตุผลหนึ่งบรรทัดด้วยคำพูดของคุณเอง จะจดในไฟล์บันทึกย่อ กระดาษโน้ต หรือแชตก็ได้'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '**Fix now** when the finding breaks an acceptance item, or when it is small and clearly inside the plan.',
                vi: '**Sửa ngay** nếu vấn đề khiến ứng dụng không đạt một mục nghiệm thu, hoặc nếu đó là vấn đề nhỏ và rõ ràng nằm trong phạm vi kế hoạch.',
                ko: '인수 기준을 충족하지 못하게 하는 문제이거나 작고 분명히 계획 범위에 속하는 문제라면 **지금 수정**하세요.',
                th: 'เลือก **แก้ตอนนี้** หากประเด็นนั้นทำให้ไม่ผ่านเกณฑ์การยอมรับ หรือเป็นเรื่องเล็กที่อยู่ในขอบเขตแผนอย่างชัดเจน'
              },
              {
                en: '**Defer** when it is a matter of taste, outside the acceptance list, or big enough to deserve its own plan phase.',
                vi: '**Để sau** nếu đó là vấn đề về sở thích cá nhân, nằm ngoài danh sách nghiệm thu hoặc đủ lớn để cần một giai đoạn riêng trong kế hoạch.',
                ko: '취향의 문제이거나 인수 기준에 없거나 계획에 별도 단계가 필요할 만큼 규모가 크면 **보류**하세요.',
                th: 'เลือก **เลื่อนไปก่อน** หากเป็นเรื่องความชอบส่วนตัว อยู่นอกเกณฑ์การยอมรับ หรือใหญ่พอที่ควรแยกเป็นอีกขั้นในแผน'
              },
              {
                en: '**Not sure?** Ask Copilot to show the code behind that finding, then decide.',
                vi: '**Chưa chắc?** Hãy nhờ Copilot chỉ ra đoạn code làm căn cứ cho phát hiện đó, rồi quyết định.',
                ko: '**잘 모르겠나요?** Copilot에 해당 발견 사항의 근거가 되는 코드를 보여 달라고 한 뒤 결정하세요.',
                th: '**ยังไม่แน่ใจใช่ไหม** ขอให้ Copilot แสดงโค้ดที่เป็นที่มาของประเด็นนั้น แล้วค่อยตัดสินใจ'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Made-up examples of decision notes, to show the level of detail:',
              vi: 'Các ghi chú quyết định giả định sau đây minh họa mức độ chi tiết cần có:',
              ko: '얼마나 자세히 적으면 되는지 보여 주는 가상의 결정 메모 예시입니다.',
              th: 'ตัวอย่างบันทึกการตัดสินใจสมมติเพื่อให้เห็นว่าควรเขียนละเอียดแค่ไหน:'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '`RV-001`: fix now. After a room question, the parking answer still cites `agenda.md`.',
                vi: '`RV-001`: sửa ngay. Sau câu hỏi phòng học, câu trả lời về bãi xe vẫn dẫn nguồn `agenda.md`.',
                ko: '`RV-001`: 지금 수정. 강의실을 물은 뒤 주차에 대해 질문하면 답변에 여전히 `agenda.md`가 출처로 표시된다.',
                th: '`RV-001`: แก้ตอนนี้ หลังจากถามเรื่องห้องแล้ว คำตอบเรื่องที่จอดรถยังอ้างอิง `agenda.md` อยู่'
              },
              {
                en: '`RV-002`: defer, because it is a design preference and not in the acceptance list.',
                vi: '`RV-002`: để sau, vì đó là sở thích về thiết kế và không nằm trong danh sách nghiệm thu.',
                ko: '`RV-002`: 보류. 디자인 취향의 문제이며 인수 기준에 없다.',
                th: '`RV-002`: เลื่อนไปก่อน เพราะเป็นความชอบด้านการออกแบบและไม่อยู่ในเกณฑ์การยอมรับ'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'The reviewer can be wrong or too eager. You know what your project is for, so the decision is yours.',
              vi: 'Người review có thể nhận định sai hoặc đề xuất sửa quá nhiều. Bạn hiểu rõ mục đích của dự án nên chính bạn là người quyết định.',
              ko: '검토자도 틀리거나 필요 이상으로 많은 수정을 제안할 수 있습니다. 프로젝트의 목적을 아는 사람은 바로 여러분이니 직접 결정하세요.',
              th: 'ผู้ทบทวนอาจเข้าใจผิดหรือเสนอให้แก้มากเกินไป คุณรู้ว่าโครงการนี้มีไว้ทำอะไร จึงเป็นคนตัดสินใจ'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'No findings? That is a valid result. Note it, check that the execution status is `Complete`, and carry on. Do not ask Copilot to invent findings.',
              vi: 'Không có phát hiện nào? Đó là một kết quả hợp lệ. Hãy ghi lại, kiểm tra trạng thái thực thi là `Complete` rồi đi tiếp. Đừng nhờ Copilot bịa ra phát hiện.',
              ko: '발견 사항이 없나요? 그것도 유효한 결과입니다. 그렇게 기록하고 실행 상태가 `Complete`인지 확인한 뒤 계속하세요. Copilot에 발견 사항을 지어내라고 하지 마세요.',
              th: 'ไม่พบประเด็นเลยใช่ไหม นั่นก็เป็นผลที่ถูกต้อง ให้จดไว้ ตรวจว่าสถานะเป็น `Complete` แล้วทำต่อ อย่าขอให้ Copilot แต่งประเด็นขึ้นมา'
            }
          },
          {
            type: 'check',
            id: 'review-decide-findings-notes',
            kind: 'requirement',
            label: {
              en: 'I wrote a decision for each finding, fix now or defer, with a reason in my own words (or I noted that there were no findings).',
              vi: 'Tôi đã viết quyết định cho từng phát hiện, sửa ngay hoặc để sau, kèm lý do bằng lời của mình (hoặc tôi ghi lại rằng không có phát hiện nào).',
              ko: '발견 사항마다 지금 수정할지 보류할지 결정하고 이유를 내 말로 적었습니다. 발견 사항이 없다면 없다고 기록했습니다.',
              th: 'ฉันจดการตัดสินใจของแต่ละข้อว่าจะแก้ตอนนี้หรือเลื่อนไปก่อน พร้อมเหตุผลด้วยคำพูดของตนเอง (หรือจดไว้ว่าไม่พบประเด็นใด)'
            }
          },
          {
            type: 'check',
            id: 'review-decide-findings-list',
            kind: 'verify',
            label: {
              en: 'I can name which findings I will fix now and which I defer.',
              vi: 'Tôi nêu được phát hiện nào tôi sẽ sửa ngay và phát hiện nào tôi để sau.',
              ko: '어떤 발견 사항을 지금 수정하고 어떤 것을 보류할지 말할 수 있습니다.',
              th: 'ฉันบอกได้ว่าประเด็นใดจะแก้ตอนนี้และประเด็นใดจะเลื่อนไปก่อน'
            }
          }
        ]
      },
      {
        id: 'review-fix-accepted',
        title: { en: 'Fix the accepted findings', vi: 'Khắc phục các vấn đề đã đồng ý sửa', ko: '수락한 발견 사항 수정하기', th: 'แก้ประเด็นที่ยอมรับ' },
        why: {
          en: 'Fixing only what you accepted keeps the change small, and checking again proves the app still works.',
          vi: 'Chỉ sửa những vấn đề bạn đã chấp nhận để giới hạn phạm vi thay đổi. Sau đó, hãy kiểm tra lại để xác nhận ứng dụng vẫn hoạt động.',
          ko: '수락한 항목만 수정하면 변경 범위를 작게 유지할 수 있고, 다시 확인하면 앱이 여전히 작동하는지 입증할 수 있습니다.',
          th: 'การแก้เฉพาะข้อที่ยอมรับช่วยจำกัดขอบเขตการเปลี่ยนแปลง และการตรวจซ้ำยืนยันว่าแอปยังทำงานได้'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In the prompt, replace the placeholder with the IDs of the findings you decided to fix now. Leave out the deferred ones.',
                vi: 'Trong prompt, thay phần giữ chỗ bằng ID của các phát hiện bạn đã quyết định sửa ngay. Không đưa vào các ID của những phát hiện bạn để lại xử lý sau.',
                ko: '프롬프트의 자리표시자를 지금 수정하기로 한 항목의 ID로 바꾸세요. 보류한 항목은 제외하세요.',
                th: 'แทนที่ข้อความตัวอย่างในพรอมต์ด้วย ID ของประเด็นที่ตัดสินใจแก้ตอนนี้ ไม่ต้องใส่ข้อที่เลื่อนไว้'
              },
              {
                en: 'Send the prompt and read each permission request.',
                vi: 'Gửi prompt và đọc từng yêu cầu xin phép.',
                ko: '프롬프트를 보내고 권한 요청을 하나씩 읽으세요.',
                th: 'ส่งพรอมต์แล้วอ่านคำขอสิทธิ์แต่ละรายการ'
              },
              {
                en: 'When Copilot finishes, reopen `index.html` or refresh the page.',
                vi: 'Khi Copilot xong, mở lại `index.html` hoặc tải lại trang.',
                ko: 'Copilot이 작업을 마치면 `index.html`을 다시 열거나 페이지를 새로 고치세요.',
                th: 'เมื่อ Copilot ทำเสร็จ ให้เปิด `index.html` อีกครั้งหรือรีเฟรชหน้า'
              },
              {
                en: 'Go through the acceptance list again, as in [Check the acceptance list by hand](#implement-check-acceptance).',
                vi: 'Kiểm tra lại từng mục trong danh sách nghiệm thu, như ở bước [Tự kiểm tra danh sách nghiệm thu](#implement-check-acceptance).',
                ko: '[인수 기준을 직접 확인하기](#implement-check-acceptance)에서처럼 인수 기준을 다시 하나씩 확인하세요.',
                th: 'ตรวจรายการเกณฑ์การยอมรับอีกครั้งตามขั้นตอนใน[ตรวจรายการเกณฑ์การยอมรับด้วยตนเอง](#implement-check-acceptance)'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Fix prompt', vi: 'Prompt sửa lỗi', ko: '수정 프롬프트', th: 'พรอมต์สำหรับแก้ไข' },
            text: {
              en: 'Fix only the review findings I accepted: <RV IDs, for example RV-001 and RV-003>. They are described in the review log under .copilot-tracking/reviews/logs/. Do not change anything else, and leave the findings I deferred alone. Do not commit: I will commit myself. When you finish, list what you changed for each finding and anything you could not check.',
              vi: 'Chỉ sửa các vấn đề tôi đã chấp nhận sau khi review: <các ID RV, ví dụ RV-001 và RV-003>. Chúng được mô tả trong nhật ký review ở .copilot-tracking/reviews/logs/. Không thay đổi bất cứ thứ gì khác, kể cả các vấn đề tôi để lại xử lý sau. Không commit: tôi sẽ tự commit. Khi xong, hãy liệt kê bạn đã thay đổi gì cho từng phát hiện và những gì bạn không tự kiểm tra được.',
              ko: '검토에서 제가 수락한 항목만 수정해 주세요: <RV ID 목록, 예: RV-001과 RV-003>. 자세한 내용은 .copilot-tracking/reviews/logs/의 검토 기록에 있습니다. 다른 부분은 변경하지 말고 보류한 항목도 그대로 두세요. 커밋은 제가 직접 할 테니 하지 마세요. 마치면 항목별 변경 사항과 확인하지 못한 내용을 나열하세요.',
              th: 'แก้เฉพาะประเด็นจากการทบทวนที่ฉันยอมรับ: <ID ของ RV เช่น RV-001 และ RV-003> ดูรายละเอียดในบันทึกการทบทวนที่ .copilot-tracking/reviews/logs/ อย่าเปลี่ยนอย่างอื่นและอย่าแตะข้อที่ฉันเลื่อนไว้ ห้ามคอมมิต ฉันจะคอมมิตเอง เมื่อเสร็จแล้วให้ระบุสิ่งที่แก้ไขในแต่ละข้อและสิ่งที่ตรวจสอบไม่ได้'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to edit files again. Read each request. If a change touches a finding you deferred, say no.',
              vi: 'Copilot có thể lại xin phép sửa tệp. Hãy đọc từng yêu cầu. Nếu một thay đổi ảnh hưởng đến vấn đề bạn đã để sau, hãy từ chối.',
              ko: 'Copilot이 파일 편집 권한을 다시 요청할 수 있습니다. 각 요청을 읽고 보류한 항목에 영향을 주는 변경은 거부하세요.',
              th: 'Copilot อาจขอสิทธิ์แก้ไขไฟล์อีกครั้ง อ่านทุกคำขอ หากการเปลี่ยนแปลงกระทบข้อที่คุณเลื่อนไว้ ให้ปฏิเสธ'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'This is a quick fix made directly, so it is not recorded in a changes log. A big or risky fix is not a quick prompt: defer it and let Follow-up turn it into a plan phase (see the last step of this module), so a later Implement phase records it. If you deferred every finding, skip the prompt and just re-run the checks.',
              vi: 'Đây là cách sửa nhanh, trực tiếp nên thay đổi sẽ không được ghi vào nhật ký thay đổi. Với những thay đổi lớn hoặc có rủi ro, đừng dùng prompt sửa nhanh. Hãy để lại xử lý sau và dùng Follow-up để thêm một giai đoạn vào kế hoạch (xem bước cuối của module này). Như vậy, thay đổi sẽ được ghi lại trong lần chạy Implement sau. Nếu bạn quyết định để tất cả các phát hiện lại xử lý sau, hãy bỏ qua prompt và chỉ chạy lại các bước kiểm tra.',
              ko: '이렇게 바로 처리하는 간단한 수정은 변경 기록에 남지 않습니다. 규모가 크거나 위험한 수정은 짧은 프롬프트로 처리하지 마세요. 보류한 뒤 후속 조치에서 계획의 한 단계로 추가해(이 모듈의 마지막 단계 참조) 이후 구현 단계에서 기록되도록 하세요. 모든 항목을 보류했다면 프롬프트는 건너뛰고 검사만 다시 실행하세요.',
              th: 'นี่เป็นการแก้เล็กน้อยโดยตรง จึงไม่ลงในบันทึกการเปลี่ยนแปลง หากงานใหญ่หรือเสี่ยง อย่าแก้ด้วยพรอมต์สั้น ๆ ให้เลื่อนไว้แล้วใช้ขั้นติดตามผลเพิ่มเป็นขั้นหนึ่งในแผน (ดูขั้นตอนสุดท้ายของโมดูลนี้) เพื่อให้ขั้นพัฒนาครั้งถัดไปบันทึกไว้ หากเลื่อนทุกข้อ ให้ข้ามพรอมต์และตรวจซ้ำเท่านั้น'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot changes only the files needed for the accepted findings and tells you what it changed for each one. If a fix does not work, say what you saw and ask again.',
              vi: 'Copilot chỉ thay đổi các tệp cần thiết cho những phát hiện đã chấp nhận và cho bạn biết đã đổi gì cho từng phát hiện. Nếu một bản sửa chưa hiệu quả, hãy nói bạn thấy gì rồi nhờ lại.',
              ko: 'Copilot은 수락한 항목에 필요한 파일만 변경하고 항목별로 무엇을 바꿨는지 알려 줍니다. 수정해도 문제가 해결되지 않으면 직접 본 결과를 알려 주고 다시 요청하세요.',
              th: 'Copilot จะแก้เฉพาะไฟล์ที่จำเป็นสำหรับข้อที่ยอมรับ และแจ้งว่าแต่ละข้อเปลี่ยนอะไรบ้าง หากแก้แล้วยังไม่ได้ผล ให้บอกสิ่งที่เห็นแล้วขอให้แก้อีกครั้ง'
            }
          },
          {
            type: 'check',
            id: 'review-fix-accepted-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the fix prompt for my accepted findings, or nothing needed fixing.',
              vi: 'Tôi đã gửi prompt sửa lỗi cho các phát hiện đã chấp nhận, hoặc không có gì cần sửa.',
              ko: '수락한 항목에 대해 수정 프롬프트를 보냈거나 수정할 내용이 없었습니다.',
              th: 'ฉันส่งพรอมต์ให้แก้ประเด็นที่ยอมรับแล้ว หรือไม่มีอะไรต้องแก้'
            }
          },
          {
            type: 'check',
            id: 'review-fix-accepted-recheck',
            kind: 'verify',
            label: {
              en: 'I went through all ' + total + ' acceptance items again and they still pass.',
              vi: 'Tôi đã kiểm tra lại cả ' + total + ' mục nghiệm thu và vẫn đạt tất cả các mục.',
              ko: '인수 기준 ' + total + '개를 모두 다시 확인했고 여전히 모두 통과합니다.',
              th: 'ฉันตรวจเกณฑ์การยอมรับทั้ง ' + total + ' ข้ออีกครั้งแล้ว และยังผ่านทุกข้อ'
            }
          }
        ]
      },
      {
        id: 'review-commit-fixes',
        title: { en: 'Commit the fixes', vi: 'Commit các bản sửa', ko: '수정 사항 커밋하기', th: 'คอมมิตการแก้ไข' },
        why: {
          en: 'A second commit keeps the review fixes separate from the first build.',
          vi: 'Commit thứ hai giúp tách các bản sửa sau review khỏi phiên bản đầu tiên.',
          ko: '두 번째 커밋을 만들면 검토 후 수정한 내용을 처음 구현한 버전과 구분할 수 있습니다.',
          th: 'คอมมิตที่สองช่วยแยกการแก้ไขหลังทบทวนออกจากเวอร์ชันแรกที่สร้างไว้'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'If Copilot changed files, save the fixes in a new commit. If there were no findings or you deferred them all, nothing changed and you can skip the commit command.',
              vi: 'Nếu Copilot đã thay đổi tệp, hãy lưu các bản sửa vào một commit mới. Nếu không có phát hiện nào hoặc bạn đã để sau tất cả, không có gì thay đổi và bạn có thể bỏ qua lệnh commit.',
              ko: 'Copilot이 파일을 변경했다면 수정 사항을 새 커밋으로 저장하세요. 발견 사항이 없었거나 모두 보류했다면 변경된 내용이 없으니 커밋 명령을 건너뛰어도 됩니다.',
              th: 'หาก Copilot แก้ไขไฟล์ ให้บันทึกการแก้ไขในคอมมิตใหม่ หากไม่พบประเด็นหรือเลื่อนไว้ทุกข้อ ก็ไม่มีอะไรเปลี่ยนและข้ามคำสั่งคอมมิตได้'
            }
          },
          { type: 'command', label: { en: 'See what changed', vi: 'Xem những gì đã thay đổi', ko: '변경 사항 확인', th: 'ดูสิ่งที่เปลี่ยนแปลง' }, ref: 'gitStatus' },
          {
            type: 'command',
            label: { en: 'Commit the fixes', vi: 'Commit các bản sửa', ko: '수정 사항 커밋하기', th: 'คอมมิตการแก้ไข' },
            value: 'git commit -am "fix: address review findings"'
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: '`-am` only picks up files Git already tracks. If `git status` lists new files (other than `.copilot-tracking/`), run `git add -A` first.',
              vi: '`-am` chỉ đưa các thay đổi ở những tệp Git đang theo dõi vào commit. Nếu `git status` liệt kê tệp mới (ngoài `.copilot-tracking/`), hãy chạy `git add -A` trước.',
              ko: '`-am`은 Git이 이미 추적하는 파일만 포함합니다. `git status`에 `.copilot-tracking/` 외에 새 파일이 표시되면 먼저 `git add -A`를 실행하세요.',
              th: '`-am` รวมเฉพาะไฟล์ที่ Git ติดตามอยู่แล้ว หาก `git status` แสดงไฟล์ใหม่ (นอกเหนือจาก `.copilot-tracking/`) ให้เรียกใช้ `git add -A` ก่อน'
            }
          },
          { type: 'command', label: { en: 'Look at the history', vi: 'Xem lại lịch sử', ko: '기록 보기', th: 'ดูประวัติ' }, ref: 'gitLog' },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` shows your first commit and, if you fixed something, a second commit with a `fix:` message. Your messages may differ.',
              vi: '`git log --oneline` hiển thị commit đầu tiên của bạn và, nếu bạn đã sửa gì đó, một commit thứ hai với thông điệp `fix:`. Thông điệp của bạn có thể khác.',
              ko: '`git log --oneline`에 첫 커밋이 표시되고, 수정한 내용이 있다면 `fix:` 메시지가 있는 두 번째 커밋도 표시됩니다. 실제 메시지는 다를 수 있습니다.',
              th: '`git log --oneline` แสดงคอมมิตแรก และหากคุณแก้ไขงาน จะแสดงคอมมิตที่สองพร้อมข้อความ `fix:` ด้วย ข้อความของคุณอาจต่างออกไป'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: '`.copilot-tracking/` must not appear in `git status`. If `git commit` fails with `Author identity unknown`, set your Git identity as in [Module 1](#prereqs) and commit again.',
              vi: '`.copilot-tracking/` không được xuất hiện trong `git status`. Nếu `git commit` báo lỗi `Author identity unknown`, hãy cấu hình thông tin người dùng Git như ở [Module 1](#prereqs) rồi commit lại.',
              ko: '`git status`에 `.copilot-tracking/`이 표시되면 안 됩니다. `git commit`이 `Author identity unknown` 오류로 실패하면 [모듈 1](#prereqs)에서처럼 Git 사용자 정보를 설정하고 다시 커밋하세요.',
              th: '`.copilot-tracking/` ต้องไม่ปรากฏใน `git status` หาก `git commit` ไม่สำเร็จและแสดง `Author identity unknown` ให้ตั้งค่าข้อมูลผู้ใช้ Git ตาม[โมดูล 1](#prereqs) แล้วคอมมิตอีกครั้ง'
            }
          },
          {
            type: 'check',
            id: 'review-commit-fixes-committed',
            kind: 'requirement',
            label: {
              en: 'I committed my fixes, or I had nothing to commit.',
              vi: 'Tôi đã commit các bản sửa, hoặc không có gì để commit.',
              ko: '수정 사항을 커밋했거나 커밋할 내용이 없었습니다.',
              th: 'ฉันคอมมิตการแก้ไขแล้ว หรือไม่มีอะไรต้องคอมมิต'
            }
          },
          {
            type: 'check',
            id: 'review-commit-fixes-clean',
            kind: 'verify',
            label: {
              en: '`git status` shows a clean working tree and does not list `.copilot-tracking/`.',
              vi: '`git status` cho thấy thư mục làm việc không còn thay đổi nào chưa commit và không liệt kê `.copilot-tracking/`.',
              ko: '`git status`에 작업 트리에 남은 변경 사항이 없고 `.copilot-tracking/`은 표시되지 않습니다.',
              th: '`git status` แสดงว่าไม่มีการเปลี่ยนแปลงค้างอยู่ในไดเรกทอรีทำงาน และไม่แสดง `.copilot-tracking/`'
            }
          }
        ]
      },
      {
        id: 'review-refine',
        optional: true,
        title: { en: 'Optional: simplify with phase=refine', vi: 'Tùy chọn: đơn giản hóa với phase=refine', ko: '선택 사항: phase=refine으로 단순화하기', th: 'ตัวเลือกเสริม: ลดความซับซ้อนด้วย phase=refine' },
        why: {
          en: 'Refine looks for what you can take away, so the app stays small and easy to read.',
          vi: 'Refine tìm những thứ bạn có thể bỏ đi, để ứng dụng luôn nhỏ gọn và dễ đọc.',
          ko: '다듬기 단계에서는 앱을 작고 읽기 쉽게 유지하기 위해 무엇을 덜어 낼 수 있는지 찾습니다.',
          th: 'ขั้นปรับปรุงจะหาสิ่งที่ตัดออกได้เพื่อให้แอปยังมีขนาดเล็กและอ่านง่าย'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide. Optional Refine was not run in the Copilot app practice run, and the CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn về skill RPI. Trong lần chạy thử trên ứng dụng Copilot, người hướng dẫn không chạy giai đoạn Refine tùy chọn. Chưa chạy thử trên CLI và VS Code.',
            'RPI 스킬 가이드와 대조해 확인했습니다. Copilot 앱 실습에서는 선택 사항인 다듬기 단계를 실행하지 않았고, CLI와 VS Code 클라이언트에서도 실행하지 않았습니다.',
            'ตรวจสอบกับคู่มือสกิล RPI แล้ว ในการทดลองใช้แอป Copilot ไม่ได้เรียกใช้ขั้นปรับปรุงซึ่งเป็นทางเลือก และไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Refine is an optional phase that looks for ways to simplify: code, files or text you can remove, merge or shorten. It is subtractive, so it is not the place to add features.',
              vi: 'Refine là giai đoạn tùy chọn giúp tìm những đoạn code, tệp hoặc văn bản có thể bỏ, gộp hoặc rút gọn. Mục tiêu là giảm độ phức tạp, không phải thêm tính năng.',
              ko: '다듬기는 삭제하거나 합치거나 줄일 수 있는 코드, 파일, 문구를 찾아 단순화하는 선택 단계입니다. 덜어 내는 단계이므로 기능을 추가하지 않습니다.',
              th: 'ขั้นปรับปรุงเป็นทางเลือกที่ช่วยหาวิธีลดความซับซ้อน โดยมองหาโค้ด ไฟล์ หรือข้อความที่ลบ รวม หรือย่อได้ ขั้นนี้เน้นการตัดออก จึงไม่ใช่จังหวะที่จะเพิ่มฟีเจอร์'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Paste the prompt below and send it.',
                vi: 'Dán prompt bên dưới và gửi đi.',
                ko: '아래 프롬프트를 붙여넣고 보내세요.',
                th: 'วางพรอมต์ด้านล่างแล้วส่ง'
              },
              {
                en: 'Read the suggestions. They are numbered `RF-001`, `RF-002` and so on.',
                vi: 'Đọc các đề xuất. Chúng được đánh số `RF-001`, `RF-002`, v.v.',
                ko: '제안을 읽으세요. `RF-001`, `RF-002` 등 번호가 붙어 있습니다.',
                th: 'อ่านข้อเสนอแนะที่มีหมายเลข `RF-001`, `RF-002` และอื่น ๆ'
              },
              {
                en: 'Decide for each one whether to apply it or skip it, just as you did for the `RV-xxx` findings.',
                vi: 'Quyết định cho từng đề xuất là áp dụng hay bỏ qua, giống như bạn đã làm với các phát hiện `RV-xxx`.',
                ko: '`RV-xxx` 발견 사항을 다룰 때처럼 제안마다 적용할지 건너뛸지 결정하세요.',
                th: 'ตัดสินใจทีละข้อว่าจะนำไปใช้หรือข้าม เช่นเดียวกับที่ทำกับประเด็น `RV-xxx`'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Refine prompt', vi: 'Prompt tinh chỉnh', ko: '다듬기 프롬프트', th: 'พรอมต์สำหรับขั้นปรับปรุง' },
            text: {
              en: '{{skill:rpi}} phase=refine Refine the ' + app.name + ' implementation. Read the plan under .copilot-tracking/plans/, the changes log and the review log, then look at the code in this folder. Suggest only ways to simplify: code, files or text that can be removed, merged or shortened without changing behavior. Report each suggestion as an RF finding. Do not edit source files.',
              vi: '{{skill:rpi}} phase=refine Tinh chỉnh bản triển khai ' + app.name + '. Đọc kế hoạch trong .copilot-tracking/plans/, nhật ký thay đổi và nhật ký review, rồi xem code trong thư mục này. Chỉ đề xuất cách đơn giản hóa: code, tệp hoặc văn bản có thể bỏ, gộp hoặc rút gọn mà không làm thay đổi cách ứng dụng hoạt động. Báo cáo mỗi đề xuất dưới dạng một phát hiện RF. Không sửa các tệp nguồn.',
              ko: '{{skill:rpi}} phase=refine ' + app.name + ' 구현을 다듬어 주세요. .copilot-tracking/plans/의 계획과 변경 기록, 검토 기록을 읽은 뒤 이 폴더의 코드를 살펴보세요. 동작을 바꾸지 않고 삭제하거나 합치거나 줄일 수 있는 코드, 파일, 문구 등 단순화 방법만 제안하세요. 각 제안을 RF 항목으로 보고하세요. 소스 파일은 편집하지 마세요.',
              th: '{{skill:rpi}} phase=refine เสนอวิธีลดความซับซ้อนของโค้ดสำหรับ ' + app.name + ' อ่านแผนใน .copilot-tracking/plans/ บันทึกการเปลี่ยนแปลง และบันทึกการทบทวน จากนั้นดูโค้ดในโฟลเดอร์นี้ เสนอเฉพาะวิธีลดความซับซ้อน เช่น โค้ด ไฟล์ หรือข้อความที่ลบ รวม หรือย่อได้โดยไม่เปลี่ยนพฤติกรรมของแอป รายงานข้อเสนอแนะแต่ละข้อเป็นรายการ RF อย่าแก้ไขไฟล์ซอร์สโค้ด'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot saves a refinement record (a file with `refinement` in its name) under `.copilot-tracking/reviews/logs/` and lists `RF-xxx` findings. Finding nothing worth removing is a good result.',
              vi: 'Copilot lưu một bản ghi tinh chỉnh (một tệp có `refinement` trong tên) trong `.copilot-tracking/reviews/logs/` và liệt kê các phát hiện `RF-xxx`. Không tìm thấy gì đáng bỏ cũng là một kết quả tốt.',
              ko: 'Copilot은 `.copilot-tracking/reviews/logs/`에 다듬기 기록(이름에 `refinement`가 들어간 파일)을 저장하고 `RF-xxx` 발견 사항을 나열합니다. 삭제할 만한 것이 없어도 좋은 결과입니다.',
              th: 'Copilot เก็บบันทึกการปรับปรุง (ไฟล์ที่มี `refinement` ในชื่อ) ไว้ใน `.copilot-tracking/reviews/logs/` และแสดงประเด็น `RF-xxx` การไม่พบสิ่งที่ควรตัดออกก็เป็นผลลัพธ์ที่ดี'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to write the refinement record. Read each request. Treat `RF-xxx` findings like `RV-xxx` findings: decide first, change second. After any change, go through the acceptance list again and commit with a message such as `refactor: simplify answer lookup`.',
              vi: 'Copilot có thể xin phép lưu bản ghi tinh chỉnh. Hãy đọc từng yêu cầu. Hãy xem các phát hiện `RF-xxx` như các phát hiện `RV-xxx`: quyết định trước, thay đổi sau. Sau bất kỳ thay đổi nào, hãy kiểm tra lại từng mục trong danh sách nghiệm thu và commit với thông điệp như `refactor: simplify answer lookup`.',
              ko: 'Copilot이 다듬기 기록을 작성할 권한을 요청할 수 있습니다. 각 요청을 읽으세요. `RF-xxx` 발견 사항도 `RV-xxx`와 마찬가지로 먼저 결정한 뒤 변경하세요. 변경 후에는 인수 기준을 다시 확인하고 `refactor: simplify answer lookup` 같은 메시지로 커밋하세요.',
              th: 'Copilot อาจขอสิทธิ์เขียนบันทึกการปรับปรุง อ่านทุกคำขอ จัดการประเด็น `RF-xxx` เหมือน `RV-xxx` คือ ตัดสินใจก่อนแล้วค่อยแก้ไข หลังเปลี่ยนแปลงทุกครั้ง ให้ตรวจเกณฑ์การยอมรับซ้ำแล้วคอมมิตด้วยข้อความเช่น `refactor: simplify answer lookup`'
            }
          },
          {
            type: 'check',
            id: 'review-refine-file',
            kind: 'verify',
            label: {
              en: 'A refinement record exists under `.copilot-tracking/reviews/logs/`.',
              vi: 'Có một bản ghi tinh chỉnh trong `.copilot-tracking/reviews/logs/`.',
              ko: '`.copilot-tracking/reviews/logs/`에 다듬기 기록이 있습니다.',
              th: 'มีบันทึกการปรับปรุงใน `.copilot-tracking/reviews/logs/`'
            }
          },
          {
            type: 'check',
            id: 'review-refine-decided',
            kind: 'requirement',
            label: {
              en: 'I decided for each `RF-xxx` finding whether to apply or skip it.',
              vi: 'Tôi đã quyết định áp dụng hay bỏ qua cho từng phát hiện `RF-xxx`.',
              ko: '각 `RF-xxx` 항목을 적용할지 건너뛸지 결정했습니다.',
              th: 'ฉันตัดสินใจแล้วว่าจะนำประเด็น `RF-xxx` แต่ละข้อไปใช้หรือข้าม'
            }
          }
        ]
      },
      {
        id: 'review-walkthrough',
        optional: true,
        title: { en: 'Optional: walk through the code', vi: 'Tùy chọn: xem code cùng Copilot', ko: '선택 사항: 코드 살펴보기', th: 'ตัวเลือกเสริม: ดูคำอธิบายโค้ดทีละส่วน' },
        why: {
          en: 'A walkthrough helps you understand code you did not write by hand before you ship it or change it.',
          vi: 'Walkthrough giúp bạn hiểu code mà bạn không tự tay viết, trước khi phát hành hoặc thay đổi nó.',
          ko: '코드 살펴보기는 직접 작성하지 않은 코드를 배포하거나 변경하기 전에 이해하는 데 도움이 됩니다.',
          th: 'การดูคำอธิบายทีละส่วนช่วยให้คุณเข้าใจโค้ดที่ไม่ได้เขียนเองก่อนนำไปเผยแพร่หรือแก้ไข'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Walkthrough is a standalone RPI phase: Copilot explains the code and you ask questions. It saves a record under `.copilot-tracking/walkthroughs/` only if you record a decision or request a change.',
              vi: 'Walkthrough là một giai đoạn độc lập của RPI: Copilot giải thích code và bạn đặt câu hỏi. Nó chỉ lưu một bản ghi trong `.copilot-tracking/walkthroughs/` khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.',
              ko: '코드 살펴보기는 독립적인 RPI 단계로, Copilot이 코드를 설명하고 사용자가 질문합니다. 결정을 기록하거나 변경을 요청한 경우에만 `.copilot-tracking/walkthroughs/`에 기록을 저장합니다.',
              th: 'ขั้นอธิบายโค้ดเป็นขั้นอิสระของ RPI โดย Copilot อธิบายโค้ดและคุณถามคำถาม ระบบจะเก็บบันทึกใน `.copilot-tracking/walkthroughs/` เมื่อคุณบันทึกการตัดสินใจหรือขอให้เปลี่ยนแปลงเท่านั้น'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Walkthrough prompt', vi: 'Prompt walkthrough', ko: '코드 살펴보기 프롬프트', th: 'พรอมต์สำหรับอธิบายโค้ด' },
            text: {
              en: '{{skill:rpi}} phase=walkthrough In app.js, trace "Where is Lab 1?" from input to answer and citation. Then trace "Is parking free?" and show why no old source remains. Pause for questions after each section. Do not edit files.',
              vi: '{{skill:rpi}} phase=walkthrough Trong app.js, hãy giải thích luồng xử lý câu hỏi "Where is Lab 1?" từ lúc nhập đến khi hiển thị câu trả lời và nguồn trích dẫn. Làm tương tự với "Is parking free?" và giải thích vì sao không còn nguồn cũ. Dừng sau từng phần để tôi hỏi. Không sửa tệp.',
              ko: '{{skill:rpi}} phase=walkthrough app.js에서 "Where is Lab 1?"을 입력한 뒤 답변과 출처가 나오기까지의 흐름을 추적해 주세요. 이어서 "Is parking free?"의 처리 흐름을 추적하고 이전 출처가 남지 않는 이유를 보여 주세요. 각 부분을 마치면 질문을 받도록 잠시 멈추세요. 파일은 편집하지 마세요.',
              th: '{{skill:rpi}} phase=walkthrough ใน app.js ให้ไล่ดูการทำงานตั้งแต่ป้อน "Where is Lab 1?" จนได้คำตอบและแหล่งอ้างอิง จากนั้นไล่ดู "Is parking free?" และแสดงว่าทำไมแหล่งอ้างอิงเดิมจึงไม่หลงเหลืออยู่ หยุดรอคำถามหลังอธิบายแต่ละส่วน อย่าแก้ไขไฟล์'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot explains the code in small sections and waits for you. You see no new file unless you record a decision or request a change.',
              vi: 'Copilot giải thích code theo từng phần nhỏ và chờ bạn. Bạn sẽ không thấy tệp mới nào, trừ khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.',
              ko: 'Copilot은 코드를 작은 단위로 나눠 설명하고 기다립니다. 결정을 기록하거나 변경을 요청하지 않으면 새 파일이 생기지 않습니다.',
              th: 'Copilot อธิบายโค้ดทีละส่วนสั้น ๆ แล้วรอคุณ จะไม่มีไฟล์ใหม่เว้นแต่คุณบันทึกการตัดสินใจหรือขอให้เปลี่ยนแปลง'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Copilot may ask permission to read files or run a command to explain the code. Read each request before you allow it. Then try asking about one of the findings you deferred, for example: "Show me the code behind RV-002."',
              vi: 'Copilot có thể xin phép đọc tệp hoặc chạy một lệnh để giải thích code. Hãy đọc từng yêu cầu trước khi cho phép. Sau đó thử hỏi về một phát hiện bạn đã để sau, ví dụ: "Chỉ cho tôi đoạn code làm căn cứ cho RV-002."',
              ko: 'Copilot이 코드를 설명하기 위해 파일 읽기나 명령 실행 권한을 요청할 수 있습니다. 허용하기 전에 각 요청을 읽으세요. 그런 다음 보류한 항목 중 하나에 대해 질문해 보세요. 예: “RV-002의 근거가 되는 코드를 보여 주세요.”',
              th: 'Copilot อาจขอสิทธิ์อ่านไฟล์หรือเรียกใช้คำสั่งเพื่ออธิบายโค้ด อ่านทุกคำขอก่อนอนุญาต แล้วลองถามถึงประเด็นที่เลื่อนไว้สักข้อ เช่น “แสดงโค้ดที่เป็นที่มาของ RV-002 ให้ฉันดูหน่อย”'
            }
          },
          {
            type: 'check',
            id: 'review-walkthrough-asked',
            kind: 'requirement',
            label: {
              en: 'I asked Copilot to walk me through part of the code and asked at least one question of my own.',
              vi: 'Tôi đã nhờ Copilot giải thích từng bước một đoạn code và tự đặt ít nhất một câu hỏi.',
              ko: 'Copilot에 코드 일부를 단계별로 설명해 달라고 요청하고 내가 궁금한 점을 하나 이상 질문했습니다.',
              th: 'ฉันขอให้ Copilot อธิบายโค้ดบางส่วนทีละขั้นและถามคำถามของตนเองอย่างน้อยหนึ่งข้อ'
            }
          },
          {
            type: 'check',
            id: 'review-walkthrough-explained',
            kind: 'verify',
            label: {
              en: 'Copilot\'s explanation names specific functions or files of my app.',
              vi: 'Lời giải thích của Copilot nêu tên các hàm hoặc tệp cụ thể trong ứng dụng của tôi.',
              ko: 'Copilot의 설명에 내 앱의 구체적인 함수나 파일 이름이 나옵니다.',
              th: 'คำอธิบายของ Copilot ระบุชื่อฟังก์ชันหรือไฟล์ที่เจาะจงในแอปของฉัน'
            }
          }
        ]
      },
      {
        id: 'review-follow-up',
        title: { en: 'Follow-up: close the loop', vi: 'Follow-up: khép lại chu trình', ko: '후속 조치: 한 주기 마무리하기', th: 'ติดตามผล: ปิดรอบการทำงาน' },
        why: {
          en: 'Follow-up makes sure a deferred finding is not forgotten: it goes back into planning.',
          vi: 'Follow-up đưa các phát hiện chưa xử lý trở lại bước lập kế hoạch để không bỏ sót việc nào.',
          ko: '후속 조치 단계에서는 보류한 발견 사항을 계획에 다시 반영해 잊지 않도록 합니다.',
          th: 'ขั้นติดตามผลนำประเด็นที่เลื่อนไว้กลับไปวางแผนเพื่อไม่ให้ตกหล่น'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide. Follow-up ran in the Copilot app practice run as part of the full workflow in M8. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn về skill RPI. Trong lần chạy thử trên ứng dụng Copilot, Follow-up đã được thực hiện trong quy trình đầy đủ ở M8. Chưa chạy thử trên CLI và VS Code.',
            'RPI 스킬 가이드와 대조해 확인했습니다. Copilot 앱 실습에서는 M8의 전체 워크플로에 포함해 후속 조치를 실행했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจสอบกับคู่มือสกิล RPI แล้ว ในการทดลองใช้แอป Copilot ขั้นติดตามผลทำงานเป็นส่วนหนึ่งของเวิร์กโฟลว์แบบเต็มใน M8 ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Follow-up is the last phase of the core loop: Plan, Implement, Review, Follow-up. For each finding you did not fix now, decide where it goes next.',
              vi: 'Follow-up là giai đoạn cuối của chu trình cốt lõi: Plan, Implement, Review, Follow-up. Hãy quyết định cách xử lý tiếp theo cho từng phát hiện bạn chưa khắc phục trong lần này.',
              ko: '후속 조치는 계획, 구현, 검토, 후속 조치로 이어지는 핵심 주기의 마지막 단계입니다. 지금 수정하지 않은 항목마다 다음에 어떻게 처리할지 결정하세요.',
              th: 'การติดตามผลเป็นขั้นสุดท้ายของรอบหลัก ได้แก่ วางแผน พัฒนา ทบทวน และติดตามผล ให้ตัดสินใจว่าจะจัดการประเด็นที่ยังไม่ได้แก้แต่ละข้ออย่างไรต่อ'
            }
          },
          {
            type: 'table',
            head: [{ en: 'What you have', vi: 'Tình huống', ko: '현재 상황', th: 'สถานการณ์' }, { en: 'Where it goes', vi: 'Cách xử lý', ko: '다음 조치', th: 'วิธีดำเนินการต่อ' }],
            rows: [
              [
                { en: 'A finding you want to handle later (accepted or deferred), such as an `RV-xxx` or `RF-xxx`', vi: 'Một phát hiện bạn muốn xử lý sau (đã chấp nhận hoặc để sau), như `RV-xxx` hoặc `RF-xxx`', ko: '`RV-xxx` 또는 `RF-xxx` 등 나중에 처리할 발견 사항(수락 또는 보류)', th: 'ประเด็นที่ต้องการจัดการภายหลัง (ยอมรับหรือเลื่อนไว้) เช่น `RV-xxx` หรือ `RF-xxx`' },
                { en: 'Back into planning: added to the saved plan as a new `Pxx` phase', vi: 'Quay lại bước lập kế hoạch: thêm vào kế hoạch đã lưu dưới dạng một giai đoạn `Pxx` mới', ko: '계획에 다시 반영: 저장된 계획에 새 `Pxx` 단계로 추가', th: 'กลับไปวางแผน: เพิ่มเป็นขั้น `Pxx` ใหม่ในแผนที่บันทึกไว้' }
              ],
              [
                { en: 'An evidence gap: you cannot tell whether the finding is real', vi: 'Thiếu bằng chứng: bạn chưa thể xác định vấn đề được báo cáo có thực sự xảy ra không', ko: '증거 부족: 실제 문제인지 판단할 수 없음', th: 'หลักฐานไม่พอ: ยังบอกไม่ได้ว่าประเด็นที่พบเป็นปัญหาจริงหรือไม่' },
                { en: 'Research (`phase=research`)', vi: 'Research (`phase=research`)', ko: '조사(`phase=research`)', th: 'ค้นคว้า (`phase=research`)' }
              ],
              [
                { en: 'A broader redesign', vi: 'Cần thiết kế lại trên quy mô lớn hơn', ko: '더 광범위한 재설계', th: 'งานออกแบบใหม่ที่มีขอบเขตกว้างขึ้น' },
                { en: 'A separate RPI session', vi: 'Một phiên RPI riêng', ko: '별도 RPI 세션', th: 'เซสชัน RPI แยกต่างหาก' }
              ],
              [
                { en: 'Nothing left worth doing', vi: 'Không còn gì đáng làm', ko: '더 진행할 만한 일이 없음', th: 'ไม่เหลืองานที่คุ้มจะทำต่อ' },
                { en: 'Close out cleanly', vi: 'Kết thúc công việc', ko: '깔끔하게 마무리', th: 'ปิดงานให้เรียบร้อย' }
              ]
            ]
          },
          {
            type: 'steps',
            items: [
              {
                en: 'List the findings you did not fix now.',
                vi: 'Liệt kê các phát hiện bạn chưa sửa ngay.',
                ko: '지금 수정하지 않은 발견 사항을 나열하세요.',
                th: 'ระบุประเด็นที่ไม่ได้แก้ในรอบนี้'
              },
              {
                en: 'Pick a route for each one from the table.',
                vi: 'Dựa vào bảng trên, chọn cách xử lý cho từng phát hiện.',
                ko: '표에서 각 항목의 처리 방법을 선택하세요.',
                th: 'เลือกแนวทางจากตารางให้แต่ละข้อ'
              },
              {
                en: 'For the findings that go back into planning, replace the placeholder in the prompt below with their IDs and send it.',
                vi: 'Với các phát hiện quay lại bước lập kế hoạch, thay phần giữ chỗ trong prompt bên dưới bằng ID của chúng rồi gửi đi.',
                ko: '계획에 다시 반영할 항목은 아래 프롬프트의 자리표시자를 해당 ID로 바꾼 뒤 보내세요.',
                th: 'สำหรับข้อที่จะนำกลับไปวางแผน ให้แทนที่ข้อความตัวอย่างในพรอมต์ด้านล่างด้วย ID ของข้อเหล่านั้นแล้วส่ง'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Follow-up prompt', vi: 'Prompt Follow-up', ko: '후속 조치 프롬프트', th: 'พรอมต์สำหรับติดตามผล' },
            text: {
              en: '{{skill:rpi}} phase=plan Add the findings I deferred, or accepted but did not fix, to the saved ' + app.name + ' plan: <RV and RF IDs>. Read them in the review log under .copilot-tracking/reviews/logs/. Append them as new Pxx phases that continue the existing numbering, one phase per finding or group of related findings, and cite the finding IDs. Keep the phases I already completed checked. Do not change any source files.',
              vi: '{{skill:rpi}} phase=plan Thêm các phát hiện tôi đã để sau, hoặc đã chấp nhận nhưng chưa sửa, vào kế hoạch ' + app.name + ' đã lưu: <các ID RV và RF>. Đọc chúng trong nhật ký review ở .copilot-tracking/reviews/logs/. Thêm các giai đoạn Pxx mới vào cuối kế hoạch, đánh số tiếp nối các giai đoạn hiện có. Tạo một giai đoạn cho mỗi phát hiện hoặc nhóm phát hiện liên quan và ghi rõ ID của từng phát hiện. Giữ nguyên dấu tích ở các giai đoạn tôi đã hoàn thành. Không thay đổi bất kỳ tệp nguồn nào.',
              ko: '{{skill:rpi}} phase=plan 보류했거나 수락했지만 아직 수정하지 않은 항목을 저장된 ' + app.name + ' 계획에 추가해 주세요: <RV 및 RF ID>. .copilot-tracking/reviews/logs/의 검토 기록에서 해당 항목을 읽으세요. 기존 번호에 이어 새 Pxx 단계를 끝에 추가하되, 항목 하나 또는 서로 관련된 항목 묶음마다 한 단계씩 만들고 해당 ID를 명시하세요. 이미 완료한 단계의 완료 표시는 유지하세요. 소스 파일은 일절 변경하지 마세요.',
              th: '{{skill:rpi}} phase=plan เพิ่มประเด็นที่ฉันเลื่อนไว้หรือยอมรับแต่ยังไม่ได้แก้ลงในแผน ' + app.name + ' ที่บันทึกไว้: <ID ของ RV และ RF> อ่านประเด็นเหล่านี้ในบันทึกการทบทวนที่ .copilot-tracking/reviews/logs/ เพิ่มขั้น Pxx ใหม่ต่อท้ายโดยเรียงเลขต่อจากเดิม ให้แต่ละประเด็นหรือกลุ่มประเด็นที่เกี่ยวข้องกันมีหนึ่งขั้นและอ้างอิง ID ของประเด็นนั้น คงเครื่องหมายติ๊กในขั้นที่ฉันทำเสร็จแล้วไว้ ห้ามเปลี่ยนแปลงไฟล์ซอร์สโค้ดใด ๆ'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot updates the saved plan: your findings appear as new `Pxx` phases after the ones you already completed, which stay checked. You do not implement them now: the loop is closed on paper, ready for the next round.',
              vi: 'Copilot cập nhật kế hoạch đã lưu, giữ nguyên dấu tích ở các giai đoạn đã hoàn thành và thêm các phát hiện dưới dạng các giai đoạn `Pxx` mới ở cuối kế hoạch. Bạn chưa cần triển khai các giai đoạn mới. Việc cập nhật kế hoạch khép lại chu trình này và chuẩn bị cho lần tiếp theo.',
              ko: 'Copilot이 저장된 계획을 업데이트합니다. 완료한 단계는 완료 표시가 그대로 유지되고 그 뒤에 발견 사항이 새 `Pxx` 단계로 추가됩니다. 지금 구현하지는 않습니다. 문서상으로 이번 주기를 마치고 다음 주기를 준비한 것입니다.',
              th: 'Copilot อัปเดตแผนที่บันทึกไว้ โดยเพิ่มประเด็นของคุณเป็นขั้น `Pxx` ใหม่ต่อจากขั้นที่ทำเสร็จแล้ว ซึ่งยังคงมีเครื่องหมายติ๊กอยู่ คุณยังไม่ต้องลงมือทำขั้นใหม่ตอนนี้ ถือว่าปิดรอบในเอกสารและพร้อมสำหรับรอบถัดไป'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to write to the plan file. Read each request. It should not touch your source files in this phase.',
              vi: 'Copilot có thể xin phép ghi vào tệp kế hoạch. Hãy đọc từng yêu cầu. Trong giai đoạn này, Copilot không được sửa các tệp nguồn của bạn.',
              ko: 'Copilot이 계획 파일에 쓸 권한을 요청할 수 있습니다. 각 요청을 읽으세요. 이 단계에서는 소스 파일을 건드리면 안 됩니다.',
              th: 'Copilot อาจขอสิทธิ์เขียนไฟล์แผน อ่านทุกคำขอ ในขั้นนี้ Copilot ไม่ควรแตะไฟล์ซอร์สโค้ดของคุณ'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Nothing left to follow up? Skip the prompt and close out cleanly. You can still tick the checks below.',
              vi: 'Không còn gì để theo dõi? Hãy bỏ qua prompt và kết thúc công việc. Bạn vẫn có thể tích các mục kiểm tra bên dưới.',
              ko: '후속 조치가 더 필요하지 않나요? 프롬프트를 건너뛰고 깔끔하게 마무리하세요. 아래 확인란은 그래도 선택할 수 있습니다.',
              th: 'ไม่มีอะไรต้องติดตามแล้วใช่ไหม ข้ามพรอมต์แล้วปิดงานให้เรียบร้อย คุณยังติ๊กช่องด้านล่างได้'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'Next, [Full workflow](#full) handles a late room change. In the [Specialist skills tour](#skills) you review the change against your first commit.',
              vi: 'Tiếp theo, [Quy trình đầy đủ](#full) xử lý thông báo đổi phòng vào phút chót. Trong [Tham quan các skill chuyên biệt](#skills), bạn review thay đổi so với commit đầu.',
              ko: '다음 [전체 워크플로](#full)에서는 막판에 강의실이 바뀌는 상황을 처리합니다. [전문 스킬 둘러보기](#skills)에서는 이 변경 사항을 첫 커밋과 비교해 검토합니다.',
              th: 'ถัดไป [เวิร์กโฟลว์แบบเต็ม](#full) จะจัดการกับการเปลี่ยนห้องในนาทีสุดท้าย ใน[สำรวจสกิลเฉพาะทาง](#skills) คุณจะทบทวนการเปลี่ยนแปลงนี้โดยเทียบกับคอมมิตแรก'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các giai đoạn của RPI (tài liệu HVE)', ko: 'RPI 단계(HVE 문서)', th: 'ขั้นตอนของ RPI (เอกสาร HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'review-follow-up-route',
            kind: 'requirement',
            label: {
              en: 'For each finding I did not fix now, I picked a route: a new `Pxx` phase, Research, a separate RPI session, or close out.',
              vi: 'Với mỗi phát hiện chưa sửa ngay, tôi đã chọn một cách xử lý: thêm giai đoạn `Pxx` mới, Research, một phiên RPI riêng, hoặc kết thúc công việc.',
              ko: '지금 수정하지 않은 항목마다 새 `Pxx` 단계, 조사, 별도 RPI 세션, 마무리 중 하나를 선택했습니다.',
              th: 'ฉันเลือกแนวทางให้แต่ละประเด็นที่ยังไม่ได้แก้แล้ว ได้แก่ เพิ่มขั้น `Pxx` ใหม่ ค้นคว้า แยกเซสชัน RPI หรือปิดงาน'
            }
          },
          {
            type: 'check',
            id: 'review-follow-up-explain',
            kind: 'verify',
            label: {
              en: 'I can say in one sentence what Follow-up does with a deferred finding.',
              vi: 'Tôi có thể giải thích trong một câu cách Follow-up xử lý một phát hiện đã được hoãn lại.',
              ko: '후속 조치 단계에서 보류한 항목을 어떻게 처리하는지 한 문장으로 설명할 수 있습니다.',
              th: 'ฉันอธิบายได้ในประโยคเดียวว่าขั้นติดตามผลจัดการกับประเด็นที่เลื่อนไว้อย่างไร'
            }
          },
          {
            type: 'check',
            id: 'review-follow-up-phases',
            kind: 'verify',
            label: {
              en: 'If I ran the follow-up prompt, the saved plan lists my findings as new `Pxx` phases.',
              vi: 'Nếu tôi đã gửi prompt Follow-up, các phát hiện của tôi đã được thêm vào kế hoạch đã lưu dưới dạng các giai đoạn `Pxx` mới.',
              ko: '후속 조치 프롬프트를 실행했다면 저장된 계획에 내 발견 사항이 새 `Pxx` 단계로 표시됩니다.',
              th: 'หากฉันเรียกใช้พรอมต์ติดตามผลแล้ว แผนที่บันทึกไว้จะแสดงประเด็นของฉันเป็นขั้น `Pxx` ใหม่'
            }
          }
        ]
      },
    ]
  });
})(typeof window !== 'undefined' ? window : this);
