import {exercise,expandUnits} from './common.js';
export const DEVELOPMENT_VERSION='primary-development-v1';
const bank={};
function facts(key,rows){bank[key]=rows.trim().split('\n').map(row=>row.split('|'));}
facts('family',`
Thấy người thân đi làm về mệt, em nên làm gì?|Hỏi thăm và giúp việc vừa sức|Đòi quà ngay|Gây ồn để trêu
Khi được người thân giúp, em nên nói gì?|Lời cảm ơn|Lời chê bai|Lời ra lệnh
Quan tâm người thân cần phù hợp với điều gì?|Khả năng và hoàn cảnh|Chỉ sở thích của mình|Việc nguy hiểm
Muốn chia sẻ niềm vui với gia đình, em có thể làm gì?|Kể chuyện và lắng nghe|Giấu mọi cảm xúc|Ngắt lời mọi người
Việc nào thể hiện yêu thương em nhỏ?|Nhường và hướng dẫn nhẹ nhàng|Trêu cho em khóc|Giành mọi đồ chơi
Khi người thân bị ốm, em nên làm gì?|Báo người chăm sóc và hỏi cách giúp|Tự cho uống thuốc lạ|Làm phiền liên tục
Cùng dọn bàn ăn thể hiện điều gì?|Chia sẻ việc gia đình|Trốn tránh trách nhiệm|Đòi phần thưởng trước
Khi bất đồng trong nhà, em nên làm gì?|Nói rõ và lắng nghe|La hét để thắng|Đập đồ dùng
Lễ phép cần đi cùng thái độ nào?|Tôn trọng và chân thành|Sợ hãi mọi lúc|Chỉ làm khi có quà
Nếu yêu cầu của ai khiến em thấy không an toàn, em nên làm gì?|Từ chối và tìm người lớn tin cậy|Luôn làm theo|Giữ bí mật dù sợ
`);
facts('self',`
Việc tự chăm sóc phù hợp giúp em thế nào?|Chủ động và gọn gàng|Không cần ai hỗ trợ bao giờ|Tránh mọi trách nhiệm
Trước buổi học, em nên làm gì?|Chuẩn bị đồ dùng theo lịch|Để bạn chuẩn bị hộ mãi|Mang đồ ngẫu nhiên
Tự giác nghĩa là làm việc thế nào?|Chủ động việc cần làm|Chỉ làm khi bị nhắc|Chỉ làm khi có thưởng
Sau khi chơi, em nên làm gì?|Cất đồ đúng chỗ|Bỏ lại cho người khác|Giấu đồ của bạn
Giữ vệ sinh cá nhân có ích gì?|Bảo vệ sức khỏe và sự thoải mái|Thay thế mọi giấc ngủ|Không cần ăn uống
Khi một việc vượt khả năng, em nên làm gì?|Xin hỗ trợ phù hợp|Làm liều|Giấu khó khăn
Điểm mạnh của mỗi người có thể thế nào?|Khác nhau|Giống hệt nhau|Không thể thay đổi
Muốn cải thiện một việc chưa tốt, em nên làm gì?|Luyện từng bước và xem lại|Bỏ ngay mọi lần thử|Đổ lỗi cho bạn
Tự nhận xét cần dựa vào điều gì?|Việc làm và kết quả thực tế|Chỉ lời khen|So sánh ngoại hình
Tự tin khác với khoe khoang ở điểm nào?|Biết khả năng và tôn trọng người khác|Luôn cho mình hơn mọi người|Không bao giờ hỏi giúp
`);
facts('truth',`
Nhặt được đồ không phải của mình, em nên làm gì?|Tìm cách trả qua người có trách nhiệm|Giữ luôn|Đem bán
Lỡ làm hỏng đồ của bạn, em nên làm gì?|Nhận lỗi và cùng tìm cách sửa|Giấu đi|Đổ lỗi cho người khác
Vì sao cần nói thật?|Giúp mọi người hiểu đúng và tin nhau|Để luôn được thưởng|Để tránh mọi việc khó
Nhận lỗi cần đi cùng việc gì?|Sửa lỗi bằng hành động phù hợp|Chỉ nói cho xong|Lặp lại để thử
Thấy bạn hiểu nhầm mình, em nên làm gì?|Giải thích bình tĩnh bằng sự việc|Nói dối để thắng|Trêu chọc lại
Khi chưa biết câu trả lời, em nên nói gì?|Em chưa biết và sẽ tìm hiểu|Bịa một điều như thật|Khẳng định dù không biết
Làm bài cần thể hiện điều gì?|Trung thực với việc mình làm|Chép rồi nhận là tự làm|Lấy bài của bạn
Xin lỗi có cần chân thành không?|Có|Không|Chỉ cần nói thật to
Khi sửa lỗi gặp khó, em có thể làm gì?|Nhờ người tin cậy hướng dẫn|Giấu lỗi mãi|Làm hại đồ khác
Bảo vệ điều đúng cần có căn cứ nào?|Sự việc và thông tin đáng tin|Tin đồn|Số người hò hét
`);
facts('school',`
Nội quy giúp lớp học thế nào?|Trật tự và an toàn hơn|Không ai được hỏi|Chỉ để trang trí
Khi muốn phát biểu, em nên làm gì?|Xin lượt theo quy định|Nói chen liên tục|Quát bạn
Thấy bạn bị bỏ lại trong hoạt động, em nên làm gì?|Mời bạn tham gia phù hợp|Chê cười|Cố tình giấu luật chơi
Kính trọng thầy cô thể hiện qua việc nào?|Lễ phép và trao đổi đúng mực|Không được hỏi lại bao giờ|Chỉ chào khi có điểm
Gặp điều chưa hiểu trong nội quy, em nên làm gì?|Hỏi người có trách nhiệm|Tự bịa quy tắc|Rủ bạn vi phạm
Khi bạn đang nói, em nên làm gì?|Lắng nghe rồi trao đổi|Ngắt mọi câu|Chỉ nói phần mình
Làm việc nhóm cần chia nhiệm vụ thế nào?|Phù hợp và rõ ràng|Dồn hết cho một bạn|Không ai biết việc mình
Trước khi mượn đồ của lớp cần làm gì?|Xin phép theo quy định|Tự lấy rồi giấu|Làm hỏng để thử
Giữ lời nói lịch sự giúp điều gì?|Tôn trọng người nghe|Buộc mọi người đồng ý|Tránh cần lắng nghe
Khi thấy hành vi gây nguy hiểm ở trường cần làm gì?|Báo thầy cô hoặc người có trách nhiệm|Hùa theo|Giấu để quay video
`);
facts('time',`
Quý trọng thời gian thể hiện qua việc gì?|Làm việc có kế hoạch|Trì hoãn mọi việc|Luôn làm nhiều việc cùng lúc
Lập kế hoạch cần xác định điều gì trước?|Việc cần làm và mục tiêu|Phần thưởng|Việc của người khác
Việc quan trọng gần đến hạn nên được làm thế nào?|Ưu tiên phù hợp|Bỏ qua|Đợi hết hạn
Thời gian nghỉ ngơi nên được sắp xếp ra sao?|Hợp lí cùng giờ học và sinh hoạt|Bỏ hết để học mãi|Chỉ nghỉ và không học
Kế hoạch chưa phù hợp cần làm gì?|Điều chỉnh theo thực tế|Giữ nguyên dù không làm được|Bỏ mọi mục tiêu
Nhiệm vụ lớn nên được chia thành gì?|Các bước nhỏ|Một lời hứa mơ hồ|Việc cho người khác hết
Khi hoàn thành một bước nên làm gì?|Kiểm tra và ghi kết quả|Giấu kết quả|Không cần xem lại
Đúng giờ thể hiện điều gì?|Tôn trọng việc chung và người khác|Muốn thắng bạn|Không bao giờ được nghỉ
Mục tiêu vừa sức có đặc điểm gì?|Rõ và có thể thực hiện từng bước|Càng mơ hồ càng tốt|Phải hơn mọi bạn
Cuối ngày xem lại kế hoạch để làm gì?|Rút kinh nghiệm|Chỉ tự trách|Tìm người để đổ lỗi
`);
facts('emotion',`
Khi tức giận, bước đầu phù hợp là gì?|Dừng lại và bình tĩnh trước khi nói|Đánh bạn ngay|Đập đồ
Buồn hoặc sợ có phải cảm xúc ai cũng có thể gặp không?|Có|Không|Chỉ người yếu mới có
Khi cần giúp đỡ, em nên tìm ai?|Người lớn tin cậy|Bất kì người lạ trên mạng|Người bắt giữ bí mật làm em sợ
Bạn có cảm xúc khác em, em nên làm gì?|Lắng nghe và tôn trọng|Chế giễu|Buộc bạn vui ngay
Nói về cảm xúc nên dùng cách nào?|Nêu điều mình cảm thấy và cần|Xúc phạm người khác|Đe dọa
Cảm xúc khó chịu kéo dài nên được làm gì?|Chia sẻ để nhận hỗ trợ|Giấu mãi|Tự đổ lỗi mọi việc
Khi chưa bình tĩnh, có thể làm gì?|Xin tạm dừng an toàn|Gây nguy hiểm|Đăng lời xúc phạm
Kiểm soát cảm xúc có nghĩa là gì?|Chọn cách thể hiện phù hợp|Không bao giờ được buồn|Giấu mọi cảm xúc
Thấy bạn lo lắng, cách hỏi nào phù hợp?|Bạn có muốn chia sẻ không?|Sao bạn kém thế?|Mình sẽ kể bí mật của bạn
Nhờ giúp đỡ khi cần thể hiện điều gì?|Biết tự bảo vệ và tìm nguồn lực|Luôn lười biếng|Không có khả năng tiến bộ
`);
facts('safety',`
Người lạ rủ em đi mà chưa được người chăm sóc đồng ý, em nên làm gì?|Từ chối và báo người tin cậy|Đi theo ngay|Giữ kín
Khi bị lạc cần ưu tiên điều gì?|Tìm sự hỗ trợ của người có trách nhiệm|Chạy theo người lạ|Đi vào nơi vắng
Thấy dây điện hở, em nên làm gì?|Tránh chạm và báo người lớn|Sờ thử|Dùng vật kim loại chọc
Bị đụng chạm khiến em không an toàn, em có quyền làm gì?|Từ chối và tìm trợ giúp|Luôn im lặng|Làm theo mọi yêu cầu
Bí mật về hành vi làm em sợ cần được xử lí thế nào?|Kể với người lớn tin cậy|Giữ kín dù bị đe dọa|Đăng thông tin riêng lên mạng
Khi có nguy cơ tai nạn, em nên làm gì?|Đến nơi an toàn và báo người lớn|Làm liều để chứng tỏ|Tụ tập quay phim
Qua đường cần theo điều gì?|Quy định và hướng dẫn an toàn|Ý thích riêng|Bạn chạy trước thì chạy theo
Ngồi trên xe máy cần dùng gì đúng quy định?|Mũ bảo hiểm|Mũ giấy|Không cần gì
Thông tin riêng tư trên mạng cần được giữ thế nào?|Không chia sẻ tùy tiện|Gửi cho mọi người lạ|Đăng để nhận quà
Nếu người đầu tiên chưa giúp được, em nên làm gì?|Tiếp tục tìm người lớn tin cậy khác|Bỏ quyền được bảo vệ|Giấu mọi chuyện
`);
facts('community',`
Quan tâm hàng xóm có thể bằng việc nào?|Hỏi thăm và giúp việc phù hợp|Làm ồn bất kể giờ|Tự ý vào nhà
Tôn trọng nơi công cộng cần làm gì?|Tuân thủ quy định chung|Chen lấn|Xả rác
Giúp người gặp khó khăn cần dựa vào gì?|Nhu cầu và khả năng thực tế|Chỉ để chụp ảnh|Ép nhận điều không cần
Trước khi chia sẻ ảnh của người khác cần làm gì?|Xin sự đồng ý phù hợp|Đăng ngay|Chỉ sửa tên
Khi nhận việc chung, em nên làm gì?|Thực hiện và báo tiến độ|Bỏ mặc không nói|Dồn việc cho bạn
Biết ơn người lao động thể hiện qua việc nào?|Tôn trọng công việc và sản phẩm|Chê nghề của người khác|Lãng phí vì không phải mình làm
Một nghề chân chính cần được đối xử ra sao?|Tôn trọng|Phân biệt theo vẻ ngoài|Coi thường nếu thu nhập thấp
Hoạt động giúp đỡ cần giữ điều gì cho người được giúp?|Sự tôn trọng và phẩm giá|Sự xấu hổ|Áp lực phải trả ơn
Cộng đồng an toàn cần sự tham gia của ai?|Mọi người theo khả năng|Chỉ một người|Không ai cần làm
Trước việc vượt khả năng, em nên làm gì?|Nhờ người có trách nhiệm phối hợp|Tự xử lí mọi nguy hiểm|Làm bí mật
`);
facts('property',`
Muốn mượn đồ của bạn cần làm gì?|Xin phép và chờ đồng ý|Tự lấy|Giấu đồ của mình để đổi
Đồ dùng chung cần được sử dụng thế nào?|Đúng cách và giữ gìn|Tùy ý vì không phải của riêng|Làm hỏng để thử
Lỡ làm hỏng của công, em nên làm gì?|Báo người có trách nhiệm và tìm cách khắc phục|Giấu đi|Đổ cho người khác
Trả đồ đã mượn cần chú ý điều gì?|Đúng hẹn và nguyên trạng phù hợp|Không cần báo|Chỉ trả khi bị đòi
Tài sản của người khác có cần tôn trọng dù nhỏ không?|Có|Không|Chỉ đồ đắt tiền mới cần
Đồ còn dùng được nên làm gì?|Giữ gìn và sử dụng hợp lí|Vứt ngay để mua mới|Cất giấu để không ai dùng
Thấy người phá đồ chung, em nên làm gì?|Nhắc phù hợp và báo người có trách nhiệm|Hùa theo|Quay để cổ vũ
Nội quy dùng thư viện giúp bảo vệ điều gì?|Sách và quyền sử dụng chung|Chỉ người quản lí|Việc tranh giành
Sử dụng tài sản đúng mục đích có ích gì?|Giữ công dụng và tránh lãng phí|Không cần bảo quản nữa|Ai cũng được lấy làm riêng
Chia sẻ đồ dùng nên dựa trên điều gì?|Sự đồng ý và điều kiện phù hợp|Ép buộc|Lấy đồ của người khác để cho
`);
facts('country',`
Tình yêu quê hương thể hiện qua việc nào?|Giữ gìn cảnh quan và giúp việc chung|Viết vẽ lên di tích|Chê nơi sống của bạn
Khi chào cờ cần giữ thái độ nào?|Nghiêm túc và tôn trọng|Đùa nghịch|Chen lấn
Quốc kì Việt Nam có đặc điểm nào?|Nền đỏ, sao vàng năm cánh|Nền xanh, sao trắng|Chỉ một màu trắng
Quốc ca Việt Nam có tên gì?|Tiến quân ca|Một bài quảng cáo|Bất kì bài hát nào
Tìm hiểu người có công cần chú ý gì?|Đóng góp và nguồn tư liệu đúng|Tin đồn|Chỉ ngoại hình
Biết ơn người có công có thể làm gì phù hợp tuổi?|Tìm hiểu, thăm hỏi theo hoạt động được tổ chức|Tự tổ chức việc nguy hiểm|Làm hỏng di tích
Tự hào quê hương cần đi cùng điều gì?|Tôn trọng quê hương của người khác|Coi thường nơi khác|Chỉ khen mình
Tham quan di sản cần theo điều gì?|Hướng dẫn bảo vệ di sản|Ý muốn chạm mọi hiện vật|Tự lấy đồ làm kỉ niệm
Tìm hiểu truyền thống để làm gì?|Hiểu và trân trọng những giá trị tốt|Chỉ so ai hơn|Không cần kiểm chứng
Giới thiệu quê hương cần nói điều gì?|Thông tin đúng và điều em trân trọng|Chuyện bịa như thật|Thông tin riêng tư của hàng xóm
`);
facts('friendship',`
Muốn làm quen bạn mới, em nên làm gì?|Chào và giới thiệu lịch sự|Chê tên bạn|Ép bạn làm theo
Bất hòa nên được giải quyết bằng cách nào?|Bình tĩnh trao đổi và tìm hỗ trợ khi cần|Đánh nhau|Đăng lời xúc phạm
Tôn trọng khác biệt có nghĩa là gì?|Không phân biệt vì đặc điểm hay hoàn cảnh|Buộc mọi người giống mình|Chỉ chơi với người giống mình
Bạn có sở thích khác em, em nên làm gì?|Tôn trọng và tìm điều có thể chia sẻ|Chế giễu|Ép bạn bỏ sở thích
Trong nhóm, ý kiến khác nên được làm gì?|Lắng nghe và xem lí do|Gạt đi vì ít người ủng hộ|Cười nhạo
Khi bạn cần không gian riêng, em nên làm gì?|Tôn trọng và hỏi cách hỗ trợ|Bắt kể mọi bí mật|Tự đăng chuyện của bạn
Tình bạn bền cần điều gì?|Tin cậy, tôn trọng và quan tâm|Ép buộc|Chỉ quà tặng
Thấy bạn bị bắt nạt, em nên làm gì?|Tìm trợ giúp an toàn, không cổ vũ|Hùa theo|Giữ im lặng để được thưởng
Góp ý cho bạn nên dựa vào điều gì?|Việc cụ thể và cách nói tôn trọng|Ngoại hình|Lời xúc phạm
Hợp tác có cần phân chia công việc rõ không?|Có|Không|Chỉ cần một bạn làm hết
`);
facts('effort',`
Ham học hỏi thể hiện bằng việc nào?|Đặt câu hỏi và tìm hiểu|Giả vờ hiểu mọi thứ|Không nghe ai
Gặp bài khó, em nên làm gì?|Thử từng bước và xin gợi ý|Chép để có điểm|Bỏ mọi lần học
Giữ lời hứa cần cân nhắc gì trước khi hứa?|Khả năng thực hiện|Cách gây ấn tượng|Phần thưởng
Nếu không thể giữ đúng hẹn, em nên làm gì?|Báo sớm, xin lỗi và cùng điều chỉnh|Im lặng|Đổ cho người khác
Hoàn thành nhiệm vụ cần chú ý điều gì?|Yêu cầu, tiến độ và kết quả|Chỉ làm cho có|Chỉ phần dễ
Vượt khó không có nghĩa là gì?|Làm liều bất chấp an toàn|Luyện tập từng bước|Tìm cách hỗ trợ
Khi nhận góp ý, em nên làm gì?|Lắng nghe và xem điều có thể sửa|Giận mọi người|Không kiểm tra lại
Điểm yếu có thể thay đổi nhờ điều gì?|Rèn luyện và hỗ trợ phù hợp|Chỉ che giấu|So sánh để tự trách
Thành công của bạn nên được đón nhận thế nào?|Chúc mừng và học điều tốt|Ghen ghét phá việc|Chê bai
Cuối nhiệm vụ cần tự hỏi điều gì?|Mình đã làm gì và cần cải thiện gì|Ai để đổ lỗi|Cách giấu phần chưa làm
`);
facts('rights',`
Trẻ em có quyền được học tập không?|Có|Không|Chỉ một số trẻ
Quyền được bảo vệ có phụ thuộc kết quả học không?|Không|Có|Chỉ dành cho bạn học giỏi
Khi thực hiện quyền cần tôn trọng điều gì?|Quyền của người khác|Chỉ mong muốn của mình|Việc ép người khác
Bổn phận phù hợp tuổi có thể là gì?|Học tập và giúp việc vừa sức|Làm việc nguy hiểm|Gánh mọi việc của người lớn
Ý kiến của trẻ em nên được làm gì?|Lắng nghe phù hợp|Luôn gạt bỏ|Chỉ nghe khi có quà
Quyền riêng tư cần được ai tôn trọng?|Mọi người|Chỉ bạn thân|Không ai
Thấy quyền của mình bị xâm phạm, em nên làm gì?|Tìm người lớn tin cậy hoặc nơi có trách nhiệm|Giữ kín vì xấu hổ|Tự gây nguy hiểm
Giúp việc nhà có được thay mọi giờ học không?|Không|Có|Luôn phải bỏ học
Tôn trọng quyền của bạn thể hiện qua việc nào?|Xin phép trước khi chia sẻ thông tin của bạn|Đọc trộm nhật ký|Đăng ảnh tùy ý
Trách nhiệm cần được thực hiện thế nào?|Phù hợp tuổi và điều kiện|Bằng mọi giá|Chỉ khi có người thưởng
`);
facts('money',`
Sử dụng tiền hợp lí bắt đầu bằng việc gì?|Xác định nhu cầu và khả năng|Mua mọi thứ thích|Thi xem ai tiêu nhiều
Nhu cầu cần thiết nên được ưu tiên thế nào?|Trước mong muốn chưa cần|Sau mọi đồ chơi|Không cần xét
Muốn mua món đồ vượt số tiền có, em nên làm gì?|Trao đổi và lập kế hoạch phù hợp|Tự vay người lạ|Lấy tiền không xin phép
Ghi chép khoản chi giúp làm gì?|Theo dõi và điều chỉnh|Không cần tính nữa|Giấu việc mua
Giá trị đồng tiền gắn với điều gì?|Công sức lao động và trao đổi|Chỉ màu sắc|Ai cầm nhiều thì luôn đúng
Tiết kiệm có nghĩa là gì?|Sử dụng hợp lí, tránh lãng phí|Không được dùng cho nhu cầu cần|Chỉ cất giấu của người khác
Quảng cáo có quyết định thay nhu cầu của em không?|Không|Có|Luôn biết rõ nhất
Mượn tiền hoặc mua hàng trên mạng cần ai hỗ trợ phù hợp?|Người chăm sóc có trách nhiệm|Người lạ hứa tặng quà|Bất kì tài khoản nào
Thấy khoản chi chưa phù hợp, em nên làm gì?|Xem lại và rút kinh nghiệm|Giấu bằng cách nói dối|Đổ lỗi cho bạn
Chia sẻ giúp đỡ bằng tiền cần dựa vào gì?|Sự đồng ý và điều kiện thực tế|Ép buộc|Thi ai cho nhiều hơn
`);
facts('environment',`
Giữ môi trường sống sạch có ích cho ai?|Con người và sinh vật|Chỉ một gia đình|Không ai
Sau khi dùng nước nên làm gì?|Khóa vòi phù hợp|Để chảy mãi|Xả thêm cho vui
Đồ còn dùng tốt có thể làm gì?|Sử dụng tiếp hoặc chia sẻ phù hợp|Vứt ngay|Đốt tùy ý
Phân loại rác cần theo điều gì?|Hướng dẫn nơi thu gom|Chọn ngẫu nhiên|Trộn mọi thứ
Chăm cây cần chú ý điều gì?|Nhu cầu cây và điều kiện thực tế|Tưới càng nhiều càng tốt|Bẻ cành để thử
Khi thấy ô nhiễm vượt khả năng xử lí, em nên làm gì?|Báo người có trách nhiệm|Tự chạm chất lạ|Giấu để không ai biết
Vận động mọi người bảo vệ môi trường nên làm thế nào?|Nêu lí do và việc phù hợp|Ép buộc hoặc xúc phạm|Chỉ nói mà phá hoại
Bảo vệ cảnh quan cần tránh việc nào?|Viết vẽ, làm hỏng nơi tham quan|Đi theo hướng dẫn|Bỏ rác đúng chỗ
Một kế hoạch xanh nên có gì?|Việc làm, người tham gia và cách xem kết quả|Chỉ khẩu hiệu|Không cần thực hiện
Thay đổi nhỏ đều đặn có thể đem lại gì?|Tác động tốt tích lũy|Không bao giờ có ích|Thay thế mọi trách nhiệm chung
`);
const ethicsPlans={
1:[['Yêu thương gia đình','family'],['Quan tâm người thân','family'],['Tự chăm sóc bản thân','self'],['Sinh hoạt nền nếp','time'],['Nội quy trường lớp','school'],['Tự giác việc của mình','self'],['Thật thà và nhận lỗi','truth'],['Phòng tránh tai nạn','safety']],
2:[['Quê hương em','country'],['Kính trọng thầy cô, yêu quý bạn','school'],['Quý trọng thời gian','time'],['Nhận lỗi và sửa lỗi','truth'],['Giữ gìn đồ dùng','property'],['Thể hiện cảm xúc','emotion'],['Tìm kiếm sự hỗ trợ','safety'],['Quy định nơi công cộng','community']],
3:[['Em yêu Tổ quốc Việt Nam','country'],['Quan tâm hàng xóm','community'],['Ham học hỏi','effort'],['Giữ lời hứa','effort'],['Hoàn thành nhiệm vụ','self'],['Khám phá bản thân','self'],['Xử lí bất hòa','friendship'],['An toàn giao thông','safety']],
4:[['Biết ơn người lao động','community'],['Cảm thông và giúp đỡ','community'],['Yêu lao động','effort'],['Tôn trọng tài sản người khác','property'],['Bảo vệ của công','property'],['Duy trì tình bạn','friendship'],['Quý trọng đồng tiền','money'],['Quyền và bổn phận trẻ em','rights']],
5:[['Biết ơn người có công','country'],['Tôn trọng sự khác biệt','friendship'],['Vượt qua khó khăn','effort'],['Bảo vệ cái đúng, cái tốt','truth'],['Bảo vệ môi trường sống','environment'],['Kế hoạch cá nhân','time'],['Phòng tránh xâm hại','safety'],['Sử dụng tiền hợp lí','money']]
};
const unit=(title,key,activity,extra={})=>({title,chapter:title,key,example:'Tìm hiểu, lựa chọn và thực hành.',activity,rubric:['Hiểu mục tiêu và nêu được ví dụ','Thực hiện nhiệm vụ phù hợp khả năng','Tự nhìn lại và xin nhận xét'],...extra});
export const developmentalCourses={};
for(let g=1;g<=5;g++)developmentalCourses[`${g}:ethics`]=expandUnits(g,'ethics',ethicsPlans[g].map(([title,key])=>unit(title,key,`Chọn một tình huống về ${title.toLowerCase()}. ${g<=2?'Kể hoặc đóng vai cùng người thân cách ứng xử phù hợp.':'Nêu hai cách xử lí, lí do lựa chọn và một việc em sẽ thực hiện.'} Ghi điều đã thử và điều cần sửa.`,{strand:'ethics',reference:'Đạo đức Kết nối tri thức — mạch chủ đề tương ứng'})),4);
facts('sing',`
Khi hát nên giữ tư thế thế nào?|Thoải mái, lưng tự nhiên|Gập người ép ngực|Căng cứng mọi lúc
Lấy hơi khi hát nên như thế nào?|Nhẹ nhàng, phù hợp câu hát|Gắng nín thật lâu|Hét để lấy hơi
Hát rõ lời giúp người nghe hiểu gì?|Nội dung bài hát|Chỉ cỡ chữ|Chỉ số trang
Đơn ca là hình thức có mấy người hát chính?|Một người|Hai nhóm bắt buộc|Cả lớp bắt buộc
Song ca thường có mấy người cùng thể hiện?|Hai người|Một người|Không người nào
Đồng ca cần chú ý điều gì?|Nghe nhau và hòa giọng|Ai cũng hát thật to|Mỗi người một tốc độ
Tập một câu hát chưa đúng nên làm gì?|Nghe mẫu và luyện từng đoạn|Cố hét cao hơn|Bỏ qua mọi góp ý
Sắc thái bài hát gắn với điều gì?|Tình cảm và cách thể hiện|Chỉ màu áo|Độ đắt của nhạc cụ
Trước khi trình bày bài hát nên biết gì?|Tên bài và tác giả khi có thông tin|Chỉ tên người quay phim|Mật khẩu của bạn
Sau khi bạn biểu diễn nên làm gì?|Lắng nghe và nhận xét tôn trọng|Chê ngoại hình|Gây ồn để trêu
`);
facts('instruments',`
Trống thường tạo âm bằng thao tác gì?|Gõ vào mặt trống|Nhìn vào trống|Chỉ đổi màu
Thanh phách thuộc nhóm nhạc cụ nào?|Nhạc cụ gõ|Nhạc cụ dây kéo|Nhạc cụ phím điện bắt buộc
Song loan thường được dùng để làm gì?|Gõ đệm tiết tấu|Viết chữ|Đo chiều dài
Sáo tạo âm chủ yếu nhờ gì?|Luồng hơi phù hợp|Dây kéo|Búa gõ vào màn hình
Đàn dây có bộ phận quan trọng nào tạo âm?|Dây rung|Bìa sách|Màu áo người chơi
Khi dùng nhạc cụ chung cần làm gì?|Giữ gìn và dùng đúng hướng dẫn|Thử thật mạnh tùy ý|Giấu để dùng riêng
Âm sắc giúp phân biệt điều gì?|Đặc trưng âm thanh của nguồn phát|Chỉ độ cao|Chỉ số lần nghe
Gõ đệm cần giữ điều gì?|Nhịp đều và âm lượng phù hợp|Luôn nhanh hơn bạn|Luôn mạnh nhất
Khi phối hợp nhóm nhạc cần làm gì?|Nghe nhau và theo hiệu lệnh|Ai làm theo ý riêng|Không cần chuẩn bị
Nhạc cụ tự làm nên bảo đảm điều gì?|An toàn và tạo âm phù hợp|Có cạnh sắc|Dùng điện lưới tùy ý
`);
facts('culture',`
Dân ca gắn với điều gì?|Đời sống và truyền thống cộng đồng|Chỉ quảng cáo|Một trò chơi điện tử
Khi nghe nhạc của vùng khác cần thái độ nào?|Tôn trọng và tìm hiểu|Chế giễu|Bắt mọi nơi giống nhau
Nhạc có lời khác nhạc không lời ở điểm nào?|Có phần lời được hát|Luôn to hơn|Luôn nhanh hơn
Kể lại câu chuyện âm nhạc nên chú ý gì?|Nhân vật, sự việc và ý nghĩa|Chỉ số trang|Chỉ màu giấy
Người sáng tạo bài hát thường được gọi là gì?|Tác giả hoặc nhạc sĩ|Người bán vé duy nhất|Người nghe bất kì
Tìm hiểu bài hát cần dùng nguồn nào?|Thông tin đáng tin cậy về bài và tác giả|Tin đồn|Tên tự bịa
Khi trình diễn Quốc ca cần thái độ nào?|Trang nghiêm và tôn trọng|Đùa nghịch|Cố tình hát sai để trêu
Âm nhạc có thể giúp thể hiện điều gì?|Cảm xúc và ý tưởng|Thay mọi lời nói trong mọi việc|Chỉ một cảm xúc duy nhất
Chia sẻ bản ghi của người khác cần chú ý gì?|Quyền sử dụng và nguồn|Chỉ lượt xem|Không cần xin phép
Nhận xét tiết mục nên dựa vào gì?|Điều nghe thấy và cách thể hiện|Ngoại hình người hát|Sự thân quen
`);
for(let g=1;g<=5;g++){
 const plan=[
  unit('Giọng hát và câu hát','sing',`Chọn bài hát phù hợp trong chủ đề SGK. ${g<=2?'Hát từng câu ngắn với giọng tự nhiên.':'Tập cao độ, trường độ và sắc thái; giới thiệu tên bài, tác giả.'} Không chép toàn bộ lời vào phần ghi chép.`,{mode:'sing'}),
  unit('Lắng nghe âm thanh','listen','Nghe các mẫu âm, chỉ ra cao–thấp, dài–ngắn; kể cảm xúc khi nghe một bản nhạc phù hợp.',{mode:'listen'}),
  unit('Nhịp đều và gõ đệm','rhythm','Vỗ tay nhẹ theo mẫu, giữ nhịp đều; đổi lượt với bạn hoặc người thân.',{mode:'rhythm'}),
  unit(g>=3?'Khuông nhạc và tên nốt':'Làm quen tên nốt','notation','Đọc các tên nốt trong bài học; đối chiếu mẫu SGK và luyện cùng người hướng dẫn.',{mode:'notation'}),
  unit('Nhạc cụ và âm sắc','instruments','Quan sát nhạc cụ có sẵn hoặc trong SGK, kể cách tạo âm và thử theo hướng dẫn.',{mode:'instruments'}),
  unit('Giai điệu ngắn','melody','Nghe rồi đọc hoặc ngân lại mẫu tự biên soạn. Tự nhận xét chỗ nhớ được và chỗ cần nghe lại.',{mode:'melody'}),
  unit(g===5?'Phách, ô nhịp và chấm dôi':g===4?'Kí hiệu và đọc nhạc':'Hát, nghe và câu chuyện âm nhạc','culture','Chọn một nội dung trong chủ đề SGK, kể điều em hiểu và minh họa bằng âm thanh hoặc động tác.',{mode:g===5?'meter':g===4?'notation':'culture'}),
  unit('Cùng biểu diễn và nhìn lại','sing','Tập một tiết mục ngắn phù hợp chủ đề SGK với người thân; ghi tên tiết mục, phần em đảm nhận và nhận xét nhận được.',{mode:'performance'})
 ];
 developmentalCourses[`${g}:music`]=expandUnits(g,'music',plan.map(u=>({...u,strand:'music',reference:'Âm nhạc Kết nối tri thức — hát, nghe, đọc nhạc, nhạc cụ và thường thức',rubric:['Giữ tư thế, giọng và âm lượng phù hợp','Nghe và thể hiện nhịp, cao độ theo hướng dẫn','Nêu cảm xúc và nhận xét tôn trọng']})),4);
}
facts('art-observe',`
Khi quan sát một vật để vẽ, nên chú ý gì trước?|Hình dáng và đặc điểm nổi bật|Chỉ giá tiền|Chỉ tên người bán
Chấm có thể được sắp xếp thành gì?|Hình và nhịp điệu|Chỉ một kiểu giống hệt|Không tạo được gì
Nét cong khác nét thẳng ở đặc điểm nào?|Hướng uốn cong|Luôn cùng một độ dài|Luôn cùng một màu
Hình trong tranh có thể được tạo bằng gì?|Nét, mảng và màu|Chỉ chữ số|Chỉ âm thanh
Quan sát màu trong tự nhiên giúp làm gì?|Tìm ý tưởng thể hiện|Buộc mọi tranh giống nhau|Không cần tưởng tượng
Đường bao giúp nhận ra điều gì?|Hình dạng của đối tượng|Mật khẩu|Âm lượng
Chi tiết tiêu biểu là chi tiết thế nào?|Giúp nhận ra nét riêng|Không liên quan|Chỉ càng nhiều càng tốt
Có thể tạo hình từ nhiều vật liệu không?|Có|Không|Chỉ một loại giấy
Khi bạn thể hiện khác mình cần làm gì?|Tôn trọng cách nhìn của bạn|Chê bai|Bắt chép giống mình
Trước khi sáng tạo nên nghĩ về điều gì?|Ý tưởng và cách thể hiện|Chỉ phần thưởng|Cách giấu bài bạn
`);
facts('art-colour',`
Trong pha màu vẽ truyền thống, nhóm màu cơ bản quen thuộc là gì?|Đỏ, vàng, xanh lam|Đen, trắng, xám|Cam, lục, tím
Pha màu vàng với đỏ thường tạo màu gì?|Cam|Xanh lam|Trắng
Pha màu vàng với xanh lam thường tạo màu gì?|Xanh lục|Đỏ|Đen
Pha màu đỏ với xanh lam thường tạo màu gì?|Tím|Vàng|Trắng
Nhóm đỏ, cam, vàng thường gợi cảm giác gì?|Ấm nóng|Lạnh buốt trong mọi trường hợp|Không có sắc độ
Nhóm xanh lam, xanh lục thường được xếp vào nhóm gì?|Màu lạnh|Chỉ màu nóng|Không phải màu
Đậm và nhạt giúp tranh thể hiện điều gì?|Sự khác nhau về sắc độ|Chỉ số trang|Chỉ tên tác giả
Có thể chọn màu để thể hiện cảm xúc không?|Có|Không|Chỉ được dùng màu giống bạn
Khi dùng màu cần giữ điều gì?|Dụng cụ sạch và cách dùng phù hợp|Trộn tất cả tùy ý vào đồ của bạn|Lãng phí càng nhiều càng tốt
Lựa chọn màu nên gắn với điều gì?|Ý tưởng của sản phẩm|Giá hộp màu duy nhất|Mệnh lệnh phải giống mọi người
`);
facts('art-compose',`
Bố cục giúp sắp xếp điều gì?|Các hình, mảng trong sản phẩm|Chỉ tên người vẽ|Chỉ số bút
Hình chính thường cần được thể hiện thế nào?|Dễ nhận ra theo ý đồ|Luôn bị che hết|Không liên quan chủ đề
Hình phụ có vai trò gì?|Hỗ trợ nội dung và bố cục|Luôn chiếm hết chỗ|Thay mọi hình chính
Lặp lại hình, nét hoặc màu có thể tạo gì?|Nhịp điệu|Chỉ sự trống rỗng|Âm lượng
Tương phản giúp làm rõ điều gì?|Sự khác biệt và điểm nhấn|Mọi thứ giống hệt|Chỉ tên sách
Cân bằng trong bố cục nên được cảm nhận thế nào?|Các phần có sự hài hòa phù hợp|Luôn phải đối xứng tuyệt đối|Không cần xem tổng thể
Tỉ lệ thể hiện mối quan hệ nào?|Kích thước giữa các phần|Chỉ số màu có sẵn|Chỉ thời gian
Muốn tạo cảm giác gần xa có thể thử gì?|Thay đổi vị trí, kích thước và độ che khuất|Chỉ viết tên xa gần|Không được quan sát
Nhận xét bố cục cần chú ý điều gì?|Mục đích và cách sắp xếp|Chỉ ngoại hình tác giả|Chỉ giá giấy
Phác thảo trước giúp làm gì?|Thử và điều chỉnh ý tưởng|Thay mọi bước hoàn thiện|Không cần xem lại
`);
facts('art-material',`
Xé và dán giấy tạo sản phẩm bằng cách nào?|Ghép các mảng giấy|Chỉ gõ âm thanh|Chỉ đọc tên màu
Nặn thường tạo hình có đặc điểm nào?|Có khối|Chỉ có chữ viết|Không chiếm không gian
Vật liệu tái sử dụng nên được chọn thế nào?|Sạch và an toàn|Có cạnh sắc tùy ý|Không cần kiểm tra
Dùng kéo cần chú ý gì?|Dụng cụ phù hợp và hướng dẫn an toàn|Hướng mũi kéo vào bạn|Chạy khi cầm kéo
Chất cảm gợi đặc điểm gì của bề mặt?|Nhẵn, sần và cảm giác bề mặt|Chỉ tên tác giả|Chỉ số trang
In đơn giản có thể tạo dấu bằng gì?|Vật liệu có bề mặt phù hợp|Vật sắc nguy hiểm|Màn hình đang có điện
Sản phẩm ứng dụng cần cân nhắc gì?|Công dụng và hình thức|Chỉ trang trí dù không dùng được|Chỉ kích thước thật to
Khi gắn các phần của mô hình cần kiểm tra gì?|Độ chắc và hình dạng|Chỉ chữ ký|Chỉ màu bàn
Sau thực hành cần làm gì?|Thu dọn vật liệu và dụng cụ|Để rác lại|Giấu đồ dùng chung
Trình bày sản phẩm nên giới thiệu gì?|Ý tưởng, vật liệu và cách làm|Thông tin riêng của bạn|Chỉ phần thưởng
`);
facts('art-appreciate',`
Khi xem sản phẩm mĩ thuật nên làm gì trước?|Quan sát và tìm điều nổi bật|Chê ngay|So giá vật liệu
Nhận xét có ích cần dựa vào gì?|Chi tiết cụ thể|Lời xúc phạm|Sự thân quen
Các bạn có thể có cảm nhận khác nhau không?|Có|Không|Chỉ một bạn được nói
Tranh có thể kể câu chuyện qua gì?|Hình ảnh, màu và cách sắp xếp|Chỉ tên giấy|Chỉ số khung
Khi học từ tác phẩm của người khác cần làm gì?|Nêu nguồn và tạo cách thể hiện riêng|Chép rồi nhận là của mình|Che tên tác giả
Sản phẩm về quê hương nên gợi điều gì?|Nét đẹp hoặc điều em quan tâm|Thông tin bịa như thật|Chỉ lời so hơn
Hợp tác làm sản phẩm cần thống nhất gì?|Ý tưởng và phần việc|Ai làm hết|Cách loại bạn khỏi nhóm
Trưng bày sản phẩm cần chú ý điều gì?|An toàn và giúp người xem quan sát|Che mọi sản phẩm của bạn|Chỉ sản phẩm mình được đặt
Sửa sản phẩm sau góp ý có nghĩa là gì?|Phát triển ý tưởng|Mất quyền sáng tạo|Phải giống mọi bạn
Cảm nghĩ của em nên được giải thích bằng gì?|Điều em quan sát và liên tưởng|Chỉ khẳng định|Tin đồn về tác giả
`);
const artThemes={1:['Chấm và nét quanh em','Hình và màu quen thuộc','Gia đình, bạn bè trong tranh','Cây, con vật và cảnh vật','Xé, dán, nặn đơn giản','Trang trí đồ dùng','Cùng trưng bày và kể chuyện','Ôn tập và sáng tạo'],2:['Nét, hình và nhịp lặp','Màu trong cuộc sống','Em và mái trường','Thiên nhiên quanh em','Khối và vật liệu','Đồ dùng được trang trí','Câu chuyện qua tranh','Trưng bày cuối năm'],3:['Yếu tố tạo hình','Màu cơ bản và màu thứ cấp','Nhịp điệu và điểm nhấn','Con người và thiên nhiên','Chất cảm và tạo khối','Sản phẩm ứng dụng','Di sản và tác phẩm','Sáng tạo cùng nhóm'],4:['Quan sát và phát triển ý tưởng','Màu nóng, màu lạnh, sắc độ','Cân bằng và tương phản','Chuyển động trong tranh','Khối và không gian','Trang trí, thiết kế sản phẩm','Mĩ thuật và quê hương','Trưng bày, chia sẻ, cải tiến'],5:['Chủ đề và thông điệp','Màu sắc có chủ đích','Tỉ lệ, nhịp điệu và nhấn mạnh','Gần xa và không gian','Kết hợp chất liệu','Sản phẩm mĩ thuật ứng dụng','Tìm hiểu tác phẩm và di sản','Dự án và hồ sơ sáng tạo']};
for(let g=1;g<=5;g++)developmentalCourses[`${g}:art`]=expandUnits(g,'art',artThemes[g].map((title,i)=>unit(title,['art-observe','art-colour','art-compose','art-observe','art-material','art-material','art-appreciate','art-appreciate'][i],`Quan sát một đối tượng phù hợp chủ đề “${title}”. ${g<=2?'Vẽ, xé dán hoặc nặn một sản phẩm đơn giản.':'Phác thảo, chọn chất liệu và tạo một sản phẩm có ý tưởng rõ.'} Giới thiệu điều em muốn thể hiện và xin nhận xét. Có thể thử nét vẽ ngay tại đây hoặc làm trên giấy.`,{strand:'art',mode:i===1?'colour':i===2?'composition':'art',reference:'Mĩ thuật Kết nối tri thức — quan sát, sáng tạo, ứng dụng và thảo luận',rubric:['Có ý tưởng phù hợp chủ đề','Sử dụng nét, hình, màu hoặc khối có chủ đích','Giới thiệu sản phẩm và lắng nghe góp ý']})),4);
facts('pe-safety',`
Trước khi tập cần xem sân tập thế nào?|Bằng phẳng, đủ chỗ và an toàn|Có vật sắc cũng được|Càng trơn càng tốt
Trang phục tập cần như thế nào?|Gọn và phù hợp hoạt động|Vướng víu|Cản vận động
Khi thấy đau, chóng mặt hoặc khó chịu cần làm gì?|Dừng và báo người hướng dẫn|Cố tập để thắng|Giấu mọi dấu hiệu
Khởi động có vai trò gì?|Chuẩn bị cơ thể cho vận động|Thay mọi giờ tập|Thi sức chịu đau
Sau vận động nên làm gì?|Hồi phục và nghỉ theo hướng dẫn|Đột ngột chạy tiếp bất kể mệt|Bỏ mọi nhu cầu nghỉ
Dùng dụng cụ cần theo điều gì?|Hướng dẫn và điều kiện an toàn|Ý thích bất kể nguy cơ|Cách làm nguy hiểm trên mạng
Nước uống và ăn uống cần được sắp xếp ra sao?|Phù hợp với hoạt động và người học|Nhịn hoàn toàn để chứng tỏ|Ăn quá nhiều ngay khi tập
Khi thời tiết bất lợi cần làm gì?|Điều chỉnh hoặc dừng theo hướng dẫn|Luôn tập ngoài trời|Đến nơi nguy hiểm
Khi bạn gặp sự cố cần làm gì?|Báo người có trách nhiệm và giữ an toàn|Tụ tập trêu|Quay phim để chê
Tập luyện cần phù hợp với điều gì?|Lứa tuổi, khả năng và hướng dẫn|Sự thách đố|Thành tích bằng mọi giá
`);
facts('pe-formation',`
Tập đội hình cần chú ý điều gì?|Hiệu lệnh và vị trí|Chỉ chạy thật nhanh|Đứng bất kì chỗ nào
Khi xếp hàng nên giữ điều gì?|Khoảng cách phù hợp|Chen lấn|Kéo bạn
Điểm số giúp người hướng dẫn biết gì?|Thứ tự và số người theo yêu cầu|Ai giỏi nhất|Ai phải bị chê
Đổi hướng cần làm thế nào?|Theo hướng và nhịp được hướng dẫn|Va vào bạn|Nhắm mắt làm liều
Di chuyển tập thể cần phối hợp với ai?|Những người cùng nhóm|Không cần ai|Chỉ người xem
Khi chưa hiểu hiệu lệnh nên làm gì?|Hỏi lại khi phù hợp|Tự đổi luật|Đẩy bạn để hỏi
Giữ hàng lối thể hiện điều gì?|Kỉ luật và phối hợp|Ai cũng phải giống ngoại hình|Không được thắc mắc
Giãn hàng giúp điều gì?|Có khoảng trống vận động|Tranh chỗ của bạn|Giấu một thành viên
Đội hình thay đổi cần kiểm tra điều gì?|Vị trí và sự an toàn của mọi người|Chỉ người đứng đầu|Chỉ màu áo
Khi kết thúc hoạt động nhóm cần làm gì?|Thu dọn và kiểm tra dụng cụ theo hướng dẫn|Để dụng cụ giữa lối đi|Bỏ đi ngay
`);
facts('pe-move',`
Tập tư thế cơ bản cần dựa vào gì?|Mẫu và hướng dẫn phù hợp|Thách đố nguy hiểm|Tự ép vượt khả năng
Đi, chạy và nhảy cần chú ý điều gì?|Đường đi, khoảng cách và điểm dừng|Chỉ thắng bạn|Nhắm mắt khi di chuyển
Giữ thăng bằng cần có gì?|Mặt tập an toàn và kiểm soát tư thế|Đứng nơi cao nguy hiểm|Bạn xô đẩy
Khi phối hợp tay chân, nên luyện thế nào?|Chậm rõ trước rồi theo nhịp phù hợp|Thật nhanh dù chưa hiểu|Bỏ mọi hướng dẫn
Ném và bắt bóng cần lưu ý gì?|Hướng, khoảng cách và sự sẵn sàng của bạn|Ném vào mặt bất ngờ|Ném vật cứng tùy ý
Đạo cụ tập cần có đặc điểm gì?|Phù hợp người học và không gây nguy hiểm|Càng nặng càng tốt|Có cạnh sắc
Trò chơi vận động cần có điều gì trước khi chơi?|Luật và phạm vi rõ ràng|Không cần thống nhất|Chỉ một bạn biết luật
Khi đổi vai trong trò chơi cần làm gì?|Tuân theo luật và tôn trọng nhau|Giành mọi lượt|Bỏ bạn khỏi nhóm
Muốn cải thiện động tác nên làm gì?|Quan sát, nhận góp ý và sửa từng phần|Chỉ tự chê|Lặp lỗi thật nhanh
Kết quả luyện tập nên so với điều gì?|Mục tiêu phù hợp và sự tiến bộ bản thân|Chỉ ngoại hình bạn|Một thử thách nguy hiểm
`);
facts('pe-sport',`
Thể thao tự chọn cần căn cứ vào gì?|Điều kiện, sở thích và hướng dẫn của trường|Chỉ trào lưu nguy hiểm|Thiếu dụng cụ cũng làm liều
Trước khi chơi một môn cần biết gì?|Luật cơ bản và cách dùng dụng cụ|Chỉ tên người thắng|Chỉ điểm số
Chơi đẹp thể hiện qua việc nào?|Tôn trọng luật và đối thủ|Gian lận|Cố làm bạn đau
Khi thua nên ứng xử thế nào?|Bình tĩnh, chúc mừng và rút kinh nghiệm|Đổ lỗi và xúc phạm|Phá dụng cụ
Khi thắng nên ứng xử thế nào?|Vui phù hợp và tôn trọng bạn|Chế giễu|Bắt bạn chịu phạt nguy hiểm
Phối hợp đội cần biết điều gì?|Vai trò và hiệu lệnh chung|Chỉ việc của mình|Không cần trao đổi
Dụng cụ không phù hợp nên được xử lí thế nào?|Dừng dùng và báo người hướng dẫn|Cứ dùng đến hỏng|Giấu lỗi
Quan sát bạn tập để góp ý cần dựa vào gì?|Tiêu chí và cách nói tôn trọng|Ngoại hình|Sở thích riêng
Tổ chức trò chơi cần tính tới ai?|Tất cả người tham gia và sự an toàn|Chỉ người nhanh nhất|Chỉ người dẫn đầu
Thói quen vận động nên được xây dựng thế nào?|Đều đặn, vừa sức và có nghỉ|Bất chấp mọi dấu hiệu mệt|Chỉ khi bị ép
`);
const peThemes={
1:['Sân tập và dụng cụ','Đội hình, hàng lối','Tư thế tay và chân','Bài tập thể dục cơ bản','Đi, chạy và giữ thăng bằng','Trò chơi phối hợp','Làm quen thể thao tự chọn','Vận động vui và nhìn lại'],
2:['Vệ sinh và an toàn cá nhân','Tập hợp, chuyển hướng','Tư thế và phối hợp cơ thể','Bài tập thể dục theo nhịp','Di chuyển và giữ thăng bằng','Tung, bắt và phối hợp','Thể thao tự chọn theo trường','Thói quen tập luyện'],
3:['Môi trường tập luyện','Đội hình và đi đều','Bài tập thể dục','Đi, chạy, nhảy phù hợp','Phối hợp tay chân và dụng cụ','Trò chơi vận động nhóm','Thể thao tự chọn','Tự nhận xét tiến bộ'],
4:['Khởi động, tập và hồi phục','Đội hình đội ngũ','Thể dục kết hợp đạo cụ','Di chuyển và phối hợp','Ném, bắt và kiểm soát','Hợp tác, xử lí tình huống','Thể thao tự chọn','Lập lịch vận động phù hợp'],
5:['Dinh dưỡng, nghỉ và an toàn','Phối hợp đội hình','Thể dục với đạo cụ','Kĩ năng vận động kết hợp','Phối hợp và xử lí tình huống','Tổ chức trò chơi nhóm','Thể thao tự chọn','Nhật ký tiến bộ vận động']};
for(let g=1;g<=5;g++)developmentalCourses[`${g}:pe`]=expandUnits(g,'pe',peThemes[g].map((title,i)=>unit(title,['pe-safety','pe-formation','pe-move','pe-move','pe-move','pe-sport','pe-sport','pe-safety'][i],`Cùng giáo viên hoặc người hướng dẫn chọn hoạt động phù hợp chủ đề “${title}”. Quan sát mẫu, chuẩn bị chỗ tập, khởi động và thử ở mức vừa sức. ${g<=2?'Kể điều em đã làm được.':'Ghi mục tiêu, điều quan sát và cách điều chỉnh.'} Dừng khi khó chịu và báo người hướng dẫn.`,{strand:'pe',reference:'Giáo dục thể chất Kết nối tri thức — kiến thức chung, vận động cơ bản và thể thao tự chọn',rubric:['Chuẩn bị và thực hiện đúng hướng dẫn an toàn','Phối hợp động tác theo khả năng','Hợp tác và tự nhận xét tiến bộ']})),4);
facts('experience-project',`
Bắt đầu một dự án nhỏ nên xác định điều gì?|Mục tiêu và nhu cầu thực tế|Chỉ phần thưởng|Cách gây ấn tượng
Kế hoạch cần ghi những phần nào?|Việc làm, thời gian và người thực hiện|Chỉ tên nhóm|Không cần nhiệm vụ
Chia nhiệm vụ nên dựa vào gì?|Khả năng và điều kiện của các bạn|Chỉ một bạn làm hết|Ép làm việc nguy hiểm
Ghi nhật ký giúp điều gì?|Theo dõi việc làm và điều học được|Thay mọi việc thực hiện|Chỉ trang trí
Kết quả khác dự kiến cần làm gì?|Ghi trung thực và tìm nguyên nhân|Bịa kết quả đẹp|Giấu mọi khó khăn
Khi cần thay đổi kế hoạch nên làm gì?|Trao đổi và điều chỉnh hợp lí|Im lặng bỏ việc|Đổi việc của bạn tùy ý
Sản phẩm dự án nên đáp ứng gì?|Mục tiêu và tiêu chí ban đầu|Chỉ thật to|Chỉ thật đắt
Nhận xét đóng góp cần dựa vào gì?|Việc thực hiện và minh chứng phù hợp|Sự thân quen|Ngoại hình
Chia sẻ kết quả cần tôn trọng điều gì?|Sự thật, nguồn và quyền riêng tư|Chỉ lượt xem|Đăng mọi thông tin của bạn
Sau hoạt động nên suy nghĩ điều gì?|Điều đã học và cách cải thiện|Ai để đổ lỗi|Chỉ ai được khen
`);
facts('experience-career',`
Tìm hiểu nghề nên bắt đầu từ điều gì?|Công việc và đóng góp thực tế|Chỉ danh tiếng|Chỉ trang phục đẹp
Muốn phỏng vấn người làm nghề, em cần làm gì?|Xin phép và chuẩn bị câu hỏi|Ghi âm bí mật|Hỏi thông tin riêng tùy tiện
Công cụ nghề nghiệp cần được sử dụng thế nào?|Theo hướng dẫn và điều kiện an toàn|Thử tùy ý|Chơi khi không ai biết
Một nghề cần những phẩm chất gì tùy công việc?|Trách nhiệm và kĩ năng phù hợp|Chỉ nổi tiếng|Không cần học hỏi
Sở thích nghề nghiệp có thể thay đổi khi tìm hiểu thêm không?|Có|Không|Không được hỏi lại
Tôn trọng nghề nghiệp thể hiện qua việc nào?|Trân trọng người lao động chân chính|Chê nghề theo thu nhập|Coi thường việc của người khác
Khi tham quan nơi làm việc cần theo điều gì?|Hướng dẫn và nội quy an toàn|Ý thích khám phá mọi máy|Tự tách đoàn
Tìm hiểu nghề truyền thống giúp hiểu điều gì?|Lao động và văn hóa địa phương|Chỉ cách so hơn|Chỉ giá sản phẩm
Ước mơ nghề nghiệp nên đi cùng điều gì?|Học hỏi và rèn luyện phù hợp|Không cần cố gắng|Bỏ mọi môn không thích
Ghi nguồn thông tin nghề giúp làm gì?|Kiểm chứng và tìm hiểu tiếp|Không cần hỏi ai|Chỉ làm đẹp bài
`);
const experienceThemes={
1:[['Em và bạn mới','self'],['Tự chăm sóc và an toàn','safety'],['Gia đình yêu thương','family'],['Lớp học thân thiện','school'],['Việc làm vì hàng xóm','community'],['Góc học tập gọn gàng','self'],['Thiên nhiên quê em','environment'],['Môi trường sạch đẹp','environment'],['Hồ sơ trải nghiệm đầu tiên','experience-project']],
2:[['Hình ảnh thân thiện của em','self'],['Sắp xếp và tự bảo vệ','safety'],['Quan tâm gia đình','family'],['Tình bạn và ứng xử','friendship'],['Cùng tham gia việc chung','community'],['Cảnh quan địa phương','environment'],['Giữ vệ sinh môi trường','environment'],['Công việc của người thân','experience-career'],['Nhìn lại một năm','experience-project']],
3:[['Nét riêng và sở thích','self'],['Thời gian biểu và nhu cầu mua sắm','time'],['Gia đình gắn bó','family'],['Tình bạn, thầy cô và nhiệm vụ','school'],['Quan tâm cộng đồng','community'],['Bảo tồn cảnh quan','environment'],['Giảm ô nhiễm quanh em','environment'],['Phẩm chất trong nghề em thích','experience-career'],['Hồ sơ tiến bộ','experience-project']],
4:[['Tự hào về bản thân','self'],['Sinh hoạt khoa học và an toàn','time'],['Gia đình và tiết kiệm','money'],['Duy trì quan hệ ở trường','friendship'],['Văn hóa nơi công cộng','community'],['Cảnh quan quê hương','environment'],['Dự án môi trường nhỏ','experience-project'],['Nghề truyền thống địa phương','experience-career'],['Hồ sơ trải nghiệm','experience-project']],
5:[['Sự thay đổi và cảm xúc','emotion'],['Tự chủ, an toàn và kế hoạch','safety'],['Trách nhiệm và chi tiêu gia đình','money'],['Giữ tình bạn, tình thầy trò','friendship'],['Hoạt động xã hội và truyền thống','community'],['Bảo tồn cảnh quan, môi trường','environment'],['Dự án và gian hàng do trường tổ chức','experience-project'],['Nghề mơ ước và an toàn nghề','experience-career'],['Chuẩn bị môi trường học tập mới','experience-project']]};
for(let g=1;g<=5;g++)developmentalCourses[`${g}:experience`]=expandUnits(g,'experience',experienceThemes[g].map(([title,key])=>unit(title,key,`${g<=2?'Cùng người thân chọn một việc nhỏ':'Lập kế hoạch một hoạt động'} về “${title}”. Ghi mục tiêu, các bước và người hỗ trợ. Thực hiện trong điều kiện phù hợp, ghi điều quan sát, chia sẻ cảm xúc và xin nhận xét. Không ghi thông tin riêng tư của người khác.`,{strand:'experience',reference:'Hoạt động trải nghiệm Kết nối tri thức — bản thân, gia đình/nhà trường/cộng đồng, tự nhiên và hướng nghiệp',practiceTemplate:'Mục tiêu của em:\n\nCác bước và người hỗ trợ:\n\nViệc đã thực hiện:\n\nĐiều em học được và cần điều chỉnh:\n\nNhận xét em nhận được:\n',rubric:['Lập kế hoạch vừa sức và rõ việc','Tham gia có trách nhiệm và tôn trọng','Ghi nhận kết quả trung thực, nêu điều học được']})),4);
const noteNames=['Đô','Rê','Mi','Fa','Sol','La','Si'];
const scale=[60,62,64,65,67,69,71];
function musicTask(lesson,i){
 const seed=lesson.unit*13+lesson.step*7+i,mode=lesson.mode,g=lesson.grade;
 if(mode==='listen'){
  const type=i%4,up=seed%2===0;
  const tones=type===0?[{midi:60,duration:.5},{midi:up?67:55,duration:.5}]:type===1?[{midi:60,duration:.35},{midi:60,duration:up?.8:.2}]:type===2?[{midi:60,duration:.45,volume:.05},{midi:60,duration:.45,volume:up?.1:.025}]:[...Array.from({length:3},()=>({midi:60,duration:.45})),{midi:60,duration:.35,gap:.8},...Array.from({length:4},()=>({midi:60,duration:up?.2:.7}))];
  const choices=type===0?['Cao hơn','Thấp hơn']:type===1?['Dài hơn','Ngắn hơn']:type===2?['To hơn','Nhỏ hơn']:['Nhanh hơn','Chậm hơn'];
  return exercise(type===3?'Nghe hai nhóm âm, cách nhau một khoảng nghỉ. Nhóm sau so với nhóm đầu thế nào?':'Bấm nghe hai âm. Âm thứ hai so với âm thứ nhất như thế nào?',choices[up?0:1],'Nghe ở âm lượng vừa phải, có thể nghe lại. So sánh đúng yếu tố được hỏi.',choices,{seed,skill:'music-listening',tones,passage:type===3?'Mẫu gồm nhóm đầu ở tốc độ chuẩn, một khoảng nghỉ, rồi nhóm sau. So sánh tốc độ hai nhóm, có thể nghe lại.':'Cao độ là cao/thấp; trường độ là dài/ngắn; cường độ là to/nhỏ. Mỗi câu chỉ thay đổi một yếu tố.'});
 }
 if(mode==='rhythm'||mode==='meter'){
  const dotted=mode==='meter'&&g===5&&i%3===0,beats=dotted?(i%2?1.5:3):[1,2,.5,0][i%4],name=dotted?(beats===3?'nốt trắng chấm dôi':'nốt đen chấm dôi'):['nốt đen','nốt trắng','nốt móc đơn','dấu lặng đen'][i%4];
  if(mode==='meter'&&i%3===1){const three=i%2===0;return exercise(`Nhịp ${three?'3/4':'2/4'} có bao nhiêu phách trong một ô nhịp?`,three?3:2,'Với hai loại nhịp này, nốt đen là một phách.',[2,3,4],{seed,skill:'music-meter',visual:{type:'rhythm',beats:three?[1,1,1]:[1,1]}});}
  return exercise(`Theo quy ước nốt đen bằng 1 phách, ${name} ${beats===0?'có ngân âm không':'kéo dài bao nhiêu phách'}?`,beats===0?'Không ngân âm':String(beats).replace('.',','),beats===0?'Dấu lặng thể hiện khoảng im lặng theo thời gian quy định.':'Nốt trắng bằng 2 phách, móc đơn bằng nửa phách. Chỉ xét giá trị nốt được hỏi.',beats===0?['Ngân âm liên tục','Hát thật to']:['0,5','1','2','3','1,5'],{seed,skill:'music-rhythm',visual:{type:'rhythm',beats:[beats||1],rest:beats===0},tones:beats===0?[]:[{midi:60,duration:beats*.4}],passage:'Trong các câu này: nốt đen = 1 phách; nốt trắng = 2; móc đơn = 0,5. Dấu lặng đen nghỉ trong 1 phách.'+(g===5?' Chấm dôi tăng thêm nửa giá trị nốt gốc: đen chấm dôi = 1,5; trắng chấm dôi = 3.':'')});
 }
 if(mode==='notation'||mode==='melody'){
  const index=seed%(g===1?3:g===2?5:7),midi=scale[index],notes=mode==='melody'?[scale[Math.max(0,index-1)],midi]:[midi];
  return exercise(mode==='melody'?'Nghe và xem mẫu. Nốt cuối có tên gì?':'Nốt được đánh dấu trong mẫu có tên gì?',noteNames[index],'Đối chiếu tên nốt và vị trí. Nghe mẫu rồi đọc lại cùng người hướng dẫn.',noteNames.filter((_,n)=>n!==index).slice(0,2),{seed,skill:'music-notes',tones:notes.map(midi=>({midi,duration:.5})),visual:{type:'music-staff',notes,index:notes.length-1,showLabels:g<=2},passage:'Dãy tên nốt: Đô, Rê, Mi, Fa, Sol, La, Si. Trong mẫu khóa Sol này, Mi nằm trên dòng thứ nhất tính từ dưới; các tên nốt lần lượt đi lên theo dòng và khe. Nốt Đô thấp có dòng kẻ phụ.'});
 }
 return null;
}
facts('art-early',`
Một chấm màu có thể được lặp thành gì?|Một dãy hoặc hình|Một âm thanh thật|Một mật khẩu
Nét thẳng và nét cong có thể cùng xuất hiện trong tranh không?|Có|Không|Chỉ tranh của người lớn
Hình tròn có góc nhọn không?|Không|Có bốn góc|Có ba góc
Muốn kể về gia đình bằng tranh, em có thể vẽ gì?|Người và việc gia đình em muốn kể|Chỉ chép tên bạn|Chỉ tô kín không cần nghĩ
Cây trong tranh có thể có những phần nào?|Thân, cành và lá|Bánh xe bắt buộc|Mái nhà bắt buộc
Dùng nét to và nhỏ giúp tranh có gì?|Những nét khác nhau|Chỉ một cỡ nét|Không nhìn thấy nét
Màu đậm và nhạt có giống hệt nhau không?|Không|Có|Chỉ khi đọc tên
Trước khi dùng màu hoặc giấy của bạn cần làm gì?|Xin phép|Tự lấy|Giấu đồ của bạn
Khi cất bút sau khi vẽ cần làm gì?|Đậy hoặc bảo quản đúng cách|Vứt giữa lối đi|Chọc vào bạn
Kể về tranh của mình có thể bắt đầu bằng gì?|Em đã vẽ gì và vì sao|Chê tranh của bạn|Chỉ đọc giá hộp màu
`);
facts('traffic',`
Trước khi qua đường cần làm gì?|Quan sát và đi theo hướng dẫn an toàn|Nhắm mắt chạy|Chạy theo bạn bất ngờ
Ở nơi có vỉa hè, người đi bộ nên đi đâu?|Trên vỉa hè phù hợp|Giữa dòng xe|Chỗ xe đang lùi
Đèn đỏ báo người tham gia giao thông điều gì?|Dừng theo tín hiệu|Cứ đi cho nhanh|Đi ngược chiều
Qua đường ở nơi có đèn cần theo điều gì?|Tín hiệu dành cho người đi bộ|Chỉ tiếng bạn gọi|Thấy người khác chạy thì chạy
Ngồi xe máy cần đội mũ thế nào?|Mũ phù hợp và cài quai đúng cách|Chỉ đặt lên đầu không cài|Cầm trên tay là đủ
Đi xe đạp cùng bạn cần tránh việc nào?|Dàn hàng và đùa nghịch|Quan sát đường|Theo hướng dẫn an toàn
Trước khi dùng xe đạp nên kiểm tra gì cùng người lớn?|Phanh, lốp và sự phù hợp của xe|Chỉ màu sơn|Chỉ tiếng chuông vui
Khi đến chỗ khuất tầm nhìn, em nên làm gì?|Cẩn thận quan sát và theo người hướng dẫn|Lao nhanh ra|Đuổi bắt bạn
Ngồi trên xe đang đi cần tránh việc gì?|Đùa nghịch, thò người gây nguy hiểm|Ngồi đúng chỗ|Theo người chăm sóc
Đồ chơi rơi ra đường có xe, em nên làm gì?|Dừng ở chỗ an toàn và nhờ người lớn|Chạy ngay theo đồ|Nhờ bạn lao ra trước
`);
facts('promise',`
Trước khi hứa, em cần nghĩ điều gì?|Mình có thể thực hiện hay không|Nói sao cho được khen|Chỉ cần nói thật to
Hứa trả sách đúng ngày, em nên làm gì?|Ghi nhớ và chuẩn bị trả đúng hẹn|Giấu sách|Đợi bạn nhắc nhiều lần
Nếu việc đã hứa gặp trở ngại, em nên làm gì?|Báo sớm và trao đổi cách giải quyết|Im lặng|Bịa lí do để trốn
Giữ lời hứa giúp xây dựng điều gì?|Sự tin cậy|Quyền sai khiến bạn|Mọi phần thưởng
Bạn nhắc việc đã hứa, cách đáp phù hợp là gì?|Lắng nghe và kiểm tra việc mình làm|Giận vì bị nhắc|Đổ lỗi cho bạn
Nếu hứa một việc không an toàn, em nên làm gì?|Từ chối làm và tìm người lớn hỗ trợ|Làm liều vì đã hứa|Giữ kín dù sợ
Xin lỗi vì thất hứa cần đi cùng điều gì?|Việc sửa lỗi phù hợp|Chỉ đòi được tha ngay|Hứa thêm cho xong
Một lời hẹn rõ cần có điều gì?|Việc làm và thời gian phù hợp|Chỉ nói lúc nào cũng được|Không cần nhớ
Nhận quá nhiều lời hứa có thể khiến em thế nào?|Khó thực hiện đầy đủ|Luôn giỏi hơn|Không cần nghỉ
Khi đã giữ lời hứa, em nên tự nhìn lại điều gì?|Cách chuẩn bị và điều cần duy trì|Ai phải tặng quà|Ai phải làm thay
`);
facts('labour',`
Người lao động tạo ra điều gì cho cuộc sống?|Sản phẩm và dịch vụ có ích|Chỉ phần thưởng cho em|Không có đóng góp
Biết ơn người dọn vệ sinh thể hiện bằng việc nào?|Giữ sạch và bỏ rác đúng chỗ|Xả rác để có việc dọn|Chê công việc
Trân trọng đồ dùng là tôn trọng điều gì?|Công sức tạo ra đồ dùng|Chỉ bao bì|Chỉ người bán đắt
Với người có nghề khác gia đình mình, cần thái độ nào?|Tôn trọng công việc chân chính|Coi thường|Chỉ quý nghề nổi tiếng
Lao động vừa sức của học sinh có thể là gì?|Sắp đồ học và giúp việc phù hợp|Dùng máy nguy hiểm tùy ý|Bỏ học để làm việc
Trước khi nhận việc cần biết điều gì?|Yêu cầu, khả năng và cách làm an toàn|Chỉ tên người khen|Cách tránh mọi trách nhiệm
Hợp tác lao động cần làm gì?|Chia việc và hỗ trợ nhau|Dồn hết cho bạn|Giành phần dễ rồi bỏ đi
Sau một việc đã làm cần làm gì?|Kiểm tra kết quả và thu dọn|Giấu phần chưa xong|Để dụng cụ nguy hiểm lại
Cảm ơn người lao động nên thế nào?|Chân thành và tôn trọng|Mang ý chê bai|Chỉ để quay phim
Yêu lao động có nghĩa là gì?|Sẵn sàng làm việc phù hợp, có trách nhiệm|Làm quá sức bằng mọi giá|Chê người cần hỗ trợ
`);
for(const lesson of developmentalCourses['3:ethics']){if(lesson.unit===4)lesson.key='promise';if(lesson.unit===8)lesson.key='traffic';}
for(const lesson of developmentalCourses['4:ethics'])if(lesson.unit===1||lesson.unit===3)lesson.key='labour';
export function buildDevelopmental(lesson){
 return Array.from({length:10},(_,i)=>{
  if(lesson.subject==='music'){const task=musicTask(lesson,i);if(task)return {...task,boardPrompt:lesson.title};}
  if(lesson.subject==='art'&&lesson.grade<=2&&lesson.mode==='colour'&&i<6){const colors=[['Đỏ','#d84d43'],['Vàng','#edc949'],['Xanh lam','#457fc2'],['Cam','#e88f3d'],['Xanh lục','#438870'],['Tím','#8b62b0']],chosen=colors[(i+lesson.step)%colors.length];return exercise('Mảng màu trong hình có tên gì?',chosen[0],'Quan sát mảng màu; có thể nhờ người hướng dẫn nếu việc nhận biết màu gây khó khăn.',colors.filter(c=>c!==chosen).slice(0,2).map(c=>c[0]),{seed:i,skill:'art-colour',visual:{type:'colour-swatch',color:chosen[1]}});}
  const rows=lesson.subject==='art'&&lesson.grade<=2&&['art-colour','art-compose'].includes(lesson.key)?bank['art-early']:bank[lesson.key]||bank[lesson.mode==='performance'?'sing':lesson.mode],index=(i+lesson.step*3)%rows.length,[prompt,answer,...wrong]=rows[index];
  return exercise(prompt,answer,'Đọc ghi chú, xem hoàn cảnh và giải thích lựa chọn của em.',wrong,{seed:i+lesson.step,skill:`${lesson.subject}-knowledge`,boardPrompt:lesson.title,passage:rows.map(([q,a])=>`${q} ${a}.`).join('\n')});
 });
}

