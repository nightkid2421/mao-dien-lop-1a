// Original practice follows the eight KNTT themes in each grade. Song lyrics and
// scores are not reproduced; performance activities use the school's licensed book audio.
import {secondaryDevelopmentBanks} from './secondary-development-year.js';
export const secondaryMusicBanks={6:{music:[]},7:{music:[]},8:{music:[]},9:{music:[]}};
const source={6:'https://olm.vn/bg/am-nhac-6/',7:'https://olm.vn/bg/am-nhac-7/',8:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-am-nhac.4492536140',9:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-am-nhac.4492562312'};
function add(g,title,baseIndex,indices,text,summary,activity){
 const original=secondaryDevelopmentBanks[g].music[baseIndex];
 const base=indices.map(i=>original.rows[i]);
 const added=text.trim().split('\n').map(r=>r.split('|'));
 const rows=[...base,...added];
 if(rows.length!==10||rows.some(r=>r.length!==4)||new Set(rows.map(r=>r[0])).size!==10)throw Error(`Invalid music ${g}/${title}`);
 const n=secondaryMusicBanks[g].music.length+1;
 secondaryMusicBanks[g].music.push({title:`Chủ đề ${n}. ${title}`,chapter:`Âm nhạc ${g} · học kì ${n<=4?'I':'II'}`,sourceUrl:source[g],sourceUnits:[`Chủ đề ${n}`],summary,rows,activity,rubric:['Hát hoặc đọc đúng mẫu được giao, giữ nhịp','Giải thích cao độ, tiết tấu hoặc âm sắc bằng chi tiết nghe được','Phối hợp và điều chỉnh sau phản hồi; quiz không xác nhận kĩ năng biểu diễn']});
}
add(6,'Tuổi học trò',0,[0,1,2,3,4],`
Cường độ phân biệt đặc điểm nào của âm?|Mạnh và nhẹ|Cao và thấp|Dài và ngắn
Hai âm cùng cao độ, một dài một ngắn khác ở gì?|Trường độ|Tên nốt|Âm chủ bắt buộc
Bài hát về tuổi học trò nên tìm sắc thái ở đâu?|Lời, giai điệu và hướng dẫn của bản nhạc|Chỉ ảnh bìa|Chỉ số câu
Đàn piano có âm sắc giống hoàn toàn sáo trúc không?|Không, nguồn phát âm khác nhau|Có vì cùng nốt|Chỉ khi cùng người chơi
Giới thiệu bài Con đường học trò nên phân biệt gì?|Tên bài, tác giả và cảm nhận cá nhân|Mọi cảm nhận là dữ kiện|Tên bài là tên thể loại
`,'Âm thanh âm nhạc có cao độ, trường độ, cường độ và âm sắc. Khuông có năm dòng; khóa Sol định vị nốt. Chủ đề tuổi học trò phối hợp hát, nghe piano và đọc nhạc; cảm nhận cần có chi tiết làm căn cứ.','Tập câu hát trong sách cùng giáo viên; nghe piano, ghi hai khác biệt âm sắc so với tiếng hát và đọc mẫu nhạc ngắn.');
add(6,'Cuộc sống tươi đẹp',2,[0,1,2,3,4],`
Chuỗi Latin C D E F G A B tương ứng bắt đầu bằng nốt nào?|Đô|La|Sol
Chữ F tương ứng nốt nào?|Fa|Mi|Si
Chữ B tương ứng nốt nào?|Si|Rê|Đô
Recorder phát âm chủ yếu nhờ gì?|Luồng hơi qua nhạc cụ|Búa gõ dây|Dùi gõ mặt trống
Khi thổi recorder lỗ bấm hở ngoài ý muốn thường cần sửa gì?|Độ kín ngón và thế bấm|Thổi mạnh nhất có thể|Đập nhạc cụ
`,'C D E F G A B tương ứng Đô Rê Mi Fa Sol La Si. Cao độ liên tiếp có khoảng cung khác nhau; Mi–Fa và Si–Đô là nửa cung. Recorder cần hơi đều, thế bấm đúng; nghe tác phẩm có thể mô tả chuyển động giai điệu.','Viết tên Latin bảy nốt, đọc mẫu giáo viên giao; tập thế bấm không thổi trước rồi luyện âm ngắn, vệ sinh nhạc cụ.');
add(6,'Nhớ ơn thầy cô',0,[5,6,7,8,9],`
Hát đồng âm là cách nào?|Cùng một đường giai điệu|Mọi người hát giai điệu khác nhau|Chỉ người chỉ huy hát
Hát bè cần nghe ai ngoài giọng mình?|Các bè và nhịp chung|Chỉ người đứng sau|Không cần nghe
Nhịp 4/4 có phách đầu thường thế nào?|Mạnh hơn các phách nhẹ|Luôn lặng|Không có phách mạnh
Hai nốt trắng có tổng vừa ô nhịp 4/4 không?|Có|Không, thiếu hai phách|Không, thừa hai phách
Hát bài biết ơn thầy cô cần thể hiện điều gì?|Sắc thái phù hợp nội dung và giai điệu|Cố đùa mọi lời|Hét to suốt bài
`,'Nhịp 4/4 có bốn phách đen; nốt trắng bằng hai đen, nốt tròn bằng bốn đen. Hát bè cần giữ đúng giai điệu riêng, nghe hòa hợp và cùng tốc độ; chọn sắc thái dựa vào nội dung bài.','Đếm nhịp 4/4, vỗ mẫu hai trắng và mẫu bốn đen; tập một câu đồng âm rồi bè đơn giản theo giáo viên.');
add(6,'Ước mơ hòa bình',3,[0,1,2,3,8],`
Bản giao hưởng thường dành cho lực lượng nào?|Dàn nhạc|Chỉ một giọng đọc|Chỉ trống đơn
Cảm nhận thông điệp hòa bình nên dựa vào gì?|Chi tiết âm nhạc và nội dung được cung cấp|Chỉ đoán theo tên tác giả|Số khán giả
Nếu bè mình bị bè khác lấn, nhóm nên làm gì?|Cân bằng âm lượng và luyện riêng rồi ghép|Ai cũng tăng âm lượng|Bỏ nhịp
Mẫu giai điệu đi lên nghĩa là gì?|Các âm có xu hướng cao dần|Nhịp luôn nhanh dần|Âm lượng luôn lớn dần
Hòa tấu nhiều nhạc cụ cần gì?|Cùng nhịp và nghe phối hợp|Mỗi người tự chọn tốc độ|Luôn chơi mạnh nhất
`,'Chủ đề kết hợp hát về ước mơ với nghe Beethoven và tìm hiểu Văn Ký, Bài ca hy vọng. Giao hưởng có dàn nhạc; cảm nhận âm nhạc phân biệt đường giai điệu, cường độ, tốc độ và ý nghĩa.','Nghe trích đoạn giáo viên chọn, ghi tác giả và ba chi tiết nghe được; thực hành hát hoặc nhạc cụ theo phân vai.');
add(6,'Giai điệu quê hương',1,[3,4,5,6,7],`
Khèn thuộc nhóm nhạc cụ nào theo cách phát âm?|Hơi|Dây kéo|Phím dây
Sáo trúc thường làm từ gì?|Ống trúc hoặc tre|Dây đồng xoắn|Mặt da
Hòa tấu nhạc cụ dân tộc có đặc điểm gì?|Nhiều âm sắc phối hợp|Chỉ tiếng hát một người|Không có cao độ
Khi học dân ca cần tôn trọng điều gì?|Làn điệu, ngôn ngữ và bối cảnh văn hóa|Tự đổi nguồn gốc|Chỉ hát nhanh
Một cảm nhận có căn cứ về dân ca là gì?|Chỉ ra nhịp điệu hoặc âm sắc đã nghe|Khẳng định mọi vùng giống nhau|Chỉ nói vì nhiều lượt xem
`,'Gõ phách giữ nền đều, gõ tiết tấu bám dài ngắn lời ca. Chủ đề quê hương có dân ca và hòa tấu nhạc cụ dân tộc; khèn, sáo trúc là nhạc cụ hơi. Tôn trọng nguồn gốc và nêu cảm nhận từ âm nhạc.','Học dân ca theo mẫu được phép; so sánh gõ phách với tiết tấu, nghe khèn và sáo để mô tả âm sắc.');
add(6,'Mẹ trong trái tim em',2,[3,4,5,6,7],`
Một cung bằng mấy nửa cung?|2|3|4
Từ Mi lên Fa tự nhiên có cần vượt một cung không?|Không, chỉ nửa cung|Có, hai cung|Luôn ba cung
Brahms được giới thiệu với tác phẩm nào trong chủ đề?|Lullaby|Bài ca hy vọng|Nhạc rừng
Tính chất bài hát ru thường gợi cách thể hiện nào?|Êm, liền và phù hợp nhịp|Mạnh tối đa mọi nốt|Ngắt mọi âm tiết
Đọc mẫu nhạc có nửa cung cần chú ý gì?|Khoảng cao độ chính xác giữa hai nốt|Chỉ độ to|Chỉ tên người đọc
`,'Cung và nửa cung đo khoảng cao độ; dấu thăng, giáng thay đổi nửa cung, dấu bình hủy tác dụng theo phạm vi. Chủ đề về mẹ kết hợp hát, đọc nhạc và nghe Lullaby của Brahms với tính chất dịu dàng.','Xác định hai nửa cung trên gam Đô trưởng; hát câu nhạc theo sắc thái bài ru, không ép giọng ngoài âm vực.');
add(6,'Âm nhạc nước ngoài',2,[0,1,2,5,6],`
Các bậc âm chuyển hóa được tạo bằng gì?|Thay đổi bậc cơ bản bằng dấu hóa|Chỉ đổi lời ca|Chỉ đổi nhịp
Fa thăng so với Fa tự nhiên cao hơn bao nhiêu?|Nửa cung|Một cung|Hai cung
Si giáng so với Si tự nhiên thấp hơn bao nhiêu?|Nửa cung|Một cung rưỡi|Không thay đổi
Nghe bài nước ngoài khi chưa hiểu lời vẫn có thể nhận xét gì?|Âm sắc, nhịp độ và sắc thái|Chắc chắn mọi ý nghĩa lời|Tiểu sử mọi người hát
Học lời hát ngôn ngữ khác cần làm gì?|Nghe mẫu, phát âm chậm và hiểu nội dung được giải thích|Tự đoán mọi âm|Hát nhanh để giấu lỗi
`,'Kí hiệu âm Latin và dấu hóa dùng để đọc nhạc. Chủ đề nước ngoài rèn nghe giai điệu, cách phát âm và sắc thái; khi chưa hiểu lời, chỉ nêu những gì nghe được và nội dung đã được giải thích.','Đọc mẫu có Fa thăng, Si giáng; nghe tác phẩm trong học liệu hợp lệ và ghi điều nghe thấy, điều còn cần tìm hiểu.');
add(6,'Bác Hồ với thiếu nhi',1,[0,1,2,8,9],`
Giới thiệu ca khúc cần ghi đúng điều gì?|Tên tác phẩm và tác giả đã xác minh|Chỉ người đăng clip|Chỉ số lượt nghe
Chủ đề Bác Hồ với thiếu nhi gắn thông điệp nào?|Tình cảm, biết ơn và trách nhiệm phù hợp lứa tuổi|Chỉ tranh giải|Chỉ quảng cáo
Khi biểu diễn tập thể nên thống nhất gì trước?|Nhịp vào, sắc thái và kết thúc|Mỗi người kết thúc tùy ý|Ai hát lớn nhất
Sau biểu diễn, phản hồi hữu ích nên thế nào?|Nêu chi tiết đúng và điều có thể sửa|Chê ngoại hình|Chỉ nói hay hoặc dở
Sáng tạo động tác phụ họa cần phù hợp gì?|Nhịp, lời và không gian an toàn|Càng mạnh bất chấp bạn|Không cần nội dung
`,'Hát cần tư thế tự nhiên, hơi theo câu và phát âm rõ. Chủ đề kết hợp ca khúc về Bác Hồ, nghe và tìm hiểu tác phẩm; biểu diễn nhóm có kế hoạch vào, chuyển và kết, nhận xét dựa trên tiêu chí.','Chuẩn bị tiết mục theo sách với giáo viên; lưu nhận xét về giai điệu, nhịp, lời và phối hợp, ghi một điều cần luyện thêm.');
add(7,'Ngày khai trường',2,[0,1,2,3,4],`
Nhịp lấy đà cần bắt đầu bằng cách nào?|Đếm trước số phách cần thiết|Hát ngay không đếm|Luôn vào phách mạnh
Bài Khai trường gắn với không khí nào?|Bắt đầu năm học|Lễ hội mùa gặt bắt buộc|Chỉ một cuộc đua
Nhạc sĩ gắn với Tuổi đời mênh mông là ai?|Trịnh Công Sơn|Hoàng Việt|Văn Ký
Chuẩn bị hát ở trường nên làm gì để bảo vệ giọng?|Khởi động giọng vừa sức, không gào|Hét để mở giọng|Nhịn thở thật lâu
Khi đọc nhạc mới, nên tách luyện gì trước khi ghép?|Cao độ và tiết tấu|Chỉ tên bài|Chỉ chữ kí
`,'Ô nhịp lấy đà chưa đủ phách và cần đếm chuẩn bị. Chủ đề khai trường kết hợp hát, đọc nhạc và tìm hiểu Trịnh Công Sơn; nhịp độ và sắc thái là hai yêu cầu khác nhau khi thể hiện.','Đếm nhịp chuẩn bị, hát mẫu có lấy đà dưới hướng dẫn; giới thiệu một thông tin có nguồn về nhạc sĩ và tác phẩm.');
add(7,'Môi trường xanh',1,[3,4,5,6,8],`
Ca khúc Nhạc rừng được giới thiệu gắn với ai?|Hoàng Việt|Chopin|Brahms
Âm sắc nhạc cụ gỗ và dây khác nhau chủ yếu do gì?|Nguồn âm và cách tạo âm|Chỉ tên bài|Chỉ số nốt
Thể hiện bài về môi trường cần chọn sắc thái theo gì?|Nội dung, giai điệu và chỉ dẫn|Luôn hét thật mạnh|Chỉ tên người nghe
Nghe tác phẩm về tiếng chim, nhận xét nào có căn cứ?|Nêu mẫu âm hoặc nhịp gợi hình ảnh đã nghe|Khẳng định mọi loài chim trong bản nhạc|Đoán theo số lượt xem
Dùng nhạc cụ trong nhóm cần thống nhất gì?|Cách vào nhịp và âm lượng|Mỗi người tự chọn tốc độ|Chỉ nhạc cụ đắt tiền
`,'Chủ đề môi trường xanh kết hợp ca khúc, nghe tác phẩm gợi thiên nhiên và tìm hiểu Hoàng Việt. Âm sắc, cao độ, nhịp và cường độ giúp người nghe hình dung; cảm nhận phải gắn chi tiết âm nhạc.','Nghe Nhạc rừng hoặc trích đoạn giáo viên chọn hợp lệ; ghi hai chi tiết gợi thiên nhiên và tập đệm mẫu tiết tấu.');
add(7,'Thầy cô và mái trường',0,[5,6,7,8,9],`
Dấu quay lại chỉ dẫn điều gì?|Đường đi khi thực hiện lại đoạn nhạc|Đổi tên nốt tự do|Xóa mọi lời ca
Khung thay đổi giúp phần kết thế nào khi lặp?|Dùng phần kết tương ứng từng lần|Luôn hát đồng thời cả hai khung|Không ảnh hưởng thực hiện
Ca khúc về thầy cô cần phát âm thế nào?|Rõ lời và phù hợp sắc thái|Nuốt mọi phụ âm|Cố hát nhanh hơn nhạc
Nhận biết thể loại ca khúc có thể dựa vào gì?|Nội dung, tính chất và cách thể hiện|Chỉ cỡ chữ|Chỉ tên người đăng
Hai bè lệch nhau cần luyện lại thế nào?|Tách bè, giữ nhịp rồi ghép|Tăng âm lượng từng bè|Bỏ mọi nốt dài
`,'Dấu nhắc lại, quay lại và khung thay đổi quy định trình tự thực hiện. Dấu nối cộng trường độ các nốt cùng cao độ. Hát chủ đề thầy cô cần rõ lời và phối hợp; nhận xét thể loại có căn cứ.','Vẽ sơ đồ đường đi của bản nhạc có lặp và hai khung; tập bài hát với điểm vào và kết thúc thống nhất.');
add(7,'Giai điệu quê hương',1,[0,1,2,3,7],`
Dân ca Lí kéo chài gắn với hoạt động nào qua tên gọi?|Lao động kéo chài|Chỉ hành quân|Chỉ đi học
Khi hát dân ca cần chú ý điều gì ngoài nốt nhạc?|Ngôn ngữ và cách nhả chữ đặc trưng|Chỉ âm lượng|Chỉ chiều dài bản nhạc
Recorder thuộc nhóm phát âm chủ yếu bằng gì?|Hơi thổi|Dùi gõ|Vĩ kéo
Muốn tìm nguồn gốc dân ca nên dùng gì?|Tư liệu có tác giả hoặc nguồn văn hóa tin cậy|Chỉ bình luận ẩn danh|Đoán theo giọng bạn
Phân biệt hai dân ca nên nhận xét gì?|Làn điệu, nhịp và bối cảnh biểu diễn|Xếp vùng này hơn vùng kia|Chỉ độ nổi tiếng
`,'Đơn ca, song ca, tốp ca khác về lực lượng thể hiện. Ca khúc và dân ca có nội dung, tính chất, ngôn ngữ riêng; nhịp độ thể hiện tốc độ. Chủ đề quê hương kết hợp hát dân ca, đọc nhạc và nhạc cụ.','Hát mẫu dân ca theo phát âm giáo viên hướng dẫn; so sánh hai bản nghe hợp lệ và ghi nguồn gốc đã xác minh.');
add(7,'Nhịp điệu mùa xuân',0,[0,1,2,3,4],`
Một nốt trắng và một nốt đen có tổng bao nhiêu phách đen?|3|2|4
Dấu nối khác dấu luyến ở điểm nào về cao độ?|Nối các nốt cùng cao độ để cộng trường độ|Luôn nối khác cao độ|Chỉ để trang trí
Cồng chiêng Tây Nguyên thường phát âm bằng cách nào?|Gõ|Thổi qua ống|Gảy dây
Đàn t’rưng thường dùng vật liệu nào?|Tre hoặc nứa|Dây đồng bắt buộc|Da trống
Khi gõ mẫu có chấm dôi, cần kiểm tra gì?|Tỉ lệ dài ngắn và tổng phách|Chỉ độ lớn tiếng gõ|Chỉ tên mẫu
`,'Nhịp ba phách và các dấu tăng trường độ hỗ trợ đọc nhạc mùa xuân. Chấm dôi tăng nửa giá trị nốt gốc; dấu nối cộng trường độ. Cồng chiêng và đàn t’rưng có chất liệu, âm sắc gắn văn hóa Tây Nguyên.','Vỗ hai mẫu có chấm dôi và dấu nối; nghe cồng chiêng, đàn t’rưng, nêu khác biệt âm sắc có căn cứ.');
add(7,'Âm nhạc nước ngoài',2,[2,3,4,5,6],`
Contrabass thường có âm vực so với cello thế nào?|Trầm hơn|Cao hơn hoàn toàn mọi trường hợp|Không có cao độ
Cello thường phát âm bằng cách nào?|Kéo vĩ trên dây hoặc gảy dây|Thổi dăm kép|Gõ thanh đá
Khi gặp kí hiệu piano về cường độ, nên hát thế nào?|Nhẹ|Nhanh nhất|Không phát âm mọi nốt
Mạnh dần có nhất thiết phải nhanh dần không?|Không|Luôn có|Chỉ khi hát nước ngoài
Học bài Santa Lucia nên xử lí từ chưa biết thế nào?|Nghe mẫu và tìm giải thích phát âm, nghĩa|Tự đổi mọi từ|Chỉ bắt chước thật nhanh
`,'Thuật ngữ tốc độ khác kí hiệu cường độ; mạnh dần không đồng nghĩa nhanh dần. Cello, contrabass thuộc dây kéo với âm vực khác nhau. Chủ đề nước ngoài phối hợp hát, nhạc cụ và tìm hiểu âm sắc.','Tập một câu hát ngoại ngữ theo mẫu chậm, so sánh p/f; nghe cello và contrabass trong học liệu hợp lệ.');
add(7,'Cuộc sống tươi đẹp',0,[2,3,4,5,6],`
Nhạc sĩ Tchaikovsky được giới thiệu với khúc nhạc nào?|Chèo thuyền|Bài ca hy vọng|Nhạc rừng
Một giai điệu êm nhẹ có thể thể hiện bằng gì?|Hơi đều và câu nhạc liền phù hợp|Gào mọi nốt|Ngắt tùy ý giữa âm tiết
Chơi nhạc cụ theo nhóm cần phân vai ra sao?|Giai điệu và đệm rõ ràng|Mọi người tranh giai điệu|Không cần ai giữ nhịp
Viết cảm nhận âm nhạc nên phân biệt gì?|Điều nghe được và liên tưởng cá nhân|Mọi liên tưởng là ý tác giả|Không cần chi tiết
Tự kiểm tra sau tập nên dùng bằng chứng nào?|Bản ghi được phép hoặc nhận xét theo tiêu chí|Chỉ số phút đứng hát|Chỉ lời khen
`,'Chấm dôi, dấu nối và nhịp giúp thể hiện câu nhạc liền mạch. Chủ đề cuộc sống kết hợp hát, đọc nhạc và tác phẩm của Tchaikovsky; nhận xét phân biệt chi tiết âm nhạc với liên tưởng.','Đọc mẫu có tăng trường độ, nghe Chèo thuyền theo học liệu giáo viên; viết cảm nhận kèm hai chi tiết âm nhạc.');
add(7,'Mùa hè của em',1,[6,7,8,9,4],`
Ôn tập một bài hát cần kiểm tra những mặt nào?|Cao độ, trường độ, lời và sắc thái|Chỉ hát thuộc lời|Chỉ âm lượng
Muốn tiết mục có mở đầu rõ cần làm gì?|Thống nhất nhịp chuẩn bị và tín hiệu vào|Ai sẵn sàng thì hát trước|Bỏ phần lấy đà
Khi thay nhạc cụ đệm, điều gì vẫn cần giữ?|Nhịp, cấu trúc và phù hợp giai điệu|Mọi âm lượng giữ tối đa|Không cần nghe nhau
Giới thiệu chương trình nên ghi nhận gì?|Tác phẩm, tác giả và đóng góp thực tế|Chỉ tên nhóm trưởng|Bịa nguồn nhạc
Phản hồi sau biểu diễn nên nhằm gì?|Chỉ ra cách luyện để tiến bộ|Xếp giá trị con người theo giọng|Chỉ đếm người cổ vũ
`,'Chủ đề mùa hè tổng hợp hát, nghe và nhạc cụ. Nhạc cụ có âm sắc và vai trò khác nhau; biểu diễn cần phối hợp, đúng cấu trúc và tôn trọng nguồn tác phẩm, nhận xét cụ thể để tiến bộ.','Lập chương trình ngắn gồm hát và nhạc cụ, tập theo phân vai; ghi hai điều đạt và một mục tiêu luyện hè vừa sức.');
add(8,'Chào năm học mới',0,[0,1,2,3,5],`
Các bậc gam Đô trưởng theo thứ tự nào?|Đô Rê Mi Fa Sol La Si Đô|Đô Mi Fa La Si Rê Sol|La Đô Mi Sol Si Rê Fa
Trong gam trưởng, khoảng nửa cung nằm giữa những bậc nào?|III–IV và VII–VIII|I–II và II–III|Mọi hai bậc
Gam khác giọng ở điểm nào?|Gam là chuỗi âm; giọng tổ chức quanh âm chủ|Hai từ luôn chỉ âm lượng|Gam là lời bài hát
Hát chào năm mới cần căn cứ gì để chọn sắc thái?|Tính chất giai điệu, lời và chỉ dẫn|Chỉ trang phục|Chỉ sở thích cá nhân
Đọc nhạc có nốt âm chủ giúp gì?|Tạo điểm tựa cao độ của giọng|Bỏ nhu cầu giữ nhịp|Tự đổi mọi nốt
`,'Gam trưởng có các nửa cung giữa bậc III–IV, VII–VIII; Đô trưởng không có dấu hóa hóa biểu. Hát và đọc nhạc cần giữ cao độ, nhịp, sắc thái; âm chủ tạo điểm tựa của giọng.','Đọc gam Đô trưởng, chỉ vị trí nửa cung; tập câu hát và bài đọc nhạc số 1 theo mẫu giáo viên.');
add(8,'Tôi yêu Việt Nam',0,[6,7,8,9,4],`
Một bản phối nhạc cụ nên cân nhắc gì?|Âm vực và vai trò của từng nhạc cụ|Chỉ giá mua|Ai cũng chơi cùng âm lượng
Khi hát bài về đất nước cần thể hiện thế nào?|Theo tính chất bài và phát âm rõ|Hét mọi câu|Bỏ nốt dài
Âm sắc guitar khác kèn phím chủ yếu do gì?|Cách tạo âm và cấu tạo nhạc cụ|Chỉ người nghe|Chỉ tên bài
Ghi nguồn bản nghe nên gồm gì?|Tên bài, tác giả hoặc nguồn biểu diễn đã xác minh|Chỉ tên tài khoản tải lại|Không cần thông tin
Khi bạn giữ giai điệu, phần đệm nên làm gì?|Hỗ trợ nhịp và cân bằng âm lượng|Lấn giọng chính|Tự đổi tốc độ
`,'Chủ đề kết hợp hát về Việt Nam, nhạc cụ và dân ca quan họ. Quan họ có lối đối đáp; guitar và ukulele là dây gảy. Phối hợp âm sắc, nhịp và âm lượng làm rõ giai điệu.','Nghe quan họ từ học liệu hợp lệ, nhận xét lối đối đáp; tập phần đệm hỗ trợ bài hát và ghi nguồn.');
add(8,'Hòa ca',1,[0,1,2,3,4],`
Hợp xướng cần nhiều giọng phối hợp như thế nào?|Theo bè và nhịp thống nhất|Mỗi người tự chọn giai điệu|Luôn chỉ một người hát
Âm lượng các bè cần ra sao?|Cân bằng theo vai trò và chỉ dẫn|Bè nào cũng lớn nhất|Không cần nghe nhau
Ba móc đơn lấp đầy ô nhịp nào?|3/8|4/4|2/2
Một nốt móc đơn và một nốt đen có đủ ô 3/8 không?|Có|Không, thiếu một đen|Không, thừa hai móc đơn
Tập bè khó nên bắt đầu thế nào?|Tách bè chậm rồi ghép cùng nhịp|Ghép thật nhanh ngay|Bỏ cao độ
`,'Nhịp 3/8 có ba móc đơn một ô; nhịp 6/8 có sáu móc đơn thường nhóm hai phách lớn. Hợp xướng phối hợp nhiều giọng theo bè; tập riêng rồi ghép giúp giữ đúng cao độ và nhịp.','Vỗ mẫu 3/8, đọc bài nhạc phù hợp; tập bè ngắn và nhận xét hòa hợp, không chỉ độ lớn.');
add(8,'Biển đảo quê hương',0,[4,5,6,8,9],`
Guitar và ukulele đều thuộc nhóm nào?|Dây gảy|Kèn đồng|Trống da
Số lượng dây khác nhau có thể ảnh hưởng gì?|Âm vực và cách bấm, không quyết định giá trị nghệ thuật|Luôn làm bài hay hơn|Không cần học thế bấm
Khi nghe ca khúc về biển đảo cần nêu căn cứ cảm nhận từ đâu?|Lời được cung cấp và chi tiết âm nhạc|Chỉ ảnh đăng kèm|Chỉ số lượt chia sẻ
Hát tập thể về quê hương nên thống nhất gì?|Phát âm, nhịp và sắc thái|Ai cũng nhấn khác chỗ|Bỏ câu kết
Nhận xét nhạc cụ trong bản phối cần chú ý gì?|Âm sắc và vai trò giai điệu hoặc đệm|Chỉ màu đàn|Chỉ tên người chơi
`,'Hợp xướng phối hợp nhiều giọng, nhạc cụ có âm sắc và vai trò riêng. Chủ đề biển đảo kết hợp hát, nghe và tìm hiểu guitar, ukulele; nhận xét dựa vào âm nhạc và nội dung được cung cấp.','Giới thiệu tác phẩm được học theo nguồn, nghe guitar hoặc ukulele; tập đệm không lấn giọng hát.');
add(8,'Chào xuân',1,[2,3,4,5,8],`
Nhạc sĩ gắn với Một mùa xuân nho nhỏ trong nội dung học là ai?|Trần Hoàn|Chopin|Hoàng Việt
Nhịp 6/8 thường nhấn đầu các nhóm nào khi đếm móc đơn?|Nhóm 1–2–3 và 4–5–6|Mọi móc đơn luôn mạnh như nhau|Chỉ phách thứ 6
Một nốt trắng chấm dôi có tổng mấy móc đơn?|6|4|3
Đệm bài nhịp 6/8 nên giữ điều gì?|Nhóm phách và tốc độ ổn định|Tự đổi thành nhịp 4/4 mọi câu|Không cần nghe giai điệu
Tính chất vui tươi của bài xuân có nhất thiết phải hát rất nhanh không?|Không, theo nhịp độ và tính chất bài|Luôn phải nhanh nhất|Chỉ cần lớn tiếng
`,'Nhịp 6/8 thường có hai phách lớn, mỗi phách ba móc đơn. Chủ đề xuân tìm hiểu Trần Hoàn và ca khúc; thể hiện niềm vui bằng sắc thái, nhịp và phát âm, không tùy ý đổi tốc độ.','Vỗ hai nhóm ba móc đơn, đọc mẫu 6/8 và hát theo nhịp; giới thiệu nhạc sĩ bằng thông tin có nguồn.');
add(8,'Âm nhạc nước ngoài',2,[0,1,2,3,8],`
La thứ tự nhiên có nửa cung giữa các cặp nào?|Si–Đô và Mi–Fa|La–Si và Đô–Rê|Mọi cặp đều một cung
Đô trưởng và La thứ tự nhiên có thể dùng chung gì?|Các bậc âm tự nhiên và hóa biểu|Cùng âm chủ|Mọi câu kết giống nhau
Nghe Trở về Surriento khi chưa hiểu lời có thể làm gì?|Nhận xét giai điệu và tìm bản giải thích đáng tin|Tự gán mọi ý tác giả|Chỉ đoán qua ảnh
Thổi kèn phím cần phối hợp gì?|Hơi đều và bấm phím đúng|Chỉ thổi mạnh|Chỉ bấm phím không hơi mọi loại
Phát âm bài nước ngoài nên học thế nào?|Chậm theo mẫu và kiểm tra nghĩa được hướng dẫn|Tự đổi mọi nguyên âm|Hát nhanh để giấu sai
`,'La thứ tự nhiên có âm chủ La, không dấu hóa hóa biểu; cùng tập hợp âm với Đô trưởng nhưng tổ chức giọng khác nhau. Nghe và hát nhạc nước ngoài cần phân biệt điều nghe được với nội dung cần tra cứu.','Đọc gam La thứ rồi Đô trưởng, so sánh âm kết; học phát âm một câu ngắn theo mẫu và nghe tác phẩm được phép.');
add(8,'Giai điệu quê hương',1,[6,7,9,0,1],`
Đàn nguyệt có hộp đàn dạng nào?|Tròn|Tam giác bắt buộc|Ống sáo
Đàn tính chủ yếu phát âm bằng gì?|Gảy dây|Thổi dăm kép|Gõ thanh đá
Đảo phách có làm mất nhịp nền không?|Không, điểm nhấn đổi còn nhịp nền vẫn giữ|Luôn mất nhịp|Không cần đếm
Luyện đảo phách nên phối hợp hai phần nào?|Gõ nhịp đều và mẫu tiết tấu lệch nhấn|Chỉ tăng âm lượng|Chỉ đổi tên nốt
Khi vận dụng dân ca vào biểu diễn cần giữ gì?|Đặc trưng làn điệu và ghi nguồn|Xóa nguồn gốc|Tự nhận là tác giả dân ca
`,'Đảo phách tạo nhấn lệch phách nền nhưng vẫn giữ nhịp. Đàn nguyệt, đàn tính có âm sắc dây gảy gắn truyền thống; thể hiện dân ca chú ý cách nhả chữ, giai điệu và bối cảnh.','Gõ phách đều trong khi một bạn vỗ mẫu đảo phách; nghe đàn nguyệt hoặc đàn tính và mô tả đặc điểm.');
add(8,'Nhịp điệu mùa hè',2,[4,5,6,7,9],`
Tác phẩm cho piano của Chopin cho phép nhận xét điều gì qua nghe?|Chuyển động giai điệu, sắc thái và âm sắc|Chắc chắn cảm xúc của mọi người|Chỉ giá cây đàn
Trong tiết mục tổng hợp, chuyển từ hát sang nhạc cụ cần gì?|Tín hiệu và nhịp chuẩn bị thống nhất|Ai xong thì dừng|Không cần tập chuyển
Tự đánh giá đọc nhạc nên kiểm tra gì?|Cao độ, trường độ và nhịp|Chỉ nhớ tên bài|Chỉ cỡ chữ
Dùng bản ghi buổi tập cần điều kiện gì?|Được người tham gia đồng ý và dùng phù hợp|Đăng mọi ảnh giọng nói tùy ý|Không cần hỏi
Kế hoạch luyện hè hợp lí có đặc điểm nào?|Mục tiêu nhỏ, vừa sức và có phản hồi|Tập liên tục dù đau giọng|Chỉ mua dụng cụ
`,'Chopin nổi bật với piano; đàn nguyệt, đàn tính, guitar có cơ chế và âm sắc riêng. Chủ đề hè tổng hợp nghe, nhạc cụ và sáng tạo; đánh giá quá trình cùng độ đúng và phối hợp của tiết mục.','Lập tiết mục ngắn tổng kết năm, ghi nguồn và phân vai; viết mục tiêu luyện nhạc hè vừa sức.');
add(9,'Nối vòng tay lớn',0,[0,1,2,3,4],`
Hai âm La–Đô đi lên cách nhau quãng mấy theo số bậc?|3|2|5
Từ Mi đến La đi lên tính cả hai đầu là quãng mấy?|4|3|6
Quãng đồng âm có hai âm như thế nào?|Cùng cao độ|Cách nhau một cung|Cách nhau một quãng tám
Huy Du gắn với tác phẩm nào trong phần tìm hiểu?|Đường chúng ta đi|Serenade của Schubert|Bản giao hưởng số 9 của Beethoven
Khi hát tập thể, tín hiệu lấy hơi chung giúp gì?|Vào câu thống nhất và giữ mạch nhạc|Mỗi người tự đổi nhịp|Thay việc học giai điệu
`,'Tên số quãng đếm các bậc gồm cả hai âm đầu cuối. Chủ đề kết hợp hát tập thể với tìm hiểu Huy Du và Đường chúng ta đi; trình bày nhận xét từ chi tiết âm nhạc được nghe.','Gọi tên quãng trên mẫu nhạc giáo viên giao; tập câu hát với tín hiệu lấy hơi, nghe tác phẩm và ghi tên tác giả.');
add(9,'Khát vọng tuổi trẻ',2,[0,1,5,6,7],`
Oboe và cor khác nhau chủ yếu ở nhóm phát âm nào?|Oboe hơi dăm kép, cor kèn đồng|Cả hai đều dây kéo|Cả hai đều thanh đá
Muốn nhận ra oboe trong bản nghe nên chú ý gì?|Âm sắc và đường giai điệu theo mẫu nghe|Chỉ màu trang phục|Chỉ độ dài tên bài
Trong hòa tấu, nhạc cụ giữ giai điệu cần gì từ phần đệm?|Giữ nhịp và cân bằng âm lượng|Luôn chơi át giai điệu|Tự đổi tốc độ
Tập đoạn nhạc cụ có chỗ sai nên làm thế nào?|Tách đoạn chậm rồi ghép lại|Chơi nhanh để lướt qua|Bỏ mọi dấu lặng
Sắc thái khát vọng cần thể hiện dựa vào gì?|Giai điệu, nhịp độ và chỉ dẫn tác phẩm|Luôn hét mọi câu|Chỉ tăng tiếng đệm
`,'Oboe là nhạc cụ hơi dăm kép; cor thuộc kèn đồng. Hòa tấu cần phối hợp các vai trò, giữ tốc độ và sắc thái; nhận diện nhạc cụ dựa vào âm sắc qua bản nghe.','Nghe mẫu oboe và cor được cung cấp, so sánh âm sắc; tập recorder hoặc kèn phím theo đoạn ngắn rồi ghép nhóm.');
add(9,'Kỉ niệm dưới mái trường',0,[5,6,7,8,9],`
Chuyển giai điệu Đô–Rê–Mi lên một cung được mẫu nào?|Rê–Mi–Fa thăng|Rê–Mi–Fa tự nhiên|Mi–Fa–Sol
Vì sao Mi cần thành Fa thăng khi dịch lên một cung?|Để giữ đúng khoảng cách hai nửa cung|Để đổi tiết tấu|Vì mọi Fa đều thăng
Nhạc đàn chủ yếu thể hiện bằng gì?|Nhạc cụ|Chỉ lời đọc|Chỉ động tác im lặng
Độc tấu và hòa tấu khác nhau ở đâu?|Một nhạc cụ chính so với phối hợp nhiều nhạc cụ|Một bên luôn nhanh hơn|Một bên không có cao độ
Dịch giọng một bài hát có bắt buộc đổi lời ca không?|Không|Luôn đổi|Chỉ bỏ câu cuối
`,'Dịch giọng chuyển cao độ nhưng giữ quan hệ giai điệu và tiết tấu; cần tính cả dấu hóa để khoảng dịch nhất quán. Nhạc đàn có độc tấu, hòa tấu và các hình thức trình diễn bằng nhạc cụ.','Dịch mẫu Đô–Rê–Mi lên một cung, kiểm tra trên phím đàn; phân biệt một bản độc tấu và một bản hòa tấu.');
add(9,'Giai điệu quê hương',2,[3,4,5,8,9],`
Các làn điệu Lí ngựa ô ở những vùng khác nhau có thể ra sao?|Có nét giai điệu và cách thể hiện riêng|Bắt buộc giống từng nốt|Không được có dị bản
Nêu nguồn dân ca cần ghi gì?|Tên làn điệu và vùng theo học liệu|Tự nhận mình sáng tác|Chỉ tên người tải mạng
Nhã nhạc cung đình Huế cần được giới thiệu cùng gì?|Bối cảnh văn hóa và hình thức trình diễn|Chỉ giá vé|Một thông tin chưa kiểm chứng
Học dân ca theo mẫu giúp chú ý điều gì?|Luyến láy, nhả chữ và sắc thái|Chỉ hát thật lớn|Bỏ mọi đặc trưng địa phương
So sánh hai bản Lí ngựa ô nên dựa vào gì?|Chi tiết nghe được của giai điệu và thể hiện|Xếp vùng nào tốt hơn|Chỉ lượt xem
`,'Dân ca có các làn điệu và dị bản vùng miền; Lí ngựa ô Nam Bộ và Trung Bộ có đặc trưng cần nhận xét qua nghe. Nhã nhạc gắn cung đình Huế; tìm hiểu di sản cần ghi nguồn và bối cảnh.','Nghe hai mẫu dân ca được phép, ghi hai nét giống khác có căn cứ; tìm hiểu Nhã nhạc qua tư liệu của giáo viên.');
add(9,'Trái Đất xanh',1,[0,3,4,6,7],`
Ba âm vang lần lượt có tự động là hợp âm vang đồng thời không?|Không|Luôn có|Chỉ khi thật nhanh
Âm gốc của hợp âm La–Đô–Mi là gì?|La|Đô|Mi
Đô–Mi và Mi–Sol trong hợp âm Đô trưởng đều thuộc loại quãng số mấy?|3|2|5
Đệm hợp âm đổi đúng chỗ giúp điều gì?|Hỗ trợ hòa âm cho giai điệu|Thay việc giữ nhịp|Xóa âm chủ
Khi biểu diễn bài về môi trường cần thống nhất gì?|Nhịp, lời và sắc thái của tiết mục|Chỉ trang phục xanh|Ai cũng chọn tốc độ riêng
`,'Hợp âm gồm từ ba âm vang đồng thời; hợp âm ba xếp theo quãng ba. Âm gốc xác định tên cơ bản của hợp âm; phần đệm cần phù hợp giai điệu và không lấn giọng hát.','Đọc và chơi hợp âm đơn giản trên nhạc cụ phù hợp; tập đổi hợp âm theo tín hiệu giáo viên trong bài hát chủ đề môi trường.');
add(9,'Tiếng hát hòa bình',2,[2,3,4,5,7],`
Đàn đá và đàn đáy khác nhau ở nguồn âm nào?|Thanh đá được gõ và dây được gảy|Cả hai thổi dăm kép|Cả hai kéo vĩ
Vì sao các thanh đàn đá có thể cho cao độ khác nhau?|Đặc điểm kích thước và dao động khác nhau|Chỉ do tên người chơi|Mọi thanh luôn cùng nốt
Nhận xét đàn đáy cần chú ý gì?|Âm sắc dây gảy và bối cảnh ca trù|Chỉ màu thân đàn|Chỉ âm lượng loa
Thể hiện thông điệp hòa bình trong hát nhóm cần gì?|Phát âm rõ và sắc thái phù hợp tác phẩm|Luôn tăng tốc độ tối đa|Bỏ câu hát khó
Một bè lấn các bè khác nên sửa bằng cách nào?|Nghe nhau và điều chỉnh cân bằng|Mọi người hát to hơn|Bỏ người giữ nhịp
`,'Đàn đá phát âm từ thanh đá; đàn đáy là đàn dây gảy gắn ca trù. Tìm hiểu nhạc cụ truyền thống cùng thực hành hát nhóm giúp nghe âm sắc, phối hợp và thể hiện thông điệp tác phẩm.','Nghe hai nhạc cụ qua học liệu có nguồn; tập tiết mục hòa bình, tự nhận xét phát âm, nhịp và cân bằng.');
add(9,'Âm nhạc nước ngoài',1,[1,2,5,8,9],`
Nhạc sĩ gắn với Serenade trong chủ đề là ai?|Franz Schubert|Huy Du|Trần Hoàn
Đô trưởng và La thứ tự nhiên khác nhau ở âm chủ nào?|Đô và La|Cả hai đều Sol|Cả hai đều Rê
Âm Mi xuất hiện trong cả hợp âm Đô trưởng và La thứ không?|Có|Không|Chỉ khi đổi nhịp
Nghe tác phẩm nước ngoài cần phân biệt gì?|Dữ kiện tác phẩm và cảm nhận cá nhân|Cảm nhận nào cũng là lịch sử|Tên người tải là tác giả
Khi đệm hợp âm La thứ, nhóm âm cơ bản nào phù hợp?|La–Đô–Mi|La–Si–Rê|Đô–Rê–Fa
`,'Schubert là nhạc sĩ gắn với Serenade trong phần nghe. Hợp âm Đô trưởng gồm Đô–Mi–Sol, La thứ gồm La–Đô–Mi; cùng hóa biểu không dấu hóa nhưng khác âm chủ và tổ chức giọng.','Nghe Serenade theo nguồn giáo viên chọn; so sánh hai hợp âm trên phím đàn, nói cảm nhận có chi tiết làm căn cứ.');
add(9,'Một thời để nhớ',2,[5,6,7,8,9],`
Trước khi ghép hòa tấu nên thống nhất điều gì?|Nhịp độ, tín hiệu vào và vai trò từng phần|Chỉ người đứng đầu|Mỗi nhóm tự chọn bản khác
Trong phần nhạc cụ, dấu lặng có cần giữ đủ thời lượng không?|Có|Không|Chỉ giữ khi độc tấu
Khi đánh giá tiết mục cần xem bằng chứng nào?|Độ đúng và sự phối hợp qua quá trình tập|Chỉ quần áo|Chỉ số lượt thích
Nếu âm thổi chênh hoặc rè, nên làm gì?|Dừng kiểm tra hơi và thế bấm theo hướng dẫn|Thổi mạnh liên tục|Đổ lỗi người đệm
Kế hoạch luyện tiếp sau tổng kết nên dựa vào gì?|Điểm đã đạt và kĩ năng cần cải thiện|Chỉ bài khó nhất|Bỏ phản hồi của nhóm
`,'Tổng kết năm kết hợp hát, đọc nhạc và nhạc cụ. Độc tấu, hòa tấu khác nhau ở lực lượng; tiết mục cần nhịp ổn định, đúng cao độ, đủ dấu lặng và cân bằng âm lượng.','Chuẩn bị tiết mục tổng kết với recorder hoặc kèn phím; dùng phiếu tự đánh giá và phản hồi nhóm để lập mục tiêu luyện tiếp.');
