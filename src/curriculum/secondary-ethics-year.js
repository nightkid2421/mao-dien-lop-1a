// Original scenarios mapped to KNTT numbered GDCD lessons. No invented legal ages or fines.
const sources={6:'https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-giao-duc-cong-dan-6.4496172384',7:'https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/9.-GDCD-7-c8a031e8-611b-4e7b-88dd-3c024fb93d0c.pdf',8:'https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/8.-Tai-lieu-BDGV-mon-Giao-duc-cong-dan-8-f1128706-7a33-473b-a26d-242e1a8a45a6.pdf',9:'https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/37/UserFiles/11.KHBD-Giao-duc-cong-dan-9-Ruot-4.5.2024-46476b55-376f-4f29-bcc2-2d6321c44cfd.pdf'};
export const secondaryEthicsBanks={6:{ethics:[]},7:{ethics:[]},8:{ethics:[]},9:{ethics:[]}};
function add(g,title,summary,activity,text){const n=secondaryEthicsBanks[g].ethics.length+1,rows=text.trim().split('\n').map(x=>x.split('|'));if(rows.length!==10||rows.some(r=>r.length!==4))throw Error(`${g}/${n}`);secondaryEthicsBanks[g].ethics.push({id:`ethics-${g}-${n}`,title:`Bài ${n}. ${title}`,chapter:title,summary,activity,sourceUrl:sources[g],sourceUnits:[String(n)],rows,rubric:['Nhận diện đúng vấn đề và giá trị liên quan','Chọn hành động có lí do, tôn trọng quyền và an toàn','Liên hệ việc vừa sức, đánh giá kết quả trung thực']});}
add(6,'Tự hào về truyền thống gia đình, dòng họ','Truyền thống là giá trị tốt đẹp được tiếp nối qua các thế hệ. Tự hào cần thể hiện bằng học hỏi, gìn giữ và phát huy việc phù hợp; không khoe hơn người hoặc giữ tập tục gây hại chỉ vì đã có từ lâu.','Hỏi người thân về một truyền thống tốt đẹp, ghi nguồn câu chuyện và chọn một việc vừa sức để tiếp nối.',`
Gia đình nhiều thế hệ coi trọng việc học thể hiện truyền thống nào?|Hiếu học|Lãng phí|Đố kị
Biết nghề thủ công của gia đình, em nên làm gì?|Tìm hiểu và học thao tác vừa sức|Chê nghề vì không nổi tiếng|Tự nhận biết mọi kĩ thuật
Tự hào truyền thống có đồng nghĩa coi thường gia đình khác không?|Không|Có|Chỉ khi gia đình mình lâu đời
Một tập tục gây hại có nên giữ chỉ vì cũ không?|Không, cần chọn lọc giá trị tốt đẹp|Có mọi trường hợp|Chỉ cần nhiều người làm
Ông bà kể chuyện lao động chăm chỉ, em có thể phát huy bằng gì?|Chăm học và làm việc phù hợp|Chỉ khoe câu chuyện|Đòi người khác làm thay
Chia sẻ lịch sử gia đình nên dựa vào gì?|Thông tin đã hỏi và kiểm tra phù hợp|Chi tiết tự bịa|Tin đồn bất kì
Truyền thống tốt có ý nghĩa gì?|Tạo động lực và gắn kết|Bảo đảm thành công không cần cố gắng|Làm mọi người giống hệt
Bạn không biết nhiều về dòng họ, nên ứng xử thế nào?|Tôn trọng và cùng tìm hiểu nếu bạn muốn|Chế giễu|Cho rằng bạn không có giá trị
Giữ nghề gia đình có bắt buộc phải bỏ sở thích phù hợp của mình không?|Không, có nhiều cách tiếp nối giá trị|Có luôn|Chỉ được làm đúng một nghề
Việc nào thể hiện tự hào thiết thực?|Học cách làm món truyền thống an toàn|Chỉ đăng lời khoe sai|So bì tài sản
`);
add(6,'Yêu thương con người','Yêu thương là quan tâm, cảm thông và giúp đỡ phù hợp, tôn trọng người nhận. Hành động cần vừa sức và an toàn; không làm nhục, áp đặt hoặc dung túng việc sai dưới danh nghĩa giúp bạn.','Chọn một tình huống cần giúp đỡ, lập cách hỏi nhu cầu và hỗ trợ an toàn; tự nhận xét tác động với người nhận.',`
Bạn nghỉ ốm, cách giúp phù hợp là gì?|Hỏi thăm và chia sẻ bài học nếu bạn cần|Cười vì bạn chậm bài|Đăng bệnh của bạn công khai
Gặp người cần giúp, nên bắt đầu thế nào?|Hỏi nhu cầu và khả năng hỗ trợ|Tự áp đặt mọi việc|Quay phim trước
Cho bạn chép bài kiểm tra có phải giúp đúng không?|Không, nên hỗ trợ bạn học|Có vì bạn thân|Có nếu không ai thấy
Giúp đỡ cần tôn trọng điều gì?|Phẩm giá và sự riêng tư|Chỉ số lượt thích|Chỉ lời khen
Bạn có hoàn cảnh khác mình, nên làm gì?|Tôn trọng và tránh định kiến|Xa lánh|Gán tính cách từ quần áo
Việc vượt khả năng hoặc nguy hiểm nên xử lí gì?|Tìm người có trách nhiệm hỗ trợ|Tự lao vào bất chấp|Bỏ mặc và chế giễu
Chia sẻ đồ dùng khi có thể thể hiện gì?|Quan tâm thiết thực|Mua chuộc bắt buộc|Yếu đuối
Người nhận từ chối giúp, nên làm gì?|Tôn trọng và hỏi cách hỗ trợ khác nếu phù hợp|Ép nhận|Công khai trách móc
Yêu thương có chỉ dành người quen không?|Không|Có|Chỉ người cùng sở thích
Sau giúp đỡ nên mong điều gì trước hết?|Việc có ích và phù hợp người nhận|Người đó phải trả ơn|Mọi người phải biết tên mình
`);
add(6,'Siêng năng, kiên trì','Siêng năng là chăm chỉ thực hiện nhiệm vụ; kiên trì là tiếp tục nỗ lực trước khó khăn có điều chỉnh. Cần mục tiêu và phương pháp phù hợp, biết nghỉ và tìm hỗ trợ; không đồng nhất kiên trì với cố chấp giữ cách sai.','Chọn một kĩ năng học tập, lập lịch luyện ngắn và ghi điều đã sửa sau mỗi lần thử.',`
Mỗi ngày tự luyện đọc theo kế hoạch thể hiện gì?|Siêng năng|Lười biếng|Đối phó
Làm bài khó chưa được, cách nào phù hợp?|Xem lỗi, đổi cách và hỏi hỗ trợ|Bỏ mọi bài luôn|Chép đáp án nhận của mình
Kiên trì khác cố chấp ở đâu?|Biết điều chỉnh phương pháp|Không bao giờ nghe góp ý|Giữ cách sai mãi
Vì sao chia nhiệm vụ lớn thành bước nhỏ?|Dễ theo dõi và duy trì nỗ lực|Để không cần làm|Để tăng khó vô ích
Chỉ chăm khi có người kiểm tra có hạn chế gì?|Thiếu tự giác và bền bỉ|Luôn là kiên trì tốt|Không ảnh hưởng
Nghỉ phù hợp trong học tập có trái siêng năng không?|Không|Có luôn|Chỉ người yếu mới nghỉ
Bạn tiến bộ chậm, nên tự đánh giá gì?|Mức cố gắng và cách học theo thời gian|Chỉ so điểm với người giỏi nhất|Kết luận không thể học
Nhiệm vụ chưa hoàn thành đúng kế hoạch cần làm gì?|Xem nguyên nhân và điều chỉnh|Giấu đi|Đổ lỗi mọi người
Kiên trì luyện viết nhưng đau tay cần làm gì?|Nghỉ và chỉnh cách luyện phù hợp|Cố bất chấp đau|Bỏ mọi học tập vĩnh viễn
Kết quả của siêng năng thường đến từ gì?|Nỗ lực đều và phương pháp phù hợp|Chỉ may mắn|Chỉ lời hứa
`);
add(6,'Tôn trọng sự thật','Tôn trọng sự thật là nhìn nhận và trình bày đúng điều có căn cứ, phân biệt biết với chưa biết. Nhận lỗi, kiểm tra thông tin và sửa sai giúp xây niềm tin; không lan truyền tin đồn hoặc bóp méo để có lợi.','Phân tích một tin chưa kiểm chứng, chỉ ra điều biết-chưa biết và cách kiểm tra trước chia sẻ.',`
Lỡ làm vỡ đồ lớp, cách phù hợp là gì?|Nói thật và cùng khắc phục|Đổ cho bạn|Giấu mảnh vỡ
Nghe tin bạn gian lận nhưng chưa có căn cứ, nên làm gì?|Không lan truyền và tìm cách kiểm tra phù hợp|Đăng tên bạn ngay|Khẳng định chắc chắn
Không nhớ sự việc rõ, nên nói thế nào?|Nêu mình chưa chắc|Bịa chi tiết cho đủ|Nói theo số đông
Bạn thân làm sai, tôn trọng sự thật đòi hỏi gì?|Góp ý trung thực và công bằng|Che giấu mọi việc|Đổi bằng chứng
Sửa câu trả lời sai sau khi biết đúng thể hiện gì?|Trung thực với sự thật|Mất mọi uy tín|Yếu đuối
Ảnh bị cắt ngữ cảnh có đủ kết luận mọi chuyện không?|Không|Có luôn|Chỉ cần nhiều lượt chia sẻ
Nói thật có cần cách nói tôn trọng không?|Có|Không|Chỉ khi người nghe nổi tiếng
Vì sao tin đồn có thể gây hại?|Làm sai nhận thức và tổn thương người khác|Luôn vô hại|Tự thành sự thật nếu lặp nhiều
Chỉ chọn thông tin có lợi rồi bỏ phần quan trọng là gì?|Có thể bóp méo sự thật|Luôn trung thực|Không cần xét
Trước chia sẻ thông tin nên làm gì?|Kiểm tra nguồn và mức chắc chắn|Chỉ xem tiêu đề|Chia ngay cho nhanh
`);
add(6,'Tự lập','Tự lập là chủ động làm nhiệm vụ phù hợp khả năng và chịu trách nhiệm, không ỷ lại. Biết hỏi hướng dẫn khi cần không trái tự lập; cần phân biệt việc vừa sức với việc nguy hiểm đòi hỏi người lớn hỗ trợ.','Chọn hai nhiệm vụ sinh hoạt hoặc học tập tự thực hiện trong tuần, ghi khi nào cần hỏi hướng dẫn.',`
Tự chuẩn bị sách theo thời khóa biểu thể hiện gì?|Tự lập|Ỷ lại|Đối phó
Bài chưa hiểu, hỏi thầy để tự làm có trái tự lập không?|Không|Có luôn|Chỉ khi hỏi bạn
Việc sửa điện nguy hiểm có nên tự làm để chứng tỏ không?|Không, cần người có chuyên môn|Có|Chỉ cần tự tin
Nhờ người khác làm hộ mọi bài là gì?|Ỷ lại|Tự lập|Hợp tác đúng mọi lúc
Làm sai nhiệm vụ tự chọn nên làm gì?|Nhận trách nhiệm và sửa|Đổ lỗi|Giấu kết quả
Tự lập cần phù hợp điều gì?|Khả năng và điều kiện an toàn|Chỉ sở thích bất chấp rủi ro|Chỉ lời khen
Lập danh sách đồ cần mang giúp gì?|Chủ động chuẩn bị|Không cần kiểm tra|Bắt người khác nhớ hộ
Hợp tác chia việc có trái tự lập không?|Không, mỗi người vẫn chủ động phần mình|Có|Chỉ tự làm tất cả mới tự lập
Cha mẹ nhắc một lần, em nên làm gì?|Tập tự ghi nhớ và thực hiện sau đó|Chờ nhắc mãi|Nói đã làm dù chưa làm
Tự lập có ích gì?|Tăng năng lực và trách nhiệm|Không cần mọi hỗ trợ|Bảo đảm không bao giờ sai
`);
add(6,'Tự nhận thức bản thân','Tự nhận thức là hiểu điểm mạnh, hạn chế, cảm xúc và giá trị của mình dựa trải nghiệm và phản hồi. Nhận xét cụ thể, không dán nhãn cố định; dùng hiểu biết để đặt việc cần luyện và ghi tiến bộ.','Lập bảng điểm mạnh-cần luyện với bằng chứng cụ thể, hỏi phản hồi tôn trọng và chọn một mục tiêu cải thiện.',`
Muốn biết điểm mạnh nên dựa gì?|Việc đã làm và phản hồi có căn cứ|Chỉ một lời chê|Chỉ số lượt thích
Sai một bài có nghĩa luôn kém mọi môn không?|Không|Có|Chỉ khi bạn khác cười
Nhận hạn chế giúp làm gì?|Chọn việc cần cải thiện|Phải bỏ mọi mục tiêu|Chỉ để tự trách
Bạn góp ý cụ thể, nên làm gì?|Lắng nghe và đối chiếu thực tế|Bác hết ngay|Coi đó là toàn bộ con người mình
So sánh tiến bộ nên chú ý gì?|Thay đổi của bản thân theo thời gian|Chỉ điểm người đứng đầu|Chỉ một lần thất bại
Sở thích và năng lực có luôn giống nhau không?|Không, cần thử và rèn|Có tuyệt đối|Không liên quan bao giờ
Tự đánh giá trung thực cần gì?|Cả điểm mạnh lẫn điều cần luyện|Chỉ khen mình|Chỉ chê mình
Cảm xúc khi bị góp ý có thể xử lí thế nào?|Bình tĩnh rồi xem nội dung góp ý|Trả đũa|Giấu mọi cảm xúc mãi
Mục tiêu cải thiện nên thế nào?|Cụ thể và vừa sức|Mơ hồ vô hạn|Phụ thuộc hoàn toàn người khác
Vì sao không dán nhãn bạn từ một hành vi?|Con người có thể học và thay đổi|Mọi hành vi đều đúng|Không cần góp ý
`);
add(6,'Ứng phó với các tình huống nguy hiểm','Ứng phó nguy hiểm cần nhận diện, ưu tiên rời vùng rủi ro và tìm người tin cậy hoặc lực lượng phù hợp. Không tò mò thử, không tự đối đầu; thông báo vị trí và sự việc rõ, giữ an toàn cho mình và người khác.','Vẽ sơ đồ đường đi an toàn ở trường, nêu người có thể hỗ trợ và diễn tập lời báo ngắn trong tình huống giả định.',`
Người lạ rủ đi nơi vắng nhận quà, nên làm gì?|Từ chối và tới người tin cậy|Đi ngay|Giấu người lớn
Thấy dây điện đứt nên làm gì?|Tránh xa và báo người có trách nhiệm|Chạm thử|Dùng vật kim loại kéo
Có khói trong khu vực, ưu tiên gì?|Rời nguy cơ theo hướng dẫn an toàn|Quay lại lấy mọi đồ|Núp kín không báo ai
Bạn bị đe dọa, cách hỗ trợ phù hợp?|Tìm người tin cậy và nơi an toàn|Tự đánh nhau|Quay clip cổ vũ
Gặp vật lạ nghi nguy hiểm nên làm gì?|Không chạm, tránh xa và báo người lớn|Mang về chơi|Đập mở
Thông báo khẩn nên nêu gì?|Vị trí, nguy cơ và người cần giúp|Chỉ la tên mình|Thông tin bịa
Bị lạc nơi đông người nên làm gì?|Tới điểm hỗ trợ chính thức phù hợp|Đi theo người lạ bất kì|Chạy ra đường
Vì sao không tự lao xuống nước cứu bạn khi chưa đủ kĩ năng?|Có thể làm thêm người gặp nạn|Vì bạn không quan trọng|Vì nước luôn an toàn
Mật khẩu bị người lạ hỏi, nên làm gì?|Không đưa và báo người tin cậy|Gửi ngay|Đăng công khai
Biết đường thoát và người hỗ trợ giúp gì?|Chủ động ứng phó|Bảo đảm không có nguy hiểm nào|Không cần nghe hướng dẫn
`);
add(6,'Tiết kiệm','Tiết kiệm là sử dụng hợp lí thời gian, tiền, vật dụng và tài nguyên theo nhu cầu. Không đồng nghĩa hà tiện bỏ nhu cầu thiết yếu; lập kế hoạch, bảo quản và kiểm tra lãng phí giúp thực hiện lâu dài.','Theo dõi một nguồn dễ lãng phí trong tuần, đề xuất thay đổi và ghi kết quả thực tế.',`
Ra khỏi phòng không dùng đèn nên làm gì?|Tắt đèn|Bật thêm|Để sáng cho đẹp
Tiết kiệm khác hà tiện ở đâu?|Vẫn đáp ứng nhu cầu hợp lí|Luôn không chi bất cứ gì|Bỏ mọi bữa ăn
Bút còn dùng được nên xử lí thế nào?|Dùng và bảo quản tiếp|Vứt vì mẫu mới|Mua thêm giống hệt không cần
Vòi nước rò cần làm gì?|Báo sửa và hạn chế thất thoát|Mặc kệ|Mở to hơn
Lập lịch học giúp tiết kiệm gì?|Thời gian|Số ngày trong tuần|Mọi tiền tự động
Mua vì giảm giá dù không cần có hợp lí không?|Không nhất thiết|Có luôn|Chỉ khi nhiều người mua
Đồ hỏng nhẹ có thể sửa an toàn nên làm gì?|Cân nhắc sửa và tái dùng|Luôn bỏ ngay|Giấu lỗi đem cho
Tiết kiệm thực phẩm cần gì?|Lấy vừa đủ và bảo quản đúng|Bỏ mọi thức ăn thừa tùy ý|Không ăn đủ dinh dưỡng
Khoản tiết kiệm nên có mục tiêu gì?|Phù hợp nhu cầu và khả năng|Chỉ để khoe|Đánh cược để tăng nhanh
Giúp người cần bằng khoản vừa sức có trái tiết kiệm không?|Không|Có luôn|Chỉ nếu không ai biết
`);
add(6,'Công dân nước Cộng hòa xã hội chủ nghĩa Việt Nam','Quốc tịch là căn cứ xác định công dân một nước. Công dân Việt Nam là người có quốc tịch Việt Nam; không suy quốc tịch chỉ từ nơi đang sống, ngôn ngữ hay ngoại hình. Việc xác định cụ thể cần giấy tờ và cơ quan có thẩm quyền.','Phân tích các nhận định về nơi ở, tiếng nói và quốc tịch, chỉ ra thông tin đủ hoặc chưa đủ để kết luận.',`
Căn cứ cơ bản xác định công dân một nước là gì?|Quốc tịch|Màu tóc|Nghề nghiệp
Sống ở Việt Nam có tự động chứng minh quốc tịch Việt Nam không?|Không|Có luôn|Chỉ nếu nói tiếng Việt
Người có quốc tịch Việt Nam là công dân nước nào?|Việt Nam|Tùy màu áo|Tùy nơi du lịch
Có nên đoán quốc tịch từ ngoại hình không?|Không|Có|Chỉ khi nhìn ảnh rõ
Nói nhiều ngôn ngữ có tự đổi quốc tịch không?|Không|Có|Chỉ khi nói giỏi
Khi cần xác định quốc tịch cụ thể nên dựa gì?|Giấy tờ và quy định qua cơ quan phù hợp|Tin đồn|Tên gọi trên mạng
Công dân sống ở nước ngoài có nhất thiết mất quốc tịch không?|Không thể kết luận chỉ từ nơi ở|Có ngay khi đi|Có nếu đi lâu một ngày
Tôn trọng người khác quốc tịch thể hiện gì?|Tôn trọng con người và sự khác biệt|Phải đồng ý mọi hành vi|Không được giao tiếp
Giấy tờ quốc tịch có nên tự sửa cho thuận tiện không?|Không|Có nếu nhỏ|Có nếu bạn bè đồng ý
Thông tin chưa đủ về quốc tịch nên kết luận thế nào?|Chưa đủ căn cứ|Đoán theo họ tên|Chọn theo sở thích
`);
add(6,'Quyền và nghĩa vụ cơ bản của công dân','Công dân có các quyền và nghĩa vụ cơ bản gắn với đời sống, học tập và cộng đồng. Thực hiện quyền không xâm phạm quyền người khác; nghĩa vụ cần được thực hiện trách nhiệm, không lấy quyền làm lí do bỏ mọi bổn phận.','Chọn một tình huống trường học, chỉ ra quyền liên quan và hành động thể hiện trách nhiệm tôn trọng quyền người khác.',`
Có quyền học tập nghĩa là có thể làm gì?|Tiếp cận và tham gia học tập phù hợp|Ngăn mọi bạn khác học|Tự ý phá lớp
Thực hiện quyền cần tôn trọng điều gì?|Quyền và lợi ích hợp pháp của người khác|Chỉ sở thích mình|Chỉ số đông
Tự do bày tỏ ý kiến có đồng nghĩa xúc phạm người khác không?|Không|Có|Chỉ trên mạng thì có
Giữ gìn tài sản công thể hiện gì?|Trách nhiệm công dân|Không liên quan ai|Chỉ việc của bảo vệ
Quyền và nghĩa vụ có tách rời hoàn toàn không?|Không|Có luôn|Chỉ cần quyền
Bạn khác có quyền học tập, mình nên làm gì?|Không cản trở và cùng tôn trọng nội quy|Gây ồn cố ý|Giấu sách bạn
Thấy thông tin cá nhân bị công khai trái ý nên làm gì?|Tìm hỗ trợ và yêu cầu xử lí phù hợp|Đăng trả đũa|Chấp nhận mọi việc
Đóng góp ý kiến lớp nên thế nào?|Có lí do và tôn trọng|Đe dọa bạn|Bịa thông tin
Cần tìm hiểu quy định cụ thể nên hỏi đâu?|Nguồn chính thức hoặc người có trách nhiệm|Tin đồn không nguồn|Bình luận ngẫu nhiên
Nêu quyền của mình có đủ để bỏ nhiệm vụ phù hợp không?|Không|Có|Chỉ khi không thích nhiệm vụ
`);
add(6,'Quyền cơ bản của trẻ em','Trẻ em có quyền sống còn, được bảo vệ, phát triển và tham gia. Quyền không phụ thuộc việc giàu nghèo hay thành tích; thực hiện phải phù hợp lợi ích tốt nhất, an toàn và tôn trọng tiếng nói của trẻ.','Phân loại tình huống theo nhóm quyền, nêu điều trẻ cần được bảo đảm và người có thể hỗ trợ.',`
Được chăm sóc sức khỏe liên quan nhóm quyền nào?|Sống còn|Chỉ vui chơi|Chỉ sở hữu xe
Được tránh bạo lực liên quan quyền nào?|Được bảo vệ|Bị trừng phạt tùy ý|Không cần giúp
Được học tập và vui chơi phù hợp thuộc nhóm nào?|Phát triển|Chỉ kinh doanh|Chỉ quốc tịch
Được bày tỏ ý kiến phù hợp liên quan quyền nào?|Tham gia|Bắt mọi người làm theo|Tự quyết mọi nguy hiểm
Trẻ học chưa tốt có mất quyền được bảo vệ không?|Không|Có|Chỉ tùy điểm
Gia đình khó khăn có làm trẻ mất quyền học không?|Không|Có luôn|Chỉ nếu bạn bè chê
Quyền vui chơi có đồng nghĩa chơi bất chấp an toàn không?|Không|Có|Chỉ khi cuối tuần
Ai cần tôn trọng quyền trẻ em?|Gia đình, nhà trường và cộng đồng|Chỉ trẻ em|Chỉ người giàu
Giữ riêng tư trẻ cần lưu ý gì?|Không tùy tiện công khai thông tin nhạy cảm|Đăng mọi ảnh không hỏi|Dùng tên để chế giễu
Nghi bị xâm hại quyền nên làm gì?|Tìm người tin cậy hoặc cơ quan hỗ trợ phù hợp|Giấu mãi|Tự trả đũa nguy hiểm
`);
add(6,'Thực hiện quyền trẻ em','Quyền trẻ em cần hành động của gia đình, nhà trường, xã hội và chính trẻ trong phạm vi phù hợp. Lắng nghe, tạo điều kiện, ngăn nguy cơ và hỗ trợ kịp thời; không đổ trách nhiệm về hành vi xâm hại cho trẻ.','Xây dựng một đề xuất cải thiện điều kiện học hoặc chơi, nêu quyền liên quan và cách góp ý an toàn.',`
Lớp muốn cải thiện góc đọc, học sinh nên làm gì?|Góp ý rõ nhu cầu và phương án phù hợp|Phá đồ để đòi|Không ai được nói
Cha mẹ lắng nghe ý kiến con thể hiện gì?|Tạo điều kiện tham gia|Bỏ mọi trách nhiệm|Con phải quyết mọi việc
Bạn bị bắt nạt cần hỗ trợ nào?|Lắng nghe và tìm người bảo vệ phù hợp|Đổ lỗi vì bạn yếu|Yêu cầu giữ bí mật mãi
Công khai ảnh riêng tư trẻ để đùa có phù hợp không?|Không|Có nếu nhiều lượt thích|Có nếu người đăng cũng là trẻ
Trẻ cần làm gì để tôn trọng quyền bạn?|Không xúc phạm hay cản trở việc học|Lấy đồ bạn|Ép bạn nói bí mật
Nhà trường bố trí nơi chơi an toàn góp phần quyền nào?|Phát triển và bảo vệ|Bỏ quyền học|Chỉ quyền kinh doanh
Trẻ không biết cách tìm giúp có phải lỗi của trẻ khi bị hại không?|Không|Có|Chỉ nếu trẻ im lặng
Một ý kiến trẻ chưa khả thi nên xử lí thế nào?|Giải thích và cùng tìm phương án|Chế giễu|Cấm góp ý tiếp
Hoạt động dành trẻ cần ưu tiên gì?|An toàn và lợi ích phù hợp của trẻ|Chỉ ảnh quảng cáo|Chỉ thành tích người tổ chức
Theo dõi đề xuất đã thực hiện cần gì?|Thông tin trung thực và góp ý tiếp|Tuyên bố thành công dù chưa làm|Bỏ mọi phản hồi
`);
add(7,'Tự hào về truyền thống quê hương','Truyền thống quê hương gồm các giá trị văn hóa, hiếu học, lao động và yêu nước được tiếp nối. Tự hào cần tìm hiểu có nguồn, tham gia giữ gìn việc vừa sức; không khoe hơn nơi khác hoặc bảo vệ hủ tục gây hại.','Tìm hiểu một truyền thống địa phương, ghi nguồn và thực hiện một việc góp phần giữ gìn phù hợp.',`
Tìm hiểu nghề truyền thống nên hỏi ai?|Người làm nghề và nguồn đáng tin|Chỉ tin đồn|Chỉ quảng cáo
Tự hào quê hương có nghĩa chê nơi khác không?|Không|Có|Chỉ khi quê mình nổi tiếng
Học một làn điệu địa phương thể hiện gì?|Gìn giữ văn hóa|Lãng phí|Mất bản sắc
Thông tin lịch sử chưa chắc cần làm gì?|Kiểm tra trước giới thiệu|Bịa cho hấp dẫn|Nói theo nhiều lượt thích
Tập tục gây hại có nên giữ chỉ vì truyền thống không?|Không|Có luôn|Chỉ cần lâu đời
Giữ vệ sinh di tích góp phần gì?|Bảo vệ giá trị quê hương|Chỉ làm đẹp ảnh cá nhân|Không có ý nghĩa
Bạn từ nơi khác tới, nên giới thiệu thế nào?|Chân thực và tôn trọng|Phóng đại coi thường bạn|Ép bạn thích mọi thứ
Người trẻ có thể phát huy truyền thống hiếu học bằng gì?|Học tập và hỗ trợ nhau phù hợp|Chỉ khoe bằng của người thân|Bỏ mọi cố gắng
Vì sao cần xin phép khi ghi hình nghệ nhân?|Tôn trọng người cung cấp tư liệu|Để giấu nghề|Không cần vì quay dễ
Hoạt động phù hợp học sinh là gì?|Tham gia tìm hiểu và bảo vệ di sản có hướng dẫn|Tự sửa di tích|Mang hiện vật về nhà
`);
add(7,'Quan tâm, cảm thông và chia sẻ','Quan tâm là chú ý nhu cầu, cảm thông là hiểu hoàn cảnh, chia sẻ là hỗ trợ phù hợp. Lắng nghe không phán xét và hỏi người nhận giúp tránh áp đặt; không biến khó khăn của người khác thành nội dung công khai.','Thực hành nghe một tình huống giả định, xác định nhu cầu và đề xuất hai cách hỗ trợ tôn trọng.',`
Bạn buồn, nên bắt đầu bằng gì?|Hỏi thăm và lắng nghe nếu bạn muốn|Ép kể ngay|Chê yếu đuối
Cảm thông cần chú ý gì?|Hoàn cảnh và cảm xúc người khác|Chỉ ý kiến mình|Chỉ thành tích
Bạn thiếu đồ học, cách giúp phù hợp?|Hỏi nhu cầu và chia sẻ vừa sức|Đăng hoàn cảnh để đùa|Ép nhận mọi đồ
Lắng nghe có đồng nghĩa đồng ý mọi hành vi không?|Không|Có|Chỉ với bạn thân
Bạn không muốn công khai chuyện riêng, nên làm gì?|Tôn trọng và tìm hỗ trợ an toàn khi cần|Đăng ngay|Kể hết cho nhóm
Giúp vượt khả năng nên làm gì?|Nhờ người có trách nhiệm|Hứa bất chấp|Tự nhận giải quyết hết
Chia sẻ có chỉ là cho tiền không?|Không, còn thời gian và hỗ trợ phù hợp|Có|Chỉ đồ đắt
Phản hồi nào phù hợp người gặp khó?|Mình có thể giúp gì cho bạn?|Tại bạn kém|Ai cũng phải chịu thôi
Không được trả ơn có làm việc giúp đúng mất ý nghĩa không?|Không|Có|Chỉ khi người khác biết
Vì sao cần tránh thương hại hạ thấp?|Làm tổn thương phẩm giá người nhận|Để không ai cần giúp|Vì mọi người luôn giống nhau
`);
add(7,'Học tập tự giác, tích cực','Học tự giác là chủ động nhiệm vụ không chờ nhắc; tích cực là tham gia suy nghĩ, hỏi, thử và hợp tác có trách nhiệm. Cần kế hoạch, phương pháp và tự kiểm tra, không đồng nhất với học liên tục không nghỉ hoặc chỉ lấy điểm cao.','Lập kế hoạch học một tuần, ghi việc tự thực hiện và điều chỉnh phương pháp sau tự đánh giá.',`
Chuẩn bị bài trước khi được nhắc thể hiện gì?|Tự giác|Đối phó|Ỷ lại
Không hiểu bài, nên làm gì?|Hỏi và thử lại có suy nghĩ|Chép cho xong|Giấu mãi
Tích cực trong nhóm là gì?|Đóng góp và làm phần được giao|Nói hết không nghe|Nhận công người khác
Lịch học cần có gì?|Nhiệm vụ cụ thể và nghỉ phù hợp|Chỉ học không ngủ|Mục tiêu mơ hồ
Chỉ làm khi có điểm có hạn chế gì?|Thiếu động lực học chủ động|Luôn tích cực nhất|Không ảnh hưởng
Tự kiểm tra giúp gì?|Phát hiện điều chưa hiểu|Thay mọi học tập|Tăng điểm tự động
Bạn làm khác cách mình nên ứng xử gì?|Trao đổi lí do và so kết quả|Gạt bỏ ngay|Chép không hiểu
Học sai phương pháp nhiều lần nên làm gì?|Điều chỉnh và tìm hướng dẫn|Cố giữ mọi cách cũ|Bỏ môn vĩnh viễn
Kết quả tốt có phải chỉ nhờ học thuộc mọi câu không?|Không, còn hiểu và vận dụng|Có luôn|Không cần học
Mục tiêu học cần dựa gì?|Năng lực, nhu cầu và tiến bộ thực tế|Chỉ so người giỏi nhất|Chỉ lời khoe
`);
add(7,'Giữ chữ tín','Giữ chữ tín là coi trọng lời hứa và thực hiện trách nhiệm đã cam kết. Chỉ hứa việc phù hợp khả năng, theo dõi thực hiện; khi có trở ngại cần báo sớm, giải thích trung thực và cùng khắc phục, không giữ lời hứa làm điều sai.','Chọn một cam kết học tập vừa sức, nêu thời hạn, cách theo dõi và cách báo nếu có trở ngại.',`
Hứa trả sách đúng ngày cần làm gì?|Thực hiện và bảo quản sách|Quên rồi giấu|Cho người khác luôn
Biết không kịp phần việc nên làm gì?|Báo sớm và bàn cách khắc phục|Im lặng tới hạn|Nói đã xong
Trước nhận lời cần xét gì?|Khả năng và tính phù hợp|Chỉ muốn được khen|Cứ hứa mọi việc
Hứa giúp gian lận có nên giữ không?|Không, cần từ chối việc sai|Có vì chữ tín|Chỉ khi kín
Giữ chữ tín có ích gì?|Xây sự tin cậy|Bảo đảm không bao giờ gặp trở ngại|Không cần trách nhiệm
Lỡ thất hứa nên làm gì?|Nhận lỗi và khắc phục phù hợp|Đổ cho bạn|Bịa lí do
Lời hứa và hành động cần quan hệ nào?|Nhất quán|Luôn trái nhau|Không liên quan
Bạn hay hứa nhưng không làm cần cải thiện gì?|Cam kết vừa sức và theo dõi|Hứa lớn hơn|Chỉ đổi tên nhóm
Giữ chữ tín có chỉ với người thân không?|Không|Có|Chỉ người có chức vụ
Thực hiện cam kết tốt nhất cần gì?|Kế hoạch và trách nhiệm|Chỉ lời nói hay|Chỉ ảnh minh họa
`);
add(7,'Bảo tồn di sản văn hóa','Di sản có dạng vật thể và phi vật thể, chứa giá trị lịch sử, văn hóa, khoa học và thẩm mĩ. Bảo tồn cần tôn trọng hiện vật, tri thức và cộng đồng; không tự sửa, lấy hoặc sử dụng sai bối cảnh.','Chọn một di sản có nguồn xác minh, phân biệt vật thể-phi vật thể và đề xuất hành động bảo vệ phù hợp học sinh.',`
Di tích kiến trúc thuộc nhóm nào?|Di sản vật thể|Chỉ phi vật thể|Không có giá trị văn hóa
Làn điệu truyền thống thuộc nhóm nào?|Di sản phi vật thể|Chỉ khoáng vật|Chỉ công trình
Thấy người khắc tên lên di tích nên làm gì?|Nhắc an toàn và báo người quản lí|Cùng khắc|Quay để cổ vũ
Có được tự mang hiện vật về giữ không?|Không|Có vì yêu di sản|Chỉ nếu nhỏ
Vì sao cần người thực hành nghề truyền thống?|Họ giữ và truyền tri thức|Chỉ đồ vật mới quan trọng|Nghề tự tồn tại không người
Tham quan cần làm gì?|Tuân nội quy và giữ vệ sinh|Chạm mọi hiện vật|Tự sơn mới
Ảnh di sản chưa rõ nguồn cần gì?|Kiểm tra trước giới thiệu|Tự ghi niên đại|Đổi tên cho đẹp
Sử dụng biểu tượng truyền thống cần thái độ nào?|Hiểu và tôn trọng ý nghĩa|Tùy tiện chế giễu|Chỉ theo lượt thích
Bảo tồn có phải chỉ khóa kín mọi di sản không?|Không, cần bảo vệ và phát huy phù hợp|Có mọi trường hợp|Không cần bảo vệ
Việc vừa sức của học sinh là gì?|Tìm hiểu và truyền thông có căn cứ|Tự khai quật|Tự tháo cấu kiện
`);
add(7,'Ứng phó với tâm lí căng thẳng','Căng thẳng có thể biểu hiện qua cảm xúc, suy nghĩ, cơ thể và hành vi. Nhận diện nguyên nhân, chia nhỏ việc, nghỉ, vận động và tìm người tin cậy; không dùng chất gây hại hoặc xem tìm hỗ trợ là yếu đuối.','Phân tích tình huống áp lực học tập giả định, chọn dấu hiệu cần chú ý và kế hoạch hỗ trợ phù hợp.',`
Áp lực trước kiểm tra nên làm gì đầu tiên?|Nhận diện điều lo và lập bước vừa sức|Thức trắng nhiều đêm|Bỏ mọi việc
Thở chậm và nghỉ ngắn có thể giúp gì?|Bình tĩnh để xử lí vấn đề|Giải quyết mọi nguyên nhân ngay|Thay thế mọi hỗ trợ
Căng thẳng kéo dài ảnh hưởng sinh hoạt cần gì?|Tìm người tin cậy hoặc chuyên môn phù hợp|Giấu mãi|Tự dùng thuốc lạ
Bạn đang lo, phản hồi nào phù hợp?|Mình nghe bạn nói nếu bạn muốn|Bạn yếu quá|Đừng có cảm xúc
Chia bài tập thành bước nhỏ giúp gì?|Giảm cảm giác quá tải|Tăng số hạn chót vô lí|Không cần làm
Dùng chất kích thích để quên áp lực có phù hợp không?|Không|Có|Chỉ nếu bạn rủ
Dấu hiệu cơ thể khi căng thẳng có thể là gì?|Khó ngủ hoặc mệt mỏi|Luôn tăng chiều cao|Luôn không thay đổi
So sánh mình với ảnh hoàn hảo trên mạng dễ gây gì?|Áp lực không thực tế|Hiểu đầy đủ mọi người|Chắc chắn có động lực tốt
Xin hỗ trợ có phải thất bại không?|Không|Có|Chỉ người lớn được nhờ
Kế hoạch ứng phó cần gì?|An toàn và phù hợp nguyên nhân|Chỉ né mọi việc mãi|Chỉ trách người khác
`);
add(7,'Phòng, chống bạo lực học đường','Bạo lực học đường có thể trực tiếp, qua lời nói, cô lập hoặc trên mạng. Ưu tiên an toàn, tìm người bảo vệ, lưu bằng chứng khi an toàn và không lan truyền; không đổ lỗi người bị hại hoặc tự trả đũa.','Lập sơ đồ hỗ trợ ở trường và luyện lời báo sự việc ngắn, rõ trong tình huống giả định.',`
Thấy đánh nhau, học sinh nên ưu tiên gì?|Giữ an toàn và báo người có trách nhiệm|Lao vào đánh|Cổ vũ quay clip
Bêu ảnh bạn để nhục mạ trên mạng là gì?|Bạo lực qua mạng|Trò đùa luôn vô hại|Chỉ thể thao
Người bị bắt nạt có lỗi vì không chống trả không?|Không|Có|Chỉ nếu im lặng
Bạn nhờ giữ bí mật việc bị đe dọa, nên làm gì?|Tìm cách báo người tin cậy để bảo vệ bạn|Giữ kín dù nguy hiểm|Đăng rộng rãi tên bạn
Lưu tin nhắn đe dọa nên thế nào?|Chỉ khi an toàn, dùng để báo hỗ trợ|Phát tán để trả đũa|Sửa nội dung cho nặng hơn
Cô lập cố ý làm bạn tổn thương có thể là gì?|Một dạng bạo lực|Luôn là quyền vui chơi|Không đáng quan tâm
Khi tức giận muốn trả đũa nên làm gì?|Rời tình huống và tìm hỗ trợ|Mang vật nguy hiểm|Rủ nhóm đánh lại
Người chứng kiến có thể giúp bằng gì?|Không hùa theo và báo hỗ trợ|Chia sẻ clip|Đổ lỗi nạn nhân
Phòng ngừa cần môi trường nào?|Tôn trọng và có kênh báo an toàn|Chỉ im lặng|Chỉ trừng phạt tùy tiện
Sau được hỗ trợ, cần làm gì?|Theo dõi an toàn và tiếp tục báo nếu nguy cơ còn|Cho rằng mọi việc tự hết|Xóa mọi bằng chứng ngay
`);
add(7,'Quản lí tiền','Quản lí tiền gồm xác định nguồn, nhu cầu, ưu tiên, theo dõi và tiết kiệm phù hợp. Phân biệt cần với muốn, không chi vượt khả năng, không vay hoặc đánh cược để theo bạn; các con số bài tập là tình huống giả định.','Lập sổ tiền tuần giả định gồm có-chi-còn, giải thích một khoản cần và một khoản muốn.',`
Có 100 nghìn, chi 30 và 20 nghìn. Còn bao nhiêu?|50 nghìn|70 nghìn|150 nghìn
Trước mua đồ nên hỏi gì?|Có cần và đủ khả năng không?|Bạn có mua không là đủ?|Màu hộp có sáng không?
Khoản nào thường cần ưu tiên cho học?|Đồ dùng cần thiết đã thiếu|Đồ trang trí mua theo trào lưu|Mua trùng nhiều món
Ghi khoản chi giúp gì?|Biết tiền đi đâu và điều chỉnh|Tạo thêm tiền tự động|Không cần giữ tiền
Bạn rủ vay để mua món không cần, nên làm gì?|Từ chối và xem lại kế hoạch|Vay mọi nơi|Giấu gia đình
Tiền nhận được có nên chi hết ngay không?|Cần cân nhắc nhu cầu và tiết kiệm|Luôn phải chi hết|Không được dùng cho bất cứ gì
Giá giảm có nghĩa luôn nên mua không?|Không|Có|Chỉ nếu quảng cáo nhiều
Giữ mật khẩu thanh toán cần thế nào?|Không chia sẻ tùy tiện|Gửi bạn mới quen|Đăng để dễ nhớ
Mục tiêu tiết kiệm nên thế nào?|Cụ thể và vừa sức|Làm giàu ngay bằng cá cược|Không có thời hạn hay số tiền
Kế hoạch lệch cần làm gì?|Xem nguyên nhân và sửa ưu tiên|Bịa số chi|Bỏ theo dõi
`);
add(7,'Phòng, chống tệ nạn xã hội','Tệ nạn gây hại sức khỏe, gia đình và cộng đồng. Học sinh cần nhận diện lời rủ rê, từ chối, tránh xa và báo người tin cậy; không tò mò thử, không kì thị người cần hỗ trợ, không tự điều tra nguy hiểm.','Luyện lời từ chối khi bị rủ rê trong tình huống giả định và xác định kênh hỗ trợ an toàn.',`
Người lạ rủ thử chất không rõ để vui, nên làm gì?|Từ chối, tránh xa và báo người tin cậy|Thử một lần|Giữ hộ cho bạn
Cá cược để kiếm tiền nhanh có rủi ro gì?|Mất tiền và bị lôi kéo thêm|Luôn có lãi|Không ảnh hưởng học
Bạn bị rủ rê, nên hỗ trợ thế nào?|Lắng nghe và tìm hỗ trợ phù hợp|Kì thị|Cùng thử
Tò mò một lần có bảo đảm an toàn không?|Không|Có|Chỉ nếu nhóm đông
Gặp thông tin dụ kiếm tiền bất thường nên làm gì?|Kiểm tra và trao đổi người tin cậy|Gửi tiền ngay|Cho mượn tài khoản
Không muốn tham gia có thể nói gì?|Mình không tham gia, mình sẽ rời đi|Thử xong rồi tính|Bạn ép thì mình phải theo
Vì sao không tự đột nhập nơi nghi tệ nạn?|Có thể nguy hiểm và vượt khả năng|Vì không cần báo ai|Vì mọi nghi ngờ đều sai
Hoạt động lành mạnh có ích gì?|Tăng kết nối và giảm nguy cơ bị lôi kéo|Bảo đảm không có mọi rủi ro|Thay mọi hỗ trợ
Người đang cần cai nghiện hoặc hỗ trợ nên được đối xử thế nào?|Tôn trọng và hướng tới giúp đỡ phù hợp|Bêu tên|Coi không thể thay đổi
Trách nhiệm phòng ngừa gồm gì?|Tuân quy định và báo nguy cơ an toàn|Che giấu để thử|Chia sẻ quảng cáo tệ nạn
`);
add(7,'Quyền và nghĩa vụ của công dân trong gia đình','Gia đình là nơi chăm sóc, giáo dục và gắn bó; các thành viên có quyền được tôn trọng và trách nhiệm quan tâm, giúp đỡ phù hợp. Không phân biệt giới hay hoàn cảnh, không dùng bạo lực; việc gia đình không làm mất quyền học và được bảo vệ.','Lập bảng chia việc gia đình giả định công bằng theo khả năng, nêu cách trao đổi khi lịch học hoặc sức khỏe thay đổi.',`
Chia việc nhà nên dựa gì?|Khả năng, thời gian và sự công bằng|Chỉ giới tính|Chỉ người ít nói
Con có quyền được lắng nghe không?|Có theo cách phù hợp|Không|Chỉ khi điểm cao
Chăm sóc ông bà có thể bằng việc gì?|Hỏi thăm và giúp việc vừa sức|Tự dùng thuốc cho ông bà|Chỉ trách vì chậm
Cha mẹ và con bất đồng nên làm gì?|Trao đổi tôn trọng và tìm hỗ trợ khi cần|Dùng bạo lực|Im lặng mãi mọi việc
Việc nhà có nên khiến trẻ bỏ học không?|Không|Có luôn|Chỉ nếu gia đình muốn
Anh chị em cần đối xử thế nào?|Tôn trọng và giúp nhau phù hợp|Chèn ép người nhỏ|Tranh phần bằng bạo lực
Gia đình khác cấu trúc mình có đáng bị chê không?|Không|Có|Chỉ khi ít người
Người mệt cần điều chỉnh phần việc thế nào?|Cùng bàn và hỗ trợ hợp lí|Ép làm bất chấp|Bỏ mặc
Bạo lực có được coi là cách dạy dỗ tùy ý không?|Không|Có|Chỉ trong nhà thì được
Thực hiện trách nhiệm gia đình thể hiện gì?|Quan tâm bằng hành động phù hợp|Chỉ nghe mọi yêu cầu nguy hiểm|Bỏ nhu cầu an toàn bản thân
`);
add(8,'Tự hào về truyền thống dân tộc Việt Nam','Truyền thống tốt đẹp của dân tộc gồm yêu nước, đoàn kết, nhân ái, hiếu học và lao động. Tự hào cần hiểu lịch sử có căn cứ và hành động phù hợp hiện tại, không tự tôn cực đoan hay phủ nhận giá trị dân tộc khác.','Chọn một truyền thống, tìm nguồn đáng tin và đề xuất việc học sinh có thể làm để phát huy.',`
Giúp nhau vượt khó thể hiện truyền thống nào?|Đoàn kết và nhân ái|Đố kị|Lãng phí
Tự hào dân tộc có đồng nghĩa coi thường dân tộc khác không?|Không|Có|Chỉ khi khác văn hóa
Tìm sự kiện lịch sử cần dựa đâu?|Nguồn có căn cứ|Tin đồn|Ảnh ghép không nguồn
Truyền thống hiếu học có thể phát huy bằng gì?|Chăm học và chia sẻ cách học|Chỉ khoe thành tích cũ|Chép bài
Hủ tục gây hại có nên giữ vì lâu đời không?|Không|Có|Chỉ nếu nhiều người làm
Bảo vệ tiếng Việt có trái học ngoại ngữ không?|Không|Có|Chỉ được một ngôn ngữ
Sống có trách nhiệm hôm nay góp phần gì?|Tiếp nối giá trị tốt đẹp|Thay đổi lịch sử thật|Không liên quan truyền thống
Thông tin sai làm đẹp lịch sử có phù hợp không?|Không|Có vì tự hào|Chỉ nếu ít người biết
Trân trọng người có công nên thể hiện thế nào?|Tìm hiểu và hành động tri ân phù hợp|Chỉ lời khoe|Tự bịa tiểu sử
Học điều hay từ nước khác có làm mất tự hào không?|Không nếu chọn lọc phù hợp|Có luôn|Chỉ vì khác nguồn
`);
add(8,'Tôn trọng sự đa dạng của các dân tộc','Các dân tộc có những nét riêng về văn hóa, ngôn ngữ và lối sống. Tôn trọng là tìm hiểu không định kiến, không phân biệt, học hỏi có chọn lọc; không có nghĩa chấp nhận hành vi gây hại hoặc coi một cá nhân đại diện toàn bộ cộng đồng.','Phân tích một hiểu lầm văn hóa giả định, viết câu hỏi tìm hiểu tôn trọng thay vì đánh giá vội.',`
Bạn có giọng nói khác mình, nên làm gì?|Tôn trọng và hỏi lại lịch sự khi chưa hiểu|Nhại giọng chế giễu|Loại khỏi nhóm
Một người làm sai có đại diện mọi người cùng dân tộc không?|Không|Có|Chỉ nếu nổi tiếng
Muốn biết ý nghĩa trang phục nên làm gì?|Tìm nguồn và hỏi tôn trọng|Tự gán nghĩa|Chỉ đoán màu
Tôn trọng khác biệt có nghĩa bỏ mọi nguyên tắc an toàn không?|Không|Có|Chỉ khi đi du lịch
Khuôn mẫu về cả cộng đồng có hại gì?|Dễ gây định kiến và phân biệt|Luôn đúng|Không ảnh hưởng ai
Học lời chào ngôn ngữ khác thể hiện gì?|Sẵn sàng tìm hiểu|Mất bản sắc tự động|Bắt buộc đổi quốc tịch
Dùng hình văn hóa người khác cần lưu ý gì?|Nguồn và ý nghĩa phù hợp|Chỉ dùng cho hài hước|Không cần tìm hiểu
Gặp phong tục chưa hiểu nên phản ứng gì?|Tìm hiểu trước nhận xét|Chê ngay|Khẳng định mọi thứ sai
Giao lưu có lợi gì?|Mở rộng hiểu biết và hợp tác|Làm mọi văn hóa giống nhau|Xóa mọi khác biệt
Phân công nhóm cần tránh tiêu chí nào?|Nguồn gốc dân tộc làm căn cứ loại trừ|Khả năng thực hiện việc|Thời gian phù hợp
`);
add(8,'Lao động cần cù, sáng tạo','Cần cù là chăm chỉ có trách nhiệm, sáng tạo là tìm cách mới hợp lí để tăng hiệu quả. Đổi mới cần kiểm tra kết quả và an toàn, không sao chép nhận công hoặc làm nhanh bằng cách bỏ quy trình thiết yếu.','Chọn việc quen thuộc, đề xuất cải tiến nhỏ, thử an toàn và so kết quả trung thực với cách cũ.',`
Làm đều phần việc đến nơi thể hiện gì?|Cần cù|Cẩu thả|Ỷ lại
Sắp dụng cụ hợp lí để giảm thời gian tìm thể hiện gì?|Sáng tạo trong lao động|Lười biếng|Sao chép bắt buộc
Nhanh hơn nhưng bỏ an toàn có là cải tiến tốt không?|Không|Có|Chỉ cần xong
Trước áp dụng cách mới cần làm gì?|Thử và kiểm tra hiệu quả phù hợp|Tuyên bố thành công ngay|Bỏ mọi phản hồi
Nhận ý tưởng bạn là của mình có phù hợp không?|Không|Có nếu đẹp|Chỉ nếu bạn im lặng
Cần cù có đồng nghĩa làm theo cách cũ mãi không?|Không|Có|Không được học mới
Thất bại thử nghiệm nên làm gì?|Phân tích nguyên nhân và sửa|Bịa kết quả|Bỏ mọi cố gắng
Sáng tạo cần dựa gì?|Nhu cầu và hiểu biết thực tế|Chỉ khác lạ|Chỉ lời khen
Giữ chất lượng khi hoàn thành việc thể hiện gì?|Trách nhiệm lao động|Lãng phí|Không cần thiết
So sánh cách mới cũ cần dữ liệu nào?|Thời gian, chất lượng và điều kiện tương đương|Chỉ cảm giác|Chỉ số người thích
`);
add(8,'Bảo vệ lẽ phải','Bảo vệ lẽ phải là ủng hộ điều đúng, có căn cứ và công bằng, phản đối sai trái bằng cách phù hợp. Cần kiểm tra thông tin, lắng nghe và bảo đảm an toàn; không mượn danh đúng để xúc phạm hoặc tự xử.','Phân tích tình huống bất công giả định, chỉ ra căn cứ và cách lên tiếng qua kênh phù hợp.',`
Thấy bạn bị đổ lỗi khi chưa có căn cứ nên làm gì?|Nêu điều biết và đề nghị kiểm tra công bằng|Hùa theo|Bịa bằng chứng
Bảo vệ bạn thân có nghĩa bênh mọi việc không?|Không|Có|Chỉ nếu bạn nhờ
Chưa đủ thông tin nên kết luận thế nào?|Chưa đủ căn cứ|Chọn theo số đông|Chọn người mình thích
Góp ý điều sai nên cách nào?|Có lí do và tôn trọng|Nhục mạ|Đe dọa
Có nguy cơ khi lên tiếng trực tiếp nên làm gì?|Tìm kênh báo và người hỗ trợ an toàn|Tự đối đầu bất chấp|Im lặng mọi trường hợp
Đa số đồng ý có bảo đảm lẽ phải không?|Không|Có|Chỉ khi nhóm đông
Sửa nhận định sau có bằng chứng mới thể hiện gì?|Tôn trọng điều đúng|Mất mọi lập trường|Không cần thiết
Quay clip cắt ngữ cảnh để tố cáo có phù hợp không?|Không|Có vì mục đích tốt|Chỉ cần nhiều lượt xem
Bảo vệ lẽ phải khác trả thù ở đâu?|Hướng tới đúng và công bằng, không gây hại tùy tiện|Chỉ khác tên|Càng gây hại càng đúng
Giúp giải quyết mâu thuẫn nên dựa gì?|Sự việc, quy định và quyền các bên|Chỉ quan hệ thân|Chỉ cảm xúc giận
`);
add(8,'Bảo vệ môi trường và tài nguyên thiên nhiên','Bảo vệ môi trường và tài nguyên cần giảm ô nhiễm, sử dụng hợp lí và phục hồi phù hợp. Hành động cá nhân gắn trách nhiệm cộng đồng; cần thông tin có căn cứ, tránh việc tự xử nguy hiểm hoặc tuyên bố hiệu quả không kiểm chứng.','Theo dõi một vấn đề rác, nước hoặc điện ở lớp, đề xuất giải pháp và chỉ số đánh giá vừa sức.',`
Phân loại rác tại nguồn giúp gì?|Thu gom và xử lí phù hợp|Làm mọi rác biến mất|Thay mọi tái chế
Tài nguyên hữu hạn cần sử dụng thế nào?|Hợp lí và tiết kiệm|Khai thác vô hạn|Chỉ theo nhu cầu một người
Thấy xả thải nghi hại môi trường nên làm gì?|Báo qua kênh phù hợp và giữ an toàn|Tự đột nhập|Tự kết tội công khai không kiểm tra
Trồng cây cần quan tâm gì?|Loài phù hợp và chăm sóc sau trồng|Chỉ số cây chụp ảnh|Không cần theo dõi
Đốt rác nhựa tùy tiện có phù hợp không?|Không|Có|Chỉ nếu ngoài sân
Dùng bình nước nhiều lần giúp gì?|Giảm một phần đồ dùng một lần|Xóa mọi tác động môi trường|Không cần rửa bình
Thông tin môi trường cần gì trước chia sẻ?|Nguồn và bối cảnh kiểm chứng|Chỉ tiêu đề gây sốc|Chỉ số lượt xem
Bảo vệ động vật hoang dã nên làm gì?|Không mua bán trái phép, báo cơ quan phù hợp|Tự bắt về nuôi|Chia sẻ chỗ săn
Hiệu quả chiến dịch dọn rác nên đánh giá gì?|Lượng thu đúng cách và duy trì sạch|Chỉ số ảnh|Tự tăng số liệu
Nhu cầu phát triển và môi trường cần quan hệ nào?|Cân nhắc bền vững và trách nhiệm|Chỉ lợi ích ngắn hạn|Bỏ mọi kiểm soát
`);
add(8,'Xác định mục tiêu cá nhân','Mục tiêu cá nhân cần cụ thể, phù hợp khả năng, có mốc theo dõi và việc thực hiện. Phân biệt ước muốn với mục tiêu có kế hoạch; điều chỉnh theo phản hồi không phải bỏ trách nhiệm hoặc so mình bằng chuẩn của người khác.','Viết một mục tiêu học tập, nêu bước, thời hạn, nguồn hỗ trợ và dấu hiệu hoàn thành có thể quan sát.',`
Mục tiêu nào rõ hơn?|Đọc và tóm tắt một truyện trong tuần|Giỏi mọi thứ một lúc|Không bao giờ sai
Mục tiêu cần dựa gì?|Khả năng và nhu cầu của mình|Chỉ người khác khen|Chỉ so người giỏi nhất
Chia bước nhỏ giúp gì?|Thực hiện và theo dõi|Không cần làm|Tăng khó vô lí
Có thời hạn giúp gì?|Biết mốc kiểm tra tiến độ|Bảo đảm tự thành công|Thay mọi nỗ lực
Kết quả chậm hơn dự kiến nên làm gì?|Xem nguyên nhân và điều chỉnh|Bịa hoàn thành|Tự chê vĩnh viễn
Ước muốn khác mục tiêu thực hiện ở đâu?|Mục tiêu có kế hoạch và tiêu chí rõ|Ước muốn luôn sai|Không có khác biệt
Nguồn hỗ trợ có thể là gì?|Thầy cô, bạn và tài liệu phù hợp|Chỉ người làm hộ|Chỉ ứng dụng đắt
Mục tiêu gây hại sức khỏe cần gì?|Điều chỉnh an toàn|Cố bất chấp|Giữ kín
Đánh giá tiến độ nên dựa gì?|Việc và sản phẩm đã làm thật|Chỉ cảm giác|Chỉ lời hứa
Đạt mục tiêu nhỏ có ý nghĩa gì?|Tạo nền cho bước tiếp theo|Không cần học nữa|Bảo đảm mọi mục tiêu lớn
`);
add(8,'Phòng, chống bạo lực gia đình','Bạo lực gia đình không chỉ là đánh đập mà còn có thể là xúc phạm, kiểm soát và gây tổn hại khác. Ưu tiên an toàn, tìm người tin cậy và cơ quan hỗ trợ; không đổ lỗi người bị hại, không yêu cầu chịu đựng để giữ hình ảnh gia đình.','Phân tích tình huống giả định, lập danh sách người và kênh hỗ trợ an toàn; không yêu cầu chia sẻ chuyện riêng thật.',`
Đánh đập người thân có thể coi là chuyện riêng được phép không?|Không|Có|Chỉ trong nhà
Lời xúc phạm kéo dài có thể gây bạo lực không?|Có thể gây tổn hại tinh thần|Không bao giờ|Chỉ đùa luôn vô hại
Người bị hại cần ưu tiên gì?|An toàn và hỗ trợ phù hợp|Giữ hình ảnh bằng mọi giá|Tự chịu lỗi
Thấy tình huống bạo lực nguy hiểm nên làm gì?|Tìm nơi an toàn và báo hỗ trợ|Tự đối đầu bằng bạo lực|Quay để đăng
Trẻ bị bạo lực có lỗi vì không ngoan không?|Không|Có|Chỉ nếu điểm thấp
Bạn tiết lộ bị hại, nên phản hồi gì?|Lắng nghe và hỗ trợ tìm người bảo vệ|Trách bạn làm gia đình xấu|Ép giữ kín mãi
Giải quyết bất đồng nên dựa gì?|Đối thoại tôn trọng khi an toàn|Đe dọa|Kiểm soát mọi quan hệ
Bằng chứng nên lưu khi nào?|Khi an toàn và để tìm hỗ trợ|Bất chấp nguy hiểm|Để phát tán làm nhục
Bạo lực có chỉ xảy ra ở gia đình khó khăn không?|Không|Có|Chỉ khi đông người
Phòng ngừa cần thay đổi gì?|Quan hệ tôn trọng và kênh hỗ trợ|Chỉ yêu cầu im lặng|Chỉ đổ lỗi nạn nhân
`);
add(8,'Lập kế hoạch chi tiêu','Kế hoạch chi tiêu xác định nguồn tiền, khoản cần, khoản muốn, dự phòng và tiết kiệm trong thời gian cụ thể. Ghi thực tế để so với kế hoạch, điều chỉnh ưu tiên khi thay đổi; không đánh đổi nhu cầu thiết yếu vì hình thức.','Lập kế hoạch tuần bằng số giả định, giải thích ưu tiên và phương án khi phát sinh một khoản cần thiết.',`
Có 200 nghìn, dự chi 120 và tiết kiệm 30. Còn tối đa bao nhiêu cho khoản khác?|50 nghìn|80 nghìn|350 nghìn
Khoản cần nên ưu tiên trước khoản nào?|Khoản muốn không thiết yếu|Mọi bữa ăn|Đồ học đang thiếu
Vì sao cần khoản dự phòng?|Ứng phó phát sinh phù hợp|Để chi ngẫu nhiên hết|Để không ghi sổ
Quảng cáo giảm giá có thay thế cân nhắc nhu cầu không?|Không|Có|Chỉ nếu đếm ngược
Chi vượt kế hoạch nên làm gì?|Xem nguyên nhân và điều chỉnh|Giấu khoản chi|Vay tùy ý
Kế hoạch cần mốc thời gian để làm gì?|Theo dõi thu chi trong phạm vi rõ|Tăng tiền tự động|Xóa mọi phát sinh
Thu nhập chưa chắc chắn nên tính thế nào?|Thận trọng và không coi đã có|Chi trước tất cả|Bỏ mọi khoản cần
Ghi số chi thực tế cần gì?|Trung thực và đầy đủ|Sửa cho đẹp|Chỉ ghi khoản nhỏ
Mua nhiều đồ trùng không dùng có vấn đề gì?|Lãng phí và giảm nguồn cho việc cần|Luôn tiết kiệm vì nhiều|Không ảnh hưởng
Cùng người thân lập kế hoạch nên thế nào?|Trao đổi nhu cầu và ưu tiên|Ép một người theo mọi ý mình|Công khai mọi dữ liệu riêng
`);
add(8,'Phòng ngừa tai nạn vũ khí, cháy, nổ và các chất độc hại','Nhận diện vật nổ, nguồn cháy và chất lạ cần tránh chạm, thử hoặc mang về. Giữ khoảng cách, rời nguy cơ và báo người có trách nhiệm; dùng thiết bị đúng hướng dẫn, không tự chế vũ khí hay trộn hóa chất.','Lập bảng nguy cơ trong tình huống giả định và lời báo an toàn; không thao tác vật thật nguy hiểm.',`
Thấy vật giống đạn cũ nên làm gì?|Tránh xa và báo người có trách nhiệm|Mang về|Đập thử
Ngửi thấy khí gas bất thường nên tránh việc gì?|Tạo lửa hoặc bật công tắc gần nguồn rò|Rời nguy cơ an toàn|Báo người có trách nhiệm
Chai không nhãn có nên nếm để nhận biết không?|Không|Có|Chỉ một giọt
Sạc điện bằng dây hỏng có rủi ro gì?|Chập cháy và điện giật|Luôn tiết kiệm hơn|Không có rủi ro
Trộn chất tẩy lạ để mạnh hơn có phù hợp không?|Không|Có|Chỉ khi mở nhạc
Lối thoát bị chặn đồ cần làm gì?|Báo và khắc phục qua người phụ trách|Mặc kệ|Chặn thêm
Bạn rủ tự chế vật nổ nên ứng xử gì?|Từ chối và báo nguy cơ|Thử một lần|Giữ kín
Hóa chất cần bảo quản thế nào?|Đúng nhãn và nơi phù hợp, tránh trẻ nhỏ|Trong chai nước uống không nhãn|Cạnh thức ăn tùy ý
Khi cháy nguy hiểm, ưu tiên gì?|Thoát an toàn và báo hỗ trợ|Lấy mọi đồ|Nấp không ai biết
Học phòng ngừa có cần biết chế tạo vũ khí không?|Không|Có bắt buộc|Chỉ cần xem mạng
`);
add(8,'Quyền và nghĩa vụ lao động của công dân','Lao động tạo giá trị cho cá nhân và xã hội; người lao động có quyền và nghĩa vụ theo quy định, cần thỏa thuận minh bạch, an toàn và tôn trọng. Lao động chưa thành niên có bảo vệ riêng; không suy tuổi hay điều kiện pháp lí từ lời rủ rê.','Phân tích lời mời làm thêm giả định, liệt kê thông tin cần kiểm tra và người lớn hoặc cơ quan phù hợp để hỏi.',`
Lao động có ý nghĩa gì?|Tạo giá trị và phát triển năng lực|Chỉ để có tiền bất chấp|Không liên quan cộng đồng
Lời mời làm việc mập mờ cần gì?|Kiểm tra điều kiện và tìm tư vấn phù hợp|Nhận ngay|Gửi giấy tờ tùy ý
Thỏa thuận công việc nên rõ điều gì?|Nhiệm vụ, thời gian, quyền lợi và trách nhiệm|Chỉ lời hứa miệng hấp dẫn|Chỉ ảnh quảng cáo
An toàn lao động có phải việc phụ không?|Không|Có|Chỉ khi xảy ra tai nạn
Học sinh muốn làm thêm cần gì?|Kiểm tra quy định bảo vệ người chưa thành niên|Chỉ bạn rủ là đủ|Tự đoán tuổi được làm mọi việc
Bị yêu cầu giao giấy tờ gốc hoặc đặt cọc đáng ngờ nên làm gì?|Dừng và hỏi người có trách nhiệm|Giao ngay|Giấu gia đình
Quyền nhận thù lao gắn với điều gì?|Thỏa thuận và quy định áp dụng|Chỉ lòng tốt chủ|Không cần minh bạch
Người lao động cần trách nhiệm nào?|Thực hiện công việc hợp pháp đã thỏa thuận|Bỏ mọi an toàn|Tự ý phá tài sản
Phân biệt giới trong cơ hội làm việc có phù hợp không?|Không, cần tôn trọng bình đẳng theo quy định|Có tùy sở thích|Chỉ người ít nói bị loại
Không rõ quyền lợi bị ảnh hưởng nên tìm đâu?|Nguồn chính thức và hỗ trợ phù hợp|Tin đồn|Tự trả đũa
`);
add(9,'Sống có lí tưởng','Lí tưởng định hướng mục đích sống có ý nghĩa cho bản thân và cộng đồng. Cần chuyển giá trị thành học tập, rèn luyện và đóng góp cụ thể, biết điều chỉnh phương pháp; không đồng nhất lí tưởng với nổi tiếng hay thành công bằng mọi giá.','Viết một giá trị muốn theo đuổi, liên hệ hai hành động học tập và một việc cộng đồng vừa sức.',`
Lí tưởng sống có vai trò gì?|Định hướng mục đích và hành động|Thay mọi nỗ lực|Chỉ để được khen
Muốn giúp cộng đồng, bước phù hợp học sinh là gì?|Học và tham gia việc vừa sức có trách nhiệm|Chỉ hứa việc lớn|Bỏ học ngay không kế hoạch
Nổi tiếng có tự chứng minh lí tưởng tốt không?|Không|Có|Chỉ nếu nhiều người theo
Lí tưởng và hành động cần quan hệ nào?|Nhất quán qua việc cụ thể|Không liên quan|Chỉ lời nói đủ
Gặp trở ngại nên làm gì?|Xem lại cách thực hiện và tìm hỗ trợ|Bỏ mọi giá trị|Làm sai để đạt nhanh
Phát triển bản thân có mâu thuẫn đóng góp xã hội không?|Không nhất thiết|Có luôn|Chỉ chọn một
Mục tiêu gây hại người khác có phải lí tưởng đáng theo không?|Không|Có nếu mình thành công|Chỉ cần nhiều tiền
Theo đuổi giá trị cần gì?|Nỗ lực và trách nhiệm lâu dài|Chỉ cảm xúc một lần|Chỉ khẩu hiệu
Học nghề phù hợp để phục vụ xã hội thể hiện gì?|Gắn năng lực với lí tưởng|Không có mục đích|Chỉ vì bị ép
Đánh giá hành động theo lí tưởng nên dựa gì?|Giá trị và tác động thực tế|Chỉ lời khen|Chỉ độ nổi tiếng
`);
add(9,'Khoan dung','Khoan dung là tôn trọng, thấu hiểu và tạo cơ hội sửa sai phù hợp, không nuôi thù hằn. Khác dung túng sai trái hoặc bỏ an toàn; có thể tha thứ mà vẫn giữ ranh giới và yêu cầu trách nhiệm.','Phân tích một lỗi trong quan hệ bạn bè giả định, đề xuất cách sửa và ranh giới tôn trọng cho các bên.',`
Bạn nhận lỗi và sửa việc làm hỏng đồ, nên ứng xử gì?|Ghi nhận và tạo cơ hội phù hợp|Nhắc lỗi để làm nhục mãi|Phá đồ trả đũa
Khoan dung có nghĩa bỏ qua mọi bạo lực không?|Không|Có|Chỉ trong nhóm thân
Tha thứ có cần từ bỏ ranh giới an toàn không?|Không|Có|Chỉ nếu người kia đòi
Hiểu hoàn cảnh giúp gì?|Đánh giá nhân văn hơn|Xóa trách nhiệm mọi hành vi|Chứng minh mọi sai đều đúng
Bạn khác quan điểm nên làm gì?|Lắng nghe và trao đổi tôn trọng|Xúc phạm|Ép đồng ý
Bản thân lỡ sai nên làm gì?|Nhận lỗi và sửa, không dán nhãn mình|Giấu mãi|Tự cho mình vô giá trị
Khoan dung khác dung túng ở đâu?|Vẫn phân biệt đúng sai và yêu cầu sửa|Không có khác biệt|Luôn che giấu
Người bị hại có bị buộc tha thứ ngay không?|Không|Có|Chỉ vì số đông muốn
Lỗi đã sửa có nên dùng để chế giễu liên tục không?|Không|Có|Chỉ trên mạng
Cơ hội sửa sai nên gắn gì?|Hành động khắc phục và trách nhiệm|Chỉ lời hứa không cần làm|Không cần tôn trọng
`);
add(9,'Tích cực tham gia các hoạt động cộng đồng','Hoạt động cộng đồng hướng nhu cầu chung, cần tự nguyện phù hợp khả năng, phối hợp và an toàn. Tìm nhu cầu thật, kế hoạch rõ, tôn trọng người được hỗ trợ và báo cáo trung thực; không lấy ảnh thành tích thay kết quả.','Lập kế hoạch một hoạt động nhỏ gồm nhu cầu, nhiệm vụ, người phụ trách, rủi ro và cách đánh giá.',`
Trước tổ chức giúp cộng đồng cần làm gì?|Tìm nhu cầu thực tế|Chỉ chọn ảnh đẹp|Hứa mọi việc
Phân công nên dựa gì?|Khả năng và điều kiện tham gia|Chỉ người nổi tiếng|Ép mọi người giống nhau
Hoạt động vượt sức học sinh cần gì?|Người phụ trách và hỗ trợ phù hợp|Tự làm bất chấp|Giấu rủi ro
Chụp người được giúp cần lưu ý gì?|Sự đồng ý và phẩm giá|Cứ đăng mọi ảnh|Càng riêng tư càng thu hút
Đánh giá kết quả nên dựa gì?|Việc hoàn thành và tác động thực tế|Chỉ số ảnh|Số liệu bịa
Bạn góp ít nhưng đúng khả năng có nên bị chê không?|Không|Có|Chỉ người góp tiền nhiều mới được trọng
Dọn rác nguy hiểm cần gì?|Hướng dẫn, dụng cụ và đơn vị xử lí phù hợp|Nhặt mọi thứ tay trần|Đốt tại chỗ
Kế hoạch thay đổi thời tiết nên làm gì?|Điều chỉnh để bảo đảm an toàn|Cố bất chấp|Báo đã làm dù chưa
Tham gia tích cực có nghĩa giành mọi việc không?|Không, cần hợp tác|Có|Chỉ mình được quyết
Sau hoạt động cần gì?|Rút kinh nghiệm và bàn duy trì|Bỏ mọi phản hồi|Chỉ tuyên bố thành công
`);
add(9,'Khách quan và công bằng','Khách quan dựa sự việc, bằng chứng và nhiều phía; công bằng áp tiêu chí phù hợp, không thiên vị. Công bằng không luôn là chia giống nhau bất kể nhu cầu; cần minh bạch, lắng nghe và sửa quyết định khi có căn cứ mới.','Phân tích một tình huống phân công hoặc đánh giá nhóm, đề xuất tiêu chí công khai và cách kiểm tra thiên vị.',`
Chấm phần việc nên dựa gì?|Tiêu chí và đóng góp thực tế|Chỉ quan hệ thân|Chỉ ai nói to
Khách quan đòi hỏi điều gì?|Xem bằng chứng và nhiều phía|Chỉ tin người mình thích|Theo cảm xúc tức giận
Công bằng có luôn là chia giống nhau bất kể nhu cầu không?|Không|Có|Chỉ cần cùng màu
Bạn thân vi phạm cần xử lí thế nào?|Theo tiêu chí phù hợp như các bạn khác|Luôn miễn|Đổ lỗi người khác
Chưa nghe bên còn lại nên làm gì?|Tìm hiểu thêm trước kết luận|Kết tội ngay|Chỉ chọn theo số đông
Tiêu chí công khai giúp gì?|Giảm tùy tiện và thiên vị|Không cần kiểm tra|Bảo đảm không bao giờ sai
Bạn có khó khăn tiếp cận cần hỗ trợ riêng có thể công bằng không?|Có để tạo cơ hội phù hợp|Không vì mọi người phải giống hệt|Chỉ khi nổi tiếng
Có bằng chứng mới nên làm gì?|Xem xét và sửa nhận định nếu cần|Giữ sai để khỏi mất mặt|Giấu đi
Định kiến ngoại hình có giúp đánh giá khách quan không?|Không|Có|Chỉ khi nhìn rõ
Góp ý quyết định thiếu công bằng nên thế nào?|Nêu căn cứ và đề nghị xem lại tôn trọng|Đe dọa|Bịa thông tin
`);
add(9,'Bảo vệ hòa bình','Hòa bình gắn an toàn, tôn trọng và giải quyết bất đồng không bạo lực. Bảo vệ hòa bình thể hiện từ đối thoại, hợp tác, phản đối kích động thù hận và tôn trọng quyền; không đồng nghĩa im lặng trước hành vi gây hại.','Xây dựng cách đối thoại cho một bất đồng giả định và sản phẩm truyền thông hòa bình không dùng thông tin bịa.',`
Giải quyết bất đồng phù hợp hòa bình là gì?|Đối thoại tôn trọng và tìm giải pháp|Dùng bạo lực|Kích động thù hận
Hòa bình có chỉ là không nghe tiếng súng không?|Không, còn an toàn và quan hệ tôn trọng|Có hoàn toàn|Chỉ là tên một nơi
Tin kích động ghét cả dân tộc cần xử lí gì?|Không lan truyền, kiểm tra và phản đối phù hợp|Chia ngay|Coi mọi người đều có lỗi
Bảo vệ hòa bình có nghĩa chấp nhận mọi bạo lực không?|Không|Có|Chỉ cần im lặng
Học sinh góp phần bằng việc nào?|Ứng xử không bạo lực và hợp tác|Đánh bạn để răn|Chế giễu khác biệt
Khi hai bên đang nóng nên ưu tiên gì?|Giảm căng thẳng và tìm hỗ trợ an toàn|Kích động thêm|Quay để hùa theo
Tôn trọng quyền người khác hỗ trợ gì?|Quan hệ ổn định và hòa bình|Làm mọi người giống nhau|Bỏ mọi trách nhiệm
Truyền thông hòa bình cần thông tin thế nào?|Có căn cứ và không gây thù hận|Bịa để gây xúc động|Đổ lỗi tập thể
Hợp tác quốc tế có thể góp gì?|Hiểu biết và giải quyết vấn đề chung|Xóa mọi văn hóa|Không cần trao đổi
Hành vi nào trái tinh thần hòa bình?|Đe dọa và xúc phạm để ép ý mình|Lắng nghe|Tìm giải pháp công bằng
`);
add(9,'Quản lí thời gian hiệu quả','Quản lí thời gian là xác định ưu tiên, ước lượng, sắp lịch và đánh giá. Cần cân bằng nhiệm vụ, nghỉ và dự phòng; không chỉ nhồi nhiều việc. Điều chỉnh khi phát sinh dựa mức cần và khả năng, tránh trì hoãn hoặc đa nhiệm gây sai.','Theo dõi một ngày giả định, lập lịch có ưu tiên, nghỉ và khoảng dự phòng, nêu cách xử lí việc phát sinh.',`
Việc cần làm gấp và quan trọng nên gì?|Ưu tiên kế hoạch phù hợp|Trì hoãn mọi lúc|Bỏ để làm việc dễ
Lịch kín không nghỉ có hạn chế gì?|Dễ quá tải và thiếu dự phòng|Luôn hiệu quả nhất|Không ảnh hưởng
Ước lượng thời gian giúp gì?|Sắp việc thực tế|Tạo thêm giờ trong ngày|Không cần bắt đầu
Mạng xã hội làm lệch lịch nên làm gì?|Giới hạn và điều chỉnh thói quen|Mặc kệ|Bịa đã học xong
Việc lớn nên chia thế nào?|Bước nhỏ có mốc rõ|Không có hạn|Làm tất cả phút cuối
Phát sinh việc cần thiết nên làm gì?|Xem lại ưu tiên và báo người liên quan|Giấu mọi chậm trễ|Cố làm đồng thời bất chấp
Tự đánh giá thời gian dựa gì?|Việc đã thực hiện và kết quả|Chỉ cảm giác bận|Chỉ số ứng dụng cài
Đa nhiệm có luôn tiết kiệm thời gian không?|Không, có thể giảm tập trung|Có luôn|Chỉ cần mở nhiều màn hình
Nghỉ phù hợp có vai trò gì?|Phục hồi và giữ hiệu quả|Luôn là lãng phí|Thay toàn bộ nhiệm vụ
Quản lí thời gian cần điều chỉnh theo gì?|Nhu cầu, sức khỏe và tình huống|Chỉ lịch người khác|Chỉ số đông
`);
add(9,'Thích ứng với thay đổi','Thích ứng là nhận diện thay đổi, điều chỉnh suy nghĩ và cách làm phù hợp nhưng vẫn giữ giá trị và an toàn. Chấp nhận cảm xúc, tìm thông tin, hỗ trợ và từng bước luyện mới; không buộc mình phải ổn ngay hoặc theo mọi áp lực.','Phân tích tình huống chuyển lớp hoặc đổi lịch giả định, lập bước thích ứng và kênh hỗ trợ.',`
Chuyển lớp thấy lo là điều nên xử lí thế nào?|Ghi nhận cảm xúc và tìm cách làm quen|Tự chê yếu|Giấu mọi khó khăn mãi
Thay đổi lịch học cần làm gì?|Cập nhật kế hoạch|Giữ lịch cũ bất chấp|Bỏ mọi nhiệm vụ
Thích ứng có nghĩa chấp nhận việc nguy hiểm không?|Không|Có|Chỉ vì nhóm yêu cầu
Thông tin rõ về thay đổi giúp gì?|Giảm mơ hồ và chọn hành động|Bảo đảm không có cảm xúc|Thay mọi luyện tập
Kĩ năng mới khó nên bắt đầu gì?|Bước nhỏ và hỗ trợ phù hợp|Bỏ ngay|Đòi làm giỏi tức thì
Xin giúp khi thay đổi có trái tự chủ không?|Không|Có|Chỉ người lớn được hỏi
Không thể kiểm soát mọi việc nên tập trung đâu?|Điều mình có thể làm và nguồn hỗ trợ|Chỉ trách bản thân|Đổ mọi lỗi người khác
Bạn thích ứng chậm nên ứng xử gì?|Tôn trọng nhịp và hỗ trợ|Chế giễu|Ép phải vui ngay
Giữ giá trị trung thực khi môi trường đổi thể hiện gì?|Thích ứng có nguyên tắc|Cứng nhắc mọi lúc|Không biết đổi mới
Đánh giá thích ứng nên nhìn gì?|Tiến bộ và cách giải quyết qua thời gian|Chỉ một ngày đầu|Chỉ so người nhanh nhất
`);
add(9,'Tiêu dùng thông minh','Tiêu dùng thông minh dựa nhu cầu, ngân sách, chất lượng, thông tin và tác động. So tổng chi phí, kiểm tra nguồn bán, nhãn và điều kiện đổi trả; tránh áp lực quảng cáo, bảo vệ dữ liệu thanh toán và lưu chứng từ phù hợp.','So sánh hai sản phẩm giả định theo nhu cầu, giá cuối, độ bền và điều kiện sử dụng; giải thích lựa chọn.',`
Trước mua cần xác định gì?|Nhu cầu và ngân sách|Chỉ người nổi tiếng quảng cáo|Chỉ hộp đẹp
Giá cuối gồm điều gì cần kiểm tra?|Giá hàng và phí liên quan|Chỉ giá gạch ngang|Chỉ phần giảm
Quảng cáo hứa hiệu quả tuyệt đối nên làm gì?|Kiểm tra nguồn và bằng chứng|Tin ngay|Mua nhiều
Người bán lạ xin mã thanh toán bí mật nên làm gì?|Không cung cấp|Gửi ngay|Đăng công khai
Món rẻ nhưng nhanh hỏng cần cân nhắc gì?|Chi phí sử dụng và độ bền|Chỉ giá ban đầu|Chỉ màu
Lưu hóa đơn có ích gì?|Đối chiếu và yêu cầu hỗ trợ phù hợp|Tăng giá trị hàng tự động|Thay kiểm tra sản phẩm
Mua theo trào lưu dù không cần có rủi ro gì?|Lãng phí và vượt ngân sách|Luôn tiết kiệm|Không ảnh hưởng
Nhãn hàng cần xem gì?|Thông tin phù hợp như thành phần và hướng dẫn|Chỉ ảnh đẹp|Chỉ màu chữ
Đánh giá trên mạng có nên tin mọi bài không?|Không, cần xem độ tin cậy và bối cảnh|Có luôn|Chỉ bài nhiều biểu tượng
Tiêu dùng có trách nhiệm còn xét gì?|Rác thải và tác động phù hợp|Chỉ sở thích tức thì|Không cần quan tâm sau mua
`);
add(9,'Vi phạm pháp luật và trách nhiệm pháp lí','Vi phạm pháp luật và trách nhiệm pháp lí cần được xác định theo quy định, sự việc và chủ thể có thẩm quyền. Không phải mọi việc sai đều cùng loại hay cùng trách nhiệm; phân biệt với trách nhiệm đạo đức, không tự kết tội hoặc đoán mức phạt.','Phân tích tình huống giả định, tách dữ kiện, điều chưa biết và nguồn pháp luật cần tra; đề xuất cách tìm hỗ trợ.',`
Có nên tự kết luận tội từ một clip cắt ngắn không?|Không, cần xác minh và thẩm quyền|Có|Chỉ nếu nhiều người chia sẻ
Trách nhiệm pháp lí được xác định dựa gì?|Quy định và tình tiết theo thẩm quyền|Chỉ cảm xúc|Chỉ tin đồn
Một hành vi thiếu lịch sự có luôn cùng loại vi phạm hình sự không?|Không|Có|Chỉ khi bị chê
Tìm mức xử lí cụ thể cần gì?|Văn bản hiện hành và tư vấn phù hợp|Đoán theo bài cũ|Chọn số người thích
Người bị nghi sai vẫn cần được gì?|Tôn trọng quyền và quy trình phù hợp|Bêu tên tùy ý|Đe dọa
Bồi thường và xin lỗi có tự xóa mọi trách nhiệm pháp lí không?|Không thể kết luận như vậy|Có mọi trường hợp|Chỉ nếu người quen
Thấy hành vi nguy hiểm nên làm gì?|Giữ an toàn và báo qua kênh phù hợp|Tự xử bằng bạo lực|Lan tin chưa kiểm chứng
Dữ kiện thiếu về chủ thể có thể ảnh hưởng kết luận không?|Có|Không|Chỉ cần biết tên
Trách nhiệm đạo đức và pháp lí có hoàn toàn giống nhau không?|Không|Có|Cùng mọi cách xử lí
Thái độ đúng với pháp luật là gì?|Tìm hiểu và thực hiện, không tùy tiện suy diễn|Chỉ nhớ số phạt bịa|Chỉ tránh bị thấy
`);
add(9,'Quyền tự do kinh doanh và nghĩa vụ nộp thuế','Tự do kinh doanh được thực hiện trong phạm vi và điều kiện pháp luật, đi cùng trách nhiệm với khách hàng và xã hội. Thuế là nghĩa vụ theo quy định; cần kê khai trung thực và tra nguồn hiện hành, không tự đoán thuế suất hay hướng dẫn trốn tránh.','Lập danh sách thông tin cần kiểm tra cho một ý tưởng kinh doanh giả định, gồm sản phẩm, an toàn, khách hàng và nghĩa vụ pháp lí.',`
Tự do kinh doanh có nghĩa được bán mọi thứ không?|Không, phải theo phạm vi và điều kiện pháp luật|Có|Chỉ cần có người mua
Thông tin hàng bán cần thế nào?|Trung thực và phù hợp quy định|Phóng đại bất chấp|Giấu mọi hạn chế
Nghĩa vụ thuế cần căn cứ gì?|Quy định hiện hành áp dụng|Số tự đoán|Tin nhắn vô danh
Thuế có vai trò chung nào?|Góp nguồn lực cho hoạt động và dịch vụ công|Chỉ tiền thưởng cá nhân|Không liên quan cộng đồng
Kê khai sai để giảm thuế có phù hợp không?|Không|Có nếu ít tiền|Chỉ nếu không ai biết
Một hoạt động cần điều kiện chuyên ngành nên làm gì?|Kiểm tra và đáp ứng trước thực hiện|Bỏ qua|Đổi tên là đủ
Khách hàng cần được tôn trọng quyền nào?|Thông tin và giao dịch hợp pháp phù hợp|Bị lừa nếu không hỏi|Không có quyền
Học sinh nảy ý tưởng bán hàng cần làm gì?|Trao đổi người lớn và kiểm tra quy định liên quan|Tự nhận mọi thủ tục không cần biết|Vay tiền lạ ngay
Thuế suất trong bài đăng cũ có thể dùng chắc chắn cho hiện tại không?|Không, phải kiểm tra văn bản áp dụng|Có luôn|Chỉ nếu nhiều lượt xem
Kinh doanh có trách nhiệm còn cần gì?|An toàn, trung thực và nghĩa vụ theo luật|Chỉ lợi nhuận|Chỉ quảng cáo mạnh
`);
