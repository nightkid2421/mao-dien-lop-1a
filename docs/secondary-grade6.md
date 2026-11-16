# Học liệu THCS — lớp 6 đến lớp 9

Website giữ riêng 12 thành phần môn/hoạt động của mỗi khối 6–9, chung bảng xếp hạng với tiểu học. Học liệu là bài luyện tự biên soạn theo nguồn Kết nối tri thức, không sao chép văn bản, bài hát, hình hay bài tập SGK. Một bài luyện gồm 10 câu kiến thức và nhiệm vụ vận dụng. Một bài có thể nhóm nhiều bài SGK; số bài luyện không phải số tiết học.

## Số bài luyện hiện có

Mỗi ô là số bài luyện trong trò chơi; mỗi bài 10 câu. Bao gồm ba bài nền tảng đã phát hành, bài theo SGK và bài ôn tập. Không phải số tiết, số bài SGK hoặc số kiến thức duy nhất. Các nhánh lựa chọn được tính chung trong danh mục mở rộng.

| Môn/hoạt động | Lớp 6 | Lớp 7 | Lớp 8 | Lớp 9 |
|---|---:|---:|---:|---:|
| Toán | 61 | 58 | 63 | 54 |
| Ngữ văn | 17 | 17 | 17 | 17 |
| Tiếng Anh | 39 | 39 | 39 | 39 |
| Khoa học tự nhiên | 71 | 58 | 61 | 71 |
| Lịch sử–Địa lí | 32 | 26 | 25 | 38 |
| Tin học | 24 | 23 | 28 | 30 |
| Công nghệ | 21 | 23 | 27 | 38 |
| GDCD | 17 | 16 | 17 | 17 |
| Âm nhạc | 11 | 11 | 11 | 11 |
| Mĩ thuật | 19 | 19 | 19 | 19 |
| GDTC | 6 | 6 | 6 | 6 |
| HĐTN | 16 | 16 | 15 | 15 |

Tổng: **1.329 bài luyện, 13.290 lượt câu hỏi**. Một số câu kiến thức được dùng lại trong ôn tập.

## Nguồn và đối chiếu

Ngày đối chiếu: 16/11/2026. Mỗi bài mới lưu `sourceUrl`, và khi có đối chiếu số bài lưu `sourceUnits`. Bản kê máy đọc được tại [secondary-coverage.json](secondary-coverage.json) ghi từng bài thực tế, nguồn, số câu và hạn chế. Đây là bản kê nội dung đã triển khai, không phải chứng nhận hoàn thành mọi yêu cầu cần đạt.

- Toán/KHTN: `secondary-stem-year.js` tổ chức theo bài đánh số; nguồn SGK hoặc SGV thư viện số NXBGDVN. Các câu hỏi, ví dụ và ghi nhớ được viết mới.
- Ngữ văn/Tiếng Anh/LS&ĐL: `secondary-humanities-year.js`, có đoạn đọc tự biên soạn. Ngữ văn mỗi khối có 10 chủ đề và 4 bài kĩ năng bổ sung; Tiếng Anh có 12 Unit, mỗi Unit riêng từ vựng, ngữ pháp và đọc hiểu. LS&ĐL 6–8 có 74 mô-đun, mỗi mô-đun tối đa hai bài sách; lớp 9 bổ sung qua `secondary-history9-year.js`. Đọc-nói-viết, nghe và nghiên cứu tư liệu cần người hướng dẫn đánh giá.
- Tin học: `secondary-applied-year.js` có 75 bài riêng: Tin6 17, Tin7 16, Tin8 20 và Tin9 22 khi tính cả hai nhánh ứng dụng. Còn các bài ôn tập nhóm kiến thức. Hai nhánh lựa chọn được ghi rõ, không khẳng định học sinh phải học cả hai.
- Công nghệ: các file `secondary-technology67-year.js`, `secondary-technology8-year.js`, `secondary-technology9-year.js` bổ sung từng bài đánh số; giữ bài ôn tập nhóm trong `secondary-applied-year.js`. Lớp 9 có định hướng nghề nghiệp và cả ba mô-đun tự chọn được phân biệt. Thực hành dụng cụ, điện, chăm vật nuôi và chế biến cần giám sát.
- GDCD: `secondary-ethics-year.js` có bài riêng cho từng bài SGK, lần lượt 12/10/10/10 bài cho khối 6/7/8/9; dùng tình huống và lí do, không tự đặt mức phạt hoặc ngưỡng tuổi pháp luật.
- Âm nhạc: `secondary-music-year.js` gồm đúng 8 chủ đề mỗi khối, kết hợp kiến thức, nghe và nhiệm vụ biểu diễn. Một phần câu hỏi kiến thức được dùng lại để củng cố giữa các chủ đề; không coi mỗi lần lặp là một nội dung kiến thức mới.
- Mĩ thuật: `secondary-art-year.js` có riêng 16 bài SGK mỗi khối, với kiến thức tạo hình, nhiệm vụ sản phẩm và tiêu chí nhận xét.
- GDTC: các bài trong `secondary-development-year.js`; HĐTN trong `secondary-experience-year.js` có 9 chủ đề riêng mỗi khối cùng bài ôn tập nhóm. Bài luyện kiến thức đi cùng vận động, sản phẩm hoặc nhật kí cần người hướng dẫn nhận xét. Lựa chọn thể thao và mô-đun thực hành phụ thuộc kế hoạch trường.

