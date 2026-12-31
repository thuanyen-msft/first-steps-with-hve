# Third-party material · Tài liệu của bên thứ ba

**English** · [Tiếng Việt](#tiếng-việt)

This file distinguishes reused assets from reference material for the two workshops. The site's own code and content are released under the [MIT License](LICENSE).

## Cue modern design tokens

| | |
|---|---|
| What | `assets/cue-tokens.css`: the colors, shadows, radii, and type tokens of the Cue modern design. `styles.css` uses them through `var(--cm-*)` and contains no literal colors. |
| Source | [thuanyen-msft/cue](https://github.com/thuanyen-msft/cue), file `design/cue-modern/tokens.css` |
| License | MIT, as declared in the `license` field of the Cue repository manifest (`Cargo.toml`) |
| Copied | 2026-12-29; only attribution metadata in the header changed, and the token values are unchanged |
| Copyright line | Copyright (c) 2026 ThuanYen |

The design approach (one material, restrained depth, accent for intent only, contrast and depth controls) follows the Cue modern design-taste guidance in the same repository. No other Cue code or artwork is included.

To refresh the tokens, copy the file again from the source, keep the header comment, and run `node scripts/check-contrast.mjs`.

## HVE Core

| | |
|---|---|
| What | The commands, skill names, plugin names, example requests, canvas behavior, and role descriptions that the lab teaches. They are quoted or summarized by this lab, not copied in bulk. |
| Source | [microsoft/hve-core](https://github.com/microsoft/hve-core) and its documentation |
| License | MIT |
| Checked | Each fact has a source URL and a `verified` date in `content/refs.js`. Where the HVE documents disagree, the step says so and is labelled Alpha. |

This lab is community workshop material. It is not an official Microsoft or GitHub product.

## Screenshot of the HVE canvas

`assets/shots/m8-canvas.jpg` and `assets/shots/m8-review.jpg` are screenshots of the HVE Core RPI Workflow canvas, and `assets/shots/m9-review.jpg` of the HVE Core Code Review canvas (MIT, [microsoft/hve-core](https://github.com/microsoft/hve-core)), showing this lab's own practice session. They are reproduced to show learners what the canvases look like. The other files in `assets/shots/` show the Contoso Workshop Assistant built during the practice run.

## Asia Partners workshop methodology

The [HVE Innovation Partner Workshop](https://github.com/asiapartners/hve-innovation/blob/596b425fa46172d7db54814b902c7eb5e1dc848f/docs/getting-started/partner-workshop.md#sample-scenario) and its companion guides inform the financial services scenario, agenda, role assignments and handoff process. `content/refs.js` links to the reviewed revision, `596b425fa46172d7db54814b902c7eb5e1dc848f`. This site supplies original Contoso exercises, prompts, synthetic records and illustrations. It does not redistribute the upstream guides, code or publishing coaches. The site's MIT license does not cover that external material.

## Format inspiration

The step-by-step format is inspired by the [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot) lab. No content or code was copied from it.

---

## Tiếng Việt

[English](#third-party-material--tài-liệu-của-bên-thứ-ba) · **Tiếng Việt**

Tệp này phân biệt tài nguyên dùng lại với tài liệu tham khảo của hai workshop. Mã và nội dung do trang tự biên soạn được phát hành theo [giấy phép MIT](LICENSE).

### Design token Cue modern

| | |
|---|---|
| Nội dung | `assets/cue-tokens.css`: các token màu, bóng đổ, bo góc và kiểu chữ của thiết kế Cue modern. `styles.css` dùng chúng qua `var(--cm-*)` và không chứa màu viết cứng. |
| Nguồn | [thuanyen-msft/cue](https://github.com/thuanyen-msft/cue), tệp `design/cue-modern/tokens.css` |
| Giấy phép | MIT, theo trường `license` trong manifest của repository Cue (`Cargo.toml`) |
| Ngày sao chép | 2026-12-29; chỉ metadata ghi công trong header thay đổi, giá trị token được giữ nguyên |
| Dòng bản quyền | Copyright (c) 2026 ThuanYen |

Cách tiếp cận thiết kế (một chất liệu, độ nổi vừa phải, màu nhấn chỉ dành cho ý định, các điều khiển độ tương phản và độ nổi) theo hướng dẫn design-taste của Cue modern trong cùng repository. Không có mã hay hình ảnh nào khác của Cue được đưa vào.

Để làm mới các token, sao chép lại tệp từ nguồn, giữ phần chú thích đầu tệp, rồi chạy `node scripts/check-contrast.mjs`.

### HVE Core

| | |
|---|---|
| Nội dung | Các lệnh, tên skill, tên plugin, yêu cầu mẫu, hành vi của canvas và mô tả vai trò mà bài lab dạy. Bài lab trích dẫn hoặc tóm tắt chúng, không sao chép hàng loạt. |
| Nguồn | [microsoft/hve-core](https://github.com/microsoft/hve-core) và tài liệu của nó |
| Giấy phép | MIT |
| Đã kiểm tra | Mỗi thông tin có URL nguồn và ngày `verified` trong `content/refs.js`. Khi các tài liệu HVE mâu thuẫn nhau, bước sẽ nói rõ và được gắn nhãn Alpha. |

Bài lab này là tài liệu workshop do cộng đồng biên soạn. Nó không phải sản phẩm chính thức của Microsoft hay GitHub.

### Ảnh chụp canvas HVE

`assets/shots/m8-canvas.jpg` và `assets/shots/m8-review.jpg` là ảnh chụp canvas RPI Workflow, còn `assets/shots/m9-review.jpg` là ảnh chụp canvas Code Review của HVE Core (MIT, [microsoft/hve-core](https://github.com/microsoft/hve-core)), đang hiển thị phiên thực hành của chính bài lab này. Ảnh được dùng để người học thấy các canvas trông như thế nào. Các tệp khác trong `assets/shots/` chụp Contoso Workshop Assistant được xây trong lượt thực hành.

### Phương pháp workshop của Asia Partners

[HVE Innovation Partner Workshop](https://github.com/asiapartners/hve-innovation/blob/596b425fa46172d7db54814b902c7eb5e1dc848f/docs/getting-started/partner-workshop.md#sample-scenario) và các hướng dẫn đi kèm là nguồn tham khảo về tình huống dịch vụ tài chính, lịch trình, phân vai và bàn giao. `content/refs.js` liên kết tới phiên bản đã đối chiếu `596b425fa46172d7db54814b902c7eb5e1dc848f`. Bài tập Contoso, prompt, hồ sơ giả lập và hình minh họa do trang này biên soạn. Trang không phân phối lại hướng dẫn, mã hay coach đăng bán của dự án nguồn. Giấy phép MIT của trang không áp dụng cho tài liệu bên ngoài đó.

### Cảm hứng về định dạng

Định dạng từng bước lấy cảm hứng từ bài lab [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot). Không có nội dung hay mã nào được sao chép từ đó.
