# Xưởng đề thi Class.id.vn — V1.1 (31/12/2026)

## Trải nghiệm và phạm vi
- Đường dẫn: `/de-thi/index.html` (static HTML); từ trang Học liệu có nút **Dành cho giáo viên · Tạo đề và ma trận**. Không dùng WebGL, không thêm quảng cáo, không sửa dữ liệu học sinh, trò chơi hoặc điểm số.
- Hỗ trợ lớp 1–12, môn tự nhập, đề kiểm tra/ôn tập, tên trường và thời gian. Chỉ cần nhập tên chủ đề (mỗi dòng một chủ đề); nếu bỏ trống yêu cầu cần đạt, ứng dụng gợi ý theo mức để giáo viên chỉnh, không khẳng định là yêu cầu chuẩn của chương trình. Bốn dạng: trắc nghiệm một đáp án (3–4 lựa chọn), đúng/sai 4 ý, trả lời ngắn, tự luận có tiêu chí chấm.
- Tạo ma trận tự động từ số câu, tổng điểm từng dạng và tỷ lệ mức độ có thể chỉnh; có nút chia tự động 10 điểm theo số câu, báo lỗi cạnh nút; hoặc dán 6 cột Excel / JSON. Không đọc trực tiếp file DOCX/XLSX có ô gộp hay ảnh; cần chuyển ma trận về từng dòng. Chốt ma trận trước khi tạo đề; mọi thay đổi có ảnh hưởng phải chốt lại. Điểm dùng số nguyên phần trăm điểm, tổng 1000 = 10, không sai số dấu phẩy động.
- 229 câu: 200 câu tự luyện self-contained từ kho công khai lớp 1–9 (không cung cấp ngữ liệu chứa đáp án, bỏ mục phụ thuộc hình/đoạn đọc), 29 câu mẫu Toán 5/Tin học 3 do dự án biên soạn (10 MCQ mỗi mẫu). Mức độ của học liệu cũ chỉ gợi ý; ngân hàng hiện chưa bao phủ mọi môn/chủ đề/mức/khối THPT. Không tự nhân bản hay điền sai mức khi hết câu.
- Có viết thủ công và xuất prompt AI/nhập JSON đã kiểm tra theo từng ô. AI trực tiếp là tùy chọn tắt mặc định. Mỗi bộ đề có thể sửa từng câu, key, giải thích và rubric. Kiểm tra số câu, mã dòng, điểm, đáp án, lựa chọn trùng và rubric; đây chỉ là kiểm tra cấu trúc, không xác nhận đúng kiến thức hoặc phân loại mức độ.
- File thật `.docx` cho đề học sinh, đáp án/chấm, ma trận, đặc tả. Bản học sinh không chứa đáp án/giải thích; Word A4 ngắt trang tự nhiên, giữ cả câu và lựa chọn, 4 hoặc 2 cột khi đáp án ngắn, dòng riêng khi dài. Có bản in/lưu PDF qua trình duyệt. Chưa xác nhận GV thì ghi DỰ THẢO. Không cần cài phần mềm trên web; bản tải DOCX mở được bằng Word hoặc LibreOffice.
- Không lưu dự thảo vào DB, cookie hoặc localStorage. Lưu/mở hồ sơ JSON chủ động; hồ sơ chứa đáp án và ngữ liệu, cần giữ riêng. Không nhập dữ liệu nhận dạng học sinh hay điểm cá nhân. Mẫu này không cung cấp cổng quản lý tài khoản giáo viên; mã truy cập AI riêng chỉ dùng sau khi cấu hình.

