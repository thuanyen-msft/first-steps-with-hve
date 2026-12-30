/* M10: share HVE Core with a team, keep it updated, fix common problems, learn the vocabulary, and pick next steps. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  var U = function (key) { return HVE.refs.items[key].value; }; // URLs and literal commands from content/refs.js
  var T = function (en, vi) { return { en: en, vi: vi }; };
  HVE.modules = HVE.modules || [];
  HVE.modules.push({
    id: 'team',
    group: 'hero',
    title: { en: 'Team adoption and next steps', vi: 'Áp dụng cho nhóm và bước tiếp theo' },
    summary: {
      en: 'Share HVE Core with your team the careful way, keep it updated, fix common problems, learn the vocabulary, and pick where to go next.',
      vi: 'Chia sẻ HVE Core với nhóm một cách cẩn thận, giữ cho nó luôn được cập nhật, xử lý các sự cố thường gặp, nắm vững thuật ngữ và chọn hướng đi tiếp theo.'
    },
    goal: T(
      'Know how to offer HVE Core to a team, keep it updated, fix common problems, and choose the first real task for RPI.',
      'Biết cách đề xuất HVE Core cho nhóm, giữ nó luôn được cập nhật, xử lý sự cố thường gặp và chọn công việc thực tế đầu tiên cho RPI.'
    ),
    produces: [
      T('A local .github/copilot/settings.json in your practice folder', 'Một tệp .github/copilot/settings.json cục bộ trong thư mục thực hành'),
      T('A written choice: follow main or pin a tag, and one real task for RPI', 'Một lựa chọn bằng chữ: theo main hay ghim tag, và một công việc thực tế cho RPI')
    ],
    needs: [
      T('HVE Core installed on your route (Module 2)', 'HVE Core đã được cài trên route của bạn (Module 2)'),
      T('A practice folder; you do not need to commit anything', 'Một thư mục thực hành; bạn không cần commit gì cả')
    ],
    done: [
      T('You can say what the settings file offers and who should review it', 'Bạn nói được tệp cài đặt đề xuất gì và ai nên xem xét nó'),
      T('You can explain Plan, Implement, Review and Follow-up in one sentence each', 'Bạn giải thích được Plan, Implement, Review và Follow-up, mỗi phần một câu')
    ],
    facilitator: {
      minutes: 15,
      talkingPoints: [
        {
          en: 'A committed `.github/copilot/settings.json` offers the HVE Core marketplace and plugin to everyone who opens the repository, so the team reviews the content first and commits second.',
          vi: 'Tệp `.github/copilot/settings.json` đã được commit sẽ đề xuất marketplace và plugin HVE Core cho tất cả mọi người mở repository, vì vậy nhóm cần xem xét nội dung trước rồi mới commit.'
        },
        {
          en: 'Everyone can turn the plugin off on the Plugins page, enterprise-managed settings take precedence, and the All plugin must never be combined with focused plugins.',
          vi: 'Ai cũng có thể tắt plugin trên trang Plugins, cài đặt do doanh nghiệp quản lý được ưu tiên hơn, và plugin All không bao giờ được dùng chung với các plugin chuyên biệt.'
        },
        {
          en: 'HVE Core changes quickly: pin a tag when the team needs one stable version, update on purpose, and expect older tags, the Stable and Prerelease catalogs, and the VS Code extension to differ from this lab.',
          vi: 'HVE Core thay đổi rất nhanh: hãy ghim (pin) một tag khi nhóm cần một phiên bản ổn định, cập nhật có chủ đích, và lưu ý rằng các tag cũ, catalog Stable và Prerelease, cùng extension VS Code có thể khác với bài lab này.'
        },
        {
          en: 'Most problems come from the wrong harness, a session that has not reloaded, or a duplicate install. The troubleshooting table covers them.',
          vi: 'Hầu hết sự cố đến từ harness sai, phiên chưa được nạp lại hoặc cài trùng. Bảng xử lý sự cố đã bao quát các trường hợp này.'
        }
      ],
      checkpoints: [
        {
          en: 'Checkpoint: ask the room which one real team task you will try RPI on first, and who owns it.',
          vi: 'Điểm kiểm tra: hỏi cả lớp xem nhóm sẽ thử RPI trước tiên trên công việc thực tế nào, và ai phụ trách nó.'
        },
        {
          en: 'Checkpoint: ask the room what the team policy is for committing `.github/copilot/settings.json`: who reviews it, All or focused plugins, and `main` or a pinned tag.',
          vi: 'Điểm kiểm tra: hỏi cả lớp chính sách của nhóm khi commit `.github/copilot/settings.json` là gì: ai review, dùng plugin All hay plugin chuyên biệt, và theo `main` hay một tag đã ghim.'
        },
        {
          en: 'Checkpoint: ask one person to explain Plan, Implement, Review, and Follow-up in one sentence each.',
          vi: 'Điểm kiểm tra: mời một bạn giải thích Plan, Implement, Review và Follow-up, mỗi phần một câu.'
        }
      ]
    },
    steps: [
      /* 1. Offer HVE Core to your team ------------------------------------------------------- */
      {
        id: 'team-settings-file',
        title: { en: 'Offer HVE Core to your team', vi: 'Giới thiệu HVE Core cho nhóm của bạn' },
        summary: {
          en: 'Share a settings file so teammates are offered the HVE Core marketplace and plugin when they open the repository.',
          vi: 'Chia sẻ một tệp cài đặt để đồng đội được đề xuất marketplace và plugin HVE Core khi mở repository.'
        },
        why: {
          en: 'One small file in the repository can set up HVE Core for everyone, but only if the team agrees on what it offers.',
          vi: 'Một tệp nhỏ trong repository có thể thiết lập HVE Core cho mọi người, miễn là cả nhóm đồng ý với những gì tệp đó đề xuất.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Teams share HVE Core with a settings file at `.github/copilot/settings.json`. The content below follows the HVE install guide.',
              vi: 'Nhóm có thể chia sẻ HVE Core bằng tệp `.github/copilot/settings.json`. Nội dung dưới đây lấy theo hướng dẫn cài đặt của HVE.'
            }
          },
          { type: 'code', label: { en: 'Team settings file', vi: 'Tệp cài đặt của nhóm' }, value: U('settingsJson') },
          {
            type: 'list',
            items: [
              {
                en: '`extraKnownMarketplaces` tells the client about an extra marketplace. Here it is the GitHub repository `microsoft/hve-core`, registered under the name `hve-core`.',
                vi: '`extraKnownMarketplaces` cho client biết thêm một marketplace. Ở đây đó là repository GitHub `microsoft/hve-core`, được đăng ký với tên `hve-core`.'
              },
              {
                en: '`enabledPlugins` says which plugins to switch on. `hve-core@hve-core` means the plugin `hve-core` from the marketplace `hve-core`.',
                vi: '`enabledPlugins` cho biết plugin nào được bật. `hve-core@hve-core` nghĩa là plugin `hve-core` lấy từ marketplace `hve-core`.'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'Review before you share', vi: 'Xem xét trước khi chia sẻ' },
            text: {
              en: 'A committed team settings file offers a marketplace and a plugin to everyone who opens the repository. Review the HVE Core content first, then decide as a team whether to commit the file and whether to pin a release tag. For the Copilot CLI the pin syntax is `copilot plugin marketplace add microsoft/hve-core#v4.0.0`. For pinning in team settings, see the HVE docs linked below.',
              vi: 'Tệp cài đặt nhóm đã được commit sẽ đề xuất một marketplace và một plugin cho tất cả mọi người mở repository. Hãy xem xét nội dung HVE Core trước, rồi cả nhóm cùng quyết định có commit tệp này hay không và có ghim (pin) một release tag hay không. Với Copilot CLI, cú pháp ghim là `copilot plugin marketplace add microsoft/hve-core#v4.0.0`. Về cách ghim trong cài đặt của nhóm, hãy xem tài liệu HVE ở các liên kết bên dưới.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE team adoption guide', vi: 'Hướng dẫn áp dụng HVE cho nhóm' }, url: U('urlTeamAdoption') },
              { label: { en: 'Installing HVE Core', vi: 'Cài đặt HVE Core' }, url: U('urlInstall') }
            ]
          },
          {
            type: 'text',
            text: {
              en: '**Practice in your own folder.** You will create the file locally in `contoso-assistant` and not commit it.',
              vi: '**Thực hành trong thư mục của bạn.** Bạn sẽ tạo tệp trên máy trong `contoso-assistant` và không commit nó.'
            }
          },
          {
            type: 'steps',
            items: [
              {
                en: 'Open your `contoso-assistant` folder in your client.',
                vi: 'Mở thư mục `contoso-assistant` trong client của bạn.'
              },
              {
                en: 'Create the folder `.github/copilot` with the command below, or with your editor.',
                vi: 'Tạo thư mục `.github/copilot` bằng lệnh bên dưới hoặc bằng trình soạn thảo.'
              },
              {
                en: 'Create `settings.json` in that folder and paste the snippet from above.',
                vi: 'Tạo tệp `settings.json` trong thư mục đó rồi dán đoạn mã ở trên vào.'
              }
            ]
          },
          {
            type: 'command',
            label: { en: 'Create the folder', vi: 'Tạo thư mục' },
            byOs: {
              windows: 'New-Item -ItemType Directory -Force -Path .github\\copilot',
              mac: 'mkdir -p .github/copilot',
              linux: 'mkdir -p .github/copilot'
            }
          },
          { type: 'command', label: { en: 'See that the file is not committed', vi: 'Kiểm tra tệp chưa được commit' }, ref: 'gitStatus' },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: '`git status` should list the new `.github/` folder as untracked. Leave it uncommitted unless your team decides to commit it. If your client lists skills twice after you add the file, delete the file and see [the troubleshooting step](#team-troubleshooting).',
              vi: '`git status` sẽ liệt kê thư mục `.github/` mới là chưa được theo dõi (untracked). Hãy để nguyên, đừng commit, trừ khi nhóm bạn quyết định commit. Nếu sau khi thêm tệp mà client liệt kê skill hai lần, hãy xóa tệp và xem [bước xử lý sự cố](#team-troubleshooting).'
            }
          },
          {
            type: 'check',
            id: 'team-settings-file-created',
            kind: 'requirement',
            label: {
              en: 'I created `.github/copilot/settings.json` in my `contoso-assistant` folder with the snippet.',
              vi: 'Tôi đã tạo `.github/copilot/settings.json` trong thư mục `contoso-assistant` với đoạn mã mẫu.'
            }
          },
          {
            type: 'check',
            id: 'team-settings-file-keys',
            kind: 'verify',
            label: {
              en: 'In my file, the key under `extraKnownMarketplaces` is `hve-core` and `enabledPlugins` has `hve-core@hve-core`.',
              vi: 'Trong tệp của tôi, khóa bên dưới `extraKnownMarketplaces` là `hve-core` và `enabledPlugins` có `hve-core@hve-core`.'
            }
          }
        ]
      },

      /* 2. Rules and team policy ------------------------------------------------------------- */
      {
        id: 'team-settings-rules',
        title: { en: 'Agree on the rules for your team', vi: 'Thống nhất quy tắc cho nhóm' },
        why: {
          en: 'A shared file only helps when everyone knows what it does and who decides.',
          vi: 'Tệp dùng chung chỉ có ích khi mọi người biết nó làm gì và ai là người quyết định.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Keep these facts in mind before you commit the settings file:',
              vi: 'Hãy nhớ những điều sau trước khi commit tệp cài đặt:'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Each person can turn the plugin off on the **Plugins** page of their client.',
                vi: 'Mỗi người có thể tắt plugin trên trang **Plugins** của client mình.'
              },
              {
                en: 'Enterprise-managed settings take precedence over the file in the repository.',
                vi: 'Cài đặt do doanh nghiệp quản lý được ưu tiên hơn tệp trong repository.'
              },
              {
                en: 'The key under `extraKnownMarketplaces` must be `hve-core`. Do not rename it.',
                vi: 'Khóa bên dưới `extraKnownMarketplaces` phải là `hve-core`. Đừng đổi tên nó.'
              },
              {
                en: 'Use the All plugin (`hve-core`) or focused plugins such as `hve-base` and `hve-delivery`. A focused plugin can replace All, but never combine them: you get duplicate skills. For focused plugin names in `enabledPlugins`, see the HVE docs.',
                vi: 'Dùng plugin All (`hve-core`) hoặc các plugin chuyên biệt như `hve-base` và `hve-delivery`. Plugin chuyên biệt có thể thay thế All, nhưng không bao giờ dùng chung: bạn sẽ bị trùng skill. Về tên plugin chuyên biệt trong `enabledPlugins`, hãy xem tài liệu HVE.'
              },
              {
                en: '`hve-experimentation` is opt-in and is not part of All.',
                vi: '`hve-experimentation` là tùy chọn (opt-in) và không nằm trong All.'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Now settle these questions with your team. In the lab, answer for yourself.',
              vi: 'Bây giờ hãy cùng nhóm trả lời các câu hỏi sau. Trong buổi lab, bạn có thể tự trả lời.'
            }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Do we commit `.github/copilot/settings.json`, and who reviews it first?',
                vi: 'Chúng ta có commit `.github/copilot/settings.json` không, và ai review nó trước?'
              },
              {
                en: 'Do we use the All plugin or focused plugins?',
                vi: 'Chúng ta dùng plugin All hay các plugin chuyên biệt?'
              },
              {
                en: 'Who updates HVE Core, and how do we tell the rest of the team?',
                vi: 'Ai cập nhật HVE Core, và chúng ta báo cho cả nhóm bằng cách nào?'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Write the answers where the team will find them, such as the repository README.',
              vi: 'Hãy ghi các câu trả lời ở nơi cả nhóm dễ tìm thấy, chẳng hạn README của repository.'
            }
          },
          {
            type: 'check',
            id: 'team-settings-rules-policy',
            kind: 'requirement',
            label: {
              en: 'I wrote down my team\'s answers (or my own proposal) about committing the settings file, All or focused plugins, and who updates.',
              vi: 'Tôi đã ghi lại câu trả lời của nhóm (hoặc đề xuất của riêng tôi) về việc commit tệp cài đặt, dùng plugin All hay chuyên biệt, và ai là người cập nhật.'
            }
          }
        ]
      },

      /* 3. Pin a tag -------------------------------------------------------------------------- */
      {
        id: 'team-pin-tag',
        title: { en: 'Pin a release tag', vi: 'Ghim một release tag' },
        why: {
          en: 'A tag keeps everyone on the same version until the team chooses to move.',
          vi: 'Tag giữ cả nhóm trên cùng một phiên bản cho đến khi nhóm chọn nâng cấp.'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'A marketplace added from `microsoft/hve-core` follows the `main` branch, so an update picks up new changes. Add a tag after the `#` and the marketplace stays at that version.',
              vi: 'Marketplace được thêm từ `microsoft/hve-core` theo nhánh `main`, nên mỗi lần update sẽ nhận các thay đổi mới. Thêm tag sau dấu `#` thì marketplace giữ nguyên ở phiên bản đó.'
            }
          },
          { type: 'command', label: { en: 'Pin to the v4.0.0 tag (Copilot CLI)', vi: 'Ghim vào tag v4.0.0 (Copilot CLI)' }, ref: 'cliTagPin' },
          {
            type: 'text',
            text: {
              en: 'Other selectors after the `#` are `release/stable` and `release/prerelease`. The syntax above is for the Copilot CLI. For the App, for VS Code, and for pinning in team settings, see the HVE docs.',
              vi: 'Các selector khác sau dấu `#` là `release/stable` và `release/prerelease`. Cú pháp ở trên dành cho Copilot CLI. Với App, VS Code và việc ghim trong cài đặt của nhóm, hãy xem tài liệu HVE.'
            }
          },
          {
            type: 'callout',
            kind: 'warning',
            title: { en: 'You do not need to run it in this lab', vi: 'Bạn không cần chạy lệnh này trong lab' },
            text: {
              en: 'The lab follows `main`. Every source ref registers under the same marketplace alias, `hve-core`, so switching an existing installation to a tag means removing the current registration first, and removing it uninstalls every plugin installed from it. Do not do this in the middle of the workshop. When your team decides to pin, note your active plugins first and follow the "Replace an Earlier Registration" section of the CLI plugins guide.',
              vi: 'Bài lab này theo `main`. Mọi source ref đều đăng ký dưới cùng một bí danh marketplace là `hve-core`, nên chuyển một bản cài đặt hiện có sang một tag nghĩa là phải gỡ đăng ký hiện tại trước, và việc gỡ này sẽ gỡ cài đặt mọi plugin đã cài từ đó. Đừng làm việc này giữa buổi workshop. Khi nhóm đã quyết định ghim, hãy ghi lại các plugin đang dùng trước và làm theo mục "Replace an Earlier Registration" trong hướng dẫn CLI plugins.'
            }
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'Your result can differ from this lab', vi: 'Kết quả của bạn có thể khác với bài lab' },
            text: {
              en: 'Older tags can differ from the main catalog used here. The Stable and Prerelease catalogs currently carry older plugin catalogs; Prerelease lists `hve-core-all` instead of `hve-core`. The published `v4.0.0` VS Code extension (VSIX) still uses older skill names and `/hve-core-installer` instead of `{{skill:hve-setup}}`. A plugin installed from source has no release attestation.',
              vi: 'Các tag cũ có thể khác với catalog `main` được dùng ở đây. Catalog Stable và Prerelease hiện vẫn là catalog plugin cũ; Prerelease liệt kê `hve-core-all` thay vì `hve-core`. Extension VS Code (VSIX) `v4.0.0` đã phát hành vẫn dùng tên skill cũ và `/hve-core-installer` thay cho `{{skill:hve-setup}}`. Plugin cài từ source không có chứng thực bản phát hành (release attestation).'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'Installing HVE Core', vi: 'Cài đặt HVE Core' }, url: U('urlInstall') },
              { label: { en: 'CLI plugins guide (replace a registration)', vi: 'Hướng dẫn CLI plugins (thay đổi đăng ký)' }, url: U('urlCliPlugins') },
              { label: { en: 'HVE team adoption guide', vi: 'Hướng dẫn áp dụng HVE cho nhóm' }, url: U('urlTeamAdoption') },
              { label: { en: 'HVE Core release v4.0.0', vi: 'Bản phát hành HVE Core v4.0.0' }, url: U('urlReleaseV4') }
            ]
          },
          {
            type: 'check',
            id: 'team-pin-tag-decision',
            kind: 'requirement',
            label: {
              en: 'I wrote down whether my team follows `main` or pins a release tag, and who decides when to move.',
              vi: 'Tôi đã ghi lại việc nhóm mình theo `main` hay ghim một release tag, và ai quyết định khi nào nâng cấp.'
            }
          }
        ]
      },

      /* 4. Update ---------------------------------------------------------------------------- */
      {
        id: 'team-update-plugins',
        title: { en: 'Keep HVE Core updated', vi: 'Giữ HVE Core luôn được cập nhật' },
        why: {
          en: 'HVE Core changes quickly, so updating is part of using it.',
          vi: 'HVE Core thay đổi rất nhanh, nên việc cập nhật là một phần của việc sử dụng nó.'
        },
        verification: {
          status: 'alpha',
          note: T(
            'The VS Code and CLI update steps match the install guide. The App update is not documented: the guide only says to open **Installed** to manage the plugin, and no App screen was run.',
            'Các bước cập nhật ở VS Code và CLI khớp với hướng dẫn cài đặt. Việc cập nhật ở App không có trong tài liệu: hướng dẫn chỉ nói mở **Installed** để quản lý plugin, và chưa chạy màn hình App nào.'
          ),
          source: 'urlInstall',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Follow the entry for your route. A marketplace that follows `main` picks up new changes on update; a marketplace pinned to a tag stays at that tag.',
              vi: 'Hãy làm theo phần dành cho route của bạn. Marketplace theo `main` sẽ nhận thay đổi mới khi update; marketplace đã ghim vào một tag thì giữ nguyên ở tag đó.'
            }
          },
          {
            type: 'byRoute',
            routes: {
              cli: [
                { type: 'command', label: { en: 'See what is installed', vi: 'Xem những gì đã được cài' }, ref: 'cliPluginList' },
                { type: 'command', label: { en: 'Refresh the marketplace', vi: 'Làm mới marketplace' }, ref: 'cliMarketUpdate' },
                { type: 'command', label: { en: 'Update the plugin', vi: 'Cập nhật plugin' }, ref: 'cliPluginUpdate' },
                {
                  type: 'text',
                  text: {
                    en: 'If you installed a focused plugin, use its name from the list: `copilot plugin update <installed-plugin>@hve-core`.',
                    vi: 'Nếu bạn cài plugin chuyên biệt, hãy dùng tên của nó trong danh sách: `copilot plugin update <installed-plugin>@hve-core`.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-run-cli',
                  kind: 'requirement',
                  label: {
                    en: 'I ran `copilot plugin marketplace update hve-core` and `copilot plugin update hve-core@hve-core` and neither printed an error.',
                    vi: 'Tôi đã chạy `copilot plugin marketplace update hve-core` và `copilot plugin update hve-core@hve-core` và cả hai đều không báo lỗi.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-list-cli',
                  kind: 'verify',
                  label: {
                    en: '`copilot plugin list` shows my HVE Core plugin.',
                    vi: '`copilot plugin list` hiển thị plugin HVE Core của tôi.'
                  }
                }
              ],
              app: [
                {
                  type: 'steps',
                  items: [
                    { en: 'Open **Customize** and go to **Installed**, where the install guide says you manage the plugin.', vi: 'Mở **Customize** rồi vào **Installed**, nơi hướng dẫn cài đặt nói bạn quản lý plugin.' },
                    { en: 'Find `hve-core` in the list and look for an update option there. The HVE docs describe updating only for VS Code and the CLI, so your App version may not offer one.', vi: 'Tìm `hve-core` trong danh sách và xem có tùy chọn cập nhật ở đó không. Tài liệu HVE chỉ mô tả việc cập nhật cho VS Code và CLI, nên phiên bản App của bạn có thể chưa có tùy chọn này.' },
                    { en: 'Start a new session in your project so it uses the plugin you have installed.', vi: 'Bắt đầu một phiên mới trong dự án của bạn để phiên đó dùng plugin bạn đã cài.' }
                  ]
                },
                {
                  type: 'callout',
                  kind: 'note',
                  title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
                  text: {
                    en: 'If you do not see an update option, the App may not offer one in your version. That is fine for this lab: carry on, and check the HVE install guide when your team needs to update.',
                    vi: 'Nếu không thấy tùy chọn cập nhật, phiên bản App của bạn có thể chưa có. Điều đó không sao với bài lab này: hãy đi tiếp, và xem hướng dẫn cài đặt HVE khi nhóm bạn cần cập nhật.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-open-app',
                  kind: 'requirement',
                  label: {
                    en: 'I opened **Customize** > **Installed** and looked for an update for `hve-core`.',
                    vi: 'Tôi đã mở **Customize** > **Installed** và tìm bản cập nhật cho `hve-core`.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-listed-app',
                  kind: 'verify',
                  label: {
                    en: '`hve-core` is listed under **Installed**.',
                    vi: '`hve-core` có trong danh sách **Installed**.'
                  }
                }
              ],
              vscode: [
                {
                  type: 'steps',
                  items: [
                    {
                      en: 'Open the **Plugins** page (from **Chat: Open Customizations**) and choose **Check for and Apply Updates**.',
                      vi: 'Mở trang **Plugins** (từ **Chat: Open Customizations**) và chọn **Check for and Apply Updates**.'
                    },
                    {
                      en: 'Or open the Command Palette and run **Chat: Update Plugins**.',
                      vi: 'Hoặc mở Command Palette và chạy **Chat: Update Plugins**.'
                    },
                    {
                      en: 'If the skills do not change, reload the window with the command below.',
                      vi: 'Nếu skill chưa thay đổi, hãy tải lại cửa sổ bằng lệnh bên dưới.'
                    }
                  ]
                },
                { type: 'command', label: { en: 'Reload the window (Command Palette)', vi: 'Tải lại cửa sổ (Command Palette)' }, ref: 'vscodeReload' },
                {
                  type: 'callout',
                  kind: 'note',
                  title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
                  text: {
                    en: 'Menu names can change between VS Code versions. The goal is the same: check for plugin updates, apply them, then reload.',
                    vi: 'Tên menu có thể thay đổi giữa các phiên bản VS Code. Mục tiêu vẫn như nhau: kiểm tra bản cập nhật plugin, áp dụng, rồi tải lại.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-run-vscode',
                  kind: 'requirement',
                  label: {
                    en: 'I ran **Check for and Apply Updates** or **Chat: Update Plugins**.',
                    vi: 'Tôi đã chạy **Check for and Apply Updates** hoặc **Chat: Update Plugins**.'
                  }
                },
                {
                  type: 'check',
                  id: 'team-update-plugins-listed-vscode',
                  kind: 'verify',
                  label: {
                    en: 'The **Plugins** page still lists `hve-core`.',
                    vi: 'Trang **Plugins** vẫn liệt kê `hve-core`.'
                  }
                }
              ]
            }
          }
        ]
      },

      /* 5. /hve-setup and /hve-builder (optional) --------------------------------------------- */
      {
        id: 'team-hve-setup',
        optional: true,
        title: { en: 'Set up and adapt HVE with its own skills', vi: 'Thiết lập và điều chỉnh HVE bằng chính các skill của nó' },
        why: {
          en: 'HVE can install, configure, upgrade, and validate itself, which saves your team from doing it by hand.',
          vi: 'HVE có thể tự cài đặt, cấu hình, nâng cấp và kiểm tra chính nó, giúp nhóm bạn không phải làm thủ công.'
        },
        blocks: [
          {
            type: 'list',
            items: [
              {
                en: '`{{skill:hve-setup}}` installs, configures, upgrades, ejects, or validates HVE Core: plugins, team defaults, a repository copy, the extension, a clone, `.gitignore`, and MCP.',
                vi: '`{{skill:hve-setup}}` cài đặt, cấu hình, nâng cấp, eject hoặc kiểm tra (validate) HVE Core: plugin, cài đặt mặc định cho nhóm, bản sao trong repository, extension, bản clone, `.gitignore` và MCP.'
              },
              {
                en: '`{{skill:hve-builder}}` adapts or scaffolds skills.',
                vi: '`{{skill:hve-builder}}` điều chỉnh hoặc dựng khung (scaffold) cho các skill.'
              }
            ]
          },
          {
            type: 'callout',
            kind: 'warning',
            text: {
              en: 'The docs example is `{{skill:hve-setup}} install hve-base and hve-delivery for this repository`. It installs focused plugins, so do not run it while the All plugin is installed: you would get duplicate skills. Install, upgrade, and eject change your setup, so read every approval request before you allow it.',
              vi: 'Ví dụ trong tài liệu là `{{skill:hve-setup}} install hve-base and hve-delivery for this repository`. Lệnh này cài các plugin chuyên biệt, nên đừng chạy khi plugin All đang được cài: bạn sẽ bị trùng skill. Install, upgrade và eject làm thay đổi thiết lập của bạn, vì vậy hãy đọc kỹ mọi yêu cầu cấp quyền trước khi cho phép.'
            }
          },
          {
            type: 'text',
            text: {
              en: 'This read-only prompt is safe to run in your practice folder.',
              vi: 'Prompt chỉ đọc này an toàn để chạy trong thư mục thực hành của bạn.'
            }
          },
          {
            type: 'prompt',
            label: { en: 'Validate prompt (read-only)', vi: 'Prompt kiểm tra (chỉ đọc)' },
            text: {
              en: '{{skill:hve-setup}} validate my HVE Core setup for this repository. Tell me which plugins are installed, whether anything is duplicated or missing, and what you would change. Do not change any files.',
              vi: '{{skill:hve-setup}} kiểm tra (validate) thiết lập HVE Core cho repository này. Cho tôi biết plugin nào đã được cài, có gì bị trùng lặp hoặc còn thiếu không, và bạn sẽ thay đổi điều gì. Không thay đổi bất kỳ tệp nào.'
            }
          },
          {
            type: 'expect',
            text: {
              en: 'Copilot may first ask for your consent or which install route you use: say you only want to validate. It then answers with a report about your setup and waits for you. If the wording or the checks differ, that is fine: HVE Core changes quickly.',
              vi: 'Copilot có thể hỏi trước xin sự đồng ý của bạn hoặc bạn dùng cách cài nào: hãy nói bạn chỉ muốn kiểm tra. Sau đó nó trả lời bằng một báo cáo về thiết lập của bạn rồi chờ bạn. Nếu cách diễn đạt hoặc các mục kiểm tra khác đi cũng không sao: HVE Core thay đổi rất nhanh.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'The hve-setup skill', vi: 'Skill hve-setup' }, url: U('urlSkillHveSetup') },
              { label: { en: 'Skills reference', vi: 'Tài liệu tham khảo về skill' }, url: U('urlSkills') }
            ]
          },
          {
            type: 'check',
            id: 'team-hve-setup-sent',
            kind: 'requirement',
            label: {
              en: 'I sent the validate prompt and did not allow any file change.',
              vi: 'Tôi đã gửi prompt kiểm tra và không cho phép thay đổi tệp nào.'
            }
          },
          {
            type: 'check',
            id: 'team-hve-setup-report',
            kind: 'verify',
            label: {
              en: 'Copilot gave me a report about my HVE Core setup.',
              vi: 'Copilot đã đưa cho tôi một báo cáo về thiết lập HVE Core của tôi.'
            }
          }
        ]
      },

      /* 6. Troubleshooting ------------------------------------------------------------------ */
      {
        id: 'team-troubleshooting',
        title: { en: 'Fix common problems', vi: 'Xử lý các sự cố thường gặp' },
        why: {
          en: 'Most problems come from the wrong harness, a session that has not reloaded, or a double install.',
          vi: 'Hầu hết sự cố đến từ harness sai, phiên chưa được nạp lại hoặc cài trùng.'
        },
        verification: {
          status: 'documented',
          note: T(
            'The canvas rows follow the troubleshooting tables of the three HVE canvas guides. They were not reproduced one by one on screen: the App route was only checked with the sample session, and the CLI and VS Code routes were not run.',
            'Các dòng về canvas dựa theo các bảng xử lý sự cố trong ba hướng dẫn canvas của HVE. Chúng chưa được tái hiện từng dòng trên màn hình: lộ trình App chỉ được kiểm tra bằng phiên mẫu, còn lộ trình CLI và VS Code chưa được chạy.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'text',
            text: {
              en: 'Find your symptom, then check the right-hand column. The table follows the HVE troubleshooting guide.',
              vi: 'Hãy tìm triệu chứng của bạn rồi xem cột bên phải. Bảng này dựa theo hướng dẫn xử lý sự cố của HVE.'
            }
          },
          {
            type: 'table',
            label: { en: 'Troubleshooting table', vi: 'Bảng xử lý sự cố' },
            head: [
              { en: 'Symptom', vi: 'Triệu chứng' },
              { en: 'What to check', vi: 'Cần kiểm tra gì' }
            ],
            rows: [
              [
                { en: 'A skill such as `rpi` is not listed', vi: 'Không thấy skill như `rpi` trong danh sách' },
                {
                  en: 'In VS Code, use the **Copilot** harness, not **Local**. Run `Developer: Reload Window`. Start a new session. In the CLI, run `copilot skill list` to see what loaded.',
                  vi: 'Trong VS Code, hãy dùng harness **Copilot**, không phải **Local**. Chạy `Developer: Reload Window`. Bắt đầu một phiên mới. Trong CLI, chạy `copilot skill list` để xem skill nào đã được nạp.'
                }
              ],
              [
                { en: 'Every skill appears twice', vi: 'Mỗi skill xuất hiện hai lần' },
                {
                  en: 'Keep one install route. Never combine the All plugin with focused plugins. Check `copilot plugin list` or the **Plugins** page and remove the extra install.',
                  vi: 'Chỉ giữ một cách cài. Không bao giờ dùng chung plugin All với các plugin chuyên biệt. Kiểm tra `copilot plugin list` hoặc trang **Plugins** rồi gỡ bản cài thừa.'
                }
              ],
              [
                { en: '`/rpi` is not found in VS Code (missing prefix)', vi: 'Không tìm thấy `/rpi` trong VS Code (thiếu tiền tố)' },
                {
                  en: 'In VS Code the plugin prefix is part of the command: `/hve-core:rpi` with the All plugin, `/hve-base:rpi` with a focused plugin.',
                  vi: 'Trong VS Code, tiền tố plugin là một phần của lệnh: `/hve-core:rpi` với plugin All, `/hve-base:rpi` với plugin chuyên biệt.'
                }
              ],
              [
                { en: 'A canvas does not open', vi: 'Canvas không mở' },
                {
                  en: 'Install the plugin, not only the VS Code extension (VSIX): canvases ship in the plugin. Enable canvases in your host: `chat.canvases.enabled` in VS Code, the right side panel in the App, `--experimental` or `/experimental on` in the CLI. Canvases are a preview feature, and every step also works in plain chat.',
                  vi: 'Hãy cài plugin, không chỉ extension VS Code (VSIX): canvas đi kèm trong plugin. Bật canvas trong môi trường của bạn: `chat.canvases.enabled` trong VS Code, bảng bên phải trong App, `--experimental` hoặc `/experimental on` trong CLI. Canvas là tính năng preview, và mọi bước đều chạy được trong chat thường.'
                }
              ],
              [
                T('A canvas is not listed (not in the canvas menu)', 'Không thấy canvas trong danh sách (menu canvas)'),
                T(
                  'The host must offer canvases. VS Code: turn on `chat.canvases.enabled`, start a new session with the Copilot harness, and send a first message. CLI: `--experimental` or `/experimental on`. App: use the right side panel. On every route, install the `hve-core` or `hve-base` plugin, because the VS Code extension does not carry canvases. See [Turn on the canvas](#full-canvas-enable). The App route was checked on screen. The CLI and VS Code routes follow the guides and were not run.',
                  'Môi trường phải hỗ trợ canvas. VS Code: bật `chat.canvases.enabled`, bắt đầu một phiên mới với harness Copilot và gửi tin nhắn đầu tiên. CLI: `--experimental` hoặc `/experimental on`. App: dùng bảng bên phải. Ở mọi lộ trình, hãy cài plugin `hve-core` hoặc `hve-base`, vì extension VS Code không mang theo canvas. Xem [Bật canvas](#full-canvas-enable). Lộ trình App đã được kiểm tra trên màn hình. Các lộ trình CLI và VS Code theo hướng dẫn và chưa được chạy.'
                )
              ],
              [
                T('`{{skill:rpi}} phase=full` did not open the RPI Workflow canvas', '`{{skill:rpi}} phase=full` không mở canvas RPI Workflow'),
                T(
                  'Ask Copilot to open the RPI Workflow canvas (`hve-core-rpi-workflow`). If it never opens by itself, update the `hve-core` or `hve-base` plugin. The run itself carries on in chat.',
                  'Hãy nhờ Copilot mở canvas RPI Workflow (`hve-core-rpi-workflow`). Nếu nó không bao giờ tự mở, hãy cập nhật plugin `hve-core` hoặc `hve-base`. Bản thân lượt chạy vẫn tiếp tục trong chat.'
                )
              ],
              [
                T('`{{skill:code-review}}` did not open the Code Review canvas', '`{{skill:code-review}}` không mở canvas Code Review'),
                T(
                  '`{{skill:code-review}}` opens the canvas only when the host offers canvases, so check the row above first. To return to an earlier review, ask `{{skill:code-review}}` to reopen the canvas by pointing at that review\'s `review-state.json`. Without a canvas the review runs in chat with the same evidence.',
                  '`{{skill:code-review}}` chỉ mở canvas khi môi trường hỗ trợ canvas, nên hãy xem dòng phía trên trước. Để quay lại một lượt review trước, hãy nhờ `{{skill:code-review}}` mở lại canvas bằng cách trỏ tới `review-state.json` của lượt đó. Không có canvas thì review chạy trong chat với cùng bằng chứng.'
                )
              ],
              [
                T('The Session Log canvas did not open', 'Canvas Session Log không mở'),
                T(
                  'Ask Copilot to open the Session Log canvas, or choose it from the client\'s canvas list. If the host asks which provider to use, pass the `extensionId` it reports. The same applies to the other canvases when the host reports multiple matching providers.',
                  'Hãy nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nếu môi trường hỏi dùng provider nào, hãy truyền `extensionId` mà nó báo. Điều này cũng áp dụng cho các canvas khác khi môi trường báo có nhiều provider khớp.'
                )
              ],
              [
                T('The canvas says **Not connected**', 'Canvas báo **Not connected**'),
                T(
                  'The RPI Workflow canvas was opened from a list and does not know your session yet. Pick a session with **Show here**, or choose **Ask the agent** or **Copy request**. Only local sessions are listed. See [Resume from saved state](#full-resume).',
                  'Canvas RPI Workflow được mở từ một danh sách nên chưa biết phiên của bạn. Hãy chọn một phiên bằng **Show here**, hoặc chọn **Ask the agent** hay **Copy request**. Chỉ các phiên cục bộ được liệt kê. Xem [Tiếp tục từ trạng thái đã lưu](#full-resume).'
                )
              ],
              [
                T('The canvas stopped following the agent', 'Canvas ngừng theo dõi agent'),
                T(
                  'RPI Workflow: following stops when you choose another phase or start typing. Press **Follow agent** or `f`. Session Log: the **Live** chip pauses updates when you select it, and selecting it again catches up. **Follow latest** keeps the feed on the newest entry, and scrolling up turns it off.',
                  'RPI Workflow: việc theo dõi dừng khi bạn chọn phase khác hoặc bắt đầu gõ. Nhấn **Follow agent** hoặc `f`. Session Log: chip **Live** tạm dừng cập nhật khi bạn chọn nó, và chọn lần nữa để bắt kịp. **Follow latest** giữ khung nhìn ở mục mới nhất, và cuộn lên sẽ tắt nó.'
                )
              ],
              [
                T('**Review and send** cannot send, or an item stays at **Sent**', '**Review and send** không gửi được, hoặc một mục kẹt ở **Sent**'),
                T(
                  'In either canvas, use **Queue**: the session collects your items at its next checkpoint. In the RPI Workflow canvas, some hosts do not report pickups, so an item can stay at **Sent** and the read-back still arrives.',
                  'Ở cả hai canvas, hãy dùng **Queue**: phiên sẽ nhận các mục của bạn ở điểm dừng tiếp theo. Trong canvas RPI Workflow, một số môi trường không báo việc đã nhận, nên một mục có thể dừng ở **Sent** và phần read-back vẫn đến.'
                )
              ],
              [
                T('The Session Log is empty, or a session is missing from it', 'Session Log trống, hoặc thiếu một phiên trong đó'),
                T(
                  'Folders without recorded events are not listed. A selected session with no events yet loads on its own once it writes some, and the page retries. Remote sessions, cloud agent sessions and VS Code sessions outside the Copilot harness are not stored locally, so they do not appear. If the log looks stale, check the **Live** chip: it may be paused.',
                  'Các thư mục không có sự kiện nào được ghi sẽ không được liệt kê. Một phiên đã chọn nhưng chưa có sự kiện sẽ tự tải khi nó bắt đầu ghi, và trang sẽ thử lại. Phiên từ xa, phiên cloud agent và phiên VS Code ngoài harness Copilot không được lưu cục bộ, nên chúng không xuất hiện. Nếu log trông đã cũ, hãy kiểm tra chip **Live**: có thể nó đang bị tạm dừng.'
                )
              ],
              [
                { en: 'The wrong harness (Local instead of Copilot)', vi: 'Sai harness (Local thay vì Copilot)' },
                {
                  en: 'HVE Core supports only the Copilot harness. Set the chat session target to **Copilot**: the **Local** harness does not load the skills.',
                  vi: 'HVE Core chỉ hỗ trợ harness Copilot. Hãy đặt đích của phiên chat là **Copilot**: harness **Local** không nạp các skill.'
                }
              ],
              [
                { en: 'A change or an update does not show up', vi: 'Thay đổi hoặc bản cập nhật không xuất hiện' },
                {
                  en: 'In VS Code run **Developer: Reload Window**. In the App or the CLI, start a new session. Then check the skill list again.',
                  vi: 'Trong VS Code, chạy **Developer: Reload Window**. Trong App hoặc CLI, hãy bắt đầu một phiên mới. Sau đó kiểm tra lại danh sách skill.'
                }
              ],
              [
                { en: 'Specialist subagents are not in the picker', vi: 'Không thấy các specialist subagent trong bộ chọn' },
                {
                  en: 'They are not meant to be picked. Invoke the skills instead, for example `{{skill:code-review}}`.',
                  vi: 'Chúng không được thiết kế để chọn trong bộ chọn. Hãy gọi các skill, ví dụ `{{skill:code-review}}`.'
                }
              ],
              [
                { en: '`investigation` or an experimentation skill is not offered', vi: 'Không thấy `investigation` hoặc một skill thử nghiệm' },
                {
                  en: 'These skills need a direct slash command, for example `{{skill:investigation}}`. The experimentation skills (`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`) are opt-in and come from the `hve-experimentation` plugin.',
                  vi: 'Các skill này cần được gọi trực tiếp bằng lệnh slash, ví dụ `{{skill:investigation}}`. Các skill thử nghiệm (`/caveman`, `/copilot-otel-metrics`, `/demo-setup`, `/mural`) là tùy chọn (opt-in) và nằm trong plugin `hve-experimentation`.'
                }
              ],
              [
                { en: '`git commit` says "Author identity unknown"', vi: '`git commit` báo "Author identity unknown"' },
                {
                  en: 'Set `user.name` and `user.email` as you did in [the prerequisites module](#prereqs).',
                  vi: 'Hãy đặt `user.name` và `user.email` như bạn đã làm ở [module điều kiện tiên quyết](#prereqs).'
                }
              ],
              [
                { en: '`.copilot-tracking/` shows up in `git status`', vi: '`.copilot-tracking/` xuất hiện trong `git status`' },
                {
                  en: 'Add `.copilot-tracking/` to `.gitignore`, then run `git check-ignore -v .copilot-tracking`. See [the first RPI module](#first-rpi).',
                  vi: 'Thêm `.copilot-tracking/` vào `.gitignore`, rồi chạy `git check-ignore -v .copilot-tracking`. Xem [module RPI đầu tiên](#first-rpi).'
                }
              ]
            ]
          },
          {
            type: 'callout',
            kind: 'note',
            title: { en: 'If your output differs', vi: 'Nếu kết quả của bạn khác' },
            text: {
              en: 'HVE Core changes quickly. If a fix here does not match what you see, check the HVE troubleshooting guide.',
              vi: 'HVE Core thay đổi rất nhanh. Nếu cách xử lý ở đây không khớp với những gì bạn thấy, hãy xem hướng dẫn xử lý sự cố của HVE.'
            }
          },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE troubleshooting guide', vi: 'Hướng dẫn xử lý sự cố của HVE' }, url: U('urlTroubleshooting') },
              { label: { en: 'RPI Workflow canvas', vi: 'Canvas RPI Workflow' }, url: U('urlCanvas') },
              { label: { en: 'Code Review canvas', vi: 'Canvas Code Review' }, url: U('urlCanvasCodeReview') },
              { label: { en: 'Session Log canvas', vi: 'Canvas Session Log' }, url: U('urlCanvasSessionLog') },
              { label: { en: 'VS Code agent harnesses', vi: 'Các agent harness của VS Code' }, url: U('urlVscodeHarness') }
            ]
          },
          {
            type: 'steps',
            items: [
              { en: 'Start a new chat in your practice folder.', vi: 'Bắt đầu một cuộc chat mới trong thư mục thực hành của bạn.' },
              { en: 'Type `{{skill:rpi}}` and see whether the skill is offered.', vi: 'Gõ `{{skill:rpi}}` và xem skill có được gợi ý không.' }
            ]
          },
          {
            type: 'check',
            id: 'team-troubleshooting-opened',
            kind: 'requirement',
            label: {
              en: 'I opened the HVE troubleshooting guide from the link above.',
              vi: 'Tôi đã mở hướng dẫn xử lý sự cố của HVE từ liên kết ở trên.'
            }
          },
          {
            type: 'check',
            id: 'team-troubleshooting-skill-offered',
            kind: 'verify',
            label: {
              en: 'In a new chat, `{{skill:rpi}}` is offered when I type it.',
              vi: 'Trong cuộc chat mới, `{{skill:rpi}}` được gợi ý khi tôi gõ.'
            }
          }
        ]
      },

      /* 7. Glossary ---------------------------------------------------------------------------- */
      {
        id: 'team-glossary',
        title: { en: 'Glossary', vi: 'Bảng thuật ngữ' },
        why: {
          en: 'A shared vocabulary makes it easier to talk about HVE with your team.',
          vi: 'Có chung bộ thuật ngữ giúp bạn trao đổi về HVE với nhóm dễ dàng hơn.'
        },
        verification: {
          status: 'documented',
          note: T(
            'The canvas vocabulary comes from the HVE canvas guides, and the RPI Workflow terms were checked against the sample session on screen. The Code Review and Session Log terms follow the guides only.',
            'Từ vựng về canvas lấy từ các hướng dẫn canvas của HVE, và các thuật ngữ của RPI Workflow đã được đối chiếu với phiên mẫu trên màn hình. Thuật ngữ của Code Review và Session Log chỉ dựa theo hướng dẫn.'
          ),
          source: 'urlCanvas',
          verified: '2026-12-29'
        },
        blocks: [
          {
            type: 'table',
            label: { en: 'Glossary', vi: 'Bảng thuật ngữ' },
            head: [
              { en: 'Term', vi: 'Thuật ngữ' },
              { en: 'Meaning', vi: 'Ý nghĩa' }
            ],
            rows: [
              [
                { en: 'plugin', vi: 'plugin' },
                {
                  en: 'An installable bundle from a marketplace that adds skills (and canvases) to your client. `hve-core` is the All plugin: it combines `hve-base`, `hve-delivery`, `hve-planning`, and `hve-trust-and-safety`.',
                  vi: 'Một gói có thể cài từ marketplace, thêm skill (và canvas) vào client của bạn. `hve-core` là plugin All: nó gộp `hve-base`, `hve-delivery`, `hve-planning` và `hve-trust-and-safety`.'
                }
              ],
              [
                { en: 'skill', vi: 'skill' },
                {
                  en: 'A reusable workflow you start with a slash command, such as `{{skill:rpi}}`. In VS Code the plugin name is part of the command.',
                  vi: 'Một quy trình có thể tái sử dụng, được bắt đầu bằng lệnh slash, chẳng hạn `{{skill:rpi}}`. Trong VS Code, tên plugin là một phần của lệnh.'
                }
              ],
              [
                { en: 'marketplace', vi: 'marketplace' },
                {
                  en: 'A catalog that lists plugins. Here it is the repository `microsoft/hve-core`. In `hve-core@hve-core`, the part after the `@` is the marketplace.',
                  vi: 'Một danh mục liệt kê các plugin. Ở đây đó là repository `microsoft/hve-core`. Trong `hve-core@hve-core`, phần sau dấu `@` là marketplace.'
                }
              ],
              [
                { en: 'canvas', vi: 'canvas' },
                {
                  en: 'A visual panel that a skill can open beside the chat, such as the RPI Workflow canvas. It is a preview feature and ships in the plugin, not in the VS Code extension.',
                  vi: 'Một bảng trực quan mà skill có thể mở cạnh khung chat, chẳng hạn canvas RPI Workflow. Đây là tính năng preview và đi kèm trong plugin, không nằm trong extension VS Code.'
                }
              ],
              [
                { en: 'harness', vi: 'harness (môi trường chạy agent)' },
                {
                  en: 'The agent runtime that a chat session runs on. HVE Core supports only the Copilot harness, not VS Code\'s Local harness.',
                  vi: 'Môi trường chạy agent mà một phiên chat sử dụng. HVE Core chỉ hỗ trợ harness Copilot, không hỗ trợ harness Local của VS Code.'
                }
              ],
              [
                { en: 'phase', vi: 'phase (giai đoạn)' },
                {
                  en: 'One stage of RPI, chosen with `phase=...`: `plan`, `implement`, and `review`, plus the optional `challenge`, `research`, `critique`, `refine`, and `walkthrough`. `phase=full` runs the whole flow and can be resumed.',
                  vi: 'Một giai đoạn của RPI, chọn bằng `phase=...`: `plan`, `implement` và `review`, cùng các giai đoạn tùy chọn `challenge`, `research`, `critique`, `refine` và `walkthrough`. `phase=full` chạy toàn bộ quy trình và có thể tiếp tục lại.'
                }
              ],
              [
                { en: 'fresh-context review', vi: 'fresh-context review (review với ngữ cảnh mới)' },
                {
                  en: 'A Review that starts without the chat history of the work it checks (the default for `phase=review`), so it judges the saved plan and the actual changes rather than the earlier conversation.',
                  vi: 'Một lần Review bắt đầu mà không mang theo lịch sử chat của phần việc cần kiểm tra (mặc định của `phase=review`), nên nó đánh giá kế hoạch đã lưu và các thay đổi thực tế thay vì cuộc trò chuyện trước đó.'
                }
              ],
              [
                { en: 'tracking files', vi: 'tracking files (tệp theo dõi)' },
                {
                  en: 'The files HVE writes under `.copilot-tracking/`, such as plans, change logs, and reviews. Keep the folder in `.gitignore`.',
                  vi: 'Các tệp HVE ghi trong `.copilot-tracking/`, chẳng hạn kế hoạch, nhật ký thay đổi và kết quả review. Hãy để thư mục này trong `.gitignore`.'
                }
              ],
              [
                { en: 'finding', vi: 'finding (phát hiện)' },
                {
                  en: 'A recorded issue from a review, critique, or refine pass, with an ID such as `RV-001`, `PC-001`, or `RF-001`. Accepted findings feed back into planning during Follow-up.',
                  vi: 'Một vấn đề được ghi lại từ lần review, critique hoặc refine, kèm ID như `RV-001`, `PC-001` hoặc `RF-001`. Các phát hiện được chấp nhận sẽ quay lại bước lập kế hoạch trong Follow-up.'
                }
              ],
              [
                T('phase rail', 'phase rail (thanh phase)'),
                T('The strip at the top of the RPI Workflow canvas that shows the RPI phases and which one the agent is in.', 'Dải ở đầu canvas RPI Workflow cho thấy các phase của RPI và phase nào agent đang làm.')
              ],
              [
                T('Outline, Document, Steer panel', 'Outline, Document, Steer panel'),
                T('The three parts of the RPI Workflow canvas. The Outline lists the sections to jump to. The Document shows the plan, research or review as readable rows. The Steer panel holds your pending input: **Workflow preferences**, **Needs your input**, **Your feedback** and **Add input**.', 'Ba phần của canvas RPI Workflow. Outline liệt kê các mục để nhảy tới. Document hiển thị kế hoạch, research hoặc review thành các dòng dễ đọc. Steer panel chứa đầu vào đang chờ của bạn: **Workflow preferences**, **Needs your input**, **Your feedback** và **Add input**.')
              ],
              [
                T('decision card', 'decision card (thẻ quyết định)'),
                T('A card for a planning decision such as `D1`, with options and **Your own answer**. A choice the agent made on its own carries **Override**.', 'Một thẻ cho quyết định lập kế hoạch như `D1`, có các phương án và **Your own answer**. Lựa chọn do agent tự quyết có nút **Override**.')
              ],
              [
                T('Workflow preferences', 'Workflow preferences'),
                T('A collapsible drawer in the Steer panel to request or skip optional phases and to set execution, subagents, model and the Queue preference. Changes wait in **Review and send** until you send them.', 'Một ngăn thu gọn được trong Steer panel để yêu cầu hoặc bỏ qua các phase tùy chọn và đặt cách thực thi, subagent, model và tùy chọn Queue. Các thay đổi chờ trong **Review and send** cho đến khi bạn gửi.')
              ],
              [
                T('Review and send', 'Review and send'),
                T('The list of everything you have not sent yet (answers, comments, requests). From it you choose **Send now**, **Queue** or **Discard all**.', 'Danh sách mọi thứ bạn chưa gửi (câu trả lời, bình luận, yêu cầu). Từ đó bạn chọn **Send now**, **Queue** hoặc **Discard all**.')
              ],
              [
                T('Send now, Queue', 'Send now, Queue'),
                T('**Send now** delivers your items at the agent\'s next step as one chat message. **Queue** waits for the next checkpoint, such as a phase change, a finished task, a question to you or the end of a turn. A queued item can be taken back.', '**Send now** chuyển các mục của bạn ở bước kế tiếp của agent dưới dạng một tin nhắn chat. **Queue** chờ đến điểm dừng tiếp theo, chẳng hạn khi đổi phase, xong một tác vụ, một câu hỏi dành cho bạn hoặc hết một lượt. Một mục đang chờ có thể được lấy lại.')
              ],
              [
                T('feedback read-back', 'feedback read-back (phần đọc lại phản hồi)'),
                T('After the agent has your item, it says how it understood it. In the RPI Workflow canvas this shows under **Feedback history** with **Correct this**. The Code Review skill also reads each item back.', 'Sau khi agent nhận mục của bạn, nó nói lại cách nó hiểu. Trong canvas RPI Workflow, phần này hiện ở **Feedback history** cùng **Correct this**. Skill Code Review cũng đọc lại từng mục.')
              ],
              [
                T('Live, Follow agent', 'Live, Follow agent'),
                T('In the RPI Workflow canvas, **Live** means it is following the agent. If you pick another phase or start typing, it stops: press **Follow agent** or `f`. In the Session Log, the **Live** chip pauses updates when you select it.', 'Trong canvas RPI Workflow, **Live** nghĩa là nó đang theo dõi agent. Nếu bạn chọn phase khác hoặc bắt đầu gõ, nó dừng: nhấn **Follow agent** hoặc `f`. Trong Session Log, chip **Live** tạm dừng cập nhật khi bạn chọn nó.')
              ],
              [
                T('Follow latest', 'Follow latest'),
                T('A Session Log header button that keeps the feed on the newest entry. Scrolling up turns it off.', 'Một nút trên header của Session Log giữ khung nhìn ở mục mới nhất. Cuộn lên sẽ tắt nó.')
              ],
              [
                T('coverage board', 'coverage board (bảng độ bao phủ)'),
                T('In the Code Review canvas, lanes for **Needs review**, **In progress** and **Reviewed**. **Reviewed** means every required perspective finished its files. It is not human approval.', 'Trong canvas Code Review, các làn **Needs review**, **In progress** và **Reviewed**. **Reviewed** nghĩa là mọi góc nhìn bắt buộc đã xong các tệp của nó. Đó không phải sự duyệt của con người.')
              ],
              [
                T('Needs you', 'Needs you'),
                T('In the Code Review canvas, a counter of the High and Critical findings you have not marked as seen yet.', 'Trong canvas Code Review, bộ đếm các phát hiện High và Critical mà bạn chưa đánh dấu là đã xem.')
              ]
            ]
          },
          {
            type: 'check',
            id: 'team-glossary-harness',
            kind: 'verify',
            label: {
              en: 'I can say in one sentence what a harness is and which one HVE Core supports.',
              vi: 'Tôi có thể nói trong một câu harness là gì và HVE Core hỗ trợ harness nào.'
            }
          }
        ]
      },

      /* 8. Where to go next ------------------------------------------------------------------- */
      {
        id: 'team-next-steps',
        title: { en: 'Where to go next', vi: 'Đi tiếp từ đây' },
        why: {
          en: 'The lab ends, but the habit only sticks when you use RPI on real work.',
          vi: 'Bài lab kết thúc, nhưng thói quen chỉ bền khi bạn dùng RPI cho công việc thực tế.'
        },
        blocks: [
          { type: 'text', text: { en: '**Start here**', vi: '**Điểm bắt đầu**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE docs site', vi: 'Trang tài liệu HVE' }, url: U('urlDocsSite') },
              { label: { en: 'HVE Core repository', vi: 'Repository HVE Core' }, url: U('urlHve') },
              { label: { en: 'HVE Core release v4.0.0', vi: 'Bản phát hành HVE Core v4.0.0' }, url: U('urlReleaseV4') }
            ]
          },
          { type: 'text', text: { en: '**Guides by role**', vi: '**Hướng dẫn theo vai trò**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'HVE guide by role', vi: 'Hướng dẫn HVE theo vai trò' }, url: U('urlHveGuide') },
              { label: { en: 'Engineer guide', vi: 'Hướng dẫn cho Engineer' }, url: U('urlEngineer') },
              { label: { en: 'Tech Lead guide', vi: 'Hướng dẫn cho Tech Lead' }, url: U('urlTechLead') },
              { label: { en: 'New Contributor guide', vi: 'Hướng dẫn cho New Contributor' }, url: U('urlNewContributor') },
              { label: { en: 'Your first workflow', vi: 'Quy trình đầu tiên của bạn' }, url: U('urlFirstWorkflow') }
            ]
          },
          { type: 'text', text: { en: '**RPI**', vi: '**RPI**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'RPI overview', vi: 'Tổng quan về RPI' }, url: U('urlRpi') },
              { label: { en: 'Why RPI', vi: 'Vì sao dùng RPI' }, url: U('urlWhyRpi') },
              { label: { en: 'Context engineering', vi: 'Context engineering' }, url: U('urlContext') },
              { label: { en: 'Using RPI together', vi: 'Dùng RPI kết hợp' }, url: U('urlUsingTogether') }
            ]
          },
          { type: 'text', text: { en: '**Reference**', vi: '**Tài liệu tham khảo**' } },
          {
            type: 'links',
            items: [
              { label: { en: 'Skills reference', vi: 'Tài liệu tham khảo về skill' }, url: U('urlSkills') },
              { label: { en: 'HVE Core plugins', vi: 'Các plugin HVE Core' }, url: U('urlPlugins') },
              { label: { en: 'Migration guide', vi: 'Hướng dẫn chuyển đổi' }, url: U('urlMigration') }
            ]
          },
          { type: 'text', text: { en: '**What to do next week**', vi: '**Việc nên làm trong tuần tới**' } },
          {
            type: 'steps',
            items: [
              {
                en: 'Pick one real task that is small and clear, such as a bug or a small feature.',
                vi: 'Chọn một công việc thực tế nhỏ và rõ ràng, chẳng hạn một lỗi hoặc một tính năng nhỏ.'
              },
              {
                en: 'Run `{{skill:rpi}} phase=plan` on it and read the plan before any code is written.',
                vi: 'Chạy `{{skill:rpi}} phase=plan` cho công việc đó và đọc kế hoạch trước khi viết bất kỳ dòng code nào.'
              },
              {
                en: 'Keep `.copilot-tracking/` in the `.gitignore` of that repository.',
                vi: 'Để `.copilot-tracking/` trong `.gitignore` của repository đó.'
              },
              {
                en: 'After Implement, run `{{skill:rpi}} phase=review` and decide what to fix, investigate, or defer.',
                vi: 'Sau khi Implement, chạy `{{skill:rpi}} phase=review` và quyết định điều gì cần sửa, cần điều tra hoặc hoãn lại.'
              }
            ]
          },
          {
            type: 'prompt',
            label: { en: 'Plan prompt for your real task (edit the description first)', vi: 'Prompt lập kế hoạch cho công việc thực tế của bạn (hãy sửa phần mô tả trước)' },
            text: {
              en: '{{skill:rpi}} phase=plan YOUR TASK: describe it in one or two sentences here. Stop before editing source files.',
              vi: '{{skill:rpi}} phase=plan YOUR TASK: mô tả công việc của bạn trong một hoặc hai câu ở đây. Dừng lại trước khi sửa tệp nguồn.'
            }
          },
          {
            type: 'command',
            label: { en: 'Keep tracking files out of Git (skip if `.gitignore` already has it)', vi: 'Giữ tệp theo dõi ngoài Git (bỏ qua nếu `.gitignore` đã có)' },
            byOs: {
              windows: 'Add-Content -Path .gitignore -Value ".copilot-tracking/"',
              mac: 'echo ".copilot-tracking/" >> .gitignore',
              linux: 'echo ".copilot-tracking/" >> .gitignore'
            }
          },
          { type: 'command', label: { en: 'Check the rule', vi: 'Kiểm tra quy tắc' }, ref: 'gitCheckIgnore' },
          {
            type: 'callout',
            kind: 'tip',
            text: {
              en: 'Stuck on the ignore rule? The first RPI module walks through it: [First RPI](#first-rpi).',
              vi: 'Vướng ở quy tắc ignore? Module RPI đầu tiên có hướng dẫn chi tiết: [First RPI](#first-rpi).'
            }
          },
          {
            type: 'check',
            id: 'team-next-steps-task',
            kind: 'requirement',
            label: { en: 'I picked one real task to try RPI on.', vi: 'Tôi đã chọn một công việc thực tế để thử RPI.' }
          },
          {
            type: 'check',
            id: 'team-next-steps-ignored',
            kind: 'verify',
            label: {
              en: 'In that repository, `git check-ignore -v .copilot-tracking` shows a `.gitignore` rule.',
              vi: 'Trong repository đó, `git check-ignore -v .copilot-tracking` hiển thị một quy tắc trong `.gitignore`.'
            }
          }
        ]
      },

      /* 9. Recap ------------------------------------------------------------------------------- */
      {
        id: 'team-finish',
        title: { en: 'You finished the lab', vi: 'Bạn đã hoàn thành bài lab' },
        why: {
          en: 'Saying the loop in your own words is the quickest way to know it stuck.',
          vi: 'Tự diễn đạt vòng lặp bằng lời của mình là cách nhanh nhất để biết bạn đã nắm được nó.'
        },
        blocks: [
          {
            type: 'text',
            text: { en: 'Here is what you covered:', vi: 'Đây là những gì bạn đã đi qua:' }
          },
          {
            type: 'list',
            items: [
              {
                en: 'Set up: tools and HVE Core on your route ([Prerequisites](#prereqs), [Install](#install)).',
                vi: 'Thiết lập: công cụ và HVE Core trên route của bạn ([Prerequisites](#prereqs), [Install](#install)).'
              },
              {
                en: 'Work: Plan, Implement, Review, and Follow-up on a small app ([First RPI](#first-rpi), [Plan](#plan), [Implement](#implement), [Review](#review)).',
                vi: 'Làm việc: Plan, Implement, Review và Follow-up trên một ứng dụng nhỏ ([First RPI](#first-rpi), [Plan](#plan), [Implement](#implement), [Review](#review)).'
              },
              {
                en: 'Go further: the resumable full workflow and the specialist skills ([Full workflow](#full), [Skills](#skills)).',
                vi: 'Đi xa hơn: quy trình đầy đủ có thể tiếp tục lại và các skill chuyên biệt ([Full workflow](#full), [Skills](#skills)).'
              },
              {
                en: 'Share: team settings, pinning, updates, and troubleshooting (this module).',
                vi: 'Chia sẻ: cài đặt nhóm, ghim phiên bản, cập nhật và xử lý sự cố (module này).'
              }
            ]
          },
          {
            type: 'text',
            text: {
              en: 'Now say the loop out loud, one sentence for each part. A model answer: Plan writes a saved plan before any code is written. Implement follows that plan and logs the changes. Review checks the result with a fresh context and records findings. Follow-up decides what to fix, investigate, or defer, or closes out cleanly.',
              vi: 'Bây giờ hãy nói thành lời vòng lặp này, mỗi phần một câu. Một câu trả lời mẫu: Plan ghi lại một kế hoạch trước khi viết bất kỳ dòng code nào. Implement làm theo kế hoạch đó và ghi nhật ký các thay đổi. Review kiểm tra kết quả bằng ngữ cảnh mới và ghi lại các phát hiện. Follow-up quyết định điều gì cần sửa, cần điều tra hoặc hoãn lại, hoặc đóng lại gọn gàng.'
            }
          },
          {
            type: 'check',
            id: 'team-finish-explain',
            kind: 'requirement',
            label: {
              en: 'I can explain, in one sentence each, what Plan, Implement, Review, and Follow-up do.',
              vi: 'Tôi có thể giải thích, mỗi phần một câu, Plan, Implement, Review và Follow-up làm gì.'
            }
          }
        ]
      }
    ]
  });
})(typeof window !== 'undefined' ? window : this);
