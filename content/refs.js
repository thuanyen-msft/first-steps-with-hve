/*
 * Shared references: every HVE command, URL, skill name, and version note lives here once.
 * Values are literal (never localized). Each entry carries a source and a verification date.
 * Shape:
 *   meta   { verified }                            the footer shows this date
 *   prefix { app, cli, vscode }                    skill invocation templates; {skill} is replaced
 *   skills { name: { source, verified } }          names usable in {{skill:name}}
 *   items  { key: { value | byRoute | byOs, source, verified } }   usable in {{ref:key}} and command blocks
 *   canvasHosts { source, verified, shippedBy, preview, app|cli|vscode }   where the canvases can open, per route
 *   canvases    { id: { name, source, verified, views, actions, neverDoes, limits, notConfirmed, crossCheck } }
 *                the documented facts behind each canvas panel; a canvas block in a step reads its entry from here
 *   roles       { stages: [{ n, name }], list: [{ id, kind, name, file, stages, plugins, skills, canvases?, source, verified }] }
 *                the nine lifecycle stages and the HVE role guides; the role-stage-map scene and the roleGuide blocks read it
 * HVE.spec holds the practice app, its synthetic source pack and the second iteration.
 * Modules read URLs from HVE.refs.items[key].value when they build links.
 * No DOM access at load.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});

  var V = '2026-12-29';
  var DOCS = 'https://github.com/microsoft/hve-core/blob/main/docs/';
  var INSTALL = DOCS + 'getting-started/install.md';
  var README = 'https://github.com/microsoft/hve-core#readme';
  var CLI_DOCS = 'https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli';
  var FIRST_WORKFLOW = DOCS + 'getting-started/first-workflow.md';
  var RPI_README = DOCS + 'rpi/README.md';
  var RPI_CANVAS = DOCS + 'rpi/rpi-workflow-canvas.md';
  var CR_CANVAS = DOCS + 'agents/code-review/canvas.md';
  var SL_README = 'https://github.com/microsoft/hve-core/blob/main/plugins/base/extensions/session-log/README.md';
  var RPI_SKILL = 'https://github.com/microsoft/hve-core/blob/main/plugins/base/skills/rpi/SKILL.md';
  var PARTNER = 'https://github.com/asiapartners/hve-innovation/blob/596b425fa46172d7db54814b902c7eb5e1dc848f/docs/getting-started/partner-workshop';

  function url(value, source) { return { value: value, source: source || value, verified: V }; }
  function cmd(value, source) { return { value: value, source: source, verified: V }; }

  HVE.refs = {
    meta: { verified: V },

    // Copilot CLI and the Copilot App type /rpi; VS Code adds the plugin prefix when the All plugin is installed.
    // Source: docs/getting-started/install.md, "Package-Specific Verification Commands". The getting-started
    // README and first-workflow.md word the App path as "choose the rpi skill", and the App was not run
    // here, so M3 carries a fallback callout for the App.
    prefix: {
      app: '/{skill}',
      cli: '/{skill}',
      vscode: '/hve-core:{skill}'
    },

    skills: {
      rpi: { source: INSTALL, verified: V },
      'code-review': { source: DOCS + 'reference/skills/code-review.md', verified: V },
      security: { source: DOCS + 'reference/skills/security.md', verified: V },
      accessibility: { source: DOCS + 'reference/skills/accessibility.md', verified: V },
      'git-workflow': { source: DOCS + 'reference/skills/git-workflow.md', verified: V },
      'hve-setup': { source: DOCS + 'reference/skills/hve-setup.md', verified: V },
      'hve-builder': { source: README, verified: V },
      investigation: { source: README, verified: V },
      requirements: { source: README, verified: V },
      architecture: { source: README, verified: V },
      'design-thinking': { source: README, verified: V },
      backlog: { source: README, verified: V },
      documentation: { source: README, verified: V },
      'supply-chain': { source: README, verified: V },
      privacy: { source: README, verified: V },
      'responsible-ai': { source: README, verified: V },
      'ux-design': { source: DOCS + 'reference/skills/ux-design.md', verified: V },
      'engagement-reporting': { source: DOCS + 'reference/skills/engagement-reporting.md', verified: V },
      'data-science': { source: DOCS + 'reference/skills/data-science.md', verified: V },
      'data-engineering': { source: DOCS + 'reference/skills/data-engineering.md', verified: V },
      'ai-evaluation': { source: DOCS + 'reference/skills/ai-evaluation.md', verified: V }
    },

    items: {
      /* Links ---------------------------------------------------------------- */
      urlHve: url('https://github.com/microsoft/hve-core'),
      urlPartner: url(PARTNER + '.md#sample-scenario'),
      urlPartnerRepo: url('https://github.com/asiapartners/hve-innovation'),
      urlPartnerSetup: url(PARTNER + '-setup.md'),
      urlPartnerExtension: url('https://marketplace.visualstudio.com/items?itemName=ise-hve-essentials.hve-core-all', PARTNER + '-setup.md'),
      urlPartnerRoles: url(PARTNER + '-role-tracks.md'),
      urlPartnerTeams: url(PARTNER + '-multi-team.md'),
      urlPartnerSolution: url(PARTNER + '-solution.md'),
      urlPartnerPublishing: url(PARTNER + '-publishing.md'),
      urlPartnerHandoff: url(PARTNER + '-implementation.md'),
      urlDocsSite: url('https://microsoft.github.io/hve-core/', README),
      urlReleaseV4: url('https://github.com/microsoft/hve-core/releases/tag/v4.0.0', README),
      urlInstall: url(INSTALL),
      urlGettingStarted: url(DOCS + 'getting-started/README.md'),
      urlFirstWorkflow: url(FIRST_WORKFLOW),
      urlFirstResearch: url(DOCS + 'getting-started/first-research.md'),
      urlTroubleshooting: url(DOCS + 'getting-started/troubleshooting.md'),
      urlCliPlugins: url(DOCS + 'getting-started/methods/cli-plugins.md'),
      urlMigration: url(DOCS + 'getting-started/package-migration.md'),
      urlMcp: url(DOCS + 'getting-started/mcp-configuration.md'),
      urlRpi: url(RPI_README),
      urlWhyRpi: url(DOCS + 'rpi/why-rpi.md', RPI_README),
      urlContext: url(DOCS + 'rpi/context-engineering.md', RPI_README),
      urlUsingTogether: url(DOCS + 'rpi/using-together.md', RPI_README),
      urlWalkthrough: url(DOCS + 'rpi/rpi-walkthrough.md', RPI_README),
      urlCanvas: url(RPI_CANVAS),
      urlCanvasCodeReview: url(CR_CANVAS),
      urlCanvasSessionLog: url(SL_README, DOCS + 'plugins/hve-core.md'),
      urlRpiSkill: url(RPI_SKILL),
      urlSkills: url(DOCS + 'reference/skills/README.md'),
      urlSkillCodeReview: url(DOCS + 'reference/skills/code-review.md'),
      urlSkillSecurity: url(DOCS + 'reference/skills/security.md'),
      urlSkillAccessibility: url(DOCS + 'reference/skills/accessibility.md'),
      urlSkillGitWorkflow: url(DOCS + 'reference/skills/git-workflow.md'),
      urlSkillHveSetup: url(DOCS + 'reference/skills/hve-setup.md'),
      urlPlugins: url(DOCS + 'plugins/hve-core.md'),
      urlTeamAdoption: url(DOCS + 'customization/team-adoption.md', README),
      urlHveGuide: url(DOCS + 'hve-guide/README.md'),
      urlNewContributor: url(DOCS + 'hve-guide/roles/new-contributor.md', FIRST_WORKFLOW),
      urlEngineer: url(DOCS + 'hve-guide/roles/engineer.md', RPI_README),
      urlTechLead: url(DOCS + 'hve-guide/roles/tech-lead.md', RPI_README),
      urlRolesIndex: url(DOCS + 'hve-guide/roles/README.md'),
      urlRoleTpm: url(DOCS + 'hve-guide/roles/tpm.md'),
      urlRoleBpm: url(DOCS + 'hve-guide/roles/business-program-manager.md'),
      urlRoleEngineer: url(DOCS + 'hve-guide/roles/engineer.md'),
      urlRoleUxDesigner: url(DOCS + 'hve-guide/roles/ux-designer.md'),
      urlRoleTechLead: url(DOCS + 'hve-guide/roles/tech-lead.md'),
      urlRoleSecurityArchitect: url(DOCS + 'hve-guide/roles/security-architect.md'),
      urlRoleDataScientist: url(DOCS + 'hve-guide/roles/data-scientist.md'),
      urlRoleSreOperations: url(DOCS + 'hve-guide/roles/sre-operations.md'),
      urlRoleNewContributor: url(DOCS + 'hve-guide/roles/new-contributor.md'),
      urlRoleUtility: url(DOCS + 'hve-guide/roles/utility.md'),
      urlAppDownload: url('https://gh.io/app', 'https://github.com/jamesmontemagno/first-steps-with-github-copilot'),
      urlCliInstallDocs: url(CLI_DOCS),
      urlVscodeHarness: url('https://code.visualstudio.com/docs/agents/run/agent-harnesses', INSTALL),
      urlVscodeCanvases: url('https://code.visualstudio.com/docs/agents/run/canvases', DOCS + 'rpi/rpi-workflow-canvas.md'),
      urlAppCanvases: url('https://docs.github.com/copilot/how-tos/github-copilot-app/working-with-canvas-extensions', DOCS + 'rpi/rpi-workflow-canvas.md'),
      urlGitDownload: url('https://git-scm.com/downloads'),
      urlVscodeDownload: url('https://code.visualstudio.com/download'),
      urlVscodeSetup: url('https://code.visualstudio.com/docs/setup/copilot'),
      urlNodeDownload: url('https://nodejs.org/en/download', CLI_DOCS),

      /* Names ---------------------------------------------------------------- */
      pluginAll: cmd('hve-core@hve-core', INSTALL),
      marketplaceRepo: cmd('microsoft/hve-core', INSTALL),
      trackingFolder: cmd('.copilot-tracking/', INSTALL),

      /* Git ------------------------------------------------------------------ */
      gitVersion: cmd('git --version', 'https://git-scm.com/docs/git-version'),
      gitUserName: cmd('git config user.name', 'https://git-scm.com/docs/git-config'),
      gitUserEmail: cmd('git config user.email', 'https://git-scm.com/docs/git-config'),
      gitSetIdentity: cmd('git config --global user.name "Your Name"\ngit config --global user.email "you@example.com"', 'https://git-scm.com/docs/git-config'),
      gitInit: cmd('git init', 'https://git-scm.com/docs/git-init'),
      gitStatus: cmd('git status', 'https://git-scm.com/docs/git-status'),
      gitAddAll: cmd('git add -A', 'https://git-scm.com/docs/git-add'),
      gitCommitFirst: cmd('git commit -m "feat: add workshop assistant"', 'https://git-scm.com/docs/git-commit'),
      gitCommitMove: cmd('git commit -m "feat: apply lab room updates"', 'https://git-scm.com/docs/git-commit'),
      gitLog: cmd('git log --oneline', 'https://git-scm.com/docs/git-log'),
      gitCheckIgnore: cmd('git check-ignore -v .copilot-tracking/', 'https://git-scm.com/docs/git-check-ignore'),
      mkdirAssistant: cmd('mkdir contoso-assistant\ncd contoso-assistant', 'https://learn.microsoft.com/powershell/module/microsoft.powershell.management/new-item'),
      gitignoreAppend: {
        byOs: {
          windows: 'Add-Content -Path .gitignore -Value ".copilot-tracking/"',
          mac: 'echo ".copilot-tracking/" >> .gitignore',
          linux: 'echo ".copilot-tracking/" >> .gitignore'
        },
        source: 'https://git-scm.com/docs/gitignore',
        verified: V
      },
      nodeVersion: cmd('node --version', 'https://nodejs.org/docs/latest/api/cli.html'),

      /* Copilot CLI ---------------------------------------------------------- */
      cliInstallWinget: cmd('winget install GitHub.Copilot', CLI_DOCS),
      cliInstallBrew: cmd('brew install --cask copilot-cli', CLI_DOCS),
      cliInstallNpm: cmd('npm install -g @github/copilot', CLI_DOCS),
      cliInstallCurl: cmd('curl -fsSL https://gh.io/copilot-install | bash', CLI_DOCS),
      cliStart: cmd('copilot', CLI_DOCS),
      cliLogin: cmd('/login', CLI_DOCS),
      cliExperimental: cmd('/experimental on', DOCS + 'rpi/rpi-workflow-canvas.md'),
      cliMarketAdd: cmd('copilot plugin marketplace add microsoft/hve-core', INSTALL),
      cliMarketBrowse: cmd('copilot plugin marketplace browse hve-core', INSTALL),
      cliPluginInstall: cmd('copilot plugin install hve-core@hve-core', INSTALL),
      cliPluginList: cmd('copilot plugin list', INSTALL),
      cliSkillList: cmd('copilot skill list', DOCS + 'getting-started/troubleshooting.md'),
      cliMarketUpdate: cmd('copilot plugin marketplace update hve-core', INSTALL),
      // The install guide gives `copilot plugin update <installed-plugin>@hve-core`; this is that form for the All plugin.
      cliPluginUpdate: cmd('copilot plugin update hve-core@hve-core', INSTALL),
      cliTagPin: cmd('copilot plugin marketplace add microsoft/hve-core#v4.0.0', INSTALL),

      /* VS Code chat --------------------------------------------------------- */
      vscodeMarketAdd: cmd('/plugin marketplace add microsoft/hve-core', INSTALL),
      vscodePluginInstall: cmd('/plugin install hve-core@hve-core', INSTALL),
      vscodeReload: cmd('Developer: Reload Window', DOCS + 'getting-started/troubleshooting.md'),

      /* Team defaults -------------------------------------------------------- */
      settingsJson: cmd(
        '{\n  "extraKnownMarketplaces": {\n    "hve-core": {\n      "source": {\n        "source": "github",\n        "repo": "microsoft/hve-core"\n      }\n    }\n  },\n  "enabledPlugins": {\n    "hve-core@hve-core": true\n  }\n}',
        INSTALL
      ),
      settingsPath: cmd('.github/copilot/settings.json', INSTALL)
    },

    /*
     * Canvas facts (P10-T01). One place for what the three HVE canvases are, how they open, what they show,
     * and what they never do. Every canvas panel and canvas mention on the site reads from here.
     * Sources: the HVE canvas guides and the plugin page (docs/plugins/hve-core.md), checked on the date below.
     * crossCheck records what was confirmed in a running client on the verification date: the canvas capability
     * list, and the canvas pages opened in the Copilot app. Names that were not seen on screen (and clients other
     * than the app) stay listed under notChecked, so the panels that use them say so.
     */
    canvasHosts: {
      source: RPI_CANVAS,
      verified: V,
      shippedBy: {
        en: 'The All plugin (`hve-core@hve-core`) and `hve-base` carry the canvases. The HVE Core VS Code extension (VSIX) does not.',
        vi: 'Plugin All (`hve-core@hve-core`) và `hve-base` có các canvas. Extension VS Code của HVE Core (VSIX) thì không.'
      },
      preview: {
        en: 'Canvases are a preview feature, so a client update can change how they open or look. Every step also works in plain chat.',
        vi: 'Canvas là tính năng preview, nên bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị. Mọi bước đều chạy được trong chat thông thường.'
      },
      app: {
        en: 'Canvases open in the right side panel of the app.',
        vi: 'Canvas mở trong bảng bên phải của ứng dụng.'
      },
      cli: {
        en: 'Turn on experimental features with `--experimental` or `/experimental on`.',
        vi: 'Bật các tính năng thử nghiệm bằng `--experimental` hoặc `/experimental on`.'
      },
      vscode: {
        en: 'Turn on `chat.canvases.enabled`, start a new local session with the Copilot harness, and send a first message.',
        vi: 'Bật `chat.canvases.enabled`, bắt đầu một phiên cục bộ mới với Copilot harness và gửi tin nhắn đầu tiên.'
      }
    },

    canvases: {
      'rpi-workflow': {
        id: 'hve-core-rpi-workflow',
        name: { en: 'RPI Workflow', vi: 'RPI Workflow' },
        source: RPI_CANVAS,
        verified: V,
        screenshots: true,
        purpose: {
          en: 'Shows the session that `{{skill:rpi}} phase=full` is working on, one phase at a time, so you can read plans and research, answer decisions, and send your input to the chat.',
          vi: 'Hiển thị phiên mà `{{skill:rpi}} phase=full` đang làm, từng phase một, để bạn đọc kế hoạch và nghiên cứu, trả lời các quyết định và gửi ý kiến của mình vào chat.'
        },
        opens: {
          en: '`{{skill:rpi}} phase=full` opens it once per conversation when your client offers canvases. You can also ask Copilot to open the RPI Workflow canvas, or open it from your client\'s canvas list.',
          vi: '`{{skill:rpi}} phase=full` mở canvas một lần cho mỗi cuộc hội thoại khi client hỗ trợ canvas. Bạn cũng có thể nhờ Copilot mở canvas RPI Workflow, hoặc mở từ danh sách canvas của client.'
        },
        views: [
          { key: '1', label: { en: 'Plan', vi: 'Plan' } },
          { key: '2', label: { en: 'Implement', vi: 'Implement' } },
          { key: '3', label: { en: 'Review', vi: 'Review' } },
          { key: '4', label: { en: 'Follow-up', vi: 'Follow-up' } },
          { key: '5', label: { en: 'Research (optional)', vi: 'Research (tùy chọn)' } }
        ],
        actions: [
          { en: 'Answer or override a decision (**Answer**, **Override**).', vi: 'Trả lời hoặc ghi đè một quyết định (**Answer**, **Override**).' },
          { en: 'Add a **Comment** or **Suggest an edit** on a row.', vi: 'Thêm **Comment** hoặc **Suggest an edit** cho một dòng.' },
          { en: 'Request, skip, or disable the optional phases Challenge, Research, Critique, and Refine.', vi: 'Yêu cầu, bỏ qua hoặc tắt các phase tùy chọn Challenge, Research, Critique và Refine.' },
          { en: 'Check everything in **Review and send**, then choose **Send now** or **Queue**.', vi: 'Xem lại mọi thứ trong **Review and send**, rồi chọn **Send now** hoặc **Queue**.' }
        ],
        neverDoes: [
          {
            en: 'It never changes the files in `.copilot-tracking/` directly. It shows them, collects your input, and passes the input to the chat session, which updates the files.',
            vi: 'Nó không bao giờ sửa trực tiếp các tệp trong `.copilot-tracking/`. Nó hiển thị các tệp, thu thập ý kiến của bạn và chuyển cho phiên chat, nơi cập nhật các tệp đó.'
          }
        ],
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or looks.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.' },
          { en: 'Only local sessions appear. A cloud session has no local workspace, so the canvas cannot read it.', vi: 'Chỉ các phiên cục bộ mới hiển thị. Phiên cloud không có workspace cục bộ nên canvas không đọc được.' },
          { en: 'Sessions that share a checkout share its RPI tasks.', vi: 'Các phiên dùng chung một checkout cũng dùng chung các tác vụ RPI của checkout đó.' }
        ],
        notConfirmed: [
          {
            en: 'The RPI skill loads its canvas instructions only for multi-phase runs (`phase=full` or a resumed session), so a single-phase run such as `{{skill:rpi}} phase=plan` does not open the canvas by itself. Whether a canvas you open yourself follows such a run is not stated in the docs.',
            vi: 'Skill RPI chỉ nạp hướng dẫn về canvas cho các lần chạy nhiều phase (`phase=full` hoặc phiên được tiếp tục), nên một lần chạy một phase như `{{skill:rpi}} phase=plan` không tự mở canvas. Tài liệu không nói liệu canvas do bạn tự mở có theo dõi lần chạy như vậy hay không.'
          }
        ],
        notConfirmedSource: RPI_SKILL,
        sample: {
          en: '**Show the sample session** opens a made-up session at its Implement stage. To see another stage (Research, Plan, Review, or Follow-up), ask Copilot to show the RPI Workflow sample session at that stage.',
          vi: '**Show the sample session** mở một phiên mẫu ở giai đoạn Implement. Để xem giai đoạn khác (Research, Plan, Review hoặc Follow-up), hãy nhờ Copilot hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn đó.'
        },
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app and read on screen with its sample session at every stage: the Not connected page (Other sessions with RPI work, Ask the agent, Copy request, Show the sample session); the phase rail with keys 1 to 5; the Plan, Implement, Review, Follow-up, and Research views (summaries, decision cards with Answer, Override, and Question this decision, the Task board lanes Backlog, In progress, and Done, Expected and Observed, Ranked follow-ups with Select as next loop and Skip, the change map); the steering panel (Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input); and the Review and send dialog (Send now, Queue, Discard all).',
            vi: 'Đã mở trong ứng dụng Copilot và đọc trên màn hình cùng phiên mẫu ở mọi giai đoạn: trang Not connected (Other sessions with RPI work, Ask the agent, Copy request, Show the sample session); thanh phase với phím 1 đến 5; các màn hình Plan, Implement, Review, Follow-up và Research (phần tóm tắt, thẻ quyết định với Answer, Override và Question this decision, các làn của Task board là Backlog, In progress và Done, Expected và Observed, Ranked follow-ups với Select as next loop và Skip, sơ đồ thay đổi); bảng điều hướng bên phải (Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input); và hộp thoại Review and send (Send now, Queue, Discard all).'
          },
          notChecked: {
            en: 'The CLI and VS Code clients were not run, and a real `{{skill:rpi}} phase=full` run was not followed end to end.',
            vi: 'Client CLI và VS Code chưa được chạy, và một lần chạy `{{skill:rpi}} phase=full` thật chưa được theo dõi từ đầu đến cuối.'
          }
        }
      },

      'code-review': {
        id: 'hve-core-code-review',
        name: { en: 'Code Review', vi: 'Code Review' },
        source: CR_CANVAS,
        verified: V,
        screenshots: false,
        purpose: {
          en: 'Shows one code review beside the chat: what changed and why, how the changed parts connect, what each reviewer has covered, the findings, and the pull request discussion.',
          vi: 'Hiển thị một lần code review bên cạnh chat: điều gì đã thay đổi và vì sao, các phần thay đổi liên kết với nhau thế nào, mỗi reviewer đã bao phủ những gì, các phát hiện và phần thảo luận của pull request.'
        },
        opens: {
          en: '`{{skill:code-review}}` opens it on the active review when your client offers canvases. To return to an earlier review, ask `{{skill:code-review}}` to reopen it from that review\'s `review-state.json`. The canvas is optional: without it, `{{skill:code-review}}` runs in chat with the same snapshot, evidence, and dispositions.',
          vi: '`{{skill:code-review}}` mở canvas trên lần review đang hoạt động khi client hỗ trợ canvas. Để quay lại một lần review trước, hãy nhờ `{{skill:code-review}}` mở lại từ tệp `review-state.json` của lần review đó. Canvas là tùy chọn: khi không có canvas, `{{skill:code-review}}` vẫn chạy trong chat với cùng snapshot, bằng chứng và cách xử lý từng phát hiện.'
        },
        views: [
          { key: '1', label: { en: 'Capture', vi: 'Capture' } },
          { key: '2', label: { en: 'Review', vi: 'Review' } },
          { key: '3', label: { en: 'Outcome', vi: 'Outcome' } }
        ],
        actions: [
          { en: 'Ask for **Explain**, **Investigate**, **Dispute**, or **Draft a comment** on a finding, area, reason, file, or comment.', vi: 'Yêu cầu **Explain**, **Investigate**, **Dispute** hoặc **Draft a comment** cho một phát hiện, khu vực, lý do, tệp hoặc bình luận.' },
          { en: 'Add a non-functional review for one area (`+ security`, `+ privacy`, and so on). They stay off until you ask.', vi: 'Thêm review phi chức năng cho một khu vực (`+ security`, `+ privacy`, v.v.). Chúng tắt cho đến khi bạn yêu cầu.' },
          { en: 'Choose **Review and send** to hand your queued feedback to `{{skill:code-review}}`.', vi: 'Chọn **Review and send** để chuyển phản hồi đang chờ của bạn cho `{{skill:code-review}}`.' }
        ],
        neverDoes: [
          {
            en: 'It never edits source files, posts comments, submits or approves reviews, resolves threads, or merges pull requests, and it holds no provider credentials. It does record your feedback in `feedback.json` inside the review folder.',
            vi: 'Nó không bao giờ sửa tệp nguồn, đăng bình luận, gửi hoặc phê duyệt review, đóng thread hay merge pull request, và không giữ thông tin xác thực của nhà cung cấp. Nó có ghi phản hồi của bạn vào `feedback.json` trong thư mục review.'
          }
        ],
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or renders.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.' },
          { en: '**Reviewed** means every required perspective finished its files. It is not human approval.', vi: '**Reviewed** nghĩa là mọi góc nhìn bắt buộc đã xem xong các tệp của mình. Đó không phải là sự phê duyệt của con người.' },
          { en: 'Outcome shows a recommendation only for a completed review.', vi: 'Outcome chỉ hiển thị đề xuất khi lần review đã hoàn tất.' }
        ],
        notConfirmed: [],
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app on an existing review and read on screen: the stage rail Capture, Review, and Outcome with keys 1 to 3, Review and send, the Coverage board lanes Needs review, In progress, and Reviewed, the Review flow, Why these changes, the Change map, the Findings grouped by severity, and the area actions Review next, Explain, Investigate, and Comment.',
            vi: 'Đã mở trong ứng dụng Copilot trên một lần review có sẵn và đọc trên màn hình: thanh giai đoạn Capture, Review, Outcome với phím 1 đến 3, Review and send, các làn của Coverage board là Needs review, In progress và Reviewed, Review flow, Why these changes, Change map, các Findings nhóm theo mức độ nghiêm trọng, và các hành động theo khu vực là Review next, Explain, Investigate, Comment.'
          },
          notChecked: {
            en: 'The actions on a single finding (such as Dispute and Draft a comment) were not seen on screen; the panels use the names the HVE guide gives. The CLI and VS Code clients were not run.',
            vi: 'Các hành động trên từng phát hiện (như Dispute và Draft a comment) chưa được xem trên màn hình; panel dùng tên mà hướng dẫn HVE đưa ra. Client CLI và VS Code chưa được chạy.'
          }
        }
      },

      'session-log': {
        id: 'hve-core-session-log',
        name: { en: 'Session Log', vi: 'Session Log' },
        source: SL_README,
        verified: V,
        screenshots: false,
        purpose: {
          en: 'Shows how Copilot used a session as a live, readable log: prompts, responses, tool calls and their results, subagents, and context use.',
          vi: 'Hiển thị cách Copilot đã dùng một phiên dưới dạng nhật ký trực tiếp, dễ đọc: prompt, phản hồi, lệnh gọi tool và kết quả, subagent và mức dùng context.'
        },
        opens: {
          en: 'Ask Copilot to open the Session Log canvas, or choose it from your client\'s canvas list. It opens on the current session and refreshes while it is visible.',
          vi: 'Nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nó mở ở phiên hiện tại và tự làm mới khi đang hiển thị.'
        },
        views: [
          { label: { en: 'Activity', vi: 'Activity' } },
          { label: { en: 'Context', vi: 'Context' } }
        ],
        actions: [
          { en: 'Switch to any recorded session from **Sessions**.', vi: 'Chuyển sang bất kỳ phiên nào đã ghi từ **Sessions**.' },
          { en: 'Open a subagent\'s own log from the call that started it.', vi: 'Mở nhật ký riêng của một subagent từ lệnh gọi đã khởi động nó.' },
          { en: 'See everything the model is given in **Context**: tools, skills, agents, subagents, canvases, instructions, MCP servers, hooks, plugins, and extensions.', vi: 'Xem mọi thứ mà model được cung cấp trong **Context**: tool, skill, agent, subagent, canvas, instruction, MCP server, hook, plugin và extension.' }
        ],
        neverDoes: [],
        neverDoesNote: {
          en: 'The docs have no list of things this canvas never does. They only say it reads session folders, writes no files and calls only read-only session methods.',
          vi: 'Tài liệu không có danh sách những việc canvas này không bao giờ làm. Tài liệu chỉ nói nó đọc thư mục phiên, không ghi file và chỉ gọi các phương thức phiên chỉ-đọc.'
        },
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or looks.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.' },
          {
            en: 'Sessions are read from `session-state` in the Copilot home folder: `~/.copilot/session-state/<session id>/` on macOS and Linux, `%USERPROFILE%\\.copilot\\session-state\\<session id>\\` on Windows. Only macOS was exercised during development.',
            vi: 'Các phiên được đọc từ `session-state` trong thư mục Copilot home: `~/.copilot/session-state/<session id>/` trên macOS và Linux, `%USERPROFILE%\\.copilot\\session-state\\<session id>\\` trên Windows. Chỉ macOS được chạy thử trong quá trình phát triển.'
          },
          { en: 'The agent actions return metadata only (identifiers, titles, counts, model names), never prompt, response, or result text.', vi: 'Các hành động agent chỉ trả về siêu dữ liệu (định danh, tiêu đề, số lượng, tên model), không bao giờ trả về nội dung prompt, phản hồi hay kết quả.' },
          { en: 'If your client lists two providers for the canvas, pass the `extensionId` it reports.', vi: 'Nếu client liệt kê hai nhà cung cấp cho canvas, hãy dùng `extensionId` mà nó báo.' }
        ],
        notConfirmed: [],
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app on the current session and read on screen: the Sessions, Outline, and Details tabs, Live, Follow latest, Agents and Prompts in the outline, tool calls with their arguments and output, and the Activity and Context tabs of the inspector.',
            vi: 'Đã mở trong ứng dụng Copilot trên phiên hiện tại và đọc trên màn hình: các tab Sessions, Outline và Details, Live, Follow latest, Agents và Prompts trong phần outline, các lệnh gọi tool cùng đối số và kết quả, và các tab Activity và Context của bảng kiểm tra.'
          },
          notChecked: {
            en: 'The CLI and VS Code clients were not run, and the macOS and Linux session folder was not checked.',
            vi: 'Client CLI và VS Code chưa được chạy, và thư mục phiên trên macOS và Linux chưa được kiểm tra.'
          }
        }
      }
    },

    // The nine lifecycle stages (docs/hve-guide/lifecycle/README.md) and the ten pages in docs/hve-guide/roles/.
    // `stages` are the stages the role page and both index pages agree on; `plugins` are the guide's primary plugins.
    roles: {
      stages: [
        { n: 1, name: { en: 'Setup', vi: 'Thiết lập' } },
        { n: 2, name: { en: 'Discovery', vi: 'Khám phá' } },
        { n: 3, name: { en: 'Product Definition', vi: 'Định nghĩa sản phẩm' } },
        { n: 4, name: { en: 'Decomposition', vi: 'Phân rã công việc' } },
        { n: 5, name: { en: 'Sprint Planning', vi: 'Lập kế hoạch sprint' } },
        { n: 6, name: { en: 'Implementation', vi: 'Thực hiện' } },
        { n: 7, name: { en: 'Review', vi: 'Review' } },
        { n: 8, name: { en: 'Delivery', vi: 'Chuyển giao' } },
        { n: 9, name: { en: 'Operations', vi: 'Vận hành' } }
      ],
      list: [
        { id: 'tpm', kind: 'role', name: { en: 'Technical Program Manager (TPM)', vi: 'Technical Program Manager (TPM)' }, file: 'tpm.md', stages: [2, 3, 4, 5, 8], plugins: ['hve-planning', 'hve-delivery', 'hve-base'], skills: ['requirements', 'backlog', 'design-thinking', 'ux-design', 'engagement-reporting', 'rpi'], source: 'urlRoleTpm', verified: V },
        { id: 'bpm', kind: 'role', name: { en: 'Business Program Manager (BPM)', vi: 'Business Program Manager (BPM)' }, file: 'business-program-manager.md', stages: [2, 3, 4, 5], plugins: ['hve-planning', 'hve-delivery', 'hve-base'], skills: ['requirements', 'engagement-reporting', 'backlog', 'rpi', 'ux-design', 'design-thinking', 'git-workflow'], source: 'urlRoleBpm', verified: V },
        { id: 'engineer', kind: 'role', name: { en: 'Engineer', vi: 'Engineer' }, file: 'engineer.md', stages: [2, 3, 6, 7, 8], plugins: ['hve-base', 'hve-delivery'], skills: ['rpi', 'code-review', 'git-workflow', 'hve-builder'], canvases: ['rpi-workflow', 'code-review'], source: 'urlRoleEngineer', verified: V },
        { id: 'ux-designer', kind: 'role', name: { en: 'UX Designer', vi: 'UX Designer' }, file: 'ux-designer.md', stages: [2, 3, 6, 7], plugins: ['hve-planning', 'hve-trust-and-safety', 'hve-base'], skills: ['design-thinking', 'ux-design', 'accessibility', 'rpi'], source: 'urlRoleUxDesigner', verified: V },
        { id: 'tech-lead', kind: 'role', name: { en: 'Tech Lead', vi: 'Tech Lead' }, file: 'tech-lead.md', stages: [2, 3, 6, 7, 9], plugins: ['hve-base', 'hve-planning', 'hve-delivery'], skills: ['architecture', 'code-review', 'rpi', 'hve-builder', 'documentation', 'git-workflow'], canvases: ['code-review'], source: 'urlRoleTechLead', verified: V },
        { id: 'security-architect', kind: 'role', name: { en: 'Security Architect', vi: 'Security Architect' }, file: 'security-architect.md', stages: [2, 3, 7, 9], plugins: ['hve-trust-and-safety', 'hve-planning', 'hve-base', 'hve-delivery'], skills: ['security', 'supply-chain', 'responsible-ai', 'privacy', 'requirements', 'investigation', 'code-review', 'rpi'], source: 'urlRoleSecurityArchitect', verified: V },
        { id: 'data-scientist', kind: 'role', name: { en: 'Data Scientist', vi: 'Data Scientist' }, file: 'data-scientist.md', stages: [2, 3, 6, 7, 8], plugins: ['hve-planning', 'hve-base', 'hve-delivery'], skills: ['data-science', 'data-engineering', 'ai-evaluation', 'rpi', 'git-workflow', 'documentation'], source: 'urlRoleDataScientist', verified: V },
        { id: 'sre-operations', kind: 'role', name: { en: 'SRE / Operations', vi: 'SRE / Operations' }, file: 'sre-operations.md', stages: [1, 3, 6, 8, 9], plugins: ['hve-delivery', 'hve-planning', 'hve-trust-and-safety', 'hve-base'], skills: ['investigation', 'rpi', 'code-review', 'security', 'supply-chain', 'architecture', 'git-workflow'], canvases: ['code-review'], source: 'urlRoleSreOperations', verified: V },
        { id: 'new-contributor', kind: 'role', name: { en: 'New Contributor', vi: 'New Contributor' }, file: 'new-contributor.md', stages: [1, 2, 6, 7], plugins: ['hve-base', 'hve-delivery'], skills: ['rpi', 'code-review', 'git-workflow'], canvases: ['rpi-workflow'], source: 'urlRoleNewContributor', verified: V },
        { id: 'utility', kind: 'reference', name: { en: 'Utility', vi: 'Utility' }, file: 'utility.md', stages: [], plugins: [], skills: [], source: 'urlRoleUtility', verified: V }
      ]
    }
  };

  /* The English source pack travels with the prompts, including in a fresh chat. */
  function bullets(list, lang) {
    return list.map(function (item) { return '- ' + item[lang]; }).join('\n');
  }

  var sources = [
    'agenda.md: Lab 1 starts at 10:00 in Room A.',
    'prerequisites.md: Bring a laptop and browser. No Azure subscription is required.',
    'lab-guide.md: To start Lab 1, open index.html in your browser.',
    'faq.md: Missed a session? Read the lab guide and join the 14:00 recap.',
    'announcements.md: 09:00 - Check-in is open at the welcome desk.'
  ].join('\n');
  var announcement = '09:45 - Lab 1 moves to Room B. Only the room changes.';
  var requirements = [
    {
      en: '"When is the first lab?" gives 10:00 and "Where is Lab 1?" gives Room A. Both cite agenda.md.',
      vi: '"When is the first lab?" trả về 10:00, "Where is Lab 1?" trả về Room A. Cả hai dẫn nguồn agenda.md.'
    },
    {
      en: '"Do I need Azure?" says no Azure subscription is required and cites prerequisites.md.',
      vi: '"Do I need Azure?" cho biết không cần đăng ký Azure và dẫn nguồn prerequisites.md.'
    },
    {
      en: '"How do I start Lab 1?" says to open index.html in a browser and cites lab-guide.md.',
      vi: '"How do I start Lab 1?" chỉ cách mở index.html trong trình duyệt và dẫn nguồn lab-guide.md.'
    },
    {
      en: '"I missed the session. How can I catch up?" points to the lab guide and the 14:00 recap, citing faq.md.',
      vi: '"I missed the session. How can I catch up?" chỉ đến hướng dẫn lab và buổi ôn lúc 14:00, dẫn nguồn faq.md.'
    },
    {
      en: 'Empty or unsupported questions, including "Is parking free?" and "Where is Lab 2?", replace any previous answer with "Not in the workshop materials." and no citation.',
      vi: 'Câu trống hoặc ngoài phạm vi như "Is parking free?" và "Where is Lab 2?" thay câu trả lời cũ bằng "Not in the workshop materials." và không dẫn nguồn.'
    },
    {
      en: 'Tab reaches the labelled question field and Ask button with visible focus. Enter submits. The page follows the system light or dark theme.',
      vi: 'Tab đến ô câu hỏi có nhãn và nút Ask với viền focus rõ. Enter gửi câu hỏi. Trang theo giao diện sáng hoặc tối của hệ thống.'
    },
    {
      en: 'There are no dependencies and no network calls, and index.html opens straight from the file system.',
      vi: 'Không có thư viện phụ thuộc, không gọi mạng, và mở index.html trực tiếp từ hệ thống tệp là chạy được.'
    }
  ];

  var roomRequirements = [
    {
      en: 'Keep Room A in agenda.md. For the same lab and field, the latest explicit announcement overrides the agenda.',
      vi: 'Giữ Room A trong agenda.md. Với cùng lab và cùng thông tin, ưu tiên thông báo mới nhất nêu rõ thay đổi.'
    },
    {
      en: '"Where is Lab 1?" and "Which room is Lab 1 in?" now give Room B and cite announcements.md, not agenda.md.',
      vi: '"Where is Lab 1?" và "Which room is Lab 1 in?" trả về Room B và dẫn nguồn announcements.md, không phải agenda.md.'
    },
    {
      en: '"When is the first lab?" still gives 10:00 from agenda.md. The Azure, lab guide and catch-up answers keep their original sources.',
      vi: '"When is the first lab?" vẫn trả về 10:00 từ agenda.md. Câu trả lời về Azure, hướng dẫn lab và học bù giữ đúng nguồn cũ.'
    },
    {
      en: 'After asking about Room B, parking and Lab 2 still get the unsupported answer with no citation.',
      vi: 'Sau câu hỏi về phòng, câu hỏi bãi xe và Lab 2 vẫn báo thiếu thông tin, không dẫn nguồn.'
    }
  ];

  HVE.spec = {
    assistant: {
      name: 'Contoso Workshop Assistant',
      sources: sources,
      brief: {
        en: 'Contoso trainers keep answering the same questions. Build Contoso Workshop Assistant, an English offline prototype in just index.html, styles.css and app.js. Embed these five fictional documents in app.js. Match supported questions deterministically, ignoring case and punctuation. Cite filenames and never guess. No model, backend, saved questions or external reads.\n\n' + sources,
        vi: 'Giảng viên Contoso phải trả lời nhiều câu hỏi lặp lại. Xây dựng Contoso Workshop Assistant, bản mẫu ngoại tuyến bằng tiếng Anh chỉ gồm index.html, styles.css và app.js. Nhúng năm tài liệu giả lập sau vào app.js. Đối chiếu câu hỏi theo quy tắc cố định, bỏ qua hoa thường và dấu câu. Dẫn tên tệp, không đoán. Không lưu câu hỏi, không dùng model, backend hay đọc bên ngoài.\n\n' + sources
      },
      requirements: requirements,
      acceptance: { en: bullets(requirements, 'en'), vi: bullets(requirements, 'vi') },
      roomChange: {
        announcement: announcement,
        summary: {
          en: 'Update Contoso Workshop Assistant. Append this notice to the embedded announcements.md in app.js:\n' + announcement,
          vi: 'Cập nhật Contoso Workshop Assistant. Thêm thông báo này vào cuối announcements.md nhúng trong app.js:\n' + announcement
        },
        requirements: roomRequirements,
        acceptance: { en: bullets(roomRequirements, 'en'), vi: bullets(roomRequirements, 'vi') }
      }
    }
  };
})(typeof window !== 'undefined' ? window : this);
