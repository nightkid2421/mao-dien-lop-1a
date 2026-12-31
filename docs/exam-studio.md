# Xưởng đề thi Class.id.vn — V1.4 (31/12/2026)

## Trải nghiệm và phạm vi
- Đường dẫn: `/de-thi/index.html` (static HTML); từ trang Học liệu có nút **Dành cho giáo viên · Tạo đề và ma trận**. Không dùng WebGL, không thêm quảng cáo, không sửa dữ liệu học sinh, trò chơi hoặc điểm số.
- Hỗ trợ lớp 1–12, môn tự nhập, đề kiểm tra/ôn tập, tên trường và thời gian. Chỉ cần nhập tên chủ đề (mỗi dòng một chủ đề); nếu bỏ trống yêu cầu cần đạt, ứng dụng gợi ý theo mức để giáo viên chỉnh, không khẳng định là yêu cầu chuẩn của chương trình. Bốn dạng: trắc nghiệm một đáp án (3–4 lựa chọn), đúng/sai 4 ý, trả lời ngắn, tự luận có tiêu chí chấm.
- Tạo ma trận tự động từ số câu, tổng điểm từng dạng và tỷ lệ mức độ có thể chỉnh; có nút chia tự động 10 điểm theo số câu, báo lỗi cạnh nút; hoặc dán 6 cột Excel / JSON. Không đọc trực tiếp file DOCX/XLSX có ô gộp hay ảnh; cần chuyển ma trận về từng dòng. Chốt ma trận trước khi tạo đề; mọi thay đổi có ảnh hưởng phải chốt lại. Điểm dùng số nguyên phần trăm điểm, tổng 1000 = 10, không sai số dấu phẩy động.
- 295 câu: 200 câu tự luyện self-contained từ kho công khai lớp 1–9 (không cung cấp ngữ liệu chứa đáp án, bỏ mục phụ thuộc hình/đoạn đọc), 95 câu do dự án biên soạn gồm các mẫu Toán 5, Tin học 3 và Toán/Tin học 10–12. Mức độ của học liệu cũ chỉ gợi ý; ngân hàng hiện chưa bao phủ mọi môn/chủ đề/mức/khối THPT. Không tự nhân bản hay điền sai mức khi hết câu.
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


