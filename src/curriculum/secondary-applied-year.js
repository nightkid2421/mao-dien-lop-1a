// Original, topic-specific practice. sourceUnits identifies grouped textbook coverage;
// these short modules support learning and do not replace software/practical assessment.
export const secondaryAppliedBanks={6:{},7:{},8:{},9:{}};
function add(grade,subject,title,sourceUrl,sourceUnits,summary,text,activity){
 const rows=text.trim().split('\n').map(line=>line.split('|'));
 if(rows.length!==10||rows.some(row=>row.length!==4))throw new Error(`Invalid authored module: ${grade}/${title}`);
 (secondaryAppliedBanks[grade][subject]??=[]).push({title,sourceUrl,sourceUnits,summary,rows,activity});
}
const computer6='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-tin-hoc-6.4485942334';
const computer7='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-tin-hoc-7.4485947583';
const computer8='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-tin-hoc-8.4485956123';
const computer9='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-tin-hoc-9.4491283774';
add(6,'informatics','Thông tin, dữ liệu và biểu diễn trong máy tính',computer6,['1','2','3'],
'Thông tin giúp nhận biết và quyết định; dữ liệu là cách ghi lại thông tin. Quá trình xử lí gồm thu nhận, lưu trữ, xử lí và truyền. Máy tính biểu diễn dữ liệu bằng các dãy bit; một byte gồm 8 bit.',`
Một bản ghi nhiệt độ mỗi giờ là gì?|Dữ liệu|Thiết bị ra|Phần mềm
Đọc bản tin dự báo để chọn áo mưa là sử dụng gì?|Thông tin để quyết định|Chỉ vật mang tin|Một bộ vi xử lí
Vật nào mang thông tin?|Tấm biển báo|Không có vật nào|Chỉ bộ nhớ RAM
Máy quét đưa ảnh vào máy tính thuộc hoạt động nào?|Thu nhận dữ liệu|In kết quả|Phát âm thanh
Ghi tệp vào ổ đĩa thuộc hoạt động nào?|Lưu trữ|Thu nhận bằng mắt|Điều khiển chuột
Máy tính tính trung bình các số là bước nào?|Xử lí dữ liệu|Chỉ truyền tin|Chỉ lưu giấy
Gửi tệp cho bạn là hoạt động nào?|Truyền thông tin|Xóa phần mềm|Định dạng ổ cứng
Một bit có thể nhận những giá trị nào?|0 hoặc 1|Từ 0 đến 9|Mọi chữ cái
Một byte gồm bao nhiêu bit?|8|10|2
Vì sao cần kiểm tra dữ liệu nhập?|Dữ liệu sai có thể dẫn đến kết quả sai|Máy luôn tự sửa mọi lỗi|Dữ liệu không ảnh hưởng kết quả
`,'Lập bảng nhiệt độ giả định trong ba ngày, chỉ rõ dữ liệu thu nhận và thông tin rút ra; không ghi thông tin cá nhân.');
add(6,'informatics','Mạng máy tính và trao đổi thông tin an toàn',computer6,['4','5','6','7','8','9'],
'Mạng nối thiết bị để trao đổi và dùng chung tài nguyên. Internet kết nối các mạng; Web là một dịch vụ trên Internet. Trình duyệt mở trang web; máy tìm kiếm hỗ trợ tìm trang. Thư điện tử cần kiểm tra người nhận, tệp đính kèm và dấu hiệu lừa đảo.',`
Mạng máy tính giúp các máy làm gì?|Trao đổi dữ liệu và dùng chung tài nguyên|Tăng kích thước màn hình|Không cần thiết bị kết nối
Thiết bị nào giúp nối các máy trong mạng có dây?|Bộ chuyển mạch|Máy quét ảnh|Loa
Internet là gì?|Mạng kết nối các mạng trên toàn cầu|Một tệp văn bản|Tên của mọi máy tính
Web khác Internet thế nào?|Web là một dịch vụ trên Internet|Web là toàn bộ thiết bị điện|Hai từ luôn chỉ một phần mềm
Phần mềm nào dùng để xem trang web?|Trình duyệt|Phần mềm vẽ ngoại tuyến|Trình gõ phím
Địa chỉ của trang web thường được nhập ở đâu?|Thanh địa chỉ|Nút tắt nguồn|Khay giấy
Muốn tìm lịch sử địa phương, nên nhập gì?|Từ khóa cụ thể về địa phương và thời kì|Mật khẩu của mình|Một chuỗi ngẫu nhiên
Kí hiệu nào thường có trong địa chỉ email?|@|# ở mọi vị trí|Dấu căn bậc hai
Email lạ yêu cầu gửi mật khẩu: em làm gì?|Không cung cấp và báo người lớn tin cậy|Gửi ngay|Chuyển tiếp mật khẩu cho cả lớp
Trước khi gửi ảnh bạn bè, cần làm gì?|Xin phép và kiểm tra người nhận|Đăng công khai trước|Ghi thêm địa chỉ nhà của bạn
`,'Tạo bản nháp thư hỏi bài có tiêu đề, lời chào và nội dung rõ ràng; giáo viên xem trước, không gửi thư cho người lạ.');
add(6,'informatics','Sơ đồ tư duy và sổ lưu niệm số',computer6,['10','11','12','13','14'],
'Sơ đồ tư duy tổ chức ý từ chủ đề trung tâm thành nhánh. Văn bản dùng định dạng kí tự, đoạn và bảng để dễ đọc. Tìm kiếm và thay thế cần xem phạm vi và kiểm tra từng trường hợp; sổ lưu niệm phải có sự đồng ý khi dùng ảnh và thông tin của người khác.',`
Chủ đề trung tâm của sơ đồ tư duy đặt ở đâu?|Vị trí kết nối các nhánh chính|Trong mọi ô của bảng|Trong phần mật khẩu
Nhánh chính của sơ đồ nên biểu diễn gì?|Một ý lớn liên quan chủ đề|Toàn bộ sách chép liền|Tên tệp máy tính ngẫu nhiên
Đổi cỡ chữ tác động chủ yếu vào gì?|Định dạng kí tự|Nội dung mọi tệp|Số dòng của ổ đĩa
Căn giữa tiêu đề là thao tác với gì?|Đoạn văn bản|Tốc độ mạng|Thiết bị in
Thông tin họ tên và lời chúc của nhiều bạn nên sắp xếp bằng gì?|Bảng có hàng và cột|Một đoạn không dấu cách|Nhiều khoảng trắng tùy ý
Giao của một hàng và một cột là gì?|Ô|Trang|Nhánh
Công cụ Find dùng để làm gì?|Tìm chuỗi kí tự|Tự viết kết luận|Tạo tài khoản
Replace All có rủi ro gì?|Thay cả chỗ không mong muốn nếu phạm vi sai|Chỉ thay duy nhất một từ|Không bao giờ thay văn bản
Ảnh trong sổ lưu niệm cần điều kiện gì?|Được phép sử dụng và phù hợp nội dung|Càng nhiều dữ liệu riêng càng tốt|Không cần hỏi người trong ảnh
Trước khi in sổ lưu niệm, nên dùng chức năng gì?|Xem trước khi in|Xóa tệp gốc|Tháo bộ nhớ
`,'Tạo một trang lưu niệm với tên giả, một bảng lời chúc và hình tự vẽ; kiểm tra bố cục và quyền dùng ảnh.');
add(6,'informatics','Thuật toán, cấu trúc điều khiển và chương trình',computer6,['15','16','17'],
'Thuật toán là một dãy hữu hạn các bước rõ ràng để giải quyết nhiệm vụ. Ba cấu trúc điều khiển cơ bản là tuần tự, rẽ nhánh và lặp. Chương trình mô tả thuật toán bằng ngôn ngữ lập trình để máy tính thực hiện.',`
Chỉ dẫn nào rõ ràng nhất cho thuật toán pha nước?|Rót 200 ml nước vào cốc sạch|Làm cho ngon|Tùy lúc nghĩ ra
Đặc điểm nào cần có của thuật toán?|Các bước rõ ràng và kết thúc|Chạy vô hạn bắt buộc|Không có thứ tự
Sơ đồ khối thường dùng hình thoi cho gì?|Điều kiện rẽ nhánh|Mọi dữ liệu in ra|Điểm kết thúc duy nhất
Làm lần lượt bước 1 rồi bước 2 là cấu trúc gì?|Tuần tự|Lặp vô hạn|Rẽ nhánh
Nếu trời mưa thì mang áo mưa là cấu trúc gì?|Rẽ nhánh|Chỉ tuần tự|Không có điều kiện
Thực hiện 5 lần việc gõ một nhịp là cấu trúc gì?|Lặp|Chỉ nhập dữ liệu|Chỉ lưu trữ
Điều kiện của rẽ nhánh thường được đánh giá thế nào?|Đúng hoặc sai|Chỉ bằng màu|Chỉ bằng cỡ chữ
Chương trình máy tính được viết bằng gì?|Ngôn ngữ lập trình|Chỉ lời thì thầm|Mọi bức ảnh không cần quy tắc
Đầu vào của bài tính tổng hai số là gì?|Hai số cần cộng|Chỉ kết quả tổng|Tên máy in
Với đầu vào 4 và 7, thuật toán cộng cho đầu ra gì?|11|47|3
`,'Vẽ sơ đồ khối tìm số lớn hơn trong hai số, thử với cặp bằng nhau và hai cặp khác nhau.');
add(7,'informatics','Thiết bị, phần mềm và quản lí tệp',computer7,['1','2','3'],
'Thiết bị vào đưa dữ liệu vào; thiết bị ra đưa kết quả ra ngoài. Hệ điều hành quản lí phần cứng và tài nguyên, ứng dụng phục vụ nhiệm vụ cụ thể. Tệp cần tên dễ nhận biết, thư mục hợp lí và bản sao lưu.',`
Thiết bị nào chủ yếu nhập âm thanh?|Micro|Loa|Máy in
Màn hình cảm ứng có thể đóng vai trò gì?|Vừa vào vừa ra|Chỉ vào|Chỉ lưu trữ lâu dài
Hệ điều hành quản lí gì?|Tài nguyên và hoạt động của máy|Chỉ giấy in|Chỉ nội dung một bài thơ
Phần mềm bảng tính thuộc nhóm nào?|Phần mềm ứng dụng|Thiết bị vào|Vật liệu cơ khí
Tệp có đuôi .png thường chứa gì?|Hình ảnh|Lệnh tắt điện|Chỉ âm thanh
Đặt tên thư mục nào giúp tìm bài học?|Lop7/TinHoc/HocKi1|Mọi thư mục cùng tên|Một kí tự bất kì cho tất cả
Sao chép tệp khác di chuyển ở điểm nào?|Bản gốc vẫn còn ở vị trí cũ|Luôn xóa bản gốc|Luôn đổi nội dung
Trước khi xóa thư mục, cần kiểm tra gì?|Nội dung và bản sao cần giữ|Chỉ màu biểu tượng|Chỉ tên bàn phím
Bản sao lưu nên được giữ ở đâu?|Thiết bị hoặc nơi lưu khác phù hợp|Chỉ cùng một tệp duy nhất|Trong thùng rác
Máy yêu cầu cập nhật từ nguồn lạ, em nên làm gì?|Hỏi người quản lí thiết bị và xác minh nguồn|Cài ngay mọi tệp|Tắt phần mềm bảo vệ
`,'Tạo cây thư mục cho học kì, sao chép một tệp thử và kiểm tra bản gốc; không xóa tệp của người khác.');
add(7,'informatics','Mạng xã hội và ứng xử trên mạng',computer7,['4','5'],
'Mạng xã hội hỗ trợ chia sẻ và tương tác nhưng có rủi ro lộ dữ liệu, tin sai và bắt nạt. Cần kiểm tra nguồn, giới hạn thông tin cá nhân, tôn trọng người khác và cân bằng thời gian sử dụng.',`
Chức năng đặc trưng của mạng xã hội là gì?|Kết nối và trao đổi nội dung giữa người dùng|Chỉ đo điện áp|Chỉ chạy tính toán ngoại tuyến
Thông tin nào không nên đăng công khai?|Địa chỉ nhà và lịch vắng nhà|Bài giới thiệu thư viện công cộng|Tranh tự vẽ không có dữ liệu riêng
Tin giật gân không rõ nguồn nên được xử lí thế nào?|Kiểm chứng trước khi chia sẻ|Chia sẻ để được nhiều lượt xem|Thêm chi tiết tự nghĩ
Bình luận khác ý kiến cần thế nào?|Lịch sự và có lí lẽ|Công kích ngoại hình|Tiết lộ bí mật người viết
Bị người lạ quấy rối, em nên làm gì?|Chặn, lưu bằng chứng phù hợp và báo người lớn|Hẹn gặp một mình|Gửi thông tin riêng để xin dừng
Đăng ảnh của bạn cần gì?|Sự đồng ý của bạn|Chỉ cần mình thích|Không cần cân nhắc
Hành vi nào là bắt nạt trên mạng?|Liên tục đăng lời xúc phạm một bạn|Góp ý lịch sự|Hỏi bài trong nhóm lớp
Một bài đăng đã xóa có chắc biến mất hoàn toàn không?|Không, có thể đã bị chụp hoặc sao chép|Chắc chắn mất mọi bản sao|Chỉ người đăng mới có thể lưu
Cách nào giúp cân bằng sử dụng mạng?|Đặt thời gian và ưu tiên học, ngủ, vận động|Thức suốt đêm|Bỏ mọi hoạt động ngoài trời
Nguồn tin đáng tin cần được xem xét theo gì?|Tác giả, bằng chứng và thời điểm|Chỉ số lượt thích|Chỉ màu giao diện
`,'Phân tích một bài đăng giả định, đánh dấu dữ liệu riêng cần bỏ và viết lời phản hồi lịch sự.');
add(7,'informatics','Bảng tính: công thức, hàm và trình bày',computer7,['6','7','8','9','10'],
'Ô được xác định bởi cột và hàng như B3. Công thức bắt đầu bằng dấu bằng; tham chiếu ô giúp tính lại khi dữ liệu đổi. SUM, AVERAGE, MAX, MIN và COUNT xử lí vùng dữ liệu; trình bày cần đúng kiểu số và đơn vị.',`
Địa chỉ C5 chỉ vị trí nào?|Cột C, hàng 5|Cột 5, hàng C|Trang C5
Công thức bảng tính bắt đầu bằng dấu nào?|=|?|@
A1=4 và B1=6. Công thức =A1+B1 cho gì?|10|46|2
Khi A1 đổi từ 4 thành 8, =A1+B1 với B1=6 cho gì?|14|10|86
Hàm nào tính tổng vùng A1:A4?|SUM|MIN|COUNT
Hàm nào tính trung bình cộng?|AVERAGE|MAX|SUMIFERROR
Hàm MAX trả về gì?|Giá trị lớn nhất|Số ô chữ|Giá trị nhỏ nhất
Hàm COUNT đếm những ô nào trong vùng?|Ô chứa số|Mọi ô trống|Chỉ ô có chữ
Sao chép =A1+B1 từ C1 xuống C2 thường thành gì?|=A2+B2|=A1+B1 luôn luôn|=C1+C2
Cột tiền nên trình bày thế nào?|Định dạng số và ghi đơn vị tiền|Thêm nhiều dấu cách tùy ý|Đổi mọi số thành hình
`,'Tạo bảng thu chi giả định có công thức tổng, trung bình và số lớn nhất; đổi một giá trị để kiểm tra tính lại.');
add(7,'informatics','Bài trình chiếu và thuật toán tìm kiếm, sắp xếp',computer7,['11','12','13','14','15','16'],
'Trang chiếu cần tiêu đề rõ, chữ đọc được và hình phục vụ thông điệp. Tìm kiếm tuần tự xét từng phần tử; tìm kiếm nhị phân chia đôi phạm vi trên danh sách đã sắp xếp. Sắp xếp thay đổi thứ tự theo tiêu chí.',`
Một trang chiếu hiệu quả nên có gì?|Ý chính ngắn và hình liên quan|Toàn bộ trang sách chữ nhỏ|Mọi màu cùng lúc
Hình ảnh che mất chữ cần xử lí gì?|Đổi vị trí, kích thước hoặc thứ tự lớp|Thêm hình chồng lên|Giảm chữ về không
Hiệu ứng nên được chọn thế nào?|Vừa đủ, hỗ trợ nội dung|Càng nhiều càng tốt|Bắt buộc mọi chữ xoay
Tìm kiếm tuần tự bắt đầu bằng việc gì?|So sánh lần lượt từng phần tử|Bỏ qua toàn bộ danh sách|Luôn chọn ngẫu nhiên
Tìm số 9 trong [2,5,9,12] theo tuần tự từ đầu cần mấy so sánh?|3|1|4
Điều kiện quan trọng của tìm kiếm nhị phân là gì?|Danh sách đã sắp xếp|Danh sách phải toàn chữ|Danh sách không có thứ tự
Trong [2,4,6,8,10], xét giữa là 6; tìm 10 tiếp ở đâu?|Nửa bên phải|Nửa bên trái|Dừng vì 6 khác 10
Sắp xếp tăng dần [7,2,5] cho gì?|[2,5,7]|[7,5,2]|[5,7,2]
Đổi chỗ hai phần tử giúp gì trong sắp xếp?|Đưa chúng về thứ tự mong muốn|Tự xóa phần tử|Đổi mọi giá trị thành 0
Sau sắp xếp, tập giá trị phải thế nào?|Giữ nguyên giá trị và số lần xuất hiện|Mất phần tử lớn nhất|Tăng mỗi giá trị một đơn vị
`,'Làm trình chiếu giải thích tìm số trong danh sách, mô phỏng từng bước tuần tự và nhị phân bằng thẻ số.');
add(8,'informatics','Lịch sử tính toán và thông tin trong môi trường số',computer8,['1','2','3','4'],
'Công cụ tính toán phát triển từ cơ học đến điện tử; máy tính điện tử sử dụng các linh kiện ngày càng nhỏ và nhanh. Thông tin số dễ lưu, sao chép, truyền nhưng cần đánh giá độ tin cậy, quyền sử dụng và ảnh hưởng đến người khác.',`
Máy tính cơ học thực hiện tính toán chủ yếu bằng gì?|Bộ phận cơ khí|Mạng xã hội|Màn hình cảm ứng
Linh kiện nào đặc trưng cho máy tính thế hệ đầu?|Đèn điện tử chân không|Vi xử lí hiện đại|Màn hình OLED
Vi mạch giúp máy tính thay đổi thế nào?|Nhỏ gọn hơn và xử lí hiệu quả hơn|Chỉ nặng thêm|Không còn cần dữ liệu
Đặc điểm nào của thông tin số làm việc phát tán rất nhanh?|Dễ sao chép và truyền qua mạng|Chỉ tồn tại trên giấy|Không thể chỉnh sửa
Ảnh chụp màn hình có luôn chứng minh thông tin là thật không?|Không, có thể bị cắt ghép hoặc thiếu ngữ cảnh|Luôn luôn|Chỉ cần nhiều người gửi
Khi tìm số liệu, cần kiểm tra điều gì?|Nguồn, thời điểm và phương pháp thu thập|Chỉ màu trang|Chỉ độ dài tiêu đề
Nguồn chính thức nhưng đã cũ cần làm gì?|Kiểm tra có bản cập nhật phù hợp không|Coi là hiện tại mãi mãi|Tự sửa con số
Dùng ảnh có giấy phép yêu cầu ghi nguồn, em phải làm gì?|Tuân thủ giấy phép và ghi nguồn|Xóa tên tác giả|Nhận ảnh là của mình
Sản phẩm số tự tạo vẫn cần tránh điều gì?|Xúc phạm và tiết lộ dữ liệu riêng|Nêu tên chính mình khi được phép|Trình bày rõ nguồn
Trích dẫn nguồn giúp người đọc làm gì?|Kiểm tra xuất xứ và đối chiếu|Bảo đảm mọi kết luận luôn đúng|Không cần đọc nội dung
`,'So sánh hai nguồn về cùng một sự kiện; ghi tác giả, ngày, bằng chứng và lí do chọn, không sao chép nguyên bài.');
add(8,'informatics','Bảng tính giải quyết bài toán và biểu đồ',computer8,['5','6','7'],
'Tham chiếu tương đối đổi khi sao chép; dấu $ cố định hàng hoặc cột. Sắp xếp thay đổi thứ tự hàng, lọc chỉ hiện hàng thỏa điều kiện. Biểu đồ cột so sánh, đường biểu diễn xu hướng theo thời gian, tròn biểu diễn cơ cấu của một tổng.',`
Sao chép =B2*C2 xuống một hàng thường thành gì?|=B3*C3|=B2*C2|=C2*D2
Tham chiếu nào cố định cả hàng lẫn cột?|$A$1|A1|$A1
Muốn cố định đơn giá ở ô F1 khi nhân nhiều hàng dùng gì?|B2*$F$1|B2*F1 rồi bỏ kiểm tra|B2+F1
Sắp xếp bảng điểm cần chọn vùng thế nào?|Toàn bộ các cột liên quan để giữ đúng hàng|Chỉ cột điểm, bỏ tên|Chỉ tiêu đề
Lọc các hàng điểm lớn hơn 8 có xóa hàng khác không?|Không, chỉ tạm ẩn hàng không thỏa|Có, xóa vĩnh viễn|Đổi tất cả điểm thành 8
Hai điều kiện cùng phải đúng tương ứng quan hệ nào?|Và|Hoặc tùy ý|Không có điều kiện
So sánh sản lượng của bốn tổ nên dùng biểu đồ nào?|Cột|Tròn cho mọi tình huống|Không thể vẽ
Theo dõi nhiệt độ theo ngày phù hợp với biểu đồ nào?|Đường|Chỉ hình minh họa|Chỉ sơ đồ khối
Biểu đồ tròn phù hợp khi nào?|Các phần tạo thành cùng một tổng|So sánh nhiều đại lượng khác đơn vị|Dữ liệu không có tổng
Biểu đồ cần tiêu đề và nhãn đơn vị để làm gì?|Tránh hiểu sai dữ liệu đang biểu diễn|Thay thế số liệu gốc|Làm mọi cột bằng nhau
`,'Tạo bảng chi phí giả định, dùng ô đơn giá cố định, lọc khoản lớn và chọn biểu đồ phù hợp; giải thích cách chọn.');
add(8,'informatics','Văn bản và trình chiếu: nhánh ứng dụng A',computer8,['8a','9a','10a','11a'],
'Danh sách có thứ tự dùng cho các bước; danh sách đầu dòng dùng cho các ý ngang hàng. Hình ảnh cần bố cục hợp lí. Đầu trang, chân trang và số trang tạo sự nhất quán; bản mẫu hỗ trợ thống nhất trình chiếu nhưng vẫn cần sửa nội dung và kiểm tra khả năng đọc.',`
Một quy trình ba bước nên trình bày bằng gì?|Danh sách đánh số|Ba đoạn không phân biệt thứ tự|Mọi ý có cùng số
Các dụng cụ không có thứ tự ưu tiên phù hợp với gì?|Danh sách đầu dòng|Bắt buộc đánh số thứ tự|Một công thức toán
Để văn bản bao quanh hình, cần chỉnh gì?|Kiểu bố trí hình với văn bản|Mật khẩu máy|Tên người gửi email
Hình bị méo khi kéo riêng chiều rộng, nên làm gì?|Giữ tỉ lệ khi đổi kích thước|Kéo méo thêm|Xóa hết chữ
Nội dung lặp ở trên mỗi trang đặt ở đâu?|Đầu trang|Giữa mọi đoạn bằng tay|Tên thư mục
Đánh số trang tự động giúp gì?|Số trang cập nhật khi bố cục đổi|Chỉ đánh được trang đầu|Tự viết nội dung
Bản mẫu trình chiếu cung cấp gì?|Bố cục và kiểu trình bày thống nhất|Đáp án đúng cho mọi đề tài|Quyền sử dụng mọi ảnh
Muốn đổi kiểu chữ nhất quán nên làm gì?|Sửa định dạng dùng chung hoặc mẫu|Sửa ngẫu nhiên từng chữ|Dùng mọi phông chữ
Chữ trên nền cần tương phản để làm gì?|Người xem đọc được rõ|Tăng dung lượng tệp|Thay thế lời trình bày
Trước khi chia sẻ tài liệu, cần kiểm tra gì?|Lỗi chữ, bố cục, nguồn ảnh và dữ liệu riêng|Chỉ tên tác giả|Chỉ hiệu ứng cuối
`,'Tạo hướng dẫn thư viện hai trang có danh sách, hình tự vẽ, đầu/chân trang; chuyển ý chính thành ba trang chiếu.');
add(8,'informatics','Chỉnh sửa ảnh: nhánh ứng dụng B',computer8,['8b','9b','10b','11b'],
'Ảnh số được cấu tạo từ điểm ảnh. Cắt xén thay đổi vùng giữ lại; đổi kích thước thay đổi số điểm ảnh. Các lớp giúp chỉnh từng thành phần độc lập; chữ và hiệu ứng nên hỗ trợ thông điệp, tránh làm sai lệch sự thật.',`
Đơn vị cấu tạo ảnh số raster là gì?|Điểm ảnh|Ô nhịp|Bản ghi âm
Cắt xén ảnh giữ lại gì?|Vùng ảnh được chọn|Mọi vùng ngoài khung|Chỉ tên tệp
Thay đổi kích thước ảnh khác cắt xén ở đâu?|Đổi kích thước toàn ảnh thay vì chọn vùng giữ|Luôn xóa mọi nền|Luôn đổi người trong ảnh
Để ảnh không méo khi đổi kích thước, cần giữ gì?|Tỉ lệ chiều rộng và chiều cao|Chỉ tên tệp|Độ dài chú thích
Lớp trong phần mềm ảnh giúp gì?|Chỉnh từng thành phần độc lập|Chỉ tăng độ sáng màn hình|Không thể ẩn nội dung
Xóa một chi tiết trên lớp chữ ảnh hưởng gì?|Lớp chữ được chọn|Luôn xóa mọi lớp|Luôn thay ảnh nền
Chữ trắng trên nền trắng gây vấn đề gì?|Khó đọc vì thiếu tương phản|Ảnh luôn nét hơn|Tệp tự nhỏ đi
Hiệu ứng ảnh cần chọn theo gì?|Mục đích và thông điệp|Số hiệu ứng tối đa|Chỉ tên phần mềm
Chỉnh ảnh làm thay đổi ý nghĩa sự kiện rồi đăng như ảnh thật có vấn đề gì?|Gây hiểu lầm|Luôn là trích dẫn đúng|Không liên quan đạo đức
Giữ tệp gốc trước khi chỉnh giúp gì?|Có thể đối chiếu và làm lại|Không bao giờ cần sao lưu|Ngăn mọi lỗi máy
`,'Thiết kế áp phích với ảnh tự chụp không chứa người khác; giữ tệp gốc, cắt xén, thêm chữ và ghi các thay đổi.');
add(8,'informatics','Lập trình, dữ liệu, điều khiển và gỡ lỗi',computer8,['12','13','14','15','16'],
'Chương trình chuyển thuật toán thành lệnh. Biến lưu giá trị có thể đổi; dữ liệu có kiểu như số, chuỗi và logic. Cấu trúc tuần tự, rẽ nhánh và lặp phối hợp giải bài toán; gỡ lỗi cần thử trường hợp thường, biên và đối chiếu kết quả mong đợi.',`
Biến trong chương trình dùng để làm gì?|Lưu giá trị có thể thay đổi|Chỉ trang trí giao diện|Luôn giữ một giá trị bất biến
Chuỗi “12” khác số 12 thế nào?|Chuỗi là văn bản, số dùng tính toán|Không bao giờ khác|Chuỗi luôn lớn hơn mọi số
Kết quả của so sánh 5>3 thuộc kiểu gì?|Logic|Ảnh|Âm thanh
Đặt x=2 rồi x=x+3, x bằng bao nhiêu?|5|2|3
Nếu điểm>=5 thì báo đạt; điểm=5 cho gì?|Đạt|Không đạt|Không đủ điều kiện chạy
Lặp 4 lần tăng x thêm 2 từ x=0 cho gì?|8|6|4
Điều kiện dừng vòng lặp giúp tránh gì?|Lặp không kết thúc ngoài ý muốn|Mọi lỗi phần cứng|Mất quyền tác giả
Lỗi chương trình cho kết quả sai dù vẫn chạy là gì?|Lỗi logic|Chỉ lỗi font|Chắc chắn lỗi màn hình
Thử bài chia hai số cần thêm trường hợp nào?|Số chia bằng 0|Chỉ hai số dương bất kì|Chỉ tên biến dài
Nghề nào liên quan trực tiếp phát triển phần mềm?|Lập trình viên|Chỉ người bán giấy|Chỉ người lái xe
`,'Lập chương trình tính giá mua nhiều quyển vở, thử số lượng0,1 và nhiều quyển; ghi kết quả mong đợi và thực tế.');
add(9,'informatics','Thế giới số, chất lượng thông tin và trách nhiệm',computer9,['1','2','3','4'],
'Máy tính được tích hợp trong nhiều thiết bị. Chất lượng thông tin cần xét tính chính xác, mới, đầy đủ và khả năng sử dụng. Quyền riêng tư, quyền tác giả và quy tắc ứng xử vẫn có hiệu lực khi sử dụng Internet.',`
Thiết bị nào có thể chứa bộ xử lí điều khiển?|Máy giặt tự động|Chỉ tờ giấy|Chỉ thước gỗ
Thông tin chính xác nhưng quá cũ có hạn chế gì?|Có thể không phù hợp quyết định hiện tại|Luôn hoàn hảo|Tự trở thành sai mọi chi tiết
Báo giá không có đơn vị tiền thiếu yếu tố gì?|Tính đầy đủ, dễ sử dụng|Chỉ hình trang trí|Không thiếu gì
Muốn kiểm chứng một số liệu, nên làm gì?|Đối chiếu nguồn gốc và phương pháp|Chỉ đếm lượt chia sẻ|Chọn con số mình thích
Thông tin phục vụ quyết định cần liên quan gì?|Vấn đề đang giải quyết|Chỉ sở thích người đăng|Màu máy tính
Sao chép toàn bộ bài người khác rồi nhận là mình viết vi phạm gì?|Quyền tác giả và tính trung thực|Chỉ quy tắc cỡ chữ|Không có vấn đề
Chia sẻ hồ sơ sức khỏe của bạn khi chưa được phép gây rủi ro gì?|Xâm phạm quyền riêng tư|Chỉ tăng tốc mạng|Không thể ảnh hưởng ai
Khi thấy nội dung gây hại cho bạn học, em nên làm gì?|Báo người có trách nhiệm, không phát tán|Chia sẻ rộng để gây chú ý|Tham gia xúc phạm
Giấy phép cho phép dùng ảnh có điều kiện thì cần gì?|Tuân thủ đúng các điều kiện|Chỉ lấy ảnh rồi xóa tên|Tự nhận mọi quyền
Đánh giá chất lượng thông tin nên ghi lại gì?|Nguồn, ngày, tiêu chí và kết luận có lí do|Chỉ cảm xúc|Chỉ số người thích
`,'Đánh giá hai bản thông báo giả định theo bốn tiêu chí chất lượng, giải thích bản phù hợp với quyết định cụ thể.');
add(9,'informatics','Mô phỏng và hợp tác bằng công cụ trực quan',computer9,['5','6','7','8'],
'Mô phỏng biểu diễn một hệ thống theo mô hình để quan sát tác động khi đổi tham số; kết quả phụ thuộc giả định, không phải mọi thực nghiệm thật. Sơ đồ tư duy và trình chiếu hỗ trợ hợp tác khi có cấu trúc rõ, phân quyền và ghi nhận đóng góp.',`
Phần mềm mô phỏng giúp làm gì?|Quan sát hệ thống qua mô hình|Bảo đảm dự đoán đúng mọi tình huống thật|Thay mọi bằng chứng thực nghiệm
Đổi một tham số mỗi lần giúp gì?|Nhận ra ảnh hưởng của tham số đó|Làm mọi biến đổi cùng nguyên nhân|Bỏ qua so sánh
Kết quả mô phỏng khác thực tế có thể do gì?|Giả định hoặc giới hạn của mô hình|Thực tế luôn sai|Máy không dùng dữ liệu
Ghi tham số và kết quả giúp gì?|Có thể tái hiện và đối chiếu thí nghiệm số|Tự bảo đảm mô hình đúng|Không cần kết luận
Mô phỏng mạch điện có cho phép tự thử điện lưới không?|Không, thực hành thật cần người có chuyên môn|Có, vì đã xem mô hình|Chỉ cần làm nhanh
Sơ đồ tư duy dùng liên kết giữa nhánh để thể hiện gì?|Quan hệ giữa các ý|Chỉ thời gian tải tệp|Chỉ số trang
Nhóm cùng sửa tài liệu cần thống nhất gì?|Phân công, quyền truy cập và cách phiên bản|Dùng chung mật khẩu cá nhân|Ai cũng xóa tùy ý
Bình luận trong tài liệu chung nên thế nào?|Gắn với vị trí cụ thể và góp ý rõ|Công kích người viết|Chỉ gửi biểu tượng khó hiểu
Ảnh nhiều chi tiết trên trang chiếu nên làm gì?|Chọn phần liên quan và chú thích|Thu nhỏ đến không đọc được|Che tiêu đề
Khi tổng hợp sản phẩm nhóm, cần ghi nhận gì?|Nguồn và đóng góp của thành viên|Chỉ tên người nộp|Chỉ tên phần mềm
`,'Chọn mô phỏng giáo viên cung cấp, đổi một tham số và ghi kết quả; nhóm tạo sơ đồ giải thích giả định, không suy rộng quá mô hình.');
add(9,'informatics','Bảng tính nâng cao và tài chính: nhánh A',computer9,['9a','10a','11a','12a','13a'],
'Xác thực dữ liệu hạn chế giá trị nhập. COUNTIF đếm ô thỏa điều kiện; SUMIF tính tổng có điều kiện; IF chọn một trong hai kết quả. Bảng thu chi cần dữ liệu giả định, phân biệt thu, chi và số dư, kiểm tra công thức khi thêm hàng.',`
Xác thực dữ liệu ở cột loại chi giúp gì?|Giới hạn nhập theo danh sách hợp lệ|Tự xác nhận mọi hóa đơn thật|Xóa mọi công thức
COUNTIF dùng để làm gì?|Đếm ô thỏa một điều kiện|Tính trung bình mọi ô|Chỉ ghép chữ
Vùng [5,8,8,3], COUNTIF với điều kiện 8 cho gì?|2|8|24
SUMIF dùng để làm gì?|Cộng các giá trị theo điều kiện|Đếm mọi kí tự|Sắp xếp ảnh
Chi ăn uống 20 và 30, đi lại10; SUMIF cho ăn uống bằng gì?|50|60|2
IF(7>=5,"Đạt","Chưa đạt") trả gì?|Đạt|Chưa đạt|12
Thu 200, chi150, số dư bằng bao nhiêu?|50|350|−50
Thu200, chi230, số dư âm nghĩa là gì?|Chi vượt thu30 trong bảng|Còn thừa30|Không có chi
Khi chèn thêm khoản chi, cần kiểm tra gì?|Phạm vi tính tổng và điều kiện|Chỉ màu ô|Không cần xem công thức
Bảng tài chính dùng trong lớp nên dùng dữ liệu gì?|Dữ liệu giả định không lộ tài chính gia đình|Số tài khoản thật của mọi người|Mật khẩu ngân hàng
`,'Tạo bảng thu chi giả định với danh sách loại khoản, COUNTIF, SUMIF và IF báo vượt ngân sách; thử thêm hàng.');
add(9,'informatics','Dựng và xuất video: nhánh B',computer9,['9b','10b','11b','12b','13b'],
'Video được dựng từ các đoạn hình, âm thanh, chữ và hiệu ứng trên dòng thời gian. Kịch bản xác định trình tự và mục đích; cắt, ghép cần giữ nghĩa và đồng bộ. Xuất video tạo tệp để xem, khác với lưu dự án để tiếp tục chỉnh sửa.',`
Kịch bản video cần xác định gì?|Cảnh, lời, thời lượng và thông điệp|Chỉ dung lượng ổ đĩa|Chỉ tên người quay
Dòng thời gian trong phần mềm dùng để làm gì?|Sắp xếp các đoạn theo thời điểm|Tìm mật khẩu|Đo chiều dài phòng
Cắt một đoạn thừa nhằm gì?|Giữ phần cần thiết theo kịch bản|Tăng số cảnh bất kể nội dung|Xóa nguồn ảnh
Chuyển cảnh nên dùng thế nào?|Phù hợp mạch nội dung, không lạm dụng|Mỗi giây một kiểu|Thay mọi nội dung bằng hiệu ứng
Âm thanh lớn che lời thuyết minh cần làm gì?|Điều chỉnh mức âm và kiểm tra nghe|Tăng âm nền tiếp|Bỏ mọi lời giải thích
Phụ đề hỗ trợ điều gì?|Theo dõi nội dung khi khó nghe|Tự xác minh sự thật|Thay giấy phép âm nhạc
Lưu dự án khác xuất video ở đâu?|Dự án giữ cấu trúc chỉnh sửa; xuất tạo tệp xem|Hai thao tác luôn giống nhau|Xuất luôn xóa dự án
Tệp xuất cần kiểm tra gì?|Hình, tiếng, phụ đề và khả năng phát|Chỉ tên đuôi|Chỉ biểu tượng tệp
Dùng nhạc nền cần lưu ý gì?|Quyền sử dụng và điều kiện ghi nguồn|Mọi nhạc mạng đều miễn phí|Chỉ đổi tên bản nhạc
Cắt ghép lời người khác làm đảo ngược ý gây vấn đề gì?|Làm sai lệch thông tin|Luôn là biên tập trung thực|Không ảnh hưởng người nói
`,'Dựng video ngắn từ hình tự tạo và âm thanh được phép dùng; nộp cả tệp dự án và tệp xuất, kiểm tra phụ đề.');
add(9,'informatics','Giải quyết vấn đề, lập trình và nghề nghiệp',computer9,['14','15','16','17'],
'Giải quyết vấn đề gồm xác định mục tiêu, dữ liệu, lựa chọn giải pháp, thực hiện và đánh giá. Bài toán tin học phải mô tả được đầu vào, đầu ra và thuật toán. Lựa chọn nghề cần tìm hiểu nhiệm vụ, năng lực và điều kiện học tập, không dựa trên định kiến giới.',`
Bước đầu khi giải quyết vấn đề là gì?|Xác định vấn đề và mục tiêu|Viết lệnh ngay không đọc đề|Chọn hiệu ứng
Đầu vào bài tính tiền mua vở gồm gì?|Số lượng và đơn giá|Chỉ kết quả cuối|Chỉ tên trường
Đầu ra của bài tính tiền là gì?|Tổng số tiền|Chỉ số lượng|Tên biến
Thuật toán có nhiệm vụ gì?|Mô tả các bước chuyển đầu vào thành đầu ra|Chỉ đổi font|Chỉ chọn ngôn ngữ
Một thuật toán đúng cần kiểm tra bằng gì?|Các trường hợp thử và kết quả mong đợi|Chỉ một ví dụ thuận lợi|Chỉ ý kiến người viết
Nếu số lượng âm không hợp lệ, chương trình nên làm gì?|Báo và yêu cầu dữ liệu hợp lệ|Vẫn tính như đơn hàng thật|Tự xóa mọi dữ liệu
Chia nhiệm vụ lớn thành phần nhỏ có lợi gì?|Dễ thực hiện và kiểm tra từng phần|Không cần ghép kết quả|Bảo đảm không có lỗi
Chuyên viên an toàn thông tin chủ yếu làm gì?|Bảo vệ hệ thống và dữ liệu theo quyền được giao|Thu thập mật khẩu người khác tùy ý|Chỉ thiết kế giấy
Nghề thiết kế đồ họa cần kết hợp gì?|Tư duy thị giác và công cụ số|Chỉ gõ thật nhanh|Chỉ có máy đắt tiền
Tìm hiểu nghề nên dựa vào gì?|Nhiệm vụ thực tế, năng lực, sở thích và lộ trình học|Định kiến giới|Chỉ lời quảng cáo thu nhập
`,'Viết thuật toán và chương trình cho bài tổng tiền có kiểm tra đầu vào; ghi ba trường hợp thử, rồi tìm hiểu một nghề liên quan.');
const tech7='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-cong-nghe.4493336299';
const tech8='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-cong-nghe.4493350779';
add(7,'technology','Trồng trọt, nhân giống và dự án rau an toàn',tech7,['1','2','3','4','5','6'],
'Trồng trọt cung cấp lương thực và nguyên liệu. Làm đất tạo điều kiện cho rễ; gieo đúng thời vụ và chăm sóc theo nhu cầu từng cây. Phòng trừ sâu bệnh ưu tiên biện pháp phù hợp, an toàn. Nhân giống vô tính giữ nhiều đặc điểm cây mẹ; thu hoạch cần đúng độ chín và bảo quản phù hợp.',`
Vai trò nào thuộc trồng trọt?|Cung cấp lương thực|Chỉ tạo đồ điện|Chỉ khai thác kim loại
Làm đất tơi xốp giúp gì?|Rễ phát triển và đất thông thoáng|Cây không cần nước|Mọi sâu bệnh biến mất
Gieo hạt quá dày có thể dẫn đến gì?|Cây cạnh tranh ánh sáng và dinh dưỡng|Cây không cần chăm sóc|Luôn cho năng suất cao nhất
Tưới nước cần dựa vào gì?|Nhu cầu cây, đất và thời tiết|Một lượng cố định cho mọi cây|Chỉ chiều cao người trồng
Bắt sâu bằng tay dưới hướng dẫn thuộc biện pháp nào?|Thủ công|Hóa học|Biến đổi gen
Học sinh có nên tự pha thuốc bảo vệ thực vật không?|Không, cần người có chuyên môn và bảo hộ|Có, càng đậm càng tốt|Chỉ cần đeo khẩu trang giấy
Giâm cành thuộc kiểu nhân giống nào?|Vô tính|Bằng hạt|Chỉ thụ phấn
Cành giâm cần lựa chọn thế nào?|Khỏe, phù hợp loài và quy trình|Cành bệnh bất kì|Chỉ cành khô
Thu hoạch rau cần chú ý gì?|Đúng thời điểm, vệ sinh và an toàn|Cứ có lá là thu hết|Phun thuốc ngay trước khi hái
Dự án rau nên ghi chi phí và kết quả để làm gì?|Đánh giá hiệu quả và điều chỉnh|Thay thế chăm sóc cây|Chỉ trang trí báo cáo
`,'Lập kế hoạch trồng rau trong chậu: giống, vật liệu, lịch chăm sóc, chi phí và nhật kí; không tự dùng hóa chất.');
add(7,'technology','Rừng và bảo vệ hệ sinh thái',tech7,['7','8'],
'Rừng có vai trò cung cấp lâm sản, bảo vệ đất, điều hòa môi trường và bảo tồn đa dạng sinh học. Trồng rừng cần cây giống tốt, đúng thời vụ và chăm sóc sau trồng; bảo vệ rừng gắn với phòng cháy, ngăn khai thác trái phép và không gây hại sinh vật.',`
Rừng góp phần hạn chế xói mòn bằng cách nào?|Tán và rễ giữ nước, giữ đất|Làm đất luôn trống|Tăng rửa trôi
Rừng phòng hộ có vai trò chính gì?|Bảo vệ môi trường, đất và nguồn nước|Chỉ làm khu mua sắm|Chỉ sản xuất giấy
Rừng đặc dụng thường gắn với gì?|Bảo tồn thiên nhiên và giá trị đặc biệt|Mọi ruộng lúa|Chỉ trồng cây một vụ
Cây giống trồng rừng cần thế nào?|Khỏe và phù hợp điều kiện địa phương|Bệnh nặng|Không có rễ
Sau khi trồng, cần làm gì?|Chăm sóc và kiểm tra cây sống|Bỏ mặc hoàn toàn|Đốt cỏ quanh gốc
Trồng cây đúng thời vụ nhằm gì?|Tăng khả năng sống và sinh trưởng|Không cần chăm sóc nữa|Bảo đảm mọi cây đều giống nhau
Việc nào gây nguy cơ cháy rừng?|Đốt lửa tùy tiện trong rừng khô|Đi theo lối hướng dẫn|Mang rác ra ngoài
Thấy khói bất thường trong rừng, học sinh nên làm gì?|Rời vùng nguy hiểm và báo người có trách nhiệm|Tự lao vào chữa cháy|Giấu để không bị hỏi
Khai thác rừng trái phép có hậu quả gì?|Mất sinh cảnh và tăng suy thoái đất|Luôn tăng đa dạng sinh học|Không tác động nguồn nước
Bảo vệ rừng cần sự tham gia của ai?|Cộng đồng và cơ quan có trách nhiệm|Chỉ người du lịch|Không ai ngoài học sinh
`,'Vẽ sơ đồ vai trò rừng với đất và nước, đề xuất ba việc bảo vệ phù hợp học sinh; không tự vào rừng nguy hiểm.');
add(7,'technology','Nuôi dưỡng, chăm sóc và phòng bệnh vật nuôi',tech7,['9','10','11','12','13'],
'Chăn nuôi cung cấp thực phẩm, nguyên liệu và sức kéo ở một số nơi. Vật nuôi cần thức ăn, nước, chuồng phù hợp từng giai đoạn. Vệ sinh, chăm sóc và phòng bệnh quan trọng hơn chờ chữa bệnh; khi vật nuôi bệnh phải báo người phụ trách, không tự dùng thuốc.',`
Sản phẩm nào từ chăn nuôi?|Trứng|Quặng sắt|Xi măng
Vật nuôi non cần chú ý gì?|Giữ ấm và thức ăn phù hợp|Ăn như mọi con trưởng thành|Không cần nước
Chuồng nuôi nên thế nào?|Sạch, thông thoáng và phù hợp loài|Ẩm bẩn liên tục|Càng kín nóng càng tốt
Thức ăn của vật nuôi cần gì?|Đủ và phù hợp nhu cầu dinh dưỡng|Mốc cũng dùng được|Chỉ một loại cho mọi loài
Vệ sinh máng ăn giúp gì?|Hạn chế mầm bệnh|Thay thế mọi thức ăn|Làm vật nuôi không cần nghỉ
Vật nuôi bỏ ăn, mệt bất thường cần làm gì?|Báo người phụ trách hoặc thú y|Tự cho mọi loại thuốc|Thả đi để khỏi chăm
Phòng bệnh chủ động gồm việc gì?|Vệ sinh và thực hiện hướng dẫn thú y|Chỉ chữa khi cả đàn bệnh|Dùng thuốc tùy ý hằng ngày
Gà thịt cần nước uống thế nào?|Sạch và phù hợp nhu cầu|Không cần nước|Chỉ nước bẩn có sẵn
Kế hoạch nuôi vật nuôi cần tính gì?|Con giống, thức ăn, chuồng, chăm sóc và chi phí|Chỉ giá bán mong muốn|Chỉ màu lông
Khi chăm sóc vật nuôi, cần đối xử thế nào?|Nhân đạo và giữ vệ sinh cá nhân|Đánh để ép lớn nhanh|Trêu chọc khi đang ăn
`,'Lập kế hoạch giả định chăm sóc một vật nuôi với chi phí và lịch vệ sinh; việc tiêm, thuốc và xử lí bệnh do người có chuyên môn.');
add(7,'technology','Thủy sản, nuôi cá ao và cá cảnh',tech7,['14','15','16'],
'Thủy sản cung cấp thực phẩm và giá trị kinh tế nhưng phụ thuộc chất lượng môi trường nước. Nuôi cá cần giống khỏe, mật độ và thức ăn phù hợp, theo dõi nước. Kế hoạch cá cảnh cần tính bể, lọc, thức ăn và chăm sóc lâu dài; không thả loài ngoại lai ra tự nhiên.',`
Môi trường sống chủ yếu của thủy sản là gì?|Nước|Chỉ đất khô|Chỉ không khí
Giống cá thả nuôi cần đặc điểm gì?|Khỏe và phù hợp môi trường|Bệnh rõ rệt|Không cần biết loài
Thả cá mật độ quá cao có thể gây gì?|Thiếu oxygen và tăng ô nhiễm|Không cần cho ăn|Nước luôn sạch hơn
Cho ăn quá nhiều có nguy cơ gì?|Thức ăn dư làm bẩn nước|Cá không bao giờ bệnh|Tự thay nước
Theo dõi chất lượng nước nhằm gì?|Phát hiện thay đổi bất lợi cho cá|Chỉ chọn màu bể|Thay thế mọi chăm sóc
Cá nổi đầu bất thường cần làm gì?|Báo người phụ trách kiểm tra môi trường|Đổ hóa chất bất kì|Cho thật nhiều thức ăn
Thu hoạch cá cần cân nhắc gì?|Kích cỡ, nhu cầu và kế hoạch nuôi|Chỉ ngày đẹp trời bất kì|Bắt hết cá non
Bể cá cảnh cần dự kiến chi phí nào?|Bể, thiết bị, giống, thức ăn và chăm sóc|Chỉ giá con cá|Chỉ tiền trang trí
Loài cá không còn muốn nuôi có nên thả tùy tiện không?|Không, có thể gây hại hệ sinh thái|Có, mọi loài đều tốt|Chỉ cần thả ban đêm
Khai thác thủy sản bền vững cần tránh gì?|Hủy hoại môi trường và nguồn giống|Tuân thủ quy định|Bảo vệ nơi sinh sản
`,'Lập bảng chi phí và lịch chăm sóc bể cá giả định, nêu cách theo dõi nước và xử lí khi không thể tiếp tục nuôi.');
add(8,'technology','Bản vẽ kĩ thuật và hình chiếu',tech8,['1','2','3','4','5'],
'Bản vẽ truyền đạt thông tin bằng hình biểu diễn, kích thước và kí hiệu theo quy ước. Hình chiếu vuông góc thể hiện các hướng nhìn. Bản vẽ chi tiết phục vụ chế tạo, bản vẽ lắp thể hiện quan hệ chi tiết, bản vẽ nhà mô tả kiến trúc và bố trí.',`
Nét liền đậm thường biểu diễn gì?|Đường bao thấy|Mọi đường khuất|Đường ghi chú bất kì
Kích thước trên bản vẽ cho biết gì?|Độ lớn thực của đối tượng theo quy ước|Chỉ độ lớn trên màn hình|Giá thành sản phẩm
Tỉ lệ1:2 có nghĩa hình vẽ thế nào?|Nhỏ bằng một nửa kích thước thực|Lớn gấp đôi|Bằng kích thước thực
Hình chiếu đứng có hướng nhìn thế nào?|Từ trước vào vật thể|Từ trên xuống|Từ bên trái luôn luôn
Hình chiếu bằng nhìn từ đâu?|Từ trên xuống|Từ dưới lên|Từ trước vào
Một hình chiếu có luôn thể hiện đầy đủ vật thể không?|Không, có thể cần nhiều hình|Luôn đầy đủ|Không hình nào có thông tin
Bản vẽ chi tiết phục vụ chủ yếu gì?|Chế tạo và kiểm tra chi tiết|Chỉ quảng cáo|Chỉ lập danh sách bạn
Bản vẽ lắp thể hiện gì?|Vị trí và quan hệ giữa các chi tiết|Chỉ một đường kích thước|Chỉ màu sơn
Mặt bằng nhà thể hiện chủ yếu gì?|Bố trí các không gian theo mặt cắt ngang|Chỉ hình mái từ mặt đất|Chỉ giá đất
Đọc bản vẽ cần đối chiếu gì?|Hình biểu diễn, kích thước và chú thích|Chỉ tên tệp|Chỉ nét dày nhất
`,'Quan sát vật hộp đơn giản, vẽ ba hướng nhìn và ghi kích thước đo được; không dùng bản luyện để thi công thật.');
add(8,'technology','Vật liệu, truyền động và gia công cơ khí',tech8,['6','7','8','9','10'],
'Vật liệu cơ khí có kim loại và phi kim, tính chất quyết định cách dùng. Truyền động chuyển chuyển động từ bộ phận này sang bộ phận khác; cơ cấu biến đổi có thể đổi quay thành tịnh tiến. Gia công cần đo, vạch dấu, kẹp chắc và dùng dụng cụ đúng hướng dẫn.',`
Thép thuộc nhóm vật liệu nào?|Kim loại đen|Chất dẻo|Gỗ
Nhựa thuộc nhóm nào?|Phi kim|Gang|Thép hợp kim
Chọn vật liệu cần dựa vào gì?|Tính chất và yêu cầu sử dụng|Chỉ màu|Chỉ tên dài
Bộ truyền đai truyền chuyển động nhờ gì?|Đai và bánh đai|Chỉ dây điện|Chỉ dòng nước
Bánh răng ăn khớp truyền chuyển động nhờ gì?|Các răng tiếp xúc|Dây đai co giãn|Nam châm bắt buộc
Cơ cấu tay quay–con trượt có thể đổi gì?|Chuyển động quay thành tịnh tiến|Mọi điện năng thành nhiệt|Chỉ màu sản phẩm
Trước khi cưa phôi cần làm gì?|Kẹp chắc theo hướng dẫn|Cầm phôi lỏng bằng một tay|Để phôi trượt tự do
Vạch dấu giúp gì?|Xác định vị trí cần gia công|Thay thế đo kích thước|Tăng độ cứng vật liệu
Dụng cụ hỏng nên được xử lí thế nào?|Ngừng dùng và báo người phụ trách|Cố dùng hết buổi|Cho bạn dùng thử
Dự án gia công cần đánh giá gì?|Kích thước, công dụng, độ an toàn và quy trình|Chỉ độ bóng|Chỉ tốc độ làm
`,'Thiết kế mô hình truyền động bằng giấy an toàn; gia công thật chỉ thực hiện trong lớp dưới giám sát.');
add(8,'technology','An toàn điện và ứng phó tai nạn',tech8,['11','12','13'],
'Tai nạn điện có thể do chạm phần mang điện hoặc đến gần nơi nguy hiểm. Phòng ngừa bằng cách dùng thiết bị đúng cách, giữ cách điện, tránh nước và báo hỏng. Khi có người bị điện giật, học sinh phải gọi người có trách nhiệm và tránh chạm trực tiếp khi chưa loại trừ nguồn điện.',`
Tay ướt chạm thiết bị điện tăng nguy cơ gì?|Điện giật|Giảm điện áp an toàn|Không có nguy cơ
Dây điện tróc vỏ cần làm gì?|Tránh tiếp xúc và báo người lớn sửa|Quấn bằng tay đang ướt|Tiếp tục dùng như cũ
Ổ cắm quá tải có thể gây gì?|Nóng và cháy|Tự tăng khả năng chịu tải|Không ảnh hưởng dây
Đến gần dây điện đứt rơi có nên tự nhặt không?|Không, giữ xa và báo người có trách nhiệm|Có, nếu dùng tay khô|Có, nếu rất nhanh
Thiết bị điện cần dùng theo gì?|Thông số và hướng dẫn an toàn|Chỉ hình dáng|Chỉ lời rủ của bạn
Thấy người đang bị điện giật, có nên nắm tay kéo ngay không?|Không, bản thân có thể bị điện giật|Có trong mọi trường hợp|Chỉ cần đứng chân trần
Ưu tiên của học sinh khi thấy tai nạn điện là gì?|Báo người lớn, gọi trợ giúp và giữ an toàn|Tự thử mọi biện pháp|Quay phim đăng mạng
Cắt điện để cứu nạn cần ai thực hiện khi học sinh không đủ khả năng?|Người có trách nhiệm, hiểu cách làm an toàn|Bất kì bạn nhỏ nào|Người đang bị nạn
Việc sơ cứu chuyên môn cần tuân theo gì?|Hướng dẫn của người được đào tạo hoặc cấp cứu|Một bình luận ngẫu nhiên|Suy đoán của nhóm
Dụng cụ bảo vệ điện có cho phép đùa với điện không?|Không|Có|Chỉ khi ở trường
`,'Nhận diện nguy cơ trên tranh giả định, viết đường báo tin và vị trí an toàn; không diễn tập với nguồn điện thật.');
add(8,'technology','Mạch điện, cảm biến và thiết kế kĩ thuật',tech8,['14','15','16','17','18','19','20'],
'Mạch điện có nguồn, bộ phận dẫn, điều khiển và phụ tải. Cảm biến nhận biến đổi môi trường để tạo tín hiệu; mô đun điều khiển phụ tải theo tín hiệu. Thiết kế kĩ thuật bắt đầu từ nhu cầu, đề xuất phương án, chế tạo thử, đánh giá và cải tiến.',`
Nguồn điện trong mạch có vai trò gì?|Cung cấp năng lượng điện|Chỉ giữ dây|Chỉ hiển thị chữ
Công tắc thuộc bộ phận nào?|Điều khiển|Phụ tải phát sáng|Vật cách nhiệt duy nhất
Bóng đèn trong mạch là gì?|Phụ tải|Nguồn điện|Cảm biến độ ẩm bắt buộc
Cảm biến ánh sáng nhận biết gì?|Mức sáng của môi trường|Chỉ nhiệt độ cơ thể|Chỉ tiếng nói
Cảm biến độ ẩm đất phù hợp dự án nào?|Tưới cây tự động|Chỉ chuông cửa âm thanh|Chỉ quạt trang trí
Mô đun cảm biến có thể giúp gì?|Điều khiển phụ tải theo tín hiệu cảm nhận|Tự tạo mọi nguồn điện|Loại bỏ mọi dây nối
Bước đầu thiết kế là gì?|Xác định nhu cầu và yêu cầu|Chế tạo ngay không đo|Chọn màu trước mục đích
Có nhiều phương án cần làm gì?|So sánh theo tiêu chí và điều kiện|Chọn ngẫu nhiên|Không được điều chỉnh
Thử mẫu cho thấy tưới quá nhiều, cần làm gì?|Điều chỉnh ngưỡng và kiểm tra lại|Giữ nguyên vì đã làm xong|Bỏ qua cây
Nghề kĩ thuật điện cần gì?|Kiến thức, kĩ năng và tuân thủ an toàn|Chỉ thích dây điện|Không cần đào tạo
`,'Vẽ sơ đồ khối tưới cây theo độ ẩm và bảng tiêu chí đánh giá; chỉ mô phỏng hoặc dùng bộ học tập điện áp thấp có giám sát.');
const ethics6='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-giao-duc-cong-dan-6.4496172384';
const ethics7='https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/9.-GDCD-7-c8a031e8-611b-4e7b-88dd-3c024fb93d0c.pdf';
const ethics8='https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/8.-Tai-lieu-BDGV-mon-Giao-duc-cong-dan-8-f1128706-7a33-473b-a26d-242e1a8a45a6.pdf';
const ethics9='https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/11.KHBD-Giao-duc-cong-dan-9-Ruot-4.5.2024-46476b55-376f-4f29-bcc2-2d6321c44cfd.pdf';
add(6,'ethics','Truyền thống, yêu thương và phẩm chất tự chủ',ethics6,['1','2','3','4','5','6'],
'Truyền thống tốt đẹp được giữ bằng việc làm phù hợp; yêu thương cần tôn trọng và giúp đúng nhu cầu. Siêng năng đi cùng kiên trì, trung thực với sự thật. Tự lập là chủ động trong khả năng, không từ chối mọi trợ giúp; tự nhận thức cần nhìn cả điểm mạnh và hạn chế.',`
Giữ truyền thống hiếu học bằng việc nào?|Chủ động học và giúp bạn học|Chỉ khoe thành tích họ hàng|Chê người học chậm
Yêu thương người khác cần tránh gì?|Làm họ xấu hổ khi giúp đỡ|Hỏi nhu cầu hỗ trợ|Tôn trọng phẩm giá
Siêng năng thể hiện ở đâu?|Làm việc đều đặn có trách nhiệm|Chỉ làm khi có thưởng|Bỏ cuộc ngay
Kiên trì có phải giữ mọi cách làm sai không?|Không, cần điều chỉnh cách làm|Có, không được đổi|Có, dù gây hại
Lỡ làm vỡ đồ, tôn trọng sự thật là gì?|Nhận lỗi và tìm cách khắc phục|Đổ cho bạn|Giấu mảnh vỡ
Chưa rõ sự việc thì nên nói thế nào?|Nêu điều biết và điều chưa chắc|Khẳng định theo tin đồn|Thêm chi tiết để thuyết phục
Tự lập trong học tập là gì?|Tự làm trước và hỏi khi cần|Chép bài bạn|Không bao giờ được hỏi
Nhiệm vụ vượt khả năng an toàn thì làm gì?|Nhờ người có trách nhiệm hỗ trợ|Cố làm nguy hiểm|Giấu khó khăn
Tự nhận thức cần dựa vào gì?|Tự quan sát và phản hồi có căn cứ|Chỉ lời khen|Chỉ so điểm với bạn
Biết mình hay quên đồ, em nên làm gì?|Lập danh sách và kiểm tra cặp|Tự dán nhãn mình vô dụng|Đổ cho người khác
`,'Ghi một điểm mạnh, một việc cần cải thiện và kế hoạch một tuần với việc làm đo được; chỉ chia sẻ phần em muốn.');
add(6,'ethics','An toàn, tiết kiệm và quyền trẻ em',ethics6,['7','8','9','10','11','12'],
'Ứng phó nguy hiểm cần ưu tiên rời nguy cơ và tìm người hỗ trợ. Tiết kiệm sử dụng hợp lí tiền, đồ dùng, thời gian. Quốc tịch là căn cứ xác định công dân; quyền đi cùng trách nhiệm tôn trọng quyền người khác. Trẻ em được sống, bảo vệ, phát triển và tham gia.',`
Người lạ rủ đi theo để nhận quà, nên làm gì?|Từ chối, giữ khoảng cách và tìm người tin cậy|Đi một mình|Giấu gia đình
Thấy bạn rơi xuống nước, em không biết cứu hộ thì làm gì?|Gọi trợ giúp, không tự nhảy xuống|Nhảy ngay|Bỏ đi không báo
Tiết kiệm khác keo kiệt ở điểm nào?|Dùng hợp lí vẫn đáp ứng nhu cầu chính đáng|Luôn từ chối mọi chi phí|Chỉ giữ tiền không giúp ai
Việc nào tiết kiệm điện?|Tắt thiết bị không dùng theo hướng dẫn|Bật đèn phòng trống|Để quạt chạy khi ra về
Căn cứ quan trọng xác định công dân một nước là gì?|Quốc tịch|Màu áo|Nghề nghiệp
Thực hiện quyền của mình cần chú ý gì?|Tôn trọng quyền và lợi ích hợp pháp người khác|Được làm mọi điều thích|Không có trách nhiệm nào
Được chăm sóc sức khỏe thuộc nhóm quyền nào?|Sống còn|Chỉ tham gia|Chỉ mua sắm
Được học và vui chơi thuộc nhóm quyền nào?|Phát triển|Chỉ sở hữu|Chỉ đi lại
Được bày tỏ ý kiến về việc liên quan mình thuộc nhóm nào?|Tham gia|Chỉ sống còn|Chỉ nghỉ ngơi
Thấy trẻ em bị bạo hành, cần làm gì?|Báo người tin cậy hoặc cơ quan có trách nhiệm|Giữ kín giúp người gây hại|Đăng thông tin riêng của trẻ
`,'Phân loại bốn tình huống quyền trẻ em và nêu cách tìm trợ giúp, không yêu cầu kể chuyện riêng của gia đình.');
add(7,'ethics','Truyền thống, sẻ chia, tự giác, chữ tín và di sản',ethics7,['1','2','3','4','5'],
'Tự hào truyền thống phải gắn với hiểu biết và việc làm, không coi thường nơi khác. Cảm thông là nhìn hoàn cảnh người khác; học tự giác có kế hoạch và chủ động. Giữ chữ tín cần thực hiện lời hứa có trách nhiệm; bảo tồn di sản giữ gìn giá trị vật thể và phi vật thể.',`
Tự hào quê hương phù hợp là gì?|Tìm hiểu và gìn giữ giá trị tốt đẹp|Chê mọi địa phương khác|Bịa thành tích
Bạn gặp khó khăn, trước khi giúp nên làm gì?|Lắng nghe nhu cầu và khả năng hỗ trợ|Kể chuyện bạn cho cả lớp|Ép nhận mọi đồ mình cho
Cảm thông có đồng nghĩa đồng ý mọi hành vi sai không?|Không, có thể hiểu hoàn cảnh và vẫn góp ý|Có|Phải bỏ mọi quy tắc
Học tập tự giác thể hiện thế nào?|Chuẩn bị bài và tự kiểm tra kế hoạch|Chỉ học khi bị nhắc|Để bạn làm thay
Đã hứa trả sách nhưng có việc đột xuất, nên làm gì?|Báo sớm, xin lỗi và thống nhất cách trả|Im lặng|Nói đã trả dù chưa
Giữ chữ tín không có nghĩa gì?|Làm lời hứa gây nguy hiểm hoặc sai trái|Có trách nhiệm với cam kết đúng|Nhận lỗi khi chưa làm được
Di sản vật thể có ví dụ nào?|Một di tích kiến trúc|Một làn điệu dân ca|Một kĩ năng truyền miệng
Di sản phi vật thể có ví dụ nào?|Nghệ thuật diễn xướng truyền thống|Một bức tường cổ|Một chiếc bình hiện vật
Tham quan di tích cần tránh gì?|Khắc tên lên hiện vật|Theo hướng dẫn|Không xả rác
Giới thiệu di sản nên dựa vào gì?|Nguồn xác thực và thông tin đúng|Tin đồn hấp dẫn|Số liệu tự nghĩ
`,'Làm thẻ giới thiệu một di sản có nguồn, nêu việc bảo tồn phù hợp học sinh và cam kết thực hiện.');
add(7,'ethics','Căng thẳng, bạo lực học đường và quản lí tiền',ethics7,['6','7','8'],
'Căng thẳng có biểu hiện cơ thể, cảm xúc và hành vi; cần điều chỉnh nhiệm vụ, nghỉ hợp lí và tìm hỗ trợ khi kéo dài. Bạo lực học đường gồm tổn hại thể chất, lời nói hoặc trên mạng. Quản lí tiền bắt đầu từ nhu cầu thiết yếu, kế hoạch và ghi chép.',`
Căng thẳng có thể biểu hiện thế nào?|Lo lắng, khó tập trung hoặc thay đổi giấc ngủ|Chỉ cao thêm|Luôn vui hơn
Khi bài tập quá tải, cách phù hợp là gì?|Chia việc và trao đổi với giáo viên|Thức trắng liên tục|Giấu mọi khó khăn
Căng thẳng kéo dài ảnh hưởng sinh hoạt, nên làm gì?|Tìm người lớn tin cậy hoặc hỗ trợ chuyên môn|Tự trách và chịu một mình|Bỏ ăn để học
Hành vi nào là bạo lực học đường?|Đe dọa và làm nhục bạn|Góp ý tôn trọng|Cùng giải bài
Chứng kiến đánh nhau, học sinh nên làm gì?|Tìm người có trách nhiệm và giữ an toàn|Lao vào đánh trả|Cổ vũ và quay đăng
Bằng chứng bắt nạt nên được xử lí gì?|Lưu phù hợp và báo riêng người có trách nhiệm|Phát tán để chế giễu|Sửa ảnh cho nặng hơn
Quản lí tiền cần ưu tiên gì?|Nhu cầu cần thiết trước mong muốn|Mua theo mọi quảng cáo|Cho vay không kiểm tra
Có100 nghìn, mua đồ học60 nghìn, còn bao nhiêu?|40 nghìn|160 nghìn|60 nghìn
Muốn mua món vượt số tiền có, nên làm gì?|Lập kế hoạch tiết kiệm phù hợp|Vay ứng dụng lạ|Lấy tiền người khác
Ghi thu chi giúp gì?|Biết tiền dùng vào đâu và điều chỉnh|Tự tạo thêm tiền|Không cần cân nhắc mua hàng
`,'Lập bảng chi tiêu giả định một tuần, phân loại cần/muốn và viết phương án trợ giúp cho tình huống bắt nạt giả định.');
add(7,'ethics','Phòng chống tệ nạn và trách nhiệm trong gia đình',ethics7,['9','10'],
'Phòng chống tệ nạn cần nhận diện lời rủ rê, từ chối và tìm hỗ trợ, không kì thị người cần giúp. Gia đình là quan hệ có quyền và nghĩa vụ chăm sóc, tôn trọng, giúp đỡ; trẻ em có quyền được bảo vệ và trách nhiệm phù hợp tuổi, không phải chịu bạo lực.',`
Người lạ rủ thử chất không rõ nguồn nên làm gì?|Từ chối và rời tình huống nguy cơ|Thử để chứng minh bản lĩnh|Nhận giữ hộ
Bạn rủ đánh bạc trên mạng, em nên làm gì?|Từ chối và tìm hỗ trợ khi cần|Chơi vì số tiền nhỏ|Mượn tài khoản gia đình
Có thông tin về hành vi nguy hiểm, học sinh nên báo ai?|Người tin cậy hoặc cơ quan có trách nhiệm|Chỉ nhóm người rủ rê|Không được nói với ai
Vì sao không nên kì thị người đang cần hỗ trợ?|Kì thị cản trở tiếp cận giúp đỡ|Vì mọi hành vi đều đúng|Vì không cần phòng ngừa
Quyền của trẻ trong gia đình gồm gì?|Được chăm sóc, học tập và bảo vệ|Phải chịu mọi hình phạt|Chỉ được im lặng
Nghĩa vụ phù hợp của con cháu là gì?|Kính trọng và giúp việc vừa sức|Bỏ học để làm mọi việc|Tự quyết thay mọi người
Chăm sóc người thân khi ốm cần chú ý gì?|Trong khả năng và theo hướng dẫn|Tự kê thuốc|Bỏ qua nghỉ ngơi
Mâu thuẫn gia đình nên trao đổi thế nào?|Lắng nghe và nói rõ nhu cầu với sự tôn trọng|Xúc phạm|Đe dọa
Bạo lực trong gia đình có nên coi là chuyện phải chịu không?|Không, cần tìm bảo vệ và trợ giúp|Có|Chỉ khi không ai biết
Phân công việc nhà công bằng dựa vào gì?|Khả năng, độ tuổi và điều kiện|Chỉ giới tính|Chỉ ai ít nói nhất
`,'Lập bảng phân công việc nhà giả định theo khả năng, viết lời từ chối một lời rủ rê nguy hiểm và nơi tìm hỗ trợ.');
add(8,'ethics','Truyền thống dân tộc, đa dạng văn hóa và lao động sáng tạo',ethics8,['1','2','3'],
'Truyền thống dân tộc là những giá trị tốt đẹp được kế thừa; tự hào đi cùng hành động gìn giữ và phát huy. Tôn trọng đa dạng văn hóa là học hỏi bình đẳng, không miệt thị. Cần cù gắn với nỗ lực; sáng tạo tìm cách mới hợp lí để nâng hiệu quả.',`
Tự hào dân tộc cần gắn với gì?|Việc làm có trách nhiệm và hiểu biết đúng|Coi thường dân tộc khác|Chỉ lời khoe
Giá trị nào là truyền thống tốt đẹp?|Tinh thần đoàn kết và hiếu học|Mọi hủ tục đều phải giữ|Phân biệt đối xử
Gặp phong tục khác, nên làm gì?|Tìm hiểu và tôn trọng trong khuôn khổ quyền con người|Chế giễu ngay|Khẳng định nơi mình luôn hơn
Tôn trọng đa dạng có phải chấp nhận hành vi xâm hại không?|Không|Có|Chỉ tùy số đông
Học hỏi văn hóa khác cần tránh gì?|Định kiến và chiếm dụng thiếu tôn trọng|Tìm hiểu nguồn|Trao đổi bình đẳng
Cần cù thể hiện qua việc nào?|Làm nhiệm vụ đều đặn, vượt khó hợp lí|Làm cho có khi bị nhìn|Bỏ việc khó ngay
Sáng tạo trong lao động là gì?|Tìm cách cải tiến phù hợp và hiệu quả|Đổi cho lạ bất kể an toàn|Chép nguyên rồi nhận của mình
Cải tiến dụng cụ cần kiểm tra gì?|Hiệu quả, an toàn và điều kiện sử dụng|Chỉ hình thức mới|Chỉ lời khen
Cần cù và sáng tạo có quan hệ gì?|Bổ sung nhau trong công việc|Luôn loại trừ nhau|Không bao giờ cùng có
Làm sản phẩm nhóm cần tôn trọng điều gì?|Đóng góp và quyền tác giả|Chỉ người nói nhiều|Không cần ghi nguồn
`,'Chọn một công việc học tập, đề xuất cải tiến và tiêu chí đo hiệu quả; giải thích cách giữ an toàn và ghi công đóng góp.');
add(8,'ethics','Lẽ phải, môi trường và mục tiêu cá nhân',ethics8,['4','5','6'],
'Bảo vệ lẽ phải cần căn cứ sự thật và cách hành động phù hợp, không làm hại người khác. Tài nguyên hữu hạn cần sử dụng hợp lí và bảo vệ môi trường. Mục tiêu cá nhân nên rõ việc, đo được, phù hợp khả năng, có mốc thời gian và kế hoạch.',`
Bảo vệ lẽ phải cần dựa vào gì?|Sự thật và căn cứ|Chỉ người thân nói|Chỉ số người ủng hộ
Chưa đủ bằng chứng, em nên làm gì?|Tìm hiểu và nói rõ điều chưa chắc|Kết tội công khai|Bịa thêm chi tiết
Thấy gian lận trong kiểm tra, cách phù hợp là gì?|Báo giáo viên theo cách an toàn, có căn cứ|Đe dọa bạn|Chép theo
Tài nguyên thiên nhiên cần sử dụng thế nào?|Hợp lí, tiết kiệm và gắn bảo tồn|Khai thác hết ngay|Chỉ nghĩ lợi ích trước mắt
Việc nào bảo vệ môi trường?|Phân loại rác theo hướng dẫn địa phương|Đổ dầu xuống cống|Đốt rác tùy tiện
Tiết kiệm nước góp phần gì?|Giảm lãng phí tài nguyên|Tạo thêm nước vô hạn|Thay mọi xử lí ô nhiễm
Mục tiêu nào cụ thể, đo được?|Đọc4 cuốn sách trong2 tháng|Học tốt hơn nhiều|Làm mọi thứ hoàn hảo
Mục tiêu quá sức nên làm gì?|Điều chỉnh và chia mốc phù hợp|Giữ dù mất an toàn|Bỏ mọi mục tiêu
Kế hoạch đạt mục tiêu cần gì?|Việc làm, thời gian, nguồn lực và tự kiểm tra|Chỉ lời hứa|Chỉ phần thưởng
Không đạt một mốc có nghĩa gì?|Cần xem nguyên nhân và điều chỉnh|Bản thân không thể tiến bộ|Phải giấu kết quả
`,'Viết mục tiêu một tháng có thước đo và kế hoạch tuần; thêm một hành động tiết kiệm tài nguyên và cách theo dõi.');
add(8,'ethics','Phòng chống bạo lực gia đình và kế hoạch chi tiêu',ethics8,['7','8'],
'Bạo lực gia đình có thể gây tổn hại thể chất, tinh thần, kinh tế; không phải lỗi của người bị hại. Phòng tránh cần tìm hỗ trợ và nơi an toàn. Chi tiêu có kế hoạch cân đối nguồn tiền, nhu cầu thiết yếu, khoản dự phòng và đánh giá sau thực hiện.',`
Liên tục đe dọa, xúc phạm người thân có thể là gì?|Bạo lực tinh thần|Chỉ góp ý bình thường|Không thể gây hại
Người bị bạo lực có đáng bị đổ lỗi không?|Không|Có nếu không im lặng|Có nếu còn nhỏ
Khi bạo lực đang xảy ra, ưu tiên là gì?|An toàn và tìm người có trách nhiệm hỗ trợ|Tranh cãi đến cùng tại chỗ|Quay phát trực tiếp
Học sinh biết chuyện bạn bị bạo lực nên làm gì?|Báo người tin cậy, giữ thông tin riêng|Kể cả lớp để chế giễu|Hứa giữ kín mọi nguy hiểm
Kế hoạch chi tiêu bắt đầu bằng gì?|Xác định số tiền có và nhu cầu|Mua hết món thích|Vay rồi tính sau
Khoản nào nên ưu tiên?|Nhu cầu thiết yếu phù hợp|Mọi món đang giảm giá|Đồ theo bạn dù không dùng
Có300 nghìn, dự kiến chi250 nghìn, còn bao nhiêu?|50 nghìn|550 nghìn|250 nghìn
Chi thực tế cao hơn dự kiến, nên làm gì?|Phân tích nguyên nhân và điều chỉnh|Sửa sổ để vừa kế hoạch|Bỏ ghi chép
Khoản dự phòng giúp gì?|Ứng phó nhu cầu phát sinh hợp lí|Cho phép mua mọi thứ|Thay thế thu nhập
Quảng cáo giảm giá có đủ lí do mua không?|Không, cần xét nhu cầu và ngân sách|Có, mọi giảm giá đều cần|Có nếu nhiều người mua
`,'Lập ngân sách giả định cho hoạt động nhóm có khoản dự phòng; giải quyết tình huống an toàn giả định, không khai thác chuyện riêng.');
add(8,'ethics','Phòng ngừa tai nạn và quyền, nghĩa vụ lao động',ethics8,['9','10'],
'Vật liệu nổ, chất độc hại và cháy có thể gây hậu quả nghiêm trọng; không tự thử, giữ khoảng cách và báo người có trách nhiệm. Lao động có giá trị tạo sản phẩm và phát triển bản thân; việc làm cần phù hợp tuổi, sức khỏe và được bảo vệ theo pháp luật.',`
Thấy vật nghi là bom mìn, em nên làm gì?|Không chạm, tránh xa và báo người có trách nhiệm|Mang về làm kỉ niệm|Thử gõ xem rỗng không
Chai hóa chất không nhãn cần xử lí thế nào?|Không nếm, không ngửi trực tiếp và báo người phụ trách|Nếm thử|Trộn với chất khác
Phát hiện cháy cần ưu tiên gì?|Báo động, thoát an toàn và gọi trợ giúp|Trốn kín không báo|Quay phim trước
Lối thoát hiểm cần được giữ thế nào?|Thông thoáng và có thể sử dụng|Chứa đồ tạm|Khóa để khỏi người qua
Lao động có ý nghĩa gì?|Tạo giá trị và phát triển năng lực|Chỉ kiếm tiền bằng mọi cách|Không liên quan đời sống
Trẻ vị thành niên làm việc cần chú ý gì?|Phù hợp tuổi và quy định bảo vệ|Được làm mọi việc nguy hiểm|Không cần nghỉ
Việc học sinh có thể làm phù hợp là gì?|Việc nhà vừa sức, an toàn|Làm hóa chất độc không bảo hộ|Bỏ học làm ca đêm
Hợp đồng lao động giúp làm rõ gì?|Quyền, nghĩa vụ và điều kiện làm việc|Chỉ tên gọi nghề|Cho phép mọi yêu cầu trái luật
Bị ép làm việc nguy hiểm, học sinh nên làm gì?|Từ chối và tìm người bảo vệ, hỗ trợ|Chịu đựng vì đã được trả tiền|Giấu mọi chấn thương
Thông tin tuyển việc cần được kiểm tra gì?|Nguồn, điều kiện và dấu hiệu lừa đảo|Chỉ mức tiền hứa|Chỉ ảnh đẹp
`,'Đánh giá ba tin tuyển việc giả định theo an toàn, độ tuổi và tính minh bạch; không liên hệ người tuyển hoặc nộp giấy tờ thật.');
add(9,'ethics','Lí tưởng, khoan dung và hoạt động cộng đồng',ethics9,['1','2','3'],
'Sống có lí tưởng hướng đến mục đích tốt đẹp cho bản thân và cộng đồng, có kế hoạch và hành động. Khoan dung biết lắng nghe, tha thứ phù hợp, giúp sửa sai nhưng không dung túng xâm hại. Tham gia cộng đồng cần nhu cầu thật, tự nguyện, phân công và đánh giá tác động.',`
Lí tưởng sống cần hướng đến gì?|Mục đích tốt đẹp và đóng góp có ích|Nổi tiếng bằng mọi cách|Chỉ hơn thua với bạn
Một lí tưởng cần đi kèm gì?|Kế hoạch và nỗ lực thực hiện|Chỉ khẩu hiệu|Chỉ phần thưởng
Học sinh thể hiện lí tưởng qua gì?|Học tập, rèn luyện và việc có ích phù hợp|Bỏ học chờ làm việc lớn|Chê việc nhỏ
Khoan dung với người nhận lỗi là gì?|Lắng nghe và tạo cơ hội sửa sai phù hợp|Nhắc lỗi để làm nhục mãi|Bỏ qua mọi nguy hiểm
Khoan dung có đồng nghĩa che giấu bạo lực không?|Không|Có|Chỉ khi người quen
Khi hiểu lầm bạn, nên làm gì?|Kiểm tra sự việc, xin lỗi và khắc phục|Giữ lời buộc tội|Đăng thêm tin đồn
Hoạt động cộng đồng nên bắt đầu từ gì?|Tìm nhu cầu thực và điều kiện tham gia|Chỉ chọn việc dễ chụp ảnh|Hứa mọi điều chưa biết
Khi quyên góp cho cộng đồng, cần gì?|Minh bạch, tự nguyện và đúng mục đích|Ép mọi người góp bằng nhau|Công khai hoàn cảnh riêng khi chưa phép
Phân công trong nhóm tình nguyện dựa vào gì?|Khả năng và điều kiện an toàn|Chỉ ai ít nói|Ai cũng làm mọi việc nguy hiểm
Đánh giá hoạt động nên xem gì?|Kết quả, tác động và điều cần cải thiện|Chỉ lượt thích ảnh|Chỉ số lời khen
`,'Lập kế hoạch một việc cộng đồng vừa sức, có nhu cầu, phân công, dự kiến nguồn lực và thước đo kết quả.');
add(9,'ethics','Khách quan, công bằng và bảo vệ hòa bình',ethics9,['4','5'],
'Khách quan là xem xét sự việc dựa trên dữ kiện, tránh thiên vị; công bằng tôn trọng quyền và điều kiện liên quan, không phải mọi người luôn nhận y hệt. Hòa bình tạo điều kiện phát triển; bảo vệ hòa bình bằng đối thoại, tôn trọng và giải quyết bất đồng không bạo lực.',`
Khách quan khi nhận xét cần dựa vào gì?|Dữ kiện và nhiều góc nhìn liên quan|Chỉ tình cảm cá nhân|Chỉ lời bạn thân
Bạn thân vi phạm nội quy, công bằng là gì?|Đánh giá theo cùng tiêu chí và bối cảnh|Bỏ qua vì quen|Phạt bạn nặng hơn mọi người
Công bằng có luôn là chia y hệt không?|Không, cần xét quyền, nhu cầu và điều kiện|Luôn luôn|Không cần tiêu chí
Kết luận trước khi nghe hai bên có rủi ro gì?|Thiên lệch và oan sai|Luôn nhanh và đúng|Không cần bằng chứng
Thông tin trái ý mình nên được xử lí thế nào?|Xem bằng chứng và sẵn sàng điều chỉnh|Xóa ngay vì khó chịu|Công kích người đưa tin
Hòa bình có ý nghĩa gì?|Tạo môi trường sống và phát triển an toàn|Chỉ không có tranh luận|Cho phép mọi bất công
Giải quyết bất đồng bằng đối thoại cần gì?|Lắng nghe, lí lẽ và tôn trọng|Đe dọa|Xúc phạm trước
Bạo lực có phải cách duy nhất thể hiện mạnh mẽ không?|Không|Có|Chỉ ở trường
Học sinh góp phần bảo vệ hòa bình bằng gì?|Ứng xử tôn trọng, hợp tác và phản đối bạo lực|Kích động thù ghét|Chế giễu khác biệt
Khi đọc tin xung đột, cần tránh gì?|Lan truyền thông tin chưa kiểm chứng và thù ghét|Tìm nguồn đáng tin|Thể hiện lòng nhân ái
`,'Phân tích một mâu thuẫn giả định bằng tiêu chí công bằng; viết lời đối thoại giải quyết không bạo lực.');
add(9,'ethics','Thời gian, thay đổi và tiêu dùng thông minh',ethics9,['6','7','8'],
'Quản lí thời gian cần ưu tiên nhiệm vụ, ước lượng thời lượng và dành chỗ nghỉ. Thích ứng với thay đổi gồm nhận diện điều có thể kiểm soát, điều chỉnh kế hoạch và tìm hỗ trợ. Tiêu dùng thông minh xét nhu cầu, chất lượng, nguồn gốc, tổng chi phí và quyền lợi.',`
Lập lịch hiệu quả nên làm gì trước?|Xác định việc quan trọng và thời hạn|Xếp kín mọi phút|Chỉ làm việc thích
Nhiệm vụ lớn nên được xử lí thế nào?|Chia thành bước với mốc phù hợp|Đợi sát hạn|Làm cùng lúc mọi phần
Lịch không có thời gian nghỉ gây nguy cơ gì?|Mệt mỏi và giảm hiệu quả|Luôn tăng năng suất|Không ảnh hưởng sức khỏe
Chuyển trường gây lo lắng, bước phù hợp là gì?|Tìm hiểu môi trường và nhờ hỗ trợ|Tự cô lập lâu dài|Cho rằng không thể thích ứng
Thích ứng có phải từ bỏ mọi giá trị tốt không?|Không, điều chỉnh cách làm phù hợp|Có|Phải theo mọi lời rủ
Kế hoạch thay đổi vì sự cố nên làm gì?|Xem điều kiểm soát được và lập phương án mới|Phủ nhận mọi thực tế|Đổ lỗi rồi dừng hết
Mua sắm thông minh cần xét gì?|Nhu cầu, chất lượng và khả năng chi trả|Chỉ người nổi tiếng quảng cáo|Chỉ quà tặng kèm
Món hàng100 nghìn giảm20% còn bao nhiêu?|80 nghìn|20 nghìn|120 nghìn
Giá rẻ nhưng phí vận chuyển cao cần tính gì?|Tổng chi phí|Chỉ giá niêm yết|Chỉ phần giảm
Giữ hóa đơn và thông tin bảo hành để làm gì?|Có căn cứ yêu cầu hỗ trợ khi cần|Tự bảo đảm hàng không hỏng|Thay thế đọc hướng dẫn
`,'Lập lịch tuần có ưu tiên và nghỉ; so sánh hai lựa chọn mua hàng giả định theo tổng chi phí, nhu cầu và chất lượng.');
add(9,'ethics','Pháp luật, trách nhiệm, kinh doanh và thuế',ethics9,['9','10'],
'Vi phạm pháp luật cần xem hành vi trái quy định, lỗi và điều kiện chịu trách nhiệm; không tự kết tội chỉ từ tin đồn. Trách nhiệm pháp lí do cơ quan có thẩm quyền áp dụng. Kinh doanh phải trong khuôn khổ pháp luật, thực hiện nghĩa vụ thuế và tôn trọng quyền lợi người tiêu dùng.',`
Vi phạm pháp luật cần được xem xét dựa trên gì?|Quy định và tình tiết, điều kiện liên quan|Chỉ tin đồn|Chỉ cảm giác người xem
Có nên kết luận ai phạm tội từ một bài đăng không?|Không, cần chứng cứ và thẩm quyền|Có nếu nhiều lượt thích|Có nếu mình không thích họ
Trách nhiệm pháp lí có mục đích gì?|Buộc chịu hậu quả pháp lí theo quy định|Cho phép trả thù tùy ý|Chỉ làm nhục
Ai có thẩm quyền quyết định biện pháp pháp lí theo quy định?|Cơ quan, người có thẩm quyền|Mọi nhóm bình luận|Bất kì học sinh nào
Khi thấy hành vi có dấu hiệu vi phạm, học sinh nên làm gì?|Báo đúng nơi, có căn cứ và giữ an toàn|Tự xử phạt|Phát tán dữ liệu riêng
Tự do kinh doanh được thực hiện thế nào?|Trong phạm vi pháp luật cho phép|Bất chấp mọi hàng cấm|Không có nghĩa vụ nào
Người bán cần cung cấp thông tin hàng hóa thế nào?|Trung thực, rõ ràng theo quy định|Che khuyết điểm|Bịa chứng nhận
Thuế góp phần tạo nguồn gì?|Nguồn lực cho các nhiệm vụ công|Chỉ quà tặng cá nhân|Không liên quan xã hội
Trốn nghĩa vụ thuế có phải tiết kiệm hợp lí không?|Không|Có|Chỉ khi bán qua mạng
Học sinh tìm hiểu một dự án kinh doanh cần xét gì?|Nhu cầu, chi phí, an toàn và quy định liên quan|Chỉ lợi nhuận hứa hẹn|Bỏ qua quyền người mua
`,'Phân tích cửa hàng giả định theo tính trung thực, quyền người mua và trách nhiệm; không tự tính thuế thật khi chưa biết quy định áp dụng.');

