/* M3 "Your first /rpi": a practice folder, a Git repository that ignores tracking files, and a first answer from /rpi. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'first-rpi',
    group: 'core',
    title: T('Your first {{skill:rpi}}', '{{skill:rpi}} đầu tiên của bạn'),
    summary: T(
      'Create the practice folder for HVE Quiz, keep tracking files out of Git, and see `{{skill:rpi}}` answer.',
      'Tạo thư mục thực hành cho HVE Quiz, giữ các tệp theo dõi ngoài Git, và xem `{{skill:rpi}}` trả lời.'
    ),
    goal: T(
      'Create the hve-quiz practice repository, keep tracking files out of Git, and watch {{skill:rpi}} answer a question without starting work.',
      'Tạo repository thực hành hve-quiz, giữ các tệp theo dõi ngoài Git, và xem {{skill:rpi}} trả lời một câu hỏi mà không bắt đầu công việc.'
    ),
    produces: [
      T('An hve-quiz folder that is a Git repository', 'Thư mục hve-quiz là một Git repository'),
      T('A .gitignore that ignores .copilot-tracking/', 'Tệp .gitignore bỏ qua .copilot-tracking/')
    ],
    needs: [
      T('Module 2 done, so the rpi skill shows up', 'Đã xong module 2, skill rpi đã hiện ra'),
      T('Git installed with your identity set', 'Git đã cài và đã đặt identity')
    ],
    done: [
      T('git check-ignore matches the tracking folder', 'git check-ignore khớp với thư mục theo dõi'),
      T('{{skill:rpi}} answered the verification prompt in your session', '{{skill:rpi}} đã trả lời prompt kiểm tra trong phiên của bạn')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        T(
          'The order matters: git init, then the .gitignore line, then the first git add. That is the same habit you want teams to adopt for every repository that uses HVE.',
          'Thứ tự rất quan trọng: git init, rồi dòng .gitignore, rồi mới git add đầu tiên. Đây cũng là thói quen bạn muốn các nhóm áp dụng cho mọi repository dùng HVE.'
        ),
        T(
          'Explain tool approvals: the client may ask to read or write files or run commands. The practice folder is the safe place to say yes, after reading the request.',
          'Giải thích về phê duyệt công cụ: client có thể xin phép đọc hoặc ghi tệp hoặc chạy lệnh. Thư mục thực hành là nơi an toàn để đồng ý, sau khi đã đọc yêu cầu.'
        ),
        T(
          'In the Copilot App the skill picker may show the skill with or without a plugin prefix. Either form is fine as long as it runs the rpi skill.',
          'Trong Copilot App, bộ chọn skill có thể hiển thị skill có hoặc không có tiền tố plugin. Dạng nào cũng được miễn là nó chạy skill rpi.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room to read their `{{skill:rpi}}` answer aloud, one sentence about phase=full and one about `{{skill:code-review}}`.',
          'Điểm kiểm tra: mời cả lớp đọc to câu trả lời của `{{skill:rpi}}`, một câu về phase=full và một câu về `{{skill:code-review}}`.'
        ),
        T(
          'Checkpoint: ask the room, "Who got an approval prompt, and what did it ask for?"',
          'Điểm kiểm tra: hỏi cả lớp, "Ai nhận được yêu cầu phê duyệt, và nó xin phép làm gì?"'
        )
      ]
    },
    steps: [
      {
        id: 'first-rpi-folder',
        title: T('Create the practice folder', 'Tạo thư mục thực hành'),
        why: T(
          'You build HVE Quiz in its own empty folder, away from anything important.',
          'Bạn xây HVE Quiz trong một thư mục trống riêng, tách khỏi mọi thứ quan trọng.'
        ),
        blocks: [
          {
            type: 'steps',
            items: [
              T('In a terminal, go to a place for practice projects, for example your Documents folder. Do not use a folder that is already a Git project.', 'Trong terminal, đi tới nơi dành cho các dự án thực hành, ví dụ thư mục Documents. Đừng dùng thư mục đã là một dự án Git.'),
              T('Run the commands below. They create the folder and go into it.', 'Chạy các lệnh bên dưới. Chúng tạo thư mục và đi vào trong đó.')
            ]
          },
          { type: 'command', label: T('Create and enter `hve-quiz`', 'Tạo và vào thư mục `hve-quiz`'), ref: 'mkdirQuiz' },
          {
            type: 'check',
            id: 'first-rpi-folder-created',
            kind: 'requirement',
            label: T('I created an empty folder named `hve-quiz` and my terminal is inside it.', 'Tôi đã tạo một thư mục trống tên `hve-quiz` và terminal của tôi đang ở trong đó.')
          }
        ]
      },
      {
        id: 'first-rpi-git',
        title: T('Turn the folder into a Git repository', 'Biến thư mục thành repository Git'),
        why: T(
          'The Review phase reads your Git changes, and you will commit your app later.',
          'Phase Review đọc các thay đổi Git của bạn, và bạn sẽ commit ứng dụng của mình sau đó.'
        ),
        blocks: [
          { type: 'command', label: T('Initialize the repository', 'Khởi tạo repository'), ref: 'gitInit' },
          { type: 'command', label: T('See its state', 'Xem trạng thái của nó'), ref: 'gitStatus' },
          {
            type: 'expect',
            text: T(
              'Git says there are no commits yet. Your branch may be called `main` or `master`; both are fine.',
              'Git cho biết chưa có commit nào. Nhánh của bạn có thể tên `main` hoặc `master`; cả hai đều được.'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('Did you skip the Git identity in module 1?', 'Bạn đã bỏ qua phần Git identity ở module 1?'),
            text: T(
              'Set your name and email for this repository only, so global settings stay untouched: run `git config user.name "Your Name"` and `git config user.email "you@example.com"` (without `--global`) with your own values.',
              'Hãy đặt tên và email chỉ cho repository này, để cài đặt toàn cục không bị đổi: chạy `git config user.name "Your Name"` và `git config user.email "you@example.com"` (không có `--global`) với giá trị của chính bạn.'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-git-initialized',
            kind: 'verify',
            label: T('`git status` shows a new repository with no commits yet.', '`git status` cho thấy một repository mới chưa có commit nào.')
          }
        ]
      },
      {
        id: 'first-rpi-ignore',
        title: T('Keep `.copilot-tracking/` out of Git', 'Giữ `.copilot-tracking/` ngoài Git'),
        why: T(
          'HVE saves plans and reviews in `.copilot-tracking/`. They are local working notes, not code you want in your history.',
          'HVE lưu kế hoạch và kết quả review trong `.copilot-tracking/`. Đó là ghi chú làm việc cục bộ, không phải mã nguồn bạn muốn đưa vào lịch sử.'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Do this **before** your first `git add`. The command adds one line to `.gitignore` and creates the file if it does not exist.',
              'Hãy làm việc này **trước** lần `git add` đầu tiên. Lệnh này thêm một dòng vào `.gitignore` và tạo tệp nếu chưa có.'
            )
          },
          { type: 'command', label: T('Add the ignore rule', 'Thêm quy tắc bỏ qua'), byOs: HVE.refs.items.gitignoreAppend.byOs },
          { type: 'command', label: T('Check that Git will ignore the folder', 'Kiểm tra Git sẽ bỏ qua thư mục'), ref: 'gitCheckIgnore' },
          {
            type: 'expect',
            text: T(
              'The check prints the rule that matches, for example `.gitignore:1:.copilot-tracking/`. If it prints nothing, the rule is missing.',
              'Lệnh kiểm tra in ra quy tắc khớp, ví dụ `.gitignore:1:.copilot-tracking/`. Nếu nó không in gì, quy tắc đang bị thiếu.'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-ignore-added',
            kind: 'requirement',
            label: T('I added `.copilot-tracking/` to `.gitignore`.', 'Tôi đã thêm `.copilot-tracking/` vào `.gitignore`.')
          },
          {
            type: 'check',
            id: 'first-rpi-ignore-verified',
            kind: 'verify',
            label: T('`git check-ignore` printed the matching rule.', '`git check-ignore` đã in ra quy tắc khớp.')
          }
        ]
      },
      {
        id: 'first-rpi-open',
        title: T('Open the folder in your client', 'Mở thư mục trong client của bạn'),
        why: T(
          'HVE works on the folder your client has open.',
          'HVE làm việc trên thư mục mà client của bạn đang mở.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'Starting a new session after install is in the install guide. Opening a folder as an App project was not run or found documented, so follow what your App shows.',
            'Việc bắt đầu phiên mới sau khi cài có trong hướng dẫn cài đặt. Mở một thư mục làm dự án trong App chưa được chạy thử và cũng chưa thấy tài liệu, nên hãy làm theo những gì App hiển thị.'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('In the Copilot App, open the `hve-quiz` folder as your project.', 'Trong Copilot App, mở thư mục `hve-quiz` làm dự án của bạn.'),
                    T('Start a **new session** in that project so the installed plugin is loaded.', 'Bắt đầu một **phiên mới** trong dự án đó để plugin đã cài được nạp.')
                  ]
                },
                {
                  type: 'check',
                  id: 'first-rpi-open-app',
                  kind: 'verify',
                  label: T('My app session is open in the `hve-quiz` folder.', 'Phiên trong app của tôi đang mở ở thư mục `hve-quiz`.')
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('Make sure your terminal is still inside `hve-quiz`.', 'Đảm bảo terminal của bạn vẫn đang ở trong `hve-quiz`.'),
                    T('Run `copilot` there. The folder you start it in is the folder it works on.', 'Chạy `copilot` tại đó. Thư mục bạn khởi chạy nó chính là thư mục nó làm việc.')
                  ]
                },
                { type: 'command', label: T('Start Copilot CLI in the folder', 'Khởi động Copilot CLI trong thư mục'), ref: 'cliStart' },
                {
                  type: 'check',
                  id: 'first-rpi-open-cli',
                  kind: 'verify',
                  label: T('I started `copilot` from inside the `hve-quiz` folder.', 'Tôi đã chạy `copilot` từ bên trong thư mục `hve-quiz`.')
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('In VS Code choose **File > Open Folder** and select `hve-quiz`.', 'Trong VS Code chọn **File > Open Folder** và chọn `hve-quiz`.'),
                    T('Start a **new chat** and check that the title begins with **Copilot**, not **Local**.', 'Bắt đầu một **cuộc chat mới** và kiểm tra tiêu đề bắt đầu bằng **Copilot**, không phải **Local**.')
                  ]
                },
                {
                  type: 'check',
                  id: 'first-rpi-open-vscode',
                  kind: 'verify',
                  label: T('VS Code has `hve-quiz` open and my chat title starts with **Copilot**.', 'VS Code đang mở `hve-quiz` và tiêu đề chat của tôi bắt đầu bằng **Copilot**.')
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Your client may ask whether you trust this folder. It is your own empty practice folder, so trusting it is fine.',
              'Client có thể hỏi bạn có tin cậy thư mục này không. Đây là thư mục thực hành trống của chính bạn, nên có thể tin cậy.'
            )
          }
        ]
      },
      {
        id: 'first-rpi-verify',
        title: T('Send your first `{{skill:rpi}}` prompt', 'Gửi prompt `{{skill:rpi}}` đầu tiên'),
        why: T(
          'This prompt only asks a question. It proves the skill loads and answers, without starting any work.',
          'Prompt này chỉ đặt một câu hỏi. Nó chứng minh skill nạp được và trả lời được, mà không bắt đầu công việc nào.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The HVE getting-started guide supplies this verification prompt. For the App it says to choose the `rpi` skill while the install guide lists `/rpi`, and neither was run here.',
            'Hướng dẫn bắt đầu của HVE cung cấp prompt kiểm tra này. Với App, nó nói chọn skill `rpi` còn hướng dẫn cài đặt ghi `/rpi`, và chưa cái nào được chạy thử ở đây.'
          ),
          source: 'urlGettingStarted',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'prompt',
            label: T('Verification prompt', 'Prompt kiểm tra'),
            text: T(
              '{{skill:rpi}} I am learning HVE Core. Explain when to use phase=full, when a single phase such as phase=plan or phase=research is enough, and when to use {{skill:code-review}} instead. Do not start a task yet.',
              '{{skill:rpi}} Tôi đang học HVE Core. Hãy giải thích khi nào dùng phase=full, khi nào chỉ cần một phase riêng lẻ như phase=plan hoặc phase=research, và khi nào nên dùng {{skill:code-review}} thay thế. Chưa bắt đầu tác vụ nào cả.'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'callout',
                  kind: 'tip',
                  title: T('Copilot App: picking the skill', 'Copilot App: chọn skill'),
                  text: T(
                    'If typing `{{skill:rpi}}` does not insert the skill, choose the `rpi` skill from the skill list, then type the rest of the message. If your app lists it with a plugin prefix, such as `/hve-core:rpi`, use that form.',
                    'Nếu gõ `{{skill:rpi}}` không chèn được skill, hãy chọn skill `rpi` từ danh sách skill rồi gõ phần còn lại của tin nhắn. Nếu app liệt kê nó kèm tiền tố plugin, như `/hve-core:rpi`, hãy dùng dạng đó.'
                  )
                }
              ],
              cli: [],
              vscode: []
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Read each approval prompt', 'Đọc từng yêu cầu phê duyệt'),
            text: T(
              'Copilot may ask permission to read or write files or run a command. This practice folder is the right place to allow it, but read what it asks for before you accept.',
              'Copilot có thể xin phép đọc hoặc ghi tệp hoặc chạy một lệnh. Thư mục thực hành này là nơi phù hợp để cho phép, nhưng hãy đọc nội dung yêu cầu trước khi đồng ý.'
            )
          },
          {
            type: 'expect',
            scene: 'skill-list',
            text: T(
              'Copilot explains the three choices: a full resumable run (`phase=full`), a single phase for a narrow job, and `{{skill:code-review}}` for an independent review of existing changes. Its wording will differ from run to run.',
              'Copilot giải thích ba lựa chọn: chạy đầy đủ có thể tiếp tục (`phase=full`), một phase riêng lẻ cho việc hẹp, và `{{skill:code-review}}` để review độc lập các thay đổi có sẵn. Cách diễn đạt sẽ khác nhau giữa các lần chạy.'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-verify-sent',
            kind: 'requirement',
            label: T('I sent the verification prompt in my `hve-quiz` session.', 'Tôi đã gửi prompt kiểm tra trong phiên `hve-quiz` của mình.')
          },
          {
            type: 'check',
            id: 'first-rpi-verify-answer',
            kind: 'verify',
            label: T(
              'The answer tells apart a full run, a single phase, and `{{skill:code-review}}`.',
              'Câu trả lời phân biệt được chạy đầy đủ, một phase riêng lẻ và `{{skill:code-review}}`.'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('No useful answer?', 'Không có câu trả lời hữu ích?'),
            text: T(
              'Go back to the check in module 2: is `rpi` listed when you type a slash? If not, fix that first. If it is, start a new session and send the prompt again.',
              'Hãy quay lại bước kiểm tra ở module 2: `rpi` có trong danh sách khi bạn gõ dấu gạch chéo không? Nếu không, hãy sửa việc đó trước. Nếu có, hãy bắt đầu phiên mới và gửi lại prompt.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Getting started with HVE Core', 'Bắt đầu với HVE Core'), url: U('urlGettingStarted') }]
          }
        ]
      },
      {
        id: 'first-rpi-session-log',
        optional: true,
        title: T('Optional: read what your first `{{skill:rpi}}` did in the Session Log', 'Tùy chọn: đọc `{{skill:rpi}}` đầu tiên đã làm gì trong Session Log'),
        summary: T(
          'The Session Log canvas shows prompts, tool calls, and context use. Skip this step to stay in plain chat.',
          'Canvas Session Log hiển thị prompt, lệnh gọi tool và mức dùng context. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'You can see what Copilot actually did, not only what it said. That is the fastest way to learn how HVE works under the hood.',
          'Bạn thấy được Copilot thực sự đã làm gì, chứ không chỉ những gì nó nói. Đó là cách nhanh nhất để hiểu HVE hoạt động bên trong ra sao.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the Session Log guide. The canvas was opened in the Copilot app on a live session and its tabs, tool call cards, and inspector were read. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn Session Log. Canvas đã được mở trong ứng dụng Copilot trên một phiên đang chạy và các tab, thẻ lệnh gọi tool và bảng inspector đã được đọc. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvasSessionLog',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Canvases must be on for your client. If you skipped the [optional canvas check](#install-canvas-check), do that first. Then ask Copilot to open the Session Log canvas. It opens on your current session and refreshes while you look at it.',
              'Canvas phải được bật cho client của bạn. Nếu bạn đã bỏ qua [bước kiểm tra canvas tùy chọn](#install-canvas-check), hãy làm bước đó trước. Sau đó nhờ Copilot mở canvas Session Log. Nó mở ở phiên hiện tại của bạn và tự làm mới khi bạn đang xem.'
            )
          },
          {
            type: 'prompt',
            label: T('Open the Session Log', 'Mở Session Log'),
            text: T(
              'Open the Session Log canvas.',
              'Hãy mở canvas Session Log.'
            )
          },
          {
            type: 'canvas',
            canvas: 'session-log',
            source: 'urlCanvasSessionLog',
            view: T('Outline, transcript, and Activity', 'Outline, bản ghi và Activity'),
            role: T(
              'It lays out your first `{{skill:rpi}}` session as a log: your prompt, what Copilot called, and what it was given.',
              'Nó trình bày phiên `{{skill:rpi}}` đầu tiên của bạn dưới dạng nhật ký: prompt của bạn, những gì Copilot đã gọi và những gì nó được cung cấp.'
            ),
            scene: 'session-log',
            parts: [
              {
                n: 1,
                label: T('Sidebar tabs', 'Các tab thanh bên'),
                text: T(
                  '**Sessions** switches between recorded sessions, **Outline** lists the agents and your prompts, and **Details** is the third tab.',
                  '**Sessions** chuyển giữa các phiên đã ghi, **Outline** liệt kê các agent và prompt của bạn, còn **Details** là tab thứ ba.'
                )
              },
              {
                n: 2,
                label: T('Transcript', 'Bản ghi'),
                text: T(
                  'Your prompt, each tool call Copilot made with its arguments and output, and any subagent it started.',
                  'Prompt của bạn, từng lệnh gọi tool mà Copilot đã thực hiện cùng đối số và kết quả, và mọi subagent nó đã khởi động.'
                )
              },
              {
                n: 3,
                label: T('Inspector', 'Inspector'),
                text: T(
                  '**Activity** counts turns, tool calls, and subagents. **Context** lists what the model is given, such as tools, skills, instructions, and plugins.',
                  '**Activity** đếm các lượt, lệnh gọi tool và subagent. **Context** liệt kê những gì model được cung cấp, như tool, skill, instruction và plugin.'
                )
              },
              {
                n: 4,
                label: T('Live', 'Live'),
                text: T(
                  'The log refreshes while it is visible. Select **Live** to pause the updates.',
                  'Nhật ký tự làm mới khi đang hiển thị. Chọn **Live** để tạm dừng cập nhật.'
                )
              }
            ],
            doIt: [
              T('Ask Copilot to open the Session Log canvas with the prompt above.', 'Nhờ Copilot mở canvas Session Log bằng prompt ở trên.'),
              T('Find your verification prompt in the transcript, then open a tool call card if there is one.', 'Tìm prompt kiểm tra của bạn trong bản ghi, rồi mở một thẻ lệnh gọi tool nếu có.'),
              T('Open **Context** in the inspector and look at what Copilot was given.', 'Mở **Context** trong inspector và xem những gì Copilot được cung cấp.')
            ],
            fallback: T(
              'Ask Copilot in the chat which tools it called and which skills it loaded in this session. The answer is a summary from the model, not the full log.',
              'Hãy hỏi Copilot trong chat nó đã gọi những tool nào và nạp những skill nào trong phiên này. Câu trả lời chỉ là bản tóm tắt từ model, không phải toàn bộ nhật ký.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('It can show private content', 'Nó có thể hiển thị nội dung riêng tư'),
            text: T(
              'The log shows what is in your sessions, including prompts and file contents, and **Sessions** can list your other sessions. Do not share your screen or a screenshot of it without checking what is visible first.',
              'Nhật ký hiển thị những gì có trong các phiên của bạn, kể cả prompt và nội dung tệp, và **Sessions** có thể liệt kê các phiên khác của bạn. Đừng chia sẻ màn hình hay ảnh chụp màn hình của nó khi chưa kiểm tra những gì đang hiển thị.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('If your first prompt made no tool calls', 'Nếu prompt đầu tiên không gọi tool nào'),
            text: T(
              'That is fine. The prompt only asked a question, so the log may show just your prompt and the answer.',
              'Không sao. Prompt chỉ đặt một câu hỏi, nên nhật ký có thể chỉ hiển thị prompt của bạn và câu trả lời.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Session Log canvas guide', 'Hướng dẫn canvas Session Log'), url: U('urlCanvasSessionLog') }]
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-open',
            kind: 'requirement',
            label: T(
              'I turned canvases on for my client, or I chose to stay in plain chat.',
              'Tôi đã bật canvas cho client của mình, hoặc tôi chọn ở lại với chat thông thường.'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-prompt',
            kind: 'verify',
            label: T(
              'I found my first prompt in the log and can tell which parts are mine and which are Copilot\'s.',
              'Tôi tìm thấy prompt đầu tiên của mình trong nhật ký và phân biệt được phần nào của tôi, phần nào của Copilot.'
            )
          },
          {
            type: 'check',
            id: 'first-rpi-session-log-context',
            kind: 'verify',
            label: T(
              'I opened **Context** and saw what Copilot is given, such as tools and skills.',
              'Tôi đã mở **Context** và thấy những gì Copilot được cung cấp, như tool và skill.'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
