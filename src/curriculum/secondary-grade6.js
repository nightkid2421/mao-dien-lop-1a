import {exercise} from './common.js';
import {grade7Banks,grade8Banks,grade9Banks} from './secondary-789-data.js';
import {secondaryAnnualTopics,secondaryAnnualTopicsByGrade,SECONDARY_LESSONS_PER_SUBJECT} from './secondary-full-year.js';
const q=(prompt,answer,a,b)=>[prompt,answer,a,b];

export const SECONDARY_VERSION='secondary-core-v1';
export const secondaryVersionForGrade=grade=>grade===6?SECONDARY_VERSION:`secondary-g${grade}-opening-v1`;
export const secondarySubjectIds=['math','vietnamese','english','science','history','informatics','technology','ethics','music','art','pe','experience'];
export const secondarySubjects={
 vietnamese:{name:'Ngữ văn',description:'Đọc hiểu, tiếng Việt, viết, nói và nghe',title:'Cùng học Ngữ văn'},
 science:{name:'Khoa học tự nhiên',description:'Chất, tế bào, sinh vật, lực và năng lượng',title:'Khám phá khoa học tự nhiên'},
 ethics:{name:'Giáo dục công dân',description:'Phẩm chất, tự lập, quyền và trách nhiệm',title:'Cùng học Giáo dục công dân'},
 experience:{name:'Hoạt động trải nghiệm, hướng nghiệp',description:'Bản thân, quan hệ, cộng đồng và nghề nghiệp',title:'Trải nghiệm và hướng nghiệp'}
};

const plans={};
// Original short practice modules, not textbook reproductions or an annual plan.
// Row format: question | correct answer | distractor 1 | distractor 2.
function add(subject,slug,title,chapter,summary,rows,activity){
 const lessons=plans[subject]??=[];
 lessons.push({id:`g6-${subject}-${slug}`,grade:6,subject,level:lessons.length+1,title,chapter,focus:'Nền tảng · đợt 1',summary,
  activity,rubric:['Trả lời đúng yêu cầu, có căn cứ','Giải thích bằng ví dụ hoặc bước làm','Tự kiểm tra và ghi điều cần sửa'],
  rows:rows.trim().split('\n').map(row=>row.split('|'))});
}
add('vietnamese','truyen','Nhân vật, người kể chuyện và chi tiết','Đọc hiểu truyện',
 'Truyện có nhân vật, sự việc và lời kể. Người kể chuyện có thể dùng ngôi thứ nhất hoặc ngôi thứ ba. Chi tiết cụ thể là căn cứ để nhận xét nhân vật; cần phân biệt lời nhân vật với lời người kể.',`
Trong câu kể “Tôi mở cửa lớp”, người kể dùng ngôi nào?|Ngôi thứ nhất|Ngôi thứ ba|Không có người kể
Trong câu “Lan đến thư viện”, nếu người kể giấu mình, đó là ngôi nào?|Ngôi thứ ba|Ngôi thứ nhất|Ngôi thứ hai
Yếu tố trực tiếp tham gia các sự việc trong truyện gọi là gì?|Nhân vật|Vần thơ|Tác giả bài báo
“Minh trả lại ví nhặt được”. Chi tiết cho thấy phẩm chất nào?|Trung thực|Ích kỉ|Lười biếng
Muốn nhận xét một nhân vật, nên dựa vào điều gì?|Hành động và lời nói trong truyện|Sở thích của người đọc|Màu bìa sách
Lời nhân vật được nói trực tiếp thường giúp thể hiện điều gì?|Tính cách và cảm xúc nhân vật|Giá bán sách|Số trang bìa
Sắp xếp các sự việc chính theo trình tự giúp làm việc gì?|Tóm tắt truyện|Đếm vần thơ|Thay đổi tác giả
Chi tiết có vai trò gì trong truyện?|Làm rõ sự việc và nhân vật|Chỉ kéo dài số trang|Thay thế mọi sự việc
Người viết tác phẩm và người kể chuyện có luôn là một không?|Không nhất thiết|Luôn là một|Không bao giờ liên quan
Một nhận xét thuyết phục cần có gì kèm theo?|Dẫn chứng phù hợp|Lời khẳng định không căn cứ|Ý kiến số đông thay mọi lí do
`,'Viết 5–7 câu về một nhân vật trong truyện em đã đọc; nêu một nhận xét và hai chi tiết làm căn cứ. Không chép lại toàn bộ văn bản.');
add('vietnamese','tu-cau','Từ, câu và biện pháp tu từ','Tiếng Việt',
 'Từ đơn gồm một tiếng; từ phức gồm nhiều tiếng. So sánh đối chiếu sự vật có nét tương đồng; nhân hóa gán đặc điểm của người cho vật. Nghĩa của từ cần được xem trong ngữ cảnh.',`
Từ “nhà” có một tiếng, thuộc loại nào?|Từ đơn|Từ láy|Cụm danh từ
Từ “học sinh” có hai tiếng, thuộc loại nào?|Từ phức|Từ đơn|Dấu câu
Từ “lung linh” thuộc kiểu từ phức nào?|Từ láy|Từ đơn|Câu ghép
“Cánh đồng như tấm thảm xanh” dùng biện pháp gì?|So sánh|Nhân hóa|Liệt kê số liệu
“Chị gió ghé thăm vườn” dùng biện pháp gì?|Nhân hóa|So sánh bằng số|Định nghĩa
Trong “những bông hoa nhỏ”, từ chỉ sự vật trung tâm là từ nào?|Hoa|Những|Nhỏ
Trong câu “Nam đọc sách”, chủ ngữ là gì?|Nam|Đọc|Sách
Trong câu “Nam đọc sách”, vị ngữ là gì?|Đọc sách|Nam|Sách Nam
Muốn hiểu từ nhiều nghĩa trong câu, cần dựa vào gì?|Ngữ cảnh|Chỉ độ dài của từ|Màu chữ
Dấu ngoặc kép có thể dùng để đánh dấu điều gì?|Lời dẫn trực tiếp|Mọi dấu chấm|Số lượng nhân vật
`,'Tự viết một đoạn 5 câu về sân trường, có một phép so sánh và một phép nhân hóa; gạch chân hai cách dùng đó và giải thích.');
add('vietnamese','viet-noi','Kể trải nghiệm và trao đổi ý kiến','Viết, nói và nghe',
 'Bài kể trải nghiệm trình bày sự việc có thật với trình tự rõ, cảm xúc và điều rút ra. Khi nói và nghe, cần tập trung chủ đề, lắng nghe, phản hồi bằng lí do và tôn trọng người khác.',`
Bài kể trải nghiệm của bản thân thường dùng ngôi nào?|Ngôi thứ nhất|Ngôi thứ ba bắt buộc|Không dùng đại từ
Mở bài kể trải nghiệm nên làm gì?|Giới thiệu trải nghiệm sẽ kể|Chép toàn bộ kết bài|Liệt kê sách bán chạy
Phần thân bài cần trình bày gì?|Diễn biến các sự việc chính|Chỉ tên người viết|Chỉ lời chào
Trình tự thời gian giúp người đọc thế nào?|Theo dõi diễn biến dễ hơn|Không cần hiểu sự việc|Biết giá sách
Kết bài kể trải nghiệm có thể nêu gì?|Cảm xúc và điều rút ra|Thông tin bịa về người khác|Một sự việc không liên quan
Trước khi viết, nên làm gì?|Chọn ý và lập dàn ý|Viết ngẫu nhiên không xem đề|Chép bài của bạn
Khi sửa bài, cần kiểm tra gì?|Nội dung, liên kết và chính tả|Chỉ số màu mực|Chỉ độ dày giấy
Khi nghe bạn trình bày, nên làm gì?|Ghi ý chính và chờ lượt hỏi|Ngắt lời mọi lúc|Làm việc khác
Khi không đồng ý, cách nói nào phù hợp?|Nêu ý kiến và lí do lịch sự|Chê ngoại hình người nói|Bắt người khác im lặng
Dùng thông tin đời tư của bạn trong bài kể cần chú ý gì?|Tôn trọng quyền riêng tư|Đăng mọi bí mật|Không cần hỏi dù gây hại
`,'Viết 150–200 chữ kể một trải nghiệm của chính em. Kiểm tra trình tự, cảm xúc và điều học được; sau đó nói lại trong 2 phút cho người thân nghe.');