const tech6='https://sgk.olm.vn/thu-vien-so/doc-sach/sgv-cong-nghe.4493307398';
const tech9='https://beta.olm.vn/thu-vien-so/doc-sach/sgv-cong-nghe-dinh-huong-nghe-nghiep.4493384905';
add(6,'technology','Nhà ở, xây dựng và ngôi nhà thông minh',tech6,['1','2','3'],
'Nhà ở che chở và tổ chức sinh hoạt. Một ngôi nhà gồm bộ phận nền móng, tường, sàn, mái và không gian chức năng; xây dựng cần thiết kế, thi công và hoàn thiện bởi người có chuyên môn. Nhà thông minh dùng cảm biến, điều khiển tự động để tăng tiện nghi, an toàn và tiết kiệm năng lượng.',`
Vai trò thiết yếu của nhà ở là gì?|Che chở và đáp ứng sinh hoạt|Chỉ để trang trí|Chỉ để cất máy móc
Bộ phận nào thường ở trên cùng che mưa nắng?|Mái|Móng|Nền
Móng nhà có nhiệm vụ gì?|Truyền tải trọng xuống nền đất|Chỉ trang trí cửa|Làm nguồn sáng
Không gian bếp cần chú ý gì?|Thông thoáng và an toàn khi sử dụng|Kín hoàn toàn mọi lúc|Để vật dễ cháy sát nguồn nhiệt
Xây nhà nên bắt đầu bằng gì?|Thiết kế và chuẩn bị phù hợp|Tự xây theo trí nhớ|Chọn màu sơn rồi bỏ mọi bước
Vật liệu nào phổ biến trong xây dựng?|Gạch, cát, thép và bê tông|Chỉ giấy viết|Chỉ vải may
Thi công kết cấu thật cần ai thực hiện?|Người có chuyên môn và trách nhiệm|Học sinh tự thử|Bất kì người xem video
Đèn tự bật khi trời tối nhờ gì?|Cảm biến và bộ điều khiển|Chỉ màu bóng đèn|Chỉ kích thước cửa
Đặc điểm của nhà thông minh là gì?|Tự động hóa một số chức năng theo điều kiện|Không cần năng lượng|Không bao giờ có lỗi
Chọn chức năng thông minh cần xét gì?|Nhu cầu, độ an toàn và chi phí|Càng nhiều thiết bị càng tốt|Chỉ lời quảng cáo
`,'Vẽ mặt bằng giả định có không gian sinh hoạt và sơ đồ một chức năng tự động, không dùng để thi công.');
add(6,'technology','Dinh dưỡng, bảo quản và bữa ăn gia đình',tech6,['4','5','6'],
'Thức ăn cung cấp năng lượng và chất dinh dưỡng; bữa ăn cân đối phối hợp nhiều nhóm thực phẩm phù hợp. Bảo quản làm chậm hư hỏng bằng nhiệt độ hoặc phương pháp phù hợp; chế biến cần vệ sinh, tách sống/chín và kiểm tra an toàn. Dự án bữa ăn cần thực đơn, chi phí, phân công và chú ý dị ứng.',`
Chất bột đường có vai trò chính gì?|Cung cấp năng lượng|Chỉ tạo màu|Thay thế nước
Thực phẩm nào thường giàu chất đạm?|Trứng và đậu|Chỉ đường kính|Chỉ dầu ăn
Rau quả cung cấp nổi bật gì?|Vitamin, khoáng và chất xơ|Chỉ kim loại|Chỉ khí oxygen
Bữa ăn cân đối cần gì?|Phối hợp nhóm chất phù hợp|Chỉ ăn một món yêu thích|Chỉ chọn món đắt
Làm lạnh giúp bảo quản bằng cách nào?|Làm chậm một số quá trình gây hỏng|Diệt mọi vi sinh vật chắc chắn|Giữ thực phẩm mãi mãi
Đồ sống và đồ chín nên thế nào?|Tách biệt để giảm nhiễm chéo|Dùng chung dao chưa rửa|Để chung nước rỉ
Thực phẩm có mùi lạ, hư hỏng cần làm gì?|Không dùng và báo người phụ trách|Nếm để thử|Thêm gia vị che mùi
Luộc là phương pháp dùng gì?|Nước nóng để làm chín|Không dùng nhiệt|Chỉ phơi nắng
Trước khi lập thực đơn nhóm cần hỏi gì?|Số người, nhu cầu và dị ứng liên quan|Chỉ món mình thích|Chỉ màu đĩa
Dự trù bữa ăn cần tính gì?|Lượng nguyên liệu, đơn giá và tổng chi phí|Chỉ tiền món chính|Chỉ tiền trang trí
`,'Lập thực đơn bữa ăn giả định có nhiều nhóm thực phẩm, bảng lượng và chi phí; thực hành nhiệt, dao chỉ dưới giám sát.');
add(6,'technology','Trang phục, sử dụng và thời trang',tech6,['7','8','9'],
'Trang phục bảo vệ cơ thể và thể hiện đặc điểm thẩm mĩ. Chọn đồ cần phù hợp thời tiết, hoạt động và điều kiện; vải có tính chất khác nhau. Giặt, phơi, là và cất theo nhãn chăm sóc giúp bền; thời trang có thể đổi nhưng không nên gây lãng phí hoặc áp lực.',`
Trang phục có chức năng nào?|Bảo vệ cơ thể và đáp ứng thẩm mĩ|Chỉ khoe giá|Chỉ phân loại con người
Quần áo tập luyện nên thế nào?|Dễ vận động, phù hợp thời tiết|Vướng víu|Càng chật càng tốt
Chọn đồ mùa nóng cần xét gì?|Độ thoáng và khả năng hút ẩm|Chỉ màu nhãn|Chỉ giá cao
Nhãn chăm sóc cho biết gì?|Cách giặt, phơi hoặc là phù hợp|Chỉ tên người bán|Mọi công thức may
Trước khi giặt nên làm gì?|Phân loại theo màu và yêu cầu chất liệu|Trộn mọi đồ không kiểm tra|Đổ mọi chất tẩy cùng nhau
Bàn là dùng nhiệt nên cần gì?|Người hướng dẫn và an toàn điện, nhiệt|Dùng trên nền ướt|Chạm thử mặt đế
Cất đồ sạch, khô giúp gì?|Hạn chế ẩm mốc và giữ đồ bền|Không bao giờ cần giặt|Tự sửa rách
Thời trang thay đổi có buộc mua đồ mới liên tục không?|Không, cần xét nhu cầu và điều kiện|Có|Chỉ khi bạn mua
Tái sử dụng trang phục còn tốt giúp gì?|Giảm lãng phí tài nguyên và chi phí|Luôn không hợp vệ sinh|Tăng rác thải
Đánh giá trang phục nên tránh gì?|Chê bai cơ thể hoặc hoàn cảnh người khác|Xét sự phù hợp hoạt động|Tôn trọng lựa chọn
`,'Chọn bộ đồ cho ba hoạt động giả định, giải thích chất liệu, chăm sóc và cách dùng lại đồ còn tốt.');
add(6,'technology','Đồ dùng điện, đèn, nồi cơm và bếp hồng ngoại',tech6,['10','11','12','13','14'],
'Đồ dùng điện biến điện năng thành ánh sáng, nhiệt hoặc chuyển động; thông số định mức giúp chọn nguồn và cách sử dụng. Đèn cần phù hợp công suất và độ sáng; nồi cơm có bộ phận gia nhiệt, nồi nấu và điều khiển; bếp hồng ngoại tỏa nhiệt làm nóng dụng cụ. Dùng thiết bị cần đúng hướng dẫn, tránh ẩm, bỏng và quá tải.',`
Điện áp định mức cho biết gì?|Mức điện áp thiết bị được thiết kế sử dụng|Chỉ khối lượng|Giá mua
Công suất điện thường ghi bằng đơn vị gì?|W|m|kg
Đèn điện chủ yếu chuyển điện năng thành gì?|Ánh sáng và một phần nhiệt|Chỉ âm thanh|Chỉ chất dinh dưỡng
Chọn đèn nên xét gì?|Độ sáng, hiệu suất và nhu cầu|Chỉ màu vỏ|Càng nóng càng tốt
Bộ phận gia nhiệt của nồi cơm có vai trò gì?|Tạo nhiệt nấu cơm|Chỉ làm tay cầm|Chỉ cất thìa
Lòng nồi còn nước bên ngoài, nên làm gì trước khi đặt?|Lau khô theo hướng dẫn|Cắm ngay|Đổ thêm nước ra ngoài
Bề mặt bếp hồng ngoại sau tắt có thể thế nào?|Vẫn nóng, có nguy cơ bỏng|Luôn nguội tức thì|Không bao giờ nóng
Dùng đồ điện cần tránh gì?|Tay ướt, dây hỏng và quá tải|Đọc hướng dẫn|Báo hỏng
Tiết kiệm điện phù hợp là gì?|Chọn thiết bị hiệu quả và tắt khi không dùng|Dùng mọi thiết bị suốt ngày|Bỏ qua thông số
Dự án an toàn điện nên làm gì?|Quan sát nguy cơ và báo người phụ trách sửa|Tự tháo thiết bị đang cắm|Chạm thử dây điện
`,'Đọc thông số từ ảnh thiết bị giả định, lập bảng công dụng và nguy cơ; không mở máy hoặc thao tác điện lưới.');
add(9,'technology','Nghề kĩ thuật, hệ thống giáo dục và thị trường lao động',tech9,['1','2','3'],
'Nghề nghiệp gồm hoạt động lao động đòi hỏi năng lực và tạo giá trị; việc làm là công việc cụ thể trong một bối cảnh. Lĩnh vực kĩ thuật, công nghệ cần kiến thức, thực hành, hợp tác và an toàn. Sau THCS có nhiều hướng học tiếp; thông tin thị trường lao động cần xem nguồn, thời điểm và yêu cầu thay vì hứa chắc việc làm.',`
Nghề nghiệp khác việc làm ở điểm nào?|Nghề là lĩnh vực chuyên môn; việc làm là công việc cụ thể|Hai từ luôn hoàn toàn giống|Nghề không cần năng lực
Nghề kĩ thuật thường cần gì?|Kiến thức, kĩ năng và trách nhiệm an toàn|Chỉ thiết bị đắt|Chỉ sức mạnh
Kĩ sư thiết kế chủ yếu làm gì?|Đề xuất, tính toán và đánh giá giải pháp kĩ thuật|Chỉ bán hàng|Chỉ thu học phí
Lập trình viên làm việc với gì?|Thiết kế, viết và kiểm tra phần mềm|Chỉ bê tông|Chỉ may vá
Sau THCS có nên chỉ biết một đường học không?|Không, cần tìm hiểu các hướng học tiếp phù hợp|Có|Mọi người bắt buộc giống nhau
Thông tin cơ sở đào tạo cần kiểm tra gì?|Ngành, điều kiện tuyển và văn bản hiện hành|Chỉ ảnh quảng cáo|Chỉ lời bạn
Thị trường lao động thể hiện quan hệ gì?|Nhu cầu tuyển dụng và người tìm việc|Chỉ giá đồ điện|Chỉ số học sinh
Tin tuyển dụng cũ có hạn chế gì?|Có thể không còn phản ánh nhu cầu hiện tại|Luôn chính xác mãi|Tự trở thành giả
Yêu cầu nghề thay đổi theo công nghệ, người học cần gì?|Học tập và cập nhật kĩ năng|Chỉ giữ một cách cũ|Không cần nền tảng
Lời hứa chắc có việc, thu nhập cao cần xử lí thế nào?|Kiểm chứng điều kiện và bằng chứng|Tin ngay|Nộp giấy tờ tùy thân ngay
`,'So sánh hai hướng học sau THCS từ nguồn chính thức, lập bảng điều kiện, chi phí dự kiến và kĩ năng cần chuẩn bị.');
add(9,'technology','Quy trình chọn nghề và dự án tự đánh giá',tech9,['4','5'],
'Chọn nghề cần hiểu bản thân, tìm hiểu nghề và môi trường đào tạo, so sánh mức phù hợp rồi lập phương án. Sở thích, năng lực, giá trị, sức khỏe và điều kiện là dữ kiện cần cân nhắc; trắc nghiệm hướng nghiệp chỉ hỗ trợ, không quyết định thay. Dự án phải ghi bằng chứng, điều còn thiếu và kế hoạch rèn luyện.',`
Bước cần có trước khi chốt nghề là gì?|Tìm hiểu bản thân và thông tin nghề|Chọn theo bạn|Chỉ xem thu nhập
Sở thích có đủ để kết luận phù hợp nghề không?|Không, cần thêm năng lực và điều kiện|Luôn đủ|Không bao giờ liên quan
Bằng chứng năng lực có thể là gì?|Sản phẩm, kết quả thực hiện và phản hồi|Chỉ lời tự khen|Chỉ tên trường
Trắc nghiệm hướng nghiệp nên dùng thế nào?|Như một nguồn hỗ trợ cần đối chiếu|Quyết định cứng cả đời|Thay mọi trải nghiệm
Giá trị nghề nghiệp là gì?|Điều coi trọng trong công việc|Chỉ số tiền mua dụng cụ|Chỉ danh tiếng
So sánh hai nghề nên dùng gì?|Tiêu chí chung và nguồn có ngày|Chỉ ấn tượng|Chỉ lời quảng cáo
Chưa đủ thông tin về nghề nên làm gì?|Ghi điểm chưa biết và tìm hiểu thêm|Tự điền dữ liệu|Khẳng định chắc chắn
Kế hoạch rèn luyện cần gì?|Mục tiêu cụ thể, việc làm và thời gian|Chỉ lời hứa|Chỉ bằng cấp mong muốn
Một điểm chưa phù hợp có nghĩa gì?|Cần cân nhắc rèn luyện hoặc phương án khác|Không thể tiến bộ ở mọi việc|Phải bỏ học
Ai nên tham gia trao đổi lựa chọn nghề?|Bản thân, người tin cậy và tư vấn phù hợp|Chỉ bạn thân quyết thay|Chỉ quảng cáo
`,'Lập hồ sơ hai nghề có bằng chứng, bảng tự đánh giá và kế hoạch rèn; ghi rõ quyết định còn có thể cập nhật.');
const electric9='https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-lap-dat-mang-dien-trong-nha.4493373269';
const fruit9='https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-trong-cay-an-qua.4493380423';
const food9='https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-che-bien-thuc-pham.4493368126';
add(9,'technology','Tự chọn điện: thiết bị, đo và thiết kế',electric9,['electric-1','electric-2','electric-3'],
'Mô đun tự chọn. Công tắc đóng cắt; ổ và phích lấy điện; CB có chức năng bảo vệ quá tải, ngắn mạch theo loại. Đồng hồ vạn năng đo nhiều đại lượng, công tơ đo điện năng. Sơ đồ nguyên lí diễn đạt quan hệ điện, sơ đồ lắp đặt chỉ vị trí và đường dây. Học sinh chỉ dùng mô hình học tập đã cách li, dưới giám sát.',`
Công tắc có chức năng chính gì?|Đóng cắt mạch|Đo điện năng|Cấp nước
Ổ cắm và phích cắm dùng để gì?|Lấy điện cho đồ dùng|Đo điện trở|Chỉ báo nhiệt
CB có thể bảo vệ sự cố nào theo thiết kế?|Quá tải hoặc ngắn mạch|Mọi nguy cơ kể cả chạm trực tiếp|Mọi tai nạn cơ khí
Vỏ thiết bị đóng cắt cần tính chất gì?|Cách điện phù hợp|Dẫn điện tốt|Tan trong nước
Thông số A trên thiết bị chỉ gì?|Dòng điện định mức|Khối lượng|Chiều dài
Đồng hồ vạn năng có thể đo gì tùy chế độ?|Điện áp, dòng điện hoặc điện trở|Chỉ điện năng tháng|Chỉ độ ẩm
Công tơ điện đo đại lượng nào?|Điện năng tiêu thụ|Chiều dài dây|Cường độ sáng
Chọn sai thang hoặc cổng đo có nguy cơ gì?|Hỏng dụng cụ và mất an toàn|Luôn tăng chính xác|Không ảnh hưởng gì
Sơ đồ nguyên lí thể hiện gì?|Quan hệ điện giữa các phần tử|Vị trí vật lí đầy đủ luôn luôn|Giá thiết bị
Sơ đồ lắp đặt cần làm rõ gì?|Vị trí và tuyến nối theo thiết kế|Chỉ tên người thiết kế|Chỉ màu nhà
`,'Đọc sơ đồ giấy, phân biệt thiết bị từ ảnh và nhận xét thông số; không đo điện lưới hoặc tự tháo ổ điện.');
add(9,'technology','Tự chọn điện: vật liệu, dự toán, lắp đặt và nghề',electric9,['electric-4','electric-5','electric-6','electric-7'],
'Mô đun tự chọn. Vật liệu và thiết bị phải phù hợp tải và môi trường; dự toán nhân số lượng với đơn giá và tính phần phát sinh có căn cứ. Trình tự học tập gồm chuẩn bị, lắp theo sơ đồ, kiểm tra khi chưa cấp điện và đánh giá. Cấp điện, kiểm tra an toàn thật do người có chuyên môn; nghề điện đòi hỏi đào tạo và kỉ luật.',`
Dây dẫn cần chọn theo gì?|Tải, môi trường và thiết kế|Chỉ màu đẹp|Dây nhỏ nhất luôn tốt
Ống luồn dây giúp gì?|Bảo vệ và tổ chức đường dây|Thay mọi thiết bị bảo vệ|Tự tạo điện
Kìm có tay cầm cách điện có cho phép làm mọi việc khi có điện không?|Không|Có|Chỉ cần tay khô
Bảng dự toán cần gì?|Danh mục, số lượng, đơn giá và thành tiền|Chỉ tổng tiền đoán|Chỉ tên cửa hàng
Mua4 thiết bị giá25 nghìn mỗi chiếc thành bao nhiêu?|100 nghìn|29 nghìn|625 nghìn
Có chi phí phụ, nên làm gì?|Ghi riêng căn cứ và cộng vào tổng|Bỏ để dự toán thấp|Sửa số lượng
Trước cấp điện mô hình cần gì?|Kiểm tra theo quy trình bởi người phụ trách|Cắm thử để tìm lỗi|Chạm tay xem nóng
Mối nối lỏng có thể gây gì?|Phát nóng, tiếp xúc kém và nguy cơ sự cố|Tăng độ bền|Giảm mọi nguy cơ
Đánh giá lắp đặt cần xét gì?|Đúng sơ đồ, chắc, gọn và an toàn|Chỉ đẹp|Chỉ nhanh
Nghề điện dân dụng cần phẩm chất gì?|Cẩn thận, trách nhiệm và tuân thủ an toàn|Làm nhanh bỏ kiểm tra|Không cần học chuyên môn
`,'Lập dự toán mô hình giả định, lắp mô hình không cấp điện hoặc bộ điện áp thấp dưới giám sát và dùng phiếu kiểm tra.');
add(9,'technology','Tự chọn cây ăn quả: đặc điểm, nhân giống và cây có múi',fruit9,['fruit-1','fruit-2','fruit-3'],
'Mô đun tự chọn. Cây ăn quả cung cấp thực phẩm và sinh kế; chọn giống theo đất, khí hậu và mục đích. Giâm, chiết, ghép là nhân giống vô tính, giữ nhiều đặc điểm cây mẹ. Cây có múi gồm cam, bưởi, chanh; trồng chăm sóc cần giống sạch bệnh, thoát nước, dinh dưỡng và theo dõi sâu bệnh theo hướng dẫn địa phương.',`
Cây ăn quả có vai trò gì?|Cung cấp quả, giá trị kinh tế và môi trường|Chỉ làm vật trang trí|Không cần đất nước
Chọn loài trồng cần dựa vào gì?|Điều kiện sinh thái và nhu cầu|Chỉ giá bán cao nhất|Chỉ chiều cao cây
Nhân giống vô tính gồm cách nào?|Giâm, chiết và ghép|Chỉ gieo hạt|Chỉ thụ phấn
Chiết cành tạo rễ ở đâu trước khi tách?|Trên cành còn gắn cây mẹ|Chỉ trong hạt|Trên quả
Ghép kết hợp những phần nào?|Bộ phận ghép với gốc ghép phù hợp|Hai loại đất|Hai quả chín
Cây mẹ làm giống cần gì?|Khỏe, đúng giống và đặc tính mong muốn|Bệnh rõ|Chọn ngẫu nhiên
Nhóm cây nào là cây có múi?|Cam, bưởi, chanh|Chuối, xoài, nhãn|Lúa, ngô, khoai
Úng nước kéo dài gây nguy cơ gì?|Tổn thương rễ và bệnh|Luôn giúp cây tốt|Không tác động cây
Theo dõi vườn thường xuyên giúp gì?|Phát hiện thiếu nước, sâu bệnh và điều chỉnh|Không cần chăm sóc|Thay mọi kiến thức
Học sinh có nên tự phun thuốc cho cây có múi không?|Không, cần người có chuyên môn và quy trình|Có, càng đậm càng tốt|Chỉ khi quả gần chín
`,'Vẽ sơ đồ ba cách nhân giống và lập kế hoạch chăm cây có múi giả định; thao tác dao ghép và hóa chất cần giám sát chuyên môn.');
add(9,'technology','Tự chọn cây ăn quả: nhãn, xoài, sầu riêng, chuối và dự án',fruit9,['fruit-4','fruit-5','fruit-6','fruit-7','fruit-8'],
'Mô đun tự chọn. Mỗi cây ăn quả có yêu cầu riêng: nhãn, xoài và sầu riêng là cây gỗ; chuối có thân giả và sinh trưởng theo bụi. Chăm sóc theo giai đoạn gồm nước, phân, tỉa và phòng sâu bệnh, không dùng một công thức cho mọi loài. Dự án trồng cây phải có khảo sát, giống, vật tư, lịch chăm, chi phí và theo dõi.',`
Nhãn là loại cây nào?|Cây ăn quả thân gỗ|Cây thân cỏ một vụ|Cây chỉ sống dưới nước
Xoài cần được chọn giống dựa vào gì?|Điều kiện trồng và chất lượng mong muốn|Chỉ tên đẹp|Mọi giống đều như nhau
Sầu riêng cần chú ý nguy cơ nào khi đất ngập lâu?|Tổn thương rễ, bệnh và suy cây|Cây luôn lớn nhanh hơn|Không có nguy cơ
Thân nhìn thấy của chuối chủ yếu là gì?|Thân giả do bẹ lá tạo thành|Thân gỗ đặc|Rễ nổi
Chuối thường được nhân giống bằng gì?|Chồi hoặc cây giống nuôi cấy phù hợp|Hạt cho mọi giống thương phẩm|Cành ghép trên xoài
Tỉa cành cây ăn quả nhằm gì?|Tạo tán phù hợp, loại cành không cần|Cắt hết lá mọi lúc|Thay tưới nước
Chăm nhãn, xoài, sầu riêng có nên dùng một lượng phân cố định không?|Không, tùy loài, tuổi cây, đất và hướng dẫn|Có trong mọi vườn|Không loài nào cần dinh dưỡng
Thu hoạch cần chọn gì?|Độ chín và cách hạn chế dập phù hợp loài|Chỉ ngày bất kì|Quả non nhất luôn tốt
Dự án trồng cây cần ghi dữ liệu nào?|Tỉ lệ sống, sinh trưởng, chăm sóc và chi phí|Chỉ ảnh ngày đầu|Chỉ lợi nhuận hứa
Đánh giá dự án cần so sánh gì?|Kết quả với mục tiêu và điều kiện thực tế|Chỉ nhóm khác|Chỉ giá quả trên mạng
`,'Lập bảng so sánh năm nhóm cây đã học và dự án trồng một cây có lịch, chi phí, tiêu chí; không tự dùng thuốc hoặc dụng cụ sắc.');
add(9,'technology','Tự chọn thực phẩm: dinh dưỡng, lựa chọn và nghề',food9,['food-1','food-2','food-3'],
'Mô đun tự chọn. Protein tham gia tạo và sửa mô; lipid cung cấp năng lượng và hỗ trợ hấp thu vitamin tan trong dầu; carbohydrate là nguồn năng lượng quan trọng. Vitamin, khoáng, chất xơ và nước có vai trò khác nhau. Chọn thực phẩm cần nguồn gốc, tình trạng, hạn dùng và bảo quản; nghề chế biến đòi hỏi vệ sinh, chính xác và trách nhiệm.',`
Protein có vai trò quan trọng nào?|Xây dựng và sửa chữa mô|Chỉ tạo mùi|Thay hoàn toàn nước
Chất nào cung cấp năng lượng trên mỗi gam cao hơn hai chất còn lại?|Lipid|Protein|Carbohydrate
Tinh bột thuộc nhóm nào?|Carbohydrate|Chất khoáng|Vitamin
Chất xơ hỗ trợ chủ yếu gì?|Hoạt động tiêu hóa|Thay mọi dưỡng chất|Tự tiêu diệt mọi vi sinh vật
Vitamin tan trong chất béo gồm nhóm nào?|A, D, E, K|Chỉ C|Chỉ B1
Chọn thực phẩm đóng gói cần xem gì?|Nhãn, hạn dùng, tình trạng và nguồn|Chỉ màu túi|Chỉ khuyến mãi
Thực phẩm hư hỏng cần làm gì?|Không dùng|Nấu lại luôn bảo đảm an toàn|Trộn gia vị che mùi
Bảo quản lạnh có bảo đảm giữ mãi không?|Không, vẫn cần thời hạn và điều kiện|Có|Chỉ cần đóng túi
Người chế biến thực phẩm cần phẩm chất gì?|Cẩn thận, vệ sinh và trách nhiệm|Làm ẩu để nhanh|Giấu nguyên liệu
Bữa ăn đa dạng có ích vì gì?|Các thực phẩm bổ sung thành phần dinh dưỡng|Một món luôn đủ mọi nhu cầu|Không cần xét lượng
`,'Lập bảng nguồn thực phẩm, nhóm dưỡng chất, cách bảo quản và nhiệm vụ nghề chế biến; dùng dữ liệu giả định.');
add(9,'technology','Tự chọn thực phẩm: an toàn, dự toán và chế biến',food9,['food-4','food-5','food-6','food-7'],
'Mô đun tự chọn. An toàn lao động bảo vệ khỏi dao, nhiệt và điện; an toàn thực phẩm kiểm soát nguyên liệu, tay, dụng cụ, nhiễm chéo và bảo quản. Dự toán dùng lượng nguyên liệu và đơn giá. Chế biến có nhiệt gồm luộc, hấp, nướng; không dùng nhiệt gồm trộn, muối chua nhưng vẫn phải kiểm soát vệ sinh, quy trình và nguy cơ.',`
Dao trong bếp cần dùng thế nào?|Theo hướng dẫn, trên mặt ổn định và giữ khoảng cách|Vừa chạy vừa cầm|Chĩa về bạn
Tách dụng cụ sống/chín nhằm gì?|Giảm nhiễm chéo|Chỉ dễ trang trí|Tăng thời gian chờ
Dị ứng thực phẩm cần được xử lí trước bữa ăn thế nào?|Xác nhận và tránh thành phần gây dị ứng phù hợp|Giấu để mọi người ăn giống nhau|Nếm thử ít bất kể nguy cơ
0,5kg nguyên liệu giá80 nghìn/kg có giá gì?|40 nghìn|80 nghìn|160 nghìn
Tổng dự toán cần gồm gì?|Nguyên liệu và chi phí liên quan có căn cứ|Chỉ món đắt nhất|Chỉ phần gia vị
Hấp làm chín chủ yếu nhờ gì?|Hơi nước nóng|Dầu ngập|Không dùng nhiệt
Nướng dùng nguồn nhiệt thế nào?|Làm chín bằng nhiệt phù hợp, kiểm soát cháy|Chỉ ngâm nước lạnh|Luôn cần dầu ngập
Trộn hỗn hợp không dùng nhiệt có bỏ qua vệ sinh không?|Không|Có|Chỉ cần món nhìn đẹp
Muối chua cần chú ý gì?|Nguyên liệu, dụng cụ và quy trình an toàn|Ăn mọi mẻ có mùi lạ|Tỉ lệ tùy tiện không theo hướng dẫn
Sau chế biến, đánh giá sản phẩm cần gì?|Độ chín, vệ sinh, cảm quan và quy trình|Chỉ đẹp ảnh|Chỉ số lượt thích
`,'Lập thực đơn và chi phí giả định, chọn một món theo quy trình giáo viên cung cấp; dao, bếp và xử lí thực phẩm cần giám sát.');

