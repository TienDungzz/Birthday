# The Garden of Wishes — Khu vườn điều ước

Người nhận gieo một hạt giống, chăm cây, khám phá ký ức và gửi gắm điều ước. Khi cây nở hoa, họ nhận được bức thư sinh nhật.

**Phạm vi** — Chỉ triển khai [The Secret Garden — Khu vườn bí mật](ideas.md) xuyên suốt sáu chương. Đã có khung kỹ thuật. Đã duyệt concept v2 cho màn hình mở đầu.

## Hành trình người nhận

| Chương | Người nhận làm gì? | Phản hồi của khu vườn |
| --- | --- | --- |
| 1. Hạt giống | Chạm vào hạt sáng | Hạt vùi xuống đất, một đám mây xuất hiện |
| 2. Nảy mầm | Đưa mây đến hạt và tạo mưa | Mầm cây nhú lên giữa cỏ non |
| 3. Trưởng thành | Gọi nắng, tạo gió và thu đốm sáng | Thân vươn cao, cành phân nhánh, lá mở ra |
| 4. Ký ức | Mở các quả cầu trên cành | Hiện ảnh hoặc lời nhắn, quả đã xem giữ quầng sáng |
| 5. Điều ước | Nhấn giữ hoặc chọn nút gửi điều ước | Trời tối dần, ánh sáng lan từ rễ đến nụ hoa |
| 6. Nở hoa | Đọc thư và chọn xem lại | Camera lùi ra, hoa bung nở và tên người nhận hiện lên |

## Phase 0 — Nền tảng đã có

- [x] Cảnh ngôi sao mẫu trong `src/scene.ts`, kết xuất và xử lý con trỏ trong `src/main.ts`.
- [x] Đã chạy thành công `npm test`, `npm run build` và `npm run test:browser` cho cảnh mẫu ở 1280×800 và 390×844.
- Các kết quả này chỉ áp dụng cho cảnh mẫu. Xem [AGENTS.md](AGENTS.md) để chạy lại.

## Phase 1 — Chốt hình ảnh và bố cục (đã hoàn thành)

**Mockup** — [Hạt giống v1](art/references/seed-v1.png) chỉ dùng để tham khảo hạt vàng và độ chi tiết. Bố cục đảo nổi đã bị loại. [Hạt giống v2](art/references/seed-v2.png) là bản dọc của Khu vườn bí mật, đã duyệt về hướng mỹ thuật. Hai bố cục Hạt giống đã duyệt gồm [desktop](art/references/seed-desktop.png) và [mobile](art/references/seed-mobile.png).

**02 — Nảy mầm v1** · [Desktop](art/references/sprout-desktop.png) và [mobile](art/references/sprout-mobile.png) đã được duyệt. Hai ảnh minh họa khoảnh khắc mưa rơi sau khi người nhận nhấp hoặc chạm vào mây. Mầm cây nhú lên tại vị trí gieo hạt.

**03 — Trưởng thành v1** · [Desktop](art/references/growth-desktop.png) và [mobile](art/references/growth-mobile.png) đã được duyệt. Sau cơn mưa, nắng xuyên qua tán cây và gió cuốn lá quanh thân. Đề xuất cho người nhận thu ba đốm sáng để cây lần lượt vươn cao, phân cành và mở tán trước chương Ký ức.

**04 — Ký ức v1** · [Desktop](art/references/memories-desktop.png) và [mobile](art/references/memories-mobile.png) đã được duyệt. Lúc hoàng hôn, ba quả cầu trên cành gợi ý ảnh kỷ niệm, lời nhắn và món quà. Đây là bố cục trước khi mở ký ức.

**04A–C — Mở ký ức v1** · Đã duyệt cả ba nội dung trên desktop và mobile. Ảnh biển, lời cảm ơn và mặt dây chuyền hoa anh đào là nội dung minh họa. Nút đóng và “Về lại khu vườn” cùng đưa người nhận về cây, giữ dấu đã xem.

| Kỷ vật | Máy tính | Điện thoại |
| --- | --- | --- |
| Ngày bên biển | [desktop](art/references/memory-photo-desktop.png) | [mobile](art/references/memory-photo-mobile.png) |
| Gửi bạn | [desktop](art/references/memory-letter-desktop.png) | [mobile](art/references/memory-letter-mobile.png) |
| Món quà nhỏ | [desktop](art/references/memory-gift-desktop.png) | [mobile](art/references/memory-gift-mobile.png) |

**05 — Điều ước v1** · [Desktop](art/references/wish-desktop.png) và [mobile](art/references/wish-mobile.png) đã được duyệt. Khi người nhận nhấn giữ ngôi sao, vòng tiến độ sáng dần và ánh vàng lan từ rễ lên cành. Nụ hoa vẫn khép cho đến chương Nở hoa.