add('math','so-tu-nhien','Tập hợp và tính với số tự nhiên','Số và đại số',
 'Tập hợp có thể mô tả bằng cách liệt kê phần tử. Khi tính biểu thức, thực hiện ngoặc trước, lũy thừa rồi nhân/chia, cộng/trừ. Một số chia hết cho 2 khi chữ số tận cùng là số chẵn; chia hết cho 3 khi tổng chữ số chia hết cho 3.',`
Tập hợp A = {2, 4, 6} có bao nhiêu phần tử?|3|2|6
Số nào thuộc tập hợp {1, 3, 5}?|3|2|4
Tính 2³.|8|6|9
Tính 18 − 2 × 5.|8|80|20
Tính (18 − 2) × 5.|80|8|70
Trong các số sau, số nào chia hết cho 2?|124|135|147
Trong các số sau, số nào chia hết cho 3?|123|124|125
Số nào là số nguyên tố?|13|15|1
Ước chung lớn nhất của 12 và 18 là bao nhiêu?|6|12|36
Bội chung nhỏ nhất của 4 và 6 là bao nhiêu?|12|2|24
`,'Tự lập một tập hợp số tự nhiên, viết một biểu thức có ngoặc và giải từng bước. Dùng ví dụ để phân biệt ước chung lớn nhất và bội chung nhỏ nhất.');
add('math','so-nguyen-phan-so','Số nguyên và phân số','Số và đại số',
 'Số nguyên gồm các số nguyên âm, số 0 và các số nguyên dương. Số đối có tổng bằng 0. Khi cộng phân số, cần quy đồng mẫu; muốn nhân thì nhân tử với tử, mẫu với mẫu, rồi rút gọn.',`
Số đối của −7 là số nào?|7|−7|0
Tính −4 + 9.|5|−13|13
Tính 3 − 8.|−5|5|11
Tính (−3) × (−4).|12|−12|7
Số nào lớn hơn −2?|−1|−3|−4
Rút gọn 6/8 được phân số nào?|3/4|2/3|4/3
Tính 1/2 + 1/3.|5/6|2/5|1/6
Tính 3/4 − 1/4.|1/2|2/8|1
Tính 2/3 × 3/5.|2/5|5/8|6/5
Tính 1/2 : 1/4.|2|1/8|1/2
`,'Vẽ trục số đánh dấu −3, 0, 2; giải thích thứ tự. Tự giải một phép tính phân số và kiểm tra lại bằng hình chia phần bằng nhau.');
add('math','hinh-du-lieu','Hình học trực quan, dữ liệu và xác suất','Hình học, thống kê và xác suất',
 'Chu vi là độ dài đường bao; diện tích đo phần mặt phẳng bên trong. Trung điểm nằm giữa và cách đều hai đầu đoạn thẳng. Dữ liệu cần được phân loại và đọc theo đơn vị; xác suất thực nghiệm dùng số lần xảy ra chia số lần thử.',`
Chu vi hình chữ nhật dài 6 cm, rộng 4 cm là bao nhiêu cm?|20|24|10
Diện tích hình chữ nhật dài 6 cm, rộng 4 cm là bao nhiêu cm²?|24|20|10
Diện tích hình vuông cạnh 5 cm là bao nhiêu cm²?|25|20|10
Trung điểm M của AB = 8 cm thì AM bằng bao nhiêu cm?|4|8|16
Góc vuông có số đo bao nhiêu độ?|90|180|45
Góc bẹt có số đo bao nhiêu độ?|180|90|360
Hình nào luôn có bốn cạnh bằng nhau và bốn góc vuông?|Hình vuông|Hình chữ nhật bất kì|Hình thang bất kì
Trong dữ liệu 2, 3, 3, 4, giá trị 3 xuất hiện mấy lần?|2|3|4
Tung đồng xu 20 lần, mặt ngửa xuất hiện 12 lần. Xác suất thực nghiệm mặt ngửa là bao nhiêu?|3/5|2/5|5/3
Muốn so sánh số học sinh của các nhóm, biểu đồ nào phù hợp?|Biểu đồ cột|Dòng thời gian lịch sử|Bản đồ địa hình
`,'Đo một vật hình chữ nhật an toàn rồi tính chu vi và diện tích. Thu thập một bảng dữ liệu nhỏ có đơn vị, vẽ biểu đồ cột và nêu một nhận xét.');

add('english','school','School and everyday routines','My school and friends',
 'Use the present simple for routines: I/you/we/they + verb; he/she/it + verb-s. Use am/is/are with descriptions. A frequency adverb usually comes before an ordinary verb.',`
Choose: She ___ to school every day.|goes|go|going
Choose: They ___ my classmates.|are|is|am
Choose: I ___ a student.|am|is|are
Choose: He ___ breakfast at seven.|has|have|having
Choose the school item used for writing.|Pen|Sofa|Fridge
Choose: We study English ___ Monday.|on|in|at
Choose: My sister is kind. She helps her friends. “Kind” means ___.|Tốt bụng|Ồn ào|Chật hẹp
Choose the opposite of “quiet”.|Noisy|Kind|Friendly
Choose: Do you like music? — Yes, I ___.|do|does|am
Choose: He ___ usually late for class.|is not|do not|are not
`,'Write six original sentences about your school day, including a routine, a time and two descriptions of a friend. Read them aloud; ask a listener for feedback.');
add('english','home','Home, neighbourhood and directions','My home and neighbourhood',
 'There is introduces a singular noun; there are introduces plural nouns. Place words include in, on, under, between and next to. Short adjectives often form comparatives with -er; some forms are irregular.',`
Choose: There ___ a lamp on the desk.|is|are|am
Choose: There ___ two bedrooms.|are|is|am
Choose: The cat is ___ the table, not above it.|under|on|between
Choose: The library is next ___ the park.|to|on|in
Choose the room for cooking.|Kitchen|Bedroom|Bathroom
Choose: This street is ___ than that street.|wider|wide|widest
Choose: My bag is ___ than yours.|bigger|big|biggest
Choose the correct comparative of “good”.|Better|Gooder|Bestest
Choose the direction for “rẽ trái”.|Turn left|Go upstairs|Turn right
Choose a polite request.|Could you help me, please?|You must give it now!|Be quiet, fool!
`,'Draw a simple map of an imaginary neighbourhood. Write four directions from the school to the park and describe two locations. Do not publish your real home address.');
add('english','plans','Nature, celebrations and plans','Places, celebrations and healthy habits',
 'Use must/must not for obligations and prohibitions; should/should not for advice. Much goes with uncountable nouns, many with countable plurals. Present continuous uses am/is/are + verb-ing.',`
Choose: You ___ drop litter in the park.|must not|must|should
Choose: You ___ drink enough water.|should|should not|must not
Choose: How ___ apples do you need?|many|much|any
Choose: How ___ water is in the bottle?|much|many|a
Choose: She is ___ a book now.|reading|read|reads
Choose: They ___ playing football now.|are|is|am
Choose: I am ___ to my teacher.|listening|listen|listens
Choose the natural place.|Mountain|Kitchen|Classroom
Choose: We should ___ older people respectfully.|treat|treats|treating
Choose: Is he studying now? — No, he ___.|is not|does not|are not
`,'Write a short plan for a class picnic at an imaginary place: three items to bring, two rules, one environmental action. Use should and must not.');

add('science','do-chat','Đo lường, an toàn và chất quanh ta','Mở đầu, phép đo và chất',
 'Đo phải chọn dụng cụ và đơn vị phù hợp, đặt mắt đúng cách. Chất có thể ở thể rắn, lỏng, khí; sự chuyển thể phụ thuộc điều kiện. Không nếm hay ngửi trực tiếp hóa chất trong phòng thực hành.',`
Đơn vị SI của độ dài là gì?|Mét|Lít|Ki-lô-gam
Dụng cụ phù hợp để đo khối lượng là gì?|Cân|Nhiệt kế|Đồng hồ bấm giây
Nhiệt kế dùng để đo gì?|Nhiệt độ|Thể tích|Khối lượng
Khi đọc thước, nên đặt mắt thế nào?|Vuông góc với vạch đọc|Nhìn xiên từ xa|Nhắm mắt ước chừng
Nước đá chuyển thành nước lỏng gọi là gì?|Nóng chảy|Đông đặc|Ngưng tụ
Nước lỏng chuyển thành hơi gọi là gì?|Hóa hơi|Đông đặc|Nóng chảy
Hơi nước chuyển thành nước lỏng gọi là gì?|Ngưng tụ|Nóng chảy|Sôi
Oxygen có vai trò gì trong hô hấp thông thường của người?|Duy trì hô hấp|Thay thế mọi thức ăn|Ngăn trao đổi khí
Hỗn hợp cát và nước có thể tách bằng cách nào?|Lọc|Dùng nam châm hút cát|Làm đông tất cả
Khi hóa chất bắn ra bàn, học sinh cần làm gì đầu tiên?|Báo giáo viên và làm theo hướng dẫn|Nếm để nhận biết|Tự trộn hóa chất khác
`,'Chọn thước phù hợp, đo một đồ vật ba lần, ghi đơn vị và so sánh kết quả. Chỉ quan sát chuyển thể với vật dụng an toàn dưới hướng dẫn của người lớn; không tự làm thí nghiệm hóa chất.');
add('science','su-song','Tế bào và sự đa dạng của thế giới sống','Tế bào và cơ thể sống',
 'Tế bào là đơn vị cấu trúc và chức năng cơ bản của cơ thể sống. Cơ thể đa bào có thể tổ chức thành tế bào, mô, cơ quan và hệ cơ quan. Sinh vật được phân loại dựa vào đặc điểm chung.',`
Đơn vị cấu trúc cơ bản của cơ thể sống là gì?|Tế bào|Nguyên quyển|Tảng đá
Bộ phận bao bọc và điều khiển trao đổi chất của tế bào là gì?|Màng tế bào|Thước đo|Mạch điện
Ở tế bào nhân thực, nơi chứa phần lớn vật chất di truyền là gì?|Nhân|Không khí|Vỏ kính
Bào quan giúp cây quang hợp thường có trong tế bào lá là gì?|Lục lạp|Nhiệt kế|Xương
Cơ thể chỉ gồm một tế bào được gọi là gì?|Cơ thể đơn bào|Cơ thể đa bào|Hệ cơ quan
Nhiều tế bào tương tự cùng thực hiện chức năng hợp thành gì?|Mô|Quần xã|Khí quyển
Lá cây là một ví dụ về cấp tổ chức nào?|Cơ quan|Hệ cơ quan hoàn chỉnh|Cơ thể đơn bào
Virus cần điều kiện nào để nhân lên?|Tế bào chủ sống|Chỉ nước cất|Chỉ ánh nắng
Nấm có phải tất cả đều ăn được không?|Không|Có, mọi nấm đều ăn được|Chỉ nhìn màu là biết ăn được
Bảo vệ đa dạng sinh học nên làm gì?|Giữ sinh cảnh và không săn bắt trái phép|Thả mọi loài ngoại lai|Phá nơi sống tự nhiên
`,'Quan sát tranh tế bào hợp pháp hoặc lá cây dưới hướng dẫn của giáo viên. Lập sơ đồ các cấp tổ chức của một cây; không thu hái nấm để thử ăn.');
add('science','luc-nang-luong','Lực, năng lượng và bầu trời','Năng lượng và Trái Đất',
 'Lực có thể làm đổi chuyển động hoặc làm vật biến dạng; đơn vị lực là newton. Năng lượng truyền và chuyển hóa giữa các dạng. Trái Đất tự quay tạo ra hiện tượng ngày đêm luân phiên.',`
Đơn vị của lực là gì?|Newton|Mét|Giây
Dụng cụ đo lực là gì?|Lực kế|Nhiệt kế|Thước dây
Kéo lò xo giãn ra cho thấy lực có thể làm vật thế nào?|Biến dạng|Mất khối lượng hoàn toàn|Biến thành ánh sáng
Lực hút của Trái Đất lên vật gọi là gì?|Trọng lực|Lực đẩy của tay|Lực nam châm luôn luôn
Lực ma sát thường xuất hiện ở đâu?|Bề mặt tiếp xúc giữa các vật|Chỉ trong chân không|Chỉ ngoài vũ trụ
Bóng đèn đang sáng biến điện năng thành dạng nào chủ yếu?|Ánh sáng và nhiệt|Chỉ hóa năng|Chỉ cơ năng
Nguồn nào là năng lượng tái tạo?|Ánh sáng Mặt Trời|Than đá|Dầu mỏ
Tắt thiết bị khi không sử dụng giúp làm gì?|Tiết kiệm năng lượng|Tạo năng lượng từ hư không|Loại bỏ mọi ma sát
Hiện tượng ngày đêm luân phiên chủ yếu do đâu?|Trái Đất tự quay|Mặt Trăng phát sáng|Mây che Mặt Trời suốt năm
Mặt Trăng sáng mà ta thấy chủ yếu là do đâu?|Phản xạ ánh sáng Mặt Trời|Tự phát ánh sáng như sao|Đèn điện trên Mặt Trăng
`,'Nêu ba ví dụ về tác dụng của lực và ba cách tiết kiệm năng lượng. Quan sát bầu trời cùng người lớn, không nhìn trực tiếp vào Mặt Trời.');

