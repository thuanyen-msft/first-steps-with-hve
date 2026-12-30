/* M11: an optional field guide to the three HVE canvases. Enablement and the sample session live once, in M8. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var C = HVE.refs.canvases;
  var notCovered = C['session-log'].neverDoesNote;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'canvases',
    group: 'hero',
    optional: true,
    title: T('Canvas field guide', 'Hướng dẫn nhanh về canvas'),
    summary: T(
      'A short, optional tour of the three HVE canvases: RPI Workflow, Code Review and Session Log. Every lab step already works in plain chat, so skip anything you cannot open.',
      'Một chuyến tham quan ngắn, tùy chọn, ba canvas của HVE: RPI Workflow, Code Review và Session Log. Mọi bước của bài lab đều chạy được trong chat thông thường, nên hãy bỏ qua bất cứ thứ gì bạn không mở được.'
    ),
    goal: T(
      'Optional: learn what each of the three HVE canvases shows and never does. Skip anything your client cannot open.',
      'Tùy chọn: tìm hiểu mỗi canvas trong ba canvas của HVE hiển thị gì và không bao giờ làm gì. Bỏ qua thứ client của bạn không mở được.'
    ),
    produces: [
      T('A mental map of the three canvases', 'Một bản đồ trong đầu về ba canvas'),
      T('Notes on what each canvas never does', 'Ghi chú về việc mỗi canvas không bao giờ làm')
    ],
    needs: [
      T('Optional: a client with canvases turned on', 'Tùy chọn: client đã bật canvas'),
      T('Modules 8 and 9 give the best material', 'Module 8 và 9 cho nhiều tư liệu nhất')
    ],
    done: [
      T('You can name the three canvases and how each one opens', 'Bạn gọi được tên ba canvas và cách mỗi canvas mở'),
      T('You know where plain chat replaces each canvas', 'Bạn biết chat thông thường thay thế từng canvas ở đâu')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        T(
          'Canvases are an optional preview. Every required step in the lab works in plain chat, so nobody is blocked when a client cannot open one.',
          'Canvas là tính năng preview tùy chọn. Mọi bước bắt buộc của bài lab đều chạy được trong chat thông thường, nên không ai bị chặn khi client không mở được canvas.'
        ),
        T(
          'The three canvases open in three ways: `{{skill:rpi}} phase=full` opens RPI Workflow, `{{skill:code-review}}` opens Code Review, and you ask Copilot to open Session Log.',
          'Ba canvas mở theo ba cách: `{{skill:rpi}} phase=full` mở RPI Workflow, `{{skill:code-review}}` mở Code Review, còn Session Log thì bạn nhờ Copilot mở.'
        ),
        T(
          'Each canvas has its own list of what it never does. Read the lists one at a time. The Session Log docs list none.',
          'Mỗi canvas có danh sách riêng về những việc nó không bao giờ làm. Hãy đọc từng danh sách một. Tài liệu của Session Log không liệt kê điều nào.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room which canvas they would open first on their own work, and why.',
          'Điểm kiểm tra: hỏi cả lớp sẽ mở canvas nào trước trên công việc của chính mình, và vì sao.'
        ),
        T(
          'Checkpoint: ask one person what the Code Review canvas never does, and whether **Reviewed** means a person approved the change.',
          'Điểm kiểm tra: mời một bạn nói canvas Code Review không bao giờ làm gì, và **Reviewed** có nghĩa là đã có người duyệt thay đổi hay không.'
        ),
        T(
          'Checkpoint: ask where to find the shortcut list of the Session Log canvas.',
          'Điểm kiểm tra: hỏi nơi tìm danh sách phím tắt của canvas Session Log.'
        )
      ]
    },
    steps: [
      /* 1. RPI Workflow ----------------------------------------------------------------------- */
      {
        id: 'canvases-rpi-tour',
        optional: true,
        title: T('Optional: tour the RPI Workflow canvas', 'Tùy chọn: xem nhanh canvas RPI Workflow'),
        summary: T(
          'Learn the four regions of the canvas and what each of its five views shows. Skip this step to stay in plain chat.',
          'Làm quen với bốn vùng của canvas và xem mỗi màn hình trong năm màn hình của nó hiển thị gì. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'Knowing where things live helps you read a plan, answer a decision and send input without hunting through the chat.',
          'Biết mỗi thứ nằm ở đâu giúp bạn đọc kế hoạch, trả lời quyết định và gửi ý kiến mà không phải lục lại khung chat.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The four regions and all five views were seen on screen in the Copilot app, using the sample session. The CLI and VS Code clients were not run.',
            'Bốn vùng và cả năm màn hình đã được xem trên màn hình trong ứng dụng Copilot, dùng phiên mẫu. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Turn the canvas on as shown in [Turn on the canvas](#full-canvas-enable). That step also explains the sample session. Then ask Copilot to open the RPI Workflow canvas and choose **Show the sample session**. The sample is made up: it is not your own run. Whether the canvas follows a single phase that you start by hand is not stated in the docs, so read those files in your editor.',
              'Hãy bật canvas như trong [Bật canvas](#full-canvas-enable). Bước đó cũng giải thích về phiên mẫu. Sau đó nhờ Copilot mở canvas RPI Workflow và chọn **Show the sample session**. Phiên mẫu là giả lập, không phải lượt chạy của bạn. Tài liệu không nói canvas có theo dõi một phase riêng lẻ mà bạn tự chạy hay không, nên hãy đọc các tệp đó trong editor của bạn.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            sample: true,
            source: 'urlCanvas',
            view: T('Any phase', 'Mọi phase'),
            role: T(
              'A quick map of the page, so you know where to look first. The illustration shows the four core phases; Research and optional-phase controls are not pictured.',
              'Một tấm bản đồ nhanh của trang, để bạn biết nên nhìn vào đâu trước. Hình minh họa bốn phase cốt lõi; không có Research và các điều khiển phase tùy chọn.'
            ),
            scene: 'canvas-anatomy',
            parts: HVE.legends['canvas-anatomy'],
            doIt: [
              T('Choose **Show the sample session** and find the four numbered regions.', 'Chọn **Show the sample session** và tìm bốn vùng được đánh số.'),
              T('Press `b` and `s` to hide and show the Outline and the Steer panel.', 'Nhấn `b` và `s` để ẩn và hiện Outline và Steer panel.')
            ],
            fallback: T(
              'Skip the canvas. Open the plan file in your editor, or ask Copilot in chat to summarize the plan, its open decisions and its tasks.',
              'Bỏ qua canvas. Mở tệp kế hoạch trong editor, hoặc nhờ Copilot trong chat tóm tắt kế hoạch, các quyết định còn mở và các tác vụ.'
            )
          },
          {
            type: 'table',
            label: T('The five views', 'Năm màn hình'),
            head: [T('Key', 'Phím'), T('View', 'Màn hình'), T('What it shows', 'Nó hiển thị gì')],
            rows: [
              [
                T('`1`', '`1`'),
                T('Plan', 'Plan'),
                T(
                  'A summary with a readiness status, decision cards, Phases and tasks, and the Change map.',
                  'Phần tóm tắt kèm trạng thái sẵn sàng, các thẻ quyết định, Phases and tasks và Change map.'
                )
              ],
              [
                T('`2`', '`2`'),
                T('Implement', 'Implement'),
                T(
                  'The Task board (Backlog, In progress, Done), the task filters, the Changes of each task and the Change map status.',
                  'Task board (Backlog, In progress, Done), các bộ lọc tác vụ, phần Changes của từng tác vụ và trạng thái trên Change map.'
                )
              ],
              [
                T('`3`', '`3`'),
                T('Review', 'Review'),
                T(
                  'An acceptance assessment, Findings by severity with Expected and Observed, and an Agent decided card with **Question this decision**.',
                  'Phần đánh giá nghiệm thu, Findings theo mức độ nghiêm trọng với Expected và Observed, và thẻ Agent decided kèm **Question this decision**.'
                )
              ],
              [
                T('`4`', '`4`'),
                T('Follow-up', 'Follow-up'),
                T(
                  'Ranked follow-ups (Required or Optional) with **Select as next loop** and **Skip**, and the Loops in this session.',
                  'Các follow-up được xếp hạng (Required hoặc Optional) kèm **Select as next loop** và **Skip**, và phần Loops in this session.'
                )
              ],
              [
                T('`5`', '`5`'),
                T('Research (optional)', 'Research (tùy chọn)'),
                T(
                  'A Research completed banner, a summary, Findings with evidence chips, and **Request more research**.',
                  'Banner Research completed, phần tóm tắt, Findings kèm chip bằng chứng và **Request more research**.'
                )
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            sample: true,
            source: 'urlCanvas',
            view: T('Research (optional)', 'Research (tùy chọn)'),
            role: T(
              'The view you reach last, only when Research ran. It shows what the agent found out and what is still being looked up.',
              'Màn hình bạn đến sau cùng, chỉ khi Research đã chạy. Nó cho thấy agent đã tìm hiểu được gì và điều gì còn đang được tra cứu.'
            ),
            scene: 'canvas-research',
            parts: HVE.legends['canvas-research'],
            doIt: [
              T('Ask Copilot to show the sample session at the Research stage, or press `5`.', 'Nhờ Copilot hiển thị phiên mẫu ở giai đoạn Research, hoặc nhấn `5`.'),
              T('Open one finding and read its evidence chips and its confidence.', 'Mở một finding và đọc các chip bằng chứng cùng độ tin cậy của nó.')
            ],
            fallback: T(
              'Skip the canvas. Open the research file in your editor, or ask Copilot in chat to list each finding with its evidence and confidence.',
              'Bỏ qua canvas. Mở tệp research trong editor, hoặc nhờ Copilot trong chat liệt kê từng finding cùng bằng chứng và độ tin cậy.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow'), url: HVE.refs.items.urlCanvas.value }]
          },
          {
            type: 'check',
            id: 'canvases-rpi-tour-views',
            kind: 'verify',
            label: T(
              'I can name the five views of the RPI Workflow canvas and the key that opens each one.',
              'Tôi có thể nêu tên năm màn hình của canvas RPI Workflow và phím mở từng màn hình.'
            )
          },
          {
            type: 'check',
            id: 'canvases-rpi-tour-sample',
            kind: 'verify',
            label: T(
              'I know the sample session is made up and is not my own run.',
              'Tôi biết phiên mẫu là giả lập và không phải lượt chạy của chính tôi.'
            )
          }
        ]
      },

      /* 2. Code Review ------------------------------------------------------------------------ */
      {
        id: 'canvases-code-review-tour',
        optional: true,
        title: T('Optional: tour the Code Review canvas', 'Tùy chọn: xem nhanh canvas Code Review'),
        summary: T(
          'See what the three stages show, how to read the coverage board, and how a finding points to its evidence. Skip this step to stay in plain chat.',
          'Xem ba giai đoạn hiển thị gì, cách đọc coverage board và cách một finding chỉ tới bằng chứng của nó. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'The canvas puts coverage and evidence side by side, so you can see what was reviewed before you trust a finding.',
          'Canvas đặt độ bao phủ và bằng chứng cạnh nhau, để bạn thấy những gì đã được review trước khi tin một finding.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The stage rail, the coverage board and the finding groups were seen on screen on an existing review in the Copilot app. The per-finding actions (Explain, Investigate, Dispute, Draft a comment) are documented but were not seen on screen. The CLI and VS Code clients were not run.',
            'Thanh giai đoạn, coverage board và các nhóm finding đã được xem trên màn hình ở một lượt review có sẵn trong ứng dụng Copilot. Các hành động trên từng finding (Explain, Investigate, Dispute, Draft a comment) có trong tài liệu nhưng chưa được thấy trên màn hình. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'This canvas shows one review, so run one first, as in [Review Contoso Workshop Assistant with code-review](#skills-code-review). When your client offers canvases, `{{skill:code-review}}` opens the canvas on the active review. To return to an earlier review, ask `{{skill:code-review}}` to reopen it from that review\'s `review-state.json`. Without canvases the review runs in chat with the same evidence. Turning canvases on is covered in [Turn on the canvas](#full-canvas-enable).',
              'Canvas này hiển thị một lượt review, nên hãy chạy một lượt trước, như trong [Review Contoso Workshop Assistant bằng code-review](#skills-code-review). Khi client có canvas, `{{skill:code-review}}` mở canvas trên lượt review đang hoạt động. Để quay lại một lượt review trước, hãy nhờ `{{skill:code-review}}` mở lại từ `review-state.json` của lượt đó. Không có canvas thì review chạy trong chat với cùng bằng chứng. Cách bật canvas nằm ở [Bật canvas](#full-canvas-enable).'
            )
          },
          {
            type: 'table',
            label: T('The three stages', 'Ba giai đoạn'),
            head: [T('Stage', 'Giai đoạn'), T('Key', 'Phím'), T('What it shows', 'Nó hiển thị gì')],
            rows: [
              [
                T('Capture', 'Capture'),
                T('`1`', '`1`'),
                T(
                  'What was captured once, read-only: the target, base and head, the changed files, hunks and lines, the scope and the evidence limits.',
                  'Những gì được ghi lại một lần, chỉ đọc: đối tượng review, base và head, các tệp, hunk và dòng đã đổi, phạm vi và giới hạn bằng chứng.'
                )
              ],
              [
                T('Review', 'Review'),
                T('`2`', '`2`'),
                T(
                  'The Coverage board, the Review flow, Why these changes, the Change map, the Findings and the pull request discussion.',
                  'Coverage board, Review flow, Why these changes, Change map, các Findings và phần thảo luận của pull request.'
                )
              ],
              [
                T('Outcome', 'Outcome'),
                T('`3`', '`3`'),
                T(
                  'The recommendation (`approve`, `approve_with_comments` or `request_changes`), shown only for a completed review. It never replaces human sign-off.',
                  'Đề xuất (`approve`, `approve_with_comments` hoặc `request_changes`), chỉ hiển thị khi lượt review đã hoàn tất. Nó không bao giờ thay thế sự duyệt của con người.'
                )
              ]
            ]
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Stage rail and Coverage board', 'Stage rail và Coverage board'),
            role: T(
              'Read this first. It tells you how much of the change has been reviewed and what still needs you.',
              'Hãy đọc phần này trước. Nó cho bạn biết bao nhiêu thay đổi đã được review và điều gì còn cần đến bạn.'
            ),
            scene: 'codereview-stages',
            parts: HVE.legends['codereview-stages'],
            doIt: [
              T('Press `1`, `2` and `3` to move between the stages.', 'Nhấn `1`, `2` và `3` để chuyển giữa các giai đoạn.'),
              T('Select a lane title on the Coverage board to list the areas in it.', 'Chọn tiêu đề một làn trên Coverage board để liệt kê các khu vực trong làn đó.')
            ],
            fallback: T(
              'Skip the canvas. Ask `{{skill:code-review}}` in chat for the areas it reviewed, which reviewers covered them and the coverage limits, or open `review.md` in the review folder.',
              'Bỏ qua canvas. Hỏi `{{skill:code-review}}` trong chat về các khu vực đã review, reviewer nào đã bao phủ chúng và các giới hạn phạm vi, hoặc mở `review.md` trong thư mục review.'
            )
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Review: Findings', 'Review: Findings'),
            role: T(
              'Each finding is a claim with evidence. This is where you check the claim yourself.',
              'Mỗi finding là một nhận định kèm bằng chứng. Đây là nơi bạn tự kiểm tra nhận định đó.'
            ),
            scene: 'codereview-findings',
            parts: HVE.legends['codereview-findings'],
            doIt: [
              T('Expand one finding and follow an evidence chip to its diff line.', 'Mở một finding và đi theo một chip bằng chứng tới dòng diff của nó.'),
              T('Mark a finding **Seen** or bookmark it. Both stay private to you.', 'Đánh dấu một finding là **Seen** hoặc bookmark nó. Cả hai chỉ riêng bạn thấy.')
            ],
            fallback: T(
              'Skip the canvas. Ask `{{skill:code-review}}` in chat to show one finding with its evidence (file, line and reason) and to say what it did not check.',
              'Bỏ qua canvas. Hỏi `{{skill:code-review}}` trong chat để hiển thị một finding cùng bằng chứng (tệp, dòng và lý do) và nói điều gì nó chưa kiểm tra.'
            )
          },
          {
            type: 'text',
            text: T(
              'What this canvas never does is listed in [What each canvas never does](#canvases-never-does).',
              'Những việc canvas này không bao giờ làm được liệt kê ở [Mỗi canvas không bao giờ làm gì](#canvases-never-does).'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value }]
          },
          {
            type: 'check',
            id: 'canvases-code-review-tour-stages',
            kind: 'verify',
            label: T(
              'I can name the three stages and say what **Reviewed** does and does not mean.',
              'Tôi có thể nêu tên ba giai đoạn và nói **Reviewed** có nghĩa gì và không có nghĩa gì.'
            )
          }
        ]
      },

      /* 3. Session Log ------------------------------------------------------------------------ */
      {
        id: 'canvases-session-log-tour',
        optional: true,
        title: T('Optional: tour the Session Log canvas', 'Tùy chọn: xem nhanh canvas Session Log'),
        summary: T(
          'Read how Copilot used a session: its prompts, tool calls, subagents and context use. Skip this step to stay in plain chat.',
          'Đọc cách Copilot đã dùng một phiên: các prompt, lệnh gọi tool, subagent và mức dùng context. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'The log shows what Copilot was given and what it did, which helps when a result surprises you.',
          'Nhật ký cho thấy Copilot đã được cung cấp gì và đã làm gì, điều này giúp ích khi một kết quả làm bạn bất ngờ.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Seen on screen on the current session in the Copilot app: the header, the Sessions, Outline and Details tabs, the transcript with tool call cards, and the Activity and Context tabs. What the Context tab lists follows the guide. The CLI and VS Code clients were not run.',
            'Đã xem trên màn hình ở phiên hiện tại trong ứng dụng Copilot: header, các tab Sessions, Outline và Details, transcript với các thẻ tool call, và các tab Activity và Context. Nội dung tab Context theo hướng dẫn. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvasSessionLog',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Ask Copilot to open the Session Log canvas, or choose it from your client\'s canvas list. It opens on the current session and refreshes while it is visible. Only sessions stored on this computer appear: remote sessions, cloud agent sessions and VS Code sessions outside the Copilot harness do not. Turning canvases on is covered in [Turn on the canvas](#full-canvas-enable).',
              'Hãy nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nó mở ở phiên hiện tại và tự làm mới khi đang hiển thị. Chỉ các phiên được lưu trên máy này mới xuất hiện: phiên từ xa, phiên cloud agent và phiên VS Code ngoài harness Copilot thì không. Cách bật canvas nằm ở [Bật canvas](#full-canvas-enable).'
            )
          },
          {
            type: 'canvas',
            canvas: 'session-log',
            source: 'urlCanvasSessionLog',
            view: T('Sessions, transcript, Activity and Context', 'Sessions, transcript, Activity và Context'),
            role: T(
              'A live, readable log of the session, beside the chat.',
              'Một nhật ký trực tiếp, dễ đọc của phiên, nằm cạnh khung chat.'
            ),
            scene: 'session-log',
            parts: HVE.legends['session-log'],
            doIt: [
              T('Open the **Outline** tab and select one of your prompts.', 'Mở tab **Outline** và chọn một prompt của bạn.'),
              T('Expand a tool call card and read its **Arguments** and **Output**.', 'Mở rộng một thẻ tool call và đọc **Arguments** và **Output** của nó.'),
              T('Open the **Context** tab and find the skills Copilot was given.', 'Mở tab **Context** và tìm các skill mà Copilot được cung cấp.')
            ],
            fallback: T(
              'Skip the canvas. Ask Copilot in chat which tools it called and which skills it used in this session. The answer is Copilot\'s own summary, not the recorded log.',
              'Bỏ qua canvas. Hỏi Copilot trong chat nó đã gọi những tool nào và dùng những skill nào trong phiên này. Câu trả lời là bản tóm tắt của chính Copilot, không phải nhật ký đã ghi.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log'), url: HVE.refs.items.urlCanvasSessionLog.value }]
          },
          {
            type: 'check',
            id: 'canvases-session-log-tour-tabs',
            kind: 'verify',
            label: T(
              'I can name the sidebar tabs and the two inspector tabs, and say what the **Live** chip does.',
              'Tôi có thể nêu tên các tab của sidebar và hai tab của inspector, và nói chip **Live** làm gì.'
            )
          }
        ]
      },

      /* 4. Keyboard shortcuts ----------------------------------------------------------------- */
      {
        id: 'canvases-shortcuts',
        optional: true,
        title: T('Optional: learn the keyboard shortcuts', 'Tùy chọn: học các phím tắt'),
        summary: T(
          'A short table of keys for the RPI Workflow and Code Review canvases. Skip this step if you do not use a canvas.',
          'Một bảng ngắn các phím cho canvas RPI Workflow và Code Review. Bỏ qua bước này nếu bạn không dùng canvas.'
        ),
        why: T(
          'Keys are quicker than reaching for the header buttons.',
          'Phím tắt nhanh hơn việc với tay tới các nút trên header.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The RPI Workflow keys follow the guide and the keys shown in the Copilot app, and the Code Review keys `1` to `3` were seen on screen. Only these keys are listed: the guides list more. No Session Log keys are listed here because none were read from the screen. The CLI and VS Code clients were not run.',
            'Các phím của RPI Workflow theo hướng dẫn và các phím hiện trong ứng dụng Copilot, còn phím `1` đến `3` của Code Review đã được xem trên màn hình. Chỉ các phím này được liệt kê: hướng dẫn còn liệt kê nhiều phím hơn. Không liệt kê phím của Session Log vì chưa đọc được từ màn hình. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: T('Canvas keys', 'Phím của canvas'),
            head: [T('Canvas', 'Canvas'), T('Key', 'Phím'), T('What it does', 'Tác dụng')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`1` to `5`', '`1` đến `5`'),
                T('Open Plan, Implement, Review, Follow-up or Research (optional).', 'Mở Plan, Implement, Review, Follow-up hoặc Research (tùy chọn).')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`b`', '`b`'),
                T('Show or hide the Outline (the navigator).', 'Hiện hoặc ẩn Outline (navigator).')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`s`', '`s`'),
                T('Show or hide the Steer panel (the steering panel).', 'Hiện hoặc ẩn Steer panel (bảng điều hướng bên phải).')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`f`', '`f`'),
                T('Follow the agent, or stop following.', 'Theo dõi agent, hoặc dừng theo dõi.')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`l`', '`l`'),
                T('Show what the IDs and icons mean.', 'Hiện ý nghĩa của các ID và biểu tượng.')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`c`', '`c`'),
                T('Comment on the focused row.', 'Bình luận về dòng đang được chọn.')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`e`', '`e`'),
                T('Suggest an edit to the focused row.', 'Đề xuất chỉnh sửa cho dòng đang được chọn.')
              ],
              [
                T('RPI Workflow', 'RPI Workflow'),
                T('`Alt+Left` and `Alt+Right`', '`Alt+Left` và `Alt+Right`'),
                T('Go back and forward.', 'Quay lại và đi tiếp.')
              ],
              [
                T('Code Review', 'Code Review'),
                T('`1` to `3`', '`1` đến `3`'),
                T('Open Capture, Review or Outcome.', 'Mở Capture, Review hoặc Outcome.')
              ],
              [
                T('Session Log', 'Session Log'),
                T('Not listed here', 'Không liệt kê ở đây'),
                T(
                  'Open **Keyboard shortcuts** in the Session Log header to see its keys.',
                  'Mở **Keyboard shortcuts** trên header của Session Log để xem các phím của nó.'
                )
              ]
            ]
          },
          {
            type: 'text',
            text: T(
              'Single-key shortcuts pause while you type. In the RPI Workflow canvas, open **Appearance & settings** and choose **View keyboard shortcuts** for the full list. The same menu has a **Single-key shortcuts** switch that turns the single keys off. Code Review has more keys than `1` to `3`: its guide lists them.',
              'Phím một ký tự tạm dừng khi bạn đang gõ. Trong canvas RPI Workflow, hãy mở **Appearance & settings** và chọn **View keyboard shortcuts** để xem đầy đủ. Cùng menu đó có công tắc **Single-key shortcuts** để tắt các phím một ký tự. Code Review có nhiều phím hơn `1` đến `3`: hướng dẫn của nó liệt kê các phím đó.'
            )
          },
          {
            type: 'table',
            label: T('IDs in the RPI Workflow canvas (press `l`)', 'Các ID trong canvas RPI Workflow (nhấn `l`)'),
            head: [T('Phase', 'Phase'), T('ID', 'ID'), T('Meaning', 'Ý nghĩa')],
            rows: [
              [T('Research', 'Research'), T('`Q3`, `F2`, `D4`', '`Q3`, `F2`, `D4`'), T('Research question, finding, decision (with owner and status).', 'Câu hỏi research, phát hiện, quyết định (kèm người sở hữu và trạng thái).')],
              [T('Research', 'Research'), T('`C22`, `W11`, `L1`', '`C22`, `W11`, `L1`'), T('Code evidence from the workspace, web evidence, research lane.', 'Bằng chứng từ code trong workspace, bằng chứng từ web, nhánh research.')],
              [T('Plan', 'Plan'), T('`P01`, `P01-T02`', '`P01`, `P01-T02`'), T('Plan phase (a group of tasks with one outcome) and a task in it.', 'Phase của kế hoạch (nhóm tác vụ có một kết quả) và một tác vụ trong đó.')],
              [T('Plan', 'Plan'), T('`FR-003`, `NFR-002`, `PC-004`', '`FR-003`, `NFR-002`, `PC-004`'), T('Functional requirement, non-functional requirement, plan critique finding.', 'Yêu cầu chức năng, yêu cầu phi chức năng, phát hiện của critique kế hoạch.')],
              [T('Implement', 'Implement'), T('`CH-007`, `DS-002`, `AL-001`', '`CH-007`, `DS-002`, `AL-001`'), T('Change, discovery made while implementing, plan alignment.', 'Thay đổi, điều phát hiện khi triển khai, mức khớp với kế hoạch.')],
              [T('Review', 'Review'), T('`RV-005`, `RD-012`', '`RV-005`, `RD-012`'), T('Acceptance review finding and acceptance review decision.', 'Phát hiện và quyết định của acceptance review.')],
              [T('Review', 'Review'), T('`RF-002`, `FD-004`', '`RF-002`, `FD-004`'), T('Refinement finding (something to remove or simplify) and its decision.', 'Phát hiện của Refine (thứ cần bỏ hoặc đơn giản hóa) và quyết định về nó.')],
              [T('Follow-up', 'Follow-up'), T('`FU-2`', '`FU-2`'), T('Work ranked for after this task, and why.', 'Việc được xếp hạng để làm sau tác vụ này, kèm lý do.')],
              [T('Anywhere', 'Mọi nơi'), T('`FB-003`', '`FB-003`'), T('Your item: an answer, comment, suggestion or request you added in the canvas.', 'Mục của bạn: câu trả lời, bình luận, đề xuất hoặc yêu cầu bạn thêm trong canvas.')]
            ]
          },
          {
            type: 'text',
            text: T(
              'The same panel explains the phase status circles on the rail: **Optional** (not selected), **Scheduled**, **Running**, **Completed**, **Updating** (completed, then scheduled to run again with new information), **Disabled** and **Provided** (work supplied by you or another session). Hover an ID to preview it; click it to go there.',
              'Cùng bảng đó giải thích các vòng trạng thái phase trên thanh phase: **Optional** (chưa chọn), **Scheduled**, **Running**, **Completed**, **Updating** (đã xong, rồi được lên lịch chạy lại với thông tin mới), **Disabled** và **Provided** (phần việc do bạn hoặc phiên khác cung cấp). Rê chuột lên một ID để xem trước; bấm vào để đi tới đó.'
            )
          },
          {
            type: 'expect',
            shot: 'm11-badges',
            alt: T(
              'Levels and kinds legend: Confidence High, Medium, Low; Priority High, Medium, Low; Type Risk, Open question, Further research; Isolation Fresh subagent, Fresh session, Inline; Execution New session, Coordinator, Always subagents, No subagents.',
              'Chú giải Levels and kinds: Confidence High, Medium, Low; Priority High, Medium, Low; Type Risk, Open question, Further research; Isolation Fresh subagent, Fresh session, Inline; Execution New session, Coordinator, Always subagents, No subagents.'
            ),
            text: T(
              'The **Levels and kinds** part of the same panel. The badges stay in English in the canvas; the table below explains each one.',
              'Phần **Levels and kinds** của cùng bảng đó. Các badge trong canvas luôn là tiếng Anh; bảng bên dưới giải thích từng badge.'
            )
          },
          {
            type: 'table',
            label: T('Badges in the RPI Workflow canvas', 'Các badge trong canvas RPI Workflow'),
            head: [T('Kind', 'Loại'), T('Badges', 'Badge'), T('What it tells you', 'Ý nghĩa')],
            rows: [
              [T('Confidence', 'Confidence (độ tin cậy)'), T('**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**'), T('How sure a finding is: three bars for high, two for medium, one for low.', 'Mức chắc chắn của một phát hiện: ba vạch là cao, hai vạch là trung bình, một vạch là thấp.')],
              [T('Priority', 'Priority (mức ưu tiên)'), T('**High**, **Medium**, **Low**', '**High**, **Medium**, **Low**'), T('How urgent a risk or open question is. The arrows, not the bars, mark priority.', 'Mức khẩn cấp của một rủi ro hoặc câu hỏi mở. Mũi tên, không phải vạch, thể hiện mức ưu tiên.')],
              [T('Type', 'Type (kiểu)'), T('**Risk**, **Open question**, **Further research**', '**Risk**, **Open question**, **Further research**'), T('What a row under Risks and open questions is.', 'Một dòng trong mục Risks and open questions thuộc loại nào.')],
              [T('Isolation', 'Isolation (mức tách biệt)'), T('**Fresh subagent**, **Fresh session**', '**Fresh subagent**, **Fresh session**'), T('Critique, Review or Refine ran in a fresh context, in a subagent or a new session, so it did not see the author\'s reasoning.', 'Critique, Review hoặc Refine chạy trong ngữ cảnh mới, bằng một subagent hoặc một phiên mới, nên không thấy lập luận của người viết.')],
              [T('Isolation', 'Isolation (mức tách biệt)'), T('**Inline**', '**Inline**'), T('The phase ran in the same conversation, with the author\'s context. Ask for a fresh context if you want an independent check.', 'Phase chạy ngay trong cuộc hội thoại đó, có ngữ cảnh của người viết. Hãy yêu cầu ngữ cảnh mới nếu bạn muốn kiểm tra độc lập.')],
              [T('Execution', 'Execution (nơi chạy)'), T('**New session**, **Coordinator**', '**New session**, **Coordinator**'), T('Where a phase runs: in a new session, or in the coordinating session.', 'Nơi một phase chạy: trong phiên mới, hoặc trong phiên điều phối (coordinator).')],
              [T('Execution', 'Execution (nơi chạy)'), T('**Always subagents**, **No subagents**', '**Always subagents**, **No subagents**'), T('Whether the phase hands work to subagents. **Auto subagents** (seen on the phase header) lets Copilot decide.', 'Phase có giao việc cho subagent hay không. **Auto subagents** (hiện trên tiêu đề phase) để Copilot tự quyết.')]
            ]
          },
          {
            type: 'text',
            text: T(
              'Without a canvas there is nothing to press. Shortcuts only do what the buttons do, so you lose nothing by skipping this step.',
              'Không có canvas thì không có gì để nhấn. Phím tắt chỉ làm những gì các nút làm, nên bạn không mất gì khi bỏ qua bước này.'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow'), url: HVE.refs.items.urlCanvas.value },
              { label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value }
            ]
          },
          {
            type: 'check',
            id: 'canvases-shortcuts-keys',
            kind: 'verify',
            label: T(
              'I can name the keys that switch views, and I know where to open the Session Log shortcut list.',
              'Tôi có thể nêu các phím chuyển màn hình, và tôi biết mở danh sách phím tắt của Session Log ở đâu.'
            )
          }
        ]
      },

      /* 5. Themes and layout ------------------------------------------------------------------ */
      {
        id: 'canvases-themes-and-layout',
        optional: true,
        title: T('Optional: change the theme and the layout', 'Tùy chọn: đổi giao diện và bố cục'),
        summary: T(
          'Pick a theme, show more or less detail, and open or hide the side panels. Skip this step if you do not use a canvas.',
          'Chọn giao diện, xem nhiều hay ít chi tiết hơn, và mở hoặc ẩn các bảng bên. Bỏ qua bước này nếu bạn không dùng canvas.'
        ),
        why: T(
          'A readable theme and a layout that fits your panel make long plans and logs easier to read.',
          'Một giao diện dễ đọc và bố cục vừa với bảng của bạn giúp đọc kế hoạch và nhật ký dài dễ hơn.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'In the Copilot app, the RPI Workflow Appearance menu, View selector and header toggles, and the Session Log header toggles, were seen on screen. The Code Review theme menu and the drawers on a narrow panel follow the guides and were not tried. The CLI and VS Code clients were not run.',
            'Trong ứng dụng Copilot, menu Appearance, bộ chọn View và các nút bật tắt trên header của RPI Workflow, cùng các nút bật tắt trên header của Session Log, đã được xem trên màn hình. Menu giao diện của Code Review và các drawer trên bảng hẹp theo hướng dẫn và chưa được thử. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: T('Theme and layout by canvas', 'Giao diện và bố cục theo canvas'),
            head: [T('Canvas', 'Canvas'), T('Theme', 'Giao diện'), T('Layout', 'Bố cục')],
            rows: [
              [
                T('RPI Workflow', 'RPI Workflow'),
                T(
                  'Open **Appearance & settings**: **System**, **Light**, **Dark** and **More contrast**.',
                  'Mở **Appearance & settings**: **System**, **Light**, **Dark** và **More contrast**.'
                ),
                T(
                  'The **View** selector switches between **Focused** and **Full detail**, which expands supporting rows and removes nothing. Header toggles show or hide the navigator and the steering panel, and **Source file** shows the artifact path.',
                  'Bộ chọn **View** chuyển giữa **Focused** và **Full detail**, chế độ này mở rộng các dòng phụ và không bỏ thông tin nào. Các nút trên header hiện hoặc ẩn navigator và steering panel, còn **Source file** hiện đường dẫn của tệp.'
                )
              ],
              [
                T('Code Review', 'Code Review'),
                T(
                  'The **Appearance** menu offers **System**, **Light**, **Dark** and **More contrast**. It lasts while the canvas extension runs, so re-select your theme if the host restarts it.',
                  'Menu **Appearance** có **System**, **Light**, **Dark** và **More contrast**. Nó có hiệu lực khi canvas extension còn chạy, nên hãy chọn lại giao diện nếu client khởi động lại nó.'
                ),
                T(
                  'A left navigator and a right steering panel (Needs you, Your feedback, Add input). On a narrow window both side panels open as drawers.',
                  'Một navigator bên trái và một steering panel bên phải (Needs you, Your feedback, Add input). Trên cửa sổ hẹp, cả hai bảng bên mở dưới dạng drawer.'
                )
              ],
              [
                T('Session Log', 'Session Log'),
                T(
                  'The guide lists no theme control.',
                  'Hướng dẫn không liệt kê điều khiển giao diện nào.'
                ),
                T(
                  'Header toggles hide and show the sidebar and the inspector. In narrower canvases the panels open as drawers, and a width button steps through narrow, default, wide and widest.',
                  'Các nút trên header ẩn và hiện sidebar và inspector. Trong canvas hẹp hơn, các bảng mở dưới dạng drawer, và nút độ rộng lần lượt chuyển qua narrow, default, wide và widest.'
                )
              ]
            ]
          },
          {
            type: 'text',
            text: T(
              'In the RPI Workflow canvas, reloading restores the **Focused** view. Without a canvas, nothing here applies: your chat keeps the theme of your client.',
              'Trong canvas RPI Workflow, tải lại trang sẽ đưa về chế độ **Focused**. Không có canvas thì không có gì ở đây áp dụng: khung chat giữ giao diện của client bạn.'
            )
          },
          {
            type: 'check',
            id: 'canvases-themes-and-layout-found',
            kind: 'verify',
            label: T(
              'I know where to change the theme and how to show more detail in the RPI Workflow canvas.',
              'Tôi biết đổi giao diện ở đâu và cách xem nhiều chi tiết hơn trong canvas RPI Workflow.'
            )
          }
        ]
      },

      /* 6. What each canvas never does -------------------------------------------------------- */
      {
        id: 'canvases-never-does',
        optional: true,
        title: T('Optional: what each canvas never does', 'Tùy chọn: mỗi canvas không bao giờ làm gì'),
        summary: T(
          'Three canvases, three separate lists. Read each one on its own.',
          'Ba canvas, ba danh sách riêng. Hãy đọc từng danh sách một.'
        ),
        why: T(
          'Each canvas has its own limits. Reading the lists separately stops you expecting one canvas to keep a promise that only another one makes.',
          'Mỗi canvas có giới hạn riêng. Đọc các danh sách tách biệt giúp bạn không mong một canvas giữ lời hứa mà chỉ canvas khác mới đưa ra.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Each list is taken from that canvas\'s own guide. The Session Log docs list none, so this step makes no claim for it. Nothing here was tested by trying to make a canvas do these things.',
            'Mỗi danh sách lấy từ hướng dẫn riêng của canvas đó. Tài liệu Session Log không liệt kê điều nào, nên bước này không đưa ra khẳng định nào cho nó. Chưa có điều nào ở đây được kiểm thử bằng cách thử bắt canvas làm những việc đó.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          { type: 'text', text: T('**RPI Workflow** never does the following.', '**RPI Workflow** không bao giờ làm những việc sau.') },
          { type: 'list', items: C['rpi-workflow'].neverDoes },
          { type: 'text', text: T('**Code Review** never does the following.', '**Code Review** không bao giờ làm những việc sau.') },
          { type: 'list', items: C['code-review'].neverDoes },
          {
            type: 'text',
            text: T(
              'Before any draft is staged or posted, `{{skill:code-review}}` shows you the exact payload, checks the pull request state again and asks for your confirmation.',
              'Trước khi bất kỳ bản nháp nào được staging hoặc đăng, `{{skill:code-review}}` cho bạn xem nội dung chính xác, kiểm tra lại trạng thái pull request và xin xác nhận của bạn.'
            )
          },
          { type: 'text', text: T('**Session Log** has no list of its own.', '**Session Log** không có danh sách riêng.') },
          {
            type: 'text',
            text: T('The docs list none. ' + notCovered.en, 'Tài liệu không liệt kê điều nào. ' + notCovered.vi)
          },
          {
            type: 'text',
            text: T(
              'Without a canvas there is nothing to promise. The rules of the skills still apply, so read every approval prompt before you accept it.',
              'Không có canvas thì không có gì để hứa. Quy tắc của các skill vẫn áp dụng, nên hãy đọc từng yêu cầu cấp quyền trước khi đồng ý.'
            )
          },
          {
            type: 'links',
            items: [
              { label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow'), url: HVE.refs.items.urlCanvas.value },
              { label: T('Code Review canvas guide', 'Hướng dẫn canvas Code Review'), url: HVE.refs.items.urlCanvasCodeReview.value },
              { label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log'), url: HVE.refs.items.urlCanvasSessionLog.value }
            ]
          },
          {
            type: 'check',
            id: 'canvases-never-does-lists',
            kind: 'verify',
            label: T(
              'I can say what the RPI Workflow and Code Review canvases never do, and that the Session Log docs list none.',
              'Tôi có thể nói canvas RPI Workflow và Code Review không bao giờ làm gì, và rằng tài liệu Session Log không liệt kê điều nào.'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
