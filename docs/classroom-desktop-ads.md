# Thử nghiệm cột quảng cáo desktop cho lớp học 3D

Bản công khai mặc định **tắt**, cả desktop và mobile. Bản xem thử chạy trên localhost: `VITE_CLASSROOM_DESKTOP_ADS=demo npm run dev:web`. Vào lớp và ngồi trước bảng để thấy vị trí mô phỏng; không tải bất kỳ quảng cáo lớp 3D thật nào.

- Chỉ một cột HTML ngoài khung WebGL bên phải. Chiều rộng tối thiểu 1720 CSS px, chiều cao từ 820 px, con trỏ chính xác và hỗ trợ hover; thiết bị nhận diện là mobile hoặc iPad không tải. Dành 166 CSS px giữa mép khung và cột. Không phủ bảng hay đặt cạnh nút thao tác.
- Không hiển thị trên sân trường, màn đăng nhập, cửa sổ làm bài, khi mở khung trò chuyện, khi tab ẩn hay chơi toàn màn hình. Đóng cột khi không còn đủ điều kiện hoặc không có quảng cáo. Không tự làm mới vị trí; một lần yêu cầu mỗi lần tải trang.
- Không thay đổi quảng cáo ở học liệu hiện có. Không gửi hồ sơ, điểm hoặc nội dung chat vào tham số của cột quảng cáo. Nếu được mở, yêu cầu đặt TFAT child.

## Điều kiện trước khi bật thật

1. Xác nhận `class.id.vn` đã ở trạng thái **Sẵn sàng** trên AdSense. Xác minh trang và vị trí có thể phục vụ quảng cáo theo chính sách hiện hành, bao gồm trang chơi game, khu vực tương tác, nội dung có thể đánh giá và bảo vệ dữ liệu trẻ em. Khoảng cách là biện pháp giảm bấm nhầm, không phải chứng nhận.
2. Rà lại chính sách quyền riêng tư đang cam kết lớp 3D không tải AdSense và duyệt thật trên Edge/Chrome, điện thoại, thu/phóng, F11, chế độ toàn màn hình, các hộp thoại và chat. Kiểm tra đồng ý phù hợp khi cần. Giữ Auto Ads không tự chèn quảng cáo vào lớp hoặc mobile.
3. Sau phê duyệt riêng, dùng mã đơn vị quảng cáo riêng cho desktop lớp 3D trong `VITE_CLASSROOM_DESKTOP_AD_SLOT`, và `VITE_CLASSROOM_DESKTOP_ADS=approved` trong bản build public. Không bật cờ hay yêu cầu xét duyệt chỉ vì đã merge cấu hình tắt.
4. Nếu cần hoàn nguyên, bỏ cờ và triển khai lại. Đo doanh thu và tỷ lệ học tiếp; không tự bấm quảng cáo.

Tham chiếu: [hướng dẫn vị trí trên trang chơi game](https://support.google.com/adsense/answer/2768340?hl=vi), [gắn nhãn theo độ tuổi](https://support.google.com/adsense/answer/9007197?hl=vi).
