# Nhật ký thay đổi

## 2027-01-01

- Thêm viền, gân lá, nụ vàng và ánh sáng đáy hạt trong Blender và Three.js. Tách hành trình thành năm cảnh 3D có thể xem lại từng bước, hỗ trợ giảm chuyển động.
- Tinh chỉnh tán cây C với cánh hoa cong, 450 lá, vân thân, rễ phụ và bóng gốc. Nới khung dọc để giữ trọn tán. Thêm kiểm thử hình học và phép đo bản build trên Chromium trong 60 giây mỗi cảnh.
- Thay thân cây thử bằng mô hình Blender theo mẫu C, thêm nhụy hoa, ánh sáng đêm, sao và cánh hoa rơi. Kiểm tra GLB thật ở bốn tỷ lệ màn hình và kiểm tra vùng tiêu đề khi xoay ngang.
- Dựng hạt trong Blender, xuất GLB và thêm shader ánh sáng màu hổ phách. Kiểm thử trình duyệt xác nhận tải đúng mô hình.
- Thêm chuyển động gieo hạt 3D, lùi camera, cây lớn dần và hoa nở trên nền ảnh. Chặn gieo lặp và hỗ trợ giảm chuyển động.
- Cập nhật mô tả bản thử Phase 2 và kiểm thử trình tự chuyển động.

## 2026-12-30

- Bắt đầu Phase 2 trên nhánh phase/2. Thay cảnh sao bằng nguyên mẫu hạt giống và cây nở hoa 3D, thêm thống kê WebGL và cập nhật kiểm thử camera, chuyển cảnh.
- Hoàn tất Phase 1. Đã duyệt bố cục 03–06A theo mẫu C và kiểm tra lại luồng tương tác trên desktop và mobile giả lập.
- Thêm mẫu tương tác 2D theo cây C, thư sinh nhật 06A và 10 ảnh đối chiếu. Đã thử luồng từ chương 03 đến mở thư và xem lại trên Chromium ở 1280×720 và 390×844.
- Chốt [mẫu cây C](art/references/tree-c.png) làm chuẩn cho chương 03–06 trên cả desktop và mobile.
- Thêm dáng cây C và hai bố cục Nở hoa v2 dùng chung ảnh. Kiểm tra khung cây ở 320×568, 390×844, 768×1024 và 1280×720.
- Đã duyệt hai mockup Điều ước v1. Thêm bản Nở hoa v1 cho desktop và mobile với lời chúc cá nhân hóa và nút “Mở thư”.
- Đã duyệt sáu mockup mở ký ức 04A–C. Thêm mockup Điều ước v1 cho desktop và mobile ở trạng thái đang nhấn giữ.
- Đã duyệt màn hình Ký ức v1. Bổ sung sáu mockup mở ảnh, thư và quà trên desktop và mobile.
- Đã duyệt Trưởng thành v1 trên desktop và mobile. Thêm hai mockup Ký ức v1 trong cảnh hoàng hôn.
- Thêm mockup Trưởng thành v1 cho [desktop](art/references/growth-desktop.png) và [mobile](art/references/growth-mobile.png) với ba đốm sáng quanh cây.
- Đã duyệt mockup 02 — Nảy mầm v1 trên desktop và mobile.
- Ghi nhận cả hai bố cục Hạt giống đã duyệt. Thêm mockup Nảy mầm v1 cho [desktop](art/references/sprout-desktop.png) và [mobile](art/references/sprout-mobile.png).
- Ghi nhận concept Khu vườn bí mật đã duyệt và thêm hai mockup Hạt giống cho [desktop](art/references/seed-desktop.png) và [mobile](art/references/seed-mobile.png).
- Thêm [mẫu di động và đánh giá khả thi](mobile-feasibility.md), kiểm tra bố cục và cảm ứng trên bốn kích thước giả lập.
- Thêm [mockup Hạt giống v2](art/references/seed-v2.png) với lối đá, cổng tử đằng và khoảng đất gieo hạt trong Khu vườn bí mật.
- Lưu [ba ý tưởng khu vườn](ideas.md). Chốt The Secret Garden làm bối cảnh duy nhất và thay bố cục đảo nổi trong kế hoạch Phase 1.
- Thêm [mockup Hạt giống v1](art/references/seed-v1.png) cho màn hình mở đầu trên điện thoại. Bản nháp đang chờ duyệt.
- Bổ sung [README.md](README.md) với hướng dẫn chạy cảnh mẫu, kiểm thử và tạo bản dựng.
- Thêm quy tắc làm việc trong [AGENTS.md](AGENTS.md) và [kế hoạch triển khai](implementation-plan.md) cho **The Garden of Wishes — Khu vườn điều ước**. Sáu chương của khu vườn đang ở bước thiết kế.
- Khởi tạo khung thiệp bằng TypeScript, Three.js và Vite. Cảnh mẫu có ngôi sao 3D xoay theo con trỏ và dòng chữ “Happy Birthday”.
- Thêm kiểm thử hình học bằng Vitest và kiểm thử tương tác bằng Playwright trên Chromium ở hai kích thước màn hình.
