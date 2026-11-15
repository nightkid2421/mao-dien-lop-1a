// Annual topic map for the supplemental KNTT-aligned secondary catalog.
// Questions remain self-authored; this map controls the 10-lesson progression.
export const SECONDARY_LESSONS_PER_SUBJECT=10;
const common={
 math:['Số và tập hợp','Tính chia hết','Số nguyên','Phân số','Số thập phân','Hình học cơ bản','Đo lường','Dữ liệu và biểu đồ','Xác suất thực nghiệm','Ôn tập vận dụng'],
 vietnamese:['Đọc hiểu văn bản','Tiếng Việt trong ngữ cảnh','Viết đoạn và bài','Nói và nghe','Văn bản thông tin','Văn bản nghị luận','Thơ và hình ảnh','Truyện và nhân vật','Thực hành ngôn ngữ','Ôn tập vận dụng'],
 english:['Personal information','School and routines','Home and community','Health and habits','Nature and places','Food and shopping','Past events','Future plans','Communication','Review and project'],
 science:['Kĩ năng khoa học','Chất và sự biến đổi','Tế bào và cơ thể','Đa dạng sinh học','Lực và chuyển động','Năng lượng','Điện và ánh sáng','Trái Đất và bầu trời','Môi trường','Ôn tập vận dụng'],
 history:['Bối cảnh và tư liệu','Chính trị và xã hội','Kinh tế và thương mại','Văn hóa và tôn giáo','Chiến tranh và hòa bình','Đông Nam Á','Việt Nam theo thời kì','Biến đổi và hệ quả','Địa lí trong mối liên hệ','Ôn tập vận dụng'],
 informatics:['Thiết bị và dữ liệu','Tổ chức thông tin','Internet và tìm kiếm','An toàn số','Văn bản số','Bảng tính','Thuật toán','Lập trình cơ bản','Đạo đức số','Dự án ứng dụng'],
 technology:['Nhu cầu và thiết kế','Vật liệu','Quy trình kĩ thuật','Công cụ và an toàn','Gia đình và đời sống','Nông nghiệp','Cơ khí','Điện','Môi trường và bền vững','Dự án ứng dụng'],
 ethics:['Tôn trọng và khác biệt','Tự lập','Kiên trì','Trách nhiệm','Quyền và nghĩa vụ','Phòng tránh rủi ro','Ứng xử số','Tiêu dùng có trách nhiệm','Cộng đồng','Ôn tập tình huống'],
 music:['Nhịp và tiết tấu','Cao độ','Giai điệu','Âm sắc','Hát và đọc nhạc','Nhạc cụ','Hòa tấu','Âm nhạc truyền thống','Biểu diễn an toàn','Dự án âm nhạc'],
 art:['Yếu tố tạo hình','Bố cục','Màu sắc','Chất liệu','Không gian','Di sản','Thiết kế ứng dụng','Phân tích tác phẩm','Hồ sơ sáng tạo','Dự án nghệ thuật'],
 pe:['An toàn vận động','Thể lực','Chạy','Bật và ném','Kĩ thuật thể thao','Chiến thuật','Trò chơi vận động','Sức khỏe','Tinh thần đồng đội','Ôn tập vận dụng'],
 experience:['Nhận diện bản thân','Quan hệ bạn bè','Gia đình và trường học','Quản lí thời gian','Cộng đồng','Thiên nhiên','Kĩ năng an toàn','Khám phá nghề','Lập kế hoạch','Dự án trải nghiệm']
};
export const secondaryAnnualTopics=Object.freeze(common);
export const secondaryAnnualTopicsByGrade=Object.freeze({
  6:{...common,math:['Tập hợp và số tự nhiên','Tính chia hết','Số nguyên','Phân số','Số thập phân','Hình học trực quan','Đo lường','Dữ liệu','Xác suất','Ôn tập'],history:['Tư liệu lịch sử','Các nền văn minh cổ','Đông Nam Á cổ','Nhà nước Văn Lang','Âu Lạc','Đấu tranh tự chủ','Bạch Đằng 938','Địa lí bản đồ','Tự nhiên Việt Nam','Ôn tập']},
  7:{...common,math:['Số hữu tỉ','Số thực','Tỉ lệ thức','Biểu thức đại số','Góc và đường thẳng','Tam giác','Quan hệ song song','Đa thức một biến','Xác suất','Ôn tập'],history:['Tây Âu trung đại','Trung Quốc và Ấn Độ','Đông Nam Á','Đại Việt thế kỉ X–XIV','Đại Việt thế kỉ XV','Đại Việt thế kỉ XVI–XVIII','Phát kiến địa lí','Phục hưng','Địa lí châu Á','Ôn tập']},
  8:{...common,math:['Đơn thức','Đa thức','Hằng đẳng thức','Phân thức','Hình chóp','Định lí Pythagore','Tứ giác','Thống kê','Xác suất','Ôn tập'],history:['Cách mạng Anh và Bắc Mỹ','Cách mạng Pháp','Cách mạng công nghiệp','Đông Nam Á thế kỉ XVI–XIX','Nam–Bắc triều','Trịnh–Nguyễn','Tây Sơn','Kinh tế văn hóa Việt Nam','Địa lí Việt Nam','Ôn tập']},
  9:{...common,math:['Hệ phương trình','Bất phương trình','Căn thức','Hàm số','Đường tròn','Hình quạt','Xác suất','Thống kê','Toán thực tế','Ôn tập'],history:['Thế giới 1918–1945','Liên Xô và châu Âu','Châu Á 1918–1945','Việt Nam 1900–1930','Việt Nam 1930–1945','Cách mạng tháng Tám','Kháng chiến chống Pháp','Kháng chiến chống Mỹ','Địa lí kinh tế Việt Nam','Ôn tập']}
});
