// Original draft questions, aligned to exact topic names in the catalog.
// Levels are provisional. Teachers must solve and review before using.
// Answer indexes are zero-based; every item includes a worked reason.
const out=[];
function add(g,s,t,items){
 for(const [level,prompt,options,answer,explanation] of items) out.push({grade:g,subject:s,topic:t,type:'mcq',level,prompt,options,answer,explanation,origin:'Class.id.vn · Câu dự thảo theo danh mục '+s+' '+g+'; cần GV duyệt'});
}
add(3,'Tin học','Chuột, bàn phím và gõ chữ',[
 [1,'Thao tác nào dùng để chọn một biểu tượng trên màn hình?',['Cuộn bánh xe','Nháy nút trái chuột','Rút dây chuột','Nhấn giữ phím cách'],1,'Nháy chuột trái một lần thường chọn biểu tượng.'],
 [2,'Em muốn xóa kí tự ngay bên trái con trỏ khi đang gõ. Phím nào phù hợp?',['Space','Enter','Backspace','Shift'],2,'Backspace xóa kí tự ngay trước con trỏ soạn thảo.'],
 [3,'Em đang gõ tên “Lan” nhưng lỡ gõ “Lann”, con trỏ ở sau chữ n cuối. Em làm gì để sửa mà không gõ lại cả tên?',['Nhấn Backspace một lần','Nhấn Enter','Nhấn Space hai lần','Nhấn Shift một lần'],0,'Xóa chữ n thừa bằng Backspace, các kí tự khác được giữ nguyên.']
]);
add(3,'Tin học','Internet và an toàn thông tin',[
 [1,'Internet giúp em thực hiện việc nào?',['Làm máy tính chạy không cần điện','Thay thế hoàn toàn bàn phím','Tăng kích thước màn hình','Tìm thông tin học tập trực tuyến'],3,'Internet cho phép truy cập thông tin và trao đổi qua mạng.'],
 [2,'Một người lạ trên mạng hỏi mật khẩu trò chơi của em. Em nên làm gì?',['Không cung cấp và báo người lớn','Gửi ngay mật khẩu','Đăng mật khẩu lên nhóm lớp','Đổi mật khẩu thành 123'],0,'Mật khẩu là thông tin riêng, không chia sẻ cho người lạ.'],
 [3,'Em thấy một thông tin lạ trên mạng nói ngày mai trường nghỉ, nhóm lớp chưa có thông báo. Cách xử lí phù hợp nhất là gì?',['Chia sẻ ngay','Không đi học dù chưa rõ','Hỏi giáo viên hoặc phụ huynh để xác minh','Chụp và đăng kèm tên tất cả bạn'],2,'Đối chiếu thông tin với nguồn chính thức trước khi hành động.']
]);
add(10,'Tin học','Dữ liệu và thông tin số',[
 [1,'Một byte gồm bao nhiêu bit?',['4','8','16','32'],1,'Một byte có 8 bit.'],
 [1,'Dữ liệu nào là một ví dụ về dữ liệu số?',['Âm thanh chưa được ghi','Cuốn vở giấy chưa số hóa','Tệp ảnh PNG trong máy tính','Hạt phấn trên bảng'],2,'Tệp PNG biểu diễn hình ảnh bằng dữ liệu số.'],
 [2,'Theo quy ước 1 KiB = 1024 byte, 3 KiB bằng bao nhiêu byte?',['3072','3000','1024','4096'],0,'3 × 1024 = 3072 byte.'],
 [3,'Thiết bị chỉ còn 5 MiB, cần lưu ba tệp lần lượt 2 MiB, 1 MiB và 3 MiB. Cần giải phóng tối thiểu bao nhiêu MiB?',['0','2','3','1'],3,'Tổng 6 MiB, thiếu 6 − 5 = 1 MiB.']
]);
add(10,'Tin học','Thiết bị số trong đời sống',[
 [1,'Thiết bị nào thường dùng để đưa ảnh giấy thành tệp số?',['Máy quét','Loa','Máy chiếu','Bộ phát Wi-Fi'],0,'Máy quét chuyển hình ảnh giấy sang dữ liệu số.'],
 [2,'Tên tệp “bai_tap.pdf” giúp nhận biết điều gì?',['Dung lượng luôn là 1 MB','Tệp có định dạng PDF theo phần mở rộng','Tệp chứa ảnh bắt buộc','Tệp không thể đổi tên'],1,'Phần mở rộng .pdf là dấu hiệu định dạng PDF.'],
 [3,'Cần chuyển một tài liệu từ máy A sang B khi không có mạng, cả hai có cổng USB phù hợp. Cách nào trực tiếp và không yêu cầu gửi dữ liệu lên mạng?',['Đăng lên mạng xã hội','Dùng trình duyệt tìm tài liệu','Chép tệp qua USB đáng tin cậy, kiểm tra tệp sau khi chép','Xóa tệp trên máy A'],2,'USB cho phép sao chép cục bộ; kiểm tra tệp đảm bảo chuyển thành công.']
]);
add(10,'Tin học','Internet và sử dụng an toàn',[
 [1,'Địa chỉ website có https thường cho biết điều gì?',['Trang luôn đúng sự thật','Kết nối sử dụng giao thức HTTPS','Không bao giờ có mã độc','Không cần mật khẩu'],1,'HTTPS bảo vệ kết nối; không bảo đảm nội dung hoặc người vận hành đáng tin.'],
 [2,'Một email yêu cầu nhấp liên kết để nhập mật khẩu vì tài khoản sắp khóa. Dấu hiệu nào đáng cảnh giác nhất?',['Có ngày gửi','Có chữ viết hoa','Yêu cầu khẩn cấp cung cấp mật khẩu qua liên kết','Có tiêu đề'],2,'Yêu cầu khẩn cấp cung cấp mật khẩu là dấu hiệu lừa đảo.'],
 [3,'Bạn nhận được email giống ngân hàng, yêu cầu xác nhận bằng liên kết. Chọn cách kiểm tra an toàn nhất.',['Mở ứng dụng/trang chính thức bằng địa chỉ đã biết rồi kiểm tra thông báo','Nhập mật khẩu thử','Chuyển email cho cả lớp','Tải tệp đính kèm trước'],0,'Xác minh qua kênh chính thức độc lập, không sử dụng liên kết đáng ngờ.']
]);
add(11,'Tin học','Hệ điều hành và phần mềm',[
 [1,'Hệ điều hành nào thường được dùng trên máy tính cá nhân của Apple?',['Excel','macOS','Chrome','PowerPoint'],1,'macOS là hệ điều hành.'],
 [1,'Chức năng cơ bản của hệ điều hành là gì?',['Chỉ soạn văn bản','Chỉ tạo ảnh','Quản lí tài nguyên máy và cung cấp môi trường chạy ứng dụng','Thay thế phần cứng'],2,'Hệ điều hành quản lí phần cứng và dịch vụ cho chương trình.'],
 [2,'Một chương trình đang chạy cần đọc tệp mà không có quyền. Thành phần nào thực thi quyền truy cập tệp?',['Hệ điều hành','Màn hình','Bàn phím','Máy in'],0,'Hệ điều hành kiểm soát quyền truy cập hệ thống tệp.'],
 [3,'Máy chạy chậm khi mở nhiều ứng dụng; trình quản lí tác vụ cho thấy RAM gần đầy. Việc nào phù hợp để giải quyết trước khi mua phần cứng?',['Xóa mọi tệp hệ thống','Tắt bảo vệ máy','Gỡ hệ điều hành','Đóng ứng dụng không cần thiết và kiểm tra lại RAM'],3,'Giảm số tiến trình đang dùng RAM, sau đó quan sát mức sử dụng.']
]);
add(11,'Tin học','Thông tin trên mạng',[
 [1,'Dịch vụ nào phù hợp để tìm các trang web theo từ khóa?',['Máy tìm kiếm','Máy in','Trình tính toán ngoại tuyến','Máy quét'],0,'Máy tìm kiếm lập chỉ mục và trả kết quả theo truy vấn.'],
 [2,'Khi so sánh hai bài viết dùng số liệu khác nhau, yếu tố nào giúp đánh giá độ tin cậy?',['Màu nền','Nguồn gốc, thời điểm và phương pháp thu thập số liệu','Số hình minh họa','Độ dài tiêu đề'],1,'Căn cứ và thời điểm giúp đánh giá số liệu có còn phù hợp.'],
 [3,'Nhóm học sinh cần cùng sửa một tài liệu nhưng không muốn người ngoài xem. Nên thiết lập chia sẻ thế nào?',['Công khai ai cũng chỉnh','Gửi mật khẩu tài khoản chung','Chỉ cấp quyền chỉnh sửa cho thành viên được xác định','Đăng toàn bộ lên mạng xã hội'],2,'Giới hạn người nhận và quyền theo nhu cầu.']
]);
add(11,'Tin học','Cơ sở dữ liệu',[
 [1,'Trong bảng dữ liệu học sinh giả định, mỗi hàng thường biểu diễn gì?',['Một bản ghi','Một hệ điều hành','Một trình duyệt','Một kiểu chữ'],0,'Hàng là bản ghi chứa các giá trị của một đối tượng.'],
 [2,'Bảng Sách có cột Mã sách duy nhất, Tên sách có thể trùng. Cột nào phù hợp làm khóa chính?',['Tên sách','Mã sách','Màu bìa','Số trang'],1,'Khóa chính phải xác định duy nhất bản ghi.'],
 [3,'Bảng Lớp có khóa Mã lớp; bảng Học sinh có Mã HS duy nhất và Mã lớp. Muốn liên kết mỗi học sinh với lớp, dùng cột nào làm khóa ngoại trong bảng Học sinh?',['Mã HS','Tên học sinh','Mã lớp','Ngày sinh'],2,'Mã lớp tham chiếu khóa chính của bảng Lớp.']
]);
add(12,'Tin học','Trí tuệ nhân tạo trong đời sống',[
 [1,'Ứng dụng nào dưới đây là ví dụ về nhận dạng bằng AI?',['Đồng hồ cơ','Tính tổng bằng máy tính tay','Hệ thống nhận dạng chữ viết tay từ ảnh','Bật đèn bằng công tắc'],2,'Nhận dạng chữ viết tay có thể dùng mô hình học máy nhận diện mẫu trong ảnh.'],
 [1,'Dữ liệu huấn luyện của mô hình học máy dùng để làm gì?',['Giúp mô hình học quy luật từ ví dụ','Khiến máy không cần điện','Bảo đảm mọi dự đoán đúng','Thay thế hoàn toàn việc kiểm tra'],0,'Mô hình học từ ví dụ; kết quả vẫn cần đánh giá.'],
 [2,'Vì sao kết quả dự đoán của một mô hình AI có thể sai với dữ liệu mới?',['Vì AI luôn ngẫu nhiên','Vì mô hình có thể học chưa đủ hoặc dữ liệu mới khác dữ liệu huấn luyện','Vì máy tính không lưu được tệp','Vì màn hình không đủ lớn'],1,'Khác biệt phân bố dữ liệu và hạn chế mô hình có thể gây sai số.'],
 [3,'AI đưa ra một thông tin tuyển sinh nhưng không có tài liệu gốc. Trước khi đăng, em nên làm gì?',['Đăng ngay vì câu văn trôi chảy','Tăng độ dài câu trả lời','Chỉ hỏi AI lại cùng câu','Đối chiếu thông báo chính thức và sửa thông tin không có căn cứ'],3,'AI có thể tạo thông tin sai; nguồn gốc chính thức là căn cứ kiểm chứng.']
]);
add(12,'Tin học','Thiết bị và giao thức kết nối mạng',[
 [1,'Thiết bị nào thường chuyển tiếp gói tin giữa các mạng IP?',['Router','Loa','Máy in','Bàn phím'],0,'Router kết nối và định tuyến giữa các mạng.'],
 [2,'DNS giúp trình duyệt thực hiện việc gì?',['Nén hình ảnh','Phân giải tên miền thành thông tin địa chỉ mạng phù hợp','Mã hóa ổ đĩa','Chuyển PDF sang Word'],1,'DNS hỗ trợ tra cứu tên miền, thường trả địa chỉ IP.'],
 [3,'Máy truy cập được địa chỉ IP của máy chủ nhưng không phân giải được tên miền đã biết, các máy khác vẫn truy cập tên miền đó. Nên kiểm tra gì trước?',['Thay màn hình','Xóa tất cả tài liệu','Cấu hình và khả năng kết nối DNS trên máy gặp lỗi','Đổi bàn phím'],2,'Khi kết nối IP còn hoạt động nhưng phân giải tên thất bại, kiểm tra DNS là hướng phù hợp.']
]);
add(12,'Tin học','Trang web với HTML',[
 [1,'Thẻ HTML nào tạo liên kết?',['<p>','<a>','<h1>','<ul>'],1,'Thẻ a kết hợp thuộc tính href tạo siêu liên kết.'],
 [2,'Cặp thẻ nào biểu diễn một mục trong danh sách không thứ tự?',['<ul> và <li>','<table> và <tr>','<head> và <title>','<p> và <br>'],0,'ul chứa danh sách, li là một mục.'],
 [3,'Một trang có ảnh giới thiệu sự kiện; khi ảnh không tải, muốn người đọc vẫn biết nội dung ảnh. Cách viết nào đúng?',['<img src="anh.jpg" width="300">','<img href="anh.jpg">','<img src="anh.jpg" alt="Sinh viên thực hành trong phòng thí nghiệm">','<img title="ảnh">'],2,'src xác định nguồn ảnh; alt mô tả nội dung thay thế khi ảnh không tải hoặc dùng trình đọc màn hình.']
]);
add(10,'Toán','Mệnh đề toán học và tập hợp',[
 [1,'Câu nào là mệnh đề toán học?',['Bạn có khỏe không?','Hãy mở sách!','7 là số nguyên tố.','x + 2 = 5 với x chưa xác định.'],2,'Câu “7 là số nguyên tố” có giá trị đúng xác định.'],
 [1,'Cho A={1,2,3}. Phần tử nào thuộc A?',['4','2','0','5'],1,'2 được liệt kê trong A.'],
 [2,'Cho A={1,2,3}, B={2,3,4}. Giao của A và B là gì?',['{2,3}','{1,4}','{1,2,3,4}','{3,4}'],0,'Giao gồm các phần tử chung là 2 và 3.'],
 [3,'Trong nhóm 30 học sinh, 18 thích Toán, 15 thích Tin, 8 thích cả hai. Có bao nhiêu bạn thích ít nhất một môn?',['33','10','23','25'],3,'Dùng công thức hợp: 18 + 15 − 8 = 25.']
]);
add(10,'Toán','Bất phương trình tuyến tính hai ẩn',[
 [1,'Điểm nào thỏa mãn x+y≤3?',['(1,2)','(2,2)','(3,1)','(4,0)'],0,'1+2=3 thỏa dấu ≤.'],
 [2,'Miền nghiệm x≥0, y≥0, x+y≤4 nằm trong hình nào?',['Nửa mặt phẳng x<0','Tam giác có đỉnh (0,0),(4,0),(0,4)','Toàn bộ mặt phẳng','Chỉ đường thẳng x+y=4'],1,'Các trục tọa độ và đường x+y=4 giới hạn miền tam giác.'],
 [3,'Xưởng dùng 2 giờ cho mỗi sản phẩm A, 3 giờ cho B, tổng không quá 12 giờ. Số lượng (x,y) nào khả thi?',['(4,2)','(3,3)','(3,2)','(5,1)'],2,'2×3+3×2=12, các phương án khác vượt 12.']
]);
add(10,'Toán','Hàm bậc hai và đồ thị parabol',[
 [1,'Đồ thị y=x² mở theo hướng nào?',['Lên trên','Xuống dưới','Sang trái','Sang phải'],0,'Hệ số bậc hai dương nên parabol mở lên.'],
 [2,'Đỉnh của y=(x−2)²+3 có tọa độ nào?',['(−2,3)','(2,3)','(3,2)','(2,−3)'],1,'Dạng y=a(x−h)²+k có đỉnh (h,k).'],
 [3,'Vật chuyển động có độ cao h(t)=−t²+6t+1 (m), t từ 0 đến 6 giây. Khi nào đạt độ cao lớn nhất?',['1 giây','2 giây','3 giây','6 giây'],2,'h(t)=−(t−3)²+10 đạt cực đại tại t=3.']
]);
add(11,'Toán','Lượng giác và phương trình',[
 [1,'sin(π/2) bằng bao nhiêu?',['0','1','−1','1/2'],1,'Tại góc π/2 trên đường tròn lượng giác, tung độ bằng 1.'],
 [1,'Chu kỳ cơ bản của hàm y=sin x là gì?',['π','π/2','2π','4π'],2,'sin(x+2π)=sin x; chu kỳ dương nhỏ nhất là 2π.'],
 [2,'Trong khoảng [0,2π), phương trình cos x=0 có nghiệm nào?',['π/2 và 3π/2','0 và π','π/4 và 3π/4','π và 2π'],0,'Hoành độ bằng 0 ở góc π/2 và 3π/2.'],
 [3,'Mô hình độ cao h(t)=3+2sin(πt/6) (m), t tính bằng giờ. Trong 0≤t≤6, thời điểm độ cao lớn nhất là khi nào?',['0','2','6','3'],3,'Sin đạt 1 khi πt/6=π/2, nên t=3.']
]);
add(11,'Toán','Dãy số và các cấp số',[
 [1,'Cấp số cộng 2,5,8,11,... có công sai là bao nhiêu?',['3','2','5','6'],0,'Hiệu hai số hạng liên tiếp bằng 3.'],
 [2,'Cấp số nhân có u₁=3, công bội q=2. Số hạng u₄ bằng bao nhiêu?',['12','24','18','48'],1,'u₄=3×2³=24.'],
 [3,'Tuần đầu tiết kiệm 50 nghìn đồng, mỗi tuần sau tăng thêm 10 nghìn. Sau 4 tuần tổng tiết kiệm là bao nhiêu?',['200 nghìn','220 nghìn','260 nghìn','320 nghìn'],2,'50+60+70+80=260 nghìn đồng.']
]);
add(11,'Toán','Giới hạn và tính liên tục',[
 [1,'Giới hạn của 1/n khi n tiến tới vô cùng là bao nhiêu?',['0','1','∞','−1'],0,'1/n tiến dần về 0 khi n tăng không giới hạn.'],
 [2,'Giới hạn của (x²−1)/(x−1) khi x tiến tới 1, x≠1, bằng bao nhiêu?',['0','2','1','Không tồn tại'],1,'Rút gọn thành x+1 khi x≠1, giới hạn bằng 2.'],
 [3,'Cho f(x)=2x+1 khi x<2, f(x)=a khi x=2, f(x)=x+3 khi x>2. Chọn a để f liên tục tại 2.',['2','4','5','7'],2,'Cả hai giới hạn một phía đều bằng 5; cần f(2)=5.']
]);
add(12,'Toán','Khảo sát hàm số bằng đạo hàm',[
 [1,'Đạo hàm của f(x)=x² là gì?',['x','2x','x³','2'],1,'Dùng quy tắc đạo hàm lũy thừa.'],
 [1,'Nếu f′(x)>0 trên một khoảng thì f có tính chất gì trên khoảng đó?',['Nghịch biến','Không xác định','Đồng biến','Luôn bằng 0'],2,'Dấu đạo hàm dương trên khoảng suy ra hàm đồng biến.'],
 [2,'Hàm f(x)=x³−3x có các điểm dừng (f′(x)=0) tại đâu?',['x=−1 và x=1','x=0','x=−3 và x=3','x=1 duy nhất'],0,'f′(x)=3x²−3=0 khi x²=1.'],
 [3,'Một hình chữ nhật có chu vi 20 m. Chiều dài và chiều rộng nào cho diện tích lớn nhất?',['8 m và 2 m','6 m và 4 m','7 m và 3 m','5 m và 5 m'],3,'S(x)=x(10−x)=25−(x−5)² đạt cực đại tại x=5.']
]);
add(12,'Toán','Nguyên hàm, tích phân và ứng dụng',[
 [1,'Một nguyên hàm của 2x là gì?',['x²','2','2x²','x'],0,'Đạo hàm x² bằng 2x.'],
 [2,'Tích phân từ 0 đến 2 của hàm y=x bằng bao nhiêu?',['1','2','4','0'],1,'[x²/2] từ 0 đến 2 bằng 2.'],
 [3,'Vận tốc v(t)=2t m/s, t từ 0 đến 3 giây. Quãng đường đi được là bao nhiêu?',['3 m','6 m','9 m','12 m'],2,'Vận tốc không âm, quãng đường là tích phân 2t từ 0 đến 3, bằng 9 m.']
]);
add(12,'Toán','Vectơ và tọa độ không gian',[
 [1,'Cho A(1,2,3), B(3,2,4). Vectơ AB có tọa độ nào?',['(2,0,1)','(4,4,7)','(−2,0,−1)','(2,2,1)'],0,'Lấy tọa độ B trừ tọa độ A.'],
 [2,'Khoảng cách giữa A(0,0,0) và B(1,2,2) là bao nhiêu?',['5','3','9','√5'],1,'AB=√(1²+2²+2²)=3.'],
 [3,'Mặt phẳng có phương trình x+2y+z=6. Điểm nào nằm trên mặt phẳng (ví dụ vị trí cảm biến)?',['(0,0,5)','(2,2,1)','(1,2,1)','(2,1,3)'],2,'1+2×2+1=6, các điểm khác cho 5 hoặc 7.']
]);
export const expandedBank=out;