// Granular Informatics lessons. The earlier grouped modules remain reviews.
add(6,'informatics','Tin6 Bài1: Thông tin và dữ liệu',computer6,['1'],
'Thông tin là điều giúp nhận biết thế giới; dữ liệu ghi lại điều đó bằng kí hiệu, số, chữ, hình hoặc âm. Vật mang tin là phương tiện lưu hoặc truyền. Cùng dữ liệu có thể giúp rút thông tin khác nhau tùy câu hỏi và bối cảnh.',`
Dãy số 20, 22, 25 ghi nhiệt độ là gì?|Dữ liệu|Máy thu|Vật liệu
Kết luận “buổi trưa nóng hơn” từ bảng nhiệt độ là gì?|Thông tin rút từ dữ liệu|Thiết bị vào|Tệp chương trình
Tờ giấy in lịch là gì?|Vật mang tin|Chỉ thông tin không có vật mang|Bộ xử lí
Tiếng chuông báo giờ có thể cung cấp gì?|Thông tin bằng âm thanh|Chỉ dữ liệu số trong giấy|Không thể mang nghĩa
Một bức ảnh có thể ghi dữ liệu dạng nào?|Hình ảnh|Chỉ văn bản|Chỉ phép tính
Cùng bảng điểm, câu hỏi khác nhau có thể rút gì?|Thông tin khác nhau|Không thể suy ra gì|Mọi người bắt buộc cùng kết luận
Biển “đường đang sửa” giúp người đi đường làm gì?|Chọn cách di chuyển phù hợp|Biết mọi thông tin giao thông|Tự sửa đường
Dữ liệu thiếu thời gian đo gây khó gì?|Khó hiểu đúng bối cảnh|Luôn chính xác hơn|Không cần kiểm tra
Một thông điệp khó đọc có thể do gì?|Cách biểu diễn chưa phù hợp người nhận|Không bao giờ có dữ liệu|Chỉ người nhận sai
Để báo nhiệt độ rõ, cần ghi thêm gì?|Đơn vị và thời điểm|Màu áo người ghi|Mật khẩu máy
`,'Chọn ba vật mang tin quen thuộc, chỉ rõ dữ liệu và một điều có thể rút ra; không ghi dữ liệu riêng người khác.');
add(6,'informatics','Tin6 Bài2: Xử lí thông tin',computer6,['2'],
'Chu trình xử lí gồm thu nhận, xử lí, lưu trữ và truyền thông tin. Con người và máy có thể phối hợp: con người xác định mục tiêu, máy thực hiện thao tác theo chương trình. Kết quả cần được đối chiếu với dữ liệu đầu vào.',`
Nhìn tín hiệu đèn giao thông thuộc hoạt động gì?|Thu nhận|Chỉ lưu trữ|Chỉ truyền
Quyết định dừng khi đèn đỏ là hoạt động gì?|Xử lí|Chỉ in|Chỉ sao lưu
Ghi lời nhắc vào vở là hoạt động gì?|Lưu trữ|Chỉ tính toán|Chỉ phát tin
Nói lịch họp cho bạn là hoạt động gì?|Truyền|Chỉ thu nhận|Chỉ xóa
Cảm biến thu nhiệt độ làm bước nào?|Thu nhận dữ liệu|Chỉ xuất báo cáo|Chỉ lưu giấy
Máy xếp danh sách theo tên làm bước nào?|Xử lí dữ liệu|Chỉ hiển thị|Không thay đổi thứ tự
Dữ liệu nhập sai, máy có chắc cho kết quả đúng không?|Không|Luôn đúng|Không phụ thuộc đầu vào
Máy thực hiện theo gì khi giải bài toán?|Chương trình và dữ liệu|Chỉ cảm xúc|Chỉ màu vỏ
Ai cần xác định vấn đề muốn giải quyết?|Người sử dụng hoặc người thiết kế|Chỉ máy in|Chỉ loa
Đo hai lần cho kết quả khác, nên làm gì?|Kiểm tra điều kiện và dữ liệu|Xóa số không thích|Chọn số lớn nhất luôn
`,'Mô tả bốn bước khi cân đồ vật, ghi kết quả và thông báo cho nhóm; kiểm tra đơn vị.');
add(6,'informatics','Tin6 Bài3: Thông tin trong máy tính',computer6,['3'],
'Máy tính mã hóa dữ liệu thành các dãy bit có hai trạng thái 0/1. Byte gồm 8 bit. Dung lượng dùng để biểu diễn lượng dữ liệu; cần phân biệt bit với byte và đơn vị dung lượng với tốc độ hay độ dài.',`
Dãy nhị phân chỉ dùng những kí hiệu nào?|0 và 1|1 đến 9|Mọi chữ cái
Một bit biểu diễn bao nhiêu trạng thái cơ bản?|2|8|10
Một byte có bao nhiêu bit?|8|2|100
Hai byte có bao nhiêu bit?|16|10|4
Đơn vị nào đo dung lượng dữ liệu?|MB|Mét|Lít
Tệp 1 MB và tệp 3 MB, tệp nào lớn hơn?|3 MB|1 MB|Bằng nhau
Ảnh, chữ và âm trong máy được biểu diễn cuối cùng bằng gì?|Dãy bit|Chỉ mực in|Chỉ hình trên màn hình
Mã hóa giúp máy làm gì?|Lưu và xử lí dữ liệu theo quy ước|Tự hiểu mọi ý nghĩa|Không cần chương trình
Lưu cùng ảnh chất lượng cao hơn thường cần gì?|Dung lượng nhiều hơn|Chắc chắn ít hơn|Không bao giờ đổi
Dung lượng ổ đĩa có trực tiếp cho biết tốc độ mạng không?|Không|Có|Chỉ khi ảnh màu
`,'Dùng thẻ 0/1 tạo mã cho bốn biểu tượng, giải thích quy ước và thử giải mã cho bạn.');
add(6,'informatics','Tin6 Bài4: Mạng máy tính',computer6,['4'],
'Mạng kết nối thiết bị để trao đổi dữ liệu và chia sẻ tài nguyên. Thành phần gồm thiết bị đầu cuối, thiết bị kết nối và môi trường truyền. Kết nối có dây dùng cáp; không dây dùng sóng và cần cấu hình phù hợp.',`
Hai máy dùng chung máy in qua kết nối là ví dụ gì?|Chia sẻ tài nguyên mạng|Chỉ lưu giấy|Chỉ phần mềm vẽ
Máy tính người dùng trong mạng là gì?|Thiết bị đầu cuối|Dây cáp|Sóng radio
Switch có vai trò gì?|Kết nối các thiết bị mạng|In bài|Quét ảnh
Cáp mạng thuộc thành phần nào?|Môi trường truyền|Phần mềm ứng dụng|Tệp dữ liệu
Wi-Fi dùng môi trường truyền chủ yếu gì?|Sóng vô tuyến|Ống nước|Giấy
Kết nối không dây có lợi gì?|Thuận tiện di chuyển trong vùng phủ|Không cần thiết bị nào|Không bao giờ bị gián đoạn
Tín hiệu yếu có thể do gì?|Khoảng cách hoặc vật cản|Tên tệp dài|Màu chuột
Mạng có dây có cần thiết bị kết nối phù hợp không?|Có|Không|Chỉ cần hai màn hình
Dùng tài nguyên chung cần tuân thủ gì?|Quyền truy cập và quy định sử dụng|Tự xóa tệp bạn|Dùng mật khẩu người khác
Máy không vào được mạng nên kiểm tra bước đầu gì?|Kết nối theo hướng dẫn và báo phụ trách|Tháo máy tùy ý|Xóa mọi phần mềm
`,'Vẽ sơ đồ mạng lớp giả định có ba máy và máy in, phân biệt thiết bị đầu cuối với kết nối.');
add(6,'informatics','Tin6 Bài5: Internet',computer6,['5'],
'Internet là mạng toàn cầu kết nối nhiều mạng độc lập. Người dùng truy cập qua thiết bị và dịch vụ kết nối phù hợp. Internet hỗ trợ trao đổi, học, giải trí nhưng không bảo đảm mọi nội dung đúng hoặc mọi người đều an toàn.',`
Internet kết nối những gì?|Nhiều mạng trên toàn cầu|Chỉ một máy in|Chỉ một phòng học
Dịch vụ nào có thể dùng Internet?|Thư điện tử|Chỉ viết trên giấy|Chỉ tính nhẩm
Muốn truy cập Internet, thiết bị cần gì?|Kết nối và dịch vụ phù hợp|Chỉ màn hình lớn|Chỉ máy đắt
Internet có thuộc riêng một trang web không?|Không|Có|Chỉ trang tìm kiếm
Học trực tuyến có lợi gì?|Tiếp cận tài liệu và trao đổi từ xa|Không cần tự học|Mọi tài liệu đều đúng
Thông tin trên Internet cần gì trước khi tin?|Đánh giá nguồn và bối cảnh|Chỉ nhiều lượt xem|Chỉ tiêu đề hấp dẫn
Mất Internet có nghĩa máy không làm được việc nào?|Trao đổi trực tuyến cần mạng|Mọi tính toán ngoại tuyến|Mọi soạn văn bản đã cài
Sử dụng Internet lâu ảnh hưởng việc khác nên làm gì?|Điều chỉnh thời gian và ưu tiên|Tiếp tục không nghỉ|Bỏ ngủ
Internet cho phép gửi thông tin nhanh nên cần gì?|Kiểm tra nội dung trước khi chia sẻ|Gửi trước rồi tính|Đăng mọi dữ liệu riêng
Mạng trường truy cập được nhưng Internet lỗi có thể thế nào?|Kết nối nội bộ vẫn hoạt động|Mọi thiết bị chắc hỏng|Không còn dữ liệu trong máy
`,'Lập bảng ba lợi ích và ba việc cần kiểm tra khi học bằng Internet, thử một nhiệm vụ ngoại tuyến.');
add(6,'informatics','Tin6 Bài6: Mạng thông tin toàn cầu',computer6,['6'],
'Web tổ chức thông tin thành trang liên kết bằng siêu liên kết. Website thường gồm nhiều trang liên quan và có địa chỉ. Trình duyệt truy cập trang; siêu văn bản có thể kết hợp chữ, ảnh và liên kết, khác tài liệu chỉ đọc theo một đường cố định.',`
Một website thường gồm gì?|Các trang web liên quan|Chỉ một ổ cứng|Chỉ một địa chỉ email
Siêu liên kết giúp gì?|Chuyển tới tài nguyên liên quan|Tăng độ sáng màn hình|Xóa lịch sử
Trang chủ có vai trò thường gặp nào?|Điểm giới thiệu và điều hướng website|Luôn chứa mọi tệp trên Internet|Chỉ lưu mật khẩu
Trình duyệt dùng để gì?|Truy cập và xem nội dung web|Chỉ chỉnh video|Chỉ quét virus
Thanh địa chỉ dùng nhập gì?|Địa chỉ tài nguyên web|Chỉ nội dung bài luận|Mật khẩu mọi tài khoản
Nút quay lại thường làm gì?|Trở về trang đã xem trước|Xóa website|Tắt mạng
Mở nhiều tab giúp gì?|Theo dõi nhiều trang thuận tiện|Tự xác minh thông tin|Không cần đọc nguồn
Trang yêu cầu tải tệp lạ nên làm gì?|Xác minh nguồn và hỏi người phụ trách|Tải mọi tệp|Tắt bảo vệ máy
Web và Internet có quan hệ thế nào?|Web là một dịch vụ sử dụng Internet|Web là toàn bộ Internet|Không liên quan
Đường dẫn trong trang có chắc đáng tin không?|Không, cần kiểm tra đích và bối cảnh|Luôn đáng tin|Chỉ cần màu xanh
`,'Vẽ sơ đồ ba trang giả định và liên kết giữa chúng; viết địa chỉ minh họa không truy cập người lạ.');
add(6,'informatics','Tin6 Bài7: Tìm kiếm thông tin trên Internet',computer6,['7'],
'Máy tìm kiếm lập chỉ mục và trả kết quả theo truy vấn. Từ khóa ngắn nhưng cụ thể giúp đúng mục tiêu; đọc tên, địa chỉ, mô tả rồi kiểm tra trang nguồn. Kết quả đứng đầu hoặc quảng cáo không tự là nguồn đáng tin nhất.',`
Từ khóa phù hợp tìm giờ mở thư viện trường là gì?|Tên trường và giờ mở thư viện|Chỉ chữ “giờ”|Mật khẩu thư viện
Kết quả tìm kiếm thường có gì?|Tiêu đề, địa chỉ và mô tả|Chỉ mật khẩu|Chỉ tệp đính kèm
Kết quả đầu tiên có chắc đúng nhất không?|Không|Có|Chỉ khi in đậm
Tìm quá nhiều kết quả không liên quan nên làm gì?|Thêm từ khóa cụ thể|Lặp truy vấn y nguyên mãi|Chọn ngẫu nhiên
Tìm quá hẹp không có kết quả nên làm gì?|Bỏ từ không thiết yếu hoặc dùng từ đồng nghĩa|Thêm mọi từ dài|Từ bỏ mọi nguồn
Dấu ngoặc kép trong nhiều máy tìm kiếm giúp gì?|Tìm cụm từ chính xác|Luôn dịch sang Anh|Xóa mọi quảng cáo
Thông tin năm cũ cần kiểm tra gì?|Còn phù hợp thời điểm cần dùng không|Chỉ tên tác giả|Chỉ số ảnh
Quảng cáo trong kết quả khác gì?|Có mục đích quảng bá cần phân biệt|Luôn là chứng cứ tốt nhất|Không có người trả tiền
Lưu nguồn tìm được nên ghi gì?|Tên, địa chỉ, ngày và nội dung dùng|Chỉ ảnh chụp không địa chỉ|Chỉ lượt thích
Trước dùng ảnh tìm thấy cần gì?|Kiểm tra quyền sử dụng|Xóa chữ tác giả|Tự nhận mình chụp
`,'Tạo ba truy vấn tìm cùng đề tài, so sánh kết quả và chọn nguồn dựa tiêu chí cụ thể.');
add(6,'informatics','Tin6 Bài8: Thư điện tử',computer6,['8'],
'Email gửi thông điệp qua địa chỉ gồm tên hộp thư và tên miền, ngăn bởi @. Thư rõ tiêu đề, lời chào, nội dung và chữ kí giúp người nhận xử lí. Cần kiểm tra địa chỉ và tệp, nhận diện liên kết hoặc yêu cầu bất thường; thư nháp chưa phải thư đã gửi.',`
Địa chỉ email gồm hai phần ngăn bởi kí hiệu nào?|@|&|%
Tiêu đề thư nên thế nào?|Ngắn, rõ mục đích|Để trống mọi thư|Chỉ nhiều dấu than
Ô To chứa gì?|Địa chỉ người nhận|Mọi nội dung thư|Chỉ tên tệp
Tệp đính kèm dùng để gì?|Gửi thêm tài liệu|Tự xác minh danh tính|Thay địa chỉ
Thư nháp có nghĩa gì?|Đã lưu để sửa, chưa gửi|Chắc chắn người nhận đã đọc|Thư tự xóa
Trước bấm gửi cần kiểm tra gì?|Người nhận, nội dung và tệp|Chỉ màu chữ|Chỉ giờ máy
Email yêu cầu cung cấp mật khẩu là dấu hiệu gì?|Nguy cơ lừa đảo|Bắt buộc hợp lệ|Quy tắc của mọi trường
Trả lời thư khác chuyển tiếp ở đâu?|Gửi phản hồi thay vì gửi lại cho người khác|Hai thao tác luôn giống|Trả lời luôn công khai
Nhận tệp từ người lạ nên làm gì?|Không mở tùy tiện, xác minh và báo phụ trách|Mở ngay|Chuyển cả lớp
Thư hỏi bài lịch sự cần gì?|Câu hỏi cụ thể và lời chào phù hợp|Ra lệnh|Đính kèm dữ liệu riêng bạn
`,'Viết thư nháp hỏi bài với địa chỉ giả định; giáo viên kiểm tra người nhận và nội dung, không gửi thật.');
add(6,'informatics','Tin6 Bài9: An toàn thông tin trên Internet',computer6,['9'],
'Bảo vệ thông tin gồm giữ bí mật xác thực, hạn chế dữ liệu cá nhân và cảnh giác lừa đảo. Mật khẩu dài, khó đoán và khác nhau giúp giảm rủi ro; xác thực thêm một yếu tố tăng bảo vệ. Khi bị quấy rối cần chặn, báo cáo và tìm người tin cậy, không tự đối đầu.',`
Mật khẩu nào nên tránh?|Ngày sinh và tên dễ đoán|Chuỗi dài khó đoán|Mật khẩu riêng từng tài khoản
Có nên gửi mã xác thực cho người nhờ hỗ trợ không?|Không|Có nếu họ thúc giục|Có nếu ảnh đại diện đẹp
Đăng vị trí nhà và lịch vắng có rủi ro gì?|Lộ thông tin an toàn cá nhân|Chỉ tăng bạn bè|Không có rủi ro
Liên kết giống tên trường nhưng sai vài kí tự nên làm gì?|Xác minh địa chỉ qua kênh tin cậy|Đăng nhập ngay|Gửi mật khẩu thử
Thông báo trúng thưởng yêu cầu chuyển tiền nên làm gì?|Không vội làm, báo người tin cậy|Trả tiền ngay|Gửi ảnh giấy tờ
Bị xúc phạm trên mạng cần lưu bằng chứng thế nào?|Phù hợp và chỉ gửi người xử lí|Phát tán rộng|Sửa ảnh cho nặng hơn
Chặn người quấy rối có tác dụng gì?|Hạn chế liên hệ theo tính năng nền tảng|Xóa mọi bản sao dữ liệu|Tự xử phạt họ
Máy công cộng sau dùng cần gì?|Đăng xuất và không lưu mật khẩu|Để tài khoản mở|Gửi mật khẩu cho bạn
Xác thực hai bước giúp gì?|Thêm lớp kiểm tra đăng nhập|Bảo đảm không có rủi ro nào|Thay mọi mật khẩu
Khi lỡ chia sẻ bí mật tài khoản nên làm gì?|Báo người phụ trách và đổi bảo vệ phù hợp|Giấu mãi|Đăng thêm thông tin
`,'Phân tích bốn thông điệp giả định, đánh dấu rủi ro và đường báo tin; không thử liên kết lạ.');
add(6,'informatics','Tin6 Bài10: Sơ đồ tư duy',computer6,['10'],
'Sơ đồ tư duy đặt chủ đề trung tâm, tỏa nhánh chính và nhánh phụ thể hiện quan hệ ý. Từ khóa ngắn, hình và màu phục vụ ghi nhớ, không thay nội dung. Phần mềm cho thêm, di chuyển và thu gọn nhánh; cần kiểm tra quan hệ trước khi trang trí.',`
Chủ đề trung tâm có vai trò gì?|Định hướng toàn sơ đồ|Chỉ trang trí|Chứa mọi câu chi tiết
Nhánh chính thường biểu diễn gì?|Ý lớn của chủ đề|Một mật khẩu|Mọi từ trong sách
Nhánh phụ nên liên hệ với gì?|Ý của nhánh chứa nó|Bất kì màu nào|Chỉ người vẽ
Nhãn nhánh nên viết thế nào?|Từ khóa hoặc cụm ngắn rõ nghĩa|Một đoạn dài không tách|Kí hiệu chỉ mình hiểu
Màu sắc trong sơ đồ nên làm gì?|Phân biệt và làm rõ nhóm ý|Thay mọi quan hệ|Chứng minh ý đúng
Hai nhánh trùng nội dung nên làm gì?|Gộp hoặc phân biệt phạm vi|Tô màu để giữ trùng|Xóa chủ đề trung tâm
Sơ đồ kế hoạch lớp cần nhánh nào?|Nhiệm vụ, thời gian và người thực hiện|Chỉ món ăn|Chỉ tên máy
Thu gọn nhánh giúp gì?|Tập trung vào mức ý đang xem|Xóa dữ liệu vĩnh viễn|Đổi nội dung thành ảnh
Thêm hình cần chọn thế nào?|Liên quan và được phép sử dụng|Càng nhiều càng tốt|Ảnh riêng bạn chưa xin phép
Tự kiểm sơ đồ nên hỏi gì?|Các ý có đủ, đúng nhóm và liên hệ rõ không|Màu có nhiều nhất không|Giá phần mềm bao nhiêu
`,'Tạo sơ đồ kế hoạch đọc sách gồm ba nhánh chính và hai mức ý, giải thích cách nhóm.');
add(6,'informatics','Tin6 Bài11: Định dạng văn bản',computer6,['11'],
'Định dạng thay cách hiển thị mà không nhất thiết đổi nội dung. Kí tự có phông, cỡ, kiểu; đoạn có căn lề, giãn dòng, khoảng cách. Chọn đúng vùng tác động, dùng tiêu đề và khoảng cách nhất quán thay chèn nhiều dấu cách hoặc Enter.',`
Muốn in đậm một từ cần làm gì?|Chọn từ rồi dùng kiểu đậm|Xóa từ|Đổi tên tệp
Cỡ chữ tác động gì?|Kích thước hiển thị kí tự|Chỉ dung lượng ổ đĩa|Nội dung nghĩa luôn đổi
Căn đều hai bên thuộc định dạng nào?|Đoạn|Chỉ ảnh|Chỉ bảng
Giãn dòng điều chỉnh gì?|Khoảng cách giữa các dòng|Tên phông|Số cột máy
Muốn tiêu đề giữa trang nên dùng gì?|Căn giữa đoạn|Nhiều dấu cách đoán|Nhiều dấu chấm
Đổi phông cho toàn tài liệu cần chọn gì?|Toàn vùng văn bản cần định dạng|Chỉ tên tệp|Chỉ một chữ bất kì
Khoảng cách trước đoạn giúp gì?|Tách phần rõ mà không thêm dòng trống tùy tiện|Xóa ý|Tạo thêm trang bắt buộc
Trộn quá nhiều phông có thể gây gì?|Khó đọc, thiếu nhất quán|Luôn chuyên nghiệp hơn|Tự sửa lỗi chữ
Định dạng có tự sửa mọi lỗi chính tả không?|Không|Có|Chỉ khi chữ to
Trước in cần xem gì?|Bố cục và ngắt trang|Chỉ biểu tượng in|Chỉ thời gian máy
`,'Định dạng thông báo tự viết có tiêu đề, hai đoạn và danh sách; kiểm tra bằng xem trước khi in.');
add(6,'informatics','Tin6 Bài12: Trình bày thông tin ở dạng bảng',computer6,['12'],
'Bảng tổ chức dữ liệu bằng hàng, cột và ô. Tiêu đề giúp hiểu ý nghĩa cột; mỗi hàng nên ghi một đối tượng nhất quán. Thêm, xóa, gộp hoặc tách ô phải giữ quan hệ dữ liệu; bảng trong văn bản không tự trở thành bảng tính có công thức.',`
Giao của hàng và cột là gì?|Ô|Trang|Thư mục
Mỗi cột trong bảng lịch trực nên ghi gì?|Một loại thông tin nhất quán|Mọi nội dung ngẫu nhiên|Chỉ ảnh
Hàng tiêu đề giúp gì?|Giải thích nội dung cột|Thay dữ liệu|Tự tính tổng
Bảng 3 hàng 4 cột có bao nhiêu ô trước khi gộp?|12|7|16
Thêm một bạn vào bảng danh sách nên làm gì?|Thêm hàng phù hợp|Thêm khoảng trắng trong một ô|Đổi mọi tên
Xóa cột cần kiểm tra gì?|Dữ liệu sẽ mất và tác động tới bảng|Chỉ màu viền|Chỉ tên phần mềm
Gộp ô thường dùng hợp lí khi nào?|Tạo tiêu đề chung cho nhóm cột|Muốn giữ từng dữ liệu riêng để tính|Để che dữ liệu sai
Chiều rộng cột quá nhỏ cần làm gì?|Điều chỉnh hoặc xuống dòng hợp lí|Giảm chữ đến không đọc được|Xóa tiêu đề
Dùng bảng thay nhiều dấu cách có lợi gì?|Các cột giữ thẳng và dễ chỉnh|Tự xác minh thông tin|Không cần nội dung
Bảng trong trình soạn thảo có luôn tính tổng tự động không?|Không, phụ thuộc công cụ|Luôn giống bảng tính|Mọi ô đều công thức
`,'Tạo bảng mượn sách dùng tên giả, thêm một hàng và chỉnh cột; giải thích trường nào được ghi mỗi hàng.');
add(6,'informatics','Tin6 Bài13: Tìm kiếm và thay thế trong văn bản',computer6,['13'],
'Tìm kiếm định vị chuỗi kí tự; thay thế đổi chuỗi theo phạm vi và tùy chọn. Nên thử từng trường hợp, kiểm tra phân biệt chữ hoa và từ đầy đủ khi có. Replace All nhanh nhưng có thể thay cả chỗ không mong muốn, cần giữ bản và hoàn tác khi sai.',`
Find dùng làm gì trong tài liệu?|Định vị chuỗi kí tự|Tìm mọi tệp mạng|Tự viết đoạn kết
Replace cần ít nhất thông tin nào?|Chuỗi tìm và chuỗi thay|Chỉ màu chữ|Chỉ cỡ trang
Thay “An” trong cả “An” và “Anh” có nguy cơ gì?|Thay cả phần trong từ khác|Chỉ thay tên đầy đủ chắc chắn|Không thay gì
Tùy chọn từ đầy đủ giúp gì?|Giới hạn khớp cả từ|Tự kiểm nghĩa|Chỉ đổi cỡ chữ
Phân biệt hoa thường ảnh hưởng gì?|Khớp chữ theo kiểu viết|Màu nền|Số trang vật lí
Muốn xem trước mỗi thay đổi nên dùng gì?|Thay từng trường hợp và kiểm tra|Replace All ngay|Xóa cả đoạn
Hoàn tác thường dùng khi nào?|Vừa làm thao tác sai|Muốn in nhiều bản|Muốn lưu ảnh
Thay từ có cùng mặt chữ nhưng khác nghĩa cần gì?|Đọc ngữ cảnh từng chỗ|Thay tất cả không đọc|Chỉ nhìn số lần
Số lần tìm thấy giúp gì?|Biết phạm vi xuất hiện để kiểm tra|Chứng minh từ dùng đúng|Thay mọi diễn đạt
Sau thay hàng loạt cần làm gì?|Đọc lại và kiểm tra bố cục, nghĩa|Đóng ngay không lưu|Xóa bản gốc
`,'Trong đoạn tự viết có ba lần tên và một từ gần giống, thử tìm từ đầy đủ và thay từng chỗ, ghi khác biệt.');
add(6,'informatics','Tin6 Bài14: Hoàn thành sổ lưu niệm',computer6,['14'],
'Dự án sổ lưu niệm kết hợp thu thập dữ liệu có đồng ý, tổ chức thư mục, bố cục trang, đoạn văn, bảng và hình. Nhóm cần phân công, dùng mẫu thống nhất, rà nội dung và quyền riêng tư. Phiên bản cuối cần được kiểm tra màn hình và trang in.',`
Bước đầu dự án nên làm gì?|Xác định mục đích và người đọc|Chèn ảnh ngay|Chọn mọi hiệu ứng
Thu thập lời chúc của bạn cần gì?|Sự đồng ý và nội dung phù hợp|Ép cung cấp chuyện riêng|Ghi địa chỉ nhà
Ảnh dùng trong sổ cần điều kiện gì?|Được phép và phù hợp bối cảnh|Mọi ảnh mạng đều tự do|Xóa tên người chụp
Phân công nhóm nên rõ gì?|Người làm, đầu ra và thời hạn|Chỉ ai nộp cuối|Chỉ tên nhóm
Mẫu trang chung giúp gì?|Nhất quán bố cục|Mọi bài giống ý nhau|Không cần rà lỗi
Bảng có thể tổ chức gì?|Danh mục lời chúc hoặc sự kiện|Mọi ảnh chưa phép|Mật khẩu tài khoản
Tệp ảnh và văn bản nên lưu thế nào?|Thư mục và tên rõ theo phiên bản|Cùng tên đè tùy ý|Chỉ trong thùng rác
Nhận xét bản nháp nên dựa gì?|Nội dung, bố cục và tiêu chí đã thống nhất|Chỉ sở thích cá nhân|Chỉ giá in
Trước xuất bản sổ cần kiểm tra gì?|Lỗi, nguồn và dữ liệu cá nhân|Chỉ số trang|Chỉ màu bìa
Hoàn thành sổ có cần ghi công đóng góp không?|Có, đúng vai trò và nguồn|Không|Chỉ người dùng máy
`,'Tạo hai trang mẫu bằng dữ liệu giả, có bảng và hình tự vẽ; đối chiếu tiêu chí nhóm trước khi chia sẻ.');
add(6,'informatics','Tin6 Bài15: Thuật toán',computer6,['15'],
'Thuật toán là dãy hữu hạn các bước rõ ràng để giải quyết nhiệm vụ từ đầu vào đến đầu ra. Có thể mô tả bằng lời hoặc sơ đồ khối. Một bước mơ hồ, thiếu thứ tự hoặc không dừng khiến người hay máy khó thực hiện đúng.',`
Đầu vào bài cộng hai số là gì?|Hai số cần cộng|Kết quả tổng|Tên bảng
Đầu ra bài tìm số lớn hơn là gì?|Số lớn hơn theo yêu cầu|Mọi tên biến|Màu màn hình
Bước nào rõ ràng nhất?|Cộng hai số vừa nhập|Làm cho đúng|Xử lí một chút
Thuật toán phải có đặc điểm nào?|Các bước hữu hạn và xác định|Bắt buộc rất dài|Luôn ngẫu nhiên
Sơ đồ khối giúp gì?|Biểu diễn trình tự và quan hệ bước|Tự chạy không chương trình|Xóa đầu vào
Hình bình hành thường dùng cho gì?|Nhập hoặc xuất dữ liệu|Điều kiện duy nhất|Chỉ bắt đầu
Hình chữ nhật thường biểu diễn gì?|Xử lí|Luôn dừng|Luôn câu hỏi
Mũi tên trong sơ đồ chỉ gì?|Hướng thực hiện|Công suất|Tên người vẽ
Với đầu vào 6 và 2, bước nhân hai số cho đầu ra gì?|12|8|3
Kiểm tra thuật toán cần thử gì?|Nhiều đầu vào và kết quả mong đợi|Chỉ một tên đẹp|Chỉ độ dài sơ đồ
`,'Mô tả thuật toán tính chu vi hình chữ nhật, xác định đầu vào, đầu ra và thử hai bộ số hợp lệ.');
add(6,'informatics','Tin6 Bài16: Các cấu trúc điều khiển',computer6,['16'],
'Tuần tự thực hiện lần lượt; rẽ nhánh chọn đường theo điều kiện; lặp thực hiện lại một nhóm bước. Điều kiện cần rõ và số lần lặp hoặc điều kiện dừng phù hợp. Kết hợp cấu trúc giúp thuật toán xử lí nhiều tình huống.',`
Làm A rồi B rồi C thuộc cấu trúc nào?|Tuần tự|Rẽ nhánh|Lặp
Nếu có thẻ thì mở cửa thuộc cấu trúc nào?|Rẽ nhánh|Chỉ nhập|Chỉ lưu
Tưới từng chậu trong 10 chậu là ví dụ gì?|Lặp|Chỉ một bước không lặp|Chỉ rẽ nhánh
Điều kiện thường có hai kết quả gì?|Đúng và sai|Xanh và vàng bắt buộc|Chỉ số nguyên
Lặp 3 lần tăng số đếm từ 0 thêm 1 được gì?|3|1|0
Một rẽ nhánh đầy đủ thường có gì?|Việc khi đúng và việc khi sai|Chỉ một tên|Không có điều kiện
Điểm >= 5 báo đạt, điểm 4 cho gì?|Không đạt|Đạt|Không thể so sánh
Điều kiện lặp không bao giờ sai có nguy cơ gì?|Không kết thúc nếu không có cách dừng khác|Luôn dừng ngay|Không ảnh hưởng
Vì sao cần thứ tự bước trong lặp?|Mỗi lượt phải xử lí đúng tiến trình|Mọi thứ tự đều như nhau|Chỉ để đẹp
Thuật toán có thể kết hợp cả ba cấu trúc không?|Có|Không|Chỉ khi không có đầu vào
`,'Vẽ sơ đồ kiểm tra số lượng bài đã làm, lặp đến mốc và dùng rẽ nhánh nhắc phần còn thiếu.');
add(6,'informatics','Tin6 Bài17: Chương trình máy tính',computer6,['17'],
'Chương trình biểu đạt thuật toán bằng lệnh của ngôn ngữ lập trình. Môi trường trực quan dùng các khối lệnh sự kiện, chuyển động, điều khiển và biến. Lệnh phải ghép đúng vị trí; chạy thử, quan sát rồi sửa khi kết quả không như dự kiến.',`
Chương trình chuyển thuật toán thành gì?|Lệnh máy có thể thực hiện qua ngôn ngữ|Chỉ ảnh chụp|Chỉ lời kể mơ hồ
Khối bắt đầu khi bấm cờ thuộc nhóm chức năng nào?|Sự kiện|Chỉ âm thanh|Chỉ số liệu
Khối di chuyển 10 bước làm gì?|Đổi vị trí nhân vật theo hướng|Đổi tên tệp|Xóa sân khấu
Muốn lặp động tác cần khối nào?|Khối lặp phù hợp|Chỉ khối dừng|Chỉ đổi phông
Lệnh phải ghép theo gì?|Thứ tự và cấu trúc thuật toán|Chỉ màu đẹp|Ngẫu nhiên
Nhân vật đi sai hướng nên kiểm tra gì?|Hướng và lệnh di chuyển|Chỉ tên nhân vật|Chỉ âm lượng
Một biến điểm có thể dùng để gì?|Lưu số điểm thay đổi|Chỉ chứa ảnh nền|Không bao giờ đổi
Chạy thử giúp gì?|So kết quả thực với dự kiến|Chứng minh đúng mọi đầu vào|Không cần sửa
Lỗi được phát hiện nên làm gì?|Tìm nguyên nhân, sửa và thử lại|Giấu kết quả|Thêm khối ngẫu nhiên
Lưu dự án giúp gì?|Mở lại để tiếp tục chỉnh|Tự đăng công khai|Tự chấm năng lực
`,'Lập chương trình trực quan vẽ hình vuông bằng lặp, dự đoán đường đi, chạy thử và sửa hướng nếu cần.');