**06 — Nở hoa v1** · [Desktop](art/references/bloom-desktop.png) và [mobile](art/references/bloom-mobile.png) là hai bản cũ để đối chiếu. Ánh vàng lan tới ngọn, hoa hồng phấn bung nở dưới trời sao. Tên “An” minh họa vị trí tên người nhận. Nút “Mở thư” dẫn đến thư sinh nhật cuối hành trình.

**06 — Nở hoa v2, phương án C** · Đã duyệt [dáng cây chung](art/references/tree-c.png). [Desktop](art/references/bloom-c-desktop.png) và [mobile](art/references/bloom-c-mobile.png) dùng cùng một ảnh trong [mẫu bố cục](art/references/bloom-c.html). Phần nền mờ chỉ phục vụ đối chiếu. Khi áp dụng cho chương 03–06, giữ chung cấu trúc phân cành theo từng giai đoạn trên mọi thiết bị, chỉ đổi camera và giao diện.

**Chuẩn tạo hình 03–06** · Ưu tiên mẫu C khi dáng cây trong các ảnh v1 khác nhau. Giữ thân cong chữ S, rễ xòe, cành thấp vươn sang trái và ngọn lệch phải. Chương 03 phát triển theo các nhánh này. Chương 04 neo quả cầu vào cành. Chương 05 và 06 dùng cùng vị trí nụ và hoa.

### Bộ C — Đã duyệt bố cục 03–06A

[Mẫu tương tác 2D](art/references/garden-c/index.html) dùng cùng ảnh cho hai hướng màn hình trong từng chương. Nền mờ mở rộng chỉ dùng để đối chiếu. Các lớp mở ký ức 04A–C dùng lại ảnh mẫu đã duyệt.

| Màn hình | Desktop | Mobile |
| --- | --- | --- |
| 03 Trưởng thành | [Ngang](art/references/garden-c/growth-desktop.png) | [Dọc](art/references/garden-c/growth-mobile.png) |
| 04 Ký ức | [Ngang](art/references/garden-c/memories-desktop.png) | [Dọc](art/references/garden-c/memories-mobile.png) |
| 05 Điều ước | [Ngang](art/references/garden-c/wish-desktop.png) | [Dọc](art/references/garden-c/wish-mobile.png) |
| 06 Nở hoa | [Ngang](art/references/garden-c/bloom-desktop.png) | [Dọc](art/references/garden-c/bloom-mobile.png) |
| 06A Thư sinh nhật | [Ngang](art/references/garden-c/letter-desktop.png) | [Dọc](art/references/garden-c/letter-mobile.png) |

Thư dùng tên An và lời hẹn đi biển minh họa. Ngắm hoa đóng thư. Xem lại khởi động lại bản mẫu từ chương 03.


- [x] Phác ba khung hình chính gồm hạt giống dưới nắng sớm, cây trưởng thành lúc hoàng hôn và tán hoa phát sáng ban đêm.
- [x] Đặt cây trên nền đất giữa vườn, dùng lối đá và cổng vòm phủ tử đằng để tạo chiều sâu. Chừa khoảng trống cho lời dẫn và thư. Kiểm tra cả màn hình dọc và ngang.
- [x] Ghi đường dẫn mẫu, phiên bản và lựa chọn đã được duyệt tại mục này.

**Hoàn thành khi** người dùng xác nhận mẫu và có thể nhận ra điểm tương tác chính ở từng khung hình.

- [x] Duyệt [mẫu điện thoại](mobile-feasibility.md) và kiểm tra bố cục ngang.

**Kiểm tra khi chốt Phase 1** — Vitest, kiểm tra kiểu, build và kiểm thử trình duyệt của cảnh mẫu đều đạt. Đã chạy lại luồng 2D từ chương 03 đến mở thư và xem lại trên Chromium ở 1280×720 và 390×844. Kiểm tra hiệu năng 3D trên thiết bị thật thuộc các phase sau.

## Phase 2 — Dựng khu vườn và camera

- [x] Dùng nền WebP, [hạt Blender](art/models/seed.blend) và [cây Blender](art/models/tree.blend) theo mẫu C. Mục tiêu chất lượng hình ảnh từ 8/10 khi duyệt trên desktop và mobile. Hạt xoay, nhấp nhô và vùi xuống đất khi gieo. Camera lùi ra khi cây lớn và hoa nở trong bản thử tải.

**Đang thực hiện** — Đã có camera cận hạt và toàn cây, nền vườn tĩnh, ụ đất 3D và cảnh thử tải. Chromium dùng SwiftShader ghi nhận 7 lượt vẽ với 22.360 tam giác ở cảnh hạt, 12 lượt với 108.358 tam giác ở cảnh 900 hoa. Bảy kiểm thử, build và chuyển cảnh trên Chromium đạt, gồm xoay ngang 844×390 và giảm chuyển động. [Ảnh đối chiếu desktop và mobile](art/reviews/tree-refined.webp). Đã thêm ánh sáng đêm, sao và cánh hoa. Còn cần duyệt hình ảnh và đo trên điện thoại thật.

