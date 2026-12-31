# HVE Workshops

**English** · [Tiếng Việt](#tiếng-việt)

Learn Hypervelocity Engineering (HVE) with GitHub Copilot through two assignments at **Contoso**, a fictional technology partner that trains developers and builds enterprise AI solutions. First Steps is the default; links to the partner workshop are hidden until its pilot is complete. Both are available in English and Vietnamese. First Steps also offers Korean (한국어) and Thai (ไทย).

| Workshop | Who and where | What you produce |
|---|---|---|
| **First Steps with HVE** (default) | Individual practice with the [HVE Core](https://github.com/microsoft/hve-core) plugin in Copilot App, Copilot CLI or VS Code | A working **Contoso Workshop Assistant** prototype that answers from five fictional documents, cites the source and declines unsupported questions |
| **HVE Innovation Partner Workshop** (`?workshop=partner`) | Teams of 4–6 with the [HVE Core - All](https://marketplace.visualstudio.com/items?itemName=ise-hve-essentials.hve-core-all) extension in VS Code locally or in GitHub Codespaces | A design for **Contoso Relationship Manager Intelligence**, a traceable backlog and an implementation and commercialization plan |

In **First Steps**, M0–M7 cover setup, RPI, planning, implementation and review. Compare Copilot's answers with the source pack, then build an offline, rule-based app in `contoso-assistant` without calling a model. In M8–M10, handle a 09:45 room change without rewriting the original agenda, use specialist skills and prepare for team use. Those modules count toward the full checklist. M11–M12 are optional canvas and role guides.

To pilot the **partner workshop** locally, append `?workshop=partner` to the local preview URL. To avoid duplicate skills, use a VS Code environment without the First Steps plugin. Select **RPI Agent** in the Chat agent picker. In six modules, turn synthetic records for Northwind Traders into a bank manager's meeting brief, review the evidence and access rules, then plan a Microsoft Marketplace offer and a companion Microsoft 365 Copilot agent. The exercise stops at human review. It does not deploy resources, publish an offer or require production customer data.

**Help** (`?`) collects the current workshop's prompts, troubleshooting and shortcuts. **Jump to** (`Ctrl+K` or `Cmd+K`) searches its modules and steps. **Evidence** notes show what each step was checked against, with a source link. **Alpha** labels flag preview behavior or gaps in the evidence. Most pictures are illustrations. The screenshots in M6, M8, M9 and M11 are screenshots from a First Steps practice run in the Copilot app on Windows on 2026-12-29 and 2026-12-30. The CLI and VS Code clients and the partner workshop have not been run end to end.

> This is community workshop material. It is not an official Microsoft or GitHub product.

## Run it locally

Open `index.html` directly or serve the folder. The static site needs no build or runtime dependencies. Only the helper scripts require Node. Copilot exercises and linked resources require separate access.

```bash
node scripts/serve.mjs          # http://127.0.0.1:8080/ and http://127.0.0.1:8080/first-steps-with-hve/ (reloads the page when you save a file)
node scripts/serve.mjs 9000     # another port
node scripts/validate-content.mjs
node scripts/self-test-validator.mjs
node --test scripts/test-progress.mjs
node scripts/check-contrast.mjs
```

The second address behaves like a GitHub Pages project site, so you can test relative URLs. The server refuses to serve hidden files and folders, such as `.git` and `.copilot-tracking`.

URL options:

| Option | Effect |
|--------|--------|
| `?workshop=partner` | Open the team workshop directly. Omit `workshop` for First Steps. |
| `?lang=en`, `?lang=vi`, `?lang=ko`, `?lang=th` | Choose a supported language (otherwise the saved choice, then the browser language) |
| `?route=app`, `?route=cli`, `?route=vscode` | Choose the First Steps client. Ignored in the partner workshop. |
| `?facilitator=1` | Show target times, talking points, and "ask the room" checkpoints for each module, the pre-flight list in M0, and a link to the workshop agenda (`#agenda`) |

Open `?facilitator=1#agenda` for First Steps (270 minutes including both guides), or `?workshop=partner&facilitator=1#agenda` for the partner workshop (270 minutes). Multiple teams replace the 90-minute M2 exercise with a 120-minute block for 300 minutes total. Print a module, the agenda or the selected workshop. Facilitator mode is a display option, not access control.

## Project structure

```text
index.html                 page shell, Content Security Policy, fixed script order
styles.css                 theme, layout, and print rules (uses the Cue tokens; no literal colors)
assets/cue-tokens.css      design tokens from Cue modern (generated: do not edit; see THIRD-PARTY.md)
assets/favicon.svg         site icon
assets/shots/*.jpg         real screenshots from the practice run (see Screenshots below)
src/store.js               saved state: language, route, appearance, checks, skips
src/render.js              turns content data into DOM (no innerHTML)
src/app.js                 header, hero, navigation, progress, completion, facilitator mode, printing
src/aids.js                roadmap, Help dialog, and jump palette
src/art.js                 theme-aware SVG scenes for "what you should see" and the canvas panels
content/ui.js              language names, workshop availability and shared interface strings
content/help.js            First Steps troubleshooting and shared shortcuts
content/refs.js            sourced commands, URLs, canvases and roles; Workshop Assistant sources and acceptance criteria
content/legends.js         shared canvas legends and optional RPI sample tour
content/m00-start.js ...   First Steps modules: m00-start to m12-roles
content/partner.js         partner modules, fictional account records, UI overrides and troubleshooting
scripts/validate-content.mjs   content checks (run before every release)
scripts/self-test-validator.mjs   breaks one rule at a time to prove the validator catches it
scripts/test-progress.mjs  workshop progress, reset, migration and storage tests
scripts/check-contrast.mjs     WCAG contrast of the tokens in every theme, contrast mode, and accent
scripts/serve.mjs          tiny local static server
.github/workflows/deploy-pages.yml   validates, then publishes to GitHub Pages
.nojekyll                  tells GitHub Pages to serve the files as they are
LICENSE                    MIT license
THIRD-PARTY.md             credits and licenses of the material this site builds on
.gitignore, .gitattributes, .editorconfig   repository hygiene (.copilot-tracking/ is ignored)
```

`HVE.workshops.first.modules` points to `HVE.modules`. The team workshop uses `HVE.workshops.partner.modules`. Each module contains steps composed of blocks (`text`, `list`, `steps`, `prompt`, `command`, `code`, `callout`, `expect`, `check`, `links`, `table`, `byRoute`, `canvas`, `roleGuide`). Use `{ en, vi, ko, th }` for First Steps and shared text, and `{ en, vi }` for partner-only text. Keep source records, test questions and commands literal. Use `{{skill:rpi}}` for the First Steps route's slash command and `{{ref:key}}` for entries in `content/refs.js`.

## Add or change content

* **A step:** use a localized `title`, optional `why` and at least one visible `check` per supported route. Give modules, steps and checks stable, site-wide unique kebab-case IDs. Link only to anchors visible in the same workshop and route.
* **A module:** add a First Steps script `content/mNN-name.js` to `index.html` after its predecessor, or add a team module to `content/partner.js`. Each workshop needs its own facilitator pre-flight and troubleshooting entries.
* **A command, URL, or skill name:** change it once in `content/refs.js` and update its `verified` date after you have checked it.
* **A verification label:** add `verification: { status, note, source, verified }` to steps that mention or show a canvas, specify `routes` or use a `byRoute` block. Use `documented` or `alpha` for `status`, explain the evidence or gap in each supported language in `note`, set `source` to a key in `refs.items` and give the date in `verified`.
* **A canvas or a role:** the canvas facts (what each view shows, what the canvas never does, limits, which clients open it) live in `HVE.refs.canvases`, and the role facts (stages, skills, plugins, hand-offs) in `HVE.refs.roles`. Edit them there, then the M11 and M12 text that quotes them.
* **Always** run the four checks in [Run it locally](#run-it-locally). The validator checks both workshops, localization, IDs, tokens, route-specific links, scenes, screenshots, the script manifest, Cue colors and DOM-free content loading. It warns about likely untranslated strings and references older than 90 days. Add a self-test for each new validator rule.

### Page size

The validator reports the total raw bytes of `index.html`, the linked stylesheets (including `assets/cue-tokens.css`), and the scripts loaded by the page. The total is informational and does not block validation or deployment. README, docs, `scripts/` and `assets/shots/` are not counted. The per-screenshot limit still applies.

### Screenshots

An `expect` block can show a real screenshot instead of a drawing: set `shot` to a file name in `assets/shots/` without `.jpg`, and give a localized `alt`. Use `scene` or `shot`, not both. The page shows it under the same **What you should see** label as a drawing. Add only pictures captured from a real run, crop out private details such as tokens, local URLs with keys and personal names, and keep each JPEG under 200 KB. The validator fails on a missing or unused file.

### Languages and layout

`HVE.languages` in `content/ui.js` maps language codes to native names. First Steps uses the full list; the partner workshop declares its own `langs`. If your choice is unavailable, the partner workshop displays English without replacing your saved preference. The language buttons, prompt tabs, Jump search and validator use the workshop list.

To add a language, register it, extend `HVE.text` and the content builders that pass positional translations, then translate the shared UI, lesson data, prompts, help, scene captions and alt text. Preserve substitutions, command tokens and link targets. The validator checks these against English.

Translate ordinary First Steps summaries into every registered language; copying an English summary into Korean or Thai raises a warning. In prompts that begin with a skill token, keep the literal command options immediately after that token identical to English (their order may differ). When a lesson composes prompt text from `HVE.spec.assistant`, provide non-empty translations for every source field and list item in the First Steps language set.

Use the `:root` tokens in `styles.css` for typography, gutters, panel and well padding, control sizes and block spacing. Adjust responsive tokens there rather than adding per-workshop CSS or editing generated Cue tokens.

Tables, roadmaps and module overviews reflow based on their available width, not the browser window. Keep table headings short and localized: they become labels in stacked rows. Check `#skills-more-skills` and `#skills-plugin-map` with the sidebar visible and hidden, especially the longer VS Code commands. Look for split words as well as horizontal scrolling.

## Vietnamese terminology

Keep these in English: HVE, RPI, plugin, skill, marketplace, canvas, harness, prompt, commit, branch, repository, terminal, CLI, VS Code, Copilot, GitHub, Git, subagent, localStorage, and every command, flag, file name, path, and ID. Also keep professional terms that Vietnamese engineers normally say in English, for example handoff, coach, brainstorm, review, workflow, prototype, stakeholder, problem statement, threat model, data flow, dry-run, drift, coverage matrix, opt-in and bundle. Translate a term only when a natural Vietnamese word is in common use. Slash commands and flags (`/rpi`, `phase=plan`) stay literal inside Vietnamese prompts; only the natural-language request is translated. Address the reader as "bạn".

| English | Vietnamese |
|---------|------------|
| plan | kế hoạch |
| step | bước |
| check mark | dấu tích |
| route (App, CLI, VS Code) | route (kept in English) |
| path (Core, Hero) | lộ trình (cốt lõi, nâng cao) |
| requirement | yêu cầu |
| finding | phát hiện |
| decision | quyết định |
| acceptance checklist | danh sách nghiệm thu |
| fresh context | ngữ cảnh mới |
| follow-up | việc theo dõi (the phase name stays "Follow-up") |
| implement | triển khai |
| tracking files | tệp theo dõi |
| practice folder | thư mục thực hành |
| expected result | kết quả mong đợi |
| troubleshooting | xử lý sự cố |

Vietnamese reviewed by: ________________ on: ____________ (leave blank until a native speaker has read it; the validator's untranslated-string warning is not a review).

## Publish to GitHub Pages

When you decide to publish:

1. Use a GitHub repository with the site files on `main`.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` runs on pushes to `main` and on demand. It runs the four site checks before publishing only `index.html`, `styles.css`, `assets`, `src` and `content`.

All URLs are relative, so a project site such as `https://<user>.github.io/<repo>/` works.

## Before a workshop

The content owner is the repository maintainer: they re-check facts before each workshop, update the `verified` dates, and arrange translation reviews.

* [ ] Run the four site checks in [Run it locally](#run-it-locally).
* [ ] Send the selected workshop's M0 pre-flight ahead of time. Confirm Copilot access, organization policy, client setup and usage limits. For the team workshop, check workspace sharing, extension access and any Codespaces costs.
* [ ] Re-check the facts: HVE Core changes quickly. Re-read the cited docs, then update `verified` in `content/refs.js`. The footer shows the verification date and which parts were checked.
* [ ] Re-check the canvas guide (M11) and the role guides (M12) against the current HVE docs. The canvases are preview features, and two role pages (UX Designer and BPM) disagree with the HVE indexes; those cards are marked Alpha and say so.
* [ ] Open each cited URL. Compare the partner exercise with the linked revision and check for upstream changes.
* [ ] Rehearse setup on a clean machine for each client you will teach. For the partner workshop, confirm a second person can open the evidence and context files. Record client versions and observations separately from documentation checks.
* [ ] Open the site on a phone and in another browser, try keyboard and screen reader navigation, and print the agenda and one module to PDF.
* [ ] Arrange native-speaker reviews for Vietnamese, Korean and Thai. Record the Vietnamese review above.
* [ ] Choose the modules or team format, allow for breaks and print the corresponding agenda.
* [ ] Tell learners to read each tool-approval prompt before accepting it, and to work only in the practice folder.

To undo a change that you have already committed, use `git revert <commit>`; do not rewrite shared history.

## Privacy and data

The site loads local assets only, has no analytics and does not send prompts to Copilot. The learner chooses what to copy into a client. Do not paste real customer data or credentials.

`localStorage` key `hve-lab:v1` holds shared language and appearance preferences, the First Steps route, the exercise version and checked or skipped IDs. Each First Steps client has its own progress. The partner checklist is separate even from First Steps on VS Code. Reset affects only the active checklist. On upgrade, earlier project-specific work is cleared once; compatible setup and reference steps remain. If storage is blocked, progress survives only until the page unloads.

## Credits and license

* [microsoft/hve-core](https://github.com/microsoft/hve-core) (MIT) provides HVE Core, the plugins, and the documentation this lab teaches. Commands and names are checked against its documentation.
* The [Asia Partners workshop guide](https://github.com/asiapartners/hve-innovation/blob/596b425fa46172d7db54814b902c7eb5e1dc848f/docs/getting-started/partner-workshop.md#sample-scenario) informs the team format and financial services scenario. This site supplies its own exercises, prompts and synthetic records.
* The visual design uses the Cue modern design tokens from [thuanyen-msft/cue](https://github.com/thuanyen-msft/cue) (MIT, as declared in that repository's manifest; Copyright (c) 2026 ThuanYen). See [THIRD-PARTY.md](THIRD-PARTY.md).
* The format is inspired by the [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot) lab. The content here is original and not copied from it.
* This project is community workshop material and is not an official Microsoft or GitHub product.
* Released under the MIT License; see [LICENSE](LICENSE).

---

## Tiếng Việt

[English](#hve-workshops) · **Tiếng Việt**

Học Hypervelocity Engineering (HVE) với GitHub Copilot qua hai bài thực hành tại **Contoso**, đối tác công nghệ giả định chuyên đào tạo và xây dựng giải pháp AI cho doanh nghiệp. Trang mặc định mở Những bước đầu; liên kết đến workshop đối tác được ẩn cho đến khi hoàn tất đợt chạy thử. Cả hai đều có bản tiếng Anh và tiếng Việt. Những bước đầu còn có bản tiếng Hàn và tiếng Thái.

| Workshop | Người học và môi trường | Kết quả |
|---|---|---|
| **Những bước đầu với HVE** (mặc định) | Thực hành cá nhân với plugin [HVE Core](https://github.com/microsoft/hve-core) trong Copilot App, Copilot CLI hoặc VS Code | Bản mẫu **Contoso Workshop Assistant** trả lời từ năm tài liệu giả lập, dẫn nguồn và từ chối trả lời khi thiếu thông tin |
| **Workshop đổi mới HVE cho đối tác** (`?workshop=partner`) | Nhóm 4–6 người dùng extension [HVE Core - All](https://marketplace.visualstudio.com/items?itemName=ise-hve-essentials.hve-core-all) trong VS Code trên máy hoặc GitHub Codespaces | Thiết kế **Contoso Relationship Manager Intelligence**, backlog truy vết được cùng kế hoạch triển khai và thương mại hóa |

Trong **Những bước đầu**, M0–M7 hướng dẫn cài đặt, dùng RPI, lập kế hoạch, triển khai và review. Đối chiếu câu trả lời của Copilot với bộ tài liệu rồi xây ứng dụng ngoại tuyến trong `contoso-assistant` theo quy tắc cố định, không gọi model. M8–M10 xử lý thông báo đổi phòng lúc 09:45 mà không sửa lịch gốc, dùng skill chuyên biệt và chuẩn bị áp dụng cho nhóm. Ba module này tính vào tiến độ chung. M11–M12 là hướng dẫn tùy chọn về canvas và vai trò.

Để chạy thử **workshop đối tác** trên máy, thêm `?workshop=partner` vào URL xem trước cục bộ. Để tránh trùng skill, hãy dùng môi trường VS Code không cài plugin của workshop Những bước đầu với HVE. Chọn **RPI Agent** trong bộ chọn agent của Chat. Qua sáu module, nhóm dùng hồ sơ giả lập của Northwind Traders để soạn bản tóm tắt giúp chuyên viên quan hệ khách hàng của ngân hàng chuẩn bị cho cuộc họp. Nhóm review bằng chứng và các quy tắc truy cập, rồi lập kế hoạch cho gói sản phẩm trên Microsoft Marketplace và agent Microsoft 365 Copilot đi kèm. Bài thực hành dừng ở bước người phụ trách review, không bao gồm việc triển khai tài nguyên hay đăng bán sản phẩm và không yêu cầu dữ liệu khách hàng thật.

**Trợ giúp** (`?`) tổng hợp prompt, cách xử lý sự cố và phím tắt. **Đi tới** (`Ctrl+K` hoặc `Cmd+K`) tìm module và bước trong workshop đang chọn. Ghi chú **Dẫn chứng** cho biết căn cứ để kiểm tra từng bước và cung cấp liên kết đến nguồn. Nhãn **Alpha** đánh dấu tính năng preview hoặc bằng chứng còn thiếu. Phần lớn hình là minh họa. Các ảnh chụp màn hình ở M6, M8, M9 và M11 lấy từ một lượt thực hành Những bước đầu trong Copilot App trên Windows ngày 2026-12-29 và 2026-12-30. Chưa thử toàn bộ quy trình từ đầu đến cuối trên CLI và VS Code hoặc với workshop đối tác.

> Đây là tài liệu workshop do cộng đồng biên soạn. Nó không phải sản phẩm chính thức của Microsoft hay GitHub.

### Chạy trên máy

Mở `index.html` trong trình duyệt hoặc chạy máy chủ tĩnh. Trang không cần build hay thư viện phụ thuộc. Chỉ các script hỗ trợ cần Node. Bài thực hành với Copilot và các liên kết ngoài cần quyền truy cập riêng.

```bash
node scripts/serve.mjs          # http://127.0.0.1:8080/ và http://127.0.0.1:8080/first-steps-with-hve/ (tự tải lại trang khi bạn lưu tệp)
node scripts/serve.mjs 9000     # cổng khác
node scripts/validate-content.mjs
node scripts/self-test-validator.mjs
node --test scripts/test-progress.mjs
node scripts/check-contrast.mjs
```

Địa chỉ thứ hai hoạt động như một trang dự án trên GitHub Pages, để bạn thử các URL tương đối. Máy chủ từ chối phục vụ các tệp và thư mục ẩn, như `.git` và `.copilot-tracking`.

Tùy chọn trên URL:

| Tùy chọn | Tác dụng |
|----------|----------|
| `?workshop=partner` | Mở thẳng workshop đối tác. Bỏ `workshop` để vào Những bước đầu. |
| `?lang=en`, `?lang=vi`, `?lang=ko`, `?lang=th` | Chọn ngôn ngữ được hỗ trợ (nếu không có thì dùng lựa chọn đã lưu, rồi đến ngôn ngữ của trình duyệt) |
| `?route=app`, `?route=cli`, `?route=vscode` | Chọn client cho Những bước đầu. Không áp dụng cho workshop đối tác. |
| `?facilitator=1` | Hiển thị thời lượng dự kiến, các ý chính và câu hỏi dành cho cả lớp ở từng module, danh sách chuẩn bị ở M0 và liên kết đến lịch trình workshop (`#agenda`) |

Mở `?facilitator=1#agenda` cho Những bước đầu (270 phút kể cả hai phần hướng dẫn) hoặc `?workshop=partner&facilitator=1#agenda` cho workshop đối tác (270 phút). Nếu có nhiều nhóm, thay bài M2 90 phút bằng bài 120 phút, tổng thời gian là 300 phút. Bạn có thể in nội dung một module, lịch trình hoặc toàn bộ workshop đang chọn. Chế độ người hướng dẫn chỉ thay đổi cách hiển thị, không kiểm soát quyền truy cập.

### Cấu trúc dự án

```text
index.html                 khung trang, Content Security Policy, thứ tự script cố định
styles.css                 giao diện, bố cục và quy tắc in (dùng token của Cue; không có màu viết cứng)
assets/cue-tokens.css      design token từ Cue modern (tệp sinh ra: không sửa; xem THIRD-PARTY.md)
assets/favicon.svg         biểu tượng của trang
assets/shots/*.jpg         ảnh chụp thật từ lượt thực hành (xem mục Ảnh chụp màn hình bên dưới)
src/store.js               trạng thái đã lưu: ngôn ngữ, route, giao diện, mục đã tích, mục đã bỏ qua
src/render.js              biến dữ liệu nội dung thành DOM (không dùng innerHTML)
src/app.js                 đầu trang, phần mở đầu, điều hướng, tiến độ, màn hình hoàn thành, chế độ người hướng dẫn và chức năng in
src/aids.js                lộ trình trên trang chủ, hộp thoại Trợ giúp và bảng tìm kiếm Đi tới
src/art.js                 hình minh họa SVG theo giao diện cho mục "Bạn sẽ thấy" và các bảng canvas
content/ui.js              tên ngôn ngữ, danh sách workshop và chuỗi giao diện chung
content/help.js            xử lý sự cố cho Những bước đầu và phím tắt chung
content/refs.js            lệnh, URL, canvas và vai trò kèm nguồn; tài liệu và tiêu chí nghiệm thu Workshop Assistant
content/legends.js         chú thích canvas dùng chung và phần xem trước phiên RPI mẫu
content/m00-start.js ...   module của Những bước đầu: từ m00-start đến m12-roles
content/partner.js         module đối tác, hồ sơ giả lập, chuỗi giao diện riêng và xử lý sự cố
scripts/validate-content.mjs   các kiểm tra nội dung (chạy trước mỗi lần phát hành)
scripts/self-test-validator.mjs   phá từng quy tắc một để chứng minh validator bắt được
scripts/test-progress.mjs  kiểm tra tiến độ, đặt lại, chuyển dữ liệu và lưu trữ cho hai workshop
scripts/check-contrast.mjs     độ tương phản WCAG của các token ở mọi giao diện, chế độ tương phản và màu nhấn
scripts/serve.mjs          máy chủ tĩnh nhỏ chạy trên máy
.github/workflows/deploy-pages.yml   kiểm tra, rồi xuất bản lên GitHub Pages
.nojekyll                  bảo GitHub Pages phục vụ các tệp nguyên trạng
LICENSE                    giấy phép MIT
THIRD-PARTY.md             ghi công và giấy phép của các tài liệu mà trang này dựa vào
.gitignore, .gitattributes, .editorconfig   vệ sinh repository (.copilot-tracking/ được bỏ qua)
```

`HVE.workshops.first.modules` trỏ tới `HVE.modules`. Workshop đối tác dùng `HVE.workshops.partner.modules`. Mỗi module gồm các bước với các block (`text`, `list`, `steps`, `prompt`, `command`, `code`, `callout`, `expect`, `check`, `links`, `table`, `byRoute`, `canvas`, `roleGuide`). Dùng `{ en, vi, ko, th }` cho Những bước đầu và nội dung chung, `{ en, vi }` cho nội dung riêng của workshop đối tác. Giữ nguyên bản ghi nguồn, câu hỏi kiểm tra và lệnh. Dùng `{{skill:rpi}}` cho lệnh slash theo route của Những bước đầu và `{{ref:key}}` cho giá trị từ `content/refs.js`.

### Thêm hoặc sửa nội dung

* **Một bước:** viết `title` bằng từng ngôn ngữ được hỗ trợ, `why` nếu cần và ít nhất một `check` hiển thị cho từng route hỗ trợ. Dùng ID kebab-case ổn định và duy nhất trên cả trang cho module, bước và dấu tích. Chỉ liên kết tới đích hiển thị trong cùng workshop và route.
* **Một module:** thêm script `content/mNN-name.js` cho Những bước đầu vào `index.html` sau module trước đó hoặc thêm module nhóm trong `content/partner.js`. Mỗi workshop cần danh sách chuẩn bị và mục xử lý sự cố riêng.
* **Một lệnh, URL hoặc tên skill:** chỉ sửa một lần trong `content/refs.js` và cập nhật ngày `verified` sau khi bạn đã kiểm tra lại.
* **Một nhãn kiểm chứng:** thêm `verification: { status, note, source, verified }` cho bước nhắc tới hoặc hiển thị canvas, khai báo `routes` hoặc dùng block `byRoute`. Đặt `status` là `documented` hoặc `alpha`, giải thích bằng chứng hoặc phần chưa xác minh bằng từng ngôn ngữ được hỗ trợ trong `note`, dùng khóa trong `refs.items` cho `source` và ghi ngày vào `verified`.
* **Một canvas hoặc một vai trò:** thông tin về canvas (mỗi màn hình hiển thị gì, canvas không bao giờ làm gì, giới hạn, client nào mở được) nằm trong `HVE.refs.canvases`, còn thông tin về vai trò (stage, skill, plugin, bàn giao) nằm trong `HVE.refs.roles`. Hãy sửa ở đó, rồi sửa phần văn bản của M11 và M12 có trích dẫn chúng.
* **Luôn luôn** chạy bốn lệnh kiểm tra ở phần [Chạy trên máy](#chạy-trên-máy). Validator kiểm tra cả hai workshop, bản dịch, ID, token, liên kết theo route, scene, ảnh chụp, danh sách script, màu Cue và việc nạp nội dung không cần DOM. Validator cảnh báo khi chuỗi có vẻ chưa dịch hoặc nguồn cũ hơn 90 ngày. Thêm một ca kiểm thử vào self-test cho mỗi quy tắc mới.

#### Dung lượng trang

Validator báo tổng số byte thô của `index.html`, các stylesheet được liên kết (gồm `assets/cue-tokens.css`) và các script mà trang tải. Số này chỉ để theo dõi, không làm kiểm tra hay xuất bản thất bại. README, tài liệu, `scripts/` và `assets/shots/` không được tính. Giới hạn cho từng ảnh chụp vẫn áp dụng.

#### Ảnh chụp màn hình

Block `expect` có thể hiện ảnh chụp thật thay cho hình vẽ: đặt `shot` là tên tệp trong `assets/shots/` (không có `.jpg`) và viết `alt` bằng từng ngôn ngữ được hỗ trợ. Chỉ dùng `scene` hoặc `shot`, không dùng cả hai. Trang hiển thị ảnh dưới cùng nhãn **Bạn sẽ thấy** như hình vẽ. Chỉ thêm ảnh chụp từ một lượt chạy thật, cắt bỏ thông tin riêng tư như token, URL cục bộ có khóa và tên người, và giữ mỗi tệp JPEG dưới 200 KB. Validator báo lỗi khi thiếu tệp hoặc có tệp không được dùng.

#### Ngôn ngữ và bố cục

`HVE.languages` trong `content/ui.js` ghép mã ngôn ngữ với tên bản ngữ. Những bước đầu dùng cả danh sách; workshop đối tác khai báo `langs` riêng. Nếu không hỗ trợ lựa chọn đã lưu, workshop đối tác hiển thị tiếng Anh mà không ghi đè lựa chọn đó. Nút ngôn ngữ, tab prompt, tìm kiếm và validator dùng danh sách của từng workshop.

Khi thêm ngôn ngữ, đăng ký mã, cập nhật `HVE.text` và các hàm tạo nội dung nhận bản dịch theo thứ tự, rồi dịch giao diện chung, bài học, prompt, trợ giúp, chú thích hình và văn bản thay thế. Giữ nguyên biến, token lệnh và đích liên kết. Validator đối chiếu các mục này với tiếng Anh.

Hãy dịch phần tóm tắt thông thường của First Steps sang mọi ngôn ngữ đã đăng ký; nếu bản tiếng Hàn hoặc tiếng Thái giống nguyên văn tiếng Anh, validator sẽ cảnh báo. Với prompt bắt đầu bằng skill token, giữ nguyên các tùy chọn lệnh ngay sau token như trong tiếng Anh (có thể đổi thứ tự). Với prompt được ghép từ `HVE.spec.assistant`, hãy dịch đầy đủ từng trường nguồn và từng mục trong danh sách sang mọi ngôn ngữ của First Steps.

Dùng token trong `:root` của `styles.css` để chỉnh kiểu chữ, lề, khoảng đệm, kích thước nút và khoảng cách giữa các block. Điều chỉnh token theo kích thước màn hình thay vì viết CSS riêng cho từng workshop hoặc sửa tệp Cue được tạo tự động.

Bảng, lộ trình và phần tổng quan module tự điều chỉnh theo chiều rộng thực tế của từng phần, không phải của cửa sổ trình duyệt. Viết tiêu đề cột ngắn gọn bằng từng ngôn ngữ vì tiêu đề sẽ trở thành nhãn khi các ô xếp dọc. Kiểm tra `#skills-more-skills` và `#skills-plugin-map` khi hiện và ẩn thanh bên, nhất là các lệnh dài trong VS Code. Chú ý cả từ bị ngắt giữa chừng lẫn thanh cuộn ngang.

### Thuật ngữ tiếng Việt

Giữ nguyên tiếng Anh: HVE, RPI, plugin, skill, marketplace, canvas, harness, prompt, commit, branch, repository, terminal, CLI, VS Code, Copilot, GitHub, Git, subagent, localStorage, cùng mọi lệnh, cờ, tên tệp, đường dẫn và ID. Lệnh slash và cờ (`/rpi`, `phase=plan`) giữ nguyên trong prompt tiếng Việt; chỉ dịch phần yêu cầu bằng ngôn ngữ tự nhiên. Gọi người đọc là "bạn". Bảng thuật ngữ ở phần tiếng Anh phía trên.

Bản tiếng Việt được review bởi: ________________ ngày: ____________ (để trống cho đến khi một người bản ngữ đọc lại; cảnh báo chuỗi chưa dịch của script không thay thế cho việc review).

### Xuất bản lên GitHub Pages

Khi bạn quyết định xuất bản:

1. Dùng repository GitHub chứa các tệp của trang trên branch `main`.
2. Trong **Settings > Pages**, đặt **Source** là **GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` chạy mỗi lần push lên `main` hoặc khi chạy thủ công. Workflow chạy bốn kiểm tra trước khi chỉ xuất bản `index.html`, `styles.css`, `assets`, `src` và `content`.

Mọi URL đều tương đối, nên trang dự án như `https://<user>.github.io/<repo>/` chạy được.

### Trước một workshop

Chủ sở hữu nội dung là người bảo trì repository: họ kiểm tra lại thông tin trước mỗi workshop, cập nhật các ngày `verified` và sắp xếp việc review bản dịch.

* [ ] Chạy bốn lệnh kiểm tra trong [Chạy trên máy](#chạy-trên-máy).
* [ ] Gửi trước phần chuẩn bị ở M0 của workshop đã chọn. Kiểm tra quyền Copilot, chính sách tổ chức, client và hạn mức. Với workshop nhóm, kiểm tra cách chia sẻ, quyền cài extension và chi phí Codespaces.
* [ ] Kiểm tra lại thông tin: HVE Core thay đổi rất nhanh. Đọc lại các tài liệu được dẫn, rồi cập nhật `verified` trong `content/refs.js`. Chân trang hiển thị ngày đối chiếu và phần nào đã được kiểm tra.
* [ ] Đối chiếu lại hướng dẫn canvas (M11) và hướng dẫn vai trò (M12) với tài liệu HVE hiện tại. Các canvas là tính năng preview, và hai trang vai trò (UX Designer và BPM) mâu thuẫn với các trang chỉ mục của HVE; các thẻ đó được đánh dấu Alpha và nói rõ điều này.
* [ ] Mở từng URL được dẫn. So sánh bài đối tác với phiên bản được liên kết và kiểm tra thay đổi ở nguồn.
* [ ] Tập cài đặt trên máy sạch với từng client bạn sẽ dạy. Với workshop đối tác, xác nhận người thứ hai mở được tệp bằng chứng và ngữ cảnh. Ghi riêng phiên bản client và quan sát thực tế với kết quả đối chiếu tài liệu.
* [ ] Mở trang trên điện thoại và một trình duyệt khác, thử điều hướng bằng bàn phím và trình đọc màn hình, rồi in chương trình cùng một module ra PDF.
* [ ] Nhờ người bản ngữ review bản tiếng Việt, tiếng Hàn và tiếng Thái. Ghi nhận việc review tiếng Việt ở dòng trên.
* [ ] Chọn module hoặc hình thức nhóm, dành thời gian nghỉ và in chương trình tương ứng.
* [ ] Dặn người học đọc từng yêu cầu phê duyệt công cụ trước khi đồng ý, và chỉ làm việc trong thư mục thực hành.

Để hoàn tác một thay đổi đã commit, dùng `git revert <commit>`; đừng viết lại lịch sử đã chia sẻ.

### Quyền riêng tư và dữ liệu

Trang chỉ nạp tài nguyên cục bộ, không có analytics và không gửi prompt tới Copilot. Bạn tự chọn nội dung sao chép vào client. Không dán dữ liệu khách hàng thật hoặc thông tin đăng nhập.

Khóa `hve-lab:v1` trong `localStorage` giữ ngôn ngữ và giao diện chung, route của Những bước đầu, phiên bản bài tập, ID đã tích hoặc bỏ qua. Mỗi client của Những bước đầu có tiến độ riêng. Danh sách của workshop đối tác tách biệt ngay cả với route VS Code. Đặt lại chỉ tác động đến danh sách đang dùng. Khi nâng cấp, tiến độ riêng của dự án cũ bị xóa một lần, các bước thiết lập và tham khảo tương thích vẫn còn. Nếu trình duyệt chặn lưu trữ, tiến độ chỉ còn đến khi rời hoặc tải lại trang.

### Ghi công và giấy phép

* [microsoft/hve-core](https://github.com/microsoft/hve-core) (MIT) cung cấp HVE Core, các plugin và tài liệu mà bài lab này dạy. Các lệnh và tên được đối chiếu với tài liệu của dự án này.
* [Hướng dẫn workshop của Asia Partners](https://github.com/asiapartners/hve-innovation/blob/596b425fa46172d7db54814b902c7eb5e1dc848f/docs/getting-started/partner-workshop.md#sample-scenario) là nguồn tham khảo cho hình thức nhóm và tình huống dịch vụ tài chính. Bài tập, prompt và hồ sơ giả lập do trang này biên soạn.
* Thiết kế giao diện dùng các design token Cue modern từ [thuanyen-msft/cue](https://github.com/thuanyen-msft/cue) (MIT, theo khai báo trong manifest của repository đó; Copyright (c) 2026 ThuanYen). Xem [THIRD-PARTY.md](THIRD-PARTY.md).
* Định dạng lấy cảm hứng từ bài lab [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot). Nội dung ở đây là bản gốc, không sao chép từ đó.
* Dự án này là tài liệu workshop do cộng đồng biên soạn và không phải sản phẩm chính thức của Microsoft hay GitHub.
* Phát hành theo giấy phép MIT; xem [LICENSE](LICENSE).
