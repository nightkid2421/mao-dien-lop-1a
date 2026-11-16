// Original, lesson-specific learning checks and practical briefs mapped to KNTT.
const source={6:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492301600',7:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492520395',8:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492527352',9:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-mi-thuat.4492533181'};
export const secondaryArtBanks={6:{art:[]},7:{art:[]},8:{art:[]},9:{art:[]}};
const themes={6:['Xây dựng ý tưởng trong sáng tác mĩ thuật','Ngôi nhà yêu thương','Hoạt động trong trường học','Mĩ thuật thời kì tiền sử','Trò chơi dân gian','Sắc màu lễ hội','Cuộc sống thường ngày','Mĩ thuật thời kì cổ đại'],7:['Mĩ thuật thế giới thời kì trung đại','Vẻ đẹp di tích','Yếu tố dân tộc trong mĩ thuật','Vẻ đẹp trong tác phẩm hội họa','Hiện thực cuộc sống trong sáng tạo mĩ thuật','Tạo hình ngôi nhà','Sum họp gia đình','Mĩ thuật Việt Nam thời kì trung đại'],8:['Hình tượng con người trong mĩ thuật','Vẻ đẹp trong nghệ thuật truyền thống','Niềm vui, hạnh phúc','Mĩ thuật thế giới thời kì hiện đại','Vẻ đẹp trong lao động','Giao thông công cộng trong sáng tạo mĩ thuật','Mĩ thuật Việt Nam thời kì hiện đại','Hướng nghiệp'],9:['Cuộc sống muôn màu','Nghệ thuật đương đại thế giới','Thiết kế mĩ thuật sách','Cảm hứng trong sáng tác mĩ thuật','Vẻ đẹp của nguyên mẫu','Nghệ thuật múa rối','Mĩ thuật đương đại Việt Nam','Hướng nghiệp']};
function add(g,title,note,activity,text){const n=secondaryArtBanks[g].art.length+1,rows=text.trim().split('\n').map(x=>x.split('|'));if(rows.length!==10||rows.some(r=>r.length!==4))throw Error(`${g}/${n}`);secondaryArtBanks[g].art.push({id:`art-${g}-${n}`,title:`Bài ${n}. ${title}`,chapter:`Chủ đề ${Math.ceil(n/2)}. ${themes[g][Math.floor((n-1)/2)]}`,summary:note,activity,sourceUrl:source[g],sourceUnits:[String(n)],rows,rubric:['Thể hiện đúng nội dung và đặc điểm tạo hình của bài','Lựa chọn bố cục, vật liệu và kĩ thuật phù hợp','Giải thích lựa chọn, tự đánh giá và điều chỉnh sản phẩm']});}
add(6,'Một số thể loại mĩ thuật','Mĩ thuật tạo hình gồm hội họa, đồ họa tranh in và điêu khắc. Mĩ thuật ứng dụng gắn hình thức với công năng như thiết kế đồ họa, thời trang và sản phẩm. Phân biệt bằng cách tạo hình, không gian và mục đích sử dụng.','Phân loại sáu hình ảnh tác phẩm hoặc sản phẩm có ghi nguồn; thử một phác họa phẳng và một hình khối nhỏ.',`
Tranh vẽ bằng màu trên mặt phẳng thuộc thể loại nào?|Hội họa|Kiến trúc duy nhất|Điêu khắc tượng tròn
Tượng có thể quan sát nhiều phía thuộc thể loại nào?|Điêu khắc|Tranh in|Thiết kế chữ
Tạo nhiều bản từ một bản khắc thuộc thể loại nào?|Đồ họa tranh in|Tranh sơn dầu duy nhất|Nhiếp ảnh không dùng máy
Thiết kế áo chú ý cả hình thức và việc mặc thuộc nhóm nào?|Mĩ thuật ứng dụng|Chỉ mĩ thuật tiền sử|Không thuộc mĩ thuật
Điểm khác nổi bật của tượng tròn so với tranh là gì?|Có khối ba chiều|Không dùng hình dạng|Không có vật liệu
Một logo cửa hàng thuộc lĩnh vực nào?|Thiết kế đồ họa|Địa chất|Hóa học
Vì sao ghế đẹp nhưng không ngồi được chưa đáp ứng thiết kế sản phẩm?|Chưa bảo đảm công năng|Vì màu luôn sai|Vì mọi ghế phải cùng kiểu
Bức tranh in nhiều bản có còn là sản phẩm mĩ thuật không?|Có, kĩ thuật in là một cách tạo hình|Không vì phải có duy nhất một bản|Không vì dùng bản khắc
Phù điêu khác tượng tròn ở yếu tố nào?|Hình khối gắn trên một nền|Không có hình khối nào|Luôn làm bằng giấy
Khi phân loại sản phẩm, căn cứ nào phù hợp nhất?|Cách thể hiện và mục đích sử dụng|Chỉ giá bán|Chỉ tên người sở hữu
`);
add(6,'Xây dựng ý tưởng trong sáng tác theo chủ đề','Ý tưởng bắt đầu từ quan sát, trải nghiệm và chủ đề. Sơ đồ ý tưởng chọn hình ảnh, cảm xúc và chất liệu; phác thảo thử hình chính phụ, bố cục và màu trước làm sản phẩm hoàn chỉnh.','Chọn một chủ đề gần gũi, lập sơ đồ ba hướng ý tưởng và hai bố cục nhỏ, giải thích phương án được chọn.',`
Bước nào giúp có tư liệu cho chủ đề sân trường?|Quan sát hoạt động và ghi hình ảnh phù hợp|Chọn màu ngẫu nhiên rồi bỏ chủ đề|Chép bất kì tranh nào
Phác thảo có vai trò gì?|Thử và điều chỉnh ý tưởng|Bắt buộc là bản hoàn chỉnh duy nhất|Thay thế mọi quan sát
Sơ đồ ý tưởng nên liên kết điều gì?|Chủ đề, hình ảnh, cảm xúc và cách thể hiện|Chỉ giá giấy|Chỉ số trang sách
Vẽ chủ đề tình bạn, hình ảnh nào làm rõ nội dung?|Hai bạn giúp nhau học hoặc chơi|Một con số không liên quan|Sao chép nhãn hàng
Hình chính trong bố cục có nhiệm vụ gì?|Tập trung nội dung cần nhấn mạnh|Luôn nhỏ nhất|Luôn nằm ngoài tranh
Vì sao nên thử vài bố cục nhỏ?|So sánh cách sắp xếp trước hoàn thiện|Để mọi bố cục giống hệt|Để không cần chọn ý tưởng
Tham khảo tranh người khác cần làm gì?|Ghi nguồn và phát triển cách thể hiện riêng|Nhận toàn bộ là của mình|Xóa chữ kí rồi chép
Chủ đề lễ hội nhưng tranh không có dấu hiệu lễ hội nên sửa gì?|Bổ sung hình ảnh gắn nội dung đã chọn|Chỉ tăng khổ giấy|Bỏ mọi nhân vật
Chọn chất liệu nên dựa vào điều gì?|Ý tưởng, khả năng thực hiện và tính an toàn|Chỉ chất đắt nhất|Chỉ vật nặng nhất
Sau góp ý, điều chỉnh ý tưởng có làm mất sáng tạo không?|Không, có thể làm ý tưởng rõ hơn|Có trong mọi trường hợp|Chỉ khi đổi bút
`);
add(6,'Tạo hình ngôi nhà','Quan sát ngôi nhà theo hình khối chính như hộp, trụ, mái tam giác và các bộ phận. Mô hình cần tương quan kích thước, liên kết chắc và phù hợp vật liệu; trang trí làm rõ đặc điểm ngôi nhà.','Tạo mô hình ngôi nhà từ bìa sạch, phác hình khối trước, thử độ đứng vững và trình bày điểm đặc trưng.',`
Mô hình ngôi nhà là sản phẩm không gian nào?|Ba chiều|Chỉ đường thẳng|Chỉ một điểm
Khối hộp thường dùng diễn tả phần nào?|Thân nhà|Bầu trời|Ánh nắng
Trước cắt bìa làm nhà nên làm gì?|Phác kích thước và các mặt|Dán ngẫu nhiên mọi mảnh|Sơn kín rồi mới nghĩ cấu trúc
Cửa quá lớn so thân nhà làm yếu tố nào chưa hợp lí?|Tương quan tỉ lệ|Độ dài ngày|Nhiệt độ giấy
Mái nhà cần gắn với thân như thế nào?|Chắc và phù hợp kiểu nhà|Chỉ đặt hờ nếu trưng bày lâu|Gắn lệch không kiểm tra
Vì sao nên làm đế mô hình phù hợp?|Tăng độ ổn định khi trưng bày|Để nhà thành tranh phẳng|Để dùng nhiều keo nhất
Muốn thể hiện nhà sàn, chi tiết nào quan trọng?|Sàn nâng cao trên hệ cột|Chỉ cửa kính cao tầng|Không có nền và cột
Chọn vật liệu tái sử dụng cần kiểm tra gì?|Sạch, an toàn và đủ bền|Càng sắc càng tốt|Chỉ màu vỏ hộp
Màu cửa khác màu tường có thể giúp gì?|Làm rõ bộ phận và điểm nhấn|Làm tăng kích thước thật|Thay thế liên kết kết cấu
Khi mô hình nghiêng dễ đổ, nên ưu tiên sửa gì?|Đế và phân bố khối|Chỉ thêm họa tiết nhỏ|Chỉ đổi tên nhà
`);
add(6,'Thiết kế quà lưu niệm','Quà lưu niệm gợi nhớ một nơi hoặc sự kiện bằng hình tượng tiêu biểu. Thiết kế kết hợp ý nghĩa, người nhận, kích thước, chất liệu và công dụng; thử mẫu để bảo đảm nhận diện và độ bền.','Thiết kế một món lưu niệm nhỏ về ngôi nhà hoặc địa phương, làm mẫu và viết lời giới thiệu ý nghĩa hình tượng.',`
Quà lưu niệm có chức năng ý nghĩa nổi bật nào?|Gợi nhớ nơi chốn hoặc sự kiện|Luôn thay mọi đồ dùng|Chỉ để cân khối lượng
Chọn biểu tượng địa phương nên ưu tiên gì?|Đặc điểm tiêu biểu có thể nhận ra|Hình bất kì không liên quan|Chỉ mẫu đang đắt
Móc khóa cần kiểm tra điểm nào ngoài trang trí?|Mối nối và độ bền|Chỉ màu mặt sau|Chỉ ảnh chụp
Vì sao hình trên quà nhỏ cần giản lược?|Để nhận diện rõ ở kích thước nhỏ|Để mất hết đặc trưng|Để không cần bố cục
Người nhận là trẻ nhỏ, nên tránh gì?|Cạnh sắc và chi tiết dễ rơi nuốt|Màu dễ nhận biết|Vật liệu sạch
Phác thảo quà lưu niệm giúp xác định gì?|Hình dáng, vị trí biểu tượng và vật liệu|Chỉ giá chuyển phát|Số người trong lớp
Sao chép logo có bảo hộ để bán quà tùy ý có phù hợp không?|Không, cần tôn trọng quyền sử dụng|Có vì đồ nhỏ|Có nếu đổi một nét
Quà dễ hỏng ngay khi cầm nên cải thiện gì?|Kết cấu và vật liệu|Chỉ lời quảng cáo|Chỉ đổi tên
Bao gói quà nên làm gì?|Bảo vệ sản phẩm và hỗ trợ thông tin|Che kín mọi nội dung cần biết|Nặng hơn quà càng tốt
Đánh giá thiết kế cần xem những mặt nào?|Ý nghĩa, thẩm mĩ và sử dụng|Chỉ giá cao|Chỉ độ bóng
`);
add(6,'Tạo hình hoạt động trong nhà trường','Diễn tả hoạt động trường học cần quan sát dáng người, hành động và quan hệ nhóm. Bố cục có hình chính phụ, trước sau, tương quan kích thước; chi tiết đồ dùng và bối cảnh giúp nhận ra hoạt động.','Chọn một hoạt động thật ở trường, ghi ba dáng người và tạo tranh hoặc mô hình nhóm thể hiện hành động rõ.',`
Tranh giờ ra chơi cần chú ý yếu tố nào để thấy hoạt động?|Dáng người và tương tác|Chỉ màu tường|Chỉ tên trường
Người cúi nhặt bóng khác người đứng yên ở đâu?|Trục thân và vị trí tay chân|Mọi bộ phận giống hệt|Chỉ màu tóc
Vẽ hoạt động học nhóm, bố cục nào làm rõ quan hệ?|Các bạn cùng hướng vào nhiệm vụ chung|Mọi người quay khỏi nhau vô lí|Không có học sinh
Hình người phía xa thường được diễn tả thế nào so người gần?|Nhỏ hơn theo điểm nhìn|Luôn to hơn|Luôn bằng cả khổ giấy
Vì sao cần phác dáng nhanh trước chi tiết?|Giữ chuyển động và tỉ lệ chung|Để bỏ hành động|Để không cần quan sát
Hình chính bị nhiều đồ phụ che kín nên sửa gì?|Sắp xếp lại điểm nhấn và khoảng trống|Thêm chi tiết che nữa|Chỉ đổi bút
Đồ vật nào giúp nhận ra giờ thể dục?|Bóng, sân và dụng cụ phù hợp|Bếp nấu gia đình|Biển số xe
Màu sắc trong tranh hoạt động có vai trò gì?|Tạo cảm xúc và làm rõ nhóm hình|Chỉ tô kín mọi chỗ cùng màu|Thay thế hoàn toàn bố cục
Muốn thể hiện chạy nên quan sát gì?|Tư thế nghiêng thân, nhịp tay chân|Chỉ tai người|Chỉ nền trời
Nhận xét sản phẩm nên dựa yếu tố nào?|Mức rõ hoạt động và cách tổ chức hình|Chỉ bạn vẽ có nổi tiếng không|Chỉ số màu đã dùng
`);
add(6,'Thiết kế đồ chơi','Đồ chơi kết hợp tạo hình với cách chơi. Xác định người chơi, vật liệu, chuyển động và cấu tạo trước làm mẫu; thử trong điều kiện an toàn, sửa phần khó thao tác hoặc liên kết yếu.','Làm một đồ chơi đơn giản từ bìa sạch, mô tả luật chơi và kiểm tra ba tiêu chí an toàn, dễ dùng, bền.',`
Thiết kế đồ chơi bắt đầu bằng câu hỏi nào?|Ai chơi và chơi như thế nào?|Màu nào đắt nhất?|Keo nào dùng nhiều nhất?
Đồ chơi có bánh xe cần kiểm tra gì?|Trục quay và khoảng hở|Chỉ hình trang trí|Chỉ tên nhãn
Vì sao đồ chơi trẻ nhỏ không dùng chi tiết nhọn?|Tránh gây thương tích|Để khó cầm hơn|Để luôn có màu đỏ
Vật liệu tái dùng cho đồ chơi cần tính chất gì?|Sạch và an toàn|Dính hóa chất lạ|Gỉ sắc
Làm mẫu trước giúp phát hiện điều gì?|Lỗi cấu tạo và thao tác chơi|Mọi đáp án thi|Tên người mua
Đồ chơi đẹp nhưng không thực hiện được luật chơi thiếu gì?|Công năng|Màu bóng|Chữ kí
Bộ phận hay rơi khi chơi cần sửa gì?|Mối ghép và độ chắc|Chỉ tô màu|Chỉ đổi bao bì
Màu tương phản trên quân chơi có lợi gì?|Dễ phân biệt khi thao tác|Tăng trọng lượng|Làm đồ chơi tự chuyển động
Vì sao cần thử với người dùng phù hợp?|Biết mức dễ dùng và an toàn thực tế|Để bỏ qua luật chơi|Để không cần quan sát
Hướng dẫn đồ chơi nên thế nào?|Ngắn rõ, đúng thao tác và cảnh báo cần thiết|Cố tình khó hiểu|Chỉ có hình không liên quan
`);
add(6,'Mĩ thuật thế giới thời kì tiền sử','Di sản tiền sử gồm hình vẽ trên vách hang, khắc đá, tượng nhỏ và đồ dùng trang trí. Hình động vật, con người được thể hiện bằng nét và mảng; quan sát di sản theo hình tượng, chất liệu và bối cảnh thay vì phán đoán tùy ý.','Quan sát ảnh di sản tiền sử có nguồn, ghi hình tượng và kĩ thuật; tạo một bản mô phỏng bằng giấy, không tác động di tích thật.',`
Tranh hang động thuộc dạng bề mặt nào?|Vách hang hoặc đá|Màn hình điện tử cổ đại|Giấy in công nghiệp
Hình tượng thường gặp trong nhiều tranh tiền sử là gì?|Động vật và hoạt động con người|Tàu điện hiện đại|Máy bay phản lực
Nét bao quanh động vật giúp thể hiện gì?|Dáng và đặc điểm hình|Ngày giờ chính xác|Tên tác giả chắc chắn
Vì sao cần biết nơi tìm thấy di sản?|Hiểu bối cảnh và nguồn tư liệu|Để tự xác định mọi niên đại|Để không cần nhìn hình
Mô phỏng di sản nên làm trên đâu?|Vật liệu học tập riêng|Vẽ thêm lên di tích thật|Khắc vào hiện vật bảo tàng
Màu đất tự nhiên gợi liên hệ chất liệu nào?|Khoáng chất và vật liệu tự nhiên|Sơn nhựa tổng hợp bắt buộc|Màn LED
Tượng nhỏ tiền sử cho thấy loại tạo hình nào?|Hình khối ba chiều|Chỉ văn bản in|Chỉ âm thanh
Khi thấy hình thú cách điệu, có nên chê vì không giống ảnh chụp không?|Không, cần xét cách thể hiện và bối cảnh|Có vì chỉ ảnh chụp có giá trị|Có vì nét đơn giản không là mĩ thuật
Phân tích di sản nên phân biệt điều gì?|Đặc điểm quan sát được và suy đoán|Mọi suy đoán đều sự thật|Chỉ cảm giác người xem
Vì sao cần giữ gìn tranh hang động?|Là tư liệu văn hóa dễ tổn hại|Có thể vẽ lại nên không cần giữ|Chỉ vì hang luôn mới
`);
add(6,'Mĩ thuật Việt Nam thời kì tiền sử','Mĩ thuật tiền sử ở Việt Nam được tìm hiểu qua di vật khảo cổ, hình khắc và đồ gốm trang trí. Nét, chấm, nhịp lặp và hình người hay thú cho thấy hoạt động tạo hình sớm; nhận xét phải dựa hiện vật và thông tin nguồn.','Tìm ảnh một di vật tiền sử Việt Nam từ bảo tàng hoặc sách, mô tả họa tiết và tạo dải trang trí lấy cảm hứng có ghi nguồn.',`
Tư liệu nào phù hợp tìm hiểu mĩ thuật tiền sử Việt Nam?|Di vật khảo cổ có thông tin nguồn|Quảng cáo điện thoại|Ảnh ghép không rõ xuất xứ
Hoa văn lặp trên đồ gốm tạo yếu tố nào?|Nhịp điệu trang trí|Tốc độ chuyển động thật|Âm thanh
Chấm và nét khắc là những yếu tố gì?|Yếu tố tạo hình|Đơn vị tiền tệ|Tên niên đại
Vì sao không tự ghi một hiện vật là tiền sử chỉ vì cũ?|Cần căn cứ khảo cổ và nguồn xác định|Mọi vật cũ đều tiền sử|Màu nâu quyết định niên đại
Mô phỏng họa tiết gốm trên giấy cần chú ý gì?|Nét, khoảng cách và nhịp lặp|Chỉ tô kín bằng đen|Chỉ độ nặng giấy
Đồ gốm trang trí kết hợp những mặt nào?|Công dụng và tạo hình|Chỉ tên người xem|Chỉ thời tiết
Khi chia sẻ hình hiện vật cần kèm gì?|Tên, nguồn và thông tin xác minh được|Niên đại tự đoán|Tên người chụp bất kì
Vì sao không sờ hoặc tô thêm hiện vật?|Có thể gây hư hại di sản|Tô thêm luôn bảo tồn tốt|Hiện vật không bị tác động
So sánh hai họa tiết nên dựa gì?|Cấu trúc nét và cách sắp xếp|Chỉ số lượt thích|Chỉ giá vé bảo tàng
Dải hoa văn có khoảng cách đều gợi cảm giác gì?|Nhịp nhàng và liên tục|Không có tổ chức|Chắc chắn là ảnh chụp
`);
add(6,'Sáng tạo mĩ thuật với trò chơi dân gian','Trò chơi dân gian gợi đề tài qua dụng cụ, luật chơi và dáng người tương tác. Chọn khoảnh khắc tiêu biểu, tổ chức nhóm chính phụ và nhịp chuyển động để người xem nhận ra trò chơi.','Vẽ hoặc tạo hình một trò chơi dân gian đã tìm hiểu; diễn tả ít nhất hai dáng khác nhau và dụng cụ đúng trò chơi.',`
Tranh kéo co cần dấu hiệu hình ảnh nào rõ nhất?|Hai nhóm kéo dây đối nhau|Mọi người cầm sách|Chỉ có một chiếc bàn
Dáng người kéo co thường gợi lực theo cách nào?|Nghiêng thân và kéo tay về phía nhóm|Đứng thẳng buông tay|Nằm ngủ
Chơi ô ăn quan được nhận biết bằng gì?|Bàn ô và các quân chơi|Khung thành bóng đá|Vợt cầu lông
Vì sao nên biết luật trò chơi trước khi vẽ?|Diễn tả hành động và vị trí đúng|Để khỏi cần quan sát|Để mọi trò giống nhau
Nhịp lặp dáng người trong nhóm tạo gì?|Cảm giác chuyển động và liên kết|Tăng khối lượng tranh|Làm hình biến mất
Nhân vật chính bị đẩy ra mép tranh có thể cần sửa gì?|Cân bằng và điểm nhấn bố cục|Chỉ thay chữ kí|Chỉ đổi giấy
Màu áo hai đội khác nhau giúp gì?|Phân biệt nhóm tham gia|Thay đổi luật chơi thật|Làm người chạy nhanh hơn
Chi tiết nào nên giản lược nếu làm rối tranh?|Chi tiết phụ không phục vụ hành động chính|Mọi nhân vật chính|Dụng cụ nhận diện trò chơi
Tạo mô hình trò chơi cần chú ý thêm gì so tranh?|Độ đứng vững và liên kết khối|Chỉ màu nền|Chỉ nét viền
Giới thiệu sản phẩm nên nêu gì?|Tên trò, khoảnh khắc và cách tạo hình|Chỉ số tiền mua màu|Chỉ tên bạn bên cạnh
`);
add(6,'Thiết kế thiệp chúc mừng','Thiệp kết hợp lời chúc với hình ảnh cho người nhận và dịp cụ thể. Chữ có thứ bậc dễ đọc, hình và khoảng trống cân đối; gấp dán đúng chiều mở và kiểm tra bố cục khi đóng mở.','Thiết kế thiệp cho một dịp xác định, thử mặt ngoài và trong, viết lời chúc phù hợp rồi kiểm tra khả năng đọc.',`
Thông tin nào cần xác định đầu tiên khi làm thiệp?|Dịp chúc và người nhận|Số tầng nhà|Loại máy bay
Lời chúc trên thiệp cần thế nào?|Phù hợp, rõ và dễ đọc|Càng nhỏ càng tốt|Không liên quan dịp
Khoảng trống trong thiệp có tác dụng gì?|Giúp hình chữ thoáng và có thứ bậc|Luôn là lỗi chưa tô|Làm chữ biến mất
Thiệp gấp cần kiểm tra yếu tố nào?|Chiều mở và vị trí chữ|Chỉ trọng lượng bàn|Chỉ màu bút
Chữ nhạt trên nền nhạt khó đọc, nên sửa gì?|Tăng tương phản chữ nền|Thêm nhiều chữ nhỏ|Xóa hết lời chúc
Hình nổi trong thiệp cần điều kiện nào?|Gấp mở được và mối dán chắc|Luôn chặn thiệp mở|Cạnh sắc để nổi bật
Vì sao lời chúc nên ngắn vừa đủ?|Tập trung thông điệp và bố cục|Để không ai hiểu|Để tránh mọi chữ
Thiệp sinh nhật nên có dấu hiệu nào phù hợp?|Hình và lời gắn ngày sinh người nhận|Biển cấm giao thông bất kì|Thông tin hoàn toàn sai
Gắn vật nặng lên giấy mỏng có nguy cơ gì?|Rách hoặc cong thiệp|Luôn bền hơn|Không ảnh hưởng kết cấu
Đánh giá thiệp cần xem gì?|Ý nghĩa, hình thức và khả năng sử dụng|Chỉ độ đắt giấy|Chỉ số kim tuyến
`);
add(6,'Hoà sắc trong tranh chủ đề lễ hội','Hòa sắc là quan hệ màu tạo thống nhất và cảm xúc. Lễ hội có thể gợi qua trang phục, cờ, nhạc cụ và nhóm người; chọn gam màu chủ đạo, điểm nhấn và tương phản phù hợp nội dung thay vì dùng mọi màu ngang nhau.','Vẽ phác tranh một lễ hội đã tìm hiểu, thử hai gam màu rồi chọn hòa sắc làm rõ không khí và nhân vật chính.',`
Hòa sắc nói đến điều gì?|Quan hệ phối hợp các màu|Số lượng bàn ghế|Độ dày giấy
Gam nóng thường gồm nhóm màu nào?|Đỏ cam vàng|Chỉ xanh lam|Chỉ đen trắng
Muốn gợi không khí rộn ràng có thể dùng gì?|Màu chủ đạo tươi và nhịp hình phù hợp|Mọi màu xám bắt buộc|Không có lựa chọn tạo hình
Vì sao cần màu chủ đạo?|Tạo thống nhất toàn tranh|Để mọi điểm có độ nổi như nhau|Để không cần hình
Điểm nhấn màu nên đặt ở đâu?|Vị trí làm rõ nội dung chính|Mọi chỗ đều giống nhau|Chỉ ngoài khổ tranh
Trang phục lễ hội giúp người xem nhận điều gì?|Bối cảnh và đặc điểm văn hóa|Niên đại chính xác mọi lúc|Tốc độ âm thanh
Màu tương phản dùng quá nhiều ngang nhau có thể gây gì?|Rối và thiếu trọng tâm|Luôn tăng sự thống nhất|Làm giấy dày hơn
Thử màu trên giấy nhỏ trước giúp gì?|So sánh hòa sắc|Thay đổi tên lễ hội|Tăng kích thước người thật
Nếu nền lấn át nhân vật chính nên làm gì?|Điều chỉnh sắc độ và tương phản|Chỉ thêm chi tiết nền|Bỏ nhân vật chính
Khi lấy cảm hứng lễ hội dân tộc khác nên làm gì?|Tìm hiểu và thể hiện tôn trọng đặc trưng|Tự gán biểu tượng sai|Dùng mọi họa tiết không phân biệt
`);
add(6,'Màu sắc lễ hội trong thiết kế lịch treo tường','Lịch treo tường cần kết hợp hình trang trí với bảng ngày tháng chính xác. Màu lễ hội tạo không khí nhưng không làm giảm khả năng đọc; thứ bậc tên tháng, ngày và vùng hình phải rõ.','Thiết kế một trang lịch có hình lễ hội; dùng dữ liệu lịch đúng năm, kiểm tra thứ ngày và khả năng đọc từ xa.',`
Ngoài hình đẹp, lịch phải bảo đảm điều gì?|Ngày tháng chính xác và dễ đọc|Chỉ dùng thật nhiều màu|Không cần số
Tên tháng và các số ngày nên có quan hệ nào?|Thứ bậc rõ ràng|Cùng dày đặc không khoảng cách|Che nhau càng tốt
Màu lễ hội trong lịch có nhiệm vụ gì?|Tạo sắc thái và điểm nhấn|Thay thế thông tin ngày|Làm năm tự đổi
Vì sao không đặt hình đậm sau số nhỏ?|Có thể giảm khả năng đọc|Làm số chính xác hơn|Làm tháng dài hơn
Lịch đúng năm cần kiểm tra gì?|Thứ bắt đầu và số ngày mỗi tháng|Chỉ tên họa sĩ|Chỉ khổ giấy
Trang lịch treo tường nên tính yếu tố sử dụng nào?|Khoảng cách nhìn và chỗ treo|Chỉ cách gấp thành máy bay|Chỉ số người xem
Tô màu ngày đặc biệt giúp gì?|Nhận ra thông tin cần chú ý|Làm ngày đó kéo dài|Xóa các ngày còn lại
Phần hình và phần lịch cần sắp xếp thế nào?|Cân đối và không cản nhau|Hình che hết bảng ngày|Bảng ngày đảo ngược tùy ý
Vì sao thử in hoặc xem kích thước thật?|Kiểm tra chữ số có đọc được|Để đổi số ngày trong năm|Để không cần bố cục
Nhận xét lịch nên xét những mặt nào?|Thẩm mĩ, thông tin và công năng|Chỉ số màu|Chỉ giá keo
`);
add(6,'Sáng tạo mĩ thuật với hình ảnh trong cuộc sống','Sinh hoạt thường ngày cung cấp hình người, đồ vật và cảnh vật cho sáng tác. Quan sát chọn đặc điểm tiêu biểu, chuyển thành hình mảng và bố cục; sáng tạo có thể giản lược hay biến đổi nhưng cần rõ ý tưởng.','Ghi chép một cảnh sinh hoạt gần gũi rồi làm tranh hoặc sản phẩm tạo hình thể hiện khoảnh khắc và cảm xúc của em.',`
Hình ảnh nào phù hợp đề tài cuộc sống thường ngày?|Bữa cơm, chợ, đi học hoặc lao động|Chỉ hình không liên quan|Chỉ số seri máy
Quan sát trước sáng tác giúp gì?|Có chi tiết và dáng đáng tin cậy|Làm mọi tác phẩm giống ảnh|Loại bỏ ý tưởng
Giản lược hình có nghĩa gì?|Giữ đặc điểm chính, bỏ chi tiết không cần|Xóa mọi đặc điểm|Chỉ dùng một chấm
Chọn khoảnh khắc tiêu biểu để làm gì?|Tập trung nội dung câu chuyện|Đưa mọi thời điểm vào cùng chỗ|Tránh có nhân vật
Người gần che một phần người xa gợi điều gì?|Quan hệ trước sau|Cả hai cùng một mặt phẳng tuyệt đối|Người xa biến mất thật
Đồ vật quen thuộc có thể thành ý tưởng mới bằng cách nào?|Đổi bố cục, chất liệu hoặc cách nhìn|Chỉ chép nguyên không suy nghĩ|Không thể sáng tạo từ đời thường
Muốn gợi buổi sáng yên tĩnh cần cân nhắc gì?|Ánh sáng, màu và nhịp bố cục|Chỉ khối lượng giấy|Chỉ tên tác giả
Nhân vật nhìn về vật chính có thể giúp gì?|Dẫn mắt tới nội dung|Xóa không gian|Làm mọi vật bằng nhau
Vì sao không cần vẽ hết chi tiết đã thấy?|Cần chọn lọc phục vụ ý tưởng|Vì mọi chi tiết vô ích|Vì không được quan sát
Giới thiệu sản phẩm nên giải thích gì?|Cảnh chọn, cảm xúc và cách thể hiện|Chỉ bút hãng nào|Chỉ ngày mua vở
`);
add(6,'Thiết kế thời gian biểu','Thời gian biểu là thiết kế thông tin phục vụ sinh hoạt. Chia khung thời gian, hoạt động, biểu tượng và màu rõ ràng; dữ liệu thực tế, chữ đọc được và phân nhóm giúp theo dõi nhanh.','Thiết kế thời gian biểu một tuần, phân nhóm học nghỉ vận động bằng màu và biểu tượng; kiểm tra không chồng lịch.',`
Mục đích chính của thời gian biểu là gì?|Theo dõi và tổ chức hoạt động|Chỉ trang trí trống|Thay thế mọi việc học
Cột hoặc hàng cần thể hiện gì?|Mốc thời gian và hoạt động|Chỉ màu tùy ý|Chỉ giá giấy
Hai hoạt động cùng lúc không thể làm song song cần sửa gì?|Sắp xếp lại thời gian|Chỉ tô thêm màu|Xóa tên ngày
Màu phân nhóm học và nghỉ giúp gì?|Đọc nhanh loại hoạt động|Tăng thời gian thật|Thay đổi số ngày
Vì sao chữ phải đủ lớn?|Dễ xem khi sử dụng|Để chứa ít thông tin sai|Để không cần bảng
Biểu tượng giấc ngủ nên dùng thế nào?|Nhất quán cho cùng loại hoạt động|Mỗi ô cùng nghĩa nhưng đổi ngẫu nhiên|Che toàn bộ giờ
Khoảng nghỉ trong thời gian biểu có vai trò gì?|Hỗ trợ lịch sinh hoạt cân đối|Luôn là thời gian bỏ phí|Không cần với học sinh
Thông tin nào làm thời gian biểu thiếu công năng?|Giờ và ngày ghi sai|Màu hài hòa|Chữ rõ
Trước trang trí nên làm gì?|Hoàn thiện dữ liệu và khung bố cục|Dán kín mọi ô|Chọn kim tuyến trước giờ
Thử dùng thời gian biểu một tuần giúp gì?|Phát hiện lịch chưa hợp lí để điều chỉnh|Chứng minh không cần sửa|Làm tăng số giờ mỗi ngày
`);
add(6,'Mĩ thuật thế giới thời kì cổ đại','Mĩ thuật cổ đại có kiến trúc, tượng, phù điêu, tranh và đồ dùng trang trí gắn đời sống, tín ngưỡng và quyền lực. Phân tích hình khối, chất liệu, cách tổ chức hình và công dụng; phân biệt thông tin xác minh với suy đoán.','Chọn hai ảnh di sản cổ đại có nguồn, so sánh hình thức và vật liệu; tạo phác họa một chi tiết với chú thích rõ.',`
Kim tự tháp là ví dụ nổi bật loại hình nào?|Kiến trúc|Tranh in giấy hiện đại|Thiết kế website
Phù điêu trên tường khác tượng tròn thế nào?|Gắn hình khối với nền|Không có hình tượng|Luôn làm bằng vải
Di sản cổ đại cần được xem trong bối cảnh nào?|Văn hóa và đời sống thời kì đó|Chỉ giá bán hiện tại|Chỉ sở thích người chụp
Chất liệu đá giúp tìm hiểu điều gì?|Cách tạo hình và độ bền công trình|Tên tác giả chắc chắn|Màu áo người xem
Vì sao không so mọi tượng cổ với ảnh chụp để chê sai?|Cách thể hiện có quy ước và ý nghĩa riêng|Tượng không phải mĩ thuật|Ảnh chụp luôn là chuẩn duy nhất
Hình nhân vật lớn hơn hẳn nhóm khác có thể biểu đạt gì?|Vai trò hoặc mức quan trọng theo quy ước|Chiều cao thật chắc chắn|Không có dụng ý nào
Mô phỏng di sản nên làm gì?|Tôn trọng đặc trưng và ghi nguồn|Nhận là hiện vật thật|Tự khắc thêm lên di tích
So sánh hai công trình nên chú ý gì?|Khối, cấu trúc, vật liệu và công dụng|Chỉ số lượt thích|Chỉ giá vé
Hoa văn trên đồ dùng cổ cho thấy điều gì?|Nhu cầu thẩm mĩ gắn vật dụng|Không có đời sống văn hóa|Chỉ là vết bẩn
Vì sao cần bảo tồn di sản cổ đại?|Lưu giá trị lịch sử và tạo hình|Vì có thể thay mới hoàn toàn|Chỉ để bán vật liệu
`);
add(6,'Mĩ thuật Việt Nam thời kì cổ đại','Di sản cổ đại Việt Nam được tìm hiểu qua đồ đồng, đồ gốm, hình trang trí và hiện vật khảo cổ. Hoa văn hình học, chim, người hay hoạt động cộng đồng có nhịp tổ chức; việc mô phỏng cần chọn lọc và ghi nguồn.','Quan sát ảnh trống đồng hoặc hiện vật cổ có nguồn bảo tàng, phác một dải hoa văn và tạo sản phẩm giấy lấy cảm hứng.',`
Trống đồng gợi loại chất liệu nào?|Kim loại đồng và hợp kim phù hợp|Nhựa công nghiệp|Giấy báo
Vòng hoa văn lặp trên mặt trống tạo gì?|Nhịp điệu và tổ chức hướng tâm|Không gian không có trật tự|Âm thanh ghi âm
Hình chim và người trên hiện vật giúp tìm hiểu gì?|Hình tượng và sinh hoạt văn hóa|Tên từng cá nhân chắc chắn|Ngày đúc chính xác chỉ từ hình
Vì sao cần nguồn bảo tàng khi tìm hiểu hiện vật?|Có thông tin định danh và bối cảnh đáng tin cậy|Mọi ảnh mạng đều giống nhau|Không cần xác minh
Mô phỏng dải hoa văn nên chú ý điều gì?|Đặc trưng nét, nhịp và khoảng cách|Chép luôn mọi vết nứt thành họa tiết|Chỉ phóng to chữ
Hình tròn đồng tâm có tâm thế nào?|Chung một tâm|Mỗi vòng bắt buộc khác tâm|Không có tâm
Trang trí đồ dùng cổ có thể phản ánh gì?|Thẩm mĩ và ý nghĩa văn hóa|Chỉ công thức toán|Chỉ khí hậu hiện tại
Chạm vào hiện vật khi chưa được phép có phù hợp không?|Không|Có vì học sinh cần học|Có nếu tay nhỏ
Biến đổi hoa văn truyền thống để sáng tác cần gì?|Giữ hiểu biết nguồn và giải thích lựa chọn|Gán tên sai tùy ý|Tuyên bố tự tạo mọi di sản
Một nhận xét có căn cứ về mặt trống nên nêu gì?|Hình, vị trí và cách lặp quan sát được|Chỉ lời khen chung chung|Niên đại bịa không nguồn
`);
add(7,'Mĩ thuật tạo hình thời kì trung đại','Tác phẩm trung đại có tranh, tượng, phù điêu và nhiều hình thức gắn văn hóa từng vùng. Quan sát hình tượng, chất liệu, bố cục và cách thể hiện; mô phỏng có thể kế thừa đặc điểm mà không nhận bản sao là tác phẩm gốc.','Chọn một di sản trung đại có nguồn, ghi ba đặc điểm tạo hình và làm bản mô phỏng nhỏ có chú thích.',`
Tượng và tranh trung đại thuộc nhóm nào?|Mĩ thuật tạo hình|Chỉ thiết kế điện tử|Chỉ văn bản pháp luật
Quan sát tượng cần chú ý gì?|Khối, dáng và chất liệu|Chỉ tên người chụp|Chỉ giá bán
Tranh khắc gỗ tạo hình bằng cách nào?|In từ bản khắc|Chỉ đúc kim loại|Chỉ ghép đá khối
Mô phỏng khác sao chép nhận là của mình ở đâu?|Có ghi nguồn và mục đích học tập|Không cần tôn trọng tác giả|Luôn che nguồn
Vì sao di sản các vùng có cách thể hiện khác nhau?|Bối cảnh văn hóa và kĩ thuật khác nhau|Mọi tác phẩm đều cùng tác giả|Chỉ do khổ ảnh
Phù điêu có đặc điểm nào?|Khối nổi hoặc lõm gắn nền|Tượng tách nền mọi phía|Chỉ âm thanh
Hình tượng tôn giáo trong tác phẩm cần được hiểu thế nào?|Trong bối cảnh tín ngưỡng và văn hóa|Theo tin đồn tùy ý|Chỉ qua giá vật liệu
Nhận xét chất liệu cần căn cứ gì?|Thông tin nguồn và đặc điểm quan sát|Chỉ đoán màu ảnh|Chỉ tuổi người xem
Bản mô phỏng bằng đất nặn có cần giống chất liệu gốc không?|Không, cần nêu rõ vật liệu và cách học tập|Có tuyệt đối|Chỉ được dùng vàng
Vì sao cần giữ di sản thay vì chỉ chụp ảnh?|Vật gốc chứa giá trị vật chất và lịch sử|Ảnh thay mọi giá trị gốc|Hiện vật không quan trọng
`);
add(7,'Mĩ thuật ứng dụng thời kì trung đại','Mĩ thuật ứng dụng gắn trang trí với đồ dùng, trang phục và công năng. Hình dáng, hoa văn, màu và vật liệu cần được xem cùng cách sử dụng và bối cảnh văn hóa, tránh chỉ nhìn như vật trưng bày.','Phân tích một đồ dùng trung đại có nguồn theo hình dáng, họa tiết và công dụng; phác thiết kế lấy cảm hứng.',`
Đồ gốm có hoa văn dùng đựng nước thể hiện kết hợp nào?|Thẩm mĩ và công năng|Chỉ tranh phẳng|Chỉ âm nhạc
Khác biệt chính giữa đồ dùng trang trí và tượng thuần trưng bày là gì?|Yêu cầu sử dụng cụ thể|Đồ dùng không có thẩm mĩ|Tượng không có hình khối
Hoa văn lặp quanh thân bình nên theo gì?|Hình dáng bề mặt và nhịp trang trí|Chỉ một góc ảnh|Không quan tâm thân bình
Vật liệu dệt phù hợp sản phẩm nào?|Trang phục|Chỉ tượng đá|Chỉ vách hang
Vì sao tay cầm cần vừa thao tác?|Bảo đảm công năng|Chỉ để tăng giá|Để giấu hoa văn
Trang trí quá dày che bộ phận sử dụng có hạn chế gì?|Giảm khả năng dùng|Luôn làm đồ tốt hơn|Không ảnh hưởng
Mô típ truyền thống là gì?|Hình tượng trang trí được sử dụng trong văn hóa|Mọi vết bẩn|Tên người sở hữu
Khai thác mô típ nên làm gì?|Hiểu nguồn và biến đổi phù hợp thiết kế|Gán sai ý nghĩa|Xóa mọi dấu nguồn
So sánh đồ dùng hai vùng cần xét gì?|Vật liệu, chức năng và cách trang trí|Chỉ cân nặng|Chỉ ảnh lớn hay nhỏ
Vì sao đồ cổ còn hữu ích cho học thiết kế?|Cho thấy cách kết hợp hình thức và nhu cầu|Để chép mọi đồ nguyên xi|Vì mọi đồ hiện đại đều kém
`);
add(7,'Hình ảnh di tích trong sáng tạo mĩ thuật','Di tích có đặc điểm về khối kiến trúc, mái, cửa, họa tiết và không gian xung quanh. Chọn góc nhìn và đường nét tiêu biểu, tổ chức chính phụ để thể hiện vẻ đẹp thay vì đưa mọi chi tiết vào ngang nhau.','Vẽ một di tích từ tư liệu có nguồn hoặc quan sát trực tiếp an toàn; chọn góc nhìn và ghi điểm đặc trưng.',`
Để người xem nhận ra di tích nên giữ gì?|Đặc điểm kiến trúc tiêu biểu|Chỉ màu trời|Tên bút vẽ
Góc nhìn khác nhau làm hình ảnh di tích thế nào?|Thay đổi phần thấy và tương quan khối|Luôn giống hệt|Đổi niên đại thật
Phác khối lớn trước chi tiết giúp gì?|Giữ tỉ lệ tổng thể|Làm mất cấu trúc|Thay thế quan sát
Cây phía trước che một phần cổng gợi gì?|Không gian trước sau|Cổng thấp đi thật|Hai vật trùng nhau hoàn toàn
Vì sao không tự thêm chi tiết rồi gọi là ghi chép chính xác?|Sai thông tin về di tích|Sáng tác luôn là tài liệu đo đạc|Mọi chi tiết đều đúng
Màu và ánh sáng có thể thể hiện gì?|Không khí cảnh quan|Tên triều đại chắc chắn|Khối lượng đá chính xác
Chi tiết phụ quá nổi nên điều chỉnh gì?|Tương phản và mức nhấn|Chỉ tăng khổ ảnh|Bỏ di tích chính
Tham quan di tích cần cách ứng xử nào?|Tôn trọng nội quy và không tác động hiện vật|Leo mọi cấu kiện|Vẽ lên tường thật
Tranh sáng tạo khác hồ sơ kiến trúc ở đâu?|Có chọn lọc và biểu đạt cảm xúc|Không cần ghi nguồn tư liệu|Luôn mô tả mọi kích thước chính xác
Giới thiệu tranh nên nêu gì?|Di tích, góc nhìn và cách tạo hình|Chỉ lời khen|Thông tin bịa về niên đại
`);
add(7,'Hình ảnh di tích trong thiết kế tem bưu chính','Tem có diện tích nhỏ, hình chính rõ và thông tin cô đọng. Thiết kế cần chọn dấu hiệu tiêu biểu của di tích, phân cấp hình chữ và kiểm tra khi thu nhỏ; sản phẩm học tập không được dùng giả tem có giá trị bưu chính.','Thiết kế mẫu tem học tập về di tích, ghi tên và kiểm tra ở khổ nhỏ; đánh dấu rõ là sản phẩm học tập.',`
Tem nhỏ cần hình di tích thế nào?|Giản lược nhưng dễ nhận|Rất nhiều chi tiết li ti|Không có hình chính
Tên di tích trên tem cần gì?|Ngắn rõ và dễ đọc|Che kín hình|Sai chính tả cũng được
Vì sao thử xem mẫu ở kích thước nhỏ?|Kiểm tra khả năng nhận diện|Làm tem có giá trị thật|Đổi địa điểm di tích
Viền và hình trong tem nên có quan hệ nào?|Tổ chức cân đối|Luôn che nhau|Không cần bố cục
Tương phản hình nền có lợi gì?|Làm rõ hình tượng|Thay đổi niên đại|Tăng diện tích thật
Ảnh tham khảo di tích cần kèm gì khi học?|Nguồn sử dụng|Tên tự đoán|Không cần thông tin
Mẫu tem học tập có dùng thay tem thật được không?|Không|Có nếu đẹp|Có nếu in màu
Đặc điểm nào nên ưu tiên khi giản lược cổng cổ?|Dáng mái và cấu trúc tiêu biểu|Mọi vết xước nhỏ|Màu áo khách tham quan
Hình và chữ quá sát mép có thể gây gì?|Khó đọc hoặc mất chi tiết khi cắt|Luôn đẹp hơn|Tem tự rộng ra
Đánh giá tem cần xét gì?|Biểu tượng, bố cục và độ rõ khi thu nhỏ|Chỉ khổ bản vẽ lớn|Chỉ giá mực
`);
add(7,'Yếu tố dân tộc trong tranh của một số họa sĩ','Yếu tố dân tộc có thể thể hiện qua hình tượng, phong cảnh, trang phục, hoa văn, màu và cách tổ chức hình. Phân tích dựa chi tiết cụ thể của tác phẩm và bối cảnh, không quy mọi văn hóa thành một kiểu duy nhất.','Chọn tranh có thông tin tác giả và nguồn, chỉ ra hai chi tiết văn hóa rồi sáng tác cảnh gần gũi có lựa chọn riêng.',`
Chi tiết nào có thể gợi văn hóa địa phương?|Trang phục và sinh hoạt đặc trưng|Chỉ số khung tranh|Chỉ giá vé
Yếu tố dân tộc có chỉ nằm ở hoa văn không?|Không, còn hình tượng và cách biểu đạt|Có, chỉ hoa văn|Chỉ tên tác giả
Vì sao cần xem nhiều tác phẩm khi nhận xét?|Tránh khái quát từ một ví dụ|Để mọi tranh cùng phong cách|Để khỏi quan sát
Một nhận xét có căn cứ nên nêu gì?|Chi tiết hình, màu hoặc bố cục cụ thể|Chỉ nói rất đẹp|Thông tin bịa về tác giả
Trang phục dân tộc cần tham khảo thế nào?|Nguồn đúng cộng đồng và bối cảnh|Trộn mọi chi tiết rồi gọi chính xác|Chỉ dựa quảng cáo
Khai thác cảnh làng quê có thể thể hiện bằng gì?|Nhà cửa, con người và quan hệ không gian|Chỉ một logo lạ|Chỉ con số
Màu sắc trong tranh có vai trò nào?|Gợi sắc thái và nội dung văn hóa|Chứng minh mọi người cùng cảm xúc|Không có vai trò
Vì sao không chép biểu tượng thiêng tùy tiện?|Cần hiểu ý nghĩa và tôn trọng cộng đồng|Vì mọi biểu tượng giống nhau|Vì không được học truyền thống
So sánh tranh hai họa sĩ cần tìm gì?|Cách riêng khi khai thác chất liệu văn hóa|Chỉ ai nổi tiếng hơn|Chỉ tuổi họa sĩ
Sáng tác có yếu tố dân tộc cần đồng nhất mọi tranh không?|Không, có thể thể hiện đa dạng cách nhìn|Có bắt buộc|Chỉ được một màu
`);
add(7,'Thiết kế logo','Logo là dấu hiệu nhận diện cần rõ, cô đọng và có đặc trưng. Hình, chữ, khoảng trống và màu cần hoạt động tốt ở kích thước nhỏ, bản đơn sắc và các bề mặt; tránh sao chép nhận diện đã có.','Thiết kế logo cho nhóm học tập giả định, thử bản đen trắng và thu nhỏ; giải thích ý nghĩa hình và chữ.',`
Mục tiêu chính của logo là gì?|Nhận diện|Ghi toàn bộ bài giới thiệu|Thay mọi sản phẩm
Logo cần giữ hiệu quả khi nào?|Thu nhỏ và đổi nền phù hợp|Chỉ phóng cực lớn|Chỉ in một lần
Vì sao nên thử bản đen trắng?|Kiểm tra hình và tương phản không phụ thuộc màu|Xóa ý nghĩa logo|Làm logo thành tem thật
Quá nhiều chữ nhỏ gây hạn chế gì?|Khó đọc và ghi nhớ|Luôn dễ nhận diện hơn|Không ảnh hưởng
Khoảng âm trong logo là gì?|Phần trống tham gia tạo hình|Âm thanh của nhãn|Màu luôn đen
Chép logo hãng rồi đổi tên nhóm có phù hợp không?|Không, cần thiết kế riêng và tôn trọng quyền|Có vì là học sinh|Có nếu nhỏ
Biểu tượng cuốn sách cho nhóm đọc nên được xử lí thế nào?|Đơn giản và có nét riêng|Chép mọi trang chữ nhỏ|Không liên quan chủ đề
Hai màu quá gần sắc độ có thể gây gì?|Thiếu tương phản trên khổ nhỏ|Luôn rõ hơn|Tăng kích thước hình
Phác nhiều phương án logo giúp gì?|So sánh ý tưởng và khả năng nhận diện|Để dùng tất cả chồng nhau|Để không cần chọn
Đánh giá logo nên dựa gì?|Độ rõ, riêng biệt và tính ứng dụng|Chỉ số màu|Chỉ hiệu ứng bóng
`);
add(7,'Không gian trong tác phẩm hội họa thế giới thời kì trung đại','Không gian trong tranh có thể gợi bằng vị trí, che khuất, kích thước, sắc độ và quy ước biểu đạt của từng văn hóa. Không áp một kiểu phối cảnh cho mọi tác phẩm; phân tích cách tổ chức quan hệ trước sau.','Phân tích không gian hai tranh trung đại có nguồn, rồi thử bố cục ba lớp gần giữa xa bằng giấy màu.',`
Vật che một phần vật khác thường gợi gì?|Quan hệ trước sau|Hai vật cùng một điểm|Không có không gian
Kích thước nhỏ dần có thể giúp gợi điều gì?|Xa dần theo điểm nhìn|Khối lượng thật giảm|Niên đại cổ hơn
Ba lớp tiền cảnh trung cảnh hậu cảnh là tổ chức gì?|Không gian tranh|Tên ba chất liệu|Ba loại chữ
Vì sao không đòi mọi tranh trung đại giống ảnh chụp?|Có quy ước không gian và ý nghĩa riêng|Tranh không có giá trị|Ảnh luôn là chuẩn duy nhất
Nhân vật lớn do quan trọng có nhất thiết cao thật hơn không?|Không|Có chắc chắn|Chỉ khi đứng xa
Sắc độ sáng tối giúp gợi gì?|Khối và chiều sâu|Số năm chính xác|Tên địa danh luôn đúng
Vật đặt cao hơn trên mặt tranh có thể gợi xa trong cách nào?|Quy ước tổ chức không gian phù hợp|Mọi trường hợp vật đều bay|Không có ý nghĩa nào
Phân tích không gian cần chỉ ra gì?|Dấu hiệu hình và quan hệ vị trí|Chỉ tên khung|Chỉ độ bóng giấy
Muốn ba lớp giấy đọc rõ nên điều chỉnh gì?|Che khuất, kích thước và tương phản|Dán kín mọi lớp như nhau|Bỏ lớp chính
Cùng một cảnh có thể có nhiều cách thể hiện không gian không?|Có|Không|Chỉ khi không có người
`);
add(7,'Tranh tĩnh vật','Tĩnh vật tập trung đồ vật được chọn và sắp xếp. Quan sát khối lớn, tỉ lệ, vị trí, nền và nguồn sáng; phác bố cục trước chi tiết, dùng sắc độ hoặc màu tạo khối và sự thống nhất.','Sắp ba đồ vật an toàn, phác tương quan hình khối và hoàn thiện tranh tĩnh vật từ một điểm nhìn.',`
Đề tài tĩnh vật thường có đối tượng nào?|Đồ vật được sắp xếp|Chỉ cảnh chạy đua|Chỉ biểu đồ
Bước đầu quan sát mẫu nên chú ý gì?|Khối lớn và tỉ lệ chung|Chỉ nhãn nhỏ|Chỉ chữ kí
Bình trụ và quả tròn gợi hai khối nào?|Trụ và cầu|Hai khối hộp|Hai tam giác phẳng
Vì sao giữ một điểm nhìn khi vẽ theo mẫu?|Tương quan hình ổn định|Để mẫu không có bóng|Để không cần so tỉ lệ
Đồ vật chạm nhau khó phân biệt nên sửa gì?|Vị trí hoặc tương phản ranh giới|Chỉ thêm chữ|Bỏ nguồn sáng
Bóng đổ thường nằm phía nào so nguồn sáng?|Phía đối diện phù hợp|Luôn về phía nguồn|Luôn không liên quan sáng
Vì sao không tô cùng một sắc độ mọi mặt?|Khó diễn tả khối và ánh sáng|Vì chỉ được dùng đen|Vì mẫu tự đổi chất
Nền quá mạnh lấn mẫu nên làm gì?|Giảm độ nổi nền hoặc tăng nhấn mẫu|Thêm hoa văn nền|Xóa mọi đồ vật
Khoảng trống quanh nhóm mẫu giúp gì?|Cân bằng bố cục|Tăng chiều cao thật|Thay chất liệu
Nhận xét tĩnh vật cần xét gì?|Tỉ lệ, bố cục và sáng tối|Chỉ đồ vật đắt|Chỉ số bút
`);
add(7,'Tìm hiểu nguồn sáng trong tranh','Nguồn sáng định hướng vùng sáng, vùng tối, ranh giới khối và bóng đổ. Sắc độ là mức sáng tối, không chỉ tên màu; giữ logic chiếu sáng và tạo điểm nhấn phù hợp nội dung.','Chiếu đèn vào vật đơn giản từ hai hướng, ghi vùng sáng tối và bóng đổ; chọn một hướng để vẽ.',`
Nguồn sáng bên trái làm mặt quay về trái thường thế nào?|Sáng hơn|Tối nhất bắt buộc|Không thể xác định vì không có ánh sáng
Sắc độ nói đến điều gì?|Mức sáng tối|Tên hãng màu|Độ dài bút
Bóng đổ khác vùng tối trên vật ở đâu?|Nằm trên bề mặt nhận bóng|Luôn nằm trong lòng vật|Không phụ thuộc vật
Đổi hướng đèn thường làm gì?|Đổi vùng sáng tối và bóng|Đổi chất liệu thật|Đổi số vật
Một nguồn sáng rõ cần bóng của nhóm vật thế nào?|Có hướng hợp lí tương ứng|Mỗi bóng ngẫu nhiên|Không cần kiểm tra
Tương phản sáng tối giúp gì?|Làm rõ khối và điểm nhấn|Thay đổi khối lượng|Làm vật tự phát sáng
Màu đỏ và xanh có thể cùng sắc độ không?|Có|Không|Chỉ khi không tô
Muốn diễn tả quả cầu tròn nên chuyển sắc thế nào?|Theo khối cong và ánh sáng|Chia tùy ý không theo khối|Chỉ vẽ chữ
Vì sao phác mảng sáng tối lớn trước?|Tổ chức khối tổng thể|Để bỏ quan sát|Để không có bố cục
Nguồn sáng trong tranh có thể gợi cảm xúc không?|Có qua hướng và độ tương phản|Không bao giờ|Chỉ ở tranh đen trắng
`);
add(7,'Thiết kế tạo mẫu trang phục','Thiết kế trang phục phối hợp dáng, tỉ lệ, chất liệu, hoa văn và người sử dụng. Phác mặt trước sau, xác định điểm nhấn và sự thuận tiện; hoa văn cần theo cấu trúc, không cản vận động.','Thiết kế mẫu trang phục cho một hoạt động, vẽ trước sau và ghi chất liệu, vị trí họa tiết, yêu cầu vận động.',`
Câu hỏi đầu khi thiết kế trang phục là gì?|Dành cho ai và hoạt động nào?|Màu nào dùng nhiều nhất?|Giấy nặng bao nhiêu?
Dáng trang phục cần phù hợp gì?|Cơ thể và nhu cầu sử dụng|Chỉ chiều dài bút|Chỉ khung ảnh
Hoa văn nên sắp theo gì?|Cấu trúc và điểm nhấn trang phục|Phủ kín mọi nơi bắt buộc|Không cần vị trí
Trang phục vận động cần ưu tiên gì?|Thoải mái và thuận tiện|Càng chật càng tốt|Chi tiết nhọn
Phác cả trước và sau giúp gì?|Hiểu thiết kế toàn bộ|Tăng số trang không có lí do|Thay thế chọn chất liệu
Chất liệu cứng và mềm tạo hiệu ứng dáng thế nào?|Khác độ rủ và giữ phom|Luôn giống hệt|Không ảnh hưởng
Lấy hoa văn dân tộc cần làm gì?|Tìm hiểu nguồn và ý nghĩa|Trộn tùy ý gọi là chính xác|Xóa nguồn
Điểm nhấn có thể đặt ở đâu?|Cổ, tay hoặc thân theo ý tưởng|Mọi nơi cùng nổi ngang nhau|Chỉ ngoài bản vẽ
Mẫu đẹp nhưng khó mặc thiếu điều gì?|Công năng|Nhiều màu|Chữ kí
Nhận xét trang phục nên xét gì?|Thẩm mĩ, đối tượng và sử dụng|Chỉ giá vải|Chỉ người mẫu nổi tiếng
`);
add(7,'Tạo hình ngôi nhà từ vật liệu sẵn có','Vật liệu sẵn có như bìa, hộp và que sạch được chuyển thành khối kiến trúc. Chọn tỉ lệ, cấu trúc chịu lực, mối nối và bề mặt trước trang trí; tái dùng không có nghĩa bỏ qua an toàn.','Làm mô hình ngôi nhà từ ít nhất hai vật liệu sạch, thử đế và mái, ghi lí do lựa chọn từng phần.',`
Hộp giấy có thể tận dụng làm phần nào?|Khối thân nhà|Ánh sáng thật|Dòng điện
Trước ghép hộp nên kiểm tra gì?|Kích thước và độ sạch|Chỉ tên hãng|Chỉ màu nhãn
Đế quá nhỏ khiến mô hình ra sao?|Dễ mất ổn định|Luôn chắc hơn|Không có trọng lực
Mối nối các phần cần tính chất gì?|Chắc và phù hợp vật liệu|Chỉ đẹp khi chụp ảnh|Dễ bung
Mái nặng trên thân yếu cần xử lí gì?|Giảm tải hoặc tăng gia cường|Chỉ thêm màu|Che vết nghiêng
Vì sao phác trước khi cắt?|Tránh lãng phí và kiểm tra tỉ lệ|Làm bìa tự dày|Không cần dụng cụ
Dao kéo nên dùng thế nào?|Đúng hướng dẫn an toàn|Cắt hướng vào tay|Chuyền lưỡi sắc về phía bạn
Bề mặt nhãn cũ làm rối nhà có thể sửa gì?|Xử lí hoặc phủ bề mặt theo ý tưởng|Bắt buộc giữ mọi nhãn|Chỉ đổi tên mô hình
Nhà nhiều khối cần quan hệ nào?|Liên kết và tương quan hợp lí|Mọi khối luôn cùng cỡ|Không cần đế
Giới thiệu mô hình nên nêu gì?|Nguồn vật liệu và giải pháp kết cấu|Chỉ giá keo|Chỉ thời gian chụp
`);
add(7,'Tranh cổ động','Tranh cổ động truyền thông điệp bằng hình khái quát và chữ ngắn rõ. Màu, tương phản, biểu tượng và thứ bậc bố cục phục vụ một hành động hoặc ý nghĩa cụ thể; không nhồi nhiều thông điệp cạnh tranh.','Thiết kế tranh cổ động bảo vệ môi trường trường học, chọn một thông điệp và thử đọc từ xa.',`
Mục tiêu của tranh cổ động là gì?|Truyền thông điệp rõ để tác động nhận thức|Ghi mọi chi tiết một cuốn sách|Chỉ trang trí không nội dung
Khẩu hiệu nên thế nào?|Ngắn rõ và phù hợp hình|Rất dài chữ li ti|Mâu thuẫn với hình
Hình tượng khái quát có lợi gì?|Dễ nhận và ghi nhớ|Mất mọi ý nghĩa|Luôn cần ảnh chụp
Tương phản mạnh hợp lí giúp gì?|Thu hút và phân cấp thông tin|Thay đổi hành động thật ngay|Tăng cân nặng giấy
Tranh yêu cầu bỏ rác đúng chỗ nên có dấu hiệu nào?|Thùng rác và hành động phù hợp|Chỉ quảng cáo đồ ăn|Hình không liên quan
Chữ chìm vào nền nên sửa gì?|Độ tương phản hoặc vị trí|Thêm nhiều chữ nhỏ|Chỉ đổi khung
Vì sao một tranh không nên có quá nhiều thông điệp ngang nhau?|Dễ mất trọng tâm|Vì không được dùng chữ|Vì màu chỉ được một loại
Thông điệp môi trường có được dùng số liệu bịa để mạnh hơn không?|Không|Có vì mục đích tốt|Có nếu chữ nhỏ
Xem tranh từ xa giúp kiểm tra gì?|Khả năng đọc và nhận hình|Tên tác giả|Độ chính xác của đồng hồ
Đánh giá tranh cần kết nối những yếu tố nào?|Hình, chữ và thông điệp|Chỉ số màu|Chỉ kích thước giấy
`);
add(7,'Đề tài gia đình trong sáng tạo mĩ thuật','Đề tài gia đình diễn tả quan hệ và cảm xúc qua sinh hoạt, cử chỉ, hướng nhìn và không gian. Chọn khoảnh khắc thân thuộc, tránh khuôn mẫu một kiểu gia đình; bố cục và màu làm rõ sự gắn kết.','Sáng tác cảnh sinh hoạt gia đình hoặc người chăm sóc thân thiết, giải thích cử chỉ và điểm nhấn cảm xúc.',`
Chi tiết nào giúp thấy sự gắn kết gia đình?|Cử chỉ và tương tác nhân vật|Chỉ giá đồ nội thất|Chỉ số tầng nhà
Cảnh cùng nấu ăn thuộc đề tài nào?|Sinh hoạt gia đình|Chỉ tĩnh vật|Chỉ kiến trúc
Hướng nhìn giữa nhân vật có thể tạo gì?|Liên hệ và câu chuyện|Tăng chiều cao thật|Thay thế mọi đồ vật
Vì sao chọn một khoảnh khắc cụ thể?|Nội dung rõ và có cảm xúc|Để tranh chứa mọi ngày trong năm|Để không có người
Hình người lớn trẻ nhỏ cần chú ý gì?|Tương quan tỉ lệ và tư thế|Mọi người cùng kích thước|Chỉ màu tóc
Màu ấm có thể gợi gì trong bối cảnh phù hợp?|Cảm giác gần gũi|Chắc chắn mọi người vui|Niên đại chính xác
Có thể vẽ người chăm sóc không cùng huyết thống trong chủ đề không?|Có|Không|Chỉ khi có đồng phục
Chi tiết đồ dùng nên làm gì?|Hỗ trợ cảnh sinh hoạt|Che mọi nhân vật|Luôn nổi hơn chủ đề
Khi dùng ảnh gia đình người khác cần gì?|Tôn trọng riêng tư và xin phép phù hợp|Tự công khai mọi ảnh|Đổi tên là đủ
Giới thiệu tranh nên nêu gì?|Khoảnh khắc và cách diễn tả quan hệ|Chỉ ai vẽ nhanh nhất|Thông tin riêng tư không cần thiết
`);
add(7,'Thiết kế khung ảnh từ vật liệu sẵn có','Khung ảnh vừa bảo vệ và giữ ảnh, vừa tạo quan hệ thẩm mĩ với hình bên trong. Đo kích thước, chừa mép, làm đế hoặc điểm treo chắc; vật liệu trang trí không che chủ thể ảnh.','Làm khung cho một ảnh hoặc tranh đã được phép dùng, kiểm tra độ vừa, cách đứng hoặc treo và phần ảnh bị che.',`
Trước làm khung cần đo gì?|Kích thước ảnh|Chiều cao người xem|Độ dài bàn
Ô cửa khung cần thế nào?|Giữ ảnh mà không che nội dung chính|Che hết mặt người|Luôn lớn hơn tấm nền
Khung để bàn cần thêm bộ phận nào?|Đế chống hoặc chân đỡ|Bánh xe bắt buộc|Nút phát âm
Khung treo cần kiểm tra gì?|Điểm treo và độ chịu tải|Chỉ màu dây|Chỉ tên khung
Vật liệu tái dùng cần yêu cầu nào?|Sạch, an toàn, đủ cứng|Càng gỉ càng tốt|Có hóa chất lạ
Trang trí quá nổi có thể làm gì?|Lấn át nội dung ảnh|Luôn tăng khả năng đọc ảnh|Làm ảnh to thật
Màu khung nên quan hệ thế nào với ảnh?|Hỗ trợ và hài hòa hoặc tương phản có chủ đích|Luôn trùng mọi màu|Không cần xem ảnh
Mối dán yếu cần ưu tiên sửa gì?|Liên kết kết cấu|Chỉ thêm họa tiết|Chỉ đổi bút
Thử lắp ảnh thật có lợi gì?|Kiểm tra độ vừa và phần che|Thay thế mọi đo đạc|Làm ảnh thành di sản
Đánh giá khung cần xét gì?|Thẩm mĩ và khả năng giữ trưng bày ảnh|Chỉ giá bán|Chỉ độ dày kim tuyến
`);
add(7,'Di sản mĩ thuật Việt Nam thời kì trung đại','Di sản trung đại Việt Nam có kiến trúc, điêu khắc, đồ gốm và trang trí với nét riêng theo thời kì và địa phương. Hình tượng, vật liệu, nhịp hoa văn và công dụng cần được phân tích từ tư liệu xác minh.','Tìm hiểu một di sản trung đại Việt Nam qua nguồn bảo tàng hoặc di tích; phác chi tiết và giải thích giá trị tạo hình.',`
Di sản kiến trúc trung đại có thể gồm gì?|Đình chùa tháp và công trình phù hợp thời kì|Chỉ chung cư mới|Chỉ tàu điện
Họa tiết chạm gỗ trên kiến trúc thuộc hình thức nào?|Trang trí và điêu khắc gắn công trình|Chỉ nhiếp ảnh|Chỉ âm nhạc
Vì sao phải xác minh thời kì di sản?|Tránh gán sai bối cảnh|Mọi đồ cũ đều cùng thời|Chỉ màu quyết định niên đại
Quan sát gốm cần chú ý gì?|Dáng, men và hoa văn|Chỉ giá vé|Chỉ tên người xem
Hoa văn lặp trên cấu kiện tạo gì?|Nhịp điệu thị giác|Khối lượng mới|Ánh sáng tự phát
Có nên khẳng định mọi rồng ở mọi thời kì giống nhau không?|Không, cần xét đặc điểm từng tư liệu|Có tuyệt đối|Chỉ tùy người thích
Mô phỏng chi tiết di sản cần gì?|Nguồn và ghi rõ là bản học tập|Nhận là hiện vật thật|Khắc thêm vào vật gốc
Vì sao vật liệu ảnh hưởng cách chạm khắc?|Tính chất vật liệu khác nhau|Mọi vật liệu đều như giấy|Không cần dụng cụ
Bảo tồn di sản cần cách làm nào?|Theo chuyên môn và quy định bảo vệ|Tự sơn mới mọi chi tiết|Tự tháo vật mang về
Nhận xét có căn cứ nên dựa gì?|Hình, khối, hoa văn và nguồn tư liệu|Chỉ lời đồn|Chỉ số ảnh chụp
`);
add(7,'Khai thác giá trị tạo hình truyền thống trong trang trí đồ vật','Khai thác truyền thống là chọn hình, nét, màu hoặc nhịp hoa văn rồi biến đổi phù hợp đồ dùng mới. Tôn trọng nguồn và ý nghĩa, cân đối trên bề mặt, không để trang trí cản công năng.','Chọn mô típ truyền thống có nguồn, phát triển hai phương án trang trí một đồ vật và tạo mẫu thử.',`
Khai thác truyền thống có đồng nghĩa chép toàn bộ nguyên xi không?|Không, có thể biến đổi có hiểu biết|Có luôn|Chỉ được đổi tên
Hoa văn trên mặt tròn nên xét điều gì?|Quan hệ với tâm và vành|Chỉ cạnh hình vuông|Không cần bề mặt
Trang trí thân bình nên xét gì?|Độ cong và hướng nhìn|Chỉ một điểm nhỏ|Không quan tâm sử dụng
Vì sao cần ghi nguồn mô típ?|Tôn trọng di sản và làm rõ tham khảo|Để nhận hết là sáng tạo mới|Để không cần hiểu nghĩa
Nhịp lặp đều tạo cảm giác nào?|Liên tục và thống nhất|Không có tổ chức|Chuyển động thật
Biến đổi mô típ có thể bằng cách nào?|Đơn giản hóa, xoay hoặc đổi cách sắp xếp|Gán sai nguồn|Xóa mọi đặc trưng nhận diện
Đồ vật nhỏ cần họa tiết thế nào?|Rõ và không quá vụn|Càng nhiều chi tiết li ti càng tốt|Luôn phủ chữ
Trang trí tay cầm gây khó nắm cần sửa gì?|Vị trí và độ nổi họa tiết|Chỉ thêm keo|Chỉ tăng màu
Màu truyền thống có phải bắt buộc chỉ một công thức không?|Không, cần hiểu bối cảnh và chọn có lí do|Có cho mọi cộng đồng|Màu không liên quan thiết kế
Đánh giá sản phẩm cần xét gì?|Nguồn cảm hứng, tạo hình và công năng|Chỉ độ đắt vật liệu|Chỉ số hoa văn
`);
add(8,'Hình tượng con người trong sáng tạo mĩ thuật','Hình tượng người có thể thể hiện bằng tranh, tượng hoặc phù điêu. Ghi dáng tĩnh động theo trục thân, hướng vai hông và tương quan bộ phận; tỉ lệ thay đổi theo tuổi, tư thế và cách biểu đạt.','Ghi nhanh ba dáng tĩnh động, chọn một dáng để vẽ hoặc nặn và giải thích tương quan bộ phận.',`
Ghi dáng người trước hết nên xem gì?|Trục thân và động tác chung|Chỉ lông mi|Chỉ hoa văn áo
Dáng tĩnh khác dáng động ở yếu tố nào?|Tư thế và nhịp vận động|Có hay không tế bào|Chỉ màu tóc
Người ngồi và đứng có cùng đường bao không?|Không|Có luôn|Chỉ khi cùng áo
Vì sao không áp một tỉ lệ cứng cho mọi người?|Tuổi, tư thế và cách nhìn khác nhau|Mọi cơ thể giống hệt|Tỉ lệ không cần quan sát
Điêu khắc người cần xét gì hơn tranh một mặt?|Khối từ nhiều hướng nhìn|Chỉ nét chữ|Chỉ viền khung
Vai nghiêng và hông lệch có thể gợi gì?|Tư thế và trọng tâm|Tên người mẫu|Khối lượng chính xác
Phác nét nhẹ giúp gì?|Điều chỉnh dáng và tỉ lệ|Giữ sai không thể sửa|Thay người mẫu thật
Tay che một phần thân thể hiện gì?|Quan hệ trước sau|Tay không có khối|Mọi bộ phận cùng mặt phẳng
Vì sao tạo hình người có thể cách điệu?|Phục vụ ý tưởng và phong cách|Để không cần hiểu cấu trúc|Vì mọi tỉ lệ đều như nhau
Nhận xét hình người nên căn cứ gì?|Dáng, tỉ lệ và cách biểu đạt|Chỉ ai đẹp hơn|Chỉ giá màu
`);
add(8,'Một số dạng bố cục trong tranh sinh hoạt','Bố cục sinh hoạt tổ chức nhóm nhân vật và bối cảnh theo hướng ngang, tam giác, tròn hoặc cấu trúc khác. Hình chính phụ, nhịp động tác và khoảng trống dẫn mắt tới nội dung; khung bố cục là phương tiện, không phải công thức bắt buộc.','Phác cùng cảnh sinh hoạt bằng bố cục ngang và tam giác, chọn cách rõ nội dung rồi hoàn thiện.',`
Bố cục là gì?|Cách tổ chức hình trong tác phẩm|Chỉ tên chủ đề|Chỉ vật liệu
Bố cục ngang thường nhấn gì?|Dải hoạt động theo chiều rộng|Chỉ một đỉnh cao|Không có quan hệ hình
Bố cục tam giác có thể tạo gì?|Nhóm hình tập trung và ổn định|Bắt buộc tranh có ba người|Bắt buộc mọi góc nhọn
Bố cục tròn có thể dẫn mắt thế nào?|Quanh nhóm hình trung tâm|Luôn ra ngoài tranh|Chỉ theo một đường thẳng
Vì sao hình phụ không nên cạnh tranh mọi chỗ với hình chính?|Dễ mất trọng tâm|Vì hình phụ không được có màu|Vì tranh chỉ được một vật
Khoảng trống có vai trò gì?|Tạo nhịp và cân bằng|Luôn là phần thiếu sót|Không tham gia bố cục
Nhân vật cùng hướng hành động có thể tạo gì?|Liên kết nhóm|Mất mọi ý nghĩa|Tỉ lệ chính xác tự động
Thử nhiều bố cục trước có lợi gì?|So sánh cách kể cùng nội dung|Để dùng tất cả chồng nhau|Để bỏ chủ đề
Cảnh đông người cần chọn lọc gì?|Nhóm chính và nhịp chuyển động|Mọi chi tiết ngang nhau|Chỉ số khuôn mặt
Đánh giá bố cục dựa điều gì?|Mức rõ nội dung và quan hệ hình|Chỉ công thức có đúng tên|Chỉ số nhân vật
`);
add(8,'Nghệ thuật truyền thống','Nghệ thuật truyền thống lưu giữ kĩ thuật và hình tượng gắn cộng đồng qua nhiều thế hệ. Tìm hiểu vật liệu, quy trình, công dụng và bối cảnh; khai thác tạo hình cần ghi nguồn và tôn trọng ý nghĩa.','Tìm hiểu một hình thức nghệ thuật truyền thống có nguồn, lập bảng vật liệu-kĩ thuật-hình tượng và làm mẫu lấy cảm hứng.',`
Nghệ thuật truyền thống gắn với điều gì?|Cộng đồng và quá trình lưu truyền|Chỉ sản phẩm mới nhất|Chỉ giá bán
Tìm hiểu một tranh dân gian cần xem gì?|Hình, màu, chất liệu và cách làm|Chỉ khổ ảnh|Chỉ tên người xem
Kĩ thuật thủ công được truyền dạy có giá trị gì?|Tri thức và kinh nghiệm văn hóa|Không có tính sáng tạo|Chỉ làm chậm sản xuất
Vì sao không coi truyền thống là mọi thứ bất biến?|Có tiếp nối và thích ứng theo thời gian|Vì không có nguồn gốc|Vì mọi kĩ thuật luôn mới
Khai thác mô típ cần tránh gì?|Gán sai nguồn và ý nghĩa|Ghi nguồn rõ|Tìm hiểu cộng đồng
Vật liệu tự nhiên ảnh hưởng gì tới sản phẩm?|Bề mặt, màu và kĩ thuật|Tên người mua|Số lượt xem
So sánh hai nghề thủ công cần căn cứ gì?|Vật liệu và quy trình thực tế|Chỉ lời đồn|Chỉ độ đắt
Vì sao cần tôn trọng người thực hành truyền thống?|Họ giữ và phát triển tri thức nghề|Mọi kĩ thuật tự có|Họ không liên quan sản phẩm
Một bản lấy cảm hứng nên giới thiệu thế nào?|Nêu nguồn và phần biến đổi riêng|Nhận là di sản gốc|Không giải thích gì
Bảo tồn nghề có chỉ giữ vật cũ không?|Không, còn giữ tri thức và người thực hành|Có, không cần con người|Chỉ cần ảnh quảng cáo
`);
add(8,'Thiết kế trang phục với hoa văn dân tộc thiểu số','Trang phục lấy cảm hứng hoa văn cần tìm đúng nguồn cộng đồng và ý nghĩa. Đơn giản, phóng hoặc lặp mô típ theo dáng áo, điểm nhấn và người dùng; không đồng nhất mọi dân tộc hay dùng biểu tượng tùy tiện.','Chọn hoa văn có nguồn xác minh, phác trang phục với vị trí ứng dụng và giải thích phần kế thừa, phần phát triển.',`
Trước chọn hoa văn cần biết gì?|Nguồn cộng đồng và ý nghĩa|Chỉ màu đang bán chạy|Chỉ số lượt thích
Hoa văn đặt ở cổ tay nên xét gì?|Kích thước và độ cong vị trí|Chỉ toàn bộ khổ giấy|Không cần cấu trúc áo
Vì sao cần tránh gọi mọi hoa văn là giống nhau?|Các cộng đồng có nét riêng|Vì mọi hoa văn đều không có nguồn|Chỉ để có nhiều tên
Biến đổi mô típ có thể gồm gì?|Giản lược và thay cách sắp xếp có lí do|Gán tên cộng đồng khác|Xóa mọi thông tin nguồn
Trang phục sử dụng hằng ngày cần gì?|Thuận tiện và phù hợp người mặc|Càng cứng càng tốt|Chi tiết nhọn
Màu hoa văn và nền cần quan hệ nào?|Đủ tương phản và thống nhất|Luôn hòa lẫn không đọc được|Không cần xem nhau
Phác mặt trước sau giúp gì?|Kiểm tra hệ thống họa tiết toàn bộ|Tăng số áo thật|Thay chất liệu
Hoa văn bị kéo méo vô lí có thể làm gì?|Mất đặc trưng mô típ|Luôn đúng truyền thống hơn|Không ảnh hưởng nhận diện
Tôn trọng văn hóa trong thiết kế thể hiện ở đâu?|Tra cứu đúng và giải thích lựa chọn|Chép không ghi nguồn|Tự bịa nghĩa thiêng
Đánh giá thiết kế cần xét gì?|Tạo hình, công năng và cách khai thác nguồn|Chỉ số hoa văn|Chỉ giá giấy
`);
add(8,'Tác phẩm hội họa chủ đề Niềm vui, hạnh phúc','Niềm vui trong hội họa có thể được gợi bằng sinh hoạt, cử chỉ, ánh nhìn, nhịp hình và hòa sắc. Không có một màu hay nụ cười bắt buộc cho mọi cảm xúc; phân tích cách các yếu tố cùng tạo nội dung.','Chọn một khoảnh khắc vui có ý nghĩa với em, phác dáng và hòa sắc, giải thích vì sao các lựa chọn gợi cảm xúc.',`
Niềm vui trong tranh có thể thể hiện qua gì?|Cử chỉ, quan hệ và màu sắc|Chỉ bắt buộc màu vàng|Chỉ chữ vui
Nhân vật cùng chia sẻ hoạt động gợi điều gì?|Sự gắn kết|Luôn sự cô lập|Tên tác giả
Vì sao không chỉ nhìn nụ cười để nhận xét toàn tranh?|Cảm xúc còn qua bối cảnh và tạo hình|Nụ cười không bao giờ có ý nghĩa|Tranh không biểu đạt được cảm xúc
Màu tươi có thể hỗ trợ gì?|Không khí hân hoan theo bối cảnh|Chứng minh mọi người vui tuyệt đối|Tăng kích thước tranh
Một khoảnh khắc nhỏ đời thường có thể thành đề tài hạnh phúc không?|Có|Không|Chỉ lễ hội lớn mới được
Bố cục tụ nhóm có thể tạo gì?|Cảm giác gần gũi|Mọi người xa nhau thật|Không có điểm nhấn
Phác dáng trước chi tiết giúp gì?|Giữ hành động và cảm xúc chung|Bỏ tương tác|Tạo khuôn mặt giống hệt
Nhận xét tác phẩm nên chỉ ra gì?|Chi tiết tạo hình gợi cảm xúc|Chỉ nói đẹp|Chỉ giá bán
Dùng ảnh người khác làm tư liệu cần gì?|Tôn trọng quyền và riêng tư phù hợp|Tự công khai mọi ảnh|Xóa tên là đủ
Điều chỉnh sau góp ý nên dựa gì?|Ý tưởng cảm xúc và hiệu quả hình|Chỉ theo số màu nhiều hơn|Bỏ mọi lựa chọn cá nhân
`);
add(8,'Thiết kế quà sinh nhật từ vật liệu sẵn có','Quà sinh nhật cần phù hợp người nhận, ý nghĩa và sử dụng. Vật liệu tái dùng phải sạch an toàn, kết cấu chắc; phác, tạo mẫu và thử giúp điều chỉnh hình thức, kích thước và độ bền.','Thiết kế quà cho một người nhận cụ thể, tận dụng vật liệu sạch; thử độ bền và viết lời giới thiệu ý nghĩa.',`
Yếu tố nào nên xác định trước làm quà?|Người nhận và sở thích phù hợp|Chỉ hộp to nhất|Chỉ keo nhiều nhất
Vật liệu sẵn có cần điều kiện gì?|Sạch, an toàn và đủ bền|Sắc gỉ|Có hóa chất lạ
Quà vừa trang trí vừa sử dụng được cần gì?|Thẩm mĩ và công năng|Chỉ nặng|Chỉ đắt
Phác thảo giúp kiểm tra gì?|Dáng, kích thước và cách lắp|Số tuổi tự thay đổi|Mọi giá bán
Mối nối yếu nên ưu tiên sửa gì?|Kết cấu|Chỉ thêm kim tuyến|Chỉ đổi tên
Quà trẻ nhỏ cần tránh gì?|Chi tiết dễ nuốt hoặc cạnh sắc|Màu rõ|Vật liệu sạch
Bao gói cần thế nào?|Bảo vệ và phù hợp kích thước quà|Che mọi cảnh báo|Luôn nặng hơn quà
Tái sử dụng vật liệu có lợi gì?|Giảm vật liệu mới và rác|Làm mọi vật vô hại|Thay mọi kiểm tra
Vì sao cần thử trước khi tặng?|Phát hiện lỗi sử dụng|Để không cần hoàn thiện|Để giấu mối nối
Giá trị quà có chỉ phụ thuộc tiền không?|Không, còn ý nghĩa và sự phù hợp|Có luôn|Chỉ theo kích thước
`);
add(8,'Một số trường phái mĩ thuật phương Tây thời kì hiện đại','Hội họa hiện đại có nhiều cách xử lí hình, nét, màu và không gian. Ấn tượng chú ý cảm nhận ánh sáng, Lập thể phân tích hình khối; nhận diện cần dựa đặc điểm tác phẩm và nguồn, không chỉ một dấu hiệu riêng lẻ.','So sánh hai tác phẩm hiện đại có nguồn, ghi cách xử lí màu và hình; thử hai phác họa cùng mẫu bằng cách nhìn khác nhau.',`
Trường phái Ấn tượng thường chú ý điều gì?|Cảm nhận ánh sáng và màu|Chỉ chép chi tiết như bản vẽ kĩ thuật|Chỉ một màu đen
Lập thể thường xử lí đối tượng bằng gì?|Phân tích và tổ chức hình khối|Chỉ một điểm tròn|Không dùng hình
Vì sao không gán trường phái chỉ từ một màu?|Cần xét nhiều đặc điểm và nguồn|Mỗi màu luôn là một trường phái|Màu không có vai trò
Nét bút và mảng màu có thể gợi gì?|Cảm giác và cách nhìn của nghệ sĩ|Chỉ giá tranh|Chỉ khổ khung
Sáng tác hiện đại có nhất thiết giống ảnh chụp không?|Không|Có tuyệt đối|Chỉ ở tranh phong cảnh
Cùng mẫu có thể biểu đạt bằng nhiều cách không?|Có|Không|Chỉ khi đổi tên
Khi so sánh tác phẩm cần căn cứ gì?|Hình, màu, bố cục và thông tin nguồn|Chỉ ai nổi tiếng|Chỉ khung đắt
Thử cách tạo hình Lập thể nên chú ý gì?|Tổ chức mảng khối có chủ đích|Vẽ vỡ ngẫu nhiên không nhìn mẫu|Chỉ ghi chữ lập thể
Thử cảm nhận ánh sáng nên quan sát gì?|Sự thay đổi màu và sắc độ|Chỉ giá màu|Chỉ nhãn giấy
Mô phỏng cách nhìn của họa sĩ nên ghi gì?|Nguồn cảm hứng và phần thực hành riêng|Nhận là tranh gốc|Không có thông tin
`);
add(8,'Nghệ thuật trang trí đồ gia dụng','Trang trí đồ gia dụng kết hợp hình thức với bề mặt, vật liệu và sử dụng. Hoa văn có thể lặp, xen kẽ, đối xứng hoặc tự do có tổ chức; cần chịu vệ sinh và không cản thao tác.','Chọn một đồ gia dụng, phác họa tiết theo bề mặt rồi tạo mẫu trên vật liệu học tập an toàn.',`
Trang trí cốc cần xét yếu tố nào?|Mặt cong và vị trí cầm|Chỉ mặt giấy phẳng|Chỉ tên người dùng
Nhịp lặp họa tiết tạo gì?|Sự thống nhất|Thay đổi dung tích|Độ nóng
Hoa văn quá nổi ở tay cầm gây gì?|Khó sử dụng|Luôn tiện hơn|Tăng dung tích
Đồ tiếp xúc thực phẩm cần lưu ý gì?|Vật liệu trang trí an toàn phù hợp|Dùng mọi hóa chất|Chỉ màu đẹp
Đối xứng trong trang trí là gì?|Quan hệ cân bằng qua trục hoặc tâm phù hợp|Mọi phần ngẫu nhiên|Luôn một hình duy nhất
Vì sao nên thử họa tiết trên phác thảo?|Kiểm tra tỉ lệ và vị trí|Làm đồ không cần vệ sinh|Tăng kích thước thật
Màu nền và hoa văn cần gì?|Tương quan rõ và hài hòa theo ý tưởng|Luôn trùng hệt|Không cần xét nhau
Trang trí có thể dùng ít họa tiết không?|Có nếu bố cục hiệu quả|Không|Chỉ khi đồ bị hỏng
Đồ dùng dễ rửa cần tránh gì?|Trang trí bong tróc hoặc giữ bẩn|Bề mặt phù hợp|Mối nối chắc
Đánh giá thiết kế nên xét gì?|Thẩm mĩ, bền và công năng|Chỉ số màu|Chỉ độ lấp lánh
`);
add(8,'Vẻ đẹp của người lao động trong sáng tạo mĩ thuật','Diễn tả lao động cần hiểu động tác, dụng cụ, môi trường và quan hệ nhóm. Dáng nghiêng, sức căng và nhịp chuyển động làm rõ công việc; thể hiện tôn trọng người lao động, tránh khuôn mẫu hạ thấp nghề.','Ghi chép một công việc từ quan sát hoặc nguồn được phép, sáng tác thể hiện rõ động tác và môi trường lao động.',`
Dấu hiệu chính giúp nhận ra nghề trong tranh là gì?|Động tác, dụng cụ và bối cảnh|Chỉ tên người vẽ|Chỉ màu trời
Người nâng vật nặng cần chú ý tạo hình gì?|Tư thế, điểm tựa và trọng tâm|Chỉ nụ cười|Chỉ hoa văn áo
Vì sao cần tìm hiểu công việc trước vẽ?|Tránh hành động và dụng cụ sai|Để chép mọi ảnh|Để không quan sát
Dáng lặp của nhóm người có thể gợi gì?|Nhịp lao động|Thời gian chính xác|Tiền lương
Đề tài lao động nên thể hiện thái độ nào?|Tôn trọng và có căn cứ|Chế giễu nghề|Gán phẩm chất từ ngoại hình
Chi tiết phụ quá nhiều gây gì?|Làm mờ hoạt động chính|Luôn rõ hơn|Không có tác động
Tay và dụng cụ cần quan hệ nào?|Phù hợp thao tác|Tách rời vô lí|Không cần tỉ lệ
Ánh sáng có thể nhấn điều gì?|Dáng và không khí công việc|Chứng minh mọi điều kiện an toàn|Thay thế nội dung
Dùng ảnh người thật cần lưu ý gì?|Quyền sử dụng và riêng tư|Tự công khai mọi ảnh|Đổi tên là đủ
Nhận xét nên nêu gì?|Hiệu quả diễn tả động tác và cảm xúc|Chỉ nghề nào sang hơn|Chỉ bút nào đắt
`);
add(8,'Nghệ thuật trổ giấy trong trang trí','Trổ giấy tạo hình bằng quan hệ phần đặc và rỗng. Phác đường cắt, giữ cầu nối cho mảng không rời, phân biệt phần bỏ và giữ; dụng cụ phải phù hợp lứa tuổi và có hướng dẫn an toàn.','Thiết kế một mẫu trổ có các phần liên kết; dùng kéo hoặc dụng cụ phù hợp dưới hướng dẫn, thử trên giấy nháp trước.',`
Trổ giấy tạo hình nhờ quan hệ nào?|Đặc và rỗng|Chỉ âm và cao độ|Chỉ nhiệt độ
Cầu nối trong mẫu có nhiệm vụ gì?|Giữ các phần không rời nhau|Làm giấy tan|Tăng màu
Trước cắt cần đánh dấu gì?|Phần bỏ và phần giữ|Chỉ tên màu|Chỉ số người xem
Mảng giữa bị rơi khỏi mẫu thường do gì?|Thiếu cầu nối|Màu quá nhạt|Tên chủ đề ngắn
Vì sao nên thử giấy nháp?|Kiểm tra đường cắt và liên kết|Làm kéo không cần an toàn|Tăng độ dày thật
Gấp giấy rồi cắt có thể tạo gì?|Họa tiết đối xứng hoặc lặp|Màu tự phát sáng|Khối đá
Dụng cụ sắc cần sử dụng thế nào?|Có hướng dẫn và bề mặt bảo vệ|Cắt hướng vào tay|Đùa khi đang cắt
Khoảng rỗng quá nhỏ gây khó gì?|Khó cắt và dễ rách|Luôn chắc hơn|Không ảnh hưởng
Màu nền phía sau mẫu ảnh hưởng gì?|Độ rõ phần đặc rỗng|Số lỗ thật|Độ sắc kéo
Đánh giá mẫu trổ cần xét gì?|Hình rõ, liên kết và độ sạch đường cắt|Chỉ số lỗ nhiều|Chỉ khổ giấy lớn
`);
add(8,'Phương tiện giao thông công cộng trong sáng tạo mĩ thuật','Phương tiện công cộng gợi hình khối, tuyến chuyển động và quan hệ với hành khách. Quan sát đặc điểm nhận diện, tổ chức gần xa và nhịp đô thị; thông điệp tôn trọng an toàn và sử dụng chung có thể được đưa vào sản phẩm.','Sáng tác tranh hoặc mô hình phương tiện công cộng, thể hiện đặc điểm và hoạt động hành khách phù hợp.',`
Xe buýt có thể nhận ra qua đặc điểm nào?|Thân dài, cửa và nhiều chỗ hành khách|Chỉ hai bánh xe đạp|Chỉ cánh buồm
Vẽ thân xe nên phác gì trước?|Khối lớn và tỉ lệ|Chỉ biển số nhỏ|Chỉ chữ kí
Bánh xe nhìn xiên thường gợi hình nào?|Elip|Luôn tam giác|Luôn đường thẳng
Người xếp hàng lên xe thể hiện gì?|Hoạt động dùng giao thông công cộng|Chỉ tĩnh vật|Không có nội dung
Phối hợp xe gần và xa giúp gì?|Gợi không gian tuyến phố|Đổi tốc độ thật|Đổi giá vé
Vì sao cần quan sát loại phương tiện?|Giữ đặc điểm nhận diện|Để mọi xe giống nhau|Để không cần tỉ lệ
Thông điệp an toàn nào phù hợp?|Chờ xe ở vị trí an toàn và lên xuống đúng nơi|Chạy đuổi giữa đường|Đùa trên cửa xe
Mô hình xe cần kiểm tra gì?|Liên kết và độ ổn định|Chỉ màu nền ảnh|Chỉ nhãn keo
Chi tiết nào có thể giản lược ở khổ nhỏ?|Chi tiết phụ không quyết định loại xe|Mọi bánh và cửa|Hình khối chính
Nhận xét sản phẩm dựa gì?|Đặc điểm phương tiện và tổ chức hình|Chỉ giá xe thật|Chỉ hãng màu
`);
add(8,'Thiết kế, trang trí áo phông','Áo phông là bề mặt mặc trên cơ thể, hình chữ cần phù hợp vị trí, kích thước và người dùng. Thiết kế phải đọc được khi mặc, có điểm nhấn, tính đến phương pháp in và chất liệu an toàn.','Thiết kế mặt trước hoặc sau áo cho nhóm giả định, thử trên hình dáng áo và trình bày bản màu, bản một màu.',`
Hình trên áo cần xét bề mặt nào?|Bề mặt cong và chuyển động khi mặc|Chỉ mặt bàn cố định|Chỉ khung tranh
Vì sao không đặt chữ nhỏ ngay nếp gấp chính?|Khó đọc khi mặc|Làm áo rộng hơn|Đổi chất vải
Thiết kế áo nhóm cần gì?|Dấu hiệu nhận diện thống nhất|Mọi áo thông tin mâu thuẫn|Chỉ chữ thật dài
Thử bản một màu giúp gì?|Kiểm tra độ rõ và khả năng in|Xóa mọi ý tưởng|Làm vải dày hơn
Chọn mực hoặc vật liệu trang trí cần gì?|Phù hợp vải và an toàn|Dùng mọi hóa chất|Chỉ độ thơm
Hình quá lớn phủ mọi vị trí có thể gây gì?|Mất cân đối hoặc khó sử dụng|Luôn tốt nhất|Không ảnh hưởng
Logo người khác có dùng tự do để bán áo không?|Không, cần quyền sử dụng|Có vì áo nhỏ|Có nếu đổi nền
Màu áo và màu hình cần quan hệ nào?|Tương phản đủ rõ theo ý tưởng|Luôn giống hệt|Không cần xem cùng
Phác trên mẫu áo có lợi gì?|Kiểm tra tỉ lệ và vị trí thực tế|Tăng số áo thật|Thay thế mọi thử in
Đánh giá áo nên xét gì?|Thẩm mĩ, nhận diện và mặc sử dụng|Chỉ giá cao|Chỉ số màu
`);
add(8,'Một số tác giả, tác phẩm mĩ thuật Việt Nam thời kì hiện đại','Mĩ thuật Việt Nam hiện đại có nhiều tác giả, chất liệu và cách khai thác con người, cảnh vật, lịch sử. Đọc thông tin tác phẩm đúng nguồn; phân tích bố cục, nét, màu và chất liệu thay vì gán mọi tác phẩm cùng phong cách.','Chọn hai tác phẩm Việt Nam hiện đại có nguồn bảo tàng, lập phiếu tác giả-chất liệu-nội dung và viết nhận xét tạo hình.',`
Phiếu tác phẩm cần thông tin nào có căn cứ?|Tác giả, tên, chất liệu và nguồn|Niên đại tự đoán|Giá bịa
Tranh sơn mài và tranh lụa khác nhau ở gì?|Chất liệu và kĩ thuật|Cả hai luôn ảnh chụp|Cả hai không có màu
Muốn nói tác phẩm gợi lao động cần chỉ ra gì?|Hình người, dụng cụ và hành động|Chỉ tên khung|Chỉ số lượt thích
Vì sao không tự gán tác giả từ ảnh không nguồn?|Dễ sai thông tin|Mọi tranh cùng tác giả|Chữ kí luôn đọc được
Bố cục góp phần gì vào tác phẩm?|Tổ chức nội dung và nhịp nhìn|Thay đổi ngày sáng tác|Tạo nguồn tư liệu mới
Màu và nét có thể khác giữa hai họa sĩ không?|Có|Không|Chỉ nếu cùng tuổi
Nhận xét có căn cứ khác lời khen chung ở đâu?|Nêu chi tiết cụ thể hỗ trợ nhận định|Luôn phải dài|Chỉ dùng từ khó
Học từ tác phẩm nên làm gì?|Phân tích rồi thử cách xử lí riêng có ghi nguồn|Nhận bản sao là tranh gốc|Xóa thông tin tác giả
Nguồn nào thích hợp xác minh tác phẩm?|Bảo tàng hoặc tư liệu chính thức phù hợp|Lời đồn không tên|Ảnh quảng cáo bị cắt
So sánh hai tác phẩm nên xét gì?|Nội dung, chất liệu và tạo hình|Chỉ giá khung|Chỉ tranh nào to
`);
add(8,'Nghệ thuật thiết kế Việt Nam thời kì hiện đại','Thiết kế hiện đại Việt Nam gắn giao tiếp, trang phục, đồ dùng và không gian với đời sống. Phân biệt thiết kế đồ họa, thời trang và sản phẩm theo công năng; ý tưởng cần được thử qua người dùng, vật liệu và bối cảnh.','Phân loại sản phẩm thiết kế Việt Nam có nguồn rồi phát triển một mẫu phục vụ nhu cầu học đường.',`
Áp phích và bộ chữ thường thuộc lĩnh vực nào?|Thiết kế đồ họa|Chỉ điêu khắc đá|Chỉ thiên văn
Thiết kế ghế cần cân nhắc gì?|Dáng, vật liệu và tư thế ngồi|Chỉ màu ảnh|Chỉ tên người bán
Trang phục thuộc lĩnh vực nào?|Thiết kế thời trang|Chỉ tranh tĩnh vật|Chỉ địa chất
Vì sao thiết kế cần hiểu người dùng?|Đáp ứng nhu cầu và thao tác|Để bỏ công năng|Để mọi sản phẩm giống nhau
Đồ đẹp nhưng khó cầm có hạn chế gì?|Thiếu phù hợp sử dụng|Luôn tốt vì đẹp|Không cần sửa
Khai thác truyền thống trong thiết kế hiện đại nên làm gì?|Chọn lọc có hiểu biết và ghi nguồn|Chép tùy ý mọi biểu tượng|Bỏ mọi thông tin
Mẫu thử giúp đánh giá gì?|Hình thức và hoạt động thực tế|Niên đại cổ đại|Mọi thị hiếu tương lai
Thiết kế cho trường học cần xét gì?|Bối cảnh, độ bền và an toàn|Chỉ hiệu ứng lạ|Chỉ giá cao
Nhất quán hình chữ màu có lợi gì?|Nhận diện và giao tiếp|Làm thông tin sai thành đúng|Tăng trọng lượng
Đánh giá thiết kế không nên chỉ dựa gì?|Số lượt thích|Công năng|Tính rõ ràng
`);
add(8,'Ngành, nghề liên quan đến mĩ thuật tạo hình','Mĩ thuật tạo hình liên quan họa sĩ, nhà điêu khắc, người làm tranh in và các hoạt động sáng tác, trưng bày. Nghề cần quan sát, ý tưởng, kĩ thuật và lao động liên tục; phân biệt theo công việc thực tế, không chỉ danh xưng.','Tìm hiểu một nghề tạo hình từ nguồn đáng tin, lập bảng nhiệm vụ-kĩ năng-sản phẩm và thử một thao tác vừa sức.',`
Người sáng tác tranh chủ yếu gọi là gì?|Họa sĩ|Kĩ sư điện duy nhất|Nhà địa chất
Người tạo tượng và khối nghệ thuật làm nghề nào?|Điêu khắc|Chỉ thiết kế chữ|Chỉ kế toán
Đồ họa tranh in liên quan thao tác nào?|Tạo bản và in hình|Chỉ dựng nhà thật|Chỉ trộn thức ăn
Nghề tạo hình cần quan sát để làm gì?|Phát triển hình tượng và ý tưởng|Thay mọi luyện tập|Chỉ đếm người xem
Kĩ thuật và ý tưởng có quan hệ nào?|Hỗ trợ nhau trong sáng tác|Loại trừ nhau|Chỉ cần một tên nghề
Hồ sơ sản phẩm nghề giúp gì?|Thể hiện quá trình và năng lực|Thay mọi tác phẩm|Chỉ ghi giá
Vì sao không đánh giá nghề chỉ bằng một tác phẩm nổi tiếng?|Công việc có nhiều nhiệm vụ và quá trình|Mọi người cùng cách làm|Nghề không cần học
Tìm hiểu nghề nên dùng nguồn nào?|Người làm nghề và tư liệu đáng tin|Tin đồn giấu tên|Quảng cáo không kiểm chứng
Thử nặn hình giúp khám phá gì?|Hứng thú và thao tác tạo khối|Quyết định chắc chắn nghề cả đời|Thu nhập tương lai chính xác
Thái độ phù hợp với nghề là gì?|Tôn trọng lao động sáng tạo|Cho rằng chỉ cần tài năng không rèn|Chép tác phẩm không phép
`);
add(8,'Đặc trưng của ngành, nghề liên quan đến mĩ thuật tạo hình','Lao động tạo hình có quá trình nghiên cứu, phác thảo, thử chất liệu, sáng tác và trưng bày. Mỗi nghề có công cụ và yêu cầu an toàn riêng; phản hồi giúp chỉnh tác phẩm, còn hồ sơ ghi sự phát triển thay vì chỉ kết quả cuối.','Phân tích quy trình một nghề, lập kế hoạch một sản phẩm nhỏ và lưu phác thảo, thử nghiệm, ảnh hoàn thiện, tự nhận xét.',`
Quy trình sáng tác thường bắt đầu bằng gì?|Nghiên cứu và xây ý tưởng|Bán ngay khi chưa có sản phẩm|Chỉ chọn khung
Vì sao cần thử chất liệu?|Hiểu khả năng thể hiện và giới hạn|Để không cần kĩ thuật|Để mọi vật liệu giống nhau
Nhà điêu khắc cần chú ý điều gì hơn vẽ phẳng?|Khối và nhiều hướng nhìn|Chỉ một dòng chữ|Chỉ nền giấy
Làm tranh in cần chú ý an toàn gì?|Dụng cụ khắc và vật liệu in|Chỉ tên màu|Không cần vì là nghệ thuật
Hồ sơ quá trình nên giữ gì?|Phác thảo, thử nghiệm và điều chỉnh|Chỉ ảnh nhận thưởng|Chỉ lời khen
Phản hồi chuyên môn có vai trò gì?|Giúp nhìn điểm cần cải thiện|Quyết định mọi tác phẩm giống nhau|Thay thế người sáng tác
Vì sao cần quản lí thời gian nghề?|Có nhiều bước và yêu cầu hoàn thiện|Nghệ thuật không có quá trình|Để không cần làm mẫu
Tôn trọng bản quyền thể hiện ở đâu?|Ghi nguồn và dùng tác phẩm đúng quyền|Nhận mọi hình là của mình|Xóa chữ kí
Một lần thử chưa tốt nên làm gì?|Phân tích lỗi và luyện tiếp|Kết luận không bao giờ học được|Che mọi sản phẩm
Đặc trưng chung của nghề tạo hình là gì?|Biểu đạt bằng yếu tố thị giác và vật liệu|Chỉ làm số liệu kế toán|Không cần quan sát
`);
add(9,'Vẻ đẹp cuộc sống trong tác phẩm mĩ thuật','Cảnh vật và sinh hoạt trở thành tác phẩm qua chọn góc nhìn, khoảnh khắc, bố cục và chất liệu. Vẻ đẹp không chỉ là cảnh đẹp sẵn có mà còn từ quan hệ hình, nhịp, màu và cách biểu đạt của nghệ sĩ.','Chọn cảnh đời sống đã quan sát, ghi ba chi tiết và tạo sản phẩm làm rõ một góc nhìn riêng.',`
Nguồn cảm hứng đời sống có thể là gì?|Cảnh vật và sinh hoạt gần gũi|Chỉ danh lam nổi tiếng|Chỉ mẫu có giá cao
Cùng một cảnh, tác phẩm có thể khác nhau vì sao?|Góc nhìn và cách biểu đạt khác|Mọi người bắt buộc vẽ giống|Chỉ tên khung
Chọn khoảnh khắc giúp gì?|Tập trung nội dung|Đưa mọi thời điểm ngang nhau|Loại bỏ quan sát
Tương quan hình lớn nhỏ tạo gì?|Nhịp và trọng tâm|Niên đại thật|Khối lượng chính xác
Giản lược có nghĩa gì?|Giữ đặc điểm cần thiết theo ý tưởng|Xóa mọi hình|Không cần hiểu đối tượng
Chất liệu góp phần gì?|Bề mặt và cách thể hiện|Chỉ giá bán|Thay thế mọi nội dung
Nhận xét vẻ đẹp cần nêu gì?|Chi tiết tạo hình hỗ trợ cảm nhận|Chỉ nói thích|Chỉ người vẽ nổi tiếng
Vì sao cần giữ cảnh quan khi quan sát?|Tôn trọng nguồn cảm hứng và môi trường|Để có quyền phá sau khi vẽ|Cảnh quan không quan trọng
Ảnh tham khảo nên dùng thế nào?|Đúng quyền và ghi nguồn phù hợp|Xóa tên tác giả|Nhận là tự chụp
Điều chỉnh bố cục nên theo gì?|Nội dung và cách dẫn mắt|Chỉ thêm vật cho đầy|Chỉ đổi chữ kí
`);
add(9,'Thiết kế phụ kiện thời trang','Phụ kiện kết hợp thẩm mĩ với cơ thể, trang phục và thao tác. Hình dáng, kích thước, vật liệu, mối nối và màu phải phù hợp người dùng; thử mẫu giúp kiểm tra cân đối, độ bền và sự thoải mái.','Thiết kế một phụ kiện cho trang phục cụ thể, làm mẫu vật liệu an toàn và kiểm tra thao tác đeo hoặc sử dụng.',`
Phụ kiện thời trang có thể là gì?|Túi, vòng hoặc kẹp phù hợp|Chỉ tranh tường|Chỉ ghế
Kích thước phụ kiện cần quan hệ gì?|Phù hợp cơ thể và trang phục|Càng lớn càng tốt|Không cần người dùng
Mối nối vòng hoặc dây đeo cần gì?|Chắc và an toàn|Chỉ đẹp khi chụp|Dễ bung
Vật liệu chạm da cần kiểm tra gì?|An toàn và không có cạnh gây tổn thương|Chỉ độ bóng|Chỉ giá
Màu phụ kiện nên xét gì?|Quan hệ với trang phục|Chỉ màu bàn|Không cần xem tổng thể
Thử đeo mẫu giúp gì?|Kiểm tra thoải mái và cân đối|Tăng số sản phẩm thật|Thay thế mọi phác thảo
Phụ kiện quá nặng gây hạn chế gì?|Khó sử dụng và có thể gây khó chịu|Luôn sang hơn|Không ảnh hưởng
Trang trí che khóa túi cần sửa gì?|Bố trí hình và thao tác khóa|Chỉ thêm màu|Chỉ đổi tên
Phác nhiều phương án để làm gì?|So sánh giải pháp|Dùng tất cả cùng lúc|Tránh chọn người dùng
Đánh giá phụ kiện cần gì?|Hình thức, độ bền và sử dụng|Chỉ giá cao|Chỉ số màu
`);
add(9,'Một số trào lưu của nghệ thuật đương đại thế giới','Nghệ thuật đương đại có sắp đặt, trình diễn, hình ảnh động và nhiều cách kết hợp vật liệu, không gian, thời gian, người xem. Phân tích ý tưởng cùng hình thức thể hiện; không gọi mọi vật lạ là nghệ thuật chỉ vì lạ.','Chọn hai hình thức đương đại từ tư liệu có nguồn, so sánh vai trò không gian-thời gian-người xem rồi phác ý tưởng nhỏ.',`
Sắp đặt thường tổ chức những gì?|Vật liệu và không gian|Chỉ một từ viết|Chỉ số liệu
Trình diễn có yếu tố nổi bật nào?|Hành động theo thời gian|Luôn chỉ là tượng đá|Không có người thực hiện
Video art dùng phương tiện nào?|Hình ảnh động và thời gian|Chỉ khắc gỗ|Chỉ xây tường
Vì sao tác phẩm đương đại cần xét ý tưởng?|Hình thức phục vụ nội dung biểu đạt|Chỉ lạ là đủ|Không có thông điệp
Người xem có thể tham gia tác phẩm không?|Có trong hình thức tương tác phù hợp|Không bao giờ|Chỉ được nhìn ảnh
Vật liệu đời thường có thể được dùng thế nào?|Tổ chức lại có chủ đích|Tự đặt bất kì là luôn có ý nghĩa|Không được dùng
Không gian trưng bày ảnh hưởng gì?|Cách trải nghiệm và quan hệ vật|Tên nguyên tố|Niên đại tự thay đổi
Nhận xét cần phân biệt gì?|Điều quan sát được và diễn giải|Mọi suy đoán là sự thật|Chỉ giá vé
Thử ý tưởng trình diễn ở trường cần gì?|An toàn và phù hợp bối cảnh|Gây nguy hiểm để nổi bật|Không cần xin phép nơi dùng
Nguồn tư liệu tác phẩm cần nêu gì?|Tác giả, tên và nơi công bố nếu có|Tên tự bịa|Không cần nguồn
`);
add(9,'Thiết kế giá đỡ thiết bị công nghệ','Giá đỡ cần giữ thiết bị ổn định ở góc nhìn phù hợp. Đo kích thước, tính đế, trọng tâm, rãnh giữ và đường dây; thử mẫu bằng thiết bị hoặc vật thay thế an toàn trước trang trí.','Làm giá đỡ mẫu cho thiết bị giả định, kiểm tra độ nghiêng, chống trượt và lối dây; dùng vật thay thế khi thử.',`
Yêu cầu cốt lõi của giá đỡ là gì?|Giữ thiết bị ổn định và dùng thuận tiện|Chỉ màu lạ|Chỉ cao nhất
Trước thiết kế cần biết gì?|Kích thước và cách dùng thiết bị|Chỉ tên người bán|Chỉ giá keo
Đế quá hẹp dễ gây gì?|Lật đổ|Tăng độ ổn định chắc chắn|Không có tác động
Rãnh giữ thiết bị cần thế nào?|Vừa và không gây xước|Càng sắc càng tốt|Không cần khớp
Góc nghiêng ảnh hưởng gì?|Khả năng nhìn và thao tác|Dung lượng bộ nhớ|Tốc độ mạng
Chỗ luồn dây cần xét gì?|Không bị chèn và dễ kết nối|Che cổng cắm|Dán kín mọi cổng
Thử bằng vật thay thế có lợi gì?|Hạn chế rủi ro cho thiết bị thật|Không đo được kích thước|Làm giá đỡ tự bền
Vật liệu yếu ở chỗ chịu lực cần gì?|Gia cường hoặc thay vật liệu|Chỉ thêm họa tiết|Chỉ đổi tên
Bề mặt tiếp xúc nên có tính gì?|Ổn định và hạn chế trượt xước|Trơn tối đa|Có vật nhọn
Đánh giá giá đỡ cần xét gì?|Độ vững, góc nhìn và thao tác|Chỉ ảnh đẹp|Chỉ số màu
`);
add(9,'Thiết kế bìa sách','Bìa sách là thiết kế giao tiếp về nội dung và người đọc. Tên sách, tác giả, hình ảnh và màu cần có thứ bậc; tính cả mặt trước, gáy, mặt sau, khổ thật và quyền dùng hình.','Thiết kế bìa trước-gáy-sau cho một cuốn sách giả định, thử thu nhỏ và giải thích quan hệ hình với nội dung.',`
Bìa sách cần truyền gì?|Nội dung và dấu hiệu nhận diện sách|Toàn bộ văn bản bên trong|Chỉ giá giấy
Thông tin thường cần nhấn là gì?|Tên sách|Mã màu bút|Tên người xem
Thứ bậc chữ giúp gì?|Đọc theo mức quan trọng|Làm mọi chữ cạnh tranh ngang nhau|Che hình
Hình bìa nên quan hệ thế nào với nội dung?|Gợi đúng chủ đề và đối tượng đọc|Cố tình hoàn toàn sai|Không cần liên quan
Gáy sách cần xét gì?|Độ dày và khả năng đọc khi xếp|Chỉ mặt bàn|Chỉ hình trước
Vì sao thử ở khổ thật?|Kiểm tra chữ và chi tiết|Đổi số trang thật|Tạo quyền dùng ảnh
Nền quá rối dưới tên sách cần sửa gì?|Giảm rối hoặc tăng tương phản chữ|Thêm chữ nhỏ|Che tên sách
Ảnh dùng trên bìa cần gì?|Quyền sử dụng phù hợp|Chỉ tải được là dùng tự do|Xóa nguồn
Mặt sau cần phối hợp gì?|Thông tin và thiết kế chung|Mâu thuẫn hoàn toàn với mặt trước|Không cần bố cục
Đánh giá bìa cần xét gì?|Nội dung, độ rõ và hệ thống hình chữ|Chỉ số hiệu ứng|Chỉ giá in
`);
add(9,'Tranh minh họa','Minh họa kết nối văn bản với hình ảnh, chọn cảnh, nhân vật và chi tiết làm rõ ý. Không nhất thiết vẽ mọi câu; bố cục, điểm nhìn và màu phải phù hợp mạch truyện, người đọc và vị trí chữ.','Đọc một đoạn văn được phép dùng, chọn khoảnh khắc để minh họa, chừa vùng chữ và giải thích chi tiết đã chọn.',`
Minh họa có quan hệ gì với văn bản?|Làm rõ hoặc phát triển ý bằng hình|Luôn không liên quan|Chép mọi chữ thành hình
Trước vẽ cần làm gì?|Đọc và xác định nội dung chính|Chọn màu rồi bỏ truyện|Chép tranh khác
Có cần vẽ mọi câu trong một tranh không?|Không, chọn khoảnh khắc tiêu biểu|Có bắt buộc|Chỉ được vẽ câu cuối
Nhân vật qua các hình liên tiếp cần gì?|Nhận diện nhất quán phù hợp mạch truyện|Đổi hoàn toàn không lí do|Không có đặc điểm
Chừa vùng chữ có lợi gì?|Hình và văn bản không cản nhau|Tăng số trang thật|Bỏ mọi bố cục
Chi tiết trái hẳn nội dung cần xem lại gì?|Cách hiểu văn bản|Chỉ giá màu|Chỉ khổ giấy
Màu có thể hỗ trợ điều gì?|Không khí và cảm xúc đoạn văn|Thay mọi thông tin tác giả|Tạo kết thúc bắt buộc
Minh họa thiếu chi tiết quan trọng nên sửa gì?|Bổ sung dấu hiệu phục vụ ý chính|Thêm nền không liên quan|Chỉ đổi chữ kí
Nguồn truyện và ảnh tham khảo cần gì?|Ghi và tôn trọng quyền phù hợp|Xóa tên|Nhận là mình viết
Đánh giá minh họa dựa gì?|Liên hệ văn bản và hiệu quả hình ảnh|Chỉ giống ảnh chụp|Chỉ màu nhiều
`);
add(9,'Cảm hứng trong sáng tác hội họa','Cảm hứng có thể từ trải nghiệm, thiên nhiên, con người, kí ức hoặc tác phẩm đã tìm hiểu. Chuyển cảm nhận thành lựa chọn hình, màu và bố cục; ghi quá trình phát triển để phân biệt lấy cảm hứng với sao chép.','Lập nhật kí cảm hứng từ một trải nghiệm, phác hai cách thể hiện rồi chọn một phương án và giải thích.',`
Cảm hứng có thể đến từ đâu?|Trải nghiệm và quan sát|Chỉ tác phẩm nổi tiếng|Chỉ màu đắt
Từ cảm xúc tới tranh cần bước nào?|Chọn hình, màu và bố cục|Chỉ ghi chữ cảm xúc|Bỏ mọi ý tưởng
Lấy cảm hứng khác sao chép nhận là của mình ở đâu?|Phát triển cách thể hiện riêng và ghi nguồn|Chỉ đổi tên|Xóa chữ kí
Nhật kí ý tưởng giúp gì?|Theo dõi quá trình lựa chọn|Thay thế mọi sản phẩm|Tạo tài năng tức thì
Cùng kí ức có thể có nhiều hòa sắc không?|Có|Không|Chỉ được màu thật
Vì sao thử nhiều phác thảo?|Tìm cách biểu đạt phù hợp|Để mọi tranh giống nhau|Để tránh quan sát
Cảm xúc buồn có bắt buộc chỉ dùng màu đen không?|Không, phụ thuộc cách thể hiện|Có luôn|Không được vẽ cảm xúc
Điểm nhấn nên phục vụ gì?|Ý tưởng cảm xúc chính|Chỉ chỗ còn trống|Chỉ chữ kí
Góp ý có thể giúp gì?|Nhìn rõ hiệu quả biểu đạt|Thay mọi lựa chọn tác giả|Buộc mọi tranh một kiểu
Giới thiệu tranh cần giải thích gì?|Nguồn cảm hứng và quyết định tạo hình|Chỉ thời gian mua màu|Chỉ khổ khung
`);
add(9,'Thiết kế hình ảnh nhận diện thương hiệu','Hệ nhận diện phối hợp logo, chữ, màu và cách bố trí nhất quán trên nhiều sản phẩm. Thiết kế cần rõ mục tiêu, đối tượng và bối cảnh; thử thu nhỏ, đơn sắc và nhiều nền để kiểm tra khả năng nhận diện.','Tạo nhận diện cho câu lạc bộ giả định gồm logo, thẻ và áp phích; nêu quy tắc dùng màu và chữ.',`
Nhận diện thương hiệu là một logo riêng lẻ thôi không?|Không, còn hệ thống hình chữ màu|Có luôn|Chỉ là giá bán
Màu chủ đạo nhất quán giúp gì?|Nhận biết giữa nhiều sản phẩm|Mọi sản phẩm cùng công năng|Tự tạo quyền pháp lí
Bộ chữ nên chọn theo gì?|Tính cách và khả năng đọc|Chỉ phức tạp nhất|Chỉ ngẫu nhiên
Logo trên thẻ và áp phích cần gì?|Giữ đặc điểm nhận diện|Đổi mọi nét không lí do|Không cần cùng tên
Quy chuẩn dùng logo giúp gì?|Tránh biến dạng và sử dụng thiếu nhất quán|Không cho sáng tạo bất cứ gì|Làm tăng khổ giấy
Thu nhỏ logo để kiểm tra gì?|Độ rõ hình chữ|Giá thương hiệu|Thời gian sản xuất
Sao chép nhận diện đã có có phù hợp không?|Không, cần tôn trọng quyền và tính riêng|Có nếu đổi một chữ|Có vì là hình nhỏ
Thiết kế cho câu lạc bộ thiếu nhi cần xét gì?|Đối tượng và bối cảnh sử dụng|Chỉ sở thích người in|Chỉ số hiệu ứng
Mọi thông tin cần cùng cỡ chữ không?|Không, cần thứ bậc|Có bắt buộc|Chỉ dùng một từ
Đánh giá hệ nhận diện cần gì?|Nhất quán, rõ và ứng dụng được|Chỉ số sản phẩm nhiều|Chỉ độ đắt
`);
add(9,'Tỉ lệ và hình khối của đồ vật','Vẽ đồ vật cần so tổng thể, trục và tỉ lệ bộ phận từ một điểm nhìn. Quy các phần về khối đơn giản, xét che khuất và sáng tối; đo so sánh giúp điều chỉnh nhưng không thay quan sát cấu trúc.','Sắp hai đồ vật, phác khối và trục, so tỉ lệ rồi hoàn thiện một bản theo mẫu với nguồn sáng xác định.',`
Vẽ bình trước hết nên xác định gì?|Trục và khối tổng thể|Chỉ nhãn nhỏ|Chỉ hoa văn
Tỉ lệ là quan hệ gì?|Kích thước giữa các bộ phận|Tên vật liệu|Giá sản phẩm
Cốc trụ nhìn xiên có miệng thường dạng gì?|Elip|Tam giác|Đường thẳng mọi lúc
Vì sao giữ điểm nhìn ổn định?|Tương quan hình không thay đổi tùy lúc|Để mẫu tự phát sáng|Để không cần đo
Quả tròn có thể quy về khối nào?|Cầu|Hộp dài|Chóp vuông
Trục nghiêng sai có thể ảnh hưởng gì?|Dáng và cảm giác cân bằng vật|Tên đồ vật|Khối lượng thật
Đo so sánh bằng bút cần giữ gì?|Cách ngắm và khoảng cách nhất quán|Mỗi lần đổi tư thế ngẫu nhiên|Chỉ nhắm cả hai mắt
Sáng tối có vai trò gì?|Diễn tả bề mặt khối|Thay thế mọi đường bao|Chỉ che lỗi
Bộ phận quá to so mẫu nên sửa gì?|Tỉ lệ tương quan|Chỉ tô đậm|Chỉ đổi nền
Nhận xét bài theo mẫu nên dựa gì?|Cấu trúc, tỉ lệ và khối|Chỉ số màu|Chỉ độ bóng giấy
`);
add(9,'Nguyên mẫu trong tác phẩm điêu khắc','Nguyên mẫu cung cấp cấu trúc và đặc điểm để nhà điêu khắc chọn lọc, cách điệu hoặc khái quát thành khối. Cần xét nhiều góc, khoảng đặc rỗng, đế và vật liệu; không đồng nhất điêu khắc với sao chụp nguyên mẫu.','Quan sát một nguyên mẫu đơn giản, phác nhiều phía rồi nặn hình có chọn lọc, thử độ ổn định của đế.',`
Nguyên mẫu trong điêu khắc là gì?|Đối tượng được quan sát và khai thác|Chỉ khung ảnh|Chỉ nhãn màu
Vì sao quan sát nhiều phía?|Hiểu hình khối ba chiều|Để mọi phía giống hệt|Để không cần nặn
Khái quát hình là gì?|Giữ đặc điểm chính bằng khối rõ|Bỏ mọi cấu trúc|Chỉ sao chụp ảnh
Khoảng rỗng giữa các bộ phận có vai trò gì?|Tham gia cấu trúc và nhịp khối|Luôn là lỗi|Không nhìn thấy được
Đế cần phù hợp gì?|Trọng tâm và tư thế khối|Chỉ màu bàn|Chỉ tên tác giả
Vật liệu mềm cho phép gì?|Nặn và điều chỉnh khối phù hợp|Chỉ khắc bằng mọi máy|Không thể sửa
Tượng theo mẫu có cần giống ảnh tuyệt đối không?|Không, có lựa chọn biểu đạt|Có luôn|Chỉ được một tỉ lệ
Chi tiết nhỏ quá yếu cần sửa gì?|Giản lược hoặc gia cường phù hợp|Chỉ tô màu|Chỉ đổi tên
Trưng bày tượng cần tính gì?|Hướng nhìn và độ an toàn|Chỉ giấy lót|Không gian không quan trọng
Nhận xét điêu khắc nên xét gì?|Khối, nhịp, vật liệu và ý tưởng|Chỉ cân nặng|Chỉ giá đất nặn
`);
add(9,'Vẻ đẹp tạo hình con rối','Con rối kết hợp hình tượng nhân vật với cơ chế điều khiển. Dáng, mặt, trang phục và màu giúp nhận tính cách; khớp, dây hoặc tay điều khiển phải phù hợp chuyển động, vật liệu nhẹ bền an toàn.','Tạo một rối đơn giản có khả năng điều khiển, thử ba động tác và chỉnh phần vướng hoặc khó nhìn.',`
Con rối khác tượng tĩnh ở yêu cầu nào?|Có cơ chế biểu diễn hoặc điều khiển|Luôn làm bằng vàng|Không có tạo hình
Khuôn mặt rối giúp thể hiện gì?|Tính cách và cảm xúc|Giá bán chính xác|Tốc độ âm thanh
Vật liệu quá nặng gây khó gì?|Điều khiển và giữ chuyển động|Luôn múa tốt hơn|Không ảnh hưởng
Khớp nối cần gì?|Chắc nhưng cho phép động tác phù hợp|Dán cứng mọi phần|Dễ bung
Trang phục che chỗ điều khiển cần xử lí gì?|Điều chỉnh để không vướng|Thêm lớp che nữa|Bỏ thử chuyển động
Màu và hình rối cần xét gì?|Độ rõ khi biểu diễn|Chỉ nhìn sát 1 cm|Chỉ nền bàn học
Rối tay dùng cách điều khiển nào?|Tay người trong hoặc dưới bộ phận rối|Chỉ gió tự nhiên|Chỉ bánh xe
Vì sao cần thử động tác?|Kiểm tra hiệu quả và lỗi cấu tạo|Tạo giá trị cổ vật|Thay mọi phác thảo
Chi tiết sắc cần tránh vì sao?|Nguy cơ gây thương tích|Làm rối quá nhẹ|Không có màu
Đánh giá con rối nên kết hợp gì?|Tạo hình nhân vật và khả năng diễn|Chỉ trang trí|Chỉ độ nặng
`);
add(9,'Tạo hình nhân vật múa rối nước','Rối nước cần hình tượng rõ trên mặt nước, cấu tạo ổn định và vật liệu phù hợp môi trường ẩm. Phao, đế hoặc cơ chế điều khiển quyết định cân bằng; mẫu học tập thử trong chậu nhỏ dưới hướng dẫn, không tự ra vùng nước nguy hiểm.','Thiết kế rối nước mẫu bằng vật liệu an toàn, thử cân bằng trong chậu với người hướng dẫn và ghi điều chỉnh.',`
Rối nước cần thích nghi môi trường nào?|Mặt nước và độ ẩm|Chỉ sa mạc khô|Chỉ chân không
Hình tượng nhìn từ xa nên thế nào?|Rõ dáng và chi tiết chính|Toàn chi tiết li ti|Không có điểm nhấn
Cân bằng rối trên nước phụ thuộc gì?|Phân bố khối và phần nổi|Chỉ màu áo|Chỉ tên nhân vật
Vật liệu hút nước nhiều có thể gây gì?|Nặng thêm và đổi độ ổn định|Luôn nhẹ hơn|Không thay đổi
Mối nối cần chịu điều kiện gì?|Ẩm và chuyển động phù hợp|Chỉ nhìn ảnh|Không cần bền
Vì sao thử trong chậu nhỏ an toàn?|Kiểm tra mẫu mà giảm rủi ro|Để thay mọi đo đạc|Để rối luôn thành hiện vật thật
Màu không bền nước gây hạn chế gì?|Bong trôi và có thể làm bẩn nước|Luôn tăng độ nổi|Tăng sức bền
Cơ chế điều khiển cần làm gì?|Tạo động tác mà không phá cân bằng|Chỉ để trang trí|Làm rối chìm mọi lúc
Có nên tự xuống ao sâu để thử mô hình không?|Không|Có vì là bài mĩ thuật|Có nếu rối đẹp
Nhận xét mẫu cần xét gì?|Hình tượng, nổi ổn định và thao tác|Chỉ số màu|Chỉ kích thước lớn
`);
add(9,'Khuynh hướng sáng tác mĩ thuật','Sáng tác đương đại có nhiều khuynh hướng về ý tưởng, chất liệu và quan hệ người xem. Phân tích lựa chọn tạo hình cùng bối cảnh; cảm nhận cá nhân cần dựa chi tiết, không biến một cách nhìn thành kết luận duy nhất.','Chọn hai tác phẩm đương đại Việt Nam có nguồn, ghi ý tưởng và phương tiện; phác một cách thể hiện vấn đề gần gũi.',`
Khuynh hướng sáng tác có thể khác nhau ở gì?|Ý tưởng, vật liệu và cách biểu đạt|Chỉ tên phòng|Chỉ giá vé
Vì sao không thể đánh giá chỉ bằng giống thật?|Có nhiều mục tiêu biểu đạt khác nhau|Mọi hình đều không cần ý nghĩa|Chỉ ảnh chụp là nghệ thuật
Tác phẩm dùng vật liệu tái dùng có thể đặt câu hỏi gì?|Tiêu dùng và môi trường theo ý tưởng|Chỉ nguyên tử mới|Không thể có nội dung
Người xem diễn giải khác nhau cần làm gì?|Nêu chi tiết hỗ trợ cách hiểu|Khẳng định mọi suy đoán là sự thật|Chỉ bỏ qua tác phẩm
Bối cảnh trưng bày ảnh hưởng gì?|Trải nghiệm và ý nghĩa đọc được|Tên vật liệu thật|Khối lượng nguyên tố
Kết hợp hình ảnh và âm thanh thuộc cách nào?|Phối hợp phương tiện biểu đạt|Chỉ tranh in truyền thống|Không có tạo hình
Nguồn thông tin tác phẩm nên gì?|Xác minh và ghi rõ|Tự gán tác giả|Chỉ dùng tin đồn
Thử nghiệm chất liệu cần gì?|Ý tưởng và kiểm tra an toàn|Nguy hiểm để nổi bật|Không cần mục tiêu
Phản hồi khác ý tác giả có nên xem xét không?|Có, để hiểu hiệu quả truyền đạt|Không bao giờ|Chỉ nhận lời khen
Giới thiệu sáng tác cần nêu gì?|Vấn đề, lựa chọn hình thức và quá trình|Chỉ giá vật liệu|Chỉ tên dài
`);
add(9,'Thiết kế sản phẩm đồ gia dụng từ vật liệu đã qua sử dụng','Tái sử dụng biến vật liệu cũ thành đồ dùng có công năng mới. Phân loại độ sạch, độ bền và rủi ro, đo kích thước, tạo mối nối rồi thử; hiệu quả không chỉ ở trang trí mà cả khả năng dùng và giảm lãng phí.','Thiết kế đồ gia dụng nhỏ từ vật liệu sạch, làm mẫu, thử tải phù hợp và nêu cách vệ sinh bảo quản.',`
Tái sử dụng khác bỏ rác ở đâu?|Tạo tiếp giá trị sử dụng từ vật liệu|Chỉ đổi chỗ rác|Không cần xử lí vật liệu
Trước làm đồ dùng cần kiểm tra gì?|Sạch, an toàn và độ bền|Chỉ màu nhãn|Chỉ tên người bán
Hộp đựng bút cần yêu cầu nào?|Đứng vững và chứa bút thuận tiện|Chỉ bóng|Không có đáy
Vật liệu từng đựng hóa chất lạ có phù hợp làm đồ tiếp xúc thực phẩm không?|Không tự ý dùng|Có nếu đẹp|Có nếu đổi nhãn
Mối ghép chịu tải cần kiểm tra gì?|Độ chắc theo tải dự kiến|Chỉ màu keo|Chỉ ảnh chụp
Cạnh lon sắc cần xử lí thế nào?|Tránh dùng hoặc xử lí an toàn theo hướng dẫn|Giữ để trang trí|Che bằng giấy mỏng rồi bỏ qua
Mẫu đẹp nhưng không dùng được thiếu gì?|Công năng|Số màu|Chữ kí
Vì sao cần tính khả năng vệ sinh?|Đồ dùng tiếp xúc môi trường hằng ngày|Để không phải làm sạch|Để tăng rác
Tái dùng có luôn tốt nếu dùng thêm nhiều hóa chất độc không?|Không, cần xét tác động tổng thể|Có luôn|Chỉ cần gọi là xanh
Đánh giá thiết kế nên xét gì?|Công năng, an toàn, thẩm mĩ và vật liệu|Chỉ vẻ lạ|Chỉ giá cao
`);
add(9,'Ngành, nghề liên quan đến mĩ thuật ứng dụng','Mĩ thuật ứng dụng gồm thiết kế đồ họa, thời trang, sản phẩm và không gian. Công việc gắn nhu cầu người dùng với hình thức, vật liệu và sản xuất; cần nghiên cứu, phác, thử nghiệm, giao tiếp và tôn trọng quyền sáng tạo.','Tìm hiểu một nghề ứng dụng qua nguồn đáng tin, lập bảng nhiệm vụ-kĩ năng-sản phẩm và thử giải quyết một nhu cầu học đường.',`
Thiết kế logo thuộc lĩnh vực nào?|Đồ họa|Chỉ điêu khắc tượng|Chỉ hội họa chân dung
Thiết kế quần áo thuộc lĩnh vực nào?|Thời trang|Địa chất|Chỉ âm nhạc
Thiết kế ghế hoặc bình nước thuộc nhóm nào?|Thiết kế sản phẩm|Chỉ văn thư|Chỉ toán thuần túy
Thiết kế không gian cần xét gì?|Người dùng, bố trí và công năng|Chỉ một logo|Chỉ số màu trên áo
Điểm chung của nghề ứng dụng là gì?|Gắn thẩm mĩ với nhu cầu sử dụng|Không cần ý tưởng|Chỉ trang trí tùy ý
Nghiên cứu người dùng giúp gì?|Xác định vấn đề thiết kế|Thay mọi thử nghiệm|Đảm bảo mọi người cùng sở thích
Hồ sơ sản phẩm nghề thể hiện gì?|Quá trình và năng lực thiết kế|Chỉ thu nhập bịa|Chỉ lời khen
Vì sao cần hiểu vật liệu?|Thiết kế phải thực hiện và dùng được|Mọi vật liệu giống nhau|Chỉ giá quyết định
Nguồn tìm hiểu nghề nên là gì?|Người làm nghề và tài liệu đáng tin|Tin đồn không nguồn|Quảng cáo hứa chắc việc
Thử một bài thiết kế giúp gì?|Khám phá hứng thú và kĩ năng|Quyết định chắc thu nhập tương lai|Thay toàn bộ học tập
`);
add(9,'Đặc trưng của ngành, nghề liên quan đến mĩ thuật ứng dụng','Lao động thiết kế ứng dụng giải quyết một nhu cầu qua nghiên cứu, phương án, mẫu thử và đánh giá. Sản phẩm chịu ràng buộc người dùng, vật liệu, thời gian, chi phí, an toàn và quyền; phản hồi giúp cải tiến trước triển khai.','Lập đề bài thiết kế nhỏ, tạo hai phương án và mẫu thử, ghi phản hồi người dùng rồi điều chỉnh với hồ sơ quá trình.',`
Đề bài thiết kế cần xác định gì?|Nhu cầu, người dùng và yêu cầu|Chỉ màu ưa thích|Chỉ tên dài
Nhiều phương án giúp gì?|So sánh giải pháp trước chọn|Không cần quyết định|Dùng mọi phương án cùng lúc
Mẫu thử khác bản cuối ở vai trò nào?|Kiểm tra và điều chỉnh giải pháp|Luôn được bán như hoàn chỉnh|Không cần giống chức năng
Phản hồi người dùng nên dựa gì?|Thao tác và nhu cầu thực tế|Chỉ lời khen|Chỉ số người theo dõi
Ràng buộc chi phí có nghĩa gì?|Thiết kế trong nguồn lực cho phép|Bỏ an toàn để rẻ|Chỉ dùng vật liệu đắt
Vì sao cần phối hợp người sản xuất?|Giải pháp phải chế tạo được|Để không cần bản vẽ|Để bỏ kiểm tra
Bản quyền trong nghề đòi hỏi gì?|Sử dụng tư liệu đúng quyền|Chép nhận diện tùy ý|Xóa tên tác giả
Thiết kế tốt có thể cần cải tiến sau dùng không?|Có|Không bao giờ|Chỉ khi đổi tên
Hồ sơ quá trình nên ghi gì?|Vấn đề, phương án, thử và điều chỉnh|Chỉ ảnh đẹp cuối|Chỉ giá bán
Đặc trưng quan trọng của nghề ứng dụng là gì?|Giải quyết nhu cầu bằng tạo hình và công năng|Chỉ làm đồ lạ|Không cần người dùng
`);
