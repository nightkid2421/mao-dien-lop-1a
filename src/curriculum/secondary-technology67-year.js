// Original exercises for every numbered Kết nối tri thức Technology 6–7 lesson.
// Book order checked against the linked publisher/OLM tables of contents.
const banks = { 6: { technology: [] }, 7: { technology: [] } };
const sourceUrls = {
  6: 'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-cong-nghe.4493300100',
  7: 'https://olm.vn/bg/cong_nghe_lop_7?v=v2',
};
function lesson(grade, number, title, summary, activity, data) {
  const rows = data.split('\n').map((row) => row.split('|'));
  if (rows.length !== 10 || rows.some((row) => row.length !== 4)) throw new Error(`Invalid technology lesson ${grade}:${number}`);
  banks[grade].technology.push({
    id: `g${grade}-technology-book-${number}`,
    title: `Bài ${number}. ${title}`,
    chapter: `Bài ${number}: ${title}`,
    summary, activity, rows,
    sourceUrl: sourceUrls[grade],
    sourceUnits: [String(number)],
    strand: 'numbered-book-lessons',
    rubric: ['Giải thích đúng kiến thức và quy trình của bài', 'Lựa chọn có căn cứ từ điều kiện thực tế', 'Thực hiện an toàn, ghi chép và tự đánh giá kết quả'],
  });
}
lesson(6,1,'Khái quát về nhà ở','Nhà ở bảo vệ con người và đáp ứng nhu cầu sinh hoạt, riêng tư, gắn kết. Cấu tạo và phân chia không gian phải phù hợp khí hậu, địa hình và tập quán; nhà sàn, nhà nổi, nhà mặt phố và chung cư có cách thích ứng khác nhau.','Vẽ sơ đồ khu vực chức năng trong một ngôi nhà giả định; giải thích một lựa chọn thích ứng khí hậu.',`Vai trò nào thuộc chức năng của nhà ở?|Bảo vệ và phục vụ sinh hoạt|Chỉ trưng bày hàng hóa|Chỉ xác định hướng gió
Bộ phận nào nằm dưới và truyền tải trọng nhà xuống nền?|Móng nhà|Mái nhà|Cửa sổ
Cửa sổ góp phần gì cho không gian sống?|Lấy sáng và thông gió|Thay toàn bộ móng|Ngăn mọi âm thanh tuyệt đối
Khu vực nấu ăn và khu vực nghỉ ngơi được chia theo căn cứ nào?|Chức năng sử dụng|Màu quần áo chủ nhà|Tên đường
Nhà mặt phố nhiều tầng thường tận dụng yếu tố nào?|Diện tích đất và chiều cao|Diện tích mặt nước|Đất rừng tự nhiên
Chung cư phân biệt không gian nào?|Căn hộ riêng và khu dùng chung|Chỉ một phòng cho mọi hộ|Không có lối đi chung
Nhà sàn nâng nơi ở trên cột thể hiện sự thích ứng với gì?|Địa hình và tập quán sinh hoạt|Mọi nơi phải cùng kiểu nhà|Chỉ để tăng số cửa
Nhà nổi cần bộ phận nào để nổi trên nước?|Hệ thống phao|Mái ngói nặng bất kì|Chỉ cửa kính
Vì sao cùng một kiểu nhà vẫn cần điều chỉnh giữa các vùng?|Khí hậu và nhu cầu khác nhau|Mọi vùng có cùng điều kiện|Nhà chỉ phụ thuộc tên gọi
Khi thiết kế phòng cho gia đình, thông tin nào cần có trước?|Số người và nhu cầu sinh hoạt|Chỉ màu sơn yêu thích|Chỉ số lượng tranh`);
lesson(6,2,'Xây dựng nhà ở','Xây dựng nhà trải qua thiết kế, thi công thô và hoàn thiện. Vật liệu tự nhiên và nhân tạo có tính chất, công dụng khác nhau; lựa chọn cần đồng thời xét chất lượng, chi phí, môi trường và an toàn.','Phân loại vật liệu trong ảnh nhà ở; lập sơ đồ ba bước xây dựng và giải thích lí do cần thiết kế trước.',`Vật liệu nào có nguồn gốc tự nhiên?|Gỗ|Kính xây dựng|Thép xây dựng
Gạch nung thuộc loại vật liệu nào?|Vật liệu nhân tạo|Cây nguyên liệu chưa chế biến|Khoáng vật nguyên khối
Cát, xi măng và nước thường phối hợp để tạo gì?|Vữa xây dựng|Kính trong suốt|Thép tấm
Thép thường được dùng cho bộ phận nào?|Khung và cốt chịu lực|Chỉ lớp vải rèm|Chỉ nước sơn
Ngói thường có công dụng nào?|Lợp mái|Làm dây dẫn điện|Thay cánh cửa trong mọi nhà
Bước nào xác định phương án và bản vẽ trước thi công?|Thiết kế|Hoàn thiện|Sơn lại sau sử dụng
Công việc dựng khung và xây tường thuộc giai đoạn nào?|Thi công thô|Trang trí hoàn thiện|Chỉ khảo sát nhu cầu
Lắp thiết bị và sơn tường chủ yếu thuộc giai đoạn nào?|Hoàn thiện|Thiết kế ban đầu|Làm móng
Vì sao không chọn vật liệu chỉ theo giá rẻ?|Cần xét chất lượng và điều kiện sử dụng|Mọi vật liệu có cùng độ bền|Giá quyết định mọi tính chất
Học sinh phát hiện hố công trình không che chắn nên làm gì?|Tránh xa và báo người phụ trách|Tự xuống kiểm tra|Chơi sát mép hố`);
lesson(6,3,'Ngôi nhà thông minh','Nhà thông minh kết hợp thiết bị, cảm biến và điều khiển để tăng tiện ích, an ninh và tiết kiệm năng lượng. Tự động hóa cần dữ liệu đúng, cài đặt phù hợp và sự kiểm tra của người sử dụng.','Mô tả một hệ thống đèn dùng cảm biến: đầu vào, quyết định bật/tắt và lợi ích; thử tình huống cảm biến sai.',`Cảm biến chuyển động trong đèn hành lang cung cấp gì?|Tín hiệu có người di chuyển|Nhiên liệu đốt|Nguồn nước
Đèn tự bật khi trời tối thể hiện đặc điểm nào?|Điều khiển tự động theo điều kiện|Thiết bị không cần điện|Mọi đèn luôn bật
Ứng dụng trên điện thoại điều khiển rèm từ xa tạo lợi ích gì?|Thuận tiện khi sử dụng|Bỏ mọi yêu cầu an toàn|Không cần thiết bị chấp hành
Khóa thông minh và cảnh báo đột nhập thuộc nhóm chức năng nào?|An ninh và an toàn|Chỉ nấu ăn|Chỉ giặt quần áo
Cảm biến khói phát hiện bất thường nên dẫn đến việc gì?|Phát cảnh báo để xử lí kịp thời|Che kín cảm biến|Tắt mọi cảnh báo vĩnh viễn
Điều hòa tự giảm khi phòng không có người có thể giúp gì?|Giảm điện dùng không cần thiết|Tăng điện vô hạn|Thay toàn bộ thông gió tự nhiên
Nguyên lí khái quát của một hệ tự động là gì?|Nhận tín hiệu rồi điều khiển thiết bị|Bật mọi thiết bị liên tục|Không cần thông tin đầu vào
Nếu cảm biến đèn hỏng, người dùng cần gì?|Kiểm tra và nhờ sửa theo hướng dẫn|Tin đèn luôn đúng|Tự chạm dây điện hở
Vì sao thiết bị thông minh vẫn cần mật khẩu phù hợp?|Hạn chế truy cập trái phép|Làm thiết bị tiêu thụ nhiều điện|Thay việc bảo trì mọi bộ phận
Chọn hệ thống thông minh cho gia đình nên dựa vào gì?|Nhu cầu, chi phí và khả năng sử dụng|Chỉ số lượng màn hình|Cứ đắt nhất là phù hợp`);
lesson(6,4,'Thực phẩm và dinh dưỡng','Thức ăn cung cấp chất bột đường, đạm, béo, vitamin và khoáng; các nhóm thực phẩm phối hợp tạo bữa ăn cân đối. Nhu cầu thay đổi theo tuổi, hoạt động và thể trạng; không có một món đáp ứng mọi nhu cầu.','Lập thực đơn một ngày có nhóm thực phẩm đa dạng, giải thích sự phối hợp và đối chiếu thói quen uống nước.',`Cơm và bánh mì cung cấp nhiều nhóm chất nào?|Chất bột đường|Chỉ vitamin C|Chỉ nước
Thịt, cá, trứng và đậu thường là nguồn nào nổi bật?|Chất đạm|Chỉ chất xơ|Chỉ muối ăn
Dầu ăn thuộc nguồn cung cấp nhiều chất nào?|Chất béo|Chỉ chất đạm|Chỉ tinh bột
Rau và quả giúp bổ sung gì cho bữa ăn?|Vitamin, khoáng và chất xơ|Chỉ chất béo|Chỉ đạm động vật
Vai trò quan trọng của chất đạm là gì?|Góp phần xây dựng và sửa chữa cơ thể|Chỉ tạo vị ngọt|Thay hoàn toàn nước
Vì sao cần phối hợp nhiều nhóm thực phẩm?|Mỗi nhóm có vai trò dinh dưỡng khác nhau|Một nhóm luôn đủ cho mọi người|Chỉ để tăng giá bữa ăn
Bữa ăn chỉ có cơm và nước thường thiếu điều gì?|Sự đa dạng các chất dinh dưỡng|Mọi loại bột đường|Toàn bộ nước uống
Nhu cầu ăn uống phụ thuộc yếu tố nào?|Tuổi và mức hoạt động|Chỉ màu bát|Chỉ tên món
Lựa chọn đồ uống hằng ngày nên ưu tiên điều gì?|Uống đủ nước, hạn chế nước quá ngọt|Chỉ uống nước ngọt|Thay nước bằng bánh kẹo
Thói quen nào hỗ trợ ăn uống hợp lí?|Ăn đa dạng và đúng bữa|Bỏ bữa để ăn nhiều kẹo|Chỉ ăn một món quanh năm`);
lesson(6,5,'Phương pháp bảo quản và chế biến thực phẩm','Bảo quản làm chậm hư hỏng bằng điều kiện như nhiệt độ thấp, làm khô và bao gói thích hợp. Chế biến có hoặc không dùng nhiệt làm thực phẩm phù hợp sử dụng; vệ sinh, tách sống/chín và dùng dụng cụ an toàn là yêu cầu xuyên suốt.','Chọn cách bảo quản ba thực phẩm khác nhau, giải thích lí do; lập sơ đồ sơ chế và chế biến một món đơn giản có người lớn hỗ trợ.',`Mục đích chính của bảo quản thực phẩm là gì?|Hạn chế hư hỏng và giữ chất lượng|Làm mọi thực phẩm sống mãi|Thay hoàn toàn vệ sinh
Phơi hoặc sấy bảo quản nhờ giảm yếu tố nào?|Nước trong thực phẩm|Mọi chất dinh dưỡng|Toàn bộ chất khoáng
Làm lạnh có tác dụng khái quát nào?|Làm chậm hoạt động gây hư hỏng|Tiêu diệt chắc chắn mọi vi sinh vật|Làm thực phẩm không cần hạn dùng
Thịt sống và món chín nên sắp xếp thế nào?|Tách riêng và che đậy phù hợp|Để tiếp xúc trực tiếp|Trộn chung để tiết kiệm chỗ
Luộc dùng môi trường truyền nhiệt chủ yếu nào?|Nước nóng|Chỉ dầu mỡ|Không dùng nhiệt
Hấp làm chín chủ yếu bằng gì?|Hơi nước nóng|Nước đá|Không khí lạnh
Chiên rán thường dùng môi trường nào?|Dầu hoặc mỡ nóng|Chỉ hơi lạnh|Chỉ nước đá
Trộn salad thuộc cách chế biến nào?|Không dùng nhiệt|Nướng trực tiếp|Luộc ngập nước
Vì sao cần rửa tay và dụng cụ khi chế biến?|Hạn chế nhiễm bẩn thực phẩm|Làm thức ăn tự tăng đạm|Thay mọi bước nấu chín
Đồ hộp phồng hoặc thực phẩm có mùi bất thường nên xử lí gì?|Không ăn và báo người lớn|Nếm thử để kiểm tra|Trộn vào món khác`);
lesson(6,6,'Dự án: Bữa ăn kết nối yêu thương','Dự án cần xác định người ăn, nhu cầu, thực đơn, nguyên liệu, chi phí và phân công. Kết quả được đánh giá qua dinh dưỡng, vệ sinh, khẩu vị, tiết kiệm và sự hợp tác; bảng chi phí phải gắn lượng và đơn giá.','Lập kế hoạch bữa cơm gia đình giả định, tính tổng tiền, phân công và tự đánh giá sau thực hiện dưới sự hỗ trợ của người lớn.',`Trước khi chọn thực đơn, cần tìm hiểu thông tin nào?|Số người ăn và nhu cầu|Chỉ màu khăn bàn|Chỉ tên người mua
Gia đình có người dị ứng một nguyên liệu nên làm gì?|Chọn món phù hợp và tránh nguyên liệu đó|Giấu nguyên liệu trong món|Cho mọi người ăn thử
Thực đơn có cơm, cá, rau và quả thể hiện điều gì?|Phối hợp nhiều nhóm thực phẩm|Chỉ có một nhóm chất|Không có thực phẩm thực vật
Mua 2 kg rau giá 15000 đồng/kg hết bao nhiêu?|30000 đồng|15000 đồng|45000 đồng
Ba khoản 30000, 45000 và 25000 đồng có tổng nào?|100000 đồng|90000 đồng|110000 đồng
Vì sao cần danh sách nguyên liệu trước khi mua?|Tránh thiếu, mua thừa và dễ tính tiền|Để bỏ qua ngân sách|Để mua mọi thứ thấy đẹp
Phân công cho học sinh nên căn cứ điều gì?|Khả năng và mức độ an toàn|Ai làm việc nguy hiểm hơn|Không cần người hỗ trợ
Khi sơ chế xong, việc nào hạn chế nhiễm chéo?|Rửa và đổi dụng cụ phù hợp trước món chín|Dùng dao thịt sống cho quả ăn ngay|Đặt món chín dưới thịt sống
Đánh giá bữa ăn cần dùng tiêu chí nào?|Dinh dưỡng, vệ sinh, khẩu vị và chi phí|Chỉ món đắt nhất|Chỉ số bát trên bàn
Phần thực phẩm còn lại cần làm gì?|Bảo quản phù hợp hoặc xử lí đúng cách|Để ngoài nhiều giờ không che|Trộn đồ sống để giữ lâu`);
lesson(6,7,'Trang phục trong đời sống','Trang phục gồm quần áo và vật dụng đi kèm, giúp bảo vệ cơ thể và thể hiện thẩm mĩ. Chất liệu, kiểu dáng, màu sắc và mục đích sử dụng phối hợp với điều kiện thời tiết và hoạt động.','Chọn trang phục cho ba hoạt động, giải thích chất liệu và kiểu dáng; đọc một nhãn thành phần vải.',`Trang phục gồm những gì ngoài quần áo?|Một số vật dụng đi kèm như mũ và giày|Chỉ đồ dùng nấu ăn|Chỉ bàn ghế
Vai trò bảo vệ của trang phục thể hiện ở đâu?|Che nắng, giữ ấm và hạn chế tác động ngoài|Thay hoàn toàn chăm sóc sức khỏe|Chỉ làm tăng giá trị quần áo
Vải bông có nguồn gốc từ đâu?|Xơ cây bông|Chỉ dầu mỏ|Kim loại nóng chảy
Vải len truyền thống làm từ nguồn nào?|Lông động vật|Đá xây dựng|Hạt gạo
Vải sợi tổng hợp được tạo ra chủ yếu bằng cách nào?|Quá trình hóa học|Dệt nguyên lá cây|Cắt từ da thú nguyên tấm
Đọc thành phần vải trên nhãn giúp lựa chọn gì?|Cách sử dụng và bảo quản phù hợp|Chính xác tính cách người mặc|Mọi kích thước cơ thể
Trời nóng, hoạt động nhiều nên ưu tiên đặc điểm nào?|Thoáng và thấm hút phù hợp|Quá bí và cản vận động|Luôn dày nhất có thể
Quần áo lao động cần xét yếu tố nào?|Gọn, phù hợp và bảo vệ khi làm việc|Chỉ trang trí dài vướng|Chỉ theo người nổi tiếng
Màu sắc và kiểu dáng nên lựa chọn dựa vào gì?|Sở thích, hoàn cảnh và sự phù hợp|Mọi người phải giống nhau|Chỉ giá bán
Vì sao không thể dùng một bộ cho mọi hoạt động?|Yêu cầu vận động và bảo vệ khác nhau|Mọi hoạt động giống nhau|Trang phục không có công dụng`);
lesson(6,8,'Sử dụng và bảo quản trang phục','Sử dụng trang phục cần phù hợp hoạt động và hoàn cảnh; phối hợp hài hòa giữa kiểu, màu và phụ kiện. Bảo quản gồm giặt, làm khô, là và cất giữ theo tính chất vải, nhãn hướng dẫn và an toàn thiết bị.','Sắp xếp quy trình giặt và cất áo theo nhãn; đề xuất cách xử lí một vết bẩn, nhờ người lớn hỗ trợ khi cần dùng bàn là.',`Trang phục đi học nên đáp ứng điều gì?|Gọn gàng và phù hợp nội quy|Cản vận động và vướng víu|Chỉ dùng đồ dự tiệc
Khi phối hợp quần áo, cần xem xét gì?|Màu sắc, kiểu dáng và hoàn cảnh|Chỉ số lượng túi|Tên người bán
Bước nào nên làm trước khi giặt?|Phân loại và đọc nhãn hướng dẫn|Cất ngay vào tủ|Là khi áo còn bẩn
Vì sao nên tách quần áo dễ phai màu?|Tránh lem màu sang đồ khác|Làm áo mất hết sợi|Để bỏ qua nước giặt
Áo có vết bẩn cần làm gì trước khi giặt cả bộ?|Xử lí phù hợp theo loại vết và nhãn|Chà hóa chất bất kì|Cắt bỏ mọi chỗ bẩn
Dùng chất giặt tẩy nên theo căn cứ nào?|Hướng dẫn và loại vải|Càng nhiều càng tốt|Trộn mọi hóa chất
Phơi đồ cần chú ý điều gì?|Điều kiện làm khô phù hợp chất liệu|Cất khi còn ẩm|Đặt sát dây điện hở
Nhiệt độ bàn là phải dựa vào gì?|Loại vải và nhãn hướng dẫn|Chỉ màu áo|Luôn dùng mức cao nhất
Vì sao quần áo phải khô trước khi cất?|Hạn chế ẩm mốc và mùi|Để tăng khối lượng|Để không cần vệ sinh tủ
Khi dùng bàn là, học sinh cần điều kiện nào?|Được hướng dẫn và có giám sát phù hợp|Tay ướt cắm điện|Để bàn là nóng úp trên áo lâu`);
lesson(6,9,'Thời trang','Thời trang là sự thay đổi cách mặc được nhiều người ưa chuộng trong một thời gian. Phong cách có thể cổ điển, thể thao, dân gian hoặc lãng mạn; lựa chọn cần phù hợp bản thân, lứa tuổi, hoạt động, điều kiện và sử dụng tiết kiệm.','Thiết kế bộ trang phục trên giấy cho một hoạt động, nêu phong cách và cách tận dụng trang phục sẵn có.',`Yếu tố thời gian trong thời trang được hiểu thế nào?|Cách mặc được ưa chuộng trong một giai đoạn|Mọi kiểu mặc bất biến mãi|Chỉ trang phục bảo hộ
Phong cách thể thao thường chú trọng gì?|Năng động và thuận tiện vận động|Luôn nhiều chi tiết rườm rà|Chỉ chất liệu dễ vướng
Phong cách dân gian thường khai thác điều gì?|Yếu tố trang phục truyền thống|Chỉ máy móc hiện đại|Bỏ mọi bản sắc
Phong cách cổ điển thường gợi đặc điểm nào?|Thanh lịch và tương đối giản dị|Chỉ đồ bảo hộ công trường|Bắt buộc màu phát sáng
Phong cách lãng mạn thường thể hiện điều gì?|Mềm mại và nhẹ nhàng|Chỉ áo giáp cứng|Chỉ đồng phục lao động
Vì sao không nên mua mọi mẫu đang thịnh hành?|Cần xét nhu cầu và điều kiện tài chính|Mọi mẫu đều cần thiết|Quần áo cũ không thể dùng lại
Một bộ hợp thời có luôn hợp mọi người không?|Không, còn lứa tuổi và hoàn cảnh|Có, không cần xét thêm|Chỉ giá quyết định
Tận dụng áo cũ phối với quần phù hợp có lợi gì?|Tiết kiệm và giảm lãng phí|Luôn kém vệ sinh|Không thể tạo phong cách
Khi nhận xét cách mặc người khác nên làm gì?|Tôn trọng và góp ý theo hoàn cảnh|Chế giễu ngoại hình|Đánh giá phẩm chất chỉ từ giá áo
Tiêu chí nào nên có trong thiết kế trang phục học sinh?|Phù hợp hoạt động và độ tuổi|Chỉ sao chép người nổi tiếng|Càng đắt càng được điểm`);
lesson(6,10,'Khái quát về đồ dùng điện trong gia đình','Đồ dùng điện biến điện năng thành năng lượng có ích như ánh sáng, nhiệt và chuyển động. Điện áp định mức và công suất định mức hỗ trợ lựa chọn, sử dụng an toàn, hiệu quả; thiết bị hỏng phải được người có chuyên môn xử lí.','Đọc nhãn hai thiết bị đã ngắt điện, ghi điện áp và công suất; so sánh công dụng và thời gian sử dụng dự kiến.',`Quạt điện biến điện năng thành dạng có ích chủ yếu nào?|Cơ năng làm quay cánh|Chỉ hóa năng trong thức ăn|Chỉ thế năng nước
Đèn điện có mục đích chính là gì?|Chiếu sáng|Làm lạnh thực phẩm|Bơm nước
Nồi cơm điện dùng điện chủ yếu để tạo gì?|Nhiệt làm chín cơm|Ánh sáng ngoài đường|Âm thanh lớn
Thông số 220 V cho biết đại lượng nào?|Điện áp định mức|Khối lượng thiết bị|Thời gian bảo hành
Thông số 700 W cho biết gì?|Công suất định mức|Chiều dài dây|Dung tích nồi
Đơn vị công suất thường gặp trên nhãn là gì?|W|V|kg
Dùng thiết bị có điện áp định mức không phù hợp nguồn có thể gây gì?|Hư hỏng hoặc mất an toàn|Luôn tiết kiệm hơn|Không có ảnh hưởng
Tay ướt khi cắm hoặc rút phích có nguy cơ nào?|Điện giật|Tự giảm công suất|Tăng cách điện
Phích hoặc dây bị hở nên xử lí thế nào?|Ngừng dùng và báo người lớn để sửa|Quấn tay ướt vào dây|Tiếp tục kéo mạnh
Chọn thiết bị nên cân nhắc đồng thời yếu tố nào?|Công dụng, thông số, chất lượng và chi phí|Chỉ màu vỏ|Chỉ kích thước hộp`);
lesson(6,11,'Đèn điện','Đèn sợi đốt, đèn huỳnh quang và đèn LED có cấu tạo và cách tạo ánh sáng khác nhau. Chọn đèn dựa vào nhu cầu chiếu sáng, điện áp, công suất và hiệu quả sử dụng; không nhìn trực tiếp nguồn sáng mạnh hoặc tự tháo thiết bị đang có điện.','So sánh nhãn đèn và nhu cầu một góc học tập; đề xuất bố trí tránh chói và ghi cách sử dụng an toàn.',`Bộ phận phát sáng của đèn sợi đốt là gì?|Sợi đốt nóng|Cánh quạt|Phao nước
Đèn huỳnh quang dạng ống có lớp phủ phát sáng thường gọi là gì?|Bột huỳnh quang|Lớp đất sét|Lớp dầu ăn
Đèn LED tạo ánh sáng bằng bộ phận nào?|Phần tử LED|Dây đun nước|Bộ cánh quay
Đuôi đèn giúp thực hiện chức năng nào?|Kết nối đèn với nguồn qua đui|Làm bình chứa nước|Chỉ trang trí bóng
Vì sao cần chọn đèn có điện áp định mức phù hợp?|Để dùng đúng điều kiện thiết kế|Để bỏ qua dây nguồn|Để mọi công suất giống nhau
Hai đèn cho ánh sáng phù hợp tương đương, đèn công suất thấp hơn dùng cùng giờ thường thế nào?|Tiêu thụ ít điện hơn|Luôn tốn điện hơn|Không liên quan điện năng
Bố trí đèn học nên hạn chế điều gì?|Chói mắt và bóng che vùng làm việc|Mọi ánh sáng tự nhiên|Khoảng trống trên bàn
Khi rời phòng không cần chiếu sáng nên làm gì?|Tắt đèn|Bật thêm mọi đèn|Che kín đèn bằng vải
Bóng đèn vừa tắt có thể có nguy cơ gì?|Còn nóng gây bỏng|Chắc chắn đã lạnh ngay|Tự hết mọi rủi ro điện
Đèn ống vỡ nên làm gì?|Tránh chạm và báo người lớn xử lí|Nhặt mảnh bằng tay trần|Chơi với mảnh vỡ`);
lesson(6,12,'Nồi cơm điện','Nồi cơm điện gồm vỏ, nồi nấu, nắp, bộ phận sinh nhiệt và điều khiển. Năng lượng truyền vào nồi để làm chín cơm; sử dụng đúng lượng nước, giữ mặt tiếp xúc sạch khô và tránh hơi nóng.','Dựa vào hướng dẫn của nồi, mô tả thứ tự chuẩn bị và nấu; chỉ ra các vị trí có thể gây nóng hoặc ảnh hưởng truyền nhiệt.',`Bộ phận nào trực tiếp chứa gạo và nước?|Nồi nấu bên trong|Dây nguồn|Vỏ hộp đóng gói
Bộ phận sinh nhiệt có nhiệm vụ gì?|Chuyển điện năng thành nhiệt|Tạo gạo mới|Bơm không khí lạnh
Vỏ nồi có chức năng nào?|Bao che và hỗ trợ cách nhiệt|Thay toàn bộ nồi chứa|Chứa gạo trực tiếp ở mọi loại
Trước khi đặt nồi con vào vỏ cần chú ý gì?|Đáy ngoài sạch và khô|Để đáy ướt và dính hạt cơm|Nhúng cả vỏ vào nước
Nắp nồi và van thoát hơi cần sử dụng thế nào?|Theo hướng dẫn, không che kín van|Bịt kín mọi lỗ hơi|Tháo van khi đang nấu
Lượng nước nấu cơm nên xác định bằng gì?|Loại gạo, lượng gạo và hướng dẫn nồi|Cứ đổ tràn miệng|Chỉ màu nắp
Khi chuyển sang giữ ấm, nồi thực hiện chức năng gì?|Duy trì cơm ấm sau nấu|Luôn ngắt mọi hoạt động vĩnh viễn|Làm đông cơm
Mở nắp khi cơm vừa chín cần tránh điều gì?|Hơi nóng phả vào người|Ánh sáng từ đèn phòng|Không khí ngoài trời
Vệ sinh thân nồi điện cần làm khi nào?|Đã ngắt nguồn và nguội theo hướng dẫn|Đang cắm điện|Đang ngâm cả thân trong nước
Nồi 700 W dùng 0,5 giờ ở mức đó tiêu thụ xấp xỉ bao nhiêu?|0,35 kWh|3,5 kWh|350 kWh`);
lesson(6,13,'Bếp hồng ngoại','Bếp hồng ngoại dùng bộ phận sinh nhiệt truyền năng lượng qua mặt bếp để làm nóng dụng cụ nấu. Cần mặt đặt ổn định, dụng cụ phù hợp, thao tác đúng hướng dẫn và đề phòng mặt bếp còn nóng sau khi tắt.','Mô tả đường truyền năng lượng từ nguồn điện tới thức ăn; lập bảng kiểm trước, trong và sau nấu, không tự thực hành khi thiếu giám sát.',`Nguồn năng lượng đầu vào của bếp hồng ngoại là gì?|Điện năng|Chỉ khí đốt|Chỉ năng lượng gió trực tiếp
Bộ phận sinh nhiệt làm gì khi được cấp điện phù hợp?|Tạo nhiệt để truyền đến dụng cụ nấu|Làm lạnh đáy nồi|Biến nồi thành pin
Mặt bếp có vai trò gì?|Đỡ dụng cụ và truyền nhiệt|Chỉ làm dây dẫn ngoài|Chứa nước nấu trực tiếp
Bảng điều khiển dùng để làm gì?|Chọn chế độ và mức công suất|Thay tay cầm nồi|Chứa thực phẩm
Nơi đặt bếp cần đặc điểm nào?|Vững, khô và thông thoáng theo hướng dẫn|Sát vật dễ cháy|Chênh vênh trên mép bàn
Trước khi dùng cần kiểm tra điều gì?|Nguồn điện, dây và tình trạng mặt bếp|Chỉ màu khăn|Chỉ nhãn giá
Vì sao không đặt tay lên vùng nấu vừa tắt?|Mặt bếp có thể còn nóng|Nhiệt mất ngay lập tức|Chỉ để tránh dấu tay
Nếu mặt bếp nứt cần làm gì?|Ngừng sử dụng và báo người lớn|Tiếp tục đun cho hết đồ ăn|Đổ nước lạnh lên ngay
Vệ sinh bếp nên theo điều kiện nào?|Ngắt nguồn, để nguội và làm theo hướng dẫn|Ngâm cả bếp trong chậu|Cọ khi mặt đang đỏ nóng
Bếp 1000 W hoạt động 15 phút ở mức đó dùng xấp xỉ bao nhiêu?|0,25 kWh|15 kWh|4 kWh`);
lesson(6,14,'Dự án: An toàn và tiết kiệm điện trong gia đình','Khảo sát thiết bị, thói quen sử dụng và các điểm nguy cơ để đề xuất giải pháp. Điện năng ước tính bằng công suất nhân thời gian; so sánh trước/sau cần cùng điều kiện, không lấy tiết kiệm làm lí do bỏ an toàn.','Lập bảng thiết bị giả định và điện năng một ngày; đề xuất thay đổi, ghi tiêu chí so sánh và các việc cần người lớn xử lí.',`Bảng khảo sát điện nên có dữ liệu nào?|Thiết bị, công suất và thời gian dùng|Chỉ màu ổ cắm|Chỉ tên người mua
Điện năng ước tính theo công thức nào?|Công suất nhân thời gian|Công suất chia mọi thời gian|Chỉ số thiết bị nhân đôi
Thiết bị 100 W dùng 5 giờ tốn bao nhiêu điện?|0,5 kWh|5 kWh|500 kWh
Đèn 10 W dùng 4 giờ thay cho 20 W cùng giờ tiết kiệm bao nhiêu?|0,04 kWh|0,4 kWh|4 kWh
Việc nào giảm tiêu thụ điện không cần thiết?|Tắt thiết bị khi không sử dụng|Bật đèn ở phòng trống|Mở tủ lạnh thật lâu
Thay đèn nên giữ tiêu chí nào khi so sánh?|Mức chiếu sáng đáp ứng nhu cầu|Chỉ giảm sáng tối đa|Chỉ cùng màu hộp
Ổ cắm có vết cháy hoặc lỏng cần làm gì?|Báo người lớn và ngừng dùng an toàn|Tự chọc vật kim loại vào|Cắm thêm thiết bị
Vì sao không nối quá nhiều thiết bị công suất lớn vào một ổ?|Có nguy cơ quá tải và cháy|Để tăng công suất mọi máy|Không có rủi ro nào
Đánh giá phương án tiết kiệm cần so sánh dữ liệu nào?|Điện năng trước/sau cùng điều kiện|Chỉ hóa đơn khác số ngày|Chỉ cảm giác một người
Trong báo cáo, số điện tính từ công suất định mức nên ghi gì?|Ước tính theo giả định thời gian dùng|Số đo chắc chắn của mọi chế độ|Cam kết hóa đơn chính xác tuyệt đối`);
lesson(7,1,'Giới thiệu về trồng trọt','Trồng trọt cung cấp lương thực, thực phẩm, nguyên liệu và hàng xuất khẩu; có các nhóm cây và phương thức canh tác khác nhau. Công nghệ cao phối hợp giống, thiết bị, điều khiển và quy trình; nghề nghiệp đòi hỏi kiến thức và trách nhiệm môi trường.','Phân loại một số cây ở địa phương theo công dụng; so sánh trồng ngoài tự nhiên với trồng trong nhà có điều khiển.',`Cây lúa thuộc nhóm cây nào theo công dụng chính?|Cây lương thực|Cây lấy gỗ|Cây cảnh
Cây bắp cải được xếp vào nhóm nào phổ biến?|Cây rau|Cây lấy sợi|Cây lâm nghiệp
Cây bông cung cấp sản phẩm chính cho ngành nào?|Dệt may|Luyện thép|Sản xuất xi măng
Trồng trọt cung cấp đầu vào nào cho chăn nuôi?|Một số loại thức ăn|Mọi loại vaccine|Tất cả dụng cụ thú y
Trồng rau trong nhà kính có thể hỗ trợ điều gì?|Kiểm soát một số yếu tố môi trường|Không cần chăm sóc|Không cần nước
Hệ thống tưới có cảm biến độ ẩm thể hiện ứng dụng nào?|Điều khiển bằng dữ liệu|Chỉ lao động thủ công|Không cần kiểm tra thiết bị
Một hạn chế của trồng hoàn toàn ngoài tự nhiên là gì?|Chịu tác động thời tiết mạnh|Không nhận ánh sáng|Không thể trồng cây lương thực
Chọn cây phù hợp địa phương cần xét gì?|Đất, khí hậu và nhu cầu sản phẩm|Chỉ cây có tên đẹp|Chỉ ảnh quảng cáo
Công việc chọn tạo và nghiên cứu giống gắn nghề nào?|Kĩ sư chọn giống cây trồng|Thợ sửa xe|Nhân viên may
Vì sao sản xuất công nghệ cao vẫn cần người có kiến thức?|Phải vận hành, kiểm tra và điều chỉnh quy trình|Máy luôn đúng trong mọi tình huống|Cây không còn là sinh vật`);
lesson(7,2,'Làm đất trồng cây','Đất trồng có phần rắn, lỏng và khí; cung cấp nơi bám, nước và dinh dưỡng. Làm đất bằng các công việc phù hợp như cày, bừa, lên luống; bón lót được thực hiện trước hoặc khi gieo trồng theo quy trình cây trồng.','Mô tả một luống rau cần thoát nước; giải thích mục đích từng bước làm đất và cách xử lí dụng cụ an toàn.',`Phần lỏng của đất trồng chủ yếu là gì?|Nước trong đất|Đá sỏi|Không khí
Phần khí trong đất hỗ trợ quá trình nào của rễ?|Hô hấp|Chỉ tạo hoa bằng màu|Thay hoàn toàn dinh dưỡng
Phần rắn của đất gồm thành phần nào?|Vô cơ và hữu cơ|Chỉ nước|Chỉ khí oxygen
Cày đất nhằm mục đích khái quát nào?|Làm đất tơi và lật lớp đất phù hợp|Nén mọi đất thật chặt|Làm mất hết chất hữu cơ
Bừa hoặc đập đất giúp điều gì?|Làm nhỏ đất và san mặt ruộng|Tạo mọi hạt giống|Thay việc chọn cây
Lên luống thường hỗ trợ việc gì?|Chăm sóc và thoát nước|Giữ nước ngập mọi cây|Loại bỏ nhu cầu tưới
Luống rau vùng dễ mưa ngập cần chú ý yếu tố nào?|Rãnh và khả năng thoát nước|Chỉ màu cọc|Không cần đường nước
Bón lót được thực hiện vào thời điểm nào khái quát?|Trước hoặc khi gieo trồng|Chỉ sau thu hoạch thành phẩm|Chỉ khi bán sản phẩm
Loại phân hữu cơ dùng cho rau nên có đặc điểm nào?|Đã xử lí, phù hợp quy trình|Phân tươi bón sát ngày hái|Bất kì chất thải chưa xử lí
Sử dụng cuốc hoặc dụng cụ làm đất cần gì?|Khoảng cách an toàn và hướng dẫn|Vung sát người bên cạnh|Để lưỡi sắc trên lối đi`);
lesson(7,3,'Gieo trồng, chăm sóc và phòng trừ sâu, bệnh cho cây trồng','Gieo hạt hoặc trồng cây con cần đúng thời vụ, mật độ và độ sâu phù hợp. Chăm sóc gồm tỉa dặm, làm cỏ, vun xới, tưới tiêu và bón thúc; phòng trừ sâu bệnh phối hợp biện pháp canh tác, thủ công, sinh học và hóa học đúng hướng dẫn.','Lập nhật kí chăm sóc luống rau với chỉ báo độ ẩm, cỏ, sâu và sinh trưởng; lựa chọn biện pháp trước khi nghĩ tới thuốc.',`Gieo trồng đúng thời vụ giúp gì?|Phù hợp điều kiện sinh trưởng của cây|Bảo đảm không bao giờ có sâu|Không cần tưới
Độ sâu gieo hạt nên dựa vào gì?|Đặc điểm hạt và yêu cầu cây|Mọi hạt chôn sâu như nhau|Chỉ chiều cao người gieo
Tỉa cây quá dày nhằm mục đích nào?|Giảm cạnh tranh ánh sáng và dinh dưỡng|Làm cây chen kín hơn|Thay toàn bộ giống
Dặm cây được dùng khi nào?|Bổ sung chỗ cây chết hoặc thiếu|Cây đã quá dày|Ngay sau bán sản phẩm
Làm cỏ giúp cây trồng như thế nào?|Hạn chế cạnh tranh nước và dinh dưỡng|Bổ sung mọi loại sâu|Loại bỏ nhu cầu ánh sáng
Đất quá ướt sau mưa cần chú ý việc gì?|Tiêu nước phù hợp|Tưới thêm liên tục|Nén kín toàn bộ rễ
Bón thúc có mục đích gì?|Bổ sung dinh dưỡng trong sinh trưởng|Chỉ làm đất đổi màu|Thay hoàn toàn nước
Bắt sâu và loại lá bệnh phù hợp thuộc biện pháp nào?|Thủ công|Chỉ hóa học|Gieo giống
Bảo vệ thiên địch là ví dụ của hướng nào?|Sinh học|Phun mọi thuốc tùy ý|Bón phân lót
Học sinh gặp sâu bệnh chưa xác định nên làm gì?|Ghi dấu hiệu và hỏi người hướng dẫn|Tự pha thuốc bất kì|Tăng liều thuốc để chắc chắn`);
lesson(7,4,'Thu hoạch sản phẩm trồng trọt','Thu hoạch cần đúng độ chín, nhanh gọn, cẩn thận và phù hợp từng loại sản phẩm. Hái, nhổ, đào hoặc cắt được chọn theo bộ phận sử dụng; phân loại, bảo quản và vận chuyển sau thu hoạch ảnh hưởng chất lượng.','Chọn cách thu hoạch cho rau ăn lá, quả và củ; lập bảng dấu hiệu đạt yêu cầu và cách hạn chế dập nát.',`Cà chua chín theo yêu cầu tiêu thụ thường thu bằng cách nào?|Hái quả|Đào cả luống đất|Cắt toàn bộ thân mọi lần
Củ khoai nằm dưới đất phù hợp cách nào?|Đào cẩn thận|Chỉ rung cành|Chỉ hái lá
Lúa chín thường được thu bằng thao tác nào?|Cắt hoặc dùng máy thu hoạch phù hợp|Nhổ từng bông rồi rửa|Chôn sâu hơn
Rau cải thu cả cây có thể áp dụng cách nào?|Nhổ hoặc cắt theo mục đích|Hái riêng hạt khi lá non|Đập mạnh cho rụng
Thu hoạch đúng lúc giúp điều gì?|Giữ chất lượng và giá trị sử dụng|Làm mọi sản phẩm không cần bảo quản|Loại bỏ hoàn toàn hao hụt
Quả bị dập khi vận chuyển có nguy cơ gì?|Giảm chất lượng và nhanh hỏng|Luôn ngọt hơn vô hạn|Tự tăng hạn bảo quản
Dụng cụ thu hoạch nên có đặc điểm nào?|Sạch, phù hợp và an toàn|Bẩn và sắc hở trên lối đi|Mọi cây dùng một cách duy nhất
Vì sao cần phân loại sản phẩm sau thu hoạch?|Tách chất lượng và xử lí phù hợp|Để trộn hàng hỏng với hàng tốt|Để bỏ kiểm tra
Thùng đựng rau quả nên được xếp thế nào?|Hạn chế đè nén và dập nát|Nén thật chặt bằng vật nặng|Để sản phẩm rơi tự do
Đánh giá hiệu quả thu hoạch cần xét gì?|Năng suất, chất lượng và hao hụt|Chỉ số dụng cụ dùng|Chỉ thời gian người mua tới`);
lesson(7,5,'Nhân giống vô tính cây trồng','Nhân giống vô tính tạo cây mới từ cơ quan sinh dưỡng, thường giữ đặc tính của cây mẹ. Giâm cành, chiết và ghép có quy trình khác nhau; cành giống khỏe, dụng cụ sạch và điều kiện giữ ẩm phù hợp ảnh hưởng thành công.','Mô tả giâm một cây phù hợp theo hướng dẫn giáo viên; ghi tình trạng cành, độ ẩm và dấu hiệu ra rễ, không dùng chất xử lí tùy ý.',`Cây mới từ một đoạn thân thuộc hình thức nào?|Nhân giống vô tính|Chỉ sinh sản bằng hạt|Thụ phấn chéo
Ưu điểm thường gặp của nhân giống vô tính là gì?|Giữ nhiều đặc điểm cây mẹ|Tạo mọi cây khác hẳn cây mẹ|Không thể mang mầm bệnh
Giâm cành là cách làm nào?|Cắm đoạn cành phù hợp để ra rễ|Luôn gieo hạt khô|Nối hạt vào quả
Chiết cành tạo rễ ở đâu trước khi tách?|Trên cành còn gắn cây mẹ|Chỉ trong hạt|Trên lá đã nghiền
Ghép cây kết hợp những bộ phận nào?|Bộ phận ghép với gốc ghép phù hợp|Hai loại phân bón|Hạt với đất khô
Cành dùng làm giống nên lấy từ cây mẹ thế nào?|Khỏe và có đặc điểm mong muốn|Bị bệnh nặng|Không rõ nguồn gốc
Vì sao dụng cụ cắt cần sạch?|Hạn chế đưa tác nhân bệnh vào vết cắt|Để cành không cần nước|Để thay việc chọn giống
Giữ ẩm giá thể khi giâm cần thế nào?|Đủ ẩm, tránh úng|Luôn ngập kín cành|Khô hoàn toàn nhiều tuần
Tỉa bớt lá phù hợp trên cành giâm giúp gì?|Giảm mất nước khi rễ chưa phát triển|Ngăn mọi quang hợp vĩnh viễn|Biến cành thành hạt
Thực hành dao kéo khi nhân giống cần gì?|Hướng dẫn và giám sát an toàn|Cầm lưỡi dao để chuyền|Vừa đùa vừa cắt`);
lesson(7,6,'Dự án trồng rau an toàn','Dự án rau an toàn cần chọn cây và địa điểm, chuẩn bị giống, đất, vật tư, kế hoạch chăm sóc, thu hoạch và dự toán. Nhật kí chứng minh việc làm thực tế; không thể suy ra rau an toàn chỉ vì nhìn xanh đẹp hoặc không nhìn thấy sâu.','Lập kế hoạch trồng một khay rau có ngân sách, lịch theo dõi và tiêu chí thu hoạch; tính chênh lệch giữa dự kiến và thực tế.',`Chọn cây trồng cho một khay nhỏ nên căn cứ gì?|Không gian, thời vụ và nhu cầu|Chỉ ảnh đẹp|Cứ cây lớn nhất
Nguồn đất và nước cho rau cần yêu cầu gì?|Phù hợp và hạn chế ô nhiễm|Lấy mọi nước thải chưa xử lí|Không cần biết nguồn
Nhật kí trồng rau nên ghi những gì?|Ngày, thao tác và tình trạng cây|Chỉ tên nhóm|Chỉ kết quả tưởng tượng
Hạt giống 12000 đồng, đất 18000 đồng và khay 25000 đồng tổng bao nhiêu?|55000 đồng|45000 đồng|65000 đồng
Có 5 khay, mỗi khay cần 2 lít giá thể, cần tổng bao nhiêu?|10 lít|7 lít|2,5 lít
Gieo quá dày khiến cây thiếu sáng nên điều chỉnh thế nào?|Tỉa phù hợp và ghi vào nhật kí|Bón mọi chất thật nhiều|Che tối cả khay
Một tiêu chí thu hoạch rau ăn lá là gì?|Đạt kích thước và chất lượng phù hợp|Cứ đủ số ngày dù héo bệnh|Chỉ nhìn giá thị trường
Nhận định nào thận trọng về rau an toàn?|Cần căn cứ nguồn và quy trình sản xuất|Xanh là chắc chắn an toàn|Không sâu là không có dư lượng
Chi thực tế 62000 đồng so dự toán 55000 đồng vượt bao nhiêu?|7000 đồng|117000 đồng|17000 đồng
Báo cáo thất bại có giá trị khi nào?|Nêu dữ liệu, nguyên nhân và cách cải tiến|Giấu toàn bộ cây chết|Chép kết quả nhóm khác`);
lesson(7,7,'Giới thiệu về rừng','Rừng là hệ sinh thái có cây rừng là thành phần chính cùng đất, động vật và các yếu tố môi trường. Rừng sản xuất, phòng hộ và đặc dụng có mục đích chính khác nhau, đồng thời góp phần điều hòa nước, giữ đất và bảo tồn sinh vật.','Phân tích chức năng của một khu rừng theo tình huống; vẽ sơ đồ quan hệ cây, đất, nước và động vật.',`Thành phần nào giữ vai trò chính trong hệ sinh thái rừng?|Cây rừng|Chỉ đường nhựa|Chỉ nhà ở
Rừng phòng hộ đầu nguồn có tác dụng quan trọng gì?|Giữ đất và điều hòa dòng nước|Tăng xói mòn|Chỉ cung cấp chỗ đỗ xe
Rừng đặc dụng được lập chủ yếu để làm gì?|Bảo tồn và các mục đích đặc thù theo quy định|Chỉ khai thác gỗ tối đa|Thay mọi đất nông nghiệp
Rừng sản xuất có mục đích chính nào?|Cung cấp lâm sản và sản phẩm phù hợp|Chỉ bảo tồn mọi nơi không khai thác|Chỉ làm bãi thải
Tán và lớp phủ rừng giúp mưa tác động đất thế nào?|Giảm xói mòn trực tiếp|Luôn làm đất trôi nhanh hơn|Xóa hoàn toàn mưa
Rừng góp phần vào chu trình carbon bằng cách nào?|Cây hấp thụ carbon khi sinh trưởng|Chỉ sinh ra kim loại|Không liên quan sinh vật
Một khu rừng có giá trị ngoài gỗ là gì?|Sinh cảnh và cảnh quan|Chỉ màu xanh trong ảnh|Không có gì khác
Mất nơi sống trong rừng ảnh hưởng gì?|Đa dạng sinh học|Chỉ tên loài|Chỉ màu đất
Vì sao trồng cây không thay ngay mọi giá trị rừng tự nhiên?|Hệ sinh thái phức tạp cần thời gian phục hồi|Mọi rừng giống nhau sau một ngày|Chỉ cần đếm thân cây
Phân loại rừng theo mục đích sử dụng cần dựa gì?|Chức năng chính và quy định quản lí|Chỉ chiều cao một cây|Chỉ tên địa phương`);
lesson(7,8,'Trồng, chăm sóc và bảo vệ rừng','Trồng rừng cần chọn cây, thời vụ và quy trình phù hợp; cây con có bầu hoặc rễ trần đòi hỏi thao tác khác nhau. Chăm sóc cây non, phòng cháy, chống phá rừng và bảo vệ sinh cảnh giúp rừng phát triển lâu dài.','Sắp xếp quy trình trồng cây con có bầu bằng mô hình; lập kế hoạch theo dõi cây sống và nhận diện nguy cơ cháy, không tự xử lí đám cháy.',`Thời vụ trồng rừng thường chọn để đáp ứng điều kiện nào?|Đủ ẩm và thuận cho cây bén rễ|Khô hạn kéo dài nhất|Gió bão mạnh nhất
Trước khi đặt cây có bầu xuống hố cần lưu ý gì?|Xử lí vỏ bầu theo hướng dẫn, giữ bầu đất|Làm vỡ hết rễ|Để túi cản mọi rễ phát triển
Đặt cây con trong hố nên đảm bảo điều gì?|Đúng vị trí và cây đứng phù hợp|Nằm ngang mọi loại cây|Rễ phơi ngoài đất
Nén đất quanh gốc phù hợp nhằm gì?|Giữ cây và tiếp xúc rễ với đất|Làm đứt rễ càng nhiều|Bịt kín mọi lỗ thoát nước
Chăm sóc sau trồng gồm công việc nào?|Làm cỏ, bảo vệ và theo dõi cây|Chỉ chụp ảnh ngày đầu|Không kiểm tra lại
Trồng dặm nhằm mục đích gì?|Bổ sung cây chết hoặc thiếu|Làm cây chen vô hạn|Thay mọi cây đang khỏe
Gia súc thả phá cây non cần biện pháp nào?|Bảo vệ khu trồng phù hợp|Bỏ toàn bộ rừng mới|Tăng giẫm đạp đất
Hành vi nào làm tăng nguy cơ cháy rừng?|Đốt lửa không kiểm soát|Tuân thủ biển cấm lửa|Báo nguy cơ sớm
Học sinh phát hiện khói nghi cháy rừng nên làm gì?|Tránh xa và báo người lớn/cơ quan phụ trách|Tự chạy vào dập lửa|Đến gần quay phim
Trồng 100 cây có 85 cây sống, tỉ lệ sống là bao nhiêu?|85%|15%|185%`);
lesson(7,9,'Giới thiệu về chăn nuôi','Chăn nuôi cung cấp thực phẩm, nguyên liệu và một số sức kéo, phân bón; vật nuôi có đặc điểm và mục đích khác nhau. Phương thức nông hộ và trang trại khác về quy mô, tổ chức; phát triển bền vững gắn phúc lợi, thú y và môi trường.','Phân loại một số vật nuôi theo sản phẩm; so sánh hai phương thức nuôi bằng quy mô, quản lí và chất thải.',`Gà mái được nuôi lấy trứng cung cấp sản phẩm thuộc nhóm nào?|Thực phẩm|Chỉ vật liệu xây dựng|Chỉ nhiên liệu hóa thạch
Bò sữa cung cấp sản phẩm chính nào?|Sữa|Tơ sợi|Mật ong
Cừu ngoài thịt còn có thể cung cấp nguyên liệu nào?|Lông len|Xi măng|Cao su
Phân vật nuôi muốn dùng hợp lí cần làm gì?|Thu gom và xử lí phù hợp|Xả thẳng ra nguồn nước|Đổ tươi lên mọi rau sắp hái
Chăn nuôi nông hộ thường có đặc điểm gì?|Quy mô tương đối nhỏ, gắn hộ gia đình|Luôn là công ty rất lớn|Không cần chăm sóc
Trang trại thường đòi hỏi quản lí điều gì?|Con giống, thức ăn, dịch bệnh và chất thải|Chỉ màu chuồng|Chỉ số ảnh quảng cáo
Kĩ sư chăn nuôi chủ yếu liên quan lĩnh vực nào?|Nuôi dưỡng và tổ chức sản xuất vật nuôi|Thi công cầu|Dệt vải
Bác sĩ thú y có nhiệm vụ chuyên môn nào?|Phòng và điều trị bệnh động vật|Chỉ thiết kế áo|Chỉ tính diện tích rừng
Chọn vật nuôi cho địa phương nên xét gì?|Điều kiện nuôi, thị trường và khả năng chăm sóc|Chỉ con có tên đẹp|Chỉ giá mua rẻ nhất
Phát triển chăn nuôi bền vững cần kết hợp gì?|Hiệu quả, chăm sóc tốt và bảo vệ môi trường|Tăng số con bằng mọi giá|Bỏ xử lí chất thải`);
lesson(7,10,'Nuôi dưỡng và chăm sóc vật nuôi','Nhu cầu ăn, ở và chăm sóc thay đổi theo tuổi, giống và mục đích nuôi. Vật nuôi non cần môi trường thích hợp và tập ăn; vật nuôi sinh sản cần khẩu phần, theo dõi và chăm sóc theo giai đoạn, không áp dụng một lịch cho mọi loài.','Lập bảng so sánh nhu cầu vật nuôi non, đực giống và cái sinh sản; nêu việc quan sát được và việc cần người có chuyên môn.',`Nuôi dưỡng vật nuôi chủ yếu liên quan nội dung nào?|Cung cấp thức ăn và dinh dưỡng|Chỉ sơn màu chuồng|Chỉ đặt tên
Chăm sóc vật nuôi bao gồm việc nào?|Giữ môi trường sống và theo dõi sức khỏe|Chỉ cân bao thức ăn|Bỏ kiểm tra con non
Con non thường cần được chú ý điều gì?|Giữ ấm phù hợp và vệ sinh|Chịu rét càng nhiều càng tốt|Ngừng uống nước
Sữa đầu của con mẹ có ý nghĩa gì với nhiều vật nuôi non?|Cung cấp dinh dưỡng và yếu tố bảo vệ|Chỉ tạo màu lông|Thay mọi chăm sóc suốt đời
Tập cho con non ăn thức ăn khác nên làm thế nào?|Từng bước phù hợp loài và tuổi|Đổi đột ngột mọi khẩu phần|Chỉ cho thức ăn mốc
Vật nuôi đực giống cần duy trì điều gì?|Thể trạng và sức khỏe phù hợp|Béo tối đa không vận động|Thiếu mọi nước uống
Vật nuôi cái mang thai cần chăm sóc theo gì?|Giai đoạn và yêu cầu từng loài|Một khẩu phần bất biến cho mọi loài|Chỉ số ngày ghi tùy ý
Thức ăn mốc có thể gây tác động nào?|Hại sức khỏe vật nuôi|Luôn thêm dinh dưỡng an toàn|Không có ảnh hưởng
Nước uống trong chăn nuôi cần có đặc điểm nào?|Sạch và được cung cấp phù hợp|Lấy từ cống chưa xử lí|Không cần với con non
Quan sát vật nuôi bỏ ăn bất thường nên làm gì?|Ghi nhận và báo người chăm sóc có chuyên môn|Tự tăng thuốc bất kì|Bỏ qua đến khi nặng`);
lesson(7,11,'Phòng và trị bệnh cho vật nuôi','Bệnh vật nuôi có thể do tác nhân sống hoặc điều kiện bất lợi; dấu hiệu bất thường cần được phát hiện sớm. Phòng bệnh gắn giống khỏe, dinh dưỡng, vệ sinh, kiểm soát tiếp xúc và vaccine theo hướng dẫn; điều trị thuộc trách nhiệm người có chuyên môn.','Phân tích tình huống vật nuôi giảm ăn; lập bảng dấu hiệu, cách tránh lây và người cần báo, không tự chẩn đoán hoặc dùng thuốc.',`Dấu hiệu nào cần theo dõi ở vật nuôi?|Bỏ ăn và thay đổi hoạt động bất thường|Chỉ tên mới|Chỉ màu máng
Vi khuẩn và virus thuộc nhóm nguyên nhân nào?|Tác nhân gây bệnh sống|Chỉ yếu tố cơ học|Chỉ thời gian trong ngày
Chuồng quá nóng hoặc rét có thể ảnh hưởng gì?|Sức khỏe và khả năng chống chịu|Chỉ giá thức ăn|Không liên quan bệnh
Vì sao cần làm sạch chuồng và dụng cụ?|Giảm môi trường chứa tác nhân bệnh|Thay tất cả vaccine|Bảo đảm không bệnh tuyệt đối
Con giống có nguồn gốc và sức khỏe rõ giúp gì?|Hạn chế đưa bệnh vào đàn|Loại bỏ mọi kiểm tra sau mua|Không cần thích nghi
Vaccine được dùng với mục đích chính nào?|Phòng một số bệnh theo hướng dẫn|Chữa mọi bệnh ngay lập tức|Thay mọi loại thức ăn
Vật nuôi nghi bệnh cần tiếp xúc với đàn ra sao?|Hạn chế và cách li theo hướng dẫn|Cho trộn ngay với đàn khỏe|Chuyển qua mọi chuồng chơi
Khi phát hiện bệnh, học sinh nên làm gì?|Báo người lớn và người chuyên môn|Tự kê thuốc|Bán gấp con nghi bệnh
Sử dụng thuốc thú y cần dựa vào đâu?|Chỉ định và hướng dẫn chuyên môn|Lời đồn không rõ nguồn|Cứ tăng liều là tốt
Xử lí chất thải đúng cách hỗ trợ phòng bệnh vì sao?|Giảm ô nhiễm và nguồn lây|Làm mọi chuồng không cần vệ sinh|Thay việc theo dõi đàn`);
lesson(7,12,'Chăn nuôi gà thịt trong nông hộ','Nuôi gà thịt cần giống khỏe, chuồng và dụng cụ phù hợp, thức ăn và nước sạch theo giai đoạn. Chăm sóc, quan sát đàn, vệ sinh và phòng bệnh phải liên tục; mật độ và điều kiện nuôi áp dụng theo hướng dẫn cụ thể.','Lập sơ đồ chuồng và bảng việc chăm gà theo giai đoạn; nhận diện dấu hiệu cần báo và tính nhu cầu thức ăn từ dữ liệu được cho.',`Chọn gà con làm giống nên ưu tiên đặc điểm nào?|Khỏe mạnh và có nguồn gốc rõ|Ủ rũ, rốn bất thường|Chỉ rẻ nhất dù yếu
Chuồng gà cần đáp ứng điều kiện nào?|Khô, thông thoáng và bảo vệ phù hợp|Ẩm bẩn kéo dài|Đọng nước thải
Gà con mới nuôi cần chú ý điều gì?|Nhiệt độ phù hợp và nước sạch|Chỉ cho chịu gió lạnh|Không cần kiểm tra
Máng ăn và máng uống bố trí để đạt điều gì?|Gà tiếp cận thuận lợi, hạn chế bẩn|Chặn đường mọi con|Để nước thải chảy vào
Khẩu phần gà thịt cần thay đổi theo gì?|Tuổi và giai đoạn phát triển|Chỉ màu lông|Không bao giờ thay đổi
20 con gà, mỗi con dùng 80 g thức ăn/ngày, cả đàn cần bao nhiêu?|1,6 kg/ngày|16 kg/ngày|0,16 kg/ngày
Thức ăn còn ẩm mốc trong máng nên làm gì?|Loại bỏ và vệ sinh máng|Trộn vào thức ăn mới|Cho con yếu ăn trước
Nền chuồng ướt kéo dài cần xử lí gì?|Khắc phục nguồn ẩm và thay lớp lót phù hợp|Đổ thêm nước|Che kín mọi thông gió
Một số gà tụm bất thường, giảm ăn nên làm gì?|Theo dõi điều kiện và báo người phụ trách|Tự dùng thuốc cho cả đàn|Bỏ qua vì không quan trọng
Để đánh giá quá trình nuôi cần ghi dữ liệu nào?|Số con, thức ăn, sinh trưởng và dấu hiệu sức khỏe|Chỉ số ảnh chụp|Chỉ tên người cho ăn`);
lesson(7,13,'Thực hành: Lập kế hoạch nuôi vật nuôi trong gia đình','Kế hoạch cần xác định vật nuôi, điều kiện ở, thức ăn, người chăm, thời gian và chi phí ban đầu/lâu dài. Nuôi trong gia đình đòi hỏi trách nhiệm với vật nuôi, vệ sinh và người xung quanh; không mua khi chưa có phương án chăm sóc.','Lập kế hoạch nuôi một vật nuôi phù hợp bằng số liệu giả định; tính chi phí tháng đầu và phân công khi gia đình vắng nhà.',`Trước khi nuôi một con vật trong gia đình cần thống nhất gì?|Sự đồng ý và trách nhiệm chăm sóc|Chỉ tên gọi dễ thương|Chỉ màu vòng cổ
Thông tin nào giúp chọn vật nuôi phù hợp?|Không gian, thời gian và khả năng chi trả|Chỉ ảnh trên mạng|Chỉ vật nuôi của bạn
Chi phí mua chuồng thuộc nhóm nào?|Chi phí đầu tư ban đầu|Chỉ tiền thức ăn hằng ngày|Khoản thu chắc chắn
Thức ăn dùng hằng tháng thuộc nhóm nào?|Chi phí duy trì|Chỉ chi phí mua giống một lần|Lợi nhuận tự có
Chuồng 180000 đồng, dụng cụ 70000 đồng, tổng đầu tư hai khoản là bao nhiêu?|250000 đồng|110000 đồng|350000 đồng
Thức ăn 120000 đồng và vệ sinh 30000 đồng mỗi tháng tổng bao nhiêu?|150000 đồng|90000 đồng|180000 đồng
Vì sao cần dự phòng chi phí chăm sóc sức khỏe?|Có nhu cầu kiểm tra hoặc phát sinh|Mọi vật nuôi không bao giờ bệnh|Để bỏ tiền thức ăn
Khi gia đình đi xa, kế hoạch cần điều gì?|Người chăm và hướng dẫn rõ|Để con vật tự tìm ăn mọi lúc|Khóa kín không kiểm tra
Nội dung nào bảo vệ người xung quanh?|Vệ sinh và quản lí vật nuôi phù hợp|Để chất thải ở nơi chung|Để vật nuôi phá cây nhà khác
Kế hoạch khả thi cần có đặc điểm nào?|Nguồn lực đáp ứng suốt thời gian nuôi|Chỉ đủ mua con giống|Không cần phân công`);
lesson(7,14,'Giới thiệu về thủy sản','Thủy sản cung cấp thực phẩm, nguyên liệu, việc làm và hàng xuất khẩu. Đối tượng nước ngọt, lợ, mặn có yêu cầu khác nhau; nuôi và khai thác cần giữ chất lượng nước, bảo vệ nguồn lợi và tránh công cụ hủy diệt.','Phân loại một số thủy sản theo môi trường nước; phân tích một tình huống khai thác gây hại và đề xuất thay đổi.',`Cá rô phi thường được nuôi trong môi trường nào?|Nước ngọt|Chỉ nước biển sâu|Không cần nước
Tôm sú thường gắn loại môi trường nào?|Nước lợ hoặc mặn phù hợp|Đất khô|Chỉ không khí
Thủy sản có vai trò thực phẩm nào?|Cung cấp nguồn dinh dưỡng cho con người|Chỉ làm vật liệu bê tông|Không thể chế biến
Ngành thủy sản còn tạo lợi ích kinh tế nào?|Việc làm và sản phẩm xuất khẩu|Thay mọi ngành nông nghiệp|Chỉ tiêu thụ đồ trang trí
Nuôi thủy sản khác khai thác tự nhiên chủ yếu ở đâu?|Chủ động chăm sóc đối tượng nuôi|Không cần quản lí môi trường|Luôn không có rủi ro
Chất lượng nước ảnh hưởng trực tiếp điều gì?|Sinh trưởng và sức khỏe thủy sản|Chỉ màu thùng thức ăn|Không ảnh hưởng vật nuôi
Đánh bắt bằng điện hoặc chất nổ có tác hại nào?|Hủy hoại sinh vật và nguồn lợi|Chọn đúng mọi con trưởng thành|Không ảnh hưởng môi trường
Vì sao cần bảo vệ mùa sinh sản và con non?|Giúp duy trì nguồn lợi lâu dài|Để bắt hết ngay|Chỉ làm giảm chất lượng nước
Nước thải từ nuôi thủy sản cần làm gì?|Xử lí phù hợp trước thải|Xả thẳng mọi nơi|Trộn thêm hóa chất bất kì
Chọn loài nuôi cần căn cứ yếu tố nào?|Môi trường, con giống và điều kiện quản lí|Chỉ giá bán lúc cao nhất|Chỉ tên loài lạ`);
lesson(7,15,'Nuôi cá ao','Nuôi cá ao cần chuẩn bị ao, chọn giống khỏe và thả theo điều kiện phù hợp; chăm sóc kết hợp thức ăn, quản lí nước và theo dõi đàn. Thu hoạch có thể tỉa hoặc toàn bộ theo kế hoạch; không tự dùng hóa chất khi cá có dấu hiệu bất thường.','Dùng số liệu giả định tính lượng thức ăn một ngày; lập bảng kiểm ao và cách báo người phụ trách khi cá nổi đầu.',`Chuẩn bị ao trước khi thả cá nhằm mục đích gì?|Tạo môi trường phù hợp và giảm nguy cơ bệnh|Chỉ đổi tên ao|Làm mất mọi sinh vật mãi
Cá giống nên có đặc điểm nào?|Khỏe, đồng đều phù hợp và rõ nguồn|Trầy xước, bơi yếu|Không cần biết loài
Trước khi thả cá cần chú ý điều gì?|Chênh lệch điều kiện nước và hướng dẫn thích nghi|Đổ cá từ cao xuống|Thả bất kì nước ô nhiễm
Mật độ nuôi phải dựa vào gì?|Loài, kích cỡ và khả năng quản lí ao|Càng dày càng tốt trong mọi ao|Chỉ độ dài tên cá
Cho ăn cần kiểm soát điều gì?|Lượng phù hợp và thức ăn còn thừa|Đổ nhiều hơn mọi ngày dù cá không ăn|Chỉ số lần mở bao
Thức ăn thừa phân hủy có thể gây vấn đề gì?|Ô nhiễm và giảm chất lượng nước|Tự làm nước sạch hơn|Loại bỏ nhu cầu theo dõi
Đàn cá cần 2% khối lượng 50 kg làm thức ăn/ngày: cần bao nhiêu?|1 kg/ngày|10 kg/ngày|25 kg/ngày
Cá nổi đầu bất thường cần làm gì?|Kiểm tra điều kiện nước và báo người có chuyên môn|Đổ thuốc tùy ý|Bỏ qua hoàn toàn
Thu tỉa có nghĩa là gì?|Bắt những cá đạt yêu cầu, giữ cá còn lại|Tháo ao bắt mọi con ngay|Chỉ thu thức ăn thừa
Nhật kí ao cá nên ghi gì?|Cho ăn, nước, biểu hiện và lượng thu|Chỉ thời tiết một ngày duy nhất|Chỉ tên người mua cá`);
lesson(7,16,'Thực hành: Lập kế hoạch nuôi cá cảnh','Kế hoạch cá cảnh cần loài phù hợp nhau, bể đủ điều kiện, nước, lọc/sục khí khi cần, thức ăn và người chăm. Chi phí gồm đầu tư và duy trì; thay nước, vệ sinh và quan sát theo hướng dẫn từng loài để tránh biến đổi đột ngột.','Lập kế hoạch một bể cá giả định: thể tích, loài, thiết bị, chi phí và lịch chăm; xác định người phụ trách điện, nước và xử lí bất thường.',`Chọn loài cá cảnh nuôi chung cần quan tâm gì?|Tập tính và yêu cầu môi trường tương thích|Chỉ màu sắc càng khác càng tốt|Cứ cá nào cũng sống chung
Thể tích bể liên quan quyết định nào?|Loài, số lượng và khả năng chăm sóc|Chỉ màu sơn tường|Không liên quan mật độ
Bể dài 50 cm, rộng 30 cm, nước cao 20 cm có bao nhiêu lít nước?|30 lít|300 lít|3 lít
Thiết bị lọc có mục đích khái quát gì?|Hỗ trợ duy trì chất lượng nước|Thay toàn bộ việc quan sát cá|Làm cá không cần thức ăn
Máy sục khí giúp điều gì?|Tăng trao đổi khí phù hợp|Làm nước biến mất|Chỉ đổi màu cá
Bể 250000 đồng, lọc 100000 đồng, cá 80000 đồng tổng bao nhiêu?|430000 đồng|350000 đồng|530000 đồng
Mua thức ăn 30000 đồng/tháng trong 3 tháng cần bao nhiêu?|90000 đồng|60000 đồng|10000 đồng
Vì sao không cho quá nhiều thức ăn?|Thức ăn thừa có thể làm bẩn nước|Cá cần ăn liên tục không giới hạn|Thức ăn thừa luôn làm sạch bể
Thay nước cần tránh điều gì?|Biến đổi điều kiện đột ngột không theo hướng dẫn|Theo dõi cá sau thay|Dùng nước phù hợp loài
Thiết bị điện gần bể cần ai xử lí khi có sự cố?|Người lớn có hiểu biết an toàn điện|Học sinh tay ướt thử dây|Tự ngâm ổ cắm để rửa`);
export const secondaryTechnology67Banks = banks;
