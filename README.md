# Trường học 3D — Tiểu học & THCS (Lớp 1–9)

Trò chơi web 3D đặt trường THCS hai tầng cạnh trường tiểu học. Ra cổng tiểu học rồi đi sang phải để đến cổng THCS; từ THCS đi qua cổng rồi sang trái để trở về. Học sinh vào lớp, chọn một trong 40 chỗ ngồi và học theo khối.

## Nội dung công khai và Google AdSense

Tên miền chính: https://class.id.vn (chuyển đến https://www.class.id.vn).

- `/gioi-thieu.html`, `/huong-dan.html` và `/hoc-lieu.html` mở trực tiếp từ trang chủ. Kho học liệu có 36 bài mẫu cho lớp 1–9; mỗi bài có trọng tâm, giải thích, ví dụ có lời giải, chỗ dễ nhầm, 10 câu và phần vận dụng. Nội dung đọc không yêu cầu tài khoản, JavaScript hoặc WebGL.
- `scripts/public-lesson-notes.mjs` giữ phần hướng dẫn riêng của từng chủ đề và bộ câu hỏi công khai đã biên tập cho chữ ă, đại từ. Build kiểm tra đủ nội dung và từ chối câu trùng cả đề lẫn lựa chọn. `/bien-soan.html` giải thích nguồn và giới hạn sử dụng; các trang đọc không tuyên bố đã được thẩm định sư phạm.
- Danh sách học liệu có liên kết nhanh theo lớp 1–9. Nút in tạo phiếu tự luyện tại thiết bị, ẩn đáp án và quảng cáo; không gửi bài làm. Khi tắt JavaScript, dùng chức năng in trong menu trình duyệt.
- `scripts/build-public-learning.mjs` dựng HTML tĩnh, sơ đồ trang và danh sách URL được phép tải quảng cáo. `/robots.txt` trỏ tới sơ đồ trên tên miền chuẩn.
- `public/lesson-ads.js` chỉ tải SDK trên `class.id.vn` hoặc `www.class.id.vn` và đúng URL trong danh sách. Mỗi bài mẫu có hai vị trí trong luồng đọc. Trang Học liệu và Hướng dẫn có mỗi trang một vị trí. Các khung trống được ẩn khi SDK lỗi hoặc Google không trả quảng cáo.
- Trong trường 3D, `src/study-ads.js` chỉ hiển thị một vị trí tách khỏi bảng và nút điều khiển trên máy tính đủ lớn khi đã vào bài và có nội dung học. Trang đăng nhập, sân trường, Giới thiệu và Quyền riêng tư không tải quảng cáo.
- Các đơn vị quảng cáo dùng `data-tag-for-age-treatment="1"` ([tài liệu AdSense](https://support.google.com/adsense/answer/3248194?hl=en-GB)). Thẻ xác minh trong `index.html` và tệp `/ads.txt` dùng cùng mã nhà xuất bản. Xem `/privacy.html` để biết phạm vi và cách xử lý dữ liệu.

Chi tiết bản sửa chất lượng nội dung ngày 11/12/2026 và việc cần hoàn tất trước xét duyệt: [docs/adsense-content-review.md](docs/adsense-content-review.md). Kiểm tra bằng `npm run build`, sau đó `npx playwright test tests/public-learning.spec.js tests/adsense.spec.js --workers=1`. Việc sửa mã không bảo đảm Google chấp thuận; cần xác minh bản production trước khi yêu cầu xem xét.

## Công cụ giáo viên — Xưởng đề thi

Từ trang Học liệu, mở `/de-thi/index.html` để lập/chốt ma trận, tạo và sửa đề, xuất bốn file Word. Kho mẫu có sẵn cho một số chủ đề lớp 1–9; lớp 1–12 dùng thêm nhập JSON hoặc tự soạn. AI trực tiếp tắt mặc định. Xem [hướng dẫn, nguồn, kiểm thử và cấu hình](docs/exam-studio.md). Không lưu đề vào tài khoản học sinh.

## Tài khoản và đồng bộ

- Đăng ký bằng tên đăng nhập, mật khẩu và tên hiển thị. Cùng tài khoản có thể đăng nhập trên các máy khác nhau.
- Tự lưu vị trí, hướng di chuyển, chỗ ngồi, môn học và tiến độ từng môn lên máy chủ. Chờ dòng **Đã lưu trực tuyến** trước khi chuyển máy.
- Máy chủ chấm điểm: đúng +1, sai −1. Mỗi câu đúng chỉ cộng một lần. Mã yêu cầu chống tính điểm lặp khi gửi lại do lỗi mạng.
- Đúng cả 3 câu sẽ chuyển bài tiếp theo. Tiến độ lưu riêng từng môn.
- Bảng xếp hạng chung gồm các tài khoản trên cùng bản triển khai; cùng điểm cùng hạng. Hiện tối đa 200 bạn và cho biết hạng của tài khoản đang dùng.
- Nếu cùng tài khoản thay đổi từ hai máy, máy chủ phát hiện phiên bản cũ và tải dữ liệu mới nhất.
- Chế độ **Trải nghiệm trên máy này** vẫn dùng localStorage; điểm khách không tự chuyển vào xếp hạng trực tuyến.

Mật khẩu được băm bằng scrypt có salt; cookie phiên là HttpOnly, SameSite=Strict, Secure trên Vercel. Không đưa mật khẩu hay chuỗi kết nối database vào mã nguồn/client bundle.

## Chạy tại máy

Cần Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Giao diện: http://localhost:5173. API: http://localhost:3001.

Không có DATABASE_URL: API phát triển dùng Postgres WASM (PGlite), lưu tại data/classroom, bị loại khỏi Git. LOCAL_DB_PATH cho phép đổi thư mục. Production/Vercel bắt buộc có Postgres thật, không dùng cơ sở dữ liệu tạm trên đĩa.

```sh
npm run test:unit
npm run test:e2e
npm run build
```

Kiểm thử trình duyệt cần chạy `npx playwright install chromium`. Kiểm thử tài khoản tạo API và Postgres trong bộ nhớ riêng, không ghi tài khoản thử vào dữ liệu đang dùng. Kiểm thử khách cần ứng dụng dev đang chạy ở cổng 5173.

## GitHub → Vercel → Postgres

1. Import repository vào Vercel. Framework **Vite**, Node.js **24.x**, build `npm run build`, output `dist`. Giữ vercel.json; API đi qua Node Function tại api/index.js.
2. Trong Vercel, vào **Storage / Marketplace**, tạo hoặc kết nối **Neon Postgres** với project. Dùng database riêng cho Production; Preview nên dùng database/branch riêng.
3. Đặt biến môi trường máy chủ DATABASE_URL bằng pooled connection URL do Neon cấp (hoặc POSTGRES_URL nếu integration dùng tên này), với SSL theo cấu hình nhà cung cấp. Không thêm tiền tố VITE_.
4. Deploy/redeploy. API tự tạo bảng lần đầu. Kiểm tra /api/health trả về {"ok":true}.
5. Tạo tài khoản, trả lời một câu rồi đăng nhập từ thiết bị khác để kiểm tra điểm, môn học và vị trí. Mở xếp hạng để kiểm tra dữ liệu chung.

Không commit .env, .vercel, data, node_modules, kết quả kiểm thử hoặc bản build. Push main sau khi nối GitHub sẽ kích hoạt deployment mới. GitHub Actions kiểm tra server và build trên mỗi lần push.

Các thao tác quản trị tài khoản và điểm mặc định bị khóa. Chỉ khi thực sự cần, đặt một khóa máy chủ ngẫu nhiên, riêng cho môi trường đó, trong biến `ADMIN_SECRET` rồi triển khai lại. Không đưa khóa vào mã nguồn, không dùng lại khóa cũ và không thêm tiền tố `VITE_`. Không cần biến này để người dùng đã đăng nhập tự xóa tài khoản.

Nếu đăng nhập báo chưa kết nối database, kiểm tra database đã nối đúng project/môi trường và redeploy. Hiện chưa có quên mật khẩu/email xác minh hoặc quản trị giáo viên; có hiện diện nhiều người, trò chuyện theo khu vực và khóa chỗ chơi dùng chung; chưa có cổng chấm/duyệt bài của giáo viên.

## Nội dung và điều khiển

WASD, phím mũi tên, nút điện thoại hoặc bấm sân để di chuyển. Chào cô ở cửa lớp tiểu học hoặc thầy Thái ở cửa lớp THCS để vào lớp. Ngồi xuống hiện bảng chọn môn; bấm câu hỏi để nhập/chọn đáp án. Picker Tiểu học có lớp 1–5; picker THCS có lớp 6–9, mỗi lớp có 12 môn/hoạt động với số bài tùy nội dung đã triển khai, mỗi bài 10 câu. Đây là lộ trình luyện tập tự biên soạn và kiểm tra năng lực theo chủ đề, không phải bản sao toàn bộ SGK hoặc phân phối chương trình. Xem [phạm vi, ma trận nguồn và giới hạn học liệu THCS](docs/secondary-grade6.md). Tiến độ và khối Tiểu học gần nhất được lưu riêng, còn bảng xếp hạng dùng chung. Có nút đổi môn và đứng dậy. Khung nhìn lớp học tự căn theo màn hình và vùng quảng cáo, thấy đủ 40 chỗ ngồi; khẩu hiệu hiện phía trên khi chọn chỗ. Khi ngồi học, ẩn khẩu hiệu và quảng cáo dưới, bảng được căn riêng bên trái quảng cáo bên phải, các nút bài học gom vào một thanh phía dưới bảng. Trên tường chỉ giữ băng chữ “Tiên học lễ – Hậu học văn”, bỏ khung trang trí trung tâm và đồng hồ.

Trong hộp chọn môn có khối lớp 1–5. Có 53 lộ trình gồm các môn chính và Đạo đức, Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm cho lớp 1–5; tổng 2.645 bài luyện, mỗi bài 10 câu, lưu riêng tiến độ theo lớp/môn. Toán 1 giữ 180 bài đã công bố; các môn mẫu cũ được lưu lại trong legacyProgress trước khi bắt đầu lộ trình mới. Số bài luyện không trùng số bài SGK. Xem [phạm vi, nguồn và hạn chế đánh giá](docs/primary-curriculum.md) cùng [bảng bao phủ](docs/primary-coverage.json). [Năm môn bổ sung](docs/developmental-curriculum.md) có mẫu nghe tự biên soạn, bảng vẽ lưu riêng và nhật ký; phần thực hành cần người lớn quan sát, lưu bài không cộng điểm hay tự xác nhận đạt. Trường là mô hình minh họa, chưa dựng theo ảnh/bản vẽ. Font tải từ Google Fonts; khi ngoại tuyến dùng font hệ thống.

## Đồ họa 3D

Nhân vật học sinh được dựng theo [ảnh thiết kế lớp 1 do người dùng cung cấp](docs/references/grade1-characters.png): đầu tròn, mắt lớn có điểm sáng, tóc tạo từng lọn, áo trắng, khăn quàng thắt nút hai dải. Bé trai mặc quần soóc xanh, tất trắng, giày dây có mảng xanh; bé gái mặc váy xếp ly, tóc hai bên với nơ hồng và giày có mảng hồng. Kiểu tóc, tông da, trang phục và màu cặp vẫn chọn độc lập; lựa chọn tắt khăn quàng cũ được giữ. Mô hình là hình học 3D, xoay được và dùng chung trong sân trường, lớp học, chế độ nhiều người và hộp chỉnh nhân vật. Lưới và vật liệu được sinh trong ứng dụng, không gọi dịch vụ tạo ảnh lúc chạy.

Nhân vật chớp mắt và thở nhẹ; tùy chọn giảm chuyển động của thiết bị tắt các chuyển động phụ. Tông da được cập nhật đồng bộ mặt, tai, cổ, tay và chân. Giáo viên vẫn dùng lưới giải phẫu MakeHuman hm08 (CC0) từ bản trước; nguồn và SHA-256 trong `src/assets/human-anatomy.sources.json`, giấy phép tại `public/licenses/MakeHuman-CC0.md`. Chạy `PLAYWRIGHT_CHANNEL=chrome node scripts/render-avatar-preview.mjs` để kiểm tra ảnh trước, bên, sau và cận mặt từ mô hình đang chạy.

Bối cảnh giữ phong cách bán thực tế: tường sơn có bề mặt, mái ngói có gờ nổi, sân và nền lớp lát gạch, bàn ghế có vân gỗ và cạnh vát nhẹ. Vật liệu được sinh trực tiếp bằng Canvas; dữ liệu được đóng gói cùng ứng dụng.

Bầu trời mô phỏng tán xạ khí quyển, quầng nắng và mây chuyển động bằng shader. Ánh sáng dùng ACES, phản sáng lấy từ cùng bầu trời và bóng PCF. Gỗ, vỏ cây, ngói, gạch, vữa, cỏ và vải có bản đồ màu, độ nổi và độ nhám riêng; bản đồ dữ liệu dùng không gian màu tuyến tính. Cỏ và hoa chỉ mọc quanh vùng đất ngoài sân lát. Thiết bị cảm ứng/màn hình nhỏ tự dùng bóng 1024 và giới hạn tỉ lệ điểm ảnh 1,5; máy tính dùng bóng 2048 và tối đa 2. Các chi tiết tĩnh lặp lại dùng instancing; các bề mặt chọn ghế gốc được giữ để kiểm tra va chạm bằng ray chính xác. Xích đu, bập bênh, cờ và nhân vật vẫn chuyển động riêng.

Kiểm thử đồ họa có bản render với bóng và phản sáng thật, kiểm tra số lệnh vẽ và cấu hình máy tính bảng mô phỏng. Số lệnh vẽ được ghi trong log kiểm thử; tốc độ khung hình thực tế còn phụ thuộc thiết bị.

## Nhạc sân trường

Trình phát YouTube hiển thị video chính thức: Bống Bống Bang Bang và Trạng Tí (Ngo Thanh Van Official), Bắc Kim Thang – Bé MinChu (Kênh Thiếu Nhi - BHMEDIA). ID và nguồn nằm trong `src/yard-music.js`; đã đối chiếu YouTube oEmbed ngày 08/11/2026.

Góc điều khiển gọn luôn hiện ở sân trường; nhạc tự thử phát khi đăng nhập vào sân trường nếu âm thanh đang bật. Nếu đã lưu tắt tiếng thì không tự tải YouTube. Khi trình duyệt chặn tự phát, bấm phát một lần để bắt đầu. Tạm dừng thủ công được giữ trong phiên; đăng xuất rồi đăng nhập tạo lượt tự phát mới. Video thu gọn còn cao 200 px và được ẩn khi tạm dừng. Video hiện rõ, có điều khiển gốc, chọn bài và bài tiếp; hết bài chuyển sang bài trong danh sách đã chọn. Khung video tối thiểu 200 × 200, dùng `youtube-nocookie.com`, có `origin` và giữ Referer theo `strict-origin-when-cross-origin`. Âm lượng ban đầu 25%; người dùng có thể chỉnh bằng điều khiển YouTube. Không tải hoặc tách MP3.

Video dừng khi đóng khung nhạc, vào lớp, mở hộp thoại, chuyển tab hoặc khung video bị cuộn khuất quá nửa. Nút âm thanh chung vẫn bật/tắt nhạc và âm thanh phần thưởng; giữ lựa chọn trên thiết bị. Nếu trình duyệt chặn phát tự động, giao diện yêu cầu bấm phát; nếu video bị gỡ/chặn nhúng, có thể chọn bài khác hoặc mở nguồn chính thức.

Website hướng tới trẻ em cần được gắn thẻ tương ứng trong Search Console theo [hướng dẫn Google](https://support.google.com/youtube/answer/171780?hl=vi). Thẻ `google-site-verification` phục vụ xác minh quyền sở hữu để cấu hình này.
