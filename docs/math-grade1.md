# Toán lớp 1 — nền tảng cộng, trừ

Bản triển khai đầu tiên: 40 bài luyện ngắn, 10 câu mỗi bài, tổng 400 câu.
Bài luyện do dự án biên soạn, bám mạch số và phép tính của Toán 1 Kết nối tri thức với cuộc sống và yêu cầu CTGDPT 2018. Số bài trên web là số bài luyện riêng, không phải số bài trong SGK. Đây là chặng cộng, trừ đến 20; chưa phải toàn bộ chương trình Toán lớp 1.

| Bài trên web | Nội dung | Độ khó |
| --- | --- | --- |
| 1–10 | Cộng trong phạm vi 10 | Bắt đầu đếm thêm 1 đến 3, tăng đến 4, 5, 6, 7, 8, 9, 10; kết thúc ôn tập |
| 11–20 | Trừ trong phạm vi 10 | Bắt đầu bớt 1 đến 3, tăng tương tự; có bớt hết, bớt 0 và bài toán quen thuộc |
| 21–30 | Cộng trong phạm vi 20 | Từ 10 + 1; tăng giới hạn từng số 11–20, không nhớ |
| 31–40 | Trừ trong phạm vi 20 | Từ 11 − 1; tăng giới hạn 11–20, không mượn; sau đó mới bớt một chục |

Mỗi bài có phép tính, đếm nhóm chấm tròn và tình huống bút chì/nhãn vở. Hộp trả lời minh họa bằng chấm tròn; phép trừ gạch số chấm bị bớt đi. Bảng hiện tối đa 3 câu/trang, có nút lùi/tiến, số câu và tiến độ đúng. Phải làm đúng đủ 10 câu mới bật nút “Bài tiếp”; không tự chuyển sau 3 câu. Kết thúc bài 40 giữ nguyên màn hoàn thành, không sinh bài ngoài phạm vi.

## Lưu tiến độ và nâng cấp

- Phiên bản: `grade1-foundations-v1`; mỗi bài có ID ổn định.
- Máy chủ tự tạo và chấm câu hỏi, giữ điểm, chống cộng điểm lặp và xung đột giữa các thiết bị.
- Hồ sơ cũ giữ nguyên tổng điểm, vị trí nhân vật và tiến độ các môn khác. Tiến độ Toán cũ được lưu trong `legacyProgress`, rồi bắt đầu bài 1 của lộ trình mới. Không coi 3 câu ở bài cũ là đã hoàn thành bài mới.
- Hồ sơ khách trên trình duyệt và tài khoản trực tuyến dùng cùng bộ câu hỏi và quy tắc chuyển bài. Tài khoản đồng bộ giữa các thiết bị; hồ sơ khách chỉ lưu tại máy.
- Chưa đưa phép cộng có nhớ hoặc trừ có mượn như 8 + 7, 13 − 8 vào chặng này. Chặng số đến 100, hình học và đo lường sẽ xây dựng riêng tiếp theo.

## Nguồn đối chiếu

- [Chương trình GDPT, Thông tư 32/2018/TT-BGDĐT — bản đầy đủ](https://storage-vnportal.vnpt.vn/lci-ubnd-responsive/sitefolders/sgddt/2318/2019/2020/van-ban/thong-tu/thong-tu-32-2018.pdf): yêu cầu Toán lớp 1 về tính nhẩm đến 10 và cộng/trừ không nhớ đến 100.
- [Toán 1 tập một — Hành trang số của NXB Giáo dục Việt Nam](https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-1-tap-mot-407).
- [Giới thiệu bộ Kết nối tri thức với cuộc sống — NXB Giáo dục Việt Nam](https://www.nxbgd.vn/bai-viet/gioi-thieu-bo-sgk-ket-noi-tri-thuc-voi-cuoc-song).

## Kiểm chứng

`npm run test:unit`: kiểm tra toàn bộ 400 câu không vượt giới hạn hoặc phát sinh nhớ/mượn; nâng cấp dữ liệu cũ; máy chủ không chuyển bài sau 3 câu; đi hết 40 bài; không tăng điểm khi gửi lặp.

`npx playwright test tests/accounts.spec.js tests/seating.spec.js --workers=1`: học trên bảng 3D bằng tài khoản và hồ sơ khách, chuyển trang đến câu 10, đồng bộ sang thiết bị khác, tải lại, chuyển môn và giữ tiến độ.