Nguồn chính là thư viện số NXBGDVN, SGV và tài liệu bồi dưỡng giáo viên của NXB được lưu trên cổng giáo dục. Nguồn xác nhận mục lục không tự xác nhận mọi câu hỏi đã đạt mọi yêu cầu; không ghi nguyên văn YCCĐ khi chưa có đối chiếu. Nội dung pháp luật là tình huống giáo dục phổ thông, tránh tự đặt mức phạt, điều kiện tuổi hay mức thuế.

## Kiến trúc và tiến độ

Ba bài mở đầu đã phát hành được giữ nguyên mã và nội dung trong `secondary-grade6.js`/`secondary-789-data.js`. Phần mới được ghép qua `secondary-full-year.js`, không còn giới hạn tùy ý 10 bài/môn và không còn bộ sinh câu chung `annualRows`.

Phiên bản mới là `secondary-g<khối>-full-year-v2`. Khi cập nhật, giữ điểm xếp hạng, lưu bản tiến độ cũ ở `legacyProgress`, giữ dấu đã giải của ba bài mở đầu chỉ khi câu hỏi và đáp án khớp. Tiến độ từ bài mẫu chung cũ4–10 bắt đầu lại từ bài mới4; không coi bài mẫu đã làm là thành thạo nội dung mới. Tiến độ lớp khác cũng được chuyển khi mở lại. Tiểu học giữ phiên bản và dữ liệu hiện hành.

`readySecondaryGrades` kiểm tra dữ liệu có thể chạy: đủ môn, mỗi bài 10 câu bốn trường không rỗng. Nó không phải chứng nhận độ phủ SGK. Kiểm thử riêng kiểm tra nguồn, đáp án, câu hỏi trùng trong bài, lựa chọn, tiến độ, nội dung đã loại và chặng đầu/cuối. Lộ trình có liên kết nguồn từng bài; chương đang mở được xác định theo bài thực tế, kể cả khi bài ôn tập nằm cuối danh sách.

## Phạm vi và giới hạn

Chưa có Nội dung giáo dục địa phương vì cần tài liệu tỉnh/trường. Chưa tích hợp môn tự chọn tiếng dân tộc thiểu số và ngoại ngữ2. Tiếng Anh là lựa chọn Ngoại ngữ1 hiện có. Trắc nghiệm không thay đánh giá nói, viết, nghe, biểu diễn, sản phẩm tạo hình, thể lực, thao tác phần mềm hay dự án thật. Các mục còn thiếu đối chiếu hoặc thực hành được ghi rõ trong bản kê; không dùng tổng số câu để tuyên bố hoàn thành toàn bộ SGK.