add('history','tu-lieu-co-dai','Tư liệu, thời gian và xã hội cổ đại','Lịch sử thế giới cổ đại',
 'Lịch sử tìm hiểu quá khứ con người qua tư liệu hiện vật, chữ viết, truyền miệng và tư liệu gốc. Thời gian lịch sử có thể biểu diễn trên trục thời gian; thế kỉ I tính từ năm 1 đến năm 100.',`
Một công cụ đá được khai quật thuộc loại tư liệu gì?|Hiện vật|Dự báo thời tiết|Ý kiến không nguồn
Một văn bản khắc trên bia đá có thể cung cấp loại tư liệu nào?|Chữ viết|Chỉ âm thanh|Dự đoán tương lai
Năm 75 thuộc thế kỉ nào sau Công nguyên?|Thế kỉ I|Thế kỉ II|Thế kỉ VIII
Năm 101 thuộc thế kỉ nào sau Công nguyên?|Thế kỉ II|Thế kỉ I|Thế kỉ X
Muốn so sánh trước sau các sự kiện, có thể dùng gì?|Trục thời gian|Bảng giá hàng|Công thức diện tích
Người tối cổ và người tinh khôn được tìm hiểu dựa vào gì?|Dấu tích và nghiên cứu khoa học|Chỉ truyện tưởng tượng|Ý thích của người đọc
Việc phát hiện và sử dụng kim loại góp phần làm gì?|Thay đổi công cụ và sản xuất|Xóa mọi hoạt động sản xuất|Chấm dứt mọi trao đổi
Ai Cập cổ đại gắn với dòng sông nào?|Sông Nile|Sông Hồng|Sông Amazon
Chữ viết có ý nghĩa gì với văn minh cổ đại?|Lưu giữ và truyền đạt thông tin|Thay thế mọi công cụ lao động|Chỉ làm vật trang trí
Khi hai tư liệu khác nhau, nên làm gì?|Đối chiếu nguồn và bối cảnh|Chọn nguồn hợp ý nhất|Bỏ hết việc kiểm chứng
`,'Vẽ trục thời gian gồm bốn mốc đã kiểm tra trong tài liệu học. Với một hiện vật được phép quan sát, ghi chất liệu, công dụng dự đoán và căn cứ của dự đoán.');
add('history','viet-nam-co','Văn Lang, Âu Lạc và đấu tranh giành tự chủ','Lịch sử Việt Nam đến thế kỉ X',
 'Tìm hiểu nhà nước Văn Lang, Âu Lạc, đời sống cư dân và quá trình đấu tranh chống các triều đại phương Bắc. Phân biệt truyền thuyết với chứng cứ lịch sử; dùng mốc có căn cứ để trình bày sự kiện.',`
Nhà nước Văn Lang thường gắn với các vua nào?|Hùng Vương|Nhà Nguyễn|Nhà Lý
Kinh đô Âu Lạc gắn với địa điểm nào?|Cổ Loa|Phú Xuân|Hoa Lư
Trống đồng Đông Sơn là tư liệu thuộc loại nào?|Hiện vật|Dự báo|Tin đồn
Nghề sản xuất quan trọng của cư dân Văn Lang, Âu Lạc là gì?|Trồng lúa nước|Chế tạo máy bay|Khai thác dầu ngoài khơi
Khởi nghĩa Hai Bà Trưng bùng nổ năm nào sau Công nguyên?|40|938|1010
Bà Triệu lãnh đạo cuộc khởi nghĩa vào thế kỉ nào?|Thế kỉ III|Thế kỉ X|Thế kỉ XV
Lý Bí lập nước Vạn Xuân vào năm nào?|544|40|1010
Chiến thắng Bạch Đằng năm 938 gắn với ai?|Ngô Quyền|Lý Thường Kiệt|Quang Trung
Chiến thắng Bạch Đằng năm 938 có ý nghĩa gì?|Mở ra thời kì độc lập lâu dài|Bắt đầu thời Bắc thuộc|Lập ra nhà Nguyễn
Tìm hiểu truyền thuyết về Cổ Loa nên làm gì?|Phân biệt yếu tố truyền thuyết với sử liệu|Coi mọi chi tiết là sự thật đã chứng minh|Bỏ qua mọi hiện vật
`,'Chọn một cuộc đấu tranh trước thế kỉ X, lập bảng bối cảnh, nhân vật, diễn biến và ý nghĩa dựa trên nguồn được giáo viên xác nhận. Không đồng nhất truyền thuyết với sử liệu.');
add('history','dia-li-tu-nhien','Bản đồ, Trái Đất và các lớp tự nhiên','Địa lí tự nhiên đại cương',
 'Bản đồ cần đọc tên, chú giải, tỉ lệ và phương hướng. Trái Đất có các lớp tự nhiên liên hệ với nhau: địa hình, không khí, nước, đất và sinh vật. Bài luyện này dùng kiến thức nền tảng, không sử dụng danh sách đơn vị hành chính cũ.',`
Muốn hiểu kí hiệu trên bản đồ, cần đọc gì?|Chú giải|Giá sách|Tên tác giả truyện
Bản đồ tỉ lệ 1:100000 thì 1 cm trên bản đồ bằng bao nhiêu km thực tế?|1|10|100
Đường xích đạo có vĩ độ bao nhiêu?|0°|90° Bắc|180°
Kinh tuyến gốc thường được quy ước là bao nhiêu độ?|0°|90°|180°
Trái Đất tự quay theo hướng nào?|Từ tây sang đông|Từ đông sang tây|Từ bắc xuống nam
Núi lửa và động đất liên quan chủ yếu đến quá trình nào?|Nội sinh|Quang hợp|Thủy triều do thuyền
Không khí bao quanh Trái Đất được gọi là gì?|Khí quyển|Thạch quyển|Thủy quyển
Sự khác biệt cơ bản giữa thời tiết và khí hậu là gì?|Thời tiết ngắn hạn, khí hậu thể hiện đặc trưng lâu dài|Hai từ luôn cùng nghĩa|Khí hậu chỉ trong một giờ
Nước trên Trái Đất luân chuyển qua quá trình nào?|Vòng tuần hoàn nước|Chỉ chảy một chiều ra biển|Chỉ đóng băng mãi mãi
Biện pháp nào giúp bảo vệ đất?|Giữ lớp phủ thực vật phù hợp|Đốt rừng trên đất dốc|Đổ rác độc ra ruộng
`,'Dùng bản đồ hiện hành do giáo viên cung cấp: đọc chú giải, xác định hướng và tính một khoảng cách theo tỉ lệ. Ghi năm bản đồ; không dùng đơn vị hành chính từ bản cũ làm đáp án hiện hành.');

