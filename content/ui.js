/* UI chrome strings. Every value is { en, vi }. No DOM access at load. */
(function (root) {
  'use strict';
  var HVE = (root.HVE = root.HVE || {});
  HVE.modules = HVE.modules || [];

  HVE.ui = {
    siteName: { en: 'First Steps with HVE', vi: 'Những bước đầu với HVE' },
    tagline: {
      en: 'Go from zero to hero with Hypervelocity Engineering and GitHub Copilot, one checked step at a time.',
      vi: 'Đi từ con số 0 đến thành thạo Hypervelocity Engineering với GitHub Copilot, từng bước có đánh dấu hoàn thành.'
    },
    pageTitle: { en: 'First Steps with HVE — hands-on workshop lab', vi: 'Những bước đầu với HVE — bài lab thực hành workshop' },
    pageDescription: {
      en: 'A bilingual, step-by-step lab that takes you from nothing installed to the full RPI workflow with the HVE Core plugins for GitHub Copilot.',
      vi: 'Bài lab song ngữ, từng bước, đưa bạn từ máy trống đến quy trình RPI đầy đủ với plugin HVE Core cho GitHub Copilot.'
    },
    skipToContent: { en: 'Skip to content', vi: 'Bỏ qua đến nội dung' },
    heroEyebrow: { en: 'Hands-on workshop lab', vi: 'Bài lab thực hành workshop' },
    heroTitle: { en: 'Learn HVE by doing.', vi: 'Học HVE bằng cách làm.' },
    heroLead: {
      en: 'Install the HVE Core plugins, run the RPI loop (Plan, Implement, Review, Follow-up) on a small app, then try the specialist skills. Every step has a check mark, and your progress is saved in this browser.',
      vi: 'Cài plugin HVE Core, chạy vòng lặp RPI (Plan, Implement, Review, Follow-up) trên một ứng dụng nhỏ, rồi thử các skill chuyên biệt. Mỗi bước đều có dấu tích và tiến độ được lưu ngay trong trình duyệt này.'
    },
    startLab: { en: 'Start the lab', vi: 'Bắt đầu bài lab' },
    continueLab: { en: 'Continue where I left off', vi: 'Tiếp tục từ chỗ đang dừng' },
    chooseRoute: { en: 'Choose how you will work', vi: 'Chọn cách bạn sẽ làm việc' },
    chooseRouteHelp: {
      en: 'Pick one route. Progress is tracked separately for each route.',
      vi: 'Chọn một lộ trình. Tiến độ được theo dõi riêng cho từng lộ trình.'
    },
    language: { en: 'Language', vi: 'Ngôn ngữ' },
    route: { en: 'Route', vi: 'Route' },
    theme: { en: 'Theme', vi: 'Chủ đề màu' },
    themeSystem: { en: 'System', vi: 'Theo hệ thống' },
    themeLight: { en: 'Light', vi: 'Sáng' },
    themeDark: { en: 'Dark', vi: 'Tối' },
    appearance: { en: 'Appearance', vi: 'Hiển thị' },
    appearanceHelp: { en: 'Saved in this browser only.', vi: 'Chỉ lưu trong trình duyệt này.' },
    contrast: { en: 'Contrast', vi: 'Độ tương phản' },
    contrastStandard: { en: 'Standard', vi: 'Tiêu chuẩn' },
    contrastHigh: { en: 'High', vi: 'Cao' },
    accent: { en: 'Accent color', vi: 'Màu nhấn' },
    accentIndigo: { en: 'Indigo', vi: 'Chàm' },
    accentTeal: { en: 'Teal', vi: 'Xanh mòng két' },
    accentViolet: { en: 'Violet', vi: 'Tím' },
    accentCoral: { en: 'Coral', vi: 'San hô' },
    accentGraphite: { en: 'Graphite', vi: 'Than chì' },
    depth: { en: 'Depth', vi: 'Độ nổi' },
    depthFlat: { en: 'Flat', vi: 'Phẳng' },
    depthSoft: { en: 'Soft', vi: 'Nhẹ' },
    depthRaised: { en: 'Raised', vi: 'Nổi' },
    whyToggle: { en: 'Why?', vi: 'Vì sao?' },
    menu: { en: 'Menu', vi: 'Menu' },
    closeMenu: { en: 'Close menu', vi: 'Đóng menu' },
    navLabel: { en: 'Lab navigation', vi: 'Điều hướng bài lab' },
    navToggle: { en: 'Steps in {title}', vi: 'Các bước của {title}' },
    navSkippedHint: { en: '{n} skipped', vi: 'bỏ qua {n}' },
    navSettings: { en: 'Language and route', vi: 'Ngôn ngữ và route' },
    goFirstStep: { en: 'Go to the first step', vi: 'Về bước đầu tiên' },
    navStart: { en: 'Start', vi: 'Bắt đầu' },
    navCore: { en: 'Core path', vi: 'Lộ trình cốt lõi' },
    navHero: { en: 'Hero path', vi: 'Lộ trình nâng cao' },
    optionalBadge: { en: 'Optional', vi: 'Tùy chọn' },
    skippedBadge: { en: 'Skipped', vi: 'Đã bỏ qua' },
    doneBadge: { en: 'Done', vi: 'Hoàn thành' },
    progressLabel: { en: 'Progress', vi: 'Tiến độ' },
    progressText: {
      en: '{done} of {total} required steps done, {skipped} skipped',
      vi: 'Đã xong {done}/{total} bước bắt buộc, bỏ qua {skipped}'
    },
    progressCore: { en: 'Core path', vi: 'Lộ trình cốt lõi' },
    progressHero: { en: 'Hero path', vi: 'Lộ trình nâng cao' },
    stepLabel: { en: 'Step', vi: 'Bước' },
    moduleLabel: { en: 'Module', vi: 'Module' },
    why: { en: 'Why this step', vi: 'Vì sao cần bước này' },
    requirements: { en: 'Before you start', vi: 'Trước khi bắt đầu' },
    instructions: { en: 'Do this', vi: 'Thực hiện' },
    expected: { en: 'What you should see', vi: 'Bạn sẽ thấy' },
    verify: { en: 'Check it worked', vi: 'Kiểm tra kết quả' },
    markStepDone: { en: 'Mark step complete', vi: 'Đánh dấu hoàn thành bước' },
    markStepUndone: { en: 'Mark step incomplete', vi: 'Bỏ đánh dấu hoàn thành' },
    skipStep: { en: 'Skip this step', vi: 'Bỏ qua bước này' },
    unskipStep: { en: 'Undo skip', vi: 'Hủy bỏ qua' },
    previousStep: { en: 'Previous step', vi: 'Bước trước' },
    nextStep: { en: 'Next step', vi: 'Bước tiếp' },
    copy: { en: 'Copy', vi: 'Sao chép' },
    copied: { en: 'Copied', vi: 'Đã sao chép' },
    copyFailed: { en: 'Copy failed. The text is selected: press Ctrl+C or Cmd+C.', vi: 'Không sao chép được. Văn bản đã được chọn: nhấn Ctrl+C hoặc Cmd+C.' },
    kindCode: { en: 'code', vi: 'mã' },
    promptLanguage: { en: 'Prompt language', vi: 'Ngôn ngữ prompt' },
    osLabel: { en: 'Operating system', vi: 'Hệ điều hành' },
    promptTabEn: { en: 'English', vi: 'English' },
    promptTabVi: { en: 'Tiếng Việt', vi: 'Tiếng Việt' },
    osWindows: { en: 'Windows', vi: 'Windows' },
    osMac: { en: 'macOS', vi: 'macOS' },
    osLinux: { en: 'Linux', vi: 'Linux' },
    calloutTip: { en: 'Tip', vi: 'Mẹo' },
    calloutNote: { en: 'Note', vi: 'Lưu ý' },
    calloutWarning: { en: 'Warning', vi: 'Cảnh báo' },
    calloutWhy: { en: 'Why', vi: 'Vì sao' },
    tableLabel: { en: 'Table', vi: 'Bảng' },
    canvasTitle: { en: '{name} canvas', vi: 'Canvas {name}' },
    canvasView: { en: 'View', vi: 'Màn hình' },
    canvasRole: { en: 'Its role in this step:', vi: 'Vai trò ở bước này:' },
    canvasLegend: { en: 'What each number marks', vi: 'Mỗi con số chỉ vào đâu' },
    canvasDoIt: { en: 'What you do', vi: 'Bạn làm gì' },
    canvasFallback: { en: 'No canvas?', vi: 'Không có canvas?' },
    canvasIllustrative: { en: 'Illustrative drawing, not a screenshot.', vi: 'Hình minh họa, không phải ảnh chụp màn hình.' },
    canvasLinkShots: { en: 'Official screenshots and details', vi: 'Ảnh chụp chính thức và chi tiết' },
    canvasLinkDocs: { en: 'Details in the HVE docs', vi: 'Chi tiết trong tài liệu HVE' },
    canvasSource: { en: 'Source', vi: 'Nguồn' },
    verifyDocumented: { en: 'Documented', vi: 'Có trong tài liệu' },
    verifyAlpha: { en: 'Alpha', vi: 'Alpha' },
    verifiedOn: { en: 'checked {date}', vi: 'đã kiểm tra {date}' },
    checkRequirement: { en: 'Requirement', vi: 'Yêu cầu' },
    checkVerify: { en: 'Verify', vi: 'Kiểm tra' },
    facilitatorHeading: { en: 'Facilitator notes', vi: 'Ghi chú cho người hướng dẫn' },
    facilitatorMinutes: { en: 'Target time: {minutes} min', vi: 'Thời lượng mục tiêu: {minutes} phút' },
    facilitatorTalking: { en: 'Talking points', vi: 'Ý chính để trình bày' },
    facilitatorCheckpoints: { en: 'Checkpoint: ask the room', vi: 'Điểm kiểm tra: hỏi cả lớp' },
    facilitatorBanner: { en: 'Facilitator mode is on', vi: 'Chế độ người hướng dẫn đang bật' },
    printModule: { en: 'Print this module', vi: 'In module này' },
    printAll: { en: 'Print the whole lab', vi: 'In toàn bộ bài lab' },
    printAgenda: { en: 'Print the agenda', vi: 'In chương trình' },
    agendaTitle: { en: 'Workshop agenda', vi: 'Chương trình workshop' },
    agendaOpen: { en: 'Open the agenda', vi: 'Mở chương trình' },
    agendaIntro: {
      en: 'Times are the target times in each module\'s facilitator notes, so they are guides, not limits.',
      vi: 'Thời lượng là thời lượng mục tiêu trong ghi chú người hướng dẫn của từng module, nên chỉ là gợi ý, không phải giới hạn.'
    },
    agendaPreflight: { en: 'Pre-flight, ideally the day before', vi: 'Chuẩn bị trước, tốt nhất từ hôm trước' },
    agendaSchedule: { en: 'Schedule', vi: 'Lịch trình' },
    agendaMin: { en: '{n} min', vi: '{n} phút' },
    agendaTotal: { en: '{name}, M{from} to M{to}: {minutes} min', vi: '{name}, M{from} đến M{to}: {minutes} phút' },
    agendaBlocked: { en: 'If a learner is blocked', vi: 'Khi học viên bị kẹt' },
    agendaBlocked1: {
      en: 'Switch the route in the header. Progress is saved per route, so the learner starts a fresh checklist there.',
      vi: 'Đổi route ở đầu trang. Tiến độ được lưu riêng cho từng route, nên học viên bắt đầu một danh sách mới ở đó.'
    },
    agendaBlocked2: {
      en: 'Use "Skip this step" where it makes sense, and open Help, Stuck?, for the common problems.',
      vi: 'Dùng "Bỏ qua bước này" khi hợp lý, và mở Trợ giúp, Bị kẹt?, cho các sự cố thường gặp.'
    },
    agendaBlocked3: {
      en: 'Canvases are optional. If one does not open, read the same file in chat or in the editor.',
      vi: 'Canvas là tùy chọn. Nếu canvas không mở, hãy đọc cùng tệp đó trong chat hoặc trong trình soạn thảo.'
    },
    completeTitle: { en: 'You finished the lab', vi: 'Bạn đã hoàn thành bài lab' },
    completeLead: {
      en: 'You went from nothing installed to running the full HVE workflow. Keep practicing on a real project.',
      vi: 'Bạn đã đi từ máy trống đến chạy được quy trình HVE đầy đủ. Hãy tiếp tục luyện tập trên một dự án thật.'
    },
    completeSkipped: { en: 'Steps you skipped', vi: 'Các bước bạn đã bỏ qua' },
    completeNext: { en: 'Where to go next', vi: 'Nên đi tiếp ở đâu' },
    completeGuides: { en: 'HVE guides', vi: 'Hướng dẫn HVE' },
    resetRoute: { en: 'Reset this route', vi: 'Đặt lại route này' },
    cancel: { en: 'Cancel', vi: 'Hủy' },
    resetConfirm: {
      en: 'Reset all check marks and skips for this route? This cannot be undone.',
      vi: 'Đặt lại mọi dấu tích và mục bỏ qua của route này? Không thể hoàn tác.'
    },
    resetDone: { en: 'Progress for this route was reset.', vi: 'Đã đặt lại tiến độ của route này.' },
    storageBlocked: {
      en: 'Your browser blocks storage, so progress is kept only until you close this tab.',
      vi: 'Trình duyệt chặn lưu trữ, nên tiến độ chỉ được giữ đến khi bạn đóng thẻ này.'
    },
    routeApp: { en: 'GitHub Copilot App', vi: 'GitHub Copilot App' },
    routeCli: { en: 'Copilot CLI', vi: 'Copilot CLI' },
    routeVscode: { en: 'VS Code', vi: 'VS Code' },
    routeAppShort: { en: 'App', vi: 'App' },
    routeCliShort: { en: 'CLI', vi: 'CLI' },
    routeVscodeShort: { en: 'VS Code', vi: 'VS Code' },
    routeAppTag: { en: 'A desktop app for agentic sessions', vi: 'Ứng dụng desktop cho các phiên agent' },
    routeCliTag: { en: 'Work from any terminal', vi: 'Làm việc từ bất kỳ terminal nào' },
    routeVscodeTag: { en: 'Work inside your editor', vi: 'Làm việc ngay trong trình soạn thảo' },
    routeCount: { en: '{done}/{total} done', vi: 'Xong {done}/{total}' },
    footerAttribution: {
      en: 'Community workshop material for HVE Core. Not an official Microsoft or GitHub product. Format inspired by the First Steps with GitHub Copilot lab; content is original. HVE Core is MIT licensed.',
      vi: 'Tài liệu workshop do cộng đồng biên soạn cho HVE Core. Không phải sản phẩm chính thức của Microsoft hay GitHub. Định dạng lấy cảm hứng từ bài lab First Steps with GitHub Copilot; nội dung là bản gốc. HVE Core dùng giấy phép MIT.'
    },
    footerVerified: { en: 'Content verified against HVE Core on {date}.', vi: 'Nội dung đã đối chiếu với HVE Core ngày {date}.' },
    footerHve: { en: 'HVE Core on GitHub', vi: 'HVE Core trên GitHub' },
    scrollTop: { en: 'Back to top', vi: 'Về đầu trang' },
    noScript: {
      en: 'This lab needs JavaScript to show the steps and save your progress.',
      vi: 'Bài lab cần JavaScript để hiển thị các bước và lưu tiến độ.'
    },
    routeOnly: { en: 'Only for: {routes}', vi: 'Chỉ dành cho: {routes}' },
    loadError: { en: 'The lab content failed to load. Reload the page.', vi: 'Không tải được nội dung bài lab. Hãy tải lại trang.' },

    /* Module overview card */
    overviewLabel: { en: 'About this module', vi: 'Về module này' },
    overviewGoal: { en: 'Goal', vi: 'Mục tiêu' },
    overviewProduces: { en: 'You will produce', vi: 'Bạn sẽ tạo ra' },
    overviewNeeds: { en: 'You need first', vi: 'Bạn cần có trước' },
    overviewDone: { en: 'You are done when', vi: 'Bạn xong khi' },

    /* Roadmap on the home page */
    roadmapTitle: { en: 'Your path from zero to hero', vi: 'Lộ trình từ zero đến hero' },
    roadmapHelp: {
      en: 'Start, then the core path, then the optional hero path. Each stop opens its module.',
      vi: 'Bắt đầu, rồi lộ trình cốt lõi, rồi lộ trình nâng cao tùy chọn. Mỗi điểm dừng mở module tương ứng.'
    },
    roadmapNext: { en: 'Next', vi: 'Tiếp theo' },
    roadmapDoneAll: { en: 'All done', vi: 'Đã xong hết' },
    roadmapOptionalSteps: { en: '{n} optional steps', vi: '{n} bước tùy chọn' },
    roadmapSteps: { en: '{done}/{total} steps', vi: '{done}/{total} bước' },

    /* Help dialog */
    helpButton: { en: 'Help', vi: 'Trợ giúp' },
    helpButtonLabel: { en: 'Help: prompts, stuck, shortcuts (?)', vi: 'Trợ giúp: prompt, bị kẹt, phím tắt (?)' },
    helpTitle: { en: 'Help', vi: 'Trợ giúp' },
    helpTabsLabel: { en: 'Help sections', vi: 'Các phần trợ giúp' },
    helpTabPrompts: { en: 'Prompt cheat sheet', vi: 'Bảng prompt' },
    helpTabStuck: { en: 'Stuck?', vi: 'Bị kẹt?' },
    helpTabKeys: { en: 'Shortcuts', vi: 'Phím tắt' },
    helpPromptsIntro: {
      en: 'Every prompt and command in the steps for {route}, grouped by module. Copy one, or open its step.',
      vi: 'Mọi prompt và lệnh trong các bước của route {route}, nhóm theo module. Hãy sao chép, hoặc mở bước chứa nó.'
    },
    helpPromptsEmpty: { en: 'No prompts or commands on this route.', vi: 'Route này không có prompt hay lệnh nào.' },
    helpOpenStep: { en: 'Open step', vi: 'Mở bước' },
    helpKindPrompt: { en: 'Prompt', vi: 'Prompt' },
    helpKindCommand: { en: 'Command', vi: 'Lệnh' },
    helpStuckIntro: {
      en: 'Find your problem, read the short answer, then open the step that covers it.',
      vi: 'Tìm vấn đề của bạn, đọc câu trả lời ngắn, rồi mở bước nói về vấn đề đó.'
    },
    helpKeysIntro: {
      en: 'Shortcuts work on every page. They do not fire while you type in a field.',
      vi: 'Phím tắt dùng được ở mọi trang. Chúng không kích hoạt khi bạn đang gõ trong một ô nhập.'
    },
    helpKeysColumn: { en: 'Keys', vi: 'Phím' },
    helpActionColumn: { en: 'What it does', vi: 'Tác dụng' },
    close: { en: 'Close', vi: 'Đóng' },

    /* Jump palette */
    jumpButton: { en: 'Jump to', vi: 'Đi tới' },
    jumpButtonLabel: { en: 'Jump to a module or step (Ctrl or Cmd + K)', vi: 'Đi tới module hoặc bước (Ctrl hoặc Cmd + K)' },
    jumpTitle: { en: 'Jump to a module or step', vi: 'Đi tới module hoặc bước' },
    jumpInputLabel: { en: 'Search modules and steps', vi: 'Tìm module và bước' },
    jumpPlaceholder: { en: 'Type a word, for example install', vi: 'Gõ một từ, ví dụ cài đặt' },
    jumpListLabel: { en: 'Results', vi: 'Kết quả' },
    jumpResults: { en: '{n} results', vi: '{n} kết quả' },
    jumpNone: { en: 'No match. Try a shorter word.', vi: 'Không có kết quả. Hãy thử từ ngắn hơn.' },
    jumpAllModules: { en: 'All modules. Type to search the steps.', vi: 'Tất cả module. Gõ để tìm trong các bước.' },
    jumpHint: { en: 'Up and Down to move, Enter to open, Esc to close', vi: 'Lên và Xuống để di chuyển, Enter để mở, Esc để đóng' },
    jumpModuleKind: { en: 'Module', vi: 'Module' },
    jumpStepKind: { en: 'Step', vi: 'Bước' },
    jumpIn: { en: 'in {title}', vi: 'trong {title}' },

    /* Role cards */
    roleSectionRole: { en: 'Role', vi: 'Vai trò' },
    roleSectionView: { en: 'View of the role', vi: 'Góc nhìn của vai trò' },
    roleSectionResp: { en: 'Responsibilities', vi: 'Trách nhiệm' },
    roleRespCaption: {
      en: 'Worded by this lab from the HVE role guide. The guide has no responsibilities list.',
      vi: 'Do bài lab này diễn đạt lại từ hướng dẫn vai trò của HVE. Hướng dẫn gốc không có danh sách trách nhiệm.'
    },
    roleAccountable: {
      en: 'HVE skills assist. You read the output, decide, and approve.',
      vi: 'Các skill HVE chỉ hỗ trợ. Bạn đọc kết quả, quyết định và phê duyệt.'
    },
    roleStages: { en: 'Where this role works', vi: 'Nơi vai trò này làm việc' },
    roleStageLine: { en: 'Stage {n}: {name}', vi: 'Giai đoạn {n}: {name}' },
    roleSkills: { en: 'Skills', vi: 'Skill' },
    rolePlugins: { en: 'Plugins named in the guide', vi: 'Plugin được nêu trong hướng dẫn' },
    roleCanvases: { en: 'Canvases the guide names', vi: 'Canvas mà hướng dẫn nêu' },
    roleHandoffs: { en: 'Hand-offs', vi: 'Bàn giao' },
    roleHandoffWith: { en: 'With {role}', vi: 'Với {role}' },
    rolePractice: { en: 'Practice in this lab', vi: 'Thực hành trong bài lab này' },
    roleNoPractice: { en: 'This lab has no hands-on step for this card yet.', vi: 'Bài lab này chưa có bước thực hành riêng cho thẻ này.' },
    roleSource: { en: 'Role guide in the HVE docs', vi: 'Hướng dẫn vai trò trong tài liệu HVE' },
    roleReference: { en: 'Reference, not a role', vi: 'Tham khảo, không phải vai trò' },

    /* Footer label counts */
    footerLabels: {
      en: 'On this route: {documented} steps documented, {alpha} steps alpha (not yet confirmed in the docs or on a real client). The client screens were not run end to end.',
      vi: 'Ở route này: {documented} bước có trong tài liệu, {alpha} bước alpha (chưa được xác nhận trong tài liệu hay trên client thật). Các màn hình của client chưa được chạy thử từ đầu đến cuối.'
    }
  };
})(typeof window !== 'undefined' ? window : this);
