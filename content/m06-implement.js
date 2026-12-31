/* M6 Implement: run phase=implement, check the answers by hand, read the changes log, commit. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var app = HVE.spec.assistant;
  var T = HVE.text;

  // One check per acceptance item, rendered from the shared spec so the list never drifts.
  var acceptChecks = app.requirements.map(function (item, i) {
    return { type: 'check', id: 'implement-accept-' + (i + 1), kind: 'verify', label: item };
  });

  var implementPrompt = {
    en: '{{skill:rpi}} phase=implement Implement the approved plan for ' + app.name + '. Look in .copilot-tracking/plans/ and use the plan for ' + app.name + '. Work through the plan in order, tick its task checkboxes as tasks finish (never the ones that ask for a human review), and write the changes log. Stay inside the plan: if something is out of scope, record it as a follow-up item instead of doing it. At the end, list anything you could not check yourself.',
    vi: '{{skill:rpi}} phase=implement Triển khai kế hoạch đã duyệt cho ' + app.name + '. Hãy tìm trong .copilot-tracking/plans/ và dùng kế hoạch của ' + app.name + '. Thực hiện các tác vụ theo thứ tự trong kế hoạch. Hoàn thành tác vụ nào thì tích vào ô tương ứng, nhưng tuyệt đối không tích những ô yêu cầu con người review. Hãy ghi nhật ký thay đổi. Chỉ làm trong phạm vi kế hoạch: nếu có việc nằm ngoài phạm vi, hãy ghi lại thành việc cần theo dõi thay vì tự làm. Cuối cùng, liệt kê những gì bạn không tự kiểm tra được.',
    ko: '{{skill:rpi}} phase=implement ' + app.name + '에 대해 승인된 계획을 구현해 주세요. .copilot-tracking/plans/에서 ' + app.name + '에 해당하는 계획을 찾아 사용하세요. 계획 순서대로 작업하고, 각 작업을 마칠 때마다 해당 확인란을 선택하세요. 단, 사람이 검토해야 하는 항목은 절대 선택하지 마세요. 변경 기록도 작성하세요. 계획 범위를 벗어나는 일은 직접 처리하지 말고 후속 작업으로 기록하세요. 마지막으로 직접 확인하지 못한 항목을 모두 나열하세요.',
    th: '{{skill:rpi}} phase=implement ดำเนินการตามแผนที่อนุมัติแล้วสำหรับ ' + app.name + ' ค้นหาแผนใน .copilot-tracking/plans/ แล้วใช้แผนสำหรับ ' + app.name + ' ทำงานตามลำดับในแผน ติ๊กช่องของแต่ละงานเมื่อเสร็จ แต่ห้ามติ๊กข้อที่ต้องให้คนตรวจสอบ และเขียนบันทึกการเปลี่ยนแปลง ทำเฉพาะสิ่งที่อยู่ในแผน หากมีเรื่องนอกขอบเขต ให้บันทึกไว้เป็นงานที่ต้องติดตามแทนการลงมือทำ สุดท้ายให้ระบุทุกข้อที่คุณตรวจสอบเองไม่ได้'
  };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'implement',
    group: 'core',
    title: { en: 'Implement', vi: 'Triển khai', ko: '구현', th: 'ลงมือพัฒนา' },
    summary: {
      en: 'Build ' + app.name + ' from the approved plan. Compare answers with the source pack, read the changes log and commit.',
      vi: 'Xây dựng ' + app.name + ' theo kế hoạch đã duyệt. Đối chiếu câu trả lời với bộ tài liệu nguồn, đọc nhật ký thay đổi rồi commit.',
      ko: '승인된 계획에 따라 ' + app.name + ' 앱을 만듭니다. 답변을 원본 자료 모음과 대조하고 변경 기록을 읽은 뒤 커밋합니다.',
      th: 'สร้าง ' + app.name + ' ตามแผนที่อนุมัติแล้ว เทียบคำตอบกับชุดเอกสารต้นฉบับ อ่านบันทึกการเปลี่ยนแปลง แล้วคอมมิต'
    },
    goal: {
      en: 'Run phase=implement on your approved plan, check the app against all 7 acceptance items by hand, and commit it.',
      vi: 'Chạy phase=implement trên kế hoạch đã duyệt, tự đối chiếu ứng dụng với cả 7 mục nghiệm thu rồi commit.',
      ko: '승인된 계획에 대해 phase=implement를 실행하고, 앱이 인수 기준 7개를 모두 충족하는지 직접 확인한 뒤 커밋합니다.',
      th: 'เรียกใช้ phase=implement กับแผนที่อนุมัติแล้ว ตรวจด้วยตนเองว่าแอปผ่านเกณฑ์การยอมรับทั้ง 7 ข้อ แล้วคอมมิต'
    },
    produces: [
      T('index.html, styles.css and app.js in contoso-assistant', 'index.html, styles.css và app.js trong contoso-assistant', 'contoso-assistant 폴더의 index.html, styles.css, app.js', 'ไฟล์ index.html, styles.css และ app.js ใน contoso-assistant'),
      T('A changes log in .copilot-tracking/changes/', 'Nhật ký thay đổi trong .copilot-tracking/changes/', '.copilot-tracking/changes/에 저장된 변경 기록', 'บันทึกการเปลี่ยนแปลงใน .copilot-tracking/changes/'),
      T('A first Git commit of the app', 'Commit Git đầu tiên của ứng dụng', '앱의 첫 Git 커밋', 'คอมมิตแรกของแอปใน Git')
    ],
    needs: [
      T('Module 5 done, with an approved plan file', 'Đã xong module 5, có một tệp kế hoạch đã duyệt', '모듈 5를 마치고 승인된 계획 파일을 준비한 상태', 'เรียนโมดูล 5 จบแล้วและมีไฟล์แผนที่อนุมัติแล้ว'),
      T('Git identity set, so the commit can succeed', 'Đã cấu hình thông tin người dùng Git để có thể commit', '커밋할 수 있도록 Git 사용자 정보 설정 완료', 'ตั้งค่าข้อมูลผู้ใช้ Git แล้วเพื่อให้คอมมิตได้')
    ],
    done: [
      T('You checked citations, missing answers and keyboard use', 'Bạn đã kiểm tra trích dẫn, trường hợp không có đáp án và thao tác bằng bàn phím', '출처 표시, 답이 없는 경우, 키보드 조작을 확인했습니다.', 'ตรวจสอบการอ้างอิง กรณีที่ไม่มีคำตอบ และการใช้แป้นพิมพ์แล้ว'),
      T('git status is clean and the log shows your commit', 'git status không báo thay đổi nào còn tồn đọng và lịch sử Git có commit của bạn', 'git status에 남은 변경 사항이 없고 로그에 내 커밋이 표시됩니다.', 'git status ไม่แสดงการเปลี่ยนแปลงค้างอยู่ และบันทึกประวัติแสดงคอมมิตของคุณ')
    ],
    facilitator: {
      minutes: 25,
      talkingPoints: [
        {
          en: 'Implement is where code appears, and the approved plan is the contract: Copilot works through the plan, ticks its checkboxes, and writes a changes log you can audit.',
          vi: 'Ở giai đoạn Implement, Copilot viết code theo đúng kế hoạch đã duyệt. Kế hoạch đó là cam kết về phạm vi công việc: Copilot lần lượt thực hiện từng tác vụ, tích vào ô tương ứng và ghi nhật ký thay đổi để bạn kiểm tra lại.',
          ko: '구현은 실제 코드가 만들어지는 단계입니다. 승인된 계획은 지켜야 할 약속입니다. Copilot은 계획 순서대로 작업하고 확인란을 선택하며, 나중에 검증할 수 있도록 변경 기록을 작성합니다.',
          th: 'ขั้นพัฒนาคือจุดที่ได้โค้ดจริง โดยมีแผนที่อนุมัติแล้วเป็นข้อตกลง Copilot ทำงานตามแผนทีละข้อ ติ๊กช่องงานที่เสร็จ และเขียนบันทึกการเปลี่ยนแปลงให้ตรวจสอบย้อนหลังได้'
        },
        {
          en: 'The plan and the changes log live in `.copilot-tracking/`, not in the chat. That is why you can start a new chat or use `/clear` between phases and still continue from the saved files.',
          vi: 'Kế hoạch và nhật ký thay đổi nằm trong `.copilot-tracking/`, không nằm trong cuộc chat. Vì vậy bạn có thể mở chat mới hoặc dùng `/clear` giữa các giai đoạn mà vẫn tiếp tục được từ các tệp đã lưu.',
          ko: '계획과 변경 기록은 채팅이 아닌 `.copilot-tracking/`에 저장됩니다. 따라서 단계 사이에 새 채팅을 시작하거나 `/clear`를 사용해도 저장된 파일에서 작업을 이어 갈 수 있습니다.',
          th: 'แผนและบันทึกการเปลี่ยนแปลงอยู่ใน `.copilot-tracking/` ไม่ได้อยู่ในแชต จึงเริ่มแชตใหม่หรือใช้ `/clear` ระหว่างขั้นตอน แล้วทำงานต่อจากไฟล์ที่บันทึกไว้ได้'
        },
        {
          en: 'Copilot saying it is done is a claim, not proof. Learners check the app against the acceptance list by hand before they trust it, and Review comes next with fresh eyes.',
          vi: 'Copilot báo đã xong chỉ là một lời khẳng định, chưa phải bằng chứng. Người học tự đối chiếu ứng dụng với danh sách nghiệm thu trước khi tin vào kết quả. Tiếp theo, ở giai đoạn Review, ứng dụng sẽ được xem xét lại từ một góc nhìn mới.',
          ko: 'Copilot이 끝났다고 말해도 그 자체가 증거는 아닙니다. 수강생은 결과를 신뢰하기 전에 인수 기준에 따라 앱을 직접 확인하고, 다음 검토 단계에서 새로운 시각으로 다시 살펴봅니다.',
          th: 'คำบอกของ Copilot ว่าทำเสร็จแล้วไม่ใช่หลักฐาน ผู้เรียนต้องตรวจแอปตามเกณฑ์การยอมรับด้วยตนเองก่อนเชื่อผล จากนั้นจึงเข้าสู่ขั้นทบทวนเพื่อดูงานอีกครั้งด้วยมุมมองใหม่'
        },
        {
          en: 'Permission prompts are part of the lesson: the practice folder is a safe place to allow edits, but every request still deserves a read. Commit only what belongs in the repository; `.copilot-tracking/` stays local.',
          vi: 'Các prompt xin phép là một phần của bài học: thư mục thực hành là nơi an toàn để cho phép sửa tệp, nhưng bạn vẫn cần đọc kỹ từng yêu cầu. Chỉ commit những gì thuộc về repository; `.copilot-tracking/` chỉ lưu trên máy bạn.',
          ko: '권한 요청도 학습의 일부입니다. 실습 폴더에서는 안전하게 편집을 허용할 수 있지만 요청은 매번 읽어야 합니다. 저장소에 포함할 파일만 커밋하고 `.copilot-tracking/`은 로컬에만 둡니다.',
          th: 'การขอสิทธิ์เป็นส่วนหนึ่งของบทเรียน แม้จะอนุญาตให้แก้ไขในโฟลเดอร์ฝึกได้อย่างปลอดภัย แต่ก็ต้องอ่านทุกคำขอ คอมมิตเฉพาะสิ่งที่ควรอยู่ในที่เก็บโค้ด ส่วน `.copilot-tracking/` ให้เก็บไว้ในเครื่องเท่านั้น'
        },
        {
          en: 'This module does not use the RPI Workflow canvas. A single `phase=implement` run does not create an RPI session, so learners read their own changes log in the editor. They connect the canvas to their own session in M8.',
          vi: 'Module này không dùng canvas RPI Workflow. Chạy riêng `phase=implement` không tạo phiên RPI nên học viên sẽ đọc nhật ký thay đổi trong trình soạn thảo. Đến M8, học viên sẽ kết nối canvas với phiên RPI của mình.',
          ko: '이 모듈에서는 RPI Workflow 캔버스를 사용하지 않습니다. `phase=implement`를 단독으로 실행하면 RPI 세션이 생성되지 않으므로 수강생은 편집기에서 자신의 변경 기록을 읽습니다. M8에서 캔버스를 자신의 세션에 연결합니다.',
          th: 'โมดูลนี้ไม่ใช้แคนวาส RPI Workflow เพราะการเรียกใช้ `phase=implement` แยกต่างหากไม่สร้างเซสชัน RPI ผู้เรียนจึงอ่านบันทึกการเปลี่ยนแปลงของตนในตัวแก้ไข และจะเชื่อมแคนวาสกับเซสชันของตนใน M8'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room what Copilot asked permission for during Implement. What did you allow, and what did you refuse?',
          vi: 'Điểm kiểm tra: hỏi cả lớp Copilot đã xin phép làm gì trong lúc Implement. Bạn đã cho phép gì và từ chối gì?',
          ko: '확인 질문: 구현 단계에서 Copilot이 어떤 권한을 요청했는지 참가자에게 물어보세요. 무엇을 허용하고 무엇을 거부했나요?',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่าในขั้นพัฒนา Copilot ขอสิทธิ์ทำอะไรบ้าง คุณอนุญาตอะไรและปฏิเสธอะไร'
        },
        {
          en: 'Checkpoint: ask the room whether every acceptance item passed on the first try. If not, which one failed, and how did you find out?',
          vi: 'Điểm kiểm tra: hỏi cả lớp xem mọi mục nghiệm thu có đạt ngay lần đầu không. Nếu không, mục nào chưa đạt và bạn phát hiện ra bằng cách nào?',
          ko: '확인 질문: 처음부터 인수 기준을 모두 통과했는지 참가자에게 물어보세요. 그렇지 않다면 어떤 항목에서 실패했고, 어떻게 알게 됐나요?',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่าแอปผ่านเกณฑ์การยอมรับทุกข้อตั้งแต่ครั้งแรกไหม ถ้าไม่ผ่าน ข้อไหนไม่ผ่าน และรู้ได้อย่างไร'
        },
        {
          en: 'Checkpoint: ask the room why `git status` does not list `.copilot-tracking/`, and which earlier module set that up.',
          vi: 'Điểm kiểm tra: hỏi cả lớp vì sao `git status` không liệt kê `.copilot-tracking/`, và module nào trước đó đã thiết lập điều này.',
          ko: '확인 질문: `git status`에 `.copilot-tracking/`이 표시되지 않는 이유와 앞서 어느 모듈에서 그렇게 설정했는지 참가자에게 물어보세요.',
          th: 'คำถามทบทวน: ถามผู้เข้าอบรมว่าทำไม `git status` จึงไม่แสดง `.copilot-tracking/` และตั้งค่านี้ไว้ในโมดูลไหนก่อนหน้านี้'
        }
      ]
    },
    steps: [
      {
        id: 'implement-before-you-start',
        title: { en: 'Check your starting point', vi: 'Kiểm tra trước khi bắt đầu', ko: '시작 전 확인', th: 'ตรวจความพร้อมก่อนเริ่ม' },
        why: {
          en: 'Implement works from the saved plan, so make sure the plan is there and you are in the right folder.',
          vi: 'Giai đoạn Implement sử dụng kế hoạch đã lưu. Hãy kiểm tra xem tệp kế hoạch đã có chưa và bạn có đang ở đúng thư mục không.',
          ko: '구현 단계에서는 저장된 계획을 사용합니다. 계획 파일이 있는지, 올바른 폴더를 열었는지 확인하세요.',
          th: 'ขั้นพัฒนาใช้แผนที่บันทึกไว้ ตรวจว่ามีไฟล์แผนและคุณอยู่ในโฟลเดอร์ที่ถูกต้อง'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your client, the same one you used in [Plan](#plan).',
                vi: 'Mở thư mục `contoso-assistant` trong client của bạn, cùng thư mục bạn đã dùng ở module [Lập kế hoạch](#plan).',
                ko: '클라이언트에서 [계획](#plan) 단계에 사용한 `contoso-assistant` 폴더를 여세요.',
                th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์ โดยใช้โฟลเดอร์เดียวกับในขั้น[วางแผน](#plan)'
              },
              {
                en: 'Open `.copilot-tracking/plans/` and find the plan you approved.',
                vi: 'Mở `.copilot-tracking/plans/` và tìm kế hoạch bạn đã duyệt.',
                ko: '`.copilot-tracking/plans/`를 열고 승인한 계획을 찾으세요.',
                th: 'เปิด `.copilot-tracking/plans/` แล้วหาแผนที่คุณอนุมัติไว้'
              },
              {
                en: 'Check that `index.html`, `styles.css` and `app.js` do not exist yet.',
                vi: 'Đảm bảo các tệp `index.html`, `styles.css` và `app.js` chưa tồn tại.',
                ko: '`index.html`, `styles.css`, `app.js`가 아직 없는지 확인하세요.',
                th: 'ตรวจว่ายังไม่มีไฟล์ `index.html`, `styles.css` และ `app.js`'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If your Plan chat has become long, start a new chat or type `/clear`. Nothing is lost: the plan is saved in a file, and Implement reads it from there.',
              vi: 'Nếu cuộc chat ở bước Plan đã quá dài, hãy mở chat mới hoặc gõ `/clear`. Bạn không mất gì cả: kế hoạch đã nằm trong một tệp và Implement sẽ đọc từ đó.',
              ko: '계획 단계의 채팅이 길어졌다면 새 채팅을 시작하거나 `/clear`를 입력하세요. 계획은 파일에 저장되어 있고 구현 단계에서 그 파일을 읽으므로 잃어버리는 내용은 없습니다.',
              th: 'หากแชตในขั้นวางแผนยาวแล้ว ให้เริ่มแชตใหม่หรือพิมพ์ `/clear` ข้อมูลจะไม่สูญหาย เพราะแผนบันทึกไว้ในไฟล์และขั้นพัฒนาจะอ่านแผนจากไฟล์นั้น'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'No plan file? Go back to [Plan](#plan) and approve one first. Do not start Implement without it.',
              vi: 'Chưa có tệp kế hoạch? Hãy quay lại module [Lập kế hoạch](#plan) và duyệt một kế hoạch trước. Chỉ bắt đầu Implement khi đã có kế hoạch được duyệt.',
              ko: '계획 파일이 없나요? [계획](#plan) 단계로 돌아가 먼저 계획을 승인하세요. 승인된 계획 없이 구현을 시작하지 마세요.',
              th: 'ไม่มีไฟล์แผนใช่ไหม กลับไปที่ขั้น[วางแผน](#plan) แล้วอนุมัติแผนก่อน อย่าเริ่มพัฒนาหากยังไม่มีแผนที่อนุมัติแล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-before-you-start-folder',
            kind: 'requirement',
            label: {
              en: 'I have the `contoso-assistant` folder open in my client and a chat ready for Implement.',
              vi: 'Tôi đã mở thư mục `contoso-assistant` trong client và có sẵn một cuộc chat cho Implement.',
              ko: '클라이언트에서 `contoso-assistant` 폴더를 열고 구현을 시작할 채팅을 준비했습니다.',
              th: 'ฉันเปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์และเตรียมแชตสำหรับขั้นพัฒนาแล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-before-you-start-plan',
            kind: 'verify',
            label: {
              en: 'I can see the approved plan under `.copilot-tracking/plans/`, and the app files do not exist yet.',
              vi: 'Tôi thấy kế hoạch đã duyệt trong `.copilot-tracking/plans/`, và các tệp của ứng dụng chưa tồn tại.',
              ko: '`.copilot-tracking/plans/`에서 승인된 계획을 확인했고 앱 파일은 아직 없습니다.',
              th: 'ฉันเห็นแผนที่อนุมัติแล้วใน `.copilot-tracking/plans/` และยังไม่มีไฟล์แอป'
            }
          }
        ]
      },
      {
        id: 'implement-run-phase-implement',
        title: { en: 'Run phase=implement', vi: 'Chạy phase=implement', ko: 'phase=implement 실행', th: 'เรียกใช้ phase=implement' },
        why: {
          en: 'Implement turns the plan into real files, ticks the plan tasks, and writes a changes log you can check.',
          vi: 'Ở giai đoạn Implement, Copilot tạo các tệp theo kế hoạch, đánh dấu các tác vụ đã hoàn thành và ghi nhật ký thay đổi để bạn kiểm tra.',
          ko: '구현 단계에서는 계획에 따라 실제 파일을 만들고, 계획에서 완료한 작업을 표시하며, 확인할 수 있도록 변경 기록을 작성합니다.',
          th: 'ขั้นพัฒนาจะสร้างไฟล์จริงตามแผน ติ๊กงานที่เสร็จในแผน และเขียนบันทึกการเปลี่ยนแปลงให้คุณตรวจสอบ'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: Implement created the app files, ticked only the tasks it could verify, and saved a changes log listing the manual checks still open. The CLI and VS Code clients were not run.',
            'Khi chạy thử trên ứng dụng Copilot, người hướng dẫn xác nhận rằng ở giai đoạn Implement, Copilot đã tạo các tệp ứng dụng, chỉ đánh dấu những tác vụ tự kiểm chứng được và lưu nhật ký thay đổi nêu rõ các mục vẫn cần kiểm tra thủ công. Chưa chạy thử trên CLI và VS Code.',
            '진행자가 Copilot 앱에서 사전 실습으로 확인한 결과, 구현 단계에서 앱 파일이 생성되고 확인 가능한 작업만 완료로 표시되었으며 직접 확인해야 할 나머지 항목이 변경 기록에 저장되었습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ผลการทดลองของผู้สอนในแอป Copilot: ขั้นพัฒนาสร้างไฟล์แอป ติ๊กเฉพาะงานที่ตรวจสอบได้ และบันทึกรายการที่ยังต้องตรวจด้วยตนเองไว้ในบันทึกการเปลี่ยนแปลง ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In the chat for `contoso-assistant`, paste the prompt below and send it.',
                vi: 'Trong cuộc chat của thư mục `contoso-assistant`, dán prompt bên dưới và gửi đi.',
                ko: '`contoso-assistant` 채팅에 아래 프롬프트를 붙여넣고 보내세요.',
                th: 'วางพรอมต์ด้านล่างในแชตของ `contoso-assistant` แล้วส่ง'
              },
              {
                en: 'Read each permission request before you allow it.',
                vi: 'Đọc kỹ từng yêu cầu cấp quyền trước khi chấp thuận.',
                ko: '허용하기 전에 권한 요청을 하나씩 읽으세요.',
                th: 'อ่านคำขอสิทธิ์แต่ละรายการก่อนอนุญาต'
              },
              {
                en: 'Wait until Copilot says the implementation is finished.',
                vi: 'Chờ đến khi Copilot báo đã triển khai xong.',
                ko: 'Copilot이 구현을 마쳤다고 알릴 때까지 기다리세요.',
                th: 'รอจนกว่า Copilot จะแจ้งว่าพัฒนาเสร็จแล้ว'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Implement prompt', vi: 'Prompt triển khai', ko: '구현 프롬프트', th: 'พรอมต์สำหรับขั้นพัฒนา' },
            text: implementPrompt
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to edit files and run commands in your practice folder. Read each prompt. Allow what matches the plan, such as creating the app files. Say no to anything unexpected, such as installing packages or reaching out to the network: Contoso Workshop Assistant needs neither.',
              vi: 'Copilot có thể xin phép sửa tệp và chạy lệnh trong thư mục thực hành của bạn. Hãy đọc từng yêu cầu. Cho phép những gì khớp với kế hoạch, ví dụ tạo các tệp của ứng dụng. Từ chối các yêu cầu ngoài dự kiến, chẳng hạn như cài đặt gói hoặc kết nối mạng. Contoso Workshop Assistant không cần làm việc nào trong số đó.',
              ko: 'Copilot이 실습 폴더에서 파일을 편집하고 명령을 실행할 권한을 요청할 수 있습니다. 각 요청을 읽고 앱 파일 생성처럼 계획에 맞는 작업만 허용하세요. 패키지 설치나 네트워크 접속처럼 예상하지 못한 요청은 거부하세요. Contoso Workshop Assistant에는 둘 다 필요 없습니다.',
              th: 'Copilot อาจขอสิทธิ์แก้ไขไฟล์และเรียกใช้คำสั่งในโฟลเดอร์ฝึก อ่านทุกคำขอ อนุญาตสิ่งที่ตรงกับแผน เช่น การสร้างไฟล์แอป ปฏิเสธสิ่งที่ไม่คาดไว้ เช่น การติดตั้งแพ็กเกจหรือการเชื่อมต่อเครือข่าย เพราะ Contoso Workshop Assistant ไม่ต้องใช้ทั้งสองอย่าง'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Prefer to be exact? Replace the second sentence of the prompt with the path of your plan, for example `.copilot-tracking/plans/<date>/<slug>-plan.md`. Use the real date and file name from your folder.',
              vi: 'Muốn chính xác hơn? Thay câu thứ hai của prompt bằng đường dẫn đến kế hoạch của bạn, ví dụ `.copilot-tracking/plans/<date>/<slug>-plan.md`. Hãy dùng ngày và tên tệp thật trong thư mục của bạn.',
              ko: '더 정확히 지정하고 싶나요? 프롬프트의 두 번째 문장을 계획 파일 경로로 바꾸세요. 예: `.copilot-tracking/plans/<date>/<slug>-plan.md`. 폴더에 있는 실제 날짜와 파일 이름을 사용하세요.',
              th: 'อยากระบุให้ชัดเจนขึ้นไหม แทนที่ประโยคที่สองของพรอมต์ด้วยพาธของแผน เช่น `.copilot-tracking/plans/<date>/<slug>-plan.md` ใช้วันที่และชื่อไฟล์จริงจากโฟลเดอร์ของคุณ'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot creates the app files, ticks tasks in the plan, and writes a changes log under `.copilot-tracking/changes/`. It may ask a question or report something it could not check.',
              vi: 'Copilot tạo các tệp của ứng dụng, đánh dấu các tác vụ đã hoàn thành trong kế hoạch và ghi nhật ký thay đổi trong `.copilot-tracking/changes/`. Copilot có thể hỏi lại hoặc báo điều nó không tự kiểm tra được.',
              ko: 'Copilot이 앱 파일을 만들고 계획에서 완료한 작업을 표시한 뒤 `.copilot-tracking/changes/`에 변경 기록을 작성합니다. 질문을 하거나 확인하지 못한 내용을 알려 올 수도 있습니다.',
              th: 'Copilot สร้างไฟล์แอป ติ๊กงานในแผน และเขียนบันทึกการเปลี่ยนแปลงใน `.copilot-tracking/changes/` โดยอาจถามคำถามหรือแจ้งเรื่องที่ตรวจสอบไม่ได้'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다를 때', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'File names, folders and wording may differ from this page: HVE Core changes quickly. If Copilot stops before every task is done, reply `Continue with the remaining unticked tasks in the plan.` If it asks which plan to use, point it to the plan for Contoso Workshop Assistant.',
              vi: 'Tên tệp, thư mục và cách diễn đạt có thể khác với trang này: HVE Core thay đổi rất nhanh. Nếu Copilot dừng trước khi xong mọi tác vụ, hãy trả lời `Tiếp tục với các tác vụ chưa được tích trong kế hoạch.` Nếu Copilot hỏi dùng kế hoạch nào, hãy chỉ rõ kế hoạch của Contoso Workshop Assistant.',
              ko: 'HVE Core는 빠르게 바뀌므로 파일 이름, 폴더, 표현이 이 페이지와 다를 수 있습니다. Copilot이 모든 작업을 마치기 전에 멈추면 `계획에서 아직 완료로 표시하지 않은 나머지 작업을 계속 진행해 주세요.`라고 답하세요. 어떤 계획을 사용할지 묻는다면 Contoso Workshop Assistant 계획을 지정하세요.',
              th: 'ชื่อไฟล์ โฟลเดอร์ และข้อความอาจต่างจากหน้านี้ เพราะ HVE Core เปลี่ยนแปลงเร็ว หาก Copilot หยุดก่อนทำครบทุกงาน ให้ตอบว่า `ทำงานที่เหลือซึ่งยังไม่ได้ติ๊กในแผนต่อให้เสร็จ` หากถามว่าจะใช้แผนไหน ให้ระบุแผนของ Contoso Workshop Assistant'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các giai đoạn của RPI (tài liệu HVE)', ko: 'RPI 단계(HVE 문서)', th: 'ขั้นตอนของ RPI (เอกสาร HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'implement-run-phase-implement-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the implement prompt and read every permission request myself.',
              vi: 'Tôi đã gửi prompt triển khai và tự đọc từng yêu cầu cấp quyền.',
              ko: '구현 프롬프트를 보내고 권한 요청을 빠짐없이 직접 읽었습니다.',
              th: 'ฉันส่งพรอมต์สำหรับขั้นพัฒนาและอ่านคำขอสิทธิ์ทุกรายการด้วยตนเองแล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-run-phase-implement-files',
            kind: 'verify',
            label: {
              en: 'I can see `index.html`, `styles.css` and `app.js` in my `contoso-assistant` folder.',
              vi: 'Tôi thấy `index.html`, `styles.css` và `app.js` trong thư mục `contoso-assistant`.',
              ko: '`contoso-assistant` 폴더에 `index.html`, `styles.css`, `app.js`가 보입니다.',
              th: 'ฉันเห็นไฟล์ `index.html`, `styles.css` และ `app.js` ในโฟลเดอร์ `contoso-assistant`'
            }
          }
        ]
      },
      {
        id: 'implement-open-app',
        title: T('Open index.html and ask the assistant', 'Mở index.html và hỏi trợ lý', 'index.html을 열고 도우미에게 질문하기', 'เปิด index.html แล้วถามผู้ช่วย'),
        why: {
          en: 'The only way to know the app works is to use it yourself.',
          vi: 'Cách duy nhất để biết ứng dụng chạy được là tự dùng nó.',
          ko: '앱이 작동하는지 알려면 직접 사용해 봐야 합니다.',
          th: 'วิธีเดียวที่จะรู้ว่าแอปทำงานได้คือการลองใช้ด้วยตนเอง'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot: the app opened directly from its file in a browser on Windows. The CLI second-terminal tip and the macOS and Linux open commands were not run.',
            'Khi chạy thử trên Windows, người hướng dẫn đã mở được ứng dụng trực tiếp từ tệp trong trình duyệt. Mẹo dùng terminal thứ hai ở CLI và các lệnh mở tệp trên macOS, Linux chưa được chạy thử.',
            '진행자가 사전 실습에서 Windows 브라우저로 앱 파일을 직접 열 수 있음을 확인했습니다. CLI에서 두 번째 터미널을 쓰는 방법과 macOS 및 Linux의 파일 열기 명령은 시험하지 않았습니다.',
            'ผู้สอนทดลองแล้วว่าสามารถเปิดแอปจากไฟล์ได้โดยตรงในเบราว์เซอร์บน Windows แต่ยังไม่ได้ลองใช้เทอร์มินัลที่สองสำหรับ CLI หรือคำสั่งเปิดไฟล์บน macOS และ Linux'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-30'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Contoso Workshop Assistant has no dependencies and makes no network calls, so there is nothing to install or build. Opening the file is enough.',
              vi: 'Contoso Workshop Assistant không có thư viện phụ thuộc và không gửi yêu cầu qua mạng, nên không có gì để cài hay build. Chỉ cần mở tệp là đủ.',
              ko: 'Contoso Workshop Assistant는 외부 종속성이 없고 네트워크 요청을 보내지 않으므로 설치하거나 빌드할 것이 없습니다. 파일만 열면 됩니다.',
              th: 'Contoso Workshop Assistant ไม่ต้องใช้ส่วนประกอบอื่นและไม่ส่งคำขอผ่านเครือข่าย จึงไม่ต้องติดตั้งหรือบิลด์อะไร เพียงเปิดไฟล์ก็ใช้งานได้'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your file manager and double-click `index.html`. It opens in your browser.',
                vi: 'Mở thư mục `contoso-assistant` trong trình quản lý tệp của bạn và bấm đúp vào `index.html`. Tệp sẽ mở trong trình duyệt.',
                ko: '파일 관리자에서 `contoso-assistant` 폴더를 열고 `index.html`을 두 번 클릭하세요. 브라우저에서 열립니다.',
                th: 'เปิดโฟลเดอร์ `contoso-assistant` ในตัวจัดการไฟล์ แล้วดับเบิลคลิก `index.html` ไฟล์จะเปิดในเบราว์เซอร์'
              },
              {
                en: 'Type `Where is Lab 1?` and select **Ask**. Compare the answer and filename with the [source pack](#frame-test-sources).',
                vi: 'Nhập `Where is Lab 1?` rồi chọn **Ask**. Đối chiếu câu trả lời và tên tệp với [bộ tài liệu](#frame-test-sources).',
                ko: '`Where is Lab 1?`을 입력하고 **Ask**를 선택하세요. 답변과 파일 이름을 [원본 자료 모음](#frame-test-sources)과 대조하세요.',
                th: 'พิมพ์ `Where is Lab 1?` แล้วเลือก **Ask** เปรียบเทียบคำตอบและชื่อไฟล์กับ[ชุดเอกสารต้นฉบับ](#frame-test-sources)'
              },
              {
                en: 'Use the keyboard to replace the question with `Is parking free?` and press Enter. Check that the previous room and citation disappear.',
                vi: 'Dùng bàn phím đổi câu hỏi thành `Is parking free?` rồi nhấn Enter. Kiểm tra xem thông tin phòng và nguồn trích dẫn của câu trả lời trước đã biến mất chưa.',
                ko: '키보드로 질문을 `Is parking free?`로 바꾸고 Enter를 누르세요. 이전에 표시된 강의실과 출처가 사라지는지 확인하세요.',
                th: 'ใช้แป้นพิมพ์เปลี่ยนคำถามเป็น `Is parking free?` แล้วกด Enter ตรวจว่าห้องและแหล่งอ้างอิงจากคำตอบก่อนหน้าหายไป'
              },
              {
                en: 'Try `WHERE IS LAB 1` without punctuation, then `Where is Lab 2?`. Only the first question has a known room.',
                vi: 'Thử `WHERE IS LAB 1` không có dấu câu, rồi `Where is Lab 2?`. Chỉ câu đầu có thông tin phòng.',
                ko: '문장 부호 없이 `WHERE IS LAB 1`을 입력한 다음 `Where is Lab 2?`도 입력해 보세요. 첫 번째 질문에만 강의실 정보가 있어야 합니다.',
                th: 'ลองพิมพ์ `WHERE IS LAB 1` โดยไม่ใส่เครื่องหมายวรรคตอน แล้วลอง `Where is Lab 2?` มีข้อมูลห้องเฉพาะคำถามแรกเท่านั้น'
              }
            ]
          },
          {
            type: 'command',
            label: {
              en: 'Prefer a terminal? Open `index.html` with this command',
              vi: 'Thích dùng terminal? Mở `index.html` bằng lệnh này',
              ko: '터미널이 더 편한가요? 다음 명령으로 `index.html` 열기',
              th: 'ถ้าถนัดเทอร์มินัล ให้เปิด `index.html` ด้วยคำสั่งนี้'
            },
            byOs: { windows: 'start index.html', mac: 'open index.html', linux: 'xdg-open index.html' }
          },
          {
            type: 'byRoute',
            routes: {
              cli: [
                {
                  type: 'callout',
                  kind: 'note',
                  text: {
                    en: 'On the CLI route, open a second terminal in `contoso-assistant` for this command, so Copilot keeps running in the first one.',
                    vi: 'Nếu dùng route CLI, hãy mở terminal thứ hai trong `contoso-assistant` để chạy lệnh này. Như vậy, Copilot vẫn chạy trong terminal đầu tiên.',
                    ko: 'CLI를 사용한다면 첫 번째 터미널에서 Copilot이 계속 실행되도록 `contoso-assistant`에서 두 번째 터미널을 열어 이 명령을 실행하세요.',
                    th: 'หากใช้ CLI ให้เปิดเทอร์มินัลที่สองใน `contoso-assistant` เพื่อเรียกใช้คำสั่งนี้ โดยปล่อยให้ Copilot ทำงานต่อในเทอร์มินัลแรก'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If double-clicking fails, try **Open file** in your browser. For comparison, run this optional Python server in the practice folder, open `http://127.0.0.1:8000` and stop it with `Ctrl+C`. A server-only result fails the offline check.',
              vi: 'Nếu bấm đúp không được, thử **Open file** trong trình duyệt. Để so sánh, chạy máy chủ Python tùy chọn này trong thư mục thực hành, mở `http://127.0.0.1:8000` rồi dừng bằng `Ctrl+C`. Nếu chỉ chạy qua máy chủ thì chưa đạt yêu cầu ngoại tuyến.',
              ko: '두 번 클릭해도 열리지 않으면 브라우저에서 **Open file**을 사용해 보세요. 비교가 필요하면 실습 폴더에서 아래 Python 서버를 실행하고 `http://127.0.0.1:8000`을 연 뒤 `Ctrl+C`로 서버를 중지하세요. 서버에서만 작동하면 오프라인 검사에 실패한 것입니다.',
              th: 'หากดับเบิลคลิกแล้วเปิดไม่ได้ ให้ลองใช้ **Open file** ในเบราว์เซอร์ หากต้องการเปรียบเทียบ ให้เรียกใช้เซิร์ฟเวอร์ Python นี้ในโฟลเดอร์ฝึก เปิด `http://127.0.0.1:8000` แล้วหยุดเซิร์ฟเวอร์ด้วย `Ctrl+C` หากใช้ได้เฉพาะผ่านเซิร์ฟเวอร์ ถือว่าไม่ผ่านการทดสอบแบบออฟไลน์'
            }
          },
          {
            type: 'command',
            label: { en: 'Optional static server', vi: 'Máy chủ tĩnh tùy chọn', ko: '선택 사항: 정적 파일 서버', th: 'ตัวเลือกเสริม: เซิร์ฟเวอร์ไฟล์สแตติก' },
            byOs: {
              windows: 'python -m http.server 8000 --bind 127.0.0.1',
              mac: 'python3 -m http.server 8000 --bind 127.0.0.1',
              linux: 'python3 -m http.server 8000 --bind 127.0.0.1'
            }
          },
          {
            type: 'expect',
            shot: 'm6-answers',
            alt: {
              en: 'Lab 1 shows Room A from agenda.md; parking and Lab 2 show the fallback with no source.',
              vi: 'Với Lab 1, ứng dụng hiển thị Room A và dẫn nguồn agenda.md. Với câu hỏi về chỗ đỗ xe và Lab 2, ứng dụng báo không có thông tin trong tài liệu và không dẫn nguồn.',
              ko: 'Lab 1에는 agenda.md의 Room A가 표시되고, 주차와 Lab 2에는 출처 없이 기본 응답이 표시됩니다.',
              th: 'Lab 1 แสดง Room A จาก agenda.md ส่วนเรื่องที่จอดรถและ Lab 2 แสดงข้อความสำรองโดยไม่มีแหล่งอ้างอิง'
            },
            text: {
              en: 'Lab 1 returns **Room A** with `agenda.md`. Parking and Lab 2 return **Not in the workshop materials.** with no source. Your styling may differ.',
              vi: 'Lab 1 trả về **Room A** kèm `agenda.md`. Bãi xe và Lab 2 trả về **Not in the workshop materials.** không kèm nguồn. Giao diện của bạn có thể khác.',
              ko: 'Lab 1의 답변은 **Room A**이고 출처는 `agenda.md`입니다. 주차와 Lab 2의 답변은 **Not in the workshop materials.**이며 출처가 없습니다. 화면 디자인은 다를 수 있습니다.',
              th: 'Lab 1 ตอบว่า **Room A** พร้อมอ้างอิง `agenda.md` ส่วนเรื่องที่จอดรถและ Lab 2 ตอบว่า **Not in the workshop materials.** โดยไม่มีแหล่งอ้างอิง รูปแบบการแสดงผลของคุณอาจต่างออกไป'
            }
          },
          {
            type: 'check',
            id: 'implement-open-app-opened',
            kind: 'requirement',
            label: {
              en: 'I opened `index.html` in my browser.',
              vi: 'Tôi đã mở `index.html` trong trình duyệt.',
              ko: '브라우저에서 `index.html`을 열었습니다.',
              th: 'ฉันเปิด `index.html` ในเบราว์เซอร์แล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-open-app-finished',
            kind: 'verify',
            label: {
              en: 'I saw a cited answer, a clean fallback, and no invented room for Lab 2.',
              vi: 'Tôi đã thấy câu trả lời có trích dẫn và thông báo không có thông tin mà không kèm nguồn cũ. Ứng dụng cũng không tự bịa ra phòng cho Lab 2.',
              ko: '출처가 있는 답변과 이전 답변의 정보가 남아 있지 않은 기본 응답을 확인했고, Lab 2의 강의실을 지어내지 않는 것도 확인했습니다.',
              th: 'ฉันเห็นคำตอบพร้อมแหล่งอ้างอิงและข้อความสำรองที่ไม่มีข้อมูลจากคำตอบก่อนหน้าหลงเหลืออยู่ และแอปไม่ได้ระบุห้องสำหรับ Lab 2 ขึ้นมาเอง'
            }
          }
        ]
      },
      {
        id: 'implement-check-acceptance',
        title: { en: 'Check the acceptance list by hand', vi: 'Tự kiểm tra danh sách nghiệm thu', ko: '인수 기준을 직접 확인하기', th: 'ตรวจรายการเกณฑ์การยอมรับด้วยตนเอง' },
        why: {
          en: 'Copilot saying "done" is a claim; what you see yourself is evidence.',
          vi: 'Copilot nói "xong" chỉ là lời khẳng định; thứ bạn tự thấy mới là bằng chứng.',
          ko: 'Copilot이 “완료했다”고 해도 그건 주장일 뿐입니다. 직접 본 결과가 증거입니다.',
          th: 'คำว่า “เสร็จแล้ว” จาก Copilot เป็นเพียงคำบอก สิ่งที่คุณเห็นด้วยตนเองต่างหากคือหลักฐาน'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Keep the app open. Go through the list one item at a time, and tick an item only after you have seen it pass yourself.',
              vi: 'Để ứng dụng mở và kiểm tra lần lượt từng mục trong danh sách. Chỉ tích vào mục nào bạn đã tự xác nhận là đạt.',
              ko: '앱을 열어 둔 채 목록을 한 항목씩 확인하세요. 직접 확인해서 통과한 항목만 완료로 표시하세요.',
              th: 'เปิดแอปทิ้งไว้ ตรวจทีละข้อ และติ๊กเฉพาะข้อที่คุณเห็นเองว่าผ่านแล้ว'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '**Keyboard:** Tab into the field, type `Do I need Azure?` and press Enter. Tab to **Ask** and try Space. Check the focus outline at each stop.',
                vi: '**Bàn phím:** nhấn Tab tới ô nhập, gõ `Do I need Azure?` rồi nhấn Enter. Nhấn Tab để chuyển đến **Ask** rồi thử nhấn Space. Mỗi lần chuyển, hãy kiểm tra xem viền focus có hiện rõ không.',
                ko: '**키보드:** Tab을 눌러 입력란으로 이동한 뒤 `Do I need Azure?`를 입력하고 Enter를 누르세요. Tab으로 **Ask**로 이동해 Space도 눌러 보세요. 이동할 때마다 포커스 테두리를 확인하세요.',
                th: '**แป้นพิมพ์:** กด Tab ไปยังช่องป้อนข้อมูล พิมพ์ `Do I need Azure?` แล้วกด Enter กด Tab ไปที่ **Ask** แล้วลองกด Space ตรวจว่าเห็นกรอบโฟกัสชัดเจนทุกครั้งที่ย้ายโฟกัส'
              },
              {
                en: '**Light or dark theme:** switch your system setting between light and dark, then look at the app again (reload the page if it does not change).',
                vi: '**Giao diện sáng hoặc tối:** đổi cài đặt của hệ thống giữa sáng và tối rồi nhìn lại ứng dụng (tải lại trang nếu nó chưa đổi).',
                ko: '**밝은 테마와 어두운 테마:** 시스템 설정에서 밝은 모드와 어두운 모드를 전환한 뒤 앱을 다시 살펴보세요. 변화가 없으면 페이지를 새로 고치세요.',
                th: '**ธีมสว่างและมืด:** สลับการตั้งค่าระบบระหว่างโหมดสว่างกับโหมดมืด แล้วดูแอปอีกครั้ง (หากไม่เปลี่ยน ให้โหลดหน้าใหม่)'
              },
              {
                en: '**Offline:** inspect the five embedded documents in `app.js`. In your browser’s Network panel, reload the local file and ask a question. Expect only local files and no outgoing request.',
                vi: '**Ngoại tuyến:** xem năm tài liệu nhúng trong `app.js`. Mở bảng Network của trình duyệt, tải lại tệp cục bộ và đặt câu hỏi. Bạn chỉ nên thấy các tệp cục bộ, không có yêu cầu nào được gửi ra ngoài.',
                ko: '**오프라인:** `app.js`에 포함된 문서 5개를 살펴보세요. 브라우저의 Network 패널을 연 상태에서 로컬 파일을 다시 로드하고 질문하세요. 로컬 파일만 표시되고 외부 요청은 없어야 합니다.',
                th: '**ออฟไลน์:** ตรวจเอกสาร 5 ฉบับที่ฝังใน `app.js` เปิดแผง Network ในเบราว์เซอร์ โหลดไฟล์ในเครื่องใหม่ แล้วถามคำถาม ควรเห็นเฉพาะไฟล์ในเครื่องและไม่มีคำขอส่งออกไปภายนอก'
              }
            ]
          },
          {
            type: 'expect',
            shot: 'm6-themes',
            alt: {
              en: 'Light and dark themes, both showing 10:00 from agenda.md.',
              vi: 'Giao diện sáng và tối, cả hai hiện 10:00 từ agenda.md.',
              ko: '밝은 테마와 어두운 테마 모두 agenda.md의 10:00을 표시합니다.',
              th: 'ทั้งธีมสว่างและธีมมืดแสดง 10:00 จาก agenda.md'
            },
            text: {
              en: 'Both themes keep the answer, source and focus outline readable.',
              vi: 'Ở cả hai giao diện, bạn đều đọc được câu trả lời và nguồn một cách dễ dàng, đồng thời thấy rõ viền focus.',
              ko: '두 테마 모두 답변과 출처를 읽기 쉽고 포커스 테두리가 잘 보입니다.',
              th: 'ทั้งสองธีมแสดงคำตอบและแหล่งอ้างอิงให้อ่านง่าย และเห็นเส้นกรอบโฟกัสชัดเจน'
            }
          }
        ].concat(acceptChecks, [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'If an item fails, leave it unticked, send Copilot the prompt below, and check the item again.',
              vi: 'Nếu một mục chưa đạt, hãy để trống ô tương ứng, gửi cho Copilot prompt bên dưới rồi kiểm tra lại mục đó.',
              ko: '통과하지 못한 항목은 선택하지 말고 아래 프롬프트를 Copilot에 보낸 뒤 다시 확인하세요.',
              th: 'หากข้อใดไม่ผ่าน ให้เว้นช่องนั้นไว้ ส่งพรอมต์ด้านล่างให้ Copilot แล้วตรวจข้อนั้นอีกครั้ง'
            }
          },
          {
            type: 'prompt',
            label: { en: 'If an item fails', vi: 'Khi một mục chưa đạt', ko: '통과하지 못한 항목이 있을 때', th: 'หากมีข้อที่ไม่ผ่าน' },
            text: {
              en: 'Acceptance item <number> fails. What I saw: <describe what you saw>. Fix only that item, keep everything else as it is, then tell me what you changed.',
              vi: 'Mục nghiệm thu <số> chưa đạt. Tôi thấy: <mô tả điều bạn thấy>. Chỉ sửa đúng mục đó, giữ nguyên mọi thứ khác, rồi cho tôi biết bạn đã thay đổi gì.',
              ko: '인수 기준 <번호>번을 통과하지 못했습니다. 확인한 결과: <직접 본 내용 설명>. 다른 부분은 그대로 두고 이 항목만 수정한 뒤 무엇을 변경했는지 알려 주세요.',
              th: 'เกณฑ์การยอมรับข้อ <หมายเลข> ไม่ผ่าน สิ่งที่ฉันเห็น: <อธิบายสิ่งที่เห็น> แก้เฉพาะข้อนี้ คงส่วนอื่นไว้ตามเดิม แล้วบอกว่าเปลี่ยนอะไรไปบ้าง'
            }
          }
        ])
      },
      {
        id: 'implement-read-changes-log',
        title: { en: 'Read the changes log', vi: 'Đọc nhật ký thay đổi', ko: '변경 기록 읽기', th: 'อ่านบันทึกการเปลี่ยนแปลง' },
        why: {
          en: 'The changes log and the ticked plan show exactly what Implement did and what it left for later.',
          vi: 'Nhật ký thay đổi và các dấu tích trong kế hoạch cho biết chính xác những việc đã hoàn thành ở giai đoạn Implement và những việc để lại làm sau.',
          ko: '변경 기록과 완료 표시가 있는 계획을 보면 구현 단계에서 어떤 작업을 했고 무엇을 나중으로 남겨 두었는지 정확히 알 수 있습니다.',
          th: 'บันทึกการเปลี่ยนแปลงและแผนที่ติ๊กงานแล้วแสดงชัดเจนว่าขั้นพัฒนาทำอะไรไปบ้างและเหลืออะไรไว้ทำภายหลัง'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the RPI skill guide and the changes log saved in a Copilot app practice run. The CLI and VS Code clients were not run.',
            'Đã đối chiếu với hướng dẫn về skill RPI và nhật ký thay đổi lưu trong lần chạy thử trên ứng dụng Copilot. Chưa chạy thử trên CLI và VS Code.',
            'RPI 스킬 가이드와 Copilot 앱 실습에서 저장된 변경 기록을 대조해 확인했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจสอบกับคู่มือสกิล RPI และบันทึกการเปลี่ยนแปลงที่บันทึกไว้ระหว่างทดลองใช้แอป Copilot แล้ว ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'The RPI Workflow canvas does not show this work, because a single `phase=implement` run does not create an RPI session. Read the files instead. You use the canvas on your own session in [Full workflow](#full).',
              'Canvas RPI Workflow không hiển thị phần việc này, vì chạy riêng `phase=implement` không tạo phiên RPI. Thay vào đó, hãy đọc trực tiếp các tệp. Bạn sẽ dùng canvas với phiên của chính mình ở [Quy trình đầy đủ](#full).',
              '`phase=implement`를 단독으로 실행하면 RPI 세션이 생성되지 않아 이 작업이 RPI Workflow 캔버스에 표시되지 않습니다. 대신 파일을 읽으세요. [전체 워크플로](#full)에서 자신의 세션에 캔버스를 사용합니다.',
              'งานนี้ไม่แสดงในแคนวาส RPI Workflow เพราะการเรียกใช้ `phase=implement` แยกต่างหากไม่สร้างเซสชัน RPI ให้อ่านจากไฟล์แทน คุณจะได้ใช้แคนวาสกับเซสชันของตนใน[เวิร์กโฟลว์แบบเต็ม](#full)'
            )
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Open the `.copilot-tracking/changes/` folder, then the newest date folder.',
                vi: 'Mở thư mục `.copilot-tracking/changes/`, rồi mở thư mục ngày mới nhất.',
                ko: '`.copilot-tracking/changes/` 폴더를 열고 날짜가 가장 최근인 폴더를 여세요.',
                th: 'เปิดโฟลเดอร์ `.copilot-tracking/changes/` แล้วเปิดโฟลเดอร์วันที่ล่าสุด'
              },
              {
                en: 'Open the file whose name ends in `-changes.md` and read what Copilot says it created or changed.',
                vi: 'Mở tệp có tên kết thúc bằng `-changes.md` và đọc phần ghi Copilot đã tạo hoặc thay đổi những gì.',
                ko: '이름이 `-changes.md`로 끝나는 파일을 열고 Copilot이 무엇을 만들거나 변경했다고 기록했는지 읽으세요.',
                th: 'เปิดไฟล์ที่ชื่อลงท้ายด้วย `-changes.md` แล้วอ่านว่า Copilot ระบุว่าสร้างหรือเปลี่ยนแปลงอะไรบ้าง'
              },
              {
                en: 'Find `## Execution Status`. It says which tasks are done and which remain, and why.',
                vi: 'Tìm mục `## Execution Status`. Mục này cho biết tác vụ nào đã xong, tác vụ nào còn lại, và vì sao.',
                ko: '`## Execution Status`를 찾으세요. 완료한 작업과 남은 작업, 그 이유가 적혀 있습니다.',
                th: 'หา `## Execution Status` ซึ่งระบุว่างานใดเสร็จแล้ว งานใดยังเหลืออยู่ และเพราะอะไร'
              },
              {
                en: 'Look for a `## Follow-Up Items` section. It lists work that was out of scope for this plan.',
                vi: 'Tìm mục `## Follow-Up Items`. Mục này liệt kê những việc nằm ngoài phạm vi của kế hoạch.',
                ko: '`## Follow-Up Items` 섹션을 찾아보세요. 이번 계획의 범위를 벗어난 작업이 나열되어 있습니다.',
                th: 'มองหาหัวข้อ `## Follow-Up Items` ซึ่งแสดงงานที่อยู่นอกขอบเขตของแผนนี้'
              },
              {
                en: 'Open your plan again and look at the task headings. `#### [x] P01-T02` means done; `#### [ ] P01-T01` means still open.',
                vi: 'Mở lại kế hoạch và xem tiêu đề từng tác vụ. `#### [x] P01-T02` nghĩa là đã xong; `#### [ ] P01-T01` nghĩa là chưa hoàn tất.',
                ko: '계획을 다시 열고 작업 제목을 살펴보세요. `#### [x] P01-T02`는 완료, `#### [ ] P01-T01`은 미완료를 뜻합니다.',
                th: 'เปิดแผนอีกครั้งแล้วดูหัวข้องาน `#### [x] P01-T02` หมายถึงเสร็จแล้ว ส่วน `#### [ ] P01-T01` หมายถึงยังไม่เสร็จ'
              }
            ]
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'You see a `changes` folder next to `plans`. The changes log lists the files Copilot created or changed. Copilot ticks only the tasks it could verify itself. Tasks that need a person to check, such as Tab order, visible focus, Enter, the light theme, or a screen reader, can stay `[ ]`, and the phase `P01` stays `[ ]` until all its tasks are done. In the pilot, only `P01-T02` was ticked after Implement. Headings and wording may differ: HVE Core changes quickly.',
              vi: 'Bạn thấy thư mục `changes` nằm cạnh `plans`. Nhật ký thay đổi liệt kê các tệp Copilot đã tạo hoặc thay đổi. Copilot chỉ tích những tác vụ nó tự kiểm chứng được. Các tác vụ cần người kiểm tra, như thứ tự Tab, viền focus, phím Enter, giao diện sáng hay trình đọc màn hình, có thể vẫn là `[ ]`, và giai đoạn `P01` vẫn là `[ ]` cho đến khi hoàn tất mọi tác vụ trong giai đoạn này. Trong lần chạy thử, sau giai đoạn Implement chỉ có `P01-T02` được tích. Tiêu đề và cách diễn đạt có thể khác: HVE Core thay đổi rất nhanh.',
              ko: '`plans` 옆에 `changes` 폴더가 보입니다. 변경 기록에는 Copilot이 만들거나 변경한 파일이 나옵니다. Copilot은 스스로 확인할 수 있었던 작업만 완료로 표시합니다. Tab 이동 순서, 포커스 표시, Enter, 밝은 테마, 화면 읽기 프로그램처럼 사람이 확인해야 하는 작업은 `[ ]`로 남을 수 있습니다. `P01` 단계도 모든 작업이 끝날 때까지 `[ ]`로 남습니다. 사전 실습에서는 구현을 마친 뒤 `P01-T02`만 완료로 표시됐습니다. HVE Core는 빠르게 바뀌므로 제목과 표현은 다를 수 있습니다.',
              th: 'คุณจะเห็นโฟลเดอร์ `changes` อยู่ข้าง `plans` บันทึกการเปลี่ยนแปลงแสดงไฟล์ที่ Copilot สร้างหรือแก้ไข Copilot ติ๊กเฉพาะงานที่ตรวจสอบเองได้ งานที่ต้องให้คนตรวจ เช่น ลำดับการกด Tab การมองเห็นโฟกัส ปุ่ม Enter ธีมสว่าง หรือโปรแกรมอ่านหน้าจอ อาจยังเป็น `[ ]` และขั้น `P01` จะยังเป็น `[ ]` จนกว่างานในขั้นนั้นจะเสร็จทั้งหมด ในการทดลอง หลังจบขั้นพัฒนามีเพียง `P01-T02` ที่ถูกติ๊ก หัวข้อและถ้อยคำอาจต่างออกไปเพราะ HVE Core เปลี่ยนแปลงเร็ว'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'These are the records that [Review](#review) reads next. A reviewer that did not write the code can only trust what was saved.',
              vi: 'Ở giai đoạn [Review và tinh chỉnh](#review) tiếp theo, Copilot sẽ đọc những bản ghi này. Người review không trực tiếp viết code nên chỉ có thể dựa vào thông tin đã lưu.',
              ko: '다음 [검토](#review) 단계에서 읽는 기록이 바로 이것입니다. 코드를 직접 작성하지 않은 검토자는 저장된 내용만 근거로 삼을 수 있습니다.',
              th: 'ขั้น[ทบทวน](#review) ถัดไปจะอ่านบันทึกเหล่านี้ ผู้ทบทวนที่ไม่ได้เขียนโค้ดเองอาศัยได้เฉพาะสิ่งที่บันทึกไว้'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'An empty box is not waiting for Review. It is waiting for evidence. Once you have checked those items yourself in [Check the acceptance list](#implement-check-acceptance), tell Copilot what you saw with the prompt below, so it records the evidence and ticks the tasks. Leave a task unticked if you could not check it, for example with a screen reader.',
              vi: 'Ô còn trống nghĩa là vẫn thiếu bằng chứng. Bạn không cần đợi đến giai đoạn Review. Sau khi tự kiểm tra các mục đó ở bước [Kiểm tra danh sách nghiệm thu](#implement-check-acceptance), hãy dùng prompt bên dưới để báo kết quả cho Copilot. Copilot sẽ ghi lại bằng chứng và tích vào các tác vụ tương ứng. Nếu chưa thể kiểm tra một tác vụ, chẳng hạn như thử dùng trình đọc màn hình, hãy để trống ô tương ứng.',
              ko: '빈 확인란에 필요한 것은 검토 단계가 아니라 증거입니다. [인수 기준 확인](#implement-check-acceptance)에서 해당 항목을 직접 확인한 뒤 아래 프롬프트로 Copilot에 결과를 알려 주세요. 그러면 Copilot이 증거를 기록하고 작업을 완료로 표시합니다. 화면 읽기 프로그램 사용 등 확인하지 못한 작업은 선택하지 마세요.',
              th: 'ช่องที่ยังว่างหมายความว่ายังขาดหลักฐาน ไม่ใช่ว่าต้องรอถึงขั้นทบทวน เมื่อตรวจข้อต่าง ๆ เองใน[ตรวจรายการเกณฑ์การยอมรับ](#implement-check-acceptance) แล้ว ให้ใช้พรอมต์ด้านล่างบอก Copilot ว่าเห็นอะไร เพื่อให้บันทึกหลักฐานและติ๊กงาน เว้นงานที่ตรวจไม่ได้ไว้โดยไม่ต้องติ๊ก เช่น การทดสอบด้วยโปรแกรมอ่านหน้าจอ'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Record your manual checks', vi: 'Ghi lại kết quả kiểm tra thủ công', ko: '직접 확인한 결과 기록하기', th: 'บันทึกผลการตรวจด้วยตนเอง' },
            text: {
              en: 'I checked the open items myself: [say what passed, what failed, and what I could not check]. Record this as evidence in the changes log and tick only the plan tasks that are now fully verified. Do not change source files.',
              vi: 'Tôi đã tự kiểm tra các mục chưa hoàn tất: [nêu mục nào đạt, mục nào lỗi, mục nào tôi không kiểm tra được]. Hãy ghi kết quả này vào nhật ký thay đổi làm bằng chứng. Trong kế hoạch, chỉ đánh dấu những tác vụ đã được kiểm chứng đầy đủ. Không sửa tệp nguồn.',
              ko: '남은 항목을 직접 확인했습니다. [통과한 항목, 실패한 항목, 확인하지 못한 항목을 기재하세요]. 이 내용을 변경 기록에 증거로 남기고, 이제 검증을 모두 마친 계획의 작업만 완료로 표시해 주세요. 소스 파일은 변경하지 마세요.',
              th: 'ฉันตรวจรายการที่เหลือด้วยตนเองแล้ว: [ระบุสิ่งที่ผ่าน ไม่ผ่าน และตรวจไม่ได้] บันทึกผลนี้เป็นหลักฐานในบันทึกการเปลี่ยนแปลง แล้วติ๊กเฉพาะงานในแผนที่ตรวจสอบครบถ้วนแล้วเท่านั้น อย่าแก้ไขไฟล์ซอร์สโค้ด'
            }
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-read',
            kind: 'requirement',
            label: {
              en: 'I read the changes log and noticed whether it lists any follow-up items.',
              vi: 'Tôi đã đọc nhật ký thay đổi và kiểm tra xem có việc nào cần theo dõi không.',
              ko: '변경 기록을 읽고 후속 작업이 있는지 확인했습니다.',
              th: 'ฉันอ่านบันทึกการเปลี่ยนแปลงและตรวจดูว่ามีงานที่ต้องติดตามหรือไม่แล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-exists',
            kind: 'verify',
            label: {
              en: 'A changes log exists under `.copilot-tracking/changes/`.',
              vi: 'Có nhật ký thay đổi trong `.copilot-tracking/changes/`.',
              ko: '`.copilot-tracking/changes/`에 변경 기록이 있습니다.',
              th: 'มีบันทึกการเปลี่ยนแปลงใน `.copilot-tracking/changes/`'
            }
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-ticked',
            kind: 'verify',
            label: {
              en: 'My plan shows `[x]` for the tasks Copilot verified, and the changes log explains any task still `[ ]`.',
              vi: 'Kế hoạch của tôi có `[x]` ở những tác vụ Copilot đã kiểm chứng, và nhật ký thay đổi giải thích vì sao các tác vụ khác vẫn được đánh dấu `[ ]`.',
              ko: '계획에서 Copilot이 검증한 작업은 `[x]`로 표시되고, `[ ]`로 남은 작업의 이유는 변경 기록에 나옵니다.',
              th: 'ในแผนของฉัน งานที่ Copilot ตรวจสอบแล้วมีเครื่องหมาย `[x]` และบันทึกการเปลี่ยนแปลงอธิบายงานที่ยังเป็น `[ ]`'
            }
          }
        ]
      },
      {
        id: 'implement-check-git-status',
        title: { en: 'Check what Git will see', vi: 'Kiểm tra danh sách tệp Git hiển thị', ko: 'Git에 표시될 항목 확인하기', th: 'ตรวจรายการไฟล์ที่ Git แสดง' },
        why: {
          en: 'You want to commit the app, and you do not want to drag the HVE tracking files along.',
          vi: 'Bạn cần commit các tệp ứng dụng nhưng không đưa các tệp theo dõi của HVE vào commit.',
          ko: '앱만 커밋하고 HVE 추적 파일은 함께 포함하지 않도록 합니다.',
          th: 'คุณต้องการคอมมิตแอปโดยไม่รวมไฟล์ติดตามงานของ HVE ไปด้วย'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Open a terminal in `contoso-assistant` (on the CLI route, use a second terminal so Copilot keeps running) and run this command.',
              vi: 'Mở một terminal trong `contoso-assistant` (nếu dùng route CLI, hãy dùng terminal thứ hai để Copilot vẫn chạy) rồi chạy lệnh này.',
              ko: '`contoso-assistant`에서 터미널을 열고 다음 명령을 실행하세요. CLI를 사용한다면 Copilot이 계속 실행되도록 두 번째 터미널을 사용하세요.',
              th: 'เปิดเทอร์มินัลใน `contoso-assistant` แล้วเรียกใช้คำสั่งนี้ (หากใช้ CLI ให้ใช้เทอร์มินัลที่สองเพื่อให้ Copilot ทำงานต่อไปได้)'
            }
          },
          { type: 'command', label: { en: 'See what changed', vi: 'Xem những gì đã thay đổi', ko: '변경 사항 확인', th: 'ดูสิ่งที่เปลี่ยนแปลง' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: 'You see your new app files listed as untracked. `.copilot-tracking/` is not listed, because of the ignore rule you added in [Module 3](#first-rpi). Your `.gitignore` may be listed too if it was not committed earlier. That is fine.',
              vi: 'Bạn thấy các tệp mới của ứng dụng nằm trong danh sách chưa được theo dõi (untracked). `.copilot-tracking/` không xuất hiện vì quy tắc ignore bạn đã thêm ở [Module 3](#first-rpi). `.gitignore` của bạn cũng có thể xuất hiện nếu trước đó nó chưa được commit. Như vậy là ổn.',
              ko: '새 앱 파일이 아직 추적되지 않는 파일로 표시됩니다. [모듈 3](#first-rpi)에서 추가한 제외 규칙 덕분에 `.copilot-tracking/`은 표시되지 않습니다. `.gitignore`를 아직 커밋하지 않았다면 함께 표시될 수 있습니다. 정상입니다.',
              th: 'ไฟล์แอปใหม่จะแสดงเป็นไฟล์ที่ Git ยังไม่ติดตาม ส่วน `.copilot-tracking/` จะไม่ปรากฏเพราะกฎละเว้นที่เพิ่มไว้ใน[โมดูล 3](#first-rpi) หากยังไม่ได้คอมมิต `.gitignore` ไฟล์นี้อาจแสดงด้วย ซึ่งเป็นเรื่องปกติ'
            }
          },
          { type: 'command', label: { en: 'Confirm the ignore rule', vi: 'Xác nhận quy tắc ignore', ko: '제외 규칙 확인', th: 'ตรวจสอบกฎละเว้น' }, ref: 'gitCheckIgnore' },
          {
            type: 'text',
            text: {
              en: 'This prints the `.gitignore` line that hides `.copilot-tracking`.',
              vi: 'Lệnh này in ra dòng trong `.gitignore` khiến Git bỏ qua `.copilot-tracking`.',
              ko: '이 명령은 `.copilot-tracking`을 제외하는 `.gitignore`의 해당 줄을 출력합니다.',
              th: 'คำสั่งนี้แสดงบรรทัดใน `.gitignore` ที่ทำให้ Git ละเว้น `.copilot-tracking`'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If `.copilot-tracking/` still shows up in `git status`, do not commit yet. Add the ignore rule with the command below, then run `git status` again.',
              vi: 'Nếu `.copilot-tracking/` vẫn xuất hiện trong `git status`, đừng commit vội. Hãy thêm quy tắc ignore bằng lệnh bên dưới, rồi chạy lại `git status`.',
              ko: '`git status`에 `.copilot-tracking/`이 계속 표시되면 아직 커밋하지 마세요. 아래 명령으로 제외 규칙을 추가한 뒤 `git status`를 다시 실행하세요.',
              th: 'หาก `.copilot-tracking/` ยังปรากฏใน `git status` อย่าเพิ่งคอมมิต เพิ่มกฎละเว้นด้วยคำสั่งด้านล่าง แล้วเรียกใช้ `git status` อีกครั้ง'
            }
          },
          {
            type: 'command',
            label: { en: 'Add the ignore rule if it is missing', vi: 'Thêm quy tắc ignore nếu còn thiếu', ko: '제외 규칙이 없으면 추가하기', th: 'เพิ่มกฎละเว้นหากยังไม่มี' },
            byOs: {
              windows: 'Add-Content -Path .gitignore -Value ".copilot-tracking/"',
              mac: 'echo ".copilot-tracking/" >> .gitignore',
              linux: 'echo ".copilot-tracking/" >> .gitignore'
            }
          },
          {
            type: 'check',
            id: 'implement-check-git-status-ran',
            kind: 'requirement',
            label: {
              en: 'I ran `git status` in my `contoso-assistant` folder.',
              vi: 'Tôi đã chạy `git status` trong thư mục `contoso-assistant`.',
              ko: '`contoso-assistant` 폴더에서 `git status`를 실행했습니다.',
              th: 'ฉันเรียกใช้ `git status` ในโฟลเดอร์ `contoso-assistant` แล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-check-git-status-ignored',
            kind: 'verify',
            label: {
              en: '`git status` lists my app files and does not list `.copilot-tracking/`.',
              vi: '`git status` liệt kê các tệp của ứng dụng và không liệt kê `.copilot-tracking/`.',
              ko: '`git status`에 앱 파일은 표시되고 `.copilot-tracking/`은 표시되지 않습니다.',
              th: '`git status` แสดงไฟล์แอปของฉัน แต่ไม่แสดง `.copilot-tracking/`'
            }
          }
        ]
      },
      {
        id: 'implement-commit',
        title: { en: 'Commit the app', vi: 'Commit ứng dụng', ko: '앱 커밋하기', th: 'คอมมิตแอป' },
        why: {
          en: 'A commit saves a version that works and gives Review a clear point to compare against.',
          vi: 'Một commit lưu lại phiên bản đã chạy tốt và cho Review một mốc rõ ràng để đối chiếu.',
          ko: '커밋하면 작동하는 버전이 저장되고 검토 단계에서 비교할 기준점이 명확해집니다.',
          th: 'การคอมมิตจะบันทึกเวอร์ชันที่ใช้ได้และให้จุดอ้างอิงที่ชัดเจนสำหรับเปรียบเทียบในขั้นทบทวน'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Run these three commands in order, in the terminal you opened in `contoso-assistant`.',
              vi: 'Chạy ba lệnh này theo thứ tự, trong terminal bạn đã mở ở `contoso-assistant`.',
              ko: '`contoso-assistant`에서 연 터미널에서 다음 세 명령을 순서대로 실행하세요.',
              th: 'เรียกใช้สามคำสั่งนี้ตามลำดับในเทอร์มินัลที่เปิดไว้ใน `contoso-assistant`'
            }
          },
          { type: 'command', label: { en: '1. Stage everything', vi: '1. Đưa mọi thay đổi vào staging', ko: '1. 모두 스테이징하기', th: '1. นำทั้งหมดเข้า staging area' }, ref: 'gitAddAll' },
          { type: 'command', label: { en: '2. Commit', vi: '2. Commit', ko: '2. 커밋하기', th: '2. คอมมิต' }, ref: 'gitCommitFirst' },
          { type: 'command', label: { en: '3. Look at the history', vi: '3. Xem lại lịch sử', ko: '3. 기록 보기', th: '3. ดูประวัติ' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: '`git add -A` stages every untracked file in the folder. Look at your `git status` output from the previous step first, and make sure only your app files are there. A commit stays on your machine: nothing is pushed anywhere.',
              vi: '`git add -A` đưa mọi tệp chưa được theo dõi trong thư mục vào staging. Hãy xem lại kết quả `git status` ở bước trước và chắc chắn chỉ có các tệp của ứng dụng. Commit chỉ nằm trên máy bạn: không có dữ liệu nào được đẩy lên máy chủ.',
              ko: '`git add -A`는 폴더 안에서 아직 추적되지 않는 파일을 모두 스테이징합니다. 먼저 이전 단계의 `git status` 결과를 보고 앱 파일만 있는지 확인하세요. 커밋은 내 컴퓨터에만 남고 어디에도 푸시되지 않습니다.',
              th: '`git add -A` นำไฟล์ทั้งหมดในโฟลเดอร์ที่ Git ยังไม่ติดตามเข้า staging area ดูผล `git status` จากขั้นตอนก่อนเพื่อให้แน่ใจว่ามีเฉพาะไฟล์แอปของคุณ คอมมิตจะอยู่ในเครื่องของคุณเท่านั้น ไม่มีการพุชไปที่อื่น'
            }
          },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` shows one line with a short hash and the message `feat: add workshop assistant`.',
              vi: '`git log --oneline` hiển thị một dòng gồm mã băm ngắn và thông điệp `feat: add workshop assistant`.',
              ko: '`git log --oneline`을 실행하면 짧은 해시와 `feat: add workshop assistant` 메시지가 한 줄에 표시됩니다.',
              th: '`git log --oneline` แสดงแฮชแบบย่อและข้อความ `feat: add workshop assistant` ในหนึ่งบรรทัด'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'If the commit fails', vi: 'Nếu commit bị lỗi', ko: '커밋에 실패할 때', th: 'หากคอมมิตไม่สำเร็จ' },
            text: {
              en: 'If `git commit` fails with `Author identity unknown`, Git does not know who you are yet. Set `user.name` and `user.email` as you did in [Module 1](#prereqs), then run the commit again.',
              vi: 'Nếu `git commit` báo lỗi `Author identity unknown`, nghĩa là Git chưa biết bạn là ai. Hãy đặt `user.name` và `user.email` như bạn đã làm ở [Module 1](#prereqs), rồi chạy lại lệnh commit.',
              ko: '`git commit`이 `Author identity unknown` 오류로 실패하면 Git에 사용자 정보가 아직 없는 것입니다. [모듈 1](#prereqs)에서처럼 `user.name`과 `user.email`을 설정한 뒤 다시 커밋하세요.',
              th: 'หาก `git commit` ไม่สำเร็จและแสดง `Author identity unknown` แสดงว่า Git ยังไม่รู้ว่าคุณเป็นใคร ให้ตั้งค่า `user.name` และ `user.email` ตามที่ทำใน[โมดูล 1](#prereqs) แล้วคอมมิตอีกครั้ง'
            }
          },
          {
            type: 'check',
            id: 'implement-commit-run',
            kind: 'requirement',
            label: {
              en: 'I staged everything with `git add -A` and committed it.',
              vi: 'Tôi đã đưa mọi thay đổi vào staging bằng `git add -A` và commit chúng.',
              ko: '`git add -A`로 모든 변경 사항을 스테이징한 뒤 커밋했습니다.',
              th: 'ฉันใช้ `git add -A` นำการเปลี่ยนแปลงทั้งหมดเข้า staging area แล้วคอมมิตเรียบร้อยแล้ว'
            }
          },
          {
            type: 'check',
            id: 'implement-commit-log',
            kind: 'verify',
            label: {
              en: '`git log --oneline` shows my new commit.',
              vi: '`git log --oneline` hiển thị commit mới của tôi.',
              ko: '`git log --oneline`에 새 커밋이 표시됩니다.',
              th: '`git log --oneline` แสดงคอมมิตใหม่ของฉัน'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
