/* M6 Implement: run phase=implement on the approved plan, play the app, check the acceptance list by hand, read the changes log, commit. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var Q = HVE.spec.quiz;
  var H = HVE.refs.canvasHosts;
  var T = function (en, vi) { return { en: en, vi: vi }; };

  // One check per acceptance item, rendered from the shared spec so the list never drifts.
  var acceptChecks = Q.requirements.map(function (item, i) {
    return { type: 'check', id: 'implement-accept-' + (i + 1), kind: 'verify', label: item };
  });

  var implementPrompt = {
    en: '{{skill:rpi}} phase=implement Implement the approved plan for ' + Q.name + '. Look in .copilot-tracking/plans/ and use the plan for ' + Q.name + '. Work through the plan in order, tick its task checkboxes as tasks finish (never the ones that ask for a human review), and write the changes log. Stay inside the plan: if something is out of scope, record it as a follow-up item instead of doing it. At the end, list anything you could not check yourself.',
    vi: '{{skill:rpi}} phase=implement Triển khai kế hoạch đã duyệt cho ' + Q.name + '. Hãy tìm trong .copilot-tracking/plans/ và dùng kế hoạch của ' + Q.name + '. Làm theo kế hoạch lần lượt từng phần, tích vào các ô checkbox của tác vụ khi xong từng tác vụ (không bao giờ tích các ô yêu cầu con người review) và ghi changes log. Chỉ làm trong phạm vi kế hoạch: nếu có việc nằm ngoài phạm vi, hãy ghi lại thành mục follow-up thay vì tự làm. Cuối cùng, liệt kê những gì bạn không tự kiểm tra được.'
  };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'implement',
    group: 'core',
    title: { en: 'Implement', vi: 'Triển khai' },
    summary: {
      en: 'Let Copilot build ' + Q.name + ' from the approved plan, play the result, check it against the acceptance list by hand, read the changes log, and commit.',
      vi: 'Để Copilot xây ' + Q.name + ' theo kế hoạch đã duyệt, chơi thử kết quả, tự đối chiếu danh sách nghiệm thu, đọc changes log rồi commit.'
    },
    goal: {
      en: 'Run phase=implement on your approved plan, check the app against all 7 acceptance items by hand, and commit it.',
      vi: 'Chạy phase=implement trên kế hoạch đã duyệt, tự đối chiếu ứng dụng với cả 7 mục nghiệm thu rồi commit.'
    },
    produces: [
      T('index.html, styles.css and app.js in hve-quiz', 'index.html, styles.css và app.js trong hve-quiz'),
      T('A changes log in .copilot-tracking/changes/', 'Một changes log trong .copilot-tracking/changes/'),
      T('A first Git commit of the app', 'Commit Git đầu tiên của ứng dụng')
    ],
    needs: [
      T('Module 5 done, with an approved plan file', 'Đã xong module 5, có một tệp kế hoạch đã duyệt'),
      T('Git identity set, so the commit can succeed', 'Đã đặt Git identity để commit chạy được')
    ],
    done: [
      T('You played all 10 questions and checked the acceptance list', 'Bạn đã chơi đủ 10 câu và kiểm tra danh sách nghiệm thu'),
      T('git status is clean and the log shows your commit', 'git status sạch và log hiển thị commit của bạn')
    ],
    facilitator: {
      minutes: 25,
      talkingPoints: [
        {
          en: 'Implement is where code appears, and the approved plan is the contract: Copilot works through the plan, ticks its checkboxes, and writes a changes log you can audit.',
          vi: 'Implement là lúc code xuất hiện, và kế hoạch đã duyệt là bản cam kết: Copilot làm theo từng phần của kế hoạch, tích vào các ô checkbox và ghi một changes log để bạn kiểm tra lại.'
        },
        {
          en: 'The plan and the changes log live in `.copilot-tracking/`, not in the chat. That is why you can start a new chat or use `/clear` between phases and still continue from the saved files.',
          vi: 'Kế hoạch và changes log nằm trong `.copilot-tracking/`, không nằm trong cuộc chat. Vì vậy bạn có thể mở chat mới hoặc dùng `/clear` giữa các phase mà vẫn tiếp tục được từ các tệp đã lưu.'
        },
        {
          en: 'Copilot saying it is done is a claim, not proof. Learners check the app against the acceptance list by hand before they trust it, and Review comes next with fresh eyes.',
          vi: 'Copilot báo đã xong chỉ là một lời khẳng định, chưa phải bằng chứng. Người học tự đối chiếu ứng dụng với danh sách nghiệm thu trước khi tin nó, rồi đến Review với góc nhìn mới.'
        },
        {
          en: 'Permission prompts are part of the lesson: the practice folder is a safe place to allow edits, but every request still deserves a read. Commit only what belongs in the repository; `.copilot-tracking/` stays local.',
          vi: 'Các prompt xin phép là một phần của bài học: thư mục thực hành là nơi an toàn để cho phép sửa tệp, nhưng mỗi yêu cầu vẫn đáng được đọc. Chỉ commit những gì thuộc về repository; `.copilot-tracking/` ở lại trên máy bạn.'
        },
        {
          en: 'The RPI Workflow canvas is optional in this module. Its sample session shows an Implement view that opens straight from **Show the sample session**, but a single-phase run does not open the canvas by itself: learners read their own changes log in the editor.',
          vi: 'Canvas RPI Workflow là tùy chọn trong module này. Phiên mẫu của nó có màn hình Implement mở thẳng từ **Show the sample session**, nhưng một lần chạy một phase không tự mở canvas: người học đọc changes log của chính mình trong editor.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room what Copilot asked permission for during Implement. What did you allow, and what did you refuse?',
          vi: 'Điểm kiểm tra: hỏi cả lớp Copilot đã xin phép làm gì trong lúc Implement. Bạn đã cho phép gì và từ chối gì?'
        },
        {
          en: 'Checkpoint: ask the room whether every acceptance item passed on the first try. If not, which one failed, and how did you find out?',
          vi: 'Điểm kiểm tra: hỏi cả lớp xem mọi mục nghiệm thu có đạt ngay lần đầu không. Nếu không, mục nào chưa đạt và bạn phát hiện ra bằng cách nào?'
        },
        {
          en: 'Checkpoint: ask the room why `git status` does not list `.copilot-tracking/`, and which earlier module set that up.',
          vi: 'Điểm kiểm tra: hỏi cả lớp vì sao `git status` không liệt kê `.copilot-tracking/`, và module nào trước đó đã thiết lập điều này.'
        }
      ]
    },
    steps: [
      {
        id: 'implement-before-you-start',
        title: { en: 'Check your starting point', vi: 'Kiểm tra điểm xuất phát' },
        why: {
          en: 'Implement works from the saved plan, so make sure the plan is there and you are in the right folder.',
          vi: 'Implement làm việc dựa trên kế hoạch đã lưu, nên hãy chắc chắn kế hoạch đã có và bạn đang ở đúng thư mục.'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `hve-quiz` folder in your client, the same one you used in [Plan](#plan).',
                vi: 'Mở thư mục `hve-quiz` trong client của bạn, cùng thư mục bạn đã dùng ở module [Lập kế hoạch](#plan).'
              },
              {
                en: 'Open `.copilot-tracking/plans/` and find the plan you approved.',
                vi: 'Mở `.copilot-tracking/plans/` và tìm kế hoạch bạn đã duyệt.'
              },
              {
                en: 'Check that `index.html`, `styles.css` and `app.js` do not exist yet.',
                vi: 'Kiểm tra rằng `index.html`, `styles.css` và `app.js` chưa tồn tại.'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'If your Plan chat has become long, start a new chat or type `/clear`. Nothing is lost: the plan is saved in a file, and Implement reads it from there.',
              vi: 'Nếu cuộc chat ở bước Plan đã quá dài, hãy mở chat mới hoặc gõ `/clear`. Bạn không mất gì cả: kế hoạch đã nằm trong một tệp và Implement sẽ đọc từ đó.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'No plan file? Go back to [Plan](#plan) and approve one first. Do not start Implement without it.',
              vi: 'Chưa có tệp kế hoạch? Hãy quay lại module [Lập kế hoạch](#plan) và duyệt một kế hoạch trước. Đừng bắt đầu Implement khi chưa có nó.'
            }
          },
          {
            type: 'check',
            id: 'implement-before-you-start-folder',
            kind: 'requirement',
            label: {
              en: 'I have the `hve-quiz` folder open in my client and a chat ready for Implement.',
              vi: 'Tôi đã mở thư mục `hve-quiz` trong client và có sẵn một cuộc chat cho Implement.'
            }
          },
          {
            type: 'check',
            id: 'implement-before-you-start-plan',
            kind: 'verify',
            label: {
              en: 'I can see the approved plan under `.copilot-tracking/plans/`, and the app files do not exist yet.',
              vi: 'Tôi thấy kế hoạch đã duyệt trong `.copilot-tracking/plans/`, và các tệp của ứng dụng chưa tồn tại.'
            }
          }
        ]
      },
      {
        id: 'implement-run-phase-implement',
        title: { en: 'Run phase=implement', vi: 'Chạy phase=implement' },
        why: {
          en: 'Implement turns the plan into real files, ticks the plan tasks, and writes a changes log you can check.',
          vi: 'Implement biến kế hoạch thành các tệp thật, tích các tác vụ trong kế hoạch và ghi một changes log để bạn kiểm tra lại.'
        },
        verification: {
          status: 'alpha',
          note: T(
            '`phase=implement`, the approved-changes scope and the changes log path match the first-workflow guide. The App entry form differs between the HVE docs and was not run, so the weakest claim sets this label.',
            '`phase=implement`, phạm vi chỉ các thay đổi đã duyệt và đường dẫn changes log khớp với hướng dẫn first-workflow. Cách nhập ở App khác nhau giữa các tài liệu HVE và chưa được chạy thử, nên claim yếu nhất quyết định nhãn này.'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'In the chat for `hve-quiz`, paste the prompt below and send it.',
                vi: 'Trong cuộc chat của thư mục `hve-quiz`, dán prompt bên dưới và gửi đi.'
              },
              {
                en: 'Read each permission request before you allow it.',
                vi: 'Đọc từng yêu cầu xin phép trước khi bạn cho phép.'
              },
              {
                en: 'Wait until Copilot says the implementation is finished.',
                vi: 'Chờ đến khi Copilot báo đã triển khai xong.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Implement prompt', vi: 'Prompt triển khai' },
            text: implementPrompt
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'Copilot may ask permission to edit files and run commands in your practice folder. Read each prompt. Allow what matches the plan, such as creating the app files. Say no to anything unexpected, such as installing packages or reaching out to the network: HVE Quiz needs neither.',
              vi: 'Copilot có thể xin phép sửa tệp và chạy lệnh trong thư mục thực hành của bạn. Hãy đọc từng yêu cầu. Cho phép những gì khớp với kế hoạch, ví dụ tạo các tệp của ứng dụng. Từ chối những gì bất ngờ, như cài thư viện hay gọi ra mạng: HVE Quiz không cần cả hai.'
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Prefer to be exact? Replace the second sentence of the prompt with the path of your plan, for example `.copilot-tracking/plans/<date>/<slug>-plan.md`. Use the real date and file name from your folder.',
              vi: 'Muốn chính xác hơn? Thay câu thứ hai của prompt bằng đường dẫn đến kế hoạch của bạn, ví dụ `.copilot-tracking/plans/<date>/<slug>-plan.md`. Hãy dùng ngày và tên tệp thật trong thư mục của bạn.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot creates the app files, ticks tasks in the plan, and writes a changes log under `.copilot-tracking/changes/`. It may ask a question or report something it could not check.',
              vi: 'Copilot tạo các tệp của ứng dụng, tích các tác vụ trong kế hoạch và ghi một changes log trong `.copilot-tracking/changes/`. Copilot có thể hỏi lại hoặc báo điều nó không tự kiểm tra được.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'File names, folders and wording may differ from this page: HVE Core changes quickly. If Copilot stops before every task is done, reply `Continue with the remaining unticked tasks in the plan.` If it asks which plan to use, point it to the plan for HVE Quiz.',
              vi: 'Tên tệp, thư mục và cách diễn đạt có thể khác với trang này: HVE Core thay đổi rất nhanh. Nếu Copilot dừng trước khi xong mọi tác vụ, hãy trả lời `Tiếp tục với các tác vụ chưa được tích trong kế hoạch.` Nếu Copilot hỏi dùng kế hoạch nào, hãy chỉ vào kế hoạch của HVE Quiz.'
            }
          },
          {
            type: 'links',
            items: [{ label: { en: 'RPI phases (HVE docs)', vi: 'Các phase của RPI (tài liệu HVE)' }, url: U('urlRpi') }]
          },
          {
            type: 'check',
            id: 'implement-run-phase-implement-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the implement prompt and read every permission request myself.',
              vi: 'Tôi đã gửi prompt implement và tự đọc mọi yêu cầu xin phép.'
            }
          },
          {
            type: 'check',
            id: 'implement-run-phase-implement-files',
            kind: 'verify',
            label: {
              en: 'I can see `index.html`, `styles.css` and `app.js` in my `hve-quiz` folder.',
              vi: 'Tôi thấy `index.html`, `styles.css` và `app.js` trong thư mục `hve-quiz`.'
            }
          }
        ]
      },
      {
        id: 'implement-open-app',
        title: { en: 'Open index.html and play', vi: 'Mở index.html và chơi thử' },
        why: {
          en: 'The only way to know the app works is to use it yourself.',
          vi: 'Cách duy nhất để biết ứng dụng chạy được là tự dùng nó.'
        },
        verification: {
          status: 'alpha',
          note: T(
            'Opening a local HTML file is ordinary desktop use, and no HVE document covers it. The CLI second-terminal tip and the OS open commands were not run here.',
            'Mở một tệp HTML cục bộ là cách dùng máy tính bình thường, và không tài liệu HVE nào đề cập. Mẹo dùng terminal thứ hai ở CLI và các lệnh mở tệp theo hệ điều hành chưa được chạy thử ở đây.'
          ),
          source: 'urlFirstWorkflow',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'HVE Quiz has no dependencies and makes no network calls, so there is nothing to install or build. Opening the file is enough.',
              vi: 'HVE Quiz không có thư viện phụ thuộc và không gọi mạng, nên không có gì để cài hay build. Chỉ cần mở tệp là đủ.'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `hve-quiz` folder in your file manager and double-click `index.html`. It opens in your browser.',
                vi: 'Mở thư mục `hve-quiz` trong trình quản lý tệp của bạn và bấm đúp vào `index.html`. Tệp sẽ mở trong trình duyệt.'
              },
              {
                en: 'Answer the first few questions with the mouse.',
                vi: 'Trả lời vài câu đầu bằng chuột.'
              },
              {
                en: 'Answer the next few with the keyboard: Tab to move, then Enter or Space to choose.',
                vi: 'Trả lời vài câu tiếp theo bằng bàn phím: Tab để di chuyển, rồi Enter hoặc Space để chọn.'
              },
              {
                en: 'Finish all 10 questions and look at the results screen.',
                vi: 'Làm hết 10 câu và xem màn hình kết quả.'
              }
            ]
          },
          {
            type: 'command',
            label: {
              en: 'Prefer a terminal? Open `index.html` with this command',
              vi: 'Thích dùng terminal? Mở `index.html` bằng lệnh này'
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
                    en: 'On the CLI route, open a second terminal in `hve-quiz` for this command, so Copilot keeps running in the first one.',
                    vi: 'Với CLI, hãy mở một terminal thứ hai trong `hve-quiz` để chạy lệnh này, để Copilot vẫn chạy ở terminal đầu.'
                  }
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Only if double-clicking does not work for you, serve the folder with a static server (this one needs Python), then open `http://localhost:8000` in your browser. Stop the server with `Ctrl+C`.',
              vi: 'Chỉ khi bấm đúp không mở được, hãy chạy một máy chủ tĩnh (static server) cho thư mục này (lệnh dưới cần có Python), rồi mở `http://localhost:8000` trong trình duyệt. Dừng máy chủ bằng `Ctrl+C`.'
            }
          },
          {
            type: 'command',
            label: { en: 'Optional static server', vi: 'Máy chủ tĩnh tùy chọn' },
            byOs: {
              windows: 'python -m http.server 8000',
              mac: 'python3 -m http.server 8000',
              linux: 'python3 -m http.server 8000'
            }
          },
          {
            type: 'expect',
            scene: 'quiz-done',
            text: {
              en: 'You see "Question 1 of 10" with four options. After each answer the app says right or wrong with a one-line explanation, and the last screen shows your score and a "Restart" button. The quiz text stays in English in both site languages, so it matches the checklist. Colors and layout may differ from the picture: the design came from your plan.',
              vi: 'Bạn thấy "Question 1 of 10" cùng bốn lựa chọn. Sau mỗi câu, ứng dụng cho biết đúng hay sai kèm một dòng giải thích, và màn hình cuối hiển thị điểm số cùng nút "Restart". Chữ trong ứng dụng luôn bằng tiếng Anh ở cả hai ngôn ngữ của trang, nên khớp với danh sách nghiệm thu. Màu sắc và bố cục có thể khác ảnh minh họa: thiết kế đến từ kế hoạch của bạn.'
            }
          },
          {
            type: 'check',
            id: 'implement-open-app-opened',
            kind: 'requirement',
            label: {
              en: 'I opened `index.html` in my browser.',
              vi: 'Tôi đã mở `index.html` trong trình duyệt.'
            }
          },
          {
            type: 'check',
            id: 'implement-open-app-finished',
            kind: 'verify',
            label: {
              en: 'I answered all 10 questions and reached the results screen.',
              vi: 'Tôi đã trả lời cả 10 câu và thấy màn hình kết quả.'
            }
          }
        ]
      },
      {
        id: 'implement-check-acceptance',
        title: { en: 'Check the acceptance list by hand', vi: 'Tự kiểm tra danh sách nghiệm thu' },
        why: {
          en: 'Copilot saying "done" is a claim; what you see yourself is evidence.',
          vi: 'Copilot nói "xong" chỉ là lời khẳng định; thứ bạn tự thấy mới là bằng chứng.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Keep the app open. Go through the list one item at a time, and tick an item only after you have seen it pass yourself.',
              vi: 'Giữ ứng dụng đang mở. Đi qua danh sách từng mục một và chỉ tích khi bạn đã tự mình thấy mục đó đạt.'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: '**Keyboard:** click the page background, press Tab to move through the options, then Enter or Space to answer. A focus outline must be visible at every stop.',
                vi: '**Bàn phím:** bấm vào nền trang, nhấn Tab để đi qua các lựa chọn, rồi Enter hoặc Space để trả lời. Viền focus phải nhìn thấy ở mỗi điểm dừng.'
              },
              {
                en: '**Light or dark theme:** switch your system setting between light and dark, then look at the app again (reload the page if it does not change).',
                vi: '**Giao diện sáng hoặc tối:** đổi cài đặt của hệ thống giữa sáng và tối rồi nhìn lại ứng dụng (tải lại trang nếu nó chưa đổi).'
              },
              {
                en: '**No dependencies, no network calls:** open `index.html` in a text editor. It should only load `styles.css` and `app.js`, with no script or stylesheet coming from a web address.',
                vi: '**Không phụ thuộc, không gọi mạng:** mở `index.html` bằng trình soạn thảo. Nó chỉ nên nạp `styles.css` và `app.js`, không có script hay stylesheet nào đến từ địa chỉ web.'
              }
            ]
          }
        ].concat(acceptChecks, [
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'If an item fails, leave it unticked, send Copilot the prompt below, and check the item again.',
              vi: 'Nếu một mục chưa đạt, hãy để trống dấu tích, gửi cho Copilot prompt bên dưới rồi kiểm tra lại mục đó.'
            }
          },
          {
            type: 'prompt',
            label: { en: 'If an item fails', vi: 'Khi một mục chưa đạt' },
            text: {
              en: 'Acceptance item <number> fails. What I saw: <describe what you saw>. Fix only that item, keep everything else as it is, then tell me what you changed.',
              vi: 'Mục nghiệm thu <số> chưa đạt. Tôi thấy: <mô tả điều bạn thấy>. Chỉ sửa đúng mục đó, giữ nguyên mọi thứ khác, rồi cho tôi biết bạn đã thay đổi gì.'
            }
          }
        ])
      },
      {
        id: 'implement-read-changes-log',
        title: { en: 'Read the changes log', vi: 'Đọc changes log' },
        why: {
          en: 'The changes log and the ticked plan show exactly what Implement did and what it left for later.',
          vi: 'Changes log và kế hoạch đã được tích cho thấy chính xác Implement đã làm gì và đã để lại gì cho sau.'
        },
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Implement view (task board, filters, changes, change map status) was also seen in the Copilot app\'s sample session. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Màn hình Implement (bảng task, bộ lọc, các thay đổi, trạng thái change map) cũng đã được xem trong phiên mẫu của ứng dụng Copilot. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              {
                en: 'Open the `.copilot-tracking/changes/` folder, then the newest date folder.',
                vi: 'Mở thư mục `.copilot-tracking/changes/`, rồi mở thư mục ngày mới nhất.'
              },
              {
                en: 'Open the file whose name ends in `-changes.md` and read what Copilot says it created or changed.',
                vi: 'Mở tệp có tên kết thúc bằng `-changes.md` và đọc phần ghi Copilot đã tạo hoặc thay đổi những gì.'
              },
              {
                en: 'Look for a `## Follow-Up Items` section. It lists work that was out of scope for this plan.',
                vi: 'Tìm mục `## Follow-Up Items`. Mục này liệt kê những việc nằm ngoài phạm vi của kế hoạch.'
              },
              {
                en: 'Open your plan again and find the ticked checkboxes next to the finished tasks.',
                vi: 'Mở lại kế hoạch của bạn và tìm các ô checkbox đã được tích ở những tác vụ đã xong.'
              }
            ]
          },
          {
            type: 'expect',
            scene: 'tracking-tree',
            text: {
              en: 'You see a `changes` folder next to `plans`. The changes log lists the files Copilot created or changed, and the plan has ticked boxes. Headings and wording may differ: HVE Core changes quickly.',
              vi: 'Bạn thấy thư mục `changes` nằm cạnh `plans`. Changes log liệt kê các tệp Copilot đã tạo hoặc thay đổi, và kế hoạch có các ô đã được tích. Tiêu đề và cách diễn đạt có thể khác: HVE Core thay đổi rất nhanh.'
            }
          },
          {
            type: 'callout',
            kind: 'why',
            text: {
              en: 'These are the records that [Review](#review) reads next. A reviewer that did not write the code can only trust what was saved.',
              vi: 'Đây là những bản ghi mà module [Review và tinh chỉnh](#review) sẽ đọc tiếp theo. Một người review không viết ra code chỉ có thể tin vào những gì đã được lưu lại.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: {
              en: 'If a task box is still empty, look in the changes log for a reason.',
              vi: 'Nếu một ô tác vụ vẫn trống, hãy tìm trong changes log xem có ghi lý do không.'
            }
          },
          {
            type: 'text',
            text: T(
              'You read the changes log as a file, as in the steps above. If your client offers the RPI Workflow canvas, an Implement view shows the same work as a task board, with the changes under each task. The panel below shows that view. See [the optional preview](#implement-canvas-preview) to open it on the sample session.',
              'Bạn đọc changes log như một tệp, như ở các bước trên. Nếu client của bạn có canvas RPI Workflow, màn hình Implement hiển thị cùng công việc đó thành một bảng task, với các thay đổi nằm dưới từng task. Panel bên dưới cho thấy màn hình này. Xem [bản xem trước tùy chọn](#implement-canvas-preview) để mở nó trên phiên mẫu.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Implement view', 'Màn hình Implement'),
            role: T(
              'It shows the work as a task board with filters, the changes under each task, and a map of what is done or still needed. It shows the same facts as your changes log, laid out visually.',
              'Nó hiển thị công việc thành một bảng task có bộ lọc, các thay đổi dưới từng task, và một bản đồ phần đã xong hoặc còn cần làm. Nó cho thấy cùng các thông tin như changes log của bạn, nhưng trình bày trực quan.'
            ),
            scene: 'canvas-implement',
            parts: [
              {
                n: 1,
                label: T('Task board', 'Task board'),
                text: T(
                  'The next task ready to start, the task the agent is on with its latest activity, and the task finished last.',
                  'Task kế tiếp sẵn sàng bắt đầu, task agent đang làm kèm hoạt động mới nhất, và task vừa hoàn thành gần nhất.'
                )
              },
              {
                n: 2,
                label: T('Filters', 'Bộ lọc'),
                text: T(
                  '**Phases and tasks** shows work in progress by default. Switch to **Backlog**, **Done** or **All**.',
                  '**Phases and tasks** mặc định hiển thị công việc đang làm. Chuyển sang **Backlog**, **Done** hoặc **All**.'
                )
              },
              {
                n: 3,
                label: T('Changes', 'Các thay đổi'),
                text: T(
                  'An expanded task shows its changes with files and validation, and its discoveries.',
                  'Một task được mở rộng hiển thị các thay đổi của nó kèm tệp và cách kiểm tra, cùng các phát hiện của nó.'
                )
              },
              {
                n: 4,
                label: T('Change map status', 'Trạng thái change map'),
                text: T(
                  'The change map marks each part as done, in progress, or still needed.',
                  'Change map đánh dấu mỗi phần là đã xong, đang làm hoặc còn cần làm.'
                )
              }
            ],
            doIt: [
              T(
                'Read your own changes log in the editor, as in the steps above. That is the record this step checks.',
                'Đọc changes log của chính bạn trong editor, như ở các bước trên. Đó là bản ghi mà bước này kiểm tra.'
              ),
              T(
                'To see the layout, open the sample session in the optional preview, which opens at its Implement stage.',
                'Để xem bố cục, mở phiên mẫu trong phần xem trước tùy chọn, nó mở ở giai đoạn Implement.'
              ),
              T(
                'In an Implement view, expand one task to see its changes, then try the **Done** and **All** filters.',
                'Trong màn hình Implement, mở rộng một task để xem các thay đổi của nó, rồi thử các bộ lọc **Done** và **All**.'
              )
            ],
            fallback: T(
              'Use the changes log and the ticked plan in your editor. Ask Copilot in chat which tasks are done and which are still needed.',
              'Dùng changes log và kế hoạch đã tích trong editor. Hỏi Copilot trong chat task nào đã xong và task nào còn cần làm.'
            )
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-read',
            kind: 'requirement',
            label: {
              en: 'I read the changes log and noticed whether it lists any follow-up items.',
              vi: 'Tôi đã đọc changes log và để ý xem nó có liệt kê mục follow-up nào không.'
            }
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-exists',
            kind: 'verify',
            label: {
              en: 'A changes log exists under `.copilot-tracking/changes/`.',
              vi: 'Có một changes log trong `.copilot-tracking/changes/`.'
            }
          },
          {
            type: 'check',
            id: 'implement-read-changes-log-ticked',
            kind: 'verify',
            label: {
              en: 'My plan file shows ticked checkboxes for the tasks Copilot finished.',
              vi: 'Tệp kế hoạch của tôi có các ô checkbox đã được tích ở những tác vụ Copilot đã xong.'
            }
          }
        ]
      },
      {
        id: 'implement-canvas-preview',
        optional: true,
        title: T('Optional: preview the Implement view', 'Tùy chọn: xem trước màn hình Implement'),
        summary: T(
          'Open the RPI Workflow sample session to see an Implement view with a task board, filters, changes and a change map. Skip this step to stay in plain chat.',
          'Mở phiên mẫu của RPI Workflow để xem một màn hình Implement với bảng task, bộ lọc, các thay đổi và một change map. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'Seeing the layout once makes the changes log you read in the editor easier to follow.',
          'Xem bố cục một lần giúp bạn dễ theo dõi changes log mà bạn đọc trong editor.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The sample session and its Implement view were read in the Copilot app, and the claims about them follow the HVE canvas guide. The docs do not say whether a canvas you open follows a manual single-phase run, so this step is labelled by that weakest claim. The CLI and VS Code routes were not run.',
            'Phiên mẫu và màn hình Implement của nó đã được đọc trong ứng dụng Copilot, và các nhận định về chúng theo hướng dẫn canvas của HVE. Tài liệu không nói liệu canvas do bạn tự mở có theo dõi một lần chạy một phase thủ công hay không, nên bước này mang nhãn theo nhận định yếu nhất đó. Các cách dùng CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'This step is optional. Skip it if canvases are not available to you: nothing later depends on it.',
              'Bước này là tùy chọn. Hãy bỏ qua nếu bạn không dùng được canvas: không có gì ở phía sau phụ thuộc vào nó.'
            )
          },
          {
            type: 'text',
            text: T(
              'The RPI Workflow canvas comes with the `hve-core` plugin and has a made-up sample session. Open it next to your own work to see how Implement is laid out: a task board, filters, the changes under each task, and a change map.',
              'Canvas RPI Workflow đi kèm plugin `hve-core` và có một phiên mẫu giả lập. Hãy mở nó cạnh công việc của bạn để xem Implement được trình bày thế nào: một bảng task, các bộ lọc, các thay đổi dưới từng task và một change map.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'The canvas shows the made-up sample, not your own run. A single-phase run such as `{{skill:rpi}} phase=implement` does not open the canvas by itself, and the docs do not say that a canvas you open follows it. To read your own changes log, use your editor or ask Copilot in chat.',
              'Canvas hiển thị phiên mẫu giả lập, không phải lần chạy của bạn. Một lần chạy một phase như `{{skill:rpi}} phase=implement` không tự mở canvas, và tài liệu không nói rằng canvas do bạn mở sẽ theo dõi nó. Để đọc changes log của chính bạn, hãy dùng editor hoặc hỏi Copilot trong chat.'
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
                'Ask Copilot to open the RPI Workflow canvas, then choose **Show the sample session**. It opens at its Implement stage, so you need no extra request.',
                'Nhờ Copilot mở canvas RPI Workflow, rồi chọn **Show the sample session**. Nó mở ở giai đoạn Implement, nên bạn không cần yêu cầu thêm.'
              ),
              T(
                'Read the view with the numbered panel below.',
                'Đọc màn hình bằng panel có đánh số bên dưới.'
              ),
              T(
                'Expand one task to see its changes, then try the **Done** filter.',
                'Mở rộng một task để xem các thay đổi của nó, rồi thử bộ lọc **Done**.'
              )
            ]
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Implement view of the sample session', 'Màn hình Implement của phiên mẫu'),
            role: T(
              'It is a made-up session you can read safely. It does not follow your own manual run, so your changes log stays the one to read.',
              'Đây là một phiên giả lập mà bạn có thể đọc an toàn. Nó không theo dõi lần chạy thủ công của bạn, nên changes log của bạn vẫn là bản để đọc.'
            ),
            scene: 'canvas-implement',
            parts: [
              {
                n: 1,
                label: T('Task board', 'Task board'),
                text: T(
                  'Backlog, In progress and Done tasks side by side.',
                  'Các task Backlog, In progress và Done cạnh nhau.'
                )
              },
              {
                n: 2,
                label: T('Filters', 'Bộ lọc'),
                text: T(
                  'Show In progress, Backlog, Done or All tasks.',
                  'Hiển thị task In progress, Backlog, Done hoặc All.'
                )
              },
              {
                n: 3,
                label: T('Changes of a task', 'Các thay đổi của một task'),
                text: T(
                  'The files a task changed, and how it was checked.',
                  'Các tệp mà một task đã thay đổi, và cách nó được kiểm tra.'
                )
              },
              {
                n: 4,
                label: T('Change map status', 'Trạng thái change map'),
                text: T(
                  'Each part marked as done, in progress, or still needed.',
                  'Mỗi phần được đánh dấu là đã xong, đang làm hoặc còn cần làm.'
                )
              }
            ],
            doIt: [
              T(
                'Open the sample session with **Show the sample session**. It opens at its Implement stage.',
                'Mở phiên mẫu bằng **Show the sample session**. Nó mở ở giai đoạn Implement.'
              ),
              T(
                'Find the four numbered parts, and expand one task.',
                'Tìm bốn phần được đánh số và mở rộng một task.'
              ),
              T(
                'Compare with your own changes log in the editor.',
                'So sánh với changes log của chính bạn trong editor.'
              )
            ],
            fallback: T(
              'Skip the canvas. Open your changes log in the editor and look for what changed under each task and any `## Follow-Up Items`.',
              'Bỏ qua canvas. Mở changes log của bạn trong editor và tìm những gì đã thay đổi dưới từng task cùng mục `## Follow-Up Items` nếu có.'
            )
          },
          {
            type: 'check',
            id: 'implement-canvas-preview-opened',
            kind: 'requirement',
            label: T(
              'I opened the sample session\'s Implement view, or I chose to stay in plain chat.',
              'Tôi đã mở màn hình Implement của phiên mẫu, hoặc tôi chọn ở lại với chat thông thường.'
            )
          },
          {
            type: 'check',
            id: 'implement-canvas-preview-sample',
            kind: 'verify',
            label: T(
              'The sample Implement view shows a task board, filters, changes under a task, and a change map.',
              'Màn hình Implement của phiên mẫu hiển thị bảng task, bộ lọc, các thay đổi dưới một task và một change map.'
            )
          }
        ]
      },
      {
        id: 'implement-check-git-status',
        title: { en: 'Check what Git will see', vi: 'Kiểm tra những gì Git sẽ thấy' },
        why: {
          en: 'You want to commit the app, and you do not want to drag the HVE tracking files along.',
          vi: 'Bạn muốn commit ứng dụng, và không muốn kéo theo các tệp theo dõi của HVE.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Open a terminal in `hve-quiz` (on the CLI route, use a second terminal so Copilot keeps running) and run this command.',
              vi: 'Mở một terminal trong `hve-quiz` (với CLI, hãy dùng terminal thứ hai để Copilot vẫn chạy) rồi chạy lệnh này.'
            }
          },
          { type: 'command', label: { en: 'See what changed', vi: 'Xem những gì đã thay đổi' }, ref: 'gitStatus' },
          {
            type: 'expect',
            text: {
              en: 'You see your new app files listed as untracked. `.copilot-tracking/` is not listed, because of the ignore rule you added in [Module 3](#first-rpi). Your `.gitignore` may be listed too if it was not committed earlier. That is fine.',
              vi: 'Bạn thấy các tệp mới của ứng dụng nằm trong danh sách chưa được theo dõi (untracked). `.copilot-tracking/` không xuất hiện vì quy tắc ignore bạn đã thêm ở [Module 3](#first-rpi). `.gitignore` của bạn cũng có thể xuất hiện nếu trước đó nó chưa được commit. Như vậy là ổn.'
            }
          },
          { type: 'command', label: { en: 'Confirm the ignore rule', vi: 'Xác nhận quy tắc ignore' }, ref: 'gitCheckIgnore' },
          {
            type: 'text',
            text: {
              en: 'This prints the `.gitignore` line that hides `.copilot-tracking`.',
              vi: 'Lệnh này in ra dòng trong `.gitignore` đang che `.copilot-tracking`.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'If `.copilot-tracking/` still shows up in `git status`, do not commit yet. Add the ignore rule with the command below, then run `git status` again.',
              vi: 'Nếu `.copilot-tracking/` vẫn xuất hiện trong `git status`, đừng commit vội. Hãy thêm quy tắc ignore bằng lệnh bên dưới, rồi chạy lại `git status`.'
            }
          },
          {
            type: 'command',
            label: { en: 'Add the ignore rule if it is missing', vi: 'Thêm quy tắc ignore nếu còn thiếu' },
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
              en: 'I ran `git status` in my `hve-quiz` folder.',
              vi: 'Tôi đã chạy `git status` trong thư mục `hve-quiz`.'
            }
          },
          {
            type: 'check',
            id: 'implement-check-git-status-ignored',
            kind: 'verify',
            label: {
              en: '`git status` lists my app files and does not list `.copilot-tracking/`.',
              vi: '`git status` liệt kê các tệp của ứng dụng và không liệt kê `.copilot-tracking/`.'
            }
          }
        ]
      },
      {
        id: 'implement-commit',
        title: { en: 'Commit the app', vi: 'Commit ứng dụng' },
        why: {
          en: 'A commit saves a version that works and gives Review a clear point to compare against.',
          vi: 'Một commit lưu lại phiên bản đã chạy tốt và cho Review một mốc rõ ràng để đối chiếu.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Run these three commands in order, in the terminal you opened in `hve-quiz`.',
              vi: 'Chạy ba lệnh này theo thứ tự, trong terminal bạn đã mở ở `hve-quiz`.'
            }
          },
          { type: 'command', label: { en: '1. Stage everything', vi: '1. Đưa mọi thay đổi vào staging' }, ref: 'gitAddAll' },
          { type: 'command', label: { en: '2. Commit', vi: '2. Commit' }, ref: 'gitCommitFirst' },
          { type: 'command', label: { en: '3. Look at the history', vi: '3. Xem lại lịch sử' }, ref: 'gitLog' },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: '`git add -A` stages every untracked file in the folder. Look at your `git status` output from the previous step first, and make sure only your app files are there. A commit stays on your machine: nothing is pushed anywhere.',
              vi: '`git add -A` đưa mọi tệp chưa được theo dõi trong thư mục vào staging. Hãy xem lại kết quả `git status` ở bước trước và chắc chắn chỉ có các tệp của ứng dụng. Commit chỉ nằm trên máy bạn: không có gì được đẩy lên đâu cả.'
            }
          },
          {
            type: 'expect',
            text: {
              en: '`git log --oneline` shows one line with a short hash and the message `feat: add HVE Quiz`.',
              vi: '`git log --oneline` hiển thị một dòng gồm mã băm ngắn và thông điệp `feat: add HVE Quiz`.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'If the commit fails', vi: 'Nếu commit bị lỗi' },
            text: {
              en: 'If `git commit` fails with `Author identity unknown`, Git does not know who you are yet. Set `user.name` and `user.email` as you did in [Module 1](#prereqs), then run the commit again.',
              vi: 'Nếu `git commit` báo lỗi `Author identity unknown`, nghĩa là Git chưa biết bạn là ai. Hãy đặt `user.name` và `user.email` như bạn đã làm ở [Module 1](#prereqs), rồi chạy lại lệnh commit.'
            }
          },
          {
            type: 'check',
            id: 'implement-commit-run',
            kind: 'requirement',
            label: {
              en: 'I staged everything with `git add -A` and committed it.',
              vi: 'Tôi đã đưa mọi thay đổi vào staging bằng `git add -A` và commit chúng.'
            }
          },
          {
            type: 'check',
            id: 'implement-commit-log',
            kind: 'verify',
            label: {
              en: '`git log --oneline` shows my new commit.',
              vi: '`git log --oneline` hiển thị commit mới của tôi.'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