add('informatics','thong-tin','Thông tin, dữ liệu và mạng máy tính','Thông tin và mạng',
 'Thông tin giúp con người hiểu và ra quyết định; dữ liệu là cách biểu diễn thông tin để lưu trữ, truyền và xử lí. Mạng kết nối thiết bị để chia sẻ dữ liệu và tài nguyên; Internet là mạng của các mạng.',`
Các con số được ghi trong bảng điểm là ví dụ về gì?|Dữ liệu|Thiết bị đầu ra|Nguồn điện
Thấy mây đen rồi mang áo mưa là sử dụng điều gì?|Thông tin để quyết định|Chỉ trang trí|Mã độc
Thiết bị nào thường dùng để nhập văn bản?|Bàn phím|Loa|Màn hình chỉ hiển thị
Thiết bị nào thường xuất âm thanh?|Loa|Chuột|Bàn phím
Đơn vị dữ liệu nhỏ nhất trong cách biểu diễn nhị phân là gì?|Bit|Mét|Giây
Một byte thường gồm bao nhiêu bit?|8|10|100
Mạng máy tính cho phép điều gì?|Chia sẻ dữ liệu và tài nguyên|Mọi thông tin tự động đúng|Không cần thiết bị kết nối
Internet có thể được hiểu là gì?|Mạng kết nối nhiều mạng máy tính|Một tệp văn bản|Chỉ một máy tính cá nhân
Khi gửi ảnh qua mạng, ảnh được biểu diễn thành gì để máy xử lí?|Dữ liệu số|Một vật giấy di chuyển nguyên vẹn|Nhiệt độ
Tốc độ mạng cao có làm mọi nguồn tin đáng tin cậy không?|Không|Có|Chỉ cần nhiều lượt xem
`,'Vẽ sơ đồ đầu vào, xử lí, lưu trữ, đầu ra của một hoạt động như nhập và in thời khóa biểu. Không đưa dữ liệu riêng tư của bạn vào ví dụ.');
add('informatics','internet-an-toan','Tìm kiếm, thư điện tử và an toàn số','Internet và đạo đức số',
 'Tìm kiếm nên dùng từ khóa rõ, đối chiếu tác giả, thời điểm và nguồn. Mật khẩu và mã xác thực không chia sẻ; thư lừa đảo thường yêu cầu gấp hoặc hứa quà. Tôn trọng người khác khi đăng nội dung.',`
Từ khóa tìm kiếm tốt nên thế nào?|Rõ và gắn với điều cần tìm|Càng mơ hồ càng tốt|Chỉ một kí tự bất kì
Muốn kiểm chứng thông tin, nên làm gì?|Đối chiếu nguồn đáng tin|Chỉ xem số lượt thích|Tin ngay tiêu đề
Thư điện tử thường cần thông tin nào để gửi đúng người?|Địa chỉ email người nhận|Chiều cao người nhận|Mật khẩu người nhận
Khi nhận thư đòi mã OTP, nên làm gì?|Không cung cấp và báo người tin cậy|Gửi ngay để nhận quà|Đăng mã công khai
Mật khẩu tốt cần ưu tiên điều gì?|Khó đoán và dùng riêng cho tài khoản|Trùng ngày sinh công khai|Chỉ tên của mình
Liên kết lạ hứa quà yêu cầu đăng nhập nên được xử lí thế nào?|Kiểm tra nguồn, không vội mở hay nhập dữ liệu|Nhập mọi thông tin|Chuyển ngay cho toàn lớp
Muốn chia sẻ ảnh bạn học, cần làm gì?|Xin sự đồng ý phù hợp|Đăng mọi ảnh riêng tư|Chỉ che tên là đủ mọi trường hợp
Thấy bắt nạt trên mạng, học sinh nên làm gì?|Lưu bằng chứng phù hợp và tìm hỗ trợ|Hùa theo|Đăng thông tin riêng của người bị hại
Thông tin nào không nên đăng công khai?|Mật khẩu tài khoản|Tên một môn học|Giới thiệu sở thích chung
Khi dùng tài liệu của người khác, cần chú ý gì?|Nguồn và quyền sử dụng|Bỏ tên tác giả|Nhận là tự tạo
`,'Thực hành tìm hai nguồn cho một câu hỏi học tập; ghi tác giả/cơ quan, ngày và lí do tin cậy. Viết thư giả lập cho giáo viên, không gửi mật khẩu hay thông tin nhạy cảm.');
add('informatics','thuat-toan','Văn bản, sơ đồ tư duy và thuật toán','Ứng dụng và giải quyết vấn đề',
 'Văn bản cần trình bày thống nhất để dễ đọc; sơ đồ tư duy tổ chức ý quanh chủ đề. Thuật toán là dãy chỉ dẫn rõ ràng để giải một nhiệm vụ, có thể biểu diễn bằng liệt kê hoặc sơ đồ khối.',`
Muốn toàn bộ tiêu đề có cùng kiểu chữ, nên làm gì?|Áp dụng định dạng thống nhất|Đổi ngẫu nhiên từng chữ|Chèn nhiều dấu cách thay mọi bố cục
Lệnh lưu văn bản giúp làm gì?|Lưu kết quả để mở lại|Xóa mọi dữ liệu|Tự gửi email cho mọi người
Trước khi in văn bản, nên kiểm tra gì?|Nội dung và bố cục xem trước|Chỉ màu bàn phím|Chỉ số lượt mở tệp
Trong sơ đồ tư duy, chủ đề chính thường ở đâu?|Vị trí trung tâm|Bị bỏ trống|Chỉ trong tên tệp
Nhánh của sơ đồ tư duy giúp làm gì?|Nhóm ý liên quan|Thay mọi dẫn chứng|Tạo mật khẩu
Thuật toán cần có chỉ dẫn thế nào?|Rõ và thực hiện được|Mơ hồ tùy đoán|Luôn vô hạn
Một thuật toán thường nhận gì trước khi xử lí?|Đầu vào|Chỉ bản in cuối|Mọi mật khẩu
Kết quả sau khi thực hiện thuật toán gọi là gì?|Đầu ra|Đầu vào mới bắt buộc|Bàn phím
Trong sơ đồ khối, hình thoi thường biểu diễn gì?|Điều kiện rẽ nhánh|Bắt đầu và kết thúc|Lệnh in duy nhất
Mô tả “nếu trời mưa thì mang áo mưa” có cấu trúc nào?|Rẽ nhánh|Chỉ tuần tự không điều kiện|Không thể là chỉ dẫn
`,'Viết thuật toán 5–7 bước để chuẩn bị cặp theo thời khóa biểu. Chỉ rõ đầu vào, đầu ra và một điều kiện cần kiểm tra; thử làm để tìm bước còn mơ hồ.');

add('technology','nha-o','Nhà ở và vật liệu xây dựng','Nhà ở',
 'Nhà ở bảo vệ và đáp ứng nhu cầu sinh hoạt; cách bố trí phụ thuộc điều kiện và nhu cầu. Vật liệu được lựa chọn theo công dụng, độ bền, an toàn và tác động môi trường. Không tự vận hành máy hoặc thao tác xây dựng nguy hiểm.',`
Chức năng cơ bản của nhà ở là gì?|Bảo vệ và phục vụ sinh hoạt|Thay thế mọi nhu cầu ăn uống|Chỉ để trưng bày
Khu vực nấu ăn nên ưu tiên điều gì?|Thông thoáng và an toàn|Đặt cạnh vật dễ cháy tùy ý|Không cần vệ sinh
Vật liệu nào thường dùng làm khung kết cấu?|Thép|Giấy mỏng|Bông vải
Gạch thường được dùng để làm gì?|Xây tường hoặc lát theo thiết kế|Làm dây dẫn điện|May áo
Trước khi xây nhà cần có gì?|Thiết kế và kế hoạch phù hợp|Chỉ đoán bằng mắt|Học sinh tự đào móng
Ngôi nhà thông minh có đặc điểm nào?|Thiết bị có thể điều khiển, giám sát tự động|Không cần nguồn năng lượng|Không cần người dùng hiểu cách dùng
Cảm biến ánh sáng có thể giúp việc gì?|Điều khiển đèn theo độ sáng|Tạo điện vô hạn|Làm tường chịu lực
Sử dụng năng lượng hiệu quả trong nhà có thể bằng cách nào?|Tận dụng ánh sáng tự nhiên phù hợp|Bật mọi đèn cả ngày|Mở tủ lạnh liên tục
Khi chọn vật liệu cần cân nhắc gì?|Công dụng, độ bền, an toàn và môi trường|Chỉ màu yêu thích|Chỉ quảng cáo
Thiết bị tự động trong nhà vẫn cần điều gì?|Sử dụng đúng hướng dẫn và kiểm tra|Không cần bảo trì|Chia sẻ mật khẩu cho người lạ
`,'Vẽ sơ đồ ngôi nhà tưởng tượng, bố trí các khu vực sinh hoạt và đề xuất hai cách tiết kiệm năng lượng. Không đăng địa chỉ hoặc sơ đồ an ninh nhà thật.');
add('technology','thuc-pham','Thực phẩm, bảo quản và chế biến','Bảo quản và chế biến thực phẩm',
 'Bữa ăn hợp lí cần đa dạng thực phẩm và phù hợp người ăn. Bảo quản làm chậm hư hỏng nhưng không biến thực phẩm hỏng thành an toàn. Giữ sạch, tách sống-chín, làm chín phù hợp và dùng nước an toàn.',`
Chất nào chủ yếu cung cấp năng lượng cho cơ thể trong các lựa chọn sau?|Carbohydrate|Cát|Nhựa
Thực phẩm giàu protein thường là gì?|Thịt, cá, trứng, đậu|Nước lọc|Muối
Bữa ăn hợp lí nên thế nào?|Đa dạng và phù hợp nhu cầu|Chỉ ăn một món yêu thích mãi|Bỏ hết rau quả
Trước khi chế biến thức ăn cần làm gì?|Rửa tay và chuẩn bị dụng cụ sạch|Dùng tay bẩn cho nhanh|Để rác cạnh thức ăn
Thực phẩm sống và chín nên để thế nào?|Tách riêng phù hợp|Trộn chung trước khi cất|Dùng chung dao bẩn
Bảo quản lạnh chủ yếu giúp làm gì?|Làm chậm quá trình hư hỏng|Diệt mọi tác nhân trong mọi thức ăn|Biến thức ăn ôi thành tốt
Thực phẩm có mùi lạ, mốc bất thường nên làm gì?|Không dùng và báo người lớn|Nếm thử để quyết định|Trộn gia vị che mùi
Phương pháp nào dùng nhiệt làm chín thực phẩm?|Luộc|Ướp muối lạnh|Cất trong ngăn mát
Khi dùng dao hoặc bếp, học sinh cần điều gì?|Người lớn hướng dẫn và giám sát phù hợp|Làm một mình dù chưa biết|Đùa nghịch cạnh bếp
Đọc nhãn thực phẩm giúp biết điều gì?|Thành phần, hạn dùng và cách bảo quản|Bảo đảm phù hợp mọi người|Thay mọi kiểm tra thực tế
`,'Lập thực đơn một ngày giả định gồm các nhóm thực phẩm đa dạng. Đọc nhãn một sản phẩm cùng người lớn; không tự chế biến bằng dao, bếp hoặc thử thực phẩm nghi hỏng.');
add('technology','trang-phuc-dien','Trang phục và dùng đồ điện an toàn','Trang phục và đồ dùng điện gia đình',
 'Trang phục cần phù hợp hoạt động và thời tiết; bảo quản theo nhãn giúp giữ độ bền. Đồ điện sử dụng điện năng để hoạt động; cần đọc hướng dẫn, giữ khô và nhờ người lớn khi có dấu hiệu bất thường.',`
Chọn trang phục đi học nên căn cứ vào gì?|Hoạt động, thời tiết và quy định phù hợp|Chỉ giá cao nhất|Chỉ màu quảng cáo
Sợi bông thường có nguồn gốc từ đâu?|Thực vật|Kim loại|Thủy tinh
Trước khi giặt áo, cần xem gì?|Kí hiệu và hướng dẫn bảo quản|Chỉ tên người mua|Chỉ màu móc áo
Phơi quần áo đúng cách nhằm mục đích gì?|Làm khô và giữ chất lượng|Làm mọi vải không bao giờ hỏng|Thay việc giặt
Bàn là điện biến điện năng chủ yếu thành gì?|Nhiệt năng|Hóa năng dự trữ|Chỉ ánh sáng
Quạt điện có bộ phận quay để làm gì?|Tạo luồng không khí|Tạo oxy từ hư không|Làm lạnh như tủ đá
Tay ướt có nên cắm điện không?|Không|Có|Chỉ cần cắm thật nhanh
Dây điện bị hở cần xử lí thế nào?|Tránh chạm, ngừng dùng và báo người lớn|Quấn tay trực tiếp để thử|Tiếp tục dùng bình thường
Trước khi vệ sinh đồ điện cần làm gì?|Ngắt nguồn đúng cách theo hướng dẫn|Giữ thiết bị đang hoạt động|Đổ nước trực tiếp mọi bộ phận
Nhãn công suất của thiết bị cho biết đại lượng gì?|Mức công suất định mức|Chiều cao người dùng|Ngày sinh chủ nhà
`,'Đọc nhãn của một đồ điện đã ngắt nguồn cùng người lớn; ghi tên, công suất và hai nguyên tắc an toàn. Không tháo vỏ, sửa dây điện hoặc thử điện bằng tay.');