// Four deliberate retrieval rounds, each paired with a different practical task.
const phases={
 ethics:['Quan sát một tình huống và gọi tên việc nên làm.','Đóng vai hai cách xử lí với người thân; nói lí do chọn cách phù hợp.','Thử một việc vừa sức trong sinh hoạt thật, với sự đồng ý của người chăm sóc.','Kể việc đã làm, điều chưa tốt và cách sửa; xin nhận xét cụ thể.'],
 music:['Nghe hoặc quan sát mẫu, gọi tên điều em nhận ra.','Luyện từng đoạn ngắn: nghe trước, làm lại sau, giữ âm lượng vừa phải.','Kết hợp giọng hoặc đọc tên nốt với gõ nhịp nhẹ; nghe nhau khi cùng tập.','Trình bày một đoạn đã luyện; nêu chỗ tiến bộ và xin góp ý.'],
 art:['Quan sát đối tượng; thử vài nét hoặc hình để tìm ý tưởng.','Tạo phác thảo hoặc sản phẩm ban đầu, chọn hình và màu phù hợp.','Xem lại tổng thể, điều chỉnh một chi tiết và giải thích lựa chọn.','Giới thiệu sản phẩm, cảm xúc và điều đã sửa; ghi nhận góp ý.'],
 pe:['Quan sát mẫu của người hướng dẫn; kiểm tra không gian và dụng cụ trước khi tập.','Khởi động và thử từng động tác ở mức vừa sức dưới hướng dẫn trực tiếp.','Phối hợp một chuỗi ngắn hoặc tham gia trò chơi theo luật đã thống nhất.','Hồi phục theo hướng dẫn; tự so với lần trước, ghi nhận xét của người quan sát.'],
 experience:['Quan sát và chọn một mục tiêu nhỏ, phù hợp hoàn cảnh.','Lập danh sách việc, thời gian và người có thể hỗ trợ; xin đồng ý khi cần.','Thực hiện kế hoạch, ghi lại điều thực sự xảy ra và điều chỉnh cùng người hỗ trợ.','Chia sẻ kết quả, điều học được và một bước có thể làm tốt hơn lần sau.']
};
for(const lessons of Object.values(developmentalCourses))for(const lesson of lessons){lesson.activity=`${lesson.activity}\n\nBước ${lesson.step+1} — ${lesson.focus}: ${phases[lesson.subject][lesson.step]}`;}