- [x] Đo mỗi cảnh 60 giây trên Chromium SwiftShader. Dung lượng trong ngân sách, thời gian khung hình vượt mục tiêu. Xem [kết quả](mobile-feasibility.md).
- [ ] Đo cảnh mở đầu và thử tải cảnh hoa nở theo [tiêu chí trên điện thoại](mobile-feasibility.md) trước khi dựng chi tiết toàn bộ khu vườn.

- [x] Thay ngôi sao bằng địa hình, bầu trời, ánh sáng và vị trí trồng cây theo mẫu đã duyệt.
- [x] Thiết lập góc cận hạt giống, góc toàn cây và vùng hiển thị lời chúc. Cập nhật kiểm thử trình duyệt theo cảnh mới.

**Hoàn thành khi** đổi kích thước hoặc xoay màn hình vẫn thấy mục tiêu và đọc được lời dẫn.

## Phase 3 — Tạo quá trình sinh trưởng

**Đang thử nghiệm** — Hạt v3 giữ bố cục đã duyệt, bổ sung gân nổi, nụ vàng và ánh sáng đáy. Cần duyệt lại hạt và chuyển động từ mầm sang cây C. Các cảnh dừng sau mỗi bước. Chưa nghiệm thu trên điện thoại thật.

Đã kiểm tra 9 bài Vitest, build và cả năm cảnh trên Chromium ở [desktop](art/reviews/growth-desktop.webp) và [mobile giả lập](art/reviews/growth-mobile.webp), gồm xoay ngang, giảm chuyển động và xem lại.

- [ ] Đối chiếu gốc, điểm phân cành và ngọn với mẫu C trên khung dọc và ngang. Giữ nguyên tỷ lệ cây khi đổi kích thước cửa sổ.

- [x] Tách trạng thái chương khỏi mã vẽ Three.js. Kiểm thử thứ tự chuyển chương, thao tác lặp và đặt lại.
- [ ] Dựng các trạng thái hạt, mầm, thân, cành, lá và nụ. Giữ gốc cố định và dành điểm neo cho ký ức.

**Hoàn thành khi** có thể chạy lại quá trình lớn lên mà cây không nhảy vị trí hoặc sinh thêm bản sao.

## Phase 4 — Tương tác với thiên nhiên

- [ ] Kết nối thao tác gieo hạt, tưới nước, gọi nắng và tạo gió với tiến trình. Thử thêm bướm và đốm sáng làm gợi ý.
- [ ] Cung cấp nút thay thế thao tác kéo, hỗ trợ bàn phím và xử lý khi ngón tay rời màn hình giữa chừng.

**Hoàn thành khi** có thể đi từ hạt đến cây trưởng thành bằng chuột, cảm ứng hoặc bàn phím mà không bị kẹt.

## Phase 5 — Ký ức và cá nhân hóa

- [ ] Tách tên, danh sách ký ức, ảnh tùy chọn và thư cuối khỏi mã dựng cảnh. Dùng dữ liệu mẫu trong kiểm thử.
- [ ] Khi mở một ký ức, tạm dừng thao tác với cây. Khi đóng, trả tiêu điểm và giữ dấu đã đọc.

**Hoàn thành khi** mở lại ký ức không tăng tiến độ hai lần, ảnh lỗi vẫn đọc được lời nhắn và thiệp không có ký ức vẫn tới được bước ước nguyện.

## Phase 6 — Điều ước và nở hoa

- [ ] Chuyển hoàng hôn sang đêm, thêm đom đóm và ánh sáng chạy dọc cành. Cho phép hủy nhấn giữ và thử lại.
- [ ] Đồng bộ hoa nở, camera và thư. Hỗ trợ giảm chuyển động, đọc thư ngay và xem lại từ đầu.

**Hoàn thành khi** mỗi lượt gửi điều ước chỉ kích hoạt một lần nở hoa và người nhận luôn đọc được thư.

## Phase 7 — Kiểm thử và phát hành

- [ ] Thử âm thanh thiên nhiên sau tương tác đầu tiên, có nút tắt âm. Đo tốc độ khung hình và bộ nhớ lúc hoa nở trước khi điều chỉnh số hạt và mật độ hoa.
- [ ] Kiểm tra cả sáu chương trên Chromium và điện thoại thật. Thử tải lại, xem lại, giảm chuyển động và đọc thiệp bằng HTML khi thiếu WebGL 2.
- [ ] Chạy bộ kiểm thử, kiểm tra bản dựng bằng `npm run preview` và ghi kết quả cùng các hạn chế còn lại vào [CHANGELOG.md](CHANGELOG.md).

**Hoàn thành khi** bản dựng đã qua kiểm tra từ gieo hạt đến đọc thư, có kết quả trên thiết bị thật và phương án quay về bản trước khi phát hành.
