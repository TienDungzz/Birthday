# Quy tắc làm việc với dự án Birthday

Áp dụng cho toàn bộ kho mã.

## Commit đúng nhánh

- Xác định nhánh làm việc theo yêu cầu của người dùng hoặc nhiệm vụ được giao.
- Ngay trước mỗi commit, chạy `git branch --show-current` và `git status -sb`. Kiểm tra các thay đổi sẽ commit bằng `git diff --cached`.
- Chỉ commit khi nhánh hiện tại khớp với nhánh làm việc và các thay đổi thuộc phạm vi nhiệm vụ. Không mặc định chọn `main`.
- Nếu chưa xác định được nhánh, đang ở trạng thái detached HEAD hoặc đang đứng sai nhánh, giữ nguyên các thay đổi và làm rõ nhánh cần dùng trước khi commit.

## Giới hạn độ dài hàm

- Mỗi hàm tối đa **60 dòng**, áp dụng cả cho phương thức, hàm mũi tên và callback.
- Đếm từ dòng khai báo đến dòng kết thúc hàm, tính cả hai đầu, dòng trống và chú thích bên trong.
- Nếu vượt giới hạn, tách các phần có nhiệm vụ riêng thành hàm nhỏ có tên rõ nghĩa. Không gộp nhiều câu lệnh vào một dòng để giảm số dòng.

## Cập nhật nhật ký

- Khi thay đổi dự án, ghi tóm tắt nội dung đã thực hiện vào `CHANGELOG.md` trong cùng đợt thay đổi.
- Dùng tiêu đề `## YYYY-MM-DD` theo ngày thực hiện, xếp ngày mới nhất ở trên. Nếu đã có mục cùng ngày, thêm thay đổi mới vào đầu mục đó.
- Phân biệt thay đổi tài liệu với tính năng đã triển khai.

## Duyệt cảnh trước khi dựng 3D

- Đọc [kế hoạch triển khai](implementation-plan.md) trước khi bắt đầu. Kiểm tra phiên bản và trạng thái duyệt ở Phase 1.
- Chỉ dựng cảnh chính thức theo mẫu đã được người dùng xác nhận. Trong lúc chờ duyệt, dùng sơ đồ, ảnh tham khảo và mockup 2D để thử tạo hình.
- Khi đổi mẫu, ghi lại phiên bản và những phần cần kiểm tra lại trong kế hoạch.
- Với chương 03–06, dùng chung [mẫu cây C đã duyệt](art/references/tree-c.png) cho desktop và mobile. Điều chỉnh camera và giao diện theo màn hình, không kéo giãn cây.

## Quy trình nhánh theo phase

- Khi kho đã có nhánh chính, tạo nhánh `phase/<số>` từ `main` đã đồng bộ. Nếu kho chưa có commit, giữ nguyên nhánh hiện tại cho đến khi xác định nhánh khởi tạo.
- Khi đạt tiêu chí hoàn thành, cập nhật tiến độ và kết quả kiểm tra trong kế hoạch. Thực hiện commit, push và merge theo phạm vi người dùng đã cho phép. Xác minh nhánh từ xa sau khi đẩy và trước khi tách nhánh tiếp theo.

## Kiểm tra

- Với thay đổi mã nguồn, chạy `npm test` và `npm run build` (bao gồm kiểm tra TypeScript).
- Với thay đổi tương tác, chạy `npm run dev -- --host 127.0.0.1 --strictPort` rồi chạy `npm run test:browser` ở terminal khác. Cập nhật kịch bản kiểm thử khi thay cảnh mẫu.
- Với tài liệu, kiểm tra đường dẫn, tên lệnh và sự nhất quán giữa kế hoạch và [nhật ký](CHANGELOG.md).