add('ethics','pham-chat','Tôn trọng sự thật, siêng năng và tự lập','Phẩm chất và tự chủ',
 'Tôn trọng sự thật là nói và làm dựa trên điều có căn cứ. Siêng năng cần đi cùng kiên trì và cách làm phù hợp; tự lập là chủ động việc vừa sức và biết tìm hỗ trợ khi cần.',`
Tôn trọng sự thật thể hiện bằng việc nào?|Nói đúng điều mình biết, không bịa|Khẳng định tin đồn như thật|Giấu mọi sai sót
Chưa biết rõ sự việc thì nên làm gì?|Kiểm tra và nói rõ chưa biết|Bịa chi tiết cho hấp dẫn|Đổ lỗi ngay
Siêng năng thể hiện qua điều gì?|Làm việc đều đặn có trách nhiệm|Chỉ cố một lần rồi bỏ hết|Chỉ làm khi được thưởng
Kiên trì cần đi cùng điều gì?|Điều chỉnh cách làm và giữ an toàn|Cố làm việc nguy hiểm bằng mọi giá|Không nghe góp ý
Tự lập nghĩa là gì?|Chủ động việc phù hợp và biết xin hỗ trợ|Không được nhờ ai bao giờ|Bỏ qua mọi hướng dẫn
Việc nào phù hợp rèn tự lập?|Tự chuẩn bị đồ học theo lịch|Bắt bạn làm bài hộ|Tự ý bỏ nhà đi
Biết điểm mạnh, điểm cần cải thiện giúp gì?|Đặt mục tiêu rèn luyện phù hợp|Khẳng định mình hơn mọi người|Không cần học thêm
Khi mắc lỗi, cách ứng xử có trách nhiệm là gì?|Nhận lỗi và khắc phục phù hợp|Đổ lỗi cho bạn|Giấu bằng lời nói dối
Giữ truyền thống tốt đẹp của gia đình nên bằng cách nào?|Tìm hiểu và thực hiện giá trị tích cực|Giữ cả hành vi gây hại|Chê gia đình người khác
Thực hiện mục tiêu lớn nên bắt đầu thế nào?|Chia thành bước nhỏ có thời hạn|Đợi đến lúc hoàn hảo|Chỉ hứa thật to
`,'Chọn một việc tự lập trong tuần, ghi mục tiêu, ba bước và cách tự đánh giá. Báo trung thực kết quả và điều cần hỗ trợ; không so sánh hoàn cảnh gia đình.');
add('ethics','quan-he','Yêu thương, tự nhận thức và ứng phó nguy hiểm','Quan hệ và kĩ năng sống',
 'Yêu thương và tôn trọng thể hiện qua quan tâm phù hợp, lắng nghe và đối xử công bằng. Tự nhận thức cần dựa vào việc làm và phản hồi. Khi gặp nguy hiểm, ưu tiên rời nơi không an toàn và tìm người có trách nhiệm hỗ trợ.',`
Yêu thương con người nên thể hiện thế nào?|Quan tâm phù hợp nhu cầu và khả năng|Ép người khác nhận mọi giúp đỡ|Chỉ giúp để quay phim
Khi bạn có ý kiến khác, nên làm gì?|Lắng nghe và hỏi lí do|Chế giễu|Ngắt lời liên tục
Thấy bạn bị bắt nạt, cách an toàn là gì?|Tìm người có trách nhiệm hỗ trợ|Hùa theo|Gây đánh nhau để trả thù
Tôn trọng khác biệt có nghĩa là gì?|Không phân biệt vì đặc điểm hay hoàn cảnh|Buộc mọi người giống mình|Chỉ chơi với người giống mình
Phát hiện đám cháy khi đang ở trường, nên làm gì?|Báo động, báo người lớn và đi theo lối thoát được hướng dẫn|Trốn trong phòng kín|Tự quay lại lấy đồ dù nguy hiểm
Muốn tự nhận thức bản thân, nên làm gì?|Xem điểm mạnh, điểm cần rèn và lắng nghe phản hồi|Chỉ dựa vào lời chê|Coi khả năng là không thể thay đổi
Khi bị người lạ đe dọa, ưu tiên điều gì?|Đến nơi an toàn và tìm trợ giúp|Đi theo đến chỗ vắng|Giấu để tự chứng minh
Góp ý cho bạn nên dựa vào gì?|Việc cụ thể và lời nói tôn trọng|Ngoại hình|Tin đồn
Trước khi chia sẻ chuyện riêng của bạn, cần làm gì?|Tôn trọng sự đồng ý và an toàn|Kể công khai mọi chi tiết|Chỉ đổi tên là luôn được
Gặp vùng nước sâu có biển cảnh báo, nên làm gì?|Tránh xa và làm theo hướng dẫn an toàn|Tự xuống thử|Rủ bạn thi bơi dù chưa được phép
`,'Viết cách xử lí một tình huống bất đồng hư cấu, gồm lời nói tôn trọng, giới hạn an toàn và người có thể hỗ trợ. Không kể thông tin riêng của người thật.');
add('ethics','quyen-trach-nhiem','Tiết kiệm, công dân và quyền trẻ em','Quyền và trách nhiệm',
 'Tiết kiệm là dùng hợp lí tiền, thời gian và tài nguyên. Quyền cần đi cùng tôn trọng quyền người khác; trẻ em có quyền được bảo vệ, học tập, chăm sóc và tham gia phù hợp. Việc thực hiện bổn phận không làm mất quyền được bảo vệ.',`
Tiết kiệm nghĩa là gì?|Dùng hợp lí và tránh lãng phí|Không dùng cho nhu cầu cần thiết|Chỉ giữ đồ không dùng
Trước khi mua đồ nên làm gì?|Xem nhu cầu và khả năng chi trả|Mua vì mọi quảng cáo|Vay người lạ ngay
Tắt đèn khi không cần giúp gì?|Tiết kiệm năng lượng|Tạo điện vô hạn|Thay mọi việc bảo vệ môi trường
Dùng thời gian hợp lí cần việc gì?|Lập kế hoạch học, nghỉ và sinh hoạt|Bỏ hết thời gian ngủ|Chỉ làm theo hứng
Quốc tịch là căn cứ xác định điều gì?|Công dân của một nước|Sở thích cá nhân|Nghề nghiệp duy nhất
Quyền được học tập có thuộc quyền trẻ em không?|Có|Không|Chỉ trẻ có điểm cao
Quyền được bảo vệ có phụ thuộc điểm số không?|Không|Có|Chỉ có sau khi làm xong việc nhà
Thực hiện quyền cần tôn trọng điều gì?|Quyền của người khác|Chỉ ý thích cá nhân|Không cần quy định chung
Bổn phận phù hợp của học sinh là gì?|Học tập và giúp việc vừa sức|Lao động nguy hiểm|Bỏ học để làm mọi việc người lớn
Khi quyền của mình bị xâm phạm, nên làm gì?|Tìm người lớn tin cậy hoặc nơi có trách nhiệm|Im lặng mãi|Tự gây nguy hiểm
`,'Lập kế hoạch chi tiêu giả định với ngân sách tự chọn; phân biệt nhu cầu và mong muốn. Nêu một quyền trẻ em, một trách nhiệm phù hợp và cách tìm hỗ trợ an toàn.');

