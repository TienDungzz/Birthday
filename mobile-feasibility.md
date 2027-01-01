# The Secret Garden trên điện thoại

## Mẫu mở đầu

![Màn hình dọc 390 × 844](art/references/mobile-390.png)

Chạy `npm run dev` và mở đường dẫn `/art/references/mobile.html` trên máy chủ Vite. [Mẫu HTML](art/references/mobile.html) dùng ảnh tĩnh để duyệt bố cục. Chạm hạt hoặc nút dưới để thử phản hồi. Loa chỉ đổi biểu tượng. Chưa có hoạt cảnh gieo hạt hay âm thanh. Bản chạy chính hiện là cảnh 3D Phase 2.

Chromium giả lập cảm ứng đã qua kiểm tra tại 320×568, 360×800, 390×844 và 430×932 CSS px. Giả lập phần chừa 47 px trên và 34 px dưới bằng CSS. Ba vùng chạm đạt ít nhất 48×48 px, nằm trong vùng an toàn. Chạm giữa hạt đổi lời dẫn, nút dưới đặt lại và loa đổi trạng thái. Cần thử thêm Safari, thanh địa chỉ động, xoay ngang và phóng chữ trên máy thật.

## Khả thi với camera giới hạn

Giữ chi tiết cho hạt, đất gần, hoa tiền cảnh và cây sinh trưởng bằng mô hình 3D. Cổng vòm và hàng cây xa có thể dùng hình học đơn giản với ánh sáng nướng sẵn. Camera chỉ chuyển giữa các góc đã kiểm tra. Xoay tự do sẽ để lộ các mặt thiếu chi tiết. Cần thử riêng chuyển sáng ngày đêm để tránh bóng nắng còn trên vật liệu ban đêm.

| Rủi ro | Thử trước | Nếu vượt ngân sách |
| --- | --- | --- |
| Lá và hoa trong suốt chồng nhiều lớp | Đo thời gian khung hình khi nhìn xuyên bụi hoa | Cắt alpha, giảm số lớp xa, dùng instancing cho hoa lặp |
| Tia nắng, bóng động, bloom | So từng hiệu ứng bật và tắt | Dùng vệt sáng đơn giản, bóng tiếp xúc và quầng sáng cục bộ |
| Cây lớn che kín màn hình | Thử cả tán trưởng thành ngay ở nguyên mẫu | Đổi góc camera và giảm chi tiết cành khuất |
| Mở ảnh ký ức rồi trở về | Lặp ba lượt, xem số texture và geometry còn giữ | Tải ảnh theo nhu cầu, giới hạn kích thước và giải phóng sau khi đóng |

## Số đo và giới hạn

- PNG mẫu nặng 2.609.600 byte. Ảnh 899×1750 khi giải mã RGBA8 cần khoảng 6 MiB trước mipmap. Đây là tài liệu thiết kế. Không đưa PNG này vào gói 3D mặc định.
- Bản dựng Phase 2 có khoảng 1,90 MB tài nguyên trước khi nén. Đề xuất giới hạn 3 MB tải nén đến khi chạm được hạt, tải sau ảnh ký ức và hiệu ứng cuối. 3 MB ở 10 Mbps đã cần khoảng 2,4 giây truyền lý tưởng trước giải mã và biên dịch shader.
- 390×844 ở DPR 3 cần 2,96 triệu pixel mỗi lượt vẽ. DPR 1,5 chỉ cần 0,74 triệu. Giới hạn độ phân giải canvas trước, giữ chữ HTML sắc nét. Một texture RGBA8 2048² có mipmap cần khoảng 21,3 MiB. Giảm dung lượng tệp chưa chắc giảm bộ nhớ GPU. Thử KTX2 theo khả năng thiết bị.
- Thiếu WebGL 2 hoặc mất context kéo dài cần có đường đọc lời chúc bằng HTML. Chỉ bật âm thanh sau thao tác của người nhận.

## Kiểm chứng sau khi duyệt mỹ thuật

Thử trên Android tầm trung dùng Chrome và iPhone dùng Safari. Ghi thiết bị, hệ điều hành, trình duyệt, DPR và chất lượng. Đo tải lạnh ba lần, kiểm tra thời điểm hạt phản hồi được. Chạy cảnh mở đầu và cảnh nở hoa 60 giây mỗi cảnh, lặp sau 5 phút để phát hiện giảm tốc do nhiệt. Ghi phân vị 95 của khoảng cách giữa các khung hình, draw calls và tam giác toàn bộ các lượt vẽ. Đếm tài nguyên bằng renderer.info, tránh coi đó là số byte GPU.

Mục tiêu ban đầu cho máy tầm trung là 95% khung hình trong 33,3 ms và không mất ngữ cảnh qua ba lượt. Nếu không đạt, giảm độ phân giải, hậu kỳ và mật độ lá xa rồi đo lại. Chưa có kết quả FPS thực tế cho khu vườn.

## Đo thử Phase 2 trên Cloud ngày 2027-01-01

Chạy `npm run build` rồi `node tests/performance.mjs`. Chromium SwiftShader trên CPU, cửa sổ 390 × 844, DPR 3, canvas rộng 585 px. Ba phiên mới tải 1.410.292 byte tài nguyên mỗi lần (encodedBodySize, không gồm HTML), thời gian đến khi kiểm tra thấy canvas lần lượt 5,374 / 5,445 / 7,608 giây trên máy chủ nội bộ. Đợt đầu có chạy đồng thời kiểm thử trình duyệt. Các số này phụ thuộc tải máy chủ.

| Cảnh | Khung hình trong khoảng 60 giây | p95 | Lượt vẽ | Tam giác |
| --- | ---: | ---: | ---: | ---: |
| Hạt | 197 | 550 ms | 7 | 22.360 |
| Nở hoa | 48 | 2.183 ms | 12 | 108.358 |

Không ghi nhận mất WebGL trong hai khoảng đo. Cả hai vượt ngưỡng 33,3 ms trên SwiftShader. Cần kiểm tra trên GPU điện thoại thật và lặp lại sau 5 phút trước khi nghiệm thu.
