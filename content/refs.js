/*
 * Shared references: every HVE command, URL, skill name, and version note lives here once.
 * Values are literal (never localized). Each entry carries a source and a verification date.
 * Shape:
 *   meta   { verified, hve, scope: { en, vi } }
 *   prefix { app, cli, vscode }                    skill invocation templates; {skill} is replaced
 *   skills { name: { source, verified } }          names usable in {{skill:name}}
 *   items  { key: { value | byRoute | byOs, source, verified } }   usable in {{ref:key}} and command blocks
 * HVE.spec holds the one mini-app ("HVE Quiz") specification that M4 to M8 reuse; its text is localized.
 * Modules read URLs from HVE.refs.items[key].value when they build links.
 * No DOM access at load.
 */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});

  var V = '2026-12-28';
  var DOCS = 'https://github.com/microsoft/hve-core/blob/main/docs/';
  var INSTALL = DOCS + 'getting-started/install.md';
  var README = 'https://github.com/microsoft/hve-core#readme';
  var CLI_DOCS = 'https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli';
  var FIRST_WORKFLOW = DOCS + 'getting-started/first-workflow.md';
  var RPI_README = DOCS + 'rpi/README.md';

  function url(value, source) { return { value: value, source: source || value, verified: V }; }
  function cmd(value, source) { return { value: value, source: source, verified: V }; }

  HVE.refs = {
    meta: {
      verified: V,
      hve: 'microsoft/hve-core main (flat plugin catalog)',
      scope: {
        en: 'checked against the HVE Core documentation; the client screens were not run end to end',
        vi: 'đối chiếu với tài liệu HVE Core; các màn hình của client chưa được chạy thử từ đầu đến cuối'
      }
    },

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
      'responsible-ai': { source: README, verified: V }
    },

    items: {
      /* Links ---------------------------------------------------------------- */
      urlHve: url('https://github.com/microsoft/hve-core'),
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
      urlCanvas: url(DOCS + 'rpi/rpi-workflow-canvas.md'),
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
      urlAppDownload: url('https://gh.io/app', 'https://github.com/jamesmontemagno/first-steps-with-github-copilot'),
      urlCliInstallDocs: url(CLI_DOCS),
      urlVscodeHarness: url('https://code.visualstudio.com/docs/agents/run/agent-harnesses', INSTALL),
      urlVscodeCanvases: url('https://code.visualstudio.com/docs/agents/run/canvases', DOCS + 'rpi/rpi-workflow-canvas.md'),
      urlAppCanvases: url('https://docs.github.com/copilot/how-tos/github-copilot-app/working-with-canvas-extensions', DOCS + 'rpi/rpi-workflow-canvas.md'),
      urlGitDownload: url('https://git-scm.com/downloads'),
      urlVscodeDownload: url('https://code.visualstudio.com/download'),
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
      gitCommitFirst: cmd('git commit -m "feat: add HVE Quiz"', 'https://git-scm.com/docs/git-commit'),
      gitLog: cmd('git log --oneline', 'https://git-scm.com/docs/git-log'),
      gitCheckIgnore: cmd('git check-ignore -v .copilot-tracking/', 'https://git-scm.com/docs/git-check-ignore'),
      mkdirQuiz: cmd('mkdir hve-quiz\ncd hve-quiz', 'https://github.com/jamesmontemagno/first-steps-with-github-copilot'),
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
    }
  };

  /* The one mini-app every module builds. Text is localized; modules reuse it so the app never drifts. */
  function bullets(list, lang) {
    return list.map(function (item) { return '- ' + item[lang]; }).join('\n');
  }

  var quizRequirements = [
    {
      en: 'A "Question n of 10" indicator is always visible.',
      vi: 'Luôn hiển thị chỉ báo "Câu n trên 10" (Question n of 10).'
    },
    {
      en: 'There are 10 multiple-choice questions about HVE and the RPI workflow; each has four options and exactly one correct answer.',
      vi: 'Có 10 câu trắc nghiệm về HVE và quy trình RPI; mỗi câu có bốn lựa chọn và đúng một đáp án.'
    },
    {
      en: 'Answers work with the keyboard (Tab, Enter or Space), with a visible focus outline.',
      vi: 'Có thể trả lời bằng bàn phím (Tab, Enter hoặc Space), có viền focus nhìn thấy rõ.'
    },
    {
      en: 'After each answer the app shows whether it was right plus a one-line explanation.',
      vi: 'Sau mỗi câu trả lời, ứng dụng cho biết đúng hay sai kèm lời giải thích một dòng.'
    },
    {
      en: 'A results screen shows the score and a "Restart" button that starts over.',
      vi: 'Màn hình kết quả hiển thị điểm số và nút "Restart" để làm lại từ đầu.'
    },
    {
      en: 'The theme follows the system light or dark setting.',
      vi: 'Giao diện sáng hoặc tối theo cài đặt của hệ thống.'
    },
    {
      en: 'There are no dependencies and no network calls, and index.html opens straight from the file system.',
      vi: 'Không có thư viện phụ thuộc, không gọi mạng, và mở index.html trực tiếp từ hệ thống tệp là chạy được.'
    }
  ];

  var bestScoreRequirements = [
    {
      en: 'The best score is saved in localStorage and shown on the start screen and the results screen.',
      vi: 'Điểm cao nhất được lưu trong localStorage và hiển thị ở màn hình bắt đầu và màn hình kết quả.'
    },
    {
      en: 'It still shows after a page reload.',
      vi: 'Điểm vẫn hiển thị sau khi tải lại trang.'
    },
    {
      en: 'If storage is blocked, the app keeps working without an error.',
      vi: 'Nếu bộ nhớ lưu trữ bị chặn, ứng dụng vẫn chạy bình thường và không báo lỗi.'
    },
    {
      en: 'A "Reset best score" button clears it.',
      vi: 'Nút "Reset best score" xóa điểm cao nhất.'
    }
  ];

  HVE.spec = {
    quiz: {
      name: 'HVE Quiz',
      folder: 'hve-quiz',
      files: 'index.html, styles.css, app.js',
      brief: {
        en: 'Build "HVE Quiz": a small single-page quiz app made of index.html, styles.css, and app.js. It asks 10 multiple-choice questions about HVE and the RPI workflow, gives feedback after each answer, and ends with a score screen.',
        vi: 'Xây dựng "HVE Quiz": một ứng dụng quiz một trang nhỏ gồm index.html, styles.css và app.js. Ứng dụng hỏi 10 câu trắc nghiệm về HVE và quy trình RPI, phản hồi sau mỗi câu trả lời và kết thúc bằng màn hình điểm số.'
      },
      requirements: quizRequirements,
      acceptance: { en: bullets(quizRequirements, 'en'), vi: bullets(quizRequirements, 'vi') },
      bestScore: {
        name: 'Best score',
        summary: {
          en: 'Add a "Best score" feature to HVE Quiz.',
          vi: 'Thêm tính năng "Best score" (điểm cao nhất) vào HVE Quiz.'
        },
        requirements: bestScoreRequirements,
        acceptance: { en: bullets(bestScoreRequirements, 'en'), vi: bullets(bestScoreRequirements, 'vi') }
      }
    }
  };
})(typeof window !== 'undefined' ? window : this);
