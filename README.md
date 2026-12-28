# First Steps with HVE · Những bước đầu với HVE

**English** · [Tiếng Việt](#tiếng-việt)

A bilingual (English and Vietnamese), step-by-step, hands-on lab that takes a learner from nothing installed to the full RPI workflow with the [HVE Core](https://github.com/microsoft/hve-core) plugins for GitHub Copilot. Every step has check marks, so a workshop group can follow along and see their own progress. It is built for HVE workshops with English and Vietnamese speaking partners.

* 11 modules, M0 to M10: start, prerequisites, install, first `/rpi`, frame, plan, implement, review, full workflow with the RPI Workflow canvas, specialist skills, and team adoption.
* Three routes with their own steps and progress: Copilot App, Copilot CLI, and VS Code.
* **Core path** (M1 to M7) is the main workshop. **Hero path** (M8 to M10) is optional depth.
* Learners build one small app, **HVE Quiz**, in a practice folder, so the demo is the same for everyone.
* A static site: no build step, no runtime dependencies, no analytics, no network calls. It runs from a folder or from GitHub Pages.

> This is community workshop material. It is not an official Microsoft or GitHub product.

## Run it locally

Open `index.html` in a browser, or serve the folder (Node is only needed for the helper scripts, not for the site):

```bash
node scripts/serve.mjs          # http://127.0.0.1:8080/ and http://127.0.0.1:8080/first-steps-with-hve/
node scripts/serve.mjs 9000     # another port
node scripts/validate-content.mjs
```

The second address behaves like a GitHub Pages project site, so you can test relative URLs. The server refuses to serve hidden files and folders, such as `.git` and `.copilot-tracking`.

URL options:

| Option | Effect |
|--------|--------|
| `?lang=en` or `?lang=vi` | Choose the language (otherwise the saved choice, then the browser language) |
| `?route=app`, `?route=cli`, `?route=vscode` | Choose the route |
| `?facilitator=1` | Show target times, talking points, and "ask the room" checkpoints for each module |

`?facilitator=1` is a convenience, not access control: the content is public.

## Project structure

```text
index.html                 page shell, Content Security Policy, fixed script order
styles.css                 design tokens, light and dark themes, layout
assets/favicon.svg         site icon
src/store.js               saved state: language, route, theme, checks, skips
src/render.js              turns content data into DOM (no innerHTML)
src/app.js                 header, hero, navigation, progress, completion, facilitator mode
src/art.js                 theme-aware SVG scenes for "what you should see"
content/ui.js              interface strings (en and vi)
content/refs.js            every HVE command, URL, and skill name, with source and verification date; the HVE Quiz spec
content/m00-start.js ...   one file per module: m00-start to m10-team
scripts/validate-content.mjs   content checks (run before every release)
scripts/serve.mjs          tiny local static server
.github/workflows/deploy-pages.yml   validates, then publishes to GitHub Pages
.nojekyll                  tells GitHub Pages to serve the files as they are
LICENSE                    MIT license
.gitignore, .gitattributes, .editorconfig   repository hygiene (.copilot-tracking/ is ignored)
```

Content is data. A module pushes an object onto `HVE.modules`; a module has steps, and a step has blocks (`text`, `list`, `steps`, `prompt`, `command`, `code`, `callout`, `expect`, `check`, `links`, `table`, `byRoute`). Every visible string is `{ en, vi }`. Use `{{skill:rpi}}` in text to get the right slash command for the selected route, and `{{ref:key}}` for values from `content/refs.js`.

## Add or change content

* **A step:** copy a nearby step in the module file. Give it a unique kebab-case `id`, an EN and VI `title` and `why`, its blocks, and at least one `check` with a unique `id`. Keep IDs stable once learners have progress saved, because progress is stored by ID.
* **A module:** create `content/mNN-name.js`, then add its `<script>` tag to `index.html` in order, after the previous module.
* **A command, URL, or skill name:** change it once in `content/refs.js` and update its `verified` date after you have checked it.
* **Always** run `node scripts/validate-content.mjs`. It fails on a missing Vietnamese string, a duplicate ID, an unknown `{{token}}`, a dead `#anchor` or scene, a content file that is not listed in `index.html`, or DOM access at load time. It only warns about a Vietnamese string identical to its English one, and about references older than 90 days.

### A third language

The site supports exactly two languages. Adding another is a code change, not only data: update `LANGS` in `src/store.js`, the language buttons and prompt tabs in `src/app.js` and `src/render.js`, the `en`/`vi` checks in `scripts/validate-content.mjs`, and add the new key to every string in `content/`.

## Vietnamese terminology

Keep these in English: HVE, RPI, plugin, skill, marketplace, canvas, harness, prompt, commit, branch, repository, terminal, CLI, VS Code, Copilot, GitHub, Git, subagent, localStorage, and every command, flag, file name, path, and ID. Slash commands and flags (`/rpi`, `phase=plan`) stay literal inside Vietnamese prompts; only the natural-language request is translated. Address the reader as "bạn".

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

This repository is local-only. When you decide to publish:

1. Create a repository on GitHub, add it as a remote, and push `main`.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. The workflow `.github/workflows/deploy-pages.yml` runs on every push to `main` and on demand. It runs `node scripts/validate-content.mjs` first, so a content error never deploys, then publishes only the site files (`index.html`, `styles.css`, `assets`, `src`, `content`).

All URLs are relative, so a project site such as `https://<user>.github.io/<repo>/` works.

## Before a workshop

The content owner is the repository maintainer: they re-check facts before each workshop, update the `verified` dates, and arrange the Vietnamese review.

* [ ] Run `node scripts/validate-content.mjs` (it must exit 0).
* [ ] Send the pre-flight from M0 (with `?facilitator=1`) to learners ahead of time: a GitHub account with Copilot access, network access to GitHub and the plugin marketplace, an installed client, and a check of the organization's Copilot policy and usage limits.
* [ ] Re-check the facts: HVE Core changes quickly. Re-read the cited docs, then update `verified` in `content/refs.js`. The footer shows the verification date and which parts were checked.
* [ ] Open each cited URL. All of them answered on the last check, but pages move, so check again.
* [ ] Walk through M0 to M3 yourself on a clean machine for every route you will teach. The client screens (App, CLI, VS Code) were checked against the HVE documentation but not run end to end.
* [ ] Open the site on one phone and in one browser other than Chrome. Automated checks used headless Chrome only; no screen reader was run.
* [ ] Ask a native Vietnamese speaker to review the Vietnamese and fill in the line above.
* [ ] Decide the path: Core only, or Core plus Hero. Try `?facilitator=1` to see talking points and checkpoints.
* [ ] Tell learners to read each tool-approval prompt before accepting it, and to work only in the practice folder.

## Privacy and data

The site makes no network requests and has no analytics. Progress is stored in this browser's `localStorage` under the key `hve-lab:v1` (language, route, theme, checked IDs, and skipped IDs). If storage is blocked, progress is kept in memory for the visit.

## Credits and license

* [microsoft/hve-core](https://github.com/microsoft/hve-core) (MIT) provides HVE Core, the plugins, and the documentation this lab teaches. Commands and names are checked against its documentation.
* The format is inspired by the [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot) lab. The content here is original and not copied from it.
* This project is community workshop material and is not an official Microsoft or GitHub product. Change the affiliation wording in `content/ui.js` (`footerAttribution`) and here if your organization needs different wording.
* Released under the MIT License; see [LICENSE](LICENSE).

---

## Tiếng Việt

[English](#first-steps-with-hve--những-bước-đầu-với-hve) · **Tiếng Việt**

Một bài lab thực hành song ngữ (tiếng Anh và tiếng Việt), từng bước một, đưa người học từ máy trống đến quy trình RPI đầy đủ với các plugin [HVE Core](https://github.com/microsoft/hve-core) cho GitHub Copilot. Mỗi bước đều có dấu tích, nên cả nhóm trong workshop có thể làm theo và tự thấy tiến độ của mình. Bài lab được làm cho các workshop HVE với đối tác nói tiếng Anh và tiếng Việt.

* 11 module, từ M0 đến M10: bắt đầu, điều kiện cần, cài đặt, `/rpi` đầu tiên, làm rõ ý tưởng, lập kế hoạch, triển khai, review, quy trình đầy đủ với canvas RPI Workflow, các skill chuyên biệt, và áp dụng cho nhóm.
* Ba route, mỗi route có bước và tiến độ riêng: Copilot App, Copilot CLI và VS Code.
* **Lộ trình cốt lõi** (M1 đến M7) là phần chính của workshop. **Lộ trình nâng cao** (M8 đến M10) là phần tùy chọn để đi sâu hơn.
* Người học xây một ứng dụng nhỏ tên **HVE Quiz** trong thư mục thực hành, nên bản demo giống nhau cho mọi người.
* Đây là trang tĩnh: không cần build, không có thư viện phụ thuộc lúc chạy, không có analytics, không gọi mạng. Chạy được từ một thư mục hoặc từ GitHub Pages.

> Đây là tài liệu workshop do cộng đồng biên soạn. Nó không phải sản phẩm chính thức của Microsoft hay GitHub.

### Chạy trên máy

Mở `index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh (Node chỉ cần cho các script hỗ trợ, không cần cho trang web):

```bash
node scripts/serve.mjs          # http://127.0.0.1:8080/ và http://127.0.0.1:8080/first-steps-with-hve/
node scripts/serve.mjs 9000     # cổng khác
node scripts/validate-content.mjs
```

Địa chỉ thứ hai hoạt động như một trang dự án trên GitHub Pages, để bạn thử các URL tương đối. Máy chủ từ chối phục vụ các tệp và thư mục ẩn, như `.git` và `.copilot-tracking`.

Tùy chọn trên URL:

| Tùy chọn | Tác dụng |
|----------|----------|
| `?lang=en` hoặc `?lang=vi` | Chọn ngôn ngữ (nếu không có thì dùng lựa chọn đã lưu, rồi đến ngôn ngữ của trình duyệt) |
| `?route=app`, `?route=cli`, `?route=vscode` | Chọn route |
| `?facilitator=1` | Hiện thời lượng mục tiêu, ý chính để trình bày và các điểm kiểm tra "hỏi cả lớp" cho từng module |

`?facilitator=1` chỉ là tiện ích, không phải kiểm soát truy cập: nội dung là công khai.

### Cấu trúc dự án

```text
index.html                 khung trang, Content Security Policy, thứ tự script cố định
styles.css                 design token, giao diện sáng và tối, bố cục
assets/favicon.svg         biểu tượng của trang
src/store.js               trạng thái đã lưu: ngôn ngữ, route, giao diện, mục đã tích, mục đã bỏ qua
src/render.js              biến dữ liệu nội dung thành DOM (không dùng innerHTML)
src/app.js                 đầu trang, phần mở đầu, điều hướng, tiến độ, màn hoàn thành, chế độ facilitator
src/art.js                 các scene SVG theo giao diện cho phần "bạn sẽ thấy gì"
content/ui.js              chuỗi giao diện (en và vi)
content/refs.js            mọi lệnh, URL và tên skill của HVE kèm nguồn và ngày đối chiếu; đặc tả HVE Quiz
content/m00-start.js ...   mỗi module một tệp: từ m00-start đến m10-team
scripts/validate-content.mjs   các kiểm tra nội dung (chạy trước mỗi lần phát hành)
scripts/serve.mjs          máy chủ tĩnh nhỏ chạy trên máy
.github/workflows/deploy-pages.yml   kiểm tra, rồi xuất bản lên GitHub Pages
.nojekyll                  bảo GitHub Pages phục vụ các tệp nguyên trạng
LICENSE                    giấy phép MIT
.gitignore, .gitattributes, .editorconfig   vệ sinh repository (.copilot-tracking/ được bỏ qua)
```

Nội dung là dữ liệu. Một module đẩy một đối tượng vào `HVE.modules`; module có các bước, mỗi bước có các block (`text`, `list`, `steps`, `prompt`, `command`, `code`, `callout`, `expect`, `check`, `links`, `table`, `byRoute`). Mọi chuỗi hiển thị đều là `{ en, vi }`. Dùng `{{skill:rpi}}` trong văn bản để có đúng lệnh slash cho route đang chọn, và `{{ref:key}}` cho các giá trị từ `content/refs.js`.

### Thêm hoặc sửa nội dung

* **Một bước:** sao chép một bước gần đó trong tệp module. Đặt `id` kebab-case duy nhất, `title` và `why` bằng cả EN và VI, các block của bước, và ít nhất một `check` có `id` duy nhất. Giữ ổn định các ID khi người học đã có tiến độ được lưu, vì tiến độ được lưu theo ID.
* **Một module:** tạo `content/mNN-name.js`, rồi thêm thẻ `<script>` của nó vào `index.html` theo đúng thứ tự, sau module trước đó.
* **Một lệnh, URL hoặc tên skill:** chỉ sửa một lần trong `content/refs.js` và cập nhật ngày `verified` sau khi bạn đã kiểm tra lại.
* **Luôn luôn** chạy `node scripts/validate-content.mjs`. Script báo lỗi khi thiếu chuỗi tiếng Việt, trùng ID, `{{token}}` không rõ, `#anchor` hoặc scene không tồn tại, tệp nội dung chưa được liệt kê trong `index.html`, hoặc truy cập DOM khi nạp. Script chỉ cảnh báo khi chuỗi tiếng Việt giống hệt chuỗi tiếng Anh, và khi tham chiếu cũ hơn 90 ngày.

#### Thêm ngôn ngữ thứ ba

Trang hỗ trợ đúng hai ngôn ngữ. Thêm ngôn ngữ khác là thay đổi mã chứ không chỉ dữ liệu: cập nhật `LANGS` trong `src/store.js`, các nút ngôn ngữ và tab prompt trong `src/app.js` và `src/render.js`, các kiểm tra `en`/`vi` trong `scripts/validate-content.mjs`, rồi thêm khóa mới vào mọi chuỗi trong `content/`.

### Thuật ngữ tiếng Việt

Giữ nguyên tiếng Anh: HVE, RPI, plugin, skill, marketplace, canvas, harness, prompt, commit, branch, repository, terminal, CLI, VS Code, Copilot, GitHub, Git, subagent, localStorage, cùng mọi lệnh, cờ, tên tệp, đường dẫn và ID. Lệnh slash và cờ (`/rpi`, `phase=plan`) giữ nguyên trong prompt tiếng Việt; chỉ dịch phần yêu cầu bằng ngôn ngữ tự nhiên. Gọi người đọc là "bạn". Bảng thuật ngữ ở phần tiếng Anh phía trên.

Bản tiếng Việt được review bởi: ________________ ngày: ____________ (để trống cho đến khi một người bản ngữ đọc lại; cảnh báo chuỗi chưa dịch của script không thay thế cho việc review).

### Xuất bản lên GitHub Pages

Repository này chỉ nằm trên máy. Khi bạn quyết định xuất bản:

1. Tạo một repository trên GitHub, thêm nó làm remote, rồi push nhánh `main`.
2. Trong **Settings > Pages**, đặt **Source** là **GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` chạy mỗi lần push lên `main` và khi bạn chạy thủ công. Nó chạy `node scripts/validate-content.mjs` trước, nên lỗi nội dung sẽ không bao giờ được triển khai, rồi chỉ xuất bản các tệp của trang (`index.html`, `styles.css`, `assets`, `src`, `content`).

Mọi URL đều tương đối, nên trang dự án như `https://<user>.github.io/<repo>/` chạy được.

### Trước một workshop

Chủ sở hữu nội dung là người bảo trì repository: họ kiểm tra lại thông tin trước mỗi workshop, cập nhật các ngày `verified` và sắp xếp việc review tiếng Việt.

* [ ] Chạy `node scripts/validate-content.mjs` (phải thoát với mã 0).
* [ ] Gửi trước cho người học phần chuẩn bị ở M0 (với `?facilitator=1`): tài khoản GitHub có quyền dùng Copilot, truy cập mạng tới GitHub và plugin marketplace, một client đã được cài, và kiểm tra chính sách Copilot cùng giới hạn sử dụng của tổ chức.
* [ ] Kiểm tra lại thông tin: HVE Core thay đổi rất nhanh. Đọc lại các tài liệu được dẫn, rồi cập nhật `verified` trong `content/refs.js`. Chân trang hiển thị ngày đối chiếu và phần nào đã được kiểm tra.
* [ ] Mở từng URL được dẫn. Tất cả đều truy cập được ở lần kiểm tra gần nhất, nhưng các trang có thể thay đổi, nên hãy kiểm tra lại.
* [ ] Tự làm M0 đến M3 trên một máy sạch cho từng route bạn sẽ dạy. Các màn hình của client (App, CLI, VS Code) đã được đối chiếu với tài liệu HVE nhưng chưa được chạy thử từ đầu đến cuối.
* [ ] Mở trang trên một điện thoại và trên một trình duyệt khác Chrome. Các kiểm tra tự động chỉ dùng Chrome headless; chưa chạy với trình đọc màn hình.
* [ ] Nhờ một người bản ngữ tiếng Việt review phần tiếng Việt và điền vào dòng ở trên.
* [ ] Quyết định lộ trình: chỉ Core, hay Core cộng Hero. Thử `?facilitator=1` để xem ý chính và điểm kiểm tra.
* [ ] Dặn người học đọc từng yêu cầu phê duyệt công cụ trước khi đồng ý, và chỉ làm việc trong thư mục thực hành.

### Quyền riêng tư và dữ liệu

Trang không gửi yêu cầu mạng nào và không có analytics. Tiến độ được lưu trong `localStorage` của trình duyệt này với khóa `hve-lab:v1` (ngôn ngữ, route, giao diện, ID đã tích và ID đã bỏ qua). Nếu bộ nhớ lưu trữ bị chặn, tiến độ được giữ trong bộ nhớ trong suốt lượt truy cập.

### Ghi công và giấy phép

* [microsoft/hve-core](https://github.com/microsoft/hve-core) (MIT) cung cấp HVE Core, các plugin và tài liệu mà bài lab này dạy. Các lệnh và tên được đối chiếu với tài liệu của dự án này.
* Định dạng lấy cảm hứng từ bài lab [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot). Nội dung ở đây là bản gốc, không sao chép từ đó.
* Dự án này là tài liệu workshop do cộng đồng biên soạn và không phải sản phẩm chính thức của Microsoft hay GitHub. Hãy đổi cách diễn đạt về mối liên hệ trong `content/ui.js` (`footerAttribution`) và ở đây nếu tổ chức của bạn cần cách diễn đạt khác.
* Phát hành theo giấy phép MIT; xem [LICENSE](LICENSE).