// Bài học Tin học 7: nội dung và bài tập tự biên soạn theo từng bài SGV.
add(7,'informatics','Tin7 Bài1: Thiết bị vào - ra',computer7,['1'],
'Thiết bị vào chuyển dữ liệu cho máy tính; thiết bị ra đưa kết quả tới người dùng. Màn hình cảm ứng thực hiện cả hai vai trò. Khi kết nối cần nhận dạng cổng và đầu cắm, dùng lực vừa đủ, thực hiện hướng dẫn tháo an toàn với thiết bị lưu trữ.',`
Micro chuyển dữ liệu nào vào máy?|Âm thanh|Bản in giấy|Mùi hương
Máy quét chuyển trang giấy thành gì?|Dữ liệu ảnh số|Âm thanh loa|Nguồn điện
Thiết bị nào đưa kết quả ra giấy?|Máy in|Bàn phím|Webcam
Màn hình cảm ứng có vai trò nào?|Vừa vào vừa ra|Chỉ lưu trữ|Chỉ cấp điện
Tai nghe thực hiện chức năng chính nào?|Phát âm thanh|Nhập chữ|Quét ảnh
Webcam là thiết bị vào vì sao?|Thu hình ảnh cho máy xử lí|In ảnh ra giấy|Tự lưu mọi trang web
Cắm đầu nối không khớp nên làm gì?|Kiểm tra đúng cổng và chiều cắm|Ấn mạnh hơn|Bẻ đầu cắm
Thiết bị nào phù hợp nhập bản vẽ tay?|Bảng vẽ điện tử|Loa ngoài|Máy chiếu
Trước rút ổ lưu trữ rời cần làm gì?|Đóng tệp và tháo an toàn|Rút lúc đang ghi|Xóa toàn bộ dữ liệu
Cặp nào gồm một thiết bị vào và một thiết bị ra?|Bàn phím và loa|Chuột và micro|Màn hình và máy in
`,'Phân loại sáu thiết bị sẵn có thành vào, ra hoặc cả hai; giải thích bằng loại dữ liệu đi qua mỗi thiết bị.');
add(7,'informatics','Tin7 Bài2: Phần mềm máy tính',computer7,['2'],
'Hệ điều hành quản lí phần cứng, tệp và việc thực thi chương trình. Phần mềm ứng dụng giúp hoàn thành công việc cụ thể. Phần mở rộng gợi ý loại tệp và ứng dụng mở tệp; cài phần mềm từ nguồn tin cậy, có quyền sử dụng phù hợp.',`
Phần mềm quản lí tài nguyên máy tính gọi là gì?|Hệ điều hành|Tệp ảnh|Bảng tính
Phần mềm soạn thảo thuộc nhóm nào?|Ứng dụng|Thiết bị vào|Bộ xử lí
Trình duyệt dùng chủ yếu để làm gì?|Truy cập nội dung web|Sửa cổng USB|Cấp điện máy
Tệp .png thường chứa loại dữ liệu nào?|Ảnh|Chương trình bảng tính|Âm thanh thuần túy
Tệp .mp3 thường mở bằng ứng dụng nào?|Ứng dụng phát âm thanh|Trình quản lí máy in|Công cụ vẽ sơ đồ
Đổi đuôi .jpg thành .mp3 có chuyển ảnh thành nhạc không?|Không, đổi tên không chuyển định dạng|Có, luôn tự đổi|Chỉ cần khởi động lại
Vì sao ứng dụng cần hệ điều hành?|Dùng dịch vụ và tài nguyên do hệ điều hành quản lí|Để thay thế bàn phím|Để tăng kích thước tệp
Muốn cài ứng dụng nên lấy từ đâu?|Nguồn chính thức tin cậy|Liên kết quảng cáo lạ|Tệp đính kèm không rõ người gửi
Không có ứng dụng phù hợp thì tệp có thể ra sao?|Không mở đúng nội dung|Biến thành phần cứng|Luôn tự xóa
Giấy phép phần mềm cho biết gì?|Điều kiện sử dụng được cho phép|Màu màn hình|Tốc độ gõ phím
`,'Chọn ba loại tệp mẫu, nêu ứng dụng phù hợp và phân biệt ứng dụng đó với hệ điều hành đang dùng.');
add(7,'informatics','Tin7 Bài3: Quản lí dữ liệu trong máy tính',computer7,['3'],
'Tổ chức thư mục theo chủ đề, đặt tên dễ nhận biết và lưu phiên bản giúp tìm lại dữ liệu. Sao chép tạo thêm bản; di chuyển đổi vị trí. Sao lưu trên nơi lưu trữ khác giúp phục hồi khi mất dữ liệu; không đồng nhất với chỉ tạo thư mục khác trên cùng ổ.',`
Đường dẫn dùng để xác định gì?|Vị trí tệp hoặc thư mục|Độ sáng màn hình|Mật khẩu wifi
Sao chép tệp từ A sang B thường để lại gì?|Một bản ở A và một bản ở B|Chỉ bản ở B|Không còn bản nào
Di chuyển tệp từ A sang B thường có kết quả gì?|Tệp chuyển khỏi A sang B|Luôn tạo hai bản|Tự đổi thành ảnh
Tên nào dễ nhận biết phiên bản hơn?|BaoCaoNhom_v2|MoiMoiMoi|abc
Muốn chọn nhiều tệp liền nhau thường dùng phím gì kèm chọn?|Shift|Caps Lock|Esc
Thư mục con có tác dụng gì?|Nhóm dữ liệu bên trong thư mục cha|Tăng RAM tự động|Chặn mọi virus
Xóa nhầm tệp còn trong thùng rác nên làm gì?|Khôi phục tệp|Định dạng ổ|Cài lại mọi ứng dụng
Sao lưu nào giảm rủi ro hỏng cả ổ chính?|Bản sao trên thiết bị lưu trữ khác|Đổi màu thư mục|Đổi tên tệp gốc
Trước ghi đè tệp trùng tên cần kiểm tra gì?|Phiên bản và nội dung cần giữ|Chỉ biểu tượng|Chỉ chiều dài tên
Quét mã độc là biện pháp nào?|Hỗ trợ bảo vệ dữ liệu|Thay thế mọi sao lưu|Bảo đảm không bao giờ mất tệp
`,'Tạo cây thư mục bài học giả, thử sao chép và di chuyển, rồi mô tả kế hoạch sao lưu một tệp quan trọng.');
add(7,'informatics','Tin7 Bài4: Mạng xã hội và các kênh trao đổi',computer7,['4'],
'Thư điện tử, diễn đàn, nhắn tin và mạng xã hội hỗ trợ trao đổi theo những cách khác nhau. Mạng xã hội cho phép lập hồ sơ, kết nối và chia sẻ nội dung; phạm vi người xem, dấu vết số và quyền riêng tư cần được cân nhắc trước khi đăng.',`
Kênh nào phù hợp gửi bài kèm tệp cho giáo viên?|Thư điện tử theo địa chỉ đã xác nhận|Bình luận công khai ở trang lạ|Đăng mật khẩu lên diễn đàn
Diễn đàn thường tổ chức trao đổi theo gì?|Chủ đề và luồng thảo luận|Chỉ vị trí bàn phím|Dung lượng pin
Đặc điểm thường có ở mạng xã hội là gì?|Kết nối tài khoản và chia sẻ nội dung|Bắt buộc không có người xem|Chỉ dùng khi không có mạng
Trước đăng ảnh bạn bè nên làm gì?|Xin phép người trong ảnh|Gắn tên bất kể ý kiến|Đăng kèm địa chỉ nhà
Đặt bài viết công khai nghĩa là gì?|Người ngoài nhóm quen biết có thể xem|Chỉ mình tác giả xem|Tệp tự mã hóa cho giáo viên
Tin nhắn tức thời phù hợp nhất với việc gì?|Trao đổi ngắn theo thời gian gần thực|Thay thế mọi văn bản dài|Lưu hồ sơ duy nhất mãi mãi
Lời mời kết bạn từ người lạ cần xử lí ra sao?|Kiểm tra và không cung cấp thông tin riêng|Chấp nhận mọi yêu cầu|Gửi mã xác thực
Dấu vết số có thể gồm gì?|Bài đăng và tương tác đã để lại|Chỉ dấu chân thật|Chỉ tệp chưa từng lưu
Xóa bài đăng có bảo đảm mọi bản sao biến mất không?|Không, người khác có thể đã lưu|Có, luôn tuyệt đối|Chỉ khi nhiều lượt thích
Chọn kênh trao đổi cần cân nhắc gì?|Người nhận, mục đích và tính riêng tư|Chỉ biểu tượng đẹp|Chỉ số quảng cáo
`,'So sánh cách gửi thông báo học nhóm qua email, diễn đàn và nhắn tin; chọn kênh cùng phạm vi người nhận phù hợp.');
add(7,'informatics','Tin7 Bài5: Ứng xử trên mạng',computer7,['5'],
'Giao tiếp trên mạng cần lịch sự và tôn trọng. Khi bị bắt nạt, không trả đũa; lưu bằng chứng, chặn hoặc báo cáo và tìm người lớn đáng tin cậy hỗ trợ. Sử dụng Internet có kế hoạch, nghỉ ngơi và nhận biết nội dung không phù hợp.',`
Bình luận bất đồng nên diễn đạt thế nào?|Nêu lí do và tôn trọng người khác|Miệt thị cá nhân|Đăng số điện thoại người khác
Bị đe dọa qua tin nhắn nên làm gì trước?|Lưu bằng chứng và báo người lớn tin cậy|Gửi tiền ngay|Đe dọa lại
Chức năng báo cáo nội dung dùng để làm gì?|Thông báo vi phạm cho nền tảng|Tự phán xử ngoài đời|Tăng lượt chia sẻ
Chia sẻ tin gây sốc chưa kiểm chứng có rủi ro gì?|Lan truyền thông tin sai|Luôn giúp mọi người|Tự bảo vệ tài khoản
Nội dung khiến em khó chịu nên xử lí thế nào?|Rời nội dung và tìm hỗ trợ khi cần|Tiếp tục xem bắt buộc|Gửi cho mọi bạn
Dấu hiệu cần điều chỉnh thời gian mạng là gì?|Bỏ ngủ và bỏ việc học để online|Nghỉ đúng giờ|Hoàn thành việc rồi dùng có giới hạn
Vì sao cần xin phép trước đưa chuyện riêng lên mạng?|Tôn trọng quyền riêng tư|Để tăng lượt xem|Vì mọi chuyện đều công khai
Tin nhắn xin mã xác thực phải làm gì?|Giữ bí mật mã và xác minh yêu cầu|Gửi ngay cho người tự xưng hỗ trợ|Đăng mã lên nhóm
Giúp bạn bị bắt nạt nên làm gì?|Động viên bạn tìm trợ giúp và báo cáo|Hùa theo để vui|Chia sẻ lại lời xúc phạm
Kế hoạch dùng Internet hợp lí cần có gì?|Mục đích, thời lượng và giờ nghỉ|Chỉ càng lâu càng tốt|Bỏ mọi hoạt động ngoài trời
`,'Viết cách xử lí một tình huống bắt nạt bằng dữ liệu giả, chỉ rõ bằng chứng cần giữ và người có thể hỗ trợ.');
add(7,'informatics','Tin7 Bài6: Làm quen phần mềm bảng tính',computer7,['6'],
'Bảng tính gồm các trang tính, hàng, cột và ô. Địa chỉ ô ghép tên cột với số hàng; vùng gồm nhiều ô được biểu diễn bằng hai địa chỉ góc. Nhập đúng kiểu số, văn bản hoặc ngày giúp tính toán và sắp xếp chính xác.',`
Ô ở cột C hàng 5 có địa chỉ gì?|C5|5C|C:5
Các cột thường được kí hiệu bằng gì?|Chữ cái|Chỉ số âm|Màu sắc
Các hàng thường được kí hiệu bằng gì?|Số thứ tự|Tên tháng bắt buộc|Chữ cái kép
Vùng A1:B3 gồm bao nhiêu ô?|6|4|3
Một tệp bảng tính có thể chứa gì?|Nhiều trang tính|Chỉ một ô|Chỉ hình ảnh
Ô đang được chọn gọi là gì?|Ô hiện thời|Ô luôn bị khóa|Ô luôn chứa số
Nhập số 25 vào ô để làm gì?|Lưu giá trị số có thể tính|Tự tạo biểu đồ|Luôn tạo công thức
Tên học sinh nên nhập dưới kiểu nào?|Văn bản|Công thức cộng|Phần trăm bắt buộc
Muốn sửa nội dung ô cần thao tác gì?|Chọn ô và sửa trên ô hoặc thanh công thức|Đổi tên máy|Xóa toàn trang luôn
Tên trang tính rõ nghĩa giúp gì?|Nhận biết nội dung từng trang|Tăng số hàng vật lí|Bảo đảm dữ liệu đúng
`,'Tạo bảng giả có tên nhóm, số cây trồng và ngày ghi nhận; chỉ ra địa chỉ ba ô cùng một vùng dữ liệu.');
add(7,'informatics','Tin7 Bài7: Tính toán tự động trên bảng tính',computer7,['7'],
'Công thức thường bắt đầu bằng dấu = và có thể dùng số, địa chỉ ô cùng phép toán. Khi ô tham chiếu thay đổi, kết quả được tính lại. Sao chép công thức chứa địa chỉ tương đối làm địa chỉ dịch theo vị trí sao chép.',`
Công thức thường bắt đầu bằng kí hiệu nào?|=|#|@
A1=3, B1=4 thì =A1+B1 bằng bao nhiêu?|7|12|1
Công thức =2+3*4 cho kết quả gì?|14|20|24
Muốn tính trung bình hai ô A1 và B1 bằng phép toán dùng gì?|=(A1+B1)/2|=A1+B1/2|=A1*B1
Sao chép =A2*B2 từ C2 xuống C3 thường được gì?|=A3*B3|=A2*B2|=C2*C3
Sao chép =A1+1 từ B1 sang C1 thường được gì?|=B1+1|=A2+1|=A1+2
Ô tham chiếu đổi giá trị thì công thức thường ra sao?|Tính lại kết quả|Luôn giữ kết quả cũ|Biến thành ảnh
Kí hiệu nhân trong công thức bảng tính là gì?|*|× viết tay bắt buộc|:
Công thức =10/2^2 bằng bao nhiêu?|2.5|25|5
Vì sao dùng địa chỉ ô thay số viết cứng?|Kết quả cập nhật theo dữ liệu ô|Không cần nhập dữ liệu|Mọi lỗi tự biến mất
`,'Lập bảng số lượng, đơn giá giả và thành tiền; sao chép công thức ba dòng, đổi một đơn giá rồi kiểm tra kết quả.');
add(7,'informatics','Tin7 Bài8: Công cụ hỗ trợ tính toán',computer7,['8'],
'Hàm giúp tính trên vùng ô. SUM tính tổng, AVERAGE tính trung bình các giá trị số, MAX và MIN tìm cực trị, COUNT đếm ô chứa số. Chọn đúng vùng và kiểm tra dữ liệu giúp tránh bỏ sót hoặc tính cả dòng tổng.',`
A1:A3 chứa 2,4,6 thì =SUM(A1:A3) bằng gì?|12|4|6
Với 2,4,6 thì =AVERAGE(A1:A3) bằng gì?|4|12|3
Với 2,4,6 thì =MAX(A1:A3) bằng gì?|6|2|12
Với 2,4,6 thì =MIN(A1:A3) bằng gì?|2|4|0
A1:A3 chứa 2, chữ x, 6 thì COUNT đếm được bao nhiêu?|2|3|8
SUM(B2:B5) tính trên vùng nào?|B2 đến B5|Chỉ B2 và B5|Mọi ô cột C
Tính tổng đặt tại B6 nên tránh vùng nào?|B2:B6 chứa chính ô tổng|B2:B5|B3:B5 khi chỉ cộng ba dòng
Hàm nào tìm số học sinh ít nhất trong các nhóm?|MIN|MAX|COUNT
Hàm nào đếm bao nhiêu ô có số liệu số?|COUNT|SUM|AVERAGE
Trung bình 3 số 5,7,9 bằng bao nhiêu?|7|21|9
`,'Nhập năm số liệu giả; tính tổng, trung bình, lớn nhất, nhỏ nhất và đếm số ô số, rồi đối chiếu bằng tính tay.');
add(7,'informatics','Tin7 Bài9: Trình bày bảng tính',computer7,['9'],
'Định dạng số thay đổi cách hiển thị, không nhất thiết thay giá trị lưu. Điều chỉnh độ rộng cột, chiều cao hàng, căn lề, viền và màu vừa đủ giúp bảng dễ đọc. Tiêu đề và đơn vị phải rõ; không dùng màu làm tín hiệu duy nhất.',`
Ô lưu 0.25, định dạng phần trăm thường hiện gì?|25%|0.25%|250%
Đổi số 12.345 hiển thị hai chữ số thập phân thường thấy gì?|12.35|12.00|1234.5
Số dài hiện dấu #### có thể cần làm gì?|Tăng độ rộng cột|Xóa ngay mọi số|Đổi dữ liệu thành mật khẩu
Muốn tiêu đề dài không bị che có thể dùng gì?|Ngắt dòng trong ô|Ẩn toàn hàng|Giảm độ rộng về 0
Đơn vị tiền nên ghi ở đâu?|Tiêu đề cột hoặc định dạng rõ|Chỉ trong tên máy|Không cần đâu
Viền bảng có tác dụng gì?|Phân biệt vùng và ô dữ liệu|Kiểm chứng nguồn số|Tự cộng tổng
Căn lề nhất quán giúp gì?|So sánh dữ liệu dễ hơn|Tăng giá trị ô|Ngăn mọi lỗi nhập
Chỉ tô đỏ để chỉ lỗi có hạn chế gì?|Người khó phân biệt màu có thể bỏ lỡ|Tự sửa được số|Luôn rõ cho mọi người
Ẩn số lẻ khi hiển thị có xóa phần lẻ lưu không?|Không nhất thiết|Luôn có|Chuyển thành văn bản luôn
Bảng dễ đọc nên có cách dùng màu nào?|Ít màu, tương phản và có ý nghĩa|Mỗi ô một màu ngẫu nhiên|Chữ trùng màu nền
`,'Định dạng bảng chi phí giả, ghi rõ đơn vị, điều chỉnh cột và số lẻ; giải thích khác biệt giữa giá trị và cách hiển thị.');
add(7,'informatics','Tin7 Bài10: Hoàn thiện bảng tính',computer7,['10'],
'Hoàn thiện bảng tính gồm rà dữ liệu, công thức và trình bày, sau đó thiết lập trang in. Xem trước giúp phát hiện cột bị tách, vùng in dư và chữ quá nhỏ. Chọn hướng giấy, lề, tỉ lệ phù hợp và lưu phiên bản trước khi nộp.',`
Trước in bảng rộng cần xem gì?|Bản xem trước trang in|Chỉ hình nền máy|Chỉ tên người đăng nhập
Bảng nhiều cột có thể phù hợp hướng nào?|Hướng ngang|Luôn hướng dọc|Không có hướng giấy
Vùng in giúp xác định gì?|Phần dữ liệu cần in|Mật khẩu tệp|Phép nhân các ô
Thu nhỏ ép mọi dữ liệu lên một trang có nguy cơ gì?|Chữ quá nhỏ khó đọc|Tự tăng độ chính xác|Tự xóa ô thừa
Cột cuối sang trang khác cần xem lại gì?|Độ rộng, lề và tỉ lệ in|Chỉ âm thanh máy|Chỉ màu chuột
Vì sao kiểm tra công thức trước nộp?|Đảm bảo kết quả đúng vùng và dữ liệu|Chỉ làm tệp lớn|Để thay mọi số bằng ảnh
Dòng tổng nên đối chiếu bằng gì?|Tính tay hoặc cách tính độc lập|Chỉ nhìn màu|Đếm số phím gõ
Có hàng trống bất thường trong bảng nên làm gì?|Kiểm tra có bỏ sót dữ liệu không|Mặc định bằng 0 luôn|Xóa mọi hàng sau đó
Bản xuất PDF giúp gì?|Giữ bố cục để xem và in|Thay thế tệp gốc có công thức|Tự xác nhận số liệu
Tên tệp nộp nên có gì?|Chủ đề và phiên bản rõ|Mật khẩu tài khoản|Tên không phân biệt được
`,'Hoàn thiện bảng thu gom giấy giả, tự kiểm tổng, xem trước trang in và lưu cả tệp có công thức lẫn bản xem cố định.');
add(7,'informatics','Tin7 Bài11: Tạo bài trình chiếu',computer7,['11'],
'Bài trình chiếu hỗ trợ thuyết trình bằng các trang chiếu theo mạch nội dung. Chọn bố cục phù hợp, dùng tiêu đề rõ và ý ngắn. Thêm, nhân bản, xóa và đổi thứ tự trang để có mở đầu, nội dung và kết thúc thống nhất.',`
Mục đích chính của trang chiếu là gì?|Hỗ trợ người nghe theo dõi ý chính|Chứa mọi lời nói nguyên văn|Thay người trình bày trong mọi việc
Trang đầu thường cần gì?|Chủ đề và thông tin giới thiệu phù hợp|Mọi bảng dữ liệu chi tiết|Chỉ hiệu ứng
Bố cục trang chiếu quy định gì?|Vị trí vùng tiêu đề và nội dung|Mật khẩu máy|Tốc độ Internet
Muốn thêm trang giống bố cục đang dùng có thể làm gì?|Nhân bản rồi sửa nội dung|Chụp màn hình bắt buộc|Xóa toàn bài
Đổi thứ tự trang nhằm mục đích gì?|Tạo mạch trình bày hợp lí|Tăng dung lượng|Đổi người sở hữu
Một trang có quá nhiều chữ nên xử lí thế nào?|Rút ý chính hoặc tách trang|Thu chữ cực nhỏ|Chèn thêm chữ
Trang kết thúc nên làm gì?|Chốt thông điệp hoặc lời mời trao đổi|Mở một chủ đề không liên quan|Chứa mật khẩu
Chế độ trình chiếu dùng để làm gì?|Hiển thị bài cho người nghe|Chỉ đổi tên tệp|Xóa ghi chú
Trước tạo bài cần xác định gì?|Người nghe và mục tiêu|Chỉ màu nền|Số quảng cáo
Vì sao lưu bản trình chiếu gốc?|Còn chỉnh sửa và dùng lại|Để tự công khai mọi ảnh|Để bỏ cần kiểm tra
`,'Tạo bài bốn trang giới thiệu một câu lạc bộ giả: mở đầu, hai trang nội dung, kết thúc; sắp xếp mạch kể.');
add(7,'informatics','Tin7 Bài12: Định dạng đối tượng trên trang chiếu',computer7,['12'],
'Định dạng chữ, hình ảnh và vị trí đối tượng để làm nổi bật thông điệp. Dùng cỡ chữ đọc được, tương phản nền, ảnh đúng tỉ lệ và nguồn hợp lệ. Căn chỉnh, sắp lớp và cắt ảnh giúp bố cục gọn mà không làm sai nội dung.',`
Chữ trên nền tối nên có đặc điểm nào?|Màu sáng đủ tương phản|Trùng màu nền|Càng nhỏ càng tốt
Kéo ảnh chỉ theo chiều ngang có thể gây gì?|Biến dạng tỉ lệ|Tăng độ chính xác|Tự ghi nguồn
Muốn bỏ phần rìa ảnh nên dùng gì?|Cắt ảnh|Giảm âm lượng|Đổi tên trang
Đối tượng che tiêu đề cần điều chỉnh gì?|Vị trí hoặc thứ tự lớp|Ngày giờ máy|Định dạng ổ
Căn đều các đối tượng giúp gì?|Bố cục có trật tự|Tự kiểm chính tả|Thay nguồn ảnh
Phông chữ nên chọn theo tiêu chí nào?|Dễ đọc và nhất quán|Mỗi từ một phông|Chỉ phông trang trí
Ảnh liên quan nội dung giúp gì?|Minh họa ý cần truyền đạt|Bảo đảm mọi thông tin đúng|Thay mọi lời giải thích
Nguồn ảnh hợp lệ cần được gì?|Ghi công theo điều kiện sử dụng|Xóa tên tác giả luôn|Nhận là mình vẽ
Không dùng màu làm cách phân biệt duy nhất vì sao?|Một số người khó nhận biết màu|Màu luôn sai|Mọi màn hình chỉ đen trắng
Định dạng nổi bật nên ưu tiên đối tượng nào?|Ý chính cần người nghe chú ý|Mọi chữ cùng lúc|Chỉ chân trang
`,'Chỉnh một trang có ba đối tượng, sửa ảnh méo, căn lề và tăng tương phản; ghi nguồn ảnh tự vẽ hoặc được phép.');
add(7,'informatics','Tin7 Bài13: Hoàn thiện bài trình chiếu',computer7,['13'],
'Bài thực hành tổng hợp bắt đầu từ thông điệp và dàn ý, sau đó chọn tư liệu, trình bày và tập nói. Kiểm tra độ chính xác, nguồn, thời lượng, lỗi chữ và khả năng hiển thị trên thiết bị thực; nhận góp ý rồi chỉnh phiên bản.',`
Dàn ý cần hoàn thành trước bước nào?|Thiết kế chi tiết từng trang|Xác định người nghe|Xác định mục tiêu
Tư liệu đưa vào bài phải đáp ứng gì?|Liên quan và có nguồn tin cậy|Chỉ càng nhiều càng tốt|Không cần kiểm tra
Kịch bản nói giúp kiểm tra gì?|Mạch trình bày và thời lượng|Chỉ dung lượng ổ|Tốc độ gõ
Tập nói vượt thời gian thì nên làm gì?|Rút ý phụ và luyện lại|Nói nhanh hết mức|Xóa mọi kết luận
Đọc thử trên màn hình trình chiếu giúp phát hiện gì?|Chữ nhỏ và độ tương phản kém|Mọi lỗi dữ liệu tự động|Nguồn ảnh thiếu qua màu
Một số liệu không rõ nguồn nên xử lí thế nào?|Xác minh hoặc bỏ khỏi khẳng định|Giữ vì trông hợp lí|Tăng hiệu ứng
Góp ý có ích nên dựa vào gì?|Mục tiêu và tiêu chí cụ thể|Chỉ người làm quen hay không|Chỉ số trang
Bản cuối cần kiểm tra liên kết ra sao?|Mở thử đúng nội dung cần dùng|Chỉ tô màu xanh|Không cần truy cập thử
Khi chuyển sang máy khác cần dự phòng gì?|Tệp và định dạng hiển thị phù hợp|Chỉ nhớ tên tệp|Chỉ tài khoản bạn
Tiêu chí hoàn thành bài gồm gì?|Nội dung, bố cục và thuyết trình thử|Chỉ có nhiều ảnh|Chỉ đã lưu
`,'Hoàn thiện bài giới thiệu hoạt động xanh, thuyết trình thử ba phút, ghi hai góp ý và thay đổi cụ thể đã thực hiện.');
add(7,'informatics','Tin7 Bài14: Thuật toán tìm kiếm tuần tự',computer7,['14'],
'Tìm kiếm tuần tự xét lần lượt từng phần tử cho đến khi gặp giá trị cần tìm hoặc hết danh sách. Có thể dùng với dữ liệu chưa sắp xếp. Cần phân biệt trả vị trí đầu tiên với tìm tất cả vị trí và kiểm tra trường hợp không tìm thấy.',`
Tìm tuần tự bắt đầu xét ở đâu theo cách thông thường?|Phần tử đầu danh sách|Luôn phần tử giữa|Luôn phần tử lớn nhất
Tìm 7 trong [4,7,2] gặp ở vị trí nào tính từ 1?|2|1|3
Tìm 2 trong [4,7,2] cần bao nhiêu lần so sánh?|3|1|2
Tìm 9 trong [4,7,2] cần xét bao nhiêu phần tử?|3|0|1
Danh sách chưa sắp xếp có tìm tuần tự được không?|Có|Không|Chỉ khi các số bằng nhau
Dừng ngay khi gặp 5 trong [5,2,5] trả vị trí nào?|1|3|Cả 1 và 3
Muốn tìm mọi lần xuất hiện cần làm gì?|Tiếp tục xét sau khi gặp một kết quả|Dừng ở kết quả đầu|Chỉ xét phần tử cuối
Danh sách rỗng cho kết quả tìm thế nào?|Không tìm thấy|Vị trí 1|Luôn có kết quả
Khi đã xét hết mà không khớp cần báo gì?|Không tìm thấy giá trị|Giá trị ở giữa|Giá trị bằng 0 luôn
Trường hợp ít so sánh nhất khi tìm thành công là gì?|Giá trị ở ngay phần tử đầu|Giá trị ở cuối|Giá trị không có
`,'Lập bảng vết tìm một tên giả trong danh sách chưa sắp xếp, ghi phần tử đang xét và điều kiện dừng.');
add(7,'informatics','Tin7 Bài15: Thuật toán tìm kiếm nhị phân',computer7,['15'],
'Tìm kiếm nhị phân đòi hỏi danh sách đã sắp xếp theo thứ tự biết trước. So sánh với phần tử giữa để bỏ nửa không thể chứa kết quả, rồi lặp trên nửa còn lại. Khoảng tìm rỗng nghĩa là không tìm thấy; dữ liệu trùng cần quy ước kết quả.',`
Điều kiện dữ liệu quan trọng của tìm nhị phân là gì?|Đã sắp xếp theo thứ tự biết trước|Phải ngẫu nhiên|Mọi phần tử khác nhau bắt buộc
Dãy tăng [2,4,6,8,10], phần tử giữa là gì?|6|4|8
Tìm 8, so với 6 trong dãy tăng thì giữ phía nào?|Phía phải|Phía trái|Bỏ cả hai phía
Tìm 2, so với 6 trong dãy tăng thì giữ phía nào?|Phía trái|Phía phải|Chỉ giữ 10
Nếu phần tử giữa bằng giá trị tìm thì có thể làm gì?|Báo đã tìm thấy|Bỏ kết quả đó|Luôn xét từ đầu
Khoảng tìm không còn phần tử nghĩa là gì?|Không tìm thấy|Đã tìm ở vị trí 0 thật|Cần sắp ngẫu nhiên
Tại sao bỏ được một nửa dãy?|Tính thứ tự loại trừ nửa không phù hợp|Vì đoán may|Vì mọi số cùng giá trị
Dãy [9,1,7,3] có dùng nhị phân trực tiếp đúng không?|Không, cần sắp xếp trước|Có với mọi quy tắc|Chỉ tìm số chẵn
Với dữ liệu trùng, gặp một kết quả có bảo đảm là vị trí đầu không?|Không nếu chưa thêm quy tắc|Luôn có|Chỉ khi dãy dài
Mỗi lượt tìm nhị phân thường làm gì với phạm vi tìm?|Thu hẹp còn khoảng một nửa|Tăng gấp đôi|Giữ nguyên mãi
`,'Sắp thẻ số tăng dần, mô phỏng tìm nhị phân một số có mặt và một số vắng; ghi khoảng tìm sau từng lượt.');
add(7,'informatics','Tin7 Bài16: Thuật toán sắp xếp',computer7,['16'],
'Sắp xếp đưa danh sách về thứ tự quy định bằng các bước so sánh và đổi chỗ. Trong cách nổi bọt tăng dần quét trái sang phải, đổi hai phần tử kề nhau khi trái lớn hơn phải; cuối lượt, một giá trị lớn được đưa về cuối vùng đang xét.',`
Mục tiêu sắp tăng dần là gì?|Phần tử trước không lớn hơn phần tử sau|Mọi số phải khác nhau|Số lớn nhất đứng đầu
Cặp [7,3] muốn tăng dần cần làm gì?|Đổi thành [3,7]|Giữ nguyên|Xóa số 3
Quét nổi bọt [3,1,2] từ trái sang phải sau một lượt được gì?|[1,2,3]|[3,2,1]|[2,3,1]
Cặp bằng nhau trong sắp tăng dần có cần đổi vì thứ tự số không?|Không|Luôn phải|Phải xóa một phần tử
Sau một lượt nổi bọt tăng dần, giá trị lớn nhất thường tới đâu?|Cuối vùng đang xét|Đầu vùng|Biến mất
Dãy [1,2,3] đã tăng dần chưa?|Đã tăng dần|Chưa vì thiếu 0|Chỉ khi đảo lại
Sắp xếp có làm đổi số lượng phần tử không?|Không nếu chỉ đổi vị trí|Luôn giảm|Luôn tăng
Dãy [4,2,4,1] sắp tăng dần là gì?|[1,2,4,4]|[1,2,4]|[4,4,2,1]
Nếu cả lượt không cần đổi chỗ thì có thể kết luận gì?|Dãy đã đúng thứ tự tăng dần|Dãy không có số|Phải quét ngẫu nhiên
Vì sao cần ghi vết từng đổi chỗ?|Theo dõi và kiểm tra thuật toán|Để thay dữ liệu bằng tên|Để luôn chạy chậm
`,'Mô phỏng nổi bọt tăng dần với năm thẻ số có một cặp bằng nhau; ghi sau mỗi lượt và kiểm số phần tử được bảo toàn.');

