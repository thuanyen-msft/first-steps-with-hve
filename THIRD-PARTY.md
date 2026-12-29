# Third-party material · Tài liệu của bên thứ ba

**English** · [Tiếng Việt](#tiếng-việt)

This lab builds on two projects. This file records what was taken from each, where it came from, and under which license. The lab itself is released under the MIT License (see [LICENSE](LICENSE)).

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
| What | The commands, skill names, plugin names, canvas behavior, and role descriptions that the lab teaches. They are quoted or summarized by this lab, not copied in bulk. |
| Source | [microsoft/hve-core](https://github.com/microsoft/hve-core) and its documentation |
| License | MIT |
| Checked | Each fact has a source URL and a `verified` date in `content/refs.js`. Where the HVE documents disagree, the step says so and is labelled Alpha. |

This lab is community workshop material. It is not an official Microsoft or GitHub product.

## Format inspiration

The step-by-step format is inspired by the [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot) lab. No content or code was copied from it.

---

## Tiếng Việt

[English](#third-party-material--tài-liệu-của-bên-thứ-ba) · **Tiếng Việt**

Bài lab này dựa trên hai dự án. Tệp này ghi lại đã lấy gì từ mỗi dự án, lấy từ đâu và theo giấy phép nào. Bản thân bài lab được phát hành theo giấy phép MIT (xem [LICENSE](LICENSE)).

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
| Nội dung | Các lệnh, tên skill, tên plugin, hành vi của canvas và mô tả vai trò mà bài lab dạy. Bài lab trích dẫn hoặc tóm tắt chúng, không sao chép hàng loạt. |
| Nguồn | [microsoft/hve-core](https://github.com/microsoft/hve-core) và tài liệu của nó |
| Giấy phép | MIT |
| Đã kiểm tra | Mỗi thông tin có URL nguồn và ngày `verified` trong `content/refs.js`. Khi các tài liệu HVE mâu thuẫn nhau, bước sẽ nói rõ và được gắn nhãn Alpha. |

Bài lab này là tài liệu workshop do cộng đồng biên soạn. Nó không phải sản phẩm chính thức của Microsoft hay GitHub.

### Cảm hứng về định dạng

Định dạng từng bước lấy cảm hứng từ bài lab [First Steps with GitHub Copilot](https://github.com/jamesmontemagno/first-steps-with-github-copilot). Không có nội dung hay mã nào được sao chép từ đó.
