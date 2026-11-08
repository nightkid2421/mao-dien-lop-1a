# Toán lớp 1 — lộ trình cả năm

180 bài luyện ngắn, mỗi bài 10 câu: tổng 1.800 câu. Bài tập được dự án tự biên soạn và đối chiếu với các mạch kiến thức CTGDPT 2018 cùng Toán 1 Kết nối tri thức với cuộc sống (hai tập). Số bài trên web là số bài luyện riêng, không phải số bài SGK.

## Các chặng

| Bài trên web | Nội dung | Đối chiếu bài SGK |
| --- | --- | --- |
| 1–10 | Cộng đến 10, tăng dần từ đếm thêm 1 | 10, 12, 13 |
| 11–20 | Trừ đến 10, từ bớt 1 đến vận dụng | 11–13 |
| 21–30 | Cộng đến 20 không nhớ | Luyện củng cố trước chặng đến 100 |
| 31–40 | Trừ đến 20 không mượn | Luyện củng cố trước chặng đến 100 |
| 41–50 | Đếm, đọc, viết, ghép nhóm và so sánh số đến 20 | 1–6, 17 |
| 51–60 | Vị trí; bốn loại hình phẳng; hai loại khối; ghép hình | 7–9, 14–16, 19 |
| 61–80 | Số đến 100; chục và đơn vị; thứ tự; bảng số | 21–24 |
| 81–90 | So độ dài; đơn vị tự quy ước; thước cm; ước lượng | 25–28 |
| 91–100 | Tính nhẩm cộng, trừ các số tròn chục | Củng cố cho 29–33 |
| 101–110 | Cộng số hai chữ số với số một chữ số | 29 |
| 111–120 | Cộng hai số hai chữ số | 30 |
| 121–130 | Trừ số một chữ số | 31 |
| 131–140 | Trừ số hai chữ số | 32 |
| 141–150 | Hai dấu tính từ trái sang phải; chọn phép tính theo đề; giải toán | 13, 18, 20, 33 |
| 151–160 | Giờ đúng; thứ trong tuần; hôm qua/ngày mai; lịch ngày | 34–37 |
| 161–180 | Ôn tập theo phạm vi 10, 20, 100, hình/đo lường và tổng hợp | 38–41 |

Giữ nguyên thứ tự và toàn bộ câu hỏi của 40 bài đã xuất bản để học sinh tiếp tục tại đúng vị trí. Phần nền tảng về số/hình ở bài 41–60 là chặng ôn, bổ sung trước khi mở rộng đến 100. Lộ trình luyện của website không xếp lại nguyên văn thứ tự tiết học của SGK.

## Nội dung và giao diện

- Tăng giới hạn từ 30, 50, 70 đến 100 khi học số. Học cộng/trừ tròn chục rồi lần lượt một chữ số và hai chữ số. Các phép tính đến 100 đều không nhớ/không mượn; cả bước trung gian của biểu thức cũng được kiểm tra.
- Nhận biết hình vuông, tròn, tam giác, chữ nhật; khối lập phương và hộp chữ nhật. Bài không gian có trái/phải, trên/dưới, trước/sau và ở giữa. Có đếm và ghép hình.
- Hình minh họa được tạo bằng SVG/DOM: nhóm chấm, thanh chục, hình/khối, thước đo, bảng số đến 100, đồng hồ kim và lịch ngày. Thước là mô hình, mỗi khoảng vạch biểu diễn 1 cm.
- Các bài thực hành có lời nhắc đo bằng thước/gang tay, tìm đồ vật có dạng hình và xem giờ/lịch quanh em. Phần này hướng dẫn trải nghiệm; câu hỏi chấm điểm dùng dữ kiện xác định trên màn hình.
- Hiện 3 câu mỗi trang. Làm đúng đủ 10 câu mới mở “Bài tiếp”. Có nút “Lộ trình” để xem đủ các chặng và vị trí đang học. Bài 180 hoàn tất mới hiện hoàn thành cả năm.
- Câu trả lời có thể nhập hoặc chọn đáp án. Chấp nhận khoảng trắng linh hoạt trong dãy số, dấu trừ bàn phím trong phương trình và hậu tố cm trong bài đo độ dài.

## Bảo toàn tiến độ

Phiên bản giao thức vẫn là `grade1-foundations-v1` vì đây là phần nối tiếp, không thay thế nội dung đã xuất bản. Mỗi bài có ID ổn định. Hồ sơ đã học bài 1–40 giữ nguyên điểm, câu đã giải và bài đang học. Học sinh đã hoàn thành bài 40 chuyển thẳng sang bài 41.

Việc chuyển đổi hồ sơ trước lộ trình 40 bài vẫn giữ nguyên quy tắc cũ: lưu tiến độ cũ vào `legacyProgress`, giữ tổng điểm và bắt đầu bài 1. Các môn khác và vị trí nhân vật không đổi. Tài khoản đồng bộ giữa thiết bị; hồ sơ khách lưu trên máy đang dùng.

Máy chủ tạo/chấm câu hỏi và chặn chuyển bài khi chưa hoàn thành. Dữ liệu điểm/bài gửi lên qua API lưu vị trí không được tin cậy. Mã yêu cầu chống cộng điểm lặp; revision ngăn ghi đè từ thiết bị khác.

## Nguồn đối chiếu

- [CTGDPT 2018, Thông tư 32/2018 — toàn văn](https://storage-vnportal.vnpt.vn/lci-ubnd-responsive/sitefolders/sgddt/2318/2019/2020/van-ban/thong-tu/thong-tu-32-2018.pdf), phần Toán lớp 1, các trang 187–190 của PDF.
- [Toán 1 tập một — nền tảng Hành trang số của NXB Giáo dục Việt Nam](https://hanhtrangso.nxbgd.vn/sach-dien-tu/toan-1-tap-mot-407).
- [Mục lục hai tập Kết nối tri thức](https://loigiaihay.com/sgk-toan-1-ket-noi-tri-thuc-c1139.html) được dùng để đối chiếu số bài; không sao chép đề bài/lời giải.
- [Mục lục bản sách tập hai](https://www.sgkvn.com/lop-1-1/ket-noi-tri-thuc-voi-cuoc-song-3/toan-1-tap-hai-38.html).

## Kiểm chứng

- `npm run test:unit`: kiểm tra 1.800 câu, phép tính và biểu thức không nhớ/mượn, kỹ năng và tham chiếu đủ 41 bài SGK; đi hết 180 bài qua API; giới hạn chuyển bài, chống tính điểm lặp và chuyển đổi dữ liệu.
- `tests/fixtures/math-foundations-v1.json`: dấu kiểm SHA-256 của toàn bộ 40 bộ câu đã công bố tại commit `f7b6d8a`; kiểm tra phần mở rộng không làm đổi bài cũ.
- `npx playwright test tests/math-year.spec.js tests/accounts.spec.js tests/seating.spec.js --workers=1`: làm bài trên bảng 3D, hồ sơ cũ chuyển 40→41, các hình minh họa và câu trả lời chữ, câu cuối năm, đồng bộ thiết bị, bảng/máy tính bảng/điện thoại.