## Căn cứ và giới hạn
- [TT 27/2020/TT-BGDĐT, Điều 7](https://vbpl.vn/TW/Pages/vbpq-toanvan.aspx?ItemID=144123): cấp tiểu học, ba mức; Mức 1 thiên về nhớ và áp dụng quen thuộc, Mức 2 kết nối nội dung, Mức 3 vận dụng vào vấn đề mới.
- [TT 22/2021/TT-BGDĐT](https://vanban.chinhphu.vn/?docid=203926&pageid=27160): đánh giá THCS/THPT; đề định kỳ chấm điểm dựa trên ma trận và đặc tả phù hợp yêu cầu cần đạt.
- [CV 7991/BGDĐT-GDTrH (17/12/2024), bản PDF](https://quantrinamtuliem.hanoi.edu.vn/data/doc/2024/thcsnamtuliem/2024_12/20/20241210-cong-van-7991-huong-dan-ktdgdk_2012202422.pdf): phụ lục tham khảo cho THPT; không áp tỷ lệ cố định mọi môn hoặc lớp. Bảng xuất là dạng dòng gọn, không khẳng định đúng nguyên mẫu phụ lục chính thức.
- [TT 89/2026/TT-BGDĐT](https://vanban.chinhphu.vn/?docid=220070&pageid=27160), có hiệu lực 01/12/2026, sửa đổi TT27/TT22; phải theo phạm vi kiểm tra chung của địa phương (một số môn cuối học kỳ lớp 5/9/12). Chưa xác minh danh mục Bắc Ninh. Đề tạo ở đây là dự thảo nội bộ/ôn tập, không phải đề chung của Sở. Giáo viên tự đối chiếu hướng dẫn hiện hành và quy định chấm/làm tròn; điểm đúng/sai của công cụ đang tính 1/4 điểm câu cho mỗi ý đúng, không áp công thức thi tốt nghiệp THPT.
- Căn cứ kiểm tra 31/12/2026; cần rà soát lại trước mở dùng rộng.

## AI trực tiếp — tùy chọn, không tự kích hoạt
Khi chủ dự án chọn nhà cung cấp và ngân sách, kiểm tra thực tế key/model bằng dữ liệu giả lập trước. Hiện adapter dùng OpenAI Responses API theo [tài liệu](https://developers.openai.com/api/reference/resources/responses/methods/create), endpoint cố định, không tools, không gửi tên trường, `store:false`, timeout 20s, không retry tự động. `store:false` không đồng nghĩa nhà cung cấp không lưu toàn bộ dữ liệu vận hành; rà soát chính sách xử lý dữ liệu trước khi bật. Không chia sẻ secret hoặc đưa vào frontend. Biến máy chủ:
- `EXAM_AI_ENABLED=true` (mặc định tắt)
- `EXAM_AI_ACCESS`: mã giáo viên ngẫu nhiên riêng >= 32 ký tự, không dùng mật khẩu/tài khoản học sinh hoặc ADMIN_SECRET; nhập ở mỗi lượt, không lưu.
- `EXAM_AI_KEY`: API key dự án riêng.
- `EXAM_AI_MODEL`: model được duyệt, không fallback.
- `EXAM_AI_DAILY_LIMIT`: 1–100 lượt/ngày UTC, yêu cầu giới hạn thực. Tối đa 40 câu/lượt AI, giới hạn output token. Lượt lỗi cũng đếm. Cần ngân sách trên tài khoản nhà cung cấp để có hạn mức tiền thực; giới hạn lượt không phải giới hạn tiền.
- `GET /api/exam/status` chỉ trả enabled; `POST /api/exam/generate` yêu cầu mã, đồng ý gửi ngữ liệu, validation server và giới hạn DB chung. Cùng guard same-origin/JSON hiện có. DB chỉ lưu bộ đếm opaque, không lưu câu hỏi. Nếu DB lỗi, không gọi API.
- Chưa có key/cấu hình được phê duyệt nên kiểm thử bằng mock, chưa xác nhận chất lượng model hay chi phí thật. Không đưa mã truy cập rộng rãi; trước khi mở AI cho giáo viên thật nên có role/auth riêng, quota theo người, đánh giá dữ liệu và privacy notice.

## Chạy, kiểm thử, phát hành
```sh
npm ci
npm run build
npm run dev
# /hoc-lieu.html → Dành cho giáo viên
node --test tests/exam-studio.unit.js
npm run build
npx playwright test tests/exam-studio.spec.js --workers=1
```
Có thể đặt PLAYWRIGHT_EXECUTABLE=/path/to/chromium để dùng trình duyệt đã cài. Dữ liệu kiểm thử giả lập, không tác động DB thật. Chỉ triển khai staging sau khi người sở hữu duyệt; xác minh production URL trực tiếp, noindex, không ads, học liệu và đăng nhập/trường 3D, AI disabled. Không chồng nguyên patch cộng dồn các vòng trước: bản vá độc lập dựa trên main ca37e156268fd9082153a51a08cf2098e01f143b. Nếu tích hợp các vòng 1–6 đã bàn giao, đối chiếu phần chung package/build-public-learning, chạy lại build/test. Rollback riêng bằng revert commit module này; không tác động DB/config thanh toán.

## Design
Workspace cho giáo viên, thay vì landing page hoặc giao diện 3D học sinh. Hai phương án: form một trang dài (nhanh nhưng khó kiểm soát khi nhiều câu), wizard 4 bước + tổng quan điểm (chọn). Mục tiêu: nhập đề → ma trận → câu hỏi → xuất. Nền xanh nhẹ, bề mặt trắng, chữ xanh đậm, CTA xanh rêu và lime trạng thái; font hệ thống tiếng Việt; Word Times New Roman. Desktop sidebar 248 / main linh hoạt / summary 272; tablet 2 cột; mobile 1 cột và ma trận dạng thẻ. Từng lỗi nhìn thấy, bàn phím focus, reduced motion, không font hoặc thư viện từ CDN. Giữ thương hiệu Class; không thêm hình/animation không phục vụ công việc.

## V1.1 – sửa phản hồi của giáo viên
Tái hiện V1: chỉ nhập chủ đề khiến validation bật lỗi ở ngoài vùng nhìn, khi đổi môn rồi bấm tạo ngay thì sự kiện blur dựng lại toàn form làm mất click. V1.1 cập nhật riêng các lựa chọn, gợi ý yêu cầu theo mức, báo tình trạng ngay cạnh nút, hỗ trợ chia 10 điểm chủ động. Kiểm thử thêm trực tiếp cả hai lỗi (desktop và mobile), lựa chọn chủ đề từ kho, đề 40 câu và tách Word.
