// Original targeted supplements for the revised publisher book. Book lesson IDs
// distinguish historical and geographical numbering. No old regional statistics.
export const secondaryHistory9Banks=[];
const sourceUrl='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/shs-lich-su-va-dia-ly.4495357589';
function add(title,units,summary,text,activity){const rows=text.trim().split('\n').map(r=>r.split('|'));if(rows.length!==10||rows.some(r=>r.length!==4))throw Error(title);secondaryHistory9Banks.push({title,sourceUrl,sourceUnits:units,summary,rows,activity:activity||'Lập bảng nguyên nhân, biểu hiện và tác động có dẫn nguồn; phân biệt dữ kiện với nhận định, ghi rõ mốc thời gian.',rubric:['Nêu đúng sự kiện và bối cảnh','Giải thích quan hệ bằng căn cứ','Đọc bản đồ hoặc dữ liệu, ghi nguồn và giới hạn']});}
add('LS18: Trật tự thế giới, Liên bang Nga và Mỹ sau 1991',['LS18'],
'Sau khi Liên Xô tan rã, trật tự hai cực chấm dứt; quan hệ quốc tế chuyển động với nhiều trung tâm quyền lực, vừa hợp tác vừa cạnh tranh. Liên bang Nga kế thừa địa vị quốc tế của Liên Xô và trải qua chuyển đổi kinh tế. Mỹ tiếp tục có ảnh hưởng lớn, nhưng không thể coi thế giới chỉ do một nước quyết định.',`
Sự kiện1991 tác động trực tiếp trật tự hai cực là gì?|Liên Xô tan rã|Liên hợp quốc ra đời|Chiến tranh thế giới thứ nhất
Trật tự hai cực cũ gắn chủ yếu với hai bên nào?|Mỹ và Liên Xô|Nga và ASEAN|Nhật và Ấn Độ
Sau1991 quan hệ quốc tế có đặc điểm nào?|Hợp tác và cạnh tranh cùng tồn tại|Mọi xung đột biến mất|Không còn liên hệ kinh tế
Liên bang Nga hình thành trong bối cảnh nào?|Liên Xô tan rã|Cách mạng Pháp|Thành lập ASEAN
Chuyển đổi kinh tế Nga đầu1990 có đặc điểm gì?|Nhiều khó khăn và biến động|Không có thay đổi|Chỉ phát triển ổn định liên tục
Mỹ sau1991 có vị trí gì?|Một cường quốc có ảnh hưởng lớn|Không tham gia quốc tế|Không có nền kinh tế
Nhiều trung tâm quyền lực phát triển gợi xu hướng nào?|Đa cực|Chỉ một đế quốc cổ|Không có cạnh tranh
Hội nhập quốc tế không đồng nghĩa gì?|Mất mọi khác biệt lợi ích|Tăng giao lưu|Tăng hợp tác
Nhận định về quan hệ quốc tế cần dựa gì?|Mốc thời gian và chứng cứ|Chỉ khẩu hiệu|Một hình ảnh không ngày
So sánh hai giai đoạn nên dùng gì?|Cùng tiêu chí và bối cảnh tương ứng|Chỉ một sự kiện|Chỉ ý kiến mình thích
`);
add('LS19: Châu Á và hợp tác khu vực sau 1991',['LS19'],
'Châu Á sau1991 có biến đổi kinh tế, hội nhập và hợp tác khu vực đồng thời tồn tại tranh chấp, chênh lệch phát triển. Trung Quốc tiếp tục cải cách; ASEAN mở rộng thành viên và liên kết. Không suy từ tăng trưởng một chỉ số thành kết luận mọi mặt đều tiến bộ.',`
Trung Quốc sau1991 tiếp tục đường lối kinh tế nào?|Cải cách và mở cửa|Đóng mọi ngoại thương|Trở về kinh tế lãnh địa
Việt Nam gia nhập ASEAN năm nào?|1995|1945|2007
ASEAN mở rộng phản ánh xu hướng gì?|Hợp tác khu vực|Tách biệt mọi nền kinh tế|Xóa mọi nhà nước
Tăng giao thương có thể tạo cơ hội gì?|Thị trường và trao đổi công nghệ|Không cần sản xuất|Không còn cạnh tranh
Tăng trưởng kinh tế có tự chứng minh không còn bất bình đẳng không?|Không|Có|Chỉ khi dân số đông
Một thách thức khu vực còn tồn tại là gì?|Tranh chấp và chênh lệch phát triển|Không còn thiên tai|Không còn đô thị
Hợp tác giải quyết vấn đề chung cần gì?|Đối thoại và cơ chế phối hợp|Chỉ lợi ích một bên|Bỏ mọi thỏa thuận
Dữ liệu so tăng trưởng cần kiểm tra gì?|Chỉ tiêu, năm, đơn vị và nguồn|Chỉ con số lớn|Chỉ màu biểu đồ
So sánh thành tựu hai nước cần gì?|Tiêu chí tương ứng và điều kiện riêng|Xếp hạng cảm tính|Một ảnh đường phố
Phát triển bền vững cần kết hợp gì?|Kinh tế, xã hội và môi trường|Chỉ tăng sản lượng|Chỉ số nhà cao tầng
`);
add('LS21: Cách mạng khoa học, kĩ thuật và toàn cầu hóa',['LS21'],
'Cách mạng khoa học–kĩ thuật hiện đại phát triển mạnh từ nửa sau thế kỉXX; khoa học ngày càng trực tiếp thúc đẩy sản xuất. Công nghệ thông tin, vật liệu, năng lượng, sinh học tạo cơ hội và rủi ro. Toàn cầu hóa tăng liên hệ, phụ thuộc kinh tế, đòi hỏi năng lực thích ứng và bảo vệ môi trường.',`
Đặc điểm nổi bật của khoa học hiện đại là gì?|Gắn ngày càng trực tiếp với sản xuất|Chỉ tách khỏi đời sống|Không cần thực nghiệm
Internet thuộc thành tựu nổi bật lĩnh vực nào?|Công nghệ thông tin|Chỉ luyện kim cổ|Chỉ nông cụ đá
Công nghệ sinh học ứng dụng vào đâu?|Y tế, nông nghiệp và nhiều lĩnh vực|Chỉ âm nhạc|Không có sản phẩm
Năng lượng tái tạo được nghiên cứu nhằm gì?|Đa dạng nguồn và giảm tác động phù hợp|Tạo năng lượng từ hư vô|Không cần tài nguyên
Khoa học kĩ thuật có thể gây hệ quả nào cần quản lí?|Ô nhiễm và nguy cơ sử dụng gây hại|Không có rủi ro|Mọi lợi ích chia đều tự động
Toàn cầu hóa tăng điều gì?|Liên hệ và phụ thuộc giữa các nền kinh tế|Tách biệt tuyệt đối|Không còn thương mại
Chuỗi cung ứng quốc tế thể hiện gì?|Sản xuất phân công qua nhiều nơi|Mọi hàng chỉ làm tại một nhà|Không cần vận tải
Hội nhập tạo thách thức gì?|Cạnh tranh và yêu cầu kĩ năng|Không cần học|Không có biến động
Sử dụng công nghệ có trách nhiệm cần gì?|Cân nhắc lợi ích, an toàn và đạo đức|Chỉ chạy theo mới|Bỏ qua dữ liệu riêng
Muốn đánh giá thành tựu cần nêu gì?|Ứng dụng, bằng chứng và giới hạn|Chỉ tên nổi tiếng|Chỉ năm sinh người phát minh
`);
add('ĐL1–2: Dân số, dân tộc và phân bố dân cư',['DL1','DL2'],
'Việt Nam có54dân tộc; cộng đồng cần bình đẳng, tôn trọng bản sắc. Phân bố dân cư chịu tác động tự nhiên, lịch sử và kinh tế xã hội, không đồng đều giữa núi, đồng bằng và đô thị. Mật độ là dân số chia diện tích; quần cư nông thôn, thành thị có đặc trưng hoạt động và tổ chức không gian.',`
Việt Nam có bao nhiêu dân tộc?|54|64|34
Tôn trọng đa dạng dân tộc cần gì?|Bình đẳng và gìn giữ bản sắc|Định kiến|Ép mọi cộng đồng giống nhau
Mật độ dân số tính thế nào?|Dân số chia diện tích|Diện tích chia dân số|Dân số nhân diện tích
2000người trên10km² có mật độ gì?|200người/km²|20người/km²|20000người/km²
Đồng bằng thường đông dân do gì?|Điều kiện cư trú và phát triển kinh tế thuận lợi|Chỉ vì diện tích lớn|Không có lịch sử
Miền núi thưa dân không có nghĩa gì?|Không có tiềm năng phát triển|Điều kiện phân bố khác|Giao thông có ảnh hưởng
Quần cư thành thị thường gắn nhiều với gì?|Công nghiệp và dịch vụ|Chỉ tự cung nông nghiệp|Chỉ săn bắt
Đô thị hóa gồm thay đổi nào?|Tỉ lệ dân đô thị và lối sống, không gian đô thị|Chỉ tăng một tòa nhà|Chỉ đổi tên làng
Di cư có thể làm thay đổi gì?|Phân bố dân cư và nguồn lao động|Chỉ địa hình|Không có ảnh hưởng
Đọc số dân cần gắn với gì?|Thời điểm và phạm vi thống kê|Chỉ con số|Chỉ tên biểu đồ
`);
add('ĐL3–4: Lao động, việc làm và thu nhập địa phương',['DL3','DL4'],
'Nguồn lao động là nguồn lực phát triển; chất lượng được nâng qua giáo dục, đào tạo và sức khỏe. Việc làm liên quan chuyển dịch ngành, nơi sống và kĩ năng. Khảo sát địa phương cần định nghĩa chỉ tiêu, mẫu và thời điểm; so thu nhập phải cùng đơn vị, không tiết lộ dữ liệu cá nhân.',`
Đào tạo nghề có tác dụng gì?|Nâng kĩ năng đáp ứng công việc|Tự bảo đảm mọi người có việc|Thay mọi kinh nghiệm
Chuyển dịch lao động có thể đi theo hướng nào?|Tăng vai trò công nghiệp và dịch vụ|Chỉ một ngành mãi mãi|Không liên quan kinh tế
Thiếu việc làm khác thất nghiệp ở đâu?|Có việc nhưng thời gian hoặc thu nhập chưa đủ theo chỉ tiêu|Hai từ luôn giống|Thiếu việc là không có dân số
Khảo sát việc làm cần xác định gì?|Đối tượng, câu hỏi và thời gian|Chỉ tên người trả lời|Chỉ ảnh đẹp
Dữ liệu thu nhập nên thu thế nào?|Ẩn danh và chỉ thu thông tin cần thiết|Đăng tên và tiền từng người|Ép trả lời
So sánh thu nhập hai vùng cần gì?|Cùng chỉ tiêu và thời điểm|Một vùng theo tháng, một vùng theo năm|Chỉ một trường hợp
Việc làm địa phương chịu ảnh hưởng gì?|Cơ cấu kinh tế và kĩ năng lao động|Chỉ thời tiết một ngày|Chỉ tên địa danh
Công nghệ mới có thể tác động lao động thế nào?|Thay nhiệm vụ và nhu cầu kĩ năng|Mọi nghề biến mất|Không ai cần học
Báo cáo khảo sát cần nêu giới hạn gì?|Mẫu và phạm vi dữ liệu|Không cần nguồn|Chỉ kết luận chắc chắn
Giải pháp việc làm nên gắn gì?|Đào tạo, thông tin và nhu cầu thực|Lời hứa lương cao|Chỉ khẩu hiệu
`,'Thiết kế phiếu khảo sát ẩn danh giả định, xử lí bảng mẫu việc làm và thu nhập cùng đơn vị; nêu giới hạn.');
add('ĐL5–7: Nông nghiệp, lâm nghiệp, thủy sản và mô hình sản xuất',['DL5','DL6','DL7'],
'Nông nghiệp chịu ảnh hưởng đất, khí hậu, nước, lao động, thị trường và công nghệ; cây lúa gắn đồng bằng, cây lâu năm với điều kiện vùng phù hợp. Lâm nghiệp bao gồm trồng, bảo vệ, khai thác hợp lí; thủy sản có khai thác và nuôi trồng. Mô hình hiệu quả cần xét cả sản lượng, chi phí và môi trường.',`
Nhân tố tự nhiên trực tiếp ảnh hưởng trồng trọt là gì?|Đất, khí hậu và nước|Chỉ quảng cáo|Chỉ tên doanh nghiệp
Thị trường ảnh hưởng sản xuất bằng gì?|Nhu cầu, giá và khả năng tiêu thụ|Không có ảnh hưởng|Chỉ làm thay thời tiết
Lúa nước thuận lợi ở đâu?|Đồng bằng có nước và đất phù hợp|Mọi đỉnh núi đá|Chỉ hoang mạc
Cây lâu năm cần chọn theo gì?|Sinh thái và điều kiện vùng|Chỉ giá năm trước|Trồng giống nhau mọi nơi
Lâm nghiệp bền vững cần gì?|Trồng, bảo vệ và khai thác hợp lí|Chỉ chặt cây|Bỏ phòng cháy
Nuôi trồng thủy sản khác khai thác ở đâu?|Chủ động nuôi trong môi trường quản lí|Chỉ đánh bắt tự nhiên|Không cần giống
Nuôi mật độ cao quá có nguy cơ gì?|Ô nhiễm và dịch bệnh|Không cần thức ăn|Luôn giảm chi phí
Công nghệ giúp nông nghiệp thế nào?|Theo dõi, cải tiến năng suất và chất lượng|Loại bỏ mọi thiên tai|Không cần lao động
Mô hình doanh thu cao đã chắc hiệu quả chưa?|Chưa, cần chi phí và tác động|Chắc chắn|Không cần số liệu
Báo cáo mô hình cần có gì?|Điều kiện, quy trình, kết quả và nguồn|Chỉ lời khen|Chỉ ảnh sản phẩm
`,'Viết báo cáo mô hình nông nghiệp giả định bằng dữ liệu cho sẵn, tính thu trừ chi và nêu tác động môi trường.');
add('ĐL8–9: Công nghiệp, phân bố và trung tâm',['DL8','DL9'],
'Công nghiệp phát triển nhờ tài nguyên, lao động, thị trường, hạ tầng, vốn và công nghệ. Các ngành năng lượng, chế biến thực phẩm và công nghiệp hiện đại có yêu cầu đầu vào khác nhau. Trung tâm công nghiệp tập trung nhiều hoạt động sản xuất, cần đọc bản đồ theo kí hiệu và thời điểm, không suy từ quy mô hình vẽ ra số liệu.',`
Công nghiệp chế biến thực phẩm thường gắn với gì?|Nguyên liệu và thị trường|Chỉ đỉnh núi cao|Không cần vận tải
Thủy điện phụ thuộc trực tiếp yếu tố nào?|Dòng chảy và địa hình|Chỉ gió|Chỉ dầu mỏ
Nhiệt điện cần quan tâm gì?|Nhiên liệu, nước và tác động môi trường|Không có phát thải|Không cần hạ tầng
Công nghiệp công nghệ cao cần nguồn lực nào?|Nhân lực, công nghệ và hạ tầng|Chỉ lao động chưa đào tạo|Chỉ đất rẻ
Giao thông thuận lợi giúp công nghiệp gì?|Vận chuyển đầu vào và sản phẩm|Tự tạo nguyên liệu|Không cần thị trường
Trung tâm công nghiệp là gì?|Nơi tập trung hoạt động công nghiệp có liên hệ|Mọi nơi có một xưởng nhỏ|Chỉ một khu dân cư
Xác định trung tâm trên bản đồ cần xem gì?|Chú giải và kí hiệu|Chỉ màu nền|Chỉ tên tỉnh
Kí hiệu lớn hơn có luôn cho biết chính xác sản lượng không?|Không, phải đọc chú giải và số liệu|Có|Chỉ cần đo trên màn hình
Phát triển công nghiệp xanh cần gì?|Hiệu quả tài nguyên và giảm ô nhiễm|Chỉ sơn nhà máy xanh|Bỏ xử lí chất thải
Báo cáo phân bố nên kết hợp gì?|Bản đồ, nguồn số liệu và nhân tố giải thích|Chỉ danh sách tên|Chỉ ý kiến cá nhân
`,'Đọc bản đồ công nghiệp giáo viên cung cấp; xác định trung tâm theo kí hiệu, giải thích vị trí và giới hạn dữ liệu.');
add('ĐL10–11: Dịch vụ, thương mại, du lịch và xu hướng',['DL10','DL11'],
'Dịch vụ kết nối sản xuất và nhu cầu xã hội. Giao thông phụ thuộc mạng tuyến, đầu mối, hàng hóa và hành khách; thương mại gồm trong nước và quốc tế. Du lịch dựa vào tài nguyên tự nhiên, văn hóa, hạ tầng và chất lượng dịch vụ. Kinh tế số mở cơ hội nhưng cần quản lí dữ liệu, chất lượng và môi trường.',`
Vận tải có vai trò gì với sản xuất?|Kết nối vật tư, sản phẩm và thị trường|Thay mọi sản xuất|Chỉ chở khách du lịch
Một đầu mối giao thông phát triển nhờ gì?|Vị trí kết nối nhiều tuyến và nhu cầu|Chỉ tên lớn|Không cần hàng hóa
Thương mại trong nước khác quốc tế thế nào?|Phạm vi trao đổi hàng hóa, dịch vụ|Chỉ khác màu tiền|Không có khác biệt
Xuất khẩu là gì?|Bán hàng hoặc dịch vụ ra nước ngoài theo thống kê|Mua từ nước ngoài|Chỉ chuyển trong làng
Du lịch cần kết hợp tài nguyên với gì?|Hạ tầng và dịch vụ phù hợp|Chỉ cảnh đẹp|Không cần bảo tồn
Du lịch tăng quá tải có thể gây gì?|Sức ép rác, nước và sinh cảnh|Không ảnh hưởng cộng đồng|Tự làm sạch môi trường
Thương mại điện tử thay đổi gì?|Cách kết nối người bán và người mua|Xóa mọi chi phí|Không cần bảo vệ người mua
Xu hướng ngành cần đánh giá qua gì?|Chuỗi dữ liệu có mốc và chỉ tiêu|Một tin quảng cáo|Một lượt xem
So sánh khách du lịch cần cùng gì?|Phạm vi, thời gian và cách đếm|Bất cứ con số nào|Chỉ tên địa điểm
Giải pháp dịch vụ bền vững cần gì?|Chất lượng, tiếp cận và bảo vệ tài nguyên|Chỉ tăng số khách|Chỉ giảm mọi giá
`,'Lập bảng xu hướng thương mại hoặc du lịch từ dữ liệu mẫu nhiều năm; nêu cơ hội, sức ép và cách kiểm chứng.');
add('LS1–2: Nga, Liên Xô, châu Âu và Mỹ giữa hai cuộc chiến',['LS1','LS2'],
'Nga Xô viết vượt nội chiến rồi thực hiện Chính sách kinh tế mới để phục hồi kinh tế; Liên Xô thành lập1922, tiến hành công nghiệp hóa, đồng thời có hạn chế trong quản lí và đời sống. Khủng hoảng1929–1933 gây thất nghiệp, dẫn đến những cách ứng phó khác nhau: cải cách ở Mỹ và một số nước, phát xít hóa tại Đức, Italy.',`
NEP được thực hiện tại Nga từ năm nào?|1921|1914|1945
NEP thay trưng thu lương thực thừa bằng gì?|Thuế lương thực|Cấm mọi trao đổi|Không cho nông dân giữ sản phẩm
Liên Xô thành lập năm nào?|1922|1939|1991
Công nghiệp hóa Liên Xô nhấn mạnh ngành nào?|Công nghiệp nặng|Chỉ du lịch|Chỉ buôn bán nhỏ
Một hạn chế trước1941 là gì?|Nóng vội trong tập thể hóa|Không có giáo dục|Không có công nghiệp
Khủng hoảng1929 bùng nổ trước hết ở đâu?|Mỹ|Ai Cập|Ấn Độ
Sản xuất vượt sức mua góp phần gây gì?|Ế thừa và suy thoái|Không có biến động|Luôn tăng việc làm
Chính sách mới ở Mỹ gắn với ai?|Roosevelt|Napoleon|Lenin
Chính sách mới tăng vai trò gì?|Điều tiết và can thiệp của nhà nước|Xóa mọi ngân hàng|Cấm mọi việc làm
Phát xít hóa tạo nguy cơ gì?|Độc tài và chiến tranh xâm lược|Bảo đảm hòa bình|Chấm dứt mọi phân biệt
`);
add('LS3–4: Châu Á và Chiến tranh thế giới thứ hai',['LS3','LS4'],
'Giữa hai cuộc chiến, Nhật Bản tăng quân phiệt hóa và xâm lược; Trung Quốc, Ấn Độ và nhiều nước Đông Nam Á phát triển đấu tranh dân tộc. Chiến tranh1939–1945 bắt nguồn từ mâu thuẫn và chính sách xâm lược, lan nhiều châu lục; liên minh chống phát xít có vai trò quyết định trong kết thúc chiến tranh.',`
Nhật chiếm Đông Bắc Trung Quốc năm nào?|1931|1949|1967
Phong trào Ngũ tứ diễn ra ở nước nào?|Trung Quốc|Nhật Bản|Ấn Độ
Gandhi gắn với đấu tranh tại đâu?|Ấn Độ|Đức|Italy
Bất hợp tác và bất bạo động là phương thức gắn với ai?|Gandhi|Hitler|Mussolini
Đức tấn công Ba Lan mở đầu chiến tranh ở châu Âu năm nào?|1939|1918|1954
Đức tấn công Liên Xô năm nào?|1941|1922|1975
Liên minh chống phát xít có các lực lượng lớn nào?|Liên Xô, Mỹ, Anh và đồng minh|Chỉ Đức và Italy|Chỉ Nhật
Trận Stalingrad có ý nghĩa gì?|Góp phần tạo bước ngoặt chiến tranh|Mở đầu chiến tranh1914|Thành lập ASEAN
Chiến tranh kết thúc năm nào?|1945|1933|1960
Bài học từ hậu quả chiến tranh là gì?|Bảo vệ hòa bình và chống xâm lược|Cổ vũ bạo lực|Mọi tranh chấp đều cần chiến tranh
`);
add('LS5–6: Phong trào dân tộc và sự thành lập Đảng',['LS5','LS6'],
'Sau1918, xã hội Việt Nam biến đổi dưới chính sách thuộc địa; nhiều lực lượng tham gia đấu tranh dân tộc với xu hướng khác nhau. Nguyễn Ái Quốc tiếp cận con đường cách mạng vô sản, chuẩn bị về tư tưởng, chính trị và tổ chức. Hội nghị đầu1930 hợp nhất các tổ chức cộng sản, thành lập Đảng Cộng sản Việt Nam.',`
Chính sách khai thác thuộc địa tác động xã hội thế nào?|Phân hóa và xuất hiện chuyển biến giai cấp|Không thay đổi gì|Xóa mọi mâu thuẫn
Đấu tranh dân tộc1920 có đặc điểm gì?|Nhiều lực lượng và xu hướng|Chỉ một phương thức duy nhất|Không có thanh niên tham gia
Nguyễn Ái Quốc đọc Luận cương của Lenin năm nào?|1920|1911|1945
Hội Việt Nam Cách mạng Thanh niên thành lập năm nào?|1925|1939|1954
Vai trò huấn luyện cán bộ là gì?|Chuẩn bị tổ chức và tư tưởng|Chỉ dạy nghề thủ công|Thay mọi hoạt động quần chúng
Nhiều tổ chức cộng sản cuối1920 đặt ra yêu cầu gì?|Thống nhất lực lượng lãnh đạo|Chia nhỏ lâu dài|Ngừng mọi liên hệ
Hội nghị hợp nhất đầu1930 gắn vai trò ai?|Nguyễn Ái Quốc|Ngô Quyền|Trần Hưng Đạo
Đảng Cộng sản Việt Nam thành lập năm nào?|1930|1925|1945
Cương lĩnh đầu tiên gắn mục tiêu gì?|Giải phóng dân tộc và các nhiệm vụ cách mạng|Giữ chế độ thuộc địa|Chỉ đổi tên tổ chức
Đánh giá phong trào cần phân biệt gì?|Mục tiêu, lực lượng và kết quả|Chỉ tên người tham gia|Chỉ một ngày tháng
`);
add('LS7–8: Phong trào1930–1939 và Cách mạng tháng Tám',['LS7','LS8'],
'Phong trào1930–1931 có đỉnh cao Xô viết Nghệ–Tĩnh. Giai đoạn1936–1939 điều chỉnh nhiệm vụ, hình thức đấu tranh theo bối cảnh chống phát xít và đòi dân sinh, dân chủ. Năm1945 thời cơ xuất hiện khi Nhật đầu hàng, kết hợp chuẩn bị lực lượng và quyết định kịp thời để giành chính quyền.',`
Xô viết Nghệ–Tĩnh thuộc cao trào nào?|1930–1931|1918–1919|1965–1968
Phong trào1936–1939 nhấn mạnh yêu cầu nào?|Dân sinh và dân chủ|Chỉ thể thao|Không có quyền lợi xã hội
Điều chỉnh hình thức đấu tranh cần dựa gì?|Bối cảnh và nhiệm vụ cụ thể|Chỉ sở thích lãnh đạo|Mọi thời kì giống nhau
Mặt trận Việt Minh thành lập năm nào?|1941|1930|1954
Nhật đảo chính Pháp ở Đông Dương năm nào?|1945|1931|1960
Nhật đầu hàng Đồng minh tạo điều kiện gì?|Thời cơ giành chính quyền|Kết thúc mọi khó khăn|Không ảnh hưởng Đông Dương
Tổng khởi nghĩa thành công cần kết hợp gì?|Thời cơ và chuẩn bị lực lượng, tổ chức|Chỉ may mắn|Chỉ khẩu hiệu
Hà Nội giành chính quyền trong tháng nào1945?|Tháng8|Tháng1|Tháng12
Tuyên ngôn Độc lập đọc ngày nào?|2/9/1945|19/12/1946|7/5/1954
Ý nghĩa Cách mạng tháng Tám là gì?|Giành chính quyền và mở thời kì độc lập mới|Chỉ đổi lịch|Không đổi địa vị dân tộc
`);
add('LS9–10: Chiến tranh lạnh, Liên Xô và Đông Âu',['LS9','LS10'],
'Chiến tranh lạnh1947–1989 là đối đầu giữa hai hệ thống do Mỹ và Liên Xô đứng đầu, diễn ra chính trị, kinh tế, quân sự và tư tưởng. Liên Xô phục hồi và đạt thành tựu, nhưng mô hình quản lí có hạn chế; cải tổ không đạt mục tiêu, khủng hoảng dẫn đến tan rã. Đông Âu biến đổi sâu sắc cuối1980.',`
Chiến tranh lạnh thường lấy mốc bắt đầu nào?|1947|1917|1995
Hai khối đối đầu do ai đứng đầu?|Mỹ và Liên Xô|ASEAN và Nhật|Chỉ hai nước châu Phi
Đối đầu Chiến tranh lạnh diễn ra ở đâu?|Nhiều lĩnh vực và khu vực|Chỉ sân thể thao|Không có chạy đua vũ trang
Sự kiện1989 liên quan xu thế nào?|Chấm dứt Chiến tranh lạnh|Bắt đầu chiến tranh1939|Thành lập Liên Xô
Liên Xô sau chiến tranh phải làm nhiệm vụ gì?|Khôi phục kinh tế bị tàn phá|Chỉ xây đô thị mới|Không có tổn thất
Vệ tinh nhân tạo đầu tiên1957 gắn với nước nào?|Liên Xô|Ấn Độ|Brazil
Hạn chế quản lí kinh tế có thể dẫn đến gì?|Trì trệ và thiếu động lực|Luôn tăng hiệu quả|Không có tác động
Cải tổ Liên Xô diễn ra từ giữa thập niên nào?|1980|1920|2000
Liên Xô tan rã năm nào?|1991|1945|1967
Giải thích tan rã cần tránh gì?|Quy mọi nguyên nhân về một sự kiện đơn lẻ|Xem yếu tố trong ngoài|Phân tích bối cảnh
`);
add('LS11–12: Mỹ, Tây Âu, Mỹ Latin và châu Á1945–1991',['LS11','LS12'],
'Mỹ phát triển mạnh sau chiến tranh; Tây Âu khôi phục và tăng liên kết. Mỹ Latin nổi bật đấu tranh dân tộc, Cuba thắng lợi1959. Châu Á có giải phóng dân tộc, sự ra đời nước CHND Trung Hoa, phát triển kinh tế và hợp tác khu vực. Những quá trình này khác nhau theo điều kiện từng nơi.',`
Mỹ sau1945 có thế mạnh nào?|Kinh tế và khoa học kĩ thuật|Không có công nghiệp|Chỉ nông nghiệp tự cung
Kế hoạch Marshall liên quan khu vực nào?|Tây Âu|Đông Nam Á|Nam Cực
Cộng đồng kinh tế châu Âu ra đời năm nào?|1957|1945|1995
Liên kết châu Âu nhằm thúc đẩy gì?|Hợp tác và thị trường chung|Đóng mọi biên giới kinh tế|Không có thương mại
Cách mạng Cuba thắng lợi năm nào?|1959|1918|1986
Nước CHND Trung Hoa ra đời năm nào?|1949|1930|1975
Ấn Độ giành độc lập trong giai đoạn nào?|Sau Chiến tranh thế giới thứ hai|Thời cổ đại|Sau2000mới bắt đầu
Nhật Bản phục hồi phát triển nhờ nhiều yếu tố, trong đó có gì?|Công nghệ, lao động và tổ chức sản xuất|Chỉ tài nguyên vô hạn|Không cần thị trường
ASEAN ra đời năm nào?|1967|1954|1991
So sánh các khu vực cần xét gì?|Bối cảnh, mục tiêu và quá trình riêng|Mọi nơi giống hệt|Chỉ một năm
`);
add('LS13–14: Xây dựng chính quyền và kháng chiến1946–1950',['LS13','LS14'],
'Sau1945, chính quyền mới đối diện đói, dốt, tài chính khó khăn và ngoại xâm. Tổng tuyển cử, xây dựng thể chế, cứu đói và bình dân học vụ củng cố nhà nước. Kháng chiến toàn quốc1946 dựa vào toàn dân, lâu dài; Việt Bắc1947 và Biên giới1950 làm thay đổi thế chiến lược.',`
Khó khăn sau1945 gồm gì?|Đói, dốt, tài chính và ngoại xâm|Chỉ thiếu sân vận động|Không có khó khăn
Bình dân học vụ nhằm gì?|Xóa nạn mù chữ|Tăng thuế|Chỉ tuyển quân
Tổng tuyển cử đầu tiên diễn ra năm nào?|1946|1930|1954
Cứu đói cần việc nào?|Tăng sản xuất và tương trợ|Ngừng sản xuất|Chỉ đổi tên kho
Toàn quốc kháng chiến bùng nổ ngày nào?|19/12/1946|2/9/1945|30/4/1975
Kháng chiến toàn dân nghĩa là gì?|Huy động sức mạnh nhiều tầng lớp theo vai trò|Chỉ một đơn vị|Không có hậu phương
Việt Bắc1947 chống chiến lược nào?|Đánh nhanh thắng nhanh của Pháp|Đổi mới kinh tế|Mở cửa thương mại
Biên giới1950 góp phần gì?|Khai thông liên lạc quốc tế và thế chủ động|Kết thúc mọi chiến tranh|Thành lập ASEAN
Hậu phương có vai trò gì?|Cung cấp nguồn lực và củng cố kháng chiến|Chỉ đứng ngoài|Không cần sản xuất
So sánh hai chiến dịch cần ghi gì?|Mục tiêu, diễn biến chính và tác động|Chỉ tên tướng|Chỉ số ngày
`);
add('LS15: Kháng chiến1951–1954 và Genève',['LS15'],
'Giai đoạn1951–1954 kết hợp xây dựng lực lượng, hậu phương và đấu tranh quân sự, ngoại giao. Kế hoạch Nava nhằm xoay chuyển tình thế cho Pháp; Điện Biên Phủ1954 đánh bại tập đoàn cứ điểm, góp phần tạo điều kiện cho Hiệp định Genève. Kết quả quân sự và ngoại giao cần phân tích trong liên hệ.',`
Đại hộiII của Đảng diễn ra năm nào?|1951|1941|1960
Xây dựng hậu phương phục vụ gì?|Nguồn lực kháng chiến và đời sống|Chỉ lễ hội|Không liên quan tiền tuyến
Kế hoạch Nava gắn với bên nào?|Pháp và hỗ trợ của Mỹ|Việt Minh|ASEAN
Điện Biên Phủ là dạng bố trí quân sự nào của Pháp?|Tập đoàn cứ điểm|Cảng biển|Kinh đô cổ
Chiến dịch Điện Biên Phủ bắt đầu năm nào?|1954|1946|1972
Chiến thắng diễn ra ngày nào?|7/5/1954|2/9/1945|19/12/1946
Thắng lợi tác động ngoại giao thế nào?|Tạo điều kiện thuận lợi cho đàm phán|Không có liên hệ|Thay mọi thỏa thuận bằng vũ lực
Hiệp định Genève về Đông Dương kí năm nào?|1954|1973|1991
Đường lối kháng chiến thể hiện phối hợp gì?|Quân sự, chính trị, ngoại giao và hậu phương|Chỉ một trận đánh|Chỉ ngoại thương
Đánh giá thắng lợi cần tránh gì?|Quy tất cả về một yếu tố duy nhất|Xem nhiều nguồn lực|Phân tích chiến lược
`);
add('LS16–17: Hai miền Việt Nam1954–1975',['LS16','LS17'],
'Sau1954 hai miền thực hiện nhiệm vụ khác nhau trong mục tiêu thống nhất. Miền Bắc xây dựng và chi viện; miền Nam đấu tranh với các chiến lược chiến tranh của Mỹ. Đồng khởi, các thắng lợi quân sự và ngoại giao tạo chuyển biến; Hiệp định Paris1973 và Tổng tiến công1975 mở đường kết thúc chiến tranh.',`
Phong trào Đồng khởi tiêu biểu gắn năm nào?|1960|1945|1995
Miền Bắc có vai trò nào?|Hậu phương và xây dựng kinh tế xã hội|Không có chi viện|Chỉ xuất khẩu
Chiến tranh đặc biệt dựa nhiều vào gì?|Quân đội Sài Gòn và cố vấn, hỗ trợ Mỹ|Chỉ quân Pháp|Không có vũ khí
Chiến tranh cục bộ tăng yếu tố nào?|Quân chiến đấu Mỹ và đồng minh|Chỉ quân Thanh|Chỉ ngoại giao
Mậu Thân diễn ra năm nào?|1968|1954|1986
Chiến thắng trên không ở miền Bắc cuối năm nào?|1972|1960|1991
Hiệp định Paris kí năm nào?|1973|1954|1930
Chiến dịch Hồ Chí Minh gắn địa bàn mục tiêu nào?|Sài Gòn|Điện Biên|Cao Bằng
Miền Nam giải phóng ngày nào?|30/4/1975|2/9/1945|7/5/1954
Phân tích thống nhất đất nước cần xem gì?|Nỗ lực hai miền và bối cảnh quốc tế|Chỉ một ngày|Không cần hậu phương
`);
add('LS20: Thống nhất nhà nước, Đổi mới và hội nhập',['LS20'],
'Sau1975 Việt Nam hoàn thành thống nhất nhà nước1976, khắc phục hậu quả chiến tranh và đối diện khó khăn kinh tế xã hội. Đổi mới1986 điều chỉnh toàn diện, trước hết kinh tế, cùng mở rộng quan hệ đối ngoại. Thành tựu cần đối chiếu chỉ tiêu và thời điểm, đồng thời nhận diện thách thức phát triển bền vững.',`
Thống nhất về mặt nhà nước hoàn thành năm nào?|1976|1954|1995
Hậu quả chiến tranh đặt nhiệm vụ gì?|Khôi phục đời sống và xây dựng đất nước|Không cần tái thiết|Chỉ đổi khẩu hiệu
Đại hộiVI đề ra đường lối Đổi mới năm nào?|1986|1973|2007
Đổi mới có phải từ bỏ mọi mục tiêu phát triển xã hội không?|Không|Có|Không cần mục tiêu
Đổi mới kinh tế thúc đẩy gì?|Giải phóng năng lực sản xuất và cải thiện đời sống|Chỉ đóng cửa|Không có thị trường
Việt Nam gia nhập ASEAN năm nào?|1995|1946|1975
Gia nhập WTO năm nào?|2007|1986|1991
Hội nhập tạo cơ hội gì?|Thị trường, đầu tư và hợp tác|Không còn cạnh tranh|Không cần nâng năng lực
Thách thức phát triển gồm gì?|Chênh lệch, môi trường và chất lượng tăng trưởng|Không có khó khăn|Chỉ số lượt xem
Đánh giá thành tựu cần dùng gì?|Số liệu có nguồn, năm và phạm vi|Số ước đoán|Chỉ một lời khen
`);
add('ĐL12–13: Trung du miền núi phía Bắc và Đồng bằng sông Hồng',['DL12','DL13'],
'Trung du miền núi phía Bắc có thế mạnh đồi núi, khoáng sản, thủy điện và cây trồng phù hợp sinh thái, nhưng giao thông và thiên tai là khó khăn. Đồng bằng sông Hồng có đất phù sa, dân cư đông, nhân lực và đô thị, đồng thời chịu sức ép đất, việc làm và môi trường. Phát triển dựa vào liên kết và chất lượng nguồn lực.',`
Địa hình nổi bật miền núi phía Bắc là gì?|Đồi núi|Đồng bằng thấp toàn vùng|Hoang mạc
Thủy điện miền núi khai thác gì?|Sức nước và độ dốc|Chỉ gió|Nước biển
Địa hình chia cắt gây khó gì?|Giao thông và kết nối|Không có ảnh hưởng|Tự tăng mọi năng suất
Cây trồng vùng cao cần chọn theo gì?|Độ cao, khí hậu và đất|Chỉ giá hôm nay|Mọi nơi giống nhau
Đồng bằng sông Hồng gắn hệ thống sông nào?|Hồng và Thái Bình|Mê Công|Nin
Dân đông tạo thuận lợi gì?|Lao động và thị trường|Không cần đào tạo|Không có sức ép
Dân đông cũng tạo sức ép gì?|Đất, việc làm và hạ tầng|Chỉ cảnh quan|Không có gì
Công nghiệp dịch vụ đồng bằng cần gì?|Nhân lực, hạ tầng và liên kết|Chỉ tài nguyên thô|Không cần thị trường
Bảo vệ môi trường đô thị cần chú ý gì?|Nước thải, rác và giao thông|Chỉ trồng hoa|Bỏ kiểm soát
So sánh hai vùng cần dùng gì?|Thế mạnh, khó khăn và hướng phát triển|Chỉ diện tích|Chỉ tên tỉnh cũ
`);
add('ĐL14–16: Bắc Trung Bộ và Nam Trung Bộ–Tây Nguyên',['DL14','DL15','DL16'],
'Bắc Trung Bộ kết hợp biển, đồng bằng và đồi núi, chịu bão lũ, gió phơn và sức ép nước. Duyên hải Nam Trung Bộ–Tây Nguyên có liên hệ biển–cao nguyên, cảng, du lịch, cây lâu năm và năng lượng; cần quản lí hạn, lũ, rừng và liên kết lãnh thổ. Kế hoạch phòng thiên tai dựa cảnh báo địa phương.',`
Gió phơn Tây Nam ở Bắc Trung Bộ thường gây gì?|Khô nóng|Mưa tuyết quanh năm|Giảm mọi nguy cơ cháy
Bão và mưa lớn có thể gây gì?|Lũ và sạt lở|Chỉ tăng du lịch|Không có ảnh hưởng
Phòng thiên tai cần dựa gì?|Cảnh báo và kế hoạch địa phương|Tin đồn|Chỉ kinh nghiệm một người
Rừng đầu nguồn có vai trò gì?|Giữ đất và điều hòa nước|Tăng xói mòn|Thay mọi đê
Cảng biển Nam Trung Bộ thuận lợi nhờ gì?|Vũng vịnh và vị trí giao thông|Chỉ dân số|Không cần hậu phương
Cao nguyên bazan phù hợp nhóm cây nào?|Cây công nghiệp lâu năm theo sinh thái|Chỉ lúa nước mọi nơi|Chỉ cây ngập mặn
Mùa khô cần quản lí nguồn lực nào?|Nước|Chỉ biển quảng cáo|Chỉ số khách
Liên kết biển–cao nguyên có ích gì?|Trao đổi hàng và kết nối thị trường|Xóa mọi khác biệt|Không cần đường
Du lịch vùng cần gắn gì?|Bảo tồn văn hóa và cảnh quan|Chỉ xây thêm|Bỏ sức chứa
Báo cáo rủi ro cần phân biệt gì?|Nguy cơ, mức phơi nhiễm và biện pháp phù hợp|Chỉ tên bão|Chỉ một ảnh
`);
add('ĐL17–18: Đông Nam Bộ và kết nối liên vùng',['DL17','DL18'],
'Đông Nam Bộ có vai trò công nghiệp, dịch vụ và đầu mối kết nối, được hỗ trợ bởi lao động, hạ tầng, thị trường, vốn và công nghệ. Liên kết với đồng bằng và cao nguyên tạo chuỗi cung ứng, nhưng đô thị hóa gây sức ép nhà ở, giao thông và môi trường. Phân tích kết nối cần nêu dòng hàng, người và dịch vụ.',`
Thế mạnh kinh tế nổi bật Đông Nam Bộ là gì?|Công nghiệp và dịch vụ|Chỉ tự cung nông nghiệp|Chỉ lâm nghiệp
Thu hút đầu tư phụ thuộc gì?|Hạ tầng, nhân lực và môi trường kinh doanh|Chỉ diện tích|Chỉ quảng cáo
Đầu mối cảng và sân bay giúp gì?|Kết nối thị trường và chuỗi cung ứng|Thay mọi đường bộ|Không cần hàng
Liên kết với Đồng bằng sông Cửu Long có lợi gì?|Chế biến và tiêu thụ nông thủy sản|Không có trao đổi|Xóa mọi sản xuất
Liên kết Tây Nguyên có thể hỗ trợ gì?|Vận tải, chế biến và thị trường cây lâu năm|Chỉ du lịch biển|Không có hàng hóa
Đô thị hóa nhanh gây sức ép gì?|Nhà ở, giao thông và dịch vụ|Không cần hạ tầng|Không có lao động
Sản xuất công nghiệp cần quản lí gì?|Chất thải và hiệu quả tài nguyên|Chỉ màu xưởng|Không cần nước
Phân tích liên kết cần nêu gì?|Tuyến, dòng hàng và tác động|Chỉ tên nơi|Chỉ khoảng cách
Một tuyến mới có tự bảo đảm mọi nơi phát triển không?|Không, cần nguồn lực và chính sách phối hợp|Có|Không cần thị trường
Đánh giá kết nối bền vững cần gì?|Lợi ích kinh tế, xã hội và môi trường|Chỉ tốc độ xe|Chỉ số dự án
`);
add('ĐL19–20: Đồng bằng sông Cửu Long và biến đổi khí hậu',['DL19','DL20'],
'Đồng bằng sông Cửu Long là châu thổ hạ lưu Mê Công, có thế mạnh lúa, trái cây và thủy sản. Hạn, xâm nhập mặn, sụt lún và xói lở chịu tác động nhiều yếu tố tự nhiên và con người. Thích ứng cần quản lí nước, mùa vụ, giống và sinh kế phù hợp, không coi một năm cực đoan là toàn bộ xu hướng khí hậu.',`
Đồng bằng sông Cửu Long gắn với sông nào?|Mê Công|Hồng|Nin
Thế mạnh nông nghiệp gồm gì?|Lúa, trái cây và thủy sản|Chỉ khai thác than|Chỉ cây ôn đới
Xâm nhập mặn ảnh hưởng nguồn gì?|Nước ngọt|Chỉ ánh sáng|Không ảnh hưởng cây
Hạn kéo dài có thể làm gì?|Thiếu nước và tăng rủi ro sinh kế|Tự tăng năng suất|Không ảnh hưởng nuôi cá
Xói lở bờ sông cần xét gì?|Dòng chảy, bùn cát và tác động con người|Chỉ mưa một ngày|Chỉ tên sông
Khai thác nước ngầm quá mức có thể tăng nguy cơ gì?|Sụt lún|Tăng phù sa|Giảm mọi ngập
Thích ứng cây trồng cần dựa gì?|Mặn, nước, mùa vụ và thị trường|Chỉ giống đắt|Mọi nơi như nhau
Chuyển mô hình sản xuất cần đánh giá gì?|Hiệu quả và tác động sinh thái|Chỉ giá bán lúc cao|Không cần chi phí
Kết luận khí hậu cần dữ liệu gì?|Chuỗi dài và nguồn rõ|Một ngày nóng|Một ảnh ngập
Báo cáo thích ứng cần nêu gì?|Nguy cơ, đối tượng ảnh hưởng và phương án|Chỉ khẩu hiệu|Chỉ tên xã
`);
add('ĐL21 và chủ đề chung: Biển đảo, đô thị, văn minh châu thổ',['DL21','CHUNG1','CHUNG2'],
'Kinh tế biển tổng hợp kết nối thủy sản, vận tải, du lịch, năng lượng và bảo tồn, gắn chủ quyền và môi trường. Đô thị biến đổi theo lịch sử và chức năng kinh tế. Văn minh châu thổ hình thành trong quan hệ sông, đất, thủy lợi, cư trú và văn hóa; bảo tồn cần thích ứng biến đổi hiện tại.',`
Phát triển tổng hợp kinh tế biển nghĩa là gì?|Phối hợp các ngành và bảo vệ tài nguyên|Chỉ tăng đánh bắt|Mọi ngành tách biệt
Đánh bắt quá mức gây hậu quả gì?|Suy giảm nguồn lợi|Tăng khả năng tái tạo vô hạn|Không ảnh hưởng hệ sinh thái
Du lịch biển cần quản lí gì?|Rác, nước thải và sức chứa|Chỉ ảnh đẹp|Không cần bảo tồn
Vận tải biển phụ thuộc gì?|Cảng, tuyến và liên kết hậu phương|Chỉ bãi cát|Không cần hàng
Bảo vệ biển đảo gắn nhiệm vụ nào?|Chủ quyền và môi trường|Chỉ lợi nhuận|Chỉ số khách
Đô thị lịch sử thường phát triển nơi nào?|Đầu mối giao thương và trung tâm chức năng|Mọi nơi giống nhau|Chỉ đỉnh núi cao
Châu thổ hình thành nổi bật nhờ gì?|Bồi tụ phù sa|Chỉ gió|Chỉ hoạt động du lịch
Thủy lợi gắn cư dân châu thổ vì gì?|Quản lí nước cho sản xuất và cư trú|Không cần cộng đồng|Chỉ trang trí
Phù sa giảm có thể tác động gì?|Bồi tụ, xói lở và đất|Không có thay đổi|Chỉ tên sông
Bảo tồn văn minh châu thổ cần gì?|Giữ giá trị văn hóa và thích ứng môi trường|Đóng băng mọi sinh hoạt|Bỏ mọi di sản
`);