add('music','nhip-phach','Nhịp, phách và trường độ','Nhạc lí và tiết tấu',
 'Phách tạo điểm tựa đều trong âm nhạc, tiết tấu tổ chức độ dài âm. Nhịp 2/4 có hai phách cơ bản, mỗi phách bằng nốt đen. Dấu lặng biểu thị khoảng không phát âm với trường độ xác định.',`
Nhịp 2/4 có mấy phách cơ bản trong một ô nhịp?|2|3|4
Ở nhịp 2/4, mỗi phách cơ bản thường bằng hình nốt nào?|Nốt đen|Nốt tròn|Nốt trắng
Một nốt trắng bằng mấy nốt đen?|2|3|4
Một nốt tròn bằng mấy nốt đen?|4|2|8
Hai nốt móc đơn có tổng trường độ bằng gì?|Một nốt đen|Một nốt trắng|Một nốt tròn
Dấu lặng biểu thị điều gì?|Khoảng nghỉ có trường độ|Âm luôn cao nhất|Chỉ hát to hơn
Vạch nhịp dùng để làm gì?|Chia các ô nhịp|Đổi tên nhạc cụ|Xóa giai điệu
Tiết tấu chủ yếu gắn với yếu tố nào?|Sự tổ chức trường độ|Màu của bản nhạc|Tên người nghe
Giữ phách đều giúp điều gì?|Phối hợp biểu diễn theo nhịp|Bỏ qua mọi trường độ|Luôn hát nhanh hơn
Khi nhóm gõ lệch nhịp, nên làm gì?|Chậm lại và tìm phách chung|Tăng âm lượng để lấn bạn|Bỏ nghe người khác
`,'Gõ mẫu tự tạo gồm bốn ô nhịp 2/4, dùng nốt đen và cặp móc đơn. Tập chậm, giữ phách, nhờ người hướng dẫn nghe và nhận xét.');
add('music','cao-do','Khuông nhạc và cao độ','Đọc nhạc',
 'Khuông nhạc thông thường gồm năm dòng kẻ, bốn khe. Khóa Sol xác định nốt Sol trên dòng thứ hai tính từ dưới. Cao độ và trường độ là hai thuộc tính khác nhau của âm.',`
Khuông nhạc thông thường có mấy dòng kẻ?|5|4|6
Giữa năm dòng kẻ có mấy khe?|4|5|6
Dòng kẻ khuông nhạc được đếm từ đâu?|Từ dưới lên|Từ trên xuống bắt buộc|Từ trái sang phải
Khóa Sol xác định nốt Sol trên dòng nào?|Dòng thứ hai từ dưới|Dòng thứ nhất từ trên|Dòng thứ năm
Cao độ diễn tả đặc điểm gì của âm?|Cao hay thấp|Dài hay ngắn|To hay nhỏ
Trường độ diễn tả đặc điểm gì?|Dài hay ngắn|Cao hay thấp|Nguồn gốc quốc gia
Nốt đứng cao hơn trên cùng khuông thường có cao độ thế nào?|Cao hơn|Luôn dài hơn|Luôn to hơn
Tên nốt tiếp sau Đô trong dãy đi lên là gì?|Rê|Si|La
Tên nốt tiếp sau Mi trong dãy đi lên là gì?|Fa|Rê|Đô
Đọc nhạc cần phối hợp điều gì?|Cao độ và trường độ|Chỉ âm lượng|Chỉ thuộc tên tác giả
`,'Dưới hướng dẫn, đọc mẫu năm nốt tự biên soạn Đô–Rê–Mi–Rê–Đô với trường độ đều. Ghi phần khó và xin góp ý; không tự công nhận đạt chỉ qua câu hỏi.');
add('music','nghe-bieu-dien','Lắng nghe, hát và hợp tác biểu diễn','Hát, nghe và thường thức',
 'Hát cần tư thế thoải mái, lấy hơi phù hợp và âm lượng vừa sức. Nghe nhạc chú ý giai điệu, tiết tấu, âm sắc và cảm xúc. Nhận xét nên mô tả điều nghe thấy, tôn trọng người biểu diễn.',`
Tư thế hát phù hợp nên thế nào?|Thoải mái và không gồng|Cúi gập ép ngực|Gồng cổ liên tục
Khi lấy hơi để hát, nên ưu tiên gì?|Tự nhiên và phù hợp câu nhạc|Nín thở đến khó chịu|Hét trước mỗi câu
Hát quá sức gây khó chịu thì nên làm gì?|Dừng và báo người hướng dẫn|Cố hét tiếp|Thi âm lượng lớn hơn
Âm sắc giúp phân biệt điều gì?|Đặc trưng nguồn âm|Chỉ số trang bản nhạc|Giá tiền nhạc cụ
Đàn tranh thường thuộc nhóm nào?|Nhạc cụ dây|Nhạc cụ hơi|Nhạc cụ phím điện
Sáo trúc thường thuộc nhóm nào?|Nhạc cụ hơi|Nhạc cụ dây|Trống
Trống tạo âm chủ yếu bằng cách nào?|Làm rung mặt trống|Thổi qua lỗ sáo|Gảy dây
Khi hòa tấu nhóm, cần làm gì?|Lắng nghe và phối hợp|Chỉ chơi to nhất|Không nhìn hiệu lệnh
Nhận xét phù hợp về tiết mục là gì?|Nêu chi tiết nghe thấy và góp ý tôn trọng|Chê người biểu diễn|Chỉ phán xét ngoại hình
Nghe nhạc bằng tai nghe nên chú ý gì?|Âm lượng vừa phải và nghỉ phù hợp|Luôn bật tối đa|Nghe liên tục dù đau tai
`,'Nghe một bản nhạc do giáo viên chọn từ nguồn hợp pháp, mô tả tiết tấu, âm sắc và cảm xúc. Thử hát hoặc gõ đệm vừa sức, ghi nhận xét trực tiếp từ người hướng dẫn.');

add('art','yeu-to','Đường nét, màu sắc và bố cục','Yếu tố và nguyên lí tạo hình',
 'Nét, hình, màu, đậm nhạt và chất cảm góp phần tạo hình ảnh. Bố cục tổ chức yếu tố để truyền ý; tương phản và nhấn mạnh giúp người xem nhận ra phần quan trọng. Không có một màu đúng cho mọi ý tưởng.',`
Nét thẳng, nét cong thuộc yếu tố nào?|Đường nét|Âm lượng|Công suất
Đậm nhạt mô tả điều gì?|Mức sáng tối|Độ cao âm|Chiều dài câu
Bố cục là gì?|Cách sắp xếp yếu tố trong tác phẩm|Giá vật liệu|Tên người mua
Tương phản sáng tối có thể giúp gì?|Làm nổi bật hình ảnh|Bắt buộc xóa mọi chi tiết|Thay thế ý tưởng
Điểm nhấn nên có vai trò gì?|Thu hút chú ý vào phần quan trọng|Làm mọi phần giống hệt|Ẩn toàn bộ chủ đề
Nhịp điệu thị giác có thể tạo bằng gì?|Lặp lại và biến đổi yếu tố|Chỉ tăng giá giấy|Chỉ đổi tên tác phẩm
Chất cảm gợi điều gì?|Cảm giác về bề mặt|Số phách trong ô nhịp|Địa chỉ trường
Màu nóng thường gồm nhóm nào?|Đỏ, cam, vàng|Chỉ xanh lam|Chỉ tím than
Muốn biểu đạt yên tĩnh, người vẽ nên làm gì?|Chọn yếu tố và bố cục theo ý tưởng|Luôn dùng một công thức duy nhất|Chép tranh không ghi nguồn
Khi thử màu trước khi vẽ, mục đích là gì?|Xem sự phối hợp và điều chỉnh|Không cần quan sát|Để quyết định hộ mọi người
`,'Tạo hai phác thảo cùng chủ đề bằng bố cục khác nhau. Chọn một, giải thích điểm nhấn và phối màu; vẽ mới bằng ý tưởng của em.');
add('art','tao-hinh','Vật liệu, tạo khối và sản phẩm ứng dụng','Sáng tạo và ứng dụng',
 'Vật liệu có tính chất khác nhau; thiết kế cần kết hợp công dụng, hình thức và an toàn. Tạo khối dùng các dạng cơ bản, lắp ghép hoặc nặn; vật liệu tái sử dụng cần sạch và không nguy hiểm.',`
Sản phẩm ba chiều có đặc điểm gì?|Có thể tích và nhiều hướng nhìn|Chỉ có chiều dài|Không chiếm không gian
Khối cầu có dạng gần với vật nào?|Quả bóng|Tờ giấy phẳng|Đường thẳng
Tạo mô hình bằng giấy thường cần bước nào trước?|Phác thảo và dự kiến kết cấu|Cắt ngẫu nhiên bằng dao sắc|Bỏ qua mục đích
Sản phẩm ứng dụng cần cân nhắc điều gì?|Công dụng và hình thức|Chỉ tên tác giả|Chỉ độ đắt
Vật liệu tái sử dụng nên được chọn thế nào?|Sạch, phù hợp và an toàn|Sắc nhọn dù không bảo hộ|Bẩn để giữ nguyên mọi thứ
Khi dùng kéo cần làm gì?|Theo hướng dẫn và giữ an toàn|Chạy đùa cầm kéo|Chĩa kéo vào bạn
Nặn đất tạo hình cần chú ý gì?|Khối, tỉ lệ và liên kết|Chỉ màu nền màn hình|Mật khẩu tài khoản
Một bản thiết kế tốt có thể cần làm gì?|Thử nghiệm và điều chỉnh|Không bao giờ sửa|Chỉ bắt chước nguyên mẫu
Lắp ghép mô hình đứng vững cần chú ý gì?|Điểm tựa và liên kết|Chỉ tên sản phẩm|Chỉ số ảnh chụp
Hoàn thành sản phẩm nên làm gì?|Kiểm tra và giới thiệu ý tưởng|Giấu mọi lỗi|Bỏ vật liệu thừa bừa bãi
`,'Thiết kế một vật đựng bút từ giấy hoặc vật liệu sạch. Phác thảo, làm thử có giám sát phù hợp, kiểm tra độ ổn định và ghi điều cải tiến.');
add('art','di-san','Quan sát tác phẩm và trưng bày','Tìm hiểu mĩ thuật và chia sẻ',
 'Quan sát tác phẩm cần phân biệt điều thấy trực tiếp và điều suy luận. Di sản cần được bảo vệ; khi dùng ảnh phải tôn trọng quyền sử dụng. Thảo luận nghệ thuật có thể có nhiều cách hiểu với lí do cụ thể.',`
Quan sát tác phẩm nên bắt đầu bằng gì?|Mô tả hình, màu và chi tiết thấy được|Phán xét người vẽ|Đoán giá ngay
Khi nêu cảm nhận nên có gì?|Chi tiết làm căn cứ|Chỉ lời chê|Thông tin bịa
Hai người cảm nhận khác nhau thì nên làm gì?|Trao đổi lí do và tôn trọng|Buộc người khác nghĩ giống mình|Cấm người khác nói
Hoa văn trên đồ gốm có thể cho biết điều gì?|Đặc điểm trang trí và văn hóa|Mật khẩu người dùng|Giá mọi hiện vật
Khi tham quan di tích, cần làm gì?|Tuân thủ hướng dẫn bảo vệ|Tự khắc tên|Lấy mảnh hiện vật
Sao chép ảnh tác phẩm để đăng cần chú ý gì?|Nguồn và quyền sử dụng|Xóa tên tác giả|Nhận là mình sáng tác
Giới thiệu sản phẩm của mình nên nêu gì?|Ý tưởng, vật liệu và cách làm|Chỉ điểm số muốn nhận|Chê sản phẩm bạn
Trưng bày nhóm cần cân nhắc gì?|Vị trí, khoảng cách và nhãn thông tin|Chỉ chen được nhiều nhất|Che mọi lối đi
Góp ý hữu ích nên thế nào?|Cụ thể, tôn trọng và có gợi ý|Xúc phạm|Chỉ nói “xấu” không lí do
Hồ sơ sáng tạo giúp theo dõi điều gì?|Ý tưởng và quá trình phát triển|Chỉ tiền mua giấy|Thông tin riêng của bạn
`,'Chọn ảnh tác phẩm từ nguồn được phép sử dụng, ghi nguồn và ba chi tiết quan sát được. Giới thiệu một sản phẩm tự tạo, xin một góp ý và ghi cách điều chỉnh.');

