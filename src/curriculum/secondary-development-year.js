// Original practice with explicit KNTT source mapping. Practical tasks require teacher observation.
export const secondaryDevelopmentBanks={6:{},7:{},8:{},9:{}};
function add(g,s,title,url,units,summary,text,activity){
 const rows=Array.isArray(text)?text:text.trim().split('\n').map(r=>r.split('|'));
 if(rows.length!==10||rows.some(r=>r.length!==4))throw new Error(`Invalid developmental bank ${g}/${title}`);
 (secondaryDevelopmentBanks[g][s]??=[]).push({title,sourceUrl:url,sourceUnits:units,summary,rows,activity,rubric:['Nêu đúng khái niệm và bằng chứng','Thực hiện quy trình hoặc sản phẩm cụ thể','Tự nhận xét và sửa theo góp ý']});
}
const artSources={6:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492301600',7:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492520395',8:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492527352',9:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492533181'};
add(6,'art','Thể loại mĩ thuật và xây dựng ý tưởng',artSources[6],['1','2'],'Mĩ thuật tạo hình gồm hội họa, đồ họa tranh in, điêu khắc. Mĩ thuật ứng dụng gắn thiết kế với công năng. Phác thảo giúp thử hình chính, hình phụ, vị trí và màu trước khi hoàn thiện.',`
Tác phẩm tạo bằng đục, nặn khối thuộc thể loại nào?|Điêu khắc|Hội họa|Thiết kế phông chữ
Tranh được tạo từ bản khắc và in lên giấy thuộc loại nào?|Đồ họa tranh in|Điêu khắc tròn|Thiết kế công nghiệp
Vẽ màu trên mặt phẳng để biểu đạt hình ảnh là gì?|Hội họa|Kiến trúc|Nặn tượng
Thiết kế chiếc ghế phải xét thêm yếu tố nào ngoài vẻ đẹp?|Công năng sử dụng|Chỉ chữ kí|Chỉ màu nền
Ý tưởng về sân trường có thể bắt đầu từ đâu?|Quan sát hoạt động thực tế|Chép nguyên tranh bạn|Chọn tên tác giả trước
Phác thảo giúp kiểm tra điều gì?|Cách sắp xếp hình và ý tưởng|Giá bán giấy|Tuổi họa sĩ
Hình chính trong tranh nên có vai trò gì?|Làm rõ trọng tâm nội dung|Luôn ở góc khuất|Bị che hoàn toàn
Hình phụ có tác dụng gì?|Bổ sung và làm rõ hình chính|Lấn át mọi hình chính|Xóa không gian
Màu tương phản quanh hình chính thường tạo gì?|Điểm nhấn|Mất mọi đường nét|Thay đổi chất liệu giấy
Sau khi hoàn thiện sản phẩm nên làm gì để giới thiệu?|Đặt tên và giải thích ý tưởng|Đổi tên người vẽ|Không cho xem
`,'Phác hai bố cục sân trường, chọn một phương án rồi vẽ; chỉ ra hình chính và hai hình phụ.');
add(6,'art','Ngôi nhà, quà lưu niệm và đồ chơi',artSources[6],['3','4','5','6'],'Mô hình ba chiều có chiều cao, rộng, sâu; cần liên kết chắc các bộ phận. Quà lưu niệm và đồ chơi phải phù hợp người dùng, bền và an toàn. Dáng người, tương quan kích thước giúp diễn tả hoạt động trường học.',`
Một mô hình ngôi nhà khác tranh ngôi nhà ở điểm nào?|Có thể tích và nhiều phía quan sát|Chỉ có chiều dài|Không có hình khối
Khối hộp có thể dùng tạo bộ phận nào của nhà?|Thân nhà|Chỉ đường chân trời|Chỉ bóng nắng
Mái nhà gấp từ bìa cần chú ý gì?|Nếp gấp và chỗ liên kết|Chỉ số màu|Tên cửa hàng
Quà lưu niệm cần thể hiện điều gì?|Đặc điểm gợi nhớ nơi hoặc sự kiện|Mọi thông tin riêng của bạn|Càng nặng càng tốt
Đồ chơi cho trẻ không nên có gì?|Cạnh sắc và chi tiết dễ gây thương tích|Màu rõ|Kết cấu chắc
Mô tả bạn đang chạy nên quan sát gì?|Tư thế tay chân và hướng chuyển động|Chỉ màu tường|Giá giày
Nhân vật đứng gần thường được vẽ thế nào để gợi xa gần?|Lớn hơn nhân vật cùng cỡ đứng xa|Luôn nhỏ hơn|Luôn mất đầu
Vật liệu tái sử dụng trước khi làm đồ chơi cần thế nào?|Sạch và phù hợp thao tác|Dính hóa chất lạ|Có đinh nhọn
Chân mô hình dễ đổ cần sửa phần nào?|Đế và liên kết chịu lực|Chỉ tên sản phẩm|Chỉ màu mái
Đánh giá đồ chơi tự làm nên xét gì?|Ý tưởng, tạo hình, công năng và an toàn|Chỉ số lượng keo|Chỉ lời khen
`,'Làm mô hình sân chơi từ bìa sạch; kiểm tra độ vững và mô tả một hoạt động bằng dáng người.');
add(6,'art','Di sản tiền sử và cổ đại',artSources[6],['7','8','15','16'],'Mĩ thuật tiền sử thể hiện trên vách hang, đá, đồ gốm và đồ trang sức; cổ đại có kiến trúc, điêu khắc và trang trí phát triển. Quan sát di sản cần phân biệt chất liệu, công dụng và hình tượng, ghi nguồn khi mô phỏng.',`
Tranh vẽ trên vách hang thời tiền sử thường gắn với điều gì?|Đời sống và môi trường của cộng đồng|Giao thông cơ giới|Máy tính
Hình người khắc trên đá là dạng thể hiện nào?|Tạo hình trên bề mặt đá|Video|Bản nhạc
Hoa văn trên đồ gốm có thể được tạo bằng cách nào?|Khắc, in hoặc vẽ lên bề mặt|Chỉ phát âm|Chỉ đếm khối lượng
Trống đồng Đông Sơn cho thấy loại hình nghệ thuật nào?|Nghệ thuật tạo hình và trang trí trên đồng|Chỉ tranh sơn dầu|Chỉ nhiếp ảnh
Khi quan sát trống đồng nên phân tích gì?|Hình tượng, nhịp hoa văn và bố cục|Chỉ tên người chụp|Chỉ kích thước màn hình
Kim tự tháp Ai Cập thuộc loại hình nào?|Kiến trúc|Tranh in|Nghệ thuật âm thanh
Tượng cổ có thể nghiên cứu qua yếu tố nào?|Hình khối, tư thế và chất liệu|Chỉ giá vé|Chỉ số trang sách
Mô phỏng hoa văn cổ cần ghi gì?|Di sản tham khảo và phần biến đổi|Tên mình là tác giả di sản|Không cần nguồn
Muốn bảo vệ di sản khi tham quan cần làm gì?|Không chạm, vẽ hoặc lấy hiện vật trái phép|Khắc tên lên hiện vật|Bẻ chi tiết làm mẫu
So sánh hai di sản nên dùng tiêu chí nào?|Chất liệu, hình thức, công dụng và bối cảnh|Chỉ thích hay ghét|Chỉ ai xem trước
`,'Vẽ lại một nhịp hoa văn Đông Sơn theo ảnh nguồn được phép; ghi nguồn và thiết kế biến thể của mình.');
add(6,'art','Trò chơi, lễ hội, thiệp và lịch',artSources[6],['9','10','11','12','13','14'],'Bố cục diễn tả hoạt động bằng dáng, nhịp điệu và tương quan nhân vật. Thiệp, lịch và thời gian biểu kết hợp hình với chữ rõ ràng; hòa sắc phục vụ nội dung, thông tin phải chính xác.',`
Tranh kéo co nên dùng yếu tố nào để diễn tả lực kéo?|Dáng nghiêng và hướng tay chân|Chỉ tên trò chơi|Xóa dây kéo
Nhịp điệu trong tranh có thể tạo bằng gì?|Lặp và biến đổi hình, nét, màu|Chỉ một chấm|Xóa mọi hình
Thiệp chúc mừng cần thông tin nào?|Lời chúc và hình phù hợp người nhận|Mật khẩu người nhận|Chỉ ngày in giấy
Chữ trên thiệp quá chìm cần sửa gì?|Tương phản chữ và nền|Tăng mọi họa tiết|Đổi tên người nhận
Hòa sắc nóng thường gồm nhóm màu nào?|Đỏ, cam, vàng|Lam, lục, tím lam|Chỉ đen
Lịch treo tường cần ưu tiên gì?|Ngày tháng rõ và chính xác|Chữ số bị che|Chỉ tranh không thông tin
Hình ảnh lễ hội nên thể hiện gì?|Hoạt động, trang phục và không khí đặc trưng|Địa chỉ riêng của từng người|Chỉ nhãn hàng
Thời gian biểu thiết kế theo hàng, cột giúp gì?|Dễ tra công việc theo thời gian|Giấu nội dung|Tăng số lỗi
Muốn tranh sinh hoạt có chiều sâu nên dùng gì?|Che khuất và thay đổi kích thước hợp lí|Mọi vật cùng một hàng|Bỏ mọi khoảng trống
Chọn sản phẩm thiết kế tốt nên xét điều gì?|Đẹp, dễ dùng và truyền đạt đúng nội dung|Chỉ nhiều màu nhất|Chỉ giấy đắt nhất
`,'Thiết kế lịch một tháng với tranh lễ hội tự vẽ; kiểm tra toàn bộ ngày tháng và độ dễ đọc.');
add(7,'art','Di sản trung đại, di tích và tem',artSources[7],['1','2','3','4','15','16'],'Di sản trung đại gồm công trình, tượng, tranh và đồ dùng; có thể khai thác hình, nét, màu theo cách mô phỏng có biến đổi. Tem có khuôn hình nhỏ nên cần hình tượng rõ và thông tin cô đọng.',`
Kiến trúc đình, chùa có thể được phân tích theo gì?|Hình khối, kết cấu và trang trí|Chỉ số người thích|Chỉ màu máy ảnh
Mĩ thuật ứng dụng khác tạo hình ở điểm nào?|Gắn thêm công năng sử dụng|Không có thẩm mĩ|Không dùng hình khối
Mô phỏng di sản có biến đổi nghĩa là gì?|Giữ đặc điểm nhận diện và tạo cách thể hiện mới|Chép nguyên rồi nhận là mình sáng tạo|Xóa mọi dấu vết nguồn
Di tích trong tranh nên có yếu tố nào?|Đặc điểm hình dáng dễ nhận biết|Chỉ bảng giá|Thông tin bịa
Tem bưu chính có không gian nhỏ, cần bố cục thế nào?|Cô đọng, rõ hình chính và chữ|Nhiều chữ li ti che hình|Mọi chi tiết ngang nhau
Chọn hình tượng di tích cho tem nên dựa vào gì?|Đặc trưng nổi bật của di tích|Chỉ khoảng trống còn lại|Tên người vẽ
Hoa văn truyền thống đặt trên đồ vật cần tính gì?|Hình dạng và công năng đồ vật|Chỉ số màu bút|Chỉ độ dài tên
Chạm khắc gỗ thuộc kĩ thuật nào?|Tạo hình bằng lấy bớt vật liệu|Đóng vai kịch|Ghi âm
Khi giới thiệu một di sản cần kiểm chứng gì?|Tên, địa điểm, niên đại và nguồn|Chỉ tên người giới thiệu|Chỉ thời tiết
Sản phẩm khai thác di sản tốt cần gì?|Nhận diện giá trị nguồn và giải thích biến đổi|Che nguồn tham khảo|Càng giống nguyên mẫu càng sáng tạo
`,'Phác tem giới thiệu một di tích, ghi nguồn và nêu hai chi tiết tạo hình đã lựa chọn.');
add(7,'art','Yếu tố dân tộc, logo và trang phục',artSources[7],['5','6','10'],'Yếu tố dân tộc biểu hiện qua hình tượng, trang phục, màu và hoa văn. Logo cần đơn giản, dễ nhận biết; thiết kế trang phục kết hợp dáng, hoa văn, màu với đối tượng và mục đích sử dụng.',`
Yếu tố dân tộc trong tranh có thể thể hiện qua gì?|Trang phục, hoa văn và sinh hoạt đặc trưng|Chỉ quốc tịch người xem|Chỉ khung tranh
Logo cần đặc điểm nào?|Đơn giản và dễ nhận diện khi thu nhỏ|Càng nhiều chữ nhỏ|Bắt buộc là ảnh chụp
Thử logo ở kích thước nhỏ để kiểm tra gì?|Độ rõ và khả năng nhận diện|Trọng lượng giấy|Tên tệp
Logo đơn sắc có ích gì?|Dùng được khi in một màu|Bảo đảm mọi ý tưởng đúng|Thay mọi phiên bản màu
Một logo lớp nên gắn với gì?|Đặc điểm và thông điệp của tập thể|Bí mật của một bạn|Mật khẩu nhóm
Thiết kế trang phục cần bắt đầu bằng gì?|Người mặc, hoàn cảnh và ý tưởng|Chọn keo|Ghi giá bán
Hoa văn quá dày trên trang phục cần cân nhắc gì?|Nhịp điệu, khoảng trống và điểm nhấn|Thêm chi tiết mọi nơi|Xóa dáng trang phục
Màu sắc trang phục có vai trò gì?|Tạo cảm xúc và hỗ trợ ý tưởng|Thay độ bền vải|Bỏ qua người dùng
Dùng hoa văn của một cộng đồng cần gì?|Tìm hiểu ý nghĩa và tôn trọng nguồn gốc|Tự đổi ý nghĩa rồi khẳng định đúng|Không cần ghi nguồn
Bản phác thiết kế nên cho thấy gì?|Dáng chính và vị trí họa tiết|Chỉ tên tác giả|Chỉ bảng chi phí
`,'Thiết kế logo lớp và phác một áo có hoa văn tự tạo; thử logo đơn sắc và khi thu nhỏ.');
add(7,'art','Không gian, tĩnh vật và nguồn sáng',artSources[7],['7','8','9'],'Không gian được gợi bằng kích thước, che khuất, vị trí và sắc độ. Tranh tĩnh vật tập trung đồ vật; một nguồn sáng tạo vùng sáng, vùng tối và bóng đổ giúp diễn tả khối.',`
Tranh tĩnh vật chủ yếu thể hiện gì?|Đồ vật được sắp đặt|Chỉ đoàn người diễu hành|Chỉ bản đồ
Vật đứng trước thường có quan hệ gì với vật sau?|Có thể che một phần vật sau|Luôn nhỏ hơn|Luôn nhạt hơn hoàn toàn
Đường chân trời gợi điều gì?|Tầm mắt người quan sát|Chiều dày giấy|Tên cảnh vật
Nguồn sáng từ trái tạo vùng tối chủ yếu ở phía nào của khối?|Phía phải, xa nguồn sáng|Luôn bên trái|Không tạo tối
Bóng đổ thường nằm thế nào so với nguồn sáng?|Về phía đối diện nguồn sáng|Luôn hướng về nguồn|Luôn ở trên vật
Sắc độ là gì?|Mức độ đậm nhạt|Tên màu duy nhất|Số bút
Diễn tả quả cầu bằng chì cần chú ý gì?|Chuyển độ đậm nhạt theo khối|Mọi chỗ tô đều nhau|Chỉ vẽ một cạnh thẳng
Sắp đặt tĩnh vật nên thử gì trước khi vẽ?|Vị trí và quan hệ hình chính phụ|Đổi tên vật|Xóa nguồn sáng
Khoảng trống giữa đồ vật có tác dụng gì?|Góp phần tạo cân bằng bố cục|Không thuộc bố cục|Luôn phải tô kín
So sánh bài vẽ với mẫu cần kiểm tra gì?|Tỉ lệ, vị trí và hướng sáng|Chỉ độ sạch hộp bút|Chỉ số phút đã vẽ
`,'Đặt hai đồ vật dưới một nguồn sáng, vẽ ba sắc độ và chỉ rõ bóng bản thân, bóng đổ.');
add(7,'art','Mô hình nhà, cổ động và gia đình',artSources[7],['11','12','13','14'],'Mô hình sử dụng khối và liên kết; tranh cổ động kết hợp hình tượng khái quát với thông điệp ngắn. Đề tài gia đình khai thác quan hệ, dáng người và cảm xúc; khung ảnh cần vừa ảnh, chắc và không che nội dung.',`
Mô hình nhà cần kiểm tra gì ngoài vẻ đẹp?|Độ vững và liên kết|Chỉ số màu mái|Chỉ tên mô hình
Bìa gấp vuông góc giúp tạo gì?|Khối có chiều sâu|Chỉ nét cong|Chỉ màu mới
Tranh cổ động cần thông điệp thế nào?|Ngắn, rõ và phù hợp hình|Dài che hết tranh|Mơ hồ trái hình
Chữ trong tranh cổ động nên có gì?|Tương phản và dễ đọc từ xa|Mọi chữ cùng màu nền|Chỉ chữ nhỏ
Biểu tượng trong cổ động giúp gì?|Truyền thông điệp cô đọng|Thay mọi bằng chứng|Làm mất trọng tâm
Tranh sum họp gia đình nên khai thác gì?|Tương tác, cử chỉ và không khí|Số tài khoản từng người|Mật khẩu nhà
Dáng người quay về nhau thường gợi gì?|Sự tương tác và gắn kết|Luôn là xung đột|Không có ý nghĩa
Khung ảnh cần kích thước thế nào?|Vừa ảnh và có mép giữ phù hợp|Che toàn bộ ảnh|Nhỏ hơn ảnh mọi phía
Dùng vật liệu sẵn có làm khung cần chú ý gì?|Độ sạch, độ bền và cạnh an toàn|Dùng mảnh kính sắc|Chỉ màu bóng
Trưng bày sản phẩm nên kèm gì?|Tên, ý tưởng và vật liệu|Dữ liệu riêng người trong ảnh|Chỉ lời chê người khác
`,'Thiết kế khung ảnh từ bìa sạch, vẽ một tranh gia đình và viết thông điệp cổ động bảo vệ môi trường.');
add(8,'art','Con người, bố cục và vẻ đẹp lao động',artSources[8],['1','2','5','9'],'Tỉ lệ người thay đổi theo tư thế và điểm nhìn; bố cục tam giác, tròn, ngang tạo cảm giác khác nhau. Tranh sinh hoạt và lao động dùng cử chỉ, quan hệ nhân vật, hòa sắc để làm rõ nội dung.',`
Vẽ người đang cúi cần quan sát gì?|Trục thân và tương quan các bộ phận|Chỉ chiều dài tóc|Chỉ tên nghề
Dáng lao động nên diễn tả yếu tố nào?|Động tác gắn với công cụ và công việc|Chỉ tư thế đứng yên|Chỉ nhãn dụng cụ
Bố cục tam giác thường có đặc điểm gì?|Các hình chính quy tụ thành thế tam giác|Mọi hình nằm cùng một hàng|Không có trọng tâm
Bố cục tròn thường tạo cảm giác nào?|Quây quần và liên kết|Luôn chia cắt|Luôn rơi khỏi tranh
Bố cục ngang thường thuận lợi cho gì?|Diễn tả không gian trải rộng|Chỉ một vật rất cao|Xóa nền
Hình chính trong tranh sinh hoạt nên liên hệ thế nào với hình phụ?|Cùng làm rõ hoạt động và chủ đề|Không có quan hệ|Luôn bị hình phụ che hết
Tranh niềm vui có thể dùng gì để biểu đạt?|Cử chỉ, nét mặt và hòa sắc phù hợp|Chỉ tiêu đề|Chỉ số người
Vẽ công nhân cùng kéo một vật cần chú ý gì?|Hướng lực và sự phối hợp dáng|Mọi tay đều giấu|Chỉ màu giày
Muốn thể hiện người ở xa nên làm gì?|Giảm kích thước tương đối và chi tiết|Vẽ lớn hơn mọi người gần|Thêm nhiều chữ
Nhận xét tranh lao động cần có căn cứ nào?|Chi tiết tạo hình thể hiện công việc và cảm xúc|Đoán lương nhân vật|Chỉ số khung tranh
`,'Vẽ ba dáng lao động, thử bố cục ngang và tam giác rồi chọn một bố cục cho tranh hoàn chỉnh.');
add(8,'art','Nghệ thuật truyền thống, hiện đại và thiết kế',artSources[8],['3','4','7','8'],'Nghệ thuật truyền thống có giá trị tạo hình gắn cộng đồng. Hội họa hiện đại có nhiều cách xử lí màu, nét, hình và không gian; Ấn tượng chú ý ánh sáng, Lập thể phân tích hình khối. Trang trí ứng dụng cần phù hợp bề mặt và công năng.',`
Tranh dân gian khắc gỗ tạo hình bằng cách nào?|In từ bản khắc|Chỉ đục tượng|Chỉ chụp ảnh
Hoa văn trên trang phục dân tộc cần được tìm hiểu ở điểm nào?|Hình, màu, ý nghĩa và bối cảnh sử dụng|Chỉ giá bán|Chỉ tuổi người mặc
Khai thác hoa văn truyền thống hợp lí là gì?|Biến đổi có ý thức và ghi nguồn|Dùng tùy tiện rồi đổi tên cộng đồng|Chép nguyên nhận là mới
Trường phái Ấn tượng thường chú ý điều gì?|Ấn tượng ánh sáng và màu sắc|Chỉ bản vẽ kĩ thuật|Chỉ chữ viết
Trường phái Lập thể thường khai thác gì?|Phân tích đối tượng thành mảng hình khối|Chỉ đúng một phối cảnh cố định|Không có hình
Các trường phái hiện đại có nhất thiết diễn tả như ảnh không?|Không, có thể biến đổi hình và màu|Luôn phải giống ảnh|Không bao giờ có đối tượng
Trang trí bình cần xét gì?|Hình dáng, bề mặt và chỗ cầm nắm|Chỉ chiều dài tên|Chỉ vật bên cạnh
Họa tiết chạy quanh miệng bình dùng nguyên lí nào?|Lặp lại theo dải|Chỉ một điểm ngẫu nhiên|Không có nhịp
Màu trang trí đồ gia dụng cần phù hợp gì?|Công năng và không gian sử dụng|Chỉ màu trang phục tác giả|Mọi màu đều như nhau
So sánh tranh truyền thống và hiện đại cần dùng gì?|Tiêu chí hình, màu, kĩ thuật và bối cảnh|Chỉ giá đấu giá|Chỉ số người thích
`,'Thiết kế trang trí bình bằng họa tiết tự biến đổi từ một nguồn di sản; lập bảng so sánh hai cách xử lí hình và màu.');
add(8,'art','Quà tặng, trổ giấy, giao thông và áo phông',artSources[8],['6','10','11','12'],'Thiết kế có quy trình xác định người dùng, phác thảo, tạo mẫu và thử. Trổ giấy sử dụng khoảng đặc–rỗng, cần giữ liên kết hình; thiết kế áo phông và quà tặng phối hợp hình, chữ với bề mặt.',`
Quà sinh nhật cần xét điều gì đầu tiên?|Người nhận và mục đích sử dụng|Chỉ số lượng màu|Chỉ loại keo có sẵn
Mẫu quà từ bìa bị cong cần kiểm tra gì?|Độ cứng và kết cấu liên kết|Chỉ đổi tên|Chỉ chụp góc khác
Nghệ thuật trổ giấy tạo tương phản chủ yếu bằng gì?|Mảng đặc và khoảng rỗng|Âm thanh|Mùi giấy
Khi trổ giấy, chi tiết chính cần gì?|Còn liên kết với phần nền cần giữ|Cắt rời hết mọi chỗ|Chỉ nét bút thật dày
Dùng dao trổ nên thực hiện thế nào?|Trên tấm lót và theo hướng dẫn an toàn|Trên đùi|Hướng lưỡi vào tay giữ
Phương tiện công cộng trong tranh có thể nhận diện bằng gì?|Hình dáng và môi trường hoạt động|Số điện thoại lái xe|Mật khẩu vé
Bố cục tranh xe buýt cần chú ý gì?|Quan hệ phương tiện, người và không gian|Chỉ bánh xe|Chỉ dòng chữ
Hình trên áo phông nên đặt thế nào?|Phù hợp dáng áo và vị trí quan sát|Luôn che hết đường may|Luôn ở nách
Thiết kế in áo ít màu có lợi gì?|Dễ kiểm soát tương phản và phương án in|Bảo đảm bền mọi chất liệu|Không cần thử kích thước
Trước khi hoàn thiện sản phẩm nên làm gì?|Thử mẫu và chỉnh theo công năng|Bỏ phác thảo|Thay người nhận
`,'Thiết kế áo phông tuyên truyền đi xe buýt; làm mẫu giấy thể hiện hình và chữ, giải thích vị trí đặt hình.');
add(8,'art','Mĩ thuật Việt Nam hiện đại và nghề tạo hình',artSources[8],['13','14','15','16'],'Mĩ thuật Việt Nam hiện đại có hội họa, điêu khắc, đồ họa và thiết kế với chất liệu đa dạng. Nghề tạo hình đòi hỏi quan sát, xây dựng ý tưởng, kĩ thuật và hồ sơ sản phẩm; phân biệt tác phẩm tạo hình với thiết kế phục vụ công năng.',`
Tranh lụa có nền chất liệu nào?|Lụa|Tấm kim loại bắt buộc|Khối đá
Tranh sơn mài cần đặc trưng kĩ thuật nào?|Nhiều lớp và xử lí bề mặt theo kĩ thuật sơn mài|Chỉ in máy một lần|Chỉ tô bút chì
Điêu khắc công cộng cần tính thêm gì?|Không gian đặt và tương tác với người xem|Chỉ chiều dài chữ kí|Chỉ màu màn hình
Thiết kế Việt Nam hiện đại có thể khai thác gì?|Bản sắc văn hóa và nhu cầu hiện tại|Chỉ sao chép sản phẩm ngoại|Không cần người dùng
Họa sĩ tạo tranh chủ yếu làm việc với gì?|Ý tưởng và ngôn ngữ tạo hình|Chỉ sửa mạch điện|Chỉ phân loại đá
Nhà điêu khắc cần kĩ năng nổi bật nào?|Tư duy hình khối và xử lí chất liệu|Chỉ gõ văn bản|Chỉ đếm trang
Hồ sơ sản phẩm mĩ thuật nên thể hiện gì?|Quá trình, ý tưởng và sản phẩm chọn lọc|Chỉ tên trường|Tất cả ảnh không ghi nguồn
Nhận xét một tác phẩm cần phân biệt gì?|Thông tin kiểm chứng và cảm nhận cá nhân|Không cần phân biệt|Cảm nhận luôn là dữ kiện lịch sử
Tìm hiểu nghề mĩ thuật nên hỏi gì?|Nhiệm vụ, kĩ năng, điều kiện học và sản phẩm|Chỉ thu nhập quảng cáo|Chỉ giới tính
Lộ trình rèn năng lực tạo hình phù hợp là gì?|Luyện quan sát, thực hành và nhận phản hồi|Chỉ mua dụng cụ đắt|Đợi có năng khiếu mới thử
`,'Lập hồ sơ ba sản phẩm của mình, nêu ý tưởng và điều chỉnh; tìm hiểu một nghề tạo hình từ nguồn có tác giả.');
add(9,'art','Cuộc sống, đương đại và thiết kế công năng',artSources[9],['1','2','3','4'],'Cảm hứng từ cuộc sống có thể chuyển thành tranh, phụ kiện hoặc sản phẩm. Nghệ thuật đương đại có sắp đặt, trình diễn, hình ảnh động; thiết kế giá đỡ cần quan tâm kích thước, độ vững và thao tác sử dụng.',`
Quan sát đời sống để sáng tạo nên ghi gì?|Hình ảnh, cảm xúc và đặc điểm đáng chú ý|Chỉ lời quảng cáo|Chỉ số người nhìn
Phụ kiện thời trang cần quan hệ gì với trang phục?|Liên kết về dáng, màu và công dụng|Luôn đối lập mọi yếu tố|Không cần phù hợp người dùng
Nghệ thuật sắp đặt tổ chức gì?|Vật thể và không gian để truyền ý tưởng|Chỉ một bản nhạc|Chỉ văn bản hành chính
Nghệ thuật trình diễn sử dụng gì như phương tiện chính?|Hành động và sự hiện diện trong thời gian|Chỉ bản khắc gỗ|Chỉ tĩnh vật cố định
Tác phẩm hình ảnh động có thể phối hợp gì?|Hình, thời gian, âm thanh và màn hình|Chỉ giấy trắng|Chỉ khối đá
Chủ đề và thông điệp giúp gì trong chọn hình thức nghệ thuật?|Định hướng chất liệu và cách thể hiện|Thay mọi thực hành|Bảo đảm người xem đều nghĩ giống nhau
Giá đỡ điện thoại cần kích thước dựa vào gì?|Thiết bị và tư thế sử dụng|Chỉ cỡ chữ tên sản phẩm|Chỉ màu bàn
Giá đỡ dễ đổ khi đặt máy cần sửa gì?|Đế, trọng tâm và điểm tựa|Chỉ nhãn dán|Chỉ màu nền
Một sản phẩm đẹp nhưng cản thao tác cần cải tiến gì?|Công năng sử dụng|Tên tác giả|Số ảnh giới thiệu
Đánh giá thiết kế cần kết hợp yếu tố nào?|Thẩm mĩ, công năng và độ an toàn|Chỉ sự mới lạ|Chỉ giá vật liệu
`,'Phác giá đỡ cho kích thước thiết bị giả định, dựng mẫu bìa, thử độ vững bằng vật thay thế an toàn.');
add(9,'art','Bìa sách, minh họa, cảm hứng và nhận diện',artSources[9],['5','6','7','8'],'Bìa sách cần thứ bậc thông tin; minh họa làm rõ văn bản bằng hình ảnh. Cảm hứng phải được phát triển thành lựa chọn bố cục, hòa sắc. Hệ thống nhận diện cần nhất quán logo, chữ, màu trên nhiều sản phẩm.',`
Thông tin thường giữ vị trí nổi bật trên bìa sách là gì?|Tên sách|Số điện thoại người đọc|Mật khẩu tệp
Minh họa văn bản nên làm gì?|Bổ sung hình ảnh đúng tinh thần nội dung|Thay đổi sự kiện tùy ý|Che chữ
Thứ bậc chữ trên bìa giúp gì?|Phân biệt thông tin chính phụ|Làm mọi chữ bằng nhau|Xóa tên tác giả
Chọn hình minh họa cần dựa vào gì?|Chi tiết, bối cảnh và thông điệp văn bản|Chỉ ảnh có sẵn|Chỉ màu yêu thích
Bìa sách cho trẻ nhỏ nên xét gì?|Độ dễ đọc và đặc điểm người đọc|Càng nhiều chữ nhỏ|Chỉ giá in
Cảm hứng ban đầu được phát triển bằng gì?|Phác thảo, lựa chọn hình và thử hòa sắc|Chỉ đổi tên tác phẩm|Bỏ quan sát
Nhận diện thương hiệu gồm các yếu tố thị giác nào?|Logo, màu, chữ và cách ứng dụng|Chỉ bảng lương|Chỉ âm lượng
Dùng một logo trên áp phích và túi cần gì?|Giữ đặc điểm nhận diện nhất quán|Tự đổi mọi tỉ lệ|Bóp méo tùy ý
Khoảng trống quanh logo có tác dụng gì?|Giúp logo rõ và không bị lấn|Làm mất logo|Thay toàn bộ bố cục
Để tránh xâm phạm quyền tác giả khi thiết kế cần gì?|Dùng hình tự tạo hoặc được phép và ghi nguồn|Lấy mọi ảnh trên mạng|Xóa tên nguồn
`,'Thiết kế bìa truyện tự viết và một trang minh họa; tạo bộ nhận diện giả định gồm logo, màu, kiểu chữ.');
add(9,'art','Nguyên mẫu, hình khối và múa rối',artSources[9],['9','10','11','12'],'Vẽ theo nguyên mẫu cần so tỉ lệ bộ phận và tổng thể. Điêu khắc chuyển quan sát thành hình khối, cân nhắc nhiều hướng nhìn. Con rối cần tạo hình nhân vật và kết cấu phù hợp điều khiển; rối nước cần ổn định trong môi trường nước.',`
Tỉ lệ trong vẽ mẫu là gì?|Quan hệ kích thước giữa bộ phận và tổng thể|Kích thước giấy bắt buộc|Số bút dùng
Đo tương đối chiều rộng với chiều cao giúp gì?|Giữ quan hệ hình dáng của mẫu|Tự tạo màu mới|Thay quan sát
Nhìn một vật hình trụ từ trên có thể thấy miệng thành gì?|Hình elip tùy góc nhìn|Luôn tam giác|Luôn đoạn thẳng
Điêu khắc nguyên mẫu cần xem từ mấy phía?|Nhiều phía để hiểu khối|Chỉ một ảnh chính diện|Không cần nhìn mẫu
Lược bỏ chi tiết trong tạo tượng nên nhằm gì?|Làm rõ đặc trưng và ý tưởng|Xóa mọi đặc điểm|Giấu sai tỉ lệ
Con rối cần gì để thể hiện nhân vật?|Dáng, nét mặt, màu và trang phục phù hợp|Chỉ chiều dài dây|Chỉ tên người điều khiển
Khớp nối con rối có tác dụng gì?|Cho phép cử động theo ý đồ|Chỉ tăng trọng lượng|Chỉ trang trí
Rối nước khác rối trên cạn ở yêu cầu nào?|Kết cấu phù hợp nổi và điều khiển trên nước|Không cần cân bằng|Chỉ có giấy thấm nước
Khi tạo rối cần thử gì trước biểu diễn?|Độ bền, chuyển động và cách điều khiển|Chỉ ảnh chụp|Chỉ tên tiết mục
Mô phỏng nguyên mẫu có nhất thiết sao chép mọi chi tiết không?|Không, có thể chọn lọc theo ý tưởng|Luôn phải chép mọi vết|Không cần giữ đặc trưng nào
`,'Vẽ một đồ vật theo ba tỉ lệ chính; làm rối bìa có khớp, thử cử động và giải thích đặc điểm nhân vật.');
add(9,'art','Mĩ thuật đương đại Việt Nam, tái sử dụng và nghề',artSources[9],['13','14','15','16'],'Sáng tác đương đại có nhiều khuynh hướng về ý tưởng, vật liệu và tương tác. Tái sử dụng vật liệu phải tính vệ sinh, độ bền và công năng. Mĩ thuật ứng dụng gồm thiết kế đồ họa, thời trang, sản phẩm và không gian với yêu cầu nghề khác nhau.',`
Một khuynh hướng sáng tác có thể được nhận diện qua gì?|Quan điểm, hình thức và cách dùng chất liệu|Chỉ tên tác giả|Chỉ nơi bán
Tác phẩm dùng vật liệu cũ có thể gợi vấn đề nào?|Tiêu dùng và môi trường|Tự chứng minh mọi số liệu|Luôn không có ý tưởng
Vật liệu đã qua sử dụng cần kiểm tra gì?|Vệ sinh, độ bền và nguy cơ sắc nhọn|Chỉ màu đẹp|Chỉ giá rẻ
Hộp đựng đồ tái chế cần đáp ứng gì?|Đựng được, chắc và dễ dùng|Chỉ chụp ảnh đẹp|Không cần kích thước
Nhà thiết kế đồ họa thường tạo sản phẩm nào?|Áp phích và hệ thống nhận diện|Chỉ cầu bê tông|Chỉ động cơ
Nhà thiết kế thời trang cần phối hợp gì?|Dáng, chất liệu, màu và người mặc|Chỉ tên thương hiệu|Chỉ số máy may
Thiết kế nội thất cần quan tâm gì?|Công năng, không gian, ánh sáng và người dùng|Chỉ đồ đắt|Chỉ màu trần
Thiết kế sản phẩm cần thử mẫu để làm gì?|Phát hiện lỗi công năng và kết cấu|Thay mọi nghiên cứu|Chỉ quảng cáo
Hồ sơ định hướng nghề nên gồm gì?|Sản phẩm, kĩ năng cần rèn và lộ trình học|Chỉ mức lương mơ ước|Chỉ lời nhận xét chung
Chọn nghề mĩ thuật ứng dụng nên tránh gì?|Định kiến giới và quyết định chỉ theo trào lưu|Tìm hiểu yêu cầu nghề|Thử nhiệm vụ nhỏ
`,'Cải tiến một hộp đựng bằng vật liệu sạch; lập bảng yêu cầu và lộ trình học của hai nghề thiết kế.');
const musicSources={6:'https://www.nxbgd.vn/bai-viet/gioi-thieu-sach-giao-khoa-lop-6-bo-sach-ket-noi-tri-thuc-voi-cuoc-song',7:'https://taphuan.nxbgd.vn/tap-huan/chi-tiet-sach/am-nhac-7-939707982.939707982',8:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-am-nhac.4492536140',9:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-am-nhac.4492562312'};
add(6,'music','Cao độ, trường độ, nhịp và kí hiệu',musicSources[6],['Lí thuyết âm nhạc','Đọc nhạc'],'Cao độ phân biệt cao–thấp; trường độ là dài–ngắn; cường độ là mạnh–nhẹ; âm sắc phân biệt nguồn âm. Khuông có năm dòng, khóa Sol định vị nốt Sol; nhịp 4/4 có bốn phách, mỗi phách tương ứng nốt đen.',`
Thuộc tính phân biệt tiếng cao và thấp là gì?|Cao độ|Trường độ|Âm sắc
Thuộc tính phân biệt dài và ngắn là gì?|Trường độ|Cao độ|Cường độ
Cùng một nốt nhưng đàn và sáo nghe khác nhau chủ yếu do gì?|Âm sắc|Số phách|Vạch nhịp
Khuông nhạc thông thường có mấy dòng?|5|4|7
Khóa Sol xác định nốt Sol trên dòng nào?|Dòng 2 từ dưới lên|Dòng 5|Dòng 1
Nốt trắng dài bằng mấy nốt đen?|2|3|4
Nốt tròn dài bằng mấy nốt đen?|4|2|8
Trong nhịp 4/4 có mấy phách cơ bản một ô nhịp?|4|3|2
Một nốt đen và hai nốt móc đơn có tổng bằng mấy phách đen?|2|1|3
Dấu lặng yêu cầu người thể hiện làm gì?|Ngừng âm đúng trường độ|Hát to hơn|Đổi cao độ tùy ý
`,'Vỗ một ô nhịp 4/4 gồm đen–đen–hai móc đơn–đen; đọc gam Đô trưởng chậm theo mẫu giáo viên.');
add(6,'music','Hát, nghe và phối hợp nhạc cụ',musicSources[6],['Hát','Nghe nhạc','Nhạc cụ'],'Hát cần tư thế thoải mái, lấy hơi theo câu, phát âm rõ và giữ nhịp. Gõ đệm theo phách khác gõ theo tiết tấu lời ca. Khi nghe phân biệt giọng hát với nhạc đàn và nêu căn cứ về tốc độ, âm sắc, sắc thái.',`
Lấy hơi khi hát nên ở đâu?|Chỗ ngắt câu phù hợp|Giữa mọi âm tiết|Chỉ sau khi hết hơi
Tư thế hát phù hợp là gì?|Thẳng tự nhiên, vai thả lỏng|Gập người ép ngực|Ngửa cổ căng
Để hát lời rõ cần chú ý gì?|Phát âm và nhả chữ|Chỉ âm lượng lớn|Nuốt mọi phụ âm
Gõ theo phách giữ điều gì?|Nhịp đều làm điểm tựa|Mọi âm tiết lời hát|Chỉ nốt cao
Gõ theo tiết tấu lời ca bám điều gì?|Mẫu dài ngắn của âm tiết|Chỉ phách đầu|Tên tác giả
Một nhóm hát lệch tốc độ nên làm gì?|Nghe nhịp chung và tập vào đồng thời|Ai hát nhanh cứ giữ|Tăng âm lượng để lấn
Âm thanh do giọng người thể hiện gọi là gì?|Thanh nhạc|Nhạc đàn thuần túy|Hội họa
Bản nhạc chỉ do nhạc cụ thể hiện gọi là gì?|Khí nhạc|Đơn ca có lời|Hợp xướng
Chơi recorder cần kiểm soát gì?|Hơi và độ kín lỗ bấm|Thổi mạnh nhất mọi lúc|Chỉ cầm tay thuận
Nhận xét một bài nghe có căn cứ là gì?|Nêu tốc độ, âm sắc và chi tiết nghe thấy|Chỉ nói mọi người đều thích|Đoán theo ảnh bìa
`,'Tập một câu hát, gõ phách rồi gõ tiết tấu, so sánh hai cách; nghe một trích đoạn được phép và ghi ba nhận xét.');
add(7,'music','Nhịp 3/4, nhắc lại và tăng trường độ',musicSources[7],['Lí thuyết âm nhạc','Đọc nhạc'],'Nhịp 3/4 có ba phách đen, phách đầu mạnh. Dấu nhắc lại và khung thay đổi quy định đường đi của bản nhạc. Chấm dôi cộng thêm một nửa trường độ; dấu nối cộng trường độ các nốt cùng cao độ.',`
Một ô nhịp 3/4 có mấy phách đen?|3|4|2
Trong nhịp 3/4, phách nào thường mạnh?|Phách 1|Phách 3|Mọi phách đều mạnh như nhau
Nốt trắng chấm dôi dài mấy phách đen?|3|2|4
Nốt đen chấm dôi dài mấy phách đen?|1,5|2|0,5
Chấm dôi làm trường độ tăng thêm bao nhiêu?|Một nửa giá trị nốt gốc|Gấp ba giá trị gốc|Một phách bất kể nốt
Dấu nối thường nối những nốt thế nào?|Cùng cao độ|Bất kì cao độ nào|Chỉ nốt khác tên
Hai nốt đen cùng cao độ nối nhau có tổng trường độ bao nhiêu?|2 phách đen|1 phách|4 phách
Dấu nhắc lại yêu cầu gì?|Thực hiện lại đoạn được chỉ định|Luôn hát từ đầu mọi lần|Bỏ hết đoạn trước
Khung số 1 và 2 dùng để làm gì?|Đổi phần kết khi lặp|Chỉ đánh số trang|Đổi nhạc cụ bắt buộc
Kí hiệu p thường yêu cầu sắc thái nào?|Nhẹ|Mạnh nhất|Nhanh dần
`,'Vẽ hai ô nhịp 3/4 có chấm dôi, vỗ đúng trường độ; đánh dấu đường đi khi có khung thay đổi.');
add(7,'music','Dân ca, nhạc cụ và thể loại ca khúc',musicSources[7],['Hát','Thường thức âm nhạc','Nhạc cụ'],'Dân ca gắn với ngôn ngữ, sinh hoạt và văn hóa cộng đồng; không đồng nhất mọi vùng. Cồng chiêng, đàn t’rưng có âm sắc riêng. Đơn ca do một người; song ca hai người; tốp ca một nhóm. Khi phối hợp cần cùng nhịp và cân bằng âm lượng.',`
Đơn ca có mấy người hát chính?|1|2|Một dàn hợp xướng
Song ca có mấy người hát?|2|1|Bắt buộc 10
Ca khúc trữ tình thường chú ý biểu đạt gì?|Tình cảm và cảm xúc|Chỉ khẩu lệnh|Chỉ tiếng động máy
Dân ca được nhận diện qua yếu tố nào?|Làn điệu, lời và bối cảnh văn hóa|Chỉ số lượt xem|Chỉ tuổi người nghe
Cồng chiêng thuộc nhóm nhạc cụ phát âm bằng cách nào?|Gõ|Thổi hơi qua ống|Kéo dây bằng vĩ
Đàn t’rưng thường làm từ chất liệu nào?|Ống tre hoặc nứa|Chỉ tấm kính|Chỉ dây thép
Nhạc cụ gõ định âm và không định âm khác nhau chủ yếu ở đâu?|Khả năng tạo cao độ xác định|Giá bán|Màu sơn
Nhịp độ cho biết gì?|Tốc độ thực hiện âm nhạc|Tên nhạc sĩ|Số khán giả
Khi hòa tấu, tiếng đệm lấn giai điệu cần sửa gì?|Cân bằng âm lượng|Tăng tất cả âm lượng|Đổi tên bài
Tìm hiểu ca khúc cần kiểm chứng gì?|Tác giả, tên và hoàn cảnh từ nguồn đáng tin|Chỉ ảnh chia sẻ|Chỉ lời bình luận
`,'Nghe hai dân ca do giáo viên chọn, ghi khác biệt về nhịp điệu và âm sắc; tập hòa tấu ngắn với phân vai rõ.');
add(8,'music','Gam trưởng, giọng Đô trưởng và hợp xướng',musicSources[8],['1','2','3','4','5'],'Gam trưởng có bảy bậc với thứ tự cung 1–1–1/2–1–1–1–1/2; Đô trưởng không có dấu hóa ở hóa biểu. Hợp xướng gồm nhiều giọng hát phối hợp. Quan họ Bắc Ninh có lối hát đối đáp; guitar và ukulele là nhạc cụ dây gảy.',`
Gam Đô trưởng bắt đầu và kết thúc ở nốt nào?|Đô|La|Mi
Hóa biểu Đô trưởng có mấy dấu thăng hoặc giáng?|0|1|2
Trong gam Đô trưởng, Mi–Fa cách nhau bao nhiêu?|Nửa cung|Một cung|Hai cung
Trong gam Đô trưởng, Si–Đô cách nhau bao nhiêu?|Nửa cung|Một cung rưỡi|Hai cung
Hợp xướng là hình thức nào?|Nhiều giọng hát phối hợp theo bè|Chỉ một nhạc cụ độc tấu|Chỉ một người đọc thơ
Hát theo bè cần ưu tiên gì?|Giữ bè mình và nghe hòa hợp|Ai cũng hát to nhất|Bỏ nhịp chung
Quan họ gắn với địa phương nào?|Bắc Ninh và vùng Kinh Bắc|Chỉ Tây Nguyên|Chỉ Nam Bộ
Đặc điểm nổi bật của lối hát quan họ là gì?|Hát đối đáp|Chỉ đọc đều không giai điệu|Chỉ nhạc đàn
Guitar thường phát âm bằng cách nào?|Gảy hoặc bật dây|Thổi vào ống|Gõ phím đàn đá
Ukulele thuộc nhóm nhạc cụ nào?|Dây gảy|Kèn đồng|Nhạc cụ gõ không định âm
`,'Đọc gam Đô trưởng, chỉ hai vị trí nửa cung; nghe hợp xướng và phân biệt giai điệu chính với bè.');
add(8,'music','Nhịp 3/8, 6/8 và đảo phách',musicSources[8],['6','9','10','14'],'Nhịp 3/8 có ba đơn vị móc đơn. Nhịp 6/8 thường nhóm thành hai phách lớn, mỗi phách ba móc đơn. Đảo phách tạo điểm nhấn lệch phách mạnh theo mẫu tiết tấu, cần giữ nhịp nền.',`
Tử số 3 trong nhịp 3/8 cho biết gì?|Ba đơn vị móc đơn trong ô nhịp|Ba nốt đen bắt buộc|Ba người hát
Một ô nhịp 3/8 có thể chứa gì?|Một nốt đen chấm dôi|Một nốt tròn|Bốn nốt đen
Một ô nhịp 6/8 có bao nhiêu đơn vị móc đơn?|6|3|8
Nhịp 6/8 thường được nhóm thành mấy phách lớn?|2|6 phách đen|4
Mỗi phách lớn của 6/8 gồm mấy móc đơn?|3|2|4
Hai nốt đen chấm dôi có lấp đầy một ô 6/8 không?|Có|Không, thiếu một móc đơn|Không, thừa một nốt đen
Đảo phách làm thay đổi điều gì?|Vị trí nhấn của tiết tấu so với phách nền|Tên tác giả|Số dây đàn
Khi gõ đảo phách cần giữ gì?|Phách nền đều|Tùy ý tăng tốc|Bỏ đếm nhịp
Một ô 6/8 gồm ba nốt đen có đủ tổng trường độ không?|Có, dù cách nhóm khác phách lớn thông thường|Không, chỉ được hai nốt đen|Không, cần sáu nốt đen
Nhận xét nhịp điệu nên dựa vào gì?|Cách chia phách và mẫu dài ngắn nghe được|Chỉ tiêu đề|Chỉ màu bản nhạc
`,'Vỗ 3/8 và 6/8 bằng móc đơn; nhấn đầu mỗi nhóm rồi tập một mẫu đảo phách trên nhịp nền.');
add(8,'music','Gam thứ, nhạc cụ và nghe tác phẩm',musicSources[8],['7','8','11','12','13','15','16'],'La thứ tự nhiên không có dấu hóa ở hóa biểu, khác Đô trưởng về âm chủ và quan hệ bậc. Đàn nguyệt có hộp đàn tròn; đàn tính gắn với văn hóa nhiều cộng đồng miền núi phía Bắc. Chopin nổi bật với sáng tác cho piano.',`
Âm chủ của La thứ là nốt nào?|La|Đô|Sol
La thứ tự nhiên có hóa biểu thế nào?|Không có dấu hóa|Một dấu thăng|Hai dấu giáng
Gam La thứ tự nhiên theo thứ tự nào?|La Si Đô Rê Mi Fa Sol La|La Đô Rê Mi Sol La Si Đô|Đô Rê Mi Fa Sol La Si Đô
La thứ và Đô trưởng cùng hóa biểu có nhất thiết cùng âm chủ không?|Không|Có|Không có âm chủ
Đàn nguyệt được gọi theo hình dáng nào?|Hộp đàn tròn như mặt trăng|Ống dài như sáo|Mặt vuông như bàn
Đàn tính thường được xếp vào nhóm nào?|Dây gảy|Kèn đồng|Gõ kim loại
Chopin nổi bật với nhạc cụ nào?|Piano|Trống cơm|Kèn cor
Guitar và ukulele có điểm chung gì?|Phát âm chủ yếu bằng gảy dây|Đều là kèn gỗ|Đều không có cao độ
Khi nghe nhạc nước ngoài, có thể nhận xét gì dù chưa hiểu lời?|Âm sắc, nhịp độ và sắc thái|Chắc chắn mọi nội dung lời|Quốc tịch mọi nhạc công
Sau khi tập recorder, nên làm gì?|Vệ sinh theo hướng dẫn và cất đúng nơi|Dùng chung miệng thổi ngay|Ngâm mọi bộ phận trong hóa chất lạ
`,'Đọc gam La thứ, so sánh âm kết với Đô trưởng; nghe một đoạn piano được phép và mô tả âm sắc.');
add(9,'music','Quãng và dịch giọng',musicSources[9],['1','2','5','6'],'Quãng là khoảng cao độ giữa hai âm; tên số quãng đếm cả hai đầu. Dịch giọng chuyển mọi âm cùng khoảng để giữ quan hệ giai điệu, thường nhằm phù hợp tầm giọng hoặc nhạc cụ.',`
Đô đến Mi cùng chiều đi lên là quãng mấy theo số bậc?|3|2|4
Rê đến Sol đi lên là quãng mấy?|4|3|5
Đô đến Đô kế tiếp đi lên là quãng mấy?|8|7|9
Đô và Sol tạo quãng mấy theo tên số?|5|4|6
Đếm tên số quãng có tính hai âm đầu cuối không?|Có|Không|Chỉ tính âm đầu
Dịch giọng nhằm giữ điều gì?|Quan hệ giai điệu khi chuyển độ cao chung|Cao độ tuyệt đối mọi nốt|Chỉ lời ca
Một giai điệu quá cao với giọng hát nên làm gì?|Chọn giọng phù hợp dưới hướng dẫn|Gào để chạm nốt|Bỏ mọi nốt cao
Dịch lên một cung, Đô chuyển thành nốt nào?|Rê|Mi|Fa
Dịch lên một cung, Rê chuyển thành nốt nào?|Mi|Fa|Sol
Dịch giọng đúng có đổi thứ tự dài ngắn của giai điệu không?|Không|Luôn có|Chỉ đổi mọi nốt đen thành trắng
`,'Gọi tên năm quãng trên khuông nhạc; chuyển một mẫu ba nốt lên một cung và so sánh quan hệ cao độ.');
add(9,'music','Hợp âm, Đô trưởng và La thứ',musicSources[9],['9','10','13','14'],'Hợp âm gồm từ ba âm trở lên vang đồng thời. Hợp âm ba cấu tạo theo chồng quãng ba. Đô–Mi–Sol là hợp âm Đô trưởng; La–Đô–Mi là La thứ. Đệm hợp âm cần phù hợp giai điệu và nhịp.',`
Hợp âm thường có từ mấy âm trở lên vang đồng thời?|3|1|2 tiếng nói bất kì
Hợp âm ba Đô trưởng gồm những âm nào?|Đô Mi Sol|Đô Rê Fa|La Đô Mi
Hợp âm ba La thứ gồm những âm nào?|La Đô Mi|La Si Rê|Đô Mi Sol
Trong hợp âm Đô–Mi–Sol, âm gốc là gì?|Đô|Mi|Sol
Hợp âm ba được xây theo cách chồng quãng nào?|Quãng ba|Quãng hai liên tiếp|Mọi âm cách nhau một phách
Đô trưởng và La thứ tự nhiên cùng hóa biểu gì?|Không có dấu hóa|Ba dấu giáng|Hai dấu thăng
Hợp âm Sol–Si–Rê có âm gốc nào?|Sol|Si|Rê
Nhạc đệm hợp âm có vai trò gì?|Hỗ trợ hòa âm và nhịp cho giai điệu|Thay mọi giai điệu|Bắt buộc lấn giọng hát
Đệm quá lớn làm mất lời ca cần điều chỉnh gì?|Giảm âm lượng đệm|Tăng âm đệm tiếp|Đổi tên bài
Muốn chọn hợp âm phù hợp cần nghe quan hệ nào?|Âm của giai điệu và hòa âm|Chỉ tốc độ mạng|Chỉ số nốt trên trang
`,'Đọc các âm Đô–Mi–Sol và La–Đô–Mi; thử đệm trên nhạc cụ phù hợp dưới hướng dẫn giáo viên.');
add(9,'music','Nhạc cụ, di sản và hình thức trình diễn',musicSources[9],['3','4','7','8','11','12','15','16'],'Oboe là nhạc cụ hơi dăm kép; cor thuộc kèn đồng. Đàn đá phát âm từ thanh đá; đàn đáy là đàn dây gảy gắn với ca trù. Nhã nhạc cung đình Huế là di sản biểu diễn cần tìm hiểu bối cảnh và hình thức.',`
Kèn oboe phát âm theo cơ chế nào?|Hơi qua dăm kép|Gõ thanh đá|Gảy dây
Kèn cor thường thuộc bộ nào?|Kèn đồng|Dây kéo|Gõ gỗ
Đàn đá phát âm bằng cách nào?|Gõ lên thanh đá có cao độ|Thổi qua ống|Kéo vĩ trên dây
Đàn đáy gắn với loại hình nào?|Ca trù|Chỉ nhạc điện tử|Chỉ quan họ
Nhã nhạc cung đình gắn nổi bật với địa danh nào?|Huế|Sa Pa|Cà Mau
Nhạc đàn khác thanh nhạc ở điểm nào?|Thể hiện bằng nhạc cụ thay giọng hát có lời|Luôn không có giai điệu|Luôn không có nhịp
Độc tấu là hình thức nào?|Một nhạc cụ giữ vai trò trình diễn chính|Hai người hát|Dàn hợp xướng
Hòa tấu yêu cầu các nhạc cụ làm gì?|Phối hợp nhịp, giai điệu và âm lượng|Ai cũng chơi nhanh nhất|Không nghe nhau
Giới thiệu di sản âm nhạc cần tránh gì?|Đánh đồng mọi truyền thống và bịa nguồn|Nêu bối cảnh|Ghi tên địa phương
Tổng kết tiết mục nhóm cần dựa vào gì?|Độ đúng, hòa hợp, sắc thái và quá trình tập|Chỉ số người xem|Chỉ trang phục
`,'Lập bảng phân biệt bốn nhạc cụ qua nguồn phát âm; chuẩn bị tiết mục nhóm và tự đánh giá bằng bản ghi được phép.');
const peSource='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-giao-duc-the-chat.4491556981';
add(6,'pe','Dinh dưỡng, chạy ngắn và chạy trung bình',peSource,['Kiến thức chung','Chạy 60m','Chạy cự li trung bình'],'Khởi động chuẩn bị cơ thể và kiểm tra khu vực tập. Chạy ngắn có xuất phát, chạy lao, giữa quãng, về đích; chạy trung bình cần phân phối sức và nhịp thở. Dinh dưỡng cân đối, nước và hồi phục hỗ trợ luyện tập; dừng và báo giáo viên khi đau hoặc chóng mặt.',`
Trước buổi chạy cần làm gì?|Khởi động và kiểm tra mặt sân|Chạy tối đa ngay|Ăn thật no rồi chạy
Chạy ngắn thường gồm các giai đoạn nào?|Xuất phát, chạy lao, giữa quãng, về đích|Chỉ chạy giữa quãng|Chỉ đứng và nhảy
Chạy lao sau xuất phát nhằm gì?|Tăng tốc dần để vào chạy giữa quãng|Dừng lại quan sát|Giảm tốc ngay
Khi về đích chạy ngắn nên làm gì?|Giữ nỗ lực qua vạch rồi giảm tốc an toàn|Dừng đột ngột trên vạch|Quay đầu nhìn bạn
Chạy trung bình cần phân phối sức thế nào?|Phù hợp quãng đường và năng lực|Dốc toàn lực từ bước đầu|Không quan tâm nhịp thở
Khởi động khớp cổ chân giúp gì?|Chuẩn bị khớp cho vận động|Bảo đảm không bao giờ chấn thương|Thay hoàn toàn tập chạy
Khi chóng mặt trong chạy, cần làm gì?|Dừng an toàn và báo giáo viên|Cố chạy để chứng tỏ|Giấu triệu chứng
Ăn uống hỗ trợ tập luyện nên thế nào?|Cân đối các nhóm thực phẩm|Chỉ dùng một loại thức ăn|Bỏ bữa thường xuyên
Sau chạy, đi chậm thả lỏng có tác dụng gì?|Giúp cơ thể chuyển dần về trạng thái nghỉ|Tăng tốc thêm|Thay giấc ngủ
Ghi nhật kí chạy nên gồm gì?|Quãng đường, thời gian và cảm nhận|Chỉ tên bạn thắng|Địa chỉ người xem
`,'Tập xuất phát và chạy đoạn ngắn dưới quan sát; ghi thời gian, nhịp thở và mức mệt để giáo viên điều chỉnh.');
add(6,'pe','Ném bóng và thể dục liên hoàn',peSource,['Ném bóng','Bài thể dục'],'Ném bóng phối hợp chạy đà, ra sức cuối và giữ thăng bằng; khu vực phía trước phải trống. Thể dục liên hoàn phối hợp nhịp, biên độ, hướng và trình tự; tăng độ khó theo hướng dẫn trực tiếp.',`
Trước khi ném cần kiểm tra gì?|Không có người trong hướng ném|Chỉ màu bóng|Chỉ số người xem
Ra sức cuối cùng nhằm gì?|Truyền lực phối hợp vào bóng|Chỉ thả bóng tại chỗ|Dừng mọi chuyển động
Sau ném cần giữ điều gì?|Thăng bằng và không vượt khu vực quy định|Chạy theo bóng ngay|Quay về giữa hướng ném
Thu hồi bóng khi nào?|Khi có hiệu lệnh và khu vực an toàn|Ngay khi một bạn còn ném|Bất cứ lúc nào
Chạy đà có vai trò gì trong ném?|Tạo đà và chuẩn bị tư thế ra sức|Chỉ làm động tác đẹp|Thay hoàn toàn tay ném
Bài thể dục liên hoàn cần nhớ gì?|Thứ tự nhịp và hướng động tác|Chỉ nhịp cuối|Chỉ tên bài
Tập nhóm thể dục cần giữ gì?|Khoảng cách để không va chạm|Đứng sát chạm tay|Tự đổi nhịp mỗi người
Biên độ động tác nên thế nào?|Đúng hướng dẫn và phù hợp khả năng|Ép vượt ngưỡng đau|Càng lớn bất chấp kĩ thuật
Động tác khó chưa làm được nên làm gì?|Tập phần đơn giản với giáo viên hỗ trợ|Tự thử nơi không có người|Nhờ bạn đẩy mạnh
Đánh giá thể dục cần quan sát gì?|Trình tự, phối hợp, tư thế và an toàn|Chỉ quần áo|Chỉ tiếng hô to
`,'Tập mô phỏng ném không bóng và chuỗi thể dục do giáo viên chọn; chỉ thực hiện ném thật khi có kiểm soát khu vực.');
add(6,'pe','Thể thao tự chọn: cầu lông, bóng đá, bóng rổ',peSource,['Cầu lông','Bóng đá','Bóng rổ'],'Cầu lông phối hợp di chuyển và đánh thấp tay. Bóng đá dùng lòng bàn chân cho chuyền, dừng và dẫn bóng gần. Bóng rổ cần kiểm soát bóng bằng tay, chuyền bắt và ném theo kĩ thuật. Chọn môn theo điều kiện nhà trường; câu hỏi không thay đánh giá thực hành.',`
Đánh cầu thấp tay bên phải cần phối hợp gì?|Di chuyển đến cầu và mặt vợt phù hợp|Đứng im mọi vị trí|Ném vợt về phía cầu
Phát cầu trái tay cần chú ý gì?|Tư thế, điểm tiếp xúc và hướng cầu|Chỉ thổi mạnh|Dùng chân đá
Đá bóng bằng lòng bàn chân thường thuận lợi cho gì?|Chuyền chính xác cự li gần|Bắt bóng bằng tay|Đánh cầu
Dừng bóng bằng lòng bàn chân cần làm gì?|Đón và giảm lực bóng phù hợp|Khóa cứng chân bất chấp tốc độ|Nhảy lên bóng
Dẫn bóng đá cần giữ bóng thế nào?|Trong tầm kiểm soát và quan sát phía trước|Đá thật xa mọi lần|Chỉ nhìn xuống chân
Dẫn bóng rổ đúng cơ bản là gì?|Đập bóng bằng một tay có kiểm soát|Ôm bóng chạy liên tục|Đá bóng bằng chân
Chuyền bóng hai tay trước ngực cần hướng vào đâu?|Vị trí bạn có thể bắt an toàn|Mặt người không sẵn sàng|Ra phía sau không quan sát
Bắt bóng cần phối hợp gì?|Đón bóng và giảm lực bằng tay|Giữ tay cứng hoàn toàn|Nhắm mắt
Ném rổ một tay trên vai cần chú ý gì?|Phối hợp chân, tay và hướng bóng|Chỉ dùng sức cổ|Ném khi người khác sát mặt
Sau va chạm gây đau cần làm gì?|Dừng và báo giáo viên để được hỗ trợ|Tiếp tục bất chấp đau|Giấu để được thi đấu
`,'Chọn một môn tự chọn cùng giáo viên; tập hai kĩ thuật và một trò chơi nhỏ, nhận xét kiểm soát bóng/cầu, phối hợp và an toàn.');
const peSources={7:'https://olm.vn/bg/giao-duc-the-chat-7/',8:'https://olm.vn/bg/giao-duc-the-chat-8/',9:'https://beta.olm.vn/bg/giao-duc-the-chat-9/'};
add(7,'pe','Môi trường tự nhiên và phối hợp chạy 60m',peSources[7],['Kiến thức chung','Chạy 60m'],'Điều kiện nhiệt độ, nắng, mưa, mặt sân ảnh hưởng buổi tập. Chạy 60m phối hợp xuất phát cao, chạy lao, giữa quãng và về đích; tăng tốc êm, giữ hướng, không dừng đột ngột. Chạy trung bình phân phối sức và phối hợp nhịp thở.',`
Trời nắng nóng bất thường nên điều chỉnh gì?|Thời điểm, mức tập và nước theo hướng dẫn|Tập tối đa để quen|Bỏ mọi nghỉ
Mặt sân trơn ảnh hưởng gì?|Nguy cơ trượt và mất kiểm soát|Luôn giúp chạy nhanh|Không ảnh hưởng
Chuyển từ chạy lao sang giữa quãng cần thế nào?|Nâng thân và ổn định bước dần|Dừng rồi chạy lại|Đứng thẳng đột ngột
Xuất phát cao cần phản ứng theo gì?|Hiệu lệnh hợp lệ|Tiếng bạn trêu|Tự chạy trước hiệu lệnh
Chạy 60m về đích cần giữ gì?|Hướng chạy và nỗ lực qua vạch|Quay ngang chắn bạn|Nhảy dừng trên vạch
Sau vạch đích cần làm gì?|Giảm tốc dần trong vùng trống|Ngồi xuống tức thì|Quay ngược ngay
Chạy trung bình khác chạy ngắn ở yêu cầu nào?|Phân phối sức cho quãng đường dài hơn|Luôn chạy tối đa từ đầu|Không cần kĩ thuật
Khi thở gấp bất thường và đau, cần làm gì?|Dừng an toàn, báo giáo viên|Cố theo bạn|Giấu để khỏi nghỉ
Tập dưới nắng cần tránh cách nào?|Cố phơi nắng kéo dài bất chấp triệu chứng|Chọn thời điểm phù hợp|Có nghỉ và nước theo hướng dẫn
Theo dõi tiến bộ chạy cần ghi gì?|Cùng quãng đường, thời gian và điều kiện tập|Chỉ thứ hạng|Chỉ người thắng
`,'Tập phối hợp hai giai đoạn chạy theo quan sát trực tiếp; so sánh thời gian cùng quãng và ghi điều kiện sân, mức mệt.');
add(7,'pe','Nhảy xa kiểu ngồi và thể dục liên hoàn',peSources[7],['Nhảy xa kiểu ngồi','Bài thể dục'],'Nhảy xa kiểu ngồi gồm chạy đà, giậm nhảy, bay trên không, tiếp đất. Chạy đà ổn định tạo điều kiện giậm đúng; tiếp đất trong hố cát đã kiểm tra. Thể dục liên hoàn cần đúng trình tự và phối hợp, không tự thử động tác vượt khả năng.',`
Nhảy xa kiểu ngồi gồm những giai đoạn nào?|Chạy đà, giậm nhảy, bay, tiếp đất|Chỉ chạy và đứng|Chỉ bật tại chỗ
Chạy đà cần đặc điểm gì?|Ổn định nhịp bước để giậm phù hợp|Mỗi lần đổi số bước ngẫu nhiên|Chậm dần đến dừng
Giậm nhảy nhằm chuyển động lượng theo hướng nào?|Tạo lực đưa cơ thể lên và về trước|Chỉ lùi lại|Chỉ xoay người
Bước bộ sau giậm giúp gì?|Chuẩn bị tư thế bay và phối hợp|Thay chạy đà|Dừng giữa không trung
Trước khi nhảy cần kiểm tra gì?|Hố cát, ván giậm và khu vực tiếp đất|Chỉ số người xem|Chỉ màu áo
Tiếp đất cần thực hiện thế nào?|Theo kĩ thuật giáo viên hướng dẫn trên nơi phù hợp|Chống tay cứng tùy ý|Nhảy trên bê tông
Nếu chân đau sau giậm cần làm gì?|Dừng và báo giáo viên|Nhảy thêm để hết đau|Giấu dấu hiệu
Tập chuỗi thể dục 30 nhịp nên chia thế nào?|Tập từng đoạn rồi ghép đúng thứ tự|Chỉ tập nhịp cuối|Tự xóa nhịp khó
Tập nhóm thể dục cần chú ý gì?|Khoảng cách, nhịp chung và biên độ|Đứng sát nhau|Mạnh ai nấy làm
Câu hỏi trên web có xác nhận được kĩ thuật nhảy xa không?|Không, cần quan sát thực hành|Có hoàn toàn|Chỉ cần trả lời nhanh
`,'Mô phỏng các giai đoạn nhảy và luyện đoạn thể dục theo giáo viên; chỉ nhảy thật khi nơi tiếp đất và giám sát bảo đảm.');
add(7,'pe','Thể thao tự chọn và phối hợp kĩ thuật',peSources[7],['Cầu lông','Bóng đá','Bóng rổ'],'Cầu lông luyện phát thuận tay và đánh cao tay khi di chuyển. Bóng đá phối hợp mu trong, dừng bóng lăn và dẫn bóng. Bóng rổ luyện dẫn, chuyền bật đất và hai bước ném rổ; kĩ thuật nâng dần dưới hướng dẫn.',`
Đánh cầu cao tay cần di chuyển để làm gì?|Đón cầu ở vị trí thuận lợi|Đứng nguyên mọi trường hợp|Tránh nhìn cầu
Phát cầu thuận tay cần phối hợp gì?|Tay cầm cầu, vợt và hướng phát|Chỉ cổ tay mạnh nhất|Ném cầu bằng tay
Di chuyển ngang đánh cầu cần chú ý gì?|Bước chân, thăng bằng và hồi vị|Chạy chéo chắn bạn|Đập vợt xuống sân
Đá bóng bằng mu trong dùng phần nào tiếp xúc?|Phần mu trong bàn chân|Gót tay|Đầu gối bắt buộc
Dừng bóng lăn cần giảm điều gì?|Tốc độ bóng bằng động tác đón phù hợp|Số người trên sân|Kích thước bóng
Dẫn bóng bằng mu trong cần giữ gì?|Bóng trong tầm kiểm soát|Bóng càng xa càng tốt|Mắt chỉ nhìn giày
Chuyền bật đất cần bóng đi thế nào?|Chạm sân rồi đến vị trí bạn bắt|Bay thẳng vào mặt|Lăn ra ngoài sân
Hai bước ném rổ yêu cầu gì?|Phối hợp bước chân, bóng và tay ném|Ôm bóng chạy nhiều bước tùy ý|Đứng yên mọi lần
Khi đồng đội chưa sẵn sàng bắt cần làm gì?|Quan sát và báo hiệu trước chuyền|Chuyền mạnh bất ngờ|Ném qua đầu tùy ý
Tiêu chí trò chơi nhỏ nên gồm gì?|Đúng kĩ thuật, hợp tác, luật và an toàn|Chỉ thắng|Chỉ chạy nhiều nhất
`,'Chọn môn đang học ở trường, tập chuỗi hai kĩ thuật; bạn quan sát ghi một điểm đúng và một điểm cần sửa.');
add(8,'pe','Dinh dưỡng, xuất phát thấp và chạy 100m',peSources[8],['Kiến thức chung','Chạy100m','Chạy trung bình'],'Dinh dưỡng cần phù hợp mức vận động, không dùng chế độ cực đoan. Chạy 100m luyện xuất phát thấp, chạy lao và giữa quãng; tư thế được điều chỉnh dần. Chạy trung bình tiếp tục rèn nhịp và phân phối sức.',`
Lựa chọn dinh dưỡng khi tập cần dựa vào gì?|Nhu cầu, mức vận động và hướng dẫn phù hợp|Bỏ hoàn toàn một nhóm thực phẩm tùy ý|Theo quảng cáo giảm cân
Trước chạy 100m cần chuẩn bị gì?|Khởi động và kiểm tra đường chạy|Tăng tốc ngay không chuẩn bị|Không cần giày phù hợp
Xuất phát thấp có mục đích gì?|Tạo tư thế thuận lợi tăng tốc|Nghỉ trước chạy|Giữ thân thẳng đứng từ đầu
Sau xuất phát thấp, thân được nâng thế nào?|Dần theo quá trình tăng tốc|Dựng thẳng ngay đột ngột|Luôn cúi sát đất
Chuyển chạy lao sang giữa quãng cần gì?|Phối hợp nhịp bước và tư thế|Ngừng tay|Bước thật dài bất chấp thăng bằng
Về đích cần tránh hành vi nào?|Dừng đột ngột chắn đường|Giữ hướng chạy|Giảm tốc sau vạch
Bữa ăn trước tập sát giờ quá no có thể gây gì?|Khó chịu khi vận động|Luôn tăng thành tích|Thay khởi động
Ghi mức mệt sau chạy giúp gì?|Điều chỉnh cường độ và hồi phục|So giá trị con người|Bỏ qua phản hồi cơ thể
Chạy trung bình cần giữ quan hệ nào?|Tốc độ phù hợp với sức và quãng đường|Tối đa từ đầu đến cuối mọi người|Tốc độ tùy bạn nhanh nhất
Dấu hiệu đau ngực hoặc khó thở bất thường cần gì?|Dừng và báo người phụ trách ngay|Tập thêm|Chỉ uống đồ ngọt rồi tiếp tục
`,'Tập xuất phát thấp và chạy ngắn có quan sát, ghi thời gian và mức mệt; không tự áp dụng chế độ ăn hạn chế.');
add(8,'pe','Nhảy cao bước qua và thể dục nhịp điệu',peSources[8],['Nhảy cao bước qua','Thể dục nhịp điệu'],'Nhảy cao bước qua phối hợp chạy đà, giậm nhảy, đá lăng, qua xà và tiếp đất. Nơi tiếp đất và thiết bị phải được kiểm tra. Thể dục nhịp điệu ghép động tác theo nhạc, đúng hướng, biên độ và khoảng cách.',`
Nhảy cao bước qua dùng chân giậm như thế nào?|Giậm một chân theo kĩ thuật được hướng dẫn|Luôn giậm cả hai chân|Chỉ dùng tay
Chân lăng có vai trò gì?|Phối hợp đưa cơ thể lên và qua xà|Giữ bất động|Thay mọi lực giậm
Chạy đà cần chuẩn bị cho gì?|Vị trí và tư thế giậm nhảy|Chỉ chạy nhanh nhất|Dừng trước vạch
Trước khi qua xà cần kiểm tra gì?|Xà, đệm hoặc cát và vùng tiếp đất|Chỉ màu cột|Chỉ số người cổ vũ
Độ cao tập nên thế nào?|Vừa sức, tăng dần theo giáo viên|Cao nhất để chứng tỏ|Theo bạn giỏi nhất
Không có nơi tiếp đất phù hợp nên làm gì?|Chỉ tập bổ trợ an toàn theo hướng dẫn|Nhảy trên nền cứng|Tự kê đồ tạm
Thể dục nhịp điệu gắn động tác với gì?|Nhịp nhạc và chuỗi vận động|Chỉ lời nói ngẫu nhiên|Chỉ tốc độ mạng
Động tác bật tách chụm cần chú ý gì?|Tiếp đất và kiểm soát gối chân|Khóa cứng gối mọi lần|Bật cao bất chấp đau
Di chuyển chéo trong nhóm cần giữ gì?|Khoảng cách và hướng thống nhất|Cắt đường bạn tùy ý|Nhắm mắt
Đánh giá chuỗi nhịp điệu cần quan sát gì?|Nhịp, phối hợp, tư thế và biểu cảm|Chỉ trang phục|Chỉ loa to
`,'Tập đá lăng và giậm mô phỏng dưới hướng dẫn; ghép đoạn nhịp điệu ngắn, nhận xét nhịp và khoảng cách.');
add(8,'pe','Thể thao tự chọn nâng cao',peSources[8],['Cầu lông','Bóng đá','Bóng rổ'],'Cầu lông phối hợp lùi, ngang và đập cầu thuận tay. Bóng đá luyện mu ngoài, dừng bóng bổng, dẫn bằng mu giữa. Bóng rổ phối hợp dẫn, chuyền trên đầu và hai bước ném dưới thấp; hạn chế va chạm và tăng độ khó có kiểm soát.',`
Lùi đánh cầu cao tay cần giữ gì?|Thăng bằng và vị trí tiếp xúc phù hợp|Quay lưng hoàn toàn không nhìn cầu|Chạy bất chấp bạn phía sau
Đập cầu thuận tay thường nhằm gì?|Đưa cầu nhanh theo hướng xuống sân đối phương|Chỉ nâng cầu thẳng đứng|Ném vợt
Sau khi di chuyển ngang đập cầu cần gì?|Hồi vị và sẵn sàng tình huống sau|Đứng ngoài sân luôn|Quay đi không nhìn cầu
Mu ngoài bàn chân nằm ở phía nào?|Phía ngoài phần mu bàn chân|Lòng bàn tay|Gót tay
Dừng bóng bổng bằng đùi cần làm gì?|Đón và giảm lực để bóng vào kiểm soát|Đẩy bóng mạnh ra xa|Dùng tay ôm bóng mọi vị trí
Dẫn bằng mu giữa cần tránh gì?|Đẩy bóng quá xa mất kiểm soát|Quan sát phía trước|Chạm bóng vừa sức
Chuyền bóng hai tay trên đầu cần chú ý gì?|Hướng chuyền và đồng đội sẵn sàng|Ném bất ngờ vào mặt|Luôn nhắm mắt
Hai bước ném rổ dưới thấp cần phối hợp gì?|Bước chân, đưa bóng và tay ném|Chỉ tay không bước|Chạy nhiều bước tùy ý
Đánh đầu là kĩ thuật nên học thế nào?|Trực tiếp theo giáo viên và điều kiện an toàn|Tự luyện va đầu mạnh|Không cần bóng phù hợp
Khi chơi tự chọn, mục tiêu nào hợp lí?|Tiến bộ kĩ thuật, hợp tác và tuân thủ luật|Thắng bằng mọi cách|Giấu chấn thương
`,'Chọn một chuỗi kĩ thuật của môn đang học, thử ở tốc độ chậm rồi nhận phản hồi trực tiếp trước tăng tốc.');
add(9,'pe','Yếu tố tự nhiên, dinh dưỡng và củng cố chạy',peSources[9],['Kiến thức chung','Chạy100m','Chạy trung bình'],'Kế hoạch rèn luyện cân nhắc môi trường, dinh dưỡng, nước và hồi phục. Chạy 100m củng cố xuất phát thấp, chạy lao, giữa quãng và về đích; chạy trung bình cần kiểm soát sức và tự đánh giá qua dữ liệu cùng điều kiện.',`
Lập kế hoạch tập ngoài trời cần xét gì?|Thời tiết, sân bãi, sức khỏe và giám sát|Chỉ lịch rảnh|Chỉ thành tích bạn
Nắng nóng kèm mệt bất thường cần làm gì?|Giảm hoặc dừng tập theo người phụ trách|Tập nặng hơn|Bỏ nghỉ
Dinh dưỡng hỗ trợ sức khỏe cần thế nào?|Cân đối và phù hợp nhu cầu|Nhịn ăn kéo dài|Chỉ thực phẩm quảng cáo
Xuất phát thấp cần phối hợp gì?|Chân, tay, thân và phản ứng hiệu lệnh|Chỉ cúi đầu|Chỉ nhảy lên
Chạy giữa quãng cần giữ gì?|Nhịp bước và tư thế hiệu quả|Co cứng toàn thân|Chỉ bước dài nhất
Giai đoạn về đích cần tránh gì?|Giảm tốc trước vạch|Duy trì nỗ lực|Giữ hướng chạy
So sánh hai lần chạy cần điều kiện nào?|Cùng quãng và ghi khác biệt sân, sức khỏe|Chỉ cùng tên người chạy|Không cần thời gian
Chạy trung bình tốc độ quá nhanh từ đầu dễ gây gì?|Mệt sớm, khó duy trì quãng sau|Luôn tiết kiệm sức|Không ảnh hưởng
Sau tập cần ghi điều gì?|Kết quả, cảm nhận và điều chỉnh|Chỉ ảnh đẹp|Chỉ tên người thắng
Tự đánh giá luyện tập phải kết hợp gì?|Dữ liệu và phản hồi cơ thể, giáo viên|Chỉ thứ hạng|Chỉ cảm giác hơn bạn
`,'Lập kế hoạch một tuần vừa sức, ghi buổi tập và hồi phục; thực hành chạy theo nhiệm vụ giáo viên giao.');
add(9,'pe','Nhảy cao nằm nghiêng và thể dục nhịp điệu',peSources[9],['Nhảy cao nằm nghiêng','Thể dục nhịp điệu'],'Nhảy cao nằm nghiêng phối hợp chạy đà, giậm, tư thế trên không và tiếp đất; cần thiết bị, nơi tiếp đất và giám sát trực tiếp. Thể dục nhịp điệu củng cố chuỗi chuyển động, nhạc và biểu cảm; không dùng trả lời lí thuyết để xác nhận đạt kĩ thuật.',`
Giậm nhảy trong nhảy cao nhằm gì?|Tạo lực nâng cơ thể theo kĩ thuật|Chỉ tăng tốc ngang|Dừng mọi vận động
Phối hợp chạy đà và giậm giúp gì?|Đến đúng vị trí với tư thế thuận lợi|Không cần kiểm tra sân|Thay giai đoạn trên không
Kĩ thuật trên không kiểu nằm nghiêng cần học bằng cách nào?|Từng phần dưới hướng dẫn trực tiếp|Tự mô phỏng ở độ cao lớn|Nhảy trên nền cứng
Trước nhảy cần kiểm tra gì?|Đệm hoặc cát, xà và khu vực trống|Chỉ bảng điểm|Chỉ tên người nhảy
Độ cao xà được chọn thế nào?|Theo khả năng và hướng dẫn giáo viên|Cao nhất trường|Theo người giỏi nhất
Không có giáo viên và nơi tiếp đất an toàn, nên làm gì?|Không tự thực hiện nhảy qua xà|Tự kê ghế thay đệm|Nhờ bạn đỡ bằng tay
Thể dục nhịp điệu kết hợp gì?|Nhạc, chuỗi động tác và biểu cảm|Chỉ chạy nhanh|Chỉ trang phục
Ghép hai phần bài nhịp điệu cần chú ý gì?|Chuyển động liên tục và đúng nhịp|Dừng lâu mọi lần|Tự bỏ đoạn khó
Một nhóm lệch đội hình nên sửa gì?|Vị trí, khoảng cách và tín hiệu chuyển|Tăng loa|Đổi áo
Bằng chứng đánh giá kĩ thuật vận động phù hợp là gì?|Quan sát thực hành và phản hồi có tiêu chí|Chỉ điểm trắc nghiệm|Chỉ số ảnh
`,'Luyện phần bổ trợ giáo viên cho phép; biểu diễn chuỗi nhịp điệu theo nhóm và đánh giá nhịp, chuyển tiếp, an toàn.');
add(9,'pe','Thể thao tự chọn: chiến thuật và phối hợp',peSources[9],['Cầu lông','Bóng đá','Bóng rổ'],'Cầu lông có bật nhảy đánh cao tay, đập cầu và bỏ nhỏ. Bóng đá luyện mu giữa, ném biên, dừng bổng, dẫn mu ngoài. Bóng rổ có đột phá thuận, chéo và chuyền một tay trên vai; luyện phản ứng có kiểm soát, tôn trọng luật.',`
Bỏ nhỏ trong cầu lông thường nhằm gì?|Đưa cầu rơi gần lưới phía đối phương|Đánh cầu ra ngoài thật xa|Ném vợt qua lưới
Bật nhảy đập cầu cần chú ý gì khi xuống?|Tiếp đất cân bằng trong khu vực an toàn|Khóa cứng gối|Quay lưng không nhìn sân
Chọn đập mạnh hay bỏ nhỏ phụ thuộc gì?|Vị trí cầu, đối phương và khả năng kiểm soát|Chỉ muốn gây bất ngờ|Luôn đập mọi quả
Đá bóng bằng mu giữa thường cần phối hợp gì?|Chân trụ, vung chân và điểm tiếp xúc|Chỉ cổ chân thả lỏng hoàn toàn|Chỉ tay ném
Ném biên bóng đá cần tuân thủ gì?|Kĩ thuật và luật của tình huống ném biên|Ném tùy vị trí bằng một chân nhấc|Đá thay ném mọi lần
Dừng bóng bổng bằng mu giữa cần làm gì?|Đón và giảm lực phù hợp|Đá xa ngay bất chấp tình huống|Dùng tay ôm
Dẫn bóng bằng mu ngoài giúp gì?|Kiểm soát và đổi hướng theo tình huống|Luôn sút thẳng|Thay mọi quan sát
Đột phá bước thuận và bước chéo trong bóng rổ khác chủ yếu ở gì?|Cách phối hợp bước chân vượt người phòng thủ|Số quả bóng|Chiều cao rổ
Chuyền một tay trên vai cần quan sát gì?|Đồng đội, khoảng trống và hướng chuyền|Chỉ tay mình|Chỉ bảng điểm
Chiến thuật nhóm có hiệu quả cần gì?|Phối hợp, giao tiếp và tuân thủ luật|Ai cũng giữ bóng|Chỉ một bạn quyết mọi lúc
`,'Chọn môn phù hợp điều kiện trường; thực hành tình huống nhỏ, nêu lí do chọn kĩ thuật và nhận phản hồi về phối hợp.');
add(6,'music','Kí hiệu Latin, cung, dấu hóa và âm sắc nhạc cụ','https://olm.vn/bg/am-nhac-6/',['Chủ đề2','Chủ đề5','Chủ đề6','Chủ đề7'],'Trong hệ Latin, C–D–E–F–G–A–B tương ứng Đô–Rê–Mi–Fa–Sol–La–Si. Mi–Fa và Si–Đô cách nửa cung; dấu thăng nâng nửa cung, giáng hạ nửa cung, bình hủy tác dụng dấu hóa theo phạm vi. Piano có phím, khèn và sáo trúc phát âm nhờ hơi.',`
Chữ C tương ứng nốt nào?|Đô|La|Mi
Chữ A tương ứng nốt nào?|La|Đô|Sol
Chữ G tương ứng nốt nào?|Sol|Si|Fa
Mi đến Fa tự nhiên cách bao nhiêu?|Nửa cung|Một cung|Hai cung
Đô đến Rê tự nhiên cách bao nhiêu?|Một cung|Nửa cung|Hai cung
Dấu thăng làm cao độ thay đổi thế nào?|Nâng lên nửa cung|Hạ xuống nửa cung|Tăng trường độ gấp đôi
Dấu giáng làm cao độ thay đổi thế nào?|Hạ xuống nửa cung|Nâng lên một cung|Giữ nguyên mọi âm
Dấu bình dùng để làm gì?|Hủy tác dụng dấu hóa theo phạm vi|Tăng âm lượng|Lặp toàn bộ bài
Piano tạo âm khi phím điều khiển bộ phận nào?|Búa gõ vào dây|Luồng hơi vào ống tre|Vĩ kéo trên dây
Khèn và sáo trúc có điểm chung nào?|Phát âm nhờ hơi thổi|Đều là đàn phím|Đều gõ bằng dùi
`,'Ghi tên Latin của bảy nốt, tìm hai nửa cung trên phím đàn mô hình; nghe và phân biệt piano với sáo.');
add(6,'music','Nhạc sĩ, hát bè và thông điệp tám chủ đề','https://olm.vn/bg/am-nhac-6/',['Chủ đề1','Chủ đề3','Chủ đề4','Chủ đề5','Chủ đề6','Chủ đề7','Chủ đề8'],'Hát bè phối hợp các đường giai điệu. Tác phẩm được nghe trong năm gắn tuổi học trò, thầy cô, hòa bình, quê hương, mẹ và Bác Hồ. Tìm hiểu tên tác giả, loại hình, bối cảnh rồi nêu cảm nhận có căn cứ; không cần chép lại lời ca để luyện nhận biết.',`
Hát bè khác hát đồng âm ở điểm nào?|Có các đường giai điệu khác nhau phối hợp|Mọi người luôn hát cùng một nốt|Chỉ có một người hát
Người hát bè cần giữ gì?|Bè của mình và nhịp chung|Hát theo bất kì bè nào to nhất|Tự đổi tốc độ
Giao hưởng số 9 được học gắn với nhạc sĩ nào?|Beethoven|Chopin|Văn Ký
Tác phẩm Bài ca hy vọng gắn với nhạc sĩ nào?|Văn Ký|Brahms|Beethoven
Lullaby trong nội dung thường thức gắn với nhạc sĩ nào?|Johannes Brahms|Văn Ký|Trịnh Công Sơn
Một bài hát ru thường có cách thể hiện phù hợp nào?|Êm dịu và liền câu theo tính chất bài|Gào thật lớn|Tăng tốc mọi câu
Nghe hòa tấu nhạc cụ dân tộc cần chú ý gì?|Sự phối hợp và âm sắc các nhạc cụ|Chỉ nhãn loa|Chỉ độ dài tệp
Chủ đề nhớ ơn thầy cô nên thể hiện sắc thái theo gì?|Nội dung và giai điệu của bài|Tự hát đùa mọi lời|Chỉ cố hát lớn
Cảm nhận hòa bình trong tác phẩm cần diễn đạt thế nào?|Nêu chi tiết âm nhạc gợi cảm xúc của mình|Khẳng định mọi người đều nghĩ giống mình|Chỉ đoán theo ảnh
Vận dụng sáng tạo sau nghe nhạc có thể làm gì?|Vẽ, viết cảm nhận hoặc trình diễn ngắn có giải thích|Nhận tác phẩm người khác là mình viết|Đổi tên tác giả
`,'Nghe một tác phẩm giáo viên chọn trong tám chủ đề; ghi tên, tác giả nếu có nguồn, loại hình và hai chi tiết âm nhạc.');
add(7,'music','Nhịp lấy đà, tốc độ, sắc thái và nhạc sĩ','https://olm.vn/bg/am-nhac-7/',['Chủ đề1','Chủ đề2','Chủ đề6','Chủ đề7','Chủ đề8'],'Nhịp lấy đà là ô đầu chưa đủ phách theo số chỉ nhịp; cần vào đúng thời điểm. Thuật ngữ nhịp độ mô tả tốc độ, kí hiệu cường độ mô tả mạnh nhẹ. Cello và contrabass thuộc dây kéo; các tác giả trong năm gồm Trịnh Công Sơn, Hoàng Việt và Tchaikovsky.',`
Ô nhịp lấy đà thường có đặc điểm gì?|Chưa đủ phách theo số chỉ nhịp|Luôn đủ tám phách|Không liên quan nhịp
Bài có nhịp lấy đà cần người hát chú ý gì?|Đếm phách chuẩn bị và vào đúng lúc|Vào ngay bất cứ lúc nào|Luôn bắt đầu ở phách mạnh
Thuật ngữ nhịp độ cho biết gì?|Tốc độ thể hiện|Số bè bắt buộc|Tên nhạc cụ
Allegro thường chỉ tốc độ thế nào?|Nhanh|Chậm rất nhiều|Không có nhịp
Kí hiệu f thường yêu cầu gì?|Mạnh|Nhẹ|Lặng hoàn toàn
Crescendo yêu cầu âm lượng thế nào?|Mạnh dần|Nhẹ dần|Giữ im lặng
Cello và contrabass có điểm chung nào?|Đàn dây kéo bằng vĩ|Đều là kèn đồng|Đều là trống
Giữa cello và contrabass, nhạc cụ nào thường có âm vực trầm hơn?|Contrabass|Cello luôn trầm hơn|Không có âm vực
Tuổi đời mênh mông gắn với nhạc sĩ nào trong nội dung học?|Trịnh Công Sơn|Hoàng Việt|Chopin
Ca khúc Nhạc rừng gắn với nhạc sĩ nào?|Hoàng Việt|Brahms|Beethoven
`,'Đếm lấy đà trên mẫu ngắn, thể hiện hai mức p/f và mạnh dần; nghe dây kéo và viết nhận xét âm sắc.');
