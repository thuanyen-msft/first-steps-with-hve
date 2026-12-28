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
    checkRequirement: { en: 'Requirement', vi: 'Yêu cầu' },
    checkVerify: { en: 'Verify', vi: 'Kiểm tra' },
    facilitatorHeading: { en: 'Facilitator notes', vi: 'Ghi chú cho người hướng dẫn' },
    facilitatorMinutes: { en: 'Target time: {minutes} min', vi: 'Thời lượng mục tiêu: {minutes} phút' },
    facilitatorTalking: { en: 'Talking points', vi: 'Ý chính để trình bày' },
    facilitatorCheckpoints: { en: 'Checkpoint: ask the room', vi: 'Điểm kiểm tra: hỏi cả lớp' },
    facilitatorBanner: { en: 'Facilitator mode is on', vi: 'Chế độ người hướng dẫn đang bật' },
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
    footerVerified: { en: 'Content verified against HVE Core on {date} ({scope}).', vi: 'Nội dung đã đối chiếu với HVE Core ngày {date} ({scope}).' },
    footerHve: { en: 'HVE Core on GitHub', vi: 'HVE Core trên GitHub' },
    scrollTop: { en: 'Back to top', vi: 'Về đầu trang' },
    noScript: {
      en: 'This lab needs JavaScript to show the steps and save your progress.',
      vi: 'Bài lab cần JavaScript để hiển thị các bước và lưu tiến độ.'
    },
    routeOnly: { en: 'Only for: {routes}', vi: 'Chỉ dành cho: {routes}' },
    loadError: { en: 'The lab content failed to load. Reload the page.', vi: 'Không tải được nội dung bài lab. Hãy tải lại trang.' }
  };
})(typeof window !== 'undefined' ? window : this);
