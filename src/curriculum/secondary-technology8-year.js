// Original per-lesson checks and practical briefs; source checked 2026-11-16.
const sourceUrl='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-cong-nghe.4493350779';
export const secondaryTechnology8Banks={8:{technology:[]}};
function add(title,summary,activity,text){
 const rows=text.trim().split('\n').map(r=>r.split('|'));const n=secondaryTechnology8Banks[8].technology.length+1;
 if(rows.length!==10||rows.some(r=>r.length!==4||new Set(r.slice(1)).size!==3||r[1].length>80)||new Set(rows.map(r=>r[0])).size!==10)throw Error(`Invalid technology8/${n}`);
 const chapter=n<=5?'I. Vẽ kĩ thuật':n<=10?'II. Cơ khí':n<=13?'III. An toàn điện':n<=17?'IV. Kĩ thuật điện':'V. Thiết kế kĩ thuật';
 secondaryTechnology8Banks[8].technology.push({title:`Bài ${n}. ${title}`,chapter,sourceUnits:[String(n)],sourceUrl,summary,activity,rows,rubric:['Giải thích đúng kiến thức và đọc dữ liệu có căn cứ','Lập phương án, kiểm tra kết quả và sửa theo phản hồi','Thực hành đúng điều kiện an toàn dưới hướng dẫn trực tiếp']});
}
add('Một số tiêu chuẩn trình bày bản vẽ kĩ thuật','Bản vẽ dùng quy ước về khổ giấy, tỉ lệ, nét vẽ và kích thước để truyền đạt thống nhất. Giá trị kích thước chỉ kích thước thực, không phụ thuộc tỉ lệ hình. Nét thấy, nét khuất và đường tâm có chức năng khác nhau.','Vẽ vật hình chữ nhật đo được trên giấy, ghi tỉ lệ và kích thước; phân biệt ba loại nét theo mẫu sách.',`
Khổ giấy A4 có kích thước nào theo milimét?|210 × 297|200 × 300|297 × 420
Tỉ lệ 1:1 là loại tỉ lệ nào?|Nguyên hình|Thu nhỏ|Phóng to
Tỉ lệ 2:1 biểu diễn hình thế nào?|Gấp đôi kích thước thực|Bằng nửa kích thước thực|Luôn bằng thực
Vật dài 80 mm vẽ tỉ lệ 1:2 thì hình dài bao nhiêu mm?|40|160|80
Vật dài thực 80 mm, bản vẽ thu nhỏ ghi giá trị kích thước nào?|80|40|160
Đường bao nhìn thấy thường dùng nét nào?|Liền đậm|Đứt mảnh|Gạch dài chấm mảnh
Đường bao khuất dùng nét nào?|Đứt mảnh|Liền đậm|Mọi nét tùy ý
Đường tâm thường dùng nét nào?|Gạch dài chấm mảnh|Liền đậm|Đứt đậm liên tục
Ghi kích thước cần kết hợp những thành phần nào?|Đường gióng, đường kích thước và con số|Chỉ màu bút|Chỉ tên sản phẩm
Vì sao cần tuân thủ quy ước bản vẽ?|Giúp người đọc hiểu thống nhất|Chỉ để giấy đẹp|Để không cần đo
`);
add('Hình chiếu vuông góc','Phép chiếu vuông góc có tia chiếu vuông góc mặt phẳng chiếu. Trong phương pháp góc thứ nhất, hình bằng ở dưới hình đứng, hình cạnh nhìn từ trái đặt bên phải hình đứng. Các hình liên hệ theo chiều dài, rộng và cao.','Dùng hộp giấy, quan sát trước, trên, trái rồi phác ba hình chiếu theo góc thứ nhất; kiểm tra quan hệ kích thước.',`
Tia chiếu vuông góc mặt phẳng chiếu tạo góc bao nhiêu?|90°|45°|0°
Hình chiếu đứng thu từ hướng nào?|Trước vật thể|Trên xuống|Sau lên trên
Hình chiếu bằng thu từ hướng nào?|Trên xuống|Trước vào|Trái sang
Hình chiếu cạnh trong bài nhìn từ phía nào?|Trái sang|Trên xuống|Dưới lên
Theo góc thứ nhất, hình bằng nằm ở đâu so với hình đứng?|Bên dưới|Bên trên|Bất kì vị trí
Theo góc thứ nhất, hình cạnh nhìn từ trái đặt ở đâu?|Bên phải hình đứng|Bên trái hình bằng|Luôn trên cùng
Hình đứng và hình bằng cùng thể hiện chiều nào?|Chiều dài|Chỉ chiều cao|Chỉ đường kính mọi vật
Hình đứng và hình cạnh cùng thể hiện chiều nào?|Chiều cao|Chỉ chiều dài|Không chiều nào
Mặt trước hộp chữ nhật rộng 6, cao 4 thì hình đứng có dạng gì?|Chữ nhật 6 × 4|Tam giác cạnh 6|Tròn bán kính 4
Chỉ một hình tròn có xác định chắc là hình cầu không?|Không, có thể là hướng nhìn khối khác|Luôn chắc chắn|Chỉ cần màu xanh
`);
add('Bản vẽ chi tiết','Bản vẽ chi tiết gồm hình biểu diễn, kích thước, yêu cầu kĩ thuật và khung tên. Trình tự đọc từ thông tin chung đến hình, kích thước, yêu cầu rồi tổng hợp hình dạng và công dụng; không suy vật liệu chỉ từ màu hình.','Đọc bản vẽ chi tiết đơn giản giáo viên cung cấp; lập bảng tên, vật liệu, kích thước chung và yêu cầu gia công.',`
Bản vẽ chi tiết dùng chủ yếu cho nhiệm vụ nào?|Chế tạo và kiểm tra một chi tiết|Chỉ phân công nhóm|Chỉ quảng cáo cửa hàng
Khung tên cung cấp thông tin nào?|Tên chi tiết, vật liệu và tỉ lệ|Mọi giá bán thị trường|Chỉ hình dạng lỗ
Hình biểu diễn giúp nhận biết gì?|Hình dạng và kết cấu chi tiết|Lương công nhân|Tên khách hàng
Kích thước chung cho biết gì?|Độ lớn bao của chi tiết|Chỉ vị trí chữ|Luôn là kích thước lỗ
Yêu cầu làm tù cạnh sắc thuộc phần nào?|Yêu cầu kĩ thuật|Tên người vẽ duy nhất|Giá trị tỉ lệ
Đọc khung tên trước giúp gì?|Biết đối tượng và thông tin chung|Không cần xem hình|Thay kiểm tra kích thước
Muốn biết lỗ có đường kính bao nhiêu cần đọc gì?|Kí hiệu và giá trị kích thước lỗ|Chỉ màu nền|Chỉ độ đậm khung
Hai chi tiết nhìn giống nhưng kích thước khác có luôn thay thế được không?|Không, phải kiểm tra yêu cầu lắp|Luôn được|Chỉ cần cùng màu
Kết luận chi tiết bằng thép cần căn cứ nào?|Thông tin vật liệu trên bản vẽ|Cảm giác qua hình trắng đen|Tên người thiết kế
Sau đọc từng phần cần làm gì?|Tổng hợp hình dạng, kích thước và yêu cầu|Bỏ qua phần chưa hiểu|Đoán công dụng tùy ý
`);
add('Bản vẽ lắp','Bản vẽ lắp thể hiện quan hệ vị trí các chi tiết trong sản phẩm. Hình biểu diễn, kích thước, bảng kê và khung tên hỗ trợ đọc cấu tạo, nguyên lí và trình tự tháo lắp; số vị trí nối hình với bảng kê.','Đọc bản lắp bản lề hoặc bộ vòng đai theo mẫu, nối số vị trí với tên và số lượng chi tiết; chỉ thao tác mô hình an toàn.',`
Bản vẽ lắp mô tả chủ yếu gì?|Quan hệ giữa các chi tiết của sản phẩm|Chỉ hình một chi tiết riêng|Danh sách môn học
Bảng kê cho biết những dữ liệu nào?|Tên, số lượng và vật liệu chi tiết|Chỉ giờ học|Mọi bước gia công chi tiết
Số vị trí trên hình dùng để làm gì?|Đối chiếu chi tiết trong bảng kê|Biểu thị điểm số|Thay tất cả kích thước
Khung tên của bản lắp cho biết gì?|Tên sản phẩm và thông tin bản vẽ|Chỉ số lượng vít|Chỉ độ cứng lò xo
Kích thước lắp xác định điều gì?|Quan hệ cần thiết để các chi tiết ghép với nhau|Chỉ cỡ chữ|Độ dài trang giấy
Bảng kê ghi vít số lượng 4 nghĩa là gì?|Sản phẩm dùng bốn vít loại được chỉ|Có bốn bản vẽ|Vít dài 4 cm chắc chắn
Muốn biết chi tiết nào bao quanh chi tiết nào cần xem gì?|Hình biểu diễn và số vị trí|Chỉ tên tệp|Chỉ thứ tự hàng bảng
Bản lắp có thay hoàn toàn bản chi tiết khi chế tạo không?|Không, mục đích và thông tin khác nhau|Luôn thay được|Chỉ khi in màu
Suy trình tự tháo lắp cần căn cứ nào?|Quan hệ ghép và khả năng tiếp cận chi tiết|Chỉ số vị trí tăng dần|Chỉ màu từng phần
Tổng hợp sau đọc bản lắp nên nêu gì?|Cấu tạo, quan hệ và nguyên lí làm việc|Chỉ tên người quan sát|Chỉ giá bán
`);
add('Bản vẽ nhà','Bản vẽ nhà có mặt bằng, mặt đứng và mặt cắt. Mặt bằng thể hiện bố trí không gian qua mặt cắt ngang; mặt đứng mô tả dáng ngoài; mặt cắt giúp đọc cấu tạo và cao độ. Cửa, tường và cầu thang dùng kí hiệu quy ước.','Đọc bản vẽ nhà mẫu, xác định phòng và cửa theo chú giải; phác mặt bằng phòng học đo thực tế, không dùng bản luyện cho xây dựng.',`
Mặt bằng nhà là hình biểu diễn theo dạng nào?|Mặt cắt ngang ở độ cao quy ước|Chỉ nhìn mái từ xa|Chỉ nhìn phía trước
Mặt đứng giúp biết chủ yếu điều gì?|Hình dáng bên ngoài theo hướng nhìn|Bố trí mọi đồ đạc bị che|Mọi tầng móng không cần cắt
Mặt cắt giúp thấy gì?|Cấu tạo theo mặt phẳng cắt và chiều cao|Chỉ màu sơn ngoài|Chỉ hướng nắng
Muốn biết vị trí phòng ngủ so với bếp cần xem gì?|Mặt bằng|Chỉ khung tên|Chỉ mặt đứng trước
Đọc kí hiệu cửa cần đối chiếu gì?|Quy ước và chú giải bản vẽ|Chỉ độ đậm ảnh chụp|Phỏng đoán theo sở thích
Nhà hai tầng, muốn biết chiều cao từng tầng cần xem gì?|Mặt cắt và kích thước liên quan|Chỉ số phòng|Chỉ chiều rộng cửa
Hai phòng dài 4 m rộng 3 m mỗi phòng có diện tích bao nhiêu?|12 m²|7 m²|24 m²
Bản vẽ tỉ lệ 1:100, đoạn 3 cm biểu diễn bao nhiêu m?|3|30|0,3
Trình tự đọc bản vẽ nhà nên bắt đầu từ đâu?|Khung tên và thông tin chung|Đoán ngay hướng cửa|Chỉ xem ảnh phối cảnh
Bản phác luyện tập của học sinh có đủ để xây nhà thật không?|Không, cần hồ sơ và chuyên môn có trách nhiệm|Luôn đủ|Chỉ cần in lớn
`);
add('Vật liệu cơ khí','Vật liệu cơ khí gồm kim loại và phi kim. Kim loại đen có thành phần cơ bản là sắt; gang và thép khác hàm lượng carbon và tính chất. Nhôm, đồng là kim loại màu; nhựa và cao su có các ứng dụng riêng tùy tính chất.','Phân loại vật mẫu an toàn, ghi tính chất quan sát được và yêu cầu sử dụng; không đốt hoặc thử hóa chất lên vật liệu.',`
Gang và thép thuộc nhóm nào?|Kim loại đen|Kim loại màu|Chất dẻo
Nhôm thuộc nhóm nào?|Kim loại màu|Kim loại đen|Cao su
Đồng thường được chọn làm lõi dây điện vì tính chất nào?|Dẫn điện tốt|Cách điện hoàn toàn|Luôn không biến dạng
Vỏ dây điện bằng nhựa phục vụ chủ yếu yêu cầu nào?|Cách điện|Tăng dòng điện vô hạn|Thay lõi đồng
Gang thường giòn hơn thép có nghĩa gì?|Dễ nứt gãy khi chịu tác động phù hợp|Luôn mềm như cao su|Không có độ cứng
Cao su thích hợp làm bộ phận nào nhờ đàn hồi?|Đệm và lốp|Lưỡi cưa kim loại|Lõi dây dẫn bắt buộc
Chọn vật liệu cho chi tiết chịu lực cần xem gì?|Độ bền và điều kiện làm việc|Chỉ màu bề mặt|Chỉ giá rẻ nhất
Dụng cụ có tay cầm cách nhiệt cần vật liệu có tính gì?|Dẫn nhiệt thấp phù hợp sử dụng|Dẫn nhiệt cao nhất|Tan ngay khi cầm
Chất dẻo và kim loại có phải luôn tái chế cùng quy trình không?|Không, cần phân loại theo vật liệu|Luôn cùng nhau|Chỉ phụ thuộc màu
Vì sao không chỉ nhìn màu để kết luận vật liệu?|Lớp phủ có thể khác vật liệu bên trong|Màu luôn cho thành phần chính xác|Mọi vật cùng màu cùng chất
`);
add('Truyền và biến đổi chuyển động','Bộ truyền đai, bánh răng và xích truyền chuyển động giữa các trục. Bánh răng ăn khớp ngoài quay ngược chiều; bộ đai không bắt chéo thường cùng chiều. Cơ cấu tay quay–con trượt đổi quay thành tịnh tiến; tay quay–thanh lắc đổi quay thành lắc.','Quan sát mô hình đai hoặc bánh răng bằng giấy; đánh dấu chiều quay và mô tả chuyển động vào/ra khi quay chậm bằng tay.',`
Bộ truyền đai gồm các thành phần chính nào?|Bánh dẫn, bánh bị dẫn và đai|Chỉ hai dây điện|Chỉ một thanh gỗ
Hai bánh răng ăn khớp ngoài quay thế nào?|Ngược chiều nhau|Luôn cùng chiều|Một bánh luôn đứng yên
Bộ truyền xích thường gặp ở đâu?|Xe đạp|Màn hình cảm ứng|Bình nước không cơ cấu
Đai không bắt chéo thường làm hai bánh quay thế nào?|Cùng chiều|Luôn ngược chiều|Không truyền được chuyển động
Bánh dẫn có 20 răng quay 2 vòng kéo bánh 40 răng quay mấy vòng?|1|4|2
Bánh dẫn nhỏ kéo bánh bị dẫn lớn trong bộ truyền phù hợp thì bánh lớn thường ra sao?|Quay chậm hơn|Quay nhanh hơn|Luôn cùng tốc độ
Tay quay–con trượt có thể biến đổi quay thành chuyển động nào?|Tịnh tiến qua lại|Chỉ quay cùng trục|Chỉ dao động điện
Tay quay–thanh lắc tạo chuyển động ra dạng nào?|Lắc qua lại|Luôn tịnh tiến thẳng vô hạn|Chỉ đứng yên
Truyền chuyển động khác biến đổi chuyển động ở điểm nào?|Biến đổi có thể đổi dạng chuyển động|Truyền luôn tạo điện|Biến đổi không có phần vào
Vì sao phải che chắn bộ truyền khi vận hành?|Tránh cuốn kẹt và tiếp xúc nguy hiểm|Chỉ để tăng màu sắc|Để không cần kiểm tra
`);
add('Gia công cơ khí bằng tay','Đo, vạch dấu, cưa, đục, dũa là các thao tác gia công bằng tay. Chọn dụng cụ đúng mục đích, kiểm tra tình trạng, kẹp phôi và thao tác theo hướng dẫn; kích thước được kiểm tra trong và sau gia công.','Lập bảng dụng cụ và trình tự từ đo đến kiểm tra cho phôi giả định; thao tác thật chỉ tại lớp có giáo viên giám sát.',`
Thước cặp có thể dùng để đo loại kích thước nào?|Ngoài, trong và chiều sâu tùy cấu tạo|Chỉ thời gian|Chỉ khối lượng
Vạch dấu trước gia công nhằm gì?|Xác định ranh giới và vị trí cần gia công|Thay việc đo|Làm vật liệu cứng lên
Ê tô có vai trò gì?|Kẹp giữ phôi|Đo nhiệt độ|Cấp điện cho mọi dụng cụ
Cưa kim loại dùng để làm gì?|Cắt vật liệu theo đường cần thiết|Chỉ đánh bóng|Chỉ ghi kích thước
Dũa thường dùng để làm gì?|Bớt lượng vật liệu nhỏ và sửa bề mặt|Hàn các chi tiết|Tạo dòng điện
Trước khi dùng dụng cụ cần kiểm tra gì?|Tình trạng và độ chắc của các bộ phận|Chỉ màu tay cầm|Chỉ tên người mua
Phôi lỏng trong khi cưa cần xử lí thế nào?|Dừng và nhờ hướng dẫn kẹp lại an toàn|Cưa nhanh để kết thúc|Giữ bằng tay sát lưỡi
Phần kim loại sắc sau gia công cần làm gì?|Xử lí theo hướng dẫn trước khi cầm sử dụng|Để nguyên và chuyền tay|Thử miết bằng ngón tay
Vì sao đo kiểm nhiều lần khi gia công?|Phát hiện sai lệch sớm|Để thay đổi bản vẽ tùy ý|Vì mọi dụng cụ tự sửa sai
Dọn phoi kim loại nên làm theo cách nào?|Dùng dụng cụ phù hợp theo hướng dẫn|Quét bằng bàn tay trần|Thổi vào mắt bạn
`);
add('Ngành nghề trong lĩnh vực cơ khí','Lĩnh vực cơ khí có thiết kế, chế tạo, lắp ráp, vận hành và bảo dưỡng. Kĩ sư, kĩ thuật viên và thợ đảm nhiệm những công việc với yêu cầu đào tạo khác nhau; đọc bản vẽ, đo kiểm và tuân thủ an toàn là năng lực quan trọng.','Tìm hiểu hai nghề cơ khí qua học liệu có nguồn, ghi nhiệm vụ và kĩ năng; tự đối chiếu sở thích mà không kết luận nghề chỉ dựa một bài quiz.',`
Thiết kế chi tiết máy cần sử dụng loại tài liệu nào?|Bản vẽ và yêu cầu kĩ thuật|Chỉ bảng chấm công|Chỉ lời quảng cáo
Người gia công chi tiết thường cần kĩ năng gì?|Dùng dụng cụ và đo kiểm đúng quy trình|Chỉ giao hàng|Không cần đọc kích thước
Bảo dưỡng máy nhằm mục đích gì?|Duy trì hoạt động và phát hiện hư hỏng|Chỉ đổi màu máy|Tăng hỏng hóc
Kĩ thuật viên cơ khí có thể tham gia công việc nào?|Hỗ trợ chế tạo, lắp ráp và kiểm tra|Chỉ chăm sóc cây|Chỉ bán sách
Tính cẩn thận quan trọng khi đo vì sao?|Sai số có thể ảnh hưởng lắp ghép|Chỉ làm chậm công việc|Không liên quan chất lượng
Đọc mô tả nghề nên xem những nội dung nào?|Nhiệm vụ, điều kiện và yêu cầu năng lực|Chỉ danh tiếng|Chỉ ảnh quảng cáo
Làm việc nhóm trong lắp ráp cần gì?|Phối hợp nhiệm vụ và trao đổi thông số|Ai cũng tự đổi thiết kế|Giấu sai sót
Sở thích máy móc có tự thay thế đào tạo nghề không?|Không, cần học kiến thức và kĩ năng|Luôn thay thế|Chỉ cần xem một video
Phát hiện máy có dấu hiệu bất thường nên làm gì?|Báo người phụ trách và tuân thủ quy trình|Che giấu để đủ sản lượng|Cho bạn thử tiếp
Lựa chọn nghề ở lứa tuổi học sinh nên bắt đầu từ đâu?|Tìm hiểu nghề và tự nhận biết bản thân|Chốt ngay theo bạn|Chỉ nhìn thu nhập đồn đoán
`);
add('Dự án: Gia công chi tiết bằng dụng cụ cầm tay','Dự án cần yêu cầu sản phẩm, bản vẽ, vật liệu, dụng cụ, trình tự, thực hiện và đánh giá. Tính đúng kích thước, công năng và an toàn được xét cùng nhau; ghi sai lệch để sửa phương án, không tự tuyên bố đạt nếu chưa kiểm tra.','Lập hồ sơ mô hình giá đỡ đơn giản từ vật liệu an toàn; gia công kim loại thật chỉ thực hiện theo giao việc trực tiếp của giáo viên.',`
Trước khi chế tạo chi tiết cần xác định gì?|Yêu cầu và bản vẽ sản phẩm|Chỉ chọn màu sơn|Tên người chấm
Danh sách vật liệu nên ghi thêm thông tin nào?|Quy cách và số lượng cần dùng|Chỉ tên cửa hàng|Chỉ ngày sinh thành viên
Kế hoạch gia công cần sắp xếp thao tác theo gì?|Quan hệ công việc và yêu cầu kĩ thuật|Thứ tự ngẫu nhiên|Ai thích bước nào làm bước đó
Nếu phôi không đủ kích thước bản vẽ nên làm gì?|Báo và điều chỉnh phương án trước gia công|Bịa kết quả đo|Cắt tiếp cho xong
Bản ghi dự án cần phân biệt gì?|Kích thước dự kiến và đo thực tế|Chỉ hai màu bút|Chỉ tên dụng cụ
Sản phẩm đẹp nhưng không lắp được đã đạt công năng chưa?|Chưa|Luôn đạt|Chỉ cần ảnh đẹp
Kiểm tra cạnh sắc thuộc tiêu chí nào?|An toàn và chất lượng hoàn thiện|Chỉ thẩm mĩ|Không thuộc đánh giá
Có dụng cụ hỏng giữa buổi, nhóm nên làm gì?|Dừng sử dụng và báo giáo viên|Dùng mạnh hơn|Cho người ít kinh nghiệm thử
Khi kết quả sai cần ghi vào báo cáo thế nào?|Trung thực sai lệch và hướng sửa|Xóa số đo xấu|Chép kết quả nhóm khác
Điều nào chứng minh đã cải tiến sản phẩm?|So sánh kết quả trước và sau sửa theo tiêu chí|Chỉ đổi tên dự án|Chỉ thêm ảnh bìa
`);
add('Tai nạn điện','Tai nạn điện có thể xảy ra do chạm trực tiếp bộ phận mang điện, chạm thiết bị rò điện, vi phạm khoảng cách an toàn hoặc đến gần dây điện đứt. Nước, dây hở và sử dụng quá tải làm tăng nguy cơ; học sinh nhận diện và báo người có trách nhiệm.','Đánh dấu nguy cơ trên tranh giả định về dây hở, ổ quá tải và dây đứt; thảo luận cách báo tin, không tạo tình huống với điện thật.',`
Chạm vào lõi dây đang có điện là nguy cơ nào?|Tiếp xúc trực tiếp phần mang điện|An toàn nếu chạm nhanh|Chỉ nguy cơ đứt dây
Vỏ kim loại thiết bị bị rò điện có thể gây gì?|Điện giật khi chạm vào|Luôn cách điện tốt hơn|Chỉ đổi màu vỏ
Tay ướt sử dụng thiết bị điện làm nguy cơ thế nào?|Tăng nguy cơ điện giật|Loại bỏ nguy cơ|Không liên quan an toàn
Dây điện rơi trên đường, học sinh nên làm gì?|Giữ xa và báo người có trách nhiệm|Nhặt lên giúp mọi người|Dùng chân đẩy sang bên
Đến gần trạm điện có biển cảnh báo cần làm gì?|Tuân thủ cảnh báo và không tự vào|Vào chụp ảnh|Chạm hàng rào để thử
Cắm quá nhiều thiết bị vượt tải có thể gây hậu quả nào?|Nóng dây và cháy|Tự tăng tiết diện dây|Luôn giảm nhiệt
Thiết bị có mùi khét bất thường nên được xử lí thế nào?|Ngừng dùng và báo người phụ trách|Tiếp tục dùng đến hỏng|Che mùi bằng vải
Tại sao không thả diều gần đường dây điện?|Có nguy cơ vướng và phóng điện|Chỉ vì diều khó bay|Dây điện luôn cách điện tuyệt đối
Dùng dụng cụ kim loại chọc ổ cắm có an toàn không?|Không|Có nếu đeo giày bất kì|Có nếu làm nhanh
Nhận diện nguy cơ điện nhằm mục đích gì?|Phòng tránh và báo xử lí kịp thời|Tự thử mức nguy hiểm|Thay việc tuân thủ cảnh báo
`);
add('Biện pháp an toàn điện','An toàn điện cần thiết bị phù hợp, cách điện nguyên vẹn, bảo vệ và sử dụng đúng hướng dẫn. Sửa chữa phải do người có năng lực thực hiện theo quy trình cô lập nguồn; học sinh chỉ nhận diện, báo hỏng và dùng bộ học tập phù hợp dưới giám sát.','Lập phiếu kiểm tra bằng quan sát từ vị trí an toàn: vỏ dây, ổ cắm, biển cảnh báo; báo giáo viên mọi bất thường, không tự tháo thiết bị.',`
Vỏ cách điện bị nứt có nên tiếp tục dùng không?|Không, báo kiểm tra và thay sửa phù hợp|Có vì lõi vẫn dẫn điện|Chỉ cần che bằng giấy
Chọn thiết bị điện cần đối chiếu điều gì?|Thông số định mức và điều kiện sử dụng|Chỉ màu đẹp|Chỉ thương hiệu bạn thích
Dùng đồ điện gần nước cần chú ý gì?|Tránh nước và tuân thủ hướng dẫn của thiết bị|Nước luôn làm an toàn hơn|Chỉ cần giấu dây
Tự tháo đồ điện gia dụng để học có phù hợp không?|Không, cần người có năng lực và quy trình an toàn|Luôn phù hợp|Chỉ cần xem ảnh
Thiết bị bảo vệ quá dòng có vai trò gì?|Ngắt mạch khi có sự cố theo chức năng|Cho phép dùng quá tải|Thay hoàn toàn cách điện
Nối đất bảo vệ vỏ kim loại có được lắp tùy ý không?|Không, cần thực hiện đúng yêu cầu chuyên môn|Luôn tùy ý|Chỉ cần dây bất kì
Biển cảnh báo điện có ý nghĩa gì?|Nhắc giới hạn và nguy cơ cần tuân thủ|Chỉ trang trí|Cho phép vào nếu tò mò
Dụng cụ bảo vệ có thay việc loại trừ nguồn nguy hiểm không?|Không|Luôn thay được|Chỉ cần găng vải
Khi cần sửa ổ điện lớp học nên làm gì?|Báo người có trách nhiệm|Tự cạy nắp khi đang dùng|Nhờ bạn nhỏ thử
Bộ mô hình điện áp thấp có được dùng bỏ qua hướng dẫn không?|Không, vẫn tuân thủ hướng dẫn và giám sát|Luôn được|Chỉ cần không chụp ảnh
`);
add('Sơ cứu người bị tai nạn điện','Ứng phó cần giữ an toàn cho người hỗ trợ, gọi trợ giúp và loại trừ nguy cơ điện bằng người có năng lực. Không chạm trực tiếp nạn nhân khi còn nguy cơ nguồn điện; sơ cứu theo hướng dẫn của người được đào tạo hoặc cơ quan cấp cứu, không tự ứng biến thao tác chuyên môn.','Sắp xếp thẻ tình huống báo tin và giữ an toàn trên mô hình không có nguồn điện; giáo viên được đào tạo hướng dẫn phần thực hành sơ cứu.',`
Thấy người có thể đang bị điện giật, học sinh ưu tiên gì?|Gọi trợ giúp và giữ mình an toàn|Lao vào nắm tay kéo|Dùng nước dội ngay
Vì sao không chạm trực tiếp khi chưa loại trừ nguy cơ điện?|Người hỗ trợ cũng có thể bị điện giật|Chỉ vì bẩn tay|Vì luôn làm thiết bị hỏng
Ai nên thực hiện việc ngắt hoặc cô lập nguồn khi học sinh không đủ khả năng?|Người có trách nhiệm và hiểu cách làm an toàn|Bất kì bạn nhỏ nào|Người đang bị nạn
Khi báo tin cần nói rõ điều gì?|Vị trí và tình trạng quan sát được|Chỉ tên môn học|Suy đoán nguyên nhân chắc chắn
Đám đông tiến sát dây điện rơi có phù hợp không?|Không, cần giữ khoảng cách và báo trợ giúp|Có để xem rõ|Có nếu đi cùng nhau
Sơ cứu chuyên môn cần dựa vào gì?|Đào tạo và hướng dẫn cấp cứu phù hợp|Mẹo chưa kiểm chứng trên mạng|Bình chọn của nhóm
Nạn nhân đã được đưa khỏi nguồn có nên tự cho ăn uống khi không rõ tình trạng không?|Không, làm theo hướng dẫn cấp cứu|Luôn nên ép uống|Chỉ cần nước ngọt
Thực hành cứu nạn ở lớp được tổ chức với gì?|Mô hình và tình huống không có nguồn nguy hiểm|Dây điện gia dụng đang cấp điện|Ổ cắm hỏng thật
Quay phim đăng mạng có phải nhiệm vụ ưu tiên khi gặp nạn không?|Không, ưu tiên trợ giúp an toàn|Luôn là việc đầu tiên|Chỉ cần nhiều lượt xem
Sau tình huống tai nạn cần tránh điều gì?|Tự khởi động lại thiết bị khi chưa được kiểm tra|Báo người phụ trách|Giữ thông tin chính xác
`);
add('Khái quát về mạch điện','Mạch điện có nguồn, bộ phận truyền dẫn, đóng cắt/điều khiển/bảo vệ và phụ tải. Sơ đồ dùng kí hiệu quy ước để thể hiện quan hệ nối, khác với hình lắp đặt thực; mạch kín phù hợp mới có dòng điện qua phụ tải.','Vẽ sơ đồ mạch pin, công tắc và đèn mô hình theo kí hiệu được học; chỉ lắp bộ học tập phù hợp dưới giám sát.',`
Nguồn điện làm nhiệm vụ gì trong mạch?|Cung cấp năng lượng điện|Chỉ giữ bóng đèn|Chỉ cách điện
Dây dẫn có nhiệm vụ nào?|Nối các bộ phận để truyền điện|Chỉ phát sáng|Chỉ đo nhiệt độ
Phụ tải biến đổi điện năng để làm gì?|Thực hiện công việc sử dụng điện|Tạo mọi nguồn điện mới|Chỉ ngắt mạch
Đèn mô hình thuộc bộ phận nào?|Phụ tải|Nguồn điện|Vỏ bảo vệ duy nhất
Công tắc điều khiển hoạt động bằng cách nào?|Đóng hoặc cắt đường dẫn theo thiết kế|Tạo pin mới|Tự đổi mọi điện áp
Sơ đồ mạch điện dùng gì để biểu diễn bộ phận?|Kí hiệu quy ước|Chỉ ảnh trang trí|Chỉ tên người lắp
Công tắc mở trong mạch pin nối tiếp làm đèn thường ra sao?|Tắt vì mạch hở|Sáng mạnh hơn|Tự phát điện
Mạch kín có bảo đảm luôn an toàn không?|Không, còn phụ thuộc cách nối và định mức|Luôn an toàn|Chỉ cần đèn sáng
Nối trực tiếp hai cực pin bằng dây dẫn có phù hợp không?|Không, có nguy cơ ngắn mạch|Có để thử pin mạnh|Luôn tiết kiệm điện
Đọc sơ đồ trước khi lắp giúp gì?|Hiểu quan hệ nối và kiểm tra phương án|Bỏ qua hướng dẫn|Không cần xem linh kiện
`);
add('Cảm biến và mô đun cảm biến','Cảm biến nhận đại lượng môi trường và tạo tín hiệu. Mô đun cảm biến thường gồm cảm biến và mạch xử lí/điều khiển; có thể điều khiển phụ tải theo ngưỡng. Loại cảm biến được chọn theo đại lượng cần nhận biết, không theo hình dạng vỏ.','Quan sát mô đun ánh sáng, nhiệt độ và độ ẩm đất không cấp nguồn; nối mỗi loại với ứng dụng và dự đoán tín hiệu khi điều kiện thay đổi.',`
Cảm biến ánh sáng nhận đại lượng nào?|Mức sáng|Độ ẩm đất duy nhất|Khối lượng quyển sách
Cảm biến nhiệt độ phù hợp với nhiệm vụ nào?|Nhận biết môi trường nóng lạnh|Đếm mọi người bằng tên|Đo chiều dài sân
Cảm biến độ ẩm đất phù hợp hệ thống nào?|Tưới cây tự động|Chỉ loa phát nhạc|Chỉ đồng hồ cơ
Tín hiệu cảm biến được dùng để làm gì?|Cung cấp thông tin cho xử lí hoặc điều khiển|Thay mọi nguồn năng lượng|Làm dây tự biến mất
Mô đun cảm biến thường có thêm gì ngoài bộ phận cảm nhận?|Mạch xử lí hoặc điều khiển|Chỉ vỏ trang trí|Chỉ bánh răng
Ngưỡng điều khiển là gì trong bài mô hình?|Giá trị so sánh để quyết định trạng thái|Tên mọi nguồn điện|Số trang hướng dẫn
Đèn tự bật khi trời tối cần loại cảm biến nào?|Ánh sáng|Chỉ độ ẩm đất|Chỉ áp suất lốp
Muốn quạt mô hình bật khi nóng cần theo dõi gì?|Nhiệt độ và ngưỡng đã chọn|Chỉ màu quạt|Chỉ tên hãng
Cảm biến có tự bảo đảm mọi dữ liệu đều đúng không?|Không, cần kiểm tra điều kiện và tín hiệu|Luôn đúng tuyệt đối|Không bao giờ cần đo đối chiếu
Chọn cảm biến cần dựa vào gì?|Đại lượng cần đo và điều kiện sử dụng|Chỉ màu bảng mạch|Chỉ kích thước hộp
`);
add('Mạch điện điều khiển sử dụng mô đun cảm biến','Mạch điều khiển kết hợp nguồn, mô đun và phụ tải theo sơ đồ đúng của bộ học tập. Tín hiệu được so sánh với ngưỡng để đổi trạng thái; thử nghiệm có kiểm soát giúp kiểm tra đáp ứng và điều chỉnh. Chỉ dùng thiết bị mô hình phù hợp có giám sát.','Lập bảng dự đoán sáng/tối và khô/ẩm cho hai mô hình; nếu được giao bộ học tập, kiểm tra khi chưa cấp nguồn và thử theo giáo viên.',`
Trước khi lắp mạch mô hình cần làm gì?|Đọc sơ đồ và hướng dẫn bộ thiết bị|Nối thử tùy ý|Chọn dây theo màu đẹp
Phụ tải phải phù hợp với điều gì?|Nguồn và khả năng điều khiển của mô đun|Chỉ cỡ hộp|Chỉ độ dài tên
Trong mô hình đèn tối thì bật, tăng độ sáng qua ngưỡng sẽ làm gì?|Đèn chuyển sang tắt theo thiết kế|Đèn luôn sáng hơn|Nguồn tự biến mất
Trong mô hình tưới khi khô, đất đạt độ ẩm yêu cầu thì nên ra sao?|Dừng tưới theo thiết kế|Tưới liên tục|Không cần theo dõi
Bảng thử nghiệm nên ghi gì?|Điều kiện đầu vào và trạng thái phụ tải|Chỉ ảnh người lắp|Chỉ giá tiền
Mạch không đáp ứng như dự đoán nên làm gì trước?|Dừng và kiểm tra theo hướng dẫn an toàn|Chạm thử vào phần dẫn khi đang cấp nguồn|Đổi ngẫu nhiên mọi dây
Điều chỉnh ngưỡng nhằm mục đích gì?|Đáp ứng đúng điều kiện sử dụng|Tăng điện áp tùy ý|Bỏ cảm biến
Chỉ kiểm tra một trạng thái khô có đủ kết luận mạch tưới đúng không?|Không, cần thử cả chuyển trạng thái liên quan|Luôn đủ|Chỉ cần đèn báo đẹp
Đổi dây nối trong bộ mô hình cần thực hiện khi nào?|Khi đã ngắt nguồn và theo hướng dẫn|Khi đang chạy để tiết kiệm thời gian|Bất cứ lúc nào
Kết quả thử khác dự đoán phải ghi thế nào?|Trung thực và nêu hướng kiểm tra|Sửa số cho giống dự đoán|Bỏ dòng chưa đạt
`);
add('Ngành nghề trong lĩnh vực kĩ thuật điện','Lĩnh vực kĩ thuật điện có thiết kế, lắp đặt, vận hành, kiểm tra và bảo dưỡng. Các vị trí yêu cầu đào tạo, đọc sơ đồ, dùng dụng cụ đo và tuân thủ an toàn; tự tìm hiểu nghề dựa vào nhiệm vụ thực tế và năng lực cần phát triển.','Lập phiếu so sánh kĩ sư, kĩ thuật viên và thợ điện từ nguồn có kiểm chứng; không khảo sát bằng cách đến gần thiết bị điện nguy hiểm.',`
Thiết kế hệ thống điện cần quan tâm gì?|Nhu cầu sử dụng và yêu cầu kĩ thuật, an toàn|Chỉ màu tường|Chỉ tên khách hàng
Người vận hành cần theo dõi điều gì?|Trạng thái thiết bị và quy trình|Chỉ ảnh quảng cáo|Chỉ tốc độ đi lại
Bảo dưỡng thiết bị điện nhằm gì?|Duy trì hoạt động và phát hiện vấn đề|Tự tăng công suất mọi máy|Bỏ kiểm tra định kì
Kĩ thuật viên điện có thể tham gia gì?|Kiểm tra, hỗ trợ lắp đặt và bảo trì theo chuyên môn|Chỉ trồng cây|Chỉ in sách
Thợ điện cần được đào tạo vì sao?|Công việc đòi hỏi kĩ năng và có nguy cơ điện|Chỉ để có đồng phục|Vì không cần đọc sơ đồ
Đọc sơ đồ là năng lực liên quan công việc nào?|Lắp đặt và kiểm tra mạch|Chỉ trang trí sân|Không nghề điện nào
Phát hiện sự cố vượt khả năng cần làm gì?|Báo người có trách nhiệm và tuân thủ giới hạn|Tự thử bằng mọi cách|Che giấu
Chọn nghề điện có thể chỉ dựa vào giới tính không?|Không, cần xét năng lực, sở thích và yêu cầu nghề|Luôn chỉ dành một giới|Chỉ phụ thuộc chiều cao
Thông tin tuyển dụng đáng xem gồm gì?|Nhiệm vụ, đào tạo và điều kiện làm việc|Chỉ lời hứa thu nhập|Chỉ màu logo
Tự đánh giá phù hợp nghề nên hiểu thế nào?|Nhận biết điểm mạnh và kế hoạch học thêm|Kết luận cố định suốt đời từ một câu quiz|Chỉ so với bạn thân
`);
add('Giới thiệu về thiết kế kĩ thuật','Thiết kế kĩ thuật phát triển giải pháp hoặc sản phẩm đáp ứng nhu cầu trong các điều kiện ràng buộc. Tính công năng, an toàn, chi phí, thẩm mĩ và môi trường được cân nhắc; sản phẩm có thể được cải tiến qua thử nghiệm và phản hồi.','Nêu một nhu cầu trong lớp học và ba tiêu chí giải pháp; phác hai phương án, giải thích ưu nhược điểm theo điều kiện thực tế.',`
Thiết kế kĩ thuật bắt đầu từ điều gì?|Nhu cầu hoặc vấn đề cần giải quyết|Chỉ chọn màu|Chỉ mua vật liệu
Tiêu chí công năng trả lời câu hỏi nào?|Sản phẩm thực hiện nhiệm vụ ra sao|Ai thích màu gì|Tên bài dài bao nhiêu
Giới hạn kinh phí là ví dụ của gì?|Điều kiện ràng buộc|Tên một bản vẽ|Mọi sở thích cá nhân
Một thiết kế đẹp nhưng nguy hiểm có đáp ứng yêu cầu không?|Không|Luôn có|Chỉ cần bán được
Thiết kế cải tiến khác với sao chép ở điểm nào?|Có điều chỉnh nhằm đáp ứng tốt hơn nhu cầu|Chỉ đổi tên tác giả|Chỉ chép nguyên hình
Vì sao cần nhiều phương án?|Có cơ sở so sánh và lựa chọn|Để không cần kiểm tra|Để tránh xác định nhu cầu
Dùng ít vật liệu nhưng vẫn đủ công năng có lợi ích gì?|Tiết kiệm và giảm lãng phí|Luôn giảm an toàn|Không liên quan môi trường
Bản phác thảo giúp gì trong thiết kế?|Truyền đạt và thử ý tưởng trước chế tạo|Chứng nhận sản phẩm đã đạt|Thay hoàn toàn thử nghiệm
Người dùng góp ý khó thao tác, nhà thiết kế nên làm gì?|Xem xét và thử cải tiến khả năng sử dụng|Bỏ qua mọi góp ý|Chỉ đổi bao bì
Đánh giá giải pháp cần so với gì?|Tiêu chí và ràng buộc đã xác định|Chỉ cảm giác người làm|Chỉ số ảnh chụp
`);
add('Các bước cơ bản trong thiết kế kĩ thuật','Quy trình thiết kế gồm xác định vấn đề, nghiên cứu và đề xuất, lựa chọn giải pháp, xây dựng mẫu, thử nghiệm và đánh giá, lập hồ sơ. Quá trình có thể quay lại bước trước khi kết quả chưa đạt; hồ sơ lưu cả căn cứ lựa chọn và số liệu thử.','Lập sơ đồ quy trình cho giá đỡ sách bằng giấy; nêu phép thử tải vừa sức, ghi kết quả thật và một cải tiến.',`
Xác định vấn đề cần nêu rõ điều gì?|Ai có nhu cầu gì và yêu cầu giải pháp|Chỉ tên vật liệu|Chỉ thời gian nghỉ
Nghiên cứu giải pháp có thể tìm ở đâu?|Nguồn đáng tin và quan sát điều kiện sử dụng|Chỉ tin đồn|Chỉ một ảnh không rõ nguồn
So sánh phương án nên dùng gì?|Bảng tiêu chí và điều kiện ràng buộc|Chọn ngẫu nhiên|Chỉ bình chọn màu đẹp
Mẫu thử có mục đích gì?|Kiểm tra ý tưởng trước hoàn thiện|Thay mọi bản vẽ|Bảo đảm không cần đánh giá
Kết quả thử chưa đạt cần làm gì?|Phân tích nguyên nhân và điều chỉnh phương án|Tuyên bố đạt|Xóa tiêu chí ban đầu
Thử nghiệm cần giữ điều kiện thế nào để so sánh công bằng?|Có kiểm soát và ghi rõ các điều kiện|Mỗi mẫu thử tùy hứng|Không cần ghi
Hồ sơ thiết kế nên lưu gì?|Yêu cầu, bản vẽ, lựa chọn và kết quả thử|Chỉ ảnh bìa|Chỉ tên nhóm trưởng
Vì sao quy trình có thể quay lại bước trước?|Phản hồi thử nghiệm giúp phát hiện điểm cần sửa|Vì mọi thiết kế phải thất bại|Để không hoàn thành
Thay vật liệu sau thử nghiệm cần xem xét gì?|Ảnh hưởng đến các tiêu chí và thử lại|Chỉ màu mới|Không cần kiểm tra
Khi báo cáo, kết quả chưa đo nên được ghi thế nào?|Chưa có dữ liệu, cần thử|Tự điền số đẹp|Lấy số nhóm khác
`);
add('Dự án: Thiết kế hệ thống tưới cây tự động','Hệ thống tưới mô hình nhận độ ẩm đất, xử lí tín hiệu và điều khiển bơm theo yêu cầu. Thiết kế cần tiêu chí độ ẩm, lượng nước, kinh phí, an toàn và sử dụng; thử cả đất khô/đủ ẩm, kiểm tra rò nước và cải tiến ngưỡng.','Vẽ sơ đồ khối và bảng thử cho mô hình tưới; chỉ dùng bộ học tập phù hợp dưới giám sát, tách nước khỏi bộ phận điện và không tự đấu điện gia dụng.',`
Đầu vào cần theo dõi của hệ thống tưới là gì?|Độ ẩm đất theo yêu cầu cây|Chỉ màu chậu|Chỉ tên người trồng
Phụ tải tạo việc tưới trong mô hình thường là gì?|Bơm hoặc cơ cấu cấp nước phù hợp|Chỉ cảm biến|Chỉ bảng tên
Đất đủ ẩm nhưng bơm vẫn chạy cần kiểm tra gì?|Ngưỡng, tín hiệu và logic điều khiển|Chỉ màu dây|Chỉ tên dự án
Một tiêu chí tiết kiệm nước có thể đánh giá bằng gì?|Lượng nước dùng và đáp ứng độ ẩm|Chỉ kích thước ảnh|Chỉ số thành viên
Vì sao cần thử cả trạng thái khô và đủ ẩm?|Kiểm tra bật và dừng theo điều kiện|Chỉ để có nhiều ảnh|Vì cảm biến không có tín hiệu
Nước rò gần bộ phận điện phải xử lí thế nào?|Dừng thử và báo giáo viên để kiểm tra an toàn|Cho chạy tiếp|Dùng tay ướt sửa dây
Dự toán dự án cần những dữ liệu nào?|Danh mục, số lượng và đơn giá có nguồn|Chỉ tổng tiền đoán|Chỉ màu hộp
Các cây có nhu cầu nước khác nhau có nhất thiết dùng cùng ngưỡng không?|Không, cần căn cứ nhu cầu và thử phù hợp|Luôn cùng ngưỡng|Chỉ theo tên chậu
Thêm tưới tay dự phòng nên xem xét tiêu chí gì?|Khả năng sử dụng khi mô hình trục trặc|Chỉ làm mô hình đẹp|Không liên quan thiết kế
Báo cáo cuối cần phân biệt điều gì?|Kết quả đã thử và đề xuất chưa kiểm chứng|Mọi dự đoán đều là kết quả|Chỉ giữ số liệu đạt
`);
