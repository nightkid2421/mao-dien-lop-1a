// Authored pilot, one learning objective per item; all keys are independently checked.
const grade=5,subject='Toán',topic='Phân số',origin='Class.id.vn · Bộ mẫu phân số';
const bank=[];
function add(type,level,prompt,options,answer,explanation,rubric){bank.push({grade,subject,topic,type,level,prompt,options,answer,explanation,origin,rubric});}
add('mcq',1,'Trong phân số 7/12, số 12 có tên gọi là gì?',['Tử số','Mẫu số','Thương số','Số tự nhiên đứng trước tử'],1,'Mẫu số là số viết dưới gạch ngang.');
add('mcq',1,'Phân số nào bằng 3/5?',['9/15','6/15','3/10','4/6'],0,'Nhân cả tử và mẫu với 3 được 9/15.');
add('mcq',1,'Phân số nào đã ở dạng tối giản?',['4/6','6/9','5/8','8/12'],2,'Ước chung lớn nhất của 5 và 8 bằng 1.');
add('mcq',1,'Phân số nào lớn hơn 1?',['3/5','7/7','1/8','9/8'],3,'9 lớn hơn 8, nên 9/8 lớn hơn 1.');
add('mcq',2,'Phân số nhỏ nhất trong các phân số sau là phân số nào?',['3/4','5/8','7/8','2/3'],1,'Quy đồng mẫu 24: lần lượt 18/24, 15/24, 21/24, 16/24.');
add('mcq',2,'Tính 2/3 + 1/6. Kết quả là:',['5/6','3/9','1/2','2/9'],0,'2/3 = 4/6; 4/6 + 1/6 = 5/6.');
add('mcq',2,'Hỗn số 2 và 3/4 được viết dưới dạng phân số nào?',['5/4','8/4','11/4','6/4'],2,'2 × 4 + 3 = 11, mẫu giữ nguyên 4.');
add('mcq',3,'Một chai chứa 3/4 lít nước. Mai rót ra 1/2 lít. Trong chai còn bao nhiêu lít?',['1/8','1/2','2/3','1/4'],3,'3/4 − 1/2 = 3/4 − 2/4 = 1/4 lít.');
add('mcq',3,'Vườn có 36 cây, 2/3 số cây là cam. Có bao nhiêu cây không phải cam?',['12','18','24','30'],0,'Số cây cam là 36 × 2/3 = 24; còn 12.');
add('mcq',3,'Một sợi dây dài 5 m, cắt đi 2/5 chiều dài. Phần còn lại dài bao nhiêu mét?',['2','4','3','1'],2,'Cắt 5 × 2/5 = 2 m; còn 3 m.');
add('short',1,'Rút gọn phân số 18/24 về dạng tối giản.',[],'3/4','Chia cả tử và mẫu cho 6.');
add('short',1,'Viết 4 dưới dạng phân số có mẫu số 5.',[],'20/5','4 = (4 × 5)/5.');
add('short',2,'Tính 5/6 − 1/4 và rút gọn.',[],'7/12','10/12 − 3/12 = 7/12.');
add('short',2,'Tính 3/7 × 14/15, viết kết quả tối giản.',[],'2/5','Rút gọn 14/7 = 2, 3/15 = 1/5; được 2/5.');
add('short',3,'Một bao gạo nặng 24 kg, đã dùng 3/8 số gạo. Hỏi còn bao nhiêu kg?',[],'15 kg','Đã dùng 24 × 3/8 = 9 kg, còn 15 kg.');
add('short',3,'Bình đi được 2/5 của quãng đường 15 km. Bình đã đi bao nhiêu km?',[],'6 km','15 × 2/5 = 6 km.');
add('tf',1,'Cho phân số 4/9. Xét các nhận định sau.',['Tử số là 4.','Mẫu số là 4.','Phân số bé hơn 1.','Phân số bằng 8/9.'],[true,false,true,false],'Mẫu là 9; 4 < 9, và 4/9 không bằng 8/9.');
add('tf',2,'So sánh phân số và thực hiện phép tính.',['2/5 = 4/10.','3/4 < 2/3.','1/2 + 1/4 = 3/4.','5/6 − 1/6 = 4/12.'],[true,false,true,false],'Quy đồng: 9/12 > 8/12; tổng 2/4 + 1/4; hiệu 4/6.');
add('tf',3,'Một lớp có 32 học sinh, 3/8 số học sinh tham gia câu lạc bộ A; số còn lại không tham gia A.',['Có 12 bạn tham gia A.','Có 20 bạn không tham gia A.','Một nửa số học sinh tham gia A.','Số không tham gia A bằng 5/8 cả lớp.'],[true,true,false,true],'32 × 3/8 = 12; 32 − 12 = 20; 20/32 = 5/8.');
// Essays are intentionally not in the bank: their score-specific rubrics must be written
// for the exact matrix allocation, or imported from AI and reviewed by a teacher.
export const pilotBank=bank;
// Tin học 3: self-contained, scenario-based items (provisional difficulty).
const infoOrigin='Class.id.vn · Bộ mẫu thông tin và thiết bị (lớp 3)';
const info=[
 [1,'Thiết bị nào dùng để nhập chữ vào máy tính?',['Màn hình','Bàn phím','Loa','Máy in'],1,'Bàn phím nhập dữ liệu dạng chữ và số.'],
 [1,'Bộ phận nào hiển thị hình ảnh và văn bản từ máy tính?',['Chuột','Bàn phím','Màn hình','Loa'],2,'Màn hình hiển thị thông tin.'],
 [1,'Thiết bị nào phát âm thanh cho người dùng nghe?',['Loa','Máy in','Chuột','Bàn phím'],0,'Loa chuyển tín hiệu thành âm thanh.'],
 [1,'Thông tin “Trời đang mưa” giúp em quyết định việc nào?',['Đổi hình nền máy tính','Tắt đèn lớp học','Mở cửa sổ máy tính','Mang áo mưa khi ra ngoài'],3,'Thông tin thời tiết giúp chọn hành động phù hợp.'],
 [2,'Em muốn đưa một bức ảnh vẽ trên giấy vào máy tính. Thiết bị nào phù hợp nhất?',['Loa','Máy quét','Màn hình','Máy in'],1,'Máy quét thu hình ảnh trên giấy thành dữ liệu số.'],
 [2,'Nhận được thông báo “pin sắp hết” trên máy tính bảng, em nên làm gì?',['Sạc theo hướng dẫn an toàn của người lớn','Đập nhẹ màn hình','Xóa hết ảnh','Tắt luôn tất cả ứng dụng rồi bỏ quên máy'],0,'Thông báo là thông tin giúp quyết định sạc thiết bị an toàn.'],
 [2,'Cô giáo yêu cầu lưu một bài viết rồi in ra giấy. Cặp thiết bị nào hỗ trợ việc gõ và in?',['Màn hình và loa','Chuột và loa','Máy quét và loa','Bàn phím và máy in'],3,'Bàn phím nhập chữ, máy in đưa nội dung ra giấy.'],
 [3,'Một bạn không nghe rõ chuông báo tiết học. Cách bổ sung thông tin nào giúp bạn biết đến giờ vào lớp?',['Tắt chuông báo','Đổi màu bàn phím','Hiển thị thông báo bằng chữ hoặc hình trên bảng','Để loa xa hơn'],2,'Cùng một thông báo có thể trình bày bằng hình ảnh hoặc chữ để phù hợp người nhận.'],
 [3,'Em và bạn nhận hai lịch sinh hoạt khác nhau. Em sẽ làm gì trước khi quyết định đến trường sớm?',['Chọn lịch bất kì','Hỏi giáo viên xác nhận lịch mới nhất','Xóa cả hai lịch','Chia sẻ lịch chưa kiểm tra cho mọi người'],1,'Khi thông tin mâu thuẫn, xác minh nguồn đáng tin trước khi quyết định.'],
 [3,'Trong thư viện, một máy tính không có chuột nhưng có bàn phím. Nếu chỉ cần nhập một dòng chữ, em nên làm gì?',['Dùng màn hình gõ chữ dù không hỗ trợ cảm ứng','Tắt máy','Dùng loa đọc chữ','Dùng bàn phím để nhập nội dung'],3,'Bàn phím có thể nhập chữ trực tiếp; chuột không bắt buộc cho thao tác gõ.']
];
for(const [level,prompt,choices,answer,explanation] of info)pilotBank.push({grade:3,subject:'Tin học',topic:'Thông tin và thiết bị',type:'mcq',level,prompt,options:choices,answer,explanation,origin:infoOrigin});

import {expandedBank} from "./expanded-bank.mjs";
pilotBank.push(...expandedBank);
