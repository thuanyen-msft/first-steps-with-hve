/* M7 Review and refine: independent review, decide fix-now or defer, fix accepted findings, optional refine and walkthrough, Follow-up. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var Q = HVE.spec.quiz;
  var H = HVE.refs.canvasHosts;
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var total = Q.requirements.length;

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'review',
    group: 'core',
    title: { en: 'Review and refine', vi: 'Review và tinh chỉnh' },
    summary: {
      en: 'Run an independent review in a fresh context, decide which findings to fix now or defer, fix the accepted ones, and close the loop with Follow-up.',
      vi: 'Chạy một lần review độc lập trong ngữ cảnh mới, quyết định phát hiện nào sửa ngay hay để sau, sửa các phát hiện đã chấp nhận và khép vòng lặp bằng Follow-up.'
    },
    goal: T(
      'Run a fresh-context review, decide which findings to fix now or defer, fix the accepted ones, and choose a Follow-up route.',
      'Chạy một lần review trong ngữ cảnh mới, quyết định phát hiện nào sửa ngay hay để sau, sửa các phát hiện đã chấp nhận và chọn hướng Follow-up.'
    ),
    produces: [
      T('A review log in .copilot-tracking/reviews/logs/', 'Một nhật ký review trong .copilot-tracking/reviews/logs/'),
      T('Your fix-now or defer decisions, with reasons', 'Các quyết định sửa ngay hoặc để sau của bạn, kèm lý do'),
      T('A commit with the accepted fixes', 'Một commit chứa các bản sửa đã chấp nhận')
    ],
    needs: [
      T('Module 6 done: HVE Quiz committed', 'Đã xong module 6: HVE Quiz đã được commit'),
      T('The plan and changes log still in .copilot-tracking/', 'Kế hoạch và changes log vẫn còn trong .copilot-tracking/')
    ],
    done: [
      T('You read the review log and recorded fix-now and defer choices', 'Bạn đã đọc nhật ký review và ghi lại các lựa chọn sửa ngay và để sau'),
      T('Fixes are committed and a Follow-up route is chosen', 'Các bản sửa đã được commit và đã chọn hướng Follow-up')
    ],
    facilitator: {
      minutes: 25,
      talkingPoints: [
        {
          en: 'Review starts in a fresh context by default. A reviewer that did not write the code has no memory of the chat and none of the blind spots from building it: it reads the saved plan, the changes log and the Git changes, and judges the work from those.',
          vi: 'Review mặc định bắt đầu trong ngữ cảnh mới. Người review không viết ra code thì không nhớ cuộc chat và không mang theo điểm mù từ lúc xây dựng: họ đọc kế hoạch đã lưu, changes log và các thay đổi trong Git, rồi đánh giá công việc dựa trên đó.'
        },
        {
          en: 'Findings (`RV-xxx`) are input for a human decision. The execution status (`Complete`, `Partial`, `Blocked`) says whether the review finished; the outcome says what it concluded. Learners decide what to fix now and what to defer, and say why in their own words.',
          vi: 'Các phát hiện (`RV-xxx`) là đầu vào cho quyết định của con người. Trạng thái thực thi (`Complete`, `Partial`, `Blocked`) cho biết lần review đã chạy xong chưa; kết quả (outcome) cho biết nó kết luận gì. Người học quyết định sửa gì ngay, để gì lại sau, và nói lý do bằng lời của mình.'
        },
        {
          en: 'Follow-up closes the loop: Plan, Implement, Review, Follow-up. Findings you want to handle later are added to the saved plan as new `Pxx` phases, evidence gaps go to Research, broader redesigns go to a separate RPI session, or you close out cleanly.',
          vi: 'Follow-up khép vòng lặp: Plan, Implement, Review, Follow-up. Các phát hiện bạn muốn xử lý sau được thêm vào kế hoạch đã lưu thành các phase `Pxx` mới, chỗ thiếu bằng chứng chuyển sang Research, thiết kế lại ở quy mô lớn chuyển sang một phiên RPI riêng, hoặc bạn đóng việc gọn gàng.'
        },
        {
          en: 'Refine and Walkthrough are optional. Refine looks for ways to simplify (`RF-xxx`); Walkthrough helps you understand the code and saves a record only if you record a decision or request a change.',
          vi: 'Refine và Walkthrough là tùy chọn. Refine tìm cách đơn giản hóa (`RF-xxx`); Walkthrough giúp bạn hiểu code và chỉ lưu một bản ghi khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.'
        },
        {
          en: 'The RPI Workflow canvas is optional in this module. Its Review and Follow-up views show the same facts as the review log and the Follow-up answer, but a single-phase run does not open the canvas by itself: learners read their own review log in the editor.',
          vi: 'Canvas RPI Workflow là tùy chọn trong module này. Các màn hình Review và Follow-up của nó cho thấy cùng các thông tin như nhật ký review và câu trả lời Follow-up, nhưng một lần chạy một phase không tự mở canvas: người học đọc nhật ký review của chính mình trong editor.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which finding they deferred and why. Would a teammate have made the same call?',
          vi: 'Điểm kiểm tra: hỏi cả lớp bạn đã để lại phát hiện nào và vì sao. Đồng đội của bạn có quyết định giống vậy không?'
        },
        {
          en: 'Checkpoint: ask the room whether anyone got a `Partial` or `Blocked` execution status. What would you do before trusting that review?',
          vi: 'Điểm kiểm tra: hỏi cả lớp có ai nhận trạng thái thực thi `Partial` hoặc `Blocked` không. Bạn sẽ làm gì trước khi tin vào lần review đó?'
        },
        {
          en: 'Checkpoint: ask the room where a deferred finding goes after this module.',
          vi: 'Điểm kiểm tra: hỏi cả lớp một phát hiện được để lại sẽ đi đâu sau module này.'
        }
      ]
    },
    steps: [
      {
        id: 'review-run-phase-review',
        title: { en: 'Run phase=review', vi: 'Chạy phase=review' },
        why: {
          en: 'Review gives you a second pair of eyes that did not write the code.',
          vi: 'Review mang đến một góc nhìn thứ hai từ người không viết ra code.'
        },
        verification: {
          status: 'alpha',
          note: T(
            'Fresh-context review, what it reads and the review log path match the RPI guide. The one-by-one findings walk-through and the App entry form are not documented and were not run.',
            'Review trong ngữ cảnh mới, những gì nó đọc và đường dẫn nhật ký review khớp với hướng dẫn RPI. Việc dẫn đi qua từng phát hiện và cách nhập ở App không có trong tài liệu và chưa được chạy thử.'
          ),
          source: 'urlRpi',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'why',
            title: { en: 'Why a fresh context?', vi: 'Vì sao cần ngữ cảnh mới?' },
            text: {
              en: 'By default, Review starts with a fresh context. The reviewer does not remember the chat where the code was written, so it cannot repeat the writer\'s assumptions. It reads the saved plan, the changes log and the Git changes, and judges the work from those.',
              vi: 'Mặc định, Review bắt đầu với ngữ cảnh mới. Người review không nhớ cuộc chat nơi code được viết, nên không lặp lại các giả định của người viết. Họ đọc kế hoạch đã lưu, changes log và các thay đổi trong Git, rồi đánh giá công việc dựa trên đó.'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Stay in your `hve-quiz` folder. A new chat is fine: the review does not depend on what you said earlier.',
                vi: 'Ở lại thư mục `hve-quiz`. Mở chat mới cũng được: lần review không phụ thuộc vào những gì bạn đã nói trước đó.'
              },
              {
                en: 'Paste the prompt below and send it.',
                vi: 'Dán prompt bên dưới và gửi đi.'
              },
              {
                en: 'Read each permission request. Copilot may ask to read files, run commands, or write the review log.',
                vi: 'Đọc từng yêu cầu xin phép. Copilot có thể xin đọc tệp, chạy lệnh hoặc ghi nhật ký review.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Review prompt', vi: 'Prompt review' },
            text: {
              en: '{{skill:rpi}} phase=review Review the ' + Q.name + ' implementation. Look in .copilot-tracking/plans/ for the approved plan and in .copilot-tracking/changes/ for its changes log, then read the code in this folder. Check the work against the plan and its acceptance checklist, and report what you find as RV findings. Do not edit any source files.',
              vi: '{{skill:rpi}} phase=review Review bản triển khai ' + Q.name + '. Tìm kế hoạch đã duyệt trong .copilot-tracking/plans/ và changes log của nó trong .copilot-tracking/changes/, rồi đọc code trong thư mục này. Đối chiếu công việc với kế hoạch và danh sách nghiệm thu của nó, rồi báo cáo những gì bạn tìm thấy dưới dạng các phát hiện RV. Không sửa bất kỳ tệp nguồn nào.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to read files, run commands, or write files in your practice folder. Read each prompt before you allow it.',
              vi: 'Copilot có thể xin phép đọc tệp, chạy lệnh hoặc ghi tệp trong thư mục thực hành của bạn. Hãy đọc từng yêu cầu trước khi cho phép.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot saves a review log under `.copilot-tracking/reviews/logs/<date>/`, with a name like `<slug>-review.md`, and summarizes the findings in the chat. Review reports; it does not change your code.',
              vi: 'Copilot lưu một nhật ký review trong `.copilot-tracking/reviews/logs/<date>/`, với tên như `<slug>-review.md`, và tóm tắt các phát hiện trong cuộc chat. Review chỉ báo cáo; nó không thay đổi code của bạn.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'File names and wording may differ: HVE Core changes quickly. If Copilot asks which plan or which files to review, name the plan for HVE Quiz and the files in this folder.',
              vi: 'Tên tệp và cách diễn đạt có thể khác: HVE Core thay đổi rất nhanh. Nếu Copilot hỏi review kế hoạch nào hoặc tệp nào, hãy chỉ vào kế hoạch của HVE Quiz và các tệp trong thư mục này.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'In a run you drive yourself, Copilot may also walk through the findings with you, one at a time, and ask whether to accept, reject or defer each. If it does, answer there: it records your choices in the log, and the next steps still apply. This is the moment the module calls "deciding".',
              vi: 'Trong lần chạy do chính bạn điều khiển, Copilot cũng có thể dẫn bạn đi qua từng phát hiện, từng cái một, và hỏi bạn chấp nhận, từ chối hay để sau. Nếu vậy, hãy trả lời ngay tại đó: nó ghi các lựa chọn của bạn vào nhật ký, và các bước tiếp theo vẫn áp dụng. Đây chính là lúc module gọi là "quyết định".'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các phase của RPI (tài liệu HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'review-run-phase-review-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the review prompt and read every permission request myself.',
              vi: 'Tôi đã gửi prompt review và tự đọc mọi yêu cầu xin phép.'
            }
          },
          {
            type: 'check',
            id: 'review-run-phase-review-log',
            kind: 'verify',
            label: {
              en: 'A review log exists under `.copilot-tracking/reviews/logs/`.',
              vi: 'Có một nhật ký review trong `.copilot-tracking/reviews/logs/`.'
            }
          }
        ]
      },
      {
        id: 'review-read-log',
        title: { en: 'Read the review log', vi: 'Đọc nhật ký review' },
        why: {
          en: 'The log is the evidence: it shows what was found, how serious it is, and whether the review itself finished.',
          vi: 'Nhật ký là bằng chứng: nó cho thấy đã tìm thấy gì, mức độ nghiêm trọng ra sao và bản thân lần review đã hoàn tất chưa.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Review view (assessment, a finding with Expected and Observed, the agent\'s decision card, Question this decision) was also seen in the Copilot app\'s sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Review (phần đánh giá, một phát hiện với Expected và Observed, thẻ quyết định của agent, Question this decision) cũng đã được xem trong phiên mẫu của ứng dụng Copilot. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open `.copilot-tracking/reviews/logs/`, then the newest date folder, then the file whose name ends in `-review.md`.',
                vi: 'Mở `.copilot-tracking/reviews/logs/`, rồi mở thư mục ngày mới nhất, rồi mở tệp có tên kết thúc bằng `-review.md`.'
              },
              {
                en: 'Find the execution status and the outcome in the summary.',
                vi: 'Tìm trạng thái thực thi (execution status) và kết quả (outcome) trong phần tóm tắt.'
              },
              {
                en: 'Read each finding. Each has an ID such as `RV-001`, usually with a severity and the evidence behind it.',
                vi: 'Đọc từng phát hiện. Mỗi phát hiện có một ID như `RV-001`, thường kèm mức độ nghiêm trọng và bằng chứng đi cùng.'
              }
            ]
          },
          {
            type: 'table',
            head: [{ en: 'Term', vi: 'Thuật ngữ' }, { en: 'What it tells you', vi: 'Nó cho bạn biết gì' }],
            rows: [
              [
                { en: 'Execution status: `Complete`, `Partial`, `Blocked` or `Not produced`', vi: 'Trạng thái thực thi: `Complete`, `Partial`, `Blocked` hoặc `Not produced`' },
                { en: 'Whether the review itself ran to the end. Anything other than `Complete` means some areas were not checked.', vi: 'Bản thân lần review có chạy đến cùng không. Bất kỳ giá trị nào khác `Complete` nghĩa là một số phần chưa được kiểm tra.' }
              ],
              [
                { en: 'Outcome', vi: 'Kết quả (outcome)' },
                { en: 'What the review concluded about your work.', vi: 'Kết luận của lần review về công việc của bạn.' }
              ],
              [
                { en: '`RV-xxx` finding', vi: 'Phát hiện `RV-xxx`' },
                { en: 'One issue the reviewer found, with the evidence behind it.', vi: 'Một vấn đề người review tìm thấy, kèm bằng chứng.' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'Execution status and outcome are kept apart on purpose. A review can be `Complete` and still report problems. A `Partial` review with few findings is not an all-clear: it covered only part of the work. If the status is not `Complete`, read the limitations section of the log to see what was missed, then send the review prompt again and name the plan and the files, or ask Copilot what blocked it.',
              vi: 'Trạng thái thực thi và kết quả được tách riêng có chủ đích. Một lần review có thể `Complete` mà vẫn báo cáo vấn đề. Một lần review `Partial` với ít phát hiện không có nghĩa là an toàn: nó chỉ bao phủ một phần công việc. Nếu trạng thái không phải `Complete`, hãy đọc phần giới hạn (limitations) trong nhật ký để biết đã bỏ sót gì, rồi gửi lại prompt review và nêu rõ kế hoạch cùng các tệp, hoặc hỏi Copilot điều gì đã chặn nó.'
            }
          },
          {
            type: 'expect',
            scene: 'review-findings',
            text: {
              en: 'You see findings numbered `RV-001`, `RV-002` and so on, plus an execution status and an outcome. Your findings will be different from the picture. A short list is a valid result. If your headings or wording differ, that is fine.',
              vi: 'Bạn thấy các phát hiện được đánh số `RV-001`, `RV-002`, v.v., cùng trạng thái thực thi và kết quả. Các phát hiện của bạn sẽ khác ảnh minh họa. Một danh sách ngắn cũng là kết quả hợp lệ. Nếu tiêu đề hoặc cách diễn đạt khác đi cũng không sao.'
            }
          },
          {
            type: 'text',
            text: T(
              'You read the review log as a file, as in the steps above. If your client offers the RPI Workflow canvas, a Review view lays the same facts out as an assessment, findings with Expected and Observed side by side, and a decision card next to each finding. The panel below shows that view. [The optional preview](#review-canvas-preview) opens it on the sample session.',
              'Bạn đọc nhật ký review như một tệp, như ở các bước trên. Nếu client của bạn có canvas RPI Workflow, màn hình Review trình bày cùng các thông tin đó thành phần đánh giá, các phát hiện với Expected và Observed cạnh nhau, và một thẻ quyết định bên cạnh mỗi phát hiện. Panel bên dưới cho thấy màn hình này. [Bản xem trước tùy chọn](#review-canvas-preview) mở nó trên phiên mẫu.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review view', 'Màn hình Review'),
            role: T(
              'It presents an acceptance review: how it was run, how many findings of each severity, each finding with the evidence, and what the agent decided to do about it. It shows the same facts as your review log, laid out visually.',
              'Nó trình bày một lần review nghiệm thu: lần review được chạy thế nào, có bao nhiêu phát hiện mỗi mức độ, từng phát hiện kèm bằng chứng, và agent quyết định làm gì với nó. Nó cho thấy cùng các thông tin như nhật ký review của bạn, nhưng trình bày trực quan.'
            ),
            scene: 'canvas-review',
            parts: [
              {
                n: 1,
                label: T('Assessment', 'Phần đánh giá'),
                text: T(
                  'A badge for how the review ran (`Fresh subagent`, `Fresh session` or `Inline`), its depth, and the counts of High, Medium and Low findings.',
                  'Một huy hiệu cho biết lần review chạy thế nào (`Fresh subagent`, `Fresh session` hoặc `Inline`), độ sâu của nó, và số phát hiện mức High, Medium và Low.'
                )
              },
              {
                n: 2,
                label: T('Finding', 'Phát hiện'),
                text: T(
                  'An `RV-xxx` finding shows **Expected** and **Observed** side by side.',
                  'Một phát hiện `RV-xxx` hiển thị **Expected** và **Observed** cạnh nhau.'
                )
              },
              {
                n: 3,
                label: T('The agent\'s decision', 'Quyết định của agent'),
                text: T(
                  'The card beside a finding gives the decision (`RD-xxx`) and where the work goes next, such as fixing it in Implement.',
                  'Thẻ bên cạnh một phát hiện cho biết quyết định (`RD-xxx`) và công việc đi đâu tiếp theo, chẳng hạn sửa trong Implement.'
                )
              },
              {
                n: 4,
                label: T('Question this decision', 'Question this decision'),
                text: T(
                  '**Question this decision** starts a comment about that finding.',
                  '**Question this decision** bắt đầu một bình luận về phát hiện đó.'
                )
              }
            ],
            doIt: [
              T(
                'Read your own review log in the editor, as in the steps above: the execution status, the outcome, and each `RV-xxx` finding.',
                'Đọc nhật ký review của chính bạn trong editor, như ở các bước trên: trạng thái thực thi, kết quả và từng phát hiện `RV-xxx`.'
              ),
              T(
                'In a Review view, find one finding and compare its Expected and Observed.',
                'Trong màn hình Review, tìm một phát hiện và so sánh Expected với Observed của nó.'
              ),
              T(
                'If you disagree with a decision, use **Question this decision**. The decision to fix or defer is still yours, in the next step.',
                'Nếu bạn không đồng ý với một quyết định, hãy dùng **Question this decision**. Quyết định sửa hay để sau vẫn là của bạn, ở bước kế tiếp.'
              )
            ],
            fallback: T(
              'Use the review log in your editor. Ask Copilot in chat what a finding expected and what it observed instead.',
              'Dùng nhật ký review trong editor. Hỏi Copilot trong chat một phát hiện đã mong đợi điều gì và quan sát thấy điều gì thay vào đó.'
            )
          },
          {
            type: 'check',
            id: 'review-read-log-read',
            kind: 'requirement',
            label: {
              en: 'I read every `RV-xxx` finding in the review log.',
              vi: 'Tôi đã đọc mọi phát hiện `RV-xxx` trong nhật ký review.'
            }
          },
          {
            type: 'check',
            id: 'review-read-log-status',
            kind: 'verify',
            label: {
              en: 'I found both the execution status and the outcome in the review log.',
              vi: 'Tôi đã tìm thấy cả trạng thái thực thi và kết quả trong nhật ký review.'
            }
          }
        ]
      },
      {
        id: 'review-decide-findings',
        title: { en: 'Decide: fix now or defer', vi: 'Quyết định: sửa ngay hay để sau' },
        why: {
          en: 'Findings are advice, and you own the decision about what is worth fixing now.',
          vi: 'Các phát hiện chỉ là lời khuyên, và quyết định điều gì đáng sửa ngay thuộc về bạn.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Go through the findings one by one. For each, choose **fix now** or **defer**, and write one line in your own words that says why. A notes file, a sticky note or the chat all work.',
              vi: 'Đi qua từng phát hiện một. Với mỗi phát hiện, hãy chọn **sửa ngay** hoặc **để sau**, và viết một dòng bằng lời của bạn nêu lý do. Một tệp ghi chú, một tờ giấy nhớ hay chính cuộc chat đều được.'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '**Fix now** when the finding breaks an acceptance item, or when it is small and clearly inside the plan.',
                vi: '**Sửa ngay** khi phát hiện làm hỏng một mục nghiệm thu, hoặc khi nó nhỏ và nằm rõ ràng trong phạm vi kế hoạch.'
              },
              {
                en: '**Defer** when it is a matter of taste, outside the acceptance list, or big enough to deserve its own plan phase.',
                vi: '**Để sau** khi đó là chuyện sở thích, nằm ngoài danh sách nghiệm thu, hoặc đủ lớn để xứng đáng có một phase kế hoạch riêng.'
              },
              {
                en: '**Not sure?** Ask Copilot to show the code behind that finding, then decide.',
                vi: '**Chưa chắc?** Hãy nhờ Copilot chỉ ra đoạn code đứng sau phát hiện đó, rồi quyết định.'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Made-up examples of decision notes, to show the level of detail:',
              vi: 'Ví dụ tự nghĩ ra về ghi chú quyết định, để thấy mức độ chi tiết cần có:'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '`RV-001`: fix now, because keyboard users cannot choose an answer.',
                vi: '`RV-001`: sửa ngay, vì người dùng bàn phím không chọn được đáp án.'
              },
              {
                en: '`RV-002`: defer, because it is a design preference and not in the acceptance list.',
                vi: '`RV-002`: để sau, vì đó là sở thích về thiết kế và không nằm trong danh sách nghiệm thu.'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'The reviewer can be wrong or too eager. You know what your project is for, so the decision is yours.',
              vi: 'Người review có thể sai hoặc quá hăng. Bạn hiểu dự án của mình để làm gì, nên quyết định thuộc về bạn.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'No findings? That is a valid result. Note it, check that the execution status is `Complete`, and carry on. Do not ask Copilot to invent findings.',
              vi: 'Không có phát hiện nào? Đó là một kết quả hợp lệ. Hãy ghi lại, kiểm tra trạng thái thực thi là `Complete` rồi đi tiếp. Đừng nhờ Copilot bịa ra phát hiện.'
            }
          },
          {
            type: 'check',
            id: 'review-decide-findings-notes',
            kind: 'requirement',
            label: {
              en: 'I wrote a decision for each finding, fix now or defer, with a reason in my own words (or I noted that there were no findings).',
              vi: 'Tôi đã viết quyết định cho từng phát hiện, sửa ngay hoặc để sau, kèm lý do bằng lời của mình (hoặc tôi ghi lại rằng không có phát hiện nào).'
            }
          },
          {
            type: 'check',
            id: 'review-decide-findings-list',
            kind: 'verify',
            label: {
              en: 'I can name which findings I will fix now and which I defer.',
              vi: 'Tôi nêu được phát hiện nào tôi sẽ sửa ngay và phát hiện nào tôi để sau.'
            }
          }
        ]
      },
      {
        id: 'review-fix-accepted',
        title: { en: 'Fix the accepted findings', vi: 'Sửa các phát hiện đã chấp nhận' },
        why: {
          en: 'Fixing only what you accepted keeps the change small, and checking again proves the app still works.',
          vi: 'Chỉ sửa những gì bạn đã chấp nhận giúp thay đổi nhỏ gọn, và kiểm tra lại chứng minh ứng dụng vẫn chạy.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In the prompt, replace the placeholder with the IDs of the findings you decided to fix now. Leave out the deferred ones.',
                vi: 'Trong prompt, thay phần giữ chỗ bằng ID của các phát hiện bạn đã quyết định sửa ngay. Bỏ các phát hiện để sau ra.'
              },
              {
                en: 'Send the prompt and read each permission request.',
                vi: 'Gửi prompt và đọc từng yêu cầu xin phép.'
              },
              {
                en: 'When Copilot finishes, reopen `index.html` or refresh the page.',
                vi: 'Khi Copilot xong, mở lại `index.html` hoặc tải lại trang.'
              },
              {
                en: 'Go through the acceptance list again, as in [Check the acceptance list by hand](#implement-check-acceptance).',
                vi: 'Đi qua danh sách nghiệm thu một lần nữa, như ở bước [Tự kiểm tra danh sách nghiệm thu](#implement-check-acceptance).'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Fix prompt', vi: 'Prompt sửa lỗi' },
            text: {
              en: 'Fix only the review findings I accepted: <RV IDs, for example RV-001 and RV-003>. They are described in the review log under .copilot-tracking/reviews/logs/. Do not change anything else, and leave the findings I deferred alone. Do not commit: I will commit myself. When you finish, list what you changed for each finding and anything you could not check.',
              vi: 'Chỉ sửa các phát hiện review mà tôi đã chấp nhận: <các ID RV, ví dụ RV-001 và RV-003>. Chúng được mô tả trong nhật ký review ở .copilot-tracking/reviews/logs/. Không thay đổi bất cứ thứ gì khác, và không động đến các phát hiện tôi để sau. Không commit: tôi sẽ tự commit. Khi xong, hãy liệt kê bạn đã thay đổi gì cho từng phát hiện và những gì bạn không tự kiểm tra được.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to edit files again. Read each request. If a change touches a finding you deferred, say no.',
              vi: 'Copilot có thể lại xin phép sửa tệp. Hãy đọc từng yêu cầu. Nếu một thay đổi đụng đến phát hiện bạn đã để sau, hãy từ chối.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'This is a quick fix made directly, so it is not recorded in a changes log. A big or risky fix is not a quick prompt: defer it and let Follow-up turn it into a plan phase (see the last step of this module), so a later Implement phase records it. If you deferred every finding, skip the prompt and just re-run the checks.',
              vi: 'Đây là một bản sửa nhanh làm trực tiếp, nên nó không được ghi vào changes log. Một bản sửa lớn hoặc rủi ro không phải việc của một prompt nhanh: hãy để sau và để Follow-up biến nó thành một phase kế hoạch (xem bước cuối của module này), để một phase Implement sau đó ghi lại nó. Nếu bạn đã để sau mọi phát hiện, hãy bỏ qua prompt và chỉ chạy lại các bước kiểm tra.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot changes only the files needed for the accepted findings and tells you what it changed for each one. If a fix does not work, say what you saw and ask again.',
              vi: 'Copilot chỉ thay đổi các tệp cần thiết cho những phát hiện đã chấp nhận và cho bạn biết đã đổi gì cho từng phát hiện. Nếu một bản sửa chưa hiệu quả, hãy nói bạn thấy gì rồi nhờ lại.'
            }
          },
          {
            type: 'check',
            id: 'review-fix-accepted-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the fix prompt for my accepted findings, or I deferred every finding and chose to fix nothing.',
              vi: 'Tôi đã gửi prompt sửa lỗi cho các phát hiện đã chấp nhận, hoặc tôi đã để sau mọi phát hiện và chọn không sửa gì.'
            }
          },
          {
            type: 'check',
            id: 'review-fix-accepted-recheck',
            kind: 'verify',
            label: {
              en: 'I went through all ' + total + ' acceptance items again and they still pass.',
              vi: 'Tôi đã đi qua lại cả ' + total + ' mục nghiệm thu và chúng vẫn đạt.'
            }
          }
        ]
      },
      {
        id: 'review-commit-fixes',
        title: { en: 'Commit the fixes', vi: 'Commit các bản sửa' },
        why: {
          en: 'A second commit keeps the review fixes separate from the first build.',
          vi: 'Một commit thứ hai giữ các bản sửa sau review tách biệt với bản dựng đầu tiên.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'If Copilot changed files, save the fixes in a new commit. If you deferred every finding, nothing changed and you can skip the commit command.',
              vi: 'Nếu Copilot đã thay đổi tệp, hãy lưu các bản sửa vào một commit mới. Nếu bạn đã để sau mọi phát hiện, không có gì thay đổi và bạn có thể bỏ qua lệnh commit.'
            }
          },
          { type: 'command', label: { en: 'See what changed', vi: 'Xem những gì đã thay đổi' }, ref: 'gitStatus' },
          {
            type: 'command',
            label: { en: 'Commit the fixes', vi: 'Commit các bản sửa' },
            value: 'git commit -am "fix: address review findings"'
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: '`-am` only picks up files Git already tracks. If `git status` lists new files (other than `.copilot-tracking/`), run `git add -A` first.',
              vi: '`-am` chỉ lấy các tệp Git đã theo dõi. Nếu `git status` liệt kê tệp mới (ngoài `.copilot-tracking/`), hãy chạy `git add -A` trước.'
            }
          },
          { type: 'command', label: { en: 'Look at the history', vi: 'Xem lại lịch sử' }, ref: 'gitLog' },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` shows your first commit and, if you fixed something, a second commit with a `fix:` message. Your messages may differ.',
              vi: '`git log --oneline` hiển thị commit đầu tiên của bạn và, nếu bạn đã sửa gì đó, một commit thứ hai với thông điệp `fix:`. Thông điệp của bạn có thể khác.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: '`.copilot-tracking/` must not appear in `git status`. If `git commit` fails with `Author identity unknown`, set your Git identity as in [Module 1](#prereqs) and commit again.',
              vi: '`.copilot-tracking/` không được xuất hiện trong `git status`. Nếu `git commit` báo lỗi `Author identity unknown`, hãy đặt danh tính Git như ở [Module 1](#prereqs) rồi commit lại.'
            }
          },
          {
            type: 'check',
            id: 'review-commit-fixes-committed',
            kind: 'requirement',
            label: {
              en: 'I committed my fixes, or I had nothing to commit because I deferred every finding.',
              vi: 'Tôi đã commit các bản sửa, hoặc tôi không có gì để commit vì đã để sau mọi phát hiện.'
            }
          },
          {
            type: 'check',
            id: 'review-commit-fixes-clean',
            kind: 'verify',
            label: {
              en: '`git status` shows a clean working tree and does not list `.copilot-tracking/`.',
              vi: '`git status` cho thấy thư mục làm việc sạch và không liệt kê `.copilot-tracking/`.'
            }
          }
        ]
      },
      {
        id: 'review-refine',
        optional: true,
        title: { en: 'Optional: simplify with phase=refine', vi: 'Tùy chọn: đơn giản hóa với phase=refine' },
        why: {
          en: 'Refine looks for what you can take away, so the app stays small and easy to read.',
          vi: 'Refine tìm những thứ bạn có thể bỏ đi, để ứng dụng luôn nhỏ gọn và dễ đọc.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Optional refinement card with Refine and View, and the finding cards, were also seen in the Copilot app\'s sample session, which shows an acceptance finding. The Request and Disable controls and the `RF-xxx` layout (Current state, Remove or rework) come from the guide. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Thẻ Optional refinement với Refine và View, cùng các thẻ phát hiện, cũng đã được xem trong phiên mẫu của ứng dụng Copilot, phiên này hiển thị một phát hiện nghiệm thu. Các nút Request và Disable và bố cục `RF-xxx` (Current state, Remove or rework) lấy từ hướng dẫn. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Refine is an optional phase that looks for ways to simplify: code, files or text you can remove, merge or shorten. It is subtractive, so it is not the place to add features.',
              vi: 'Refine là một phase tùy chọn tìm cách đơn giản hóa: code, tệp hoặc văn bản có thể bỏ, gộp hoặc rút gọn. Nó mang tính cắt bớt, nên không phải nơi để thêm tính năng.'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Paste the prompt below and send it.',
                vi: 'Dán prompt bên dưới và gửi đi.'
              },
              {
                en: 'Read the suggestions. They are numbered `RF-001`, `RF-002` and so on.',
                vi: 'Đọc các đề xuất. Chúng được đánh số `RF-001`, `RF-002`, v.v.'
              },
              {
                en: 'Decide for each one whether to apply it or skip it, just as you did for the `RV-xxx` findings.',
                vi: 'Quyết định cho từng đề xuất là áp dụng hay bỏ qua, giống như bạn đã làm với các phát hiện `RV-xxx`.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Refine prompt', vi: 'Prompt refine' },
            text: {
              en: '{{skill:rpi}} phase=refine Refine the ' + Q.name + ' implementation. Read the plan under .copilot-tracking/plans/, the changes log and the review log, then look at the code in this folder. Suggest only ways to simplify: code, files or text that can be removed, merged or shortened without changing behavior. Report each suggestion as an RF finding. Do not edit source files.',
              vi: '{{skill:rpi}} phase=refine Tinh chỉnh bản triển khai ' + Q.name + '. Đọc kế hoạch trong .copilot-tracking/plans/, changes log và nhật ký review, rồi xem code trong thư mục này. Chỉ đề xuất cách đơn giản hóa: code, tệp hoặc văn bản có thể bỏ, gộp hoặc rút gọn mà không đổi hành vi. Báo cáo mỗi đề xuất dưới dạng một phát hiện RF. Không sửa các tệp nguồn.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot saves a refinement record (a file with `refinement` in its name) under `.copilot-tracking/reviews/logs/` and lists `RF-xxx` findings. Finding nothing worth removing is a good result.',
              vi: 'Copilot lưu một bản ghi refine (một tệp có `refinement` trong tên) trong `.copilot-tracking/reviews/logs/` và liệt kê các phát hiện `RF-xxx`. Không tìm thấy gì đáng bỏ cũng là một kết quả tốt.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to write the refinement record. Read each request. Treat `RF-xxx` findings like `RV-xxx` findings: decide first, change second. After any change, go through the acceptance list again and commit with a message such as `refactor: simplify quiz code`.',
              vi: 'Copilot có thể xin phép ghi bản ghi refine. Hãy đọc từng yêu cầu. Hãy xem các phát hiện `RF-xxx` như các phát hiện `RV-xxx`: quyết định trước, thay đổi sau. Sau bất kỳ thay đổi nào, hãy đi qua lại danh sách nghiệm thu và commit với thông điệp như `refactor: simplify quiz code`.'
            }
          },
          {
            type: 'text',
            text: T(
              'You run Refine with the prompt above and read its record in your editor. If your client offers the RPI Workflow canvas, the Review view also holds refinement: an **Optional refinement** card to ask for Refine, and `RF-xxx` findings that show **Current state** and **Remove or rework** side by side. The panel below shows the Review view. Its drawing shows an acceptance finding, so the refinement card and `RF-xxx` layout are described but not drawn.',
              'Bạn chạy Refine bằng prompt ở trên và đọc bản ghi của nó trong editor. Nếu client của bạn có canvas RPI Workflow, màn hình Review cũng chứa phần refine: một thẻ **Optional refinement** để yêu cầu Refine, và các phát hiện `RF-xxx` hiển thị **Current state** và **Remove or rework** cạnh nhau. Panel bên dưới cho thấy màn hình Review. Hình vẽ của nó là một phát hiện nghiệm thu, nên thẻ refine và bố cục `RF-xxx` được mô tả chứ không được vẽ.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review view: optional refinement', 'Màn hình Review: refine tùy chọn'),
            role: T(
              'It is where optional refinement sits next to the acceptance review, in one view. Use it to ask for Refine and to read the simplification findings the way you read the `RV-xxx` ones.',
              'Đây là nơi refine tùy chọn nằm cạnh lần review nghiệm thu, trong cùng một màn hình. Dùng nó để yêu cầu Refine và đọc các phát hiện đơn giản hóa giống cách bạn đọc các phát hiện `RV-xxx`.'
            ),
            scene: 'canvas-review',
            parts: [
              {
                n: 1,
                label: T('Assessment and optional refinement', 'Phần đánh giá và refine tùy chọn'),
                text: T(
                  'The assessment band, with how each review ran and its depth. The **Optional refinement** card sits in this area: **Refine** and **View** in the sample session, and Request or Disable in the guide. It is not drawn.',
                  'Dải đánh giá, với cách mỗi lần review chạy và độ sâu của nó. Thẻ **Optional refinement** nằm ở khu vực này: **Refine** và **View** trong phiên mẫu, và Request hoặc Disable trong hướng dẫn. Nó không được vẽ.'
                )
              },
              {
                n: 2,
                label: T('A finding', 'Một phát hiện'),
                text: T(
                  'The drawing shows an acceptance finding with **Expected** and **Observed**. An `RF-xxx` refinement finding shows **Current state** and **Remove or rework** in the same place.',
                  'Hình vẽ hiển thị một phát hiện nghiệm thu với **Expected** và **Observed**. Một phát hiện refine `RF-xxx` hiển thị **Current state** và **Remove or rework** ở cùng vị trí.'
                )
              },
              {
                n: 3,
                label: T('The decision beside it', 'Quyết định bên cạnh'),
                text: T(
                  'The card beside a finding gives the decision (`RD-xxx` for review, `FD-xxx` for refine) and where the work goes next.',
                  'Thẻ bên cạnh một phát hiện cho biết quyết định (`RD-xxx` cho review, `FD-xxx` cho refine) và công việc đi đâu tiếp theo.'
                )
              },
              {
                n: 4,
                label: T('Question this decision', 'Question this decision'),
                text: T(
                  '**Question this decision** starts a comment about that finding.',
                  '**Question this decision** bắt đầu một bình luận về phát hiện đó.'
                )
              }
            ],
            doIt: [
              T(
                'Run Refine with the prompt above and read your `RF-xxx` findings in the editor.',
                'Chạy Refine bằng prompt ở trên và đọc các phát hiện `RF-xxx` của bạn trong editor.'
              ),
              T(
                'On a canvas, use the **Optional refinement** card in the Review view to ask for Refine, then find a refinement finding and its decision card.',
                'Trên canvas, dùng thẻ **Optional refinement** trong màn hình Review để yêu cầu Refine, rồi tìm một phát hiện refine và thẻ quyết định của nó.'
              ),
              T(
                'Decide for each `RF-xxx` whether to apply or skip it. Use **Question this decision** if you want the agent to explain.',
                'Quyết định áp dụng hay bỏ qua cho từng `RF-xxx`. Dùng **Question this decision** nếu bạn muốn agent giải thích.'
              )
            ],
            fallback: T(
              'Stay in chat. Run the refine prompt above and read the refinement record under `.copilot-tracking/reviews/logs/`.',
              'Ở lại trong chat. Chạy prompt refine ở trên và đọc bản ghi refine trong `.copilot-tracking/reviews/logs/`.'
            )
          },
          {
            type: 'check',
            id: 'review-refine-file',
            kind: 'verify',
            label: {
              en: 'A refinement record exists under `.copilot-tracking/reviews/logs/`.',
              vi: 'Có một bản ghi refine trong `.copilot-tracking/reviews/logs/`.'
            }
          },
          {
            type: 'check',
            id: 'review-refine-decided',
            kind: 'requirement',
            label: {
              en: 'I decided for each `RF-xxx` finding whether to apply or skip it.',
              vi: 'Tôi đã quyết định áp dụng hay bỏ qua cho từng phát hiện `RF-xxx`.'
            }
          }
        ]
      },
      {
        id: 'review-walkthrough',
        optional: true,
        title: { en: 'Optional: walk through the code', vi: 'Tùy chọn: xem code cùng Copilot' },
        why: {
          en: 'A walkthrough helps you understand code you did not write by hand before you ship it or change it.',
          vi: 'Walkthrough giúp bạn hiểu code mà bạn không tự tay viết, trước khi phát hành hoặc thay đổi nó.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Walkthrough is a standalone RPI phase: Copilot explains the code and you ask questions. It saves a record under `.copilot-tracking/walkthroughs/` only if you record a decision or request a change.',
              vi: 'Walkthrough là một phase RPI độc lập: Copilot giải thích code và bạn đặt câu hỏi. Nó chỉ lưu một bản ghi trong `.copilot-tracking/walkthroughs/` khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Walkthrough prompt', vi: 'Prompt walkthrough' },
            text: {
              en: '{{skill:rpi}} phase=walkthrough Walk me through the ' + Q.name + ' code, starting with app.js. Explain how the app moves from one question to the next and how the score is kept. Go one section at a time and wait for my questions. Do not edit source files.',
              vi: '{{skill:rpi}} phase=walkthrough Dẫn tôi đi qua code của ' + Q.name + ', bắt đầu từ app.js. Giải thích cách ứng dụng chuyển từ câu này sang câu khác và cách tính điểm. Đi từng phần một và chờ câu hỏi của tôi. Không sửa các tệp nguồn.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot explains the code in small sections and waits for you. You see no new file unless you record a decision or request a change.',
              vi: 'Copilot giải thích code theo từng phần nhỏ và chờ bạn. Bạn sẽ không thấy tệp mới nào, trừ khi bạn ghi lại một quyết định hoặc yêu cầu một thay đổi.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Copilot may ask permission to read files or run a command to explain the code. Read each request before you allow it. Then try asking about one of the findings you deferred, for example: "Show me the code behind RV-002."',
              vi: 'Copilot có thể xin phép đọc tệp hoặc chạy một lệnh để giải thích code. Hãy đọc từng yêu cầu trước khi cho phép. Sau đó thử hỏi về một phát hiện bạn đã để sau, ví dụ: "Chỉ cho tôi đoạn code đứng sau RV-002."'
            }
          },
          {
            type: 'check',
            id: 'review-walkthrough-asked',
            kind: 'requirement',
            label: {
              en: 'I asked Copilot to walk me through part of the code and asked at least one question of my own.',
              vi: 'Tôi đã nhờ Copilot dẫn tôi đi qua một phần của code và tự đặt ít nhất một câu hỏi.'
            }
          },
          {
            type: 'check',
            id: 'review-walkthrough-explained',
            kind: 'verify',
            label: {
              en: 'Copilot\'s explanation names specific functions or files of my app.',
              vi: 'Lời giải thích của Copilot nêu tên các hàm hoặc tệp cụ thể trong ứng dụng của tôi.'
            }
          }
        ]
      },
      {
        id: 'review-follow-up',
        title: { en: 'Follow-up: close the loop', vi: 'Follow-up: khép vòng lặp' },
        why: {
          en: 'Follow-up makes sure a deferred finding is not forgotten: it goes back into planning.',
          vi: 'Follow-up đảm bảo một phát hiện được để sau không bị lãng quên: nó quay lại bước lập kế hoạch.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Follow-up view (ranked items, an optional item, Select as next loop and Skip, Loops in this session) was also seen in the Copilot app\'s sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Follow-up (các mục được xếp hạng, một mục tùy chọn, Select as next loop và Skip, Loops in this session) cũng đã được xem trong phiên mẫu của ứng dụng Copilot. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Follow-up is the last phase of the core loop: Plan, Implement, Review, Follow-up. For each finding you did not fix now, decide where it goes next.',
              vi: 'Follow-up là phase cuối của vòng lặp cốt lõi: Plan, Implement, Review, Follow-up. Với mỗi phát hiện bạn chưa sửa ngay, hãy quyết định nó đi đâu tiếp theo.'
            }
          },
          {
            type: 'table',
            head: [{ en: 'What you have', vi: 'Bạn đang có' }, { en: 'Where it goes', vi: 'Nó đi đâu' }],
            rows: [
              [
                { en: 'A finding you want to handle later (accepted or deferred), such as an `RV-xxx` or `RF-xxx`', vi: 'Một phát hiện bạn muốn xử lý sau (đã chấp nhận hoặc để sau), như `RV-xxx` hoặc `RF-xxx`' },
                { en: 'Back into planning: added to the saved plan as a new `Pxx` phase', vi: 'Quay lại bước lập kế hoạch: được thêm vào kế hoạch đã lưu thành một phase `Pxx` mới' }
              ],
              [
                { en: 'An evidence gap: you cannot tell whether the finding is real', vi: 'Một chỗ thiếu bằng chứng: bạn không biết phát hiện đó có thật không' },
                { en: 'Research (`phase=research`)', vi: 'Research (`phase=research`)' }
              ],
              [
                { en: 'A broader redesign', vi: 'Một thiết kế lại ở quy mô lớn hơn' },
                { en: 'A separate RPI session', vi: 'Một phiên RPI riêng' }
              ],
              [
                { en: 'Nothing left worth doing', vi: 'Không còn gì đáng làm' },
                { en: 'Close out cleanly', vi: 'Đóng việc gọn gàng' }
              ]
            ]
          },
          {
            type: 'steps',
            items: [
              {
                en: 'List the findings you did not fix now.',
                vi: 'Liệt kê các phát hiện bạn chưa sửa ngay.'
              },
              {
                en: 'Pick a route for each one from the table.',
                vi: 'Chọn một hướng đi cho từng phát hiện từ bảng trên.'
              },
              {
                en: 'For the findings that go back into planning, replace the placeholder in the prompt below with their IDs and send it.',
                vi: 'Với các phát hiện quay lại bước lập kế hoạch, thay phần giữ chỗ trong prompt bên dưới bằng ID của chúng rồi gửi đi.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Follow-up prompt', vi: 'Prompt Follow-up' },
            text: {
              en: '{{skill:rpi}} phase=plan Add the findings I deferred, or accepted but did not fix, to the saved ' + Q.name + ' plan: <RV and RF IDs>. Read them in the review log under .copilot-tracking/reviews/logs/. Append them as new Pxx phases that continue the existing numbering, one phase per finding or group of related findings, and cite the finding IDs. Keep the phases I already completed checked. Do not change any source files.',
              vi: '{{skill:rpi}} phase=plan Thêm các phát hiện tôi đã để sau, hoặc đã chấp nhận nhưng chưa sửa, vào kế hoạch ' + Q.name + ' đã lưu: <các ID RV và RF>. Đọc chúng trong nhật ký review ở .copilot-tracking/reviews/logs/. Nối chúng thành các phase Pxx mới, đánh số tiếp theo cách đánh số hiện có, mỗi phase cho một phát hiện hoặc một nhóm phát hiện liên quan, và ghi rõ ID của phát hiện. Giữ nguyên trạng thái đã đánh dấu hoàn thành của các phase tôi đã làm xong. Không thay đổi bất kỳ tệp nguồn nào.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot updates the saved plan: your findings appear as new `Pxx` phases after the ones you already completed, which stay checked. You do not implement them now: the loop is closed on paper, ready for the next round.',
              vi: 'Copilot cập nhật kế hoạch đã lưu: các phát hiện của bạn xuất hiện thành các phase `Pxx` mới nằm sau các phase bạn đã hoàn thành, những phase này vẫn được đánh dấu xong. Bạn chưa triển khai chúng ngay: vòng lặp đã khép lại trên giấy, sẵn sàng cho vòng tiếp theo.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to write to the plan file. Read each request. It should not touch your source files in this phase.',
              vi: 'Copilot có thể xin phép ghi vào tệp kế hoạch. Hãy đọc từng yêu cầu. Trong phase này nó không được đụng đến các tệp nguồn của bạn.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Nothing left to follow up? Skip the prompt and close out cleanly. You can still tick the checks below.',
              vi: 'Không còn gì để theo dõi? Hãy bỏ qua prompt và đóng việc gọn gàng. Bạn vẫn có thể tích các mục kiểm tra bên dưới.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'Next, the [Full workflow](#full) module runs the whole loop in one go for a "Best score" feature, and the [Specialist skills tour](#skills) runs specialist reviews on the app you committed.',
              vi: 'Tiếp theo, module [Quy trình đầy đủ](#full) chạy cả vòng lặp trong một lượt cho tính năng "Best score", và module [Tham quan các skill chuyên biệt](#skills) chạy các lần đánh giá chuyên biệt trên ứng dụng bạn đã commit.'
            }
          },
          {
            type: 'text',
            text: T(
              'You route each finding with the table and the prompt above. If your client offers the RPI Workflow canvas, a Follow-up view ranks the work that remains and lets you pick a route from there. The panel below shows that view. [The optional preview](#review-canvas-preview) opens it on the sample session.',
              'Bạn chọn hướng đi cho từng phát hiện bằng bảng và prompt ở trên. Nếu client của bạn có canvas RPI Workflow, màn hình Follow-up xếp hạng phần việc còn lại và cho bạn chọn hướng đi ngay tại đó. Panel bên dưới cho thấy màn hình này. [Bản xem trước tùy chọn](#review-canvas-preview) mở nó trên phiên mẫu.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Follow-up view', 'Màn hình Follow-up'),
            role: T(
              'It ranks the work that remains after Review. Required items keep the session open, and optional ones never block it.',
              'Nó xếp hạng phần việc còn lại sau Review. Các mục Required giữ phiên mở, còn các mục Optional không bao giờ chặn nó.'
            ),
            scene: 'canvas-followup',
            parts: [
              {
                n: 1,
                label: T('Ranked items', 'Các mục được xếp hạng'),
                text: T(
                  'The follow-ups are ranked, and a Required one comes first.',
                  'Các follow-up được xếp hạng, và mục Required đứng đầu.'
                )
              },
              {
                n: 2,
                label: T('An optional item', 'Một mục tùy chọn'),
                text: T(
                  'An Optional item never blocks closing the session.',
                  'Một mục Optional không bao giờ chặn việc đóng phiên.'
                )
              },
              {
                n: 3,
                label: T('Select or skip', 'Chọn hoặc bỏ qua'),
                text: T(
                  '**Select as next loop** and **Skip** each add a request for the agent, which waits in **Review and send** with your other input.',
                  '**Select as next loop** và **Skip** mỗi nút thêm một yêu cầu cho agent, yêu cầu này chờ trong **Review and send** cùng các ý kiến khác của bạn.'
                )
              },
              {
                n: 4,
                label: T('Loops in this session', 'Loops in this session'),
                text: T(
                  'Each loop the conversation worked on, parent first.',
                  'Mỗi vòng lặp mà cuộc hội thoại đã làm, vòng cha đứng đầu.'
                )
              }
            ],
            doIt: [
              T(
                'Route each finding you did not fix now with the table and the prompt above. That is a complete answer on its own.',
                'Chọn hướng đi cho từng phát hiện chưa sửa ngay bằng bảng và prompt ở trên. Chỉ cần vậy là một câu trả lời đầy đủ.'
              ),
              T(
                'In a Follow-up view, find the Required items first, then decide whether an Optional one is worth a loop.',
                'Trong màn hình Follow-up, tìm các mục Required trước, rồi quyết định xem một mục Optional có đáng một vòng lặp không.'
              ),
              T(
                'Use **Select as next loop** or **Skip**, then send the request from **Review and send**.',
                'Dùng **Select as next loop** hoặc **Skip**, rồi gửi yêu cầu từ **Review and send**.'
              )
            ],
            fallback: T(
              'Stay in chat. List your open findings, pick a route for each, and send the follow-up prompt above.',
              'Ở lại trong chat. Liệt kê các phát hiện còn mở, chọn một hướng đi cho từng phát hiện, và gửi prompt follow-up ở trên.'
            )
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các phase của RPI (tài liệu HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'review-follow-up-route',
            kind: 'requirement',
            label: {
              en: 'For each finding I did not fix now, I picked a route: a new `Pxx` phase, Research, a separate RPI session, or close out.',
              vi: 'Với mỗi phát hiện chưa sửa ngay, tôi đã chọn một hướng đi: phase `Pxx` mới, Research, một phiên RPI riêng, hoặc đóng việc.'
            }
          },
          {
            type: 'check',
            id: 'review-follow-up-explain',
            kind: 'verify',
            label: {
              en: 'I can say in one sentence what Follow-up does with a deferred finding.',
              vi: 'Tôi nói được trong một câu Follow-up làm gì với một phát hiện được để sau.'
            }
          },
          {
            type: 'check',
            id: 'review-follow-up-phases',
            kind: 'verify',
            label: {
              en: 'If I ran the follow-up prompt, the saved plan lists my findings as new `Pxx` phases.',
              vi: 'Nếu tôi đã chạy prompt follow-up, kế hoạch được lưu liệt kê các phát hiện của tôi thành các phase `Pxx` mới.'
            }
          }
        ]
      },
      {
        id: 'review-canvas-preview',
        optional: true,
        title: T('Optional: preview the Review and Follow-up views', 'Tùy chọn: xem trước các màn hình Review và Follow-up'),
        summary: T(
          'Open the RPI Workflow sample session at its Review and Follow-up stages to see findings, the agent\'s decisions and ranked follow-ups. Skip this step to stay in plain chat.',
          'Mở phiên mẫu của RPI Workflow ở các giai đoạn Review và Follow-up để xem các phát hiện, quyết định của agent và các follow-up được xếp hạng. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'Seeing the layout once makes the review log you read in the editor easier to follow.',
          'Xem bố cục một lần giúp bạn dễ theo dõi nhật ký review mà bạn đọc trong editor.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The sample session and its Review and Follow-up views were read in the Copilot app, and the claims about them follow the HVE canvas guide. The docs do not say whether a canvas you open follows a manual single-phase run, so this step is labelled by that weakest claim. The CLI and VS Code routes were not run.',
            'Phiên mẫu cùng các màn hình Review và Follow-up của nó đã được đọc trong ứng dụng Copilot, và các nhận định về chúng theo hướng dẫn canvas của HVE. Tài liệu không nói liệu canvas do bạn tự mở có theo dõi một lần chạy một phase thủ công hay không, nên bước này mang nhãn theo nhận định yếu nhất đó. Các cách dùng CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'This step is optional. Skip it if canvases are not available to you: nothing else depends on it.',
              'Bước này là tùy chọn. Hãy bỏ qua nếu bạn không dùng được canvas: không có gì khác phụ thuộc vào nó.'
            )
          },
          {
            type: 'text',
            text: T(
              'The RPI Workflow canvas comes with the `hve-core` plugin and has a made-up sample session. Open it next to your own work to see how Review is laid out: an assessment, a finding with Expected and Observed, the agent\'s decision, and then the ranked follow-ups.',
              'Canvas RPI Workflow đi kèm plugin `hve-core` và có một phiên mẫu giả lập. Hãy mở nó cạnh công việc của bạn để xem Review được trình bày thế nào: phần đánh giá, một phát hiện với Expected và Observed, quyết định của agent, rồi đến các follow-up được xếp hạng.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'The canvas shows the made-up sample, not your own run. A single-phase run such as `{{skill:rpi}} phase=review` does not open the canvas by itself, and the docs do not say that a canvas you open follows it. To read your own review log, use your editor or ask Copilot in chat.',
              'Canvas hiển thị phiên mẫu giả lập, không phải lần chạy của bạn. Một lần chạy một phase như `{{skill:rpi}} phase=review` không tự mở canvas, và tài liệu không nói rằng canvas do bạn mở sẽ theo dõi nó. Để đọc nhật ký review của chính bạn, hãy dùng editor hoặc hỏi Copilot trong chat.'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'text', text: H.app }],
              cli: [
                { type: 'text', text: H.cli },
                { type: 'command', label: T('Turn on experimental features in a running session', 'Bật tính năng thử nghiệm trong phiên đang chạy'), ref: 'cliExperimental' },
                {
                  type: 'text',
                  text: T(
                    'Where the canvas appears in a terminal client was not checked for this site. If you cannot find it, skip this step.',
                    'Vị trí canvas xuất hiện trong client terminal chưa được kiểm tra cho site này. Nếu không tìm thấy, hãy bỏ qua bước này.'
                  )
                }
              ],
              vscode: [
                { type: 'text', text: H.vscode },
                {
                  type: 'text',
                  text: T(
                    'The sample session in VS Code was not checked for this site. If it does not open, skip this step.',
                    'Phiên mẫu trong VS Code chưa được kiểm tra cho site này. Nếu nó không mở, hãy bỏ qua bước này.'
                  )
                }
              ]
            }
          },
          {
            type: 'steps',
            items: [
              T(
                'Ask Copilot to open the RPI Workflow canvas, then choose **Show the sample session**. It opens at its Implement stage.',
                'Nhờ Copilot mở canvas RPI Workflow, rồi chọn **Show the sample session**. Nó mở ở giai đoạn Implement.'
              ),
              T(
                'Send the request below to see the sample session at its Review stage.',
                'Gửi yêu cầu bên dưới để xem phiên mẫu ở giai đoạn Review.'
              ),
              T(
                'Read the view with the first numbered panel. Then ask for the Follow-up stage the same way, and read it with the second panel.',
                'Đọc màn hình bằng panel đánh số đầu tiên. Sau đó yêu cầu giai đoạn Follow-up theo cách tương tự và đọc nó bằng panel thứ hai.'
              )
            ]
          },
          {
            type: 'prompt',
            label: T('Ask for the Review stage', 'Yêu cầu giai đoạn Review'),
            text: T(
              'Show the RPI Workflow sample session at its Review stage.',
              'Hãy hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn Review.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Review view of the sample session', 'Màn hình Review của phiên mẫu'),
            role: T(
              'It is a made-up session you can read safely. It does not follow your own manual run, so your review log stays the one to read.',
              'Đây là một phiên giả lập mà bạn có thể đọc an toàn. Nó không theo dõi lần chạy thủ công của bạn, nên nhật ký review của bạn vẫn là bản để đọc.'
            ),
            scene: 'canvas-review',
            parts: [
              {
                n: 1,
                label: T('Assessment', 'Phần đánh giá'),
                text: T(
                  'How the review ran, and the counts of High, Medium and Low findings.',
                  'Lần review chạy thế nào, và số phát hiện mức High, Medium và Low.'
                )
              },
              {
                n: 2,
                label: T('Finding', 'Phát hiện'),
                text: T(
                  'A finding with **Expected** and **Observed** side by side.',
                  'Một phát hiện với **Expected** và **Observed** cạnh nhau.'
                )
              },
              {
                n: 3,
                label: T('The agent\'s decision', 'Quyết định của agent'),
                text: T(
                  'The decision for that finding, such as fixing it in Implement.',
                  'Quyết định cho phát hiện đó, chẳng hạn sửa trong Implement.'
                )
              },
              {
                n: 4,
                label: T('Question this decision', 'Question this decision'),
                text: T(
                  'Starts a comment about the finding.',
                  'Bắt đầu một bình luận về phát hiện.'
                )
              }
            ],
            doIt: [
              T(
                'Open the sample session and ask for its Review stage.',
                'Mở phiên mẫu và yêu cầu giai đoạn Review của nó.'
              ),
              T(
                'Find the four numbered parts, and compare one finding\'s Expected with its Observed.',
                'Tìm bốn phần được đánh số, và so sánh Expected với Observed của một phát hiện.'
              ),
              T(
                'Compare with your own review log in the editor.',
                'So sánh với nhật ký review của chính bạn trong editor.'
              )
            ],
            fallback: T(
              'Skip the canvas. Open your review log in the editor and look for the execution status, the outcome, and each `RV-xxx` finding.',
              'Bỏ qua canvas. Mở nhật ký review của bạn trong editor và tìm trạng thái thực thi, kết quả và từng phát hiện `RV-xxx`.'
            )
          },
          {
            type: 'prompt',
            label: T('Ask for the Follow-up stage', 'Yêu cầu giai đoạn Follow-up'),
            text: T(
              'Show the RPI Workflow sample session at its Follow-up stage.',
              'Hãy hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn Follow-up.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Follow-up view of the sample session', 'Màn hình Follow-up của phiên mẫu'),
            role: T(
              'It ranks the work that remains in the made-up session. Selecting or skipping an item there changes only the sample.',
              'Nó xếp hạng phần việc còn lại trong phiên giả lập. Chọn hoặc bỏ qua một mục ở đó chỉ ảnh hưởng đến phiên mẫu.'
            ),
            scene: 'canvas-followup',
            parts: [
              {
                n: 1,
                label: T('Ranked items', 'Các mục được xếp hạng'),
                text: T(
                  'The follow-ups in rank order, a Required one first.',
                  'Các follow-up theo thứ tự xếp hạng, mục Required đứng đầu.'
                )
              },
              {
                n: 2,
                label: T('An optional item', 'Một mục tùy chọn'),
                text: T(
                  'An Optional item never blocks the session.',
                  'Một mục Optional không bao giờ chặn phiên.'
                )
              },
              {
                n: 3,
                label: T('Select or skip', 'Chọn hoặc bỏ qua'),
                text: T(
                  '**Select as next loop** and **Skip** each add a request that waits in **Review and send**.',
                  '**Select as next loop** và **Skip** mỗi nút thêm một yêu cầu chờ trong **Review and send**.'
                )
              },
              {
                n: 4,
                label: T('Loops in this session', 'Loops in this session'),
                text: T(
                  'The loops the conversation worked on, parent first.',
                  'Các vòng lặp mà cuộc hội thoại đã làm, vòng cha đứng đầu.'
                )
              }
            ],
            doIt: [
              T(
                'Open the sample session and ask for its Follow-up stage.',
                'Mở phiên mẫu và yêu cầu giai đoạn Follow-up của nó.'
              ),
              T(
                'Find the Required item first, then the Optional one.',
                'Tìm mục Required trước, rồi đến mục Optional.'
              ),
              T(
                'Compare with the routes you picked in the Follow-up step.',
                'So sánh với các hướng đi bạn đã chọn ở bước Follow-up.'
              )
            ],
            fallback: T(
              'Skip the canvas. Use the table in the Follow-up step to route your own findings, and send its follow-up prompt.',
              'Bỏ qua canvas. Dùng bảng ở bước Follow-up để chọn hướng đi cho các phát hiện của chính bạn, và gửi prompt follow-up của bước đó.'
            )
          },
          {
            type: 'check',
            id: 'review-canvas-preview-opened',
            kind: 'requirement',
            label: T(
              'I opened the sample session\'s Review view, or I chose to stay in plain chat.',
              'Tôi đã mở màn hình Review của phiên mẫu, hoặc tôi chọn ở lại với chat thông thường.'
            )
          },
          {
            type: 'check',
            id: 'review-canvas-preview-sample',
            kind: 'verify',
            label: T(
              'The sample Review view shows an assessment, a finding with Expected and Observed, and the agent\'s decision.',
              'Màn hình Review của phiên mẫu hiển thị phần đánh giá, một phát hiện với Expected và Observed, và quyết định của agent.'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
