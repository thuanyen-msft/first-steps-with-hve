/* M8: run the full RPI workflow for a second feature, optionally use the RPI Workflow canvas, and resume from saved state. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = HVE.text;
  var H = HVE.refs.canvasHosts;
  var move = HVE.spec.assistant.roomChange;

  // One verify check per room update requirement, so the learner ticks what they saw with their own eyes.
  var acceptChecks = move.requirements.map(function (item, i) {
    return { type: 'check', id: 'full-accept-' + (i + 1), kind: 'verify', label: item };
  });

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'full',
    group: 'hero',
    title: { en: 'Full workflow and the RPI Workflow canvas', vi: 'Quy trình đầy đủ và canvas RPI Workflow', ko: '전체 워크플로와 RPI Workflow 캔버스', th: 'เวิร์กโฟลว์แบบเต็มและแคนวาส RPI Workflow' },
    summary: {
      en: 'Lab 1 moved, but the agenda did not change. Run one resumable RPI loop to handle conflicting sources, with or without the RPI Workflow canvas.',
      vi: 'Lab 1 đã đổi phòng nhưng lịch vẫn như cũ. Chạy một vòng RPI có thể tiếp tục để xử lý nguồn mâu thuẫn, có hoặc không có canvas RPI Workflow.',
      ko: 'Lab 1의 장소가 바뀌었지만 일정표는 그대로입니다. RPI Workflow 캔버스 사용 여부와 관계없이, 중단했다가 재개할 수 있는 RPI 사이클을 한 번 실행해 출처 간 불일치를 해결해 보세요.',
      th: 'Lab 1 ย้ายห้องแล้ว แต่กำหนดการยังเหมือนเดิม ลองรัน RPI หนึ่งรอบแบบที่กลับมาทำต่อได้เพื่อจัดการข้อมูลจากแหล่งที่ขัดกัน จะใช้แคนวาส RPI Workflow หรือไม่ก็ได้'
    },
    goal: T(
      'Teach the assistant to use the new room notice with phase=full, then resume from saved files.',
      'Dùng phase=full để trợ lý biết tra thông báo đổi phòng, sau đó tiếp tục từ tệp đã lưu.',
      'phase=full 옵션으로 도우미가 새 강의실 공지를 반영하도록 한 뒤 저장된 파일에서 작업을 재개하세요.',
      'ใช้ phase=full สอนให้ผู้ช่วยใช้ประกาศเปลี่ยนห้องล่าสุด แล้วกลับมาทำต่อจากไฟล์ที่บันทึกไว้'
    ),
    produces: [
      T('A commit that handles room announcements', 'Một commit xử lý thông báo đổi phòng', '강의실 공지를 처리하는 커밋', 'คอมมิตที่รองรับประกาศเปลี่ยนห้อง'),
      T('A *-state.json file, a plan and a changes log', 'Một tệp *-state.json, một kế hoạch và một changes log', '*-state.json 파일, 계획, 변경 로그', 'ไฟล์ *-state.json แผน และบันทึกการเปลี่ยนแปลง'),
      T('A resumed session picked up from saved state', 'Một phiên được tiếp tục từ trạng thái đã lưu', '저장된 상태에서 재개한 세션', 'เซสชันที่กลับมาทำต่อจากสถานะที่บันทึกไว้')
    ],
    needs: [
      T('Modules 6 and 7 done: Contoso Workshop Assistant committed', 'Đã xong module 6 và 7: Contoso Workshop Assistant đã commit', '모듈 6과 7 완료: Contoso Workshop Assistant 커밋 완료', 'ผ่านโมดูล 6 และ 7 แล้ว โดยคอมมิต Contoso Workshop Assistant เรียบร้อยแล้ว'),
      T('Optional: a client that offers canvases', 'Tùy chọn: client có hỗ trợ canvas', '선택 사항: 캔버스를 지원하는 클라이언트', 'ไม่บังคับ: ไคลเอนต์ที่รองรับแคนวาส')
    ],
    done: [
      T('The room changed, the time did not, and git status is clean', 'Phòng đã đổi, giờ không đổi và git status sạch', '강의실만 바뀌고 시간은 그대로이며 git status에 미커밋 변경 사항이 없음', 'ห้องเปลี่ยนไป เวลาไม่เปลี่ยน และ git status ไม่แสดงการเปลี่ยนแปลงที่ค้างอยู่'),
      T('You found the state file and resumed after clearing the chat', 'Bạn đã tìm thấy tệp trạng thái và tiếp tục sau khi xóa chat', '상태 파일을 찾고 채팅을 지운 뒤 작업을 재개함', 'พบไฟล์สถานะและกลับมาทำต่อได้หลังล้างแชต')
    ],
    facilitator: {
      minutes: 30,
      talkingPoints: [
        {
          en: 'In the earlier modules you ran the phases one at a time. `phase=full` chains Plan, Implement, Review and Follow-up in one resumable run, and `mode=manual` keeps the learner as the gate at every handover.',
          vi: 'Ở các module trước, học viên chạy từng phase một. `phase=full` nối Plan, Implement, Review và Follow-up trong một lượt chạy có thể tiếp tục, còn `mode=manual` giữ học viên làm người duyệt ở mỗi lần chuyển giao.',
          ko: '앞선 모듈에서는 단계를 하나씩 실행했습니다. `phase=full`은 Plan, Implement, Review, Follow-up을 재개 가능한 한 번의 실행으로 연결합니다. `mode=manual`을 쓰면 단계가 바뀔 때마다 학습자가 진행 여부를 결정합니다.',
          th: 'ในโมดูลก่อน คุณรันทีละขั้น `phase=full` จะรวม Plan, Implement, Review และ Follow-up ไว้ในการรันครั้งเดียวที่กลับมาทำต่อได้ ส่วน `mode=manual` ให้ผู้เรียนอนุมัติทุกครั้งก่อนเปลี่ยนขั้น'
        },
        {
          en: 'Pick the size of the tool to match the task: `phase=full` when the task is clear enough to carry through, a single phase such as `phase=plan` or `phase=research` when you only need a plan or evidence, and `{{skill:code-review}}` when you only need a review. In VS Code the plugin name is part of the command.',
          vi: 'Chọn công cụ vừa với công việc: `phase=full` khi nhiệm vụ đủ rõ để làm trọn vòng, một phase riêng như `phase=plan` hoặc `phase=research` khi chỉ cần kế hoạch hay bằng chứng, và `{{skill:code-review}}` khi chỉ cần một lượt review. Trong VS Code, tên plugin là một phần của lệnh.',
          ko: '작업 범위에 맞는 도구를 고르세요. 끝까지 진행할 만큼 작업이 명확하면 `phase=full`, 계획이나 근거만 필요하면 `phase=plan`이나 `phase=research` 같은 단일 단계, 검토만 필요하면 `{{skill:code-review}}`를 쓰세요. VS Code에서는 명령에 플러그인 이름이 들어갑니다.',
          th: 'เลือกเครื่องมือให้เหมาะกับขนาดงาน ใช้ `phase=full` เมื่องานชัดเจนพอจะทำจนจบ ใช้ขั้นเดียว เช่น `phase=plan` หรือ `phase=research` เมื่อต้องการแค่แผนหรือหลักฐาน และใช้ `{{skill:code-review}}` เมื่อต้องการแค่การตรวจทาน ใน VS Code ชื่อปลั๊กอินเป็นส่วนหนึ่งของคำสั่ง'
        },
        {
          en: 'The RPI Workflow canvas is a preview feature and a convenience, not a requirement. It ships in the plugin, not in the VS Code extension (VSIX), and every step works in plain chat.',
          vi: 'Canvas RPI Workflow là tính năng preview và chỉ để tiện hơn, không bắt buộc. Nó đi kèm plugin chứ không có trong extension VS Code (VSIX), và mọi bước đều chạy được trong chat thông thường.',
          ko: 'RPI Workflow 캔버스는 편의를 위한 미리 보기 기능으로, 필수는 아닙니다. VS Code 확장(VSIX)이 아닌 플러그인에 포함되며, 모든 단계는 일반 채팅으로도 진행할 수 있습니다.',
          th: 'แคนวาส RPI Workflow เป็นฟีเจอร์รุ่นตัวอย่างที่ช่วยให้ใช้งานสะดวกขึ้น แต่ไม่จำเป็นต้องใช้ ฟีเจอร์นี้มาพร้อมปลั๊กอิน ไม่ได้อยู่ในส่วนขยาย VS Code (VSIX) และทำทุกขั้นในแชตปกติได้'
        },
        {
          en: 'The saved files are the memory: the plan, the change log and the `*-state.json` file under `.copilot-tracking/`. That is why `/clear` is safe when the chat goes stale.',
          vi: 'Các tệp đã lưu chính là bộ nhớ: kế hoạch, nhật ký thay đổi và tệp `*-state.json` trong `.copilot-tracking/`. Vì vậy dùng `/clear` khi chat đã cũ là an toàn.',
          ko: '워크플로가 기억하는 내용은 `.copilot-tracking/` 아래에 저장된 계획, 변경 로그, `*-state.json` 파일에 담겨 있습니다. 그래서 이전 대화가 더 이상 도움이 되지 않으면 `/clear`로 지워도 안전합니다.',
          th: 'เวิร์กโฟลว์จดจำงานผ่านไฟล์ที่บันทึกไว้ใน `.copilot-tracking/` ได้แก่ แผน บันทึกการเปลี่ยนแปลง และไฟล์ `*-state.json` จึงใช้ `/clear` ได้อย่างปลอดภัยเมื่อแชตเดิมไม่ช่วยแล้ว'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which they would choose on a real task, **Do each stage and wait for me** or **Do the whole loop through review**, and what would make them switch.',
          vi: 'Điểm kiểm tra: hỏi cả lớp trong một nhiệm vụ thật họ sẽ chọn **Làm từng giai đoạn và chờ tôi xác nhận** hay **Làm trọn quy trình đến review**, và điều gì khiến họ đổi ý.',
          ko: '확인 질문: 실제 작업이라면 **Do each stage and wait for me**와 **Do the whole loop through review** 중 무엇을 선택할지, 어떤 상황에서 선택을 바꿀지 참가자들에게 물어보세요.',
          th: 'จุดตรวจ: ถามผู้เข้าร่วมว่าถ้าเป็นงานจริงจะเลือก **Do each stage and wait for me** หรือ **Do the whole loop through review** และอะไรจะทำให้เปลี่ยนใจ'
        },
        {
          en: 'Checkpoint: ask the room who got a decision question, whether they answered it in chat or in the canvas, and why they chose that answer.',
          vi: 'Điểm kiểm tra: hỏi cả lớp ai nhận được câu hỏi quyết định, họ trả lời trong chat hay trong canvas, và vì sao chọn câu trả lời đó.',
          ko: '확인 질문: 결정이 필요한 질문을 받은 사람이 있는지, 채팅과 캔버스 중 어디에서 답했는지, 왜 그렇게 답했는지 물어보세요.',
          th: 'จุดตรวจ: ถามว่าใครได้รับคำถามที่ต้องตัดสินใจบ้าง ตอบในแชตหรือแคนวาส และทำไมจึงเลือกคำตอบนั้น'
        },
        {
          en: 'Checkpoint: ask learners to locate `*-state.json`. What else would a colleague need to pick up the room change?',
          vi: 'Điểm kiểm tra: yêu cầu cả lớp chỉ ra đường dẫn tệp `*-state.json` của mình và nói họ sẽ đưa gì cho đồng nghiệp để người đó tiếp tục phần việc đổi phòng.',
          ko: '확인 질문: 학습자에게 `*-state.json`을 찾아보라고 하세요. 동료가 강의실 변경 작업을 이어받으려면 무엇이 더 필요할까요?',
          th: 'จุดตรวจ: ให้ผู้เรียนหา `*-state.json` แล้วถามว่าเพื่อนร่วมงานต้องใช้อะไรอีกบ้างจึงจะรับช่วงงานเปลี่ยนห้องต่อได้'
        }
      ]
    },
    steps: [
      {
        id: 'full-set-the-scene',
        title: { en: 'Know what phase=full adds', vi: 'Hiểu phase=full bổ sung điều gì', ko: 'phase=full 사용 시 달라지는 점 알아보기', th: 'ดูว่า phase=full เพิ่มอะไรบ้าง' },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: a bare `phase=full` without `mode=manual` asked how to run the loop, offering the five choices listed here. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong lượt pilot của người hướng dẫn trên ứng dụng Copilot: `phase=full` đứng một mình, không có `mode=manual`, hỏi cách chạy vòng lặp với năm lựa chọn liệt kê ở đây. Client CLI và VS Code chưa được chạy.',
            '진행자가 Copilot 앱에서 시범 실행해 확인했습니다. `mode=manual` 없이 `phase=full`만 입력하자 사이클을 어떻게 실행할지 물으며 여기에 나온 다섯 가지 선택지를 제시했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ผู้สอนได้ทดลองในแอป Copilot แล้ว เมื่อใช้ `phase=full` อย่างเดียวโดยไม่มี `mode=manual` ระบบถามว่าจะรันรอบนี้อย่างไร พร้อมตัวเลือกห้าข้อตามที่ระบุไว้ที่นี่ ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlRpiSkill',
          verified: '2026-12-30'
        },
        why: {
          en: 'One resumable run keeps the plan, the code and the review connected, while you stay in charge of every handover.',
          vi: 'Một lượt chạy có thể tiếp tục giữ kế hoạch, code và review gắn kết với nhau, còn bạn vẫn nắm quyền ở mỗi lần chuyển giao.',
          ko: '재개 가능한 한 번의 실행으로 계획, 코드, 검토를 연결하면서 단계 전환은 매번 직접 결정합니다.',
          th: 'การรันครั้งเดียวที่กลับมาทำต่อได้ช่วยเชื่อมแผน โค้ด และการตรวจทานเข้าด้วยกัน โดยคุณยังควบคุมการเปลี่ยนขั้นทุกครั้ง'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Until now you ran the phases one at a time. `phase=full` runs Plan, Implement, Review and Follow-up as one session that saves its progress, so you can stop and pick it up again.',
              vi: 'Cho đến giờ bạn chạy từng phase một. `phase=full` chạy Plan, Implement, Review và Follow-up trong một phiên có lưu tiến độ, nên bạn có thể dừng lại rồi tiếp tục.',
              ko: '지금까지는 단계를 하나씩 실행했습니다. `phase=full`은 Plan, Implement, Review, Follow-up을 하나의 세션에서 실행하고 진행 상황을 저장하므로, 중단했다가 다시 이어갈 수 있습니다.',
              th: 'ที่ผ่านมา คุณรันทีละขั้น `phase=full` จะรัน Plan, Implement, Review และ Follow-up ในเซสชันเดียวที่บันทึกความคืบหน้าไว้ คุณจึงหยุดแล้วกลับมาทำต่อได้'
            }
          },
          {
            type: 'table',
            head: [{ en: 'Option', vi: 'Tùy chọn', ko: '옵션', th: 'ตัวเลือก' }, { en: 'What it does', vi: 'Tác dụng', ko: '동작', th: 'การทำงาน' }],
            rows: [
              [
                { en: '`phase=full`', vi: '`phase=full`', ko: '`phase=full`', th: '`phase=full`' },
                { en: 'Runs the whole loop and writes a state file, so the run is resumable.', vi: 'Chạy cả vòng lặp và ghi một tệp trạng thái, nên lượt chạy có thể tiếp tục.', ko: '전체 사이클을 실행하고 상태 파일을 작성하므로 실행을 재개할 수 있습니다.', th: 'รันครบทั้งรอบและเขียนไฟล์สถานะไว้ให้กลับมาทำต่อได้' }
              ],
              [
                { en: '`mode=manual`', vi: '`mode=manual`', ko: '`mode=manual`', th: '`mode=manual`' },
                { en: 'Stops for your approval at every phase transition.', vi: 'Dừng lại chờ bạn duyệt ở mỗi lần chuyển phase.', ko: '단계가 바뀔 때마다 멈춰 승인을 기다립니다.', th: 'หยุดรอคุณอนุมัติทุกครั้งก่อนเปลี่ยนขั้น' }
              ],
              [
                { en: '**Do each stage and wait for me**', vi: '**Làm từng giai đoạn và chờ tôi xác nhận**', ko: '**Do each stage and wait for me**', th: '**Do each stage and wait for me**' },
                { en: 'Without `mode=manual`, Copilot asks how to run the loop. This choice matches `mode=manual`: it stops at every phase transition. Choose it in this module.', vi: 'Khi không có `mode=manual`, Copilot hỏi cách chạy vòng lặp. Lựa chọn này tương đương `mode=manual`: dừng ở mỗi lần chuyển phase. Hãy chọn nó trong module này.', ko: '`mode=manual`을 생략하면 Copilot이 사이클 실행 방식을 묻습니다. 이 옵션은 `mode=manual`과 마찬가지로 단계가 바뀔 때마다 멈춥니다. 이 모듈에서는 이 옵션을 선택하세요.', th: 'หากไม่ระบุ `mode=manual` Copilot จะถามว่าจะรันรอบนี้อย่างไร ตัวเลือกนี้ทำงานเหมือน `mode=manual` คือหยุดทุกครั้งก่อนเปลี่ยนขั้น ให้เลือกข้อนี้ในโมดูลนี้' }
              ],
              [
                { en: '**Review the plan together before implementing**', vi: '**Cùng duyệt kế hoạch trước khi triển khai**', ko: '**Review the plan together before implementing**', th: '**Review the plan together before implementing**' },
                { en: 'Stops once, before implementation, so you can read the plan and decide.', vi: 'Dừng một lần, trước bước triển khai, để bạn đọc kế hoạch rồi quyết định.', ko: '계획을 읽고 결정할 수 있도록 구현 전에 한 번 멈춥니다.', th: 'หยุดหนึ่งครั้งก่อนลงมือทำ เพื่อให้คุณอ่านแผนและตัดสินใจ' }
              ],
              [
                { en: '**Continue, but ask me at key decisions**', vi: '**Tiếp tục, nhưng hỏi tôi ở các quyết định quan trọng**', ko: '**Continue, but ask me at key decisions**', th: '**Continue, but ask me at key decisions**' },
                { en: 'Carries on between phases and only stops for decisions.', vi: 'Đi tiếp giữa các phase và chỉ dừng khi có quyết định.', ko: '단계 사이에는 계속 진행하고 결정이 필요할 때만 멈춥니다.', th: 'ทำต่อเนื่องข้ามขั้นและหยุดเฉพาะเมื่อต้องตัดสินใจ' }
              ],
              [
                { en: '**Do the whole loop through review**', vi: '**Làm trọn quy trình đến review**', ko: '**Do the whole loop through review**', th: '**Do the whole loop through review**' },
                { en: 'Carries on through implementation and review without stopping. Use it only for a task you trust.', vi: 'Đi qua triển khai và review mà không dừng. Chỉ dùng cho nhiệm vụ bạn tin tưởng.', ko: '구현부터 검토까지 멈추지 않고 진행합니다. 안심하고 맡길 수 있는 작업에만 쓰세요.', th: 'ทำต่อเนื่องจนผ่านการลงมือทำและตรวจทานโดยไม่หยุด ใช้เฉพาะงานที่คุณมั่นใจว่าจะปล่อยให้ทำเองได้' }
              ],
              [
                { en: '**Answered in the RPI Workflow canvas**', vi: '**Đã trả lời trong RPI Workflow canvas**', ko: '**Answered in the RPI Workflow canvas**', th: '**Answered in the RPI Workflow canvas**' },
                { en: 'Choose this only if you already answered the same question on the canvas.', vi: 'Chỉ chọn khi bạn đã trả lời cùng câu hỏi đó trên canvas.', ko: '캔버스에서 같은 질문에 이미 답한 경우에만 선택하세요.', th: 'เลือกข้อนี้เฉพาะเมื่อตอบคำถามเดียวกันในแคนวาสไปแล้ว' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The exact wording of these choices follows your chat language and HVE Core version. Match them by meaning.',
              vi: 'Cách diễn đạt chính xác của các lựa chọn phụ thuộc ngôn ngữ chat và phiên bản HVE Core. Hãy đối chiếu theo ý nghĩa.',
              ko: '선택지의 문구는 채팅 언어와 HVE Core 버전에 따라 달라집니다. 의미를 기준으로 고르세요.',
              th: 'ข้อความของตัวเลือกอาจต่างกันตามภาษาที่ใช้แชตและเวอร์ชัน HVE Core ให้เลือกตามความหมาย'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Open your original assistant. Ask `Where is Lab 1?` and record **Room A** with `agenda.md`. The trainer now sends this notice. Before changing anything, decide which source should win for the room and which should win for the time.',
              vi: 'Mở trợ lý ban đầu. Hỏi `Where is Lab 1?` và ghi **Room A** kèm `agenda.md`. Giảng viên vừa gửi thông báo sau. Trước khi sửa, hãy quyết định nguồn nào xác định phòng và nguồn nào xác định giờ.',
              ko: '기존 도우미를 열고 `Where is Lab 1?`이라고 물어보세요. 답변 **Room A**와 출처 `agenda.md`를 기록하세요. 이제 강사가 다음 공지를 보냅니다. 변경하기 전에 강의실과 시간에 각각 어떤 출처를 우선할지 결정하세요.',
              th: 'เปิดผู้ช่วยเดิม ถามว่า `Where is Lab 1?` แล้วจดคำตอบ **Room A** พร้อมแหล่งข้อมูล `agenda.md` ตอนนี้ผู้สอนส่งประกาศต่อไปนี้มา ก่อนแก้ไขอะไร ให้ตัดสินใจว่าจะยึดแหล่งใดเป็นหลักสำหรับห้องและแหล่งใดสำหรับเวลา'
            }
          },
          { type: 'code', label: T('New entry for announcements.md', 'Mục mới cho announcements.md', 'announcements.md에 추가할 새 항목', 'รายการใหม่สำหรับ announcements.md'), value: move.announcement },
          {
            type: 'text',
            text: {
              en: 'First, check the practice folder. Open `contoso-assistant` in your client and run these two commands in a terminal there.',
              vi: 'Trước tiên, hãy kiểm tra thư mục thực hành. Mở `contoso-assistant` trong client của bạn và chạy hai lệnh này trong terminal tại đó.',
              ko: '먼저 실습 폴더를 확인하세요. 클라이언트에서 `contoso-assistant`를 열고 해당 폴더의 터미널에서 다음 두 명령을 실행하세요.',
              th: 'ตรวจโฟลเดอร์ฝึกก่อน เปิด `contoso-assistant` ในไคลเอนต์แล้วรันสองคำสั่งนี้ในเทอร์มินัลที่โฟลเดอร์นั้น'
            }
          },
          { type: 'command', label: { en: 'See what is uncommitted', vi: 'Xem những gì chưa commit', ko: '커밋하지 않은 변경 사항 확인', th: 'ดูสิ่งที่ยังไม่ได้คอมมิต' }, ref: 'gitStatus' },
          { type: 'command', label: { en: 'See your commits', vi: 'Xem các commit của bạn', ko: '내 커밋 확인', th: 'ดูคอมมิตของคุณ' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Resolve any changes from [Implement](#implement) or [Review](#review) first. A clean start makes it easier to spot edits to the original agenda.',
              vi: 'Xử lý các thay đổi từ [Implement](#implement) hoặc [Review](#review) trước. Bắt đầu từ trạng thái sạch giúp bạn phát hiện chỉnh sửa lịch gốc.',
              ko: '[구현](#implement) 또는 [검토](#review)에서 남은 변경 사항을 먼저 정리하세요. 미처리 변경 사항 없이 시작하면 원본 일정표가 수정됐는지 쉽게 알 수 있습니다.',
              th: 'จัดการการเปลี่ยนแปลงที่ค้างจาก[การลงมือทำ](#implement)หรือ[การตรวจทาน](#review)ก่อน หากเริ่มโดยไม่มีงานค้าง จะสังเกตได้ง่ายขึ้นว่ากำหนดการเดิมถูกแก้ไขหรือไม่'
            }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-clean-tree',
            kind: 'requirement',
            label: { en: 'I ran `git status` in `contoso-assistant` and nothing from earlier modules is left uncommitted.', vi: 'Tôi đã chạy `git status` trong `contoso-assistant` và không còn thay đổi nào từ các module trước chưa được commit.', ko: '`contoso-assistant`에서 `git status`를 실행해 이전 모듈에서 커밋하지 않은 변경 사항이 없음을 확인했습니다.', th: 'ฉันรัน `git status` ใน `contoso-assistant` แล้ว และไม่มีการเปลี่ยนแปลงจากโมดูลก่อนที่ยังไม่ได้คอมมิต' }
          },
          {
            type: 'check',
            id: 'full-set-the-scene-first-commit',
            kind: 'verify',
            label: { en: '`git log --oneline` lists my `feat: add workshop assistant` commit.', vi: '`git log --oneline` liệt kê commit `feat: add workshop assistant` của tôi.', ko: '`git log --oneline`에 내 `feat: add workshop assistant` 커밋이 표시됩니다.', th: '`git log --oneline` แสดงคอมมิต `feat: add workshop assistant` ของฉัน' }
          }
        ]
      },
      {
        id: 'full-canvas-enable',
        optional: true,
        title: { en: 'Optional: turn on the RPI Workflow canvas', vi: 'Tùy chọn: bật canvas RPI Workflow', ko: '선택 사항: RPI Workflow 캔버스 켜기', th: 'ไม่บังคับ: เปิดแคนวาส RPI Workflow' },
        summary: {
          en: 'The canvas shows phases and decisions beside the chat. Skip this step to stay in plain chat.',
          vi: 'Canvas hiển thị các phase và quyết định bên cạnh khung chat. Bỏ qua bước này để dùng chat thông thường.',
          ko: '캔버스는 채팅 옆에 단계와 결정 사항을 표시합니다. 일반 채팅만 사용하려면 이 단계를 건너뛰세요.',
          th: 'แคนวาสแสดงขั้นตอนและเรื่องที่ต้องตัดสินใจข้างแชต หากต้องการใช้แชตปกติต่อ ให้ข้ามขั้นตอนนี้'
        },
        why: {
          en: 'A side panel lets you read the plan and answer decisions without scrolling through the chat.',
          vi: 'Một bảng bên cạnh giúp bạn đọc kế hoạch và trả lời quyết định mà không phải cuộn khung chat.',
          ko: '측면 패널에서 채팅을 스크롤하지 않고도 계획을 읽고 결정이 필요한 질문에 답할 수 있습니다.',
          th: 'แผงด้านข้างช่วยให้คุณอ่านแผนและตอบคำถามที่ต้องตัดสินใจได้โดยไม่ต้องเลื่อนดูแชต'
        },
        verification: {
          status: 'documented',
          note: {
            en: 'Checked against the HVE canvas guide. The RPI Workflow canvas was also opened in the Copilot app with its sample session at every stage, which showed the Not connected page, the phase rail, all five views, and Review and send. The CLI and VS Code clients were not run.',
            vi: 'Đối chiếu với hướng dẫn canvas của HVE. Canvas RPI Workflow cũng đã được mở trong ứng dụng Copilot cùng phiên mẫu ở mọi giai đoạn, hiển thị trang Not connected, thanh phase, cả năm màn hình và Review and send. Client CLI và VS Code chưa được chạy.',
            ko: 'HVE 캔버스 가이드와 대조했습니다. Copilot 앱에서 각 단계의 샘플 세션으로 RPI Workflow 캔버스도 열어 Not connected 페이지, 단계 표시줄, 다섯 가지 보기, Review and send를 확인했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            th: 'ตรวจเทียบกับคู่มือแคนวาส HVE แล้ว และเปิดแคนวาส RPI Workflow ในแอป Copilot ด้วยเซสชันตัวอย่างทุกขั้น พบหน้า Not connected แถบขั้นตอน มุมมองทั้งห้า และ Review and send ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          },
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Preview feature', vi: 'Tính năng preview', ko: '미리 보기 기능', th: 'ฟีเจอร์รุ่นตัวอย่าง' },
            text: {
              en: 'Canvases are a preview feature, so a host update can change how they open or look. Every step in this module also works in plain chat, so skip this step whenever canvases are not available to you.',
              vi: 'Canvas là tính năng preview, nên bản cập nhật của client có thể thay đổi cách chúng mở hoặc hiển thị. Mọi bước trong module này cũng chạy được trong chat thông thường, vì vậy hãy bỏ qua bước này nếu bạn không dùng được canvas.',
              ko: '캔버스는 미리 보기 기능이므로 호스트가 업데이트되면 여는 방법이나 모양이 바뀔 수 있습니다. 이 모듈의 모든 단계는 일반 채팅에서도 진행할 수 있으니 캔버스를 사용할 수 없다면 이 단계를 건너뛰세요.',
              th: 'แคนวาสเป็นฟีเจอร์รุ่นตัวอย่าง วิธีเปิดหรือหน้าตาจึงอาจเปลี่ยนเมื่อโฮสต์อัปเดต ทุกขั้นในโมดูลนี้ทำในแชตปกติได้เช่นกัน หากใช้แคนวาสไม่ได้ ให้ข้ามขั้นตอนนี้'
            }
          },
          {
            type: 'text',
            text: {
              en: 'The RPI Workflow canvas (`hve-core-rpi-workflow`) comes with the `hve-core` plugin you installed in the [install module](#install). When you run `{{skill:rpi}} phase=full` and your client offers canvases, it opens beside the chat and follows the session.',
              vi: 'Canvas RPI Workflow (`hve-core-rpi-workflow`) đi kèm plugin `hve-core` bạn đã cài ở [module cài đặt](#install). Khi bạn chạy `{{skill:rpi}} phase=full` và client có hỗ trợ canvas, nó mở bên cạnh khung chat và theo dõi phiên làm việc.',
              ko: 'RPI Workflow 캔버스(`hve-core-rpi-workflow`)는 [설치 모듈](#install)에서 설치한 `hve-core` 플러그인에 포함됩니다. 캔버스를 지원하는 클라이언트에서 `{{skill:rpi}} phase=full`을 실행하면 채팅 옆에 캔버스가 열리고 세션 진행 상황이 표시됩니다.',
              th: 'แคนวาส RPI Workflow (`hve-core-rpi-workflow`) มาพร้อมปลั๊กอิน `hve-core` ที่ติดตั้งใน[โมดูลการติดตั้ง](#install) เมื่อรัน `{{skill:rpi}} phase=full` ในไคลเอนต์ที่รองรับแคนวาส แคนวาสจะเปิดข้างแชตและแสดงความคืบหน้าของเซสชัน'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'The HVE Core VS Code extension (VSIX) has no canvases. If you only installed the extension, install the plugin instead, or stay in plain chat.',
              vi: 'Extension VS Code của HVE Core (VSIX) không có canvas. Nếu bạn chỉ cài extension, hãy cài plugin thay thế, hoặc dùng chat thông thường.',
              ko: 'HVE Core VS Code 확장(VSIX)에는 캔버스가 없습니다. 확장만 설치했다면 대신 플러그인을 설치하거나 일반 채팅을 계속 사용하세요.',
              th: 'ส่วนขยาย HVE Core สำหรับ VS Code (VSIX) ไม่มีแคนวาส หากติดตั้งแค่ส่วนขยาย ให้ติดตั้งปลั๊กอินแทนหรือใช้แชตปกติต่อ'
            }
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                { type: 'text', text: H.app },
                {
                  type: 'steps',
                  items: [
                    { en: 'Use a session in `contoso-assistant` where the `hve-core` plugin is installed.', vi: 'Dùng một phiên trong `contoso-assistant` đã cài plugin `hve-core`.', ko: '`hve-core` 플러그인이 설치된 `contoso-assistant` 세션을 사용하세요.', th: 'ใช้เซสชันใน `contoso-assistant` ที่ติดตั้งปลั๊กอิน `hve-core` แล้ว' },
                    { en: 'Run the prompt in the next step. When the skill offers the RPI Workflow canvas, it opens in the right side panel.', vi: 'Chạy prompt ở bước kế tiếp. Khi skill đưa ra canvas RPI Workflow, nó mở trong bảng bên phải.', ko: '다음 단계의 프롬프트를 실행하세요. 스킬에서 RPI Workflow 캔버스를 제공하면 오른쪽 패널에 열립니다.', th: 'รันพรอมต์ในขั้นตอนถัดไป เมื่อสกิลเสนอแคนวาส RPI Workflow แคนวาสจะเปิดในแผงด้านขวา' },
                    { en: 'If the panel stays empty, ask Copilot: "Open the RPI Workflow canvas."', vi: 'Nếu bảng vẫn trống, hãy nhờ Copilot: "Open the RPI Workflow canvas."', ko: '패널이 계속 비어 있으면 Copilot에 "RPI Workflow 캔버스를 열어 주세요."라고 요청하세요.', th: 'หากแผงยังว่างอยู่ ให้ขอ Copilot ว่า "เปิดแคนวาส RPI Workflow ให้หน่อย"' }
                  ]
                }
              ],
              cli: [
                { type: 'text', text: H.cli },
                { type: 'command', label: { en: 'Turn on experimental features in a running session', vi: 'Bật tính năng thử nghiệm trong phiên đang chạy', ko: '실행 중인 세션에서 실험적 기능 켜기', th: 'เปิดฟีเจอร์ทดลองในเซสชันที่กำลังรัน' }, ref: 'cliExperimental' },
                {
                  type: 'text',
                  text: {
                    en: 'Or quit and start Copilot CLI with the flag instead.',
                    vi: 'Hoặc thoát rồi khởi động lại Copilot CLI với cờ này.',
                    ko: '또는 종료한 뒤 플래그를 지정해 Copilot CLI를 다시 시작하세요.',
                    th: 'หรือออกแล้วเริ่ม Copilot CLI ใหม่โดยระบุแฟล็ก'
                  }
                },
                { type: 'command', label: { en: 'Start with the experimental flag', vi: 'Khởi động với cờ thử nghiệm', ko: '실험적 기능 플래그로 시작', th: 'เริ่มด้วยแฟล็กเปิดฟีเจอร์ทดลอง' }, value: 'copilot --experimental' },
                {
                  type: 'text',
                  text: {
                    en: 'Where the canvas appears in a terminal client was not checked for this site. If you cannot find it, ask Copilot to open the RPI Workflow canvas, or skip it and stay in chat.',
                    vi: 'Vị trí canvas xuất hiện trong client terminal chưa được kiểm tra cho site này. Nếu không tìm thấy, hãy nhờ Copilot mở canvas RPI Workflow, hoặc bỏ qua và ở lại trong chat.',
                    ko: '이 사이트에서는 터미널 클라이언트에서 캔버스가 어디에 표시되는지 확인하지 않았습니다. 찾을 수 없다면 Copilot에 RPI Workflow 캔버스를 열어 달라고 하거나, 건너뛰고 채팅을 계속 사용하세요.',
                    th: 'เว็บไซต์นี้ยังไม่ได้ตรวจว่าแคนวาสปรากฏตรงไหนในไคลเอนต์เทอร์มินัล หากหาไม่พบ ให้ขอให้ Copilot เปิดแคนวาส RPI Workflow หรือข้ามไปแล้วใช้แชตต่อ'
                  }
                }
              ],
              vscode: [
                { type: 'text', text: H.vscode },
                {
                  type: 'steps',
                  items: [
                    { en: 'Open **Settings**, search for `chat.canvases.enabled` and turn it on.', vi: 'Mở **Settings**, tìm `chat.canvases.enabled` và bật nó lên.', ko: '**Settings**를 열고 `chat.canvases.enabled`를 검색해 켜세요.', th: 'เปิด **Settings** ค้นหา `chat.canvases.enabled` แล้วเปิดใช้' },
                    { en: 'Start a new chat session that uses the **Copilot** harness and send a first message.', vi: 'Bắt đầu một phiên chat mới dùng harness **Copilot** và gửi tin nhắn đầu tiên.', ko: '**Copilot** 하네스를 사용하는 새 채팅 세션을 시작하고 첫 메시지를 보내세요.', th: 'เริ่มเซสชันแชตใหม่ที่ใช้ฮาร์เนส **Copilot** แล้วส่งข้อความแรก' },
                    { en: 'If the canvas does not open when you run the next step, ask Copilot to open the RPI Workflow canvas.', vi: 'Nếu canvas không mở khi bạn chạy bước kế tiếp, hãy nhờ Copilot mở canvas RPI Workflow.', ko: '다음 단계를 실행해도 캔버스가 열리지 않으면 Copilot에 RPI Workflow 캔버스를 열어 달라고 요청하세요.', th: 'หากแคนวาสไม่เปิดเมื่อรันขั้นตอนถัดไป ให้ขอให้ Copilot เปิดแคนวาส RPI Workflow' }
                  ]
                }
              ]
            }
          },
          {
            type: 'text',
            text: {
              en: 'The Copilot app was checked on screen for this site. The CLI and VS Code steps follow the HVE guide and were not run here.',
              vi: 'Ứng dụng Copilot đã được kiểm tra trên màn hình cho site này. Các bước CLI và VS Code theo hướng dẫn của HVE và chưa được chạy ở đây.',
              ko: '이 사이트를 위해 Copilot 앱 화면에서 직접 확인했습니다. CLI와 VS Code 단계는 HVE 가이드를 따르며 여기서는 실행하지 않았습니다.',
              th: 'ได้ตรวจบนหน้าจอแอป Copilot โดยตรงสำหรับเว็บไซต์นี้ ส่วนขั้นตอนใน CLI และ VS Code อ้างอิงจากคู่มือ HVE และไม่ได้ทดลองที่นี่'
            }
          },
          {
            type: 'text',
            text: {
              en: 'When the workflow reaches a decision, the canvas shows it beside the plan. You can answer it there or in chat: see [Answer a planning decision](#full-answer-decision). To set optional phases or how each phase runs, see [Workflow preferences](#full-canvas-preferences).',
              vi: 'Khi quy trình đến một quyết định, canvas hiển thị nó bên cạnh kế hoạch. Bạn có thể trả lời ở đó hoặc trong chat: xem [Trả lời một quyết định lập kế hoạch](#full-answer-decision). Để đặt các phase tùy chọn hoặc cách mỗi phase chạy, xem [Workflow preferences](#full-canvas-preferences).',
              ko: '워크플로에서 결정이 필요해지면 캔버스의 계획 옆에 해당 항목이 표시됩니다. 캔버스나 채팅에서 답하는 방법은 [계획 단계의 결정 사항에 답하기](#full-answer-decision)를 참고하세요. 선택 단계를 지정하거나 단계별 실행 방식을 설정하려면 [워크플로 기본 설정](#full-canvas-preferences)을 참고하세요.',
              th: 'เมื่อเวิร์กโฟลว์ถึงจุดที่ต้องตัดสินใจ แคนวาสจะแสดงคำถามข้างแผน คุณตอบที่นั่นหรือในแชตก็ได้ ดู[ตอบคำถามที่ต้องตัดสินใจระหว่างวางแผน](#full-answer-decision) หากต้องการกำหนดขั้นเสริมหรือวิธีรันแต่ละขั้น ดู[การตั้งค่าเวิร์กโฟลว์](#full-canvas-preferences)'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: { en: 'Any phase, for example Plan', vi: 'Mọi phase, ví dụ Plan', ko: '모든 단계(예: Plan)', th: 'ขั้นใดก็ได้ เช่น Plan' },
            role: {
              en: 'It shows the session beside the chat so you can read the files, answer decisions, and send your input. It is optional.',
              vi: 'Nó hiển thị phiên làm việc bên cạnh khung chat để bạn đọc các tệp, trả lời quyết định và gửi ý kiến của mình. Canvas là tùy chọn.',
              ko: '채팅 옆에 세션이 표시되어 파일을 읽고, 결정이 필요한 질문에 답하고, 의견을 보낼 수 있습니다. 사용 여부는 자유입니다.',
              th: 'แคนวาสแสดงเซสชันข้างแชตเพื่อให้คุณอ่านไฟล์ ตอบคำถามที่ต้องตัดสินใจ และส่งความเห็นได้ จะใช้หรือไม่ก็ได้'
            },
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              { en: 'Run the prompt in the next step. When your client offers the canvas, it opens beside the chat.', vi: 'Chạy prompt ở bước kế tiếp. Khi client có canvas, nó mở bên cạnh khung chat.', ko: '다음 단계의 프롬프트를 실행하세요. 클라이언트가 캔버스를 지원하면 채팅 옆에 열립니다.', th: 'รันพรอมต์ในขั้นตอนถัดไป หากไคลเอนต์รองรับแคนวาส แคนวาสจะเปิดข้างแชต' },
              { en: 'Find the four numbered regions on your own canvas.', vi: 'Tìm bốn vùng được đánh số trên canvas của bạn.', ko: '내 캔버스에서 번호가 붙은 네 영역을 찾아보세요.', th: 'หาพื้นที่ทั้งสี่ที่มีหมายเลขกำกับบนแคนวาสของคุณ' },
              { en: 'Press `1` to `5` to switch between Plan, Implement, Review, Follow-up, and Research.', vi: 'Nhấn `1` đến `5` để chuyển giữa Plan, Implement, Review, Follow-up và Research.', ko: '`1`부터 `5`까지의 키를 눌러 Plan, Implement, Review, Follow-up, Research 사이를 전환하세요.', th: 'กด `1` ถึง `5` เพื่อสลับระหว่าง Plan, Implement, Review, Follow-up และ Research' }
            ],
            fallback: {
              en: 'Skip this step and carry on in chat. Every step in this module works there.',
              vi: 'Bỏ qua bước này và tiếp tục trong chat. Mọi bước trong module này đều chạy được ở đó.',
              ko: '이 단계를 건너뛰고 채팅에서 계속하세요. 이 모듈의 모든 단계를 채팅에서 진행할 수 있습니다.',
              th: 'ข้ามขั้นตอนนี้แล้วทำต่อในแชต ทุกขั้นในโมดูลนี้ทำในแชตได้'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'To try the canvas safely first, ask Copilot to open the RPI Workflow canvas and choose **Show the sample session**. It is a made-up session that opens at its Implement stage. To see Research, Plan, Review, or Follow-up, ask Copilot to show the sample session at that stage. For the other canvases, see the [canvas field guide](#canvases).',
              vi: 'Để thử canvas một cách an toàn trước, hãy nhờ Copilot mở canvas RPI Workflow và chọn **Show the sample session**. Đó là một phiên giả lập, mở ở giai đoạn Implement. Để xem Research, Plan, Review hoặc Follow-up, hãy nhờ Copilot hiển thị phiên mẫu ở giai đoạn đó. Về các canvas khác, xem [hướng dẫn nhanh về canvas](#canvases).',
              ko: '먼저 캔버스를 안전하게 체험하려면 Copilot에 RPI Workflow 캔버스를 열어 달라고 요청하고 **Show the sample session**을 선택하세요. Implement 단계에서 열리는 가상 세션입니다. Research, Plan, Review, Follow-up을 보려면 Copilot에 해당 단계의 샘플 세션을 보여 달라고 하세요. 다른 캔버스는 [캔버스 활용 가이드](#canvases)를 참고하세요.',
              th: 'หากอยากลองแคนวาสอย่างปลอดภัยก่อน ให้ขอให้ Copilot เปิดแคนวาส RPI Workflow แล้วเลือก **Show the sample session** เซสชันจำลองนี้จะเปิดที่ขั้น Implement หากต้องการดู Research, Plan, Review หรือ Follow-up ให้ขอให้ Copilot แสดงเซสชันตัวอย่างในขั้นนั้น สำหรับแคนวาสอื่น ดู[คู่มือใช้งานแคนวาส](#canvases)'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'Button names and layout can change with host updates. If the canvas does not open, check that you installed the plugin (not the extension), that canvases are on for your client, and then start a new session.',
              vi: 'Tên nút và bố cục có thể thay đổi theo bản cập nhật của client. Nếu canvas không mở, hãy kiểm tra bạn đã cài plugin (không phải extension), canvas đã bật cho client của bạn, rồi bắt đầu một phiên mới.',
              ko: '호스트 업데이트에 따라 버튼 이름과 배치가 달라질 수 있습니다. 캔버스가 열리지 않으면 확장이 아닌 플러그인을 설치했는지, 클라이언트에서 캔버스를 켰는지 확인한 뒤 새 세션을 시작하세요.',
              th: 'ชื่อและตำแหน่งปุ่มอาจเปลี่ยนเมื่อโฮสต์อัปเดต หากแคนวาสไม่เปิด ให้ตรวจว่าติดตั้งปลั๊กอินแล้ว (ไม่ใช่ส่วนขยาย) และเปิดใช้แคนวาสในไคลเอนต์แล้ว จากนั้นเริ่มเซสชันใหม่'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'RPI Workflow canvas guide', vi: 'Hướng dẫn canvas RPI Workflow', ko: 'RPI Workflow 캔버스 가이드', th: 'คู่มือแคนวาส RPI Workflow' }, url: U('urlCanvas') },
              { label: { en: 'VS Code: use canvases with agents', vi: 'VS Code: dùng canvas với agent', ko: 'VS Code: 에이전트와 함께 캔버스 사용하기', th: 'VS Code: ใช้แคนวาสกับเอเจนต์' }, url: U('urlVscodeCanvases') },
              { label: { en: 'Copilot App: working with canvas extensions', vi: 'Copilot App: làm việc với canvas extension', ko: 'Copilot App: 캔버스 확장 사용하기', th: 'Copilot App: ใช้งานส่วนขยายแคนวาส' }, url: U('urlAppCanvases') },
              { label: { en: 'HVE Core troubleshooting', vi: 'Xử lý sự cố HVE Core', ko: 'HVE Core 문제 해결', th: 'การแก้ปัญหา HVE Core' }, url: U('urlTroubleshooting') }
            ]
          },
          {
            type: 'check',
            id: 'full-canvas-enable-on',
            kind: 'requirement',
            label: { en: 'I turned canvases on for my client, or I chose to stay in plain chat.', vi: 'Tôi đã bật canvas cho client của mình, hoặc tôi chọn ở lại với chat thông thường.', ko: '클라이언트에서 캔버스를 켰거나 일반 채팅만 사용하기로 했습니다.', th: 'ฉันเปิดใช้แคนวาสในไคลเอนต์แล้ว หรือเลือกใช้แชตปกติต่อ' }
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'check', id: 'full-canvas-enable-ready-app', kind: 'verify', label: { en: 'I can see the right side panel in my Copilot App session.', vi: 'Tôi thấy bảng bên phải trong phiên Copilot App của mình.', ko: 'Copilot App 세션에서 오른쪽 패널이 보입니다.', th: 'ฉันเห็นแผงด้านขวาในเซสชัน Copilot App' } }],
              cli: [{ type: 'check', id: 'full-canvas-enable-ready-cli', kind: 'verify', label: { en: 'My Copilot CLI session has experimental features on.', vi: 'Phiên Copilot CLI của tôi đã bật các tính năng thử nghiệm.', ko: 'Copilot CLI 세션에서 실험적 기능이 켜져 있습니다.', th: 'เซสชัน Copilot CLI ของฉันเปิดใช้ฟีเจอร์ทดลองแล้ว' } }],
              vscode: [{ type: 'check', id: 'full-canvas-enable-ready-vscode', kind: 'verify', label: { en: 'The `chat.canvases.enabled` setting is on in Settings.', vi: 'Cài đặt `chat.canvases.enabled` đang bật trong Settings.', ko: 'Settings에서 `chat.canvases.enabled` 설정이 켜져 있습니다.', th: 'เปิด `chat.canvases.enabled` ใน Settings แล้ว' } }]
            }
          }
        ]
      },
      {
        id: 'full-canvas-preferences',
        optional: true,
        title: T('Optional: set Workflow preferences in the canvas', 'Tùy chọn: đặt Workflow preferences trong canvas', '선택 사항: 캔버스에서 Workflow preferences 설정하기', 'ไม่บังคับ: กำหนด Workflow preferences ในแคนวาส'),
        summary: T(
          'Request optional phases and choose how each phase runs from the canvas. Skip this step to say the same in chat.',
          'Yêu cầu các phase tùy chọn và chọn cách mỗi phase chạy ngay trong canvas. Bỏ qua bước này để nói điều tương tự trong chat.',
          '캔버스에서 선택 단계를 요청하고 단계별 실행 방식을 고르세요. 같은 내용을 채팅으로 요청하려면 이 단계를 건너뛰세요.',
          'ขอเพิ่มขั้นเสริมและเลือกวิธีรันแต่ละขั้นจากแคนวาส หากต้องการขอแบบเดียวกันในแชต ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'Optional phases and run settings are choices you make on purpose. The canvas shows each one as a pending change you can undo before anything is sent.',
          'Các phase tùy chọn và cách chạy là những lựa chọn bạn đưa ra có chủ ý. Canvas hiển thị mỗi lựa chọn dưới dạng một thay đổi đang chờ mà bạn có thể hoàn tác trước khi gửi.',
          '선택 단계와 실행 설정은 직접 선택합니다. 캔버스에는 각 선택이 대기 중인 변경 사항으로 표시되며 보내기 전에 취소할 수 있습니다.',
          'คุณเป็นผู้เลือกขั้นเสริมและการตั้งค่าการรันเอง แคนวาสจะแสดงแต่ละตัวเลือกเป็นการเปลี่ยนแปลงที่รอส่ง ซึ่งคุณยกเลิกได้ก่อนส่ง'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Workflow preferences drawer (optional phases, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill) was seen in the Copilot app\'s sample session. The `Pending: Request` label and Undo come from the guide: they were not clicked on screen. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Ngăn Workflow preferences (phase tùy chọn, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill) đã được xem trong phiên mẫu của ứng dụng Copilot. Nhãn `Pending: Request` và Undo lấy từ hướng dẫn: chưa được bấm thử trên màn hình. Client CLI và VS Code chưa được chạy.',
            'HVE 캔버스 가이드와 대조했습니다. Copilot 앱의 샘플 세션에서 Workflow preferences 패널(선택 단계, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill)을 확인했습니다. `Pending: Request` 레이블과 Undo는 가이드를 참고했으며 화면에서 직접 클릭하지 않았습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ตรวจเทียบกับคู่มือแคนวาส HVE แล้ว พบแผง Workflow preferences (ขั้นเสริม, Execution, Subagents, Model, Save to AGENTS.md, Save to RPI skill) ในเซสชันตัวอย่างของแอป Copilot ส่วนป้าย `Pending: Request` และ Undo อ้างอิงจากคู่มือ ไม่ได้คลิกบนหน้าจอจริง ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Workflow preferences is a drawer above **Steer** in the RPI Workflow canvas. The default phases are enough for this change.',
              'Workflow preferences là ngăn phía trên **Steer** trong canvas RPI Workflow. Các phase mặc định là đủ cho thay đổi này.',
              'Workflow preferences는 RPI Workflow 캔버스의 **Steer** 위에 있는 접이식 패널입니다. 이번 변경에는 기본 단계만으로 충분합니다.',
              'Workflow preferences เป็นแผงที่ขยายได้เหนือ **Steer** ในแคนวาส RPI Workflow สำหรับการเปลี่ยนแปลงนี้ ใช้แค่ขั้นเริ่มต้นก็พอ'
            )
          },
          {
            type: 'steps',
            items: [
              T('Open the RPI Workflow canvas as in [the canvas step above](#full-canvas-enable). The sample session is enough here.', 'Mở canvas RPI Workflow như ở [bước canvas phía trên](#full-canvas-enable). Phiên mẫu là đủ cho bài này.', '[앞의 캔버스 단계](#full-canvas-enable)에서 설명한 대로 RPI Workflow 캔버스를 여세요. 여기서는 샘플 세션이면 충분합니다.', 'เปิดแคนวาส RPI Workflow ตาม[ขั้นตอนเปิดแคนวาสด้านบน](#full-canvas-enable) ตรงนี้ใช้เซสชันตัวอย่างก็พอ'),
              T('Expand **Workflow preferences** in the steering panel. You can also select **Challenge**, **Critique**, or **Refine** under **Plan** or **Review** on the phase rail.', 'Mở rộng **Workflow preferences** trong bảng steering. Bạn cũng có thể chọn **Challenge**, **Critique** hoặc **Refine** bên dưới **Plan** hay **Review** trên thanh phase.', '진행 제어 패널에서 **Workflow preferences**를 펼치세요. 단계 표시줄의 **Plan** 또는 **Review** 아래에서 **Challenge**, **Critique**, **Refine**을 선택해도 됩니다.', 'ขยาย **Workflow preferences** ในแผงควบคุมทิศทาง หรือเลือก **Challenge**, **Critique** หรือ **Refine** ใต้ **Plan** หรือ **Review** บนแถบขั้นตอนก็ได้'),
              T('Choose an optional phase and select the button it offers, such as **Request**, **Skip**, or **Disable**.', 'Chọn một phase tùy chọn và bấm nút mà nó đưa ra, chẳng hạn **Request**, **Skip** hoặc **Disable**.', '선택 단계를 하나 고른 뒤 **Request**, **Skip**, **Disable** 등 표시되는 버튼을 선택하세요.', 'เลือกขั้นเสริมหนึ่งขั้น แล้วเลือกปุ่มที่ปรากฏ เช่น **Request**, **Skip** หรือ **Disable**'),
              T('Select **Undo** on the pending change if you do not want to send it.', 'Chọn **Undo** trên thay đổi đang chờ nếu bạn không muốn gửi nó.', '보내지 않으려면 대기 중인 변경 사항에서 **Undo**를 선택하세요.', 'หากไม่ต้องการส่ง ให้เลือก **Undo** ที่การเปลี่ยนแปลงที่รอส่ง')
            ]
          },
          {
            type: 'table',
            label: T('Optional phases and the usual action', 'Các phase tùy chọn và thao tác thường dùng', '선택 단계와 일반적인 동작', 'ขั้นเสริมและการดำเนินการที่ใช้บ่อย'),
            head: [T('Optional phase', 'Phase tùy chọn', '선택 단계', 'ขั้นเสริม'), T('What it adds', 'Nó thêm gì', '추가되는 기능', 'สิ่งที่เพิ่ม'), T('Usual action', 'Thao tác thường dùng', '일반적인 동작', 'การดำเนินการที่ใช้บ่อย')],
            rows: [
              [T('**Challenge**', '**Challenge**', '**Challenge**', '**Challenge**'), T('Tests your assumptions.', 'Kiểm tra các giả định của bạn.', '가정이 타당한지 검증합니다.', 'ตรวจสอบว่าสมมติฐานของคุณใช้ได้จริงหรือไม่'), T('**Request** before or during planning, or **Skip** a Challenge that started from `AGENTS.md`.', '**Request** trước hoặc trong lúc lập kế hoạch, hoặc **Skip** một Challenge được khởi động từ `AGENTS.md`.', '계획 전이나 계획 중에 **Request**를 선택하거나, `AGENTS.md`에 따라 시작된 Challenge는 **Skip**으로 건너뜁니다.', 'เลือก **Request** ก่อนหรือระหว่างวางแผน หรือเลือก **Skip** เพื่อข้าม Challenge ที่เริ่มจาก `AGENTS.md`')],
              [T('**Research**', '**Research**', '**Research**', '**Research**'), T('Deeper investigation.', 'Điều tra sâu hơn.', '더 깊이 조사합니다.', 'สืบค้นเชิงลึกยิ่งขึ้น'), T('**Request** in Plan, or **Request research** in the Research tab.', '**Request** trong Plan, hoặc **Request research** trong tab Research.', 'Plan에서 **Request**를 선택하거나 Research 탭에서 **Request research**를 선택합니다.', 'เลือก **Request** ใน Plan หรือ **Request research** ในแท็บ Research')],
              [T('**Critique**', '**Critique**', '**Critique**', '**Critique**'), T('A fresh-context check of the plan.', 'Kiểm tra kế hoạch trong ngữ cảnh mới.', '새 컨텍스트에서 계획을 점검합니다.', 'ตรวจแผนในบริบทใหม่'), T('**Request** on a smaller plan, or **Disable** it when the session included it.', '**Request** với kế hoạch nhỏ hơn, hoặc **Disable** khi phiên đã gồm sẵn nó.', '작은 계획에서는 **Request**로 요청하거나, 세션에 이미 포함되어 있다면 **Disable**로 끕니다.', 'เลือก **Request** สำหรับแผนขนาดเล็ก หรือ **Disable** หากเซสชันรวมขั้นนี้ไว้แล้ว')],
              [T('**Refine**', '**Refine**', '**Refine**', '**Refine**'), T('A pass that looks for what to remove.', 'Một lượt xem xét tìm những gì nên bỏ bớt.', '덜어낼 부분을 찾아 한 번 더 살펴봅니다.', 'ตรวจอีกครั้งว่าตัดอะไรออกได้บ้าง'), T('**Request** (even after `{{skill:rpi}} phase=review`), or **Disable** it when the session included it.', '**Request** (kể cả sau `{{skill:rpi}} phase=review`), hoặc **Disable** khi phiên đã gồm sẵn nó.', '**Request**로 요청하거나(`{{skill:rpi}} phase=review` 이후에도 가능), 세션에 이미 포함되어 있다면 **Disable**로 끕니다.', 'เลือก **Request** (ได้แม้หลัง `{{skill:rpi}} phase=review`) หรือ **Disable** หากเซสชันรวมขั้นนี้ไว้แล้ว')]
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('A pending change is not sent', 'Thay đổi đang chờ chưa được gửi', '대기 중인 변경 사항은 아직 전송되지 않습니다', 'การเปลี่ยนแปลงที่รอส่งยังไม่ถูกส่ง'),
            text: T(
              'Selecting **Request**, **Enable**, **Skip**, or **Disable** only queues a pending change, shown as `Pending: Request` (or `Pending: Disable`, `Pending: Skip`) with an **Undo** button. It raises the **Review and send** count. Nothing reaches Copilot until you send it, as in [Answer a planning decision](#full-answer-decision).',
              'Chọn **Request**, **Enable**, **Skip** hoặc **Disable** chỉ xếp một thay đổi vào hàng chờ, hiển thị là `Pending: Request` (hoặc `Pending: Disable`, `Pending: Skip`) kèm nút **Undo**. Nó làm tăng số trên **Review and send**. Không có gì đến được Copilot cho đến khi bạn gửi, như ở [Trả lời một quyết định lập kế hoạch](#full-answer-decision).',
              '**Request**, **Enable**, **Skip**, **Disable**을 선택하면 변경 사항이 대기열에만 추가됩니다. **Undo** 버튼과 함께 `Pending: Request`(또는 `Pending: Disable`, `Pending: Skip`)로 표시되고 **Review and send**의 항목 수가 늘어납니다. [계획 단계의 결정 사항에 답하기](#full-answer-decision)에서처럼 직접 보내야 Copilot에 전달됩니다.',
              'เมื่อเลือก **Request**, **Enable**, **Skip** หรือ **Disable** ระบบจะเพียงเพิ่มการเปลี่ยนแปลงลงในคิว โดยแสดง `Pending: Request` (หรือ `Pending: Disable`, `Pending: Skip`) พร้อมปุ่ม **Undo** และเพิ่มจำนวนใน **Review and send** Copilot จะไม่ได้รับอะไรจนกว่าคุณจะส่งตามขั้นตอนใน[ตอบคำถามที่ต้องตัดสินใจระหว่างวางแผน](#full-answer-decision)'
            )
          },
          {
            type: 'text',
            text: T(
              'A change covers only the current session (or its coordinator) unless you select **Save to AGENTS.md** or **Save to RPI skill**. Those queue a request asking Copilot to write your preferences into `AGENTS.md` or a repository skill that loads with RPI. In this lab, do not save: it would change instructions your later sessions load.',
              'Một thay đổi chỉ áp dụng cho phiên hiện tại (hoặc coordinator của nó), trừ khi bạn chọn **Save to AGENTS.md** hoặc **Save to RPI skill**. Hai nút này xếp vào hàng chờ một yêu cầu nhờ Copilot ghi các tùy chọn của bạn vào `AGENTS.md` hoặc một skill của repository được nạp cùng RPI. Trong bài lab này, đừng lưu: nó sẽ đổi các chỉ dẫn mà những phiên sau của bạn nạp.',
              '**Save to AGENTS.md** 또는 **Save to RPI skill**을 선택하지 않으면 변경 사항은 현재 세션(또는 해당 세션의 조정 에이전트)에만 적용됩니다. 두 옵션은 Copilot에 기본 설정을 `AGENTS.md` 또는 RPI와 함께 로드되는 저장소 스킬에 기록해 달라는 요청을 대기열에 넣습니다. 이후 세션에서 불러올 지침이 바뀌므로 이번 실습에서는 저장하지 마세요.',
              'การเปลี่ยนแปลงมีผลเฉพาะเซสชันนี้ (หรือตัวประสานงานของเซสชัน) เว้นแต่คุณจะเลือก **Save to AGENTS.md** หรือ **Save to RPI skill** ทั้งสองตัวเลือกจะเข้าคิวคำขอให้ Copilot เขียนการตั้งค่าลงใน `AGENTS.md` หรือสกิลของที่เก็บโค้ดที่โหลดพร้อม RPI ในแล็บนี้อย่าบันทึก เพราะจะเปลี่ยนคำสั่งที่เซสชันถัดไปโหลดมาใช้'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Steering panel: Workflow preferences', 'Bảng steering: Workflow preferences', '진행 제어 패널: Workflow preferences', 'แผงควบคุมทิศทาง: Workflow preferences'),
            role: T(
              'It lets you request optional phases and set how each phase runs without typing a prompt. Nothing is sent until you choose **Review and send**.',
              'Nó cho phép bạn yêu cầu các phase tùy chọn và đặt cách mỗi phase chạy mà không cần gõ prompt. Không có gì được gửi cho đến khi bạn chọn **Review and send**.',
              '프롬프트를 입력하지 않고도 선택 단계를 요청하고 단계별 실행 방식을 설정할 수 있습니다. **Review and send**를 선택하기 전에는 아무것도 전송되지 않습니다.',
              'คุณขอขั้นเสริมและตั้งวิธีรันแต่ละขั้นได้โดยไม่ต้องพิมพ์พรอมต์ ระบบจะไม่ส่งอะไรจนกว่าคุณจะเลือก **Review and send**'
            ),
            scene: 'canvas-prefs',
            parts: HVE.legends['canvas-prefs'],
            doIt: [
              T('Open the sample session and expand **Workflow preferences**.', 'Mở phiên mẫu và mở rộng **Workflow preferences**.', '샘플 세션을 열고 **Workflow preferences**를 펼치세요.', 'เปิดเซสชันตัวอย่างแล้วขยาย **Workflow preferences**'),
              T('Choose an optional phase, select its **Request** button, and find `Pending: Request` and a higher **Review and send** count.', 'Chọn một phase tùy chọn, bấm nút **Request** của nó, rồi tìm `Pending: Request` và số trên **Review and send** tăng lên.', '선택 단계를 하나 고르고 **Request** 버튼을 누른 뒤 `Pending: Request`가 표시되고 **Review and send**의 항목 수가 늘었는지 확인하세요.', 'เลือกขั้นเสริมหนึ่งขั้น กดปุ่ม **Request** แล้วตรวจว่ามี `Pending: Request` และจำนวนใน **Review and send** เพิ่มขึ้น'),
              T('Select **Undo** so nothing stray reaches your real run.', 'Chọn **Undo** để không có thay đổi lạc nào đến lượt chạy thật của bạn.', '실제 실행에 불필요한 요청이 전달되지 않도록 **Undo**를 선택하세요.', 'เลือก **Undo** เพื่อไม่ให้คำขอที่ไม่ตั้งใจหลุดไปถึงการรันจริง')
            ],
            fallback: T(
              'Say it in chat instead, for example "skip Challenge" or "run Review in a new session with no subagents". The canvas is a shortcut for the same request.',
              'Hãy nói thẳng trong chat, ví dụ "bỏ qua Challenge" hoặc "chạy Review trong phiên mới và không dùng subagent". Canvas chỉ là lối tắt cho cùng yêu cầu đó.',
              '대신 채팅에서 "Challenge를 건너뛰세요" 또는 "하위 에이전트 없이 새 세션에서 Review를 실행하세요"라고 요청하세요. 캔버스는 같은 요청을 더 간편하게 하는 수단입니다.',
              'ขอในแชตแทนได้ เช่น "ข้าม Challenge" หรือ "รัน Review ในเซสชันใหม่โดยไม่ใช้เอเจนต์ย่อย" แคนวาสเป็นทางลัดสำหรับส่งคำขอเดียวกัน'
            )
          },
          {
            type: 'expect',
            shot: 'm8-preferences',
            alt: T(
              'Workflow preferences with 4 active core phases, Settings for Implement (Execution: This session, Subagents: Auto subagents, a phase instruction, Queue Implement preference), Active & pending cards for Plan, Implement, Review and Follow-up, and Save to AGENTS.md or Save to RPI skill.',
              'Workflow preferences với 4 phase chính đang bật, Settings for Implement (Execution: This session, Subagents: Auto subagents, một chỉ dẫn cho phase, Queue Implement preference), các thẻ Active & pending cho Plan, Implement, Review và Follow-up, và Save to AGENTS.md hoặc Save to RPI skill.',
              'Workflow preferences에 활성화된 기본 단계 4개, Settings for Implement(Execution: This session, Subagents: Auto subagents, 단계 지침, Queue Implement preference), Plan, Implement, Review, Follow-up의 Active & pending 카드, Save to AGENTS.md 또는 Save to RPI skill이 표시된 화면.',
              'Workflow preferences แสดงขั้นหลักที่เปิดใช้ 4 ขั้น, Settings for Implement (Execution: This session, Subagents: Auto subagents, คำสั่งประจำขั้น, Queue Implement preference), การ์ด Active & pending สำหรับ Plan, Implement, Review และ Follow-up รวมถึง Save to AGENTS.md หรือ Save to RPI skill'
            ),
            text: T(
              'Once your own session is running, the panel shows **4 active** core phases. Select a phase to open its settings: **Execution**, **Subagents**, an optional **Model** and **Phase instruction**, then **Queue Implement preference** (named after the phase). **Active & pending** lists the rule each phase follows, for example "Do not start before direct user approval of this plan."',
              'Khi phiên của bạn đã chạy, bảng hiện **4 active** phase chính. Chọn một phase để mở phần cài đặt của nó: **Execution**, **Subagents**, **Model** và **Phase instruction** tùy chọn, rồi **Queue Implement preference** (tên nút theo phase). **Active & pending** liệt kê quy tắc mỗi phase tuân theo, ví dụ "Do not start before direct user approval of this plan."',
              '내 세션이 실행되면 패널에 기본 단계가 **4 active**로 표시됩니다. 단계를 선택해 **Execution**, **Subagents**, 선택 사항인 **Model**과 **Phase instruction**을 설정한 뒤 **Queue Implement preference**(단계별로 이름이 다름)를 선택하세요. **Active & pending**에는 각 단계가 따르는 규칙이 표시됩니다. 예: "Do not start before direct user approval of this plan."(사용자가 이 계획을 직접 승인하기 전에는 시작하지 마세요.)',
              'เมื่อเซสชันของคุณเริ่มทำงาน แผงจะแสดงขั้นหลัก **4 active** เลือกขั้นเพื่อเปิดการตั้งค่า **Execution**, **Subagents** และตัวเลือกเสริม **Model** กับ **Phase instruction** จากนั้นเลือก **Queue Implement preference** (ชื่อเปลี่ยนตามขั้น) ส่วน **Active & pending** แสดงกฎของแต่ละขั้น เช่น "Do not start before direct user approval of this plan." (อย่าเริ่มจนกว่าผู้ใช้จะอนุมัติแผนนี้โดยตรง)'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow', 'RPI Workflow 캔버스 가이드', 'คู่มือแคนวาส RPI Workflow'), url: U('urlCanvas') }]
          },
          {
            type: 'check',
            id: 'full-canvas-preferences-seen',
            kind: 'verify',
            label: T('I found **Workflow preferences** and saw the optional phases, **Execution**, and **Subagents**.', 'Tôi đã tìm thấy **Workflow preferences** và thấy các phase tùy chọn, **Execution** và **Subagents**.', '**Workflow preferences**를 찾아 선택 단계, **Execution**, **Subagents**를 확인했습니다.', 'ฉันพบ **Workflow preferences** และเห็นขั้นเสริม **Execution** และ **Subagents** แล้ว')
          },
          {
            type: 'check',
            id: 'full-canvas-preferences-pending',
            kind: 'verify',
            label: T('If I selected **Request**, the change showed as `Pending: Request` with **Undo**, and I undid it.', 'Nếu tôi đã bấm **Request**, thay đổi hiện là `Pending: Request` kèm **Undo**, và tôi đã hoàn tác nó.', '**Request**를 선택한 경우 변경 사항이 **Undo**와 함께 `Pending: Request`로 표시되었고, 이를 취소했습니다.', 'ถ้าฉันเลือก **Request** การเปลี่ยนแปลงแสดงเป็น `Pending: Request` พร้อม **Undo** และฉันยกเลิกแล้ว')
          }
        ]
      },
      {
        id: 'full-run-phase-full',
        title: T('Run phase=full for the room change', 'Chạy phase=full để xử lý đổi phòng', '강의실 변경을 위해 phase=full 실행하기', 'รัน phase=full เพื่อเปลี่ยนห้อง'),
        why: {
          en: 'One prompt starts the whole loop, and `mode=manual` keeps you in control of each handover.',
          vi: 'Một prompt khởi động cả vòng lặp, còn `mode=manual` giúp bạn kiểm soát từng lần chuyển giao.',
          ko: '프롬프트 하나로 전체 사이클을 시작하고 `mode=manual`로 단계 전환을 매번 직접 결정합니다.',
          th: 'พรอมต์เดียวเริ่มการทำงานทั้งรอบ และ `mode=manual` ให้คุณควบคุมการเปลี่ยนขั้นทุกครั้ง'
        },
        verification: {
          status: 'documented',
          note: T(
            'Validated in the facilitator pilot in the Copilot app: `phase=full` saved resumable state, stopped for approval at transitions, and opened the RPI Workflow canvas by itself on the learner\'s own session, with the task board, change map and phase rail live. The CLI and VS Code clients were not run.',
            'Đã kiểm chứng trong lượt pilot của người hướng dẫn trên ứng dụng Copilot: `phase=full` lưu trạng thái để tiếp tục, dừng chờ duyệt ở mỗi lần chuyển phase, và tự mở canvas RPI Workflow trên chính phiên của học viên, với task board, change map và thanh phase cập nhật trực tiếp. Client CLI và VS Code chưa được chạy.',
            '진행자가 Copilot 앱에서 시범 실행해 확인했습니다. `phase=full`은 재개 가능한 상태를 저장하고 단계 전환 시 승인을 기다렸습니다. 학습자의 세션에서 RPI Workflow 캔버스가 자동으로 열렸고 작업 보드, 변경 지도, 단계 표시줄이 실시간으로 갱신되었습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ผู้สอนได้ทดลองในแอป Copilot แล้ว `phase=full` บันทึกสถานะให้ทำต่อได้ หยุดรออนุมัติเมื่อเปลี่ยนขั้น และเปิดแคนวาส RPI Workflow อัตโนมัติในเซสชันของผู้เรียน โดยบอร์ดงาน แผนผังการเปลี่ยนแปลง และแถบขั้นตอนอัปเดตแบบสด ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Open your `contoso-assistant` folder in your client and start a new chat.', vi: 'Mở thư mục `contoso-assistant` trong client của bạn và bắt đầu một cuộc chat mới.', ko: '클라이언트에서 `contoso-assistant` 폴더를 열고 새 채팅을 시작하세요.', th: 'เปิดโฟลเดอร์ `contoso-assistant` ในไคลเอนต์แล้วเริ่มแชตใหม่' },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.', ko: '아래 프롬프트를 붙여넣고 보내세요.', th: 'วางพรอมต์ด้านล่างแล้วส่ง' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Full workflow prompt', vi: 'Prompt quy trình đầy đủ', ko: '전체 워크플로 프롬프트', th: 'พรอมต์สำหรับเวิร์กโฟลว์แบบเต็ม' },
            text: {
              en: '{{skill:rpi}} phase=full mode=manual ' + move.summary.en + '\nKeep the existing three-file offline app. Change the room lookup, not the original agenda. Start with a plan.\n\nAcceptance checklist:\n' + move.acceptance.en + '\n\nWait for my approval before editing and at each phase transition. Do not commit.',
              vi: '{{skill:rpi}} phase=full mode=manual ' + move.summary.vi + '\nGiữ ứng dụng ngoại tuyến ba tệp. Sửa cách tra phòng, không sửa lịch gốc. Bắt đầu bằng kế hoạch.\n\nDanh sách nghiệm thu:\n' + move.acceptance.vi + '\n\nChờ tôi duyệt trước khi sửa và mỗi lần chuyển phase. Không commit.',
              ko: '{{skill:rpi}} phase=full mode=manual ' + move.summary.ko + '\n기존 파일 3개로 구성된 오프라인 앱을 유지하세요. 원본 일정표가 아니라 강의실 조회 방식을 변경하세요. 먼저 계획을 세우세요.\n\n인수 체크리스트:\n' + move.acceptance.ko + '\n\n파일을 수정하기 전과 단계가 바뀔 때마다 제 승인을 기다리세요. 커밋하지 마세요.',
              th: '{{skill:rpi}} phase=full mode=manual ' + move.summary.th + '\nคงแอปออฟไลน์เดิมที่มีสามไฟล์ไว้ เปลี่ยนวิธีค้นหาห้อง ไม่แก้กำหนดการเดิม เริ่มจากวางแผนก่อน\n\nรายการตรวจรับ:\n' + move.acceptance.th + '\n\nรอฉันอนุมัติก่อนแก้ไขและทุกครั้งก่อนเปลี่ยนขั้น อย่าคอมมิต'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Send the whole prompt, not just `{{skill:rpi}} phase=full`. On its own, `phase=full` picks up the plan from M5 to M7 instead of the room change, and asks how to run because `mode=manual` is missing. If that happened, choose **Skip**, start a new chat, and send the full prompt.',
              vi: 'Hãy gửi cả prompt, không chỉ `{{skill:rpi}} phase=full`. Khi đứng một mình, `phase=full` sẽ tiếp tục kế hoạch từ M5 đến M7 thay vì việc đổi phòng, và hỏi cách chạy vì thiếu `mode=manual`. Nếu đã gặp trường hợp đó, hãy chọn **Skip**, mở chat mới và gửi cả prompt.',
              ko: '`{{skill:rpi}} phase=full`만 보내지 말고 프롬프트 전체를 보내세요. `phase=full`만 보내면 강의실 변경 대신 M5~M7의 계획을 이어서 진행하고, `mode=manual`이 없어 실행 방식을 묻습니다. 이 경우 **Skip**을 선택하고 새 채팅을 시작한 뒤 전체 프롬프트를 보내세요.',
              th: 'ส่งพรอมต์ทั้งหมด ไม่ใช่แค่ `{{skill:rpi}} phase=full` หากส่ง `phase=full` อย่างเดียว ระบบจะทำต่อจากแผนของ M5 ถึง M7 แทนงานเปลี่ยนห้อง และถามวิธีรันเพราะไม่มี `mode=manual` หากเป็นเช่นนั้น ให้เลือก **Skip** เริ่มแชตใหม่ แล้วส่งพรอมต์ทั้งหมด'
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
                    en: 'In the Copilot App you can also choose the `rpi` skill from the skill picker and type the rest of the request, starting at `phase=full mode=manual`.',
                    vi: 'Trong Copilot App, bạn cũng có thể chọn skill `rpi` từ bộ chọn skill rồi gõ phần còn lại của yêu cầu, bắt đầu từ `phase=full mode=manual`.',
                    ko: 'Copilot App에서는 스킬 선택기에서 `rpi` 스킬을 고르고 `phase=full mode=manual`부터 나머지 요청을 입력해도 됩니다.',
                    th: 'ใน Copilot App คุณยังเลือกสกิล `rpi` จากตัวเลือกสกิล แล้วพิมพ์คำขอส่วนที่เหลือโดยเริ่มที่ `phase=full mode=manual` ได้ด้วย'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If Copilot asks to run a command or edit a file, read the request first, then allow it only if it makes sense. The practice folder is the right place to allow edits.',
              vi: 'Nếu Copilot xin phép chạy lệnh hoặc sửa tệp, hãy đọc yêu cầu trước rồi chỉ cho phép khi nó hợp lý. Thư mục thực hành là nơi phù hợp để cho phép sửa tệp.',
              ko: 'Copilot이 명령 실행이나 파일 편집을 요청하면 내용을 먼저 읽고 타당할 때만 허용하세요. 편집을 허용할 곳은 실습 폴더입니다.',
              th: 'หาก Copilot ขอรันคำสั่งหรือแก้ไฟล์ ให้อ่านคำขอก่อนแล้วอนุญาตเฉพาะเมื่อสมเหตุสมผล ควรอนุญาตให้แก้ไขในโฟลเดอร์ฝึก'
            }
          },
          {
            type: 'text',
            text: T(
              'If your client offers canvases, the RPI Workflow canvas opens by itself when this prompt starts the run, once per conversation. If it does not, or you chose plain chat, nothing else changes: the same plan file appears and Copilot stops for you in the chat.',
              'Nếu client của bạn có canvas, canvas RPI Workflow tự mở khi prompt này bắt đầu lượt chạy, một lần cho mỗi cuộc hội thoại. Nếu không mở, hoặc bạn chọn chat thông thường, không có gì khác đi: tệp kế hoạch vẫn xuất hiện và Copilot vẫn dừng chờ bạn trong chat.',
              '클라이언트가 캔버스를 지원하면 이 프롬프트로 실행을 시작할 때 대화당 한 번 RPI Workflow 캔버스가 자동으로 열립니다. 열리지 않거나 일반 채팅을 선택해도 나머지는 같습니다. 동일한 계획 파일이 생기고 Copilot은 채팅에서 멈춰 응답을 기다립니다.',
              'หากไคลเอนต์รองรับแคนวาส แคนวาส RPI Workflow จะเปิดเองหนึ่งครั้งต่อการสนทนาเมื่อพรอมต์นี้เริ่มการรัน หากไม่เปิดหรือคุณเลือกใช้แชตปกติ ส่วนอื่นยังเหมือนเดิม คือมีไฟล์แผนเดียวกันและ Copilot หยุดรอคุณในแชต'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan, as it opens', 'Plan, ngay khi canvas mở', 'Plan이 처음 열릴 때', 'เมื่อเปิด Plan ครั้งแรก'),
            role: T(
              'What you see when it opens: your own session, live, with the phase rail moving as the agent works.',
              'Điều bạn thấy khi canvas mở: chính phiên của bạn, trực tiếp, với thanh phase di chuyển theo việc agent đang làm.',
              '캔버스가 열리면 내 세션이 실시간으로 표시되고 에이전트의 작업에 따라 단계 표시줄이 이동합니다.',
              'เมื่อเปิดขึ้นมา คุณจะเห็นเซสชันของตัวเองแบบสด พร้อมแถบขั้นตอนที่เลื่อนไปตามงานของเอเจนต์'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Send the prompt above and watch the right side for the canvas.', 'Gửi prompt phía trên và nhìn sang bên phải xem canvas có mở không.', '위 프롬프트를 보내고 오른쪽에 캔버스가 나타나는지 확인하세요.', 'ส่งพรอมต์ด้านบนแล้วดูว่าแคนวาสปรากฏทางขวาหรือไม่'),
              T('Find **Live** or **Follow agent** in the header, and see which phase is highlighted on the rail.', 'Tìm **Live** hoặc **Follow agent** ở header, và xem phase nào đang được tô sáng trên thanh phase.', '머리글에서 **Live** 또는 **Follow agent**를 찾고 단계 표시줄에서 어느 단계가 강조되었는지 확인하세요.', 'หา **Live** หรือ **Follow agent** ในส่วนหัว แล้วดูว่าขั้นใดถูกเน้นบนแถบขั้นตอน'),
              T('If it did not open, ask Copilot to open the RPI Workflow canvas.', 'Nếu canvas không mở, hãy nhờ Copilot mở canvas RPI Workflow.', '열리지 않았다면 Copilot에 RPI Workflow 캔버스를 열어 달라고 요청하세요.', 'หากไม่เปิด ให้ขอให้ Copilot เปิดแคนวาส RPI Workflow')
            ],
            fallback: T(
              'Skip the canvas. Open the plan under `.copilot-tracking/plans/` in your editor, or ask Copilot in chat to summarize the plan and list the open decisions.',
              'Bỏ qua canvas. Mở kế hoạch trong `.copilot-tracking/plans/` bằng trình soạn thảo của bạn, hoặc nhờ Copilot trong chat tóm tắt kế hoạch và liệt kê các quyết định còn mở.',
              '캔버스를 건너뛰세요. 편집기에서 `.copilot-tracking/plans/` 아래의 계획을 열거나, 채팅에서 Copilot에 계획을 요약하고 아직 결정되지 않은 사항을 나열해 달라고 요청하세요.',
              'ข้ามแคนวาสไป เปิดแผนใน `.copilot-tracking/plans/` ด้วยตัวแก้ไข หรือขอให้ Copilot สรุปแผนและระบุเรื่องที่ยังต้องตัดสินใจในแชต'
            )
          },
          {
            type: 'expect',
            scene: 'rpi-rail',
            text: {
              en: 'Copilot starts in the Plan phase and writes a plan under `.copilot-tracking/plans/`. With `mode=manual` it stops at each transition by itself. If it still asks how to run the loop, choose **Do each stage and wait for me**. If the canvas is on, it opens beside the chat.',
              vi: 'Copilot bắt đầu ở phase Plan và ghi một kế hoạch vào `.copilot-tracking/plans/`. Với `mode=manual`, nó tự dừng ở mỗi lần chuyển phase. Nếu nó vẫn hỏi cách chạy vòng lặp, hãy chọn **Làm từng giai đoạn và chờ tôi xác nhận**. Nếu canvas đang bật, nó mở bên cạnh khung chat.',
              ko: 'Copilot은 Plan 단계부터 시작해 `.copilot-tracking/plans/` 아래에 계획을 작성합니다. `mode=manual`이면 단계 전환 시마다 자동으로 멈춥니다. 그래도 사이클 실행 방식을 묻는다면 **Do each stage and wait for me**를 선택하세요. 캔버스를 켰다면 채팅 옆에 열립니다.',
              th: 'Copilot เริ่มที่ขั้น Plan และเขียนแผนไว้ใน `.copilot-tracking/plans/` เมื่อใช้ `mode=manual` จะหยุดเองทุกครั้งก่อนเปลี่ยนขั้น หากยังถามวิธีรันรอบนี้ ให้เลือก **Do each stage and wait for me** หากเปิดใช้แคนวาสไว้ แคนวาสจะเปิดข้างแชต'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'Wording, file names and the order of questions can differ between clients and HVE Core versions. What matters: a plan file appears, and Copilot stops for you before it edits `app.js`.',
              vi: 'Cách diễn đạt, tên tệp và thứ tự câu hỏi có thể khác nhau giữa các client và phiên bản HVE Core. Điều quan trọng: có một tệp kế hoạch xuất hiện, và Copilot dừng lại chờ bạn trước khi sửa `app.js`.',
              ko: '문구, 파일 이름, 질문 순서는 클라이언트와 HVE Core 버전에 따라 달라질 수 있습니다. 중요한 것은 계획 파일이 생기고 Copilot이 `app.js`를 수정하기 전에 멈춰 승인을 기다리는 것입니다.',
              th: 'ถ้อยคำ ชื่อไฟล์ และลำดับคำถามอาจต่างกันตามไคลเอนต์และเวอร์ชัน HVE Core สิ่งสำคัญคือมีไฟล์แผนและ Copilot หยุดรอคุณก่อนแก้ `app.js`'
            }
          },
          {
            type: 'check',
            id: 'full-run-phase-full-sent',
            kind: 'requirement',
            label: { en: 'I sent the `phase=full mode=manual` prompt in a new chat in `contoso-assistant`.', vi: 'Tôi đã gửi prompt `phase=full mode=manual` trong một cuộc chat mới ở `contoso-assistant`.', ko: '`contoso-assistant`의 새 채팅에서 `phase=full mode=manual` 프롬프트를 보냈습니다.', th: 'ฉันส่งพรอมต์ `phase=full mode=manual` ในแชตใหม่ของ `contoso-assistant` แล้ว' }
          },
          {
            type: 'check',
            id: 'full-run-phase-full-plan',
            kind: 'verify',
            label: T('The room change has its own plan under `.copilot-tracking/plans/`.', 'Việc đổi phòng có kế hoạch riêng trong `.copilot-tracking/plans/`.', '`.copilot-tracking/plans/` 아래에 강의실 변경을 위한 별도 계획이 있습니다.', 'มีแผนสำหรับงานเปลี่ยนห้องโดยเฉพาะใน `.copilot-tracking/plans/`')
          },
          {
            type: 'check',
            id: 'full-run-phase-full-stopped',
            kind: 'verify',
            label: { en: 'Copilot stopped and is waiting for me before it changes any source file.', vi: 'Copilot đã dừng và đang chờ tôi trước khi sửa bất kỳ tệp nguồn nào.', ko: 'Copilot이 소스 파일을 수정하기 전에 멈춰 제 응답을 기다리고 있습니다.', th: 'Copilot หยุดรอฉันก่อนแก้ไฟล์ต้นฉบับใด ๆ' }
          }
        ]
      },
      {
        id: 'full-answer-decision',
        title: { en: 'Answer a planning decision', vi: 'Trả lời một quyết định lập kế hoạch', ko: '계획 단계의 결정 사항에 답하기', th: 'ตอบคำถามที่ต้องตัดสินใจระหว่างวางแผน' },
        why: {
          en: 'Decisions are where your judgment shapes the plan, before any code exists.',
          vi: 'Quyết định là nơi phán đoán của bạn định hình kế hoạch, trước khi có bất kỳ dòng code nào.',
          ko: '코드가 작성되기 전, 결정이 필요한 지점에서 내 판단을 계획에 반영할 수 있습니다.',
          th: 'จุดที่ต้องตัดสินใจเปิดโอกาสให้คุณใช้วิจารณญาณกำหนดแผนก่อนเขียนโค้ด'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app: the decision prompt, sent in the chat, added a rule to the plan. Decision cards and Review and send come from the app\'s sample session and the HVE canvas guide. The CLI and VS Code clients were not run.',
            'Đã chạy trong ứng dụng Copilot: prompt quyết định, gửi trong chat, đã thêm một quy tắc vào kế hoạch. Thẻ quyết định và Review and send lấy từ phiên mẫu và hướng dẫn canvas của HVE. Client CLI và VS Code chưa được chạy.',
            'Copilot 앱에서 실행했습니다. 채팅으로 결정 사항에 대한 프롬프트를 보내자 계획에 규칙이 추가되었습니다. 결정 카드와 Review and send는 앱의 샘플 세션과 HVE 캔버스 가이드를 참고했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ทดลองในแอป Copilot แล้ว เมื่อส่งพรอมต์ตอบคำถามที่ต้องตัดสินใจในแชต ระบบเพิ่มกฎลงในแผน การ์ดการตัดสินใจและ Review and send อ้างอิงจากเซสชันตัวอย่างในแอปและคู่มือแคนวาส HVE ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'A plan records its choices as planning decisions such as `D1` and `D2`. Some are questions for you. Others are choices Copilot made on its own, and you can change them.',
              vi: 'Kế hoạch ghi lại các lựa chọn dưới dạng quyết định lập kế hoạch như `D1` và `D2`. Một số là câu hỏi dành cho bạn. Số khác là lựa chọn Copilot tự quyết, và bạn có thể thay đổi chúng.',
              ko: '계획에는 선택 사항이 `D1`, `D2` 같은 결정 항목으로 기록됩니다. 일부는 여러분이 답할 질문이고, 나머지는 Copilot이 직접 내린 결정으로 여러분이 바꿀 수 있습니다.',
              th: 'แผนบันทึกตัวเลือกไว้เป็นรายการตัดสินใจ เช่น `D1` และ `D2` บางข้อเป็นคำถามให้คุณตอบ บางข้อ Copilot ตัดสินใจเองและคุณเปลี่ยนได้'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'If Copilot asks how to run the loop, choose **Do each stage and wait for me**, so it stops before implementation.', vi: 'Nếu Copilot hỏi cách chạy vòng lặp, hãy chọn **Làm từng giai đoạn và chờ tôi xác nhận** để nó dừng trước bước triển khai.', ko: 'Copilot이 사이클 실행 방식을 묻는다면 구현 전에 멈추도록 **Do each stage and wait for me**를 선택하세요.', th: 'หาก Copilot ถามวิธีรันรอบนี้ ให้เลือก **Do each stage and wait for me** เพื่อให้หยุดก่อนลงมือทำ' },
              { en: 'Open the plan file under `.copilot-tracking/plans/` and find the planning decisions.', vi: 'Mở tệp kế hoạch trong `.copilot-tracking/plans/` và tìm các quyết định lập kế hoạch.', ko: '`.copilot-tracking/plans/` 아래의 계획 파일을 열고 결정 항목을 찾으세요.', th: 'เปิดไฟล์แผนใน `.copilot-tracking/plans/` แล้วหารายการตัดสินใจในแผน' },
              { en: 'Answer each open decision, in the chat or, if the canvas is on, in the canvas as shown below.', vi: 'Trả lời từng quyết định còn mở, trong chat hoặc, nếu canvas đang bật, trong canvas như hướng dẫn bên dưới.', ko: '아직 결정되지 않은 항목마다 채팅에서 답하세요. 캔버스를 켰다면 아래처럼 캔버스에서 답해도 됩니다.', th: 'ตอบทุกข้อที่ยังไม่ได้ตัดสินใจในแชต หรือหากเปิดใช้แคนวาสไว้ ให้ตอบในแคนวาสตามตัวอย่างด้านล่าง' },
              T('Look for a task for each of the four requirements. Tell Copilot what is missing.', 'Tìm task cho từng yêu cầu trong bốn yêu cầu. Báo cho Copilot nếu còn thiếu.', '요구 사항 네 가지에 각각 대응하는 작업이 있는지 확인하고 빠진 내용은 Copilot에 알려 주세요.', 'ตรวจว่าข้อกำหนดทั้งสี่ข้อมีงานรองรับครบทุกข้อ แล้วบอก Copilot ว่าขาดอะไร')
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Reply to a decision (adapt it)', vi: 'Trả lời một quyết định (hãy điều chỉnh)', ko: '결정 항목에 답하기(상황에 맞게 수정)', th: 'ตอบเรื่องที่ต้องตัดสินใจ (ปรับตามงานของคุณ)' },
            text: {
              en: 'Use the latest notice only for the lab and field it explicitly changes. Keep the original agenda as the fallback. Derive the room and citation from the same record; do not hard-code Room B in the answer. Update the plan and wait.',
              vi: 'Chỉ dùng thông báo mới nhất cho đúng lab và thông tin được nêu rõ. Dùng lịch gốc nếu không có thay đổi. Lấy phòng và nguồn từ cùng bản ghi, không ghi cứng Room B trong câu trả lời. Cập nhật kế hoạch rồi chờ.',
              ko: '최신 공지는 변경 대상이 명시된 실습과 필드에만 적용하세요. 해당 공지가 없으면 원본 일정표를 사용하세요. 강의실과 인용 출처는 같은 레코드에서 가져오고 답변에 Room B를 하드코딩하지 마세요. 계획을 업데이트하고 기다리세요.',
              th: 'ใช้ประกาศล่าสุดเฉพาะกับแล็บและฟิลด์ที่ประกาศระบุชัดว่าเปลี่ยน หากไม่มีข้อมูลให้ใช้กำหนดการเดิม ดึงห้องและแหล่งอ้างอิงจากระเบียนเดียวกัน อย่าเขียน Room B ตายตัวในคำตอบ อัปเดตแผนแล้วรอ'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If a decision is unclear, ask first: "Explain D1 and the trade-off in plain words." A good answer needs you to understand the choice.',
              vi: 'Nếu một quyết định chưa rõ, hãy hỏi trước: "Giải thích D1 và sự đánh đổi bằng lời đơn giản." Muốn trả lời tốt, bạn cần hiểu lựa chọn đó.',
              ko: '결정 항목이 불분명하다면 먼저 "D1의 내용과 선택에 따른 득실을 쉽게 설명해 주세요."라고 물어보세요. 선택지를 이해해야 제대로 답할 수 있습니다.',
              th: 'หากเรื่องที่ต้องตัดสินใจไม่ชัดเจน ให้ถามก่อนว่า "อธิบาย D1 และสิ่งที่ต้องแลกด้วยภาษาง่าย ๆ" คุณต้องเข้าใจตัวเลือกจึงจะตอบได้ดี'
            }
          },
          {
            type: 'text',
            text: T(
              'If the canvas is on, you can answer in the canvas instead. The check below passes either way: the canvas is a convenience, and an answer in chat counts the same.',
              'Nếu canvas đang bật, bạn có thể trả lời trong canvas. Mục kiểm tra bên dưới đạt theo cả hai cách: canvas chỉ để tiện hơn, và câu trả lời trong chat có giá trị như nhau.',
              '캔버스를 켰다면 캔버스에서 답해도 됩니다. 아래 확인 항목은 어느 방식으로든 통과할 수 있습니다. 캔버스는 편의 기능일 뿐 채팅 답변도 똑같이 인정됩니다.',
              'หากเปิดใช้แคนวาสไว้ คุณตอบในแคนวาสแทนได้ ทั้งสองวิธีผ่านเกณฑ์ตรวจด้านล่างเหมือนกัน แคนวาสแค่ช่วยให้สะดวกขึ้น คำตอบในแชตก็นับเท่ากัน'
            )
          },
          {
            type: 'steps',
            items: [
              T('On the decision card, choose an option, add a note if you want, and select **Answer**. Use **Your own answer** to write a different reply.', 'Trên thẻ quyết định, chọn một phương án, thêm ghi chú nếu muốn, rồi chọn **Answer**. Dùng **Your own answer** để tự viết câu trả lời khác.', '결정 카드에서 옵션을 고르고 필요하면 메모를 추가한 뒤 **Answer**를 선택하세요. 다른 답을 쓰려면 **Your own answer**를 사용하세요.', 'เลือกตัวเลือกบนการ์ดการตัดสินใจ เพิ่มหมายเหตุได้ตามต้องการ แล้วเลือก **Answer** หากต้องการตอบต่างออกไป ให้ใช้ **Your own answer**'),
              T('To change a choice Copilot made on its own, select **Override** on that card.', 'Để thay đổi lựa chọn Copilot tự quyết, chọn **Override** trên thẻ đó.', 'Copilot이 직접 내린 결정을 바꾸려면 해당 카드에서 **Override**를 선택하세요.', 'หากต้องการเปลี่ยนสิ่งที่ Copilot ตัดสินใจเอง ให้เลือก **Override** บนการ์ดนั้น'),
              T('Select **Review and send** and read what you have not sent yet.', 'Chọn **Review and send** và đọc những gì bạn chưa gửi.', '**Review and send**를 선택하고 아직 보내지 않은 내용을 읽으세요.', 'เลือก **Review and send** แล้วอ่านสิ่งที่ยังไม่ได้ส่ง'),
              T('Choose **Send now** to hand your items to Copilot at its next step, or **Queue** to hold them until its next checkpoint, such as a phase change.', 'Chọn **Send now** để chuyển các mục của bạn cho Copilot ở bước kế tiếp, hoặc **Queue** để giữ chúng đến điểm dừng tiếp theo của Copilot, chẳng hạn khi đổi phase.', 'Copilot의 다음 작업 시점에 항목을 전달하려면 **Send now**를 선택하세요. 단계 변경 같은 다음 체크포인트까지 보류하려면 **Queue**를 선택하세요.', 'เลือก **Send now** เพื่อส่งรายการให้ Copilot เมื่อทำขั้นตอนถัดไป หรือ **Queue** เพื่อเก็บไว้จนถึงจุดตรวจถัดไป เช่น เมื่อเปลี่ยนขั้น'),
              T('If Copilot asks the same question in the chat, choose **Answered in the canvas**.', 'Nếu Copilot hỏi cùng câu hỏi đó trong chat, hãy chọn **Answered in the canvas**.', 'Copilot이 채팅에서 같은 질문을 하면 **Answered in the canvas**를 선택하세요.', 'หาก Copilot ถามคำถามเดิมในแชต ให้เลือก **Answered in the canvas**')
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Plan: a decision card', 'Plan: một thẻ quyết định', 'Plan: 결정 카드', 'Plan: การ์ดการตัดสินใจ'),
            role: T(
              'It shows an open decision such as `D1` beside the plan, so you can answer it without scrolling the chat.',
              'Nó hiển thị một quyết định đang mở như `D1` bên cạnh kế hoạch, để bạn trả lời mà không phải cuộn khung chat.',
              '계획 옆에 `D1`처럼 아직 결정되지 않은 항목이 표시되어 채팅을 스크롤하지 않고 답할 수 있습니다.',
              'การ์ดแสดงเรื่องที่ยังไม่ได้ตัดสินใจ เช่น `D1` ข้างแผน คุณจึงตอบได้โดยไม่ต้องเลื่อนดูแชต'
            ),
            scene: 'canvas-decision',
            parts: HVE.legends['canvas-decision'],
            doIt: [
              T('Find a decision under **Needs your input** and choose an option.', 'Tìm một quyết định trong **Needs your input** và chọn một phương án.', '**Needs your input** 아래에서 결정 항목을 찾아 옵션을 고르세요.', 'หาเรื่องที่ต้องตัดสินใจใต้ **Needs your input** แล้วเลือกตัวเลือกหนึ่งข้อ'),
              T('Select **Answer**, or write your own reply first.', 'Chọn **Answer**, hoặc viết câu trả lời riêng trước.', '**Answer**를 선택하세요. 먼저 직접 답변을 작성해도 됩니다.', 'เลือก **Answer** หรือเขียนคำตอบเองก่อนก็ได้'),
              T('Look at the decisions Copilot made itself, and decide whether to **Override** any.', 'Xem các quyết định Copilot tự đưa ra, và quyết định có **Override** cái nào không.', 'Copilot이 직접 내린 결정을 살펴보고 **Override**로 바꿀 항목이 있는지 판단하세요.', 'ดูเรื่องที่ Copilot ตัดสินใจเองแล้วพิจารณาว่ามีข้อใดควรใช้ **Override** หรือไม่')
            ],
            fallback: T(
              'Answer in the chat instead: name the decision (for example `D1`) and your choice, then ask Copilot to update the plan. The prompt above does this.',
              'Hãy trả lời trong chat: nêu rõ quyết định (ví dụ `D1`) và lựa chọn của bạn, rồi nhờ Copilot cập nhật kế hoạch. Prompt phía trên làm đúng việc này.',
              '대신 채팅에서 결정 항목(예: `D1`)과 선택한 답을 밝히고 Copilot에 계획을 업데이트해 달라고 요청하세요. 위 프롬프트가 그 예입니다.',
              'ตอบในแชตแทนได้ โดยระบุเรื่องที่ต้องตัดสินใจ (เช่น `D1`) และคำตอบที่เลือก แล้วขอให้ Copilot อัปเดตแผนตามตัวอย่างพรอมต์ด้านบน'
            )
          },
          {
            type: 'expect',
            shot: 'm8-outline',
            alt: T(
              'Plan outline with Filter this phase, Summary, task P03 at 1/1, Decisions 1, Requirements 6, Critique 0 and Plan record 7.',
              'Plan outline với Filter this phase, Summary, tác vụ P03 ở 1/1, Decisions 1, Requirements 6, Critique 0 và Plan record 7.',
              'Plan outline에 Filter this phase, Summary, 진행률 1/1인 작업 P03, Decisions 1, Requirements 6, Critique 0, Plan record 7이 표시된 화면.',
              'Plan outline แสดง Filter this phase, Summary, งาน P03 ที่ทำไปแล้ว 1/1, Decisions 1, Requirements 6, Critique 0 และ Plan record 7'
            ),
            text: T(
              'The **Plan outline** on the left lists **Summary**, each phase such as `P03` with its task count, then **Decisions**, **Requirements**, **Critique** and **Plan record**. Select **Decisions** to jump to the cards. Your numbers and phase IDs will differ.',
              '**Plan outline** bên trái liệt kê **Summary**, từng phase như `P03` kèm số tác vụ, rồi **Decisions**, **Requirements**, **Critique** và **Plan record**. Chọn **Decisions** để nhảy tới các thẻ. Số liệu và mã phase của bạn sẽ khác.',
              '왼쪽 **Plan outline**에는 **Summary**, `P03` 같은 각 단계와 작업 수, **Decisions**, **Requirements**, **Critique**, **Plan record**가 차례로 표시됩니다. **Decisions**를 선택하면 결정 카드로 이동합니다. 숫자와 단계 ID는 세션마다 다릅니다.',
              '**Plan outline** ทางซ้ายแสดง **Summary** แต่ละขั้น เช่น `P03` พร้อมจำนวนงาน แล้วตามด้วย **Decisions**, **Requirements**, **Critique** และ **Plan record** เลือก **Decisions** เพื่อไปยังการ์ดโดยตรง ตัวเลขและ ID ขั้นของคุณจะแตกต่างออกไป'
            )
          },
          {
            type: 'expect',
            shot: 'm8-decision',
            alt: T(
              'Decisions section with one decision card, D8, marked Resolved, labelled Your decision · Plan.',
              'Mục Decisions với một thẻ quyết định D8, được đánh dấu Resolved, có nhãn Your decision · Plan.',
              'Decisions 섹션에 Resolved 상태와 Your decision · Plan 레이블이 표시된 결정 카드 D8 하나가 있는 화면.',
              'ส่วน Decisions มีการ์ดการตัดสินใจ D8 หนึ่งใบ สถานะ Resolved และป้าย Your decision · Plan'
            ),
            text: T(
              'After Copilot records your answer, the card shows **Resolved** and **Your decision · Plan**, with the choice on the last line. Decision numbers continue from earlier plans, so yours may not start at `D1`.',
              'Sau khi Copilot ghi lại câu trả lời, thẻ hiện **Resolved** và **Your decision · Plan**, với lựa chọn ở dòng cuối. Số quyết định tiếp nối các kế hoạch trước, nên của bạn có thể không bắt đầu từ `D1`.',
              'Copilot이 답을 기록하면 카드에 **Resolved**와 **Your decision · Plan**이 표시되고 마지막 줄에는 선택한 답이 나옵니다. 결정 번호는 이전 계획에서 이어지므로 `D1`부터 시작하지 않을 수도 있습니다.',
              'เมื่อ Copilot บันทึกคำตอบแล้ว การ์ดจะแสดง **Resolved** และ **Your decision · Plan** พร้อมคำตอบที่เลือกในบรรทัดสุดท้าย หมายเลขการตัดสินใจนับต่อจากแผนก่อน จึงอาจไม่ได้เริ่มที่ `D1`'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review and send', 'Review and send', 'Review and send', 'Review and send'),
            role: T(
              'It is where your answers leave the canvas. It shows what Copilot will receive and lets you choose when.',
              'Đây là nơi các câu trả lời của bạn rời khỏi canvas. Nó cho thấy Copilot sẽ nhận gì và để bạn chọn thời điểm gửi.',
              '캔버스에서 답을 보내는 곳입니다. Copilot에 전달될 내용을 확인하고 전송 시점을 선택할 수 있습니다.',
              'นี่คือจุดที่ส่งคำตอบออกจากแคนวาส คุณดูสิ่งที่ Copilot จะได้รับและเลือกเวลาส่งได้'
            ),
            scene: 'canvas-send',
            parts: [
              {
                n: 1,
                label: T('Your items', 'Các mục của bạn', 'Your items', 'Your items'),
                text: T(
                  'Everything you have not sent, each marked **Not sent**: an answer to `D1`, a comment about `F1`, and so on.',
                  'Mọi thứ bạn chưa gửi, mỗi mục được đánh dấu **Not sent**: một câu trả lời cho `D1`, một bình luận về `F1`, v.v.',
                  '`D1`에 대한 답변, `F1`에 대한 의견 등 아직 보내지 않은 모든 항목에 **Not sent**가 표시됩니다.',
                  'ทุกรายการที่ยังไม่ได้ส่งจะมีป้าย **Not sent** เช่น คำตอบของ `D1` หรือความเห็นเกี่ยวกับ `F1`'
                )
              },
              {
                n: 2,
                label: T('Message to the agent', 'Message to the agent', 'Message to the agent', 'Message to the agent'),
                text: T(
                  'An optional message. Under it, the exact text that **Send now** delivers.',
                  'Một lời nhắn tùy chọn. Bên dưới là nội dung chính xác mà **Send now** sẽ gửi đi.',
                  '선택적으로 메시지를 작성할 수 있습니다. 그 아래에는 **Send now**로 전송될 문구가 그대로 표시됩니다.',
                  'จะใส่ข้อความหรือไม่ก็ได้ ด้านล่างแสดงข้อความจริงที่จะส่งเมื่อเลือก **Send now**'
                )
              },
              {
                n: 3,
                label: T('Send now, Queue, Discard all', 'Send now, Queue, Discard all', 'Send now, Queue, Discard all', 'Send now, Queue, Discard all'),
                text: T(
                  '**Send now** gives your items to Copilot at its next step, as one chat message. **Queue** keeps them until its next checkpoint, and you can take a queued item back. **Discard all** drops them.',
                  '**Send now** chuyển các mục cho Copilot ở bước kế tiếp, dưới dạng một tin nhắn chat. **Queue** giữ chúng đến điểm dừng tiếp theo, và bạn có thể lấy lại một mục đang chờ. **Discard all** bỏ tất cả.',
                  '**Send now**는 Copilot의 다음 작업 시점에 모든 항목을 채팅 메시지 하나로 전달합니다. **Queue**는 다음 체크포인트까지 보류하며, 대기열에 넣은 항목은 회수할 수 있습니다. **Discard all**은 모든 항목을 버립니다.',
                  '**Send now** ส่งรายการทั้งหมดให้ Copilot เป็นข้อความแชตเดียวเมื่อทำขั้นตอนถัดไป **Queue** เก็บไว้จนถึงจุดตรวจถัดไป และคุณดึงรายการออกจากคิวได้ ส่วน **Discard all** ทิ้งทุกรายการ'
                )
              },
              {
                n: 4,
                label: T('Item stages and read-back', 'Giai đoạn của mục và read-back', '항목별 진행 상태와 이해한 내용 확인', 'สถานะของรายการและการทวนความเข้าใจ'),
                text: T(
                  'An item moves through **Not sent**, **Queued**, **Sent**, **The agent has it**, and **Read back**. The read-back shows under **Feedback history**, where **Correct this** fixes a misunderstanding.',
                  'Một mục đi qua **Not sent**, **Queued**, **Sent**, **The agent has it** và **Read back**. Phần read-back hiện trong **Feedback history**, nơi **Correct this** giúp sửa chỗ hiểu sai.',
                  '항목은 **Not sent**, **Queued**, **Sent**, **The agent has it**, **Read back** 순으로 진행됩니다. 에이전트가 이해한 내용은 **Feedback history**에 표시되며, 잘못 이해했다면 **Correct this**로 바로잡을 수 있습니다.',
                  'รายการจะผ่านสถานะ **Not sent**, **Queued**, **Sent**, **The agent has it** และ **Read back** ตามลำดับ ดูข้อความทวนความเข้าใจได้ใน **Feedback history** หากเข้าใจผิด ให้แก้ด้วย **Correct this**'
                )
              }
            ],
            doIt: [
              T('Select **Review and send** and read the list.', 'Chọn **Review and send** và đọc danh sách.', '**Review and send**를 선택하고 목록을 읽으세요.', 'เลือก **Review and send** แล้วอ่านรายการ'),
              T('Choose **Send now** to have Copilot act at its next step, or **Queue** to wait for its next checkpoint.', 'Chọn **Send now** để Copilot xử lý ở bước kế tiếp, hoặc **Queue** để chờ điểm dừng tiếp theo của nó.', 'Copilot이 다음 작업 시점에 반영하게 하려면 **Send now**를, 다음 체크포인트까지 기다리려면 **Queue**를 선택하세요.', 'เลือก **Send now** เพื่อให้ Copilot ดำเนินการในขั้นตอนถัดไป หรือ **Queue** เพื่อรอถึงจุดตรวจถัดไป'),
              T('Read Copilot\'s read-back to check it understood you. Select **Correct this** if it did not.', 'Đọc phần read-back của Copilot để kiểm tra nó hiểu đúng ý bạn. Chọn **Correct this** nếu chưa đúng.', 'Copilot이 되짚어 준 내용을 읽고 의도를 이해했는지 확인하세요. 잘못 이해했다면 **Correct this**를 선택하세요.', 'อ่านข้อความที่ Copilot ทวนเพื่อตรวจว่าเข้าใจคุณถูกต้อง หากไม่ถูกต้อง ให้เลือก **Correct this**')
            ],
            fallback: T(
              'Type your answer as a chat message: Copilot reads it directly and the stages do not apply. If **Send now** fails in the canvas, use **Queue**.',
              'Hãy gõ câu trả lời thành một tin nhắn chat: Copilot đọc trực tiếp và các giai đoạn không áp dụng. Nếu **Send now** không gửi được trong canvas, hãy dùng **Queue**.',
              '채팅 메시지로 답하면 Copilot이 직접 읽으므로 위 상태를 거치지 않습니다. 캔버스에서 **Send now**가 실패하면 **Queue**를 사용하세요.',
              'พิมพ์คำตอบเป็นข้อความแชตได้เลย Copilot จะอ่านโดยตรงโดยไม่ผ่านสถานะเหล่านี้ หาก **Send now** ในแคนวาสไม่สำเร็จ ให้ใช้ **Queue**'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Some clients do not report that Copilot picked an item up, so an item can stay at **Sent**. If you doubt it arrived, ask Copilot in chat.',
              'Một số client không báo Copilot đã nhận một mục, nên mục đó có thể dừng ở **Sent**. Nếu bạn nghi ngờ nó chưa đến nơi, hãy hỏi Copilot trong chat.',
              '일부 클라이언트는 Copilot이 항목을 받았는지 알려 주지 않아 상태가 **Sent**에 머물 수 있습니다. 전달됐는지 확실하지 않다면 채팅에서 Copilot에 물어보세요.',
              'บางไคลเอนต์ไม่แจ้งว่า Copilot รับรายการแล้ว สถานะจึงอาจค้างที่ **Sent** หากไม่แน่ใจว่าส่งถึงหรือยัง ให้ถาม Copilot ในแชต'
            )
          },
          {
            type: 'expect',
            scene: 'plan-excerpt',
            text: {
              en: 'Find a task (`Pxx-Txx`) for choosing the source and one for testing what stays unchanged. Reject a plan that just replaces Room A with Room B everywhere.',
              vi: 'Tìm task (`Pxx-Txx`) chọn nguồn và task kiểm tra thông tin không đổi. Không duyệt kế hoạch chỉ thay mọi Room A bằng Room B.',
              ko: '출처를 선택하는 작업(`Pxx-Txx`)과 바뀌지 않아야 할 내용이 그대로인지 테스트하는 작업을 각각 찾으세요. 모든 Room A를 Room B로 일괄 교체하기만 하는 계획은 거부하세요.',
              th: 'หางาน (`Pxx-Txx`) สำหรับเลือกแหล่งข้อมูลหนึ่งงาน และงานทดสอบว่าสิ่งที่ไม่ควรเปลี่ยนยังเหมือนเดิมอีกหนึ่งงาน อย่ายอมรับแผนที่แค่แทน Room A ด้วย Room B ทุกที่'
            }
          },
          {
            type: 'check',
            id: 'full-answer-decision-answered',
            kind: 'requirement',
            label: { en: 'I answered the open decisions, or confirmed that the plan has none.', vi: 'Tôi đã trả lời các quyết định đang mở, hoặc xác nhận kế hoạch không có quyết định nào.', ko: '미결 항목에 답했거나 계획에 미결 항목이 없음을 확인했습니다.', th: 'ฉันตอบทุกข้อที่รอตัดสินใจแล้ว หรือยืนยันว่าไม่มีข้อที่รอตัดสินใจในแผน' }
          },
          {
            type: 'check',
            id: 'full-answer-decision-covers',
            kind: 'verify',
            label: T('The plan covers all four requirements for the room change.', 'Kế hoạch đáp ứng cả bốn yêu cầu khi đổi phòng.', '계획에 강의실 변경 요구 사항 네 가지가 모두 반영되어 있습니다.', 'แผนครอบคลุมข้อกำหนดทั้งสี่ข้อของงานเปลี่ยนห้อง')
          }
        ]
      },
      {
        id: 'full-implement',
        title: { en: 'Approve implementation and test by hand', vi: 'Duyệt triển khai và tự kiểm tra', ko: '구현 승인 및 직접 테스트하기', th: 'อนุมัติให้ลงมือทำและทดสอบด้วยตัวเอง' },
        why: {
          en: 'Implement updates the plan and writes a change log, and your own test decides whether the feature really works.',
          vi: 'Implement cập nhật kế hoạch và ghi một nhật ký thay đổi, còn bài kiểm tra của chính bạn quyết định tính năng có thật sự chạy không.',
          ko: 'Implement 단계에서는 계획을 업데이트하고 변경 로그를 작성합니다. 기능이 실제로 작동하는지는 직접 테스트해 판단합니다.',
          th: 'ขั้น Implement อัปเดตแผนและเขียนบันทึกการเปลี่ยนแปลง ส่วนคุณต้องทดสอบเองเพื่อดูว่าฟีเจอร์ใช้งานได้จริงหรือไม่'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app: approved in the same chat, Implement changed only `app.js`, ticked both tasks and wrote the change log. The CLI and VS Code clients were not run.',
            'Đã chạy trong ứng dụng Copilot: được duyệt ngay trong chat đó, Implement chỉ sửa `app.js`, đánh dấu cả hai tác vụ và ghi nhật ký thay đổi. Client CLI và VS Code chưa được chạy.',
            'Copilot 앱에서 실행했습니다. 같은 채팅에서 승인하자 Implement 단계에서 `app.js`만 수정하고 작업 두 개를 모두 완료로 표시한 뒤 변경 로그를 작성했습니다. CLI와 VS Code 클라이언트에서는 실행하지 않았습니다.',
            'ทดลองในแอป Copilot แล้ว เมื่ออนุมัติในแชตเดิม ขั้น Implement แก้เฉพาะ `app.js` ติ๊กงานทั้งสองว่าเสร็จแล้ว และเขียนบันทึกการเปลี่ยนแปลง ไม่ได้ทดลองในไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Tell Copilot to go on with implementation. Paste the prompt below.', vi: 'Bảo Copilot tiếp tục sang bước triển khai. Dán prompt bên dưới.', ko: '아래 프롬프트를 붙여넣어 Copilot에 구현을 계속하라고 요청하세요.', th: 'วางพรอมต์ด้านล่างเพื่อบอกให้ Copilot ลงมือทำต่อ' },
              { en: 'Read each tool-approval prompt before you accept it.', vi: 'Đọc từng yêu cầu cấp quyền công cụ trước khi bạn đồng ý.', ko: '도구 사용 승인 요청은 매번 내용을 읽고 수락하세요.', th: 'อ่านคำขออนุมัติใช้เครื่องมือทุกครั้งก่อนยอมรับ' },
              { en: 'When Copilot stops, open the change log under `.copilot-tracking/changes/` and read what it changed.', vi: 'Khi Copilot dừng, mở nhật ký thay đổi trong `.copilot-tracking/changes/` và đọc những gì nó đã thay đổi.', ko: 'Copilot이 멈추면 `.copilot-tracking/changes/` 아래의 변경 로그를 열고 무엇이 바뀌었는지 읽어 보세요.', th: 'เมื่อ Copilot หยุด ให้เปิดบันทึกการเปลี่ยนแปลงใน `.copilot-tracking/changes/` แล้วอ่านว่าแก้อะไรไปบ้าง' },
              T('Reload `index.html`. Ask about the room, time and parking in that order. Compare each answer and source with the original.', 'Tải lại `index.html`. Lần lượt hỏi về phòng, giờ và bãi xe. So sánh từng câu trả lời và nguồn với bản gốc.', '`index.html`을 새로고침하세요. 강의실, 시간, 주차 순서로 물어보고 각 답변과 출처를 원래 결과와 비교하세요.', 'โหลด `index.html` ใหม่ ถามเรื่องห้อง เวลา และที่จอดรถตามลำดับ เปรียบเทียบคำตอบและแหล่งข้อมูลแต่ละข้อกับผลเดิม')
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Approve implementation', vi: 'Duyệt triển khai', ko: '구현 승인', th: 'อนุมัติให้ลงมือทำ' },
            text: {
              en: 'Approved. Continue with implementation of the room update plan. Tick the plan checkboxes as you go and write the change log. Stop when implementation is done; do not start the review yet.',
              vi: 'Đã duyệt. Tiếp tục triển khai kế hoạch đổi phòng. Đánh dấu các ô kiểm trong kế hoạch khi làm và ghi nhật ký thay đổi. Dừng lại khi triển khai xong; chưa bắt đầu review.',
              ko: '승인합니다. 강의실 변경 계획에 따라 구현을 계속하세요. 진행하면서 계획의 확인란을 선택하고 변경 로그를 작성하세요. 구현이 끝나면 멈추고 검토는 아직 시작하지 마세요.',
              th: 'อนุมัติแล้ว ลงมือทำตามแผนเปลี่ยนห้องต่อได้เลย ติ๊กช่องในแผนตามความคืบหน้าและเขียนบันทึกการเปลี่ยนแปลง เมื่อลงมือทำเสร็จแล้วให้หยุด ยังไม่ต้องเริ่มตรวจทาน'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Allow edits only inside `contoso-assistant`. If Copilot asks to touch files elsewhere or to run a command you do not recognize, decline and ask why.',
              vi: 'Chỉ cho phép sửa tệp bên trong `contoso-assistant`. Nếu Copilot xin phép đụng vào tệp ở nơi khác hoặc chạy một lệnh bạn không nhận ra, hãy từ chối và hỏi lý do.',
              ko: '`contoso-assistant` 안에서만 편집을 허용하세요. Copilot이 다른 위치의 파일을 건드리거나 모르는 명령을 실행하려 한다면 거절하고 이유를 물어보세요.',
              th: 'อนุญาตให้แก้ไขเฉพาะใน `contoso-assistant` หาก Copilot ขอแก้ไฟล์ที่อื่นหรือรันคำสั่งที่คุณไม่รู้จัก ให้ปฏิเสธแล้วถามเหตุผล'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Implement', 'Implement', 'Implement', 'Implement'),
            role: T(
              'While Copilot writes code, the Implement view shows the work as a live Task board, so you can see progress without reading the chat.',
              'Trong lúc Copilot viết code, view Implement hiển thị công việc dưới dạng bảng Task board trực tiếp, để bạn thấy tiến độ mà không phải đọc khung chat.',
              'Copilot이 코드를 작성하는 동안 Implement 보기에 실시간 Task board가 표시되므로 채팅을 읽지 않아도 진행 상황을 알 수 있습니다.',
              'ระหว่างที่ Copilot เขียนโค้ด มุมมอง Implement จะแสดงงานบน Task board แบบสด คุณจึงติดตามความคืบหน้าได้โดยไม่ต้องอ่านแชต'
            ),
            scene: 'canvas-implement',
            parts: HVE.legends['canvas-implement'],
            doIt: [
              T('After you approve implementation, watch tasks move from **In progress** to **Done**.', 'Sau khi bạn duyệt triển khai, hãy xem các tác vụ chuyển từ **In progress** sang **Done**.', '구현을 승인한 뒤 작업이 **In progress**에서 **Done**으로 이동하는지 지켜보세요.', 'หลังอนุมัติให้ลงมือทำ ให้ดูงานย้ายจาก **In progress** ไป **Done**'),
              T('If the view stops moving, press **Follow agent** or `f`.', 'Nếu view ngừng di chuyển, nhấn **Follow agent** hoặc `f`.', '화면이 더 이상 갱신되지 않으면 **Follow agent** 또는 `f`를 누르세요.', 'หากมุมมองหยุดอัปเดต ให้กด **Follow agent** หรือ `f`'),
              T('Open a task and read its changes beside the change log.', 'Mở một tác vụ và đọc các thay đổi của nó cùng với nhật ký thay đổi.', '작업을 열고 변경 로그 옆에서 해당 작업의 변경 내용을 읽으세요.', 'เปิดงานแล้วอ่านสิ่งที่แก้ไขในงานนั้นข้างบันทึกการเปลี่ยนแปลง')
            ],
            fallback: T(
              'Open the plan under `.copilot-tracking/plans/` and look at which checkboxes are ticked, then read the change log. Both are the same record the canvas draws from.',
              'Mở kế hoạch trong `.copilot-tracking/plans/` và xem ô kiểm nào đã được đánh dấu, rồi đọc nhật ký thay đổi. Cả hai là cùng nguồn dữ liệu mà canvas dùng để vẽ.',
              '`.copilot-tracking/plans/` 아래의 계획을 열고 어떤 확인란이 선택됐는지 살펴본 뒤 변경 로그를 읽으세요. 캔버스도 이 두 기록을 사용합니다.',
              'เปิดแผนใน `.copilot-tracking/plans/` ดูว่าติ๊กช่องใดแล้วบ้าง จากนั้นอ่านบันทึกการเปลี่ยนแปลง แคนวาสใช้ข้อมูลจากบันทึกทั้งสองนี้เช่นกัน'
            )
          },
          {
            type: 'expect',
            shot: 'm8-canvas',
            alt: T('RPI Workflow canvas, Implement view: 2 of 2 tasks done.', 'Canvas RPI Workflow, view Implement: đã xong 2/2 tác vụ.', 'RPI Workflow 캔버스의 Implement 보기: 작업 2개 중 2개 완료.', 'แคนวาส RPI Workflow มุมมอง Implement: เสร็จแล้ว 2 จาก 2 งาน'),
            text: T('When Implement stops, every task is **Done**.', 'Khi Implement dừng, mọi tác vụ đều **Done**.', 'Implement 단계가 멈추면 모든 작업이 **Done** 상태입니다.', 'เมื่อขั้น Implement หยุด ทุกงานจะอยู่ในสถานะ **Done**')
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot edits `app.js`, and maybe `index.html` and `styles.css`, ticks the tasks in the plan and writes a change log. Ideas outside the plan go under `## Follow-Up Items` in that log.',
              vi: 'Copilot sửa `app.js`, có thể cả `index.html` và `styles.css`, đánh dấu các tác vụ trong kế hoạch và ghi một nhật ký thay đổi. Những ý tưởng ngoài kế hoạch nằm dưới `## Follow-Up Items` trong nhật ký đó.',
              ko: 'Copilot은 `app.js`를 수정하고 필요하면 `index.html`과 `styles.css`도 수정한 뒤, 계획의 작업을 완료로 표시하고 변경 로그를 작성합니다. 계획 범위 밖의 아이디어는 로그의 `## Follow-Up Items` 아래에 기록합니다.',
              th: 'Copilot แก้ `app.js` และอาจแก้ `index.html` กับ `styles.css` ด้วย จากนั้นติ๊กงานในแผนและเขียนบันทึกการเปลี่ยนแปลง แนวคิดนอกแผนจะอยู่ใต้ `## Follow-Up Items` ในบันทึกนั้น'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Now test the feature yourself. Tick each item only when you have seen it work.',
              vi: 'Giờ hãy tự kiểm tra tính năng. Chỉ đánh dấu từng mục khi bạn đã thấy nó chạy đúng.',
              ko: '이제 기능을 직접 테스트하세요. 각 항목이 작동하는 것을 확인한 뒤에만 체크하세요.',
              th: 'ตอนนี้ให้ทดสอบฟีเจอร์ด้วยตัวเอง ติ๊กแต่ละข้อเมื่อเห็นแล้วว่าใช้งานได้จริงเท่านั้น'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'In a disposable copy, remove only the 09:45 notice and reload. The room should revert to A with `agenda.md`. If it stays B, inspect the matching rule before approving Review.',
              vi: 'Trong bản sao dùng thử, chỉ bỏ thông báo 09:45 rồi tải lại. Phòng phải trở về A kèm `agenda.md`. Nếu vẫn là B, xem lại quy tắc trước khi duyệt Review.',
              ko: '테스트 후 버릴 복사본에서 09:45 공지만 삭제하고 새로고침하세요. 강의실은 A로, 출처는 `agenda.md`로 돌아가야 합니다. 여전히 B라면 Review를 승인하기 전에 일치 여부를 판단하는 규칙을 살펴보세요.',
              th: 'ใช้สำเนาที่ทิ้งได้ ลบเฉพาะประกาศ 09:45 แล้วโหลดใหม่ ห้องควรกลับเป็น A โดยอ้างอิง `agenda.md` หากยังเป็น B ให้ตรวจสอบกฎการจับคู่ก่อนอนุมัติ Review'
            }
          },
          {
            type: 'expect',
            shot: 'm8-room',
            alt: T('Room B from announcements.md, 10:00 from agenda.md, and Room A from agenda.md without the notice.', 'Room B từ announcements.md, 10:00 từ agenda.md, và Room A từ agenda.md khi bỏ thông báo.', 'announcements.md에서 Room B, agenda.md에서 10:00, 공지가 없으면 agenda.md에서 Room A.', 'Room B จาก announcements.md, 10:00 จาก agenda.md และเมื่อไม่มีประกาศจะได้ Room A จาก agenda.md'),
            text: T('Room B with `announcements.md`, `10:00` unchanged, and Room A in the copy.', 'Room B kèm `announcements.md`, `10:00` không đổi, và Room A trong bản sao.', 'Room B의 출처는 `announcements.md`이고 시간은 `10:00` 그대로이며, 복사본에서는 Room A가 나옵니다.', 'ได้ Room B โดยอ้างอิง `announcements.md` เวลายังเป็น `10:00` และในสำเนาได้ Room A')
          },
          {
            type: 'check',
            id: 'full-implement-changes-log',
            kind: 'verify',
            label: T('The changes log in `.copilot-tracking/changes/` covers the room change.', 'Nhật ký trong `.copilot-tracking/changes/` ghi việc đổi phòng.', '`.copilot-tracking/changes/`의 변경 로그에 강의실 변경 내용이 기록되어 있습니다.', 'บันทึกการเปลี่ยนแปลงใน `.copilot-tracking/changes/` ครอบคลุมงานเปลี่ยนห้อง')
          }
        ].concat(acceptChecks)
      },
      {
        id: 'full-review-follow-up',
        title: { en: 'Review in a fresh context, then decide the follow-up', vi: 'Review trong ngữ cảnh mới, rồi quyết định việc theo dõi', ko: '새 컨텍스트에서 검토한 뒤 후속 작업 결정하기', th: 'ตรวจทานในบริบทใหม่แล้วตัดสินใจว่าจะทำอะไรต่อ' },
        why: {
          en: 'A fresh-context review catches what the author missed, and Follow-up turns each finding into a decision instead of a loose end.',
          vi: 'Review trong ngữ cảnh mới phát hiện những gì tác giả bỏ sót, còn Follow-up biến mỗi phát hiện thành một quyết định thay vì để lửng.',
          ko: '새 컨텍스트에서 검토하면 작성자가 놓친 부분을 찾을 수 있습니다. Follow-up에서는 발견 사항을 미결로 남기지 않고 각각 어떻게 처리할지 결정합니다.',
          th: 'การตรวจทานในบริบทใหม่ช่วยจับสิ่งที่ผู้เขียนพลาด ส่วน Follow-up ให้คุณตัดสินใจว่าจะจัดการแต่ละข้อที่พบอย่างไร ไม่ปล่อยให้ค้างคา'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app during a facilitator pilot: approved in the same chat, a fresh subagent logged Conformant with no findings, and Follow-up summarized the review decisions and ranked one Optional item (earlier tasks from another plan) as Proposed. Finding cards with RV findings come from the sample session. CLI and VS Code were not run.',
            'Đã chạy trong ứng dụng Copilot khi facilitator chạy thử: được duyệt trong cùng chat, một subagent mới ghi Conformant, không có phát hiện, và Follow-up tóm tắt các quyết định review rồi xếp một mục Optional (các tác vụ cũ của kế hoạch khác) ở trạng thái Proposed. Thẻ phát hiện có RV lấy từ phiên mẫu. Chưa chạy CLI và VS Code.',
            '진행자가 Copilot 앱에서 시범 실행했습니다. 같은 채팅에서 승인하자 새 하위 에이전트가 발견 사항 없이 Conformant로 기록했습니다. Follow-up에서는 검토 결정을 요약하고 Optional 항목 하나(다른 계획의 이전 작업)를 Proposed로 분류해 우선순위 목록에 올렸습니다. RV 발견 사항 카드는 샘플 세션에서 가져왔습니다. CLI와 VS Code에서는 실행하지 않았습니다.',
            'ผู้สอนทดลองในแอป Copilot เมื่ออนุมัติในแชตเดิม เอเจนต์ย่อยตัวใหม่บันทึกผลเป็น Conformant โดยไม่พบประเด็นใด จากนั้น Follow-up สรุปผลการตัดสินใจจากการตรวจทานและจัดลำดับรายการ Optional หนึ่งรายการ (งานเก่าจากอีกแผน) เป็น Proposed การ์ดประเด็นที่พบซึ่งมีรหัส RV มาจากเซสชันตัวอย่าง ไม่ได้ทดลองใน CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Tell Copilot to continue to the review. Paste the first prompt below.', vi: 'Bảo Copilot tiếp tục sang bước review. Dán prompt đầu tiên bên dưới.', ko: '아래 첫 번째 프롬프트를 붙여넣어 Copilot에 검토를 진행하라고 요청하세요.', th: 'วางพรอมต์แรกด้านล่างเพื่อบอกให้ Copilot ดำเนินการตรวจทานต่อ' },
              { en: 'Open the review log under `.copilot-tracking/reviews/logs/` and read the `RV-xxx` findings.', vi: 'Mở nhật ký review trong `.copilot-tracking/reviews/logs/` và đọc các phát hiện `RV-xxx`.', ko: '`.copilot-tracking/reviews/logs/` 아래의 검토 로그를 열고 `RV-xxx` 발견 사항을 읽으세요.', th: 'เปิดบันทึกการตรวจทานใน `.copilot-tracking/reviews/logs/` แล้วอ่านประเด็นที่พบซึ่งมีรหัส `RV-xxx`' },
              { en: 'For each finding, decide: fix it, investigate it, defer it, or close out. Paste the second prompt below, edited to match your decisions.', vi: 'Với mỗi phát hiện, hãy quyết định: sửa, điều tra, hoãn lại hoặc đóng lại. Dán prompt thứ hai bên dưới, chỉnh cho khớp với quyết định của bạn.', ko: '각 발견 사항을 수정할지, 조사할지, 보류할지, 종결할지 결정하세요. 결정에 맞게 아래 두 번째 프롬프트를 수정해 붙여넣으세요.', th: 'ตัดสินใจว่าจะแก้ไข ตรวจสอบเพิ่มเติม เลื่อนไปก่อน หรือปิดแต่ละประเด็น ปรับพรอมต์ที่สองด้านล่างให้ตรงกับที่ตัดสินใจแล้ววางลงในแชต' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Approve the review', vi: 'Duyệt bước review', ko: '검토 승인', th: 'อนุมัติการตรวจทาน' },
            text: {
              en: 'Approved. Continue to phase=review in a fresh context. Check the room change against the four requirements and look for unrelated answers that changed. Log findings with severity and stop.',
              vi: 'Đã duyệt. Tiếp tục sang phase=review trong ngữ cảnh mới. Đối chiếu việc đổi phòng với bốn yêu cầu và tìm câu trả lời khác bị ảnh hưởng. Ghi phát hiện cùng mức độ nghiêm trọng rồi dừng.',
              ko: '승인합니다. 새 컨텍스트에서 phase=review 단계를 진행하세요. 강의실 변경이 네 가지 요구 사항에 맞는지 확인하고 무관한 답변까지 바뀌었는지 살펴보세요. 발견 사항을 심각도와 함께 기록하고 멈추세요.',
              th: 'อนุมัติแล้ว ดำเนินการต่อที่ phase=review ในบริบทใหม่ ตรวจว่างานเปลี่ยนห้องตรงตามข้อกำหนดทั้งสี่ข้อหรือไม่ และดูว่าคำตอบที่ไม่เกี่ยวข้องเปลี่ยนไปหรือเปล่า บันทึกประเด็นที่พบพร้อมระดับความรุนแรงแล้วหยุด'
            }
          },
          {
            type: 'text',
            text: {
              en: 'Follow-up is your decision point. Accepted `RV-xxx` findings go back into planning as new `Pxx` phases, evidence gaps go to research, a bigger redesign belongs in a separate RPI session, and you can also close out cleanly.',
              vi: 'Follow-up là điểm quyết định của bạn. Các phát hiện `RV-xxx` được chấp nhận quay lại bước lập kế hoạch dưới dạng các phase `Pxx` mới, khoảng trống bằng chứng chuyển sang research, một thiết kế lại lớn thuộc về một phiên RPI riêng, và bạn cũng có thể đóng lại gọn gàng.',
              ko: 'Follow-up은 직접 결정하는 단계입니다. 수용한 `RV-xxx` 발견 사항은 새 `Pxx` 단계로 계획에 다시 넣고, 근거가 부족한 부분은 조사로 넘깁니다. 대규모 재설계는 별도 RPI 세션에서 다루세요. 작업을 깔끔하게 마무리할 수도 있습니다.',
              th: 'Follow-up คือจุดที่คุณตัดสินใจ ประเด็น `RV-xxx` ที่คุณยอมรับจะกลับไปสู่การวางแผนเป็นขั้น `Pxx` ใหม่ ส่วนที่ยังขาดหลักฐานให้ส่งไปค้นคว้า หากต้องออกแบบใหม่ครั้งใหญ่ให้แยกเป็นอีกเซสชัน RPI หรือจะปิดงานให้เรียบร้อยเลยก็ได้'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Follow-up decision (adapt it)', vi: 'Quyết định Follow-up (hãy điều chỉnh)', ko: '후속 작업 결정(상황에 맞게 수정)', th: 'ตัดสินใจเรื่องงานต่อเนื่อง (ปรับตามงานของคุณ)' },
            text: {
              en: 'Follow-up: plan fixes for the findings I accepted and wait for approval. List deferred items separately. If nothing needs fixing, summarize the outcome and close the session.',
              vi: 'Follow-up: lập kế hoạch sửa các phát hiện tôi đã chấp nhận rồi chờ duyệt. Liệt kê riêng các mục hoãn lại. Nếu không cần sửa, tóm tắt kết quả và đóng phiên.',
              ko: 'Follow-up: 제가 수용한 발견 사항의 수정 계획을 세우고 승인을 기다리세요. 보류한 항목은 따로 나열하세요. 수정할 사항이 없다면 결과를 요약하고 세션을 종료하세요.',
              th: 'Follow-up: วางแผนแก้ไขประเด็นที่ฉันยอมรับแล้วรออนุมัติ แยกรายการที่เลื่อนไว้ต่างหาก หากไม่มีอะไรต้องแก้ ให้สรุปผลแล้วปิดเซสชัน'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'The review starts from a fresh context by default, so it judges the result and not the author reasoning. The canvas marks this with a **Fresh subagent** or **Fresh session** badge; **Inline** means it ran in the same conversation. The review log keeps execution status (`Complete`, `Partial`, `Blocked`) apart from the outcome.',
              vi: 'Review bắt đầu từ ngữ cảnh mới theo mặc định, nên nó đánh giá kết quả chứ không đánh giá lập luận của tác giả. Canvas đánh dấu điều này bằng badge **Fresh subagent** hoặc **Fresh session**; **Inline** nghĩa là nó chạy ngay trong cuộc hội thoại đó. Nhật ký review tách trạng thái thực thi (`Complete`, `Partial`, `Blocked`) khỏi kết quả đánh giá.',
              ko: '기본적으로 검토는 새 컨텍스트에서 시작하므로 작성자의 사고 과정이 아니라 결과를 평가합니다. 캔버스에서는 **Fresh subagent** 또는 **Fresh session** 배지로 이를 표시합니다. **Inline**은 같은 대화에서 실행했다는 뜻입니다. 검토 로그에는 실행 상태(`Complete`, `Partial`, `Blocked`)와 검토 결과가 별도로 기록됩니다.',
              th: 'โดยค่าเริ่มต้น การตรวจทานจะเริ่มในบริบทใหม่เพื่อประเมินผลลัพธ์ ไม่ใช่เหตุผลของผู้เขียน แคนวาสแสดงด้วยป้าย **Fresh subagent** หรือ **Fresh session** ส่วน **Inline** หมายถึงรันในการสนทนาเดิม บันทึกการตรวจทานจะแยกสถานะการรัน (`Complete`, `Partial`, `Blocked`) ออกจากผลการตรวจทาน'
            }
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review', 'Review', 'Review', 'Review'),
            role: T(
              'It shows the review findings and the decision beside each one, so you can read them as a list of cards.',
              'Nó hiển thị các phát hiện của review và quyết định bên cạnh từng phát hiện, để bạn đọc chúng như một danh sách thẻ.',
              '검토에서 발견한 사항과 각 항목에 대한 결정을 나란히 표시해 카드 목록으로 읽을 수 있습니다.',
              'มุมมองนี้แสดงประเด็นที่พบจากการตรวจทานพร้อมผลการตัดสินใจข้างแต่ละข้อ ให้อ่านเป็นรายการการ์ดได้'
            ),
            scene: 'canvas-review',
            parts: HVE.legends['canvas-review'],
            doIt: [
              T('Open a finding and compare **Expected** with **Observed**.', 'Mở một phát hiện và so sánh **Expected** với **Observed**.', '발견 사항을 열고 **Expected**와 **Observed**를 비교하세요.', 'เปิดประเด็นที่พบแล้วเปรียบเทียบ **Expected** กับ **Observed**'),
              T('If you disagree with the decision beside it, select **Question this decision**.', 'Nếu bạn không đồng ý với quyết định bên cạnh, chọn **Question this decision**.', '옆에 표시된 결정에 동의하지 않으면 **Question this decision**을 선택하세요.', 'หากไม่เห็นด้วยกับการตัดสินใจที่แสดงข้างประเด็นนั้น ให้เลือก **Question this decision**')
            ],
            fallback: T(
              'Read the findings in the review log under `.copilot-tracking/reviews/logs/`, then reply in chat with your decision for each `RV-xxx`.',
              'Đọc các phát hiện trong nhật ký review ở `.copilot-tracking/reviews/logs/`, rồi trả lời trong chat với quyết định của bạn cho từng `RV-xxx`.',
              '`.copilot-tracking/reviews/logs/` 아래의 검토 로그에서 발견 사항을 읽은 뒤, 각 `RV-xxx`에 대한 결정을 채팅으로 답하세요.',
              'อ่านประเด็นที่พบในบันทึกการตรวจทานที่ `.copilot-tracking/reviews/logs/` แล้วตอบในแชตว่าคุณตัดสินใจอย่างไรสำหรับ `RV-xxx` แต่ละข้อ'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Follow-up', 'Follow-up', 'Follow-up', 'Follow-up'),
            role: T(
              'It ranks the work that remains. **Select as next loop** turns an item into your next request.',
              'Nó xếp hạng phần việc còn lại. **Select as next loop** biến một mục thành yêu cầu tiếp theo của bạn.',
              '남은 작업을 우선순위에 따라 정렬합니다. **Select as next loop**를 선택하면 해당 항목이 다음 요청이 됩니다.',
              'มุมมองนี้จัดลำดับความสำคัญของงานที่เหลือ เลือก **Select as next loop** เพื่อใช้รายการนั้นเป็นคำขอถัดไป'
            ),
            scene: 'canvas-followup',
            parts: HVE.legends['canvas-followup'],
            doIt: [
              T('Read the required items first.', 'Đọc các mục bắt buộc trước.', '필수 항목부터 읽으세요.', 'อ่านรายการที่จำเป็นก่อน'),
              T('Choose **Select as next loop** or **Skip** for each, then open **Review and send**.', 'Chọn **Select as next loop** hoặc **Skip** cho từng mục, rồi mở **Review and send**.', '각 항목에서 **Select as next loop** 또는 **Skip**을 선택한 뒤 **Review and send**를 여세요.', 'เลือก **Select as next loop** หรือ **Skip** สำหรับแต่ละรายการ แล้วเปิด **Review and send**')
            ],
            fallback: T(
              'Use the follow-up prompt above in chat: say which findings to fix, defer or close out.',
              'Dùng prompt follow-up phía trên trong chat: nói rõ phát hiện nào cần sửa, hoãn hay đóng lại.',
              '채팅에서 위의 후속 작업 프롬프트를 사용해 어떤 발견 사항을 수정하고 보류하고 종결할지 알려 주세요.',
              'ใช้พรอมต์งานต่อเนื่องด้านบนในแชต ระบุว่าประเด็นใดให้แก้ไข เลื่อนไว้ หรือปิด'
            )
          },
          {
            type: 'expect',
            shot: 'm8-review',
            alt: T('RPI Workflow canvas, Review view: Conformant, no findings.', 'Canvas RPI Workflow, view Review: Conformant, không có phát hiện.', 'RPI Workflow 캔버스의 Review 보기: Conformant, 발견 사항 없음.', 'แคนวาส RPI Workflow มุมมอง Review: Conformant ไม่พบประเด็นใด'),
            text: {
              en: 'This run was **Conformant** with no findings. Yours may list findings such as `RV-001`, each with a severity. Both are valid.',
              vi: 'Lượt chạy này **Conformant**, không có phát hiện. Của bạn có thể có phát hiện như `RV-001`, kèm mức độ nghiêm trọng. Cả hai đều hợp lệ.',
              ko: '이번 실행 결과는 **Conformant**이며 발견 사항이 없었습니다. 여러분의 실행에서는 `RV-001` 같은 발견 사항과 각각의 심각도가 표시될 수 있습니다. 두 경우 모두 정상입니다.',
              th: 'การรันครั้งนี้ได้ผล **Conformant** โดยไม่พบประเด็นใด ของคุณอาจแสดงประเด็น เช่น `RV-001` พร้อมระดับความรุนแรงแต่ละข้อ ทั้งสองแบบถือว่าปกติ'
            }
          },
          {
            type: 'expect',
            shot: 'm8-followup',
            alt: T(
              'RPI Workflow canvas, Follow-up view: a Summary based on RD-001 and RD-002, review Complete and Conformant for P03, and Ranked follow-ups with one Optional, Proposed item with Select as next loop and Skip.',
              'Canvas RPI Workflow, view Follow-up: Summary dựa trên RD-001 và RD-002, review Complete và Conformant cho P03, và Ranked follow-ups với một mục Optional, Proposed kèm Select as next loop và Skip.',
              'RPI Workflow 캔버스의 Follow-up 보기: RD-001과 RD-002를 바탕으로 한 Summary, P03의 검토 상태 Complete와 결과 Conformant, Ranked follow-ups에 Select as next loop와 Skip이 있는 Optional, Proposed 항목 1개.',
              'แคนวาส RPI Workflow มุมมอง Follow-up: Summary จาก RD-001 และ RD-002 การตรวจทาน P03 มีสถานะ Complete และผล Conformant ส่วน Ranked follow-ups มีรายการ Optional สถานะ Proposed หนึ่งรายการ พร้อม Select as next loop และ Skip'
            ),
            text: {
              en: 'Follow-up opens with a **Summary** built from the review decisions (`RD-xxx`, Acceptance review decision): execution, outcome, and any decisions still needed. Under **Ranked follow-ups**, **Required** items keep the session open and **Optional** items never block completion. Here the only item is the earlier plan\'s open tasks, marked **Optional** and **Proposed**: choose **Skip**, because it belongs to that plan, not to the room change. Hover any ID, or press `l`, to see what it means.',
              vi: 'Follow-up mở đầu bằng **Summary** dựng từ các quyết định review (`RD-xxx`, Acceptance review decision): trạng thái thực thi, kết quả, và các quyết định còn cần. Trong **Ranked follow-ups**, mục **Required** giữ phiên mở còn mục **Optional** không bao giờ chặn việc hoàn tất. Ở đây mục duy nhất là các tác vụ còn mở của kế hoạch cũ, được đánh dấu **Optional** và **Proposed**: chọn **Skip**, vì nó thuộc kế hoạch đó chứ không thuộc việc đổi phòng. Rê chuột lên bất kỳ ID nào, hoặc nhấn `l`, để xem ý nghĩa của nó.',
              ko: 'Follow-up이 열리면 먼저 검토 결정(`RD-xxx`, Acceptance review decision)을 토대로 실행 상태, 결과, 아직 결정할 사항을 정리한 **Summary**가 보입니다. **Ranked follow-ups**에서 **Required** 항목이 남아 있으면 세션이 종료되지 않지만 **Optional** 항목은 완료를 막지 않습니다. 여기에는 이전 계획에서 끝내지 않은 작업만 **Optional** 및 **Proposed**로 표시됩니다. 강의실 변경이 아니라 이전 계획에 속하므로 **Skip**을 선택하세요. ID에 마우스를 올리거나 `l`을 누르면 의미를 볼 수 있습니다.',
              th: 'เมื่อเปิด Follow-up จะเห็น **Summary** ที่อิงจากการตัดสินใจในการตรวจทาน (`RD-xxx`, Acceptance review decision) โดยสรุปสถานะการรัน ผลลัพธ์ และเรื่องที่ยังต้องตัดสินใจ ใน **Ranked follow-ups** หากยังมีรายการ **Required** เซสชันจะยังไม่ปิด ส่วนรายการ **Optional** ไม่ขวางการปิดงาน ในตัวอย่างนี้มีเพียงงานค้างจากแผนก่อนที่ระบุว่า **Optional** และ **Proposed** ให้เลือก **Skip** เพราะเป็นงานของแผนนั้น ไม่ใช่งานเปลี่ยนห้อง วางเมาส์เหนือ ID ใดก็ได้ หรือกด `l` เพื่อดูความหมาย'
            }
          },
          {
            type: 'check',
            id: 'full-review-follow-up-log',
            kind: 'verify',
            label: T('The review log in `.copilot-tracking/reviews/logs/` covers the room change.', 'Nhật ký review trong `.copilot-tracking/reviews/logs/` ghi việc đổi phòng.', '`.copilot-tracking/reviews/logs/`의 검토 로그에 강의실 변경 내용이 포함되어 있습니다.', 'บันทึกการตรวจทานใน `.copilot-tracking/reviews/logs/` ครอบคลุมงานเปลี่ยนห้อง')
          },
          {
            type: 'check',
            id: 'full-review-follow-up-decided',
            kind: 'requirement',
            label: { en: 'I decided what to do with each finding (fix, investigate, defer or close out), or there were none.', vi: 'Tôi đã quyết định xử lý từng phát hiện (sửa, điều tra, hoãn hoặc đóng lại), hoặc không có phát hiện nào.', ko: '각 발견 사항의 처리 방법(수정, 조사, 보류, 종결)을 결정했거나 발견 사항이 없었습니다.', th: 'ฉันตัดสินใจแล้วว่าจะจัดการแต่ละประเด็นอย่างไร (แก้ไข ตรวจสอบเพิ่มเติม เลื่อนไว้ หรือปิด) หรือไม่พบประเด็นใดเลย' }
          }
        ]
      },
      {
        id: 'full-commit',
        title: T('Commit the room change', 'Commit tính năng đổi phòng', '강의실 변경 사항 커밋하기', 'คอมมิตการเปลี่ยนห้อง'),
        why: {
          en: 'A commit is a clean checkpoint you can review against or return to.',
          vi: 'Một commit là điểm mốc sạch để bạn đối chiếu hoặc quay lại.',
          ko: '커밋은 검토 시 비교하거나 나중에 되돌아갈 수 있는 명확한 기준점입니다.',
          th: 'คอมมิตเป็นจุดอ้างอิงที่ชัดเจนสำหรับเปรียบเทียบตอนตรวจทานหรือย้อนกลับมาใช้'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Check what changed. `.copilot-tracking/` must not appear in the list.', vi: 'Kiểm tra những gì đã thay đổi. `.copilot-tracking/` không được xuất hiện trong danh sách.', ko: '변경된 내용을 확인하세요. 목록에 `.copilot-tracking/`이 나타나면 안 됩니다.', th: 'ตรวจว่ามีอะไรเปลี่ยนบ้าง ต้องไม่มี `.copilot-tracking/` ในรายการ' },
              { en: 'Stage the changes.', vi: 'Đưa các thay đổi vào vùng staging.', ko: '변경 사항을 스테이징하세요.', th: 'นำการเปลี่ยนแปลงเข้า staging area' },
              { en: 'Commit with a Conventional Commits message.', vi: 'Commit với thông điệp theo Conventional Commits.', ko: 'Conventional Commits 형식의 메시지로 커밋하세요.', th: 'คอมมิตด้วยข้อความตามรูปแบบ Conventional Commits' },
              { en: 'Look at your history.', vi: 'Xem lịch sử của bạn.', ko: '커밋 기록을 살펴보세요.', th: 'ดูประวัติคอมมิตของคุณ' }
            ]
          },
          { type: 'command', label: { en: 'Check status', vi: 'Kiểm tra trạng thái', ko: '상태 확인', th: 'ตรวจสอบสถานะ' }, ref: 'gitStatus' },
          { type: 'command', label: { en: 'Stage everything', vi: 'Đưa mọi thứ vào staging', ko: '모두 스테이징', th: 'นำทุกรายการเข้า staging area' }, ref: 'gitAddAll' },
          { type: 'command', label: T('Commit', 'Commit', '커밋', 'คอมมิต'), ref: 'gitCommitMove' },
          { type: 'command', label: { en: 'See the history', vi: 'Xem lịch sử', ko: '기록 확인', th: 'ดูประวัติ' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Commit only what you read and tested. If Git says "Author identity unknown", set your name and email as in the [prerequisites](#prereqs). If `.copilot-tracking/` shows up in the status, add it to `.gitignore` first, as you did in [First RPI](#first-rpi).',
              vi: 'Chỉ commit những gì bạn đã đọc và kiểm tra. Nếu Git báo "Author identity unknown", hãy đặt tên và email như ở phần [điều kiện tiên quyết](#prereqs). Nếu `.copilot-tracking/` xuất hiện trong trạng thái, hãy thêm nó vào `.gitignore` trước, như bạn đã làm ở [First RPI](#first-rpi).',
              ko: '직접 읽고 테스트한 내용만 커밋하세요. Git에 "Author identity unknown"이 표시되면 [사전 준비](#prereqs)에 따라 이름과 이메일을 설정하세요. 상태에 `.copilot-tracking/`이 나타나면 [첫 RPI](#first-rpi)에서처럼 먼저 `.gitignore`에 추가하세요.',
              th: 'คอมมิตเฉพาะสิ่งที่คุณอ่านและทดสอบแล้ว หาก Git แสดง "Author identity unknown" ให้ตั้งชื่อและอีเมลตาม[ข้อกำหนดเบื้องต้น](#prereqs) หากสถานะแสดง `.copilot-tracking/` ให้เพิ่มลงใน `.gitignore` ก่อน เช่นเดียวกับใน[เริ่มใช้ RPI ครั้งแรก](#first-rpi)'
            }
          },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` lists `feat: apply lab room updates` on top of `feat: add workshop assistant`, and maybe a fix commit from the review module in between. Your hashes will differ.',
              vi: '`git log --oneline` liệt kê `feat: apply lab room updates` nằm trên `feat: add workshop assistant`, và có thể có thêm một commit sửa lỗi từ module review ở giữa. Mã hash của bạn sẽ khác.',
              ko: '`git log --oneline`에서 `feat: apply lab room updates`가 `feat: add workshop assistant` 위에 표시됩니다. 그 사이에 검토 모듈에서 만든 수정 커밋이 있을 수도 있습니다. 해시값은 각자 다릅니다.',
              th: '`git log --oneline` แสดง `feat: apply lab room updates` เหนือ `feat: add workshop assistant` และอาจมีคอมมิตแก้ไขจากโมดูลตรวจทานคั่นกลาง ค่าแฮชของคุณจะแตกต่างออกไป'
            }
          },
          {
            type: 'check',
            id: 'full-commit-made',
            kind: 'requirement',
            label: T('I committed the room change with a Conventional Commits message.', 'Tôi đã commit thay đổi phòng với thông điệp theo Conventional Commits.', 'Conventional Commits 형식의 메시지로 강의실 변경 사항을 커밋했습니다.', 'ฉันคอมมิตการเปลี่ยนห้องด้วยข้อความตามรูปแบบ Conventional Commits แล้ว')
          },
          {
            type: 'check',
            id: 'full-commit-clean',
            kind: 'verify',
            label: { en: '`git status` shows a clean working tree and `git log --oneline` lists my new commit.', vi: '`git status` cho thấy thư mục làm việc sạch và `git log --oneline` liệt kê commit mới của tôi.', ko: '`git status`에서 작업 트리에 미커밋 변경 사항이 없고 `git log --oneline`에는 새 커밋이 표시됩니다.', th: '`git status` แสดงว่าไม่มีการเปลี่ยนแปลงค้างใน working tree และ `git log --oneline` แสดงคอมมิตใหม่ของฉัน' }
          }
        ]
      },
      {
        id: 'full-resume',
        title: { en: 'Resume from saved state', vi: 'Tiếp tục từ trạng thái đã lưu', ko: '저장된 상태에서 재개하기', th: 'กลับมาทำต่อจากสถานะที่บันทึกไว้' },
        why: {
          en: 'The saved files, not the chat, are the memory of the workflow, so you can clear the context and still carry on.',
          vi: 'Các tệp đã lưu, chứ không phải khung chat, là bộ nhớ của quy trình, nên bạn có thể xóa ngữ cảnh mà vẫn tiếp tục được.',
          ko: '워크플로가 기억하는 내용은 채팅이 아니라 저장된 파일에 담기므로 컨텍스트를 지워도 작업을 이어갈 수 있습니다.',
          th: 'เวิร์กโฟลว์จดจำงานผ่านไฟล์ที่บันทึกไว้ ไม่ใช่แชต คุณจึงล้างบริบทแล้วยังทำต่อได้'
        },
        verification: {
          status: 'documented',
          note: T(
            'Run in the Copilot app after Follow-up: a new chat read the state file, plan and change log, reopened the canvas on the session, said no phase was left and edited nothing. Not connected was seen in a sample session. The CLI and VS Code were not run.',
            'Chạy trong ứng dụng Copilot sau Follow-up: một chat mới đọc tệp trạng thái, kế hoạch và nhật ký thay đổi, mở lại canvas đúng phiên, báo không còn phase nào và không sửa tệp nào. Trang Not connected được xem trong một phiên mẫu. CLI và VS Code chưa được chạy.',
            'Follow-up 후 Copilot 앱에서 실행했습니다. 새 채팅에서 상태 파일, 계획, 변경 로그를 읽고 해당 세션의 캔버스를 다시 연 뒤 남은 단계가 없다고 알렸으며, 아무것도 수정하지 않았습니다. Not connected는 샘플 세션에서 확인했습니다. CLI와 VS Code에서는 실행하지 않았습니다.',
            'ทดลองในแอป Copilot หลัง Follow-up แชตใหม่อ่านไฟล์สถานะ แผน และบันทึกการเปลี่ยนแปลง เปิดแคนวาสของเซสชันอีกครั้ง แจ้งว่าไม่มีขั้นตอนเหลืออยู่ และไม่ได้แก้ไขอะไร พบหน้า Not connected ในเซสชันตัวอย่าง ไม่ได้ทดลองใน CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: '`phase=full` is resumable because it saves its progress in a state file: `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json`. Together with the plan and the change log, it lets you pick the work up in a new chat.',
              vi: '`phase=full` có thể tiếp tục vì nó lưu tiến độ vào một tệp trạng thái: `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json`. Cùng với kế hoạch và nhật ký thay đổi, nó cho phép bạn làm tiếp trong một cuộc chat mới.',
              ko: '`phase=full`은 진행 상황을 상태 파일 `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json`에 저장하므로 재개할 수 있습니다. 이 파일과 계획, 변경 로그가 있으면 새 채팅에서 작업을 이어갈 수 있습니다.',
              th: '`phase=full` กลับมาทำต่อได้เพราะบันทึกความคืบหน้าไว้ในไฟล์สถานะ `.copilot-tracking/rpi-sessions/<date>/<session>/<task>-state.json` เมื่อใช้ไฟล์นี้ร่วมกับแผนและบันทึกการเปลี่ยนแปลง คุณก็ทำงานต่อในแชตใหม่ได้'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Find your state file with the command below.', vi: 'Tìm tệp trạng thái của bạn bằng lệnh bên dưới.', ko: '아래 명령으로 상태 파일을 찾으세요.', th: 'ใช้คำสั่งด้านล่างหาไฟล์สถานะของคุณ' },
              { en: 'Clear the context: type `/clear`, or start a new chat if your client has no such command.', vi: 'Xóa ngữ cảnh: gõ `/clear`, hoặc bắt đầu một cuộc chat mới nếu client của bạn không có lệnh đó.', ko: '`/clear`를 입력해 컨텍스트를 지우세요. 클라이언트에 이 명령이 없으면 새 채팅을 시작하세요.', th: 'ล้างบริบทโดยพิมพ์ `/clear` หรือเริ่มแชตใหม่หากไคลเอนต์ไม่มีคำสั่งนี้' },
              { en: 'Paste the resume prompt below. It points Copilot at the saved files instead of the old chat.', vi: 'Dán prompt tiếp tục bên dưới. Nó trỏ Copilot vào các tệp đã lưu thay vì cuộc chat cũ.', ko: '아래 재개 프롬프트를 붙여넣으세요. Copilot이 이전 채팅 대신 저장된 파일을 참조하도록 하는 프롬프트입니다.', th: 'วางพรอมต์สำหรับทำต่อด้านล่าง พรอมต์นี้บอกให้ Copilot ใช้ไฟล์ที่บันทึกไว้แทนแชตเดิม' }
            ]
          },
          {
            type: 'command',
            label: { en: 'Find the state file', vi: 'Tìm tệp trạng thái', ko: '상태 파일 찾기', th: 'หาไฟล์สถานะ' },
            byOs: {
              windows: 'Get-ChildItem -Recurse -Filter "*-state.json" .copilot-tracking\\rpi-sessions',
              mac: 'find .copilot-tracking/rpi-sessions -name "*-state.json"',
              linux: 'find .copilot-tracking/rpi-sessions -name "*-state.json"'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Resume prompt', vi: 'Prompt tiếp tục', ko: '재개 프롬프트', th: 'พรอมต์สำหรับทำต่อ' },
            text: {
              en: '{{skill:rpi}} phase=full mode=manual Resume the Lab 1 room change in Contoso Workshop Assistant from the saved state file, plan and change log under .copilot-tracking/. If more than one session was saved, ask me which one before you continue. Tell me which phase is complete and which one comes next, then wait for my approval. Do not edit any files yet.',
              vi: '{{skill:rpi}} phase=full mode=manual Tiếp tục phần việc đổi phòng của Contoso Workshop Assistant từ tệp trạng thái, kế hoạch và nhật ký thay đổi đã lưu trong .copilot-tracking/. Nếu có nhiều hơn một phiên được lưu, hãy hỏi tôi chọn phiên nào trước khi tiếp tục. Cho tôi biết phase nào đã xong và phase nào đến tiếp theo, rồi chờ tôi duyệt. Chưa sửa tệp nào.',
              ko: '{{skill:rpi}} phase=full mode=manual .copilot-tracking/ 아래에 저장된 상태 파일, 계획, 변경 로그를 바탕으로 Contoso Workshop Assistant의 Lab 1 강의실 변경 작업을 재개하세요. 저장된 세션이 여러 개라면 진행하기 전에 어느 세션을 사용할지 제게 물어보세요. 완료된 단계와 다음 단계를 알려 주고 제 승인을 기다리세요. 아직 어떤 파일도 수정하지 마세요.',
              th: '{{skill:rpi}} phase=full mode=manual กลับมาทำงานเปลี่ยนห้อง Lab 1 ใน Contoso Workshop Assistant ต่อจากไฟล์สถานะ แผน และบันทึกการเปลี่ยนแปลงที่บันทึกไว้ใน .copilot-tracking/ หากมีเซสชันที่บันทึกไว้มากกว่าหนึ่งเซสชัน ให้ถามฉันก่อนว่าจะใช้เซสชันใด บอกฉันว่าขั้นใดเสร็จแล้วและขั้นต่อไปคืออะไร จากนั้นรอฉันอนุมัติ อย่าเพิ่งแก้ไขไฟล์ใด ๆ'
            }
          },
          {
            type: 'text',
            text: T(
              'When you resume by chat, Copilot can reopen the canvas on your session. A canvas you open from the canvas list shows a **Not connected** page instead, which also helps you find an earlier session. The chat works without the canvas.',
              'Khi bạn tiếp tục bằng chat, Copilot có thể mở lại canvas đúng phiên. Canvas bạn mở từ danh sách canvas thì hiển thị trang **Not connected**, trang này cũng giúp bạn tìm lại một phiên trước đó. Chat vẫn dùng được mà không cần canvas.',
              '채팅으로 재개하면 Copilot이 해당 세션의 캔버스를 다시 열 수 있습니다. 반면 캔버스 목록에서 직접 열면 **Not connected** 페이지가 표시되며, 여기서 이전 세션을 찾을 수도 있습니다. 캔버스 없이도 채팅을 사용할 수 있습니다.',
              'เมื่อทำต่อผ่านแชต Copilot เปิดแคนวาสของเซสชันนั้นอีกครั้งได้ แต่ถ้าเปิดจากรายการแคนวาส จะเห็นหน้า **Not connected** ซึ่งช่วยให้หาเซสชันก่อนหน้าได้เช่นกัน แชตใช้งานได้โดยไม่ต้องมีแคนวาส'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Not connected', 'Not connected', 'Not connected', 'Not connected'),
            role: T(
              'It lists other sessions that have RPI work, so you can bring one back into view.',
              'Nó liệt kê các phiên khác có công việc RPI, để bạn đưa một phiên trở lại màn hình.',
              'RPI 작업이 있는 다른 세션이 나열되므로 원하는 세션을 다시 화면에 불러올 수 있습니다.',
              'หน้านี้แสดงเซสชันอื่นที่มีงาน RPI เพื่อให้คุณเลือกกลับมาแสดงอีกครั้งได้'
            ),
            scene: 'canvas-not-connected',
            parts: HVE.legends['canvas-not-connected'],
            doIt: [
              T('Find the session where you moved Lab 1 to Room B.', 'Tìm phiên bạn chuyển Lab 1 sang Room B.', 'Lab 1을 Room B로 옮긴 세션을 찾으세요.', 'หาเซสชันที่คุณย้าย Lab 1 ไป Room B'),
              T('Select **Show here**, or use **Ask the agent** and then send the resume prompt above.', 'Chọn **Show here**, hoặc dùng **Ask the agent** rồi gửi prompt tiếp tục ở trên.', '**Show here**를 선택하거나 **Ask the agent**를 사용한 뒤 위의 재개 프롬프트를 보내세요.', 'เลือก **Show here** หรือใช้ **Ask the agent** แล้วส่งพรอมต์สำหรับทำต่อด้านบน')
            ],
            fallback: T(
              'Skip the canvas and use the resume prompt above. It reads the state file, the plan and the change log directly.',
              'Bỏ qua canvas và dùng prompt tiếp tục ở trên. Nó đọc trực tiếp tệp trạng thái, kế hoạch và nhật ký thay đổi.',
              '캔버스를 건너뛰고 위의 재개 프롬프트를 사용하세요. 상태 파일, 계획, 변경 로그를 직접 읽습니다.',
              'ข้ามแคนวาสแล้วใช้พรอมต์สำหรับทำต่อด้านบน ระบบจะอ่านไฟล์สถานะ แผน และบันทึกการเปลี่ยนแปลงโดยตรง'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Use `/clear` whenever the chat history stops helping the next phase. The plan and the change log carry what the next phase needs.',
              vi: 'Hãy dùng `/clear` mỗi khi lịch sử chat không còn giúp ích cho phase tiếp theo. Kế hoạch và nhật ký thay đổi đã chứa những gì phase tiếp theo cần.',
              ko: '채팅 기록이 다음 단계에 더 이상 도움이 되지 않으면 언제든 `/clear`를 사용하세요. 다음 단계에 필요한 내용은 계획과 변경 로그에 담겨 있습니다.',
              th: 'ใช้ `/clear` ได้ทุกเมื่อที่ประวัติแชตไม่ช่วยในขั้นถัดไปแล้ว แผนและบันทึกการเปลี่ยนแปลงมีข้อมูลที่ขั้นถัดไปต้องใช้'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác', ko: '결과가 다르다면', th: 'หากผลลัพธ์ต่างออกไป' },
            text: {
              en: 'If you find no `*-state.json` file, your client or HVE Core version may store state differently. You can still resume a phase by giving Copilot the saved plan and the change log under `.copilot-tracking/`.',
              vi: 'Nếu bạn không thấy tệp `*-state.json` nào, client hoặc phiên bản HVE Core của bạn có thể lưu trạng thái theo cách khác. Bạn vẫn có thể tiếp tục một phase bằng cách đưa cho Copilot kế hoạch và nhật ký thay đổi đã lưu trong `.copilot-tracking/`.',
              ko: '`*-state.json` 파일이 없다면 클라이언트나 HVE Core 버전에 따라 상태 저장 방식이 다를 수 있습니다. 그래도 `.copilot-tracking/` 아래에 저장된 계획과 변경 로그를 Copilot에 제공하면 해당 단계를 재개할 수 있습니다.',
              th: 'หากไม่พบไฟล์ `*-state.json` ไคลเอนต์หรือเวอร์ชัน HVE Core ของคุณอาจบันทึกสถานะด้วยวิธีอื่น คุณยังกลับมาทำขั้นนั้นต่อได้โดยให้ Copilot ใช้แผนและบันทึกการเปลี่ยนแปลงที่เก็บไว้ใน `.copilot-tracking/`'
            }
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'Copilot reads the saved files, says which phase is complete and which comes next (none, if Follow-up closed the work), and waits for you.',
              vi: 'Copilot đọc các tệp đã lưu, cho biết phase nào đã xong và phase nào đến tiếp theo (không còn, nếu Follow-up đã đóng việc), rồi chờ bạn.',
              ko: 'Copilot이 저장된 파일을 읽고 완료된 단계와 다음 단계(Follow-up에서 작업을 종료했다면 없음)를 알려 준 뒤 응답을 기다립니다.',
              th: 'Copilot อ่านไฟล์ที่บันทึกไว้ แจ้งว่าขั้นใดเสร็จแล้วและขั้นต่อไปคืออะไร (ไม่มีหากปิดงานใน Follow-up แล้ว) จากนั้นรอคุณ'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'Your first full workflow', vi: 'Quy trình đầy đủ đầu tiên của bạn', ko: '첫 전체 워크플로', th: 'เวิร์กโฟลว์แบบเต็มครั้งแรกของคุณ' }, url: U('urlFirstWorkflow') },
              { label: { en: 'RPI overview', vi: 'Tổng quan về RPI', ko: 'RPI 개요', th: 'ภาพรวม RPI' }, url: U('urlRpi') }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Next up: the [specialist skills tour](#skills).',
              vi: 'Tiếp theo: [tham quan các skill chuyên biệt](#skills).',
              ko: '다음 순서: [전문 스킬 둘러보기](#skills).',
              th: 'ถัดไป: [สำรวจสกิลเฉพาะทาง](#skills)'
            }
          },
          {
            type: 'check',
            id: 'full-resume-state-file',
            kind: 'verify',
            label: { en: 'A `*-state.json` file exists under `.copilot-tracking/rpi-sessions/`.', vi: 'Có một tệp `*-state.json` trong `.copilot-tracking/rpi-sessions/`.', ko: '`.copilot-tracking/rpi-sessions/` 아래에 `*-state.json` 파일이 있습니다.', th: 'มีไฟล์ `*-state.json` ใน `.copilot-tracking/rpi-sessions/`' }
          },
          {
            type: 'check',
            id: 'full-resume-cleared',
            kind: 'requirement',
            label: { en: 'I cleared the context with `/clear` or started a new chat before resuming.', vi: 'Tôi đã xóa ngữ cảnh bằng `/clear` hoặc bắt đầu một cuộc chat mới trước khi tiếp tục.', ko: '재개하기 전에 `/clear`로 컨텍스트를 지우거나 새 채팅을 시작했습니다.', th: 'ฉันล้างบริบทด้วย `/clear` หรือเริ่มแชตใหม่ก่อนกลับมาทำต่อ' }
          },
          {
            type: 'check',
            id: 'full-resume-picked-up',
            kind: 'verify',
            label: { en: 'From the saved files alone, Copilot told me which phase is complete and which comes next, if any.', vi: 'Chỉ dựa vào các tệp đã lưu, Copilot cho tôi biết phase nào đã xong và phase nào đến tiếp theo, nếu có.', ko: 'Copilot이 저장된 파일만 읽고 어떤 단계가 끝났는지, 다음 단계가 있다면 무엇인지 알려 주었습니다.', th: 'Copilot ใช้เพียงไฟล์ที่บันทึกไว้ก็บอกฉันได้ว่าขั้นใดเสร็จแล้วและขั้นต่อไปคืออะไร หากยังมีขั้นตอนเหลืออยู่' }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