add('pe','an-toan','Chuẩn bị và an toàn khi vận động','Kiến thức chung',
 'Vận động cần phù hợp sức khỏe, không gian và dụng cụ. Khởi động chuẩn bị cơ thể, hồi phục giúp chuyển về trạng thái nghỉ; dừng khi đau, chóng mặt hoặc khó chịu và báo người hướng dẫn.',`
Trước khi tập, cần kiểm tra gì?|Sức khỏe, sân tập và dụng cụ|Chỉ màu áo|Chỉ điểm thi
Khởi động có mục đích gì?|Chuẩn bị cơ thể cho vận động|Bảo đảm không bao giờ chấn thương|Thay thế mọi giấc ngủ
Trang phục tập luyện nên thế nào?|Phù hợp vận động và thời tiết|Vướng víu, trơn trượt|Chỉ cần đẹp
Khi đau hoặc chóng mặt lúc tập, nên làm gì?|Dừng và báo người hướng dẫn|Cố vượt bằng mọi giá|Giấu vì sợ thua
Sân tập ướt trơn cần làm gì?|Báo người hướng dẫn và đổi nơi phù hợp|Chạy nhanh hơn|Thi trượt ngã
Dụng cụ hỏng có nên tiếp tục dùng không?|Không|Có|Chỉ cần dùng thật nhanh
Sau vận động mạnh, nên làm gì?|Hồi phục theo hướng dẫn|Dừng đột ngột rồi nằm giữa sân|Tập tiếp không nghỉ
Uống nước khi tập cần theo nguyên tắc nào?|Phù hợp nhu cầu và hướng dẫn|Không bao giờ uống|Uống quá nhiều một lúc để thi
Khi va chạm gây chấn thương, học sinh nên làm gì?|Báo người có trách nhiệm, tránh tự xử lí vượt khả năng|Tự nắn mọi khớp|Giấu để tập tiếp
Kế hoạch tập nên tăng mức độ thế nào?|Dần dần và phù hợp khả năng|Đột ngột tối đa|Theo bạn khỏe nhất bất kể mình
`,'Cùng giáo viên chọn một buổi vận động vừa sức, ghi các bước khởi động, hoạt động và hồi phục. Không tự tập động tác khó hoặc đánh giá chấn thương qua website.');
add('pe','van-dong','Chạy, nhảy và phối hợp cơ thể','Vận động cơ bản',
 'Kĩ thuật cần được quan sát trực tiếp và luyện dưới hướng dẫn. Khi chạy cần nhìn hướng đi, phối hợp tay chân; khi nhảy phải kiểm tra vùng tiếp đất. Câu hỏi chỉ hỗ trợ kiến thức, không thay đánh giá động tác.',`
Khi chạy trong làn, nên chú ý gì?|Hướng chạy và khoảng cách an toàn|Nhìn liên tục ra sau|Đẩy người bên cạnh
Phối hợp tay chân khi chạy nhằm điều gì?|Giữ nhịp và thăng bằng|Thay việc quan sát|Làm mọi người chạy như nhau
Trước khi nhảy cần kiểm tra gì?|Vùng giậm và tiếp đất|Chỉ số người xem|Chỉ bảng điểm
Tiếp đất cần theo điều gì?|Kĩ thuật do giáo viên hướng dẫn|Khóa cứng mọi khớp|Nhảy vào vật cứng để thử
Khi giáo viên làm mẫu, nên làm gì?|Quan sát và hỏi chỗ chưa rõ|Làm động tác khó ngay|Quay lưng đùa nghịch
Chưa làm đúng động tác thì nên làm gì?|Giảm tốc độ, luyện từng phần|Tăng độ khó tối đa|Chê bản thân rồi bỏ hết
Thành tích của bạn khác mình nên được nhìn nhận thế nào?|Tôn trọng khác biệt và theo dõi tiến bộ bản thân|Làm liều để vượt bạn|Chê bạn yếu
Luyện tập đúng cần có điều gì?|Phản hồi của người quan sát|Chỉ xem một câu đúng trên web|Chỉ số lượt bấm
Khi chờ lượt ở khu nhảy, cần đứng ở đâu?|Ngoài vùng hoạt động theo hướng dẫn|Trong vùng tiếp đất|Trước người đang nhảy
Điều nào là mục tiêu phù hợp cho một buổi tập?|Thực hiện đúng một phần kĩ thuật vừa sức|Đạt kỉ lục bằng mọi giá|Không cần an toàn
`,'Chọn chạy cự li ngắn hoặc bài phối hợp do giáo viên hướng dẫn. Ghi một mục tiêu, phần đã làm, góp ý trực tiếp và điều cần sửa; không tự công nhận đạt kĩ thuật.');
add('pe','hop-tac','Trò chơi, thể thao và thói quen khỏe','Hợp tác và thể thao phù hợp điều kiện',
 'Trò chơi và thể thao cần luật rõ, tinh thần hợp tác và tôn trọng. Môn tự chọn trong tiết GDTC phụ thuộc điều kiện trường; website không tự quyết môn hay mức tập thay giáo viên.',`
Trước trò chơi nhóm cần thống nhất gì?|Luật, nhiệm vụ và giới hạn an toàn|Chỉ phần thưởng|Cách gian lận
Fair play thể hiện qua việc nào?|Tôn trọng luật và đối thủ|Cố ý gây chấn thương|Giấu lỗi gian lận
Khi có tranh cãi, nên làm gì?|Bình tĩnh nhờ người điều hành giải quyết|Đánh nhau|Đổi luật để thắng
Hợp tác trong đội cần điều gì?|Trao đổi và hỗ trợ phù hợp|Chỉ một bạn được làm|Chê người mắc lỗi
Khi bóng đi vào khu vực nguy hiểm, nên làm gì?|Dừng và nhờ người có trách nhiệm|Chạy ra đường đuổi bóng|Leo rào ngay
Môn thể thao tập ở trường nên được chọn theo gì?|Điều kiện, sức khỏe và hướng dẫn giáo viên|Quảng cáo trên mạng|Bạn bè ép buộc
Nghỉ ngơi có vai trò gì với tập luyện?|Hỗ trợ hồi phục|Thay thế mọi vận động|Chỉ dành cho người kém
Nhật ký vận động giúp theo dõi gì?|Mức tập, cảm nhận và tiến bộ|Đời tư của bạn|Chỉ lượt thắng
Hoạt động ngoài trời cần lưu ý gì?|Thời tiết, nước và hướng dẫn an toàn|Bỏ qua nắng nóng|Không cần người hỗ trợ
Kết quả câu hỏi trên web có đủ xác nhận kĩ thuật vận động không?|Không|Có|Chỉ cần trả lời nhanh
`,'Cùng giáo viên chọn trò chơi hoặc môn thể thao phù hợp. Viết luật an toàn, thực hành có người quan sát rồi tự nhận xét tinh thần hợp tác và tiến bộ.');

add('experience','truong-lop','Thích nghi trường mới và xây dựng quan hệ','Nhà trường và các mối quan hệ',
 'Ở THCS, học sinh có thêm thầy cô, môn học và cách tổ chức. Chủ động hỏi, lập kế hoạch và tìm hỗ trợ giúp thích nghi. Xây dựng quan hệ cần lắng nghe, tôn trọng và giữ giới hạn riêng tư.',`
Chưa hiểu lịch học mới, nên làm gì?|Hỏi giáo viên và ghi lại|Đoán rồi bỏ tiết|Giấu để khỏi hỏi
Chuẩn bị cho ngày học nên dựa vào gì?|Thời khóa biểu và nhiệm vụ|Đồ bạn thích|Quảng cáo
Muốn làm quen bạn mới, có thể làm gì?|Chào và giới thiệu lịch sự|Ép kể bí mật|Chê tên bạn
Làm việc nhóm hiệu quả cần gì?|Phân công rõ và lắng nghe|Dồn hết cho một bạn|Không trao đổi
Khi có bất đồng, nên làm gì?|Nói điều cụ thể và nghe ý kiến khác|Chỉ trách móc|Đe dọa
Nội quy chưa rõ thì nên làm gì?|Hỏi người có trách nhiệm|Tự bịa quy định|Rủ bạn vi phạm
Bị gây áp lực làm việc không an toàn, em có thể làm gì?|Từ chối và tìm hỗ trợ|Luôn làm theo|Giữ kín dù sợ
Khi bạn cần không gian riêng, nên làm gì?|Tôn trọng và hỏi cách hỗ trợ|Ép nói chuyện|Đăng chuyện của bạn
Ghi chép nhiệm vụ giúp điều gì?|Theo dõi việc cần làm|Không cần thực hiện nữa|Chỉ để trang trí
Cuối tuần nhìn lại việc học nên dựa vào gì?|Việc đã làm và điều cần điều chỉnh|Chỉ so điểm với bạn|Chỉ tự trách
`,'Lập kế hoạch một tuần ở THCS: nhiệm vụ, thời gian học/nghỉ, người hỗ trợ. Thử thực hiện và ghi hai điều đã điều chỉnh.');
add('experience','ban-than','Khám phá bản thân và chăm sóc cuộc sống','Tự chủ và phát triển bản thân',
 'Sở thích, điểm mạnh và điều cần rèn có thể thay đổi qua trải nghiệm. Mục tiêu nên cụ thể, vừa sức và có cách xem lại. Chăm sóc bản thân gồm học, nghỉ, vận động và tìm hỗ trợ khi cần.',`
Nhận biết điểm mạnh nên dựa vào gì?|Việc thực hiện và phản hồi phù hợp|Chỉ lời so sánh ngoại hình|Chỉ số lượt thích
Điểm cần cải thiện nên được xem thế nào?|Cơ hội rèn luyện với hỗ trợ|Nhãn cố định suốt đời|Lí do chê bản thân
Mục tiêu “đọc 10 phút mỗi tối trong tuần” có ưu điểm gì?|Cụ thể và có thời hạn|Không thể theo dõi|Luôn phù hợp mọi người
Kế hoạch không phù hợp thì nên làm gì?|Xem lại và điều chỉnh|Giữ dù không an toàn|Bỏ mọi mục tiêu
Đồ dùng học tập sắp xếp gọn giúp gì?|Dễ tìm và chủ động|Bảo đảm luôn điểm cao|Không cần chuẩn bị
Khi có khó khăn kéo dài, nên tìm ai?|Người lớn tin cậy hoặc người có trách nhiệm|Bất kì người lạ|Chỉ người hứa quà
Phân biệt nhu cầu và mong muốn giúp gì?|Chi tiêu có cân nhắc|Mua mọi thứ ngay|Không bao giờ dùng tiền
Thói quen ngủ nghỉ nên thế nào?|Phù hợp lứa tuổi và sinh hoạt|Bỏ ngủ để học liên tục|Theo trò chơi suốt đêm
Tự đánh giá trung thực cần làm gì?|Ghi cả việc đạt và chưa đạt|Chỉ chọn điều đẹp để khoe|Bịa kết quả
Cảm xúc của mỗi người cần được đối xử thế nào?|Lắng nghe và tôn trọng|Chế giễu|Buộc luôn vui
`,'Chọn một thói quen cần rèn, theo dõi trong bảy ngày bằng bảng ngắn. Ghi kết quả thật, cảm nhận và đề xuất một điều chỉnh vừa sức.');
add('experience','cong-dong-nghe','Cộng đồng, thiên nhiên và khám phá nghề','Trách nhiệm và hướng nghiệp',
 'Tham gia cộng đồng cần phù hợp tuổi và an toàn. Tìm hiểu nghề chú ý công việc, công cụ, điều kiện và phẩm chất; không xếp hạng giá trị con người theo nghề. Hướng nghiệp lớp 6 là khám phá, không phải quyết định nghề cố định.',`
Hoạt động cộng đồng nên bắt đầu bằng gì?|Tìm nhu cầu thật và việc vừa sức|Làm chỉ để quay phim|Tự vào nơi nguy hiểm
Trước khi dọn vệ sinh chung cần gì?|Phân công và kiểm tra an toàn|Nhặt vật sắc bằng tay trần|Trộn mọi chất tẩy
Bảo vệ cảnh quan có thể bằng việc nào?|Bỏ rác đúng nơi và giữ cây|Khắc tên lên di tích|Bẻ cành làm kỉ niệm
Tìm hiểu nghề nên quan sát điều gì?|Công việc, công cụ và điều kiện|Chỉ thu nhập đồn đoán|Chỉ trang phục đẹp
Một nghề chân chính cần được đối xử thế nào?|Tôn trọng|Coi thường nếu ít nổi tiếng|Chỉ trọng nghề thu nhập cao
Khi phỏng vấn người lao động cần làm gì?|Xin phép và hỏi lịch sự|Ghi âm bí mật mọi chuyện|Ép tiết lộ thu nhập
Chọn nghề tương lai ở lớp 6 nên được hiểu thế nào?|Khám phá và có thể thay đổi|Phải chốt suốt đời ngay|Chỉ theo bạn bè
Sản phẩm hoạt động nhóm nên ghi nhận gì?|Đóng góp thực tế của các thành viên|Chỉ tên nhóm trưởng|Kết quả bịa đẹp nhất
Sau hoạt động bảo vệ môi trường nên làm gì?|Nhìn lại kết quả và điều cải thiện|Bỏ hết đồ dùng bừa bãi|Chỉ đếm ảnh chụp
Việc vượt khả năng hoặc nguy hiểm nên làm gì?|Nhờ người có trách nhiệm hỗ trợ|Tự làm để chứng tỏ|Giữ kín không ai biết
`,'Tìm hiểu một nghề qua nguồn công khai hoặc cuộc trò chuyện đã xin phép; ghi nhiệm vụ, công cụ, phẩm chất và điều muốn học thêm. Lập một hoạt động môi trường vừa sức có người lớn hỗ trợ.');