// Tin học 8 gồm cả hai nhánh lựa chọn a (văn bản/trình chiếu) và b (ảnh số).
add(8,'informatics','Tin8 Bài1: Lược sử công cụ tính toán',computer8,['1'],
'Công cụ tính toán phát triển từ công cụ cơ học đến máy tính điện tử. Qua các thế hệ, công nghệ linh kiện thay đổi từ đèn điện tử, transistor đến mạch tích hợp và vi xử lí; máy nhỏ hơn và ứng dụng rộng hơn. Tác động xã hội gồm cả lợi ích lẫn yêu cầu dùng có trách nhiệm.',`
Bàn tính hỗ trợ con người chủ yếu làm gì?|Thực hiện phép tính|Truyền thư điện tử|Chụp ảnh số
Máy tính cơ học sử dụng thành phần nào để tính?|Cơ cấu cơ khí|Trang web|Màn hình cảm ứng
Đèn điện tử gắn với giai đoạn nào?|Máy tính điện tử thế hệ đầu|Máy tính cơ học cổ|Chỉ điện thoại hiện nay
Transistor thay đèn điện tử mang lại lợi ích gì?|Nhỏ hơn và tiêu thụ ít năng lượng hơn|Không cần điện|Không bao giờ hỏng
Mạch tích hợp chứa gì?|Nhiều linh kiện trên một mạch nhỏ|Chỉ một bánh răng|Chỉ tệp âm thanh
Vi xử lí góp phần làm máy tính ra sao?|Nhỏ gọn và phổ biến hơn|Chỉ dùng cho in giấy|Không xử lí được số
Thiết bị nào thể hiện máy tính trong đời sống?|Bộ điều khiển thông minh|Bàn gỗ thường|Thước giấy không điện tử
Công nghệ tính toán thay đổi cách học thế nào?|Tạo thêm công cụ tiếp cận và xử lí thông tin|Loại bỏ mọi nhu cầu suy nghĩ|Bảo đảm mọi nguồn đều đúng
So sánh các thế hệ nên dựa vào gì?|Công nghệ, kích thước và khả năng|Chỉ màu vỏ|Chỉ tên người bán
Nhận định nào thận trọng về máy tính?|Có ích nhưng cần dùng có trách nhiệm|Luôn thay mọi quyết định con người|Không có tác động xã hội
`,'Lập dòng thời gian bốn giai đoạn công cụ tính, mỗi giai đoạn ghi công nghệ chính và một thay đổi trong cách sử dụng.');
add(8,'informatics','Tin8 Bài2: Thông tin trong môi trường số',computer8,['2'],
'Thông tin số dễ lưu, sao chép, truyền và tìm kiếm với quy mô lớn nhưng có chất lượng không đồng đều. Tính đáng tin phụ thuộc nguồn, thời điểm, bằng chứng và mục đích. Nội dung phổ biến hoặc được trình bày đẹp chưa chắc chính xác.',`
Đặc điểm nổi bật của thông tin số là gì?|Dễ sao chép và truyền nhanh|Không thể chỉnh sửa|Luôn chính xác
Lượt chia sẻ cao chứng minh điều gì?|Nội dung được lan truyền nhiều|Nội dung chắc chắn đúng|Tác giả có bản quyền mọi ảnh
Nguồn gốc thông tin cần kiểm tra gì?|Ai công bố và căn cứ ở đâu|Chỉ màu trang|Chỉ số biểu tượng
Thông tin cũ có thể không phù hợp khi nào?|Vấn đề đã thay đổi theo thời gian|Mọi phép cộng cơ bản|Khi chữ có dấu
Ảnh bị cắt ngữ cảnh có nguy cơ gì?|Gây hiểu sai sự việc|Tự tăng độ tin cậy|Biến thành dữ liệu gốc
Dữ liệu số có thể tồn tại ở đâu?|Nhiều bản sao trên nhiều thiết bị|Chỉ một bản duy nhất luôn|Chỉ trên giấy
Quảng cáo có thể ảnh hưởng thông tin thế nào?|Có mục đích thuyết phục người xem|Bảo đảm trung lập tuyệt đối|Tự kiểm chứng khoa học
Để đánh giá khẳng định nên tìm gì?|Bằng chứng và nguồn độc lập phù hợp|Chỉ bình luận đồng ý|Chỉ chữ in đậm
Thông tin cá nhân đã đăng có dễ kiểm soát hết bản sao không?|Không|Luôn dễ|Chỉ cần đổi ảnh đại diện
Kĩ năng nào quan trọng với thông tin số?|Chọn lọc và đánh giá trước sử dụng|Tin mọi kết quả đầu|Chỉ tải thật nhiều
`,'So sánh hai thông báo giả về cùng sự kiện, chỉ ra tác giả, ngày, bằng chứng và phần cần kiểm chứng.');
add(8,'informatics','Tin8 Bài3: Thực hành khai thác thông tin số',computer8,['3'],
'Khai thác thông tin bắt đầu bằng câu hỏi cụ thể và từ khóa phù hợp. Đọc nhiều nguồn, đối chiếu ngày và bằng chứng, chọn dữ liệu phục vụ nhiệm vụ rồi ghi nguồn. Sản phẩm cần phân biệt dữ kiện tìm được với nhận xét của người làm.',`
Tìm thông tin cho bài báo cáo nên bắt đầu từ gì?|Câu hỏi cần trả lời|Tải mọi tệp gặp đầu|Chọn màu biểu đồ
Từ khóa nào cụ thể hơn cho nhiệm vụ tiết kiệm nước ở trường?|Biện pháp tiết kiệm nước trường học|Nước|Mọi thứ
Kết quả tìm kiếm đầu tiên có cần đánh giá không?|Có, vẫn cần kiểm nguồn|Không bao giờ|Chỉ khi không có ảnh
Cần số liệu của một năm cụ thể nên kiểm tra gì?|Năm dữ liệu và thời điểm công bố|Chỉ ngày tải về|Chỉ số trang
Hai nguồn đưa số khác nhau nên làm gì?|Đối chiếu phạm vi và phương pháp|Lấy số lớn hơn luôn|Tính trung bình tùy ý
Tệp tổng hợp nên giữ thông tin gì?|Nguồn, ngày và nội dung liên quan|Mật khẩu tác giả|Chỉ màu chữ
Nội dung không phục vụ câu hỏi cần xử lí thế nào?|Loại khỏi phần bằng chứng chính|Thêm vào để dài|Dùng thay kết luận
Ghi nguồn giúp người đọc làm gì?|Kiểm tra lại căn cứ|Tự sửa mọi lỗi|Mở mọi tệp riêng tư
Nhận xét cá nhân cần trình bày ra sao?|Phân biệt với dữ kiện nguồn|Gán cho tác giả bất kì|Giấu trong trích dẫn giả
Sản phẩm tìm hiểu tốt cần có gì?|Kết quả trả lời câu hỏi và nguồn kiểm được|Chỉ nhiều liên kết|Chỉ ảnh đẹp
`,'Tìm tư liệu cho một vấn đề môi trường ở trường, lập bảng ba nguồn và chọn hai dữ kiện kèm lí do sử dụng.');
add(8,'informatics','Tin8 Bài4: Đạo đức và văn hóa số',computer8,['4'],
'Sử dụng công nghệ cần tôn trọng bản quyền, sự riêng tư và danh dự của người khác. Xin phép khi cần, ghi nguồn đúng, không mạo danh hoặc sửa tư liệu để đánh lừa. Sản phẩm số cần công bố đóng góp và điều kiện sử dụng rõ ràng.',`
Lấy tranh bạn vẽ làm tên mình vi phạm điều gì?|Sự trung thực và quyền tác giả|Tốc độ Internet|Quy tắc căn lề
Đăng ảnh có mặt người khác cần cân nhắc gì?|Sự đồng ý và quyền riêng tư|Chỉ độ nét|Chỉ tên tệp
Ghi nguồn có tự cho phép dùng mọi nội dung không?|Không, còn phải xem quyền sử dụng|Có, luôn đủ|Chỉ khi in đậm tên tác giả
Cắt ghép ảnh để người xem hiểu sai là hành vi nào?|Thiếu trung thực|Luôn là sáng tạo được phép|Chỉ là đổi kích thước
Dùng tài khoản người khác không được phép có phù hợp không?|Không|Có nếu biết mật khẩu|Có nếu chỉ một lần
Nhận xét sản phẩm bạn nên theo cách nào?|Góp ý nội dung, lịch sự và cụ thể|Công kích ngoại hình|Đăng chuyện riêng
Sản phẩm nhóm cần ghi nhận gì?|Đóng góp thực tế của các thành viên|Chỉ người có máy|Chỉ người đăng bài
Tư liệu cho phép dùng có điều kiện cần làm gì?|Tuân thủ điều kiện đó|Bỏ nhãn tác giả|Tự đổi giấy phép
Thấy dữ liệu riêng bị chia sẻ nên làm gì?|Ngừng phát tán và báo người phụ trách|Chia sẻ để cảnh báo kèm đầy đủ dữ liệu|Lưu công khai thêm
Chọn ảnh tự vẽ cho bài học có lợi gì?|Chủ động nội dung và quyền sử dụng|Không cần kiểm độ chính xác|Luôn đẹp nhất
`,'Rà một sản phẩm số mẫu: quyền ảnh, dữ liệu cá nhân, nguồn và cách ghi công; sửa hai lỗi được phát hiện.');
add(8,'informatics','Tin8 Bài5: Bảng tính giải quyết bài toán thực tế',computer8,['5'],
'Bài toán thực tế cần xác định đầu vào, công thức và kết quả cần báo cáo. Dùng địa chỉ tương đối khi sao chép theo dòng; địa chỉ tuyệt đối có dấu $ giữ ô tham chiếu cố định. Kiểm tra đơn vị và dữ liệu biên trước dùng kết quả.',`
Bảng tính chi phí cần đầu vào cơ bản nào?|Số lượng và đơn giá|Chỉ tên màu|Chỉ kích thước cửa sổ
Số lượng 4, đơn giá 15000 thì thành tiền bao nhiêu?|60000|19000|3750
Tham chiếu $B$1 có đặc điểm gì?|Cố định cột B và hàng 1 khi sao chép|Luôn chuyển xuống hàng 2|Chỉ cố định màu
Sao chép =A2*$D$1 xuống một hàng được gì?|=A3*$D$1|=A3*$D$2|=A2*$E$1
Muốn tính tiền mỗi dòng theo số lượng thay đổi dùng gì?|Địa chỉ ô của dòng tương ứng|Một số viết cứng cho mọi dòng|Chỉ tên sản phẩm
Đơn giá theo kg nhưng số lượng theo g cần làm gì?|Đổi về đơn vị thống nhất|Nhân ngay không đổi|Bỏ số lượng
Tỉ lệ giảm giá 10% của 80000 là bao nhiêu?|8000|800|72000
Tiền còn lại sau giảm 10% từ 80000 là gì?|72000|88000|8000
Khi thử bảng tính cần thêm trường hợp nào?|Số lượng 0 và dữ liệu không hợp lệ|Chỉ một dòng đẹp|Chỉ số lớn nhất tùy ý
Một ô tham số dùng nhiều nơi nên đặt thế nào?|Có nhãn và tham chiếu rõ|Ẩn không giải thích|Lặp số không kiểm soát
`,'Lập bảng dự toán giả cho ba mặt hàng với một ô tỉ lệ dự phòng cố định; sao chép công thức và tự kiểm bằng tính tay.');
add(8,'informatics','Tin8 Bài6: Sắp xếp và lọc dữ liệu',computer8,['6'],
'Sắp xếp thay thứ tự các bản ghi; lọc chỉ hiển thị bản ghi đáp ứng điều kiện. Cần chọn toàn bộ bảng và nhận diện tiêu đề để các cột không lệch nhau. Nhiều khóa sắp xếp được áp dụng theo thứ tự ưu tiên; bỏ lọc để xem lại toàn bộ.',`
Sắp xếp điểm tăng dần đưa điểm nào lên trước?|Điểm nhỏ hơn|Điểm lớn hơn|Điểm nhập sau luôn
Lọc dữ liệu làm gì?|Ẩn tạm các dòng không đạt điều kiện|Xóa vĩnh viễn mọi dòng khác|Đổi mọi giá trị
Chỉ sắp xếp cột tên mà bỏ cột điểm có nguy cơ gì?|Tên và điểm không còn khớp|Tự sửa điểm|Không có rủi ro
Dòng tiêu đề nên được xử lí thế nào khi sắp xếp?|Nhận diện là tiêu đề, không trộn vào dữ liệu|Đổi thành dòng điểm|Luôn xóa
Lọc điểm >=8 trong [6,8,9] giữ giá trị nào?|8 và 9|Chỉ 6|Chỉ 8
Lọc nhóm A và điểm >=8 cần thỏa gì?|Cả hai điều kiện|Chỉ một điều kiện bất kì|Không cần điều kiện
Sắp theo lớp rồi theo tên nghĩa là gì?|Ưu tiên lớp, trong mỗi lớp theo tên|Chỉ sắp tên toàn bảng|Đổi lớp theo tên
Bỏ lọc giúp thấy gì?|Tất cả bản ghi còn trong bảng|Chỉ dòng đầu|Chỉ dòng tổng
Số lưu dạng văn bản có thể gây vấn đề gì?|Sắp theo chữ thay vì thứ tự số mong muốn|Tự biến thành ngày đúng|Không bao giờ ảnh hưởng
Trước thao tác bảng quan trọng nên làm gì?|Lưu bản dự phòng và kiểm phạm vi|Xóa tiêu đề|Chỉ chọn một ô ngẫu nhiên
`,'Với bảng giả có nhóm và số sản phẩm, sắp hai khóa, lọc hai điều kiện rồi bỏ lọc; kiểm các cột vẫn cùng bản ghi.');
add(8,'informatics','Tin8 Bài7: Trực quan hóa dữ liệu bằng biểu đồ',computer8,['7'],
'Biểu đồ chuyển dữ liệu thành hình để so sánh, thấy xu hướng hoặc cơ cấu. Biểu đồ cột phù hợp so sánh nhóm; đường biểu diễn xu hướng theo thời gian; tròn thể hiện phần của tổng trong tình huống phù hợp. Tiêu đề, đơn vị, chú giải và phạm vi dữ liệu phải đúng.',`
So sánh số cây của bốn lớp nên ưu tiên biểu đồ nào?|Cột|Ảnh không có số|Luôn tròn nhiều lớp chồng
Theo dõi nhiệt độ qua bảy ngày thường dùng gì?|Biểu đồ đường|Chỉ sơ đồ tổ chức|Chỉ ảnh nền
Biểu đồ tròn phù hợp diễn đạt gì?|Tỉ trọng các phần của một tổng|Mọi chuỗi số âm|Thứ tự tên theo chữ
Tiêu đề biểu đồ cần nói rõ gì?|Nội dung dữ liệu được biểu diễn|Mật khẩu bảng|Tên ổ đĩa
Trục số cần ghi thêm gì để tránh hiểu sai?|Đơn vị|Tên người dùng máy|Màu bàn phím
Chọn cả dòng tổng vào biểu đồ cơ cấu có nguy cơ gì?|Tính tổng thêm một lần|Tự sửa phần trăm|Không thể hiện chú giải
Dữ liệu nguồn thay đổi thì nên kiểm tra gì?|Biểu đồ có cập nhật đúng phạm vi không|Chỉ tên tệp|Chỉ số phông
Trục bị cắt có thể gây điều gì?|Làm khác biệt trông lớn hơn thực tế|Luôn minh họa trung thực hơn|Tự tăng giá trị dữ liệu
Chú giải dùng để làm gì?|Nhận biết chuỗi dữ liệu|Chỉ trang trí|Thay tiêu đề mọi lúc
Câu nhận xét biểu đồ nên dựa vào gì?|Giá trị và xu hướng thực thể hiện|Chỉ hình dạng đẹp|Phỏng đoán nguyên nhân không nguồn
`,'Tạo biểu đồ cột và đường từ hai bộ số giả phù hợp, ghi đơn vị, rồi viết nhận xét phân biệt mô tả với suy đoán.');
add(8,'informatics','Tin8 Bài8a: Danh sách và hình ảnh trong văn bản',computer8,['8a'],
'Danh sách dấu đầu dòng trình bày các ý ngang hàng; danh sách đánh số diễn tả thứ tự. Có thể điều chỉnh mức thụt lề và cấp danh sách. Hình ảnh cần bố trí cùng văn bản bằng kiểu ngắt dòng phù hợp, giữ tỉ lệ và ghi chú rõ.',`
Liệt kê đồ dùng không có thứ tự nên dùng gì?|Danh sách dấu đầu dòng|Số thứ tự bắt buộc|Chỉ một đoạn không dấu
Hướng dẫn ba bước theo trình tự nên dùng gì?|Danh sách đánh số|Màu ngẫu nhiên|Chỉ ảnh không chữ
Mức danh sách thể hiện gì?|Quan hệ ý chính và ý phụ|Kích thước tệp|Số trang in
Thụt lề danh sách nên điều chỉnh thế nào?|Nhất quán theo cấp ý|Mỗi dòng một khoảng tùy ý|Chỉ dùng dấu cách rất nhiều
Ảnh chen làm chữ khó đọc cần xem gì?|Kiểu ngắt dòng và vị trí ảnh|Mật khẩu máy|Âm lượng
Giữ tỉ lệ khi đổi kích thước ảnh nhằm gì?|Tránh méo hình|Tăng độ tin cậy nguồn|Tự cắt mọi phần dư
Chú thích ảnh giúp gì?|Giải thích nội dung và nguồn khi cần|Thay thế toàn văn bản|Tự cấp quyền sử dụng
Cắt ảnh khác thu nhỏ ảnh thế nào?|Cắt bỏ vùng, thu nhỏ giữ toàn khung|Hai thao tác luôn giống hệt|Cắt luôn tăng số điểm ảnh
Muốn thêm mục vào danh sách tự động nên làm gì?|Dùng tiếp định dạng danh sách|Gõ mọi số bằng ảnh|Chèn trang trắng
Ảnh minh họa nên được chọn theo gì?|Mục đích nội dung và quyền dùng|Chỉ dung lượng lớn|Chỉ màu nổi
`,'Soạn hướng dẫn có danh sách ba bước và ảnh tự vẽ; thử hai kiểu ngắt dòng rồi chọn bố cục dễ đọc.');
add(8,'informatics','Tin8 Bài9a: Đầu trang và chân trang',computer8,['9a'],
'Đầu trang và chân trang chứa nội dung lặp như tên tài liệu và số trang, tách khỏi văn bản chính. Số trang nên chèn bằng trường tự động; có thể đặt trang đầu khác và điều chỉnh vị trí. Xem trước nhiều trang để kiểm độ nhất quán.',`
Đầu trang thường nằm ở đâu?|Vùng trên của trang|Giữa mọi đoạn|Trong tên tệp
Chân trang thường nằm ở đâu?|Vùng dưới của trang|Thanh địa chỉ web|Chỉ bên phải ảnh
Chèn số trang tự động có lợi gì?|Cập nhật khi thêm bớt trang|Không cần kiểm bố cục|Tự viết nội dung
Gõ số 1 cố định ở chân trang lặp có rủi ro gì?|Mọi trang đều hiện 1|Tự tăng đúng luôn|Tự xóa trang đầu
Tên ngắn của tài liệu phù hợp đặt ở đâu?|Đầu trang|Trong mọi từ|Chỉ thùng rác
Bìa không muốn hiện đầu trang có thể dùng tùy chọn gì?|Trang đầu khác|Xóa toàn bộ nội dung|Tăng cỡ chữ
Số trang và văn bản chính nên bố trí ra sao?|Không chồng lấn|Đè lên nhau|Chỉ cùng một vị trí
Chỉnh chân trang cần thao tác ở vùng nào?|Vùng chân trang|Chỉ thanh tiêu đề ứng dụng|Chỉ mục lục web
Sau thêm trang nên kiểm tra gì?|Số trang và vùng đầu chân trang|Chỉ màu biểu tượng|Chỉ giờ máy
Thông tin nào không phù hợp đưa vào đầu trang tài liệu công khai?|Mật khẩu tài khoản|Tên tài liệu|Số phiên bản công khai
`,'Tạo tài liệu ba trang, thêm tên ngắn và số trang tự động, đặt bìa khác rồi kiểm khi chèn thêm một trang.');
add(8,'informatics','Tin8 Bài10a: Định dạng nâng cao trang chiếu',computer8,['10a'],
'Định dạng nâng cao giúp các trang chiếu có bố cục, màu và chữ nhất quán; đánh số và chân trang hỗ trợ theo dõi. Liên kết và hiệu ứng chỉ dùng khi phục vụ nội dung. Kiểm thứ tự xuất hiện và khả năng đọc trong chế độ trình chiếu.',`
Chủ đề trình chiếu thường thống nhất yếu tố nào?|Màu, phông và kiểu bố cục|Mật khẩu máy|Tên thư mục hệ thống
Số trang chiếu giúp người nghe làm gì?|Theo dõi và nhắc lại vị trí nội dung|Xác nhận nguồn số liệu|Tự tải ảnh
Hiệu ứng chuyển trang tác động vào đâu?|Cách chuyển giữa các trang chiếu|Giá trị bảng tính|Mọi hình trong tệp gốc
Hiệu ứng đối tượng tác động vào đâu?|Cách đối tượng xuất hiện hoặc chuyển động|Chỉ tên tệp|Mọi trang web
Quá nhiều hiệu ứng có thể gây gì?|Phân tán chú ý|Tự nâng độ chính xác|Giảm mọi lỗi chữ
Liên kết trên trang chiếu cần kiểm gì?|Đích đến đúng và hoạt động|Chỉ màu xanh|Số kí tự tên
Một nút quay về mục lục nên liên kết tới đâu?|Trang mục lục trong bài|Tệp không liên quan|Trang trắng tùy ý
Thứ tự hiệu ứng nên theo gì?|Mạch giải thích nội dung|Ngẫu nhiên|Chỉ kích thước ảnh
Định dạng khác nhau quá nhiều giữa các trang cần làm gì?|Điều chỉnh về hệ thống thống nhất|Thêm màu tùy ý|Xóa mọi tiêu đề
Thử bài ở chế độ trình chiếu giúp gì?|Kiểm liên kết, hiệu ứng và khả năng đọc|Chứng minh mọi dữ liệu đúng|Thay việc lưu tệp
`,'Tạo ba trang có số trang, liên kết mục lục và một hiệu ứng phục vụ giải thích; chạy thử toàn bộ đường đi.');
add(8,'informatics','Tin8 Bài11a: Sử dụng bản mẫu',computer8,['11a'],
'Bản mẫu cung cấp cấu trúc, bố cục và định dạng dùng lại cho bài trình chiếu. Chọn mẫu hợp mục tiêu, thay toàn bộ nội dung mẫu, kiểm chữ và ảnh trên từng bố cục. Dùng bản mẫu giúp nhất quán nhưng không thay cho việc xây dựng nội dung.',`
Bản mẫu cung cấp gì?|Cấu trúc và định dạng có thể dùng lại|Dữ kiện đúng cho mọi chủ đề|Quyền dùng mọi ảnh Internet
Chọn mẫu nên dựa vào gì?|Mục tiêu, người nghe và nội dung|Chỉ số hiệu ứng|Chỉ màu đang thích
Sau chọn mẫu cần làm gì với chữ hướng dẫn mẫu?|Thay bằng nội dung của bài|Giữ nguyên mọi chữ|Chỉ đổi tên tệp
Ảnh có sẵn trong mẫu cần kiểm tra gì?|Sự phù hợp và quyền sử dụng|Chỉ số thứ tự|Màu ổ đĩa
Dùng mẫu có bảo đảm bài đủ kiến thức không?|Không|Luôn có|Chỉ khi nhiều trang
Bố cục mẫu không vừa nội dung nên làm gì?|Chọn bố cục khác hoặc chỉnh hợp lí|Thu chữ đến không đọc được|Cắt bỏ ý chính tùy ý
Muốn giữ mẫu gốc để dùng lại nên làm gì?|Lưu bài mới thành tệp riêng|Ghi đè bắt buộc|Xóa mẫu trước khi dùng
Tính nhất quán của mẫu giúp gì?|Người xem theo dõi dễ hơn|Tự kiểm mọi công thức|Tự ghi nguồn
Trước bàn giao bài từ mẫu cần rà gì?|Nội dung thừa, nguồn, bố cục và liên kết|Chỉ tên người tạo mẫu|Chỉ kích thước cửa sổ
Nếu không có mẫu phù hợp có thể làm gì?|Tự tạo bố cục nhất quán|Không thể làm trình chiếu|Dùng mẫu bất kì không sửa
`,'Chọn một bản mẫu, tạo bài bốn trang cho chủ đề tự chọn và lập danh sách nội dung mẫu đã thay hoặc bỏ.');
add(8,'informatics','Tin8 Bài8b: Phần mềm chỉnh sửa ảnh',computer8,['8b'],
'Ảnh số dạng điểm ảnh được cấu tạo bởi các pixel. Phần mềm chỉnh sửa ảnh có vùng làm việc, hộp công cụ và bảng quản lí lớp. Lưu dự án giữ khả năng sửa lớp; xuất ảnh tạo tệp để xem hoặc sử dụng. Tạo bản sao trước chỉnh và tôn trọng nguồn ảnh.',`
Ảnh điểm ảnh được tạo từ gì?|Các pixel|Các trang chiếu|Chỉ kí tự
Pixel biểu diễn điều gì tại một vị trí?|Màu của điểm ảnh|Tên tác giả|Mật khẩu tệp
Phóng quá lớn ảnh ít pixel thường thấy gì?|Răng cưa hoặc vỡ hạt|Tự thêm chi tiết thật|Luôn nét hơn
Lớp ảnh giúp làm gì?|Chỉnh các thành phần tương đối độc lập|Tự ghi nguồn|Tăng độ thật của mọi ảnh
Lưu tệp dự án nhiều lớp có ích gì?|Giữ khả năng chỉnh sửa sau|Luôn nhỏ nhất|Tự công khai ảnh
Xuất ảnh thường nhằm gì?|Tạo tệp dùng để xem hoặc chia sẻ|Xóa mọi bản gốc|Giữ mọi công cụ chỉnh đang mở
Mở ảnh từ nguồn lạ cần cân nhắc gì?|Nguồn tệp và quyền sử dụng|Chỉ hình xem trước|Chỉ màu tên tệp
Trước chỉnh ảnh gốc nên làm gì?|Tạo bản sao hoặc phiên bản mới|Ghi đè ngay không dự phòng|Xóa bản gốc
Vùng trong suốt khác vùng trắng thế nào?|Trong suốt cho thấy lớp phía dưới|Hai vùng luôn giống nhau|Trắng không có màu
Đọc tên công cụ trước thao tác giúp gì?|Chọn đúng chức năng cần dùng|Tự sửa mọi lỗi|Thay việc quan sát kết quả
`,'Mở một ảnh tự tạo, tạo hai lớp đơn giản, lưu dự án và xuất ảnh; so sánh hai tệp về khả năng sửa lại.');
add(8,'informatics','Tin8 Bài9b: Khung hình và kích thước ảnh',computer8,['9b'],
'Cắt ảnh thay khung hình bằng cách bỏ vùng ngoài; đổi kích thước thay số pixel hoặc kích thước hiển thị. Giữ tỉ lệ để tránh méo. Xoay và lật thay hướng ảnh; tăng số pixel không phục hồi được chi tiết chưa có trong ảnh gốc.',`
Cắt ảnh chủ yếu làm gì?|Bỏ phần ngoài vùng chọn|Chỉ đổi tên|Luôn thêm chi tiết
Ảnh 800×600 pixel có tỉ lệ nào?|4:3|3:4|16:9
Giảm đều ảnh 800×600 còn rộng 400 thì cao bao nhiêu?|300|600|200
Kéo rộng gấp đôi nhưng giữ chiều cao có nguy cơ gì?|Ảnh bị méo|Ảnh luôn nét hơn|Tự cắt đúng chủ thể
Tăng ảnh nhỏ thành rất lớn có phục hồi chi tiết thật không?|Không tự phục hồi|Luôn có|Chỉ cần đổi đuôi tệp
Xoay 90 độ thường làm gì với hướng ảnh?|Đổi hướng ngang dọc|Đổi người chụp|Xóa mọi màu
Lật ngang làm hình thay đổi thế nào?|Đảo trái phải|Đảo trên dưới duy nhất|Giữ nguyên mọi chữ
Ảnh có chữ sau lật ngang cần kiểm tra gì?|Chữ có bị đảo gương không|Chỉ tên thư mục|Chỉ dung lượng RAM
Muốn tập trung vào chủ thể có thể dùng thao tác nào?|Cắt khung phù hợp|Tăng nhiễu|Giảm tương phản hết mức
Trước xuất ảnh cần kiểm tra gì?|Kích thước, tỉ lệ và phần bị cắt|Chỉ ngày cài phần mềm|Chỉ biểu tượng chuột
`,'Chỉnh một ảnh tự chụp thành khung 4:3, tạo bản thu nhỏ giữ tỉ lệ, kiểm chủ thể không bị cắt mất phần cần thiết.');
add(8,'informatics','Tin8 Bài10b: Văn bản và hiệu ứng cho ảnh',computer8,['10b'],
'Chèn chữ trên lớp riêng giúp sửa nội dung và định dạng. Đặt chữ dễ đọc, không che thông tin cần giữ; hiệu ứng sáng, tương phản hoặc màu cần dùng có chủ đích. Ảnh chỉnh sửa phải giữ trung thực ngữ cảnh khi dùng làm bằng chứng.',`
Chèn chữ ở lớp riêng có lợi gì?|Sửa chữ mà ít ảnh hưởng nền|Tự kiểm chính tả tuyệt đối|Không cần lưu dự án
Chữ sáng trên vùng ảnh rất sáng thường cần gì?|Nền phụ hoặc tăng tương phản|Giảm tương phản nữa|Thu nhỏ hết mức
Tăng độ sáng tác động chủ yếu vào gì?|Mức sáng tối của ảnh|Tên tệp|Số lớp chữ
Tương phản liên quan đến gì?|Sự khác biệt vùng sáng và tối|Chỉ chiều rộng|Chỉ số trang
Hiệu ứng màu nên chọn theo gì?|Thông điệp và mục đích ảnh|Mọi hiệu ứng cùng lúc|Chỉ tên phần mềm
Chữ trên poster cần tránh điều gì?|Che chủ thể hoặc khó đọc|Có khoảng trống|Có tiêu đề rõ
Trước xuất ảnh có chữ nên kiểm gì?|Chính tả và thông tin|Chỉ tốc độ chuột|Chỉ số hiệu ứng
Chỉnh ảnh tài liệu làm mất thông tin gốc có rủi ro gì?|Gây hiểu sai nội dung|Luôn tăng tính xác thực|Tự bảo vệ bản quyền
Muốn bỏ một hiệu ứng thử nghiệm nên làm gì?|Hoàn tác hoặc chỉnh lớp phù hợp|Xóa bản gốc luôn|Đổi tên tài khoản
Ảnh minh họa đã ghép nên trình bày thế nào khi cần?|Nêu rõ tính chất chỉnh ghép|Giả làm ảnh sự kiện nguyên gốc|Xóa mọi nguồn
`,'Tạo poster từ ảnh tự vẽ, chữ riêng lớp và một hiệu ứng nhẹ; kiểm đọc được khi thu nhỏ và ghi rõ ảnh minh họa.');
add(8,'informatics','Tin8 Bài11b: Thực hành tổng hợp ảnh số',computer8,['11b'],
'Sản phẩm ảnh tổng hợp cần bản phác bố cục, tư liệu hợp lệ, các lớp có tên, chỉnh khung, chữ và hiệu ứng vừa đủ. Lưu dự án trước xuất, kiểm kích thước tệp, nội dung và quyền riêng tư. Nhận xét dựa trên mục đích truyền đạt và chất lượng hình.',`
Trước ghép ảnh nên chuẩn bị gì?|Bố cục và tư liệu phù hợp|Chỉ nhiều bộ lọc|Mật khẩu bạn
Đặt tên lớp có tác dụng gì?|Tìm và sửa đúng thành phần|Tự tăng độ phân giải|Thay việc ghi nguồn
Ghép hai ảnh khác kích thước cần kiểm gì?|Tỉ lệ và vị trí của từng ảnh|Chỉ tên ổ|Chỉ số trang
Vì sao cần chừa khoảng trống cho chữ?|Đảm bảo thông điệp dễ đọc|Để ảnh luôn nhỏ nhất|Để giấu nguồn
Tư liệu có mặt học sinh thật cần cân nhắc gì?|Sự đồng ý và phạm vi chia sẻ|Chỉ độ nét|Chỉ màu áo
Trước xuất nên lưu bản nào trước?|Bản dự án còn lớp|Chỉ ảnh chụp màn hình|Chỉ tệp tên rỗng
Định dạng xuất nên chọn theo gì?|Mục đích và nhu cầu trong suốt|Chỉ tên dài nhất|Ngẫu nhiên
Mở lại tệp xuất nhằm kiểm gì?|Hình hiển thị đúng và không thiếu nội dung|Mọi lớp còn sửa được luôn|Tự xác minh tác giả
Góp ý tốt cho poster nêu gì?|Vị trí chữ khó đọc và cách cải thiện|Chỉ chê người làm|Chỉ số lượt thích
Sản phẩm hoàn chỉnh cần lưu thêm thông tin gì?|Nguồn tư liệu và phiên bản|Mã xác thực tài khoản|Chuyện riêng người khác
`,'Tạo poster hoạt động trường bằng dữ liệu giả, giữ tệp dự án và bản xuất, kèm bảng nguồn tư liệu và hai góp ý đã sửa.');
add(8,'informatics','Tin8 Bài12: Từ thuật toán đến chương trình',computer8,['12'],
'Thuật toán mô tả các bước giải bài toán; chương trình biểu diễn những bước ấy bằng lệnh. Xác định đầu vào, đầu ra, chọn biến và khối lệnh, dự đoán rồi chạy thử. Mỗi cấu trúc tuần tự, rẽ nhánh hoặc lặp phải được chuyển đúng ý nghĩa.',`
Đầu vào bài tính diện tích hình chữ nhật là gì?|Chiều dài và chiều rộng|Diện tích đã tính|Tên phông
Đầu ra bài trên là gì?|Tích chiều dài và chiều rộng|Chỉ chiều dài|Chu vi luôn
Chuyển thuật toán thành chương trình cần gì?|Biểu diễn bước bằng lệnh phù hợp|Chỉ đổi tên tệp|Chỉ thêm ảnh
Khối lệnh nhập dữ liệu phục vụ bước nào?|Nhận đầu vào|Xuất kết quả|Dừng máy
Thứ tự nhập rồi tính rồi báo kết quả thuộc gì?|Tuần tự|Chỉ lặp|Chỉ ngẫu nhiên
Nếu dài 5, rộng 3 thì diện tích bằng gì?|15|16|8
Dữ liệu chiều dài âm cần xử lí thế nào?|Kiểm tra và báo không hợp lệ|Dùng như hình thật luôn|Đổi tên biến
Dự đoán kết quả trước chạy có ích gì?|Có căn cứ so với kết quả thật|Không cần thử nữa|Tự viết chương trình
Nếu lệnh cho kết quả khác thuật toán cần làm gì?|Đối chiếu từng bước và sửa|Giữ vì máy luôn đúng mục tiêu|Thêm lệnh bất kì
Chương trình đúng một ví dụ có bảo đảm đúng mọi đầu vào không?|Không|Luôn có|Chỉ khi chạy nhanh
`,'Viết thuật toán rồi lập chương trình tính diện tích, thử hai bộ số hợp lệ và một đầu vào không hợp lệ.');
add(8,'informatics','Tin8 Bài13: Biểu diễn dữ liệu',computer8,['13'],
'Biến lưu giá trị có thể thay đổi, hằng giữ giá trị theo quy ước. Dữ liệu số, chuỗi và logic được dùng phù hợp trong biểu thức. Cần phân biệt phép gán với so sánh, khởi tạo biến trước dùng và đặt tên có ý nghĩa.',`
Biến trong chương trình dùng để gì?|Lưu giá trị có thể thay đổi|Chỉ trang trí|Chỉ chứa tên phần mềm
Giá trị đúng hoặc sai thuộc kiểu nào?|Logic|Ảnh|Âm thanh
Dãy kí tự tên người thuộc kiểu nào?|Chuỗi|Số bắt buộc|Điều kiện lặp
Biến đếm thường cần khởi tạo khi nào?|Trước khi bắt đầu đếm|Chỉ sau kết thúc|Không bao giờ
Đặt x=2 rồi tăng x thêm 3 thì x bằng gì?|5|2|6
Biểu thức 4>7 có giá trị gì?|Sai|Đúng|11
Chuỗi "12" và số 12 có giống kiểu dữ liệu không?|Không|Luôn giống|Chỉ giống khi chữ đỏ
Tên biến nào rõ nghĩa cho số sách?|soSach|xKhongRo|abcxyz
Phép gán thay đổi gì?|Giá trị biến nhận|Tên mọi biến|Màu cửa sổ
Vì sao chọn kiểu dữ liệu phù hợp?|Phép toán có ý nghĩa với dữ liệu|Để mọi dữ liệu thành số|Để khỏi kiểm đầu vào
`,'Tạo bảng tên biến, ý nghĩa và kiểu cho bài tính tiền; theo dõi giá trị ba biến sau từng lệnh với dữ liệu giả.');
add(8,'informatics','Tin8 Bài14: Cấu trúc điều khiển',computer8,['14'],
'Tuần tự, rẽ nhánh và lặp điều khiển thứ tự thực hiện. Rẽ nhánh dựa vào biểu thức logic; lặp cần khởi tạo, cập nhật và điều kiện dừng. Đặt lệnh trong hoặc ngoài vòng lặp có thể tạo kết quả khác, nên ghi vết các lượt.',`
Nếu điểm>=5 thì báo đạt thuộc cấu trúc nào?|Rẽ nhánh|Chỉ tuần tự không điều kiện|Chỉ lưu tệp
Điểm bằng 5 với điều kiện điểm>=5 đi nhánh nào?|Đúng|Sai|Không có nhánh
Lặp 4 lần tăng tổng từ 0 thêm 2 được gì?|8|6|2
Lệnh đặt ngoài vòng lặp thường thực hiện thế nào?|Theo vị trí ngoài các lượt lặp|Luôn mỗi lượt|Không bao giờ chạy
Vòng lặp theo điều kiện cần gì để có thể dừng?|Điều kiện có thể thay đổi đến trạng thái dừng|Giữ nguyên điều kiện đúng mãi|Xóa biến đếm
Điều kiện x>0 và x<10 đúng với x nào?|5|0|10
Điều kiện x<0 hoặc x>10 đúng với x nào?|12|5|10
Phủ định của điều kiện đúng có giá trị gì?|Sai|Đúng|Không đổi
Lặp lại cho đến khi đạt đích cần kiểm tra gì?|Điều kiện đạt đích|Chỉ tên nhân vật|Chỉ âm nền
Vì sao ghi vết số lượt và biến?|Phát hiện sai điều kiện hoặc cập nhật|Để thay thế mọi kiểm thử|Để tự tạo ảnh
`,'Lập chương trình cộng các số từ 1 đến n với n nguyên dương nhỏ; ghi vết n=3 và kiểm điều kiện kết thúc.');
add(8,'informatics','Tin8 Bài15: Gỡ lỗi',computer8,['15'],
'Gỡ lỗi gồm tái hiện lỗi, xác định nguyên nhân, sửa và chạy lại. Lỗi cú pháp khác lỗi logic: chương trình có thể chạy nhưng sai mục tiêu. Dùng bộ thử có đầu vào, kết quả mong đợi và thực tế; kiểm cả giá trị biên để tránh bỏ sót điều kiện.',`
Chương trình chạy nhưng tính sai thường là loại lỗi nào?|Lỗi logic|Luôn lỗi phần cứng|Luôn lỗi mạng
Công thức chu vi viết dài*rộng là lỗi gì?|Sai thuật toán tính chu vi|Sai tên tệp|Không có lỗi
Tái hiện lỗi nghĩa là gì?|Chạy lại điều kiện gây lỗi|Xóa mọi dữ liệu|Đổi màu lệnh
Điều kiện đạt từ 5 trở lên nhưng dùng >5 sai ở đâu?|Trường hợp điểm bằng 5|Mọi điểm lớn hơn 5|Không có trường hợp nào
Kiểm thử cần ghi gì?|Đầu vào, dự kiến và kết quả thực|Chỉ tên người dùng|Chỉ số lần bấm
Sau sửa lỗi cần làm gì?|Chạy lại ca lỗi và ca liên quan|Kết luận ngay luôn|Xóa ca thử
Biến tổng không đặt lại trước lần chạy mới có thể ra sao?|Mang kết quả lần trước sang|Luôn bằng 0|Tự đổi thành ảnh
Thay nhiều chỗ cùng lúc gây khó gì?|Khó biết sửa nào tạo tác động|Luôn nhanh tìm nguyên nhân|Không cần thử lại
Theo dõi từng bước giúp thấy gì?|Giá trị biến và đường thực hiện|Chỉ màu màn hình|Mọi quyền tác giả
Không tìm thấy lỗi qua một ca thử có nghĩa gì?|Chưa có bằng chứng lỗi ở ca đó|Chương trình đúng tuyệt đối|Không cần ca biên
`,'Cho chương trình tính trung bình viết thiếu ngoặc, lập ba ca thử, ghi lỗi, sửa và so kết quả trước sau.');
add(8,'informatics','Tin8 Bài16: Tin học với nghề nghiệp',computer8,['16'],
'Tin học hỗ trợ nhiều nghề ngoài lĩnh vực công nghệ. Nghề nghiệp gắn với nhu cầu xử lí dữ liệu, giao tiếp và sáng tạo sản phẩm số; năng lực cần học suốt đời. Lựa chọn nghề dựa trên nhiệm vụ thực tế, sở thích và khả năng, không dựa định kiến giới.',`
Nghề nào có thể dùng bảng tính?|Nhân viên quản lí kho|Chỉ lập trình viên|Không nghề nào
Thiết kế đồ họa thường tạo sản phẩm gì?|Hình ảnh và bố cục truyền thông|Chỉ mã hệ điều hành|Chỉ bảng điểm
Lập trình viên làm nhiệm vụ nào?|Xây dựng và kiểm thử chương trình|Chỉ thay bàn phím|Chỉ gõ lại văn bản
Giáo viên dùng công nghệ có thể làm gì?|Chuẩn bị học liệu và theo dõi học tập|Không cần kiến thức môn|Thay mọi tương tác con người
An toàn thông tin cần trong nghề nào?|Nhiều nghề xử lí dữ liệu số|Chỉ nghề sửa máy|Không cần ở văn phòng
Chọn nghề có nên dựa vào giới tính không?|Không, cần xem năng lực và sở thích|Có, mọi nghề chia cứng|Chỉ theo quảng cáo
Vì sao cần học công nghệ liên tục?|Công cụ và nhiệm vụ có thể thay đổi|Để bỏ kiến thức nền|Để chỉ chạy theo tên mới
Thông tin nghề đáng tin cần có gì?|Nhiệm vụ và yêu cầu được xác minh|Chỉ lời hứa lương cao|Chỉ ảnh quảng cáo
Hồ sơ trải nghiệm nghề nên ghi gì?|Việc đã thử và điều đã học|Thành tích bịa|Dữ liệu riêng người khác
Kĩ năng chung có ích trong công việc số là gì?|Hợp tác và giải quyết vấn đề|Chỉ thuộc tên ứng dụng|Chỉ làm một mình
`,'Tìm hiểu hai nghề có dùng công nghệ từ nguồn phù hợp, so nhiệm vụ và thử một sản phẩm nhỏ bằng dữ liệu giả.');

