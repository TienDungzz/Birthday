# Birthday — Khu vườn điều ước

**The Garden of Wishes** là dự án thiệp sinh nhật 3D tương tác trên trình duyệt, xây dựng bằng Three.js, TypeScript và Vite. Trong trải nghiệm dự kiến, người nhận sẽ gieo hạt, chăm cây, mở những ký ức trên cành và gửi điều ước. Khi cây nở hoa, bức thư sinh nhật sẽ hiện ra.

**Tiến độ** — Đã hoàn thành Phase 0 và Phase 1. Bộ mockup 2D đã được duyệt. Phase 3 đang thử các bước sinh trưởng. Gieo hạt rồi chọn “Đón nắng”, “Để cây lớn lên” và “Đánh thức hoa” để đi qua mầm, cây non, cây có nụ và cây nở hoa. Chọn “Về hạt giống” để quay lại. Phase 1 đã chọn **The Secret Garden — Khu vườn bí mật** làm bối cảnh duy nhất. [Ba ý tưởng khu vườn](ideas.md) ghi lại lựa chọn này và hai phương án tham khảo.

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
| `npm test` | Kiểm tra khung hình của hạt và cây ở bốn tỷ lệ màn hình |
| `npm run test:browser` | Dùng Playwright và Chromium để kiểm tra chuyển cảnh bằng chuột và cảm ứng giả lập ở 1280×720 và 390×844, sau đó đổi sang 844×390 |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |
| `npm run build` | Kiểm tra kiểu rồi tạo bản dựng trong `dist/` |
| `npm run preview` | Xem thử bản dựng sau khi chạy `npm run build` |

Kiểm thử trình duyệt dùng Chromium đã cài trên máy. Nếu tệp thực thi nằm ngoài `/usr/bin/chromium`, hãy đặt biến môi trường `CHROMIUM_PATH` trỏ tới tệp đó.

## Tìm hiểu dự án

- [src/main.ts](src/main.ts) khởi tạo camera, xử lý thay đổi kích thước và chuyển động con trỏ.
- [src/scene.ts](src/scene.ts) tạo hạt, mặt đất và quầng sáng. [src/tree.ts](src/tree.ts) dựng cây thử tải theo dáng C.
- [Kế hoạch triển khai](implementation-plan.md) mô tả sáu chương và tiêu chí hoàn thành từng giai đoạn.
- [Quy tắc làm việc](AGENTS.md) hướng dẫn quản lý nhánh, duyệt thiết kế và kiểm tra thay đổi.
- [Nhật ký thay đổi](CHANGELOG.md) ghi lại những gì đã thực hiện.

## Duyệt mẫu cây C

Sau khi chạy Vite, mở đường dẫn `/art/references/garden-c/index.html` để thử các chương 03–06A. Thêm `#letter` để đọc thẳng thư mẫu. [Xem các bố cục](implementation-plan.md).

## Xem từng cảnh và đo hiệu năng

Mở `/?qa` để xem số lượt vẽ, số tam giác và phân vị 95 của khoảng cách giữa tối đa 120 khung hình gần nhất. Dùng `/?qa&view=bloom` để mở thẳng cảnh hoa. Chờ đủ khung hình trước khi so sánh. Tắt chế độ giảm chuyển động khi đo vì chế độ này dừng vòng lặp vẽ.

Hạt, ụ đất, đốm sáng và cây dùng Three.js. Hậu cảnh gồm vườn và bầu trời dùng ảnh WebP tĩnh. Mỗi lần nhấn chỉ tiến một bước. Bốn chuyển cảnh dài tổng cộng 13 giây, chưa gồm thời gian chờ thao tác. Giảm chuyển động giữ đủ các bước và bỏ qua hoạt ảnh. Dùng `/?view=sprout`, `/?view=sapling` và `/?view=buds` để xem riêng từng giai đoạn. Tưới mưa, thu ký ức và gửi điều ước vẫn ở bản mẫu 2D.

## Hạt giống Blender

[File Blender 4.3](art/models/seed.blend) lưu riêng vỏ, lá, gân lá và đầu cong. [GLB](src/seed.glb) dùng chung cho desktop và mobile. Three.js áp dụng [shader hổ phách](src/kernel.ts) và chuyển động khi chạy. Nếu tải GLB lỗi, cảnh dùng hạt 3D dự phòng trong `src/scene.ts`.

Để dựng lại từ script, chạy `blender -b --python-exit-code 1 -P art/models/seed.py` tại thư mục gốc. Lệnh ghi lại cả file Blender và GLB. Lưu riêng các chỉnh sửa thủ công trước khi chạy.

## Cây C trong Blender

[File Blender](art/models/tree.blend) giữ các đường cong Bézier của thân, rễ, cành và đường sáng. Chạy `blender -b --python-exit-code 1 -P art/models/tree.py` từ thư mục gốc để dựng lại cả file Blender và [GLB](src/tree.glb). Lưu bản chỉnh sửa thủ công trước khi chạy. Tọa độ trong [script](art/models/tree.py) và [cụm hoa](src/tree.ts) dùng chung mẫu C quy về 440 × 440 pixel, gốc tại (220, 314), 56 pixel mỗi đơn vị 3D.

Three.js dùng chung hình học cánh và nhụy cho 900 hoa. [Cảnh đêm](src/night.ts) thêm sao và cánh hoa rơi. Khi bật giảm chuyển động, cánh hoa đứng yên.

### Kiểm tra bản dựng trên Chromium

Chạy `npm run build` rồi `node tests/performance.mjs`. Script dùng Vite Preview tạm thời, ba phiên trình duyệt mới ở 390 × 844, DPR 3 và canvas giới hạn DPR 1,5. Mỗi cảnh chạy 60 giây trên SwiftShader. Xem [cách đọc kết quả](mobile-feasibility.md). Số đo trên máy chủ phụ thuộc vào tải CPU và không đại diện cho GPU điện thoại.

[So sánh desktop và mobile sau khi tinh chỉnh](art/reviews/tree-refined.webp). [Hình học cánh hoa và lá](src/botany.ts) dùng chung giữa các cụm trên tán cây.
