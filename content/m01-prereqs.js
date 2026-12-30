/* M1 "Prerequisites": accounts, Git, Git identity, a browser, and the learner's client signed in. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };

  var HELLO = T(
    'Reply with one short sentence so I know you can read this message.',
    'Hãy trả lời bằng một câu ngắn để tôi biết bạn đọc được tin nhắn này.'
  );

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'prereqs',
    group: 'core',
    title: T('Prerequisites', 'Chuẩn bị'),
    summary: T(
      'Get your accounts, Git, and your client ready and signed in, so nothing blocks you later.',
      'Chuẩn bị tài khoản, Git và client đã đăng nhập, để không có gì cản trở bạn về sau.'
    ),
    goal: T(
      'Get a Copilot-enabled GitHub account, Git with an identity, and one signed-in client that answers a chat message.',
      'Có tài khoản GitHub dùng được Copilot, Git đã có identity, và một client đã đăng nhập trả lời được tin nhắn chat.'
    ),
    produces: [
      T('A client signed in with your GitHub account', 'Một client đã đăng nhập bằng tài khoản GitHub của bạn'),
      T('Git installed with your name and email set', 'Git đã cài và có tên cùng email của bạn')
    ],
    needs: [
      T('A GitHub account with a Copilot plan or seat', 'Tài khoản GitHub có gói hoặc suất Copilot'),
      T('The route you chose in module 0', 'Route bạn đã chọn ở module 0')
    ],
    done: [
      T('Your client answered a plain test message', 'Client của bạn đã trả lời một tin nhắn thử đơn giản'),
      T('Git shows your name and email', 'Git hiển thị tên và email của bạn')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Most blockers are account or policy problems, not technical ones: no Copilot seat, the Copilot CLI policy disabled by an organization owner, or usage limits. Surface them now.',
          'Hầu hết các điểm nghẽn là vấn đề tài khoản hoặc chính sách chứ không phải kỹ thuật: không có suất Copilot, chủ sở hữu tổ chức đã tắt chính sách Copilot CLI, hoặc giới hạn sử dụng. Hãy phát hiện chúng ngay bây giờ.'
        ),
        T(
          'Git identity is the classic late failure: without user.name and user.email the first commit in module 6 fails with "Author identity unknown". Check it here.',
          'Git identity là lỗi hay gặp muộn: nếu thiếu user.name và user.email thì commit đầu tiên ở module 6 sẽ lỗi "Author identity unknown". Hãy kiểm tra ngay tại đây.'
        ),
        T(
          'Pair learners who finish early with a neighbor who is stuck. Use Skip this step only for things an organization blocks.',
          'Ghép học viên xong sớm với bạn bên cạnh đang bị kẹt. Chỉ dùng Bỏ qua bước này cho những thứ bị tổ chức chặn.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who cannot send a chat message in their client?" Note the names and fix them before module 2.',
          'Điểm kiểm tra: hỏi cả lớp, "Ai chưa gửi được tin nhắn chat trong client của mình?" Ghi lại tên và xử lý trước module 2.'
        ),
        T(
          'Checkpoint: ask the room, "Whose Copilot access comes from an organization?" Those learners are the most likely to hit a policy block.',
          'Điểm kiểm tra: hỏi cả lớp, "Quyền Copilot của ai đến từ một tổ chức?" Những học viên này dễ gặp chính sách chặn nhất.'
        )
      ]
    },
    steps: [
      {
        id: 'prereqs-account',
        title: T('GitHub account with Copilot access', 'Tài khoản GitHub có quyền dùng Copilot'),
        why: T(
          'Every route signs in with GitHub and needs an active Copilot plan or seat.',
          'Mọi route đều đăng nhập bằng GitHub và cần một gói hoặc suất Copilot đang hoạt động.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'A Copilot subscription and an organization policy that can disable the CLI are stated on the Copilot CLI install page. Not run against a real organization.',
            'Gói Copilot và chính sách tổ chức có thể tắt CLI được nêu ở trang cài Copilot CLI. Chưa chạy với một tổ chức thật.'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Sign in to github.com, or create a free account.', 'Đăng nhập github.com, hoặc tạo tài khoản miễn phí.'),
              T(
                'Make sure your account has GitHub Copilot: your own plan, or a seat from your organization.',
                'Đảm bảo tài khoản của bạn có GitHub Copilot: gói cá nhân, hoặc một suất từ tổ chức của bạn.'
              ),
              T(
                'If your Copilot seat comes from an organization, ask an administrator whether the Copilot CLI policy is enabled when you plan to use the CLI route.',
                'Nếu suất Copilot của bạn đến từ một tổ chức, hãy hỏi quản trị viên xem chính sách Copilot CLI đã được bật chưa khi bạn định dùng route CLI.'
              )
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'Copilot usage limits apply to your plan, and an organization can switch features off. If you are blocked, tell your facilitator now instead of at module 3.',
              'Giới hạn sử dụng Copilot áp dụng theo gói của bạn, và tổ chức có thể tắt một số tính năng. Nếu bị chặn, hãy báo facilitator ngay bây giờ thay vì đợi đến module 3.'
            )
          },
          {
            type: 'check',
            id: 'prereqs-account-signin',
            kind: 'requirement',
            label: T('I can sign in to github.com.', 'Tôi đăng nhập được github.com.')
          },
          {
            type: 'check',
            id: 'prereqs-account-copilot',
            kind: 'verify',
            label: T('My account has Copilot access (a plan or an organization seat).', 'Tài khoản của tôi có quyền dùng Copilot (một gói hoặc một suất của tổ chức).')
          }
        ]
      },
      {
        id: 'prereqs-git',
        title: T('Install Git', 'Cài đặt Git'),
        why: T(
          'You will keep the app you build in a Git project and commit it, and HVE reads your Git changes when it reviews.',
          'Bạn sẽ giữ ứng dụng mình xây dựng trong một dự án Git và commit nó, và HVE đọc các thay đổi Git của bạn khi review.'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Open a terminal (Terminal on macOS and Linux, PowerShell on Windows) and run the command below. If Git is missing, install it from the link, then open a new terminal.',
              'Mở một terminal (Terminal trên macOS và Linux, PowerShell trên Windows) và chạy lệnh dưới đây. Nếu chưa có Git, hãy cài từ liên kết rồi mở terminal mới.'
            )
          },
          { type: 'command', label: T('Check your Git version', 'Kiểm tra phiên bản Git'), ref: 'gitVersion' },
          {
            type: 'expect',
            text: T(
              'The terminal prints a version, for example `git version 2.45.0`. Your number will differ.',
              'Terminal in ra một phiên bản, ví dụ `git version 2.45.0`. Số của bạn có thể khác.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('Download Git', 'Tải Git'), url: U('urlGitDownload') }]
          },
          {
            type: 'check',
            id: 'prereqs-git-version',
            kind: 'verify',
            label: T('`git --version` prints a version number.', '`git --version` in ra một số phiên bản.')
          }
        ]
      },
      {
        id: 'prereqs-git-identity',
        title: T('Set your Git identity', 'Thiết lập danh tính Git'),
        why: T(
          'Git refuses to commit until it knows who you are.',
          'Git từ chối commit cho đến khi biết bạn là ai.'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Run both commands. Each should print a value.',
              'Chạy cả hai lệnh. Mỗi lệnh phải in ra một giá trị.'
            )
          },
          { type: 'command', label: T('Your Git name', 'Tên Git của bạn'), ref: 'gitUserName' },
          { type: 'command', label: T('Your Git email', 'Email Git của bạn'), ref: 'gitUserEmail' },
          {
            type: 'text',
            text: T(
              'If either command prints nothing, set them with your own name and email (replace the example values).',
              'Nếu một trong hai lệnh không in ra gì, hãy thiết lập bằng tên và email của chính bạn (thay các giá trị ví dụ).'
            )
          },
          { type: 'command', label: T('Set your identity (edit the values first)', 'Thiết lập danh tính (hãy sửa giá trị trước)'), ref: 'gitSetIdentity' },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Without this, commits fail', 'Thiếu bước này, commit sẽ lỗi'),
            text: T(
              'If Git does not know who you are, `git commit` stops with "Author identity unknown". On a shared or borrowed computer, do not change global settings: ask your facilitator, or set the same two values without `--global` inside the `contoso-assistant` repository in module 3.',
              'Nếu Git không biết bạn là ai, `git commit` sẽ dừng với lỗi "Author identity unknown". Trên máy dùng chung hoặc máy mượn, đừng đổi cài đặt toàn cục: hãy hỏi facilitator, hoặc đặt hai giá trị tương tự không có `--global` bên trong repository `contoso-assistant` ở module 3.'
            )
          },
          {
            type: 'check',
            id: 'prereqs-git-identity-set',
            kind: 'verify',
            label: T(
              'Both commands print a value. (Shared computer? Set them without `--global` right after `git init` in module 3, then tick this.)',
              'Cả hai lệnh đều in ra một giá trị. (Máy dùng chung? Hãy đặt chúng không có `--global` ngay sau `git init` ở module 3, rồi tích mục này.)'
            )
          }
        ]
      },
      {
        id: 'prereqs-browser',
        title: T('A modern browser', 'Một trình duyệt hiện đại'),
        why: T(
          'You will open the app you build straight from your file system.',
          'Bạn sẽ mở ứng dụng mình xây dựng trực tiếp từ hệ thống tệp.'
        ),
        blocks: [
          {
            type: 'text',
            text: T(
              'Any current Chrome, Edge, Firefox, or Safari works. No extra software is needed, because Contoso Workshop Assistant is plain HTML, CSS, and JavaScript.',
              'Chrome, Edge, Firefox hoặc Safari bản mới đều dùng được. Không cần thêm phần mềm nào, vì Contoso Workshop Assistant chỉ là HTML, CSS và JavaScript thuần.'
            )
          },
          {
            type: 'check',
            id: 'prereqs-browser-ready',
            kind: 'requirement',
            label: T('I have a current browser installed.', 'Tôi đã có một trình duyệt bản mới.')
          }
        ]
      },
      {
        id: 'prereqs-app-install',
        title: T('Install the GitHub Copilot App', 'Cài đặt GitHub Copilot App'),
        routes: ['app'],
        why: T(
          'The app is your workspace for this route.',
          'Ứng dụng là không gian làm việc của bạn trong route này.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. Installer and first-run screens can change between app versions, so follow what the app shows.',
            'Đã kiểm chứng trong ứng dụng Copilot qua lượt pilot của người hướng dẫn. Trình cài đặt và màn hình chạy lần đầu có thể thay đổi theo phiên bản, nên hãy làm theo những gì ứng dụng hiển thị.'
          ),
          source: 'urlAppDownload',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Download the app from the link below and install it.', 'Tải ứng dụng từ liên kết bên dưới và cài đặt.'),
              T('Open the app and sign in with your GitHub account.', 'Mở ứng dụng và đăng nhập bằng tài khoản GitHub của bạn.'),
              T('Finish the first-run setup it shows you.', 'Hoàn tất phần thiết lập lần đầu mà ứng dụng hiển thị.')
            ]
          },
          { type: 'links', items: [{ label: T('Download the GitHub Copilot App', 'Tải GitHub Copilot App'), url: U('urlAppDownload') }] },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'Setup screens change between app versions. If yours differs from the steps above, follow what the app shows.',
              'Các màn hình thiết lập thay đổi giữa các phiên bản ứng dụng. Nếu màn hình của bạn khác các bước trên, hãy làm theo những gì ứng dụng hiển thị.'
            )
          },
          {
            type: 'check',
            id: 'prereqs-app-install-signed-in',
            kind: 'requirement',
            label: T('The app is installed and I am signed in.', 'Ứng dụng đã được cài và tôi đã đăng nhập.')
          }
        ]
      },
      {
        id: 'prereqs-cli-install',
        title: T('Install Copilot CLI', 'Cài đặt Copilot CLI'),
        routes: ['cli'],
        why: T(
          'The CLI is your workspace for this route.',
          'CLI là không gian làm việc của bạn trong route này.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The WinGet, Homebrew, curl and npm commands and the Node.js 22 requirement match the Copilot CLI install page. Not run on every operating system.',
            'Các lệnh WinGet, Homebrew, curl và npm cùng yêu cầu Node.js 22 khớp với trang cài Copilot CLI. Chưa chạy trên mọi hệ điều hành.'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Choose the command for your system. The first tab matches your operating system.',
              'Chọn lệnh phù hợp với hệ thống của bạn. Tab đầu tiên khớp với hệ điều hành của bạn.'
            )
          },
          {
            type: 'command',
            label: T('Install Copilot CLI', 'Cài đặt Copilot CLI'),
            byOs: {
              windows: U('cliInstallWinget'),
              mac: U('cliInstallBrew'),
              linux: U('cliInstallCurl')
            }
          },
          {
            type: 'command',
            label: T('Or on any system with Node.js 22 or later', 'Hoặc trên mọi hệ thống có Node.js 22 trở lên'),
            ref: 'cliInstallNpm'
          },
          {
            type: 'callout',
            kind: 'warning',
            title: T('Read a script before you pipe it into a shell', 'Hãy đọc script trước khi chuyển nó vào shell'),
            text: T(
              'The `curl ... | bash` method runs a script from the internet. Open https://gh.io/copilot-install in your browser and read it first, or choose WinGet, Homebrew, or npm instead.',
              'Cách `curl ... | bash` chạy một script tải từ internet. Hãy mở https://gh.io/copilot-install trong trình duyệt và đọc trước, hoặc chọn WinGet, Homebrew hay npm thay thế.'
            )
          },
          { type: 'links', items: [{ label: T('Installing Copilot CLI (GitHub Docs)', 'Cài đặt Copilot CLI (GitHub Docs)'), url: U('urlCliInstallDocs') }] },
          {
            type: 'check',
            id: 'prereqs-cli-install-done',
            kind: 'requirement',
            label: T('The install command finished without an error.', 'Lệnh cài đặt đã chạy xong mà không báo lỗi.')
          }
        ]
      },
      {
        id: 'prereqs-cli-login',
        title: T('Start Copilot CLI and sign in', 'Khởi động Copilot CLI và đăng nhập'),
        routes: ['cli'],
        why: T(
          'The first launch needs you to sign in with GitHub.',
          'Lần khởi động đầu tiên cần bạn đăng nhập bằng GitHub.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Starting `copilot` and running `/login` on first launch is stated on the Copilot CLI install page. The organization policy tip comes from the same page. Not run here.',
            'Chạy `copilot` rồi `/login` ở lần khởi động đầu được nêu ở trang cài Copilot CLI. Mẹo về chính sách tổ chức cũng từ trang đó. Chưa chạy ở đây.'
          ),
          source: 'urlCliInstallDocs',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open a new terminal so it picks up the new command.', 'Mở một terminal mới để nhận lệnh vừa cài.'),
              T('Start the CLI with the command below.', 'Khởi động CLI bằng lệnh bên dưới.'),
              T('If it asks you to sign in, run `/login` and follow the prompts.', 'Nếu nó yêu cầu đăng nhập, hãy chạy `/login` và làm theo hướng dẫn.')
            ]
          },
          { type: 'command', label: T('Start Copilot CLI', 'Khởi động Copilot CLI'), ref: 'cliStart' },
          { type: 'command', label: T('Sign in (inside the CLI)', 'Đăng nhập (bên trong CLI)'), ref: 'cliLogin' },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'Cannot sign in, or the CLI says it is not allowed? Your organization may have turned the Copilot CLI policy off. Tell your facilitator.',
              'Không đăng nhập được, hoặc CLI báo không được phép? Có thể tổ chức của bạn đã tắt chính sách Copilot CLI. Hãy báo facilitator.'
            )
          },
          {
            type: 'check',
            id: 'prereqs-cli-login-signed-in',
            kind: 'requirement',
            label: T('Copilot CLI starts and I am signed in.', 'Copilot CLI chạy được và tôi đã đăng nhập.')
          }
        ]
      },
      {
        id: 'prereqs-vscode-setup',
        title: T('Set up VS Code with Copilot Chat', 'Thiết lập VS Code với Copilot Chat'),
        routes: ['vscode'],
        why: T(
          'VS Code is your workspace for this route.',
          'VS Code là không gian làm việc của bạn trong route này.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The VS Code setup guide covers signing in from **Accounts** or **Chat**. Not run here.',
            'Hướng dẫn VS Code mô tả cách đăng nhập từ **Accounts** hoặc **Chat**. Chưa chạy ở đây.'
          ),
          source: 'urlVscodeSetup',
          verified: HVE.refs.items.urlVscodeSetup.verified
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Install the current VS Code if you do not have it, and update it if it is old.', 'Cài VS Code bản mới nếu bạn chưa có, và cập nhật nếu bản đang dùng đã cũ.'),
              T('In **Accounts**, choose **Sign in to use GitHub Copilot**. Use the GitHub account with Copilot access.', 'Trong **Accounts**, chọn **Sign in to use GitHub Copilot**. Dùng tài khoản GitHub có quyền truy cập Copilot.'),
              T('Open **Chat** with **Toggle Chat** and confirm the Copilot icon in the status bar shows you are signed in.', 'Mở **Chat** bằng **Toggle Chat** và kiểm tra biểu tượng Copilot trên thanh trạng thái cho biết bạn đã đăng nhập.')
            ]
          },
          { type: 'links', items: [{ label: T('Download VS Code', 'Tải VS Code'), url: U('urlVscodeDownload') }] },
          {
            type: 'check',
            id: 'prereqs-vscode-setup-chat',
            kind: 'requirement',
            label: T('VS Code is signed in to GitHub and the Chat view opens.', 'VS Code đã đăng nhập GitHub và khung Chat mở được.')
          }
        ]
      },
      {
        id: 'prereqs-first-message',
        title: T('Send your first chat message', 'Gửi tin nhắn chat đầu tiên'),
        why: T(
          'A plain reply proves your sign-in, plan, and client all work before you add HVE.',
          'Một câu trả lời đơn giản chứng minh đăng nhập, gói dịch vụ và client đều hoạt động trước khi bạn thêm HVE.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Validated in the Copilot app during a facilitator pilot. The start-session screens in the CLI and VS Code were not run, so follow what your client shows.',
            'Đã kiểm chứng trong ứng dụng Copilot qua lượt pilot của người hướng dẫn. Màn hình bắt đầu phiên trong CLI và VS Code chưa được chạy thử, nên hãy làm theo những gì client của bạn hiển thị.'
          ),
          source: 'urlGettingStarted',
          verified: '2026-12-29'
        },
        blocks: [
          { type: 'prompt', label: T('Test message', 'Tin nhắn thử'), text: HELLO },
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('In the app, start a new session. If it asks you to pick a folder, any folder is fine for this test.', 'Trong ứng dụng, bắt đầu một phiên mới. Nếu nó yêu cầu chọn thư mục, thư mục nào cũng được cho lần thử này.'),
                    T('Paste the test message and send it.', 'Dán tin nhắn thử và gửi đi.')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-app',
                  kind: 'verify',
                  label: T('The app answered my test message.', 'Ứng dụng đã trả lời tin nhắn thử của tôi.')
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('In your terminal, start `copilot` if it is not already running.', 'Trong terminal, chạy `copilot` nếu nó chưa chạy.'),
                    T('Paste the test message at the prompt and press Enter.', 'Dán tin nhắn thử vào ô prompt và nhấn Enter.')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-cli',
                  kind: 'verify',
                  label: T('Copilot CLI answered my test message.', 'Copilot CLI đã trả lời tin nhắn thử của tôi.')
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('In the Chat view, start a new chat.', 'Trong khung Chat, bắt đầu một cuộc chat mới.'),
                    T('Paste the test message and send it.', 'Dán tin nhắn thử và gửi đi.')
                  ]
                },
                {
                  type: 'check',
                  id: 'prereqs-first-message-vscode',
                  kind: 'verify',
                  label: T('Copilot Chat in VS Code answered my test message.', 'Copilot Chat trong VS Code đã trả lời tin nhắn thử của tôi.')
                }
              ]
            }
          },
          {
            type: 'callout',
            kind: 'tip',
            text: T(
              'No answer? Check that you are signed in, that your Copilot plan is active, and that you have not reached a usage limit. Then ask your facilitator.',
              'Không có phản hồi? Hãy kiểm tra bạn đã đăng nhập, gói Copilot còn hiệu lực và chưa chạm giới hạn sử dụng. Sau đó hỏi facilitator.'
            )
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