// Tin học 9: cả nhánh quản lí tài chính (a) và biên tập video (b).
add(9,'informatics','Tin9 Bài1: Thế giới kĩ thuật số',computer9,['1'],
'Bộ xử lí hiện diện trong nhiều thiết bị, không chỉ máy tính cá nhân. Thiết bị số tiếp nhận, xử lí, lưu và trao đổi dữ liệu để hỗ trợ hoạt động. Hiệu quả phụ thuộc thiết kế và cách dùng; cần cân nhắc an toàn, riêng tư và khả năng tiếp cận.',`
Thiết bị nào có thể chứa bộ xử lí?|Máy giặt điều khiển điện tử|Bàn gỗ thường|Thước giấy
Bộ xử lí thực hiện vai trò chính nào?|Thực hiện lệnh và xử lí dữ liệu|Chỉ làm vỏ máy|Chỉ dẫn điện không điều khiển
Cảm biến trong hệ thống tưới nhận gì?|Dữ liệu môi trường|Bản in giấy|Mật khẩu người dùng bắt buộc
Thiết bị thông minh có thể phản hồi theo gì?|Dữ liệu và chương trình điều khiển|Chỉ tên sản phẩm|Màu vỏ
Ví dụ chuyển đổi số trong thư viện là gì?|Tra cứu và quản lí mượn bằng dữ liệu số|Chỉ sơn lại tường|Chỉ thay bàn ghế
Dữ liệu cá nhân từ thiết bị số cần được gì?|Bảo vệ theo mục đích sử dụng|Công khai mọi lúc|Bán không cần xem xét
Thiết bị số có bảo đảm mọi quyết định đúng không?|Không|Luôn có|Chỉ khi có màn hình
Phụ thuộc hoàn toàn một hệ thống có rủi ro gì?|Gián đoạn khi hệ thống lỗi|Không còn nhu cầu dự phòng|Mọi lỗi tự sửa
Khả năng tiếp cận công nghệ liên quan đến gì?|Người có nhu cầu khác nhau dùng được|Chỉ màu thiết bị|Chỉ giá cao
Đánh giá tác động công nghệ nên xét gì?|Lợi ích và rủi ro trong bối cảnh|Chỉ tốc độ|Chỉ quảng cáo
`,'Vẽ sơ đồ đầu vào, xử lí và đầu ra của một thiết bị số quen thuộc; nêu một lợi ích và một rủi ro cần quản lí.');
add(9,'informatics','Tin9 Bài2: Thông tin trong giải quyết vấn đề',computer9,['2'],
'Thông tin có chất lượng cần chính xác, cập nhật, đầy đủ và dùng được cho nhiệm vụ. Trước quyết định phải xác định điều cần biết, nguồn và tiêu chí. Một thông tin đúng nhưng sai thời điểm hoặc thiếu điều kiện vẫn có thể dẫn tới quyết định không phù hợp.',`
Chọn tuyến đi hôm nay cần ưu tiên dữ liệu nào?|Tình trạng đường cập nhật|Bản tin nhiều năm trước|Ảnh không rõ địa điểm
Tính chính xác đề cập điều gì?|Thông tin phản ánh đúng sự việc|Thông tin có nhiều màu|Tệp có tên ngắn
Tính đầy đủ giúp tránh điều gì?|Bỏ sót điều kiện quan trọng|Mọi nguồn khác nhau|Mọi bảng dài
Tính sử dụng được gắn với gì?|Phù hợp mục đích giải quyết vấn đề|Chỉ dung lượng lớn|Chỉ miễn phí
Bảng giá thiếu đơn vị có hạn chế gì?|Khó so sánh đúng chi phí|Luôn rẻ hơn|Không ảnh hưởng
Thông báo không có ngày có thể khó đánh giá gì?|Tính cập nhật|Màu chữ|Độ dài từ
Cần chọn hoạt động nhóm nên thu thập gì?|Thời gian, nguồn lực và nhu cầu liên quan|Chỉ số lượt thích|Mọi chuyện riêng của bạn
Thông tin đúng nhưng không liên quan có giúp quyết định trực tiếp không?|Thường không|Luôn có|Chỉ khi viết dài
Thiếu điều kiện áp dụng của một khuyến nghị gây rủi ro gì?|Áp dụng sai bối cảnh|Tự tăng độ đầy đủ|Không thể sai
Trước quyết định nên làm gì với căn cứ chưa rõ?|Xác minh hoặc ghi rõ giới hạn|Xem như chắc chắn|Giấu nguồn
`,'Lập bảng thông tin cần có để chọn hoạt động lớp giả định; đánh giá từng mục theo độ chính xác, cập nhật, đầy đủ và hữu ích.');
add(9,'informatics','Tin9 Bài3: Thực hành đánh giá chất lượng thông tin',computer9,['3'],
'Đánh giá thông tin bằng câu hỏi có thể kiểm tra: tác giả là ai, dữ liệu khi nào, có bằng chứng và phù hợp phạm vi nào. Đối chiếu nhiều nguồn độc lập, ghi điểm còn thiếu. Kết luận có mức tin cậy và không biến quảng cáo thành bằng chứng.',`
So hai nguồn về chi phí chuyến đi cần thống nhất gì?|Thời điểm, đơn vị và phạm vi|Chỉ phông chữ|Chỉ thứ tự xuất hiện
Nguồn ghi rõ phương pháp có lợi gì?|Có thể xem dữ liệu được tạo thế nào|Bảo đảm không có sai sót|Không cần đọc kết quả
Hai trang chép cùng một tin có phải hai bằng chứng độc lập không?|Không nhất thiết|Luôn phải|Chỉ khi khác màu
Kiểm tra tác giả nhằm đánh giá gì?|Năng lực, trách nhiệm và mục đích nguồn|Chỉ số kí tự tên|Chỉ ảnh đại diện
Số liệu khảo sát 20 người có đại diện mọi học sinh không?|Không thể tự kết luận như vậy|Luôn đại diện|Chỉ cần biểu đồ tròn
Tin bán hàng hứa hiệu quả tuyệt đối cần làm gì?|Tìm bằng chứng đáng tin và điều kiện|Tin ngay vì mạnh mẽ|Chỉ xem lượt mua
Nguồn mới hơn có luôn chính xác hơn không?|Không|Luôn có|Chỉ khi có video
Phát hiện dữ liệu thiếu ngày nên ghi gì?|Hạn chế về tính cập nhật|Nguồn chắc chắn sai mọi thứ|Ngày tự đoán
Bảng đánh giá nên có cột nào?|Tiêu chí, bằng chứng và nhận xét|Chỉ cảm xúc|Chỉ màu trang
Kết luận hợp lí khi bằng chứng chưa đủ là gì?|Chưa đủ căn cứ quyết định|Chắc chắn đúng|Chắc chắn sai mọi trường hợp
`,'Đánh giá ba nguồn cho một quyết định giả định, ghi bằng chứng cho từng tiêu chí và chọn nguồn dùng được cùng giới hạn còn lại.');
add(9,'informatics','Tin9 Bài4: Sử dụng dịch vụ Internet có trách nhiệm',computer9,['4'],
'Sử dụng Internet phải tôn trọng quyền riêng tư, quyền tác giả và quyền lợi người khác. Không truy cập trái phép, mạo danh, phát tán dữ liệu riêng hay nội dung gây hại. Gặp tình huống pháp lí cụ thể cần xem quy định hiện hành từ nguồn chính thức và tìm người có trách nhiệm hỗ trợ.',`
Biết mật khẩu bạn có đồng nghĩa được phép vào tài khoản không?|Không|Luôn có|Chỉ cần không đổi mật khẩu
Đăng thông tin riêng của người khác cần cân nhắc gì?|Quyền riêng tư và sự cho phép phù hợp|Chỉ lượt xem|Chỉ dung lượng tệp
Tải phần mềm lậu có rủi ro gì?|Vi phạm quyền sử dụng và nguy cơ mã độc|Luôn an toàn vì miễn phí|Tự có giấy phép
Gửi liên kết giả để lấy mật khẩu là hành vi gì?|Lừa lấy thông tin truy cập|Hỗ trợ tài khoản hợp lệ|Sao lưu dữ liệu
Dùng tài liệu số hợp lệ cần kiểm gì?|Quyền sử dụng và điều kiện ghi công|Chỉ tên tệp|Chỉ màu bìa
Thấy tài khoản giả mạo mình nên làm gì?|Lưu bằng chứng, báo cáo và tìm hỗ trợ|Giả mạo lại người khác|Đăng dữ liệu riêng nghi phạm
Nội dung gây hại có nên chuyển tiếp để đùa không?|Không|Có nếu trong nhóm kín|Có nếu không viết thêm
Điều khoản dịch vụ cần được gì trước sử dụng?|Đọc phần liên quan quyền và trách nhiệm|Bỏ qua mọi lúc|Tự coi không có giá trị
Muốn khẳng định quy định pháp lí cụ thể cần tra đâu?|Nguồn chính thức hiện hành|Chỉ lời kể không nguồn|Chỉ quảng cáo
Khi gặp sự cố có dấu hiệu vi phạm nên tìm ai hỗ trợ?|Người lớn hoặc đơn vị có trách nhiệm|Tài khoản lạ đòi tiền|Bất kì người xin mã xác thực
`,'Phân tích tình huống giả về chia sẻ ảnh trái phép: xác định hành vi, dữ liệu cần bảo vệ và cách tìm hỗ trợ, không tự kết luận chế tài.');
add(9,'informatics','Tin9 Bài5: Tìm hiểu phần mềm mô phỏng',computer9,['5'],
'Phần mềm mô phỏng biểu diễn một hệ thống hoặc hiện tượng bằng mô hình. Người dùng thay tham số để quan sát kết quả, thử tình huống khó làm trực tiếp. Mô hình có giả định và giới hạn; kết quả mô phỏng cần được giải thích trong phạm vi đó.',`
Mô phỏng dùng để làm gì?|Khảo sát hệ thống qua mô hình|Luôn thay mọi thí nghiệm thật|Chỉ làm hình trang trí
Tham số mô phỏng là gì?|Giá trị đầu vào có thể điều chỉnh|Tên người dùng luôn|Mật khẩu ứng dụng
Thay một tham số mỗi lần giúp gì?|Nhận biết tác động của thay đổi đó|Bảo đảm mô hình hoàn hảo|Tự xác minh mọi lí thuyết
Mô phỏng có lợi với tình huống nguy hiểm thế nào?|Cho thử an toàn trong môi trường ảo|Cho phép tự làm nguy hiểm ngoài đời|Xóa mọi rủi ro thật
Kết quả mô phỏng phụ thuộc vào gì?|Mô hình và tham số|Chỉ màu nền|Chỉ độ dài tên tệp
Mô hình giản lược nghĩa là gì?|Bỏ bớt một số yếu tố thực tế|Không có ý nghĩa|Luôn giống thật tuyệt đối
Quan sát đồ thị trong mô phỏng cần đọc gì?|Trục, đơn vị và điều kiện|Chỉ màu đường|Chỉ biểu tượng
Trước thử nghiệm nên có gì?|Câu hỏi và dự đoán|Kết luận chắc chắn|Mọi tham số ngẫu nhiên
Mô phỏng khác trò xem video thụ động ở điểm nào?|Có thể tương tác với mô hình|Luôn có âm thanh|Luôn công khai dữ liệu
Kết quả trái dự đoán nên làm gì?|Kiểm thao tác, giả định và giải thích|Sửa số cho giống dự đoán|Giấu kết quả
`,'Chọn mô phỏng học tập phù hợp, nêu câu hỏi, hai tham số có thể thay và một giới hạn của mô hình.');
add(9,'informatics','Tin9 Bài6: Thực hành khai thác mô phỏng',computer9,['6'],
'Thực hành mô phỏng theo chu trình: đặt câu hỏi, dự đoán, thiết lập điều kiện, thay tham số có kiểm soát, ghi kết quả và kết luận. Lặp lại để kiểm tra tính nhất quán; lưu bảng dữ liệu và ảnh minh chứng phù hợp, không sửa kết quả trái giả thuyết.',`
Bước đầu của một thử nghiệm mô phỏng nên là gì?|Xác định câu hỏi cần khảo sát|Chọn kết luận trước|Chụp ảnh màn hình trống
Muốn so sánh tác động của một biến cần giữ gì?|Các điều kiện khác nhất quán|Mọi tham số đều đổi|Không ghi điều kiện
Nút đặt lại hữu ích khi nào?|Khôi phục điều kiện ban đầu để so sánh|Muốn xóa nguồn|Muốn tăng độ chính xác chắc chắn
Bảng kết quả cần có gì?|Tham số, kết quả và đơn vị|Chỉ màu biểu tượng|Chỉ cảm nhận
Đọc sai đơn vị trên trục gây điều gì?|Diễn giải sai kết quả|Không ảnh hưởng|Tự cân bằng dữ liệu
Lặp thử cùng điều kiện nhằm gì?|Kiểm kết quả và thao tác nhất quán|Làm số liệu đúng ý muốn|Bỏ qua giới hạn mô hình
Ảnh minh chứng nên cho thấy gì?|Thiết lập và kết quả cần kiểm|Mọi dữ liệu riêng|Chỉ hình nền
Nếu mô phỏng không cho chỉnh tham số cần gì?|Ghi giới hạn và đổi cách khảo sát phù hợp|Bịa kết quả|Khẳng định đã thử
Kết luận nên gắn với gì?|Dữ liệu và phạm vi đã khảo sát|Mọi tình huống thực tế|Chỉ dự đoán ban đầu
Sau mô phỏng có thể đề xuất gì?|Cách kiểm thêm bằng nguồn hoặc thực nghiệm phù hợp|Tự làm thí nghiệm nguy hiểm|Bỏ mọi câu hỏi mới
`,'Thực hiện ba lượt mô phỏng với một tham số thay đổi, lưu bảng kết quả và viết kết luận chỉ trong phạm vi đã thử.');
add(9,'informatics','Tin9 Bài7: Trình bày thông tin khi hợp tác',computer9,['7'],
'Trao đổi hợp tác cần thông tin rõ, đúng người nhận và cập nhật. Sơ đồ tư duy nêu quan hệ ý, bảng hỗ trợ so sánh, biểu đồ mô tả dữ liệu; chọn hình thức theo nhiệm vụ. Phân quyền xem hoặc sửa, ghi nguồn và quản lí phiên bản giúp nhóm phối hợp.',`
So sánh ba phương án theo cùng tiêu chí nên dùng gì?|Bảng so sánh|Chỉ ảnh nền|Đoạn chữ không phân tách
Sơ đồ tư duy phù hợp biểu diễn gì?|Các ý và quan hệ quanh chủ đề|Mọi số liệu chi tiết bắt buộc|Mật khẩu nhóm
Biểu đồ nên dùng khi cần gì?|Làm rõ dữ liệu và xu hướng|Thay mọi bằng chứng|Giấu đơn vị
Tài liệu nhóm cần xác định gì?|Người phụ trách và phiên bản|Chỉ màu tiêu đề|Chỉ số lượt mở
Người chỉ cần đọc nên được quyền nào?|Xem|Sửa mọi nội dung mặc định|Chủ sở hữu bắt buộc
Nhận xét góp ý nên làm gì?|Gắn đúng nội dung và nêu lí do|Xóa bài người khác không giải thích|Chỉ nhắn riêng không dấu vết mọi lúc
Liên kết tài liệu chia sẻ cần kiểm gì?|Đúng tệp và đúng quyền người nhận|Chỉ dài hay ngắn|Chỉ màu chữ
Thông tin cập nhật cần thể hiện gì?|Ngày hoặc phiên bản khi cần|Mọi chuyện riêng|Chỉ cỡ chữ
Vì sao nhóm thống nhất quy ước đặt tên?|Tránh nhầm bản và dễ tìm|Tự kiểm dữ liệu|Không cần phân công
Hình thức trực quan tốt phải ưu tiên gì?|Người xem hiểu đúng thông điệp|Càng phức tạp càng tốt|Càng nhiều hiệu ứng càng tốt
`,'Thiết kế một bảng phân công giả, chọn quyền chia sẻ phù hợp cho thành viên và người góp ý; nêu quy ước cập nhật.');
add(9,'informatics','Tin9 Bài8: Thực hành công cụ trực quan hợp tác',computer9,['8'],
'Dùng công cụ trực quan để nhóm cùng xây dựng nội dung: tạo cấu trúc, thêm văn bản, hình và liên kết có nguồn; chia sẻ đúng quyền, thu góp ý và chỉnh sửa. Kiểm đường dẫn, thứ bậc ý, chữ đọc được và khả năng mở của người nhận.',`
Trước tạo sơ đồ nhóm cần thống nhất gì?|Chủ đề và cấu trúc ý chính|Chỉ màu nhánh|Chỉ tên ứng dụng
Nhánh con nên có quan hệ nào với nhánh cha?|Giải thích hoặc triển khai ý cha|Không liên quan|Chỉ lặp y nguyên tiêu đề
Liên kết đính kèm nên dẫn tới đâu?|Tư liệu đúng nội dung và được phép dùng|Tệp riêng không được chia sẻ|Trang quảng cáo bất kì
Phân quyền sửa cho nhóm cần cân nhắc gì?|Ai thực sự cần chỉnh nội dung|Mọi người trên Internet|Chỉ số lượt xem
Kiểm từ tài khoản người nhận giúp phát hiện gì?|Thiếu quyền truy cập|Mọi sai sót kiến thức|Tự sửa sơ đồ
Nhận góp ý mâu thuẫn nên làm gì?|Đối chiếu mục tiêu và bằng chứng|Xóa người góp ý|Chọn ngẫu nhiên
Ảnh trong sơ đồ cần gì để hữu ích?|Phù hợp ý và có nguồn hợp lệ|Chỉ dung lượng lớn|Càng nhiều càng tốt
Xuất bản xem cố định có lợi gì?|Người nhận xem bố cục nhất quán|Thay quyền sửa bản gốc|Tự xác minh mọi nguồn
Chỉnh nhiều người cùng lúc cần quy ước gì?|Vùng việc và cách ghi thay đổi|Mọi người xóa nhau|Không cần tên phiên bản
Tiêu chí tự kiểm sản phẩm trực quan gồm gì?|Mạch ý, độ đọc và liên kết hoạt động|Chỉ số nhánh|Chỉ màu nền
`,'Làm sơ đồ kế hoạch hoạt động nhóm giả, gắn hai nguồn, thực hiện một vòng nhận xét và kiểm quyền mở bằng vai trò người đọc.');
add(9,'informatics','Tin9 Bài9a: Xác thực dữ liệu',computer9,['9a'],
'Xác thực dữ liệu giới hạn đầu vào theo quy tắc như số trong khoảng, ngày hoặc danh sách lựa chọn. Thông báo nhập và cảnh báo lỗi giúp người dùng nhập đúng. Quy tắc giảm lỗi nhưng không chứng minh dữ liệu phản ánh sự thật; cần thử giá trị hợp lệ, biên và sai.',`
Xác thực dữ liệu nhằm làm gì?|Hạn chế đầu vào không theo quy tắc|Chứng minh dữ liệu luôn đúng thực tế|Tự tạo mọi công thức
Cột tháng nên giới hạn số nguyên trong khoảng nào?|1 đến 12|0 đến 100|Mọi số âm
Danh sách chọn phù hợp với dữ liệu nào?|Nhóm chi tiêu đã quy định|Mọi lời mô tả tự do|Ảnh bất kì
Quy tắc số nguyên 1 đến 12 nhận giá trị nào?|12|12.5|0
Giá trị 1 trong quy tắc 1 đến 12 thuộc ca thử nào?|Biên hợp lệ|Luôn lỗi|Ngoài khoảng
Thông báo lỗi nên viết thế nào?|Nêu định dạng hoặc khoảng cần nhập|Chỉ ghi sai mà không hướng dẫn|Tiết lộ mật khẩu
Một số đúng quy tắc nhưng nhập nhầm thực tế có thể xảy ra không?|Có|Không bao giờ|Chỉ khi không có màu
Áp dụng quy tắc cần chọn phạm vi nào?|Các ô nhập dữ liệu tương ứng|Mọi ô kể cả kết luận tùy ý|Chỉ tên trang
Sau tạo quy tắc nên thử gì?|Đầu vào hợp lệ và không hợp lệ|Chỉ bấm lưu|Chỉ đổi phông
Danh sách hạng mục đổi thì cần kiểm gì?|Nguồn danh sách và quy tắc liên quan|Chỉ tên tệp|Chỉ số biểu đồ
`,'Tạo bảng tài chính giả, giới hạn tháng 1–12 và nhóm chi theo danh sách; thử ít nhất bốn đầu vào gồm hai ca biên.');
add(9,'informatics','Tin9 Bài10a: Hàm COUNTIF',computer9,['10a'],
'COUNTIF(range,criteria) đếm các ô đáp ứng một điều kiện. Vùng phải bao gồm đúng bản ghi; tiêu chí văn bản hoặc toán tử so sánh đặt trong dấu nháy theo cú pháp phần mềm. Phân biệt đếm bản ghi với cộng số tiền; kiểm thủ công trên bảng nhỏ.',`
COUNTIF thực hiện nhiệm vụ gì?|Đếm ô thỏa một điều kiện|Cộng mọi giá trị|Tìm trung bình có trọng số
A1:A4 là A,B,A,C thì COUNTIF(A1:A4,"A") bằng gì?|2|3|1
A1:A4 là 2,5,8,5 thì COUNTIF(A1:A4,5) bằng gì?|2|5|20
A1:A4 là 2,5,8,5 thì COUNTIF(A1:A4,">5") bằng gì?|1|3|2
Với 2,5,8,5 thì COUNTIF(A1:A4,">=5") bằng gì?|3|1|4
Tiêu chí văn bản trong công thức thường đặt thế nào?|Trong dấu nháy kép|Trong màu đỏ|Chỉ viết vào tên tệp
Đếm số khoản loại Ăn uống cần chọn vùng nào?|Cột loại khoản|Chỉ cột số tiền|Chỉ dòng tổng
COUNTIF không gặp ô phù hợp trả gì?|0|Lỗi bắt buộc|1
Đếm số giao dịch khác cộng tổng tiền ở điểm nào?|Đếm số ô, không cộng giá trị tiền|Hai kết quả luôn bằng nhau|COUNTIF luôn trả tiền
Trước tin kết quả COUNTIF nên kiểm gì?|Phạm vi và tiêu chí so với dữ liệu|Chỉ màu ô|Chỉ tên tác giả
`,'Đếm giao dịch từng loại trong bảng giả tám dòng bằng COUNTIF, rồi gạch từng dòng tương ứng để đối chiếu thủ công.');
add(9,'informatics','Tin9 Bài11a: Hàm SUMIF',computer9,['11a'],
'SUMIF(range,criteria,sum_range) cộng giá trị ở các dòng có ô điều kiện phù hợp. Vùng điều kiện và vùng cộng cần tương ứng dòng. Nếu bỏ vùng cộng, hàm cộng trên chính vùng điều kiện; cần kiểm số lưu dạng văn bản và tránh tính dòng tổng.',`
SUMIF dùng để làm gì?|Tính tổng theo một điều kiện|Đếm mọi dòng có chữ|Sắp xếp bảng
Loại A,B,A có tiền 10,20,30 thì tổng loại A bằng gì?|40|2|60
Loại A,B,A có tiền 10,20,30 thì tổng loại B bằng gì?|20|1|40
Vùng điều kiện khi cộng tiền theo loại là gì?|Cột loại khoản|Chỉ cột ngày|Chỉ ô tiêu đề
Vùng cộng khi cộng tiền theo loại là gì?|Cột số tiền tương ứng|Cột tên khoản|Chỉ tên trang
Vì sao hai vùng cần tương ứng dòng?|Mỗi điều kiện phải ghép đúng giá trị cộng|Để có cùng màu|Để bỏ cần dữ liệu
Không có dòng thỏa điều kiện thì tổng bằng gì?|0|1|Mọi tiền trong bảng
SUMIF(A1:A3,">5") với 2,6,8 bằng bao nhiêu?|14|2|16
Số tiền lưu thành văn bản cần kiểm gì?|Kiểu dữ liệu trước dùng kết quả|Chỉ màu ô|Chỉ cỡ chữ
Cộng cả dòng tổng vào dữ liệu có nguy cơ gì?|Tính lặp giá trị|Tự loại trừ luôn|Tăng độ chính xác
`,'Lập bảng giả ba loại chi, dùng SUMIF tính tổng từng loại và đối chiếu tổng các loại với tổng toàn bảng.');
add(9,'informatics','Tin9 Bài12a: Hàm IF',computer9,['12a'],
'IF(logical_test,value_if_true,value_if_false) trả một trong hai kết quả theo điều kiện. Xác định rõ ngưỡng, dấu so sánh và cách xử lí bằng ngưỡng; văn bản kết quả thường đặt trong nháy kép. Kiểm ba ca dưới, bằng và trên ngưỡng.',`
Hàm IF lựa chọn kết quả dựa vào gì?|Điều kiện logic|Màu nền|Tên người mở tệp
IF(7>=5,"Đạt","Chưa đạt") trả gì?|Đạt|Chưa đạt|7
IF(5>5,"Có","Không") trả gì?|Không|Có|5
Muốn bằng ngưỡng cũng đạt cần dùng dấu nào?|>=|>|<
IF(3<2,10,20) trả số nào?|20|10|3
Văn bản kết quả thường viết thế nào?|Trong nháy kép|Trong tên trang|Luôn không dấu nháy
Chi 120, ngân sách 100, điều kiện chi>ngân sách là gì?|Đúng|Sai|Không so được
Muốn báo vượt khi chi lớn hơn ngân sách nên kiểm gì?|Chi>ngân sách|Chi<ngân sách|Chi=0 duy nhất
Vì sao thử trường hợp bằng ngưỡng?|Dễ phát hiện sai dấu so sánh|Để bỏ ca khác|Để tăng tiền
IF có tự kiểm dữ liệu nhập đúng thực tế không?|Không|Luôn có|Chỉ khi dùng chữ Đạt
`,'Dùng IF báo trong hoặc vượt ngân sách giả; thử chi thấp hơn, bằng và cao hơn ngân sách, giải thích dấu so sánh.');
add(9,'informatics','Tin9 Bài13a: Bảng tính tài chính gia đình',computer9,['13a'],
'Bảng tài chính cần ghi ngày, nội dung, loại thu chi và số tiền bằng dữ liệu giả khi luyện tập. Xác thực đầu vào, COUNTIF đếm khoản, SUMIF tổng hợp loại và IF cảnh báo theo ngưỡng. Đối chiếu thu trừ chi với số dư, bảo vệ thông tin và kiểm trước chia sẻ.',`
Số dư cuối kì tính theo công thức nào?|Số dư đầu + thu - chi|Thu + chi|Số dư đầu - thu + chi
Đầu kì 100, thu 50, chi 70 thì cuối kì bằng gì?|80|220|20
Cột số tiền nên có gì?|Kiểu số và đơn vị nhất quán|Mọi ô là ảnh|Đơn vị tùy dòng không ghi
COUNTIF trong bảng có thể dùng để gì?|Đếm số khoản theo loại|Cộng tổng tiền mọi loại|Đổi ngày giao dịch
SUMIF trong bảng có thể dùng để gì?|Cộng số tiền theo nhóm|Đếm số chữ trong tên|Tự phân quyền tệp
IF trong bảng có thể dùng để gì?|Cảnh báo khi chi vượt ngưỡng|Tự nhập mọi hóa đơn|Tự xác minh giao dịch
Nhập cùng một giao dịch hai lần gây gì?|Tổng thu hoặc chi bị tính trùng|Không ảnh hưởng|Tự được loại bỏ luôn
Bảng học tập nên dùng dữ liệu nào?|Giả định hoặc đã ẩn thông tin riêng|Số tài khoản thật của gia đình|Mã xác thực ngân hàng
Số dư không khớp cần kiểm gì?|Dữ liệu thiếu, trùng và công thức|Chỉ màu tiêu đề|Chỉ số phông
Trước chia sẻ cần rà gì?|Thông tin riêng, phạm vi và quyền truy cập|Chỉ độ rộng cột|Chỉ tên ứng dụng
`,'Hoàn thiện bảng tài chính giả mười giao dịch, kiểm tổng theo loại và số dư, thử một giao dịch sai quy tắc và một trường hợp vượt ngưỡng.');
add(9,'informatics','Tin9 Bài9b: Chức năng phần mềm làm video',computer9,['9b'],
'Phần mềm làm video tổ chức tư liệu trong thư viện và trên dòng thời gian. Các lớp hoặc rãnh chứa hình, âm thanh và chữ; cắt, tách, sắp xếp, chuyển cảnh và điều chỉnh âm lượng tạo sản phẩm. Tệp dự án khác video xuất và có thể phụ thuộc tệp nguồn.',`
Dòng thời gian dùng để làm gì?|Sắp tư liệu theo thời điểm phát|Chỉ lưu mật khẩu|Chỉ đổi tên thư mục
Thư viện tư liệu chứa gì?|Các tệp nguồn đã nhập vào dự án|Chỉ video đã xuất|Chỉ lịch sử đăng nhập
Rãnh âm thanh phục vụ gì?|Bố trí và chỉnh âm thanh|Chỉ tăng độ sáng|Chỉ cắt khung ảnh
Tách một đoạn video tạo gì?|Hai phần có thể chỉnh riêng|Hai máy quay|Bản quyền mới
Chuyển cảnh tác động vào đâu?|Đoạn nối giữa các cảnh|Mọi tệp gốc|Chỉ tên người dựng
Tệp dự án khác video xuất thế nào?|Lưu cấu trúc dựng để chỉnh tiếp|Luôn phát được như video cuối|Không cần nguồn bao giờ
Di chuyển tệp nguồn có thể gây gì?|Dự án mất liên kết nguồn|Tự tăng độ nét|Tự xóa mọi đoạn thừa
Xem trước giúp kiểm gì?|Mạch hình, tiếng và thời gian|Tự xác nhận quyền âm nhạc|Mọi lỗi tự sửa
Tiêu đề trong video thường nằm ở đâu?|Lớp chữ trên hình|Chỉ tên ổ đĩa|Chỉ tệp âm thanh
Chọn phần mềm cần xét gì?|Chức năng và khả năng thiết bị|Chỉ biểu tượng đẹp|Chỉ số quảng cáo
`,'Tạo dự án thử với hai ảnh tự vẽ và một đoạn âm thanh được phép, xác định thư viện, dòng thời gian và các rãnh.');
add(9,'informatics','Tin9 Bài10b: Chuẩn bị dữ liệu và dựng video',computer9,['10b'],
'Chuẩn bị video gồm mục tiêu, người xem, kịch bản và bảng phân cảnh với hình, lời, âm thanh, thời lượng. Tư liệu cần đủ quyền sử dụng, đặt tên và lưu cùng thư mục dự án. Chọn tỉ lệ khung hình nhất quán, dựng bản thô theo mạch kể trước thêm hiệu ứng.',`
Bảng phân cảnh ghi những gì?|Cảnh, hình, lời và thời lượng dự kiến|Chỉ mật khẩu máy|Chỉ số lượt xem mong muốn
Mục tiêu video giúp chọn gì?|Nội dung và cách kể phù hợp|Chỉ dung lượng ổ|Chỉ tên định dạng
Tư liệu nên lưu thế nào?|Thư mục rõ và tên dễ nhận biết|Rải ngẫu nhiên rồi xóa nguồn|Chỉ ở thùng rác
Ảnh của người khác cần kiểm tra gì?|Quyền sử dụng và ghi công|Chỉ độ đẹp|Chỉ màu
Tỉ lệ 16:9 thể hiện gì?|Quan hệ chiều rộng với chiều cao|Thời lượng 16 phút 9 giây|Số cảnh bắt buộc
Trộn ảnh dọc và ngang cần xử lí gì?|Bố cục khung không méo hoặc mất ý|Kéo méo cho đầy bằng mọi giá|Xóa mọi ảnh dọc
Bản dựng thô ưu tiên điều gì?|Thứ tự và thời lượng nội dung|Mọi bộ lọc cùng lúc|Chỉ hiệu ứng chữ
Thu lời thuyết minh cần ưu tiên gì?|Lời rõ và ít tạp âm|Nhạc che hết giọng|Âm lượng luôn cực đại
Video 3 cảnh mỗi cảnh 8 giây, chưa tính chồng cảnh, dài bao lâu?|24 giây|11 giây|8 giây
Thiếu tư liệu cho một cảnh nên làm gì?|Bổ sung hợp lệ hoặc sửa kịch bản|Lấy tệp bất kì không phép|Giả đã quay
`,'Viết kịch bản video 30–60 giây về hoạt động giả, lập bảng tư liệu và dựng bản thô bằng ảnh tự tạo.');
add(9,'informatics','Tin9 Bài11b: Dựng video theo kịch bản',computer9,['11b'],
'Dựng theo kịch bản bằng cách nhập tư liệu, sắp thứ tự, cắt phần thừa và đặt thời lượng từng cảnh. Đồng bộ lời và hình, căn điểm chuyển cảnh theo nội dung. Giữ bản dự án và các nguồn; kiểm bản dựng thô trước tinh chỉnh.',`
Cảnh mở đầu nên đáp ứng gì?|Giới thiệu chủ đề theo kịch bản|Chứa mọi chi tiết cuối|Chỉ màn hình trống dài
Tư liệu nhập vào chưa có trên dòng thời gian thì cần làm gì?|Đưa đoạn cần dùng vào dòng thời gian|Xuất ngay luôn|Xóa dự án
Cắt phần im lặng đầu bản thu nhằm gì?|Giữ nhịp và thời điểm lời phù hợp|Tăng độ phân giải ảnh|Đổi tác giả
Đặt lời nói sau cảnh minh họa quá lâu gây gì?|Người xem khó nối ý|Tự tăng hiểu biết|Không ảnh hưởng mọi lúc
Độ dài ảnh tĩnh trên dòng thời gian quyết định gì?|Thời gian ảnh được hiển thị|Số pixel ảnh gốc|Quyền sử dụng
Muốn bỏ đoạn giữa thường cần thao tác gì?|Tách và xóa phần không dùng|Chỉ đổi tên nguồn|Chỉ tăng âm lượng
Sau xóa đoạn cần kiểm tra gì?|Khoảng trống và nối cảnh|Chỉ màu ứng dụng|Chỉ mật khẩu
Kịch bản thay đổi hợp lí cần làm gì?|Cập nhật phân cảnh và bản dựng|Giữ tài liệu mâu thuẫn|Xóa mọi ghi chú
Thứ tự hình nên đi theo gì?|Mạch thông tin người xem cần hiểu|Chỉ thứ tự tên tệp|Luôn ngẫu nhiên
Bản dựng thử cần được xem thế nào?|Từ đầu đến cuối có âm thanh|Chỉ khung cuối|Chỉ tên tệp
`,'Dựng bản thô theo bảng phân cảnh, cắt một đoạn thừa, đồng bộ một lời với hình và kiểm tổng thời lượng.');
add(9,'informatics','Tin9 Bài12b: Hoàn thành việc dựng video',computer9,['12b'],
'Tinh chỉnh bản dựng bằng chữ, chuyển cảnh, âm lượng và thời điểm xuất hiện. Chữ phải đọc đủ lâu, âm nhạc không lấn lời, chuyển cảnh phục vụ mạch kể. Rà nội dung, nguồn, dữ liệu riêng và nhịp trước xuất bản thử.',`
Phụ đề quá nhanh gây vấn đề gì?|Người xem không kịp đọc|Tự tăng độ rõ|Tự giảm lỗi chữ
Nhạc nền lấn giọng nên chỉnh gì?|Giảm nhạc hoặc cân bằng âm lượng|Tăng nhạc thêm|Tắt mọi hình
Chuyển cảnh nên dùng thế nào?|Nhất quán và phục vụ nội dung|Mỗi cảnh hiệu ứng lạ bất kì|Luôn càng dài càng tốt
Chữ trên nền chuyển động cần gì?|Tương phản và vị trí đọc được|Chữ trùng nền|Cỡ chữ nhỏ tối đa
Âm thanh tăng đột ngột cần xử lí gì?|Cân mức hoặc chuyển âm phù hợp|Giữ mọi lúc|Tăng toàn bài cực đại
Phần ghi công cuối nên nêu gì?|Nguồn và đóng góp phù hợp|Mật khẩu dự án|Dữ liệu riêng của bạn
Ảnh chứa biển số hoặc địa chỉ riêng cần cân nhắc gì?|Che hoặc thay tư liệu nếu không cần công bố|Phóng to để dễ đọc|Đăng công khai mặc định
Lỗi chữ trong tiêu đề sửa ở đâu?|Lớp chữ trong dự án|Chỉ tên ổ|Chỉ tệp nhạc
Một cảnh không giúp thông điệp có thể làm gì?|Cắt hoặc điều chỉnh có lí do|Giữ chỉ để dài|Chèn thêm nhiều cảnh tương tự
Sau chỉnh âm và chữ cần làm gì?|Xem lại toàn bộ bản dựng|Xuất mà không xem|Xóa bản dự án
`,'Tinh chỉnh bản thô bằng một tiêu đề, phụ đề và âm nền hợp lệ; kiểm nhạc không che lời và ghi lại hai thay đổi cải thiện.');
add(9,'informatics','Tin9 Bài13b: Biên tập và xuất video',computer9,['13b'],
'Xuất video chọn phạm vi, độ phân giải và định dạng phù hợp nơi xem. Lưu dự án trước xuất, mở tệp kết quả để kiểm hình, tiếng, chữ và thời lượng. Độ phân giải lớn có thể tăng dung lượng nhưng không tự làm tư liệu gốc sắc nét; chỉ chia sẻ đúng quyền.',`
Trước xuất video nên lưu gì?|Bản dự án chỉnh sửa được|Chỉ tên kịch bản|Chỉ ảnh đại diện
Độ phân giải 1920×1080 mô tả gì?|Kích thước khung hình theo pixel|Thời lượng video|Số rãnh âm thanh
Xuất độ phân giải cao từ ảnh mờ có tự tạo chi tiết thật không?|Không|Luôn có|Chỉ cần đổi tên
Định dạng xuất cần phù hợp với gì?|Thiết bị và nền tảng xem|Chỉ màu biểu tượng|Chỉ tên người dựng
Sau xuất cần mở tệp để kiểm gì?|Hình, tiếng, chữ và thời lượng|Chỉ dung lượng tệp|Chỉ tên thư mục
Video không có tiếng cần kiểm gì?|Rãnh âm, trạng thái tắt và cấu hình xuất|Chỉ độ sáng|Chỉ số cảnh
Dung lượng quá lớn có thể cân nhắc gì?|Cấu hình nén hoặc độ phân giải phù hợp|Xóa ngẫu nhiên mọi chữ|Đổi đuôi tệp thủ công
Phạm vi xuất chỉ một đoạn gây gì?|Tệp cuối thiếu phần còn lại|Tự nối đầy đủ luôn|Tự kéo dài nhạc đúng
Bản dự án cần nguồn đi kèm để làm gì?|Sửa lại khi cần|Chỉ tăng lượt xem|Tự công khai tài khoản
Trước chia sẻ video cần kiểm tra gì?|Quyền tư liệu, riêng tư và đối tượng xem|Chỉ tốc độ tải|Chỉ số hiệu ứng
`,'Xuất bản thử từ dự án, mở trên trình phát khác để kiểm, ghi cấu hình xuất và lưu danh mục nguồn trước chia sẻ.');
add(9,'informatics','Tin9 Bài14: Giải quyết vấn đề',computer9,['14'],
'Giải quyết vấn đề bắt đầu từ xác định khoảng cách giữa hiện trạng và mục tiêu, tìm thông tin và ràng buộc. Đề xuất phương án, chọn theo tiêu chí, thực hiện và đánh giá kết quả; có thể lặp lại khi chưa đạt. Không nhầm triệu chứng với nguyên nhân.',`
Xác định vấn đề cần làm rõ gì?|Hiện trạng và mục tiêu|Chỉ tên ứng dụng|Chỉ người bị trách
Ràng buộc của phương án có thể là gì?|Thời gian và nguồn lực|Chỉ màu trang|Chỉ số từ khóa
Thu thập thông tin nhằm gì?|Có căn cứ chọn cách giải|Hợp thức hóa kết luận sẵn có|Càng nhiều càng tốt bất kể liên quan
Phương án nên so theo gì?|Tiêu chí phù hợp mục tiêu|Chỉ người đề xuất|Chỉ độ mới
Thực hiện xong cần bước nào?|Đánh giá theo tiêu chí|Kết luận thành công bất kể kết quả|Xóa mọi bằng chứng
Triệu chứng mạng chậm có luôn do máy yếu không?|Không, có nhiều nguyên nhân|Luôn có|Chỉ khi ban ngày
Phương án chưa đạt nên xử lí thế nào?|Xem lại thông tin và điều chỉnh|Giấu kết quả|Lặp y hệt vô hạn
Chia vấn đề lớn thành phần nhỏ giúp gì?|Dễ phân công và kiểm soát|Bảo đảm hết mọi khó khăn|Không cần mục tiêu
Tiêu chí đo được có ví dụ nào?|Hoàn thành trong 20 phút|Thật tốt bằng mọi cách|Đẹp nhất không giải thích
Ghi lại cách giải có ích gì?|Rút kinh nghiệm và kiểm tra quyết định|Tự chứng minh luôn đúng|Thay mọi hợp tác
`,'Giải quyết tình huống nhóm nộp bài trễ bằng dữ liệu giả: xác định nguyên nhân có căn cứ, hai phương án, tiêu chí và cách đánh giá.');
add(9,'informatics','Tin9 Bài15: Bài toán tin học',computer9,['15'],
'Bài toán tin học được xác định bằng đầu vào, đầu ra và điều kiện. Xây thuật toán rõ ràng trước lập trình, kiểm các trường hợp thông thường và biên. Một vấn đề có thể có phần máy xử lí được cùng phần cần con người quyết định; dữ liệu phải được biểu diễn phù hợp.',`
Bài toán tin học cần xác định hai thành phần nào?|Đầu vào và đầu ra|Chỉ tên máy và màu|Chỉ người viết
Tìm số lớn nhất trong danh sách có đầu vào gì?|Danh sách các số|Số lớn nhất đã biết|Tên ứng dụng
Đầu ra bài đếm số chẵn là gì?|Số lượng phần tử chẵn|Tổng mọi số|Danh sách tên
Điều kiện danh sách không rỗng quan trọng với bài nào?|Tìm giá trị lớn nhất theo cách thông thường|Chỉ đổi màu nền|Chỉ đặt tên tệp
Thuật toán cần có tính chất nào?|Bước rõ ràng và kết thúc|Càng mơ hồ càng linh hoạt|Luôn rất dài
Một nhiệm vụ có thể có nhiều thuật toán không?|Có|Không|Chỉ khi không có đầu vào
Dữ liệu sai kiểu có thể gây gì?|Không xử lí được hoặc kết quả sai|Luôn tự hiểu đúng|Không bao giờ ảnh hưởng
Kiểm thuật toán tìm lớn nhất nên thử gì?|Số âm, số trùng và danh sách một phần tử|Chỉ số tăng dần dương|Chỉ tên biến
Máy tính có tự xác định mọi mục tiêu đúng đắn không?|Không, cần con người đặt mục tiêu phù hợp|Luôn có|Chỉ khi mạng nhanh
Mô tả đầu ra rõ giúp gì?|Có tiêu chí kiểm kết quả|Không cần thuật toán|Tự tạo nguồn dữ liệu
`,'Mô tả bài toán tìm số lớn nhất gồm đầu vào, đầu ra, điều kiện và thuật toán; ghi kết quả dự kiến cho ba bộ thử.');
add(9,'informatics','Tin9 Bài16: Thực hành lập chương trình',computer9,['16'],
'Lập chương trình từ bài toán đã phân tích: chọn biến, biểu thức và cấu trúc điều khiển; nhập, xử lí và xuất theo thuật toán. Thử nhiều bộ dữ liệu có kết quả dự kiến, theo dõi biến để gỡ lỗi, rồi lưu chương trình kèm mô tả và giới hạn.',`
Trước viết lệnh cần hoàn thành gì?|Mô tả bài toán và thuật toán|Chọn màu kết quả|Đăng sản phẩm
Tìm lớn nhất dãy không rỗng nên khởi tạo max bằng gì?|Phần tử đầu tiên|Luôn 0|Luôn số cuối cộng 1
Dãy [-5,-2,-9] có giá trị lớn nhất nào?|-2|0|-9
Nếu phần tử đang xét lớn hơn max cần làm gì?|Gán max bằng phần tử đó|Giữ mọi lúc|Đặt max về 0
Dãy một phần tử [7] cho lớn nhất bằng gì?|7|0|Không thể có kết quả
Vòng lặp duyệt dãy cần bảo đảm gì?|Xét đủ phần tử cần so sánh|Chỉ xét phần tử chẵn|Luôn bỏ phần tử cuối
Dãy [4,4,1] có lớn nhất bằng gì?|4|8|1
Đầu vào rỗng cần xử lí thế nào?|Báo hoặc xử lí theo điều kiện đã định|Tự nhận kết quả đầu tiên|Giả luôn có số 0
So kết quả thực với dự kiến nhằm gì?|Phát hiện lỗi và kiểm mục tiêu|Để chọn màu|Để bỏ lưu chương trình
Bàn giao chương trình nên kèm gì?|Cách dùng, bộ thử và giới hạn|Mật khẩu người khác|Chỉ tên tệp
`,'Lập chương trình tìm lớn nhất của dãy, thử số âm, số trùng, một phần tử và đầu vào rỗng theo quy ước đã ghi.');
add(9,'informatics','Tin9 Bài17: Tin học và thế giới nghề nghiệp',computer9,['17'],
'Nghề nghiệp số gồm phát triển phần mềm, quản trị hệ thống, an toàn thông tin, thiết kế và nhiều vai trò ứng dụng. Tìm hiểu nhiệm vụ, năng lực, môi trường và lộ trình học từ nguồn tin cậy. Đánh giá sở thích qua trải nghiệm nhỏ, tôn trọng cơ hội bình đẳng và học suốt đời.',`
Quản trị hệ thống thường làm việc gì?|Vận hành và duy trì hệ thống|Chỉ viết nội dung quảng cáo|Chỉ chụp ảnh
Kiểm thử phần mềm tập trung vào gì?|Phát hiện vấn đề và đánh giá theo yêu cầu|Chỉ tăng hiệu ứng|Chỉ bán thiết bị
An toàn thông tin chú trọng điều gì?|Bảo vệ hệ thống và dữ liệu|Công khai mọi mật khẩu|Xóa mọi bản sao lưu
Nhà thiết kế trải nghiệm người dùng quan tâm gì?|Cách người dùng thực hiện nhiệm vụ|Chỉ màu vỏ máy|Chỉ tốc độ quạt
Nghề ngoài công nghệ có cần năng lực số không?|Nhiều nghề cần|Không nghề nào|Chỉ khi làm ở hãng phần mềm
Tìm hiểu nghề nên đọc gì?|Nhiệm vụ, yêu cầu và lộ trình có nguồn|Chỉ lời hứa lương tuyệt đối|Chỉ ảnh nơi làm việc
Một trải nghiệm phù hợp lứa tuổi là gì?|Tạo sản phẩm nhỏ và ghi điều đã học|Truy cập hệ thống không phép|Dùng dữ liệu khách hàng thật
Chọn hướng học nên kết hợp gì?|Sở thích, năng lực và thông tin đã kiểm|Chỉ giới tính|Chỉ lời quảng cáo
Kĩ năng hợp tác có ích vì sao?|Nhiều sản phẩm cần phối hợp nhiều vai trò|Mọi việc số đều làm một mình|Thay được kiến thức chuyên môn
Kế hoạch học nghề nên được xem lại khi nào?|Khi có trải nghiệm và thông tin mới|Không bao giờ|Chỉ sau nghỉ hưu
`,'Lập hồ sơ tìm hiểu hai vai trò công nghệ từ nguồn rõ, thử một nhiệm vụ nhỏ và tự đánh giá kĩ năng cần học thêm.');

export const secondaryAppliedCoverage=Object.fromEntries(Object.entries(secondaryAppliedBanks).map(([grade,subjects])=>[grade,Object.fromEntries(Object.entries(subjects).map(([subject,lessons])=>[subject,lessons.map(l=>({title:l.title,sourceUrl:l.sourceUrl,sourceUnits:l.sourceUnits}))]))]));
