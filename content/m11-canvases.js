/* M11: an optional field guide to the three HVE canvases. Enablement and the sample session live once, in M8. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var T = HVE.text;
  var C = HVE.refs.canvases;
  var notCovered = C['session-log'].neverDoesNote;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'canvases',
    group: 'hero',
    optional: true,
    title: T('Canvas field guide', 'Hướng dẫn nhanh về canvas', '캔버스 활용 가이드', 'คู่มือใช้งานแคนวาส'),
    summary: T(
      'A short, optional tour of the three HVE canvases: RPI Workflow, Code Review and Session Log. Every lab step already works in plain chat, so skip anything you cannot open.',
      'Phần hướng dẫn tùy chọn này giới thiệu nhanh ba canvas của HVE: RPI Workflow, Code Review và Session Log. Bạn có thể hoàn thành mọi bước thực hành trong chat thông thường, nên cứ bỏ qua canvas nào không mở được.',
      'HVE의 세 가지 캔버스인 RPI Workflow, Code Review, Session Log를 간단히 둘러보는 선택 과정입니다. 모든 실습 단계는 일반 채팅에서도 진행할 수 있으니 열리지 않는 캔버스는 건너뛰세요.',
      'ส่วนเสริมนี้พาสำรวจแคนวาสทั้งสามของ HVE แบบสั้น ๆ ได้แก่ RPI Workflow, Code Review และ Session Log ทุกขั้นตอนของแล็บทำได้ในแชตปกติ หากเปิดแคนวาสไหนไม่ได้ก็ข้ามไปได้เลย'
    ),
    goal: T(
      'Optional: learn what each of the three HVE canvases shows and never does. Skip anything your client cannot open.',
      'Tùy chọn: tìm hiểu ba canvas HVE hiển thị gì và không bao giờ làm gì. Bỏ qua canvas mà client của bạn không mở được.',
      '선택 사항: HVE 캔버스 세 개가 각각 무엇을 보여 주고 어떤 작업은 절대 하지 않는지 알아보세요. 사용 중인 클라이언트에서 열리지 않는 캔버스는 건너뛰세요.',
      'ไม่บังคับ: ดูว่าแคนวาสทั้งสามของ HVE แต่ละแบบแสดงอะไรและจะไม่ทำอะไรบ้าง ข้ามแคนวาสที่ไคลเอนต์ของคุณเปิดไม่ได้'
    ),
    produces: [
      T('A mental map of the three canvases', 'Hình dung được bố cục của cả ba canvas', '세 캔버스의 구성 한눈에 보기', 'ภาพรวมของแคนวาสทั้งสาม'),
      T('Notes on what each canvas never does', 'Ghi chú về những thao tác mà từng canvas không bao giờ thực hiện', '각 캔버스가 절대 하지 않는 작업 정리', 'บันทึกสิ่งที่แคนวาสแต่ละแบบจะไม่ทำ')
    ],
    needs: [
      T('Optional: a client with canvases turned on', 'Tùy chọn: client đã bật canvas', '선택 사항: 캔버스가 활성화된 클라이언트', 'ไม่บังคับ: ไคลเอนต์ที่เปิดใช้แคนวาสไว้'),
      T('Modules 8 and 9 give the best material', 'Nên dùng kết quả thực hành ở module 8 và 9 làm ví dụ', '모듈 8과 9의 실습 자료가 가장 적합합니다', 'เนื้อหาจากโมดูล 8 และ 9 เหมาะที่สุด')
    ],
    done: [
      T('You can name the three canvases and how each one opens', 'Bạn nêu được tên và cách mở từng canvas trong cả ba canvas', '세 캔버스의 이름과 각각을 여는 방법을 설명할 수 있습니다', 'บอกชื่อแคนวาสทั้งสามและวิธีเปิดแต่ละแบบได้'),
      T('You know where plain chat replaces each canvas', 'Bạn biết khi nào có thể dùng chat thông thường thay cho từng canvas', '각 캔버스 대신 일반 채팅을 사용할 수 있는 상황을 압니다', 'รู้ว่าตอนไหนใช้แชตปกติแทนแคนวาสแต่ละแบบได้')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        T(
          'Canvases are an optional preview. Every required step in the lab works in plain chat, so nobody is blocked when a client cannot open one.',
          'Canvas là tính năng preview tùy chọn. Mọi bước bắt buộc của bài lab đều chạy được trong chat thông thường, nên không ai bị chặn khi client không mở được canvas.',
          '캔버스는 선택적으로 사용하는 미리 보기 기능입니다. 필수 실습 단계는 모두 일반 채팅에서 진행할 수 있으므로 클라이언트에서 캔버스가 열리지 않아도 실습을 계속할 수 있습니다.',
          'แคนวาสเป็นฟีเจอร์ตัวอย่างที่เลือกใช้ได้ ทุกขั้นตอนที่จำเป็นของแล็บทำได้ในแชตปกติ แม้ไคลเอนต์จะเปิดแคนวาสไม่ได้ ทุกคนก็ยังทำต่อได้'
        ),
        T(
          'The three canvases open in three ways: `{{skill:rpi}} phase=full` opens RPI Workflow, `{{skill:code-review}}` opens Code Review, and you ask Copilot to open Session Log.',
          'Ba canvas mở theo ba cách: `{{skill:rpi}} phase=full` mở RPI Workflow, `{{skill:code-review}}` mở Code Review, còn Session Log thì bạn nhờ Copilot mở.',
          '세 캔버스는 여는 방법이 다릅니다. RPI Workflow는 `{{skill:rpi}} phase=full`로, Code Review는 `{{skill:code-review}}`로 열고, Session Log는 Copilot에 열어 달라고 요청합니다.',
          'แคนวาสทั้งสามมีวิธีเปิดต่างกัน ใช้ `{{skill:rpi}} phase=full` เพื่อเปิด RPI Workflow และ `{{skill:code-review}}` เพื่อเปิด Code Review ส่วน Session Log ให้ขอให้ Copilot เปิด'
        ),
        T(
          'Each canvas has its own list of what it never does. Read the lists one at a time. The Session Log docs list none.',
          'Hãy xem riêng danh sách những việc từng canvas không bao giờ làm. Riêng tài liệu Session Log không có danh sách này.',
          '캔버스마다 절대 하지 않는 작업 목록이 다릅니다. 목록을 하나씩 읽어 보세요. Session Log 문서에는 이런 목록이 없습니다.',
          'พาผู้เรียนดูทีละแคนวาสว่ามีรายการใดบ้างที่แคนวาสนั้นจะไม่ทำ ส่วนคู่มือ Session Log ไม่ได้ระบุรายการเช่นนี้ไว้'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room which canvas they would open first on their own work, and why.',
          'Điểm kiểm tra: hỏi cả lớp xem khi làm việc thực tế, họ sẽ mở canvas nào trước và vì sao.',
          '이해도 확인: 참가자들에게 자신의 업무라면 어떤 캔버스를 먼저 열지, 그 이유는 무엇인지 물어보세요.',
          'ตรวจความเข้าใจ: ถามผู้เข้าร่วมว่าถ้าเป็นงานของตนเอง จะเปิดแคนวาสไหนก่อน เพราะอะไร'
        ),
        T(
          'Checkpoint: ask one person what the Code Review canvas never does, and whether **Reviewed** means a person approved the change.',
          'Điểm kiểm tra: mời một bạn nêu những việc canvas Code Review không bao giờ làm. Hỏi xem **Reviewed** có nghĩa là đã có người phê duyệt thay đổi hay chưa.',
          '이해도 확인: 한 사람에게 Code Review 캔버스가 절대 하지 않는 작업은 무엇인지, **Reviewed**가 사람이 변경 사항을 승인했다는 뜻인지 물어보세요.',
          'ตรวจความเข้าใจ: ถามผู้เข้าร่วมหนึ่งคนว่าแคนวาส Code Review จะไม่ทำอะไรบ้าง และ **Reviewed** หมายความว่ามีคนอนุมัติการเปลี่ยนแปลงแล้วหรือไม่'
        ),
        T(
          'Checkpoint: ask where to find the shortcut list of the Session Log canvas.',
          'Điểm kiểm tra: hỏi cả lớp xem có thể tìm danh sách phím tắt của canvas Session Log ở đâu.',
          '이해도 확인: Session Log 캔버스의 바로 가기 키 목록을 어디에서 찾을 수 있는지 물어보세요.',
          'ตรวจความเข้าใจ: ถามว่าดูรายการแป้นพิมพ์ลัดของแคนวาส Session Log ได้ที่ไหน'
        )
      ]
    },
    steps: [
      /* 1. RPI Workflow ----------------------------------------------------------------------- */
      {
        id: 'canvases-rpi-tour',
        optional: true,
        title: T('Optional: tour the RPI Workflow canvas', 'Tùy chọn: xem nhanh canvas RPI Workflow', '선택 사항: RPI Workflow 캔버스 둘러보기', 'ไม่บังคับ: สำรวจแคนวาส RPI Workflow'),
        summary: T(
          'Learn the four regions of the canvas and what each of its five views shows. Skip this step to stay in plain chat.',
          'Làm quen với bốn vùng của canvas và nội dung của từng màn hình trong số năm màn hình. Nếu bạn muốn tiếp tục dùng chat thông thường, hãy bỏ qua bước này.',
          '캔버스의 네 영역과 다섯 가지 보기에서 각각 무엇을 보여 주는지 알아보세요. 일반 채팅을 계속 사용하려면 이 단계를 건너뛰세요.',
          'ทำความรู้จักพื้นที่สี่ส่วนของแคนวาสและดูว่ามุมมองทั้งห้าแสดงอะไรบ้าง หากจะใช้แชตปกติต่อ ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'Knowing where things live helps you read a plan, answer a decision and send input without hunting through the chat.',
          'Khi biết vị trí từng mục, bạn có thể đọc kế hoạch, trả lời các câu hỏi cần quyết định và gửi ý kiến mà không phải tìm lại trong lịch sử chat.',
          '각 항목의 위치를 알면 채팅을 뒤지지 않고도 계획을 읽고, 결정할 사항에 답하고, 의견을 보낼 수 있습니다.',
          'เมื่อรู้ว่าอะไรอยู่ตรงไหน คุณก็อ่านแผน ตอบคำถามที่ต้องตัดสินใจ และส่งข้อมูลได้โดยไม่ต้องไล่หาในแชต'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The four regions and all five views were seen on screen in the Copilot app, using the sample session. The CLI and VS Code clients were not run.',
            'Đã kiểm tra cả bốn vùng và năm màn hình trong phiên mẫu trên ứng dụng Copilot. Chưa chạy thử trên CLI và VS Code.',
            'Copilot 앱에서 샘플 세션을 사용해 네 영역과 다섯 가지 보기를 모두 화면에서 확인했습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ตรวจดูพื้นที่ทั้งสี่ส่วนและมุมมองทั้งห้าบนหน้าจอแอป Copilot แล้วโดยใช้เซสชันตัวอย่าง ไม่ได้เรียกใช้ไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Turn the canvas on as shown in [Turn on the canvas](#full-canvas-enable). That step also explains the sample session. Then ask Copilot to open the RPI Workflow canvas and choose **Show the sample session**. The sample is made up: it is not your own run. Whether the canvas follows a single phase that you start by hand is not stated in the docs, so read those files in your editor.',
              'Làm theo hướng dẫn [Bật canvas](#full-canvas-enable), trong đó có phần giải thích về phiên mẫu. Tiếp theo, nhờ Copilot mở canvas RPI Workflow rồi chọn **Show the sample session**. Đây là phiên giả lập, không phải phiên bạn đang chạy. Tài liệu không cho biết canvas có theo dõi được từng giai đoạn khi bạn chạy riêng hay không. Trong trường hợp đó, hãy mở các tệp tương ứng trong trình soạn thảo.',
              '[캔버스 켜기](#full-canvas-enable)에 따라 캔버스를 켜세요. 이 단계에는 샘플 세션 설명도 있습니다. 그런 다음 Copilot에 RPI Workflow 캔버스를 열어 달라고 요청하고 **Show the sample session**을 선택하세요. 샘플은 가상 세션으로, 직접 실행한 결과가 아닙니다. 수동으로 시작한 단일 단계를 캔버스가 추적하는지는 문서에 나와 있지 않으므로 해당 파일은 편집기에서 읽으세요.',
              'เปิดใช้แคนวาสตามขั้นตอนใน [เปิดใช้แคนวาส](#full-canvas-enable) ซึ่งอธิบายเซสชันตัวอย่างไว้ด้วย จากนั้นขอให้ Copilot เปิดแคนวาส RPI Workflow แล้วเลือก **Show the sample session** ตัวอย่างนี้สมมติขึ้น ไม่ใช่ผลที่คุณรันเอง เอกสารไม่ได้ระบุว่าแคนวาสติดตามเฟสเดียวที่คุณเริ่มเองหรือไม่ จึงควรอ่านไฟล์เหล่านั้นในตัวแก้ไข'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            sample: true,
            source: 'urlCanvas',
            view: T('Any phase', 'Mọi giai đoạn', '모든 단계', 'ทุกเฟส'),
            role: T(
              'A quick map of the page, so you know where to look first. The illustration shows the four core phases; Research and optional-phase controls are not pictured.',
              'Hình minh họa giúp bạn xác định nên xem phần nào trước. Hình chỉ thể hiện bốn giai đoạn cốt lõi, không bao gồm Research hay các nút điều khiển giai đoạn tùy chọn.',
              '어디부터 볼지 알 수 있도록 화면 구성을 간단히 정리했습니다. 그림에는 핵심 단계 네 가지만 표시했으며 Research와 선택 단계 설정은 생략했습니다.',
              'ดูโครงสร้างหน้าแบบย่อเพื่อให้รู้ว่าควรเริ่มดูตรงไหน ภาพแสดงสี่เฟสหลัก โดยไม่แสดง Research และตัวควบคุมเฟสเสริม'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Choose **Show the sample session** and find the four numbered regions.', 'Chọn **Show the sample session** và tìm bốn vùng được đánh số.', '**Show the sample session**을 선택하고 번호가 매겨진 네 영역을 찾으세요.', 'เลือก **Show the sample session** แล้วหาพื้นที่สี่ส่วนที่มีหมายเลขกำกับ'),
              T('Press `b` and `s` to hide and show the Outline and the Steer panel.', 'Nhấn `b` để ẩn hoặc hiện Outline và `s` để ẩn hoặc hiện Steer panel.', '`b`와 `s`를 눌러 Outline과 Steer 패널을 각각 숨겼다가 다시 표시하세요.', 'กด `b` และ `s` เพื่อซ่อนและแสดง Outline และแผง Steer ตามลำดับ')
            ],
            fallback: T(
              'Skip the canvas. Open the plan file in your editor, or ask Copilot in chat to summarize the plan, its open decisions and its tasks.',
              'Nếu không dùng canvas, hãy mở tệp kế hoạch trong trình soạn thảo hoặc nhờ Copilot tóm tắt kế hoạch, các quyết định còn bỏ ngỏ và các tác vụ trong chat.',
              '캔버스를 건너뛰세요. 편집기에서 계획 파일을 열거나 채팅에서 Copilot에 계획과 미결 사항, 작업을 요약해 달라고 요청하세요.',
              'ข้ามแคนวาสไป เปิดไฟล์แผนในตัวแก้ไข หรือขอให้ Copilot สรุปแผน เรื่องที่ยังไม่ได้ตัดสินใจ และงานในแผนผ่านแชต'
            )
          },
          {
            type: 'table',
            label: T('The five views', 'Năm màn hình', '다섯 가지 보기', 'มุมมองทั้งห้า'),
            head: [T('Key', 'Phím', '키', 'แป้น'), T('View', 'Màn hình', '보기', 'มุมมอง'), T('What it shows', 'Nó hiển thị gì', '표시 내용', 'สิ่งที่แสดง')],
            rows: [
              [
                T('`1`', '`1`', '`1`', '`1`'),
                T('Plan', 'Plan', 'Plan', 'Plan'),
                T(
                  'A summary with a readiness status, decision cards, Phases and tasks, and the Change map.',
                  'Phần tóm tắt kèm trạng thái sẵn sàng, các thẻ quyết định, Phases and tasks và Change map.',
                  '준비 상태가 포함된 요약, 결정 카드, Phases and tasks, Change map을 보여 줍니다.',
                  'สรุปพร้อมสถานะความพร้อม การ์ดการตัดสินใจ Phases and tasks และ Change map'
                )
              ],
              [
                T('`2`', '`2`', '`2`', '`2`'),
                T('Implement', 'Implement', 'Implement', 'Implement'),
                T(
                  'The Task board (Backlog, In progress, Done), the task filters, the Changes of each task and the Change map status.',
                  'Task board (Backlog, In progress, Done), các bộ lọc tác vụ, phần Changes của từng tác vụ và trạng thái trên Change map.',
                  'Task board(Backlog, In progress, Done), 작업 필터, 각 작업의 Changes, Change map 상태를 보여 줍니다.',
                  'Task board (Backlog, In progress, Done) ตัวกรองงาน Changes ของแต่ละงาน และสถานะของ Change map'
                )
              ],
              [
                T('`3`', '`3`', '`3`', '`3`'),
                T('Review', 'Review', 'Review', 'Review'),
                T(
                  'An acceptance assessment, Findings by severity with Expected and Observed, and an Agent decided card with **Question this decision**.',
                  'Phần đánh giá nghiệm thu, Findings theo mức độ nghiêm trọng với Expected và Observed, và thẻ Agent decided kèm **Question this decision**.',
                  '수락 기준 충족 여부 평가, Expected와 Observed가 포함된 심각도별 Findings, **Question this decision**이 있는 Agent decided 카드를 보여 줍니다.',
                  'ผลประเมินการผ่านเกณฑ์การยอมรับ Findings แยกตามระดับความรุนแรงพร้อม Expected และ Observed และการ์ด Agent decided ที่มี **Question this decision**'
                )
              ],
              [
                T('`4`', '`4`', '`4`', '`4`'),
                T('Follow-up', 'Follow-up', 'Follow-up', 'Follow-up'),
                T(
                  'Ranked follow-ups (Required or Optional) with **Select as next loop** and **Skip**, and the Loops in this session.',
                  'Các việc theo dõi được xếp theo mức ưu tiên (Required hoặc Optional), kèm **Select as next loop** và **Skip**, cùng mục Loops in this session.',
                  '우선순위에 따라 정렬된 후속 조치(Required 또는 Optional)와 **Select as next loop**, **Skip**, 그리고 Loops in this session을 보여 줍니다.',
                  'งานติดตามผลเรียงตามลำดับความสำคัญ (Required หรือ Optional) พร้อม **Select as next loop** และ **Skip** รวมถึง Loops in this session'
                )
              ],
              [
                T('`5`', '`5`', '`5`', '`5`'),
                T('Research (optional)', 'Research (tùy chọn)', 'Research(선택 사항)', 'Research (ไม่บังคับ)'),
                T(
                  'A Research completed banner, a summary, Findings with evidence chips, and **Request more research**.',
                  'Banner Research completed, phần tóm tắt, Findings kèm chip bằng chứng và **Request more research**.',
                  'Research completed 배너, 요약, 근거 칩이 있는 Findings, **Request more research**를 보여 줍니다.',
                  'แบนเนอร์ Research completed สรุป Findings พร้อมชิปหลักฐาน และ **Request more research**'
                )
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            sample: true,
            source: 'urlCanvas',
            view: T('Research (optional)', 'Research (tùy chọn)', 'Research(선택 사항)', 'Research (ไม่บังคับ)'),
            role: T(
              'The view you reach last, only when Research ran. It shows what the agent found out and what is still being looked up.',
              'Màn hình cuối cùng này chỉ xuất hiện nếu bạn đã chạy Research. Tại đây, bạn có thể xem agent đã tìm hiểu được gì và đang tiếp tục tra cứu những gì.',
              'Research를 실행한 경우에만 마지막에 나오는 보기입니다. 에이전트가 알아낸 내용과 아직 조사 중인 내용을 보여 줍니다.',
              'มุมมองสุดท้ายนี้จะปรากฏเมื่อรัน Research แล้วเท่านั้น แสดงสิ่งที่เอเจนต์ค้นพบและสิ่งที่ยังค้นหาอยู่'
            ),
            scene: 'canvas-research',
            parts: HVE.legends['canvas-research'],
            doIt: [
              T('Ask Copilot to show the sample session at the Research stage, or press `5`.', 'Nhờ Copilot hiển thị phiên mẫu ở giai đoạn Research, hoặc nhấn `5`.', 'Copilot에 샘플 세션의 Research 단계를 보여 달라고 요청하거나 `5`를 누르세요.', 'ขอให้ Copilot แสดงเซสชันตัวอย่างในเฟส Research หรือกด `5`'),
              T('Open one finding and read its evidence chips and its confidence.', 'Mở một phát hiện, xem các chip bằng chứng và kiểm tra mức độ tin cậy.', '조사 결과 하나를 열고 근거 칩과 신뢰도를 확인하세요.', 'เปิดข้อค้นพบหนึ่งรายการแล้วอ่านชิปหลักฐานและระดับความเชื่อมั่น')
            ],
            fallback: T(
              'Skip the canvas. Open the research file in your editor, or ask Copilot in chat to list each finding with its evidence and confidence.',
              'Nếu không dùng canvas, hãy mở tệp nghiên cứu trong trình soạn thảo hoặc nhờ Copilot liệt kê trong chat từng phát hiện cùng bằng chứng và mức độ tin cậy.',
              '캔버스를 건너뛰세요. 편집기에서 조사 파일을 열거나 채팅에서 Copilot에 조사 결과별로 근거와 신뢰도를 함께 나열해 달라고 요청하세요.',
              'ข้ามแคนวาสไป เปิดไฟล์การค้นคว้าในตัวแก้ไข หรือขอให้ Copilot แสดงข้อค้นพบแต่ละรายการพร้อมหลักฐานและระดับความเชื่อมั่นในแชต'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow', 'RPI Workflow 캔버스 가이드', 'คู่มือแคนวาส RPI Workflow'), url: HVE.refs.items.urlCanvas.value }]
          },
          {
            type: 'check',
            id: 'canvases-rpi-tour-views',
            kind: 'verify',
            label: T(
              'I can name the five views of the RPI Workflow canvas and the key that opens each one.',
              'Tôi có thể nêu tên năm màn hình của canvas RPI Workflow và phím mở từng màn hình.',
              'RPI Workflow 캔버스의 다섯 가지 보기와 각 보기를 여는 키를 말할 수 있습니다.',
              'ฉันบอกชื่อมุมมองทั้งห้าของแคนวาส RPI Workflow และแป้นที่ใช้เปิดแต่ละมุมมองได้'
            )
          },
          {
            type: 'check',
            id: 'canvases-rpi-tour-sample',
            kind: 'verify',
            label: T(
              'I know the sample session is made up and is not my own run.',
              'Tôi biết phiên mẫu là giả lập và không phải lượt chạy của chính tôi.',
              '샘플 세션이 직접 실행한 결과가 아니라 가상의 예시라는 점을 압니다.',
              'ฉันรู้ว่าเซสชันตัวอย่างเป็นเรื่องสมมติ ไม่ใช่ผลที่ฉันรันเอง'
            )
          }
        ]
      },

      /* 2. Code Review ------------------------------------------------------------------------ */
      {
        id: 'canvases-code-review-tour',
        optional: true,
        title: T('Optional: tour the Code Review canvas', 'Tùy chọn: xem nhanh canvas Code Review', '선택 사항: Code Review 캔버스 둘러보기', 'ไม่บังคับ: สำรวจแคนวาส Code Review'),
        summary: T(
          'See what the three stages show, how to read the coverage board, and how a finding points to its evidence. Skip this step to stay in plain chat.',
          'Tìm hiểu nội dung của ba giai đoạn, cách đọc bảng phạm vi review và cách tìm bằng chứng cho một phát hiện. Nếu muốn tiếp tục dùng chat thông thường, hãy bỏ qua bước này.',
          '세 단계에서 어떤 정보를 볼 수 있는지, 검토 범위 보드를 어떻게 읽는지, 지적 사항의 근거를 어디서 찾는지 알아보세요. 일반 채팅을 계속 사용하려면 이 단계를 건너뛰세요.',
          'ดูว่าทั้งสามขั้นตอนแสดงอะไรบ้าง วิธีอ่านบอร์ดขอบเขตการตรวจทาน และวิธีตามไปดูหลักฐานของข้อค้นพบ หากจะใช้แชตปกติต่อ ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'The canvas puts coverage and evidence side by side, so you can see what was reviewed before you trust a finding.',
          'Canvas hiển thị phạm vi review bên cạnh bằng chứng để bạn biết những gì đã được kiểm tra trước khi quyết định có tin vào một phát hiện hay không.',
          '캔버스에는 검토 범위와 근거가 나란히 표시되므로 검토 결과를 신뢰하기 전에 무엇을 검토했는지 확인할 수 있습니다.',
          'แคนวาสแสดงขอบเขตการตรวจทานคู่กับหลักฐาน คุณจึงดูได้ว่าตรวจอะไรไปแล้วก่อนจะเชื่อข้อค้นพบนั้น'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The stage rail, the coverage board and the finding groups were seen on screen on an existing review in the Copilot app. The per-finding actions (Explain, Investigate, Dispute, Draft a comment) are documented but were not seen on screen. The CLI and VS Code clients were not run.',
            'Đã thấy thanh giai đoạn, bảng phạm vi review và các nhóm phát hiện khi mở một lượt review có sẵn trong ứng dụng Copilot. Các thao tác trên từng phát hiện (Explain, Investigate, Dispute, Draft a comment) có trong tài liệu nhưng chưa thấy trên màn hình. Chưa chạy thử trên CLI và VS Code.',
            'Copilot 앱에서 기존 검토를 열어 단계 탐색 막대, 검토 범위 보드, 검토 결과 그룹을 화면에서 확인했습니다. 결과별 작업(Explain, Investigate, Dispute, Draft a comment)은 문서에 나와 있지만 화면에서는 확인하지 못했습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'เปิดงานตรวจทานที่มีอยู่ในแอป Copilot และเห็นแถบขั้นตอน บอร์ดขอบเขตการตรวจทาน และกลุ่มข้อค้นพบบนหน้าจอแล้ว การดำเนินการรายข้อ (Explain, Investigate, Dispute, Draft a comment) มีระบุในเอกสารแต่ไม่พบในหน้าจอ ไม่ได้เรียกใช้ไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'This canvas shows one review, so run one first, as in [Review Contoso Workshop Assistant with code-review](#skills-code-review). When your client offers canvases, `{{skill:code-review}}` opens the canvas on the active review. To return to an earlier review, ask `{{skill:code-review}}` to reopen it from that review\'s `review-state.json`. Without canvases the review runs in chat with the same evidence. Turning canvases on is covered in [Turn on the canvas](#full-canvas-enable).',
              'Canvas này hiển thị một lượt review, nên hãy chạy một lượt trước, như trong [Review Contoso Workshop Assistant bằng code-review](#skills-code-review). Khi client có canvas, `{{skill:code-review}}` mở canvas trên lượt review đang hoạt động. Để quay lại một lượt review trước, hãy nhờ `{{skill:code-review}}` mở lại từ `review-state.json` của lượt đó. Không có canvas thì review chạy trong chat với cùng bằng chứng. Cách bật canvas nằm ở [Bật canvas](#full-canvas-enable).',
              '이 캔버스는 검토 한 건을 보여 주므로 먼저 [code-review로 Contoso Workshop Assistant 검토하기](#skills-code-review)와 같이 검토를 실행하세요. 클라이언트에서 캔버스를 지원하면 `{{skill:code-review}}`가 진행 중인 검토를 캔버스에 엽니다. 이전 검토로 돌아가려면 `{{skill:code-review}}`에 해당 검토의 `review-state.json`에서 다시 열어 달라고 요청하세요. 캔버스가 없어도 같은 근거로 채팅에서 검토가 진행됩니다. 캔버스를 켜는 방법은 [캔버스 켜기](#full-canvas-enable)를 참고하세요.',
              'แคนวาสนี้แสดงการตรวจทานครั้งเดียว จึงต้องรันก่อนตาม [ตรวจทาน Contoso Workshop Assistant ด้วย code-review](#skills-code-review) หากไคลเอนต์รองรับแคนวาส `{{skill:code-review}}` จะเปิดการตรวจทานปัจจุบันในแคนวาส หากต้องการกลับไปดูครั้งก่อน ให้ขอให้ `{{skill:code-review}}` เปิดอีกครั้งจาก `review-state.json` ของครั้งนั้น หากไม่มีแคนวาส ระบบจะตรวจทานในแชตโดยใช้หลักฐานเดียวกัน ดูวิธีเปิดใช้ได้ที่ [เปิดใช้แคนวาส](#full-canvas-enable)'
            )
          },
          {
            type: 'table',
            label: T('The three stages', 'Ba giai đoạn', '세 단계', 'สามขั้นตอน'),
            head: [T('Stage', 'Giai đoạn', '단계', 'ขั้นตอน'), T('Key', 'Phím', '키', 'แป้น'), T('What it shows', 'Nó hiển thị gì', '표시 내용', 'สิ่งที่แสดง')],
            rows: [
              [
                T('Capture', 'Capture', 'Capture', 'Capture'),
                T('`1`', '`1`', '`1`', '`1`'),
                T(
                  'What was captured once, read-only: the target, base and head, the changed files, hunks and lines, the scope and the evidence limits.',
                  'Thông tin được ghi lại một lần và chỉ có thể đọc: đối tượng review, base và head, các tệp, đoạn code (hunk) và dòng đã thay đổi, phạm vi review và giới hạn của bằng chứng.',
                  '한 번 수집한 정보를 읽기 전용으로 보여 줍니다. 검토 대상, base와 head, 변경된 파일과 코드 구간 및 줄, 검토 범위와 근거의 한계를 확인할 수 있습니다.',
                  'แสดงข้อมูลที่บันทึกไว้ครั้งเดียวและเปิดอ่านได้อย่างเดียว ได้แก่ สิ่งที่ต้องตรวจ base และ head ไฟล์ ช่วงโค้ดและบรรทัดที่เปลี่ยนไป ขอบเขตการตรวจ และข้อจำกัดของหลักฐาน'
                )
              ],
              [
                T('Review', 'Review', 'Review', 'Review'),
                T('`2`', '`2`', '`2`', '`2`'),
                T(
                  'The Coverage board, the Review flow, Why these changes, the Change map, the Findings and the pull request discussion.',
                  'Coverage board, Review flow, Why these changes, Change map, các Findings và phần thảo luận của pull request.',
                  'Coverage board, Review flow, Why these changes, Change map, Findings와 pull request의 논의를 보여 줍니다.',
                  'Coverage board, Review flow, Why these changes, Change map, Findings และการสนทนาใน pull request'
                )
              ],
              [
                T('Outcome', 'Outcome', 'Outcome', 'Outcome'),
                T('`3`', '`3`', '`3`', '`3`'),
                T(
                  'The recommendation (`approve`, `approve_with_comments` or `request_changes`), shown only for a completed review. It never replaces human sign-off.',
                  'Khi review hoàn tất, màn hình mới hiển thị đề xuất (`approve`, `approve_with_comments` hoặc `request_changes`). Đề xuất này không bao giờ thay thế quyết định phê duyệt của con người.',
                  '검토가 완료된 경우에만 권장 사항(`approve`, `approve_with_comments` 또는 `request_changes`)을 표시합니다. 이 권장 사항이 사람의 최종 승인을 대신하지는 않습니다.',
                  'คำแนะนำ (`approve`, `approve_with_comments` หรือ `request_changes`) จะแสดงเมื่อตรวจทานเสร็จแล้วเท่านั้น และไม่ใช้แทนการอนุมัติขั้นสุดท้ายโดยมนุษย์'
                )
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Stage rail and Coverage board', 'Stage rail và Coverage board', '단계 탐색 막대와 Coverage board', 'แถบขั้นตอนและ Coverage board'),
            role: T(
              'Read this first. It tells you how much of the change has been reviewed and what still needs you.',
              'Hãy xem phần này trước để biết thay đổi đã được review đến đâu và những mục nào còn cần bạn xử lý.',
              '여기부터 읽으세요. 변경 사항을 얼마나 검토했는지, 어떤 부분에 아직 여러분의 도움이 필요한지 알 수 있습니다.',
              'อ่านส่วนนี้ก่อนเพื่อดูว่าตรวจทานการเปลี่ยนแปลงไปมากน้อยแค่ไหนแล้ว และมีอะไรที่คุณยังต้องจัดการ'
            ),
            scene: 'codereview-stages',
            parts: HVE.legends['codereview-stages'],
            doIt: [
              T('Press `1`, `2` and `3` to move between the stages.', 'Nhấn `1`, `2` và `3` để chuyển giữa các giai đoạn.', '`1`, `2`, `3`을 눌러 단계 간에 이동하세요.', 'กด `1`, `2` และ `3` เพื่อสลับขั้นตอน'),
              T('Select a lane title on the Coverage board to list the areas in it.', 'Chọn tiêu đề một làn trên Coverage board để liệt kê các khu vực trong làn đó.', 'Coverage board에서 레인 제목을 선택해 해당 레인에 속한 영역 목록을 확인하세요.', 'เลือกชื่อเลนใน Coverage board เพื่อดูรายการพื้นที่ในเลนนั้น')
            ],
            fallback: T(
              'Skip the canvas. Ask `{{skill:code-review}}` in chat for the areas it reviewed, which reviewers covered them and the coverage limits, or open `review.md` in the review folder.',
              'Nếu không dùng canvas, hãy mở `review.md` trong thư mục review hoặc hỏi `{{skill:code-review}}` trong chat xem những phần nào đã được review, ai đã kiểm tra từng phần và phạm vi kiểm tra có giới hạn gì.',
              '캔버스를 건너뛰세요. 채팅에서 `{{skill:code-review}}`에 검토한 영역과 각 영역을 맡은 검토자, 검토 범위의 한계를 물어보거나 검토 폴더에서 `review.md`를 여세요.',
              'ข้ามแคนวาสไป ถาม `{{skill:code-review}}` ในแชตว่าตรวจทานส่วนใดบ้าง ใครตรวจทานแต่ละส่วน และขอบเขตการตรวจทานมีข้อจำกัดอะไร หรือเปิด `review.md` ในโฟลเดอร์การตรวจทาน'
            )
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Review: Findings', 'Review: Findings', 'Review: Findings', 'Review: Findings'),
            role: T(
              'Each finding is a claim with evidence. This is where you check the claim yourself.',
              'Mỗi phát hiện là một nhận định kèm bằng chứng. Tại đây bạn có thể tự kiểm chứng nhận định đó.',
              '각 검토 결과는 근거가 있는 주장입니다. 여기에서 그 주장을 직접 확인하세요.',
              'ข้อค้นพบแต่ละข้อเป็นข้อสรุปที่มีหลักฐานประกอบ คุณตรวจสอบข้อสรุปนั้นได้ด้วยตัวเองที่นี่'
            ),
            scene: 'codereview-findings',
            parts: HVE.legends['codereview-findings'],
            doIt: [
              T('Expand one finding and follow an evidence chip to its diff line.', 'Mở rộng một phát hiện rồi chọn chip bằng chứng để đến dòng tương ứng trong diff.', '지적 사항 하나를 펼친 뒤 근거 칩을 선택해 diff에서 해당 줄로 이동하세요.', 'ขยายข้อค้นพบหนึ่งรายการ แล้วเลือกชิปหลักฐานเพื่อไปยังบรรทัดที่เกี่ยวข้องใน diff'),
              T('Mark a finding **Seen** or bookmark it. Both stay private to you.', 'Đánh dấu một phát hiện là **Seen** hoặc lưu dấu trang. Cả hai loại dấu này chỉ hiển thị với bạn.', '지적 사항에 **Seen** 표시를 하거나 책갈피를 추가하세요. 두 표시 모두 본인에게만 보입니다.', 'ทำเครื่องหมาย **Seen** หรือคั่นหน้าข้อค้นพบไว้ มีเพียงคุณเท่านั้นที่เห็นเครื่องหมายทั้งสองแบบ')
            ],
            fallback: T(
              'Skip the canvas. Ask `{{skill:code-review}}` in chat to show one finding with its evidence (file, line and reason) and to say what it did not check.',
              'Nếu không dùng canvas, hãy nhờ `{{skill:code-review}}` hiển thị trong chat một phát hiện kèm bằng chứng (tệp, dòng và lý do), đồng thời nêu rõ những gì chưa kiểm tra.',
              '캔버스를 건너뛰세요. 채팅에서 `{{skill:code-review}}`에 검토 결과 하나와 그 근거(파일, 줄, 이유)를 보여 주고 확인하지 않은 부분도 알려 달라고 요청하세요.',
              'ข้ามแคนวาสไป ขอให้ `{{skill:code-review}}` แสดงข้อค้นพบหนึ่งรายการพร้อมหลักฐาน (ไฟล์ บรรทัด และเหตุผล) ในแชต และบอกด้วยว่าไม่ได้ตรวจอะไรบ้าง'
            )
          },
          {
            type: 'text',
            text: T(
              'What this canvas never does is listed in [What each canvas never does](#canvases-never-does).',
              'Xem danh sách các giới hạn ở mục [Những việc từng canvas không bao giờ làm](#canvases-never-does).',
              '이 캔버스가 절대 하지 않는 작업은 [각 캔버스가 절대 하지 않는 작업](#canvases-never-does)에 나와 있습니다.',
              'ดูรายการสิ่งที่แคนวาสนี้จะไม่ทำได้ที่ [สิ่งที่แคนวาสแต่ละแบบจะไม่ทำ](#canvases-never-does)'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review', 'Code Review 캔버스 가이드', 'คู่มือแคนวาส Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value }]
          },
          {
            type: 'check',
            id: 'canvases-code-review-tour-stages',
            kind: 'verify',
            label: T(
              'I can name the three stages and say what **Reviewed** does and does not mean.',
              'Tôi có thể nêu tên ba giai đoạn và nói **Reviewed** có nghĩa gì và không có nghĩa gì.',
              '세 단계의 이름을 말하고 **Reviewed**가 무엇을 의미하고 무엇을 의미하지 않는지 설명할 수 있습니다.',
              'ฉันบอกชื่อทั้งสามขั้นตอนและอธิบายได้ว่า **Reviewed** หมายถึงอะไรและไม่ได้หมายถึงอะไร'
            )
          }
        ]
      },

      /* 3. Session Log ------------------------------------------------------------------------ */
      {
        id: 'canvases-session-log-tour',
        optional: true,
        title: T('Optional: tour the Session Log canvas', 'Tùy chọn: xem nhanh canvas Session Log', '선택 사항: Session Log 캔버스 둘러보기', 'ไม่บังคับ: สำรวจแคนวาส Session Log'),
        summary: T(
          'Read how Copilot used a session: its prompts, tool calls, subagents and context use. Skip this step to stay in plain chat.',
          'Xem lại hoạt động của Copilot trong một phiên: các prompt, lần gọi công cụ, subagent và mức sử dụng ngữ cảnh. Nếu bạn muốn tiếp tục dùng chat thông thường, hãy bỏ qua bước này.',
          '세션의 프롬프트, 도구 호출, 하위 에이전트, 컨텍스트 사용 내역을 통해 Copilot이 세션에서 어떻게 작업했는지 살펴보세요. 일반 채팅을 계속 사용하려면 이 단계를 건너뛰세요.',
          'ดูว่า Copilot ทำงานอย่างไรในเซสชัน ทั้งพรอมต์ การเรียกใช้เครื่องมือ เอเจนต์ย่อย และการใช้บริบท หากจะใช้แชตปกติต่อ ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'The log shows what Copilot was given and what it did, which helps when a result surprises you.',
          'Khi kết quả khác dự đoán, hãy xem nhật ký để biết Copilot đã nhận được thông tin gì và đã làm gì.',
          '로그에는 Copilot이 받은 정보와 수행한 작업이 표시되므로 예상 밖의 결과가 나왔을 때 도움이 됩니다.',
          'บันทึกแสดงสิ่งที่ Copilot ได้รับและสิ่งที่ทำไป จึงช่วยได้เมื่อผลลัพธ์ไม่เป็นไปตามคาด'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Seen on screen on the current session in the Copilot app: the header, the Sessions, Outline and Details tabs, the transcript with tool call cards, and the Activity and Context tabs. What the Context tab lists follows the guide. The CLI and VS Code clients were not run.',
            'Đã xem trên màn hình ở phiên hiện tại trong ứng dụng Copilot: header, các tab Sessions, Outline và Details, transcript với các thẻ tool call, và các tab Activity và Context. Nội dung tab Context theo hướng dẫn. Client CLI và VS Code chưa được chạy.',
            'Copilot 앱의 현재 세션 화면에서 머리글, Sessions, Outline, Details 탭, 도구 호출 카드가 있는 대화 기록, Activity와 Context 탭을 확인했습니다. Context 탭의 표시 항목은 가이드를 따랐습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'สิ่งที่เห็นบนหน้าจอเซสชันปัจจุบันในแอป Copilot ได้แก่ ส่วนหัว แท็บ Sessions, Outline และ Details บันทึกการสนทนาพร้อมการ์ดการเรียกใช้เครื่องมือ และแท็บ Activity กับ Context รายการในแท็บ Context อ้างอิงจากคู่มือ ไม่ได้เรียกใช้ไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvasSessionLog',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Ask Copilot to open the Session Log canvas, or choose it from your client\'s canvas list. It opens on the current session and refreshes while it is visible. Only sessions stored on this computer appear: remote sessions, cloud agent sessions and VS Code sessions outside the Copilot harness do not. Turning canvases on is covered in [Turn on the canvas](#full-canvas-enable).',
              'Hãy nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nó mở ở phiên hiện tại và tự làm mới khi đang hiển thị. Chỉ các phiên được lưu trên máy này mới xuất hiện: phiên từ xa, phiên cloud agent và phiên VS Code ngoài harness Copilot thì không. Cách bật canvas nằm ở [Bật canvas](#full-canvas-enable).',
              'Copilot에 Session Log 캔버스를 열어 달라고 요청하거나 클라이언트의 캔버스 목록에서 선택하세요. 현재 세션이 열리고 캔버스가 보이는 동안 내용이 갱신됩니다. 이 컴퓨터에 저장된 세션만 표시되며 원격 세션, 클라우드 에이전트 세션, Copilot 실행 환경 밖의 VS Code 세션은 표시되지 않습니다. 캔버스를 켜는 방법은 [캔버스 켜기](#full-canvas-enable)를 참고하세요.',
              'ขอให้ Copilot เปิดแคนวาส Session Log หรือเลือกจากรายการแคนวาสในไคลเอนต์ แคนวาสจะเปิดเซสชันปัจจุบันและรีเฟรชขณะที่แสดงอยู่ โดยจะแสดงเฉพาะเซสชันที่เก็บไว้ในคอมพิวเตอร์เครื่องนี้ ไม่รวมเซสชันระยะไกล เซสชันของเอเจนต์บนคลาวด์ และเซสชัน VS Code ที่อยู่นอกสภาพแวดล้อมการทำงานของ Copilot ดูวิธีเปิดใช้ได้ที่ [เปิดใช้แคนวาส](#full-canvas-enable)'
            )
          },
          {
            type: 'canvas',
            canvas: 'session-log',
            source: 'urlCanvasSessionLog',
            view: T('Sessions, transcript, Activity and Context', 'Sessions, transcript, Activity và Context', 'Sessions, 대화 기록, Activity, Context', 'Sessions บันทึกการสนทนา Activity และ Context'),
            role: T(
              'A live, readable log of the session, beside the chat.',
              'Nhật ký phiên nằm cạnh khung chat, dễ đọc và được cập nhật trực tiếp.',
              '채팅 옆에 세션 로그가 읽기 쉬운 형태로 실시간 표시됩니다.',
              'บันทึกเซสชันแบบเรียลไทม์ที่อ่านง่าย อยู่ข้างแชต'
            ),
            scene: 'session-log',
            parts: HVE.legends['session-log'],
            doIt: [
              T('Open the **Outline** tab and select one of your prompts.', 'Mở tab **Outline** và chọn một prompt của bạn.', '**Outline** 탭을 열고 입력한 프롬프트 중 하나를 선택하세요.', 'เปิดแท็บ **Outline** แล้วเลือกพรอมต์ของคุณหนึ่งรายการ'),
              T('Expand a tool call card and read its **Arguments** and **Output**.', 'Mở rộng thẻ của một lần gọi công cụ rồi đọc **Arguments** và **Output**.', '도구 호출 카드를 펼쳐 **Arguments**와 **Output**을 읽으세요.', 'ขยายการ์ดการเรียกใช้เครื่องมือแล้วอ่าน **Arguments** และ **Output**'),
              T('Open the **Context** tab and find the skills Copilot was given.', 'Mở tab **Context** và tìm các skill mà Copilot được cung cấp.', '**Context** 탭을 열고 Copilot에 제공된 스킬을 찾으세요.', 'เปิดแท็บ **Context** แล้วดูว่า Copilot ได้รับสกิลใดบ้าง')
            ],
            fallback: T(
              'Skip the canvas. Ask Copilot in chat which tools it called and which skills it used in this session. The answer is Copilot\'s own summary, not the recorded log.',
              'Nếu không dùng canvas, hãy hỏi Copilot trong chat xem trong phiên này Copilot đã gọi công cụ nào và dùng những skill nào. Lưu ý đây là phần Copilot tự tóm tắt, không phải nhật ký mà hệ thống đã ghi lại.',
              '캔버스를 건너뛰세요. 채팅에서 Copilot에 이 세션에서 어떤 도구를 호출하고 어떤 스킬을 사용했는지 물어보세요. 답변은 기록된 로그가 아니라 Copilot이 직접 요약한 내용입니다.',
              'หากไม่ใช้แคนวาส ให้ถาม Copilot ในแชตว่าในเซสชันนี้เรียกใช้เครื่องมือและสกิลใดบ้าง คำตอบเป็นเพียงสิ่งที่ Copilot สรุปเอง ไม่ใช่บันทึกที่ระบบเก็บไว้'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log', 'Session Log 캔버스 가이드', 'คู่มือแคนวาส Session Log'), url: HVE.refs.items.urlCanvasSessionLog.value }]
          },
          {
            type: 'check',
            id: 'canvases-session-log-tour-tabs',
            kind: 'verify',
            label: T(
              'I can name the sidebar tabs and the two inspector tabs, and say what the **Live** chip does.',
              'Tôi có thể nêu tên các tab của sidebar và hai tab của inspector, và nói chip **Live** làm gì.',
              '사이드바의 탭과 검사기 탭 두 개의 이름을 말하고 **Live** 칩의 기능을 설명할 수 있습니다.',
              'ฉันบอกชื่อแท็บในแถบด้านข้างและแท็บทั้งสองในแผงตรวจสอบได้ และอธิบายได้ว่าชิป **Live** ทำอะไร'
            )
          }
        ]
      },

      /* 4. Keyboard shortcuts ----------------------------------------------------------------- */
      {
        id: 'canvases-shortcuts',
        optional: true,
        title: T('Optional: learn the keyboard shortcuts', 'Tùy chọn: học các phím tắt', '선택 사항: 바로 가기 키 익히기', 'ไม่บังคับ: ทำความรู้จักแป้นพิมพ์ลัด'),
        summary: T(
          'A short table of keys for the RPI Workflow and Code Review canvases. Skip this step if you do not use a canvas.',
          'Một bảng ngắn các phím cho canvas RPI Workflow và Code Review. Bỏ qua bước này nếu bạn không dùng canvas.',
          'RPI Workflow와 Code Review 캔버스의 바로 가기 키를 간단한 표로 정리했습니다. 캔버스를 사용하지 않는다면 이 단계를 건너뛰세요.',
          'ตารางสั้น ๆ สรุปแป้นพิมพ์ลัดของแคนวาส RPI Workflow และ Code Review หากไม่ใช้แคนวาส ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'Keys are quicker than reaching for the header buttons.',
          'Dùng phím tắt nhanh hơn tìm và bấm nút ở đầu màn hình.',
          '머리글의 버튼을 찾아 누르는 것보다 키를 누르는 편이 빠릅니다.',
          'ใช้แป้นลัดได้เร็วกว่าการเลื่อนเมาส์ไปคลิกปุ่มที่ส่วนหัว'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The RPI Workflow keys follow the guide and the keys shown in the Copilot app, and the Code Review keys `1` to `3` were seen on screen. Only these keys are listed: the guides list more. No Session Log keys are listed here because none were read from the screen. The CLI and VS Code clients were not run.',
            'Các phím tắt của RPI Workflow dưới đây dựa trên hướng dẫn và các phím hiển thị trong ứng dụng Copilot. Với Code Review, chỉ liệt kê các phím `1` đến `3` đã thấy trên màn hình, dù tài liệu còn nêu nhiều phím khác. Chưa đọc được các phím tắt của Session Log trên màn hình nên không liệt kê ở đây. Chưa chạy thử trên CLI và VS Code.',
            'RPI Workflow 바로 가기 키는 가이드와 Copilot 앱에 표시된 키를 기준으로 했으며, Code Review의 `1`~`3` 키는 화면에서 확인했습니다. 여기에는 이 키들만 나열했으며 가이드에는 더 많은 키가 나와 있습니다. Session Log 키는 화면에서 직접 확인한 것이 없어 싣지 않았습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'แป้นพิมพ์ลัดของ RPI Workflow อ้างอิงตามคู่มือและแป้นที่แสดงในแอป Copilot ส่วนแป้น `1` ถึง `3` ของ Code Review ตรวจดูจากหน้าจอแล้ว ที่นี่ระบุเฉพาะแป้นเหล่านี้ คู่มือยังมีแป้นอื่นอีก ไม่ได้ระบุแป้นของ Session Log เพราะไม่ได้อ่านจากหน้าจอ และไม่ได้เรียกใช้ไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: T('Canvas keys', 'Phím của canvas', '캔버스 바로 가기 키', 'แป้นพิมพ์ลัดของแคนวาส'),
            head: [T('Canvas', 'Canvas', '캔버스', 'แคนวาส'), T('Key', 'Phím', '키', 'แป้น'), T('What it does', 'Tác dụng', '기능', 'หน้าที่')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`1` to `5`', '`1` đến `5`', '`1`~`5`', '`1` ถึง `5`'),
                T('Open Plan, Implement, Review, Follow-up or Research (optional).', 'Mở Plan, Implement, Review, Follow-up hoặc Research (tùy chọn).', 'Plan, Implement, Review, Follow-up 또는 Research(선택 사항)를 엽니다.', 'เปิด Plan, Implement, Review, Follow-up หรือ Research (ไม่บังคับ)')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`b`', '`b`', '`b`', '`b`'),
                T('Show or hide the Outline (the navigator).', 'Hiện hoặc ẩn Outline (navigator).', 'Outline(탐색기)을 표시하거나 숨깁니다.', 'แสดงหรือซ่อน Outline (ตัวนำทาง)')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`s`', '`s`', '`s`', '`s`'),
                T('Show or hide the Steer panel (the steering panel).', 'Hiện hoặc ẩn Steer panel (bảng điều hướng bên phải).', 'Steer 패널(방향 조정 패널)을 표시하거나 숨깁니다.', 'แสดงหรือซ่อนแผง Steer (แผงกำหนดทิศทาง)')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`f`', '`f`', '`f`', '`f`'),
                T('Follow the agent, or stop following.', 'Theo dõi agent, hoặc dừng theo dõi.', '에이전트를 따라가거나 따라가기를 중지합니다.', 'ติดตามหรือหยุดติดตามเอเจนต์')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`l`', '`l`', '`l`', '`l`'),
                T('Show what the IDs and icons mean.', 'Hiện ý nghĩa của các ID và biểu tượng.', 'ID와 아이콘의 의미를 표시합니다.', 'แสดงความหมายของ ID และไอคอน')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`c`', '`c`', '`c`', '`c`'),
                T('Comment on the focused row.', 'Bình luận về dòng đang được chọn.', '포커스가 있는 행에 댓글을 답니다.', 'แสดงความคิดเห็นในแถวที่โฟกัสอยู่')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`e`', '`e`', '`e`', '`e`'),
                T('Suggest an edit to the focused row.', 'Đề xuất chỉnh sửa cho dòng đang được chọn.', '포커스가 있는 행의 수정안을 제안합니다.', 'เสนอการแก้ไขแถวที่โฟกัสอยู่')
              ],
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T('`Alt+Left` and `Alt+Right`', '`Alt+Left` và `Alt+Right`', '`Alt+Left`와 `Alt+Right`', '`Alt+Left` และ `Alt+Right`'),
                T('Go back and forward.', 'Quay lại và đi tiếp.', '뒤로 또는 앞으로 이동합니다.', 'ย้อนกลับหรือไปข้างหน้า')
              ],
              [
                T('Code Review', 'Code Review', 'Code Review', 'Code Review'),
                T('`1` to `3`', '`1` đến `3`', '`1`~`3`', '`1` ถึง `3`'),
                T('Open Capture, Review or Outcome.', 'Mở Capture, Review hoặc Outcome.', 'Capture, Review 또는 Outcome을 엽니다.', 'เปิด Capture, Review หรือ Outcome')
              ],
              [
                T('Session Log', 'Session Log', 'Session Log', 'Session Log'),
                T('Not listed here', 'Không liệt kê ở đây', '여기에는 나와 있지 않음', 'ไม่ได้ระบุไว้ที่นี่'),
                T(
                  'Open **Keyboard shortcuts** in the Session Log header to see its keys.',
                  'Mở **Keyboard shortcuts** trên header của Session Log để xem các phím của nó.',
                  'Session Log 머리글에서 **Keyboard shortcuts**를 열어 키를 확인하세요.',
                  'เปิด **Keyboard shortcuts** ในส่วนหัวของ Session Log เพื่อดูแป้นพิมพ์ลัด'
                )
              ]
            ]
          },
          {
            type: 'text',
            text: T(
              'Single-key shortcuts pause while you type. In the RPI Workflow canvas, open **Appearance & settings** and choose **View keyboard shortcuts** for the full list. The same menu has a **Single-key shortcuts** switch that turns the single keys off. Code Review has more keys than `1` to `3`: its guide lists them.',
              'Khi bạn đang nhập văn bản, phím tắt một ký tự sẽ tạm ngừng hoạt động. Trong canvas RPI Workflow, mở **Appearance & settings** rồi chọn **View keyboard shortcuts** để xem danh sách đầy đủ. Bạn cũng có thể tắt **Single-key shortcuts** trong menu này. Ngoài các phím `1` đến `3`, Code Review còn có những phím tắt khác được liệt kê trong hướng dẫn.',
              '문자를 입력하는 동안에는 단일 키 바로 가기가 일시 중지됩니다. RPI Workflow 캔버스에서 **Appearance & settings**를 열고 **View keyboard shortcuts**를 선택하면 전체 목록이 표시됩니다. 같은 메뉴의 **Single-key shortcuts** 스위치로 단일 키 바로 가기를 끌 수 있습니다. Code Review에는 `1`~`3` 외에도 바로 가기 키가 더 있습니다. 가이드에서 확인하세요.',
              'ขณะพิมพ์ แป้นลัดแบบกดแป้นเดียวจะหยุดทำงานชั่วคราว ในแคนวาส RPI Workflow ให้เปิด **Appearance & settings** แล้วเลือก **View keyboard shortcuts** เพื่อดูรายการทั้งหมด เมนูเดียวกันมีสวิตช์ **Single-key shortcuts** สำหรับปิดแป้นลัดแบบกดแป้นเดียว Code Review มีแป้นอื่นนอกจาก `1` ถึง `3` ด้วย ดูรายการได้ในคู่มือ'
            )
          },
          {
            type: 'table',
            label: T('IDs in the RPI Workflow canvas (press `l`)', 'Các ID trong canvas RPI Workflow (nhấn `l`)', 'RPI Workflow 캔버스의 ID(`l` 누르기)', 'ID ในแคนวาส RPI Workflow (กด `l`)'),
            head: [T('Phase', 'Phase', '단계', 'เฟส'), T('ID', 'ID', 'ID', 'ID'), T('Meaning', 'Ý nghĩa', '의미', 'ความหมาย')],
            rows: [
              [T('Research', 'Research', 'Research', 'Research'), T('`Q3`, `F2`, `D4`', '`Q3`, `F2`, `D4`', '`Q3`, `F2`, `D4`', '`Q3`, `F2`, `D4`'), T('Research question, finding, decision (with owner and status).', 'Câu hỏi nghiên cứu, phát hiện và quyết định (kèm người phụ trách và trạng thái).', '조사 질문, 조사 결과, 결정 사항(담당자와 상태 포함)입니다.', 'คำถามในการค้นคว้า ข้อค้นพบ และการตัดสินใจ (พร้อมผู้รับผิดชอบและสถานะ)')],
              [T('Research', 'Research', 'Research', 'Research'), T('`C22`, `W11`, `L1`', '`C22`, `W11`, `L1`', '`C22`, `W11`, `L1`', '`C22`, `W11`, `L1`'), T('Code evidence from the workspace, web evidence, research lane.', 'Bằng chứng từ code trong workspace, bằng chứng từ web và nhánh nghiên cứu.', '작업 영역의 코드 근거, 웹 근거, 조사 레인입니다.', 'หลักฐานจากโค้ดในพื้นที่ทำงาน หลักฐานจากเว็บ และเลนการค้นคว้า')],
              [T('Plan', 'Plan', 'Plan', 'Plan'), T('`P01`, `P01-T02`', '`P01`, `P01-T02`', '`P01`, `P01-T02`', '`P01`, `P01-T02`'), T('Plan phase (a group of tasks with one outcome) and a task in it.', 'Một giai đoạn trong kế hoạch (nhóm tác vụ cùng hướng đến một kết quả) và một tác vụ thuộc giai đoạn đó.', '계획의 한 단계(하나의 결과를 내는 작업 그룹)와 그 안의 작업입니다.', 'เฟสในแผน (กลุ่มงานที่ให้ผลลัพธ์เดียวกัน) และงานในเฟสนั้น')],
              [T('Plan', 'Plan', 'Plan', 'Plan'), T('`FR-003`, `NFR-002`, `PC-004`', '`FR-003`, `NFR-002`, `PC-004`', '`FR-003`, `NFR-002`, `PC-004`', '`FR-003`, `NFR-002`, `PC-004`'), T('Functional requirement, non-functional requirement, plan critique finding.', 'Yêu cầu chức năng, yêu cầu phi chức năng, phát hiện của critique kế hoạch.', '기능 요구 사항, 비기능 요구 사항, 계획 비평 결과입니다.', 'ข้อกำหนดด้านการทำงาน ข้อกำหนดที่ไม่ใช่ด้านการทำงาน และข้อค้นพบจากการวิจารณ์แผน')],
              [T('Implement', 'Implement', 'Implement', 'Implement'), T('`CH-007`, `DS-002`, `AL-001`', '`CH-007`, `DS-002`, `AL-001`', '`CH-007`, `DS-002`, `AL-001`', '`CH-007`, `DS-002`, `AL-001`'), T('Change, discovery made while implementing, plan alignment.', 'Thay đổi, phát hiện trong khi triển khai và mức độ phù hợp với kế hoạch.', '변경 사항, 구현 중 발견한 내용, 계획과의 일치 여부입니다.', 'การเปลี่ยนแปลง สิ่งที่พบระหว่างลงมือทำ และความสอดคล้องกับแผน')],
              [T('Review', 'Review', 'Review', 'Review'), T('`RV-005`, `RD-012`', '`RV-005`, `RD-012`', '`RV-005`, `RD-012`', '`RV-005`, `RD-012`'), T('Acceptance review finding and acceptance review decision.', 'Phát hiện và quyết định trong lần review nghiệm thu.', '인수 검토 결과와 인수 검토에서 내린 결정입니다.', 'ข้อค้นพบและการตัดสินใจจากการตรวจรับงาน')],
              [T('Review', 'Review', 'Review', 'Review'), T('`RF-002`, `FD-004`', '`RF-002`, `FD-004`', '`RF-002`, `FD-004`', '`RF-002`, `FD-004`'), T('Refinement finding (something to remove or simplify) and its decision.', 'Phát hiện ở bước Refine (điểm cần bỏ hoặc đơn giản hóa) và quyết định xử lý.', '개선 검토 결과(제거하거나 단순화할 부분)와 그에 대한 결정입니다.', 'ข้อค้นพบจากการปรับปรุง (สิ่งที่ควรนำออกหรือทำให้ง่ายขึ้น) และการตัดสินใจเกี่ยวกับข้อนั้น')],
              [T('Follow-up', 'Follow-up', 'Follow-up', 'Follow-up'), T('`FU-2`', '`FU-2`', '`FU-2`', '`FU-2`'), T('Work ranked for after this task, and why.', 'Việc được xếp hạng để làm sau tác vụ này, kèm lý do.', '이 작업 이후에 할 일의 우선순위와 그 이유입니다.', 'งานที่จัดลำดับไว้ให้ทำต่อจากงานนี้และเหตุผล')],
              [T('Anywhere', 'Mọi nơi', '모든 위치', 'ทุกตำแหน่ง'), T('`FB-003`', '`FB-003`', '`FB-003`', '`FB-003`'), T('Your item: an answer, comment, suggestion or request you added in the canvas.', 'Mục của bạn: câu trả lời, bình luận, đề xuất hoặc yêu cầu bạn thêm trong canvas.', '본인이 캔버스에 추가한 항목으로, 답변, 댓글, 제안 또는 요청입니다.', 'รายการของคุณ ได้แก่ คำตอบ ความคิดเห็น ข้อเสนอแนะ หรือคำขอที่คุณเพิ่มในแคนวาส')]
            ]
          },
          {
            type: 'text',
            text: T(
              'The same panel explains the phase status circles on the rail: **Optional** (not selected), **Scheduled**, **Running**, **Completed**, **Updating** (completed, then scheduled to run again with new information), **Disabled** and **Provided** (work supplied by you or another session). Hover an ID to preview it; click it to go there.',
              'Cùng bảng đó giải thích các vòng trạng thái giai đoạn trên thanh giai đoạn: **Optional** (chưa chọn), **Scheduled**, **Running**, **Completed**, **Updating** (đã xong, rồi được lên lịch chạy lại với thông tin mới), **Disabled** và **Provided** (phần việc do bạn hoặc phiên khác cung cấp). Rê chuột lên một ID để xem trước; bấm vào để đi tới đó.',
              '같은 패널에 단계 탐색 막대의 상태 원에 대한 설명도 있습니다. **Optional**(선택하지 않음), **Scheduled**, **Running**, **Completed**, **Updating**(완료 후 새 정보로 다시 실행하도록 예약됨), **Disabled**, **Provided**(본인이나 다른 세션이 제공한 작업)입니다. ID 위에 포인터를 올리면 미리 보기가 표시되고, 클릭하면 해당 위치로 이동합니다.',
              'แผงเดียวกันอธิบายวงกลมแสดงสถานะเฟสบนแถบนำทางด้วย ได้แก่ **Optional** (ไม่ได้เลือก), **Scheduled**, **Running**, **Completed**, **Updating** (เสร็จแล้วและตั้งเวลาให้รันอีกครั้งด้วยข้อมูลใหม่), **Disabled** และ **Provided** (งานที่คุณหรือเซสชันอื่นส่งมาให้) วางตัวชี้เหนือ ID เพื่อดูตัวอย่าง หรือคลิกเพื่อไปยังรายการนั้น'
            )
          },
          {
            type: 'expect',
            shot: 'm11-badges',
            alt: T(
              'Levels and kinds legend: Confidence High, Medium, Low; Priority High, Medium, Low; Type Risk, Open question, Further research; Isolation Fresh subagent, Fresh session, Inline; Execution New session, Coordinator, Always subagents, No subagents.',
              'Chú giải Levels and kinds: Confidence High, Medium, Low; Priority High, Medium, Low; Type Risk, Open question, Further research; Isolation Fresh subagent, Fresh session, Inline; Execution New session, Coordinator, Always subagents, No subagents.',
              '수준 및 종류 범례: 신뢰도(Confidence)는 High, Medium, Low, 우선순위(Priority)는 High, Medium, Low, 유형(Type)은 Risk, Open question, Further research, 격리 방식(Isolation)은 Fresh subagent, Fresh session, Inline, 실행 방식(Execution)은 New session, Coordinator, Always subagents, No subagents입니다.',
              'คำอธิบายระดับและประเภท: ความเชื่อมั่น (Confidence) มี High, Medium, Low; ลำดับความสำคัญ (Priority) มี High, Medium, Low; ประเภท (Type) มี Risk, Open question, Further research; การแยกบริบท (Isolation) มี Fresh subagent, Fresh session, Inline; การทำงาน (Execution) มี New session, Coordinator, Always subagents, No subagents'
            ),
            text: T(
              'The **Levels and kinds** part of the same panel. The badges stay in English in the canvas; the table below explains each one.',
              'Phần **Levels and kinds** của cùng bảng đó. Các badge trong canvas luôn là tiếng Anh; bảng bên dưới giải thích từng badge.',
              '같은 패널의 **Levels and kinds** 섹션입니다. 캔버스의 배지는 영어로 표시되며 아래 표에서 각 배지의 의미를 설명합니다.',
              'ส่วน **Levels and kinds** ในแผงเดียวกัน ป้ายในแคนวาสยังเป็นภาษาอังกฤษ ตารางด้านล่างอธิบายความหมายของแต่ละป้าย'
            )
          },
          {
            type: 'table',
            label: T('Badges in the RPI Workflow canvas', 'Các badge trong canvas RPI Workflow', 'RPI Workflow 캔버스의 배지', 'ป้ายในแคนวาส RPI Workflow'),
            head: [T('Kind', 'Loại', '종류', 'ประเภท'), T('Badges', 'Badge', '배지', 'ป้าย'), T('What it tells you', 'Ý nghĩa', '의미', 'สิ่งที่บอก')],
            rows: [
              [T('Confidence', 'Confidence (độ tin cậy)', '신뢰도', 'ระดับความเชื่อมั่น'), T('**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**'), T('How sure a finding is: three bars for high, two for medium, one for low.', 'Mức chắc chắn của một phát hiện: ba vạch là cao, hai vạch là trung bình, một vạch là thấp.', '결과에 대한 확신의 정도입니다. 막대 세 개는 높음, 두 개는 중간, 한 개는 낮음을 뜻합니다.', 'ระดับความมั่นใจในข้อค้นพบ สามขีดคือสูง สองขีดคือปานกลาง หนึ่งขีดคือต่ำ')],
              [T('Priority', 'Priority (mức ưu tiên)', '우선순위', 'ลำดับความสำคัญ'), T('**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**'), T('How urgent a risk or open question is. The arrows, not the bars, mark priority.', 'Mức khẩn cấp của một rủi ro hoặc câu hỏi mở. Mũi tên, không phải vạch, thể hiện mức ưu tiên.', '위험이나 미해결 질문이 얼마나 시급한지 나타냅니다. 우선순위는 막대가 아니라 화살표로 표시합니다.', 'บอกว่าความเสี่ยงหรือคำถามที่ยังไม่มีคำตอบเร่งด่วนแค่ไหน ลำดับความสำคัญใช้ลูกศร ไม่ใช่ขีด')],
              [T('Type', 'Type (kiểu)', '유형', 'ชนิด'), T('**Risk**, **Open question**, **Further research**', '**Risk**, **Open question**, **Further research**', '**Risk**, **Open question**, **Further research**', '**Risk**, **Open question**, **Further research**'), T('What a row under Risks and open questions is.', 'Một dòng trong mục Risks and open questions thuộc loại nào.', 'Risks and open questions 아래 각 행의 유형을 나타냅니다.', 'บอกว่าแต่ละแถวใน Risks and open questions เป็นรายการชนิดใด')],
              [T('Isolation', 'Isolation (mức tách biệt)', '격리 방식', 'การแยกบริบท'), T('**Fresh subagent**, **Fresh session**', '**Fresh subagent**, **Fresh session**', '**Fresh subagent**, **Fresh session**', '**Fresh subagent**, **Fresh session**'), T('Critique, Review or Refine ran in a fresh context, in a subagent or a new session, so it did not see the author\'s reasoning.', 'Critique, Review hoặc Refine chạy trong ngữ cảnh mới, bằng một subagent hoặc một phiên mới, nên không thấy lập luận của người viết.', 'Critique, Review 또는 Refine이 하위 에이전트나 새 세션의 새 컨텍스트에서 실행되어 작성자의 추론 과정을 보지 못했습니다.', 'Critique, Review หรือ Refine ทำงานในบริบทใหม่ผ่านเอเจนต์ย่อยหรือเซสชันใหม่ จึงไม่เห็นกระบวนการให้เหตุผลของผู้เขียน')],
              [T('Isolation', 'Isolation (mức tách biệt)', '격리 방식', 'การแยกบริบท'), T('**Inline**', '**Inline**', '**Inline**', '**Inline**'), T('The phase ran in the same conversation, with the author\'s context. Ask for a fresh context if you want an independent check.', 'Giai đoạn này chạy ngay trong cuộc trò chuyện hiện tại, dùng chung ngữ cảnh với người viết. Hãy yêu cầu ngữ cảnh mới nếu bạn muốn kiểm tra độc lập.', '같은 대화에서 작성자의 컨텍스트를 사용해 이 단계를 실행했습니다. 독립적인 검토를 원한다면 새 컨텍스트를 요청하세요.', 'เฟสนี้ทำงานในบทสนทนาเดิมโดยใช้บริบทของผู้เขียน หากต้องการให้ตรวจสอบอย่างเป็นอิสระ ให้ขอใช้บริบทใหม่')],
              [T('Execution', 'Execution (nơi chạy)', '실행 방식', 'วิธีทำงาน'), T('**New session**, **Coordinator**', '**New session**, **Coordinator**', '**New session**, **Coordinator**', '**New session**, **Coordinator**'), T('Where a phase runs: in a new session, or in the coordinating session.', 'Giai đoạn này chạy trong phiên mới hoặc ngay trong phiên điều phối (coordinator).', '새 세션과 조정 세션 중 어디에서 단계를 실행하는지 나타냅니다.', 'บอกว่าเฟสทำงานในเซสชันใหม่หรือเซสชันที่ทำหน้าที่ประสานงาน')],
              [T('Execution', 'Execution (nơi chạy)', '실행 방식', 'วิธีทำงาน'), T('**Always subagents**, **No subagents**', '**Always subagents**, **No subagents**', '**Always subagents**, **No subagents**', '**Always subagents**, **No subagents**'), T('Whether the phase hands work to subagents. **Auto subagents** (seen on the phase header) lets Copilot decide.', 'Cho biết trong giai đoạn này có giao việc cho subagent hay không. Với **Auto subagents** ở tiêu đề giai đoạn, Copilot sẽ tự quyết định.', '이 단계에서 하위 에이전트에 작업을 맡기는지 나타냅니다. 단계 머리글에 표시되는 **Auto subagents**를 사용하면 Copilot이 결정합니다.', 'บอกว่าเฟสนี้มอบงานให้เอเจนต์ย่อยหรือไม่ **Auto subagents** (ที่เห็นในส่วนหัวของเฟส) ให้ Copilot เป็นผู้ตัดสินใจ')]
            ]
          },
          {
            type: 'text',
            text: T(
              'Without a canvas there is nothing to press. Shortcuts only do what the buttons do, so you lose nothing by skipping this step.',
              'Nếu bạn không dùng canvas, hãy bỏ qua bước này. Các phím tắt chỉ thay thế thao tác bấm nút nên bạn sẽ không bỏ lỡ chức năng nào.',
              '캔버스를 사용하지 않는다면 이 단계를 건너뛰세요. 바로 가기 키는 버튼과 같은 기능을 하므로 놓치는 기능은 없습니다.',
              'หากไม่ได้ใช้แคนวาส ให้ข้ามขั้นตอนนี้ได้เลย แป้นลัดใช้แทนการกดปุ่มเท่านั้น คุณจึงไม่พลาดฟังก์ชันใด'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow', 'RPI Workflow 캔버스 가이드', 'คู่มือแคนวาส RPI Workflow'), url: HVE.refs.items.urlCanvas.value },
              { label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review', 'Code Review 캔버스 가이드', 'คู่มือแคนวาส Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value }
            ]
          },
          {
            type: 'check',
            id: 'canvases-shortcuts-keys',
            kind: 'verify',
            label: T(
              'I can name the keys that switch views, and I know where to open the Session Log shortcut list.',
              'Tôi có thể nêu các phím chuyển màn hình, và tôi biết mở danh sách phím tắt của Session Log ở đâu.',
              '보기를 전환하는 키를 말할 수 있고 Session Log의 바로 가기 키 목록을 어디에서 여는지 압니다.',
              'ฉันบอกได้ว่าแป้นใดใช้สลับมุมมอง และรู้ว่าจะเปิดรายการแป้นพิมพ์ลัดของ Session Log ได้ที่ไหน'
            )
          }
        ]
      },

      /* 5. Themes and layout ------------------------------------------------------------------ */
      {
        id: 'canvases-themes-and-layout',
        optional: true,
        title: T('Optional: change the theme and the layout', 'Tùy chọn: đổi giao diện và bố cục', '선택 사항: 테마와 레이아웃 변경하기', 'ไม่บังคับ: เปลี่ยนธีมและเค้าโครง'),
        summary: T(
          'Pick a theme, show more or less detail, and open or hide the side panels. Skip this step if you do not use a canvas.',
          'Chọn giao diện, xem nhiều hay ít chi tiết hơn, và mở hoặc ẩn các bảng bên. Bỏ qua bước này nếu bạn không dùng canvas.',
          '테마를 선택하고 세부 정보의 표시 수준을 조정한 다음 측면 패널을 열거나 숨겨 보세요. 캔버스를 사용하지 않는다면 이 단계를 건너뛰세요.',
          'เลือกธีม ปรับระดับรายละเอียดที่แสดง แล้วเปิดหรือซ่อนแผงด้านข้าง หากไม่ใช้แคนวาส ให้ข้ามขั้นตอนนี้'
        ),
        why: T(
          'A readable theme and a layout that fits your panel make long plans and logs easier to read.',
          'Chọn giao diện dễ nhìn và bố cục vừa với khung hiển thị để đọc kế hoạch và nhật ký dài dễ hơn.',
          '읽기 편한 테마와 패널에 맞는 레이아웃을 사용하면 긴 계획과 로그를 더 쉽게 읽을 수 있습니다.',
          'ธีมที่สบายตาและเค้าโครงที่พอดีกับแผงช่วยให้อ่านแผนและบันทึกยาว ๆ ได้ง่ายขึ้น'
        ),
        verification: {
          status: 'documented',
          note: T(
            'In the Copilot app, the RPI Workflow Appearance menu, View selector and header toggles, and the Session Log header toggles, were seen on screen. The Code Review theme menu and the drawers on a narrow panel follow the guides and were not tried. The CLI and VS Code clients were not run.',
            'Trong ứng dụng Copilot, menu Appearance, bộ chọn View và các nút bật tắt trên header của RPI Workflow, cùng các nút bật tắt trên header của Session Log, đã được xem trên màn hình. Menu giao diện của Code Review và các drawer trên bảng hẹp theo hướng dẫn và chưa được thử. Client CLI và VS Code chưa được chạy.',
            'Copilot 앱 화면에서 RPI Workflow의 Appearance 메뉴, View 선택기와 머리글 전환 버튼, Session Log의 머리글 전환 버튼을 확인했습니다. Code Review의 테마 메뉴와 좁은 패널에서 열리는 서랍식 패널은 가이드를 참고했으며 직접 사용해 보지는 않았습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            'ในแอป Copilot เห็นเมนู Appearance ตัวเลือก View และปุ่มสลับในส่วนหัวของ RPI Workflow รวมถึงปุ่มสลับในส่วนหัวของ Session Log แล้ว ข้อมูลเมนูธีมของ Code Review และแผงแบบลิ้นชักเมื่อพื้นที่แคบอ้างอิงจากคู่มือ ยังไม่ได้ลองใช้ และไม่ได้เรียกใช้ไคลเอนต์ CLI และ VS Code'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: T('Theme and layout by canvas', 'Giao diện và bố cục theo canvas', '캔버스별 테마와 레이아웃', 'ธีมและเค้าโครงของแต่ละแคนวาส'),
            head: [T('Canvas', 'Canvas', '캔버스', 'แคนวาส'), T('Theme', 'Giao diện', '테마', 'ธีม'), T('Layout', 'Bố cục', '레이아웃', 'เค้าโครง')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow', 'RPI Workflow', 'RPI Workflow'),
                T(
                  'Open **Appearance & settings**: **System**, **Light**, **Dark** and **More contrast**.',
                  'Mở **Appearance & settings**: **System**, **Light**, **Dark** và **More contrast**.',
                  '**Appearance & settings**를 열면 **System**, **Light**, **Dark**, **More contrast**가 있습니다.',
                  'เปิด **Appearance & settings** เพื่อเลือก **System**, **Light**, **Dark** หรือ **More contrast**'
                ),
                T(
                  'The **View** selector switches between **Focused** and **Full detail**, which expands supporting rows and removes nothing. Header toggles show or hide the navigator and the steering panel, and **Source file** shows the artifact path.',
                  'Dùng **View** để chuyển giữa **Focused** và **Full detail**. Chế độ thứ hai mở rộng các dòng thông tin bổ sung mà không ẩn nội dung nào. Các nút ở đầu màn hình cho phép ẩn hoặc hiện bảng điều hướng và bảng điều khiển. **Source file** cho biết đường dẫn đến tệp tài liệu.',
                  '**View**에서 **Focused**와 **Full detail** 중 하나를 선택하세요. 전체 세부 정보를 표시하면 기존 내용은 그대로 두고 보충 설명 행도 펼쳐 보여 줍니다. 상단 버튼으로 탐색 패널과 조정 패널을 표시하거나 숨길 수 있습니다. **Source file**에서 산출물의 경로를 확인할 수 있습니다.',
                  'ใช้ **View** เพื่อสลับระหว่าง **Focused** กับ **Full detail** โดยตัวเลือกหลังจะแสดงแถวข้อมูลเสริมทั้งหมดโดยไม่ตัดเนื้อหาเดิมออก ปุ่มในส่วนหัวใช้แสดงหรือซ่อนแผงนำทางและแผงควบคุม ส่วน **Source file** แสดงพาธของไฟล์ผลงาน'
                )
              ],
              [
                T('Code Review', 'Code Review', 'Code Review', 'Code Review'),
                T(
                  'The **Appearance** menu offers **System**, **Light**, **Dark** and **More contrast**. It lasts while the canvas extension runs, so re-select your theme if the host restarts it.',
                  'Menu **Appearance** có **System**, **Light**, **Dark** và **More contrast**. Nó có hiệu lực khi canvas extension còn chạy, nên hãy chọn lại giao diện nếu client khởi động lại nó.',
                  '**Appearance** 메뉴에서 **System**, **Light**, **Dark**, **More contrast**를 선택할 수 있습니다. 테마는 캔버스 확장이 실행되는 동안만 유지되므로 호스트가 확장을 다시 시작하면 테마를 다시 선택하세요.',
                  'เมนู **Appearance** มี **System**, **Light**, **Dark** และ **More contrast** ธีมจะมีผลตราบเท่าที่ส่วนขยายแคนวาสทำงานอยู่ หากโฮสต์เริ่มส่วนขยายใหม่ ให้เลือกธีมอีกครั้ง'
                ),
                T(
                  'A left navigator and a right steering panel (Needs you, Your feedback, Add input). On a narrow window both side panels open as drawers.',
                  'Một navigator bên trái và một steering panel bên phải (Needs you, Your feedback, Add input). Trên cửa sổ hẹp, cả hai bảng bên mở dưới dạng drawer.',
                  '왼쪽에는 탐색기, 오른쪽에는 방향 조정 패널(Needs you, Your feedback, Add input)이 있습니다. 창이 좁으면 양쪽 패널이 서랍식으로 열립니다.',
                  'ด้านซ้ายเป็นตัวนำทาง ด้านขวาเป็นแผงกำหนดทิศทาง (Needs you, Your feedback, Add input) หากหน้าต่างแคบ แผงทั้งสองด้านจะเปิดแบบลิ้นชัก'
                )
              ],
              [
                T('Session Log', 'Session Log', 'Session Log', 'Session Log'),
                T(
                  'The guide lists no theme control.',
                  'Hướng dẫn không liệt kê điều khiển giao diện nào.',
                  '가이드에는 테마 조정 기능이 나와 있지 않습니다.',
                  'คู่มือไม่ได้ระบุตัวควบคุมธีมไว้'
                ),
                T(
                  'Header toggles hide and show the sidebar and the inspector. In narrower canvases the panels open as drawers, and a width button steps through narrow, default, wide and widest.',
                  'Các nút trên header ẩn và hiện sidebar và inspector. Trong canvas hẹp hơn, các bảng mở dưới dạng drawer, và nút độ rộng lần lượt chuyển qua narrow, default, wide và widest.',
                  '머리글의 전환 버튼으로 사이드바와 검사기를 숨기거나 표시합니다. 캔버스가 좁으면 패널이 서랍식으로 열리며 너비 버튼으로 좁게, 기본, 넓게, 가장 넓게를 차례로 선택할 수 있습니다.',
                  'ปุ่มสลับในส่วนหัวใช้ซ่อนและแสดงแถบด้านข้างกับแผงตรวจสอบ เมื่อแคนวาสแคบลง แผงจะเปิดแบบลิ้นชัก และปุ่มปรับความกว้างจะสลับไปตามลำดับจากแคบ ค่าเริ่มต้น กว้าง ไปจนถึงกว้างที่สุด'
                )
              ]
            ]
          },
          {
            type: 'text',
            text: T(
              'In the RPI Workflow canvas, reloading restores the **Focused** view. Without a canvas, nothing here applies: your chat keeps the theme of your client.',
              'Khi tải lại trang, canvas RPI Workflow trở về chế độ **Focused**. Nếu không dùng canvas, bạn không cần thay đổi gì ở đây. Khung chat vẫn dùng giao diện của client.',
              'RPI Workflow 캔버스를 다시 로드하면 **Focused** 보기로 돌아갑니다. 캔버스를 사용하지 않으면 이 설정은 적용되지 않으며 채팅에는 클라이언트의 테마가 유지됩니다.',
              'เมื่อโหลดแคนวาส RPI Workflow ซ้ำ ระบบจะกลับไปที่มุมมอง **Focused** หากไม่ใช้แคนวาส การตั้งค่าเหล่านี้จะไม่มีผล แชตยังคงใช้ธีมของไคลเอนต์'
            )
          },
          {
            type: 'check',
            id: 'canvases-themes-and-layout-found',
            kind: 'verify',
            label: T(
              'I know where to change the theme and how to show more detail in the RPI Workflow canvas.',
              'Tôi biết đổi giao diện ở đâu và cách xem nhiều chi tiết hơn trong canvas RPI Workflow.',
              'RPI Workflow 캔버스에서 테마를 바꾸는 위치와 세부 정보를 더 표시하는 방법을 압니다.',
              'ฉันรู้ว่าจะเปลี่ยนธีมได้ที่ไหนและจะแสดงรายละเอียดเพิ่มเติมในแคนวาส RPI Workflow ได้อย่างไร'
            )
          }
        ]
      },

      /* 6. What each canvas never does -------------------------------------------------------- */
      {
        id: 'canvases-never-does',
        optional: true,
        title: T('Optional: what each canvas never does', 'Tùy chọn: những việc từng canvas không bao giờ làm', '선택 사항: 각 캔버스가 절대 하지 않는 작업', 'ไม่บังคับ: สิ่งที่แคนวาสแต่ละแบบจะไม่ทำ'),
        summary: T(
          'Three canvases, three separate lists. Read each one on its own.',
          'Xem riêng danh sách giới hạn của từng canvas trong ba canvas.',
          '캔버스가 세 개이고 목록도 세 개입니다. 목록을 각각 따로 읽으세요.',
          'แคนวาสสามแบบมีรายการแยกกันสามชุด ให้อ่านทีละชุด'
        ),
        why: T(
          'Each canvas has its own limits. Reading the lists separately stops you expecting one canvas to keep a promise that only another one makes.',
          'Mỗi canvas có giới hạn riêng. Hãy đọc từng danh sách để tránh áp dụng nhầm cam kết của canvas này cho canvas khác.',
          '캔버스마다 제약이 다릅니다. 한 캔버스의 보장 사항이 다른 캔버스에도 적용된다고 오해하지 않도록 목록을 따로 읽어 보세요.',
          'ข้อจำกัดของแต่ละแคนวาสไม่เหมือนกัน ให้อ่านแยกกัน เพราะสิ่งที่แคนวาสหนึ่งรับรองไว้อาจไม่ครอบคลุมแคนวาสอื่น'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Each list is taken from that canvas\'s own guide. The Session Log docs list none, so this step makes no claim for it. Nothing here was tested by trying to make a canvas do these things.',
            'Mỗi danh sách dựa trên hướng dẫn của chính canvas đó. Tài liệu Session Log không có danh sách này, nên ở đây không đưa ra cam kết nào về Session Log. Chưa thử yêu cầu canvas thực hiện các thao tác được liệt kê để kiểm chứng những giới hạn này.',
            '각 목록은 해당 캔버스의 가이드를 따릅니다. Session Log 문서에는 이런 목록이 없어 여기서도 별도의 보장 사항을 제시하지 않습니다. 나열된 작업을 캔버스에 직접 요청해 검증하지는 않았습니다.',
            'รายการเหล่านี้อ้างอิงจากคู่มือของแต่ละแคนวาส คู่มือ Session Log ไม่ได้ระบุรายการเช่นนี้ จึงไม่มีข้อรับรองสำหรับ Session Log ในขั้นตอนนี้ ยังไม่ได้ทดสอบข้อจำกัดเหล่านี้ด้วยการสั่งให้แคนวาสทำงานตามรายการ'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          { type: 'text', text: T('**RPI Workflow** never does the following.', '**RPI Workflow** không bao giờ làm những việc sau.', '**RPI Workflow**는 다음 작업을 절대 하지 않습니다.', '**RPI Workflow** จะไม่ทำสิ่งต่อไปนี้') },
          { type: 'list', items: C['rpi-workflow'].neverDoes },
          { type: 'text', text: T('**Code Review** never does the following.', '**Code Review** không bao giờ làm những việc sau.', '**Code Review**는 다음 작업을 절대 하지 않습니다.', '**Code Review** จะไม่ทำสิ่งต่อไปนี้') },
          { type: 'list', items: C['code-review'].neverDoes },
          {
            type: 'text',
            text: T(
              'Before any draft is staged or posted, `{{skill:code-review}}` shows you the exact payload, checks the pull request state again and asks for your confirmation.',
              'Trước khi đưa bất kỳ bản nháp nào vào vùng staging hoặc đăng lên, `{{skill:code-review}}` sẽ cho bạn xem chính xác nội dung, kiểm tra lại trạng thái pull request và yêu cầu bạn xác nhận.',
              '`{{skill:code-review}}`는 초안을 게시 대기 상태로 두거나 게시하기 전에 전송할 내용을 그대로 보여 주고 pull request 상태를 다시 확인한 후 사용자에게 확인을 요청합니다.',
              'ก่อนเตรียมร่างไว้รอโพสต์หรือโพสต์ร่างใด ๆ `{{skill:code-review}}` จะแสดงข้อมูลที่จะส่งให้คุณเห็นตามจริง ตรวจสถานะ pull request อีกครั้ง และขอให้คุณยืนยัน'
            )
          },
          { type: 'text', text: T('**Session Log** has no list of its own.', '**Session Log** không có danh sách riêng.', '**Session Log**에는 별도의 목록이 없습니다.', '**Session Log** ไม่มีรายการเฉพาะของตนเอง') },
          {
            type: 'text',
            text: T('The docs list none. ' + notCovered.en, 'Tài liệu không liệt kê điều nào. ' + notCovered.vi, '문서에 나와 있는 항목이 없습니다. ' + notCovered.ko, 'เอกสารไม่ได้ระบุไว้ ' + notCovered.th)
          },
          {
            type: 'text',
            text: T(
              'Without a canvas there is nothing to promise. The rules of the skills still apply, so read every approval prompt before you accept it.',
              'Nếu không dùng canvas, các cam kết trên không áp dụng. Bạn vẫn cần tuân thủ quy tắc của từng skill, nên hãy đọc kỹ mọi yêu cầu cấp quyền trước khi đồng ý.',
              '캔버스를 사용하지 않으면 위 보장 사항은 적용되지 않습니다. 스킬의 규칙은 그대로 적용되므로 승인 요청을 하나씩 읽어 본 뒤 수락하세요.',
              'หากไม่ได้ใช้แคนวาส ข้อรับรองข้างต้นจะไม่เกี่ยวข้องกับคุณ แต่กฎของสกิลยังคงมีผล โปรดอ่านคำขออนุมัติแต่ละรายการก่อนยอมรับ'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow', 'RPI Workflow 캔버스 가이드', 'คู่มือแคนวาส RPI Workflow'), url: HVE.refs.items.urlCanvas.value },
              { label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review', 'Code Review 캔버스 가이드', 'คู่มือแคนวาส Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value },
              { label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log', 'Session Log 캔버스 가이드', 'คู่มือแคนวาส Session Log'), url: HVE.refs.items.urlCanvasSessionLog.value }
            ]
          },
          {
            type: 'check',
            id: 'canvases-never-does-lists',
            kind: 'verify',
            label: T(
              'I can say what the RPI Workflow and Code Review canvases never do, and that the Session Log docs list none.',
              'Tôi nêu được những việc canvas RPI Workflow và Code Review không bao giờ làm và biết rằng tài liệu Session Log không có danh sách tương tự.',
              'RPI Workflow와 Code Review 캔버스가 절대 하지 않는 작업을 설명할 수 있고 Session Log 문서에는 그런 목록이 없다는 점을 압니다.',
              'ฉันบอกได้ว่าแคนวาส RPI Workflow และ Code Review จะไม่ทำอะไรบ้าง และรู้ว่าเอกสารของ Session Log ไม่มีรายการนี้'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