## V1.2 — vòng kiểm thử production và tự gợi ý mục 2
- V1.1 đã triển khai từ commit 8c1fc8ef96579bf044ddcf25adffed415d71d291. Kiểm tra URL production `/de-thi/`, `/de-thi/index.html`, liên kết Học liệu, `/api/health` và `/api/exam/status` HTTP 200 (AI tắt). Trình duyệt thật tạo ma trận 30 câu từ hai chủ đề, đề mẫu Tin 3 và tải đủ bốn DOCX; kiểm tra ZIP/XML hợp lệ. Không gọi API sinh đề hoặc dùng dữ liệu học sinh.
- Phân bố điểm chính xác nhưng 30 câu trắc nghiệm gồm 20 câu 0,33 và 10 câu 0,34. V1.2 hiển thị phân bố trước chốt, cần xác nhận nếu các câu cùng dạng khác nhau, ghi cả trong bản xem trước và bốn tài liệu. Không giả định đồng đều; nếu cần điểm mỗi câu bằng nhau đến hai chữ số thì giáo viên điều chỉnh số câu/điểm (ví dụ 40 × 0,25). Chưa hỗ trợ thang điểm phân số bằng nhau cho mọi số câu; không tự sửa điểm đã chọn.
- Tái hiện lỗi V1.1: chốt mẫu 10 câu, sửa điểm làm ma trận không đủ 10, lưu JSON rồi mở lại → 0 câu. V1.2 giữ cả ma trận đang sửa, ma trận đã chốt và câu hỏi cũ; có nút khôi phục. Hồ sơ cũ thiếu ma trận gốc và không còn hợp lệ sẽ bị từ chối rõ, không ghi đè bản đang mở. JSON lỗi hoặc nội dung vượt giới hạn bị từ chối thay vì cắt mất dữ liệu. Tệp lưu hợp lệ V1/V1.1 vẫn mở được, cần xác nhận lại điểm không đồng đều nếu có.
- Mục 2 tự điền tối đa ba đề mục khi chọn lớp/môn có dữ liệu. 101 tổ hợp lớp–môn từ danh mục khóa học lớp 1–9 của Class; có thể chọn thêm đề mục chính xác theo môn/lớp. Yêu cầu cần đạt là gợi ý do công cụ viết, không phải văn bản chuẩn được chứng nhận; các nhóm phổ biến có mục tiêu biên soạn cụ thể. Tin học 10–12 có 15 chủ đề gợi ý diễn đạt lại từ [chương trình môn Tin học 2018](https://thcsandong.haiphong.edu.vn/van-ban-bo-gddt/chuong-trinh-giao-duc-pho-thong-mon-tin-hoc-ban-hanh-kem-theo-thong-tu-so-32201/vbct/20343/91441), phần THPT trang 40–55; phải rà soát kế hoạch hiện hành và định hướng. Các môn THPT chưa có danh mục không dùng nhầm lớp/môn; cho nhập thủ công. Không tự suy ra học kỳ. Khi giáo viên sửa chủ đề thì giữ nguyên qua đổi môn/lớp; báo kiểm tra lại và có nút điền lại gợi ý cần xác nhận. Không gọi AI/không thu dữ liệu.
- Danh mục tự phát sinh từ metadata khóa học trong bước build, không thay đổi nội dung học sinh hay nhân vật 3D. Nút tạo ma trận vẫn nhận lần bấm đầu kể cả khi vừa đổi môn. Ghi lại lỗi, giữ test tái hiện, sửa, chạy lại 16 unit + 8 browser E2E trước cập nhật.

### Quy trình kiểm thử thực tế → sửa → cập nhật
1. Xác nhận commit main và deployment READY; kiểm tra URL public, health, API trạng thái. Không dùng dữ liệu thật, không tạo tài khoản/điểm học sinh, không phát sinh AI.
2. Thao tác như giáo viên: đổi lớp/môn, tự gợi ý/giữ chỉnh sửa, tạo ma trận (10/30/40 câu và nhiều dạng), điểm không đều, chủ đề chưa có dữ liệu, nhập ma trận Excel/JSON, chốt, chọn kho, sửa và xác nhận, xuất 4 Word. Lưu/mở hồ sơ kể cả ma trận đã sửa chưa chốt. Kiểm tra desktop/mobile, nút lỗi, tệp Word học sinh không có khóa đáp án.
3. Tái hiện lỗi bằng fixture giả; thêm regression test thất bại trước khi sửa; sửa nhỏ nhất, không chồng patch không liên quan. Kiểm tra `npm run build` và `node --test tests/exam-studio.unit.js`; chạy `npx playwright test tests/exam-studio.spec.js --workers=1` trên bản build local. Với trình duyệt có quyền truy cập web public, có thể chạy cùng bộ E2E với `EXAM_TEST_ORIGIN=https://www.class.id.vn` (nếu môi trường chặn mạng thì thực hiện các luồng trực tiếp bằng browser được phép, ghi đúng phạm vi; không giả báo đã chạy suite live). Không chạy AI hay quảng cáo trong QA.
4. Chỉ push bản sửa khi các bài kiểm thử đạt và diff đúng phạm vi, sau đó chờ READY và kiểm lại lỗi trên site. Nếu live không đạt, giữ bằng chứng và sửa/revert riêng commit; không thay đổi DB hoặc 3D. Tiếp tục khi có lỗi mới đáng sửa, dừng vòng khi không còn lỗi chặn hoặc lợi ích cải tiến nhỏ hơn thời gian/chi phí.


## V1.3 — tiếp tục vòng mở rộng phạm vi đã kiểm chứng
Bổ sung 18 đề mục Toán lớp 10–12 theo bảng nội dung từng lớp trong [Chương trình môn Toán 2018](https://admintruong.haiphong.shieldix.app/data/haiphong/thcsandong/2023_5/31/3-cttoan_315202321.pdf), trang 79–113. Yêu cầu gợi ý tự biên soạn, không coi là toàn bộ mục tiêu bắt buộc hoặc đề thi của trường. Không tự thêm môn THPT chưa kiểm tra được nguồn. Mục 2 tự cập nhật khi đổi lớp, có đường dẫn nguồn; giữ sửa tay. Thêm test phân biệt cả ba lớp Toán.

## V1.4 — kho câu hỏi và luồng bổ sung
- Khắc phục nhầm lẫn “nạp 0 câu”: danh mục chủ đề không phải ngân hàng câu hỏi. Hiển thị khả năng khớp ở cả thiết lập, ma trận và câu hỏi, theo đúng lớp, môn, đề mục, mức độ và dạng. Nếu không đủ, nêu số thiếu và các dòng; không đổi ma trận, không tự gán mức/dạng khác. Nút nạp bị vô hiệu nếu không còn câu phù hợp, tình trạng tải kho được phân biệt.
- Thêm 66 câu trắc nghiệm do dự án soạn (6 câu về thao tác chuột/bàn phím và Internet Tin 3; 10 câu mỗi tổ hợp Toán/Tin học 10–12). Phạm vi đúng ba chủ đề mặc định, mức độ dự thảo; 295 câu toàn kho, không bao phủ 2.459 đề mục. Mẫu 10 câu mặc định 4–3–3 đã kiểm các khóa đáp án và luồng xuất đề; giáo viên vẫn phải duyệt yêu cầu cần đạt và độ khó.
- Nạp từ kho chỉ bổ sung ô trống; bảo toàn câu đã nhập kể cả đang viết dở, tránh trùng đề với câu đã có. Khi dữ liệu kho tải muộn, chỉ cập nhật chỉ báo, không ghi đè biểu mẫu.
- Prompt chỉ cho ô trống và nhập JSON bổ sung: giữ mã ô; kiểm tra cấu trúc và trùng nguyên văn; bảo toàn ô đã biên tập. Không tự gọi AI, không phát sinh phí. Nếu giáo viên dùng AI ngoài, chỉ chuyển ngữ liệu được phép. Câu nhập dở vẫn phải hoàn thiện trước xem/xuất.
