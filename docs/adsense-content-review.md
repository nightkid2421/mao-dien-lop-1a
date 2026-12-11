# Khắc phục nội dung có giá trị thấp

Ngày rà soát: 11/12/2026. Phạm vi: 36 trang bài học công khai, danh sách học liệu, giới thiệu, thông tin biên soạn và lối vào từ trang chủ.

## Căn cứ và giới hạn

Google yêu cầu nội dung nguyên gốc, chất lượng, có giá trị với người dùng; không cho đặt quảng cáo trên màn hình không có nội dung hoặc nội dung có giá trị thấp. Việc có sitemap, nhiều bài hoặc đủ số từ không tự chứng minh chất lượng.

- [Yêu cầu tham gia AdSense](https://support.google.com/adsense/answer/9724?hl=vi).
- [Quảng cáo trên màn hình không có nội dung của nhà xuất bản](https://support.google.com/publisherpolicies/answer/11112688?hl=vi).
- [Chính sách nhà xuất bản Google](https://support.google.com/adsense/answer/9335564?hl=en).

Đã đọc HTML công khai của trang chủ, thư viện, giới thiệu, quyền riêng tư, robots.txt và sitemap trên `https://www.class.id.vn`. Các thay đổi trong nhánh này được kiểm tra tại máy, chưa đưa lên production và chưa gửi yêu cầu xét duyệt. Không có dữ liệu AdSense, Search Console hay phân tích hành vi để xác minh lý do xét duyệt cụ thể, lượng truy cập hoặc sự quan tâm thực tế của người dùng.

## Những vấn đề quan sát được và bản sửa

| Quan sát trước sửa | Thay đổi |
| --- | --- |
| Phần lớn bài chỉ có cách học chung, 10 câu hỏi, gợi ý ngắn và một hoạt động chung | Viết riêng cho cả 36 chủ đề: trọng tâm, bài giảng, ví dụ giải thích, chỗ dễ nhầm, vận dụng và cách tự đối chiếu |
| Bài chữ ă lặp 3 dạng câu; bài đại từ lặp nguyên bộ 5 câu | Biên tập lại 10 câu riêng cho mỗi bài công khai; build từ chối câu có cùng đề và cùng lựa chọn |
| Lời giới thiệu hứa bao quát phép tính, tia số hoặc so sánh kép trong khi câu mẫu không kiểm tra hết | Thẻ bài và mục tiêu dựa vào kỹ năng thực tế; ghi rõ phần ôn thêm và giới hạn của bài mẫu |
| Thông điệp về số lượng bài và mức bám chương trình dễ bị hiểu như chứng nhận chất lượng | Giới thiệu dựa trên 36 trang có thể đọc, bỏ các tuyên bố bao quát chưa được thẩm định; thêm trang nguồn và phạm vi biên soạn |
| Danh sách 36 bài kéo dài, chỉ có hai liên kết Tiểu học/THCS | Chia nhóm theo lớp với liên kết nhanh 1–9; giữ nguyên toàn bộ URL cũ |
| Trang đọc chưa hỗ trợ phiếu làm bài trên giấy | Thêm chức năng in tại thiết bị: ẩn đáp án kể cả mục đang mở, ẩn quảng cáo và chừa chỗ viết |
| Liên kết đọc bài trong thẻ vào trường phụ thuộc khởi tạo JavaScript | Bổ sung liên kết HTML tĩnh trong thẻ ban đầu để đọc học liệu khi JavaScript bị tắt |

Các liên kết USGS, BBC và National Archives trong bài tương ứng dùng để đối chiếu kiến thức, không hàm ý các đơn vị đó tài trợ hoặc thẩm định website. Các ghi chú không có nguồn ngoài là phần giải thích do dự án biên soạn, không gắn tên chuyên gia giả.

## Cấu trúc thực hiện

- `scripts/public-lesson-notes.mjs`: ghi chú biên soạn cho 36 chủ đề và hai bộ câu hỏi thay thế.
- `scripts/build-public-learning.mjs`: kiểm tra dữ liệu, tạo nội dung HTML, mục lục, metadata và sitemap. Mọi nội dung chính có sẵn trong HTML.
- `public/reading-tools.js`, `public/reading.css`: mở hộp thoại in và bố cục giấy; không lưu hay gửi bài làm.
- `public/bien-soan.html`: nguồn dữ liệu, phạm vi, cách dùng đáp án và giới hạn đánh giá.

Giữ các cấu hình quảng cáo hiện hành của nhánh production, gồm allowlist URL, xử lý dành cho trẻ em và khoảng cách tới điều khiển. Không bật thêm vị trí quảng cáo. Bộ kiểm thử hiện có xác minh vị trí desktop, chế độ mobile, xử lý SDK bị chặn và quảng cáo không được điền. Các kiểm tra này không tương đương chứng nhận tuân thủ từ Google.

## Xác minh

- `npm run build`: đạt; Vite còn cảnh báo bundle 3D lớn hơn 500 kB. Các trang đọc dùng HTML/CSS riêng, không tải bundle trò chơi.
- `npx playwright test tests/public-learning.spec.js tests/adsense.spec.js --workers=1 --reporter=line`: 21 kiểm thử đạt. Sau điều chỉnh cấp tiêu đề thẻ bài, cả 8 kiểm thử bị ảnh hưởng đều được chạy lại và đạt.
- `node --test tests/curriculum.unit.js`: cả 3 kiểm thử đạt, gồm kiểm tra dữ liệu khóa học và API bài học.
- 36/36 bài đọc được khi tắt JavaScript, đủ 10 câu không trùng cả đề và lựa chọn, mở được đáp án, có mục tiêu và ví dụ riêng.
- Canonical, JSON-LD và các liên kết nội bộ của toàn bộ bài được kiểm tra; sitemap có đủ 36 bài cùng trang biên soạn.
- Kiểm tra bố cục tại 320, 390, 768 và 1280 px; đã xem ảnh trang bài học trên mobile và thư viện trên desktop.
- Kiểm tra bản in: đáp án đang mở cũng được ẩn, có chỗ làm bài và giữ ví dụ giải thích.

## Việc cần hoàn tất trước khi yêu cầu xét duyệt

1. Điền tên người/đơn vị chịu trách nhiệm và email liên hệ công khai bằng thông tin thật. Đã hỏi chủ website; không tự điền danh tính hoặc email.
2. Đưa nhánh sửa này lên production sau khi xem bản thay đổi. Dùng bản mới nhất, không triển khai trực tiếp thư mục làm việc cũ đang có thay đổi khác.
3. Kiểm tra lại trang production, quảng cáo và truy cập trên điện thoại. Chỉ sau đó mới dùng “Yêu cầu xem xét” trong AdSense.
4. Tiếp tục kiểm tra lỗi nội dung và ghi nhận phản hồi thực tế. Các bài trong toàn bộ trò chơi chưa được thẩm định sư phạm toàn diện bởi lần sửa 36 trang công khai này.

Không mua hoặc tạo lượt truy cập giả. Không có số lượng bài, số từ hay thời gian chờ nào được xem là cam kết AdSense chấp thuận.
