/* M2 "Install HVE Core": choose the plugin, install it on the learner's route, verify /rpi, and fix common problems. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; };
  var T = function (en, vi) { return { en: en, vi: vi }; };

  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'install',
    group: 'core',
    title: T('Install HVE Core', 'Cài đặt HVE Core'),
    summary: T(
      'Install the HVE Core plugin in your client and check that the `rpi` skill shows up.',
      'Cài plugin HVE Core vào client của bạn và kiểm tra skill `rpi` đã xuất hiện.'
    ),
    goal: T(
      'Install the hve-core plugin on your route and confirm the rpi skill appears in a new session.',
      'Cài plugin hve-core theo route của bạn và xác nhận skill rpi xuất hiện trong một phiên mới.'
    ),
    produces: [
      T('The hve-core plugin installed in your client', 'Plugin hve-core đã được cài trong client của bạn'),
      T('The rpi skill visible when you type a slash', 'Skill rpi hiện ra khi bạn gõ dấu gạch chéo')
    ],
    needs: [
      T('Module 1 done, with your client signed in', 'Đã xong module 1, client đã đăng nhập'),
      T('Access to GitHub and the plugin marketplace', 'Truy cập được GitHub và plugin marketplace')
    ],
    done: [
      T('Your client lists the hve-core plugin', 'Client của bạn liệt kê plugin hve-core'),
      T('You can see rpi when you type a slash', 'Bạn thấy rpi khi gõ dấu gạch chéo')
    ],
    facilitator: {
      minutes: 20,
      talkingPoints: [
        T(
          'Install one route only. Mixing All with focused plugins, or the plugin with the VS Code extension, duplicates skills.',
          'Chỉ cài một cách duy nhất. Trộn plugin All với các plugin riêng lẻ, hoặc plugin với extension VS Code, sẽ làm skill bị nhân đôi.'
        ),
        T(
          'In VS Code, HVE Core works only with the Copilot harness. A chat that starts with Local does not load the skills.',
          'Trong VS Code, HVE Core chỉ hoạt động với harness Copilot. Một chat bắt đầu bằng Local sẽ không nạp các skill.'
        ),
        T(
          'This lab installs the current main catalog. Stable and Prerelease carry older catalogs, and a plugin installed from source has no release attestation. Pinning a tag is covered in module 10.',
          'Bài lab này cài catalog main hiện tại. Stable và Prerelease mang các catalog cũ hơn, và plugin cài từ mã nguồn không có chứng thực bản phát hành. Việc ghim tag được nói ở module 10.'
        )
      ],
      checkpoints: [
        T(
          'Checkpoint: ask the room, "Who sees rpi when they type a slash?" Help everyone else with the troubleshooting table before module 3.',
          'Điểm kiểm tra: hỏi cả lớp, "Ai thấy rpi khi gõ dấu gạch chéo?" Giúp những người còn lại bằng bảng xử lý sự cố trước module 3.'
        ),
        T(
          'Checkpoint: ask the VS Code learners, "Does your chat title start with Copilot, not Local?"',
          'Điểm kiểm tra: hỏi các học viên VS Code, "Tiêu đề chat của bạn bắt đầu bằng Copilot chứ không phải Local?"'
        )
      ]
    },
    steps: [
      {
        id: 'install-choose',
        title: T('Choose what to install', 'Chọn thứ cần cài'),
        why: T(
          'One plugin gives you every skill in this lab, and installing two overlapping sets causes duplicates.',
          'Một plugin cho bạn mọi skill trong bài lab này, còn cài hai bộ trùng nhau sẽ gây ra skill bị lặp.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Which plugins carry the canvases comes from the HVE canvas guide and plugin docs. The VS Code extension (VSIX) was not installed to confirm that it has none.',
            'Việc plugin nào mang các canvas lấy từ hướng dẫn canvas và tài liệu plugin của HVE. Extension VS Code (VSIX) chưa được cài để xác nhận nó không có canvas.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'For this workshop install the **All** plugin: `hve-core@hve-core`. It carries `hve-base`, `hve-delivery`, `hve-planning`, and `hve-trust-and-safety`, including the canvases.',
              'Trong workshop này hãy cài plugin **All**: `hve-core@hve-core`. Nó gồm `hve-base`, `hve-delivery`, `hve-planning` và `hve-trust-and-safety`, kể cả các canvas.'
            )
          },
          {
            type: 'table',
            head: [T('Option', 'Lựa chọn'), T('Install name', 'Tên cài đặt'), T('Use it when', 'Dùng khi')],
            rows: [
              [
                T('All (this lab)', 'All (bài lab này)'),
                T('`hve-core@hve-core`', '`hve-core@hve-core`'),
                T('You want every skill and canvas.', 'Bạn muốn có mọi skill và canvas.')
              ],
              [
                T('Focused plugins', 'Plugin riêng lẻ'),
                T('`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`', '`hve-base`, `hve-delivery`, `hve-planning`, `hve-trust-and-safety`'),
                T('You want a smaller install. Use them instead of All, never together.', 'Bạn muốn cài gọn hơn. Dùng thay cho All, không bao giờ dùng cùng lúc.')
              ],
              [
                T('Experimentation (optional)', 'Experimentation (tùy chọn)'),
                T('`hve-experimentation`', '`hve-experimentation`'),
                T('You want experimental slash-only skills. It can sit beside either setup.', 'Bạn muốn các skill thử nghiệm chỉ gọi bằng slash. Nó có thể đi cùng cả hai cách cài.')
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('Where the canvases come from', 'Canvas đến từ đâu'),
            text: {
              en: HVE.refs.canvasHosts.shippedBy.en + ' They are optional: see [Canvases](#start-canvases).',
              vi: HVE.refs.canvasHosts.shippedBy.vi + ' Chúng không bắt buộc: xem [Canvas](#start-canvases).'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              'Do not install All together with the focused plugins. Copilot does not remove duplicates, so skills would appear twice.',
              'Đừng cài All cùng với các plugin riêng lẻ. Copilot không loại bỏ bản trùng, nên skill sẽ xuất hiện hai lần.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'This lab follows the `main` catalog. Release branches such as Stable and Prerelease can carry older catalogs. See module 10 for pinning a release tag.',
              'Bài lab này theo catalog `main`. Các nhánh phát hành như Stable và Prerelease có thể mang catalog cũ hơn. Xem module 10 để biết cách ghim một tag phát hành.'
            )
          },
          {
            type: 'check',
            id: 'install-choose-all',
            kind: 'requirement',
            label: T(
              'I will install only `hve-core@hve-core` and no focused HVE plugins.',
              'Tôi sẽ chỉ cài `hve-core@hve-core` và không cài plugin HVE riêng lẻ nào.'
            )
          }
        ]
      },
      {
        id: 'install-vscode-harness',
        title: T('VS Code: use the Copilot harness', 'VS Code: dùng harness Copilot'),
        routes: ['vscode'],
        why: T(
          'HVE Core supports only the Copilot harness. VS Code\'s Local harness does not load its skills.',
          'HVE Core chỉ hỗ trợ harness Copilot. Harness Local của VS Code không nạp các skill của nó.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Session Target, choosing Copilot before the first prompt, and the chat-title prefix match the HVE install guide. VS Code was not run here, and the control layout can differ.',
            'Session Target, việc chọn Copilot trước prompt đầu tiên và tiền tố tiêu đề chat khớp với hướng dẫn cài đặt HVE. Chưa chạy VS Code ở đây, và bố cục điều khiển có thể khác.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Start a new chat in VS Code.', 'Bắt đầu một cuộc chat mới trong VS Code.'),
              T('Before you send anything, open the **Session Target** control and select **Copilot** (not **Local**).', 'Trước khi gửi bất cứ thứ gì, mở mục **Session Target** và chọn **Copilot** (không chọn **Local**).'),
              T('Look at the start of the chat title: it should say **Copilot**.', 'Nhìn vào đầu tiêu đề chat: nó phải ghi **Copilot**.')
            ]
          },
          {
            type: 'expect',
            scene: 'harness-picker',
            text: T(
              'The session target shows **Copilot** selected. The exact control layout can differ in your VS Code version.',
              'Mục session target hiển thị **Copilot** đã được chọn. Bố cục chính xác của điều khiển có thể khác ở phiên bản VS Code của bạn.'
            )
          },
          { type: 'links', items: [{ label: T('Choose an agent harness (VS Code docs)', 'Chọn harness cho agent (tài liệu VS Code)'), url: U('urlVscodeHarness') }] },
          {
            type: 'check',
            id: 'install-vscode-harness-copilot',
            kind: 'verify',
            label: T('My chat title starts with **Copilot**, not **Local**.', 'Tiêu đề chat của tôi bắt đầu bằng **Copilot**, không phải **Local**.')
          }
        ]
      },
      {
        id: 'install-app',
        title: T('Install the plugin in the Copilot App', 'Cài plugin trong Copilot App'),
        routes: ['app'],
        why: T(
          'The app installs plugins from a marketplace you add once.',
          'Ứng dụng cài plugin từ một marketplace mà bạn chỉ cần thêm một lần.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The Customize, marketplace settings, Install and Installed order, then a new session, matches the HVE install guide. The App was not run here, so labels can differ by version.',
            'Thứ tự Customize, cài đặt marketplace, Install và Installed, rồi một phiên mới, khớp với hướng dẫn cài đặt HVE. Chưa chạy App ở đây nên nhãn có thể khác theo phiên bản.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open **Customize** in the sidebar.', 'Mở **Customize** ở thanh bên.'),
              T('Select the marketplace settings control beside the marketplace dropdown and add `microsoft/hve-core`.', 'Chọn nút cài đặt marketplace cạnh danh sách marketplace và thêm `microsoft/hve-core`.'),
              T('Search the marketplace for `hve-core` and select **Install**.', 'Tìm `hve-core` trong marketplace và chọn **Install**.'),
              T('Open **Installed** to confirm the plugin is listed.', 'Mở **Installed** để xác nhận plugin đã có trong danh sách.'),
              T('Start a **new session** in your project so it loads the plugin.', 'Bắt đầu một **phiên mới** trong dự án của bạn để nó nạp plugin.')
            ]
          },
          {
            type: 'expect',
            scene: 'marketplace-app',
            text: T(
              'You add the marketplace, search for `hve-core`, and install it. Button labels can differ slightly by app version.',
              'Bạn thêm marketplace, tìm `hve-core` và cài đặt. Nhãn nút có thể hơi khác tùy phiên bản ứng dụng.'
            )
          },
          {
            type: 'check',
            id: 'install-app-added',
            kind: 'requirement',
            label: T('I added the `microsoft/hve-core` marketplace and installed `hve-core`.', 'Tôi đã thêm marketplace `microsoft/hve-core` và cài `hve-core`.')
          },
          {
            type: 'check',
            id: 'install-app-listed',
            kind: 'verify',
            label: T('`hve-core` appears under **Installed**.', '`hve-core` xuất hiện trong **Installed**.')
          }
        ]
      },
      {
        id: 'install-cli',
        title: T('Install the plugin with Copilot CLI', 'Cài plugin bằng Copilot CLI'),
        routes: ['cli'],
        why: T(
          'Four short commands add the marketplace, browse it, install the plugin, and prove it is there.',
          'Bốn lệnh ngắn giúp thêm marketplace, xem danh mục, cài plugin và chứng minh nó đã có.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'The four commands and the `hve-core-all` name on older catalogs match the HVE install guide. Not run against a live marketplace here.',
            'Bốn lệnh và tên `hve-core-all` ở các catalog cũ khớp với hướng dẫn cài đặt HVE. Chưa chạy với marketplace thật ở đây.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'text',
            text: T(
              'Run these in a terminal, one at a time. If you are still inside the `copilot` chat from the previous module, open a second terminal window instead: do not type them into the chat.',
              'Chạy các lệnh này trong một terminal, từng lệnh một. Nếu bạn vẫn đang ở trong chat của `copilot` từ module trước, hãy mở một cửa sổ terminal thứ hai: đừng gõ chúng vào chat.'
            )
          },
          { type: 'command', label: T('1. Add the HVE Core marketplace', '1. Thêm marketplace HVE Core'), ref: 'cliMarketAdd' },
          { type: 'command', label: T('2. Browse it', '2. Xem danh mục'), ref: 'cliMarketBrowse' },
          { type: 'command', label: T('3. Install the All plugin', '3. Cài plugin All'), ref: 'cliPluginInstall' },
          { type: 'command', label: T('4. List installed plugins', '4. Liệt kê plugin đã cài'), ref: 'cliPluginList' },
          {
            type: 'expect',
            scene: 'marketplace-cli',
            text: T(
              'The last command lists `hve-core` among your installed plugins. The exact layout of the output can differ between CLI versions.',
              'Lệnh cuối liệt kê `hve-core` trong số các plugin đã cài. Cách trình bày kết quả có thể khác giữa các phiên bản CLI.'
            )
          },
          {
            type: 'callout',
            kind: 'note',
            text: T(
              'If `browse` lists `hve-core-all` as the full bundle instead of `hve-core`, you registered a branch with an older catalog. Install the name that your catalog lists.',
              'Nếu `browse` liệt kê `hve-core-all` là bộ đầy đủ thay vì `hve-core`, bạn đã đăng ký một nhánh có catalog cũ hơn. Hãy cài đúng tên mà catalog của bạn liệt kê.'
            )
          },
          {
            type: 'check',
            id: 'install-cli-installed',
            kind: 'requirement',
            label: T('I ran the marketplace add and plugin install commands.', 'Tôi đã chạy lệnh thêm marketplace và lệnh cài plugin.')
          },
          {
            type: 'check',
            id: 'install-cli-listed',
            kind: 'verify',
            label: T('`copilot plugin list` shows `hve-core`.', '`copilot plugin list` hiển thị `hve-core`.')
          }
        ]
      },
      {
        id: 'install-vscode',
        title: T('Install the plugin in VS Code', 'Cài plugin trong VS Code'),
        routes: ['vscode'],
        why: T(
          'VS Code installs plugins from a marketplace source you add once.',
          'VS Code cài plugin từ một nguồn marketplace mà bạn chỉ cần thêm một lần.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Chat: Open Customizations, Browse, Configure Marketplaces, the trust prompt and the `/plugin` fallback match the HVE install guide. VS Code was not run here.',
            'Chat: Open Customizations, Browse, Configure Marketplaces, hộp thoại tin cậy và cách dùng `/plugin` khớp với hướng dẫn cài đặt HVE. Chưa chạy VS Code ở đây.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'steps',
            items: [
              T('Open the Command Palette and run **Chat: Open Customizations**, then select **Browse**.', 'Mở Command Palette và chạy **Chat: Open Customizations**, rồi chọn **Browse**.'),
              T('Open the source menu, choose **Configure Marketplaces**, select **Add Marketplace**, and enter `microsoft/hve-core`.', 'Mở menu nguồn, chọn **Configure Marketplaces**, chọn **Add Marketplace** và nhập `microsoft/hve-core`.'),
              T('Return to **Browse**, choose the `hve-core` marketplace, and install `hve-core`. The first install from a new marketplace asks you to trust it.', 'Quay lại **Browse**, chọn marketplace `hve-core` và cài `hve-core`. Lần cài đầu từ một marketplace mới sẽ hỏi bạn có tin cậy nó không.')
            ]
          },
          {
            type: 'expect',
            scene: 'marketplace-vscode',
            text: T(
              'The Browse view lists `hve-core` with an **Install** button. If your editor has no **Browse** page, select **Plugins** and then **Browse Marketplace**.',
              'Khung Browse liệt kê `hve-core` kèm nút **Install**. Nếu trình soạn thảo của bạn không có trang **Browse**, hãy chọn **Plugins** rồi **Browse Marketplace**.'
            )
          },
          {
            type: 'text',
            text: T(
              'Prefer typing? You can send these two lines in a Copilot chat session, one at a time, instead of using the menus.',
              'Thích gõ lệnh hơn? Bạn có thể gửi hai dòng này trong một phiên chat Copilot, từng dòng một, thay vì dùng menu.'
            )
          },
          { type: 'command', label: T('Add the marketplace', 'Thêm marketplace'), ref: 'vscodeMarketAdd' },
          { type: 'command', label: T('Install the plugin', 'Cài plugin'), ref: 'vscodePluginInstall' },
          {
            type: 'check',
            id: 'install-vscode-added',
            kind: 'requirement',
            label: T('I added the `microsoft/hve-core` marketplace and installed `hve-core`.', 'Tôi đã thêm marketplace `microsoft/hve-core` và cài `hve-core`.')
          },
          {
            type: 'check',
            id: 'install-vscode-listed',
            kind: 'verify',
            label: T('`hve-core` is listed and enabled on the **Plugins** page.', '`hve-core` có trong danh sách và đã bật ở trang **Plugins**.')
          }
        ]
      },
      {
        id: 'install-verify',
        title: T('Check that `rpi` shows up', 'Kiểm tra `rpi` đã xuất hiện'),
        why: T(
          'If `rpi` is listed, every later module will work.',
          'Nếu `rpi` có trong danh sách, mọi module sau đều sẽ chạy được.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The install guide verifies CLI and VS Code this way, but for the App it says to select a skill and lists `/rpi`. Typing a slash there was not run, so use the skill picker if it differs.',
            'Hướng dẫn cài đặt kiểm tra CLI và VS Code theo cách này, nhưng với App nó nói chọn một skill và ghi `/rpi`. Gõ dấu gạch chéo ở đó chưa được chạy thử, nên hãy dùng bộ chọn skill nếu khác.'
          ),
          source: 'urlInstall',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'byRoute',
            routes: {
              app: [
                {
                  type: 'steps',
                  items: [
                    T('Start a **new session** in your project.', 'Bắt đầu một **phiên mới** trong dự án của bạn.'),
                    T('Type `/` in the message box and look for the `rpi` skill. You can also pick it from the skill list.', 'Gõ `/` vào ô tin nhắn và tìm skill `rpi`. Bạn cũng có thể chọn nó từ danh sách skill.')
                  ]
                }
              ],
              cli: [
                {
                  type: 'steps',
                  items: [
                    T('Start `copilot`, or restart it so it loads the new plugin.', 'Chạy `copilot`, hoặc khởi động lại để nó nạp plugin mới.'),
                    T('Type `/` and look for `rpi`. You can also run `copilot skill list` in a separate terminal.', 'Gõ `/` và tìm `rpi`. Bạn cũng có thể chạy `copilot skill list` trong một terminal khác.')
                  ]
                },
                { type: 'command', label: T('Optional: list skills from a terminal', 'Tùy chọn: liệt kê skill từ terminal'), ref: 'cliSkillList' }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    T('Start a **new chat** and confirm its title begins with **Copilot**.', 'Bắt đầu một **cuộc chat mới** và xác nhận tiêu đề của nó bắt đầu bằng **Copilot**.'),
                    T('Type `/`. In VS Code, plugin skills carry the plugin name, so look for `/hve-core:rpi`.', 'Gõ `/`. Trong VS Code, skill của plugin mang tên plugin, nên hãy tìm `/hve-core:rpi`.')
                  ]
                }
              ]
            }
          },
          {
            type: 'expect',
            scene: 'skill-list',
            text: T(
              'A list of skills opens and includes `rpi`. Other HVE skills such as `code-review` or `security` appear too.',
              'Một danh sách skill mở ra và có `rpi`. Các skill HVE khác như `code-review` hay `security` cũng xuất hiện.'
            )
          },
          {
            type: 'check',
            id: 'install-verify-rpi',
            kind: 'verify',
            label: T('I can see the `rpi` skill when I type a slash.', 'Tôi thấy skill `rpi` khi gõ dấu gạch chéo.')
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('If `rpi` is missing', 'Nếu thiếu `rpi`'),
            text: T(
              'Work down the table below. The most common causes are the Local harness in VS Code, not starting a new session, and installing two overlapping sets.',
              'Hãy xử lý lần lượt theo bảng dưới đây. Nguyên nhân phổ biến nhất là harness Local trong VS Code, chưa bắt đầu phiên mới, và cài hai bộ trùng nhau.'
            )
          },
          {
            type: 'table',
            head: [T('Symptom', 'Triệu chứng'), T('What to try', 'Cách xử lý')],
            rows: [
              [
                T('`rpi` is not listed', '`rpi` không có trong danh sách'),
                T('Start a **new** session or chat. In VS Code, run `Developer: Reload Window`, then start a new chat.', 'Bắt đầu một phiên hoặc cuộc chat **mới**. Trong VS Code, chạy `Developer: Reload Window` rồi bắt đầu cuộc chat mới.')
              ],
              [
                T('VS Code chat title says **Local**', 'Tiêu đề chat VS Code ghi **Local**'),
                T('Start a new chat and select **Copilot** in **Session Target** before the first message.', 'Bắt đầu cuộc chat mới và chọn **Copilot** trong **Session Target** trước tin nhắn đầu tiên.')
              ],
              [
                T('VS Code does not recognize `/rpi`', 'VS Code không nhận `/rpi`'),
                T('Add the plugin prefix: `/hve-core:rpi`.', 'Thêm tiền tố plugin: `/hve-core:rpi`.')
              ],
              [
                T('Skills appear twice', 'Skill xuất hiện hai lần'),
                T('Keep one install route. VS Code also finds plugins installed through the Copilot CLI, so do not install the same plugin on both routes. Do not combine All with focused plugins, or the plugin with the VS Code extension.', 'Chỉ giữ một cách cài. VS Code cũng tìm thấy các plugin được cài qua Copilot CLI, nên đừng cài cùng một plugin trên cả hai route. Không kết hợp All với plugin riêng lẻ, hoặc plugin với extension VS Code.')
              ],
              [
                T('VS Code shows no plugin after installing', 'VS Code không hiện plugin sau khi cài'),
                T('Check that the setting `chat.plugins.enabled` is on, and that you opened a folder or workspace, not a single file. Then run `Developer: Reload Window`.', 'Kiểm tra cài đặt `chat.plugins.enabled` đã bật, và bạn đã mở một thư mục hoặc workspace, không phải một tệp lẻ. Sau đó chạy `Developer: Reload Window`.')
              ],
              [
                T('Plugin installed but not loading', 'Đã cài plugin nhưng không nạp'),
                T('Check the **Plugins** page (VS Code), **Customize** then **Installed** (App), or `copilot plugin list` and `copilot skill list` (CLI).', 'Kiểm tra trang **Plugins** (VS Code), **Customize** rồi **Installed** (App), hoặc `copilot plugin list` và `copilot skill list` (CLI).')
              ]
            ]
          },
          {
            type: 'links',
            items: [
              { label: T('Installing HVE Core', 'Cài đặt HVE Core'), url: U('urlInstall') },
              { label: T('HVE Core troubleshooting', 'Xử lý sự cố HVE Core'), url: U('urlTroubleshooting') }
            ]
          }
        ]
      },
      {
        id: 'install-canvas-check',
        optional: true,
        title: T('Optional: check that the canvases came with the plugin', 'Tùy chọn: kiểm tra canvas đã đi kèm plugin'),
        summary: T(
          'Open the RPI Workflow canvas and its made-up sample session. Skip this step to stay in plain chat.',
          'Mở canvas RPI Workflow và phiên mẫu giả lập của nó. Bỏ qua bước này để dùng chat thông thường.'
        ),
        why: T(
          'If the canvas opens, you know the plugin shipped it and your client can show it, before any real work depends on it.',
          'Nếu canvas mở được, bạn biết plugin đã mang nó theo và client của bạn hiển thị được, trước khi có công việc thật phụ thuộc vào nó.'
        ),
        verification: {
          status: 'documented',
          note: T(
            'Checked against the HVE canvas guide. The Not connected page and the sample session were opened in the Copilot app, but Ask the agent and Copy request were only read, not pressed. The CLI and VS Code clients were not run.',
            'Đối chiếu với hướng dẫn canvas của HVE. Trang Not connected và phiên mẫu đã được mở trong ứng dụng Copilot, nhưng Ask the agent và Copy request chỉ được đọc, chưa được nhấn. Client CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'callout',
            kind: 'note',
            title: T('Preview feature', 'Tính năng preview'),
            text: HVE.refs.canvasHosts.preview
          },
          {
            type: 'text',
            text: T(
              'First turn canvases on for your client, then ask Copilot to open the RPI Workflow canvas.',
              'Trước hết hãy bật canvas cho client của bạn, rồi nhờ Copilot mở canvas RPI Workflow.'
            )
          },
          {
            type: 'byRoute',
            routes: {
              app: [{ type: 'text', text: HVE.refs.canvasHosts.app }],
              cli: [
                { type: 'text', text: HVE.refs.canvasHosts.cli },
                { type: 'command', label: T('Turn on experimental features in a running session', 'Bật tính năng thử nghiệm trong phiên đang chạy'), ref: 'cliExperimental' }
              ],
              vscode: [{ type: 'text', text: HVE.refs.canvasHosts.vscode }]
            }
          },
          {
            type: 'prompt',
            label: T('Open the canvas', 'Mở canvas'),
            text: T(
              'Open the RPI Workflow canvas.',
              'Hãy mở canvas RPI Workflow.'
            )
          },
          {
            type: 'canvas',
            canvas: 'rpi-workflow',
            source: 'urlCanvas',
            view: T('Not connected page', 'Trang Not connected'),
            role: T(
              'A canvas you open yourself does not know your session yet, so it starts here. This page is your proof that the plugin shipped the canvas.',
              'Canvas bạn tự mở chưa biết phiên của bạn, nên nó bắt đầu ở trang này. Trang này là bằng chứng plugin đã mang canvas theo.'
            ),
            scene: 'canvas-not-connected',
            parts: [
              {
                n: 1,
                label: T('Other sessions with RPI work', 'Các phiên khác có công việc RPI'),
                text: T(
                  'Lists local sessions that already have RPI work. **Show here** binds the canvas to one of them.',
                  'Liệt kê các phiên cục bộ đã có công việc RPI. **Show here** gắn canvas với một phiên trong số đó.'
                )
              },
              {
                n: 2,
                label: T('Ask the agent', 'Ask the agent'),
                text: T(
                  'Sends a one-line request naming this canvas to the chat, so Copilot connects it to a session.',
                  'Gửi một yêu cầu một dòng nêu tên canvas này vào chat, để Copilot nối nó với một phiên.'
                )
              },
              {
                n: 3,
                label: T('Copy request', 'Copy request'),
                text: T(
                  'Copies that request so you can paste it into the chat yourself.',
                  'Sao chép yêu cầu đó để bạn tự dán vào chat.'
                )
              },
              {
                n: 4,
                label: T('Show the sample session', 'Show the sample session'),
                text: T(
                  'Opens a made-up session so you can look around without touching your own work.',
                  'Mở một phiên giả lập để bạn xem thử mà không đụng tới công việc của mình.'
                )
              }
            ],
            doIt: [
              T('Ask Copilot to open the RPI Workflow canvas with the prompt above.', 'Nhờ Copilot mở canvas RPI Workflow bằng prompt ở trên.'),
              T('Find the four numbered controls on the Not connected page.', 'Tìm bốn mục được đánh số trên trang Not connected.'),
              T('Select **Show the sample session** and look at the phase rail.', 'Chọn **Show the sample session** và nhìn vào thanh phase.')
            ],
            fallback: T(
              'Skip this step. Nothing later depends on it, and every step works in plain chat.',
              'Bỏ qua bước này. Không có bước nào sau đó phụ thuộc vào nó, và mọi bước đều chạy được trong chat thông thường.'
            )
          },
          {
            type: 'callout',
            kind: 'tip',
            title: T('The sample session', 'Phiên mẫu'),
            text: HVE.refs.canvases['rpi-workflow'].sample
          },
          {
            type: 'callout',
            kind: 'note',
            title: T('If it does not open', 'Nếu nó không mở'),
            text: T(
              'Check that you installed the plugin, not the VS Code extension, that canvases are on for your client, and then start a new session and ask again.',
              'Hãy kiểm tra bạn đã cài plugin, không phải extension VS Code, canvas đã bật cho client của bạn, rồi bắt đầu một phiên mới và nhờ lại.'
            )
          },
          {
            type: 'links',
            items: [{ label: T('RPI Workflow canvas guide', 'Hướng dẫn canvas RPI Workflow'), url: U('urlCanvas') }]
          },
          {
            type: 'check',
            id: 'install-canvas-check-on',
            kind: 'requirement',
            label: T(
              'I turned canvases on for my client, or I chose to stay in plain chat.',
              'Tôi đã bật canvas cho client của mình, hoặc tôi chọn ở lại với chat thông thường.'
            )
          },
          {
            type: 'check',
            id: 'install-canvas-check-sample',
            kind: 'verify',
            label: T(
              'I opened **Show the sample session** and can see the phase rail with Plan, Implement, Review, and Follow-up.',
              'Tôi đã mở **Show the sample session** và thấy thanh phase có Plan, Implement, Review và Follow-up.'
            )
          }
        ]
      },
      {
        id: 'install-hve-setup',
        title: T('Optional: validate with `{{skill:hve-setup}}`', 'Tùy chọn: kiểm tra bằng `{{skill:hve-setup}}`'),
        optional: true,
        why: T(
          'The `hve-setup` skill can check your installation for you.',
          'Skill `hve-setup` có thể kiểm tra việc cài đặt của bạn giúp bạn.'
        ),
        verification: {
          status: 'alpha',
          note: T(
            'The skill docs say it can validate an install, but the consent question and the route prompt described here were not run. Skip the step if it behaves differently.',
            'Tài liệu skill nói nó có thể kiểm tra một bản cài, nhưng câu hỏi xin đồng ý và câu hỏi về cách cài được mô tả ở đây chưa được chạy thử. Hãy bỏ qua bước này nếu nó hoạt động khác.'
          ),
          source: 'urlSkillHveSetup',
          verified: '2026-12-28'
        },
        blocks: [
          {
            type: 'prompt',
            label: T('Validation prompt', 'Prompt kiểm tra'),
            text: T(
              '{{skill:hve-setup}} validate that HVE Core is installed and working in this workspace. Only report what you find. Do not change any files or settings.',
              '{{skill:hve-setup}} hãy kiểm tra xem HVE Core đã được cài và hoạt động trong workspace này chưa. Chỉ báo cáo những gì bạn thấy. Không thay đổi bất kỳ tệp hay cài đặt nào.'
            )
          },
          {
            type: 'callout',
            kind: 'warning',
            text: T(
              '`hve-setup` can also install and configure things, so it starts with a consent question and may ask which install route you use. Say you only want to validate, read each approval prompt, and decline anything you did not ask for. If it does not work on your client, skip this optional step.',
              '`hve-setup` cũng có thể cài đặt và cấu hình, nên nó bắt đầu bằng một câu hỏi xin đồng ý và có thể hỏi bạn dùng cách cài nào. Hãy nói rằng bạn chỉ muốn kiểm tra, đọc từng yêu cầu phê duyệt và từ chối bất cứ thứ gì bạn không yêu cầu. Nếu nó không chạy được trên client của bạn, hãy bỏ qua bước tùy chọn này.'
            )
          },
          {
            type: 'check',
            id: 'install-hve-setup-report',
            kind: 'verify',
            label: T('The skill reported on my installation, and I allowed no change.', 'Skill đã báo cáo về việc cài đặt của tôi, và tôi không cho phép thay đổi nào.')
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
