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
        id: 'install-hve-setup',
        title: T('Optional: validate with `/hve-setup`', 'Tùy chọn: kiểm tra bằng `/hve-setup`'),
        optional: true,
        why: T(
          'The `hve-setup` skill can check your installation for you.',
          'Skill `hve-setup` có thể kiểm tra việc cài đặt của bạn giúp bạn.'
        ),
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
