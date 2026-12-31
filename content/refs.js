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
      'design-thinking': { source: DOCS + 'reference/skills/design-thinking.md', verified: '2026-12-31' },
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
      urlExamplePrompts: { value: README.replace('#readme', '#example-prompts-across-hve-core'), source: README, verified: '2026-12-31' },
      urlDesignThinking: { value: DOCS + 'design-thinking/README.md', source: DOCS + 'design-thinking/README.md', verified: '2026-12-31' },
      urlSkillDesignThinking: { value: DOCS + 'reference/skills/design-thinking.md', source: DOCS + 'reference/skills/design-thinking.md', verified: '2026-12-31' },
      urlDesignThinkingCoach: { value: DOCS + 'design-thinking/dt-coach.md', source: DOCS + 'design-thinking/dt-coach.md', verified: '2026-12-31' },
      urlSkillMdDesignThinking: { value: 'https://github.com/microsoft/hve-core/blob/main/plugins/planning/skills/design-thinking/SKILL.md', source: 'https://github.com/microsoft/hve-core/blob/main/plugins/planning/skills/design-thinking/SKILL.md', verified: '2026-12-31' },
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
        vi: 'Plugin All (`hve-core@hve-core`) và `hve-base` có các canvas. Extension VS Code của HVE Core (VSIX) thì không.',
        ko: 'All 플러그인(`hve-core@hve-core`)과 `hve-base`에는 캔버스가 포함되지만 HVE Core VS Code 확장(VSIX)에는 포함되지 않습니다.',
        th: 'ปลั๊กอิน All (`hve-core@hve-core`) และ `hve-base` มีแคนวาสให้ใช้ แต่ส่วนขยาย HVE Core สำหรับ VS Code (VSIX) ไม่มี'
      },
      preview: {
        en: 'Canvases are a preview feature, so a client update can change how they open or look. Every step also works in plain chat.',
        vi: 'Canvas là tính năng preview, nên bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị. Mọi bước đều chạy được trong chat thông thường.',
        ko: '캔버스는 미리 보기 기능이므로 클라이언트 업데이트에 따라 여는 방식이나 모양이 달라질 수 있습니다. 모든 단계는 일반 채팅에서도 진행할 수 있습니다.',
        th: 'แคนวาสเป็นฟีเจอร์รุ่นตัวอย่าง วิธีเปิดหรือหน้าตาอาจเปลี่ยนไปเมื่ออัปเดตไคลเอ็นต์ คุณทำทุกขั้นตอนในแชตปกติได้เช่นกัน'
      },
      app: {
        en: 'Canvases open in the right side panel of the app.',
        vi: 'Canvas mở trong bảng bên phải của ứng dụng.',
        ko: '캔버스는 앱 오른쪽 패널에 열립니다.',
        th: 'แคนวาสจะเปิดในแผงด้านขวาของแอป'
      },
      cli: {
        en: 'Turn on experimental features with `--experimental` or `/experimental on`.',
        vi: 'Bật các tính năng thử nghiệm bằng `--experimental` hoặc `/experimental on`.',
        ko: '`--experimental` 또는 `/experimental on`으로 실험적 기능을 켜세요.',
        th: 'เปิดฟีเจอร์ทดลองด้วย `--experimental` หรือ `/experimental on`'
      },
      vscode: {
        en: 'Turn on `chat.canvases.enabled`, start a new local session with the Copilot harness, and send a first message.',
        vi: 'Bật `chat.canvases.enabled`, bắt đầu một phiên cục bộ mới với Copilot harness và gửi tin nhắn đầu tiên.',
        ko: '`chat.canvases.enabled`를 켜고 Copilot 하네스로 새 로컬 세션을 시작한 뒤 첫 메시지를 보내세요.',
        th: 'เปิด `chat.canvases.enabled` เริ่มเซสชันใหม่ในเครื่องด้วยฮาร์เนส Copilot แล้วส่งข้อความแรก'
      }
    },

    canvases: {
      'rpi-workflow': {
        id: 'hve-core-rpi-workflow',
        name: { en: 'RPI Workflow', vi: 'RPI Workflow', ko: 'RPI Workflow', th: 'RPI Workflow' },
        source: RPI_CANVAS,
        verified: V,
        screenshots: true,
        purpose: {
          en: 'Shows the session that `{{skill:rpi}} phase=full` is working on, one phase at a time, so you can read plans and research, answer decisions, and send your input to the chat.',
          vi: 'Theo dõi từng giai đoạn của phiên RPI khi chạy `{{skill:rpi}} phase=full` để đọc kế hoạch và kết quả nghiên cứu, đưa ra quyết định rồi gửi phản hồi vào chat.',
          ko: '`{{skill:rpi}} phase=full`이 작업 중인 세션을 한 단계씩 보여 줍니다. 계획과 조사 내용을 읽고, 결정 사항에 답하고, 의견을 채팅으로 보낼 수 있습니다.',
          th: 'แสดงเซสชันที่ `{{skill:rpi}} phase=full` กำลังทำงานอยู่ทีละขั้น เพื่อให้คุณอ่านแผนและผลการค้นคว้า ตอบประเด็นที่ต้องตัดสินใจ และส่งความคิดเห็นไปยังแชตได้'
        },
        opens: {
          en: '`{{skill:rpi}} phase=full` opens it once per conversation when your client offers canvases. You can also ask Copilot to open the RPI Workflow canvas, or open it from your client\'s canvas list.',
          vi: '`{{skill:rpi}} phase=full` mở canvas một lần cho mỗi cuộc hội thoại khi client hỗ trợ canvas. Bạn cũng có thể nhờ Copilot mở canvas RPI Workflow, hoặc mở từ danh sách canvas của client.',
          ko: '클라이언트가 캔버스를 지원하면 `{{skill:rpi}} phase=full`이 대화마다 한 번 캔버스를 엽니다. Copilot에 RPI Workflow 캔버스를 열어 달라고 하거나 클라이언트의 캔버스 목록에서 직접 열 수도 있습니다.',
          th: 'หากไคลเอ็นต์รองรับแคนวาส `{{skill:rpi}} phase=full` จะเปิดแคนวาสหนึ่งครั้งต่อการสนทนา คุณยังขอให้ Copilot เปิดแคนวาส RPI Workflow หรือเปิดจากรายการแคนวาสของไคลเอ็นต์ได้'
        },
        views: [
          { key: '1', label: { en: 'Plan', vi: 'Plan', ko: '계획', th: 'วางแผน' } },
          { key: '2', label: { en: 'Implement', vi: 'Implement', ko: '구현', th: 'ลงมือทำ' } },
          { key: '3', label: { en: 'Review', vi: 'Review', ko: '검토', th: 'ตรวจทาน' } },
          { key: '4', label: { en: 'Follow-up', vi: 'Follow-up', ko: '후속 작업', th: 'ติดตามผล' } },
          { key: '5', label: { en: 'Research (optional)', vi: 'Research (tùy chọn)', ko: '조사(선택 사항)', th: 'ค้นคว้า (ไม่บังคับ)' } }
        ],
        actions: [
          { en: 'Answer or override a decision (**Answer**, **Override**).', vi: 'Đưa ra quyết định hoặc thay đổi quyết định của agent (**Answer**, **Override**).', ko: '결정 사항에 답하거나 기존 결정을 변경하세요(**Answer**, **Override**).', th: 'ตอบประเด็นที่ต้องตัดสินใจหรือเปลี่ยนคำตัดสินเดิม (**Answer**, **Override**)' },
          { en: 'Add a **Comment** or **Suggest an edit** on a row.', vi: 'Thêm **Comment** hoặc **Suggest an edit** cho một dòng.', ko: '행에 **Comment**로 댓글을 달거나 **Suggest an edit**로 수정을 제안하세요.', th: 'เพิ่มความคิดเห็นด้วย **Comment** หรือเสนอการแก้ไขด้วย **Suggest an edit** ในแถวนั้น' },
          { en: 'Request, skip, or disable the optional phases Challenge, Research, Critique, and Refine.', vi: 'Yêu cầu, bỏ qua hoặc tắt các giai đoạn tùy chọn Challenge, Research, Critique và Refine.', ko: '선택 단계인 Challenge, Research, Critique, Refine을 요청하거나 건너뛰거나 비활성화하세요.', th: 'ขอให้ทำ ข้าม หรือปิดขั้นตอนเสริม Challenge, Research, Critique และ Refine' },
          { en: 'Check everything in **Review and send**, then choose **Send now** or **Queue**.', vi: 'Xem lại mọi thứ trong **Review and send**, rồi chọn **Send now** hoặc **Queue**.', ko: '**Review and send**에서 모든 내용을 확인한 뒤 **Send now** 또는 **Queue**를 선택하세요.', th: 'ตรวจสอบทุกอย่างใน **Review and send** แล้วเลือก **Send now** หรือ **Queue**' }
        ],
        neverDoes: [
          {
            en: 'It never changes the files in `.copilot-tracking/` directly. It shows them, collects your input, and passes the input to the chat session, which updates the files.',
            vi: 'Canvas không sửa trực tiếp các tệp trong `.copilot-tracking/`. Canvas hiển thị nội dung tệp và chuyển phản hồi của bạn đến phiên chat để cập nhật tệp.',
            ko: '캔버스는 `.copilot-tracking/`의 파일을 직접 변경하지 않습니다. 파일을 보여 주고 의견을 모아 채팅 세션으로 전달하면 채팅 세션이 파일을 업데이트합니다.',
            th: 'แคนวาสไม่แก้ไขไฟล์ใน `.copilot-tracking/` โดยตรง แต่จะแสดงไฟล์ รวบรวมความคิดเห็นของคุณ แล้วส่งให้เซสชันแชตอัปเดตไฟล์'
          }
        ],
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or looks.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.', ko: '미리 보기 기능이므로 클라이언트 업데이트에 따라 여는 방식이나 모양이 달라질 수 있습니다.', th: 'นี่เป็นฟีเจอร์รุ่นตัวอย่าง วิธีเปิดหรือหน้าตาอาจเปลี่ยนไปเมื่ออัปเดตไคลเอ็นต์' },
          { en: 'Only local sessions appear. A cloud session has no local workspace, so the canvas cannot read it.', vi: 'Chỉ các phiên cục bộ mới hiển thị. Phiên cloud không có workspace cục bộ nên canvas không đọc được.', ko: '로컬 세션만 표시됩니다. 클라우드 세션에는 로컬 작업 영역이 없어 캔버스에서 읽을 수 없습니다.', th: 'แสดงเฉพาะเซสชันในเครื่อง แคนวาสอ่านเซสชันบนคลาวด์ไม่ได้เพราะไม่มีพื้นที่ทำงานในเครื่อง' },
          { en: 'Sessions that share a checkout share its RPI tasks.', vi: 'Các phiên dùng chung một checkout cũng dùng chung các tác vụ RPI của checkout đó.', ko: '같은 체크아웃을 사용하는 세션은 RPI 작업도 공유합니다.', th: 'เซสชันที่ใช้ชุดไฟล์ที่เช็กเอาต์ไว้ชุดเดียวกันจะใช้งาน RPI ร่วมกัน' }
        ],
        notConfirmed: [
          {
            en: 'The RPI skill loads its canvas instructions only for multi-phase runs (`phase=full` or a resumed session), so a single-phase run such as `{{skill:rpi}} phase=plan` does not open the canvas by itself. Whether a canvas you open yourself follows such a run is not stated in the docs.',
            vi: 'Skill RPI chỉ nạp hướng dẫn về canvas cho các lần chạy nhiều giai đoạn (`phase=full` hoặc phiên được tiếp tục), nên khi bạn chỉ chạy một giai đoạn như `{{skill:rpi}} phase=plan` thì canvas không tự mở. Tài liệu không nói liệu canvas do bạn tự mở có theo dõi lần chạy như vậy hay không.',
            ko: 'RPI 스킬은 여러 단계를 실행할 때만(`phase=full` 또는 재개한 세션) 캔버스 지침을 불러옵니다. 따라서 `{{skill:rpi}} phase=plan`처럼 한 단계만 실행하면 캔버스가 자동으로 열리지 않습니다. 직접 연 캔버스가 이러한 실행을 추적하는지는 문서에 나와 있지 않습니다.',
            th: 'สกิล RPI โหลดคำสั่งสำหรับแคนวาสเมื่อทำงานหลายขั้นตอนเท่านั้น (`phase=full` หรือเซสชันที่กลับมาทำต่อ) การทำงานขั้นตอนเดียว เช่น `{{skill:rpi}} phase=plan` จึงไม่เปิดแคนวาสเอง เอกสารไม่ได้ระบุว่าแคนวาสที่คุณเปิดเองจะติดตามการทำงานแบบนี้หรือไม่'
          }
        ],
        notConfirmedSource: RPI_SKILL,
        sample: {
          en: '**Show the sample session** opens a made-up session at its Implement stage. To see another stage (Research, Plan, Review, or Follow-up), ask Copilot to show the RPI Workflow sample session at that stage.',
          vi: '**Show the sample session** mở một phiên mẫu ở giai đoạn Implement. Để xem giai đoạn khác (Research, Plan, Review hoặc Follow-up), hãy nhờ Copilot hiển thị phiên mẫu của canvas RPI Workflow ở giai đoạn đó.',
          ko: '**Show the sample session**을 선택하면 가상 세션이 Implement 단계에서 열립니다. 다른 단계(Research, Plan, Review, Follow-up)를 보려면 Copilot에 해당 단계의 RPI Workflow 샘플 세션을 보여 달라고 하세요.',
          th: '**Show the sample session** จะเปิดเซสชันจำลองที่ขั้น Implement หากต้องการดูขั้นอื่น (Research, Plan, Review หรือ Follow-up) ให้ขอให้ Copilot แสดงเซสชันตัวอย่างของ RPI Workflow ที่ขั้นนั้น'
        },
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app and read on screen with its sample session at every stage: the Not connected page (Other sessions with RPI work, Ask the agent, Copy request, Show the sample session); the phase rail with keys 1 to 5; the Plan, Implement, Review, Follow-up, and Research views (summaries, decision cards with Answer, Override, and Question this decision, the Task board lanes Backlog, In progress, and Done, Expected and Observed, Ranked follow-ups with Select as next loop and Skip, the change map); the steering panel (Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input); and the Review and send dialog (Send now, Queue, Discard all).',
            vi: 'Đã mở trong ứng dụng Copilot và đọc trên màn hình cùng phiên mẫu ở mọi giai đoạn: trang Not connected (Other sessions with RPI work, Ask the agent, Copy request, Show the sample session); thanh phase với phím 1 đến 5; các màn hình Plan, Implement, Review, Follow-up và Research (phần tóm tắt, thẻ quyết định với Answer, Override và Question this decision, các làn của Task board là Backlog, In progress và Done, Expected và Observed, Ranked follow-ups với Select as next loop và Skip, sơ đồ thay đổi); bảng điều hướng bên phải (Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input); và hộp thoại Review and send (Send now, Queue, Discard all).',
            ko: 'Copilot 앱에서 샘플 세션을 열고 각 단계의 화면을 확인했습니다. 확인한 항목은 Not connected 페이지(Other sessions with RPI work, Ask the agent, Copy request, Show the sample session), 1~5 키로 전환하는 단계 표시줄, Plan·Implement·Review·Follow-up·Research 보기(요약, Answer·Override·Question this decision이 있는 결정 카드, Task board의 Backlog·In progress·Done 열, Expected와 Observed, Select as next loop와 Skip이 있는 Ranked follow-ups, 변경 맵), 진행 제어 패널(Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input), Review and send 대화 상자(Send now, Queue, Discard all)입니다.',
            th: 'เปิดเซสชันตัวอย่างในแอป Copilot และตรวจดูหน้าจอทุกขั้น ได้แก่ หน้า Not connected (Other sessions with RPI work, Ask the agent, Copy request, Show the sample session) แถบขั้นตอนที่ใช้ปุ่ม 1 ถึง 5 มุมมอง Plan, Implement, Review, Follow-up และ Research (สรุป การ์ดการตัดสินใจที่มี Answer, Override และ Question this decision คอลัมน์ Backlog, In progress และ Done บน Task board ส่วน Expected และ Observed รายการ Ranked follow-ups ที่มี Select as next loop และ Skip และแผนผังการเปลี่ยนแปลง) แผงควบคุมการทำงาน (Workflow preferences, Needs your input, Recorded decisions, Your feedback, Add input) และกล่องโต้ตอบ Review and send (Send now, Queue, Discard all)'
          },
          notChecked: {
            en: 'The CLI and VS Code clients were not run, and a real `{{skill:rpi}} phase=full` run was not followed end to end.',
            vi: 'Client CLI và VS Code chưa được chạy, và một lần chạy `{{skill:rpi}} phase=full` thật chưa được theo dõi từ đầu đến cuối.',
            ko: 'CLI와 VS Code 클라이언트는 실행하지 않았으며 실제 `{{skill:rpi}} phase=full` 실행을 처음부터 끝까지 추적하지는 않았습니다.',
            th: 'ไม่ได้ทดสอบไคลเอ็นต์ CLI และ VS Code หรือติดตามการทำงานจริงของ `{{skill:rpi}} phase=full` ตั้งแต่ต้นจนจบ'
          }
        }
      },

      'code-review': {
        id: 'hve-core-code-review',
        name: { en: 'Code Review', vi: 'Code Review', ko: 'Code Review', th: 'Code Review' },
        source: CR_CANVAS,
        verified: V,
        screenshots: false,
        purpose: {
          en: 'Shows one code review beside the chat: what changed and why, how the changed parts connect, what each reviewer has covered, the findings, and the pull request discussion.',
          vi: 'Hiển thị một lần code review bên cạnh chat: điều gì đã thay đổi và vì sao, các phần thay đổi liên kết với nhau thế nào, mỗi reviewer đã kiểm tra những phần nào, các phát hiện và phần thảo luận của pull request.',
          ko: '채팅 옆에 코드 검토 한 건을 표시합니다. 변경 내용과 이유, 변경된 부분 간의 관계, 검토자별 검토 범위, 발견 사항, pull request의 논의 내용을 볼 수 있습니다.',
          th: 'แสดงการตรวจทานโค้ดหนึ่งรายการข้างแชต ทั้งสิ่งที่เปลี่ยนและเหตุผล ความเชื่อมโยงของส่วนที่เปลี่ยน ขอบเขตที่ผู้ตรวจแต่ละคนตรวจแล้ว ข้อค้นพบ และการสนทนาใน pull request'
        },
        opens: {
          en: '`{{skill:code-review}}` opens it on the active review when your client offers canvases. To return to an earlier review, ask `{{skill:code-review}}` to reopen it from that review\'s `review-state.json`. The canvas is optional: without it, `{{skill:code-review}}` runs in chat with the same snapshot, evidence, and dispositions.',
          vi: '`{{skill:code-review}}` mở canvas trên lần review đang hoạt động khi client hỗ trợ canvas. Để quay lại một lần review trước, hãy nhờ `{{skill:code-review}}` mở lại từ tệp `review-state.json` của lần review đó. Canvas là tùy chọn: khi không có canvas, `{{skill:code-review}}` vẫn chạy trong chat với cùng snapshot, bằng chứng và cách xử lý từng phát hiện.',
          ko: '클라이언트가 캔버스를 지원하면 `{{skill:code-review}}`가 현재 검토 중인 내용을 캔버스에 엽니다. 이전 검토로 돌아가려면 `{{skill:code-review}}`에 해당 검토의 `review-state.json`에서 다시 열어 달라고 하세요. 캔버스는 선택 사항입니다. 캔버스 없이도 `{{skill:code-review}}`는 같은 스냅샷, 근거, 처리 결정을 사용해 채팅에서 실행됩니다.',
          th: 'หากไคลเอ็นต์รองรับแคนวาส `{{skill:code-review}}` จะเปิดการตรวจทานปัจจุบันในแคนวาส หากต้องการกลับไปดูรายการก่อนหน้า ให้ขอให้ `{{skill:code-review}}` เปิดอีกครั้งจาก `review-state.json` ของรายการนั้น แม้ไม่ใช้แคนวาส `{{skill:code-review}}` ก็ทำงานในแชตได้โดยใช้สแนปช็อต หลักฐาน และผลการพิจารณาชุดเดียวกัน'
        },
        views: [
          { key: '1', label: { en: 'Capture', vi: 'Capture', ko: '정보 수집', th: 'เก็บข้อมูล' } },
          { key: '2', label: { en: 'Review', vi: 'Review', ko: '검토', th: 'ตรวจทาน' } },
          { key: '3', label: { en: 'Outcome', vi: 'Outcome', ko: '결과', th: 'ผลลัพธ์' } }
        ],
        actions: [
          { en: 'Ask for **Explain**, **Investigate**, **Dispute**, or **Draft a comment** on a finding, area, reason, file, or comment.', vi: 'Yêu cầu **Explain**, **Investigate**, **Dispute** hoặc **Draft a comment** cho một phát hiện, khu vực, lý do, tệp hoặc bình luận.', ko: '발견 사항, 영역, 이유, 파일 또는 댓글에 대해 **Explain**, **Investigate**, **Dispute**, **Draft a comment** 중 원하는 작업을 요청하세요.', th: 'ขอให้ **Explain**, **Investigate**, **Dispute** หรือ **Draft a comment** เกี่ยวกับข้อค้นพบ ส่วนงาน เหตุผล ไฟล์ หรือความคิดเห็น' },
          { en: 'Add a non-functional review for one area (`+ security`, `+ privacy`, and so on). They stay off until you ask.', vi: 'Thêm review phi chức năng cho một khu vực (`+ security`, `+ privacy`, v.v.). Chúng tắt cho đến khi bạn yêu cầu.', ko: '한 영역에 대한 비기능 검토를 추가하세요(`+ security`, `+ privacy` 등). 요청하기 전에는 비활성화되어 있습니다.', th: 'เพิ่มการตรวจทานด้านที่ไม่เกี่ยวกับฟังก์ชันทีละด้าน (`+ security`, `+ privacy` เป็นต้น) การตรวจเหล่านี้จะปิดอยู่จนกว่าคุณจะร้องขอ' },
          { en: 'Choose **Review and send** to hand your queued feedback to `{{skill:code-review}}`.', vi: 'Chọn **Review and send** để chuyển phản hồi đang chờ của bạn cho `{{skill:code-review}}`.', ko: '**Review and send**를 선택해 대기 중인 의견을 `{{skill:code-review}}`에 전달하세요.', th: 'เลือก **Review and send** เพื่อส่งความคิดเห็นที่รออยู่ให้ `{{skill:code-review}}`' }
        ],
        neverDoes: [
          {
            en: 'It never edits source files, posts comments, submits or approves reviews, resolves threads, or merges pull requests, and it holds no provider credentials. It does record your feedback in `feedback.json` inside the review folder.',
            vi: 'Nó không bao giờ sửa tệp nguồn, đăng bình luận, gửi hoặc phê duyệt review, đóng thread hay merge pull request, và không giữ thông tin xác thực của nhà cung cấp. Nó có ghi phản hồi của bạn vào `feedback.json` trong thư mục review.',
            ko: '캔버스는 소스 파일을 편집하거나 댓글을 게시하거나 검토를 제출·승인하거나 스레드를 해결 처리하거나 pull request를 병합하지 않으며, 공급자 자격 증명도 보관하지 않습니다. 단, 의견은 검토 폴더의 `feedback.json`에 기록합니다.',
            th: 'แคนวาสไม่แก้ไขไฟล์ต้นฉบับ ไม่โพสต์ความคิดเห็น ไม่ส่งหรืออนุมัติการตรวจทาน ไม่ปิดเธรด ไม่รวมโค้ดจาก pull request และไม่เก็บข้อมูลรับรองของผู้ให้บริการ แต่จะบันทึกความคิดเห็นของคุณใน `feedback.json` ในโฟลเดอร์การตรวจทาน'
          }
        ],
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or renders.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.', ko: '미리 보기 기능이므로 클라이언트 업데이트에 따라 여는 방식이나 화면 표시가 달라질 수 있습니다.', th: 'นี่เป็นฟีเจอร์รุ่นตัวอย่าง วิธีเปิดหรือการแสดงผลอาจเปลี่ยนไปเมื่ออัปเดตไคลเอ็นต์' },
          { en: '**Reviewed** means every required perspective finished its files. It is not human approval.', vi: '**Reviewed** nghĩa là các tệp liên quan đã được review theo đủ các góc độ bắt buộc. Trạng thái này không có nghĩa là người phụ trách đã phê duyệt.', ko: '**Reviewed**는 필수 관점별로 해당 파일 검토를 모두 마쳤다는 뜻입니다. 사람이 승인했다는 뜻은 아닙니다.', th: '**Reviewed** หมายถึงตรวจไฟล์ที่เกี่ยวข้องครบทุกมุมมองที่กำหนดแล้ว ไม่ได้หมายความว่ามีผู้อนุมัติแล้ว' },
          { en: 'Outcome shows a recommendation only for a completed review.', vi: 'Outcome chỉ hiển thị đề xuất khi lần review đã hoàn tất.', ko: 'Outcome에는 검토가 완료된 경우에만 권장 사항이 표시됩니다.', th: 'Outcome จะแสดงคำแนะนำเมื่อตรวจทานเสร็จแล้วเท่านั้น' }
        ],
        notConfirmed: [],
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app on an existing review and read on screen: the stage rail Capture, Review, and Outcome with keys 1 to 3, Review and send, the Coverage board lanes Needs review, In progress, and Reviewed, the Review flow, Why these changes, the Change map, the Findings grouped by severity, and the area actions Review next, Explain, Investigate, and Comment.',
            vi: 'Đã mở trong ứng dụng Copilot trên một lần review có sẵn và đọc trên màn hình: thanh giai đoạn Capture, Review, Outcome với phím 1 đến 3, Review and send, các làn của Coverage board là Needs review, In progress và Reviewed, Review flow, Why these changes, Change map, các Findings nhóm theo mức độ nghiêm trọng, và các hành động theo khu vực là Review next, Explain, Investigate, Comment.',
            ko: 'Copilot 앱에서 기존 검토를 열어 다음 화면 요소를 확인했습니다. 1~3 키로 전환하는 Capture·Review·Outcome 단계 표시줄, Review and send, Coverage board의 Needs review·In progress·Reviewed 열, Review flow, Why these changes, Change map, 심각도별로 묶인 Findings, 영역별 작업인 Review next·Explain·Investigate·Comment입니다.',
            th: 'เปิดการตรวจทานที่มีอยู่ในแอป Copilot และตรวจดูบนหน้าจอ ได้แก่ แถบขั้นตอน Capture, Review และ Outcome ที่ใช้ปุ่ม 1 ถึง 3, Review and send, คอลัมน์ Needs review, In progress และ Reviewed บน Coverage board, Review flow, Why these changes, Change map, Findings ที่จัดกลุ่มตามความรุนแรง และคำสั่งสำหรับแต่ละส่วน ได้แก่ Review next, Explain, Investigate และ Comment'
          },
          notChecked: {
            en: 'The actions on a single finding (such as Dispute and Draft a comment) were not seen on screen; the panels use the names the HVE guide gives. The CLI and VS Code clients were not run.',
            vi: 'Các hành động trên từng phát hiện (như Dispute và Draft a comment) chưa được xem trên màn hình; panel dùng tên mà hướng dẫn HVE đưa ra. Client CLI và VS Code chưa được chạy.',
            ko: '개별 발견 사항에 대한 작업(예: Dispute, Draft a comment)은 화면에서 확인하지 못해 패널에 HVE 가이드의 명칭을 사용했습니다. CLI와 VS Code 클라이언트는 실행하지 않았습니다.',
            th: 'ไม่พบคำสั่งสำหรับข้อค้นพบแต่ละรายการ (เช่น Dispute และ Draft a comment) บนหน้าจอ จึงใช้ชื่อตามคู่มือ HVE ในแผงต่าง ๆ ไม่ได้ทดสอบไคลเอ็นต์ CLI และ VS Code'
          }
        }
      },

      'session-log': {
        id: 'hve-core-session-log',
        name: { en: 'Session Log', vi: 'Session Log', ko: 'Session Log', th: 'Session Log' },
        source: SL_README,
        verified: V,
        screenshots: false,
        purpose: {
          en: 'Shows how Copilot used a session as a live, readable log: prompts, responses, tool calls and their results, subagents, and context use.',
          vi: 'Nhật ký cập nhật theo thời gian thực giúp bạn theo dõi hoạt động của Copilot trong phiên: prompt, phản hồi, các lần gọi công cụ và kết quả, subagent và lượng ngữ cảnh đã dùng.',
          ko: 'Copilot이 세션에서 수행한 작업을 읽기 쉬운 실시간 로그로 보여 줍니다. 프롬프트, 응답, 도구 호출과 결과, 하위 에이전트, 컨텍스트 사용량을 확인할 수 있습니다.',
          th: 'แสดงการทำงานของ Copilot ในเซสชันเป็นบันทึกสดที่อ่านง่าย ทั้งพรอมต์ คำตอบ การเรียกเครื่องมือและผลลัพธ์ เอเจนต์ย่อย และการใช้บริบท'
        },
        opens: {
          en: 'Ask Copilot to open the Session Log canvas, or choose it from your client\'s canvas list. It opens on the current session and refreshes while it is visible.',
          vi: 'Nhờ Copilot mở canvas Session Log, hoặc chọn nó từ danh sách canvas của client. Nó mở ở phiên hiện tại và tự làm mới khi đang hiển thị.',
          ko: 'Copilot에 Session Log 캔버스를 열어 달라고 하거나 클라이언트의 캔버스 목록에서 선택하세요. 현재 세션이 열리며 화면에 표시되는 동안 계속 새로 고쳐집니다.',
          th: 'ขอให้ Copilot เปิดแคนวาส Session Log หรือเลือกจากรายการแคนวาสของไคลเอ็นต์ แคนวาสจะเปิดที่เซสชันปัจจุบันและอัปเดตขณะแสดงอยู่'
        },
        views: [
          { label: { en: 'Activity', vi: 'Activity', ko: '활동', th: 'กิจกรรม' } },
          { label: { en: 'Context', vi: 'Context', ko: '컨텍스트', th: 'บริบท' } }
        ],
        actions: [
          { en: 'Switch to any recorded session from **Sessions**.', vi: 'Chuyển sang bất kỳ phiên nào đã ghi từ **Sessions**.', ko: '**Sessions**에서 기록된 세션 중 원하는 세션으로 전환하세요.', th: 'สลับไปยังเซสชันใดก็ได้ที่บันทึกไว้จาก **Sessions**' },
          { en: 'Open a subagent\'s own log from the call that started it.', vi: 'Mở nhật ký riêng của một subagent từ lệnh gọi đã khởi động nó.', ko: '하위 에이전트를 시작한 호출에서 해당 에이전트의 로그를 여세요.', th: 'เปิดบันทึกของเอเจนต์ย่อยจากรายการเรียกที่เริ่มการทำงานของเอเจนต์นั้น' },
          { en: 'See everything the model is given in **Context**: tools, skills, agents, subagents, canvases, instructions, MCP servers, hooks, plugins, and extensions.', vi: 'Xem mọi thứ mà model được cung cấp trong **Context**: tool, skill, agent, subagent, canvas, instruction, MCP server, hook, plugin và extension.', ko: '**Context**에서 모델에 제공되는 모든 항목을 확인하세요. 도구, 스킬, 에이전트, 하위 에이전트, 캔버스, 지침, MCP 서버, 후크, 플러그인, 확장이 포함됩니다.', th: 'ดูทุกสิ่งที่โมเดลได้รับใน **Context** ได้แก่ เครื่องมือ สกิล เอเจนต์ เอเจนต์ย่อย แคนวาส คำสั่ง เซิร์ฟเวอร์ MCP ฮุก ปลั๊กอิน และส่วนขยาย' }
        ],
        neverDoes: [],
        neverDoesNote: {
          en: 'The docs have no list of things this canvas never does. They only say it reads session folders, writes no files and calls only read-only session methods.',
          vi: 'Tài liệu không liệt kê những việc canvas này tuyệt đối không làm. Tài liệu chỉ nêu rằng canvas đọc thư mục phiên, không ghi tệp và chỉ gọi các phương thức đọc dữ liệu phiên.',
          ko: '문서에는 이 캔버스가 절대 하지 않는 작업의 목록이 없습니다. 세션 폴더를 읽고, 파일을 쓰지 않으며, 읽기 전용 세션 메서드만 호출한다고만 명시되어 있습니다.',
          th: 'เอกสารไม่ได้แจกแจงสิ่งที่แคนวาสนี้จะไม่ทำ ระบุเพียงว่าแคนวาสอ่านโฟลเดอร์เซสชัน ไม่เขียนไฟล์ และเรียกเฉพาะเมธอดของเซสชันที่อ่านได้อย่างเดียว'
        },
        limits: [
          { en: 'It is a preview feature: a client update can change how it opens or looks.', vi: 'Đây là tính năng preview: bản cập nhật của client có thể thay đổi cách mở hoặc hiển thị.', ko: '미리 보기 기능이므로 클라이언트 업데이트에 따라 여는 방식이나 모양이 달라질 수 있습니다.', th: 'นี่เป็นฟีเจอร์รุ่นตัวอย่าง วิธีเปิดหรือหน้าตาอาจเปลี่ยนไปเมื่ออัปเดตไคลเอ็นต์' },
          {
            en: 'Sessions are read from `session-state` in the Copilot home folder: `~/.copilot/session-state/<session id>/` on macOS and Linux, `%USERPROFILE%\\.copilot\\session-state\\<session id>\\` on Windows. Only macOS was exercised during development.',
            vi: 'Các phiên được đọc từ `session-state` trong thư mục Copilot home: `~/.copilot/session-state/<session id>/` trên macOS và Linux, `%USERPROFILE%\\.copilot\\session-state\\<session id>\\` trên Windows. Chỉ macOS được chạy thử trong quá trình phát triển.',
            ko: '세션은 Copilot 홈 폴더의 `session-state`에서 읽습니다. 경로는 macOS와 Linux에서 `~/.copilot/session-state/<session id>/`, Windows에서 `%USERPROFILE%\\.copilot\\session-state\\<session id>\\`입니다. 개발 중에는 macOS에서만 테스트했습니다.',
            th: 'ระบบอ่านเซสชันจาก `session-state` ในโฟลเดอร์หลักของ Copilot ที่ `~/.copilot/session-state/<session id>/` บน macOS และ Linux หรือ `%USERPROFILE%\\.copilot\\session-state\\<session id>\\` บน Windows ระหว่างพัฒนาทดสอบเฉพาะบน macOS'
          },
          { en: 'The agent actions return metadata only (identifiers, titles, counts, model names), never prompt, response, or result text.', vi: 'Các hành động agent chỉ trả về siêu dữ liệu (định danh, tiêu đề, số lượng, tên model), không bao giờ trả về nội dung prompt, phản hồi hay kết quả.', ko: '에이전트 작업은 메타데이터(식별자, 제목, 개수, 모델 이름)만 반환하며 프롬프트, 응답 또는 결과의 텍스트는 반환하지 않습니다.', th: 'คำสั่งของเอเจนต์จะส่งกลับเฉพาะเมทาดาทา (ตัวระบุ ชื่อเรื่อง จำนวน ชื่อโมเดล) ไม่ส่งข้อความของพรอมต์ คำตอบ หรือผลลัพธ์' },
          { en: 'If your client lists two providers for the canvas, pass the `extensionId` it reports.', vi: 'Nếu client liệt kê hai nhà cung cấp cho canvas, hãy dùng `extensionId` mà nó báo.', ko: '클라이언트에 캔버스 공급자가 두 개 표시되면 클라이언트가 알려 주는 `extensionId`를 전달하세요.', th: 'หากไคลเอ็นต์แสดงผู้ให้บริการแคนวาสสองราย ให้ส่งค่า `extensionId` ที่ไคลเอ็นต์ระบุ' }
        ],
        notConfirmed: [],
        crossCheck: {
          verified: V,
          confirmed: {
            en: 'Opened in the Copilot app on the current session and read on screen: the Sessions, Outline, and Details tabs, Live, Follow latest, Agents and Prompts in the outline, tool calls with their arguments and output, and the Activity and Context tabs of the inspector.',
            vi: 'Đã mở trong ứng dụng Copilot trên phiên hiện tại và đọc trên màn hình: các tab Sessions, Outline và Details, Live, Follow latest, Agents và Prompts trong phần outline, các lệnh gọi tool cùng đối số và kết quả, và các tab Activity và Context của bảng kiểm tra.',
            ko: 'Copilot 앱에서 현재 세션을 열고 다음 화면 요소를 확인했습니다. Sessions·Outline·Details 탭, Live, Follow latest, 개요의 Agents와 Prompts, 인수와 출력이 표시된 도구 호출, 검사기의 Activity와 Context 탭입니다.',
            th: 'เปิดเซสชันปัจจุบันในแอป Copilot และตรวจดูบนหน้าจอ ได้แก่ แท็บ Sessions, Outline และ Details, ตัวเลือก Live และ Follow latest, ส่วน Agents และ Prompts ในเค้าโครง รายการเรียกเครื่องมือพร้อมอาร์กิวเมนต์และผลลัพธ์ และแท็บ Activity กับ Context ในแผงตรวจสอบ'
          },
          notChecked: {
            en: 'The CLI and VS Code clients were not run, and the macOS and Linux session folder was not checked.',
            vi: 'Client CLI và VS Code chưa được chạy, và thư mục phiên trên macOS và Linux chưa được kiểm tra.',
            ko: 'CLI와 VS Code 클라이언트는 실행하지 않았으며 macOS와 Linux의 세션 폴더도 확인하지 않았습니다.',
            th: 'ไม่ได้ทดสอบไคลเอ็นต์ CLI และ VS Code หรือตรวจโฟลเดอร์เซสชันบน macOS และ Linux'
          }
        }
      }
    },

    // The nine lifecycle stages (docs/hve-guide/lifecycle/README.md) and the ten pages in docs/hve-guide/roles/.
    // `stages` are the stages the role page and both index pages agree on; `plugins` are the guide's primary plugins.
    roles: {
      stages: [
        { n: 1, name: { en: 'Setup', vi: 'Thiết lập', ko: '설정', th: 'ตั้งค่า' } },
        { n: 2, name: { en: 'Discovery', vi: 'Khám phá', ko: '탐색', th: 'สำรวจ' } },
        { n: 3, name: { en: 'Product Definition', vi: 'Định nghĩa sản phẩm', ko: '제품 정의', th: 'กำหนดผลิตภัณฑ์' } },
        { n: 4, name: { en: 'Decomposition', vi: 'Phân rã công việc', ko: '작업 분해', th: 'แยกงาน' } },
        { n: 5, name: { en: 'Sprint Planning', vi: 'Lập kế hoạch sprint', ko: '스프린트 계획', th: 'วางแผนสปรินต์' } },
        { n: 6, name: { en: 'Implementation', vi: 'Thực hiện', ko: '구현', th: 'พัฒนา' } },
        { n: 7, name: { en: 'Review', vi: 'Review', ko: '검토', th: 'ตรวจทาน' } },
        { n: 8, name: { en: 'Delivery', vi: 'Chuyển giao', ko: '제공', th: 'ส่งมอบ' } },
        { n: 9, name: { en: 'Operations', vi: 'Vận hành', ko: '운영', th: 'ดำเนินงาน' } }
      ],
      list: [
        { id: 'tpm', kind: 'role', name: { en: 'Technical Program Manager (TPM)', vi: 'Technical Program Manager (TPM)', ko: '기술 프로그램 관리자(TPM)', th: 'ผู้จัดการโปรแกรมด้านเทคนิค (TPM)' }, file: 'tpm.md', stages: [2, 3, 4, 5, 8], plugins: ['hve-planning', 'hve-delivery', 'hve-base'], skills: ['requirements', 'backlog', 'design-thinking', 'ux-design', 'engagement-reporting', 'rpi'], source: 'urlRoleTpm', verified: V },
        { id: 'bpm', kind: 'role', name: { en: 'Business Program Manager (BPM)', vi: 'Business Program Manager (BPM)', ko: '비즈니스 프로그램 관리자(BPM)', th: 'ผู้จัดการโปรแกรมด้านธุรกิจ (BPM)' }, file: 'business-program-manager.md', stages: [2, 3, 4, 5], plugins: ['hve-planning', 'hve-delivery', 'hve-base'], skills: ['requirements', 'engagement-reporting', 'backlog', 'rpi', 'ux-design', 'design-thinking', 'git-workflow'], source: 'urlRoleBpm', verified: V },
        { id: 'engineer', kind: 'role', name: { en: 'Engineer', vi: 'Engineer', ko: '엔지니어', th: 'วิศวกร' }, file: 'engineer.md', stages: [2, 3, 6, 7, 8], plugins: ['hve-base', 'hve-delivery'], skills: ['rpi', 'code-review', 'git-workflow', 'hve-builder'], canvases: ['rpi-workflow', 'code-review'], source: 'urlRoleEngineer', verified: V },
        { id: 'ux-designer', kind: 'role', name: { en: 'UX Designer', vi: 'UX Designer', ko: 'UX 디자이너', th: 'นักออกแบบ UX' }, file: 'ux-designer.md', stages: [2, 3, 6, 7], plugins: ['hve-planning', 'hve-trust-and-safety', 'hve-base'], skills: ['design-thinking', 'ux-design', 'accessibility', 'rpi'], source: 'urlRoleUxDesigner', verified: V },
        { id: 'tech-lead', kind: 'role', name: { en: 'Tech Lead', vi: 'Tech Lead', ko: '기술 리드', th: 'หัวหน้าทีมเทคนิค' }, file: 'tech-lead.md', stages: [2, 3, 6, 7, 9], plugins: ['hve-base', 'hve-planning', 'hve-delivery'], skills: ['architecture', 'code-review', 'rpi', 'hve-builder', 'documentation', 'git-workflow'], canvases: ['code-review'], source: 'urlRoleTechLead', verified: V },
        { id: 'security-architect', kind: 'role', name: { en: 'Security Architect', vi: 'Security Architect', ko: '보안 아키텍트', th: 'สถาปนิกความปลอดภัย' }, file: 'security-architect.md', stages: [2, 3, 7, 9], plugins: ['hve-trust-and-safety', 'hve-planning', 'hve-base', 'hve-delivery'], skills: ['security', 'supply-chain', 'responsible-ai', 'privacy', 'requirements', 'investigation', 'code-review', 'rpi'], source: 'urlRoleSecurityArchitect', verified: V },
        { id: 'data-scientist', kind: 'role', name: { en: 'Data Scientist', vi: 'Data Scientist', ko: '데이터 과학자', th: 'นักวิทยาศาสตร์ข้อมูล' }, file: 'data-scientist.md', stages: [2, 3, 6, 7, 8], plugins: ['hve-planning', 'hve-base', 'hve-delivery'], skills: ['data-science', 'data-engineering', 'ai-evaluation', 'rpi', 'git-workflow', 'documentation'], source: 'urlRoleDataScientist', verified: V },
        { id: 'sre-operations', kind: 'role', name: { en: 'SRE / Operations', vi: 'SRE / Operations', ko: 'SRE / 운영', th: 'SRE / ฝ่ายปฏิบัติการ' }, file: 'sre-operations.md', stages: [1, 3, 6, 8, 9], plugins: ['hve-delivery', 'hve-planning', 'hve-trust-and-safety', 'hve-base'], skills: ['investigation', 'rpi', 'code-review', 'security', 'supply-chain', 'architecture', 'git-workflow'], canvases: ['code-review'], source: 'urlRoleSreOperations', verified: V },
        { id: 'new-contributor', kind: 'role', name: { en: 'New Contributor', vi: 'New Contributor', ko: '신규 기여자', th: 'ผู้ร่วมพัฒนาใหม่' }, file: 'new-contributor.md', stages: [1, 2, 6, 7], plugins: ['hve-base', 'hve-delivery'], skills: ['rpi', 'code-review', 'git-workflow'], canvases: ['rpi-workflow'], source: 'urlRoleNewContributor', verified: V },
        { id: 'utility', kind: 'reference', name: { en: 'Utility', vi: 'Utility', ko: '유틸리티', th: 'เครื่องมือเสริม' }, file: 'utility.md', stages: [], plugins: [], skills: [], source: 'urlRoleUtility', verified: V }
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
      vi: '"When is the first lab?" trả về 10:00, "Where is Lab 1?" trả về Room A. Cả hai dẫn nguồn agenda.md.',
      ko: '"When is the first lab?"에는 10:00, "Where is Lab 1?"에는 Room A라고 답합니다. 두 답변 모두 agenda.md를 인용합니다.',
      th: 'คำถาม "When is the first lab?" ได้คำตอบว่า 10:00 และ "Where is Lab 1?" ได้คำตอบว่า Room A ทั้งสองคำตอบอ้างอิง agenda.md'
    },
    {
      en: '"Do I need Azure?" says no Azure subscription is required and cites prerequisites.md.',
      vi: '"Do I need Azure?" cho biết không cần có gói đăng ký Azure và dẫn nguồn prerequisites.md.',
      ko: '"Do I need Azure?"에는 Azure 구독이 필요 없다고 답하고 prerequisites.md를 인용합니다.',
      th: 'คำถาม "Do I need Azure?" ได้คำตอบว่าไม่ต้องมีการสมัครใช้งาน Azure และอ้างอิง prerequisites.md'
    },
    {
      en: '"How do I start Lab 1?" says to open index.html in a browser and cites lab-guide.md.',
      vi: '"How do I start Lab 1?" chỉ cách mở index.html trong trình duyệt và dẫn nguồn lab-guide.md.',
      ko: '"How do I start Lab 1?"에는 브라우저에서 index.html을 열라고 답하고 lab-guide.md를 인용합니다.',
      th: 'คำถาม "How do I start Lab 1?" ได้คำตอบว่าให้เปิด index.html ในเบราว์เซอร์ และอ้างอิง lab-guide.md'
    },
    {
      en: '"I missed the session. How can I catch up?" points to the lab guide and the 14:00 recap, citing faq.md.',
      vi: '"I missed the session. How can I catch up?" hướng dẫn người học xem tài liệu thực hành và tham gia buổi ôn tập lúc 14:00, dẫn nguồn faq.md.',
      ko: '"I missed the session. How can I catch up?"에는 실습 가이드와 14:00 복습 시간을 안내하고 faq.md를 인용합니다.',
      th: 'คำถาม "I missed the session. How can I catch up?" ได้คำแนะนำให้ดูคู่มือแล็บและเข้าร่วมช่วงสรุปเวลา 14:00 โดยอ้างอิง faq.md'
    },
    {
      en: 'Empty or unsupported questions, including "Is parking free?" and "Where is Lab 2?", replace any previous answer with "Not in the workshop materials." and no citation.',
      vi: 'Nếu người dùng để trống câu hỏi hoặc hỏi ngoài phạm vi, chẳng hạn "Is parking free?" hay "Where is Lab 2?", hãy thay câu trả lời trước đó bằng "Not in the workshop materials." và không dẫn nguồn.',
      ko: '질문을 비워 두거나 "Is parking free?", "Where is Lab 2?"처럼 지원하지 않는 질문을 하면 이전 답변을 "Not in the workshop materials."로 바꾸고 출처를 표시하지 않습니다.',
      th: 'หากเว้นคำถามว่างไว้หรือถามคำถามที่ไม่รองรับ เช่น "Is parking free?" และ "Where is Lab 2?" ให้แทนที่คำตอบเดิมด้วย "Not in the workshop materials." โดยไม่แสดงแหล่งอ้างอิง'
    },
    {
      en: 'Tab reaches the labelled question field and Ask button with visible focus. Enter submits. The page follows the system light or dark theme.',
      vi: 'Nhấn Tab để lần lượt chuyển đến ô nhập câu hỏi có nhãn và nút Ask. Vị trí con trỏ bàn phím phải dễ nhận biết. Nhấn Enter để gửi câu hỏi. Trang tự chuyển giữa giao diện sáng và tối theo cài đặt hệ thống.',
      ko: 'Tab을 누르면 레이블이 있는 질문 입력란과 Ask 버튼으로 포커스가 이동하며 현재 위치가 눈에 보입니다. Enter로 제출합니다. 페이지는 시스템의 밝은 테마 또는 어두운 테마를 따릅니다.',
      th: 'กด Tab เพื่อไปยังช่องคำถามที่มีป้ายกำกับและปุ่ม Ask โดยเห็นตำแหน่งโฟกัสชัดเจน กด Enter เพื่อส่ง หน้าเว็บใช้ธีมสว่างหรือมืดตามระบบ'
    },
    {
      en: 'There are no dependencies and no network calls, and index.html opens straight from the file system.',
      vi: 'Không có thư viện phụ thuộc, không gọi mạng, và mở index.html trực tiếp từ hệ thống tệp là chạy được.',
      ko: '종속성이나 네트워크 호출이 없으며 파일 시스템에서 index.html을 바로 열 수 있습니다.',
      th: 'ไม่ต้องใช้ส่วนประกอบเพิ่มเติม ไม่มีการเรียกผ่านเครือข่าย และเปิด index.html จากระบบไฟล์ได้โดยตรง'
    }
  ];

  var roomRequirements = [
    {
      en: 'Keep Room A in agenda.md. For the same lab and field, the latest explicit announcement overrides the agenda.',
      vi: 'Giữ Room A trong agenda.md. Nếu thông báo nêu rõ thay đổi cho một mục của bài lab, hãy ưu tiên thông báo mới nhất về mục đó thay cho lịch gốc.',
      ko: 'agenda.md에는 Room A를 그대로 두세요. 같은 실습의 같은 항목은 가장 최근에 명시된 공지 내용이 일정표보다 우선합니다.',
      th: 'คง Room A ไว้ใน agenda.md สำหรับแล็บและช่องข้อมูลเดียวกัน ให้ยึดประกาศล่าสุดที่ระบุข้อมูลนั้นชัดเจนแทนกำหนดการ'
    },
    {
      en: '"Where is Lab 1?" and "Which room is Lab 1 in?" now give Room B and cite announcements.md, not agenda.md.',
      vi: '"Where is Lab 1?" và "Which room is Lab 1 in?" trả về Room B và dẫn nguồn announcements.md, không phải agenda.md.',
      ko: '이제 "Where is Lab 1?"과 "Which room is Lab 1 in?"에 Room B라고 답하고 agenda.md 대신 announcements.md를 인용합니다.',
      th: 'ตอนนี้ "Where is Lab 1?" และ "Which room is Lab 1 in?" ได้คำตอบว่า Room B และอ้างอิง announcements.md แทน agenda.md'
    },
    {
      en: '"When is the first lab?" still gives 10:00 from agenda.md. The Azure, lab guide and catch-up answers keep their original sources.',
      vi: '"When is the first lab?" vẫn trả về 10:00 từ agenda.md. Câu trả lời về Azure, hướng dẫn lab và học bù giữ đúng nguồn cũ.',
      ko: '"When is the first lab?"에는 여전히 agenda.md에 따라 10:00이라고 답합니다. Azure, 실습 가이드, 놓친 내용 보충에 대한 답변도 기존 출처를 유지합니다.',
      th: 'คำถาม "When is the first lab?" ยังคงได้คำตอบว่า 10:00 จาก agenda.md คำตอบเรื่อง Azure คู่มือแล็บ และการทบทวนเนื้อหาที่พลาดไปยังใช้แหล่งข้อมูลเดิม'
    },
    {
      en: 'After asking about Room B, parking and Lab 2 still get the unsupported answer with no citation.',
      vi: 'Sau khi hỏi về Room B, nếu hỏi tiếp về chỗ đỗ xe hoặc Lab 2, trợ lý vẫn phải báo rằng tài liệu không có thông tin và không dẫn nguồn.',
      ko: 'Room B에 관해 물은 뒤 주차나 Lab 2에 대해 질문해도 여전히 자료에 없는 내용이라는 답변이 나오며 출처는 표시되지 않습니다.',
      th: 'หลังจากถามเรื่อง Room B แล้ว หากถามต่อเรื่องที่จอดรถหรือ Lab 2 ผู้ช่วยยังต้องแจ้งว่าไม่มีข้อมูลในเอกสารเวิร์กช็อปโดยไม่แสดงแหล่งอ้างอิง'
    }
  ];

  HVE.spec = {
    assistant: {
      name: 'Contoso Workshop Assistant',
      sources: sources,
      brief: {
        en: 'Contoso trainers keep answering the same questions. Build Contoso Workshop Assistant, an English offline prototype in just index.html, styles.css and app.js. Embed these five fictional documents in app.js. Match supported questions deterministically, ignoring case and punctuation. Cite filenames and never guess. No model, backend, saved questions or external reads.\n\n' + sources,
        vi: 'Giảng viên Contoso phải trả lời nhiều câu hỏi lặp lại. Xây dựng Contoso Workshop Assistant, bản mẫu ngoại tuyến bằng tiếng Anh chỉ gồm index.html, styles.css và app.js. Nhúng năm tài liệu giả lập sau vào app.js. Dùng quy tắc cố định để nhận diện các câu hỏi được hỗ trợ, không phân biệt chữ hoa, chữ thường và bỏ qua dấu câu. Ghi rõ tên tệp nguồn, không suy đoán. Không dùng model hay backend, không lưu câu hỏi và không đọc dữ liệu bên ngoài.\n\n' + sources,
        ko: 'Contoso 강사들은 같은 질문에 반복해서 답하고 있습니다. index.html, styles.css, app.js만 사용해 영어로 작동하는 오프라인 프로토타입 Contoso Workshop Assistant를 만드세요. 가상의 문서 다섯 개를 app.js에 삽입하세요. 대소문자와 문장 부호를 무시하고 정해진 규칙에 따라 지원하는 질문을 판별하세요. 파일 이름을 출처로 제시하고 절대 추측하지 마세요. 모델이나 백엔드를 사용하거나 질문을 저장하거나 외부 데이터를 읽지 마세요.\n\n' + sources,
        th: 'ผู้สอนของ Contoso ต้องตอบคำถามเดิมซ้ำ ๆ สร้าง Contoso Workshop Assistant ต้นแบบภาษาอังกฤษที่ทำงานออฟไลน์โดยใช้เพียง index.html, styles.css และ app.js ฝังเอกสารสมมติทั้งห้าฉบับนี้ใน app.js จับคู่คำถามที่รองรับด้วยกฎตายตัวโดยไม่สนตัวพิมพ์เล็กใหญ่และเครื่องหมายวรรคตอน อ้างอิงชื่อไฟล์และห้ามเดา ห้ามใช้โมเดลหรือระบบหลังบ้าน ห้ามบันทึกคำถามหรืออ่านข้อมูลจากภายนอก\n\n' + sources
      },
      requirements: requirements,
      acceptance: { en: bullets(requirements, 'en'), vi: bullets(requirements, 'vi'), ko: bullets(requirements, 'ko'), th: bullets(requirements, 'th') },
      roomChange: {
        announcement: announcement,
        summary: {
          en: 'Update Contoso Workshop Assistant. Append this notice to the embedded announcements.md in app.js:\n' + announcement,
          vi: 'Cập nhật Contoso Workshop Assistant. Thêm thông báo này vào cuối announcements.md nhúng trong app.js:\n' + announcement,
          ko: 'Contoso Workshop Assistant를 업데이트하세요. app.js에 삽입된 announcements.md 끝에 이 공지를 추가하세요.\n' + announcement,
          th: 'อัปเดต Contoso Workshop Assistant โดยเพิ่มประกาศนี้ต่อท้าย announcements.md ที่ฝังอยู่ใน app.js:\n' + announcement
        },
        requirements: roomRequirements,
        acceptance: { en: bullets(roomRequirements, 'en'), vi: bullets(roomRequirements, 'vi'), ko: bullets(roomRequirements, 'ko'), th: bullets(roomRequirements, 'th') }
      }
    }
  };
})(typeof window !== 'undefined' ? window : this);