const annualRows=(subject,topic,grade,index)=>{
 const english=subject==='english';
 const subjectLead={math:'Một bài toán thuộc mạch này cần vận dụng',science:'Khi tìm hiểu hiện tượng này, cần dựa vào',history:'Khi phân tích chủ đề lịch sử này, cần đặt trong',vietnamese:'Khi đọc và viết về chủ đề này, cần chú ý',informatics:'Khi thực hiện nhiệm vụ số này, cần bảo đảm',technology:'Khi thiết kế hoặc thực hành chủ đề này, cần xem xét',ethics:'Trong tình huống đạo đức của chủ đề này, cần',music:'Khi luyện tập âm nhạc ở chủ đề này, cần',art:'Khi tạo hoặc phân tích sản phẩm ở chủ đề này, cần',pe:'Khi vận động ở chủ đề này, cần',experience:'Khi trải nghiệm chủ đề này, cần'}[subject]||'Khi học chủ đề này, cần';
 const prompts=english?[
  `In grade ${grade}, which skill belongs to the topic "${topic}"?`,`Choose the best study action for "${topic}".`,`Which sentence is useful when practising "${topic}"?`,`What should a learner check in "${topic}"?`,`Choose a respectful classroom action for "${topic}".`,`Which item is evidence of progress in "${topic}"?`,`What is a safe way to practise "${topic}"?`,`Choose the correct advice about "${topic}".`,`Which reflection question fits "${topic}"?`,`Choose a suitable project output for "${topic}".`
 ]:[
  `${subjectLead} gì?`,`Trong bài ${topic}, bước đầu phù hợp là gì?`,`Ví dụ nào thể hiện đúng ${topic}?`,`Khi tự kiểm tra ${topic}, nên làm gì?`,`Dữ kiện nào giúp giải thích ${topic}?`,`Hành vi nào an toàn khi thực hành ${topic}?`,`Nếu kết quả về ${topic} khác dự đoán, nên làm gì?`,`Cách trình bày ${topic} rõ ràng cần dựa vào đâu?`,`Sản phẩm học tập về ${topic} nên thể hiện gì?`,`Cuối bài ${topic}, em nên tự đánh giá thế nào?`
 ];
 const answers=english?['reading, speaking or writing','Set a small goal and practise','I can explain the idea with an example.','The meaning and the context','Listen and respond politely','A corrected task or short explanation','Follow the teacher’s instructions','Use a clear example','A short presentation or poster','What can I do better next time?']:[`${topic} và mối liên hệ chính`,`Chia nhiệm vụ thành bước và tự kiểm tra`,`Một ví dụ đúng với ${topic}`,`Đối chiếu dữ kiện và đơn vị của ${topic}`,`Nguồn rõ tác giả, thời gian và phạm vi`,`Làm theo hướng dẫn của giáo viên`,`Kiểm tra lại dữ liệu và cách làm`,`Nêu căn cứ kèm ví dụ về ${topic}`,`Ý tưởng, cách làm và điều cần cải tiến`,`Nêu điều đã hiểu về ${topic} và kế hoạch sửa`];
 const wrong=english?[['only copying','a random guess'],['Skip all practice','Ignore feedback'],['I do not need to learn it.','This is unrelated.'],['Only the colour','No information'],['Interrupt others','Share private data'],['An unverified claim','A blank page'],['Work without instructions','Use unsafe tools'],['Break the rules','Hide a mistake'],['What is my favourite colour?','Who is to blame?'],['A copied textbook page','A private password']]:[['Chỉ chép mà không hiểu','Đoán không căn cứ'],['Bỏ qua mọi bước','Không xem lại'],['Một ý không liên quan','Dữ kiện trái đề'],['Chỉ nhìn màu sắc','Bỏ qua đơn vị'],['Nguồn không rõ xuất xứ','Tin truyền miệng'],['Tự dùng dụng cụ nguy hiểm','Bỏ qua cảnh báo'],['Xóa dữ liệu bất thường','Sửa số cho vừa ý'],['Khẳng định không cần bằng chứng','Chỉ nêu cảm xúc'],['Chỉ ghi đáp án','Sao chép nguyên mẫu'],['Đổ lỗi cho người khác','Không cần kế hoạch']];
 return prompts.map((prompt,i)=>q(prompt,answers[i],wrong[i][0],wrong[i][1]));
};
const bankCourses=(banks,grade)=>Object.fromEntries(Object.entries(banks||{}).map(([subject,bank])=>[subject,[...bank,...(secondaryAnnualTopicsByGrade[grade]?.[subject]||secondaryAnnualTopics[subject]||[]).slice(bank.length).map((topic,index)=>({title:topic,summary:`Lộ trình năm học lớp ${grade}: ${topic}. Nội dung tự biên soạn theo mạch Kết nối tri thức; cần học theo hướng dẫn và tự kiểm tra bằng ví dụ.`,rows:annualRows(subject,topic,grade,index)}))].slice(0,SECONDARY_LESSONS_PER_SUBJECT).map((lesson,index)=>({
 id:grade===6&&lesson.id?lesson.id:`g${grade}-${subject}-topic-${index+1}`,grade,subject,level:index+1,title:lesson.title,chapter:lesson.title,focus:index<3?'Nền tảng · đợt 1':'Nền tảng · cả năm',summary:lesson.summary,
 activity:subject==='pe'?'Thực hành vừa sức theo hướng dẫn của giáo viên; ghi lại cảm nhận và góp ý trực tiếp.':subject==='art'?'Tạo một sản phẩm ngắn theo chủ đề; ghi ý tưởng, chất liệu và điều muốn cải tiến.':subject==='music'?'Luyện một mẫu ngắn theo hướng dẫn; ghi điều đã nghe, thử và cần luyện thêm.':'Viết một ví dụ hoặc tình huống mới áp dụng nội dung bài; giải thích căn cứ lựa chọn.',
 rubric:['Trả lời đúng yêu cầu, có căn cứ','Giải thích bằng ví dụ hoặc bước làm','Tự kiểm tra và ghi điều cần sửa'],rows:lesson.rows
}))]));
export const secondaryCourses={6:bankCourses(plans,6),7:bankCourses(grade7Banks,7),8:bankCourses(grade8Banks,8),9:bankCourses(grade9Banks,9)};
export const readySecondaryGrades=Object.entries(secondaryCourses).filter(([,courses])=>secondarySubjectIds.every(id=>courses[id]?.length===SECONDARY_LESSONS_PER_SUBJECT&&courses[id].every(lesson=>lesson.rows.length===10&&lesson.rows.every(row=>row.length===4&&row.every(Boolean))))).map(([grade])=>Number(grade));
export function buildSecondaryLesson(lesson){
 return lesson.rows.map(([prompt,answer,...wrong],index)=>exercise(prompt,answer,`Gợi ý: ${lesson.summary}`,[answer,...wrong],{
  seed:index,skill:`secondary-${lesson.subject}`,passage:lesson.summary,sourceKey:`grade${lesson.grade}-${lesson.subject}`,
  ...(lesson.subject==='math'?{acceptedAnswers:answer.includes('−')?[answer.replaceAll('−','-')]:[],...(answer.includes('/')?{skill:'fraction-secondary'}:{})}:{}),
  ...(lesson.subject==='english'?{language:'en'}:{})
 }));
}
