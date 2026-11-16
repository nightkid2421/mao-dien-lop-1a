// Source-mapped, original scenario practice. Completion requires real activity
// and feedback; quiz answers alone do not certify practical competencies.
export const secondaryExperienceBanks={6:{experience:[]},7:{experience:[]},8:{experience:[]},9:{experience:[]}};
const sources={6:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-hoat-dong-trai-nghiem-huong-nghiep-6.4495899818',7:'https://olm.vn/thu-vien-so/doc-sach/shs-hoat-dong-trai-nghiem-huong-nghiep-7.4495953317',8:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/sgv-hoat-dong-trai-nghiem-huong-nghiep-8.4496198755',9:'https://olm.vn/thu-vien-so/doc-sach/sgv-hoat-dong-trai-nghiem-huong-nghiep-9.4496202952'};
function add(g,title,units,summary,text,activity){const rows=text.trim().split('\n').map(r=>r.split('|'));if(rows.length!==10||rows.some(r=>r.length!==4))throw Error(title);secondaryExperienceBanks[g].experience.push({title,sourceUrl:sources[g],sourceUnits:units.map(String),summary,rows,activity,rubric:['Xử lí tình huống có lí do','Có sản phẩm hoặc nhật kí thực hiện trung thực','Tiếp nhận phản hồi và điều chỉnh']});}
add(6,'Trường mới và khám phá giá trị bản thân',[1,2],
'Bước vào THCS cần tìm hiểu nội quy, xây dựng quan hệ và điều chỉnh cách học. Khám phá bản thân phân biệt sở thích, khả năng và giá trị; điểm chưa tốt là điều có thể rèn luyện, không phải nhãn cố định. Tôn trọng bạn giúp môi trường mới an toàn và thân thiện.',`
Mới vào lớp chưa quen ai, em nên bắt đầu thế nào?|Chào hỏi và tham gia hoạt động phù hợp|Chờ bạn phải chủ động hết|Chế giễu bạn khác mình
Chưa hiểu nội quy trường, cần làm gì?|Đọc hướng dẫn và hỏi thầy cô|Tự đoán rồi làm|Theo tin đồn
Tìm hiểu truyền thống trường nên hỏi gì?|Nguồn tư liệu, sự kiện và việc học sinh có thể tiếp nối|Chỉ số học sinh nổi tiếng|Chỉ màu cổng
Lịch học THCS khác trước, em nên làm gì?|Điều chỉnh lịch và chuẩn bị đồ theo thời khóa biểu|Giữ mọi thói quen dù không phù hợp|Bỏ môn khó
Một bạn ít nói được mời tham gia thế nào?|Mời nhẹ nhàng và tôn trọng lựa chọn|Ép nói trước lớp ngay|Gắn nhãn không hòa đồng
Sở thích và khả năng có luôn giống nhau không?|Không, thích một việc vẫn cần luyện kĩ năng|Luôn giống|Không bao giờ liên quan
Giá trị bản thân là gì trong lựa chọn hằng ngày?|Điều em coi trọng để định hướng hành động|Chỉ đồ đắt tiền đang có|Chỉ điểm kiểm tra
Nhận xét “em hay quên bài” nên chuyển thành gì?|Xác định lúc quên và lập cách nhắc|Em không thể tiến bộ|Không cần sửa
Nhận phản hồi trái ý, em nên làm gì?|Lắng nghe, xem căn cứ và chọn điều cần sửa|Bác hết mọi góp ý|Tin mọi lời chê
Muốn biết mình tiến bộ, nên so với gì?|Mục tiêu và kết quả trước của mình|Chỉ bạn giỏi nhất|Chỉ số lời khen
`,'Làm bản giới thiệu không có dữ liệu riêng nhạy cảm: sở thích, một điểm mạnh, một giá trị và một việc cần rèn; theo dõi một tuần.');
add(6,'Tự chăm sóc, ứng phó và nếp sống ngăn nắp',[3,4],
'Tự chăm sóc gồm sinh hoạt hợp lí và tìm trợ giúp khi cần. Ứng phó thiên tai theo cảnh báo và hướng dẫn địa phương. Góc học tập ngăn nắp giúp tìm đồ và giảm nguy cơ; giao tiếp phù hợp có lắng nghe, lời nói rõ và chi tiêu trong khả năng.',`
Tự chăm sóc bản thân gồm việc nào?|Ngủ, ăn uống, vệ sinh và vận động phù hợp|Thức đêm liên tục|Giấu mọi khó chịu
Khi mệt kéo dài ảnh hưởng học, em nên làm gì?|Báo người chăm sóc để được hỗ trợ|Tự dùng thuốc của bạn|Bỏ ăn để nghỉ
Có cảnh báo mưa lũ, em nên theo ai?|Người có trách nhiệm và hướng dẫn địa phương|Nhóm rủ đi xem nước|Video cũ không rõ nơi
Đường ngập không rõ độ sâu, cần làm gì?|Không tự đi qua, tìm đường an toàn với người lớn|Lội thử|Đi theo người lạ bất kì
Góc học tập tốt cần gì?|Đủ ánh sáng, đồ dùng gọn và tư thế phù hợp|Dây điện vướng lối|Chồng đồ che nguồn sáng
Sắp đồ thường dùng nên theo cách nào?|Có vị trí cố định dễ tìm|Đặt đâu cũng được|Giấu trong mọi ngăn
Bạn đang nói, lắng nghe phù hợp là gì?|Chờ lượt và hỏi lại điều chưa rõ|Ngắt mọi câu|Nhìn điện thoại suốt
Nhờ thầy cô hỗ trợ nên nói thế nào?|Nêu việc cụ thể và lời đề nghị lịch sự|Ra lệnh|Chỉ im lặng rồi trách
Có50 nghìn, cần mua vở30 nghìn, nên cân nhắc gì?|Ưu tiên vở và giữ phần còn lại phù hợp|Mua đồ chơi hết trước|Vay người lạ
Ngăn nắp được duy trì tốt nhất bằng gì?|Thói quen sắp lại sau khi dùng|Chỉ dọn một lần đầu năm|Để người khác dọn hết
`,'Sắp xếp góc học tập, ghi ba thay đổi và lịch duy trì; lập bảng chi giả định, không đăng ảnh địa chỉ nhà.');
add(6,'Gia đình, cộng đồng và văn hóa công cộng',[5,6],
'Quan tâm gia đình thể hiện qua việc vừa sức và lắng nghe. Mâu thuẫn nên trao đổi khi bình tĩnh, không đổ lỗi hoặc chấp nhận bạo lực. Quan hệ cộng đồng cần chào hỏi, tôn trọng quy tắc chung; thiện nguyện phải đúng nhu cầu và giữ phẩm giá người nhận.',`
Người thân mệt, việc phù hợp học sinh là gì?|Hỏi nhu cầu và giúp việc vừa sức|Tự kê thuốc|Ép ăn theo ý mình
Không đồng ý phân công việc nhà, em nên làm gì?|Nói rõ khó khăn và cùng điều chỉnh|Xúc phạm|Bỏ mọi việc không nói
Lỡ quên việc đã nhận, nên làm gì?|Nhận trách nhiệm và thống nhất cách bù|Đổ cho em nhỏ|Nói đã làm dù chưa
Việc nhà cần phân theo gì?|Khả năng, độ tuổi và thời gian|Chỉ giới tính|Chỉ ai ít phản đối
Gặp hàng xóm trong nơi chung, cách phù hợp là gì?|Chào hỏi tôn trọng|Trêu tên|Hỏi chuyện riêng ép trả lời
Nơi công cộng cần chú ý gì?|Âm lượng, vệ sinh và quyền người khác|Chỉ tiện cho mình|Chen hàng để nhanh
Thiện nguyện nên dựa vào gì?|Nhu cầu thực và sự đồng ý phù hợp|Chỉ đồ mình muốn bỏ|Chỉ ảnh đăng mạng
Tặng sách cho cộng đồng nên chọn gì?|Sách phù hợp, còn dùng được|Sách hỏng không đọc được|Tài liệu lộ thông tin riêng
Giới thiệu truyền thống quê hương cần gì?|Thông tin có căn cứ và thái độ tôn trọng|Bịa cho hấp dẫn|Chê nơi khác
Thấy người bị gây hại trong gia đình, em nên làm gì?|Tìm người tin cậy và hỗ trợ bảo vệ|Coi phải chịu|Tự đối đầu nguy hiểm
`,'Lập kế hoạch một việc gia đình và một việc cộng đồng phù hợp; ghi kết quả, phản hồi và điều chỉnh, không nêu chuyện riêng người khác.');
add(6,'Cảnh quan, khí hậu và nghề truyền thống',[7,8,9],
'Khám phá cảnh quan cần quan sát và tuân thủ bảo tồn. Giảm lãng phí tài nguyên góp phần ứng phó biến đổi khí hậu; ứng phó nguy cơ tức thời vẫn cần theo hướng dẫn. Tìm nghề truyền thống cần hiểu sản phẩm, quy trình, dụng cụ và phẩm chất; trải nghiệm chỉ làm phần an toàn dưới hướng dẫn.',`
Tham quan cảnh quan nên làm gì?|Theo lối được phép và không lấy mẫu tùy tiện|Bẻ cành làm kỉ niệm|Vứt rác ở chỗ khuất
Mô tả cảnh quan có căn cứ cần gì?|Chi tiết quan sát và nguồn thông tin|Chỉ lời đồn|Số liệu tự nghĩ
Việc giảm phát thải phù hợp là gì?|Tiết kiệm điện và đi lại phù hợp điều kiện|Đốt rác để giảm thể tích|Bật thiết bị không dùng
Biến đổi khí hậu khác thời tiết một ngày ở đâu?|Liên quan xu hướng lâu dài|Chỉ một cơn mưa|Chỉ nhiệt độ lúc trưa
Tìm hiểu nghề truyền thống nên hỏi gì?|Sản phẩm, công đoạn và kĩ năng|Chỉ thu nhập hứa hẹn|Chỉ người nổi tiếng
Nghề gốm tạo sản phẩm chủ yếu từ gì?|Đất sét được tạo hình và nung phù hợp|Chỉ giấy gấp|Chỉ kim loại cán
Quan sát thợ dùng dụng cụ nguy hiểm, học sinh nên làm gì?|Giữ khoảng cách và theo hướng dẫn|Tự cầm thử|Đùa bên cạnh
Thích nghề chưa có nghĩa gì?|Đã có đầy đủ kĩ năng để làm độc lập|Có thể tìm hiểu thêm|Có động lực luyện
Chế biến món truyền thống trong lớp cần chú ý gì?|Vệ sinh, dị ứng và giám sát dụng cụ nhiệt|Tự dùng bếp không hướng dẫn|Nếm mọi nguyên liệu lạ
Giới thiệu sản phẩm trải nghiệm cần nói gì?|Phần đã làm, cách làm và điều còn cần luyện|Nhận phần của thợ là của mình|Chỉ giá bán tưởng tượng
`,'Phỏng vấn người làm nghề với sự đồng ý, thử một công đoạn an toàn và ghi quan sát; nêu cách bảo vệ cảnh quan nơi nghề phát triển.');
add(7,'Hợp tác, điểm mạnh và kiểm soát cảm xúc',[1,2],
'Hợp tác cần mục tiêu chung, phân công và lắng nghe, không chỉ chia việc rồi bỏ mặc. Điểm mạnh và hạn chế được nhận diện qua bằng chứng. Kiểm soát cảm xúc không phải che giấu mà nhận diện, tạm dừng và chọn cách biểu đạt không làm hại.',`
Nhóm bất đồng phân công, bước phù hợp là gì?|Làm rõ mục tiêu, khả năng và thống nhất lại|Để người nói to quyết hết|Tách nhóm không trao đổi
Hợp tác với thầy cô khi gặp khó khăn là gì?|Chủ động nêu việc đã thử và xin gợi ý|Đợi làm thay toàn bộ|Giấu mọi vướng mắc
Giới thiệu truyền thống trường cần chọn gì?|Sự kiện có nguồn và việc tiếp nối cụ thể|Chỉ khẩu hiệu|Thành tích tự bịa
Dấu hiệu một điểm mạnh có căn cứ là gì?|Làm tốt việc qua nhiều lần và có phản hồi|Một lời khen bất kì|So với một bạn duy nhất
Nhận thấy hạn chế cần làm gì?|Chọn việc rèn và theo dõi tiến bộ|Gắn nhãn bản thân kém|Giấu tất cả
Khi tức giận muốn nói nặng, em nên làm gì?|Tạm dừng và diễn đạt nhu cầu khi bình tĩnh|Nói ngay cho hả|Đăng lời xúc phạm
Kiểm soát cảm xúc có nghĩa gì?|Nhận biết và chọn phản ứng phù hợp|Không bao giờ buồn|Luôn làm theo cơn giận
Bạn hiểu sai lời em, nên làm gì?|Giải thích rõ và lắng nghe cách bạn hiểu|Cười chê|Bỏ mọi quan hệ ngay
Phản hồi nhóm hữu ích cần gì?|Chi tiết cụ thể và đề xuất cải thiện|Chỉ phán xét con người|Chỉ nói “tệ”
Đánh giá hợp tác nên xét gì?|Đóng góp, giao tiếp và kết quả chung|Chỉ ai trình bày cuối|Chỉ số tin nhắn
`,'Làm nhiệm vụ nhóm nhỏ có bảng phân công; mỗi người ghi một đóng góp, một cảm xúc và một điều chỉnh giao tiếp.');
add(7,'Vượt khó, tự bảo vệ và quản lí nếp sống',[3,4],
'Vượt khó cần xác định trở ngại, chia việc và tìm hỗ trợ, không bất chấp nguy hiểm. Tự bảo vệ bằng nhận diện rủi ro, từ chối và rời tình huống. Kiên trì, ngăn nắp và quản lí chi tiêu là thói quen có thể theo dõi bằng việc làm cụ thể.',`
Bài khó chưa giải được, em nên làm gì?|Xác định bước vướng, thử cách khác và hỏi hỗ trợ|Chép ngay|Tự kết luận không thể học
Vượt khó có bao gồm chịu nguy hiểm không cần thiết không?|Không|Có trong mọi trường hợp|Chỉ khi có thưởng
Người lạ nhờ giữ vật không rõ bên trong, nên làm gì?|Từ chối và báo người tin cậy nếu bất thường|Nhận để lịch sự|Mang đến trường khoe
Bị đe dọa trên đường, ưu tiên gì?|Tìm nơi an toàn và trợ giúp|Đối đầu một mình|Đi theo đến nơi vắng
Rèn ngăn nắp nên đặt mục tiêu nào?|Sắp bàn5 phút sau giờ học mỗi ngày|Luôn hoàn hảo mọi nơi|Để cuối năm dọn
Kiên trì khi kế hoạch không hiệu quả cần gì?|Đổi cách phù hợp và tiếp tục mục tiêu đúng|Giữ cách sai mãi|Bỏ mọi mục tiêu
Chi tiêu có80 nghìn, đã chi35 nghìn, còn gì?|45 nghìn|115 nghìn|35 nghìn
Ghi khoản chi giúp nhận ra gì?|Thói quen và khoản có thể điều chỉnh|Chắc chắn tăng thu nhập|Không cần lựa chọn
Muốn mua đồ theo bạn dù không cần, nên làm gì?|Chờ, xét nhu cầu và ngân sách|Mua để khỏi khác|Mượn tiền không nói gia đình
Thói quen được theo dõi tốt bằng gì?|Bảng ghi thực hiện và phản hồi trung thực|Đánh dấu đủ dù chưa làm|Chỉ nhớ trong đầu cuối tháng
`,'Theo dõi một thói quen một tuần và ngân sách giả định; chọn một rào cản, ghi cách xử lí và nguồn hỗ trợ.');
add(7,'Chăm sóc gia đình và tôn trọng cộng đồng',[5,6],
'Chăm sóc người thân cần hỏi nhu cầu, làm việc trong khả năng và tìm hỗ trợ chuyên môn khi cần. Kế hoạch việc nhà rõ thời gian, trách nhiệm và điều chỉnh. Giao tiếp cộng đồng tôn trọng sự khác biệt; thiện nguyện và truyền thống phải gắn với hành động có ích.',`
Người thân bị ốm, học sinh nên giúp gì?|Việc vừa sức theo hướng dẫn|Tự đổi liều thuốc|Ép dùng thuốc truyền miệng
Lắng nghe tích cực cần gì?|Chú ý, hỏi lại và không vội phán xét|Ngắt lời|Chỉ chờ để phản bác
Kế hoạch lao động gia đình cần ghi gì?|Việc, người làm, thời gian và điều kiện|Chỉ phần thưởng|Chỉ tên đồ dùng
Việc nhà trùng lịch học, nên làm gì?|Trao đổi và phân công lại hợp lí|Bỏ học không nói|Để việc nguy hiểm cho em nhỏ
Khác biệt về giọng nói cần được ứng xử thế nào?|Tôn trọng, không chế giễu|Bắt mọi người nói giống mình|Tránh làm bạn
Thiện nguyện đạt mục đích khi nào?|Đáp ứng nhu cầu thực và giữ phẩm giá|Chỉ chụp nhiều ảnh|Ép người nhận nói cảm ơn
Thu thập đồ quyên góp cần kiểm tra gì?|Chất lượng và khả năng sử dụng|Chỉ số lượng lớn|Chỉ bao bì đẹp
Muốn chụp người nhận hỗ trợ cần gì?|Sự đồng ý phù hợp|Cứ chụp vì mình giúp|Ghi thêm địa chỉ của họ
Tự hào truyền thống quê hương thể hiện bằng gì?|Tìm hiểu và việc gìn giữ phù hợp|Chỉ khoe|Hạ thấp nơi khác
Sau hoạt động cộng đồng nên làm gì?|Đánh giá tác động và rút kinh nghiệm|Chỉ đăng thành tích|Bỏ mọi phản hồi
`,'Lập kế hoạch việc nhà và hoạt động thiện nguyện giả định; xác định nhu cầu, phân công và cách giữ thông tin riêng.');
add(7,'Môi trường và nghề nghiệp ở địa phương',[7,8,9],
'Bảo vệ cảnh quan cần nhận diện tác động con người và hành động phù hợp. Giảm hiệu ứng nhà kính gắn với sử dụng năng lượng, rác và giao thông. Nghề địa phương được tìm hiểu qua nhiệm vụ, điều kiện, dụng cụ, phẩm chất và năng lực; so sánh với bản thân để đặt mục tiêu rèn luyện.',`
Một cảnh quan bị rác ảnh hưởng gì?|Môi trường sống và giá trị cảnh quan|Chỉ tên địa danh|Không ảnh hưởng ai
Dọn rác học sinh cần tránh gì?|Tự nhặt vật sắc nhọn hoặc chất lạ|Theo hướng dẫn bảo hộ|Phân loại theo quy định
Hoạt động nào góp giảm phát thải?|Tiết kiệm năng lượng phù hợp|Đốt rác tự phát|Tăng lãng phí điện
Đi xe đạp có cần xét an toàn và điều kiện không?|Có|Không vì luôn xanh|Chỉ cần đi nhanh
Khảo sát nghề địa phương cần hỏi gì?|Nhiệm vụ thực tế và yêu cầu nghề|Chỉ thu nhập cao nhất|Chỉ tên người nổi tiếng
Nghề sửa máy cần phẩm chất nào?|Cẩn thận và trách nhiệm an toàn|Làm ẩu nhanh|Giấu lỗi
Yêu thích nghề nhưng thiếu kĩ năng nên làm gì?|Lập mục tiêu học và trải nghiệm an toàn|Tự làm việc nguy hiểm|Bỏ mọi lựa chọn
Nghề có dành riêng cho một giới không?|Không nên định kiến giới khi tìm hiểu năng lực|Mọi nghề đều chia cứng theo giới|Chỉ theo lời trêu
So sánh bản thân với yêu cầu nghề cần gì?|Bằng chứng điểm mạnh, hạn chế và kế hoạch rèn|Chỉ sở thích nhất thời|Chỉ lời khen
Thông tin nghề nên kiểm tra ở đâu?|Người làm nghề và nguồn đáng tin|Chỉ quảng cáo hứa thu nhập|Tin đồn bạn bè
`,'Phỏng vấn có đồng ý về một nghề địa phương; lập bảng nhiệm vụ, năng lực và một mục tiêu rèn luyện phù hợp, gắn bảo vệ môi trường nghề.');
add(8,'Nhà trường, bản thân và trách nhiệm',[1,2,3],
'Quan hệ tích cực ở trường dựa trên tôn trọng, hợp tác và chống bắt nạt. Khám phá bản thân gồm nhận diện cảm xúc, điểm mạnh và khả năng tranh biện. Sống có trách nhiệm, biết từ chối và tự chủ khi lựa chọn.',`
Bắt nạt học đường có thể là gì?|Lặp lại hành vi làm tổn hại bạn|Góp ý riêng tôn trọng|Mời bạn tham gia nhóm
Thấy bạn bị cô lập, nên làm gì?|Báo người tin cậy và tạo cơ hội an toàn|Chụp đăng mạng|Trêu theo nhóm
Hợp tác hiệu quả cần gì?|Mục tiêu, phân công và lắng nghe|Một người làm hết|Không cần thống nhất
Nhận diện cảm xúc giúp gì?|Chọn cách phản ứng phù hợp|Loại bỏ mọi cảm xúc|Luôn phải vui
Tranh biện thuyết phục cần gì?|Luận điểm, bằng chứng và tôn trọng|Nói to hơn|Cắt lời đối phương
Sống có trách nhiệm là gì?|Hoàn thành nhiệm vụ và chịu hậu quả phù hợp|Đổ lỗi|Chỉ làm khi bị giám sát
Kĩ năng từ chối nên rõ thế nào?|Nói không, lí do ngắn và rời tình huống nguy cơ|Cười đồng ý|Giải thích bí mật riêng
Tự chủ khi bị rủ mua đồ là gì?|Dừng lại và xét nhu cầu, ngân sách|Mua vì sợ khác nhóm|Vay ngay
Khám phá điểm mạnh cần căn cứ gì?|Việc đã làm và phản hồi|Chỉ cảm giác một lần|Nhãn người khác đặt
Muốn sửa một thói quen, nên làm gì?|Đặt hành động nhỏ và theo dõi|Tuyên bố chung chung|Chờ tự thay đổi
`,'Làm bộ quy tắc lớp học an toàn, nhật kí một tình huống từ chối và bài tranh biện ngắn có căn cứ.');
add(8,'Tự chủ, gia đình và cộng đồng',[4,5,6],
'Tự chủ rèn qua tiêu dùng có cân nhắc, công việc gia đình và tham gia cộng đồng. Thuyết phục người thân bằng lắng nghe, lí do và thỏa thuận. Hoạt động thiện nguyện cần kế hoạch, minh bạch và không phô bày người nhận.',`
Tiêu dùng thông thái xét gì?|Nhu cầu, chất lượng, nguồn gốc và tổng chi phí|Chỉ giảm giá|Chỉ người nổi tiếng
Nhà kinh doanh nhỏ cần ghi gì?|Chi phí, giá, rủi ro và phản hồi|Chỉ doanh thu hứa|Chỉ logo
Tự chủ trước quảng cáo là gì?|Kiểm tra thông tin và chờ quyết định|Mua ngay theo cảm xúc|Chia sẻ quảng cáo chưa kiểm chứng
Thuyết phục người thân nên bắt đầu bằng gì?|Lắng nghe mối lo và nêu lí do|Ép buộc|Im lặng bỏ đi
Tiết kiệm việc gia đình giúp gì?|Chia sẻ trách nhiệm và dùng nguồn lực hợp lí|Để một người làm hết|Không cần lập lịch
Kế hoạch việc nhà cần có gì?|Người làm, thời gian, cách kiểm tra|Chỉ lời hứa|Chỉ hình trang trí
Hoạt động cộng đồng cần xác định gì?|Nhu cầu, mục tiêu và nguồn lực|Chỉ số ảnh|Chỉ phần thưởng
Thiện nguyện cần minh bạch để làm gì?|Biết nguồn lực dùng đúng mục đích|Để khoe thành tích|Để ép người nhận
Truyền thông hoạt động không nên làm gì?|Đăng thông tin riêng người nhận khi chưa phép|Ghi kết quả chung|Nêu nguồn lực
Một nhóm bất đồng nên làm gì?|Thảo luận tiêu chí và điều chỉnh kế hoạch|Bỏ phiếu ép người yếu|Không ghi quyết định
`,'Lập kế hoạch hoạt động thiện nguyện giả định, ngân sách và quy tắc bảo vệ dữ liệu; trình bày vai trò từng thành viên.');
add(8,'Thiên tai, cảnh quan và hướng nghiệp',[7,8,9],
'Bảo vệ cảnh quan và giảm rủi ro thiên tai cần hiểu đặc điểm địa phương, theo cảnh báo và truyền thông rõ. Nghề hiện đại thay đổi theo công nghệ; hứng thú nghề cần đối chiếu năng lực, giá trị và lộ trình học, không chọn theo định kiến.',`
Truyền thông rủi ro thiên tai cần gì?|Nguồn chính thức, hành động rõ và nơi liên hệ|Tin giật gân|Lời đồn nhóm
Khi có cảnh báo lũ, cần ưu tiên gì?|Di chuyển theo hướng dẫn đến nơi an toàn|Ra xem nước|Chia sẻ vị trí nhà công khai
Bảo tồn cảnh quan nên tránh gì?|Lấy mẫu, phá hủy hoặc xả rác|Đi theo lối phép|Ghi nguồn
Nghề hiện đại có thể thay đổi do gì?|Công nghệ và nhu cầu xã hội|Chỉ thời trang|Không bao giờ thay đổi
Tìm nghề phổ biến cần hỏi gì?|Nhiệm vụ, kĩ năng và điều kiện làm việc|Chỉ mức lương quảng cáo|Chỉ danh tiếng
Hứng thú nghề cần kiểm tra bằng gì?|Trải nghiệm, phản hồi và yêu cầu nghề|Một video ngắn|Lời bạn trêu
Kĩ năng nào nhiều nghề cần?|Giao tiếp, giải quyết vấn đề và học suốt đời|Chỉ một môn duy nhất|Không cần hợp tác
Định hướng nghề không nên dựa vào gì?|Định kiến giới hoặc lời hứa thiếu nguồn|Năng lực thực tế|Giá trị bản thân
Rèn theo định hướng nghề cần mục tiêu nào?|Cụ thể, có mốc và cách kiểm tra|Chỉ ước mơ|Làm tất cả cùng lúc
Tham quan nghề cần quy tắc gì?|Xin phép, an toàn và tôn trọng nơi làm việc|Tự ý dùng máy|Chụp tài liệu mật
`,'Tạo áp phích cảnh báo thiên tai bằng nguồn địa phương giả định; lập hồ sơ nghề gồm hứng thú, năng lực cần rèn và lộ trình học.');
add(9,'Nhà trường, thích nghi và trách nhiệm cá nhân',[1,2,3],
'Lớp 9 cần tôn trọng khác biệt, chống bắt nạt, hoàn thành nhiệm vụ và thích nghi thay đổi. Nhận diện giao tiếp của mình bằng phản hồi; căng thẳng cần điều chỉnh nhiệm vụ, nghỉ và tìm người hỗ trợ. Động lực gắn mục tiêu và hành động.',`
Tôn trọng khác biệt thể hiện ở gì?|Lắng nghe và không gắn nhãn|Ép mọi người giống mình|Đùa vào điểm yếu
Bắt nạt trực tuyến cần xử lí gì?|Lưu bằng chứng phù hợp và báo người có trách nhiệm|Phát tán lại|Đáp trả bằng xúc phạm
Nhiệm vụ nhóm bị trễ, người có trách nhiệm nên làm gì?|Báo sớm và đề xuất điều chỉnh|Im lặng|Đổ lỗi cuối hạn
Khám phá cách thích nghi bắt đầu bằng gì?|Nhận diện thay đổi và điều kiểm soát được|Phủ nhận|Bỏ mọi kế hoạch
Căng thẳng học tập nên chia việc thế nào?|Ưu tiên và đặt mốc nghỉ|Thức xuyên đêm|Bỏ ăn
Tìm hỗ trợ khi áp lực kéo dài là gì?|Nói với người tin cậy hoặc chuyên môn|Giấu tuyệt đối|Tự chịu mọi nguy hiểm
Tạo động lực cần liên hệ gì?|Mục tiêu có ý nghĩa và bước nhỏ|Chỉ phần thưởng lớn|Chờ cảm hứng mãi
Kế hoạch cá nhân cần kiểm tra gì?|Tiến độ và điều chỉnh|Chỉ viết một lần|Không cần số liệu
Giao tiếp của mình nên xem qua gì?|Phản hồi và tình huống thực tế|Chỉ ý định tốt|Chỉ số lượt thích
Phòng bắt nạt cần trách nhiệm của ai?|Người chứng kiến, nhà trường và cộng đồng theo vai trò|Chỉ người bị hại|Không ai
`,'Lập kế hoạch một tuần cho nhiệm vụ lớp 9, có mốc nghỉ và kênh hỗ trợ; phân tích một tình huống giao tiếp không nêu người thật.');
add(9,'Gia đình, ngân sách và cộng đồng số',[4,5,6],
'Ngân sách cá nhân cân đối nguồn tiền, nhu cầu, dự phòng và mục tiêu. Gia đình cần bầu không khí tôn trọng, sắp xếp công việc và giải quyết bất đồng. Cộng đồng số cần khảo sát có đạo đức, truyền thông có nguồn và bảo vệ dữ liệu.',`
Ngân sách cá nhân nên gồm gì?|Thu, chi, dự phòng và mục tiêu|Chỉ danh sách mua|Chỉ tiền được hứa
Chi khoản phát sinh, nên điều chỉnh gì?|Ưu tiên và mốc chi|Xóa dữ liệu|Vay người lạ
Bất đồng gia đình nên bắt đầu bằng gì?|Nói nhu cầu và lắng nghe|Đe dọa|Im lặng trừng phạt
Sắp xếp công việc gia đình cần xét gì?|Thời gian, khả năng và sự công bằng|Chỉ ai rảnh nhất|Chỉ giới tính
Phát triển kinh tế gia đình cần tránh gì?|Đề xuất rủi ro không kiểm chứng|Tính chi phí|Trao đổi minh bạch
Khảo sát giao tiếp mạng xã hội cần gì?|Mục tiêu rõ và không thu dữ liệu thừa|Thu tên thật mọi người|Đăng kết quả cá nhân
Dữ liệu khảo sát cần bảo vệ thế nào?|Ẩn danh, giới hạn truy cập và báo mục đích|Chia sẻ tự do|Ghi địa chỉ
Truyền thông vấn đề học đường cần gì?|Thông tin kiểm chứng và lời kêu gọi an toàn|Nêu tên người bị ảnh hưởng|Giật tít
Một bài đăng có ảnh bạn cần gì?|Sự đồng ý và cân nhắc bối cảnh|Đăng ngay|Gắn vị trí nhà
Đánh giá dự án cộng đồng số dựa vào gì?|Tác động, nguồn và phản hồi|Chỉ lượt xem|Chỉ số người chia sẻ
`,'Lập ngân sách giả định, thiết kế khảo sát ẩn danh ba câu và viết thông điệp truyền thông có nguồn, không thu dữ liệu thật.');
add(9,'Việt Nam, môi trường và nghề nghiệp',[7,8,9],
'Hoạt động hướng về Tổ quốc cần hiểu lịch sử, trách nhiệm và thông tin có nguồn. Bảo vệ môi trường cần nhận diện ô nhiễm và hành động theo điều kiện. Hệ thống giáo dục nghề nghiệp và định hướng nghề giúp so sánh yêu cầu với năng lực, sau đó lập kế hoạch phát triển bản thân.',`
Giới thiệu một địa danh Việt Nam cần gì?|Nguồn, bối cảnh và thông tin tôn trọng|Số liệu tự nghĩ|Chỉ ảnh đẹp
Bảo vệ môi trường bắt đầu từ gì?|Nhận diện nguồn ô nhiễm và việc trong khả năng|Đổ lỗi chung|Làm mọi việc cùng lúc
Ô nhiễm không khí có thể giảm bằng gì?|Giảm nguồn phát thải phù hợp|Đốt thêm rác|Che thông tin
Hệ thống giáo dục nghề nghiệp cần tìm hiểu gì?|Ngành, điều kiện tuyển và lộ trình học|Chỉ tên trường|Chỉ lời quảng cáo
Nghề em quan tâm nên đối chiếu gì?|Nhiệm vụ, năng lực và giá trị bản thân|Chỉ thu nhập|Chỉ lời bạn
Rèn theo nghề cần mục tiêu nào?|Kĩ năng cụ thể và mốc kiểm tra|Chỉ “cố gắng”|Mọi kĩ năng cùng lúc
Hồ sơ nghề có thể gồm gì?|Năng lực, sản phẩm học tập và phản hồi|Mật khẩu|Thông tin người khác
Tìm cơ sở đào tạo cần kiểm tra gì?|Nguồn chính thức và điều kiện hiện hành|Tin truyền miệng|Ảnh quảng cáo
Định kiến nghề theo giới có đúng không?|Không, xét năng lực và lựa chọn cá nhân|Có|Chỉ tùy ngành
Kế hoạch phát triển cần cập nhật khi nào?|Khi có dữ liệu hoặc điều kiện mới|Không bao giờ|Chỉ cuối đời
`,'Làm hồ sơ nghề giả định có nguồn, yêu cầu, năng lực hiện tại và ba việc rèn; lập kế hoạch bảo vệ môi trường tại trường.');

// Từng chủ đề giữ đúng tên mục lục nguồn; tình huống và nhiệm vụ tự biên soạn.
add(6,'Chủ đề 1: Em với nhà trường',[1],
'Ở môi trường THCS, học sinh làm quen bạn, thầy cô, nội quy và cách học mới. Tìm hiểu truyền thống bằng nguồn của trường; xây quan hệ bằng lời chào, hợp tác và tôn trọng khác biệt. Chọn một điều chỉnh cụ thể, theo dõi hiệu quả thay vì tự gắn nhãn bản thân.',`
Lớp có nhiều phòng học bộ môn, em nên chuẩn bị gì?|Sơ đồ phòng và thời khóa biểu|Chỉ nhớ phòng cũ|Theo bạn bất kì không kiểm tra
Một bạn chưa biết nhóm học tập, cách mời phù hợp là gì?|Giới thiệu hoạt động và hỏi bạn muốn tham gia không|Ép bạn phải làm trưởng nhóm|Bỏ bạn ngoài mọi việc
Tư liệu nào phù hợp kiểm chứng lịch sử trường?|Hồ sơ hoặc giới thiệu chính thức của trường|Tin đồn không rõ nguồn|Tên người quen tự đoán
Em hay đến muộn vì tìm đồ, nên điều chỉnh gì?|Chuẩn bị đồ từ tối và theo dõi giờ đi|Đổ lỗi cho lớp mới|Bỏ đồ dùng cần thiết
Khi nội quy chưa rõ một tình huống, em nên hỏi ai?|Giáo viên hoặc người phụ trách|Chỉ hỏi người lạ|Tự đặt luật cho cả lớp
Bạn có cách phát âm khác, em nên ứng xử gì?|Lắng nghe và trao đổi tôn trọng|Bắt chước để chọc|Không cho bạn nói
Một việc tiếp nối truyền thống hiếu học là gì?|Hỗ trợ nhau hoàn thành nhiệm vụ học tập|Chỉ kể thành tích cũ|Che lỗi của nhóm
Giao nhiệm vụ nhóm cần làm rõ gì?|Việc, người phụ trách và thời hạn|Chỉ tên nhóm|Chỉ bạn giỏi nhất
Cách biết điều chỉnh giờ đi học có hiệu quả là gì?|Ghi giờ đến lớp qua nhiều ngày|Chỉ nghĩ chắc đã tốt|So màu đồng hồ
Khi giới thiệu bản thân trước lớp nên tránh gì?|Thông tin riêng nhạy cảm không cần thiết|Sở thích phù hợp|Một điều muốn rèn luyện
`,'Lập bản đồ trường theo hướng dẫn, ghi ba nguồn hỗ trợ và thử một thay đổi nếp học trong năm ngày; nhật ký ghi việc đã làm và điều cần sửa.');
add(6,'Chủ đề 2: Khám phá bản thân',[2],
'Nhận diện thay đổi khi lớn lên, đức tính, sở thích, khả năng và giá trị thông qua việc đã làm. Phản hồi từ người tin cậy bổ sung góc nhìn; không xem một điểm số là nhãn cố định. Chọn hành động thể hiện giá trị và mục tiêu rèn luyện vừa sức.',`
Thích vẽ nhưng mới học phối màu cho thấy gì?|Sở thích có thể đi trước kĩ năng|Chắc chắn không có khả năng|Không cần luyện
Một minh chứng cho tính cẩn thận là gì?|Kiểm lại số liệu trước khi nộp|Tự nói mình giỏi|So quần áo với bạn
Em làm việc tốt hơn năm trước, nên so theo gì?|Nhiệm vụ và kết quả cụ thể cùng loại|Chỉ chiều cao|Chỉ lời đồn
Giá trị trung thực có thể thể hiện bằng gì?|Ghi đúng kết quả kể cả chưa đạt|Sửa số cho đẹp|Nhận công của bạn
Phản hồi “em hay ngắt lời” nên dẫn tới việc gì?|Theo dõi lượt nói và luyện chờ bạn nói xong|Kết luận mình không thể giao tiếp|Ngừng nói chuyện với mọi người
Khả năng của một người có thể thay đổi không?|Có thể phát triển qua luyện tập và hỗ trợ|Không bao giờ|Chỉ phụ thuộc tên
Sở thích khác bạn có phải điều đáng xấu hổ không?|Không, cần tôn trọng sở thích phù hợp|Luôn phải đổi theo bạn|Phải giấu mọi sở thích
Lập hồ sơ bản thân nên dùng bằng chứng nào?|Sản phẩm, nhật ký và phản hồi có căn cứ|Thành tích tự bịa|Chỉ số lượt thích
Một điểm chưa tốt nên diễn đạt ra sao?|Hành vi cụ thể có thể rèn|Nhãn xấu cố định|Kết luận giá trị con người
Mục tiêu rèn luyện rõ nhất là gì?|Chờ lượt nói trong ba buổi thảo luận|Trở nên hoàn hảo ngay|Không bao giờ sai nữa
`,'Tạo thẻ bản thân gồm hai minh chứng điểm mạnh, một giá trị và một mục tiêu; xin góp ý tự nguyện từ người tin cậy rồi ghi điều chỉnh.');
add(6,'Chủ đề 3: Trách nhiệm với bản thân',[3],
'Tự chăm sóc bằng nếp sinh hoạt hợp lí, vệ sinh, vận động và tìm hỗ trợ khi có vấn đề. Với thiên tai, theo cảnh báo và phương án của gia đình, trường, địa phương; không tự đi vào nước ngập hay vùng nguy hiểm. Kế hoạch dự phòng cần phù hợp điều kiện thực tế.',`
Lịch học khiến em bỏ ngủ thường xuyên, nên làm gì?|Sắp lại thời gian cùng người chăm sóc|Tiếp tục thức vì quen dần|Dùng đồ uống thay ngủ
Cảm thấy không khỏe kéo dài cần báo ai?|Người chăm sóc hoặc người có trách nhiệm|Giấu để không phiền|Chỉ hỏi bạn dùng thuốc gì
Việc tự chăm sóc nào có thể theo dõi hằng ngày?|Giờ ngủ, vệ sinh và vận động phù hợp|Điểm số của mọi bạn|Chuyện riêng hàng xóm
Có cảnh báo bão trước giờ đến trường, nên theo gì?|Thông báo của trường và hướng dẫn người lớn|Tin nhắn rủ đi chơi|Video bão ở nơi khác
Thấy dây điện đứt sau mưa, cần làm gì?|Giữ xa và báo người có trách nhiệm|Nhặt sang bên|Chạm thử bằng vật bất kì
Đường ngập chưa rõ độ sâu, lựa chọn phù hợp là gì?|Dừng và tìm hỗ trợ, đường an toàn|Lội theo nhóm bạn nhỏ|Đi nhanh cho qua
Túi đồ dự phòng cần chọn theo gì?|Phương án và hướng dẫn của gia đình, địa phương|Mọi đồ chơi trong nhà|Chỉ đồ nặng nhất
Gặp tin cảnh báo không rõ nơi và ngày nên làm gì?|Xác minh từ kênh chính thức liên quan|Chuyển ngay cả lớp|Coi chắc áp dụng cho mình
Tham gia diễn tập thiên tai cần thái độ nào?|Theo hướng dẫn và ghi nhớ điểm tập kết|Đùa để thử bạn|Tách nhóm tùy ý
Sau nguy hiểm đã qua, khi nào trở lại khu vực?|Khi người có trách nhiệm cho phép|Ngay khi muốn xem|Theo người lạ rủ
`,'Lập lịch tự chăm sóc năm ngày và thẻ ứng phó một nguy cơ thiên tai địa phương dựa hướng dẫn thật; chỉ diễn tập trong tình huống an toàn có người phụ trách.');
add(6,'Chủ đề 4: Rèn luyện bản thân',[4],
'Rèn ngăn nắp qua vị trí đồ dùng cố định, lịch sắp lại và phân loại vật cần giữ. Giao tiếp phù hợp có lắng nghe, nêu nhu cầu rõ và chọn thời điểm. Chi tiêu ưu tiên nhu cầu thiết yếu trong số tiền có, ghi khoản dự kiến và thực tế.',`
Sách thường dùng nên đặt thế nào?|Có vị trí cố định dễ lấy và cất|Dưới lối đi|Trong ngăn không nhớ
Dây sạc vướng đường tới bàn cần làm gì?|Sắp lại an toàn cùng người phụ trách|Bước qua mãi|Kéo căng ngang cửa
Dọn nơi ở hiệu quả nên bắt đầu bằng gì?|Phân loại và xác định chỗ cho từng nhóm đồ|Nhét mọi thứ chung một ngăn|Vứt đồ người khác không hỏi
Muốn nhờ người thân giúp lúc họ bận, nên làm gì?|Hỏi thời điểm phù hợp và nêu việc cụ thể|Ngắt lời bằng quát|Đoán họ cố tình bỏ mình
Nghe lời nhắc chưa hiểu nên phản hồi thế nào?|Hỏi lại điều cần làm|Im rồi làm ngược|Cãi trước khi nghe hết
Có 60000 đồng, cần vở 35000 đồng, còn lại bao nhiêu?|25000 đồng|95000 đồng|35000 đồng
Muốn món đồ 50000 nhưng còn 25000 nên làm gì?|Hoãn và lập cách tiết kiệm phù hợp|Vay người lạ qua mạng|Lấy tiền không xin phép
Ghi chi tiêu có ích gì?|So dự kiến với thực tế để điều chỉnh|Làm tiền tự tăng|Thay mọi quyết định
Tập thói quen gọn gàng nên đặt mốc nào?|Sắp lại sau mỗi buổi dùng bàn|Chỉ khi có khách|Chỉ đầu năm
Đồ dùng của bạn bỏ quên trên bàn nên xử lí gì?|Giữ an toàn và báo trả đúng người|Tự đem bỏ|Coi là của mình
`,'Chọn một góc học tập để sắp lại, theo dõi năm ngày; lập sổ chi giả một tuần và viết một lời đề nghị lịch sự phù hợp tình huống.');
add(6,'Chủ đề 5: Em với gia đình',[5],
'Quan tâm người thân bằng lắng nghe và hành động phù hợp khả năng. Công việc nhà cần phân công, thời gian và cách làm an toàn; bất đồng trao đổi bằng nhu cầu cụ thể và tìm phương án cùng chấp nhận. Khi có nguy cơ bạo lực phải tìm hỗ trợ đáng tin, không buộc tự hòa giải.',`
Người thân mệt, việc phù hợp lứa tuổi là gì?|Hỏi nhu cầu và giúp việc vừa sức|Tự chọn thuốc cho họ|Ép họ kể mọi chuyện
Muốn động viên người thân nên bắt đầu thế nào?|Lắng nghe điều họ muốn chia sẻ|Phủ nhận mọi cảm xúc|So họ với người khác
Hai người cần dùng cùng bàn, cách giải quyết nào phù hợp?|Thỏa thuận thời gian hoặc không gian|Giành trước bằng quát|Giấu đồ của nhau
Em được giao lau bàn nhưng chưa rõ chất tẩy nên làm gì?|Hỏi cách dùng an toàn|Trộn các chất để mạnh hơn|Ngửi sát để thử
Kế hoạch việc nhà nên ghi gì?|Việc, thời gian và người thực hiện|Chỉ lời hứa chung|Chỉ tên món ăn
Một việc vượt sức hoặc nguy hiểm nên xử lí thế nào?|Báo và xin việc phù hợp hơn|Cố làm để không bị chê|Nhờ em nhỏ làm thay
Góp ý trong gia đình nên nói về gì?|Sự việc và nhu cầu cụ thể|Giá trị con người|Chuyện riêng để làm xấu hổ
Lỡ quên việc đã nhận, em nên làm gì?|Nhận trách nhiệm và thống nhất cách khắc phục|Đổ cho người vắng mặt|Giấu mãi
Hoàn thành việc nhà cần kiểm gì?|Kết quả và an toàn nơi làm|Chỉ thời gian đã đứng|Chỉ có ảnh đẹp
Bất đồng có đe dọa an toàn cần làm gì?|Tìm người tin cậy hoặc hỗ trợ có trách nhiệm|Tự chịu một mình|Cố tranh cãi đến cùng
`,'Thống nhất với gia đình một việc vừa sức trong tuần, ghi cách làm và phản hồi; đóng vai trao đổi bất đồng bằng tình huống giả, giữ kín chuyện riêng.');
add(6,'Chủ đề 6: Em với cộng đồng',[6],
'Quan hệ cộng đồng dựa trên chào hỏi, tôn trọng và hợp tác. Thiện nguyện cần nhu cầu thực, người phụ trách, kế hoạch và cách ghi nhận minh bạch. Nơi công cộng cần tuân thủ quy định, không làm phiền và giữ tài sản chung; tìm hiểu truyền thống có nguồn.',`
Gặp hàng xóm mới, cách làm quen phù hợp là gì?|Chào hỏi trong hoàn cảnh an toàn|Hỏi ngay thông tin tài khoản|Đến nhà người lạ một mình
Chọn hoạt động thiện nguyện nên dựa vào gì?|Nhu cầu được xác minh và khả năng nhóm|Chỉ ảnh chụp đẹp|Chỉ lời rủ không rõ người phụ trách
Đóng góp tự nguyện cần tôn trọng điều gì?|Khả năng và lựa chọn của mỗi người|Ép ai cũng cùng số tiền|Công khai người đóng ít để chê
Ở thư viện công cộng nên làm gì?|Giữ trật tự và dùng tài liệu đúng quy định|Mở âm thanh lớn|Viết lên sách chung
Xếp hàng mua vé thể hiện điều gì?|Tôn trọng lượt và người cùng sử dụng|Chỉ làm chậm|Không cần với bạn quen
Gặp người cần hỗ trợ nhưng việc vượt khả năng nên làm gì?|Báo người phụ trách phù hợp|Tự hứa mọi hỗ trợ|Cho dữ liệu riêng của người khác
Tìm hiểu lễ hội quê hương cần ghi gì?|Nguồn, ý nghĩa và cách tham gia tôn trọng|Chỉ tin đồn hấp dẫn|Tự bịa nguồn gốc
Sau quyên góp đồ, bảng ghi nhận nên có gì?|Đồ nhận, chuyển và người chịu trách nhiệm|Thông tin riêng người nhận công khai|Chỉ ảnh cả nhóm
Chụp người nhận hỗ trợ để đăng cần gì?|Sự đồng ý và bảo vệ phẩm giá, riêng tư|Cứ chụp vì đã giúp|Đăng trước hỏi sau
Đánh giá hoạt động cộng đồng nên xem gì?|Mức đáp ứng nhu cầu và bài học thực tế|Chỉ lượt thích|Chỉ số người khen
`,'Khảo sát một nhu cầu nhỏ qua người phụ trách, lập kế hoạch hỗ trợ vừa sức và bảng bàn giao; nếu chưa thực hiện, ghi rõ kế hoạch thay vì kết quả.');
add(6,'Chủ đề 7: Em với thiên nhiên và môi trường',[7],
'Khám phá cảnh quan cần quan sát có mục đích, ghi điều kiện và giữ nguyên môi trường. Bảo tồn bằng hành động phù hợp, giảm rác và tuân thủ quy định. Ứng phó biến đổi khí hậu gồm giảm tác động và thích nghi theo hướng dẫn, không suy kết luận lớn từ một ngày thời tiết.',`
Đi khảo sát cảnh quan nên chuẩn bị gì?|Mục đích, lộ trình và người giám sát|Tự tách nhóm khám phá|Chỉ đồ ăn
Ghi chép quan sát nên có thông tin nào?|Địa điểm, thời gian và điều thực thấy|Chỉ điều muốn có|Tên người không đồng ý
Thấy cây quý trong khu bảo tồn nên làm gì?|Quan sát theo quy định, không bẻ hái|Mang về làm mẫu|Khắc tên lên thân
Rác sau chuyến đi cần xử lí thế nào?|Thu gom và bỏ đúng nơi quy định|Chôn bất kì|Ném xuống suối
Một ngày lạnh có phủ định biến đổi khí hậu không?|Không, thời tiết ngắn hạn khác xu thế dài hạn|Luôn phủ định|Chỉ cần hỏi một bạn
Giảm lãng phí điện có thể làm gì ở lớp?|Tắt thiết bị không cần theo quy định|Tắt thiết bị đang cần an toàn|Tự tháo hệ thống điện
Hoạt động trồng cây cần tính điều gì?|Loài phù hợp và chăm sóc lâu dài|Chỉ số cây chụp ảnh|Trồng bất kì vào mọi nơi
Thông tin cảnh quan cần kiểm chứng từ đâu?|Nguồn địa phương hoặc đơn vị quản lí|Chỉ lời đồn|Chỉ một ảnh không rõ nơi
Trời chuyển xấu trong chuyến đi nên làm gì?|Theo người phụ trách về nơi an toàn|Tiếp tục để đủ ảnh|Tách nhóm đi tắt
Minh chứng bảo tồn của nhóm nên là gì?|Việc đã làm và theo dõi tác động phù hợp|Chỉ khẩu hiệu|Số liệu tự ước không ghi
`,'Lập hồ sơ một cảnh quan qua quan sát an toàn hoặc tư liệu có nguồn, chọn một hành động giảm tác động và theo dõi kết quả thực trong tuần.');
add(6,'Chủ đề 8: Khám phá thế giới nghề nghiệp',[8],
'Nghề nghiệp có nhiệm vụ, sản phẩm, công cụ và điều kiện lao động riêng. Nghề truyền thống gắn kĩ năng và văn hóa cộng đồng; tìm hiểu bằng nguồn có trách nhiệm và hỏi có đồng ý. Trải nghiệm chọn thao tác đơn giản, không dùng máy, nhiệt hay hóa chất khi thiếu giám sát.',`
Mô tả một nghề cần nêu thành phần nào?|Nhiệm vụ, sản phẩm và điều kiện làm việc|Chỉ tên người nổi tiếng|Chỉ thu nhập đồn đoán
Nghề làm gốm tạo loại sản phẩm nào?|Sản phẩm từ đất qua quy trình phù hợp|Chỉ văn bản|Chỉ dây điện
Tìm hiểu nghề truyền thống nên hỏi ai?|Người làm nghề hoặc nguồn có trách nhiệm|Chỉ tài khoản bán hàng lạ|Người chưa biết nghề rồi đoán
Trước ghi âm phỏng vấn cần làm gì?|Xin sự đồng ý và nêu mục đích|Ghi lén cho tự nhiên|Đăng mọi câu nói ngay
Quan sát công cụ nghề nên tuân thủ gì?|Giới hạn và hướng dẫn của người phụ trách|Tự chạy thử mọi máy|Chạm mọi bộ phận đang chuyển động
Một sản phẩm đẹp có cho biết toàn bộ công việc nghề không?|Không, cần tìm quy trình và điều kiện|Luôn có|Chỉ cần nhìn giá
Giá trị văn hóa của nghề có thể nằm ở đâu?|Kĩ thuật, hoa văn và truyền thống cộng đồng|Chỉ độ đắt|Chỉ quảng cáo
Trải nghiệm đan giấy an toàn giúp tìm hiểu gì?|Sự khéo léo và trình tự thao tác cơ bản|Chứng nhận đã thành thợ|Thay mọi đào tạo
Thông tin chưa xác minh khi giới thiệu nghề nên ghi thế nào?|Cần kiểm tra hoặc không dùng như dữ kiện|Khẳng định chắc chắn|Gán cho người phỏng vấn
Tôn trọng người lao động thể hiện bằng gì?|Ghi nhận công sức và không định kiến nghề|Chê nghề theo thu nhập|Chỉ khen nghề mình thích
`,'Lập phiếu nghề truyền thống gồm nguồn, nhiệm vụ, công cụ, giá trị văn hóa và điều kiện an toàn; thử một thao tác bằng giấy hoặc vật liệu học tập.');
add(6,'Chủ đề 9: Hiểu bản thân - chọn đúng nghề',[9],
'Trải nghiệm nghề truyền thống giúp đối chiếu sở thích, khả năng với yêu cầu công việc, chưa phải quyết định nghề cố định. Dự án cần phân việc, nguồn vật liệu, chi phí và phản hồi. Chế biến món ăn chỉ theo hướng dẫn an toàn có giám sát, lưu ý nguyên liệu và dị ứng.',`
Thích một sản phẩm có đồng nghĩa thích mọi công việc làm ra nó không?|Không, cần trải nghiệm nhiệm vụ|Luôn có|Chỉ cần xem giá
Em làm thao tác mới chậm nên kết luận gì?|Cần thêm luyện tập và phản hồi|Không thể làm nghề nào|Phải bỏ mọi sở thích
Tự đánh giá trải nghiệm nên ghi gì?|Việc đã thử, khó khăn và điều học được|Chỉ thành tích tưởng tượng|Chỉ tên bạn giỏi
Phân công làm sản phẩm nhóm nên theo gì?|Khả năng hiện tại và cơ hội cùng học|Chỉ giới tính|Chỉ ai mang tiền
Dự toán vật liệu gồm gì?|Số lượng, đơn giá có căn cứ và tổng|Chỉ con số đẹp|Chỉ màu sản phẩm
Món ăn có nguyên liệu dễ gây dị ứng cần làm gì?|Thông báo thành phần và hỏi người phụ trách|Giấu để bạn ăn thử|Khẳng định ai cũng dùng được
Dùng dao hoặc bếp trong trải nghiệm cần điều kiện nào?|Giáo viên hoặc người lớn hướng dẫn trực tiếp|Tự làm theo trí nhớ|Thi nhanh không giám sát
Sản phẩm chưa đạt mẫu nên xử lí thế nào?|Ghi lỗi và thử cách sửa phù hợp|Giấu vào sản phẩm nhóm khác|Nói chắc đã đạt
Chọn hướng tìm hiểu nghề tiếp theo nên dựa gì?|Sở thích, bằng chứng trải nghiệm và yêu cầu nghề|Chỉ chọn theo bạn|Chỉ thu nhập nghe kể
Một buổi trải nghiệm có chứng nhận thành thạo nghề không?|Không|Luôn có|Chỉ cần đạt quiz
`,'Chọn dự án nghề truyền thống vừa sức, lập kế hoạch và nhật ký thao tác có giám sát; ghi phản hồi cùng một kĩ năng muốn luyện tiếp, không tự nhận thành thạo.');
add(7,'Chủ đề 1: Em với nhà trường',[1],
'Quan hệ hòa đồng dựa trên tôn trọng, hợp tác và trao đổi rõ với thầy cô, bạn bè. Hợp tác cần mục tiêu chung, phân việc và trách nhiệm; giải quyết bất đồng bằng tiêu chí. Tiếp nối truyền thống trường bằng việc làm cụ thể, có nguồn và phản hồi.',`
Nhóm có bạn mới chưa quen cách làm, nên hỗ trợ thế nào?|Giải thích việc và cho bạn nhận phần phù hợp|Giao toàn việc khó rồi trách|Không cho bạn tham gia
Hai bạn cùng muốn thuyết trình, cách phân công nào hợp tác?|Chia phần hoặc thử theo tiêu chí đã thống nhất|Để bạn nói to hơn thắng|Xóa tên một bạn không bàn
Muốn trao đổi khó khăn với giáo viên nên chuẩn bị gì?|Tình huống cụ thể và đề nghị hỗ trợ|Chỉ lời trách chung|Thông tin riêng của cả lớp
Góp ý bạn làm chậm nên nói thế nào?|Nêu phần còn thiếu và hỏi cách hỗ trợ|Gắn nhãn lười mọi lúc|Chê trước toàn trường
Cam kết nhận việc nhóm cần đi kèm gì?|Mốc hoàn thành và báo sớm nếu gặp khó|Chỉ hứa cho xong|Đợi hạn rồi im lặng
Tự hào truyền thống trường có cần bỏ qua khuyết điểm hiện tại không?|Không, vẫn góp ý xây dựng|Luôn cần|Chỉ khi có khách
Tư liệu cho bảng truyền thống cần gì?|Nguồn và thông tin được kiểm tra|Thành tích tự thêm|Tên người quen đoán
Một minh chứng hợp tác thực tế là gì?|Nhật ký phân công và sản phẩm có đóng góp rõ|Chỉ ảnh đứng chung|Chỉ danh sách tên
Bạn không đồng ý ý tưởng mình, nên làm gì?|Hỏi lí do và so với mục tiêu nhóm|Coi là chống mình|Ngừng mọi trao đổi
Đánh giá quan hệ sau hoạt động nên hỏi gì?|Mọi người được lắng nghe và thực hiện vai trò ra sao|Ai nổi tiếng nhất|Ai mang nhiều đồ nhất
`,'Thực hiện một nhiệm vụ nhỏ về truyền thống trường theo nhóm, ghi phân việc và hai lần điều chỉnh nhờ góp ý; xin phản hồi về cách hợp tác.');
add(7,'Chủ đề 2: Khám phá bản thân',[2],
'Điểm mạnh và hạn chế được nhận diện theo tình huống, bằng chứng và phản hồi. Cảm xúc là tín hiệu cần nhận biết; điều chỉnh hành vi bằng dừng lại, gọi tên cảm xúc, xem nguyên nhân và chọn cách phản hồi phù hợp. Không xem cảm xúc khó chịu là lỗi đạo đức.',`
Em giải bài tốt nhưng khó nói trước nhóm, điều đó cho thấy gì?|Điểm mạnh và hạn chế có thể khác theo nhiệm vụ|Em kém mọi mặt|Không cần luyện giao tiếp
Minh chứng khả năng tổ chức phù hợp nhất là gì?|Kế hoạch đã thực hiện và phản hồi của nhóm|Tự ghi mình xuất sắc|Số đồ dùng đắt tiền
Cảm thấy tức giận khi bị hiểu sai nên làm gì đầu tiên?|Tạm dừng để tránh phản ứng gây hại|Trả đũa ngay|Đăng tên bạn lên mạng
Gọi tên cảm xúc giúp gì?|Nhận ra trạng thái để chọn cách ứng xử|Xóa cảm xúc ngay|Chứng minh người khác sai
Sau bình tĩnh, nên trao đổi bằng cách nào?|Nói sự việc, cảm xúc và mong muốn cụ thể|Dùng lời xúc phạm|Nhắc mọi lỗi cũ
Một lần làm chưa tốt có đủ kết luận hạn chế vĩnh viễn không?|Không|Luôn đủ|Chỉ khi có người xem
Mục tiêu sửa hạn chế cần dựa gì?|Hành vi có thể luyện và mốc kiểm tra|Chỉ lời hứa hoàn hảo|So mình với người nổi tiếng
Bạn đang buồn có cần bị ép vui ngay không?|Không, có thể lắng nghe và hỏi nhu cầu|Có vì buồn là sai|Phải kể chuyện riêng trước lớp
Căng thẳng kéo dài ảnh hưởng sinh hoạt cần làm gì?|Tìm người tin cậy hỗ trợ|Giấu hoàn toàn|Tự dùng thuốc của bạn
Theo dõi cảm xúc nên giữ điều gì?|Quyền riêng tư và thông tin cần thiết|Công khai mọi chuyện thật|Ghi để chê người khác
`,'Lập nhật ký riêng năm ngày theo mẫu tình huống–cảm xúc–phản hồi–điều chỉnh; chỉ chia sẻ phần tự nguyện và rút một mục tiêu rèn luyện.');
add(7,'Chủ đề 3: Trách nhiệm với bản thân',[3],
'Vượt khó bằng nhận diện trở ngại, chia việc và tìm nguồn hỗ trợ, không chỉ cố chịu. Tự bảo vệ cần nhận biết nguy cơ, giữ khoảng cách, từ chối và báo người có trách nhiệm. Kế hoạch an toàn phù hợp tình huống, không thử sự nguy hiểm để chứng tỏ can đảm.',`
Bài dự án quá lớn khiến em nản, nên bắt đầu ra sao?|Chia thành bước nhỏ có thời hạn|Làm tất cả trong đêm cuối|Giấu nhiệm vụ
Khó vì chưa hiểu cách làm, cách hỗ trợ phù hợp là gì?|Hỏi phần cụ thể và thử lại sau hướng dẫn|Nhờ làm hộ rồi nhận công|Bỏ mọi câu khó
Kế hoạch vượt khó cần có gì ngoài mục tiêu?|Bước thực hiện, nguồn hỗ trợ và mốc kiểm tra|Chỉ khẩu hiệu|Chỉ hình trang trí
Người lạ rủ đến nơi vắng để nhận quà nên làm gì?|Từ chối, giữ an toàn và báo người tin cậy|Đi nếu quà lớn|Rủ bạn nhỏ đi cùng
Bạn thách leo lên công trình nguy hiểm, cách đáp là gì?|Từ chối rõ và rời tình huống|Làm để giữ thể diện|Nhờ người quay phim
Khi cần trợ giúp ở nơi công cộng nên tìm ai?|Người phụ trách được nhận diện phù hợp|Bất kì tài khoản lạ|Chỉ người hứa giữ bí mật mọi việc
Tin nhắn đe dọa cần giữ bằng chứng thế nào?|Giữ an toàn và đưa người xử lí phù hợp|Phát tán khắp mạng|Sửa để trông nghiêm trọng hơn
Kiên trì khác cố làm việc nguy hiểm thế nào?|Kiên trì vẫn xem xét an toàn và cách làm|Hai việc luôn giống nhau|Kiên trì là bỏ mọi cảnh báo
Một cách làm thất bại nhiều lần nên xử lí gì?|Xem nguyên nhân, đổi cách và nhờ hỗ trợ|Lặp y hệt không giới hạn|Tự kết luận không có giá trị
Đánh giá tiến bộ khi vượt khó nên ghi gì?|Bước đã hoàn thành và cách xử lí trở ngại|Chỉ số lần than|Thành tích không có thật
`,'Chọn một khó khăn học tập vừa sức, lập kế hoạch ba bước và thực hiện trong tuần; đóng vai từ chối tình huống giả có nguy cơ, không tạo nguy hiểm thật.');
add(7,'Chủ đề 4: Rèn luyện bản thân',[4],
'Ngăn nắp cần quy trình sắp lại và duy trì; kiên trì, chăm chỉ gắn với mục tiêu, thời lượng vừa sức và nghỉ hợp lí. Quản lí chi tiêu phân biệt nhu cầu với mong muốn, dự toán và ghi thực chi. Điều chỉnh theo bằng chứng thay vì chỉ đặt quyết tâm.',`
Bàn vừa dọn lại bừa sau hai ngày, nên xem gì?|Thói quen cất đồ và vị trí còn bất tiện|Chỉ trách người khác|Mua bàn mới ngay
Duy trì góc sạch nên đặt hành động nào?|Dành thời điểm ngắn sắp lại sau sử dụng|Chỉ chờ người khác dọn|Dồn đến cuối năm
Rèn chăm chỉ có nghĩa làm liên tục không nghỉ không?|Không, cần nhịp làm và nghỉ hợp lí|Luôn có|Chỉ khi việc khó
Mục tiêu luyện kĩ năng phù hợp là gì?|Luyện 15 phút bốn buổi rồi đánh giá|Giỏi ngay ngày mai|Luyện đến kiệt sức
Một ngày không theo kế hoạch nên làm gì?|Xem nguyên nhân và tiếp tục điều chỉnh|Bỏ toàn bộ mục tiêu|Tự phạt bằng bỏ ăn
Có 120000, dự kiến sách 70000 và đi lại 20000, còn bao nhiêu?|30000 đồng|90000 đồng|50000 đồng
Món đồ giảm giá nhưng không cần có nên mua chỉ vì giảm không?|Không, cần xét nhu cầu và ngân sách|Luôn mua ngay|Mua bằng tiền người khác
Sổ chi tiêu khác dự toán thế nào?|Ghi việc đã chi thay vì chỉ định chi|Luôn cùng một số không đổi|Chỉ ghi đồ đắt
Chi vượt dự toán nên kiểm gì?|Khoản phát sinh và cách ưu tiên lại|Chỉ đổ lỗi giá cả|Giấu khoản chi
Bằng chứng rèn kiên trì nên là gì?|Nhật ký thực hiện và điều chỉnh qua nhiều buổi|Chỉ lời hứa|Ảnh một lần bất kì
`,'Theo dõi hai thói quen trong bảy ngày và sổ chi giả có dự toán–thực chi; cuối tuần nêu một điều chỉnh giúp duy trì lâu hơn.');
add(7,'Chủ đề 5: Em với gia đình',[5],
'Chăm người thân mệt, ốm trong giới hạn lứa tuổi bằng hỏi nhu cầu, giữ môi trường phù hợp và báo người chăm sóc. Lập kế hoạch lao động gia đình có phân việc và thời gian; lắng nghe tích cực bằng hỏi lại, tóm ý và trao đổi khi bình tĩnh, không tự điều trị.',`
Người thân mệt muốn nghỉ, em có thể giúp gì?|Giảm tiếng ồn và hỏi việc vừa sức|Tự cho uống thuốc của mình|Ép nói chuyện liên tục
Triệu chứng khiến em lo lắng cần làm gì?|Báo người chăm sóc hoặc hỗ trợ chuyên môn phù hợp|Tự kết luận bệnh|Giấu để người khác không lo
Lắng nghe tích cực có biểu hiện nào?|Hỏi lại và tóm ý để kiểm mình hiểu đúng|Chuẩn bị cãi khi người khác nói|Ngắt câu liên tục
Người thân góp ý lịch dùng điện thoại, em nên phản hồi gì?|Nhắc lại điều nghe được và cùng bàn lịch|Bỏ đi không nói|Công khai chuyện nhà lên nhóm
Kế hoạch việc nhà cần tính yếu tố nào?|Lịch học, sức khỏe và khả năng mỗi người|Chỉ ai ở nhà ít quyền hơn|Chỉ giới tính
Một việc trùng giờ học của hai người nên làm gì?|Thỏa thuận đổi thời gian hoặc phân lại|Bỏ không báo|Ép người khác luôn nhận
Dọn nhà có thiết bị điện hỏng cần xử lí gì?|Tránh dùng và báo người phụ trách|Tự tháo để lau|Xịt nước vào máy
Chăm sóc có cần tôn trọng mong muốn người được chăm không?|Có trong điều kiện phù hợp an toàn|Không bao giờ|Chỉ khi họ khỏe
Sau thực hiện kế hoạch lao động nên đánh giá gì?|Việc hoàn thành, sự phù hợp và điều cần đổi|Chỉ ai làm nhiều để trách|Chỉ ảnh trước sau
Một lời đề nghị giúp việc phù hợp là gì?|Con có thể chuẩn bị phần này vào giờ nào?|Mọi người phải theo con|Ai không làm là người xấu
`,'Thỏa thuận lịch một việc nhà trong tuần, thực hiện và xin phản hồi; đóng vai hỏi nhu cầu người mệt bằng tình huống giả, không tự đưa thuốc hoặc thao tác y tế.');
add(7,'Chủ đề 6: Em với cộng đồng',[6],
'Giao tiếp có văn hóa tôn trọng ngôn ngữ, phong tục và nhu cầu khác nhau, không định kiến. Hoạt động thiện nguyện cần tự nguyện, minh bạch và bảo vệ người nhận. Tìm hiểu truyền thống quê hương bằng tư liệu có nguồn, giới thiệu có trách nhiệm.',`
Bạn cộng đồng dùng phương tiện hỗ trợ vận động, nên hỏi gì?|Bạn có muốn hỗ trợ và hỗ trợ thế nào?|Tự kéo bạn đi|Hỏi chuyện sức khỏe trước mọi người
Người có phong tục khác mình cần được ứng xử ra sao?|Tôn trọng và tìm hiểu không chế giễu|Ép làm giống mình|Gắn nhãn lạc hậu
Khi vô tình nói điều khiến người khác khó chịu nên làm gì?|Lắng nghe, nhận lỗi và sửa cách nói|Giải thích họ quá nhạy cảm|Lặp lại để đùa
Thiện nguyện có tiền đóng góp cần nguyên tắc nào?|Ghi nhận và bàn giao minh bạch|Chỉ trưởng nhóm biết|Tự dùng tiền dư không báo
Đưa quà hỗ trợ nên chú trọng điều gì?|Nhu cầu và phẩm giá người nhận|Ép người nhận chụp ảnh|Đọc to chuyện riêng
Một truyền thống địa phương cần giới thiệu có gì?|Tên, ý nghĩa và nguồn đã kiểm|Chỉ câu chuyện tự thêm|Chỉ lời quảng cáo
Người được hỏi không muốn ghi hình, nhóm nên làm gì?|Tôn trọng và chọn cách ghi khác được đồng ý|Quay lén|Ép vì mục đích học
Kế hoạch hoạt động cộng đồng cần dự phòng gì?|Thời tiết, an toàn và người phụ trách|Chỉ nhiều khẩu hiệu|Chỉ quà cho nhóm
Khác ý kiến trong cộng đồng nên xử lí theo gì?|Sự việc, lí do và quy tắc tôn trọng|Số người để áp đảo mọi lúc|Chỉ tuổi tác
Báo cáo thiện nguyện cần tránh gì?|Phóng đại tác động chưa có bằng chứng|Nêu giới hạn|Ghi việc chưa thực hiện
`,'Thiết kế hoạt động nhỏ với người phụ trách, lập bảng nguồn lực và bàn giao; viết giới thiệu truyền thống địa phương kèm nguồn, không đưa dữ liệu riêng người nhận hỗ trợ.');
add(7,'Chủ đề 7: Em với thiên nhiên và môi trường',[7],
'Tìm hiểu cảnh quan quê hương qua đặc điểm, giá trị và tác động con người. Bảo vệ môi trường, giảm phát thải bằng hành động phù hợp và đo được trong phạm vi nhỏ. Không đồng nhất hiệu ứng nhà kính tự nhiên với việc gia tăng do phát thải; truyền thông cần số liệu có nguồn.',`
Hồ sơ cảnh quan nên ghi ngoài vẻ đẹp điều gì?|Giá trị và nguy cơ tác động|Chỉ chỗ chụp ảnh|Chỉ quán gần đó
Khảo sát rác ở sân trường cần thống nhất gì?|Phạm vi, thời điểm và cách đếm an toàn|Mỗi bạn tự ước một cách|Chỉ chọn góc sạch
Nhặt vật sắc hoặc rác nguy hiểm nên làm gì?|Báo người phụ trách, không cầm tay trần|Thi nhặt nhanh|Cho vào túi áo
Giảm đồ dùng một lần phù hợp bằng cách nào?|Dùng lại đồ cá nhân khi vệ sinh và phù hợp|Dùng chung đồ không vệ sinh|Bỏ mọi vật dụng cần thiết
Tiết kiệm năng lượng có thể góp phần gì?|Giảm sử dụng nguồn lực và phát thải liên quan|Xóa ngay mọi biến đổi khí hậu|Thay mọi bảo tồn
Hiệu ứng nhà kính tự nhiên có vai trò nào?|Giữ nhiệt cho Trái Đất|Luôn chỉ do rác nhựa|Không liên quan nhiệt
Một tuần giảm rác của lớp có đủ chứng minh khí hậu địa phương đổi không?|Không|Luôn đủ|Chỉ cần nhiều ảnh
Khi đăng số liệu môi trường nên ghi gì?|Nguồn, năm và phạm vi|Chỉ số lớn|Chỉ biểu tượng xanh
Đánh giá hành động giảm rác nên so gì?|Cùng phạm vi và cách ghi trước sau|Hai nơi khác nhau tùy ý|Chỉ cảm giác
Thấy cảnh quan bị tác động cần phản hồi thế nào?|Ghi nhận an toàn và báo đơn vị phù hợp|Tự đối đầu người lạ|Phá đồ để phản đối
`,'Khảo sát an toàn một điểm trong trường, chọn hành động giảm rác hoặc điện và so trước sau bằng cùng cách ghi; nêu giới hạn dữ liệu nhỏ.');
add(7,'Chủ đề 8: Khám phá thế giới nghề nghiệp',[8],
'Tìm nghề hiện có ở địa phương bằng sản phẩm, nhiệm vụ, công cụ, môi trường và yêu cầu. Phỏng vấn cần xin phép, câu hỏi rõ và ghi nguồn; quan sát ở nơi lao động phải có giám sát. Nghề có thể thay đổi theo nhu cầu, không xem thu nhập đồn đoán là thông tin quyết định.',`
Tìm nghề phổ biến địa phương nên bắt đầu từ đâu?|Nguồn địa phương và quan sát có kế hoạch|Chỉ nghề đang nổi trên mạng|Chỉ nghề của một bạn
Câu hỏi nào làm rõ nhiệm vụ nghề?|Một ngày làm những công việc chính nào?|Cô chú có giàu không?|Ai trong nghề kém nhất?
Công cụ và sản phẩm có vai trò gì trong phiếu nghề?|Giúp mô tả cách lao động tạo kết quả|Chỉ trang trí phiếu|Thay mọi thông tin đào tạo
Thăm nơi sản xuất cần tuân thủ gì?|Giới hạn quan sát và người hướng dẫn|Tự vào mọi khu máy|Tự chụp mọi hồ sơ
Thông tin lương nghe từ một người nên dùng thế nào?|Ghi phạm vi, nguồn và không khái quát tùy ý|Coi đúng cho mọi người|Tự nâng cho hấp dẫn
Kĩ năng nghề khác điều kiện làm việc thế nào?|Một bên là khả năng, một bên là bối cảnh lao động|Hai bên luôn giống|Chỉ khác tên
Nghề nào cũng đáng được nhìn nhận ra sao?|Tôn trọng lao động hợp pháp và đóng góp|Xếp giá trị con người theo tên nghề|Chỉ khen nghề văn phòng
Ghi hình người làm nghề cần điều kiện gì?|Đồng ý và dùng đúng mục đích|Mặc định được phép mọi lúc|Chỉ cần đứng xa
Công nghệ mới có thể ảnh hưởng nghề thế nào?|Thay nhiệm vụ và yêu cầu kĩ năng|Mọi nghề giữ nguyên mãi|Chỉ đổi tên cửa hàng
Bản giới thiệu nghề tốt nên phân biệt gì?|Thông tin kiểm được và suy nghĩ cá nhân|Mọi suy nghĩ là sự thật|Chỉ ý kiến nhóm trưởng
`,'Lập hồ sơ hai nghề địa phương từ nguồn rõ, mỗi nghề có nhiệm vụ–công cụ–điều kiện–đào tạo; nếu chưa phỏng vấn được, ghi rõ nguồn gián tiếp.');
add(7,'Chủ đề 9: Hiểu bản thân - Chọn đúng nghề',[9],
'Đối chiếu phẩm chất và năng lực hiện tại với yêu cầu một nghề địa phương bằng bằng chứng. Sự phù hợp có thể phát triển qua học và trải nghiệm; tránh định kiến giới, hoàn cảnh hoặc một điểm số. Kế hoạch rèn cần mục tiêu nhỏ, nhiệm vụ và phản hồi.',`
Nghề cần tỉ mỉ, em nên tìm minh chứng bản thân ở đâu?|Việc đo, kiểm hoặc hoàn thiện từng làm|Chỉ tự nhận xét giỏi|Chỉ chiều cao
Chưa có một kĩ năng nghề nghĩa là gì?|Có nội dung cần học, chưa phải kết luận cố định|Không thể học nghề đó|Phải chọn theo bạn
So khả năng với yêu cầu nghề nên dùng gì?|Bảng yêu cầu và bằng chứng hiện tại|Chỉ trắc nghiệm một câu|Chỉ lời quảng cáo
Giới tính có đủ quyết định khả năng làm nghề không?|Không|Luôn đủ|Chỉ cần theo số đông
Một kế hoạch rèn quan sát phù hợp là gì?|Quan sát vật mẫu an toàn và ghi chi tiết bốn buổi|Tự vào xưởng máy|Đoán mọi vật liệu
Phản hồi người hướng dẫn nên được xử lí gì?|Chọn điểm cụ thể để sửa và thử lại|Tin mọi lời chê là định mệnh|Bỏ qua mọi lời
Sở thích nghề có thể thay đổi sau trải nghiệm không?|Có|Không bao giờ|Chỉ khi người khác ép
Đặt mục tiêu học thêm cần tính gì?|Thời gian, nguồn học và điều kiện thực tế|Chỉ nghề thu nhập cao|Bỏ mọi môn chưa thích
Tiến bộ nên đánh giá theo gì?|Tiêu chí và kết quả trước của mình|Chỉ bạn nhanh nhất|Chỉ số ảnh chụp
Lựa chọn nghề ở lớp 7 nên hiểu thế nào?|Quá trình khám phá, chưa quyết định đóng kín|Phải chốt nghề cả đời|Chỉ chọn đúng bằng quiz
`,'Chọn một nghề đã tìm hiểu, lập ma trận ba yêu cầu với minh chứng bản thân; thực hiện mục tiêu rèn hai tuần và ghi phản hồi, không tự kết luận nghề phù hợp tuyệt đối.');
add(8,'Chủ đề 1: Em với nhà trường',[1],
'Giữ tình bạn bằng tin cậy, tôn trọng ranh giới và giải quyết bất đồng. Phân biệt bất đồng với bắt nạt có yếu tố gây hại, mất cân bằng và lặp lại; tìm hỗ trợ an toàn, không yêu cầu người bị hại tự đối đầu. Xây truyền thống trường bằng kế hoạch có tiêu chí và đóng góp thực.',`
Bạn thân muốn xem tin nhắn riêng của em, em có thể làm gì?|Nêu ranh giới và giải thích tôn trọng riêng tư|Phải cho xem để chứng minh tình bạn|Đăng tin nhắn bạn trả đũa
Lỡ chia sẻ bí mật bạn, cách sửa phù hợp là gì?|Nhận trách nhiệm, xin lỗi và hạn chế lan truyền|Nói vì thân nên được phép|Kể thêm cho rõ
Hai bạn tranh luận ngang hàng có luôn là bắt nạt không?|Không, cần xét hành vi và bối cảnh|Luôn là bắt nạt|Không bao giờ cần hỗ trợ
Một nhóm liên tục cô lập, đe dọa bạn cần xử lí gì?|Báo người có trách nhiệm và hỗ trợ an toàn|Coi là đùa chắc chắn|Buộc bạn tự đấu lại nhóm
Người chứng kiến bắt nạt nên tránh gì?|Hùa theo hoặc phát tán clip làm nhục|Tìm trợ giúp|Hỏi bạn có cần hỗ trợ
Hòa giải có thay biện pháp bảo vệ khi bạn bị đe dọa không?|Không|Luôn có|Chỉ cần hai bên bắt tay
Làm dự án truyền thống trường cần xác định gì?|Mục tiêu, phân việc và cách kiểm kết quả|Chỉ ngày chụp ảnh|Chỉ người nổi bật
Thông tin về thành tích trường chưa có nguồn nên làm gì?|Xác minh trước khi đưa vào|Thêm cho hấp dẫn|Lấy trường khác thay tên
Một tình bạn có bất đồng nên trao đổi thế nào?|Nói hành vi, cảm xúc và điều mong muốn|Kết luận bạn là người xấu|Rủ nhóm ép bạn
Sản phẩm xây truyền thống được đánh giá qua gì?|Đóng góp có thật và phản hồi người sử dụng|Chỉ khẩu hiệu|Chỉ số lần nhắc tên trường
`,'Lập kế hoạch một việc giữ gìn truyền thống trường, thực hiện phần vừa sức; đóng vai bảo vệ ranh giới và tìm hỗ trợ trong tình huống giả, không dùng chuyện thật để nêu tên.');
add(8,'Chủ đề 2: Khám phá bản thân',[2],
'Nhận diện tính cách qua khuynh hướng hành vi trong nhiều tình huống, vẫn có khả năng thay đổi. Điều chỉnh cảm xúc giúp phản hồi phù hợp. Tranh biện cần luận điểm, lí do và bằng chứng; thuyết phục tôn trọng quyền lựa chọn, phân biệt phản bác ý với công kích người.',`
Một lần im lặng có đủ kết luận bạn luôn nhút nhát không?|Không, cần nhiều tình huống và góc nhìn|Luôn đủ|Chỉ cần người đông
Nhận diện tính cách nên dựa vào gì?|Hành vi lặp lại và phản hồi có căn cứ|Chỉ tên hoặc ngày sinh|Chỉ một bức ảnh
Tranh biện tốt cần gì cho luận điểm?|Lí do và bằng chứng liên quan|Chỉ nói lớn|Chỉ số người ủng hộ
Phản bác phù hợp tập trung vào đâu?|Ý kiến và căn cứ|Ngoại hình người nói|Chuyện riêng gia đình
Nguồn chứng cứ không cùng phạm vi vấn đề cần làm gì?|Xem lại mức liên quan trước sử dụng|Dùng vì con số lớn|Giấu phạm vi
Khi xúc động trong tranh luận nên làm gì?|Tạm dừng rồi trình bày rõ ý|Tăng lời công kích|Rời nhóm vĩnh viễn ngay
Người khác từ chối đề xuất có nghĩa gì?|Họ có quyền cân nhắc và lựa chọn|Họ phải bị gây áp lực|Em được phép bịa chứng cứ
Thuyết phục khác thao túng ở điểm nào?|Đưa lí do trung thực và tôn trọng lựa chọn|Bằng cách giấu điều bất lợi|Chỉ dựa sợ hãi
Nghe phản hồi tốt giúp điều gì?|Phát hiện điểm yếu của lập luận|Bắt buộc bỏ mọi ý mình|Chứng minh mình kém
Tự đánh giá tranh biện nên ghi gì?|Luận điểm, cách nghe và điểm cần sửa|Chỉ ai thắng|Chỉ số phút nói
`,'Chuẩn bị tranh biện một lựa chọn hoạt động lớp, mỗi bên có hai căn cứ kiểm được; sau trao đổi, tự ghi một điều đã hiểu thêm và một thay đổi trong cách trình bày.');
add(8,'Chủ đề 3: Trách nhiệm với bản thân',[3],
'Sống có trách nhiệm là cân nhắc tác động, thực hiện cam kết và sửa sai. Kĩ năng từ chối dùng lời rõ, lí do vừa đủ và phương án phù hợp; giữ ranh giới trước sức ép. Tình huống nguy hiểm ưu tiên rời đi và tìm trợ giúp, không cần tranh luận để được phép an toàn.',`
Nhận làm báo cáo nhưng gặp khó, trách nhiệm thể hiện thế nào?|Báo sớm và thống nhất cách hoàn thành|Im đến hết hạn|Nhờ bạn kí tên thay
Làm hỏng đồ chung vô ý nên làm gì?|Báo đúng việc và tham gia khắc phục phù hợp|Giấu vì không cố ý|Đổ cho người vắng mặt
Bạn rủ bỏ tiết, lời từ chối rõ là gì?|Mình không tham gia, mình cần vào lớp|Có lẽ để bạn kéo đi|Đồng ý cho khỏi mất lòng
Nêu lí do từ chối cần thế nào?|Trung thực, vừa đủ và không xúc phạm|Bịa chuyện làm hại người khác|Xin lỗi vô hạn rồi vẫn làm
Bị ép tiếp sau khi đã từ chối nên làm gì?|Nhắc ranh giới, rời tình huống và tìm hỗ trợ|Chấp nhận vì đã nói một lần|Dùng đe dọa nguy hiểm
Từ chối có đồng nghĩa thiếu tôn trọng không?|Không, có thể lịch sự và rõ ràng|Luôn có|Chỉ người lớn được từ chối
Phương án thay thế có thể dùng khi nào?|Phù hợp nhu cầu và vẫn an toàn|Bắt buộc mọi tình huống|Để che việc đồng ý nguy hiểm
Cam kết quá sức có trách nhiệm nên xử lí gì?|Thương lượng lại theo khả năng thực|Hứa thêm cho yên|Giữ bí mật khó khăn
Lựa chọn cá nhân ảnh hưởng bạn khác cần cân nhắc gì?|Tác động và quyền lợi liên quan|Chỉ sự tiện của mình|Chỉ ai biết việc
Dấu hiệu sửa sai thực chất là gì?|Có hành động khắc phục và thay đổi sau đó|Chỉ nói nhiều lời|Chỉ đổ lỗi hoàn cảnh
`,'Ghi một cam kết vừa sức và cách thực hiện trong tuần; viết ba lời từ chối cho các mức sức ép giả định, chỉ diễn tập trong môi trường an toàn.');
add(8,'Chủ đề 4: Rèn luyện bản thân',[4],
'Người tiêu dùng thông thái so nhu cầu, giá, chất lượng, thông tin và ngân sách. Dự án kinh doanh nhỏ là bài tập có dự toán, doanh thu, chi phí và trách nhiệm với người mua, không hứa lợi nhuận. Tự chủ gồm lựa chọn có cân nhắc, giữ kế hoạch và điều chỉnh trước tác động.',`
Quảng cáo chỉ còn một suất cần phản ứng thế nào?|Kiểm nhu cầu và thông tin trước quyết định|Mua ngay bằng mọi tiền|Gửi mã ngân hàng cho người bán
So hai món cùng loại cần thống nhất gì?|Quy cách, chất lượng và tổng chi phí|Chỉ giá niêm yết|Chỉ màu bao bì
Mua trực tuyến cần kiểm tra khoản nào ngoài giá hàng?|Phí giao và điều kiện đổi trả|Chỉ lượt thích|Chỉ tên ứng dụng
Dự án bán thiệp giả có doanh thu 300000, chi phí 220000, chênh lệch bao nhiêu?|80000 đồng|520000 đồng|220000 đồng
Có doanh thu có đồng nghĩa có lãi không?|Không, cần so toàn bộ chi phí|Luôn có|Chỉ khi nhiều khách
Chi phí bài tập kinh doanh cần tính gì?|Vật liệu, bao bì và khoản thực có liên quan|Chỉ thứ dễ nhớ|Không cần hàng lỗi
Giới thiệu sản phẩm cho người mua cần thế nào?|Đúng đặc điểm và giới hạn|Hứa công dụng không có|Che lỗi để bán nhanh
Bạn rủ chi hết tiền dự phòng, tự chủ thể hiện gì?|Đối chiếu kế hoạch và giữ khoản cần thiết|Chi để được khen|Cho người lạ giữ hộ
Thử bán tại trường cần điều kiện nào?|Được cho phép và tuân thủ quy định|Cứ tổ chức vì là bài học|Ép bạn mua
Kết quả kinh doanh không như dự kiến nên làm gì?|Ghi thật và phân tích nguyên nhân|Bịa doanh thu để đạt|Giấu chi phí
`,'Lập dự án kinh doanh giả bằng thiệp giấy: nhu cầu, dự toán, giá và ba kịch bản số lượng; chỉ thử thật nếu được người phụ trách cho phép, không thu dữ liệu riêng khách.');
add(8,'Chủ đề 5: Em với gia đình',[5],
'Tôn trọng người thân bằng nghe nhu cầu, nói rõ mong muốn và thuyết phục có căn cứ, không phải chiều mọi yêu cầu bất kể an toàn. Tiết kiệm nguồn lực và thực hiện việc nhà theo kế hoạch, kiểm kết quả; thương lượng phân việc phù hợp khả năng và thời gian.',`
Muốn gia đình đồng ý một hoạt động, nên chuẩn bị gì?|Mục đích, lịch, an toàn và trách nhiệm|Chỉ nài nỉ|Giấu nơi đến
Người thân lo lắng, cách trao đổi phù hợp là gì?|Hỏi điều lo cụ thể và cùng tìm giải pháp|Nói họ không hiểu gì|Bỏ đi không báo
Làm người thân hài lòng có nghĩa phải nhận yêu cầu nguy hiểm không?|Không|Luôn phải|Chỉ khi người khác nhìn
Một cách tiết kiệm nước trong việc nhà là gì?|Dùng lượng phù hợp và khóa vòi khi không cần|Để vòi chảy suốt|Bỏ vệ sinh cần thiết
Thấy rò nước nên làm gì?|Báo và cùng người có khả năng xử lí|Tự tháo mọi đường ống|Coi là việc không liên quan
Phân công việc nhà cần tránh điều gì?|Gán mọi việc theo giới tính|Cân nhắc thời gian|Thỏa thuận khả năng
Lịch việc nhà xung đột lịch học cần gì?|Trao đổi sớm để sắp lại|Tự bỏ không báo|Đổ lỗi người thân
Tiết kiệm điện không đồng nghĩa việc nào?|Tắt cả thiết bị đang cần cho an toàn|Tắt đèn phòng trống khi phù hợp|Dùng thiết bị theo hướng dẫn
Thuyết phục bằng số liệu chi tiêu cần số liệu gì?|Đúng nguồn và phù hợp phạm vi|Con số tự thêm|Chỉ mức rẻ nhất không điều kiện
Sau một tuần phân công nên cùng xem gì?|Việc thực hiện và mức phù hợp với mỗi người|Chỉ ai bị chê|Chỉ thời gian nhóm khác
`,'Cùng gia đình chọn một việc tiết kiệm và một việc nhà vừa sức, ghi kế hoạch–thực hiện–phản hồi; lập đề xuất nhỏ có lí do và phương án an toàn.');
add(8,'Chủ đề 6: Em với cộng đồng',[6],
'Hoạt động giáo dục truyền thống và phát triển cộng đồng cần nhu cầu, mục tiêu, đối tác và kế hoạch rõ. Thiện nguyện phải tự nguyện, minh bạch, bảo vệ người tham gia; phân biệt số người tham gia với tác động thật. Ghi kết quả và điều cần cải tiến sau hoạt động.',`
Lập hoạt động thiện nguyện nên xác minh đầu tiên điều gì?|Nhu cầu và đơn vị phối hợp|Số ảnh cần đăng|Ai sẽ nổi tiếng
Mục tiêu nào đo được cho dự án sách?|Bàn giao 30 cuốn phù hợp đã được xác nhận nhu cầu|Làm mọi người vui chắc chắn|Giúp tất cả người trong vùng
Sách quyên góp cần kiểm gì?|Tình trạng và sự phù hợp người nhận|Chỉ cân nặng|Chỉ màu bìa
Bảng nguồn lực nên ghi gì?|Người, vật liệu, kinh phí và trách nhiệm|Chỉ tên trưởng nhóm|Chỉ khẩu hiệu
Tổ chức hoạt động tại địa phương cần gì?|Sự phối hợp và cho phép phù hợp|Tự đến bất kể quy định|Chỉ thông báo sau
Truyền thông truyền thống cần tránh gì?|Bịa nguồn gốc hoặc biến thành quảng cáo sai|Ghi nguồn|Hỏi người am hiểu
Người không muốn quyên góp cần được gì?|Tôn trọng lựa chọn|Nêu tên để chê|Ép bằng điểm số
Kinh phí dư cần xử lí thế nào?|Theo thỏa thuận và công khai với bên liên quan|Nhóm tự chia bí mật|Không cần ghi
Minh chứng bàn giao nên có gì?|Số lượng và xác nhận phù hợp, bảo vệ riêng tư|Mọi giấy tờ cá nhân đăng mạng|Chỉ ảnh nhóm đứng ngoài
Đánh giá tác động cần phân biệt gì?|Kết quả quan sát được và điều chưa đo|Mọi mong muốn đều đã đạt|Số người tham gia là mọi tác động
`,'Lập hồ sơ dự án thiện nguyện nhỏ gồm xác minh nhu cầu, phân việc, rủi ro, dự toán và bàn giao; nếu thực hiện, ghi kết quả thật cùng phản hồi tự nguyện.');
add(8,'Chủ đề 7: Em với thiên nhiên và môi trường',[7],
'Cảnh quan cần được tìm hiểu về giá trị và cách gìn giữ. Truyền thông giảm rủi ro thiên tai địa phương dựa cảnh báo, phương án và nguồn chính thức; thông điệp chỉ rõ nguy cơ, hành động và nơi tìm hỗ trợ. Không dùng ảnh sai bối cảnh hoặc khuyến khích thử nguy hiểm.',`
Chọn cảnh quan để giới thiệu cần thu thập gì?|Đặc điểm, giá trị và quy định bảo vệ|Chỉ góc chụp nổi tiếng|Chỉ lời quảng cáo
Áp phích cảnh báo thiên tai cần gắn với gì?|Nguy cơ thực ở địa phương và nguồn cập nhật|Mọi thiên tai ở nơi khác|Chỉ hình gây sợ
Thông điệp “hãy cẩn thận” còn thiếu gì?|Hành động cụ thể và nguồn hỗ trợ|Thêm nhiều dấu than|Màu nền đỏ
Ảnh lũ nơi khác dùng như ảnh địa phương có phù hợp không?|Không, dễ gây hiểu sai|Có vì cùng nước|Chỉ cần cắt tên nơi
Thông tin điểm tập kết cần xác nhận với ai?|Nhà trường hoặc đơn vị có trách nhiệm|Chỉ bạn đoán|Người bình luận ẩn danh
Nhóm muốn quay gần dòng nước nguy hiểm nên làm gì?|Chọn tư liệu hợp lệ hoặc địa điểm an toàn|Đi để clip chân thật|Rủ đông người cho an toàn
Thông điệp dành cho học sinh nhỏ cần cách viết nào?|Ngắn, dễ hiểu và có hành động phù hợp tuổi|Nhiều thuật ngữ khó|Yêu cầu tự cứu mọi tình huống
Trước phát áp phích cần nhờ ai rà gì?|Người phụ trách kiểm nguồn và hướng dẫn an toàn|Chỉ người thích màu|Không cần ai xem
Dữ liệu cảnh báo hết hiệu lực phải làm gì?|Cập nhật hoặc gỡ thông tin không còn phù hợp|Giữ mãi vì đã in|Tự đổi ngày cho mới
Đo hiệu quả truyền thông có thể hỏi gì?|Người xem nhắc được hành động an toàn nào|Có sợ nhiều không thôi|Có thích tác giả không
`,'Thiết kế áp phích cho một nguy cơ địa phương từ nguồn chính thức, nhờ giáo viên rà rồi thử hỏi ba người tự nguyện xem họ hiểu hành động nào; không tự phát cảnh báo chưa duyệt.');
add(8,'Chủ đề 8: Khám phá thế giới nghề nghiệp',[8],
'Nghề phổ biến trong xã hội hiện đại có nhiệm vụ, công cụ và yêu cầu năng lực thay đổi theo công nghệ. Tìm hiểu cả đóng góp xã hội, điều kiện và an toàn; dùng nguồn rõ, phân biệt nghề với nơi làm việc. Không định giá con người theo tên nghề hoặc mức thu nhập.',`
Một nghề có thể làm ở nhiều loại cơ quan không?|Có|Không bao giờ|Chỉ khi đổi tên nghề
Công nghệ có thể làm thay đổi yêu cầu nghề thế nào?|Thêm kĩ năng và đổi một số nhiệm vụ|Mọi nghề không đổi|Chỉ thay trang phục
Tìm nghề hiện đại cần xem ngoài công cụ gì?|Nhiệm vụ, năng lực và điều kiện làm việc|Chỉ logo công ty|Chỉ mức lương cao nhất
Nguồn mô tả nghề đáng tin hơn thường có gì?|Nhiệm vụ và yêu cầu được kiểm chứng|Lời hứa làm ít giàu nhanh|Chỉ ảnh hào nhoáng
Kĩ năng hợp tác cần trong nhiều nghề vì sao?|Công việc thường có các vai trò liên quan|Mọi nghề làm một mình|Thay được kiến thức chuyên môn
Lao động trong môi trường số cần chú ý gì?|An toàn thông tin và quyền dữ liệu|Công khai mọi tài khoản|Bỏ mọi sao lưu
Nghề chăm sóc và nghề kĩ thuật có nên chia cứng theo giới không?|Không|Luôn cần|Chỉ theo số đông
Một bài phỏng vấn nghề nên ghi gì?|Thời điểm, nguồn và phạm vi kinh nghiệm người nói|Mọi ý thành quy luật chung|Thông tin riêng không được phép
Nghề có đóng góp xã hội có thể đánh giá qua gì?|Sản phẩm, dịch vụ và nhu cầu được đáp ứng|Chỉ thu nhập|Chỉ danh tiếng
Chưa rõ yêu cầu đào tạo nên làm gì?|Tìm nguồn giáo dục hoặc nghề nghiệp chính thức|Tự đoán đủ điều kiện|Tin lời quảng cáo duy nhất
`,'So sánh hai nghề hiện đại theo năm tiêu chí: nhiệm vụ, công cụ, năng lực, điều kiện, đào tạo; ghi nguồn và một thay đổi do công nghệ có căn cứ.');
add(8,'Chủ đề 9: Hiểu bản thân - chọn đúng nghề',[9],
'Hứng thú nghề nghiệp được khám phá qua việc muốn làm và trải nghiệm thực, có thể phát triển. Đối chiếu sở thích, khả năng với yêu cầu nghề rồi lập kế hoạch học, rèn và tìm hỗ trợ. Tự đánh giá có bằng chứng, không xem một trắc nghiệm là phán quyết lựa chọn.',`
Thích xem video thiết kế có đủ biết thích công việc thiết kế không?|Chưa, cần thử nhiệm vụ thực phù hợp|Luôn đủ|Không cần tìm nghề
Trải nghiệm nghề nên chọn theo tiêu chí nào?|Vừa sức, an toàn và gần nhiệm vụ cần hiểu|Nguy hiểm để thử can đảm|Chỉ dễ có giải
Sau thử một nhiệm vụ, nhật ký cần ghi gì?|Điều thích, khó khăn và phản hồi|Chỉ điểm số mong muốn|Chỉ tên sản phẩm
Mục tiêu học theo hướng nghề cần cụ thể ra sao?|Kĩ năng, lịch học và sản phẩm kiểm được|Chọn nghề nổi nhất|Giỏi toàn bộ ngay
Nghề cần giao tiếp, em còn ngại nói nên làm gì?|Luyện tình huống nhỏ và nhận phản hồi|Loại bỏ nghề mãi mãi|Giả mình đã thành thạo
Kế hoạch thiếu thiết bị học cần xử lí gì?|Tìm nguồn phù hợp hoặc cách luyện thay thế|Vay tiền rủi ro ngay|Bỏ mọi mục tiêu
Thông tin nghề mới trái suy nghĩ ban đầu nên làm gì?|Cập nhật hiểu biết và xem lại lựa chọn|Bỏ qua vì đã chọn|Sửa nguồn cho giống mình
Định kiến gia đình về nghề có thể trao đổi bằng gì?|Thông tin có nguồn và trải nghiệm bản thân|Cãi không căn cứ|Giấu mọi dự định
Kết quả trắc nghiệm sở thích nên dùng thế nào?|Gợi ý để khám phá thêm|Kết luận chắc nghề cả đời|Thay mọi bằng chứng
Tiêu chí tiến bộ trong kế hoạch là gì?|Sản phẩm và hành vi thực cải thiện qua thời gian|Chỉ số buổi đăng ảnh|Chỉ lời tự khen
`,'Lập kế hoạch rèn một kĩ năng liên quan nghề trong hai tuần, thực hiện một sản phẩm nhỏ và so tự đánh giá với góp ý người tin cậy.');
add(9,'Chủ đề 1: Em với nhà trường',[1],
'Sống hài hòa bằng tôn trọng khác biệt và trao đổi ranh giới, đồng thời phản đối hành vi gây hại. Phòng chống bắt nạt cần nhận diện, bảo vệ, lưu thông tin phù hợp và tìm trợ giúp. Lao động công ích xây truyền thống trường phải có mục tiêu, phân việc, an toàn và đánh giá.',`
Tôn trọng sự khác biệt có nghĩa chấp nhận hành vi bắt nạt không?|Không, vẫn bảo vệ quyền và an toàn|Luôn chấp nhận|Chỉ khi người bắt nạt lớn tuổi
Nhóm chế ảnh bạn liên tục để làm nhục, người xem nên làm gì?|Không phát tán, báo người có trách nhiệm|Chia sẻ để cảnh báo kèm tên|Bình luận cho vui
Bạn bị đe dọa muốn giữ kín, em nên làm gì?|Lắng nghe và cùng tìm hỗ trợ an toàn phù hợp|Hứa không báo dù có nguy hiểm|Ép bạn công khai trước lớp
Khi bất đồng với giáo viên, cách trao đổi nào phù hợp?|Chọn lúc thích hợp, nêu sự việc và đề nghị rõ|Đăng lời công kích|Im rồi phá hoạt động
Kế hoạch lao động công ích cần xác định gì?|Nhu cầu, việc, người phụ trách và điều kiện an toàn|Chỉ ngày chụp ảnh|Chỉ số thành viên
Dọn khu vực có vật sắc không rõ loại nên làm gì?|Dừng tại nguy cơ và báo người phụ trách|Nhặt tay trần cho nhanh|Thi ai chịu đau tốt hơn
Phân việc công ích nên cân nhắc gì?|Khả năng, sức khỏe và cơ hội tham gia|Chỉ giới tính|Giao việc nguy hiểm cho người ít nói
Vì sao cần mốc kiểm tra giữa hoạt động?|Điều chỉnh khi có khó khăn hoặc rủi ro|Để đổ lỗi nhanh|Thay mọi hướng dẫn
Báo cáo góp phần xây truyền thống nên có gì?|Việc đã làm và phản hồi có căn cứ|Thành tích không có thật|Chỉ tên người dẫn chương trình
Bảo vệ bạn khác biệt thể hiện cách nào?|Mời tham gia phù hợp và không gắn nhãn|Nói thay mọi ý của bạn|Buộc bạn giống đa số
`,'Lập kế hoạch công ích trong trường với người phụ trách, bảng nguy cơ và phân việc; thực hiện phần được giao rồi ghi kết quả, đồng thời luyện cách báo tin bắt nạt bằng tình huống giả.');
add(9,'Chủ đề 2: Khám phá bản thân',[2],
'Tự quan sát giao tiếp để nhận diện hành vi tích cực và chưa tích cực; lấy phản hồi về việc cụ thể, không gắn nhãn con người. Khả năng thích nghi thể hiện qua cách điều chỉnh khi nhiệm vụ, môi trường hoặc quan hệ thay đổi; giữ giá trị và an toàn khi linh hoạt.',`
Nhận xét giao tiếp có ích nhất là gì?|Em ngắt lời hai lần trong buổi họp này|Em luôn là người tệ|Em sinh ra không biết nghe
Tự quan sát nên ghi cả điều gì?|Hành vi hiệu quả và điều cần sửa|Chỉ lỗi của người khác|Chỉ điều được khen
Đổi nhóm làm việc, cách thích nghi phù hợp là gì?|Tìm quy ước và thống nhất vai trò mới|Ép mọi người theo nhóm cũ|Không nhận nhiệm vụ
Linh hoạt có đồng nghĩa bỏ mọi nguyên tắc an toàn không?|Không|Luôn có|Chỉ khi muốn được chấp nhận
Phản hồi nhiều người khác nhau nên xử lí thế nào?|Xem tình huống và bằng chứng mỗi phản hồi|Lấy lời khó nghe nhất làm nhãn|Bỏ hết vì mâu thuẫn
Khi cách trình bày cũ không hợp người nghe cần gì?|Điều chỉnh từ ngữ và cách minh họa|Nói lớn hơn duy nhất|Kết luận người nghe kém
Một dấu hiệu thích nghi với lịch mới là gì?|Sắp lại công việc và vẫn đáp ứng nhu cầu thiết yếu|Thức bỏ ngủ liên tục|Giấu mọi khó khăn
Thử cách giao tiếp mới nên đánh giá qua gì?|Phản hồi và hiệu quả trao đổi thực|Chỉ số câu nói|Chỉ độ nổi tiếng
Lỡ phản ứng gay gắt cần làm gì sau bình tĩnh?|Nhận việc cụ thể và tìm cách sửa|Đổ lỗi vì mình có tính vậy|Giả chưa từng nói
Khó thích nghi kéo dài nên tìm gì?|Nguồn hỗ trợ và thay đổi từng bước|Một mình chịu mãi|Mẹo hứa thay đổi tức thì
`,'Chọn một hành vi giao tiếp và một thay đổi môi trường học, ghi tình huống–cách điều chỉnh–kết quả trong tuần; xin phản hồi tự nguyện về hành vi đã chọn.');
add(9,'Chủ đề 3: Trách nhiệm với bản thân',[3],
'Trách nhiệm với nhiệm vụ gồm hiểu yêu cầu, lập kế hoạch, báo tiến độ và khắc phục khi sai. Căng thẳng có dấu hiệu ở suy nghĩ, cảm xúc và cơ thể; phân nguồn áp lực, điều chỉnh khối lượng, nghỉ và tìm hỗ trợ. Không dùng chịu đựng hay làm quá sức làm thước đo trách nhiệm.',`
Nhận nhiệm vụ chưa rõ tiêu chí cần làm gì?|Hỏi lại đầu ra và thời hạn|Làm theo đoán rồi trách|Chờ hết hạn
Có hai việc cùng hạn mà không đủ thời gian nên làm gì?|Báo sớm, ưu tiên và thương lượng phương án|Hứa hoàn thành cả hai bất kể|Giấu đến phút cuối
Báo tiến độ trung thực cần nêu gì?|Phần xong, phần vướng và hỗ trợ cần|Chỉ nói mọi việc ổn|Đổ hết cho bạn
Một biểu hiện áp lực ảnh hưởng sinh hoạt nên được gì?|Nhận diện và tìm hỗ trợ phù hợp|Giấu vì yếu đuối|Tự dùng thuốc bạn đưa
Phân biệt điều kiểm soát được giúp gì?|Tập trung hành động và tìm hỗ trợ cho phần khác|Bỏ mọi trách nhiệm|Đảm bảo hết lo ngay
Lịch làm việc có nghỉ hợp lí giúp gì?|Duy trì sức và khả năng tập trung|Chứng minh không chăm|Thay mọi chuẩn bị
Mục tiêu quá cao gây kiệt sức nên điều chỉnh thế nào?|Chia bước và đặt mốc thực tế|Tăng gấp đôi|Bỏ ngủ để đạt
Lỡ làm sai dữ liệu nhiệm vụ cần làm gì?|Báo và sửa có kiểm tra|Giữ vì đã nộp|Xóa dấu vết
Khi bạn nói không chịu nổi áp lực, nên phản hồi gì?|Lắng nghe và giúp tìm người hỗ trợ tin cậy|Chê bạn làm quá|Hứa giữ kín mọi nguy cơ
Đánh giá trách nhiệm có chỉ dựa vào kết quả đẹp không?|Không, xét quá trình và cách xử lí khó khăn|Luôn chỉ kết quả|Chỉ ai nói hay
`,'Lập kế hoạch một nhiệm vụ thật có mốc báo tiến độ; ghi nguồn áp lực và một cách điều chỉnh đã thử, chỉ chia sẻ phần tự nguyện, tìm hỗ trợ khi khó khăn kéo dài.');
add(9,'Chủ đề 4: Rèn luyện bản thân',[4],
'Tạo động lực bằng ý nghĩa cá nhân, mục tiêu nhỏ, theo dõi và phản hồi thay vì so sánh gây áp lực. Ngân sách cá nhân phân bổ nguồn tiền cho nhu cầu, mong muốn và dự phòng; kiểm số dư và điều chỉnh khi điều kiện đổi. Dùng dữ liệu giả trong bài tập để bảo vệ riêng tư.',`
Mục tiêu có ý nghĩa cá nhân giúp điều gì?|Duy trì lí do để hành động|Bảo đảm không gặp khó|Thay mọi luyện tập
Mục tiêu xa nên được chia thế nào?|Các bước nhỏ có mốc kiểm tra|Chỉ một lời hứa cuối năm|Càng mơ hồ càng tốt
Không đạt một mốc, cách tự tạo động lực phù hợp là gì?|Nhìn phần tiến bộ và sửa kế hoạch|Tự phủ nhận mọi giá trị|Phạt bằng bỏ nhu cầu thiết yếu
Ngân sách có nguồn 300000, chi thiết yếu 180000, tiết kiệm 70000, còn gì?|50000 đồng|190000 đồng|120000 đồng
Khoản dự phòng có mục đích gì?|Ứng phó nhu cầu phát sinh trong khả năng|Bắt buộc dùng hết ngay|Thay mọi khoản thiết yếu
Chi thực tế vượt kế hoạch nên làm gì?|Rà khoản chi và phân bổ lại có ưu tiên|Vay người lạ tự động|Giấu chênh lệch
Tách nhu cầu với mong muốn giúp gì?|Ưu tiên khoản cần thiết khi nguồn hạn chế|Cấm mọi giải trí|Tự làm tăng nguồn tiền
Phần thưởng cho tiến bộ nên có đặc điểm nào?|Vừa sức và không gây hại|Luôn tốn thật nhiều tiền|Làm mất ngủ để ăn mừng
Bảng ngân sách học tập nên dùng thông tin nào?|Dữ liệu giả hoặc đã bảo vệ riêng tư|Số tài khoản thật công khai|Mã ngân hàng của gia đình
Tiến bộ về tự quản nên xem qua gì?|Mức thực hiện và cách điều chỉnh qua thời gian|Chỉ quyết tâm ban đầu|Chỉ so với bạn có nhiều tiền
`,'Lập ngân sách giả bốn tuần gồm thu–chi–tiết kiệm–dự phòng, thử một khoản phát sinh; đồng thời theo dõi một mục tiêu nhỏ và ghi cách duy trì động lực.');
add(9,'Chủ đề 5: Em với gia đình',[5],
'Bầu không khí yêu thương được tạo bằng quan tâm, lắng nghe và xử lí bất đồng không công kích. Tổ chức việc nhà theo mức ưu tiên, thời gian và năng lực; phát triển kinh tế gia đình bắt đầu từ tiết kiệm, sử dụng nguồn lực và đề xuất hợp pháp phù hợp tuổi. Không hứa thu nhập hoặc tự nhận việc rủi ro.',`
Gia đình bất đồng lịch sinh hoạt, nên bắt đầu từ đâu?|Nghe nhu cầu mỗi người và tìm điểm chung|Chọn người nói to nhất|Nhắc mọi lỗi cũ
Một câu giảm công kích là gì?|Con cần yên tĩnh lúc này để hoàn thành bài|Mọi người lúc nào cũng tệ|Ai không đồng ý đều sai
Tổ chức việc nhà khoa học cần thông tin nào?|Việc, ưu tiên, thời lượng và người phù hợp|Chỉ sở thích trưởng nhóm|Chỉ giới tính
Có việc đột xuất quan trọng, kế hoạch nên ra sao?|Điều chỉnh và thông báo người liên quan|Giữ nguyên bất kể|Để người khác tự đoán
Đề xuất tiết kiệm của gia đình cần căn cứ gì?|Nhu cầu thực và số liệu phù hợp|Con số tự bịa|Chỉ giá rẻ nhất
Phát triển kinh tế gia đình có bao gồm giảm lãng phí không?|Có|Không bao giờ|Chỉ mua thêm đồ
Lời mời kiếm tiền cần nộp phí và gửi giấy tờ riêng nên làm gì?|Dừng, kiểm chứng và trao đổi người chăm sóc|Gửi ngay để giữ chỗ|Mượn giấy tờ người khác
Bán sản phẩm nhỏ trong bài tập cần chú ý gì?|Quy định, chi phí và trách nhiệm với người mua|Chỉ doanh thu|Hứa lợi nhuận chắc chắn
Khi bất đồng có nguy cơ bạo lực cần ưu tiên gì?|An toàn và hỗ trợ từ người có trách nhiệm|Cố tranh luận đến cùng|Giữ bí mật bằng mọi giá
Đánh giá kế hoạch gia đình nên làm cùng ai?|Các thành viên liên quan theo mức phù hợp|Chỉ tự chấm người khác|Công khai mọi chuyện lên mạng
`,'Xây một kế hoạch việc nhà có lịch và cách đổi khi phát sinh; đề xuất giảm lãng phí bằng dữ liệu giả hoặc được đồng ý, nêu điều kiện và giới hạn, không tự kinh doanh thay gia đình.');
add(9,'Chủ đề 6: Em với cộng đồng',[6],
'Xây cộng đồng bằng nhu cầu thực, hợp tác và truyền thông có căn cứ. Khảo sát giao tiếp học sinh trên mạng cần câu hỏi trung lập, tham gia tự nguyện và dữ liệu ẩn danh. Truyền thông vấn đề học đường không nêu tên, làm nhục hoặc khẳng định tác động chưa đo.',`
Khảo sát giao tiếp mạng nên hỏi câu nào trung lập hơn?|Bạn thường làm gì khi bất đồng trong nhóm?|Tại sao bạn luôn cư xử tệ?|Ai trong lớp tệ nhất?
Người tham gia khảo sát cần được biết gì?|Mục đích, cách dùng dữ liệu và quyền không tham gia|Mật khẩu của nhóm|Tên mọi người trả lời
Muốn khảo sát ẩn danh nên tránh thu gì?|Tên, tài khoản và định danh không cần thiết|Câu trả lời theo lựa chọn|Ý kiến góp ý không định danh
Ảnh chụp bình luận có tên người khác nên xử lí thế nào?|Không dùng hoặc ẩn danh đúng và xin phép khi cần|Đăng nguyên để làm bằng chứng trước lớp|Gắn thêm tên trường
Kết quả 20 người tự nguyện có đại diện toàn trường chắc chắn không?|Không|Luôn có|Chỉ khi biểu đồ đẹp
Thông điệp truyền thông học đường nên có gì?|Vấn đề, hành động và nguồn hỗ trợ phù hợp|Chỉ lời chê học sinh|Tên người bị hại
Chọn vấn đề cộng đồng cần ưu tiên gì?|Nhu cầu xác minh được và khả năng can thiệp|Chỉ điều gây sốc|Chỉ lượt xem
Dữ liệu khảo sát nên lưu thế nào?|Giới hạn truy cập và theo kế hoạch bảo vệ|Công khai mọi bản gốc|Gửi người lạ để giữ hộ
Đánh giá truyền thông nên tách điều gì?|Mức tiếp cận và thay đổi thực được quan sát|Mọi lượt xem là thay đổi hành vi|Chỉ đếm màu poster
Người góp ý thông điệp chưa phù hợp, nhóm nên làm gì?|Xem bằng chứng và sửa theo mục tiêu|Xóa mọi phản hồi|Đăng tên để tranh cãi
`,'Thiết kế khảo sát giả hoặc ẩn danh được giáo viên duyệt về giao tiếp mạng, lập kế hoạch bảo vệ dữ liệu; tạo thông điệp không nêu tên và thử hỏi người xem hiểu hành động nào.');
add(9,'Chủ đề 7: Em với thiên nhiên và môi trường',[7],
'Tìm hiểu Việt Nam qua cảnh quan, giá trị thiên nhiên và trách nhiệm giữ gìn, dùng tư liệu có nguồn. Phòng chống ô nhiễm cần xác định nguồn gây tác động, hành động phù hợp và theo dõi. Không tiếp xúc chất thải nguy hiểm hoặc suy mức ô nhiễm chỉ từ cảm giác.',`
Giới thiệu cảnh quan Việt Nam cần ngoài hình ảnh gì?|Vị trí, giá trị và nguồn đã xác minh|Chỉ khẩu hiệu tự hào|Tên địa danh tự đoán
Ảnh đẹp gắn sai địa danh gây điều gì?|Thông tin sai về cảnh quan|Không ảnh hưởng|Tự tăng quảng bá đúng
Quan sát nước đổi màu có đủ kết luận chất ô nhiễm cụ thể không?|Không, cần bằng chứng chuyên môn|Luôn đủ|Chỉ cần ngửi sát
Khảo sát rác ở trường nên giữ điều kiện nào?|Cùng phạm vi và cách ghi để so sánh|Mỗi lần một cách tùy ý|Chỉ chụp nơi nhiều nhất
Chất thải lạ có nhãn nguy hiểm cần làm gì?|Giữ xa và báo đơn vị có trách nhiệm|Tự mở để xem|Đổ vào cống
Biện pháp giảm ô nhiễm nên gắn với gì?|Nguồn phát sinh và điều kiện địa phương|Chỉ khẩu hiệu chung|Mọi nơi cùng một cách
Truyền thông bảo vệ thiên nhiên cần tránh gì?|Số liệu và tác động không có căn cứ|Nêu giới hạn|Ghi nguồn
Du lịch có trách nhiệm thể hiện gì?|Tuân thủ quy định và giảm tác động tới nơi đến|Mang mẫu vật về tự do|Đi vào khu cấm để chụp ảnh
Hoạt động dọn rác có thay giải quyết nguồn thải không?|Không, còn cần phòng ngừa nguồn phát sinh|Luôn thay được|Chỉ cần dọn một lần
Báo cáo dự án môi trường cần có gì?|Kết quả thực, giới hạn và đề xuất theo dõi|Khẳng định hết ô nhiễm sau một buổi|Chỉ số người tham gia
`,'Lập hồ sơ cảnh quan Việt Nam kèm nguồn và thiết kế một hành động phòng ngừa rác tại trường; đo trong phạm vi nhỏ, không tự lấy mẫu chất thải hay kết luận chất lượng môi trường.');
add(9,'Chủ đề 8: Khám phá thế giới nghề nghiệp',[8],
'Với nghề quan tâm, tìm nhiệm vụ, công cụ, điều kiện, năng lực, đào tạo và xu hướng bằng nhiều nguồn. Phỏng vấn và quan sát có đồng ý bổ sung thực tế, không khái quát từ một cá nhân. Đánh giá lợi ích và thách thức, phân biệt thông tin nghề với quảng cáo tuyển sinh.',`
Phiếu nghề quan tâm cần thông tin gì để đầy đủ hơn?|Nhiệm vụ, điều kiện, năng lực và đào tạo|Chỉ thu nhập cao nhất|Chỉ tên trường nổi tiếng
Phỏng vấn một người làm nghề có giới hạn gì?|Phản ánh một kinh nghiệm, cần đối chiếu thêm|Đúng cho mọi vị trí|Thay mọi nguồn chính thức
Câu hỏi nào làm rõ thách thức nghề?|Công việc thường gặp khó khăn và yêu cầu an toàn nào?|Nghề này có chắc giàu không?|Ai trong nghề kém nhất?
Công nghệ làm thay đổi nhiệm vụ nên tìm thông tin thế nào?|Nguồn gần thời điểm cần dùng và có căn cứ|Chỉ bài rất cũ bất kể|Chỉ quảng cáo ngắn
Điều kiện lao động có thể gồm gì?|Thời gian, môi trường và yêu cầu sức khỏe liên quan|Chỉ đồng phục|Chỉ danh tiếng
Đào tạo cần thiết nên kiểm tra ở đâu?|Nguồn giáo dục và nghề nghiệp chính thức|Lời cam kết không nguồn|Chỉ bình luận
Một nghề có cả ưu điểm và khó khăn nên báo cáo thế nào?|Nêu cân bằng với bằng chứng|Chỉ phần mình thích|Giấu khó khăn để thuyết phục
Trải nghiệm ở nơi làm việc cần gì?|Sự cho phép, giám sát và giới hạn an toàn|Tự thử thiết bị|Lấy dữ liệu công việc thật tùy ý
Quảng cáo bảo đảm việc làm mọi học viên cần làm gì?|Kiểm điều kiện và căn cứ, không tin tuyệt đối|Coi là chắc chắn|Đăng kí ngay không đọc
Sản phẩm tìm hiểu nghề nên phân biệt gì?|Dữ kiện nghề và nhận định phù hợp cá nhân|Mọi cảm nhận là yêu cầu tuyển dụng|Chỉ cảm xúc người viết
`,'Lập hồ sơ một nghề quan tâm từ ít nhất hai nguồn có vai trò rõ, ghi ngày và điểm còn thiếu; thêm phỏng vấn tự nguyện nếu được phép, không tự vào môi trường lao động nguy hiểm.');
add(9,'Chủ đề 9: Hiểu bản thân – chọn đúng nghề',[9],
'Khám phá các cơ sở giáo dục nghề nghiệp bằng ngành, điều kiện tuyển sinh, chương trình, chi phí và nguồn chính thức cập nhật. Đối chiếu với bản thân rồi lập kế hoạch học, rèn và phương án thay thế. Định hướng là quá trình có thể điều chỉnh, không hứa trúng tuyển hay chọn nghề chỉ bằng quiz.',`
Tìm cơ sở giáo dục nghề nghiệp nên kiểm tra thông tin nào?|Ngành, điều kiện, chương trình và chi phí có nguồn|Chỉ ảnh cơ sở|Chỉ lời người môi giới
Điều kiện tuyển sinh thay đổi cần làm gì?|Xem thông báo chính thức đúng năm|Dùng tin nhiều năm trước|Tự đoán đủ điều kiện
So hai cơ sở đào tạo cần thống nhất gì?|Ngành và phạm vi chương trình đang so|Chỉ tên dài ngắn|Chỉ số lượt thích
Học phí công bố cần đọc thêm gì?|Khoản khác và điều kiện áp dụng|Chỉ con số nhỏ nhất|Chỉ màu bảng
Kế hoạch theo định hướng nghề cần gồm gì?|Mục tiêu học, kĩ năng, mốc và nguồn hỗ trợ|Chỉ tên nghề|Chỉ lời hứa đạt
Năng lực hiện tại chưa đủ yêu cầu nên làm gì?|Xác định khoảng cần rèn và kế hoạch thực tế|Tự nhận đã đủ|Bỏ mọi học tập
Phương án thay thế có vai trò gì?|Giữ lựa chọn phù hợp khi điều kiện đổi|Chứng tỏ thiếu quyết tâm|Thay việc tìm hiểu
Người tư vấn hứa chắc trúng tuyển nếu chuyển tiền riêng cần làm gì?|Kiểm chứng qua cơ sở chính thức và báo người chăm sóc|Chuyển ngay|Giữ bí mật để được ưu tiên
Quyết định học nghề nên cân nhắc điều gì?|Sở thích, năng lực, điều kiện và thông tin xác minh|Chỉ định kiến giới|Chỉ chọn theo bạn
Sau trải nghiệm mới, kế hoạch nghề có được chỉnh không?|Có, dựa bằng chứng và trao đổi phù hợp|Không bao giờ|Chỉ khi bỏ mọi mục tiêu
`,'Lập bảng so hai lựa chọn đào tạo từ nguồn chính thức đúng thời điểm, ghi điều chưa rõ; tạo kế hoạch rèn một học kì với mốc kiểm tra và phương án thay thế, không đưa hồ sơ cá nhân thật.');
