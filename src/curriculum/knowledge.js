import {exercise,expandUnits} from './common.js';
// Each row is an authored question and its exact answer. Reading notes are
// composed from the same checked facts, never from an external text generator.
const data={};
const add=(key,title,rows,activity='Tìm một ví dụ thực tế phù hợp chủ đề; ghi điều đã quan sát, điều còn thắc mắc và xin nhận xét. Chỉ thực hành với dụng cụ, thiết bị khi có người lớn hướng dẫn.')=>{(data[key]??=[]).push({title,chapter:title,facts:rows.trim().split('\n').map(row=>row.split('|')),example:'Quan sát, đọc thông tin rồi giải thích.',activity,rubric:['Nêu được kiến thức chính','Giải thích bằng ví dụ gần gũi','Thực hành có người lớn hỗ trợ khi cần']});};
add('nature1','Gia đình và ngôi nhà',`
Những người sống cùng, yêu thương chăm sóc nhau tạo thành gì?|Gia đình
Đồ dùng dùng để ngủ và nghỉ ngơi là gì?|Giường
Đồ dùng để cất quần áo là gì?|Tủ
Ai thường chăm sóc em khi ở nhà?|Người thân
Muốn vào phòng của người khác, em nên làm gì?|Gõ cửa và xin phép
Sau khi chơi xong, đồ chơi nên để ở đâu?|Nơi quy định
Khi sàn nhà ướt, em cần làm gì?|Đi chậm và báo người lớn
Thấy ổ điện, em có nên chạm tay vào không?|Không chạm vào
Đồ sắc nhọn cần được sử dụng với ai hỗ trợ?|Người lớn
Giữ nhà sạch giúp bảo vệ điều gì?|Sức khỏe
`,'Cùng người thân sắp xếp góc học tập; chỉ các đồ dùng cần dùng an toàn.');
add('nature1','Trường học và bạn bè',`
Ai hướng dẫn em học ở lớp?|Thầy cô
Nơi em đọc và mượn sách ở trường là gì?|Thư viện
Bút, vở thuộc nhóm đồ dùng nào?|Đồ dùng học tập
Muốn phát biểu, em nên làm gì?|Giơ tay xin phép
Khi bạn cần giúp đỡ, em nên làm gì?|Giúp trong khả năng của mình
Bỏ rác ở trường vào đâu?|Thùng rác
Cây xanh ở sân trường cần được làm gì?|Chăm sóc
Khi nghe hiệu lệnh vào lớp, em nên làm gì?|Vào lớp đúng giờ
Chạy chen lấn ở cầu thang có an toàn không?|Không an toàn
Đồ dùng chung cần được sử dụng thế nào?|Giữ gìn cẩn thận
`);
add('nature1','Cộng đồng quanh em',`
Nơi xe và người đi lại gọi là gì?|Đường giao thông
Đèn đỏ báo người tham gia giao thông làm gì?|Dừng lại đúng quy định
Khi đi bộ trên đường có vỉa hè, em đi ở đâu?|Vỉa hè
Muốn sang đường, em cần chú ý điều gì?|Quan sát và đi nơi được phép
Người chữa bệnh cho người dân là ai?|Bác sĩ
Người trồng lúa thường làm nghề gì?|Nông dân
Nơi bán hàng hóa phục vụ người dân là gì?|Cửa hàng
Khi gặp người lạ rủ đi theo, em nên làm gì?|Từ chối và báo người tin cậy
Khi bị lạc, em nên tìm ai hỗ trợ?|Người có trách nhiệm tại nơi đó
Giữ đường phố sạch là trách nhiệm của ai?|Mọi người
`);
add('nature1','Cây và con vật',`
Bộ phận thường mọc trong đất của cây là gì?|Rễ
Bộ phận nâng đỡ lá, hoa của cây là gì?|Thân
Bộ phận thường có màu xanh của cây là gì?|Lá
Cây cần gì để sống ngoài không khí và ánh sáng?|Nước
Con cá thường sống ở đâu?|Dưới nước
Con chim di chuyển trên không bằng bộ phận nào?|Cánh
Con mèo thuộc nhóm vật nuôi hay cây trồng?|Vật nuôi
Em nên chăm cây bằng cách nào?|Tưới nước phù hợp
Có nên tự chạm vào con vật lạ không?|Không nên
Cây và con vật cần được đối xử thế nào?|Bảo vệ và chăm sóc
`,'Quan sát một cây hoặc vật nuôi cùng người thân, kể tên các bộ phận dễ thấy.');
add('nature1','Cơ thể và giữ sức khỏe',`
Bộ phận dùng để nhìn là gì?|Mắt
Bộ phận dùng để nghe là gì?|Tai
Bộ phận dùng để ngửi là gì?|Mũi
Bộ phận dùng để nếm là gì?|Lưỡi
Trước khi ăn cần làm gì?|Rửa tay sạch
Răng cần được vệ sinh bằng cách nào?|Đánh răng đúng cách
Khi đọc sách, em cần ánh sáng thế nào?|Đủ ánh sáng
Ăn nhiều loại thức ăn phù hợp giúp cơ thể thế nào?|Khỏe mạnh
Khi cơ thể khó chịu, em nên báo ai?|Người lớn tin cậy
Em có quyền từ chối khi ai làm mình khó chịu không?|Có quyền từ chối
`);
add('nature1','Bầu trời và thời tiết',`
Ban ngày, nguồn sáng tự nhiên quen thuộc là gì?|Mặt Trời
Ban đêm có thể nhìn thấy thiên thể nào gần Trái Đất?|Mặt Trăng
Trời có mưa, khi ra ngoài em nên dùng gì?|Áo mưa hoặc ô phù hợp
Trời nắng, em nên đội gì khi ra ngoài?|Mũ
Trời lạnh, em nên mặc thế nào?|Đủ ấm
Gió làm lá cây có thể thế nào?|Lay động
Những đám trắng hoặc xám trên trời là gì?|Mây
Khi có sấm sét, em nên ở đâu?|Nơi trú an toàn cùng người lớn
Theo dõi thời tiết giúp chọn gì phù hợp?|Trang phục
Có nên nhìn thẳng vào Mặt Trời không?|Không nên
`);
add('nature2','Các thế hệ và an toàn trong gia đình',`
Ông bà, bố mẹ, con cháu có thể thuộc các nhóm gì?|Các thế hệ
Tên và địa chỉ nhà giúp em trong tình huống nào?|Cần liên hệ hoặc bị lạc
Nghề nghiệp của người thân cần được đối xử ra sao?|Tôn trọng
Phân công việc nhà phù hợp giúp gia đình thế nào?|Gọn gàng và gắn bó
Thấy khói hoặc lửa bất thường, em nên làm gì?|Báo người lớn và đến nơi an toàn
Vật dễ cháy nên để xa đâu?|Nguồn lửa và nguồn nhiệt
Khi có nguy hiểm, em có nên trốn dưới giường không?|Không nên
Thuốc cần do ai hướng dẫn sử dụng?|Người có chuyên môn và người chăm sóc
Nhận đồ ăn không rõ nguồn gốc có nên không?|Không nên
Để phòng ngộ độc, thức ăn cần bảo đảm điều gì?|Vệ sinh và an toàn
`);
add('nature2','Hoạt động ở trường',`
Ngày khai giảng mở đầu cho thời gian nào?|Năm học mới
Hoạt động chăm sóc bồn hoa giúp trường thế nào?|Xanh và đẹp
Thư viện cần được giữ thế nào?|Yên tĩnh và gọn gàng
Trò chơi có chen đẩy dễ gây điều gì?|Chấn thương
Khi bạn gặp khó khăn, điều đầu tiên nên làm là gì?|Quan tâm và hỏi cách giúp
Đồ dùng học tập cần chuẩn bị khi nào?|Trước buổi học
Khi làm việc nhóm, các bạn cần làm gì?|Lắng nghe và chia sẻ nhiệm vụ
Người làm công việc bảo vệ ở trường giúp điều gì?|Giữ an ninh, trật tự
Nếu thấy nguy cơ mất an toàn, em cần báo ai?|Thầy cô hoặc người có trách nhiệm
Giữ vệ sinh trường học là việc của ai?|Mọi thành viên trong trường
`);
add('nature2','Mua bán và giao thông',`
Trao đổi hàng hóa thường cần dùng gì?|Tiền hoặc phương thức thanh toán phù hợp
Trước khi mua hàng, cần xem điều gì?|Nhu cầu, chất lượng và giá
Nơi bán nhiều loại hàng tại các quầy là gì?|Chợ
Người mua và bán cần ứng xử thế nào?|Lịch sự và trung thực
Xe buýt thuộc nhóm phương tiện nào?|Giao thông công cộng
Ngồi trên xe máy cần đội gì đúng cách?|Mũ bảo hiểm
Đi thuyền, em cần mặc gì theo hướng dẫn?|Áo phao
Vạch dành cho người đi bộ dùng để làm gì?|Hỗ trợ qua đường đúng nơi
Có nên nô đùa khi đang ở trên phương tiện không?|Không nên
Khi xuống xe, em cần làm gì?|Chờ xe dừng và theo hướng dẫn an toàn
`);
add('nature2','Môi trường sống của sinh vật',`
Ao, hồ là môi trường sống chủ yếu của loài nào?|Cá
Cây sen thường sống ở đâu?|Môi trường nước
Cây xoài thường mọc ở đâu?|Trên cạn
Con vật cần những điều kiện nào để sống?|Thức ăn, nước và không khí phù hợp
Lá, thân, rễ của cây có thể khác nhau vì điều gì?|Thích nghi môi trường sống
Thải rác xuống ao hồ ảnh hưởng đến ai?|Sinh vật và con người
Bảo vệ cây là việc làm có ích cho điều gì?|Môi trường sống
Nhổ cây non bừa bãi có nên không?|Không nên
Quan sát con vật cần tránh hành động nào?|Trêu chọc hoặc làm hại
Khi thay đổi nơi sống của vật nuôi cần chú ý gì?|Điều kiện sống phù hợp
`);
add('nature2','Cơ quan vận động, hô hấp, bài tiết',`
Xương và cơ giúp cơ thể thực hiện điều gì?|Vận động
Tư thế ngồi học đúng giúp bảo vệ bộ phận nào?|Cột sống
Khi hít vào, không khí đi vào cơ quan nào?|Phổi
Mũi giúp không khí trước khi vào phổi như thế nào?|Lọc bớt bụi và làm ấm
Thận thuộc cơ quan nào?|Bài tiết nước tiểu
Nước tiểu được chứa ở đâu trước khi thải ra ngoài?|Bàng quang
Giữ không khí trong lành giúp cơ quan nào?|Hô hấp
Vận động phù hợp có ích cho cơ và xương thế nào?|Giúp khỏe hơn
Có nên nhịn tiểu thường xuyên không?|Không nên
Khi đau hoặc khó thở, em cần làm gì?|Báo ngay người lớn để được hỗ trợ
`);
add('nature2','Các mùa và thiên tai',`
Miền Bắc thường nói đến mấy mùa trong năm?|Bốn mùa
Mùa có thời tiết thường nóng nhất ở miền Bắc là gì?|Mùa hè
Mùa lạnh ở miền Bắc thường gọi là gì?|Mùa đông
Ở nhiều nơi phía Nam, hai mùa quen thuộc là gì?|Mùa mưa và mùa khô
Mưa lớn kéo dài có thể gây hiện tượng gì?|Ngập lụt
Gió mạnh kèm mưa lớn có thể xuất hiện trong gì?|Bão
Khi có cảnh báo thiên tai, em cần làm gì?|Làm theo hướng dẫn của người lớn
Có nên đến gần vùng nước lũ không?|Không nên
Chuẩn bị vật dụng thiết yếu trước bão cần ai hỗ trợ?|Người lớn
Chọn quần áo theo mùa giúp cơ thể thế nào?|Thoải mái và được bảo vệ
`);
add('nature3','Họ hàng, ngày kỉ niệm và nhà ở',`
Anh chị em của bố mẹ thuộc nhóm người nào?|Họ hàng
Ngày sinh nhật là ngày kỉ niệm điều gì?|Ngày một người ra đời
Sơ đồ họ hàng giúp nhận biết điều gì?|Mối quan hệ trong gia đình
Em nên ứng xử với người lớn trong họ hàng thế nào?|Lễ phép và tôn trọng
Việc nhà phù hợp cần được chia sẻ với ai?|Các thành viên gia đình
Giữ thức ăn sạch giúp phòng điều gì?|Ngộ độc thực phẩm
Đồ sống và đồ chín nên được để thế nào?|Tách riêng phù hợp
Nhà ở cần thông thoáng để có gì?|Không khí lưu thông
Vệ sinh khu vực quanh nhà giúp hạn chế điều gì?|Rác và nơi sinh sản của côn trùng gây hại
Khi cần chăm sóc sức khỏe, em nên tìm ai?|Người lớn và cơ sở y tế phù hợp
`);
add('nature3','Truyền thống và môi trường trường học',`
Những hoạt động tốt được duy trì qua nhiều năm tạo thành gì?|Truyền thống
Tìm hiểu lịch sử trường có thể hỏi ai?|Thầy cô và người có thông tin
Hoạt động tri ân giúp bày tỏ điều gì?|Lòng biết ơn
Bảng nội quy giúp các bạn biết điều gì?|Những quy định chung
Điều tra rác trong sân trường bắt đầu bằng việc gì?|Quan sát và ghi chép
Phân loại rác cần theo điều gì?|Hướng dẫn tại nơi thu gom
Tiết kiệm nước khi dùng vòi cần làm gì?|Khóa vòi sau khi dùng
Đồ dùng bị hỏng cần được báo cho ai?|Thầy cô hoặc người quản lí
Cây xanh ở trường giúp tạo ra điều gì?|Bóng mát và cảnh quan
Cùng làm việc giữ trường sạch giúp phát triển điều gì?|Tinh thần trách nhiệm
`);
add('nature3','Hoạt động sản xuất và di tích',`
Trồng trọt và chăn nuôi thuộc hoạt động sản xuất nào?|Nông nghiệp
Sản xuất tại nhà máy thường thuộc lĩnh vực nào?|Công nghiệp
Vận chuyển hàng hóa hỗ trợ hoạt động nào?|Phân phối và trao đổi
Sản phẩm làm ra cần được sử dụng thế nào?|Tiết kiệm và hiệu quả
Di tích giúp tìm hiểu điều gì?|Lịch sử và văn hóa
Khi tham quan di tích, em cần giữ gìn điều gì?|Cảnh quan và hiện vật
Có nên viết, vẽ lên di tích không?|Không nên
Tìm hiểu làng nghề giúp hiểu về điều gì?|Sản xuất và truyền thống địa phương
Vật dụng còn dùng tốt nên được làm gì?|Sử dụng tiếp hoặc chia sẻ phù hợp
Nghề nghiệp chân chính cần được đối xử thế nào?|Tôn trọng
`);
add('nature3','Cơ quan và sự đa dạng của sinh vật',`
Rễ cây có nhiệm vụ chính nào?|Hút nước và chất khoáng
Thân cây giúp vận chuyển điều gì?|Nước và các chất trong cây
Lá cây thực hiện quang hợp khi có điều kiện gì?|Ánh sáng phù hợp
Hoa, quả và hạt liên quan tới quá trình nào?|Sinh sản của cây
Động vật di chuyển bằng những bộ phận nào tùy loài?|Chân, cánh hoặc vây
Lớp lông của chim có thể giúp điều gì?|Bảo vệ và hỗ trợ bay
Thức ăn của các loài động vật có luôn giống nhau không?|Không giống nhau
Vật nuôi và cây trồng mang lại lợi ích gì?|Thực phẩm và nhiều sản phẩm có ích
Đa dạng sinh vật cần được làm gì?|Bảo vệ
Quan sát sinh vật cần ghi lại điều gì?|Đặc điểm thực tế nhìn thấy
`);
add('nature3','Tiêu hóa, tuần hoàn và thần kinh',`
Thức ăn bắt đầu được nhai ở bộ phận nào?|Miệng
Dạ dày thuộc cơ quan nào?|Tiêu hóa
Máu được bơm đi khắp cơ thể nhờ bộ phận nào?|Tim
Mạch máu thuộc cơ quan nào?|Tuần hoàn
Não thuộc cơ quan nào?|Thần kinh
Cơ quan thần kinh giúp điều khiển điều gì?|Hoạt động cơ thể
Ăn chậm, nhai kĩ hỗ trợ cơ quan nào?|Tiêu hóa
Ngủ đủ và nghỉ ngơi phù hợp giúp bảo vệ cơ quan nào?|Thần kinh
Vận động phù hợp hỗ trợ tim và cơ thể thế nào?|Khỏe mạnh
Khi có dấu hiệu bất thường kéo dài cần làm gì?|Báo người chăm sóc để được khám phù hợp
`);
add('nature3','Trái Đất và hệ Mặt Trời',`
Trái Đất có dạng gần giống khối nào?|Khối cầu
Trái Đất nhận ánh sáng chủ yếu từ đâu?|Mặt Trời
Vệ tinh tự nhiên của Trái Đất là gì?|Mặt Trăng
Trái Đất tự quay tạo nên hiện tượng quen thuộc nào?|Ngày và đêm
Mặt Trời mọc ở hướng nào một cách gần đúng?|Hướng đông
Trên la bàn, hướng đối diện bắc là gì?|Hướng nam
Phần bề mặt Trái Đất được nước bao phủ rất rộng là gì?|Đại dương
Mô hình biểu diễn Trái Đất thường gọi là gì?|Quả địa cầu
Trái Đất chuyển động quanh thiên thể nào?|Mặt Trời
Khi quan sát Mặt Trời cần tránh điều gì?|Nhìn trực tiếp vào Mặt Trời
`);
add('science4','Nước và không khí',`
Nước sạch thường có màu gì?|Không màu
Nước có hình dạng cố định trong bình chứa không?|Không có hình dạng cố định
Nước đông đặc tạo thành gì?|Nước đá
Nước chuyển thành hơi gọi là quá trình gì?|Bay hơi
Hơi nước trở thành giọt nước gọi là gì?|Ngưng tụ
Dòng nước mưa quay lại ao hồ thuộc quá trình gì?|Vòng tuần hoàn của nước
Không khí có ở quanh ta không?|Có
Sự chuyển động của không khí tạo thành gì?|Gió
Không khí sạch quan trọng với hoạt động nào của người?|Hô hấp
Bảo vệ nguồn nước cần tránh hành động nào?|Đổ chất thải xuống nước
`);
add('science4','Ánh sáng, âm thanh và nhiệt',`
Vật tự phát sáng gọi là gì?|Nguồn sáng
Bóng của vật xuất hiện khi vật làm gì với ánh sáng?|Cản ánh sáng
Khi đọc sách cần ánh sáng thế nào?|Đủ và phù hợp
Âm thanh phát ra khi vật có hiện tượng gì?|Rung động
Âm thanh quá lớn kéo dài ảnh hưởng bộ phận nào?|Tai
Dùng vật liệu mềm có thể giúp giảm điều gì?|Tiếng ồn
Nhiệt độ cho biết mức độ gì của vật?|Nóng hay lạnh
Dụng cụ đo nhiệt độ là gì?|Nhiệt kế
Nhiệt thường truyền từ vật nóng hơn sang vật thế nào?|Lạnh hơn
Khi gặp vật rất nóng, em nên làm gì?|Tránh chạm và nhờ người lớn
`);
add('science4','Nhu cầu sống và trao đổi chất',`
Thực vật cần nước, không khí và điều kiện nào để phát triển?|Ánh sáng và chất khoáng phù hợp
Rễ nhận nước từ đâu ở nhiều cây trên cạn?|Đất
Lá trao đổi khí với môi trường qua đâu chủ yếu?|Khí khổng
Quang hợp giúp cây tạo ra gì?|Chất dinh dưỡng
Động vật cần thức ăn để làm gì?|Cung cấp chất dinh dưỡng và năng lượng
Động vật trao đổi khí để thực hiện quá trình gì?|Hô hấp
Mỗi loài cây có nhu cầu nước giống hệt nhau không?|Không
Cá sống trong nước vẫn cần gì để hô hấp?|Ô-xi hòa tan
Chăm sóc vật nuôi cần bảo đảm gì?|Thức ăn, nước và nơi sống phù hợp
Muốn biết cây cần ánh sáng có thể dùng cách học nào?|Thí nghiệm so sánh có kiểm soát
`);
add('science4','Nấm và ứng dụng',`
Nấm thuộc nhóm sinh vật hay vật không sống?|Sinh vật
Nấm men được dùng trong hoạt động quen thuộc nào?|Làm bánh mì
Nấm mốc có thể phát triển trên thức ăn khi nào?|Điều kiện phù hợp, thường ẩm
Có nên ăn thực phẩm bị mốc không?|Không nên
Có thể tự xác định nấm rừng ăn được chỉ qua màu sắc không?|Không thể
Nấm ăn cần được mua từ đâu?|Nguồn tin cậy
Nấm phân hủy chất hữu cơ góp phần làm gì?|Tái tạo chất dinh dưỡng trong môi trường
Bảo quản thực phẩm đúng cách giúp hạn chế gì?|Nấm mốc và hư hỏng
Vệ sinh nơi ở giúp giảm điều kiện nào cho nấm mốc?|Ẩm và bẩn kéo dài
Khi nghi ăn nhầm nấm lạ cần báo ai ngay?|Người lớn và cơ sở y tế
`);
add('science4','Dinh dưỡng và an toàn',`
Nhóm chất thường cung cấp năng lượng chính là gì?|Chất bột đường
Chất đạm giúp cơ thể làm gì?|Xây dựng và phát triển
Vitamin và chất khoáng cần cho điều gì?|Hoạt động khỏe mạnh của cơ thể
Bữa ăn cân đối cần nhiều nhóm thức ăn không?|Cần đa dạng nhóm thức ăn
Nước uống cần bảo đảm điều gì?|An toàn và phù hợp
Chọn thực phẩm cần xem thông tin nào?|Nguồn gốc và hạn sử dụng
Khi đi bơi, trẻ em cần ai giám sát?|Người lớn có trách nhiệm
Có nên tự lao xuống nước cứu bạn khi chưa được huấn luyện không?|Không nên
Khi có người gặp nạn dưới nước, việc cần làm là gì?|Hô gọi người lớn và gọi trợ giúp
Vệ sinh tay giúp giảm nguy cơ gì?|Mầm bệnh lây qua tay
`);
add('science4','Chuỗi thức ăn và cân bằng tự nhiên',`
Chuỗi thức ăn thường bắt đầu từ nhóm nào?|Thực vật
Trong chuỗi cỏ → thỏ → cáo, thỏ ăn gì?|Cỏ
Trong chuỗi cỏ → thỏ → cáo, cáo ăn gì?|Thỏ
Mũi tên trong chuỗi thức ăn chỉ hướng chuyển gì?|Thức ăn và năng lượng
Một loài giảm mạnh có thể ảnh hưởng loài khác không?|Có
Sinh vật phân hủy có vai trò gì?|Phân giải chất hữu cơ
Săn bắt động vật bừa bãi ảnh hưởng điều gì?|Cân bằng tự nhiên
Trồng và bảo vệ cây góp phần duy trì điều gì?|Nguồn sống của nhiều loài
Bảo vệ môi trường sống là bảo vệ ai?|Sinh vật và con người
Quan sát lưới thức ăn giúp hiểu điều gì?|Quan hệ dinh dưỡng giữa sinh vật
`);
add('science5','Đất và hỗn hợp chất',`
Đất thường gồm khoáng, mùn và những thành phần nào?|Nước và không khí
Mùn chủ yếu hình thành từ gì?|Chất hữu cơ phân hủy
Đất bị xói mòn là hiện tượng gì?|Đất bị cuốn trôi hoặc bào mòn
Trồng cây giúp đất giảm điều gì?|Xói mòn
Hai hay nhiều chất trộn với nhau nhưng còn giữ tính chất có thể tạo gì?|Hỗn hợp
Muối hòa tan trong nước tạo gì?|Dung dịch
Có thể tách cát khỏi nước bằng cách nào?|Lọc
Tách muối hòa tan khỏi nước có thể dựa vào gì?|Cho nước bay hơi phù hợp
Biến đổi tạo ra chất mới gọi là gì?|Biến đổi hóa học
Nước đá tan chủ yếu là biến đổi gì?|Biến đổi vật lí
`);
add('science5','Năng lượng và sử dụng an toàn',`
Nguồn năng lượng chiếu sáng và sưởi ấm tự nhiên quen thuộc là gì?|Mặt Trời
Gió có thể được dùng để tạo dạng năng lượng nào?|Điện năng
Nước chảy có thể dùng trong nhà máy gì?|Thủy điện
Than và dầu mỏ thuộc nhóm nhiên liệu nào?|Nhiên liệu hóa thạch
Đốt nhiên liệu cần chú ý điều gì?|An toàn và thông khí phù hợp
Mạch điện kín có thể cho dòng điện chạy không?|Có
Vật dẫn điện tốt quen thuộc là gì?|Kim loại
Vỏ dây điện thường dùng vật liệu có tính chất gì?|Cách điện
Có nên chạm thiết bị điện khi tay ướt không?|Không nên
Tắt thiết bị khi không dùng giúp điều gì?|Tiết kiệm năng lượng
`);
add('science5','Sinh sản và phát triển của sinh vật',`
Bộ phận sinh sản của nhiều cây có hoa là gì?|Hoa
Hạt có thể phát triển thành gì trong điều kiện phù hợp?|Cây con
Một số cây còn tạo cây mới từ bộ phận nào?|Thân, rễ hoặc lá
Khoai lang có thể trồng bằng bộ phận nào quen thuộc?|Dây khoai
Động vật sinh sản bằng đẻ trứng hoặc hình thức nào?|Đẻ con
Ếch phát triển từ nòng nọc có sự thay đổi gọi là gì?|Biến thái
Bướm trưởng thành phát triển từ giai đoạn nào ngay trước đó?|Nhộng
Gà con mới nở cần điều kiện gì phù hợp?|Ấm, thức ăn và nước an toàn
Vòng đời mô tả điều gì?|Các giai đoạn phát triển của sinh vật
Bảo vệ sinh vật non giúp duy trì điều gì?|Sự phát triển của loài
`);
add('science5','Vi khuẩn và đời sống',`
Vi khuẩn thường được quan sát bằng dụng cụ nào?|Kính hiển vi
Tất cả vi khuẩn đều gây hại có đúng không?|Không đúng
Một số vi khuẩn có ích được dùng để làm gì?|Lên men thực phẩm
Vi khuẩn có thể góp phần phân hủy chất hữu cơ không?|Có
Vệ sinh tay, thức ăn giúp hạn chế điều gì?|Vi khuẩn gây bệnh
Thực phẩm cần bảo quản theo điều gì?|Hướng dẫn phù hợp với loại thực phẩm
Có nên tự ý dùng thuốc kháng sinh không?|Không nên
Kháng sinh cần sử dụng theo hướng dẫn của ai?|Người có chuyên môn y tế
Nước uống an toàn giúp hạn chế nguy cơ gì?|Nhiễm mầm bệnh qua nước
Giữ vệ sinh môi trường giúp bảo vệ điều gì?|Sức khỏe cộng đồng
`);
add('science5','Cơ thể, lớn lên và tự bảo vệ',`
Tuổi dậy thì là giai đoạn có nhiều thay đổi về điều gì?|Cơ thể và cảm xúc
Những thay đổi khi lớn lên có giống hoàn toàn giữa mọi người không?|Không
Khi băn khoăn về cơ thể, em nên hỏi ai?|Người lớn tin cậy hoặc nhân viên y tế
Vệ sinh cơ thể ở tuổi dậy thì cần thực hiện thế nào?|Đều đặn và phù hợp
Cơ thể của mỗi người cần được người khác làm gì?|Tôn trọng
Khi bị đụng chạm không an toàn, em có thể nói gì?|Không và yêu cầu dừng lại
Giữ bí mật về hành vi làm mình sợ có nên không?|Không nên
Khi bị đe dọa, em nên tìm ai hỗ trợ?|Người lớn tin cậy và người có trách nhiệm
Ăn uống, vận động, nghỉ ngơi hợp lí giúp điều gì?|Phát triển khỏe mạnh
Cảm xúc khó chịu kéo dài cần được làm gì?|Chia sẻ để được hỗ trợ
`);
add('science5','Môi trường và tài nguyên',`
Môi trường cung cấp cho con người những gì?|Điều kiện sống và tài nguyên
Tài nguyên thiên nhiên có luôn vô hạn không?|Không
Rừng giúp bảo vệ đất và điều hòa gì?|Môi trường
Nước sạch cần được sử dụng thế nào?|Tiết kiệm và bảo vệ
Rác thải không xử lí đúng có thể gây gì?|Ô nhiễm
Tái sử dụng đồ dùng giúp giảm điều gì?|Lượng rác thải
Giảm dùng đồ nhựa một lần góp phần bảo vệ gì?|Môi trường
Bảo vệ đa dạng sinh học là bảo vệ điều gì?|Sự phong phú của sinh vật
Hoạt động khai thác cần đi cùng việc gì?|Bảo vệ và phục hồi tài nguyên
Ứng phó biến đổi khí hậu cần sự tham gia của ai?|Cộng đồng và từng người
`);
export const knowledgeData=data;
add('history4','Làm quen lịch sử, địa lí và địa phương',`
Bản đồ dùng các kí hiệu để biểu diễn điều gì?|Các đối tượng địa lí
Muốn hiểu kí hiệu bản đồ cần đọc phần nào?|Chú giải
Trên bản đồ thường có mũi tên chỉ hướng nào?|Bắc
Ảnh và hiện vật giúp tìm hiểu điều gì?|Quá khứ và đời sống
Để tìm hiểu quê hương có thể dùng nguồn nào?|Tư liệu, bản đồ và lời kể đáng tin cậy
Khi kể chuyện lịch sử cần chú ý điều gì?|Sự kiện và nguồn thông tin
Di tích lịch sử cần được đối xử thế nào?|Bảo vệ và tôn trọng
Đặc sản địa phương phản ánh điều gì?|Điều kiện tự nhiên và văn hóa
Tìm hiểu nghề truyền thống giúp hiểu gì?|Đời sống và lao động của người dân
Khi thông tin khác nhau cần làm gì?|Đối chiếu nguồn đáng tin cậy
`,'Tìm trên bản đồ hiện hành nơi em sống; hỏi người thân về một di tích và ghi rõ nguồn tìm hiểu.');
add('history4','Trung du và miền núi phía Bắc',`
Dạng địa hình nổi bật ở nhiều nơi miền núi phía Bắc là gì?|Núi và cao nguyên
Đỉnh Phan Xi Păng thuộc dãy núi nào?|Hoàng Liên Sơn
Ruộng bậc thang thường được làm ở đâu?|Sườn đồi, núi
Trồng chè phù hợp ở nhiều nơi có dạng địa hình nào?|Đồi
Các dân tộc ở miền núi có bản sắc văn hóa như thế nào?|Đa dạng
Sông, suối có độ dốc có thể cung cấp nguồn năng lượng gì?|Thủy năng
Giữ rừng đầu nguồn giúp hạn chế điều gì?|Xói mòn và lũ
Đền Hùng gắn với truyền thống tưởng nhớ ai?|Các Vua Hùng
Ngày Giỗ Tổ Hùng Vương theo âm lịch là ngày nào?|Mùng 10 tháng 3
Khi tìm hiểu văn hóa dân tộc cần giữ thái độ gì?|Tôn trọng sự khác biệt
`);
add('history4','Đồng bằng Bắc Bộ và Thăng Long',`
Đồng bằng Bắc Bộ được bồi đắp chủ yếu bởi hệ thống sông nào?|Sông Hồng và sông Thái Bình
Địa hình đồng bằng thường có đặc điểm gì?|Khá bằng phẳng
Cây lương thực quan trọng được trồng ở đồng bằng là gì?|Lúa
Đê ven sông có vai trò quen thuộc nào?|Hạn chế ngập lụt
Thăng Long là tên gắn với thành phố nào ngày nay?|Hà Nội
Lý Công Uẩn dời đô ra Thăng Long vào năm nào?|1010
Văn Miếu gắn với truyền thống nào?|Hiếu học
Nghề làm gốm, dệt và đúc truyền thống thuộc nhóm nghề gì?|Thủ công
Vùng đồng bằng cần chủ động bảo vệ điều gì khi mưa lớn?|Đê điều và an toàn dân cư
Tìm hiểu di sản cần tránh hành động nào?|Làm hư hại hiện vật
`);
add('history4','Bắc Trung Bộ và Nam Trung Bộ',`
Dải đất miền Trung nằm giữa biển và dạng địa hình nào chủ yếu?|Đồi núi
Hoạt động đánh bắt và nuôi trồng gắn với tài nguyên nào?|Biển và nước
Thiên tai bão, lũ cần được ứng phó theo điều gì?|Cảnh báo và hướng dẫn an toàn
Huế nổi tiếng với quần thể kiến trúc gắn với vai trò nào trong lịch sử?|Kinh đô
Phố cổ Hội An thể hiện dấu ấn của hoạt động gì?|Giao thương
Tháp Chăm gắn với nền văn hóa nào?|Chăm-pa
Hoàng Sa và Trường Sa là các quần đảo thuộc quốc gia nào?|Việt Nam
Bảo vệ môi trường biển cần tránh hành động nào?|Xả rác xuống biển
Du lịch bền vững cần đi cùng điều gì?|Bảo vệ di sản và môi trường
Nguồn tư liệu về địa giới hiện nay cần dùng loại nào?|Bản đồ và tài liệu đã cập nhật
`);
add('history4','Cao nguyên, đồng bằng Nam Bộ và biển đảo',`
Địa hình cao nguyên có mặt tương đối bằng nhưng ở đâu?|Độ cao lớn hơn đồng bằng
Đất đỏ badan thuận lợi cho nhóm cây nào ở nhiều nơi?|Cây công nghiệp lâu năm
Cồng chiêng gắn với đời sống văn hóa của nhiều cộng đồng ở đâu?|Khu vực Tây Nguyên
Đồng bằng Nam Bộ gắn với hệ thống sông lớn nào?|Sông Cửu Long và sông Đồng Nai
Mạng lưới sông rạch thuận lợi cho loại giao thông nào?|Đường thủy
Lúa và cây ăn quả là sản phẩm quan trọng của vùng nào?|Đồng bằng Nam Bộ
Chợ nổi là hình thức trao đổi gắn với đâu?|Sông nước
Rừng ngập mặn giúp bảo vệ khu vực nào?|Ven biển
Vùng biển Việt Nam có ý nghĩa gì?|Tài nguyên, giao thông và chủ quyền
Khi tìm hiểu các vùng hiện nay cần phân biệt điều gì?|Không gian tự nhiên và địa giới hành chính
`);
add('history5','Việt Nam: lãnh thổ, thiên nhiên, con người',`
Việt Nam nằm ở khu vực nào của châu Á?|Đông Nam Á
Việt Nam có phần đất liền giáp biển nào?|Biển Đông
Thủ đô của Việt Nam là thành phố nào?|Hà Nội
Địa hình đất liền Việt Nam có nhiều dạng nào?|Đồi núi và đồng bằng
Khí hậu có sự khác nhau theo miền và độ cao không?|Có
Sông ngòi cung cấp nguồn nước cho hoạt động gì?|Sinh hoạt và sản xuất
Dân cư Việt Nam gồm những cộng đồng nào?|Nhiều dân tộc
Tôn trọng bản sắc văn hóa giúp điều gì?|Đoàn kết cộng đồng
Biển, đảo có ý nghĩa đối với điều gì?|Phát triển và bảo vệ Tổ quốc
Số liệu và bản đồ hành chính cần kiểm tra yếu tố nào?|Thời điểm cập nhật
`);
add('history5','Các quốc gia đầu tiên và giữ nước',`
Nhà nước Văn Lang gắn với thời đại nào?|Các Vua Hùng
Âu Lạc gắn với nhân vật lịch sử nào?|An Dương Vương
Cổ Loa là di tích gắn với nhà nước nào?|Âu Lạc
Khởi nghĩa Hai Bà Trưng thể hiện tinh thần gì?|Đấu tranh giành độc lập
Trận Bạch Đằng năm 938 gắn với ai?|Ngô Quyền
Chiến thắng năm 938 có ý nghĩa lớn nào?|Mở ra thời kì độc lập lâu dài
Nhà Lý dời đô ra đâu?|Thăng Long
Các cuộc kháng chiến chống Mông–Nguyên gắn với triều đại nào?|Nhà Trần
Khởi nghĩa Lam Sơn gắn với lãnh tụ nào?|Lê Lợi
Phong trào Tây Sơn gắn với vị vua Quang Trung có tên là gì?|Nguyễn Huệ
`);
add('history5','Độc lập dân tộc trong thời hiện đại',`
Nguyễn Tất Thành ra đi tìm đường cứu nước vào năm nào?|1911
Ngày Quốc khánh Việt Nam là ngày nào?|2 tháng 9
Bản Tuyên ngôn Độc lập năm 1945 được đọc tại đâu?|Quảng trường Ba Đình
Ai đọc Tuyên ngôn Độc lập năm 1945?|Chủ tịch Hồ Chí Minh
Chiến thắng Điện Biên Phủ diễn ra năm nào?|1954
Hiệp định Giơ-ne-vơ về Đông Dương được kí năm nào?|1954
Hiệp định Pa-ri về Việt Nam được kí năm nào?|1973
Ngày 30 tháng 4 năm 1975 gắn với sự kiện nào?|Giải phóng miền Nam
Đất nước thống nhất tạo điều kiện cho nhiệm vụ gì?|Xây dựng và phát triển chung
Tìm hiểu chiến tranh cần trân trọng giá trị nào?|Hòa bình
`);
add('history5','Các nước láng giềng và khu vực',`
Quốc gia ở phía bắc và có đường biên giới đất liền với Việt Nam là gì?|Trung Quốc
Lào giáp Việt Nam về phía nào chủ yếu?|Phía tây
Cam-pu-chia là một nước thuộc khu vực nào?|Đông Nam Á
Thủ đô của Lào là gì?|Viêng Chăn
Thủ đô của Cam-pu-chia là gì?|Phnôm Pênh
Thủ đô của Trung Quốc là gì?|Bắc Kinh
ASEAN là tổ chức hợp tác của các nước thuộc khu vực nào?|Đông Nam Á
Hợp tác giữa các quốc gia nhằm góp phần vào điều gì?|Hòa bình và phát triển
Tìm hiểu văn hóa nước bạn cần thái độ gì?|Tôn trọng
Khi sử dụng bản đồ quốc gia cần đọc phần nào?|Tên, chú giải và hướng
`);
add('history5','Các châu lục và đại dương',`
Châu lục có diện tích lớn nhất là gì?|Châu Á
Hoang mạc Xa-ha-ra thuộc châu lục nào?|Châu Phi
Dãy An-đét thuộc châu lục nào?|Châu Mỹ
Châu Nam Cực có đặc điểm nổi bật nào?|Rất lạnh và nhiều băng
Ô-xtrây-li-a thường được học trong khu vực châu lục nào?|Châu Đại Dương
Đại dương có diện tích lớn nhất là gì?|Thái Bình Dương
Đại Tây Dương nằm giữa châu Mỹ và những châu lục nào?|Châu Âu, châu Phi
Bản đồ thế giới thể hiện các phần lớn nào?|Châu lục và đại dương
Khí hậu khác nhau tạo nên điều gì?|Cảnh quan tự nhiên đa dạng
Con người ở các châu lục cần cùng bảo vệ gì?|Môi trường Trái Đất
`);
add('history5','Cùng xây dựng thế giới hòa bình',`
Hòa bình giúp trẻ em có điều kiện gì?|Học tập và phát triển an toàn
Phân biệt đối xử có phù hợp với quyền con người không?|Không
Tôn trọng sự khác biệt giúp các cộng đồng thế nào?|Chung sống và hợp tác
Đối thoại là cách giải quyết mâu thuẫn bằng gì?|Trao đổi và lắng nghe
Di sản thế giới cần được gìn giữ cho ai?|Các thế hệ hôm nay và mai sau
Biến đổi khí hậu là vấn đề cần sự hợp tác của ai?|Nhiều quốc gia và cộng đồng
Trao đổi văn hóa giúp con người hiểu điều gì?|Đời sống và giá trị của nhau
Liên Hợp Quốc được thành lập nhằm góp phần gìn giữ điều gì?|Hòa bình và hợp tác quốc tế
Trẻ em có thể góp phần bảo vệ hòa bình bằng cách nào?|Tôn trọng và giúp đỡ nhau
Thông tin về sự kiện cần được kiểm tra bằng gì?|Nguồn tin đáng tin cậy
`);
add('informatics3','Thông tin và thiết bị',`
Những gì giúp ta hiểu sự vật được gọi chung là gì?|Thông tin
Chữ viết, âm thanh và hình ảnh là những dạng gì?|Dạng thông tin
Thiết bị hiển thị thông tin của máy tính là gì?|Màn hình
Thiết bị thường dùng để gõ chữ là gì?|Bàn phím
Thiết bị dùng để trỏ và nháy chọn là gì?|Chuột
Thân máy chứa nhiều bộ phận thực hiện việc gì?|Xử lí thông tin
Khi ngồi dùng máy tính, lưng nên như thế nào?|Thẳng và thoải mái
Nghỉ giải lao khi dùng máy giúp bảo vệ gì?|Mắt và cơ thể
Tắt máy nên thực hiện theo cách nào?|Đúng quy trình
Có nên tự tháo thiết bị điện không?|Không nên
`);
add('informatics3','Chuột, bàn phím và gõ chữ',`
Di chuyển chuột làm thay đổi vị trí gì?|Con trỏ
Nháy đúp thường gồm mấy lần nháy nhanh?|Hai lần
Phím dài tạo khoảng trắng gọi là gì?|Space
Phím xóa kí tự bên trái con trỏ là gì?|Backspace
Phím xuống dòng khi soạn văn bản là gì?|Enter
Hai phím có gờ ở hàng cơ sở là những phím nào?|F và J
Tay nên đặt ở đâu khi bắt đầu luyện gõ?|Hàng phím cơ sở
Gõ đúng ngón giúp rèn điều gì?|Kĩ năng gõ bàn phím
Phím Shift có thể giúp gõ loại chữ nào khi giữ cùng phím chữ?|Chữ hoa
Khi gõ sai cần làm gì?|Sửa lỗi rồi tiếp tục luyện
`,'Gõ một câu ngắn, kiểm tra khoảng trắng và sửa lỗi; không cần gõ nhanh.');
add('informatics3','Internet và an toàn thông tin',`
Internet giúp các thiết bị làm gì?|Kết nối và trao đổi thông tin
Phần mềm dùng để mở trang web là gì?|Trình duyệt
Trang web có thể chứa chữ và những dạng thông tin nào?|Hình ảnh, âm thanh, video
Địa chỉ nhà và mật khẩu thuộc loại thông tin gì?|Thông tin riêng tư
Có nên đưa mật khẩu cho người lạ không?|Không nên
Gặp nội dung làm lo lắng trên mạng cần báo ai?|Người lớn tin cậy
Không phải thông tin nào trên mạng cũng thế nào?|Đúng và phù hợp
Muốn dùng thông tin từ mạng cần làm gì?|Kiểm tra nguồn và xin phép khi cần
Tin nhắn lạ yêu cầu gửi tiền nên được xử lí thế nào?|Không làm theo và báo người lớn
Cư xử trên mạng cần giống ngoài đời ở điểm nào?|Lịch sự và tôn trọng
`);
add('informatics3','Sắp xếp tệp, thư mục và trình chiếu',`
Tệp là nơi lưu gì trên máy tính?|Dữ liệu
Thư mục giúp làm gì với tệp?|Sắp xếp và quản lí
Tên tệp nên thể hiện điều gì?|Nội dung dễ nhận biết
Tạo thư mục theo môn học giúp việc tìm tệp thế nào?|Dễ hơn
Trước khi xóa tệp, cần kiểm tra điều gì?|Tệp có còn cần dùng không
Bài trình chiếu gồm những trang gọi là gì?|Trang chiếu
Chữ trên trang chiếu cần như thế nào?|Ngắn gọn và dễ đọc
Ảnh minh họa cần phù hợp với điều gì?|Nội dung
Lưu bài giúp tránh điều gì?|Mất phần việc đã làm
Khi dùng ảnh của người khác cần chú ý gì?|Quyền sử dụng và nguồn
`);
add('informatics3','Chia việc và mô tả công việc',`
Một việc lớn có thể chia thành gì?|Các việc nhỏ
Thực hiện công việc cần chú ý điều gì?|Thứ tự các bước
Mô tả công việc rõ giúp người khác làm gì?|Thực hiện theo
Nếu làm sai một bước cần làm gì?|Kiểm tra và sửa
Trong hướng dẫn rửa tay, mở vòi thường trước hay sau làm ướt tay?|Trước
Khi lựa chọn cách làm cần căn cứ điều gì?|Điều kiện cụ thể
Câu “Nếu trời mưa thì mang ô” thể hiện điều gì?|Làm việc theo điều kiện
Việc xếp sách theo tên môn giúp rèn kĩ năng gì?|Phân loại và sắp xếp
Một hướng dẫn cần dùng lời thế nào?|Rõ ràng và cụ thể
Kiểm tra kết quả là bước có cần không?|Có cần
`);
add('informatics4','Thiết bị, phần mềm và lưu trữ',`
Phần cứng là những bộ phận có thể làm gì?|Nhìn thấy và chạm vào
Phần mềm cung cấp gì để máy thực hiện nhiệm vụ?|Các lệnh và hướng dẫn
Bàn phím thuộc phần cứng hay phần mềm?|Phần cứng
Trình soạn thảo văn bản thuộc loại gì?|Phần mềm
Thiết bị lưu trữ dùng để làm gì?|Lưu dữ liệu
Tệp và thư mục cần đặt tên thế nào?|Rõ nghĩa, dễ tìm
Sao chép tệp tạo ra điều gì?|Một bản sao
Di chuyển tệp làm thay đổi điều gì?|Vị trí lưu tệp
Xóa nhầm dữ liệu có thể gây điều gì?|Mất dữ liệu cần thiết
Bảo quản thiết bị cần tránh điều gì?|Nước và va đập mạnh
`);
add('informatics4','Tìm kiếm, bản quyền và ứng xử',`
Từ khóa tìm kiếm nên như thế nào?|Ngắn gọn và đúng nội dung
Kết quả tìm kiếm có cần đối chiếu nguồn không?|Có cần
Ảnh có bản quyền cần được dùng theo điều gì?|Điều kiện cho phép
Ghi nguồn tài liệu thể hiện điều gì?|Tôn trọng tác giả
Thông tin cá nhân của bạn có được tự ý đăng không?|Không
Mật khẩu an toàn nên khó để người khác làm gì?|Đoán được
Gặp bắt nạt trên mạng cần làm gì?|Lưu bằng chứng và báo người tin cậy
Thông tin gây sốc chưa kiểm chứng có nên chia sẻ ngay không?|Không nên
Thời gian dùng thiết bị cần được sắp xếp thế nào?|Hợp lí và có nghỉ ngơi
Ngôn ngữ trong nhóm học trực tuyến cần ra sao?|Tôn trọng và đúng mực
`);
add('informatics4','Soạn thảo văn bản',`
Con trỏ soạn thảo cho biết điều gì?|Vị trí nhập kí tự
Muốn sửa một từ cần đưa con trỏ đến đâu?|Vị trí cần sửa
Chọn văn bản trước khi định dạng giúp tác động vào đâu?|Phần được chọn
Lệnh sao chép thường có tên gì?|Copy
Lệnh dán thường có tên gì?|Paste
Chữ đậm thường dùng để làm gì?|Nhấn mạnh nội dung
Chọn phông chữ cần ưu tiên điều gì?|Dễ đọc
Đoạn văn căn giữa thường phù hợp với phần nào?|Tiêu đề ngắn
Chèn ảnh cần bảo đảm điều gì?|Phù hợp nội dung và dễ nhìn
Sau khi chỉnh sửa nên thực hiện việc gì?|Lưu lại
`,'Soạn một đoạn giới thiệu lớp; định dạng tiêu đề, lưu với tên dễ nhận biết.');
add('informatics4','Trình chiếu và đa phương tiện',`
Một trang chiếu nên chứa lượng thông tin thế nào?|Vừa đủ, dễ theo dõi
Tiêu đề trang chiếu giúp người xem biết gì?|Nội dung chính
Ảnh minh họa nên liên quan đến điều gì?|Chủ đề
Hiệu ứng cần dùng thế nào?|Vừa phải và có mục đích
Khi trình bày cần hướng sự chú ý tới ai?|Người nghe
Chạy thử trình chiếu giúp phát hiện điều gì?|Lỗi và chỗ cần sửa
Cỡ chữ quá nhỏ gây khó khăn gì?|Khó đọc
Dùng nhiều màu không phù hợp có thể gây gì?|Rối mắt
Video, âm thanh cần được kiểm tra điều gì?|Nội dung và quyền sử dụng
Lưu bản sao giúp phòng tình huống nào?|Mất hoặc hỏng tệp chính
`);
add('informatics4','Lập trình trực quan',`
Chương trình máy tính là gì?|Dãy lệnh cho máy thực hiện
Trong môi trường lập trình kéo thả, lệnh thường có dạng gì?|Khối lệnh
Nhân vật thực hiện điều gì theo chương trình?|Các hành động được chỉ dẫn
Thứ tự khối lệnh có ảnh hưởng kết quả không?|Có
Khối lặp giúp thực hiện một việc như thế nào?|Nhiều lần
Chạy thử chương trình giúp tìm gì?|Lỗi
Sửa chương trình cần dựa vào điều gì?|Kết quả chạy và mục tiêu
Lệnh chờ dùng để làm gì?|Tạm dừng trong một khoảng thời gian
Một chương trình nên được kiểm tra sau khi nào?|Sau khi tạo hoặc sửa
Chia bài toán thành bước nhỏ giúp lập trình thế nào?|Dễ hiểu và dễ kiểm tra
`);
add('informatics5','Thông tin và giải quyết vấn đề',`
Khi giải quyết vấn đề, cần xác định điều gì trước?|Mục tiêu và dữ kiện
Thông tin phù hợp cần đáp ứng điều gì?|Đúng nhu cầu và đáng tin cậy
Phân biệt sự kiện và ý kiến giúp điều gì?|Đánh giá thông tin
Nguồn tin có tác giả rõ ràng giúp làm gì?|Kiểm tra độ tin cậy
Tổ chức thư mục theo chủ đề hỗ trợ việc gì?|Tìm và quản lí dữ liệu
Bản sao lưu cần được lưu ở đâu phù hợp?|Vị trí an toàn khác bản chính
Trước khi chia sẻ tệp có dữ liệu riêng tư cần làm gì?|Kiểm tra và xin phép
Có nên dùng cùng một mật khẩu dễ đoán cho mọi nơi không?|Không nên
Gặp yêu cầu cung cấp mã xác nhận cần làm gì?|Không chia sẻ và báo người tin cậy
Quyền riêng tư của người khác cần được làm gì?|Tôn trọng
`);
add('informatics5','Tìm kiếm và sản phẩm số có trách nhiệm',`
Từ khóa quá rộng thường tạo kết quả thế nào?|Nhiều kết quả khó chọn
Điều chỉnh từ khóa giúp làm gì?|Tìm thông tin sát nhu cầu
Nguồn được cập nhật cần chú ý yếu tố nào?|Ngày đăng và ngày sửa
Ảnh tự tạo có lợi ích gì?|Chủ động nội dung và quyền sử dụng
Trích dẫn giúp người đọc làm gì?|Tìm lại nguồn
Sử dụng sản phẩm số cần tôn trọng điều gì?|Bản quyền và điều kiện sử dụng
Thông tin giả có thể gây điều gì?|Hiểu sai và thiệt hại
Chia sẻ ảnh bạn học cần có điều gì?|Sự đồng ý phù hợp
Bài làm số nên được rà soát những lỗi nào?|Nội dung, trình bày và nguồn
Đối thoại trên mạng cần tránh hành vi nào?|Xúc phạm và bắt nạt
`);
add('informatics5','Văn bản, hình ảnh và trình chiếu',`
Tìm và thay thế trong văn bản hỗ trợ việc gì?|Sửa nội dung lặp lại
Định dạng đoạn giúp văn bản thế nào?|Rõ ràng và có cấu trúc
Danh sách gạch đầu dòng phù hợp khi trình bày gì?|Các ý cùng nhóm
Ảnh bị kéo méo nên được chỉnh ra sao?|Giữ tỉ lệ phù hợp
Trình bày nhiều trang chiếu cần bảo đảm điều gì?|Mạch nội dung thống nhất
Đầu trang và tiêu đề giúp người đọc gì?|Theo dõi cấu trúc
Bảng đơn giản có thể dùng để trình bày gì?|Thông tin theo hàng và cột
Kiểm tra chính tả tự động có thay thế hoàn toàn người đọc không?|Không
Lưu tệp đúng nơi giúp việc chia sẻ thế nào?|Dễ hơn
Sản phẩm hoàn thiện cần được kiểm tra với điều gì?|Yêu cầu ban đầu
`);
add('informatics5','Lập trình tuần tự, lặp và điều kiện',`
Cấu trúc tuần tự thực hiện lệnh theo điều gì?|Thứ tự
Cấu trúc lặp phù hợp với công việc nào?|Lặp đi lặp lại
Cấu trúc rẽ nhánh chọn việc theo gì?|Điều kiện
Điều kiện có thể nhận các giá trị nào?|Đúng hoặc sai
Biến dùng để làm gì?|Lưu giá trị có thể thay đổi
Lệnh tăng điểm sau câu đúng cần tác động vào đâu?|Biến điểm
Một vòng lặp cần kiểm tra điều gì?|Số lần hoặc điều kiện dừng
Kiểm thử nên bao gồm dữ liệu thế nào?|Nhiều trường hợp phù hợp
Khi kết quả sai, cần lần theo điều gì?|Các bước và giá trị trong chương trình
Giải thích thuật toán giúp người khác làm gì?|Hiểu cách giải quyết vấn đề
`,'Viết trên giấy một chương trình có lặp hoặc điều kiện; dự đoán kết quả rồi thử trong phần mềm học tập.');
add('technology3','Tự nhiên và sản phẩm công nghệ',`
Đồ vật do con người tạo ra phục vụ nhu cầu có thể gọi là gì?|Sản phẩm công nghệ
Cây đang mọc tự nhiên thuộc tự nhiên hay sản phẩm công nghệ?|Tự nhiên
Bàn học là ví dụ của loại gì?|Sản phẩm do con người tạo ra
Sử dụng đồ dùng cần đọc điều gì?|Hướng dẫn
Đèn học giúp cung cấp gì?|Ánh sáng
Bật đèn học cần đặt ở nơi thế nào?|Ổn định và phù hợp
Quạt điện giúp tạo ra gì?|Luồng gió
Lưới bảo vệ của quạt có vai trò gì?|Hạn chế chạm vào bộ phận quay
Có nên thò tay vào quạt đang chạy không?|Không nên
Thiết bị điện có bất thường cần báo ai?|Người lớn
`);
add('technology3','Máy thu thanh, thu hình và an toàn',`
Máy thu thanh chủ yếu cung cấp dạng thông tin nào?|Âm thanh
Máy thu hình cung cấp hình ảnh và gì?|Âm thanh
Chọn chương trình cần phù hợp với điều gì?|Độ tuổi và mục đích
Âm lượng quá lớn ảnh hưởng điều gì?|Thính giác và người xung quanh
Xem màn hình cần giữ điều gì?|Khoảng cách và tư thế phù hợp
Khi không sử dụng thiết bị cần làm gì?|Tắt đúng cách
Dây điện bị hở cần xử lí thế nào?|Tránh chạm và báo người lớn
Đồ điện cần tránh nơi thế nào?|Ẩm ướt
Sử dụng nhiều thiết bị cần chú ý điều gì?|An toàn và tiết kiệm
Nội dung không phù hợp cần làm gì?|Dừng xem và báo người lớn
`);
add('technology3','Vật liệu, dụng cụ và làm đồ dùng',`
Giấy, bìa và que gỗ có thể dùng để làm gì?|Sản phẩm thủ công
Trước khi làm sản phẩm cần xác định gì?|Yêu cầu và vật liệu
Kéo dùng để làm gì?|Cắt vật liệu phù hợp
Dùng kéo cần chú ý điều gì?|An toàn cho mình và người khác
Thước giúp thực hiện công việc gì?|Đo và kẻ
Gấp theo nếp giúp sản phẩm thế nào?|Đúng hình dạng
Hồ dán cần dùng lượng thế nào?|Vừa đủ
Làm biển báo mô hình cần chú ý gì?|Màu sắc và kí hiệu đúng
Đồ chơi tự làm cần được kiểm tra điều gì?|Độ chắc và an toàn
Đánh giá sản phẩm cần dựa vào đâu?|Yêu cầu ban đầu
`,'Làm thẻ tên hoặc mô hình biển báo bằng bìa với dụng cụ an toàn; chụp/ghi mô tả và tự kiểm tra theo yêu cầu.');
add('technology4','Hoa, cây cảnh và chăm sóc',`
Hoa và cây cảnh giúp không gian thế nào?|Đẹp và gần gũi thiên nhiên
Chọn chậu trồng cần phù hợp với điều gì?|Loại cây và kích thước
Lỗ thoát nước của chậu có ích gì?|Tránh đọng nước quá mức
Giá thể cần tạo điều kiện gì cho rễ?|Giữ ẩm và thông thoáng phù hợp
Tưới cây nên theo điều gì?|Nhu cầu của cây và điều kiện thực tế
Chăm cây cần quan sát dấu hiệu nào?|Đất, lá và sự phát triển
Dụng cụ làm vườn cần sử dụng thế nào?|Đúng cách và có giám sát khi cần
Bón phân cần theo điều gì?|Hướng dẫn phù hợp
Đặt cây cần chú ý yếu tố môi trường nào?|Ánh sáng
Báo cáo chăm cây nên ghi gì?|Việc đã làm và thay đổi quan sát được
`);
add('technology4','Gieo hạt và trồng cây trong chậu',`
Trước khi gieo hạt cần chuẩn bị gì?|Hạt, chậu và giá thể phù hợp
Hạt giống cần được chọn thế nào?|Phù hợp và có chất lượng
Gieo quá dày có thể gây điều gì?|Cây con cạnh tranh điều kiện sống
Sau khi gieo cần giữ điều kiện gì phù hợp?|Độ ẩm
Cây con mới trồng cần được đối xử thế nào?|Nhẹ nhàng
Trồng đúng độ sâu giúp bộ phận nào được bảo vệ?|Rễ
Có nên tưới nước quá nhiều cho mọi cây không?|Không nên
Ghi chép ngày gieo giúp theo dõi điều gì?|Thời gian phát triển
Cây yếu cần được xem xét những yếu tố nào?|Nước, ánh sáng và giá thể
Chăm cây đều đặn giúp rèn điều gì?|Trách nhiệm
`);
add('technology4','Lắp ghép mô hình và đồ chơi',`
Trước khi lắp mô hình cần đọc gì?|Hướng dẫn và yêu cầu
Chi tiết mô hình cần được kiểm đếm khi nào?|Trước và sau khi làm
Mối ghép chắc giúp mô hình thế nào?|Ổn định
Lắp sai chi tiết cần làm gì?|Tháo và sửa an toàn
Thử sản phẩm giúp phát hiện điều gì?|Lỗi và chỗ chưa phù hợp
Làm đồ chơi từ vật liệu tái sử dụng giúp gì?|Giảm rác và tiết kiệm
Đồ chơi có cạnh sắc cần được làm gì?|Xử lí an toàn trước khi dùng
Làm việc nhóm cần phân chia gì?|Nhiệm vụ
Cải tiến sản phẩm cần căn cứ vào đâu?|Kết quả kiểm tra
Sản phẩm tốt cần đáp ứng điều gì?|Công dụng, độ chắc và an toàn
`,'Lắp một mô hình đơn giản theo hướng dẫn; ghi thứ tự các bước và điểm cần cải tiến.');
add('technology5','Vai trò công nghệ và sáng chế',`
Công nghệ giúp con người làm gì?|Giải quyết nhu cầu và công việc
Một sản phẩm mới nên xuất phát từ điều gì?|Nhu cầu thực tế
Sáng chế gắn với hoạt động nào?|Tìm cách giải quyết mới
Thiết kế sản phẩm cần xác định gì trước?|Vấn đề và yêu cầu
Vẽ phác thảo giúp thể hiện điều gì?|Ý tưởng sản phẩm
Chọn vật liệu cần xét yếu tố nào?|Công dụng, an toàn và điều kiện
Mô hình ban đầu dùng để làm gì?|Thử ý tưởng
Kiểm thử giúp phát hiện điều gì?|Ưu điểm và hạn chế
Cải tiến dựa trên điều gì?|Kết quả thử và phản hồi
Người sáng tạo cần tôn trọng điều gì?|Ý tưởng và quyền của người khác
`);
add('technology5','Sử dụng thiết bị trong gia đình',`
Điện thoại dùng để liên lạc cần được sử dụng thế nào?|Đúng nhu cầu và có trách nhiệm
Số liên lạc khẩn cấp cần dùng trong trường hợp nào?|Tình huống cần trợ giúp thực sự
Có nên gọi đùa đến số khẩn cấp không?|Không nên
Tủ lạnh giúp bảo quản thực phẩm nhờ điều kiện gì?|Nhiệt độ thấp phù hợp
Thực phẩm trong tủ lạnh nên sắp xếp thế nào?|Có phân loại và theo hướng dẫn
Đóng cửa tủ lạnh sau khi dùng giúp gì?|Tiết kiệm điện và giữ nhiệt độ
Thiết bị có mùi khét cần làm gì?|Ngừng dùng an toàn và báo người lớn
Vệ sinh thiết bị điện cần tuân theo gì?|Hướng dẫn an toàn
Thông tin cá nhân khi dùng điện thoại cần được gìn giữ thế nào?|Không chia sẻ tùy tiện
Đồ điện hỏng cần ai kiểm tra?|Người có chuyên môn
`);
add('technology5','Thiết kế và sản phẩm lắp ghép',`
Một bản thiết kế cần thể hiện điều gì?|Hình dạng, bộ phận và cách làm
Mô hình xe cần bộ phận nào để lăn?|Bánh xe và trục phù hợp
Mối ghép quá lỏng có thể làm sản phẩm thế nào?|Thiếu ổn định
Mạch điện đơn giản cần nguồn và gì để hoạt động?|Dây nối, thiết bị và đường kín phù hợp
Có nên thử mạch điện với điện lưới khi chưa được phép không?|Không nên
Thử nghiệm cần có tiêu chí gì?|Rõ ràng và phù hợp yêu cầu
Ghi lại phiên bản sản phẩm giúp làm gì?|So sánh và cải tiến
Vật liệu còn dùng được nên làm gì?|Thu gom và tái sử dụng phù hợp
Trình bày sản phẩm cần giải thích điều gì?|Công dụng và cách hoạt động
Đánh giá nhóm cần dựa trên điều gì?|Sản phẩm và quá trình hợp tác
`,'Thiết kế trên giấy một sản phẩm phục vụ học tập. Ghi vật liệu, các bước, tiêu chí an toàn và cách kiểm tra.');
add('technology3','Bộ phận và thao tác với đèn, quạt',`
Bộ phận đỡ đèn học đứng vững là gì?|Đế đèn
Bộ phận phát sáng của đèn thường gọi là gì?|Bóng đèn hoặc nguồn sáng
Công tắc giúp thực hiện thao tác gì?|Bật và tắt
Chụp đèn giúp định hướng điều gì?|Ánh sáng
Đặt đèn cần tránh tạo điều gì trên vùng viết?|Bóng tay che chữ
Bộ phận tạo luồng gió của quạt là gì?|Cánh quạt
Lồng quạt có chức năng gì?|Bảo vệ người dùng khỏi cánh quay
Nút điều khiển quạt giúp thay đổi điều gì?|Trạng thái hoạt động và tốc độ
Di chuyển hoặc vệ sinh quạt cần thực hiện khi nào?|Sau khi ngừng hoạt động và theo hướng dẫn an toàn
Khi thấy dây điện hỏng cần làm gì?|Không dùng và báo người lớn
`,'Cùng người lớn chỉ tên các bộ phận đèn hoặc quạt; tập bật/tắt theo hướng dẫn, không tháo thiết bị.');
add('technology3','Thu phát thông tin và làm sản phẩm',`
Đài phát thanh gửi đi dạng thông tin nào?|Chương trình âm thanh
Máy thu thanh nhận tín hiệu để làm gì?|Phát lại âm thanh
Đài truyền hình cung cấp chương trình bằng hình ảnh và gì?|Âm thanh
Chọn kênh giúp người dùng làm gì?|Chọn chương trình
Điều chỉnh âm lượng cần chú ý ai?|Bản thân và người xung quanh
Trước khi làm mô hình cần chuẩn bị điều gì?|Vật liệu và dụng cụ
Biển báo mô hình cần đúng yếu tố nào?|Hình dạng, màu sắc và kí hiệu
Làm hộp bút bằng bìa cần kiểm tra điều gì?|Độ chắc và công dụng
Đồ chơi cần tránh chi tiết thế nào?|Sắc nhọn hoặc dễ gây nguy hiểm
Tổng chi phí vật liệu được tính bằng cách nào?|Cộng các khoản đã dùng
`);
add('technology4','Lựa chọn cây và đánh giá sản phẩm',`
Hoa hồng là ví dụ của hoa hay dụng cụ?|Hoa
Cây cảnh lá thường được chọn vì đặc điểm nào?|Lá và dáng cây có giá trị trang trí
Chậu quá nhỏ có thể làm hạn chế điều gì?|Không gian phát triển của rễ
Giá thể cần sạch để hạn chế điều gì?|Mầm gây hại và tạp chất
Gieo hạt cần theo hướng dẫn của loại gì?|Loại cây
Chậu cây cần được quan sát thường xuyên để làm gì?|Điều chỉnh chăm sóc phù hợp
Các chi tiết lắp ghép nên được sắp xếp thế nào?|Theo loại và dễ kiểm đếm
Dụng cụ siết mối ghép cần dùng ra sao?|Đúng loại và vừa lực
Khi đánh giá đồ chơi cần so sánh với gì?|Yêu cầu và tiêu chí đã đặt
Tính chi phí giúp người làm sản phẩm lựa chọn gì?|Vật liệu phù hợp điều kiện
`);
add('technology5','Mô hình xe điện chạy bằng pin',`
Nguồn điện thường dùng cho mô hình xe học tập là gì?|Pin điện áp thấp phù hợp
Bộ phận biến điện năng thành chuyển động của mô hình là gì?|Động cơ điện
Bánh xe nối với bộ phận nào để quay thuận lợi?|Trục
Mạch điện cần có đường dẫn như thế nào để hoạt động?|Kín và đúng cách nối
Công tắc dùng để làm gì?|Đóng hoặc ngắt mạch
Lắp pin cần chú ý điều gì?|Đúng cực và hướng dẫn của bộ dụng cụ
Khi xe không chạy, cần làm gì trước?|Ngừng thử và kiểm tra theo hướng dẫn
Chạy thử mô hình nên chọn mặt sàn thế nào?|Bằng phẳng và an toàn
Có nên nối trực tiếp hai cực pin bằng dây không?|Không nên
Ghi kết quả thử xe giúp làm gì?|Tìm lỗi và cải tiến
`,'Dùng bộ lắp ghép điện áp thấp với người lớn; đọc hướng dẫn của bộ dụng cụ, lắp thử và ghi kết quả. Không dùng điện lưới.');
add('technology5','Mô hình điện gió và điện mặt trời',`
Cánh của mô hình điện gió được làm quay bởi gì?|Gió
Máy phát điện trong mô hình biến chuyển động thành gì?|Điện năng
Tấm pin mặt trời tạo điện nhờ nguồn nào?|Ánh sáng
Khi thử mô hình điện gió cần thay đổi yếu tố nào để so sánh?|Tốc độ gió
Khi thử điện mặt trời cần thay đổi yếu tố nào để so sánh?|Độ sáng
Thử nghiệm công bằng nên thay đổi bao nhiêu yếu tố chính một lần?|Một yếu tố
Dây nối cần bảo đảm điều gì?|Đúng vị trí và tiếp xúc phù hợp
Bộ phận có cánh quay cần được giữ ra sao?|Tránh chạm khi đang quay
Ghi số liệu và nhận xét giúp kiểm tra điều gì?|Mối liên hệ giữa điều kiện và kết quả
Kết luận cần dựa vào đâu?|Điều đã thử và quan sát
`,'Quan sát hoặc dùng mô hình học tập an toàn cùng người lớn. Ghi thay đổi khi ánh sáng hoặc tốc độ gió thay đổi; không tự chế thiết bị nối điện lưới.');
add('science5','Các giai đoạn lớn lên của con người',`
Con người bắt đầu cuộc sống sau khi sinh ở giai đoạn nào?|Sơ sinh
Giai đoạn trước khi sinh diễn ra ở đâu?|Trong cơ thể người mẹ
Trẻ nhỏ cần ai chăm sóc và bảo vệ?|Người chăm sóc có trách nhiệm
Cơ thể mỗi người phát triển theo tốc độ giống hệt nhau không?|Không
Tuổi thiếu niên thường có thay đổi ở mặt nào?|Cơ thể và tâm lí
Tôn trọng cơ thể bao gồm việc gì?|Không trêu chọc ngoại hình
Khi có câu hỏi về sự lớn lên cần hỏi ai?|Người lớn tin cậy hoặc người có chuyên môn
Giấc ngủ và nghỉ ngơi phù hợp có ích cho điều gì?|Phát triển và hồi phục
Các thế hệ cần ứng xử với nhau như thế nào?|Tôn trọng và chăm sóc phù hợp
Tự bảo vệ cơ thể cần kết hợp với điều gì?|Tìm sự hỗ trợ khi cần
`);
export const knowledgeCourses={};
for(const [key,units] of Object.entries(data)){
 const match=key.match(/^(.*?)([1-5])$/),subject=match[1],grade=Number(match[2]);
 knowledgeCourses[`${grade}:${subject}`]=expandUnits(grade,subject,units,2);
}
export function buildKnowledge(lesson){
 const facts=lesson.facts,notes=facts.map(([q,a])=>`${q} ${a}.`).join('\n');
 return Array.from({length:10},(_,i)=>{
  const index=(i+lesson.step*3)%facts.length,[prompt,answer]=facts[index];
  const distractors=facts.filter((_,j)=>j!==index&&facts[j][1]!==answer).map(row=>row[1]);
  const task=exercise(prompt,answer,`Đọc ghi chú của chủ đề “${lesson.title}”, tìm dữ kiện liên quan đến câu hỏi.`,distractors.slice((i+1)%5,(i+1)%5+2),{seed:i+lesson.step,skill:`${lesson.subject}-${lesson.unit}`,passage:notes,boardPrompt:lesson.title});
  return task;
 });
}
