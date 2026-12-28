/* M9: tour of the specialist skills (code-review, security, accessibility, git-workflow) against HVE Quiz, plus a reference table of the other skills. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };
  var Q = HVE.spec.quiz;

  var skipNote = {
    type: 'callout',
    kind: 'note',
    title: { en: 'Skipping this step', vi: 'Bỏ qua bước này' },
    text: {
      en: 'If your Copilot plan or organization blocks this skill, use **Skip this step** and carry on. Nothing later depends on it.',
      vi: 'Nếu gói Copilot hoặc tổ chức của bạn chặn skill này, hãy dùng **Bỏ qua bước này** rồi đi tiếp. Các bước sau không phụ thuộc vào nó.'
    }
  };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'skills',
    group: 'hero',
    title: { en: 'Specialist skills tour', vi: 'Tham quan các skill chuyên biệt' },
    summary: {
      en: 'Run the code-review, security, accessibility and git-workflow skills against HVE Quiz, learn to read their reports, and see the other skills at a glance.',
      vi: 'Chạy các skill code-review, security, accessibility và git-workflow trên HVE Quiz, học cách đọc báo cáo của chúng, và xem lướt qua các skill còn lại.'
    },
    goal: T(
      'Run four specialist skills on HVE Quiz and learn to read their reports, their findings and their coverage limits.',
      'Chạy bốn skill chuyên biệt trên HVE Quiz và học cách đọc báo cáo, phát hiện và giới hạn phạm vi của chúng.'
    ),
    produces: [
      T('Review, security and accessibility reports under .copilot-tracking/', 'Các báo cáo review, security và accessibility trong .copilot-tracking/'),
      T('A proposed Conventional Commit message to read', 'Một thông điệp Conventional Commit được đề xuất để đọc')
    ],
    needs: [
      T('Module 8 done: HVE Quiz committed with Best score', 'Đã xong module 8: HVE Quiz đã commit cùng Best score'),
      T('A plan that allows each skill; skip any that is blocked', 'Một gói cho phép từng skill; bỏ qua skill nào bị chặn')
    ],
    done: [
      T('You can state one finding and one coverage limit per report', 'Bạn nêu được một phát hiện và một giới hạn phạm vi cho mỗi báo cáo'),
      T('Nothing was staged, committed or posted without your consent', 'Không có gì được staging, commit hay đăng khi chưa có sự đồng ý của bạn')
    ],
    facilitator: {
      minutes: 30,
      talkingPoints: [
        {
          en: 'RPI is one skill among many. The specialist skills each have their own modes, scopes and reports, and you reach for one when the question is narrower than a whole workflow.',
          vi: 'RPI chỉ là một skill trong nhiều skill. Mỗi skill chuyên biệt có chế độ, phạm vi và báo cáo riêng, và bạn dùng chúng khi câu hỏi hẹp hơn cả một quy trình.'
        },
        {
          en: 'A skill report is evidence to review, not a verdict. Humans stay accountable for what ships, and a finding only counts once someone has checked it.',
          vi: 'Báo cáo của skill là bằng chứng để xem xét, không phải phán quyết. Con người vẫn chịu trách nhiệm về những gì được phát hành, và một phát hiện chỉ có giá trị khi đã có người kiểm chứng.'
        },
        {
          en: 'Good reports state their coverage limits and do not claim tests passed unless results were captured. A static scan cannot settle keyboard behavior or what a screen reader announces, so those stay open until a person checks.',
          vi: 'Báo cáo tốt nêu rõ giới hạn phạm vi và không khẳng định test đã qua nếu chưa ghi nhận kết quả. Quét tĩnh không thể kết luận hành vi bàn phím hay nội dung trình đọc màn hình đọc ra, nên những điểm đó vẫn mở cho đến khi có người kiểm tra.'
        },
        {
          en: 'Skills that change Git, such as `git-workflow`, ask for explicit confirmation before every local-config, staging, commit, push or remote change. Read the proposal before you confirm.',
          vi: 'Các skill thay đổi Git, như `git-workflow`, xin xác nhận rõ ràng trước mỗi thay đổi cấu hình cục bộ, staging, commit, push hoặc thao tác từ xa. Hãy đọc đề xuất trước khi xác nhận.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room for one finding they disagreed with, and how they decided it was wrong or right.',
          vi: 'Điểm kiểm tra: hỏi cả lớp về một phát hiện họ không đồng ý, và họ đã quyết định nó đúng hay sai bằng cách nào.'
        },
        {
          en: 'Checkpoint: ask the room which coverage limits their reports stated, and which limit worries them most.',
          vi: 'Điểm kiểm tra: hỏi cả lớp những giới hạn phạm vi nào được nêu trong báo cáo của họ, và giới hạn nào khiến họ lo nhất.'
        },
        {
          en: 'Checkpoint: ask the room which skill they would add first to their own team routine, and who signs off on its result.',
          vi: 'Điểm kiểm tra: hỏi cả lớp skill nào họ sẽ thêm đầu tiên vào quy trình của nhóm mình, và ai là người duyệt kết quả của nó.'
        }
      ]
    },
    steps: [
      {
        id: 'skills-orient',
        title: { en: 'Read skill reports with care', vi: 'Đọc báo cáo của skill một cách cẩn trọng' },
        why: {
          en: 'The skills write reports, and you decide what to do with them.',
          vi: 'Các skill viết báo cáo, còn bạn quyết định làm gì với chúng.'
        },
        verification: {
          status: 'alpha',
          note: T(
            'The VS Code plugin-prefixed names, `copilot skill list` and the skill reference match the HVE docs. Typing `/` or opening the skill picker in the App is worded differently across the docs and was not run.',
            'Các tên skill có tiền tố plugin ở VS Code, `copilot skill list` và tài liệu skill khớp với tài liệu HVE. Việc gõ `/` hoặc mở bộ chọn skill ở App được diễn đạt khác nhau giữa các tài liệu và chưa được chạy thử.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'In this module you run four specialist skills against the HVE Quiz you built, so you can judge every result yourself. Keep these four ideas in mind.',
              vi: 'Trong module này bạn chạy bốn skill chuyên biệt trên HVE Quiz do chính bạn xây dựng, nên có thể tự đánh giá mọi kết quả. Hãy nhớ bốn ý sau.'
            }
          },
          {
            type: 'list',
            items: [
              { en: 'A report is evidence to review, not a verdict. You stay accountable for what you ship.', vi: 'Báo cáo là bằng chứng để xem xét, không phải phán quyết. Bạn vẫn chịu trách nhiệm về những gì mình phát hành.' },
              { en: 'Skills state their coverage limits. A report that says what it did not check or run is doing its job.', vi: 'Các skill nêu rõ giới hạn phạm vi. Một báo cáo nói rõ điều gì nó chưa kiểm tra hoặc chưa chạy là đang làm đúng việc.' },
              { en: 'A skill does not claim tests passed unless it captured the results.', vi: 'Skill không khẳng định test đã qua nếu nó chưa ghi nhận được kết quả.' },
              { en: 'Reports are saved as files under `.copilot-tracking/`, so you can reopen and re-read them later.', vi: 'Báo cáo được lưu thành tệp trong `.copilot-tracking/`, nên bạn có thể mở lại và đọc lại sau.' }
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Skipping a skill', vi: 'Bỏ qua một skill' },
            text: {
              en: 'If your Copilot plan or organization blocks a skill, use **Skip this step** on that step and carry on. You can still read the reference table at the end.',
              vi: 'Nếu gói Copilot hoặc tổ chức của bạn chặn một skill, hãy dùng **Bỏ qua bước này** ở bước đó rồi đi tiếp. Bạn vẫn đọc được bảng tham chiếu ở cuối module.'
            }
          },
          {
            type: 'steps',
            items: [
              { en: 'Open your `hve-quiz` folder in your client and start a new chat.', vi: 'Mở thư mục `hve-quiz` trong client của bạn và bắt đầu một cuộc chat mới.' },
              { en: 'Check that the four skills are available.', vi: 'Kiểm tra bốn skill có sẵn.' }
            ]
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'text',
                  text: {
                    en: 'In the Copilot App, open the skill picker or type `/`, and look for `code-review`, `security`, `accessibility` and `git-workflow`.',
                    vi: 'Trong Copilot App, mở bộ chọn skill hoặc gõ `/`, rồi tìm `code-review`, `security`, `accessibility` và `git-workflow`.'
                  }
                }
              ],
              cli: [
                { type: 'command', label: { en: 'List the skills Copilot CLI can see', vi: 'Liệt kê các skill Copilot CLI nhìn thấy' }, ref: 'cliSkillList' }
              ],
              vscode: [
                {
                  type: 'text',
                  text: {
                    en: 'In VS Code, make sure the chat session target is **Copilot**, type `/` in the chat, and look for `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility` and `hve-core:git-workflow`. If you installed focused plugins instead of All, the prefixes are `hve-base:`, `hve-trust-and-safety:` and `hve-delivery:`.',
                    vi: 'Trong VS Code, hãy chắc chắn đích của phiên chat là **Copilot**, gõ `/` trong khung chat, rồi tìm `hve-core:code-review`, `hve-core:security`, `hve-core:accessibility` và `hve-core:git-workflow`. Nếu bạn cài các plugin riêng lẻ thay vì All, các tiền tố là `hve-base:`, `hve-trust-and-safety:` và `hve-delivery:`.'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'A skill missing from the list usually means the plugin is not loaded in this session. Start a new session, or see the [install module](#install) and the troubleshooting guide.',
              vi: 'Một skill thiếu trong danh sách thường nghĩa là plugin chưa được nạp trong phiên này. Hãy bắt đầu một phiên mới, hoặc xem [module cài đặt](#install) và hướng dẫn xử lý sự cố.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE Core skills reference', vi: 'Tài liệu tham chiếu các skill của HVE Core' }, url: U('urlSkills') },
              { label: { en: 'HVE Core troubleshooting', vi: 'Xử lý sự cố HVE Core' }, url: U('urlTroubleshooting') }
            ]
          },
          {
            type: 'check',
            id: 'skills-orient-new-chat',
            kind: 'requirement',
            label: { en: 'I opened `hve-quiz` in a new chat session.', vi: 'Tôi đã mở `hve-quiz` trong một phiên chat mới.' }
          },
          {
            type: 'check',
            id: 'skills-orient-listed',
            kind: 'verify',
            label: { en: 'I can see `code-review`, `security`, `accessibility` and `git-workflow` in my client.', vi: 'Tôi thấy `code-review`, `security`, `accessibility` và `git-workflow` trong client của mình.' }
          }
        ]
      },
      {
        id: 'skills-code-review',
        title: { en: 'Review HVE Quiz with code-review', vi: 'Review HVE Quiz bằng code-review' },
        why: {
          en: 'A review against the first commit shows your quiz through the eyes of a fresh reviewer, including the security and accessibility angles you opt into.',
          vi: 'Một lượt review so với commit đầu tiên cho thấy chiếc quiz của bạn qua mắt một người review mới, kể cả các góc nhìn bảo mật và khả năng truy cập mà bạn chọn bật.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE Code Review canvas guide and the code-review skill reference, which names a commit, a branch comparison and staged or unstaged local changes as review scopes. The stage rail, the coverage board and the Needs you counter were seen in the Copilot app\'s sample review. A real review of your own repository was not opened in the canvas, and the CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas Code Review của HVE và tài liệu skill code-review, nơi nêu một commit, một phép so sánh nhánh và các thay đổi cục bộ đã staging hoặc chưa staging là các phạm vi review. Thanh giai đoạn, coverage board và bộ đếm Needs you đã được xem trong lượt review mẫu của ứng dụng Copilot. Một lượt review thật trên repository của bạn chưa được mở trong canvas, và client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Find the hash of your first commit. `git log --oneline` lists the newest commit first, so the first commit is the last line.', vi: 'Tìm mã hash của commit đầu tiên. `git log --oneline` liệt kê commit mới nhất trước, nên commit đầu tiên nằm ở dòng cuối.' },
              { en: 'Paste the prompt below and replace `<first-commit-hash>` with that hash.', vi: 'Dán prompt bên dưới và thay `<first-commit-hash>` bằng mã hash đó.' },
              { en: 'If you have uncommitted work instead, replace the whole "compared with" sentence with: review my staged and unstaged local changes. The skill can review a commit, a branch comparison, or staged, unstaged or combined local changes, so say which one you mean.', vi: 'Nếu bạn có thay đổi chưa commit, hãy thay cả câu "so với" bằng: review các thay đổi cục bộ đã staging và chưa staging của tôi. Skill có thể review một commit, một phép so sánh nhánh, hoặc các thay đổi cục bộ đã staging, chưa staging hay gộp cả hai, nên hãy nói rõ bạn muốn loại nào.' }
            ]
          },
          { type: 'command', label: { en: 'Find your first commit', vi: 'Tìm commit đầu tiên' }, ref: 'gitLog' },
          {
            type: 'prompt',
            label: { en: 'Code review prompt', vi: 'Prompt code review' },
            text: {
              en: '{{skill:code-review}} Review the committed ' + Q.name + ' in this repository compared with its first commit <first-commit-hash>. Do the functional review, and also request the security and accessibility vectors. Write the review report and list its coverage limits. Do not stage, commit or post anything.',
              vi: '{{skill:code-review}} Review ' + Q.name + ' đã commit trong repository này, so với commit đầu tiên của nó <first-commit-hash>. Thực hiện review chức năng, và yêu cầu thêm các vector security và accessibility. Ghi báo cáo review và liệt kê các giới hạn phạm vi của nó. Không staging, commit hay đăng bất cứ thứ gì.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The first commit already holds the original quiz, so this review covers what changed after it, such as Best score. To review the files as they are now, ask it to review the `hve-quiz` code instead. Add `mode=guided` if you want to choose the review areas yourself.',
              vi: 'Commit đầu tiên đã chứa chiếc quiz ban đầu, nên lượt review này bao phủ những gì thay đổi sau đó, chẳng hạn Best score. Để review các tệp ở trạng thái hiện tại, hãy yêu cầu nó review mã trong `hve-quiz`. Thêm `mode=guided` nếu bạn muốn tự chọn các mảng review.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'This skill keeps your source and Git read-only and asks for consent before it stages or posts anything. Still read every approval prompt before you accept it.',
              vi: 'Skill này giữ mã nguồn và Git ở chế độ chỉ đọc, và xin phép trước khi staging hoặc đăng bất cứ thứ gì. Dù vậy, hãy đọc từng yêu cầu cấp quyền trước khi đồng ý.'
            }
          },
          {
            type: 'text',
            text: T(
              'When your client offers canvases, `{{skill:code-review}}` opens the Code Review canvas beside the chat by itself. Without canvases, the review runs in chat with the same evidence, and the report on disk is the same. The canvas never edits your source, posts comments, submits or approves reviews, resolves threads or merges pull requests. It records your feedback in `feedback.json` in the review folder.',
              'Khi client của bạn có canvas, `{{skill:code-review}}` tự mở canvas Code Review bên cạnh khung chat. Không có canvas thì review chạy trong chat với cùng bằng chứng, và báo cáo trên đĩa vẫn như nhau. Canvas không bao giờ sửa mã nguồn của bạn, đăng bình luận, gửi hoặc duyệt review, đóng thread hay merge pull request. Nó ghi phản hồi của bạn vào `feedback.json` trong thư mục review.'
            )
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Capture, Review, Outcome', 'Capture, Review, Outcome'),
            role: T(
              'It shows how far the review has got and which areas each reviewer has covered.',
              'Nó cho thấy review đã đi đến đâu và mỗi reviewer đã bao phủ những khu vực nào.'
            ),
            scene: 'codereview-stages',
            parts: [
              {
                n: 1,
                label: T('Stage rail', 'Thanh giai đoạn'),
                text: T(
                  '**Capture**, **Review** and **Outcome**, each marked Done, In progress, Not started or Needs attention. Keys `1` to `3` switch between them.',
                  '**Capture**, **Review** và **Outcome**, mỗi giai đoạn được đánh dấu Done, In progress, Not started hoặc Needs attention. Phím `1` đến `3` để chuyển qua lại.'
                )
              },
              {
                n: 2,
                label: T('Coverage board', 'Coverage board'),
                text: T(
                  'Lanes for **Needs review**, **In progress** and **Reviewed**, so you can see which areas are done.',
                  'Các làn **Needs review**, **In progress** và **Reviewed**, để bạn thấy khu vực nào đã xong.'
                )
              },
              {
                n: 3,
                label: T('A card in Reviewed', 'Một thẻ trong Reviewed'),
                text: T(
                  '**Reviewed** means every required perspective finished its files. It is not human approval.',
                  '**Reviewed** nghĩa là mọi góc nhìn bắt buộc đã xong các tệp của nó. Đó không phải sự duyệt của con người.'
                )
              },
              {
                n: 4,
                label: T('Needs you', 'Needs you'),
                text: T(
                  'Counts the High and Critical findings you have not marked as seen yet.',
                  'Đếm các phát hiện High và Critical mà bạn chưa đánh dấu là đã xem.'
                )
              }
            ],
            doIt: [
              T('Run the prompt above and look beside the chat for the Code Review canvas.', 'Chạy prompt phía trên và nhìn bên cạnh khung chat xem canvas Code Review có mở không.'),
              T('Check which stage is active and which lane your areas are in.', 'Kiểm tra giai đoạn nào đang chạy và các khu vực của bạn đang ở làn nào.')
            ],
            fallback: T(
              'Skip the canvas. Open `review.md` in the review folder, or ask Copilot in chat to list the findings, the areas reviewed and the coverage limits.',
              'Bỏ qua canvas. Mở `review.md` trong thư mục review, hoặc nhờ Copilot trong chat liệt kê các phát hiện, các khu vực đã review và các giới hạn phạm vi.'
            )
          },
          skipNote,
          {
            type: 'expect',
            scene: 'review-findings',
            text: {
              en: 'A report at `.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md` with findings and a section on coverage limits. If no tests were run, expect the report to say so rather than claim tests passed. Your wording and file name may differ.',
              vi: 'Một báo cáo tại `.copilot-tracking/reviews/code-reviews/<date>/<review-id>/review.md` có các phát hiện và một phần về giới hạn phạm vi. Nếu không có test nào được chạy, hãy mong báo cáo nói rõ điều đó thay vì khẳng định test đã qua. Cách diễn đạt và tên tệp của bạn có thể khác.'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'code-review skill', vi: 'Skill code-review' }, url: U('urlSkillCodeReview') }]
          },
          {
            type: 'check',
            id: 'skills-code-review-run',
            kind: 'requirement',
            label: { en: 'I ran code-review with my first commit hash and asked for the security and accessibility vectors.', vi: 'Tôi đã chạy code-review với mã hash commit đầu tiên và yêu cầu các vector security và accessibility.' }
          },
          {
            type: 'check',
            id: 'skills-code-review-report',
            kind: 'verify',
            label: { en: 'A code review report exists under `.copilot-tracking/reviews/code-reviews/`.', vi: 'Có một báo cáo code review trong `.copilot-tracking/reviews/code-reviews/`.' }
          },
          {
            type: 'check',
            id: 'skills-code-review-limit',
            kind: 'verify',
            label: { en: 'I can state one finding from the report and one limit of what it covered or ran.', vi: 'Tôi nêu được một phát hiện trong báo cáo và một giới hạn về những gì nó đã bao phủ hoặc đã chạy.' }
          }
        ]
      },
      {
        id: 'skills-security',
        title: { en: 'Run a security review of the quiz', vi: 'Chạy review bảo mật cho chiếc quiz' },
        why: {
          en: 'Even a small client-side app shows how a security report separates what it checked from what it could not.',
          vi: 'Ngay cả một ứng dụng nhỏ chạy phía client cũng cho thấy một báo cáo bảo mật tách bạch điều đã kiểm tra với điều không thể kiểm tra.'
        },
        verification: {
          status: 'documented',
          note: T(
            'The note about security as an opt-in vector of the Code Review canvas comes from the HVE Code Review canvas guide. It was not run in this lab: the `+ security` request buttons were not clicked on screen. The `security` skill steps below are unchanged.',
            'Ghi chú về security như một vector tùy chọn của canvas Code Review lấy từ hướng dẫn canvas Code Review của HVE. Nó chưa được chạy trong bài thực hành này: các nút yêu cầu `+ security` chưa được bấm trên màn hình. Các bước của skill `security` bên dưới không đổi.'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `hve-quiz` so the review starts from a clean context.', vi: 'Bắt đầu một cuộc chat mới trong `hve-quiz` để lượt review bắt đầu từ ngữ cảnh sạch.' },
              { en: 'Paste the prompt below and send it. `scope=.` means the current folder, which is `hve-quiz`.', vi: 'Dán prompt bên dưới và gửi đi. `scope=.` nghĩa là thư mục hiện tại, tức `hve-quiz`.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Security review prompt', vi: 'Prompt review bảo mật' },
            text: {
              en: '{{skill:security}} mode=review scope=. assess how the app builds the page from data and handles input, how it uses localStorage, and whether it contains secrets or makes network calls. Write a report and state your coverage limits.',
              vi: '{{skill:security}} mode=review scope=. đánh giá cách ứng dụng dựng trang từ dữ liệu và xử lý đầu vào, cách nó dùng localStorage, và liệu nó có chứa bí mật hay gọi mạng không. Viết một báo cáo và nêu rõ các giới hạn phạm vi của bạn.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'The `security` skill has other modes too: `planning`, `drift`, `tm7` and `code-scanning`. This lab only uses `review`. It does defensive framework reviews and runs read-only in isolated subagents, so it should not edit `hve-quiz`.',
              vi: 'Skill `security` còn có các chế độ khác: `planning`, `drift`, `tm7` và `code-scanning`. Bài thực hành này chỉ dùng `review`. Nó thực hiện các lượt review phòng thủ theo khung chuẩn và chạy chỉ đọc trong các subagent tách biệt, nên không được sửa `hve-quiz`.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Read each approval prompt before you accept it. A review should only need to read files.',
              vi: 'Hãy đọc từng yêu cầu cấp quyền trước khi đồng ý. Một lượt review chỉ cần đọc tệp.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Security inside a code review', 'Security trong một lượt code review'),
            text: T(
              'Security is also an opt-in vector of [code-review](#skills-code-review). In the Code Review canvas you can request it for a selected area (`+ security`) and then use **Review and send**. In plain chat, say which area you want reviewed for security. The findings carry a `security` vector pill.',
              'Security cũng là một vector tùy chọn của [code-review](#skills-code-review). Trong canvas Code Review, bạn có thể yêu cầu nó cho một khu vực đã chọn (`+ security`) rồi dùng **Review and send**. Trong chat thông thường, hãy nói rõ khu vực nào bạn muốn review bảo mật. Các phát hiện mang nhãn vector `security`.'
            )
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'A security report under `.copilot-tracking/` with findings for `hve-quiz` and a statement of what it could not check. The exact folder and file name depend on your HVE Core version. A small app may get few findings, and that is fine.',
              vi: 'Một báo cáo bảo mật trong `.copilot-tracking/` với các phát hiện cho `hve-quiz` và phần nêu rõ điều nó không thể kiểm tra. Thư mục và tên tệp cụ thể phụ thuộc vào phiên bản HVE Core của bạn. Một ứng dụng nhỏ có thể có ít phát hiện, và điều đó hoàn toàn bình thường.'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'security skill', vi: 'Skill security' }, url: U('urlSkillSecurity') }]
          },
          {
            type: 'check',
            id: 'skills-security-run',
            kind: 'requirement',
            label: { en: 'I ran security in review mode on my `hve-quiz` folder.', vi: 'Tôi đã chạy security ở chế độ review trên thư mục `hve-quiz` của mình.' }
          },
          {
            type: 'check',
            id: 'skills-security-report',
            kind: 'verify',
            label: { en: 'The skill printed the path of a security report it saved.', vi: 'Skill đã in ra đường dẫn của một báo cáo bảo mật mà nó đã lưu.' }
          },
          {
            type: 'check',
            id: 'skills-security-limit',
            kind: 'verify',
            label: { en: 'I can state one finding from the report and one limit of what it covered.', vi: 'Tôi nêu được một phát hiện trong báo cáo và một giới hạn về những gì nó đã bao phủ.' }
          }
        ]
      },
      {
        id: 'skills-accessibility',
        title: { en: 'Plan accessibility checks for the quiz', vi: 'Lập kế hoạch kiểm tra khả năng truy cập cho chiếc quiz' },
        why: {
          en: 'Accessibility depends on what a person experiences, so this skill shows how a report names what only a human can verify.',
          vi: 'Khả năng truy cập phụ thuộc vào trải nghiệm của con người, nên skill này cho thấy một báo cáo nêu ra những gì chỉ con người mới kiểm chứng được.'
        },
        verification: {
          status: 'documented',
          note: T(
            'The note about accessibility as an opt-in vector of the Code Review canvas comes from the HVE Code Review canvas guide. It was not run in this lab: the `+ accessibility` request buttons were not clicked on screen. The `accessibility` skill steps below are unchanged.',
            'Ghi chú về accessibility như một vector tùy chọn của canvas Code Review lấy từ hướng dẫn canvas Code Review của HVE. Nó chưa được chạy trong bài thực hành này: các nút yêu cầu `+ accessibility` chưa được bấm trên màn hình. Các bước của skill `accessibility` bên dưới không đổi.'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `hve-quiz`.', vi: 'Bắt đầu một cuộc chat mới trong `hve-quiz`.' },
              { en: 'Paste the prompt below and send it. It uses `planning` mode and `scope=.` (the current folder), so nothing is probed or run.', vi: 'Dán prompt bên dưới và gửi đi. Nó dùng chế độ `planning` và `scope=.` (thư mục hiện tại), nên không có gì bị thăm dò hay chạy.' },
              { en: 'This skill works in stages, so Copilot may ask a few discovery questions first. Answer them briefly, or say "use sensible defaults for a small static app".', vi: 'Skill này làm việc theo từng giai đoạn, nên Copilot có thể hỏi vài câu khám phá trước. Hãy trả lời ngắn gọn, hoặc nói "dùng các giá trị mặc định hợp lý cho một ứng dụng tĩnh nhỏ".' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Accessibility planning prompt', vi: 'Prompt lập kế hoạch accessibility' },
            text: {
              en: '{{skill:accessibility}} mode=planning scope=. map WCAG 2.2 AA criteria, keyboard flows, and manual assistive-technology verification needs for the quiz before running any probes. Write a report and state your coverage limits.',
              vi: '{{skill:accessibility}} mode=planning scope=. lập bản đồ các tiêu chí WCAG 2.2 AA, luồng thao tác bàn phím và những việc cần kiểm chứng thủ công bằng công nghệ hỗ trợ cho chiếc quiz, trước khi chạy bất kỳ probe nào. Viết một báo cáo và nêu rõ các giới hạn phạm vi của bạn.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'The quiz promises that answers work with Tab, Enter or Space and show a visible focus outline. When the report lists a manual check, do one yourself and compare.',
              vi: 'Chiếc quiz hứa rằng có thể trả lời bằng Tab, Enter hoặc Space và có viền focus nhìn thấy rõ. Khi báo cáo liệt kê một kiểm tra thủ công, hãy tự làm một kiểm tra và so sánh.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'A static scan cannot settle keyboard behavior or what a screen reader announces, so inconclusive results stay `cantTell`. Probes need authorized targets, and none of this replaces qualified human review. Other modes: `review`, `coverage`, `probe` and `verify-intent`.',
              vi: 'Quét tĩnh không thể kết luận hành vi bàn phím hay nội dung trình đọc màn hình đọc ra, nên các kết quả chưa rõ ràng được giữ ở `cantTell`. Probe cần các đích được ủy quyền, và không có điều nào ở đây thay thế được việc đánh giá của người có chuyên môn. Các chế độ khác: `review`, `coverage`, `probe` và `verify-intent`.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Accessibility inside a code review', 'Accessibility trong một lượt code review'),
            text: T(
              'Accessibility is also an opt-in vector of [code-review](#skills-code-review). In the Code Review canvas you can request it for a selected area (`+ accessibility`) and then use **Review and send**. In plain chat, say which area you want reviewed for accessibility. The findings carry an `accessibility` vector pill.',
              'Accessibility cũng là một vector tùy chọn của [code-review](#skills-code-review). Trong canvas Code Review, bạn có thể yêu cầu nó cho một khu vực đã chọn (`+ accessibility`) rồi dùng **Review and send**. Trong chat thông thường, hãy nói rõ khu vực nào bạn muốn review accessibility. Các phát hiện mang nhãn vector `accessibility`.'
            )
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'An accessibility plan under `.copilot-tracking/` that maps WCAG 2.2 AA criteria and keyboard flows to the quiz and lists what needs manual assistive-technology checks. Folder and file names may differ in your version.',
              vi: 'Một kế hoạch accessibility trong `.copilot-tracking/` ánh xạ các tiêu chí WCAG 2.2 AA và luồng thao tác bàn phím vào chiếc quiz, đồng thời liệt kê những gì cần kiểm tra thủ công bằng công nghệ hỗ trợ. Tên thư mục và tệp có thể khác ở phiên bản của bạn.'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'accessibility skill', vi: 'Skill accessibility' }, url: U('urlSkillAccessibility') }]
          },
          {
            type: 'check',
            id: 'skills-accessibility-run',
            kind: 'requirement',
            label: { en: 'I ran accessibility in planning mode on my `hve-quiz` folder.', vi: 'Tôi đã chạy accessibility ở chế độ planning trên thư mục `hve-quiz` của mình.' }
          },
          {
            type: 'check',
            id: 'skills-accessibility-report',
            kind: 'verify',
            label: { en: 'The skill saved its accessibility plan or state under `.copilot-tracking/` and told me where.', vi: 'Skill đã lưu kế hoạch hoặc trạng thái accessibility trong `.copilot-tracking/` và cho tôi biết ở đâu.' }
          },
          {
            type: 'check',
            id: 'skills-accessibility-limit',
            kind: 'verify',
            label: { en: 'I can name one check that needs a human, such as a keyboard or screen reader test.', vi: 'Tôi nêu được một mục kiểm tra cần đến con người, chẳng hạn kiểm tra bằng bàn phím hoặc trình đọc màn hình.' }
          }
        ]
      },
      {
        id: 'skills-git-workflow',
        title: { en: 'Get a commit message from git-workflow', vi: 'Nhờ git-workflow đề xuất thông điệp commit' },
        why: {
          en: 'Git changes your history, so this skill proposes first and acts only after you confirm each change.',
          vi: 'Git thay đổi lịch sử của bạn, nên skill này đề xuất trước và chỉ hành động sau khi bạn xác nhận từng thay đổi.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in `hve-quiz`.', vi: 'Bắt đầu một cuộc chat mới trong `hve-quiz`.' },
              { en: 'Make one tiny, harmless edit so there is something to describe: add the comment `/* HVE Quiz */` as the first line of `styles.css`.', vi: 'Thực hiện một chỉnh sửa nhỏ, vô hại để có thứ gì đó để mô tả: thêm chú thích `/* HVE Quiz */` làm dòng đầu tiên của `styles.css`.' },
              { en: 'In a terminal inside `hve-quiz`, stage it with `git add styles.css`. The skill reads the staged changes.', vi: 'Trong terminal bên trong `hve-quiz`, staging nó bằng `git add styles.css`. Skill đọc các thay đổi đã staging.' },
              { en: 'Paste the prompt below and send it.', vi: 'Dán prompt bên dưới và gửi đi.' },
              { en: 'Read the proposed message in full. It only proposes: `action=message-only` does not touch your staging area and does not commit.', vi: 'Đọc toàn bộ thông điệp được đề xuất. Nó chỉ đề xuất: `action=message-only` không đụng đến vùng staging của bạn và không commit.' },
              { en: 'Undo the experiment: `git restore --staged styles.css`, then `git restore styles.css`.', vi: 'Hoàn tác thử nghiệm: `git restore --staged styles.css`, rồi `git restore styles.css`.' }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'git-workflow prompt', vi: 'Prompt git-workflow' },
            text: {
              en: '{{skill:git-workflow}} mode=commit action=message-only Propose a Conventional Commit message for the changes I staged in ' + Q.name + '. Show me the message and wait. Do not stage, commit or push anything.',
              vi: '{{skill:git-workflow}} mode=commit action=message-only Đề xuất một thông điệp Conventional Commit cho các thay đổi tôi đã staging trong ' + Q.name + '. Cho tôi xem thông điệp và chờ. Không staging, commit hay push bất cứ thứ gì.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Every local-config, staging, commit, push and remote change needs your explicit confirmation. Your practice repository may have no remote, but if it has one, do not confirm a push.',
              vi: 'Mọi thay đổi cấu hình cục bộ, staging, commit, push và thao tác từ xa đều cần bạn xác nhận rõ ràng. Repository thực hành của bạn có thể không có remote, nhưng nếu có thì đừng xác nhận push.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Once a project has a remote, try `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main`. It writes a local pull request proposal and makes no remote writes.',
              vi: 'Khi dự án đã có remote, hãy thử `{{skill:git-workflow}} mode=pr-github action=prepare base=origin/main`. Nó ghi một đề xuất pull request cục bộ và không ghi gì lên remote.'
            }
          },
          skipNote,
          {
            type: 'expect',
            text: {
              en: 'Copilot shows a commit message for your staged change in the `type: summary` form, such as `style: add comment to styles.css`, and leaves your staging area and history alone. Wording will differ.',
              vi: 'Copilot đưa ra một thông điệp commit cho thay đổi đã staging của bạn theo dạng `type: summary`, chẳng hạn `style: add comment to styles.css`, và không đụng đến vùng staging hay lịch sử của bạn. Cách diễn đạt sẽ khác nhau.'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'git-workflow skill', vi: 'Skill git-workflow' }, url: U('urlSkillGitWorkflow') }]
          },
          {
            type: 'check',
            id: 'skills-git-workflow-read',
            kind: 'requirement',
            label: { en: 'I read the whole proposed message before I did anything else.', vi: 'Tôi đã đọc toàn bộ thông điệp được đề xuất trước khi làm bất cứ việc gì khác.' }
          },
          {
            type: 'check',
            id: 'skills-git-workflow-proposal',
            kind: 'verify',
            label: { en: 'Copilot showed me a proposed commit message for my staged change and did not commit it.', vi: 'Copilot đã cho tôi xem một thông điệp commit được đề xuất cho thay đổi đã staging của tôi và không commit nó.' }
          },
          {
            type: 'check',
            id: 'skills-git-workflow-limit',
            kind: 'verify',
            label: { en: 'I can say that nothing was committed or pushed, and I undid my test edit.', vi: 'Tôi nói được rằng không có gì bị commit hay push, và tôi đã hoàn tác chỉnh sửa thử nghiệm của mình.' }
          }
        ]
      },
      {
        id: 'skills-more-skills',
        title: { en: 'See the other skills at a glance', vi: 'Xem lướt qua các skill còn lại' },
        why: {
          en: 'Knowing what else exists helps you pick the right specialist when your own project needs one.',
          vi: 'Biết còn những skill nào giúp bạn chọn đúng chuyên gia khi dự án của chính bạn cần đến.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'These skills are not hands-on here. Read the table, then copy a sample prompt into a chat when you want to try one on HVE Quiz or on your own project.',
              vi: 'Các skill này không có bài thực hành ở đây. Hãy đọc bảng, rồi sao chép một prompt mẫu vào chat khi bạn muốn thử trên HVE Quiz hoặc dự án của riêng bạn.'
            }
          },
          {
            type: 'table',
            label: { en: 'Other HVE Core skills with a sample prompt each', vi: 'Các skill khác của HVE Core, mỗi skill kèm một prompt mẫu' },
            head: [{ en: 'Skill', vi: 'Skill' }, { en: 'Reach for it when', vi: 'Dùng khi' }, { en: 'Sample prompt', vi: 'Prompt mẫu' }],
            rows: [
              [
                { en: '{{skill:requirements}}', vi: '{{skill:requirements}}' },
                { en: 'You have an idea and need clear requirements before planning.', vi: 'Bạn có ý tưởng và cần các yêu cầu rõ ràng trước khi lập kế hoạch.' },
                { en: '`{{skill:requirements}} Capture requirements for a timed mode in HVE Quiz, with acceptance criteria.`', vi: '`{{skill:requirements}} Ghi lại các yêu cầu cho chế độ tính giờ trong HVE Quiz, kèm tiêu chí nghiệm thu.`' }
              ],
              [
                { en: '{{skill:architecture}}', vi: '{{skill:architecture}}' },
                { en: 'You need to weigh design options or record a design decision.', vi: 'Bạn cần cân nhắc các phương án thiết kế hoặc ghi lại một quyết định thiết kế.' },
                { en: '`{{skill:architecture}} Compare two ways to store the HVE Quiz questions: inside app.js or in a separate data file.`', vi: '`{{skill:architecture}} So sánh hai cách lưu các câu hỏi của HVE Quiz: trong app.js hoặc trong một tệp dữ liệu riêng.`' }
              ],
              [
                { en: '{{skill:design-thinking}}', vi: '{{skill:design-thinking}}' },
                { en: 'You are still exploring who the users are and what they need.', vi: 'Bạn vẫn đang khám phá người dùng là ai và họ cần gì.' },
                { en: '`{{skill:design-thinking}} Help me explore who would use HVE Quiz in a team workshop and what they need.`', vi: '`{{skill:design-thinking}} Giúp tôi khám phá ai sẽ dùng HVE Quiz trong một buổi workshop nhóm và họ cần gì.`' }
              ],
              [
                { en: '{{skill:backlog}}', vi: '{{skill:backlog}}' },
                { en: 'You want work items from findings, ideas or follow-ups.', vi: 'Bạn muốn tạo các mục công việc từ phát hiện, ý tưởng hoặc việc theo dõi.' },
                { en: '`{{skill:backlog}} Turn the follow-up items from my Best score run into backlog items.`', vi: '`{{skill:backlog}} Biến các mục theo dõi từ lượt chạy Best score của tôi thành các mục backlog.`' }
              ],
              [
                { en: '{{skill:documentation}}', vi: '{{skill:documentation}}' },
                { en: 'You need documentation that matches the code.', vi: 'Bạn cần tài liệu khớp với code.' },
                { en: '`{{skill:documentation}} Write a README for HVE Quiz: what it does, how to open it, and how Best score works.`', vi: '`{{skill:documentation}} Viết một README cho HVE Quiz: nó làm gì, cách mở và cách Best score hoạt động.`' }
              ],
              [
                { en: '{{skill:supply-chain}}', vi: '{{skill:supply-chain}}' },
                { en: 'You want to check dependencies and the software supply chain.', vi: 'Bạn muốn kiểm tra các thư viện phụ thuộc và chuỗi cung ứng phần mềm.' },
                { en: '`{{skill:supply-chain}} Review the supply-chain risks of HVE Quiz and say what you could not check.`', vi: '`{{skill:supply-chain}} Đánh giá các rủi ro chuỗi cung ứng của HVE Quiz và nêu rõ điều bạn không thể kiểm tra.`' }
              ],
              [
                { en: '{{skill:privacy}}', vi: '{{skill:privacy}}' },
                { en: 'Your app handles personal data or stores data on the device.', vi: 'Ứng dụng của bạn xử lý dữ liệu cá nhân hoặc lưu dữ liệu trên thiết bị.' },
                { en: '`{{skill:privacy}} Review what HVE Quiz stores in the browser and what privacy questions that raises.`', vi: '`{{skill:privacy}} Xem xét HVE Quiz lưu gì trong trình duyệt và điều đó đặt ra những câu hỏi quyền riêng tư nào.`' }
              ],
              [
                { en: '{{skill:responsible-ai}}', vi: '{{skill:responsible-ai}}' },
                { en: 'Your app uses AI, or you plan to add AI to it.', vi: 'Ứng dụng của bạn dùng AI, hoặc bạn dự định thêm AI vào đó.' },
                { en: '`{{skill:responsible-ai}} Assess the responsible AI risks of letting an AI write new HVE Quiz questions.`', vi: '`{{skill:responsible-ai}} Đánh giá các rủi ro AI có trách nhiệm khi để AI viết các câu hỏi mới cho HVE Quiz.`' }
              ],
              [
                { en: '{{skill:investigation}}', vi: '{{skill:investigation}}' },
                { en: 'You need to investigate a problem from evidence such as logs. Explicit-only: you must type the slash command yourself.', vi: 'Bạn cần điều tra một vấn đề từ bằng chứng như log. Chỉ chạy khi gọi trực tiếp: bạn phải tự gõ lệnh slash.' },
                { en: '`{{skill:investigation}} mode=rca Investigate an incident: users report the quiz page was blank for ten minutes after a release. I will paste the deployment log as evidence.`', vi: '`{{skill:investigation}} mode=rca Điều tra một sự cố: người dùng báo trang quiz bị trống trong mười phút sau một đợt phát hành. Tôi sẽ dán log triển khai làm bằng chứng.`' }
              ],
              [
                { en: '`/demo-setup`', vi: '`/demo-setup`' },
                { en: 'Optional, for facilitators. It needs a customer and an industry, then sets up a repeatable local demo with a synthetic customer persona, a fast Design Thinking coach run, a static HTML prototype, a presenter guide and a demo video script, written under `.copilot-tracking/` and a prototype folder. It needs the `/design-thinking` skill. It comes from the opt-in `hve-experimentation` plugin, which the default `hve-core` bundle excludes, so install that plugin first.', vi: 'Tùy chọn, dành cho người hướng dẫn. Skill này cần một khách hàng và một ngành, rồi chuẩn bị một bản demo có thể lặp lại trên máy gồm một persona khách hàng giả lập, một phiên Design Thinking coach nhanh, một nguyên mẫu HTML tĩnh, hướng dẫn cho người trình bày và kịch bản video demo, được ghi vào `.copilot-tracking/` và một thư mục nguyên mẫu. Nó cần skill `/design-thinking`. Nó đến từ plugin `hve-experimentation` tự chọn bật, không nằm trong gói `hve-core` mặc định, nên hãy cài plugin đó trước.' },
                { en: '`/demo-setup Customer: a community library. Industry: education. Set up a demo that shows how HVE Quiz could help their volunteers learn.`', vi: '`/demo-setup Khách hàng: một thư viện cộng đồng. Ngành: giáo dục. Chuẩn bị một bản demo cho thấy HVE Quiz có thể giúp các tình nguyện viên của họ học như thế nào.`' }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'In VS Code, a plugin prefix is added to the slash command, so the optional skill is typed as `/hve-experimentation:demo-setup`. The descriptions above are short summaries; read each skill page for its exact inputs and outputs.',
              vi: 'Trong VS Code, lệnh slash có thêm tiền tố plugin, nên skill tùy chọn được gõ là `/hve-experimentation:demo-setup`. Các mô tả ở trên chỉ là tóm tắt ngắn; hãy đọc trang của từng skill để biết chính xác đầu vào và đầu ra.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Some of these skills can offer to write files. Read each request before you allow it, and try them in the practice folder first.',
              vi: 'Một số skill này có thể đề nghị ghi tệp. Hãy đọc từng yêu cầu trước khi cho phép, và thử chúng trong thư mục thực hành trước.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE Core skills reference', vi: 'Tài liệu tham chiếu các skill của HVE Core' }, url: U('urlSkills') },
              { label: { en: 'HVE Core plugins', vi: 'Các plugin của HVE Core' }, url: U('urlPlugins') }
            ]
          },
          {
            type: 'check',
            id: 'skills-more-skills-picked',
            kind: 'requirement',
            label: { en: 'I chose one skill from the table that I would try on my own project and noted its sample prompt.', vi: 'Tôi đã chọn một skill trong bảng mà tôi sẽ thử trên dự án của mình và ghi lại prompt mẫu của nó.' }
          }
        ]
      },
      {
        id: 'skills-judge-finding',
        optional: true,
        title: { en: 'Judge one finding yourself', vi: 'Tự đánh giá một phát hiện' },
        why: {
          en: 'A report is evidence, so you decide whether a finding is real, and you stay accountable for the outcome.',
          vi: 'Báo cáo là bằng chứng, nên bạn quyết định một phát hiện có thật hay không, và bạn vẫn chịu trách nhiệm về kết quả.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE Code Review canvas guide. The findings list with its counts and the evidence chips were seen in the Copilot app\'s sample review. The per-finding actions (Explain, Investigate, Dispute, Draft a comment) are documented but were not seen on screen, so this step is only as strong as the guide.',
            'Đối chiếu với hướng dẫn canvas Code Review của HVE. Danh sách phát hiện cùng các bộ đếm và các chip bằng chứng đã được xem trong lượt review mẫu của ứng dụng Copilot. Các hành động trên từng phát hiện (Explain, Investigate, Dispute, Draft a comment) có trong tài liệu nhưng chưa được thấy trên màn hình, nên bước này chỉ chắc chắn bằng mức hướng dẫn nêu.'
          ),
          source: 'urlCanvasCodeReview',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              { en: 'Pick one finding from any report you produced in this module.', vi: 'Chọn một phát hiện từ bất kỳ báo cáo nào bạn đã tạo trong module này.' },
              { en: 'Open the code or the app and look for the evidence yourself, at the file and place the report points to.', vi: 'Mở code hoặc ứng dụng và tự tìm bằng chứng, tại tệp và vị trí mà báo cáo chỉ ra.' },
              { en: 'Decide: confirmed, not an issue, or cannot tell. Write one sentence on why.', vi: 'Quyết định: đã xác nhận, không phải vấn đề, hoặc chưa kết luận được. Viết một câu giải thích vì sao.' },
              { en: 'Note one thing the same report said it did not cover or run.', vi: 'Ghi lại một điều chính báo cáo đó nói là chưa bao phủ hoặc chưa chạy.' }
            ]
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'A skill can flag something harmless and miss something real. Its coverage limits tell you where to look yourself.',
              vi: 'Một skill có thể gắn cờ điều vô hại và bỏ sót điều có thật. Các giới hạn phạm vi của nó cho bạn biết nơi bạn cần tự kiểm tra.'
            }
          },
          {
            type: 'canvas',
            canvas: 'code-review',
            source: 'urlCanvasCodeReview',
            view: T('Review: findings', 'Review: các phát hiện'),
            role: T(
              'If the Code Review canvas is open, it is where you judge a finding. Each finding shows its evidence, and you can respond to it.',
              'Nếu canvas Code Review đang mở, đây là nơi bạn đánh giá một phát hiện. Mỗi phát hiện hiển thị bằng chứng của nó và bạn có thể phản hồi.'
            ),
            scene: 'codereview-findings',
            parts: [
              {
                n: 1,
                label: T('Counts', 'Số lượng'),
                text: T(
                  'Findings are counted by severity and by vector. Functional is the default. Security, accessibility and others appear only if requested.',
                  'Các phát hiện được đếm theo mức độ nghiêm trọng và theo vector. Functional là mặc định. Security, accessibility và các vector khác chỉ xuất hiện nếu được yêu cầu.'
                )
              },
              {
                n: 2,
                label: T('A finding', 'Một phát hiện'),
                text: T(
                  'A card with severity, a vector pill such as `security`, its consequence and a suggested fix. Critical and High start expanded. Rejected ones sit under **Set aside**.',
                  'Một thẻ có mức độ nghiêm trọng, nhãn vector như `security`, hậu quả và đề xuất sửa. Critical và High mở sẵn. Các phát hiện bị bác nằm dưới **Set aside**.'
                )
              },
              {
                n: 3,
                label: T('Evidence chips', 'Chip bằng chứng'),
                text: T(
                  'Chips jump to the diff line or the pull request detail the finding rests on. Look there yourself first.',
                  'Các chip nhảy tới dòng diff hoặc chi tiết pull request mà phát hiện dựa vào. Hãy tự nhìn ở đó trước.'
                )
              },
              {
                n: 4,
                label: T('Explain, Investigate, Dispute', 'Explain, Investigate, Dispute'),
                text: T(
                  'Actions on a finding. They are documented in the guide but were not seen on screen. Your input waits in **Review and send**, and the skill reads it back.',
                  'Các hành động trên một phát hiện. Chúng có trong hướng dẫn nhưng chưa được thấy trên màn hình. Đầu vào của bạn chờ trong **Review and send**, và skill đọc lại cho bạn.'
                )
              }
            ],
            doIt: [
              T('Open a finding and follow an evidence chip to the diff line.', 'Mở một phát hiện và đi theo một chip bằng chứng tới dòng diff.'),
              T('Choose **Explain** if the finding is unclear, or **Dispute** if the evidence does not support it.', 'Chọn **Explain** nếu phát hiện chưa rõ, hoặc **Dispute** nếu bằng chứng không ủng hộ nó.'),
              T('Check the skill\'s read-back of what you sent.', 'Kiểm tra phần read-back của skill về những gì bạn đã gửi.')
            ],
            fallback: T(
              'Do the same in chat: name the finding, say whether you confirm it or dispute it, and ask Copilot to explain the evidence. Plain chat gives the same decision, without the buttons.',
              'Làm tương tự trong chat: nêu rõ phát hiện, nói bạn xác nhận hay phản bác, và nhờ Copilot giải thích bằng chứng. Chat thông thường cho cùng quyết định, chỉ không có các nút.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Disputing a finding in the canvas does not change your source files. It records your feedback in `feedback.json` in the review folder, for the skill to read. Posting a comment or approving a pull request stays outside the canvas.',
              'Phản bác một phát hiện trong canvas không làm thay đổi các tệp mã nguồn của bạn. Nó ghi phản hồi của bạn vào `feedback.json` trong thư mục review, để skill đọc. Việc đăng bình luận hoặc duyệt pull request nằm ngoài canvas.'
            )
          },
          {
            type: 'text',
            text: {
              en: 'If you confirm a finding, send it back through RPI. Paste the prompt below with your finding, then continue as in [Plan](#plan) or the Follow-up step of the [full workflow](#full).',
              vi: 'Nếu bạn xác nhận một phát hiện, hãy đưa nó trở lại qua RPI. Dán prompt bên dưới cùng phát hiện của bạn, rồi tiếp tục như ở [Plan](#plan) hoặc bước Follow-up của [quy trình đầy đủ](#full).'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Plan a fix for a confirmed finding', vi: 'Lập kế hoạch sửa một phát hiện đã xác nhận' },
            text: {
              en: '{{skill:rpi}} phase=plan Plan a fix for this finding from a skill report on HVE Quiz: <paste the finding here>. Keep the change small. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan Lập kế hoạch sửa phát hiện này từ báo cáo của một skill về HVE Quiz: <dán phát hiện vào đây>. Giữ thay đổi nhỏ. Dừng lại trước khi sửa tệp nguồn.'
            }
          },
          {
            type: 'check',
            id: 'skills-judge-finding-checked',
            kind: 'requirement',
            label: { en: 'I checked one finding against the code or the app myself and wrote down my decision with one sentence of evidence.', vi: 'Tôi đã tự đối chiếu một phát hiện với code hoặc ứng dụng và ghi lại quyết định của mình kèm một câu bằng chứng.' }
          },
          {
            type: 'check',
            id: 'skills-judge-finding-limit',
            kind: 'verify',
            label: { en: 'I can name one thing that report did not cover or run.', vi: 'Tôi nêu được một điều mà báo cáo đó chưa bao phủ hoặc chưa chạy.' }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
