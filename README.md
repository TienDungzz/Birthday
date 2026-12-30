# Birthday — Khu vườn điều ước

**The Garden of Wishes** là dự án thiệp sinh nhật 3D tương tác trên trình duyệt, xây dựng bằng Three.js, TypeScript và Vite. Trong trải nghiệm dự kiến, người nhận sẽ gieo hạt, chăm cây, mở những ký ức trên cành và gửi điều ước. Khi cây nở hoa, bức thư sinh nhật sẽ hiện ra.

**Tiến độ** — Đã hoàn thành Phase 0 và Phase 1. Bộ mockup 2D đã được duyệt. Bản chạy hiện tại hiển thị một ngôi sao 3D và dòng chữ “Happy Birthday”. Di chuyển con trỏ để xoay ngôi sao. Phase 1 đã chọn **The Secret Garden — Khu vườn bí mật** làm bối cảnh duy nhất. [Ba ý tưởng khu vườn](ideas.md) ghi lại lựa chọn này và hai phương án tham khảo.

## Chạy thử

Cần Node.js `^20.19.0 || >=22.12.0`, npm và trình duyệt hỗ trợ WebGL 2. Chạy các lệnh sau từ thư mục chứa [package.json](package.json).

```sh
npm ci
npm run dev -- --host 127.0.0.1 --strictPort
```

Mở địa chỉ Vite hiển thị trong terminal. Giữ máy chủ chạy trên cổng 5173 nếu muốn kiểm thử trình duyệt.

## Kiểm thử và tạo bản dựng

Chạy các lệnh sau trong terminal thứ hai, cũng từ thư mục gốc dự án.

| Lệnh | Mục đích |
| --- | --- |
| `npm test` | Kiểm tra tâm và độ dày của ngôi sao bằng Vitest |
| `npm run test:browser` | Dùng Playwright và Chromium để kiểm tra phản hồi khi di chuyển con trỏ ở 1280×800 và 390×844 |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |
| `npm run build` | Kiểm tra kiểu rồi tạo bản dựng trong `dist/` |
| `npm run preview` | Xem thử bản dựng sau khi chạy `npm run build` |

Kiểm thử trình duyệt dùng Chromium đã cài trên máy. Nếu tệp thực thi nằm ngoài `/usr/bin/chromium`, hãy đặt biến môi trường `CHROMIUM_PATH` trỏ tới tệp đó.

## Tìm hiểu dự án

- [src/main.ts](src/main.ts) khởi tạo camera, xử lý thay đổi kích thước và chuyển động con trỏ.
- [src/scene.ts](src/scene.ts) tạo hình học và vật liệu của ngôi sao.
- [Kế hoạch triển khai](implementation-plan.md) mô tả sáu chương và tiêu chí hoàn thành từng giai đoạn.
- [Quy tắc làm việc](AGENTS.md) hướng dẫn quản lý nhánh, duyệt thiết kế và kiểm tra thay đổi.
- [Nhật ký thay đổi](CHANGELOG.md) ghi lại những gì đã thực hiện.

## Duyệt mẫu cây C

Sau khi chạy Vite, mở đường dẫn `/art/references/garden-c/index.html` để thử các chương 03–06A. Thêm `#letter` để đọc thẳng thư mẫu. [Xem các bố cục](implementation-plan.md).
