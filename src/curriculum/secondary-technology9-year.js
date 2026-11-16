// Original checks and supervised practical briefs mapped to the four KNTT books.
// The three vocational experience modules are alternatives; schools select a module.
const sources={
 career:'https://beta.olm.vn/thu-vien-so/doc-sach/sgv-cong-nghe-dinh-huong-nghe-nghiep.4493384905',
 electric:'https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-lap-dat-mang-dien-trong-nha.4493373269',
 fruit:'https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-trong-cay-an-qua.4493380423',
 food:'https://thlehongphonght.olm.vn/index.php/thu-vien-so/doc-sach/shs-cong-nghe-che-bien-thuc-pham.4493368126'
};
const chapters={career:'Định hướng nghề nghiệp',electric:'Mô đun tự chọn: Lắp đặt mạng điện trong nhà',fruit:'Mô đun tự chọn: Trồng cây ăn quả',food:'Mô đun tự chọn: Chế biến thực phẩm'};
export const secondaryTechnology9Banks={9:{technology:[]}};
function add(branch,n,title,summary,activity,text){
 const rows=text.trim().split('\n').map(r=>r.split('|'));
 if(rows.length!==10||rows.some(r=>r.length!==4||r.slice(1).some(a=>a.length>80)||new Set(r.slice(1)).size!==3)||new Set(rows.map(r=>r[0])).size!==10)throw Error(`Invalid technology9/${branch}/${n}`);
 secondaryTechnology9Banks[9].technology.push({id:`technology9-${branch}-${n}`,title:`Bài ${n}. ${title}`,chapter:chapters[branch],sourceUnits:[branch==='career'?String(n):`${branch}-${n}`],sourceUrl:sources[branch],summary,activity,rows,rubric:['Giải thích kiến thức và lựa chọn có căn cứ','Lập kế hoạch, lưu minh chứng và tự đánh giá kết quả','Tuân thủ an toàn dưới sự hướng dẫn trực tiếp của giáo viên']});
}
add('career',1,'Nghề nghiệp trong lĩnh vực kĩ thuật và công nghệ','Nghề nghiệp là lĩnh vực hoạt động chuyên môn, còn việc làm là công việc cụ thể tạo thu nhập. Nhóm nghề kĩ thuật, công nghệ vận dụng kiến thức và kĩ năng để thiết kế, sản xuất, vận hành, bảo trì; đòi hỏi trách nhiệm, hợp tác và học tập cập nhật.','Quan sát thông tin ba nghề từ nguồn đào tạo hoặc cơ sở nghề nghiệp; lập bảng nhiệm vụ, công cụ, yêu cầu và nguồn, trình bày dưới hướng dẫn của giáo viên.',`
Nghề nghiệp khác một việc làm cụ thể như thế nào?|Nghề là lĩnh vực hoạt động chuyên môn|Nghề chỉ là tên một công ty|Nghề chỉ là một ca làm
Công việc nào thuộc nhiệm vụ của lập trình viên?|Viết, kiểm thử và bảo trì phần mềm|Chỉ bán màn hình máy tính|Chỉ vận chuyển thùng hàng
Vì sao người làm kĩ thuật cần cập nhật kiến thức?|Công nghệ và yêu cầu công việc thay đổi|Học một lần đủ mọi công nghệ|Chỉ để đổi tên chức danh
Kĩ thuật viên bảo trì máy cần ưu tiên điều gì?|Quy trình và an toàn thiết bị|Tháo máy đang chạy để thử|Bỏ qua dấu hiệu bất thường
Công việc thiết kế sản phẩm cần kết hợp gì?|Kiến thức, sáng tạo và yêu cầu sử dụng|Chỉ màu yêu thích cá nhân|Chỉ sao chép hình quảng cáo
Thấy bạn nữ thích cơ khí, nhận xét nào phù hợp?|Đánh giá theo năng lực và sở thích|Cơ khí chỉ dành nam giới|Giới tính quyết định mọi kĩ năng
Khi chưa hiểu nhiệm vụ trong nhóm kĩ thuật, nên làm gì?|Hỏi rõ và phối hợp với người phụ trách|Tự đổi mọi yêu cầu|Giấu việc chưa hiểu
Trách nhiệm nghề nghiệp thể hiện ở việc nào?|Báo lỗi và kiểm tra chất lượng trung thực|Che lỗi để giao hàng nhanh|Nhận công của đồng nghiệp
Nguồn nào giúp tìm hiểu một nghề có căn cứ?|Mô tả công việc và chương trình đào tạo|Tin đồn về thu nhập dễ dàng|Một quảng cáo không có đơn vị
Lí do nào chưa đủ để chọn nghề công nghệ?|Chỉ vì nghe nói luôn có lương cao|Đã tìm hiểu nhiệm vụ thực tế|Đã thử hoạt động phù hợp
`);
add('career',2,'Cơ cấu hệ thống giáo dục quốc dân','Hệ thống giáo dục có các cấp học và trình độ đào tạo, gồm giáo dục chính quy và giáo dục thường xuyên. Sau THCS có những hướng học tập khác nhau; cần đối chiếu điều kiện tuyển sinh thực tế, mục tiêu, năng lực và hoàn cảnh, không xem một hướng là duy nhất.','Dưới hướng dẫn của giáo viên, vẽ sơ đồ các hướng sau THCS, tìm thông báo chính thức của cơ sở đào tạo và ghi rõ năm, điều kiện cần kiểm tra.',`
THCS thuộc bộ phận nào của hệ thống giáo dục?|Giáo dục phổ thông|Chỉ giáo dục đại học|Chỉ đào tạo sau đại học
THPT thường tiếp nối cấp học nào?|THCS|Mầm non|Sau tiến sĩ
Giáo dục nghề nghiệp chú trọng điều gì?|Kiến thức và kĩ năng thực hiện nghề|Chỉ trao tên nghề|Không cần thực hành
Giáo dục thường xuyên có vai trò nào?|Tạo thêm cơ hội học tập, học suốt đời|Chỉ dành cho một tuổi duy nhất|Thay mọi điều kiện tuyển sinh
Sau THCS có nên chỉ biết một lối đi không?|Không, cần tìm hiểu các hướng phù hợp|Có, mọi người phải giống nhau|Có, không cần biết điều kiện
Muốn biết một trường nhận học sinh sau THCS, nên xem gì?|Thông báo tuyển sinh chính thức hiện hành|Lời truyền miệng nhiều năm trước|Một ảnh không ghi năm
So sánh hai hướng học nên dựa vào điều gì?|Mục tiêu, yêu cầu và điều kiện bản thân|Chỉ tên trường nghe nổi tiếng|Chỉ lựa chọn của bạn thân
Vào học một chương trình có bảo đảm có việc ngay không?|Không, còn nhiều điều kiện thực tế|Có cho mọi ngành|Có nếu tên ngành có công nghệ
Khi hoàn cảnh gia đình thay đổi, kế hoạch học tập nên thế nào?|Trao đổi và điều chỉnh lộ trình phù hợp|Bỏ mọi mục tiêu vĩnh viễn|Giấu khó khăn và quyết định vội
Sơ đồ hướng học sau THCS nên ghi thêm thông tin nào?|Điều kiện và nguồn cần xác minh|Chỉ màu tô đẹp|Lời cam kết thu nhập không nguồn
`);
add('career',3,'Thị trường lao động kĩ thuật, công nghệ tại Việt Nam','Thị trường lao động thể hiện quan hệ giữa nhu cầu tuyển dụng và người có khả năng làm việc. Thông tin nghề thay đổi theo thời gian, địa phương, ngành và công nghệ; cần đọc nguồn có ngày, phân biệt số liệu với quảng cáo và nhận diện yêu cầu kĩ năng.','Giáo viên cung cấp tin tuyển dụng công khai đã bỏ dữ liệu liên hệ cá nhân; so sánh nhiệm vụ, kĩ năng, địa bàn, thời điểm và độ tin cậy.',`
Bên tuyển dụng thể hiện yếu tố nào của thị trường lao động?|Nhu cầu sử dụng lao động|Chỉ nhu cầu mua máy|Chỉ số lượng học sinh
Người có năng lực tìm việc thuộc phía nào?|Nguồn cung lao động|Chỉ nguồn cung vật liệu|Chỉ khách mua hàng
Thông tin tuyển dụng năm cũ có nên coi luôn là hiện tại không?|Không, cần kiểm tra ngày và cập nhật|Có vì nghề không thay đổi|Có nếu tiêu đề hấp dẫn
Một tin yêu cầu đọc bản vẽ cho biết điều gì?|Một kĩ năng công việc cần có|Mọi người đều đã thành thạo|Không cần đào tạo nữa
Vì sao nhu cầu lao động có thể khác giữa các địa phương?|Cơ cấu ngành và điều kiện phát triển khác|Mọi nơi đều có cùng nhà máy|Chỉ vì tên địa phương
Tự động hóa làm người lao động cần chú ý gì?|Học kĩ năng mới và thích ứng|Ngừng học mọi thứ|Mọi nghề biến mất tức thì
Một quảng cáo hứa việc nhẹ lương cao không ghi đơn vị nên xử lí gì?|Kiểm chứng, không vội cung cấp dữ liệu|Gửi giấy tờ ngay|Tin vì có nhiều biểu tượng
So sánh số liệu việc làm cần kiểm tra gì?|Thời gian, địa bàn và cách thống kê|Chỉ số nào lớn hơn|Chỉ màu biểu đồ
Kĩ năng giao tiếp có cần trong nghề kĩ thuật không?|Có, để phối hợp và truyền đạt công việc|Không bao giờ|Chỉ người bán hàng mới cần
Nên dùng một tin tuyển dụng để kết luận gì?|Thông tin tham khảo cần đối chiếu thêm|Toàn bộ thị trường mãi mãi|Mức lương chắc chắn cho bản thân
`);
add('career',4,'Quy trình lựa chọn nghề nghiệp','Lựa chọn nghề cần hiểu bản thân, tìm hiểu nghề và cơ sở đào tạo, đối chiếu mức độ phù hợp rồi lập kế hoạch. Sở thích, năng lực, giá trị, sức khỏe và điều kiện đều cần xem xét; có thể thử hoạt động và điều chỉnh khi có thêm minh chứng.','Cùng giáo viên lập bảng tự đánh giá bằng minh chứng học tập và trải nghiệm; chọn hai nghề để so sánh yêu cầu, ghi việc cần tìm hiểu thêm.',`
Trước khi chọn nghề nên hiểu điều gì về bản thân?|Sở thích, năng lực và điều kiện|Chỉ nghề bạn thân chọn|Chỉ nghề đang xuất hiện trên phim
Tìm hiểu nghề nên tập trung vào gì?|Nhiệm vụ và yêu cầu thực tế|Chỉ đồng phục|Chỉ tên gọi hiện đại
Đối chiếu bản thân với yêu cầu nghề giúp gì?|Nhận ra điểm phù hợp và cần rèn luyện|Chứng minh mọi nghề đều giống nhau|Loại bỏ nhu cầu tìm hiểu
Một bài trắc nghiệm sở thích nên được dùng thế nào?|Nguồn tham khảo cùng các minh chứng khác|Phán quyết cố định cả đời|Cam kết chắc chắn thành công
Thích thiết kế nhưng còn yếu đọc bản vẽ, nên làm gì?|Lập kế hoạch học và thử nhiệm vụ vừa sức|Khẳng định không cần kĩ năng|Nhận đã thành thạo ngay
Gia đình và học sinh khác ý chọn nghề nên làm gì?|Trao đổi bằng thông tin và lí do|Quyết định chỉ vì tranh thắng|Bỏ qua mọi điều kiện
Kế hoạch nghề nghiệp nên có yếu tố nào?|Mục tiêu, bước rèn luyện và thời điểm xem lại|Chỉ lời mong ước|Chỉ ảnh nghề yêu thích
Trải nghiệm nghề cần bảo đảm điều gì?|Nhiệm vụ phù hợp tuổi và có hướng dẫn|Tự vào xưởng nguy hiểm|Làm mọi việc như thợ chuyên nghiệp
Có thêm thông tin cho thấy nghề chưa phù hợp, nên làm gì?|Xem lại lựa chọn và điều chỉnh có căn cứ|Cố giữ vì đã nói trước|Che thông tin mới
Bằng chứng nào hữu ích khi tự đánh giá năng lực?|Sản phẩm và phản hồi qua nhiều hoạt động|Một lời khoe không minh chứng|Chỉ một điểm số bất kì
`);
add('career',5,'Dự án: Tự đánh giá mức độ phù hợp của bản thân với một số ngành nghề thuộc lĩnh vực kĩ thuật, công nghệ','Dự án vận dụng quy trình chọn nghề để tạo hồ sơ tự đánh giá có minh chứng và kế hoạch rèn luyện. Báo cáo cần phân biệt điểm đã biết, điều chưa xác minh và mục tiêu thử nghiệm; tôn trọng thông tin cá nhân, không xếp hạng giá trị con người theo nghề.','Dưới sự hướng dẫn của giáo viên, tạo hồ sơ hai nghề bằng nguồn công khai và sản phẩm bản thân; trình bày mức độ phù hợp tạm thời, nhận phản hồi rồi sửa kế hoạch.',`
Sản phẩm cốt lõi của dự án tự đánh giá là gì?|Hồ sơ có minh chứng và kế hoạch rèn luyện|Danh sách nghề theo lượt thích|Lời hứa việc làm chắc chắn
Đánh giá phù hợp với nghề cần so sánh hai phía nào?|Đặc điểm bản thân và yêu cầu nghề|Tên bạn và tên công ty|Màu áo và màu máy
Minh chứng kĩ năng hợp tác có thể là gì?|Vai trò và phản hồi trong dự án nhóm|Tự ghi mình luôn giỏi nhất|Số người theo dõi tài khoản
Thông tin nào nên giữ riêng khi trình bày trước lớp?|Hồ sơ sức khỏe và liên hệ cá nhân|Tên nghề đã nghiên cứu|Nguồn đào tạo công khai
Chưa biết yêu cầu một nghề, nên ghi gì?|Điểm cần xác minh và cách tìm hiểu|Tự bịa cho đủ bảng|Chắc chắn không cần yêu cầu
Mục tiêu rèn luyện nào theo dõi được?|Mỗi tuần hoàn thành một bài đọc bản vẽ cơ bản|Giỏi ngay mọi nghề|Không bao giờ mắc lỗi
Nhận góp ý khác tự đánh giá nên làm gì?|Xem minh chứng và điều chỉnh nếu hợp lí|Xóa mọi ý kiến khác|Chỉ nhận lời khen
Báo cáo có nguồn tuyển dụng nên ghi gì?|Đơn vị, đường dẫn và thời điểm xem|Chỉ ảnh cắt mất tên|Chỉ lời kể của người lạ
Kết luận phù hợp nghề nên mang tính chất nào?|Tạm thời và có thể cập nhật|Cố định bất chấp thay đổi|Bảo đảm tuyển dụng ngay
Sau dự án, bước tiếp theo phù hợp là gì?|Thử hoạt động an toàn và theo dõi tiến bộ|Ngừng tìm hiểu nghề mãi mãi|Nộp dữ liệu cá nhân mọi nơi
`);
add('electric',1,'Thiết bị đóng cắt và lấy điện trong gia đình','Công tắc, cầu dao và thiết bị bảo vệ có chức năng đóng cắt khác nhau; ổ cắm, phích cắm tạo chỗ lấy điện. Cần hiểu thông số định mức và bộ phận dẫn điện, cách điện qua hình hoặc mẫu đã ngắt điện; không đồng nhất mọi CB với bảo vệ chống mọi điện giật.','Giáo viên chuẩn bị ảnh hoặc mẫu thiết bị đã cách li hoàn toàn nguồn; học sinh đọc nhãn, phân loại chức năng và chỉ ra hư hỏng cần báo người có chuyên môn.',`
Công tắc thường có chức năng chính nào?|Đóng cắt mạch điện theo thao tác|Đo điện năng hằng tháng|Tăng điện áp tùy ý
Ổ cắm và phích cắm dùng để làm gì?|Kết nối thiết bị với nguồn điện phù hợp|Đo điện trở đất|Tự sửa dây đứt
Vỏ nhựa của thiết bị có vai trò chính nào?|Cách điện và che bộ phận bên trong|Dẫn điện thay dây đồng|Làm dòng điện mạnh hơn
Đầu cực bằng kim loại thường phục vụ chức năng nào?|Tiếp xúc và dẫn điện|Cách điện hoàn toàn|Chỉ trang trí
Kí hiệu A trên nhãn dòng định mức là đơn vị gì?|Ampe|Vôn|Kilôoát giờ
Kí hiệu V trên nhãn điện áp là đơn vị gì?|Vôn|Ampe|Mét
CB bảo vệ quá tải, ngắn mạch có bảo vệ mọi kiểu điện giật không?|Không, phải xem đúng chức năng thiết bị|Có mọi trường hợp|Có nếu vỏ còn mới
Ổ cắm có vỏ nứt cần làm gì?|Ngừng sử dụng và báo người có chuyên môn|Dùng tay giữ chỗ nứt|Dùng tiếp nếu vẫn sáng đèn
Vì sao cần đọc thông số định mức?|Kiểm tra sự phù hợp với điều kiện sử dụng|Chỉ để biết nhãn đẹp|Để bỏ qua hướng dẫn
Trong giờ học, mẫu nào phù hợp để quan sát cấu tạo?|Mẫu đã cách li nguồn do giáo viên chuẩn bị|Ổ cắm đang mang điện|Dây trần nối lưới điện
`);
add('electric',2,'Dụng cụ đo điện cơ bản','Đồng hồ vạn năng, ampe kìm và công tơ có mục đích đo khác nhau; kết quả cần đúng đại lượng, đơn vị và điều kiện đo. Chọn sai chế độ, thang đo hay cổng có thể nguy hiểm. Học sinh chỉ thực hành trên bộ thí nghiệm điện áp thấp đã được giáo viên kiểm tra.','Đọc ảnh màn hình và mặt đồng hồ; giáo viên hướng dẫn nhận biết chức năng bằng bộ nguồn thấp áp cách li, không đo điện lưới hoặc thao tác trên thiết bị đang sử dụng trong nhà.',`
Đồng hồ vạn năng có thể đo gì tùy chế độ?|Điện áp, dòng điện hoặc điện trở|Chỉ khối lượng|Chỉ độ ẩm đất
Đại lượng thường gắn với ampe kìm là gì?|Cường độ dòng điện|Khối lượng riêng|Nhiệt dung mọi vật
Công tơ điện gia đình ghi nhận chủ yếu gì?|Điện năng tiêu thụ|Chỉ điện trở dây|Chỉ chiều dài dây
Đơn vị điện năng thường thấy trên công tơ là gì?|kWh|V|A
Số đo điện áp thường mang đơn vị nào?|V|kg|m²
Số đo điện trở thường mang đơn vị nào?|Ôm|Lít|Giây
Đồng hồ đang ở chế độ sai, học sinh nên làm gì?|Dừng và hỏi giáo viên trước thao tác|Đo thử điện lưới xem sao|Chạm tay vào đầu kim
Một kết quả đo cần ghi kèm gì?|Đại lượng, đơn vị và điều kiện đo|Chỉ số không đơn vị|Chỉ màu đồng hồ
Dây đo bị rách cách điện có nên dùng không?|Không, báo giáo viên đổi dụng cụ|Có nếu cầm nhẹ|Có nếu muốn đo nhanh
Thực hành đo ở lớp nên dùng nguồn nào?|Nguồn thấp áp cách li đã được kiểm tra|Ổ điện lưới bất kì|Dây điện ngoài cổng
`);
add('electric',3,'Thiết kế mạng điện trong nhà','Thiết kế cần xác định nhu cầu, phụ tải, vị trí sử dụng và môi trường trước khi chọn phương án. Sơ đồ nguyên lí diễn tả quan hệ điện; sơ đồ lắp đặt diễn tả vị trí và tuyến bố trí. Lựa chọn dây, bảo vệ và thiết bị cần người có chuyên môn thẩm định.','Trên giấy, thiết kế mô hình một phòng bằng kí hiệu do giáo viên cung cấp; phân biệt sơ đồ nguyên lí và lắp đặt, nêu điểm cần chuyên môn kiểm tra, không thi công điện lưới.',`
Bước đầu thiết kế mạng điện là gì?|Xác định nhu cầu và điều kiện sử dụng|Mua dây rẻ nhất trước|Nối thử rồi tính sau
Sơ đồ nguyên lí nhấn mạnh điều gì?|Quan hệ điện giữa các phần tử|Màu sơn tường|Giá từng mét dây
Sơ đồ lắp đặt nhấn mạnh điều gì?|Vị trí thiết bị và tuyến bố trí|Chỉ tên nhà sản xuất|Chỉ số công tơ tháng trước
Vì sao cần biết vị trí dùng đèn và ổ cắm?|Bố trí thuận tiện và xem xét an toàn|Để mọi phòng giống hệt|Để không cần sơ đồ
Có thể chọn tiết diện dây chỉ theo màu không?|Không, cần xét tải và điều kiện kĩ thuật|Có với mọi mạng điện|Có nếu màu đẹp
Một khu vực ẩm cần được chú ý điều gì?|Điều kiện môi trường và bảo vệ phù hợp|Chỉ chọn thiết bị sáng màu|Bỏ qua vì ở trong nhà
Thiết kế có nhiều thiết bị dùng cùng lúc cần xét gì?|Phụ tải và khả năng chịu tải hệ thống|Chỉ tổng chiều cao thiết bị|Chỉ số người trong ảnh
Kí hiệu trên sơ đồ cần thế nào?|Thống nhất theo quy ước được học|Tự đổi mỗi vị trí|Chỉ người vẽ hiểu
Trước khi làm mô hình, cần kiểm tra điều gì?|Sơ đồ và danh mục dưới hướng dẫn giáo viên|Chỉ mua đủ băng dính|Thử trên điện lưới
Ai cần thẩm định thiết kế mạng điện lưới thực tế?|Người có chuyên môn phù hợp|Học sinh chỉ đọc xong câu hỏi|Bất kì người bán đồ
`);
add('electric',4,'Vật liệu, thiết bị và dụng cụ dùng cho lắp đặt mạng điện trong nhà','Vật liệu gồm dây dẫn và vật liệu cách điện, bảo vệ; thiết bị đóng cắt, lấy điện, bảo vệ phục vụ các chức năng riêng. Dụng cụ cần đúng mục đích và còn tốt. Danh mục lựa chọn phải gắn sơ đồ, thông số, môi trường, an toàn và số lượng cần dùng.','Giáo viên cung cấp mẫu không mang điện; lập danh mục vật liệu, thiết bị và dụng cụ cho mô hình thấp áp, kiểm tra tình trạng, không tự tuốt hay nối dây điện lưới.',`
Dây dẫn điện có chức năng chính nào?|Dẫn dòng điện trong mạch|Đo điện năng|Tự ngắt mọi sự cố
Ống luồn dây có vai trò nào?|Bảo vệ và bố trí dây dẫn|Tạo thêm điện năng|Thay mọi thiết bị bảo vệ
Băng cách điện được xếp vào nhóm nào?|Vật liệu cách điện|Dụng cụ đo dòng|Thiết bị phát điện
Công tắc thuộc nhóm nào?|Thiết bị đóng cắt|Vật liệu xây tường|Dụng cụ đo chiều dài
Thước được dùng chủ yếu để làm gì?|Đo kích thước bố trí|Đo dòng điện|Thử điện lưới bằng tay
Tay cầm dụng cụ bị nứt cần xử lí gì?|Loại khỏi buổi thực hành, báo giáo viên|Dùng tiếp vì phần kim loại tốt|Quấn giấy rồi tự làm điện lưới
Danh mục mua vật tư nên bám vào gì?|Sơ đồ, thông số và số lượng thiết kế|Chỉ món đang giảm giá|Chỉ hình ảnh bao bì
Hai dây cùng màu có chắc cùng khả năng chịu tải không?|Không, còn phụ thuộc thông số và điều kiện|Có luôn|Có nếu dài bằng nhau
Vì sao cần kiểm tra nguồn gốc và thông số thiết bị?|Đánh giá mức phù hợp và chất lượng|Chỉ để chọn nhãn đắt nhất|Để không cần kiểm tra hỏng
Vật liệu thừa sau thực hành nên làm gì?|Thu gom, phân loại theo hướng dẫn|Ném xuống sân|Để dây vụn vương lối đi
`);
add('electric',5,'Tính toán chi phí mạng điện trong nhà','Dự toán dựa trên bản thiết kế và bảng kê khối lượng; thành tiền bằng số lượng nhân đơn giá cùng đơn vị. Cần ghi nguồn giá, ngày khảo sát, phụ kiện và chi phí liên quan; phân biệt dự toán với quyết toán thực tế, không giảm yêu cầu an toàn để hạ giá.','Với mô hình giấy do giáo viên giao, lập bảng khối lượng, đơn giá giả định có ghi rõ, thành tiền và tổng; so sánh hai phương án đáp ứng cùng yêu cầu.',`
Thành tiền một loại vật tư được tính thế nào?|Số lượng nhân đơn giá|Số lượng cộng đơn giá|Đơn giá trừ chiều dài
Dây 12 m giá 8 000 đồng/m có thành tiền bao nhiêu?|96 000 đồng|20 000 đồng|960 000 đồng
Ba công tắc giá 25 000 đồng/cái có tổng giá bao nhiêu?|75 000 đồng|28 000 đồng|50 000 đồng
Hai khoản 96 000 và 75 000 đồng cộng lại bao nhiêu?|171 000 đồng|161 000 đồng|181 000 đồng
Giá dây ghi theo mét thì khối lượng nên dùng đơn vị gì?|Mét|Kilôgam bất kì|Số phòng
Bảng dự toán cần ghi nguồn và ngày giá để làm gì?|Kiểm tra căn cứ và biến động giá|Bảo đảm giá không đổi mãi|Chỉ trang trí bảng
Vì sao cần kiểm kê phụ kiện nhỏ?|Tránh bỏ sót chi phí cần thiết|Vì mọi phụ kiện đều miễn phí|Để tăng số dòng tùy ý
Dự toán khác chi phí thực tế ở điểm nào?|Là ước tính trước, cần đối chiếu khi thực hiện|Luôn bằng nhau chính xác|Không liên quan khối lượng
Phương án rẻ dùng thiết bị không phù hợp có nên chọn không?|Không, phải đáp ứng yêu cầu kĩ thuật và an toàn|Có vì chỉ xét tổng tiền|Có nếu mua số lượng lớn
Nếu thay đổi chiều dài thiết kế, cần cập nhật gì?|Khối lượng và các khoản liên quan|Chỉ tiêu đề bảng|Giữ nguyên toàn bộ tổng
`);
add('electric',6,'Thực hành: Lắp đặt mạng điện trong nhà','Bài thực hành vận dụng sơ đồ, chuẩn bị dụng cụ, thực hiện đúng quy trình và kiểm tra sản phẩm. Trong ứng dụng này nhiệm vụ chỉ dành cho mô hình đã ngắt nguồn hoặc bộ thấp áp cách li có giáo viên giám sát; kết quả trắc nghiệm không chứng nhận năng lực thi công điện lưới.','Giáo viên chuẩn bị mô hình thấp áp và quy trình; học sinh lập phiếu vật tư, quan sát hoặc thực hiện phần được giao khi cách li nguồn. Chỉ giáo viên kiểm tra trước mọi cấp nguồn; ghi nhật kí lỗi và sửa.',`
Điều kiện thực hành của học sinh trong nhiệm vụ này là gì?|Mô hình cách li nguồn, có giáo viên giám sát|Tự nối điện lưới ở nhà|Dùng ổ điện đang hỏng để thử
Trước thao tác trên mô hình cần làm gì?|Xác nhận cách li nguồn theo hướng dẫn|Chỉ tắt đèn phòng|Chỉ đeo đồng hồ
Bản sơ đồ có vai trò nào khi thực hành?|Căn cứ bố trí và kiểm tra mô hình|Chỉ làm ảnh trang trí|Thay thế mọi kiểm tra an toàn
Dụng cụ chưa được kiểm tra có nên dùng ngay không?|Không, cần giáo viên xác nhận phù hợp|Có nếu bạn đã dùng|Có vì mô hình nhỏ
Phát hiện dây hở hoặc mối nối lỏng nên làm gì?|Dừng và báo giáo viên|Cấp nguồn để xem có tia lửa|Dùng tay giữ khi có điện
Ai xác nhận mô hình đủ điều kiện trước cấp nguồn?|Giáo viên phụ trách|Người làm nhanh nhất nhóm|Bất kì bạn đứng gần
Cách nào không được dùng để tìm lỗi?|Cắm điện lưới rồi chạm thử|Đối chiếu sơ đồ khi đã cách li nguồn|Nhờ giáo viên kiểm tra
Nhật kí thực hành cần ghi nội dung nào?|Công việc, lỗi và cách sửa đã được hướng dẫn|Chỉ tên người hoàn thành nhanh|Chỉ số lượt làm đúng câu hỏi
Đánh giá sản phẩm nên xem cả yếu tố nào?|Đúng sơ đồ, chắc gọn và an toàn|Chỉ đèn có sáng|Chỉ màu dây đẹp
Hoàn thành trắc nghiệm có cho phép tự thi công điện lưới không?|Không, cần đào tạo và chuyên môn phù hợp|Có ngay|Có nếu đạt đủ mười câu
`);
add('electric',7,'Một số ngành nghề liên quan đến lắp đặt mạng điện trong nhà','Các nghề điện có thể gồm thiết kế, lắp đặt, vận hành và sửa chữa với phạm vi trách nhiệm khác nhau. Người lao động cần kiến thức chuyên môn, đọc tài liệu, thao tác chính xác, hợp tác và tuân thủ an toàn; lựa chọn nghề cần trải nghiệm có hướng dẫn và tìm hiểu đào tạo.','Cùng giáo viên đọc mô tả nghề điện từ cơ sở đào tạo; so sánh nhiệm vụ của người thiết kế và thợ lắp đặt, lập kế hoạch tìm hiểu an toàn không tiếp xúc điện lưới.',`
Người thiết kế điện thường thực hiện nhiệm vụ nào?|Xây dựng phương án và tài liệu thiết kế|Chỉ bán thực phẩm|Chỉ sơn tường
Thợ lắp đặt điện cần sử dụng tài liệu nào?|Sơ đồ và hướng dẫn kĩ thuật|Chỉ quảng cáo màu sắc|Chỉ lịch thời tiết
Công việc bảo trì điện nhằm mục đích nào?|Duy trì hoạt động và xử lí hư hỏng đúng quy trình|Bỏ mọi thiết bị bảo vệ|Tăng tải vượt thiết kế
Phẩm chất nào thiết yếu trong nghề điện?|Cẩn thận, trách nhiệm và tôn trọng an toàn|Liều lĩnh để làm nhanh|Che mọi lỗi đã gặp
Vì sao cần hợp tác khi làm dự án điện?|Phối hợp các phần việc và kiểm soát rủi ro|Để không cần người phụ trách|Để đổ lỗi khi hỏng
Muốn theo nghề điện nên bắt đầu từ đâu?|Tìm hiểu yêu cầu và chương trình đào tạo|Tự sửa điện lưới không hướng dẫn|Mua dụng cụ rồi nhận mọi việc
Thấy biển cảnh báo điện trong chuyến tham quan nên làm gì?|Giữ khoảng cách và theo người hướng dẫn|Vượt rào để chụp ảnh|Chạm thiết bị cho biết
Có thể xác định phù hợp nghề chỉ từ giới tính không?|Không, cần xem năng lực và điều kiện|Có với mọi nghề điện|Có nếu nhìn đồng phục
Khi công nghệ thiết bị thay đổi, người làm nghề cần gì?|Học cập nhật và đọc hướng dẫn mới|Chỉ dùng kinh nghiệm cũ|Bỏ mọi tài liệu hãng
Trải nghiệm nghề điện phù hợp học sinh là gì?|Quan sát có giám sát và mô hình an toàn|Làm một mình trên đường dây|Nhận sửa ổ điện nhà hàng xóm
`);
add('fruit',1,'Giới thiệu chung về cây ăn quả','Cây ăn quả cung cấp thực phẩm, nguyên liệu, việc làm và góp phần tạo cảnh quan. Đặc điểm rễ, thân, lá, hoa, quả và yêu cầu ngoại cảnh giúp lựa chọn giống, nơi trồng và chăm sóc; hiệu quả phụ thuộc điều kiện, kĩ thuật và thị trường, không được bảo đảm chỉ bằng giống tốt.','Dưới hướng dẫn giáo viên, quan sát cây trong khu vực cho phép, ghi đặc điểm và điều kiện trồng; không nếm quả lạ, trèo cây hay tự dùng thuốc bảo vệ thực vật.',`
Sản phẩm chính được khai thác ở cây ăn quả là gì?|Quả dùng làm thực phẩm hoặc nguyên liệu|Chỉ vỏ cây làm dây điện|Chỉ đất dưới gốc
Cây ăn quả có thể góp phần gì cho môi trường sống?|Tạo bóng mát và cảnh quan khi trồng phù hợp|Loại bỏ mọi dạng ô nhiễm|Không cần đất và nước
Rễ cây có chức năng quan trọng nào?|Hút nước, chất khoáng và giữ cây|Chỉ tạo màu quả|Chỉ thu hút ong
Lá đảm nhiệm chức năng nào?|Quang hợp tạo chất hữu cơ|Thay rễ hút mọi chất khoáng|Chỉ trang trí tán
Vì sao phải chọn giống hợp khí hậu?|Các loài có yêu cầu ngoại cảnh khác nhau|Mọi cây chỉ cần cùng lượng nước|Khí hậu không ảnh hưởng
Đất ngập lâu dễ gây vấn đề gì cho nhiều cây ăn quả?|Rễ thiếu không khí, sinh trưởng kém|Rễ luôn khỏe hơn|Không cần chăm sóc nữa
Khảo sát nơi trồng nên ghi gì?|Đất, ánh sáng, nguồn nước và khả năng thoát nước|Chỉ tên người mua quả|Chỉ màu hàng rào
Kết quả kinh tế trồng quả phụ thuộc điều gì?|Chi phí, năng suất, chất lượng và đầu ra|Chỉ tên giống|Chỉ lời hứa người bán
Công việc nào thuộc nghề trồng cây ăn quả?|Nhân giống và chăm sóc vườn|Chỉ sửa máy tính|Chỉ vẽ bản đồ điện
Thấy quả lạ ở nơi khảo sát, em nên làm gì?|Hỏi người hướng dẫn, không tự nếm|Ăn thử để nhận dạng|Rủ bạn hái tất cả
`);
add('fruit',2,'Nhân giống vô tính cây ăn quả','Nhân giống vô tính sử dụng bộ phận sinh dưỡng, gồm giâm cành, chiết cành và ghép. Cần cây mẹ khỏe, đúng giống và vật liệu phù hợp; cây giống giữ được nhiều đặc tính của cây mẹ nhưng vẫn có thể mang mầm bệnh, nên phải kiểm tra chất lượng và chăm sóc đúng điều kiện.','Giáo viên minh họa trên cây hoặc mô hình; học sinh nhận diện giâm, chiết, ghép và ghi quy trình quan sát. Phần dùng dao, kéo hoặc xử lí vật liệu phải được người hướng dẫn trực tiếp kiểm soát.',`
Nhân giống vô tính dùng nguồn vật liệu chính nào?|Bộ phận sinh dưỡng của cây|Chỉ hạt tạo do thụ tinh|Chỉ đất trộn phân
Giâm cành tạo cây mới từ đâu?|Đoạn cành tách khỏi cây mẹ được chăm cho ra rễ|Hạt nảy mầm trong quả|Hai cây tự đổi rễ
Chiết cành có đặc điểm nào?|Kích thích cành ra rễ khi còn gắn cây mẹ|Cắt mọi lá rồi gieo hạt|Ghép hai bộ rễ với nhau
Ghép cây kết hợp những phần nào?|Bộ phận ghép và gốc ghép phù hợp|Chỉ hai hạt khô|Đất và vỏ hộp
Chọn cây mẹ nên ưu tiên điều gì?|Khỏe, đúng giống và có đặc tính mong muốn|Đang mắc bệnh nặng|Chỉ cây cao nhất bất kì
Ưu điểm thường gặp của nhân giống vô tính là gì?|Giữ nhiều đặc tính tốt của cây mẹ|Bảo đảm không bao giờ có bệnh|Không cần điều kiện chăm sóc
Vì sao cần kiểm tra bệnh ở cây mẹ?|Mầm bệnh có thể truyền qua vật liệu nhân giống|Cây mẹ không liên quan cây con|Chỉ để chọn màu cành
Gốc ghép và phần ghép cần điều kiện gì?|Khả năng tương hợp phù hợp|Chỉ cùng kích thước lá|Không cần liên quan sinh học
Dao, kéo trong buổi thực hành cần dùng thế nào?|Theo phân công và giám sát của giáo viên|Đùa nghịch giữa nhóm|Đưa lưỡi sắc hướng về bạn
Cây giống mới hình thành cần làm gì?|Chăm sóc và theo dõi điều kiện phù hợp|Bỏ ngay dưới nắng gắt mọi loài|Không cần quan sát
`);
add('fruit',3,'Kĩ thuật trồng và chăm sóc cây ăn quả có múi','Cam, quýt, chanh và bưởi là các cây ăn quả có múi. Cần chọn giống sạch bệnh, nơi trồng phù hợp, thoát nước và chăm sóc theo giai đoạn. Tưới, bón và tỉa cần căn cứ điều kiện thực tế; nhận diện bất thường rồi hỏi chuyên môn, không tự đặt liều thuốc hay phân.','Cùng giáo viên quan sát cây có múi hoặc ảnh, lập phiếu điều kiện trồng và kế hoạch theo dõi; không thực hiện phun thuốc, bón hóa chất hay dùng dụng cụ sắc khi chưa được hướng dẫn.',`
Nhóm nào gồm các cây ăn quả có múi?|Cam, chanh, bưởi|Nhãn, xoài, chuối|Lúa, ngô, khoai
Cây giống có múi nên được chọn theo tiêu chí nào?|Đúng giống, khỏe và nguồn gốc rõ|Chỉ giá rẻ nhất|Lá có triệu chứng bệnh càng nhiều càng tốt
Vườn có múi thường cần chú ý thoát nước vì sao?|Úng kéo dài có thể làm hại bộ rễ|Rễ không cần không khí|Nước ngập thay mọi phân bón
Tưới nước cần căn cứ vào gì?|Độ ẩm đất, thời tiết và giai đoạn cây|Một lượng cố định cho mọi lúc|Chỉ số lá trong ảnh
Tỉa cành hợp lí giúp mục tiêu nào?|Tán thông thoáng và loại cành không phù hợp|Bỏ toàn bộ cành mang lá|Làm cây không còn quang hợp
Bón phân có nên tự tăng gấp nhiều lần để nhanh có quả không?|Không, cần hướng dẫn đúng và cân đối|Có với mọi cây|Có nếu phân màu đẹp
Lá hoặc quả xuất hiện dấu hiệu lạ cần làm gì?|Ghi nhận, báo người hướng dẫn để xác định|Phun bất kì thuốc nào có sẵn|Bỏ qua mọi dấu hiệu
Thu hoạch quả nên dựa vào điều gì?|Mức độ chín phù hợp giống và mục đích|Chỉ quả gần tay nhất|Chỉ chọn ngày có nhiều người
Vì sao cần quản lí cỏ và vệ sinh vườn phù hợp?|Giảm cạnh tranh và hỗ trợ chăm sóc vườn|Thay thế mọi biện pháp trồng|Để đất luôn bị đào xới sâu
Nhật kí chăm sóc có múi nên ghi gì?|Ngày tưới, điều kiện và biểu hiện cây|Chỉ lời hứa năng suất|Chỉ ảnh không ngày
`);
add('fruit',4,'Kĩ thuật trồng và chăm sóc cây nhãn','Nhãn là cây ăn quả thân gỗ, quả thường thành chùm. Lựa chọn giống và vị trí cần xét khí hậu, đất và khả năng thoát nước; chăm sóc gồm tưới, dinh dưỡng và quản lí tán theo giai đoạn. Thu hoạch cần giữ chất lượng và bảo đảm an toàn, không trèo cành nguy hiểm.','Quan sát ảnh cây, chùm hoa và quả nhãn do giáo viên cung cấp; lập lịch theo dõi giai đoạn sinh trưởng và đề xuất cách thu hoạch từ mặt đất có người lớn phụ trách.',`
Nhãn thuộc dạng cây nào?|Cây ăn quả thân gỗ|Cây có thân giả như chuối|Rau ăn lá ngắn ngày
Quả nhãn thường có cách mọc nào?|Thành chùm|Nằm trong củ dưới đất|Mọc trên gai rễ
Phần thịt ăn được của quả nhãn bao quanh gì?|Hạt|Một múi bưởi|Bẹ lá
Khi chọn nơi trồng nhãn, cần xem xét gì?|Khí hậu, đất và thoát nước|Chỉ gần bảng quảng cáo|Chỉ chỗ có nhiều bóng tối
Tán nhãn quá rậm nên được xử lí theo hướng nào?|Tỉa phù hợp để thông thoáng theo hướng dẫn|Chặt mọi cành một lượt tùy ý|Không bao giờ quan sát tán
Cây nhãn ở các giai đoạn khác nhau cần chăm sóc thế nào?|Điều chỉnh nước, dinh dưỡng theo nhu cầu|Luôn cùng mọi thao tác bất kể giai đoạn|Chỉ tưới khi đã chết cành
Vì sao cần theo dõi giai đoạn ra hoa, đậu quả?|Làm căn cứ chăm sóc và phát hiện bất thường|Để bảo đảm mọi hoa thành quả|Để không cần ghi nhật kí
Thu hoạch nhãn bằng cách trèo cành yếu có phù hợp không?|Không, cần phương án an toàn có người lớn|Có nếu quả cao|Có nếu mang giỏ nhỏ
Dấu hiệu thu hoạch nên đối chiếu với gì?|Đặc điểm giống và yêu cầu chất lượng quả|Chỉ giá bán hôm qua|Chỉ kích thước hạt bất kì
Bảng theo dõi nhãn cần phân biệt điều gì?|Quan sát thực tế và dự đoán chưa kiểm chứng|Mọi dự đoán đều là kết quả thật|Không cần ghi ngày
`);
add('fruit',5,'Kĩ thuật trồng và chăm sóc cây xoài','Xoài là cây ăn quả thân gỗ, quả có hạt lớn. Chọn giống và điều kiện trồng phù hợp; chăm sóc cần quản lí tán, nước và dinh dưỡng theo giai đoạn. Bảo vệ quả và thu hoạch đúng độ chín giúp giảm tổn thương; sản lượng không chỉ phụ thuộc vào số hoa ban đầu.','Dưới hướng dẫn giáo viên, quan sát ảnh hoặc cây xoài từ vị trí an toàn; xây phiếu nhu cầu chăm sóc và cách xử lí quả sau thu hoạch, không trèo cây hay tự dùng thuốc.',`
Xoài thuộc nhóm cây nào?|Cây ăn quả thân gỗ|Cây thân giả do bẹ lá|Cây rau lấy củ
Quả xoài thường chứa gì bên trong?|Một hạt lớn|Nhiều múi như bưởi|Một củ hành
Chọn giống xoài cần căn cứ vào gì?|Điều kiện địa phương và mục đích sản xuất|Chỉ tên nghe lạ|Chỉ ảnh quả lớn trên quảng cáo
Vì sao cần tạo tán xoài hợp lí?|Thuận tiện chăm sóc và phân bố cành phù hợp|Để cây không cần lá|Để mọi cành đều chạm đất
Hoa nhiều có bảo đảm mọi hoa đều thành quả không?|Không, còn thụ phấn và điều kiện sinh trưởng|Có luôn|Có nếu chụp ảnh rõ
Tưới cho xoài nên được điều chỉnh theo gì?|Thời tiết, đất và giai đoạn cây|Chỉ cùng số phút mỗi tháng|Không cần xét độ ẩm
Bao hoặc bảo vệ quả theo hướng dẫn có mục đích gì?|Hạn chế tổn thương và một số tác nhân gây hại|Thay mọi dinh dưỡng của cây|Làm quả không cần phát triển
Thu hoạch xoài cần tránh điều gì?|Làm rơi, va đập gây dập quả|Phân loại theo chất lượng|Dùng dụng cụ được người lớn kiểm soát
Xoài bị dập nên được đánh giá thế nào?|Kiểm tra chất lượng, không trộn như quả nguyên vẹn|Coi luôn có chất lượng cao nhất|Che chỗ dập để bán
Muốn so sánh hiệu quả hai giống cần gì?|Dữ liệu cùng điều kiện và thời gian phù hợp|Chỉ một quả đẹp nhất|Chỉ lời đồn không nguồn
`);
add('fruit',6,'Kĩ thuật trồng và chăm sóc cây sầu riêng','Sầu riêng là cây ăn quả thân gỗ nhiệt đới, có quả lớn và vỏ gai. Cây nhạy với điều kiện nước, cần môi trường thích hợp và thoát nước tốt; kĩ thuật chăm sóc phải dựa giống, tuổi cây và địa phương. Khu vực có quả rơi có rủi ro, học sinh chỉ quan sát ngoài vùng nguy hiểm.','Giáo viên dùng ảnh để nhận diện đặc điểm, cho nhóm lập bảng điều kiện vườn và rủi ro; không đứng dưới tán có quả, trèo cây, thu hái hoặc tự dùng hóa chất.',`
Đặc điểm dễ nhận biết của quả sầu riêng là gì?|Quả lớn, vỏ có gai|Quả có nhiều múi vỏ mỏng như cam|Quả mọc thành nải
Sầu riêng thuộc dạng cây nào?|Cây thân gỗ nhiệt đới|Cây thân giả một vụ|Rau ăn rễ
Điều kiện đất cần quan tâm khi trồng là gì?|Khả năng thoát nước và phù hợp bộ rễ|Chỉ màu sỏi trang trí|Đất ngập liên tục càng tốt
Vì sao úng kéo dài gây bất lợi?|Bộ rễ thiếu không khí và dễ bị tổn thương|Cây không cần rễ|Nước thay mọi điều kiện khác
Chăm sóc cây sầu riêng non và đang mang quả có giống hệt không?|Không, cần xét tuổi và giai đoạn cây|Có trong mọi điều kiện|Có nếu cùng giống
Quả nặng có gai tạo rủi ro nào khi rơi?|Gây chấn thương người bên dưới|Chỉ làm tiếng động vui|Không gây nguy hiểm
Học sinh tham quan vườn cần tránh vị trí nào?|Dưới tán có nguy cơ quả rơi|Lối quan sát an toàn đã quy định|Khu trưng bày ảnh cây
Thấy cây suy yếu, cách nào phù hợp?|Ghi dấu hiệu và báo người có chuyên môn|Tự pha thuốc nhiều loại|Tăng phân tùy ý thật nhiều
Chọn cây giống cần ưu tiên gì?|Đúng giống, khỏe và nguồn gốc rõ|Chỉ cây có lá to nhất|Chỉ người bán hứa lãi cao
Kế hoạch trồng cần tính đến điều gì?|Chi phí, thời gian, điều kiện và rủi ro|Chỉ giá một quả lúc đắt nhất|Lợi nhuận chắc chắn mọi năm
`);
add('fruit',7,'Kĩ thuật trồng và chăm sóc cây chuối','Chuối có thân thật dưới đất và thân giả hình thành từ bẹ lá; thường nhân giống bằng chồi hoặc cây giống nuôi cấy mô đạt chất lượng. Chăm sóc cần nước, dinh dưỡng, quản lí chồi và chống đổ theo hướng dẫn; thu hoạch và xử lí buồng cần người có kinh nghiệm kiểm soát an toàn.','Giáo viên cung cấp ảnh cấu tạo và vườn chuối; học sinh phân biệt thân giả, chồi, buồng và nải, lập phiếu theo dõi cây; không tự chặt thân, trèo hoặc nâng buồng nặng.',`
Thân giả cây chuối hình thành chủ yếu từ gì?|Các bẹ lá ôm nhau|Một thân gỗ đặc lâu năm|Các quả ép chặt
Thân thật của chuối nằm chủ yếu ở đâu?|Dưới đất|Trên đầu buồng|Trong cuống từng quả
Chuối thường được nhân giống bằng cách nào?|Chồi hoặc cây nuôi cấy mô đạt chất lượng|Chỉ gieo hạt quả chuối ăn|Cắm quả chín xuống đất
Một buồng chuối gồm nhiều bộ phận nào?|Nải chuối|Múi bưởi|Chùm nhãn
Vì sao cần quản lí chồi hợp lí?|Hạn chế cạnh tranh và bố trí cây kế tiếp|Để không còn cây thay thế|Để mọi chồi chen dày nhất
Chuối cao, mang buồng có thể cần biện pháp gì?|Chống đổ theo hướng dẫn phù hợp|Treo thêm vật nặng|Cắt hết rễ
Tưới chuối nên xét những yếu tố nào?|Nhu cầu cây, độ ẩm và thoát nước|Chỉ màu vỏ quả|Ngập nước liên tục bất kể đất
Cây giống có biểu hiện bệnh nên xử lí gì?|Báo người hướng dẫn, không trồng lẫn tùy ý|Trồng thật sát cây khỏe|Coi bệnh không thể lây
Thu buồng chuối nặng nên do ai kiểm soát?|Người có kinh nghiệm với phương án an toàn|Học sinh tự đứng dưới đỡ|Một bạn làm không dụng cụ
Vì sao cần tránh va đập quả sau thu hoạch?|Giảm dập và tổn thất chất lượng|Làm quả không còn chín|Để tăng khối lượng quả
`);
add('fruit',8,'Dự án: Trồng cây ăn quả','Dự án gồm chọn cây phù hợp thực tiễn, lập kế hoạch và dự toán, trồng chăm sóc có giám sát rồi báo cáo kết quả. Cần nhật kí theo dõi và dữ liệu chi phí thật; thời gian ngắn chỉ đánh giá sinh trưởng, không bịa sản lượng chưa thu hoạch hoặc bảo đảm lợi nhuận.','Giáo viên chọn loài và nơi trồng an toàn, phân công phần việc vừa sức; học sinh ghi chi phí, ảnh có ngày, tỉ lệ sống và sự phát triển. Người lớn xử lí dụng cụ sắc, hóa chất và việc nặng.',`
Bước đầu dự án trồng cây nên làm gì?|Khảo sát điều kiện và chọn cây phù hợp|Mua mọi giống đang quảng cáo|Bịa năng suất trước
Kế hoạch dự án cần có gì?|Nhiệm vụ, người phụ trách, thời gian và vật tư|Chỉ tên nhóm|Chỉ ảnh quả chín
Mười cây giống giá 30 000 đồng/cây có giá bao nhiêu?|300 000 đồng|30 000 đồng|3 000 000 đồng
Thêm 50 000 đồng vật liệu vào 300 000 đồng giống được bao nhiêu?|350 000 đồng|250 000 đồng|305 000 đồng
Có 9 trong 10 cây sống thì tỉ lệ sống là bao nhiêu?|90%|9%|10%
Dự án chưa có quả nên báo cáo sản lượng thế nào?|Ghi chưa thu hoạch, không tự tạo số liệu|Ghi theo điều mong muốn|Lấy năng suất vườn khác nhận là của mình
Nhật kí theo dõi cây cần kèm gì?|Ngày, điều kiện và quan sát cụ thể|Chỉ kết luận cây tốt|Chỉ ảnh không mốc thời gian
So sánh chi phí dự kiến và thực tế để làm gì?|Giải thích chênh lệch và rút kinh nghiệm|Che khoản phát sinh|Bảo đảm năm sau không đổi
Việc dùng thuốc bảo vệ thực vật trong dự án do ai quyết định?|Người có chuyên môn theo quy định và hướng dẫn|Học sinh tự pha theo tin mạng|Bất kì bạn nào muốn thử
Tiêu chí đánh giá dự án nên gồm gì?|Quy trình, minh chứng, kết quả và an toàn|Chỉ cây cao nhất|Chỉ nhóm báo lãi nhiều nhất
`);
add('food',1,'Thành phần dinh dưỡng trong thực phẩm','Thực phẩm cung cấp protein, lipid, carbohydrate, vitamin, chất khoáng, nước và chất xơ với vai trò khác nhau. Bữa ăn cần đa dạng và phù hợp nhu cầu, không coi một món là đủ mọi chất hay thực phẩm có thể thay thuốc; thông tin nhãn giúp nhận diện thành phần.','Giáo viên cung cấp nhãn hoặc hình thực phẩm; học sinh lập bảng nhóm chất và vai trò, đề xuất cách phối hợp bữa ăn đa dạng, không thử thực phẩm lạ hoặc suy đoán bệnh từ khẩu phần.',`
Protein có vai trò nổi bật nào?|Xây dựng và sửa chữa mô|Thay hoàn toàn nước uống|Chỉ tạo vị ngọt
Carbohydrate có vai trò chính nào?|Cung cấp năng lượng|Chỉ tạo xương bằng canxi|Thay mọi vitamin
Lipid còn giúp cơ thể hấp thu nhóm vitamin nào?|A, D, E, K|Chỉ vitamin C|Chỉ vitamin B1
Rau và quả góp phần cung cấp gì?|Chất xơ, vitamin và chất khoáng|Chỉ protein như thịt|Không có chất dinh dưỡng
Nước có vai trò nào trong cơ thể?|Môi trường cho hoạt động và vận chuyển các chất|Chỉ tạo màu da|Có thể bỏ hoàn toàn
Chất xơ có ích gì trong chế độ ăn?|Hỗ trợ hoạt động tiêu hóa|Thay toàn bộ chất đạm|Làm mọi thực phẩm vô trùng
Bữa ăn đa dạng giúp mục tiêu nào?|Phối hợp nhiều nguồn chất dinh dưỡng|Bảo đảm không bao giờ mắc bệnh|Không cần xét nhu cầu cá nhân
Một thực phẩm duy nhất có nên coi là đủ mọi nhu cầu không?|Không, cần phối hợp thực phẩm phù hợp|Có nếu quảng cáo tốt|Có nếu đắt tiền
Nguồn protein thường gặp là nhóm nào?|Cá, thịt, trứng, đậu|Chỉ đường trắng và dầu|Chỉ nước lọc
Đọc bảng dinh dưỡng cần chú ý gì?|Lượng tính theo khẩu phần hoặc 100 g|Chỉ màu mặt trước bao bì|Chỉ hình món ăn
`);
add('food',2,'Lựa chọn và bảo quản thực phẩm','Lựa chọn cần nguồn gốc, trạng thái, nhãn và hạn sử dụng; bảo quản phải phù hợp từng thực phẩm và điều kiện ghi trên nhãn. Làm lạnh, đông lạnh, làm khô có tác dụng khác nhau nhưng không khiến thực phẩm an toàn vô hạn; phải tách sống chín và không nếm thử để kiểm tra đồ nghi hỏng.','Dùng bao bì sạch và hình minh họa do giáo viên chuẩn bị; nhóm phân loại nơi bảo quản theo nhãn, nhận diện thực phẩm cần loại bỏ, không mang đồ nghi hỏng để nếm thử.',`
Khi chọn thực phẩm đóng gói cần xem thông tin nào?|Nguồn gốc, hạn và hướng dẫn bảo quản|Chỉ hình đẹp|Chỉ bao bì lớn
Bao bì phồng bất thường hoặc rò rỉ nên xử lí thế nào?|Không sử dụng, báo người phụ trách|Nếm thử trước|Che chỗ rò rồi cất
Làm lạnh có khiến thực phẩm an toàn mãi không?|Không, vẫn có thời hạn và điều kiện|Có với mọi thực phẩm|Có nếu cửa tủ đóng
Thực phẩm sống và thức ăn chín nên bố trí thế nào?|Tách riêng, đựng phù hợp để tránh nhiễm chéo|Để chồng tiếp xúc trực tiếp|Trộn chung để tiết kiệm chỗ
Làm khô hỗ trợ bảo quản bằng cách nào?|Giảm lượng nước sẵn có trong thực phẩm|Tạo thêm nước tự do|Thay mọi yêu cầu vệ sinh
Thực phẩm đông lạnh cần chú ý điều gì?|Duy trì điều kiện và làm theo hướng dẫn|Rã đông rồi cấp đông vô hạn|Bỏ mọi kiểm tra nhãn
Muốn biết cách bảo quản sản phẩm cụ thể nên xem gì?|Hướng dẫn trên nhãn và nguồn tin cậy|Chỉ cách của sản phẩm khác|Chỉ lời đồn
Rau bị mốc hoặc có dấu hiệu hỏng nên làm gì?|Loại bỏ theo hướng dẫn, không nếm thử|Nếm phần mốc để kiểm tra|Trộn vào rau tươi
Vì sao cần che đậy thực phẩm đúng cách?|Hạn chế bụi, côn trùng và nhiễm bẩn|Để không cần rửa tay|Để kéo dài vô hạn
Chọn thực phẩm theo mùa, hợp nhu cầu có lợi gì?|Dễ bố trí bữa ăn và hạn chế lãng phí|Bảo đảm mọi món chữa bệnh|Không cần xét chất lượng
`);
add('food',3,'Một số ngành nghề liên quan đến chế biến thực phẩm','Ngành thực phẩm gồm các nhiệm vụ chuẩn bị, chế biến, tổ chức bữa ăn và kiểm soát chất lượng. Người làm nghề cần kĩ năng phù hợp, giữ vệ sinh, trách nhiệm với người dùng, hợp tác và cập nhật quy trình; yêu thích nấu ăn cần đi cùng đào tạo, không thay bằng cam kết thu nhập.','Giáo viên cung cấp mô tả công việc công khai; nhóm so sánh đầu bếp, thợ chế biến và người kiểm soát chất lượng, chỉ quan sát thiết bị nguy hiểm từ khoảng cách được cho phép.',`
Đầu bếp thường thực hiện nhiệm vụ nào?|Chuẩn bị và chế biến món ăn|Chỉ sửa đường dây điện|Chỉ thiết kế nhà cao tầng
Người kiểm soát chất lượng thực phẩm chú trọng gì?|Đối chiếu sản phẩm với yêu cầu chất lượng|Chỉ trang trí bàn ăn|Chỉ tăng tốc độ bán
Chuẩn bị đồ ăn nhanh vẫn phải đáp ứng điều gì?|Vệ sinh và quy trình an toàn|Chỉ tốc độ, bỏ mọi vệ sinh|Không cần biết nguyên liệu
Vì sao nghề thực phẩm cần trách nhiệm?|Sản phẩm liên quan trực tiếp người sử dụng|Vì lỗi không ảnh hưởng ai|Chỉ để có đồng phục đẹp
Kĩ năng hợp tác giúp ích gì trong bếp?|Phối hợp thời gian và phần việc|Bỏ qua người phụ trách|Làm mọi người dùng chung dao bẩn
Khách báo dị ứng thành phần, người làm nghề cần gì?|Thông tin chính xác và xử lí theo quy trình|Đoán rằng ăn ít không sao|Giấu thành phần khỏi khách
Muốn tìm hiểu nghề chế biến nên xem nguồn nào?|Chương trình đào tạo và mô tả công việc|Chỉ video khoe thu nhập|Chỉ một ảnh món đẹp
Sở thích nấu ăn có thay hoàn toàn đào tạo nghề không?|Không, còn kĩ năng và yêu cầu chuyên môn|Có với mọi vị trí|Có nếu nấu cho bạn một lần
Trong chuyến tham quan bếp, học sinh cần làm gì?|Theo người hướng dẫn và khu vực cho phép|Tự bật máy cắt|Chạm nồi nóng để kiểm tra
Phẩm chất phù hợp nghề thực phẩm là gì?|Cẩn thận, trung thực và giữ vệ sinh|Giấu nguyên liệu kém chất lượng|Bỏ hạn dùng để tiết kiệm
`);
add('food',4,'An toàn lao động và an toàn vệ sinh thực phẩm','An toàn lao động phòng bỏng, đứt tay, điện và các tai nạn trong bếp; an toàn vệ sinh thực phẩm hạn chế mối nguy sinh học, hóa học, vật lí. Cần vệ sinh tay, dụng cụ, tách sống chín, dùng nước và nguyên liệu phù hợp, tuân thủ quy trình và thông tin dị ứng.','Giáo viên tổ chức nhận diện nguy cơ bằng tranh; học sinh lập sơ đồ bếp sạch và bảng kiểm. Dụng cụ sắc, nguồn nhiệt và thiết bị điện chỉ dùng khi được hướng dẫn, giám sát trực tiếp.',`
Dao để chìa lưỡi ra mép bàn tạo nguy cơ nào?|Đứt tay hoặc rơi gây chấn thương|Chỉ giảm hương vị|Làm tăng dinh dưỡng
Tay ướt dùng thiết bị điện có phù hợp không?|Không, cần dừng và làm theo hướng dẫn an toàn|Có nếu thao tác nhanh|Có nếu thiết bị nhỏ
Rửa tay trước chế biến nhằm mục đích nào?|Hạn chế truyền nhiễm bẩn vào thực phẩm|Thay mọi bước làm chín|Chỉ để tay thơm
Dùng chung thớt bẩn cho thịt sống và thức ăn chín gây nguy cơ gì?|Nhiễm chéo|Tăng độ tươi|Tự tiệt trùng
Mảnh kính trong thực phẩm thuộc mối nguy nào?|Vật lí|Chỉ dinh dưỡng|Chỉ sinh học
Dư lượng hóa chất không phù hợp thuộc mối nguy nào?|Hóa học|Chỉ cơ học của dao|Chỉ màu sắc
Sàn bếp có nước tràn cần làm gì?|Báo và xử lí an toàn để tránh trượt|Chạy qua thật nhanh|Để nguyên đến cuối tuần
Ngửi thấy mùi khí gas bất thường nên làm gì?|Rời nguy cơ, báo người lớn theo quy trình an toàn|Bật lửa kiểm tra|Tự tháo đường gas
Thành phần có thể gây dị ứng cần được xử lí thế nào?|Cung cấp thông tin đúng, tránh nhiễm chéo|Giấu vì lượng rất ít|Khẳng định không ai dị ứng
Thực phẩm nghi hỏng có nên nếm để xác định không?|Không|Có nếu nếm ít|Có khi thêm gia vị
`);
add('food',5,'Dự án: Tính toán chi phí bữa ăn theo thực đơn','Dự án xác định số người, thực đơn, nhu cầu nguyên liệu rồi lập bảng chi phí với đơn vị thống nhất. Giá cần có nguồn và thời điểm; tổng gồm khoản liên quan phù hợp, kiểm tra khả năng đáp ứng ngân sách và tránh lãng phí. Không bịa thực chi hay suy nhu cầu sức khỏe cá nhân chỉ từ ứng dụng.','Giáo viên giao quy mô bữa ăn và ngân sách giả định; học sinh khảo sát giá công khai, tính bảng nguyên liệu, đối chiếu thực đơn và giải thích chênh lệch, không tự mua hay chế biến ngoài giám sát.',`
Trước dự toán bữa ăn cần xác định gì?|Số người và thực đơn|Chỉ màu đĩa|Chỉ tên nhà hàng nổi tiếng
Thành tiền nguyên liệu tính bằng gì?|Khối lượng nhân đơn giá cùng đơn vị|Khối lượng cộng giá|Giá chia số món bất kì
0,5 kg nguyên liệu giá 80 000 đồng/kg tốn bao nhiêu?|40 000 đồng|80 000 đồng|160 000 đồng
0,3 kg rau giá 20 000 đồng/kg tốn bao nhiêu?|6 000 đồng|60 000 đồng|23 000 đồng
Bữa ăn có ba khoản 40 000, 6 000, 14 000 đồng, tổng là bao nhiêu?|60 000 đồng|50 000 đồng|70 000 đồng
Tổng 60 000 đồng cho 4 người, bình quân mỗi người bao nhiêu?|15 000 đồng|24 000 đồng|64 000 đồng
Giá ghi theo kg còn lượng cần tính bằng g thì phải làm gì?|Đổi đơn vị thống nhất trước khi nhân|Nhân trực tiếp mọi con số|Bỏ phần đơn vị
Bảng giá cần ghi thời điểm khảo sát vì sao?|Giá có thể thay đổi theo nơi và thời gian|Để giá không đổi nữa|Chỉ để đủ cột
Chi phí vượt ngân sách nên điều chỉnh thế nào?|Xem lại thực đơn, lượng và lựa chọn phù hợp|Dùng nguyên liệu hỏng cho rẻ|Giấu khoản vượt
Chưa mua thực tế thì báo cáo chi phí ở dạng nào?|Dự toán có căn cứ, không nhận là thực chi|Hóa đơn đã thanh toán|Doanh thu chắc chắn
`);
add('food',6,'Chế biến thực phẩm có sử dụng nhiệt','Luộc, nấu, kho dùng môi trường nước; hấp chủ yếu dùng hơi nước, nướng dùng tác động nhiệt, rán dùng chất béo nóng. Cần chọn phương pháp hợp nguyên liệu và yêu cầu món, bảo đảm làm chín theo quy trình đáng tin cậy; hạn chế hao hụt dinh dưỡng và rủi ro bỏng, dầu bắn, cháy.','Giáo viên lựa chọn món và quy trình an toàn, trực tiếp kiểm soát dao, nguồn nhiệt và thiết bị; học sinh được phân công sơ chế phù hợp, ghi phương pháp, quan sát và đánh giá sản phẩm. Không tự thử công thức bảo quản đồ ăn lâu ngày.',`
Luộc sử dụng môi trường truyền nhiệt chủ yếu nào?|Nước|Chỉ không khí lạnh|Đất khô
Hấp làm chín chủ yếu nhờ gì?|Hơi nước nóng|Nước đá|Muối khô không nhiệt
Rán thường sử dụng môi trường nào?|Chất béo nóng|Chỉ nước lạnh|Chỉ không khí trong tủ mát
Nướng có đặc điểm nào?|Làm chín bằng tác động nhiệt khi nướng|Ngâm thực phẩm lạnh|Trộn giấm không nhiệt
Chọn phương pháp chế biến cần căn cứ vào gì?|Nguyên liệu và yêu cầu của món|Chỉ tên người nấu|Chỉ màu tạp dề
Vì sao không nên để dầu quá nóng gây khói?|Có nguy cơ cháy và giảm chất lượng dầu|Làm dầu luôn an toàn hơn|Thay mọi kiểm soát nhiệt
Cho thực phẩm ướt vào dầu nóng tạo nguy cơ gì?|Dầu bắn gây bỏng|Làm dầu tự nguội hoàn toàn|Không có nguy cơ
Làm chín thực phẩm có nghĩa mọi khâu sau đó đều an toàn không?|Không, vẫn cần tránh nhiễm bẩn sau nấu|Có, không cần dụng cụ sạch|Có thể để bất kì đâu vô hạn
Nấu quá lâu không cần thiết có thể gây điều gì?|Hao hụt dinh dưỡng và giảm chất lượng|Tăng mọi vitamin mãi mãi|Làm món không thể bị dập
Học sinh được bật nguồn nhiệt khi nào?|Khi được giao và giám sát trực tiếp|Bất kì lúc nào thích|Khi giáo viên đã ra ngoài
`);
add('food',7,'Chế biến thực phẩm không sử dụng nhiệt','Phương pháp không dùng nhiệt gồm trộn dầu giấm, trộn hỗn hợp và muối chua theo quy trình phù hợp. Nguyên liệu phải an toàn để ăn trực tiếp hoặc đã làm chín khi cần; gia vị, chua hay mặn không bảo đảm diệt mọi tác nhân gây bệnh. Vẫn phải giữ vệ sinh, điều kiện bảo quản và lưu ý dị ứng.','Giáo viên lựa chọn món trộn từ nguyên liệu an toàn đã sơ chế phù hợp; học sinh làm phần việc được giao, kiểm tra dụng cụ sạch và thông tin thành phần. Muối chua chỉ phân tích quy trình hoặc quan sát mẫu được kiểm soát; không tự lên men để ăn.',`
Trộn dầu giấm thuộc nhóm chế biến nào?|Không dùng nhiệt trong bước trộn|Luôn phải rán ngập dầu|Luôn phải nướng trên than
Trộn hỗn hợp có thể dùng loại nguyên liệu nào?|Nguyên liệu ăn ngay an toàn hoặc đã làm chín phù hợp|Mọi thịt sống không xử lí|Thực phẩm đã mốc
Muối chua có liên quan quá trình nào?|Lên men trong điều kiện được kiểm soát|Đóng băng hoàn toàn|Nướng khô ở nhiệt cao
Giấm có bảo đảm làm mọi thịt cá sống an toàn không?|Không|Có với mọi loại|Có nếu thêm màu đẹp
Không dùng nhiệt có đồng nghĩa không cần vệ sinh không?|Không, vẫn cần vệ sinh nghiêm ngặt|Có vì không bật bếp|Có nếu món ăn lạnh
Món trộn nên được phối hợp theo nguyên tắc nào?|Giữ nguyên liệu sạch và theo quy trình phù hợp|Trộn bằng dụng cụ vừa cắt thịt sống chưa rửa|Dùng tay bẩn cho nhanh
Một nguyên liệu gây dị ứng cho người ăn nên làm gì?|Điều chỉnh món và kiểm soát nhiễm chéo|Giấu dưới rau|Khẳng định giấm xóa mọi dị ứng
Sản phẩm lên men có dấu hiệu hỏng nên làm gì?|Không nếm, báo người hướng dẫn|Vớt chỗ lạ rồi ăn thử|Thêm đường để che mùi
Vì sao cần đọc quy trình đáng tin cậy trước muối chua?|Điều kiện chế biến ảnh hưởng chất lượng và an toàn|Mọi lượng muối đều giống nhau|Chỉ để món có tên hay
Đánh giá món trộn nên kết hợp yếu tố nào?|Vệ sinh, thành phần, cảm quan và quy trình|Chỉ màu đẹp|Chỉ ăn thử càng nhiều càng tốt
`);
