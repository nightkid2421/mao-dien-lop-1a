// Self-authored practice mapped to the numbered KNTT textbook lessons.
// Source URLs verify lesson sequence; questions are not copied textbook exercises.
const base='https://sachdientu.nxbgd.vn/thu-vien-so/doc-sach/';
const sources={
  6:{math:base+'shs-toan-tap-1.4491546839',math2:base+'shs-toan-tap-2.4491552782',science:base+'shs-khoa-hoc-tu-nhien.4492013783'},
  7:{math:base+'shs-toan-tap-1.4491569926',math2:'https://partner.olm.vn/thu-vien-so/doc-sach/sach.4491580392.4491580392',science:base+'sgv-khoa-hoc-tu-nhien.4492015452'},
  8:{math:base+'sgv-toan-8.4491606641',math2:'https://olm.vn/thu-vien-so/doc-sach/shs-toan-tap-2.4491609954',science:base+'sgv-khoa-hoc-tu-nhien.4492016197'},
  9:{math:base+'shs-toan-tap-1.4491668113',math2:'https://sgk.olm.vn/thu-vien-so/doc-sach/shs-toan-tap-2.4491669493',science:base+'sgv-khoa-hoc-tu-nhien.4492020956'}
};
const fmt=n=>Number(n.toFixed(8)).toString();
const numeric=(prompt,answer,unit='')=>[prompt,`${fmt(answer)}${unit}`,`${fmt(answer+1)}${unit}`,`${fmt(answer+2)}${unit}`];
const ten=fn=>Array.from({length:10},(_,i)=>fn(i+1));
const calc=(fn)=>ten(fn);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(a,b)=>{const g=gcd(Math.abs(a),Math.abs(b));return `${a/g}/${b/g}`;};
const fq=(p,a,b)=>[p,frac(a,b),frac(a+b,b),frac(a+2*b,b)];
const mathSpecs={6:[],7:[],8:[],9:[]};
function m(g,title,fn){mathSpecs[g].push({title,rows:calc(fn)});}
m(6,'Tập hợp',i=>numeric(`Tập hợp A gồm các số tự nhiên từ 0 đến ${i+2}. A có bao nhiêu phần tử?`,i+3));
m(6,'Cách ghi số tự nhiên',i=>numeric(`Trong số ${i+1}456, chữ số 4 có giá trị bao nhiêu?`,400));
m(6,'Thứ tự trong tập hợp các số tự nhiên',i=>numeric(`Số tự nhiên liền sau ${99+i} là số nào?`,100+i));
m(6,'Phép cộng và phép trừ số tự nhiên',i=>numeric(`Thư viện có ${100+i*7} sách, nhận thêm ${20+i}, cho mượn 15 sách. Còn bao nhiêu sách?`,105+i*8));
m(6,'Phép nhân và phép chia số tự nhiên',i=>numeric(`${i+3} hộp, mỗi hộp 12 bút, chia đều cho 6 bạn. Mỗi bạn nhận bao nhiêu bút?`,2*(i+3)));
m(6,'Lũy thừa với số mũ tự nhiên',i=>numeric(`Tính (${i+1})³.`,(i+1)**3));
m(6,'Thứ tự thực hiện các phép tính',i=>numeric(`Tính ${i+3} + 2 × (10 − 4)².`,i+75));
m(6,'Quan hệ chia hết và tính chất',i=>numeric(`Trong phép chia ${6*(i+2)} cho 6, thương bằng bao nhiêu?`,i+2));
m(6,'Dấu hiệu chia hết',i=>{const n=120+i*10;return [`Điền chữ số nhỏ nhất vào ${n}□ để số thu được chia hết cho cả 2 và 5.`,'0','2','5'];});
m(6,'Số nguyên tố',i=>{const ps=[2,3,5,7,11,13,17,19,23,29];return [`Số nào là số nguyên tố trong nhóm ${ps[i-1]}, ${4*(i+2)}, ${6*(i+2)}?`,`${ps[i-1]}`,`${4*(i+2)}`,`${6*(i+2)}`];});
m(6,'Ước chung. Ước chung lớn nhất',i=>numeric(`Tìm ƯCLN(${6*i}, ${9*i}).`,3*i));
m(6,'Bội chung. Bội chung nhỏ nhất',i=>numeric(`Tìm BCNN(${4*i}, ${6*i}).`,12*i));
m(6,'Tập hợp các số nguyên',i=>numeric(`Nhiệt độ là −${i+2} °C. Số đối của số chỉ nhiệt độ đó là bao nhiêu?`,i+2));
m(6,'Phép cộng và phép trừ số nguyên',i=>numeric(`Tính (−${i+9}) + ${i+3} − 4.`, -10));
m(6,'Quy tắc dấu ngoặc',i=>numeric(`Tính ${i+8} − (${i+3} − 7).`,12));
m(6,'Phép nhân số nguyên',i=>numeric(`Tính (−${i+1}) × (−4).`,4*(i+1)));
m(6,'Phép chia hết. Ước và bội của một số nguyên',i=>numeric(`Tính (−${8*(i+1)}) : 8.`,-(i+1)));
m(6,'Hình tam giác đều. Hình vuông. Hình lục giác đều',i=>numeric(`Một hình lục giác đều có cạnh ${i+2} cm. Chu vi là bao nhiêu cm?`,6*(i+2)));
m(6,'Hình chữ nhật. Hình thoi. Hình bình hành. Hình thang cân',i=>numeric(`Hình bình hành có hai cạnh kề ${i+3} cm và ${i+6} cm. Chu vi là bao nhiêu cm?`,4*i+18));
m(6,'Chu vi và diện tích của một số tứ giác đã học',i=>numeric(`Hình thang có hai đáy ${i+3} cm và ${i+7} cm, chiều cao 4 cm. Diện tích là bao nhiêu cm²?`,4*i+20));
m(6,'Hình có trục đối xứng',i=>{const shapes=['hình vuông','hình chữ nhật không vuông','tam giác đều','đường tròn','hình thang cân không phải hình bình hành'];const n=[4,2,3,'vô số',1];return [`${shapes[(i-1)%5]} có bao nhiêu trục đối xứng? (Lượt ${i})`,`${n[(i-1)%5]}`,'0','5'];});
m(6,'Hình có tâm đối xứng',i=>[`Trong các hình sau, hình nào có tâm đối xứng? Tình huống ${i}.`,['Hình bình hành','Hình chữ nhật','Hình thoi','Hình vuông','Đường tròn'][(i-1)%5],'Tam giác đều','Tam giác vuông']);
m(6,'Mở rộng khái niệm phân số. Phân số bằng nhau',i=>fq(`Rút gọn phân số ${3*i}/${6*i}.`,1,2));
m(6,'So sánh phân số. Hỗn số dương',i=>fq(`Viết hỗn số ${i} và 1/3 dưới dạng phân số.`,3*i+1,3));
m(6,'Phép cộng và phép trừ phân số',i=>fq(`Tính ${i}/12 + 5/12.`,i+5,12));
m(6,'Phép nhân và phép chia phân số',i=>fq(`Tính ${i}/3 : 2/5.`,i*5,6));
m(6,'Hai bài toán về phân số',i=>numeric(`2/5 số học sinh của lớp là ${2*(i+5)} bạn. Lớp có bao nhiêu học sinh?`,5*(i+5)));
m(6,'Số thập phân',i=>numeric(`Viết phân số ${10*i+3}/10 thành số thập phân.`,i+0.3));
m(6,'Tính toán với số thập phân',i=>numeric(`Tính ${i}.5 × 2.`,2*i+1));
m(6,'Làm tròn và ước lượng',i=>numeric(`Làm tròn ${i+1}47 đến hàng chục.`,(i+1)*100+50));
m(6,'Một số bài toán về tỉ số và tỉ số phần trăm',i=>numeric(`Một áo giá ${100+i*20} nghìn đồng được giảm 10%. Giá mới là bao nhiêu nghìn đồng?`,(100+i*20)*0.9));
m(6,'Điểm và đường thẳng',i=>[`Hai điểm phân biệt A${i} và B${i} xác định được bao nhiêu đường thẳng?`,'Một','Hai','Vô số']);
m(6,'Điểm nằm giữa hai điểm. Tia',i=>numeric(`B nằm giữa A và C, AB = ${i+2} cm, BC = 5 cm. AC dài bao nhiêu cm?`,i+7));
m(6,'Đoạn thẳng. Độ dài đoạn thẳng',i=>numeric(`AB dài ${i+3} cm, CD dài 2 cm. AB dài hơn CD bao nhiêu cm?`,i+1));
m(6,'Trung điểm của đoạn thẳng',i=>numeric(`M là trung điểm AB, AB = ${2*(i+3)} cm. AM dài bao nhiêu cm?`,i+3));
m(6,'Góc',i=>[`Góc tạo bởi hai tia đối nhau có tên gọi nào? Ví dụ thứ ${i}.`,'Góc bẹt','Góc nhọn','Góc vuông']);
m(6,'Số đo góc',i=>numeric(`Tia Oz nằm trong góc xOy, xOz = ${10+i}°, zOy = 30°. xOy bằng bao nhiêu độ?`,40+i));
m(6,'Dữ liệu và thu thập dữ liệu',i=>[`Muốn biết chiều cao của ${20+i} học sinh, cách nào thu được dữ liệu đo trực tiếp?`,'Dùng thước đo chiều cao từng bạn','Đoán qua ảnh đại diện','Hỏi màu áo yêu thích']);
m(6,'Bảng thống kê và biểu đồ tranh',i=>numeric(`Biểu đồ tranh có ${i+2} biểu tượng, mỗi biểu tượng ứng với 4 học sinh. Có bao nhiêu học sinh?`,4*(i+2)));
m(6,'Biểu đồ cột',i=>numeric(`Hai cột ghi ${i+8} và ${i+3} quyển sách. Cột thứ nhất nhiều hơn bao nhiêu quyển?`,5));
m(6,'Biểu đồ cột kép',i=>numeric(`Biểu đồ cột kép: lớp A có ${i+10} nam và ${i+12} nữ. Lớp A có bao nhiêu học sinh?`,2*i+22));
m(6,'Kết quả có thể và sự kiện trong trò chơi, thí nghiệm',i=>numeric(`Hộp chứa các thẻ mang số từ 1 đến ${i+3}, mỗi số một thẻ. Rút một thẻ có bao nhiêu kết quả có thể?`,i+3));
m(6,'Xác suất thực nghiệm',i=>fq(`Gieo đồng xu ${10*(i+2)} lần, xuất hiện mặt sấp ${3*(i+2)} lần. Xác suất thực nghiệm mặt sấp là bao nhiêu?`,3,10));
m(7,'Tập hợp các số hữu tỉ',i=>fq(`Số đối của −${i}/7 là số nào?`,i,7));
m(7,'Cộng, trừ, nhân, chia số hữu tỉ',i=>fq(`Tính −${i}/5 + 3/10.`,3-2*i,10));
m(7,'Luỹ thừa với số mũ tự nhiên của một số hữu tỉ',i=>fq(`Tính (${i}/2)².`,i*i,4));
m(7,'Thứ tự thực hiện các phép tính. Quy tắc chuyển vế',i=>numeric(`Tìm x: x − ${i+2} = ${2*i+1}.`,3*i+3));
m(7,'Làm quen với số thập phân vô hạn tuần hoàn',i=>[`Phần thập phân của số ${i},272727… lặp lại nhóm chữ số nào?`,'27','272','72'+i]);
m(7,'Số vô tỉ. Căn bậc hai số học',i=>numeric(`Căn bậc hai số học của ${(i+2)**2} bằng bao nhiêu?`,i+2));
m(7,'Tập hợp các số thực',i=>numeric(`Giá trị tuyệt đối của −${i+5} bằng bao nhiêu?`,i+5));
m(7,'Các góc ở vị trí đặc biệt. Tia phân giác của một góc',i=>numeric(`Góc xOy bằng ${2*(i+20)}°. Oz là tia phân giác. Góc xOz bằng bao nhiêu độ?`,i+20));
m(7,'Hai đường thẳng song song và dấu hiệu nhận biết',i=>numeric(`Hai góc so le trong bằng nhau, một góc là ${i+40}°. Góc kia bằng bao nhiêu độ để hai đường thẳng song song?`,i+40));
m(7,'Tiên đề Euclid. Tính chất của hai đường thẳng song song',i=>numeric(`Một cát tuyến cắt hai đường thẳng song song tạo hai góc trong cùng phía. Một góc ${i+60}°. Góc còn lại bằng bao nhiêu độ?`,120-i));
m(7,'Định lí và chứng minh định lí',i=>{const r=[['Hai góc đối đỉnh thì bằng nhau','Hai góc đối đỉnh','Hai góc bằng nhau'],['Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song','Cùng vuông góc với đường thẳng thứ ba','Song song với nhau']][(i-1)%2];return [`Trong định lí «${r[0]}», điều nào là giả thiết? (Bài luyện ${i})`,r[1],r[2],'Không cần điều kiện'];});
m(7,'Tổng các góc trong một tam giác',i=>numeric(`Tam giác ABC có A = ${i+30}°, B = 60°. Góc C bằng bao nhiêu độ?`,90-i));
m(7,'Hai tam giác bằng nhau. Trường hợp bằng nhau thứ nhất của tam giác',i=>numeric(`Hai tam giác ABC và DEF bằng nhau theo thứ tự đỉnh; AB = ${i+3} cm. DE dài bao nhiêu cm?`,i+3));
m(7,'Trường hợp bằng nhau thứ hai và thứ ba của tam giác',i=>numeric(`AB = DE, góc A = góc D, AC = DF = ${i+4} cm. Theo c.g.c, cạnh AC dài bao nhiêu cm?`,i+4));
m(7,'Các trường hợp bằng nhau của tam giác vuông',i=>numeric(`Hai tam giác vuông bằng nhau theo cạnh huyền–cạnh góc vuông. Cạnh huyền tam giác đầu dài ${i+5} cm. Cạnh huyền tam giác kia dài bao nhiêu cm?`,i+5));
m(7,'Tam giác cân. Đường trung trực của đoạn thẳng',i=>numeric(`Tam giác ABC cân tại A, góc A = ${2*(i+20)}°. Góc B bằng bao nhiêu độ?`,70-i));
m(7,'Thu thập và phân loại dữ liệu',i=>[`Trong khảo sát ${i+20} bạn, dữ liệu nào là dữ liệu số?`,'Số phút đi từ nhà đến trường','Màu cặp sách','Tên môn học yêu thích']);
m(7,'Biểu đồ hình quạt tròn',i=>numeric(`Một nhóm chiếm ${i*5}% tổng số. Góc ở tâm tương ứng trong biểu đồ quạt tròn bằng bao nhiêu độ?`,i*18));
m(7,'Biểu đồ đoạn thẳng',i=>numeric(`Biểu đồ nhiệt độ ghi buổi sáng ${i+16}°C, trưa ${i+23}°C. Nhiệt độ tăng bao nhiêu °C?`,7));
m(7,'Tỉ lệ thức',i=>numeric(`Tìm x trong tỉ lệ thức x/6 = ${i+2}/3.`,2*(i+2)));
m(7,'Tính chất của dãy tỉ số bằng nhau',i=>numeric(`x/2 = y/3 và x + y = ${5*i}. Tìm x.`,2*i));
m(7,'Đại lượng tỉ lệ thuận',i=>numeric(`y tỉ lệ thuận với x theo hệ số 4. Khi x = ${i+2}, y bằng bao nhiêu?`,4*(i+2)));
m(7,'Đại lượng tỉ lệ nghịch',i=>numeric(`x và y tỉ lệ nghịch, xy = ${12*i}. Khi x = 3 thì y bằng bao nhiêu?`,4*i));
m(7,'Biểu thức đại số',i=>numeric(`Tính giá trị biểu thức 3x + 2 tại x = ${i}.`,3*i+2));
m(7,'Đa thức một biến',i=>numeric(`Đa thức P(x) = ${i+1}x³ − 2x² + 5 có bậc bao nhiêu?`,3));
m(7,'Phép cộng và phép trừ đa thức một biến',i=>numeric(`P(x) = ${i+2}x + 3, Q(x) = 2x − 1. Hệ số của x trong P(x) + Q(x) là bao nhiêu?`,i+4));
m(7,'Phép nhân đa thức một biến',i=>numeric(`Trong tích (x + ${i})(x + 2), hệ số của x là bao nhiêu?`,i+2));
m(7,'Phép chia đa thức một biến',i=>numeric(`Chia ${i+2}x³ + ${2*(i+2)}x² cho x². Hệ số của x trong thương bằng bao nhiêu?`,i+2));
m(7,'Làm quen với biến cố',i=>[`Rút một thẻ từ hộp gồm các số 1 đến ${i+4}. Biến cố nào là chắc chắn?`,`Số trên thẻ nhỏ hơn ${i+5}`,'Số trên thẻ bằng 1','Số trên thẻ lớn hơn 100']);
m(7,'Làm quen với xác suất của biến cố',i=>fq(`Một hộp có ${i} bóng đỏ và ${2*i} bóng xanh như nhau về hình dạng, kích thước. Lấy ngẫu nhiên một bóng, các bóng đồng khả năng được chọn. Xác suất lấy bóng đỏ là bao nhiêu?`,1,3));
m(7,'Quan hệ giữa góc và cạnh đối diện trong một tam giác',i=>[`Tam giác có A = ${30+i}°, B = 60°, C = ${90-i}°. Cạnh nào dài nhất?`,'AB','BC','AC']);
m(7,'Quan hệ giữa đường vuông góc và đường xiên',i=>numeric(`AH vuông góc đường d, H thuộc d và AH = ${i+2} cm. Khoảng cách từ A đến d bằng bao nhiêu cm?`,i+2));
m(7,'Quan hệ giữa ba cạnh của một tam giác',i=>[`Hai cạnh tam giác dài ${i+2} cm và ${i+3} cm. Giá trị nào có thể là cạnh thứ ba?`,`${i+4} cm`,'1 cm',`${2*i+5} cm`]);
m(7,'Sự đồng quy của ba đường trung tuyến, ba đường phân giác trong một tam giác',i=>numeric(`G là trọng tâm tam giác, AM là trung tuyến dài ${3*(i+2)} cm. AG bằng bao nhiêu cm?`,2*(i+2)));
m(7,'Sự đồng quy của ba đường trung trực, ba đường cao trong một tam giác',i=>numeric(`O là giao ba đường trung trực tam giác ABC. OA = ${i+2} cm. OB bằng bao nhiêu cm?`,i+2));
m(7,'Hình hộp chữ nhật và hình lập phương',i=>numeric(`Hình hộp chữ nhật dài ${i+2} cm, rộng 3 cm, cao 4 cm. Thể tích bằng bao nhiêu cm³?`,12*(i+2)));
m(7,'Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác',i=>numeric(`Lăng trụ đứng có diện tích đáy ${i+5} cm² và chiều cao 6 cm. Thể tích bằng bao nhiêu cm³?`,6*(i+5)));
m(8,'Đơn thức',i=>numeric(`Đơn thức ${i+1}x³y² có bậc bao nhiêu?`,5));
m(8,'Đa thức',i=>numeric(`Đa thức ${i+1}x²y + 3xy − 2 có bậc bao nhiêu?`,3));
m(8,'Phép cộng và phép trừ đa thức',i=>numeric(`Thu gọn (${i+2}x² + y) − (2x² − 3y). Hệ số của x² bằng bao nhiêu?`,i));
m(8,'Phép nhân đa thức',i=>numeric(`Trong tích (x + ${i})(x + 3), hệ số của x là bao nhiêu?`,i+3));
m(8,'Phép chia đa thức cho đơn thức',i=>numeric(`Chia ${3*i}x³y² cho 3xy. Hệ số của thương bằng bao nhiêu?`,i));
m(8,'Hiệu hai bình phương. Bình phương của một tổng hay một hiệu',i=>numeric(`Trong khai triển (x + ${i})², hệ số của x là bao nhiêu?`,2*i));
m(8,'Lập phương của một tổng hay một hiệu',i=>numeric(`Trong khai triển (x + ${i})³, hệ số của x² là bao nhiêu?`,3*i));
m(8,'Tổng và hiệu hai lập phương',i=>[`Phân tích x³ − ${i**3} thành nhân tử.`,`(x − ${i})(x² + ${i}x + ${i*i})`,`(x + ${i})(x² − ${i}x + ${i*i})`,`(x − ${i})³`]);
m(8,'Phân tích đa thức thành nhân tử',i=>[`Đặt nhân tử chung để phân tích ${i+2}x² + ${2*(i+2)}x.`,`${i+2}x(x + 2)`,`${i+2}(x + 2)`,`${i+2}x(x − 2)`]);
m(8,'Tứ giác',i=>numeric(`Tứ giác có ba góc 90°, 80°, ${i+70}°. Góc còn lại bằng bao nhiêu độ?`,120-i));
m(8,'Hình thang cân',i=>numeric(`Hình thang cân ABCD có AB song song CD và góc A = ${i+60}°. Góc B bằng bao nhiêu độ?`,i+60));
m(8,'Hình bình hành',i=>numeric(`Hình bình hành ABCD có góc A = ${i+50}°. Góc B bằng bao nhiêu độ?`,130-i));
m(8,'Hình chữ nhật',i=>numeric(`Hai đường chéo hình chữ nhật cắt nhau tại O. AC = ${2*(i+3)} cm. OB dài bao nhiêu cm?`,i+3));
m(8,'Hình thoi và hình vuông',i=>numeric(`Hình thoi có hai đường chéo ${2*i} cm và 8 cm. Diện tích bằng bao nhiêu cm²?`,8*i));
m(8,'Định lí Thalès trong tam giác',i=>numeric(`DE song song BC, D thuộc AB, E thuộc AC, AD/AB = 1/2 và AC = ${2*(i+4)} cm. AE dài bao nhiêu cm?`,i+4));
m(8,'Đường trung bình của tam giác',i=>numeric(`MN là đường trung bình song song BC, BC = ${2*(i+5)} cm. MN dài bao nhiêu cm?`,i+5));
m(8,'Tính chất đường phân giác của tam giác',i=>numeric(`AD là phân giác trong tam giác ABC, AB/AC = 2/3, DC = ${3*i} cm. BD dài bao nhiêu cm?`,2*i));
m(8,'Thu thập và phân loại dữ liệu',i=>[`Dữ liệu nào là dữ liệu định tính trong khảo sát ${i+25} bạn?`,'Mức độ hài lòng: tốt, khá, chưa tốt','Chiều cao đo bằng cm','Số buổi đi học trong tháng']);
m(8,'Biểu diễn dữ liệu bằng bảng, biểu đồ',i=>numeric(`Trong biểu đồ quạt tròn, nhóm A có ${i*5}% của 200 người. Nhóm A có bao nhiêu người?`,i*10));
m(8,'Phân tích số liệu thống kê dựa vào biểu đồ',i=>numeric(`Doanh thu từ ${10*i} lên ${12*i} triệu đồng. Tỉ lệ tăng doanh thu là bao nhiêu phần trăm?`,20));
m(8,'Phân thức đại số',i=>numeric(`Phân thức (x + 2)/(x − ${i}) xác định khi x khác số nào?`,i));
m(8,'Tính chất cơ bản của phân thức đại số',i=>[`Với x ≠ 0, rút gọn ${i+1}x²/(${i+1}x).`,'x',`${i+1}x`,'x²']);
m(8,'Phép cộng và phép trừ phân thức đại số',i=>[`Với x ≠ 0, tính ${i}/x + 2/x.`,`${i+2}/x`,`${i+2}/(2x)`,`${i*2}/x²`]);
m(8,'Phép nhân và phép chia phân thức đại số',i=>[`Với x ≠ 0, tính (${i+1}/x) × (x²/2).`,`${i+1}x/2`,`${i+1}/(2x)`,`${2*(i+1)}x`]);
m(8,'Phương trình bậc nhất một ẩn',i=>numeric(`Giải phương trình 3x + ${i} = ${7*i}.`,2*i));
m(8,'Giải bài toán bằng cách lập phương trình',i=>numeric(`Hai số có tổng ${3*i+6}, số lớn gấp đôi số nhỏ. Số nhỏ bằng bao nhiêu?`,i+2));
m(8,'Khái niệm hàm số và đồ thị của hàm số',i=>numeric(`Hàm số y = x² + 1. Giá trị y tại x = ${i} bằng bao nhiêu?`,i*i+1));
m(8,'Hàm số bậc nhất và đồ thị của hàm số bậc nhất',i=>numeric(`Đồ thị y = 2x + ${i} cắt trục tung tại điểm có tung độ bao nhiêu?`,i));
m(8,'Hệ số góc của đường thẳng',i=>numeric(`Đường thẳng y = ${i+1}x − 3 có hệ số góc bằng bao nhiêu?`,i+1));
m(8,'Kết quả có thể và kết quả thuận lợi',i=>numeric(`Hộp có thẻ số từ 1 đến ${2*(i+2)}. Rút một thẻ. Có bao nhiêu kết quả thuận lợi cho biến cố «số chẵn»?`,i+2));
m(8,'Cách tính xác suất của biến cố bằng tỉ số',i=>fq(`Hộp có ${i+1} bóng đỏ và ${3*(i+1)} bóng xanh, các bóng đồng khả năng được rút ngẫu nhiên. Xác suất rút bóng đỏ là bao nhiêu?`,1,4));
m(8,'Mối liên hệ giữa xác suất thực nghiệm với xác suất và ứng dụng',i=>numeric(`Xác suất một hạt nảy mầm là 0,8. Ước lượng số hạt nảy mầm khi gieo ${100*i} hạt.`,80*i));
m(8,'Hai tam giác đồng dạng',i=>numeric(`Hai tam giác đồng dạng theo tỉ số k = 2. Cạnh tam giác nhỏ dài ${i+2} cm. Cạnh tương ứng tam giác lớn dài bao nhiêu cm?`,2*(i+2)));
m(8,'Ba trường hợp đồng dạng của hai tam giác',i=>numeric(`Hai tam giác có các cạnh tương ứng 3, 4, 5 và ${3*i}, ${4*i}, ${5*i} cm. Tỉ số chu vi tam giác thứ hai với thứ nhất bằng bao nhiêu?`,i));
m(8,'Định lí Pythagore và ứng dụng',i=>numeric(`Tam giác vuông có hai cạnh góc vuông ${3*i} cm và ${4*i} cm. Cạnh huyền dài bao nhiêu cm?`,5*i));
m(8,'Các trường hợp đồng dạng của hai tam giác vuông',i=>numeric(`Hai tam giác vuông đồng dạng có cạnh huyền ${5*i} và ${10*i} cm. Cạnh góc vuông tương ứng cạnh ${3*i} cm ở tam giác nhỏ dài bao nhiêu cm ở tam giác lớn?`,6*i));
m(8,'Hình đồng dạng',i=>numeric(`Ảnh phóng to có tỉ số đồng dạng 3. Đoạn dài ${i+2} cm trên hình gốc dài bao nhiêu cm trên ảnh?`,3*(i+2)));
m(8,'Hình chóp tam giác đều',i=>numeric(`Hình chóp tam giác đều có diện tích đáy ${3*i} cm² và chiều cao 6 cm. Thể tích bằng bao nhiêu cm³?`,6*i));
m(8,'Hình chóp tứ giác đều',i=>numeric(`Hình chóp tứ giác đều có cạnh đáy ${i+2} cm và chiều cao 3 cm. Thể tích bằng bao nhiêu cm³?`,(i+2)**2));
m(9,'Khái niệm phương trình và hệ hai phương trình bậc nhất hai ẩn',i=>numeric(`Cặp (${i}; 2) là nghiệm của phương trình x + 3y = c. Tìm c.`,i+6));
m(9,'Giải hệ hai phương trình bậc nhất hai ẩn',i=>numeric(`Hệ x + y = ${3*i}, x − y = ${i} có nghiệm với x bằng bao nhiêu?`,2*i));
m(9,'Giải bài toán bằng cách lập hệ phương trình',i=>numeric(`Hai loại vé tổng cộng ${3*i+6} vé. Số vé loại A gấp đôi loại B. Có bao nhiêu vé loại A?`,2*i+4));
m(9,'Phương trình quy về phương trình bậc nhất một ẩn',i=>numeric(`Nghiệm khác 0 của phương trình x(x − ${i+3}) = 0 là bao nhiêu?`,i+3));
m(9,'Bất đẳng thức và tính chất',i=>numeric(`Biết a < ${i}. Nhân hai vế với −2 được a×(−2) > b. Tìm b.`, -2*i));
m(9,'Bất phương trình bậc nhất một ẩn',i=>numeric(`Giải 2x + 3 > ${2*i+3}. Nghiệm có dạng x > a. Tìm a.`,i));
m(9,'Căn bậc hai và căn thức bậc hai',i=>numeric(`Căn thức √(x − ${i}) xác định khi x ≥ a. Tìm a.`,i));
m(9,'Khai căn bậc hai với phép nhân và phép chia',i=>numeric(`Tính √(${9*i*i}/4).`,1.5*i));
m(9,'Biến đổi đơn giản và rút gọn biểu thức chứa căn thức bậc hai',i=>numeric(`Rút gọn √(${2*i*i}) = a√2, với a > 0. Tìm a.`,i));
m(9,'Căn bậc ba và căn thức bậc ba',i=>numeric(`Căn bậc ba của −${i**3} bằng bao nhiêu?`, -i));
m(9,'Tỉ số lượng giác của góc nhọn',i=>fq(`Trong tam giác vuông, cạnh đối góc α dài ${3*i} cm, cạnh huyền ${5*i} cm. sin α bằng bao nhiêu?`,3,5));
m(9,'Một số hệ thức giữa cạnh, góc trong tam giác vuông và ứng dụng',i=>numeric(`Tam giác vuông có cạnh huyền ${2*(i+3)} cm, góc nhọn 30°. Cạnh đối góc 30° dài bao nhiêu cm?`,i+3));
m(9,'Mở đầu về đường tròn',i=>numeric(`Đường tròn có bán kính ${i+2} cm. Đường kính dài bao nhiêu cm?`,2*(i+2)));
m(9,'Cung và dây của một đường tròn',i=>numeric(`Trong một đường tròn, hai dây AB và CD bằng nhau. AB dài ${i+4} cm. CD dài bao nhiêu cm?`,i+4));
m(9,'Độ dài của cung tròn. Diện tích hình quạt tròn và hình vành khuyên',i=>numeric(`Hình quạt tròn bán kính ${2*i} cm có góc ở tâm 90°. Diện tích bằng aπ cm². Tìm a.`,i*i));
m(9,'Vị trí tương đối của đường thẳng và đường tròn',i=>numeric(`Đường tròn tâm O bán kính ${i+3} cm. Đường thẳng tiếp xúc đường tròn cách O bao nhiêu cm?`,i+3));
m(9,'Vị trí tương đối của hai đường tròn',i=>numeric(`Hai đường tròn bán kính ${i+2} cm và 3 cm tiếp xúc ngoài. Khoảng cách hai tâm bằng bao nhiêu cm?`,i+5));
m(9,'Hàm số y = ax² (a ≠ 0)',i=>numeric(`Với hàm số y = 2x², khi x = ${i}, y bằng bao nhiêu?`,2*i*i));
m(9,'Phương trình bậc hai một ẩn',i=>numeric(`Phương trình x² − ${i+2}x + 1 = 0 có hệ số b bằng bao nhiêu?`, -(i+2)));
m(9,'Định lí Viète và ứng dụng',i=>numeric(`Phương trình x² − ${i+4}x + 2 = 0 có hai nghiệm thực. Tổng hai nghiệm bằng bao nhiêu?`,i+4));
m(9,'Giải bài toán bằng cách lập phương trình',i=>numeric(`Một hình chữ nhật có chiều rộng x, chiều dài x + 2 và diện tích ${(i+2)*(i+4)} cm². Chiều rộng dương bằng bao nhiêu cm?`,i+2));
m(9,'Bảng tần số và biểu đồ tần số',i=>numeric(`Dãy điểm gồm ${i} điểm 7, ${i+2} điểm 8 và 3 điểm 9. Tần số của điểm 8 bằng bao nhiêu?`,i+2));
m(9,'Bảng tần số tương đối và biểu đồ tần số tương đối',i=>numeric(`Trong 100 người được hỏi, ${i*5} người chọn phương án A. Tần số tương đối của A là bao nhiêu phần trăm?`,i*5));
m(9,'Bảng tần số, tần số tương đối ghép nhóm và biểu đồ',i=>numeric(`Nhóm [${10*i}; ${10*i+10}) có 8 người trong tổng 40 người. Tần số tương đối của nhóm là bao nhiêu phần trăm?`,20));
m(9,'Phép thử ngẫu nhiên và không gian mẫu',i=>numeric(`Gieo một con xúc xắc có ${i+3} mặt được đánh số khác nhau. Không gian mẫu của một lần gieo có bao nhiêu phần tử?`,i+3));
m(9,'Xác suất của biến cố liên quan tới phép thử',i=>fq(`Rút một thẻ từ hộp có ${2*i} thẻ đỏ và ${3*i} thẻ xanh đồng khả năng. Xác suất rút thẻ xanh là bao nhiêu?`,3,5));
m(9,'Góc nội tiếp',i=>numeric(`Góc nội tiếp chắn cung có số đo ${2*(i+30)}°. Góc nội tiếp bằng bao nhiêu độ?`,i+30));
m(9,'Đường tròn ngoại tiếp. Đường tròn nội tiếp của một tam giác',i=>numeric(`Tam giác vuông có cạnh huyền ${2*(i+2)} cm. Bán kính đường tròn ngoại tiếp bằng bao nhiêu cm?`,i+2));
m(9,'Tứ giác nội tiếp',i=>numeric(`Tứ giác ABCD nội tiếp đường tròn có góc A = ${i+70}°. Góc C bằng bao nhiêu độ?`,110-i));
m(9,'Đa giác đều',i=>numeric(`Đa giác đều ${i+3} cạnh có bao nhiêu trục đối xứng?`,i+3));
m(9,'Hình trụ và hình nón',i=>numeric(`Hình trụ bán kính ${i+1} cm và chiều cao 3 cm có thể tích aπ cm³. Tìm a.`,3*(i+1)**2));
m(9,'Hình cầu',i=>numeric(`Mặt cầu bán kính ${i+1} cm có diện tích aπ cm². Tìm a.`,4*(i+1)**2));
const scienceSpecs={6:[],7:[],8:[],9:[]};
function replaceMath(g,n,rows){mathSpecs[g][n-1].rows=rows;}
replaceMath(6,18,ten(i=>{const kind=(i-1)%3,a=i+2;return numeric(`${['Tam giác đều','Hình vuông','Lục giác đều'][kind]} có cạnh ${a} cm. Chu vi bằng bao nhiêu cm?`,[3,4,6][kind]*a);}));
replaceMath(6,19,ten(i=>{const k=(i-1)%4,a=i+4;return k===0?numeric(`Hình chữ nhật dài ${a} cm, rộng 3 cm. Diện tích bằng bao nhiêu cm²?`,3*a):k===1?numeric(`Hình thoi có cạnh ${a} cm. Chu vi bằng bao nhiêu cm?`,4*a):k===2?numeric(`Hình bình hành có đáy ${a} cm, chiều cao 3 cm. Diện tích bằng bao nhiêu cm²?`,3*a):numeric(`Hình thang cân có đáy 4 cm, 8 cm và hai cạnh bên ${a} cm. Chu vi bằng bao nhiêu cm?`,12+2*a);}));
replaceMath(6,20,ten(i=>{const a=i+3,k=(i-1)%3;return k===0?numeric(`Hình chữ nhật dài ${a} m, rộng 3 m. Diện tích bằng bao nhiêu m²?`,3*a):k===1?numeric(`Hình thoi có hai đường chéo ${2*a} cm và 6 cm. Diện tích bằng bao nhiêu cm²?`,6*a):numeric(`Hình thang có hai đáy ${a} cm và ${a+4} cm, chiều cao 4 cm. Diện tích bằng bao nhiêu cm²?`,4*a+8);}));
replaceMath(6,21,[
 ['Một hình vuông có bao nhiêu trục đối xứng?','4','2','1'],
 ['Một hình chữ nhật không vuông có bao nhiêu trục đối xứng?','2','4','0'],
 ['Tam giác đều có bao nhiêu trục đối xứng?','3','1','2'],
 ['Đường tròn có bao nhiêu trục đối xứng?','Vô số','1','2'],
 ['Hình thang cân không phải hình bình hành có bao nhiêu trục đối xứng?','1','0','2'],
 ['Gấp hình theo trục đối xứng thì hai phần của hình thế nào?','Chồng khít lên nhau','Luôn khác kích thước','Luôn vuông góc nhau'],
 ['Trục đối xứng nào đi qua hai đỉnh đối diện của hình vuông?','Đường chéo','Đường chứa một cạnh','Đường thẳng ngoài hình'],
 ['Đoạn thẳng AB có trục đối xứng vuông góc AB là đường nào?','Đường trung trực AB','Đường qua A bất kì','Đường qua B song song AB'],
 ['Tam giác cân không đều có trục đối xứng đi qua đâu?','Đỉnh cân và trung điểm cạnh đáy','Hai đỉnh đáy','Một điểm ngoài tam giác'],
 ['Điểm A và ảnh A′ đối xứng qua d, A không nằm trên d. d có tính chất nào?','Là trung trực AA′','Song song AA′','Chứa A và A′']
]);
replaceMath(6,22,[
 ['Tâm đối xứng của hình bình hành là điểm nào?','Giao điểm hai đường chéo','Một đỉnh','Trung điểm một cạnh'],
 ['Tam giác đều có tâm đối xứng không?','Không có','Có tại trọng tâm','Có tại mỗi đỉnh'],
 ['Tâm đối xứng của đường tròn là điểm nào?','Tâm đường tròn','Mọi điểm trong hình tròn','Điểm bất kì trên đường tròn'],
 ['Hình vuông có bao nhiêu tâm đối xứng?','1','2','4'],
 ['Tâm đối xứng của đoạn AB là điểm nào?','Trung điểm AB','Điểm A','Điểm B'],
 ['Hình chữ nhật có tâm đối xứng ở đâu?','Giao hai đường chéo','Trung điểm cạnh dài','Một đỉnh'],
 ['Nếu A và B đối xứng qua O thì O nằm ở đâu?','Là trung điểm AB','Là một đầu mút AB','Ngoài đoạn AB'],
 ['OA = 5 cm và A′ đối xứng A qua O. AA′ dài bao nhiêu cm?','10','5','15'],
 ['Quay một hình có tâm đối xứng quanh tâm bao nhiêu độ thì hình trùng chính nó?','180°','90° trong mọi trường hợp','60° trong mọi trường hợp'],
 ['Hình lục giác đều có tâm đối xứng tại đâu?','Tâm lục giác','Mỗi đỉnh','Trung điểm mỗi cạnh']
]);
replaceMath(6,36,[
 ['Hai tia chung gốc tạo thành hình gì?','Một góc','Một đoạn thẳng','Một đường tròn'],
 ['Gốc chung của hai tia tạo góc được gọi là gì?','Đỉnh góc','Cạnh góc','Trung điểm góc'],
 ['Trong góc xOy, đỉnh của góc là điểm nào?','O','x','y'],
 ['Hai cạnh của góc xOy là những tia nào?','Ox và Oy','xO và yO','xy và yx'],
 ['Hai tia đối nhau tạo thành góc gì?','Góc bẹt','Góc nhọn','Góc vuông'],
 ['Góc nhọn có số đo thuộc khoảng nào?','Lớn hơn 0° và nhỏ hơn 90°','Lớn hơn 90° và nhỏ hơn 180°','Bằng 180°'],
 ['Góc vuông có số đo bằng bao nhiêu?','90°','45°','180°'],
 ['Góc tù có số đo thuộc khoảng nào?','Lớn hơn 90° và nhỏ hơn 180°','Lớn hơn 0° và nhỏ hơn 90°','Bằng 90°'],
 ['Góc 135° được phân loại thế nào?','Góc tù','Góc nhọn','Góc bẹt'],
 ['Góc 35° được phân loại thế nào?','Góc nhọn','Góc tù','Góc vuông']
]);
replaceMath(7,13,ten(i=>{const k=(i-1)%3;return k===0?numeric(`AB = ${i%5+3}, BC = 5, CA = 6. DE = ${i%5+3}, EF = 5. Cần FD dài bao nhiêu để ABC = DEF theo c.c.c?`,6):k===1?[`Tam giác ABC và DEF có AB = DE = ${i}, BC = EF, CA = FD. Đỉnh nào tương ứng với B?`,'E','D','F']:[`AB = DE, BC = EF nhưng chưa biết CA và FD (bộ ${i}). Đã đủ kết luận hai tam giác bằng nhau theo c.c.c chưa?`,'Chưa, cần CA = FD','Đủ vì có hai cạnh bằng nhau','Đủ vì chung số cạnh'];}));
replaceMath(7,14,ten(i=>{const k=(i-1)%3;return k===0?[`AB = DE = ${i+3}, AC = DF. Cần thêm điều kiện nào để dùng c.g.c?`,'Góc BAC = góc EDF','Góc ABC = góc DEF','BC song song EF']:k===1?[`BC = EF = ${i+4}, góc B = góc E. Cần thêm gì để dùng g.c.g với cạnh BC, EF?`,'Góc C = góc F','AB = DF','Góc A = góc D là góc xen giữa BC']:numeric(`Hai tam giác ABC và DEF bằng nhau theo g.c.g, góc B = ${i+30}°. Góc E bằng bao nhiêu độ?`,i+30);}));
replaceMath(7,15,ten(i=>{const k=(i-1)%3;return k===0?[`Hai tam giác vuông có cạnh huyền cùng dài ${i+5} cm và một cạnh góc vuông tương ứng bằng nhau. Dùng trường hợp nào?`,'Cạnh huyền–cạnh góc vuông','Cạnh–góc–cạnh bất kì','Chỉ cạnh huyền']:k===1?[`Hai tam giác vuông có hai cạnh góc vuông tương ứng bằng nhau, một cạnh dài ${i+2} cm. Chúng có bằng nhau không?`,'Có, theo hai cạnh góc vuông','Không bao giờ','Chỉ khi đều cân']:numeric(`Hai tam giác vuông ABC, DEF vuông tại A, D, có góc B = góc E = ${i+20}°. Góc C bằng bao nhiêu độ?`,70-i);}));
const focus=(g,n,rows)=>{mathSpecs[g][n-1].rows.splice(7,3,...rows);};
focus(6,1,[['Số 0 có thuộc tập hợp số tự nhiên không?','Có','Không','Chỉ khi lớn hơn 1'],['Kí hiệu ∈ có nghĩa gì?','Thuộc','Không thuộc','Lớn hơn'],['Tập hợp {1; 2; 2; 3} có bao nhiêu phần tử phân biệt?','3','4','2']]);
focus(6,2,[['Số La Mã XIV biểu diễn số nào?','14','16','24'],['Số 507 có bao nhiêu trăm?','5','0','7'],['Chữ số hàng chục của 3 482 là chữ số nào?','8','4','2']]);
focus(6,3,[['Số tự nhiên nhỏ nhất là số nào?','0','1','Không có'],['Giữa 7 và 10 có bao nhiêu số tự nhiên?','2','3','4'],['Số liền trước của 100 là số nào?','99','101','90']]);
focus(6,4,[['Tìm x: x + 18 = 43.','25','61','35'],['Tính nhanh 37 + 64 + 63.','164','154','174'],['Phép trừ a − b thực hiện được trong số tự nhiên khi nào?','a ≥ b','a < b','Luôn được']]);
focus(6,5,[['Số dư khi chia 47 cho 6 là bao nhiêu?','5','7','6'],['Tìm x: 7x = 63.','9','8','10'],['Tính nhanh 25 × 17 × 4.','1700','170','425']]);
focus(6,6,[['Tính 2³ × 2⁴.','2⁷','2¹²','4⁷'],['Tính 5⁶ : 5².','5⁴','5³','1'],['Tính (3²)³.','3⁶','3⁵','3⁸']]);
focus(6,8,[['Nếu a và b cùng chia hết cho 7 thì a + b có chia hết cho 7 không?','Có','Không bao giờ','Chỉ khi a = b'],['Trong đẳng thức 35 = 7 × 5, 7 là gì của 35?','Ước','Bội','Số dư'],['Số nào là bội của 6?','42','25','31']]);
focus(6,9,[['Số nào chia hết cho 9?','234','235','236'],['Số nào chia hết cho 3 nhưng không chia hết cho 9?','123','126','128'],['Điền chữ số nào vào 42□ để chia hết cho 5 và là số lẻ?','5','0','2']]);
focus(6,10,[['Số 1 là số nguyên tố hay hợp số?','Không thuộc cả hai loại','Số nguyên tố','Hợp số'],['Phân tích 60 ra thừa số nguyên tố.','2² × 3 × 5','2 × 3² × 5','2² × 15²'],['Số nguyên tố chẵn duy nhất là số nào?','2','0','4']]);
focus(6,11,[['Ước chung của 12 và 18 gồm những số nào?','1; 2; 3; 6','1; 2; 4; 6','2; 3; 6; 12'],['Hai số có ƯCLN bằng 1 được gọi là gì?','Hai số nguyên tố cùng nhau','Hai số nguyên tố','Hai số bằng nhau'],['Có 24 bút và 36 vở, chia thành nhiều nhất bao nhiêu phần quà giống nhau?','12','6','24']]);
focus(6,12,[['Hai số nguyên tố cùng nhau là 8 và 9 có BCNN bằng bao nhiêu?','72','17','1'],['Hai xe xuất phát cùng lúc, chu kì quay lại là 6 và 8 phút. Sau ít nhất bao lâu lại gặp ở điểm xuất phát?','24 phút','14 phút','48 phút'],['Bội chung nhỏ nhất của 5 và 20 bằng bao nhiêu?','20','100','5']]);
focus(6,13,[['So sánh −8 và −3.','−8 < −3','−8 > −3','−8 = −3'],['Số nguyên nào lớn nhất trong −5; 0; 2?','2','0','−5'],['Số đối của 0 bằng bao nhiêu?','0','1','−1']]);
focus(6,14,[['Tính (−7) + (−8).','−15','15','1'],['Tính 5 − (−3).','8','2','−8'],['Nhiệt độ tăng từ −4°C lên 3°C là tăng bao nhiêu độ?','7°C','1°C','−7°C']]);
focus(6,15,[['Bỏ ngoặc: a − (b − c).','a − b + c','a − b − c','a + b − c'],['Bỏ ngoặc: −(−a + b).','a − b','−a − b','a + b'],['Tính hợp lí 17 − (7 + 10).','0','20','14']]);
focus(6,16,[['Tích hai số nguyên trái dấu có dấu gì?','Âm','Dương','Bằng 0'],['Tính (−4) × 0.','0','−4','4'],['Tích ba số nguyên âm khác 0 có dấu gì?','Âm','Dương','Không xác định']]);
focus(6,17,[['Tính (−24) : (−6).','4','−4','−18'],['Các ước nguyên của 3 là những số nào?','−3; −1; 1; 3','1; 3','−3; 0; 3'],['Số nào là bội nguyên của −4?','12','6','−2']]);
focus(6,23,[['Phân số nào bằng −2/3?','4/(−6)','2/3','−4/(−6)'],['Một phân số có mẫu số như thế nào?','Khác 0','Luôn bằng 0','Luôn lớn hơn tử'],['Rút gọn −18/24.','−3/4','3/4','−4/3']]);
focus(6,24,[['So sánh −2/3 và −1/3.','−2/3 < −1/3','−2/3 > −1/3','Hai số bằng nhau'],['Phân số 7/3 viết thành hỗn số dương là gì?','2 và 1/3','3 và 1/2','1 và 2/3'],['Sắp xếp tăng dần 1/2; 3/4; 2/3.','1/2; 2/3; 3/4','3/4; 2/3; 1/2','2/3; 1/2; 3/4']]);
focus(6,25,[['Tính 1/2 − 1/3.','1/6','0','2/5'],['Tính −2/5 + 2/5.','0','4/5','−4/5'],['Tìm x: x + 1/4 = 3/4.','1/2','1','1/4']]);
focus(6,26,[['Số nghịch đảo của −3/7 là số nào?','−7/3','7/3','−3/7'],['Tính 2/3 × 9/4.','3/2','8/27','11/7'],['Có thể chia một phân số cho số nào?','Một phân số khác 0','Chỉ số 0','Mọi số kể cả 0']]);
focus(6,27,[['3/4 của 40 kg bằng bao nhiêu?','30 kg','10 kg','160 kg'],['Một lớp có 12 nữ chiếm 2/5 số học sinh. Lớp có bao nhiêu học sinh?','30','24','20'],['Đã đọc 2/3 cuốn sách 90 trang. Còn bao nhiêu trang?','30','60','45']]);
focus(6,28,[['Chữ số hàng phần trăm trong 12,345 là chữ số nào?','4','3','5'],['So sánh −1,25 và −1,2.','−1,25 < −1,2','−1,25 > −1,2','Hai số bằng nhau'],['Viết −0,75 dưới dạng phân số tối giản.','−3/4','−75/10','3/4']]);
focus(6,29,[['Tính 3,5 + 1,27.','4,77','4,32','3,627'],['Tính 4,8 : 0,6.','8','0,8','80'],['Tính −1,2 × 0,5.','−0,6','0,6','−6']]);
focus(6,30,[['Làm tròn 3,146 đến hàng phần trăm.','3,15','3,14','3,1'],['Ước lượng 198 × 51 bằng cách làm tròn hai thừa số đến hàng chục.','200 × 50 = 10000','100 × 50 = 5000','200 × 60 = 12000'],['Làm tròn 4567 đến hàng nghìn.','5000','4000','4600']]);
focus(6,31,[['15 chiếm bao nhiêu phần trăm của 60?','25%','15%','40%'],['Tỉ số của 30 cm và 2 m là bao nhiêu?','3/20','15','3/2'],['Giá 200 nghìn tăng 10% rồi giảm 10%. Giá cuối bằng bao nhiêu?','198 nghìn','200 nghìn','180 nghìn']]);
focus(6,32,[['Ba điểm thẳng hàng nghĩa là gì?','Cùng nằm trên một đường thẳng','Tạo thành tam giác','Đôi một trùng nhau'],['Qua một điểm có thể vẽ bao nhiêu đường thẳng?','Vô số','Một','Hai'],['Hai đường thẳng phân biệt có nhiều nhất bao nhiêu điểm chung?','Một','Hai','Ba']]);
focus(6,33,[['Hai tia đối nhau phải có điều kiện gì?','Chung gốc và tạo thành đường thẳng','Khác gốc và song song','Chung một điểm bất kì'],['A, B, C thẳng hàng và B nằm giữa A, C. Hai tia BA và BC thế nào?','Đối nhau','Trùng nhau','Vuông góc'],['Hai tia trùng nhau có chung yếu tố nào?','Chung gốc và cùng hướng trên một đường thẳng','Chỉ chung hướng','Luôn khác gốc']]);
focus(6,34,[['Đoạn AB gồm những điểm nào?','A, B và mọi điểm nằm giữa A, B','Mọi điểm trên đường thẳng AB','Chỉ A và B'],['Đổi 3,5 cm sang mm.','35 mm','350 mm','0,35 mm'],['AB = 4 cm, AC = 7 cm, B giữa A và C. BC bằng bao nhiêu?','3 cm','11 cm','4 cm']]);
focus(6,35,[['M thuộc AB và AM = MB thì M là gì?','Trung điểm AB','Đầu mút AB','Điểm ngoài AB'],['AM = MB nhưng A, M, B không thẳng hàng. M có là trung điểm AB không?','Không','Có','Luôn là tâm AB'],['M là trung điểm AB và AM = 4 cm. AB bằng bao nhiêu?','8 cm','2 cm','4 cm']]);
// Five independent factual targets per lesson, each recalled in two directions.
// Distractors are distinct alternatives from the same lesson, never other grades.
function sc(g,title,entries){
 const facts=entries.split(';').map(s=>s.split('|'));
 if(facts.length!==5||facts.some(x=>x.length!==2))throw Error(title);
 const rows=facts.flatMap(([q,a],i)=>{
  const alternatives=[...new Set(facts.map(x=>x[1]))].filter(x=>x!==a);
  const [b,c]=alternatives;
  return [[q,a,b,c],[`Chọn cặp kiến thức đúng về ${title.toLowerCase()}. (${i+1})`,`${q} → ${a}`,`${q} → ${b}`,`${q} → ${c}`]];
 });
 scienceSpecs[g].push({title,rows});
}
sc(6,'Giới thiệu về Khoa học tự nhiên','Đối tượng nghiên cứu của khoa học tự nhiên là gì?|Sự vật và hiện tượng tự nhiên;Vật nào là vật sống?|Cây đậu đang sinh trưởng;Lĩnh vực nào nghiên cứu các chất và sự biến đổi chất?|Hóa học;Lĩnh vực nào nghiên cứu sinh vật và sự sống?|Sinh học;Lĩnh vực nào nghiên cứu thiên thể ngoài Trái Đất?|Thiên văn học');
sc(6,'An toàn trong phòng thực hành','Khi hóa chất bắn vào mắt, việc đầu tiên là gì?|Báo ngay giáo viên và rửa bằng nước sạch theo hướng dẫn;Muốn biết mùi hóa chất cần làm gì?|Dùng tay phẩy nhẹ hơi về phía mũi nếu được phép;Kí hiệu ngọn lửa cảnh báo gì?|Chất dễ cháy;Khi làm thí nghiệm cần bảo vệ mắt bằng gì?|Kính bảo hộ phù hợp;Sau khi làm thực hành cần xử lí tay thế nào?|Rửa tay sạch');
sc(6,'Sử dụng kính lúp','Kính lúp giúp quan sát vật theo cách nào?|Tạo ảnh nhìn thấy lớn hơn vật;Bộ phận chính của kính lúp cầm tay là gì?|Một thấu kính hội tụ;Muốn ảnh rõ cần thay đổi yếu tố nào?|Khoảng cách kính tới vật;Khi cầm kính lúp nên cầm ở đâu?|Tay cầm;Vật nào phù hợp quan sát bằng kính lúp?|Gân một chiếc lá nhỏ');
sc(6,'Sử dụng kính hiển vi quang học','Kính hiển vi quang học thường quan sát đối tượng nào?|Tế bào rất nhỏ;Bộ phận đặt tiêu bản gọi là gì?|Bàn kính;Bộ phận nhìn qua bằng mắt gọi là gì?|Thị kính;Ống kính gần tiêu bản gọi là gì?|Vật kính;Thị kính 10×, vật kính 40× cho độ phóng đại bao nhiêu?|400 lần');
sc(6,'Đo chiều dài','Đơn vị chiều dài cơ bản trong SI là gì?|Mét;Dụng cụ thường đo chiều dài bàn học là gì?|Thước dây hoặc thước thẳng;Giới hạn đo của thước là gì?|Chiều dài lớn nhất ghi trên thước;Độ chia nhỏ nhất của thước là gì?|Khoảng cách giữa hai vạch chia liên tiếp;Mắt cần đặt thế nào khi đọc thước?|Vuông góc với thước tại vạch cần đọc');
sc(6,'Đo khối lượng','Đơn vị khối lượng cơ bản trong SI là gì?|Kilôgam;Dụng cụ đo khối lượng là gì?|Cân;Đổi 2,5 kg thành gam được bao nhiêu?|2500 g;Trước khi cân điện tử cần kiểm tra gì?|Màn hình về số 0;Khối lượng biểu thị điều gì?|Lượng chất chứa trong vật');
sc(6,'Đo thời gian','Đơn vị thời gian cơ bản trong SI là gì?|Giây;Đo thời gian chạy 100 m thường dùng gì?|Đồng hồ bấm giây;Đổi 3 phút thành giây được bao nhiêu?|180 s;Khi bấm giờ cuộc chạy, mốc bắt đầu là gì?|Lúc có hiệu lệnh xuất phát;Đo lặp lại giúp ích gì?|Giảm ảnh hưởng sai số ngẫu nhiên');
sc(6,'Đo nhiệt độ','Dụng cụ đo nhiệt độ là gì?|Nhiệt kế;Thang nhiệt thường dùng ở Việt Nam là gì?|Thang Celsius;Nhiệt độ nước đá đang tan ở áp suất thường khoảng bao nhiêu?|0 °C;Nước tinh khiết sôi ở áp suất thường khoảng bao nhiêu?|100 °C;Nhiệt kế y tế dùng để đo gì?|Thân nhiệt');
sc(6,'Sự đa dạng của chất','Vật thể tự nhiên nào chứa nước?|Giọt sương;Vật thể nhân tạo nào làm từ thủy tinh?|Cốc thủy tinh;Tính chất nào quan sát không cần tạo chất mới?|Màu sắc;Tính chất nào thể hiện sự tạo thành chất mới?|Khả năng cháy;Một vật thể có thể được tạo từ bao nhiêu chất?|Một hoặc nhiều chất');
sc(6,'Các thể của chất và sự chuyển thể','Thể nào có hình dạng và thể tích xác định?|Thể rắn;Thể nào có thể tích xác định nhưng hình dạng theo bình chứa?|Thể lỏng;Chuyển từ rắn sang lỏng gọi là gì?|Nóng chảy;Chuyển từ lỏng sang khí trên mặt thoáng gọi là gì?|Bay hơi;Hơi nước chuyển thành giọt nước gọi là gì?|Ngưng tụ');
sc(6,'Oxygen. Không khí','Khí cần thiết cho hô hấp ở người là gì?|Oxygen;Khí chiếm tỉ lệ lớn nhất trong không khí là gì?|Nitrogen;Oxygen chiếm khoảng bao nhiêu thể tích không khí?|21%;Dấu hiệu một khu vực không khí bị ô nhiễm có thể là gì?|Nồng độ bụi và khí độc tăng;Cây xanh giúp cải thiện không khí bằng quá trình nào?|Quang hợp hấp thụ carbon dioxide');
sc(6,'Một số vật liệu','Kim loại thường có tính chất hữu ích nào?|Dẫn điện tốt;Vật liệu nào thường làm cửa sổ trong suốt?|Thủy tinh;Vật liệu nào đàn hồi thường làm lốp xe?|Cao su;Vật liệu nào dễ phân hủy sinh học hơn nhựa thông thường?|Gỗ;Để giảm rác nhựa nên làm gì?|Tái sử dụng đồ bền và phân loại rác');
sc(6,'Một số nguyên liệu','Quặng sắt dùng để sản xuất chủ yếu vật liệu gì?|Sắt và thép;Đá vôi là nguyên liệu quan trọng để sản xuất gì?|Xi măng;Cát chứa silica thường là nguyên liệu sản xuất gì?|Thủy tinh;Nguyên liệu khác vật liệu ở vai trò nào?|Đầu vào để chế biến sản phẩm;Khai thác nguyên liệu hợp lí cần tránh điều gì?|Lãng phí và phá hủy môi trường');
sc(6,'Một số nhiên liệu','Nhiên liệu giải phóng năng lượng chủ yếu qua quá trình nào?|Sự cháy;Nhiên liệu nào ở thể khí trong điều kiện thường?|Khí thiên nhiên;Nhiên liệu nào ở thể rắn?|Than đá;Tăng diện tích tiếp xúc với oxygen có tác dụng gì?|Giúp nhiên liệu cháy hiệu quả hơn;Nơi sử dụng bếp đốt cần điều kiện gì?|Thông thoáng để hạn chế tích tụ khí độc');
sc(6,'Một số lương thực, thực phẩm','Gạo cung cấp chủ yếu chất dinh dưỡng nào?|Chất bột đường;Thịt cá trứng cung cấp nhiều chất nào?|Chất đạm;Dầu ăn cung cấp chủ yếu chất nào?|Chất béo;Rau quả là nguồn quan trọng của nhóm chất nào?|Vitamin và chất khoáng;Bảo quản lạnh giúp thực phẩm thế nào?|Làm chậm sự phát triển của nhiều vi sinh vật');
sc(6,'Hỗn hợp các chất','Nước muối gồm những thành phần nào?|Nước và muối hòa tan;Chất tan trong nước đường là gì?|Đường;Dung môi trong nước đường là gì?|Nước;Hỗn hợp dầu ăn và nước thuộc kiểu nào khi lắc rồi để yên?|Hỗn hợp không đồng nhất;Dung dịch là hỗn hợp có đặc điểm gì?|Đồng nhất giữa dung môi và chất tan');
sc(6,'Tách chất khỏi hỗn hợp','Tách cát khỏi nước dùng phương pháp nào?|Lọc;Thu muối từ nước muối dùng cách nào?|Cô cạn;Tách dầu nổi trên nước có thể dùng dụng cụ nào?|Phễu chiết;Tách mạt sắt khỏi cát có thể dùng gì?|Nam châm;Cơ sở để tách chất là gì?|Sự khác nhau về tính chất của các chất');
sc(6,'Tế bào - Đơn vị cơ bản của sự sống','Đơn vị cấu tạo cơ bản của cơ thể sống là gì?|Tế bào;Sinh vật nào chỉ gồm một tế bào?|Vi khuẩn;Cơ thể người thuộc loại nào về số tế bào?|Cơ thể đa bào;Phần lớn tế bào cần dụng cụ nào để quan sát rõ?|Kính hiển vi;Tế bào có thể khác nhau ở những đặc điểm nào?|Hình dạng và kích thước');
sc(6,'Cấu tạo và chức năng các thành phần của tế bào','Thành phần kiểm soát chất đi vào và ra tế bào là gì?|Màng tế bào;Nơi diễn ra nhiều hoạt động sống tế bào là gì?|Tế bào chất;Thành phần chứa vật chất di truyền ở tế bào nhân thực là gì?|Nhân;Bào quan chứa sắc tố quang hợp ở tế bào thực vật là gì?|Lục lạp;Cấu trúc giúp tế bào thực vật giữ hình dạng là gì?|Thành tế bào');
sc(6,'Sự lớn lên và sinh sản của tế bào','Tế bào lớn lên nhờ quá trình nào?|Trao đổi chất;Một tế bào phân chia một lần thường tạo bao nhiêu tế bào con?|Hai tế bào;Một tế bào trải qua ba lần phân chia liên tiếp tạo bao nhiêu tế bào?|Tám tế bào;Sự phân chia tế bào giúp cơ thể đa bào thế nào?|Lớn lên và thay thế tế bào tổn thương;Trước khi phân chia, vật chất di truyền cần làm gì?|Được nhân đôi');
sc(6,'Thực hành: Quan sát và phân biệt một số loại tế bào','Mẫu thực vật thường dùng quan sát tế bào biểu bì là gì?|Biểu bì củ hành;Tế bào biểu bì hành thường có hình dạng nào?|Dạng đa giác xếp sát nhau;Mẫu tế bào động vật có thể lấy an toàn theo hướng dẫn từ đâu?|Niêm mạc má;Quan sát tiêu bản nên bắt đầu với vật kính nào?|Độ phóng đại nhỏ;Vẽ kết quả quan sát cần dựa trên gì?|Hình ảnh thật nhìn thấy qua kính');
sc(6,'Cơ thể sinh vật','Cơ thể sinh vật có khả năng nào đặc trưng?|Thực hiện các hoạt động sống;Trùng giày thuộc loại cơ thể nào?|Đơn bào;Cây phượng thuộc loại cơ thể nào?|Đa bào;Một tế bào của sinh vật đơn bào đảm nhận vai trò gì?|Mọi hoạt động sống của cơ thể;Hòn đá khác sinh vật ở điểm nào?|Không có cấu tạo tế bào và hoạt động sống');
sc(6,'Tổ chức cơ thể đa bào','Các tế bào cùng chức năng tập hợp thành gì?|Mô;Nhiều mô phối hợp tạo thành gì?|Cơ quan;Nhiều cơ quan phối hợp cùng chức năng tạo thành gì?|Hệ cơ quan;Tim là cấp tổ chức nào?|Cơ quan;Thứ tự từ nhỏ đến lớn của cơ thể đa bào là gì?|Tế bào → mô → cơ quan → hệ cơ quan → cơ thể');
sc(6,'Thực hành: Quan sát và mô tả cơ thể đơn bào, cơ thể đa bào','Quan sát trùng roi cần dụng cụ nào?|Kính hiển vi;Cây đậu có những cơ quan sinh dưỡng chính nào?|Rễ thân lá;Cá có thể quan sát cơ quan di chuyển nào bên ngoài?|Vây;Trùng giày có số tế bào trong một cơ thể là bao nhiêu?|Một tế bào;Khi mô tả sinh vật cần ghi những gì?|Đặc điểm hình dạng và các bộ phận quan sát được');
sc(6,'Hệ thống phân loại sinh vật','Đơn vị phân loại cơ sở là gì?|Loài;Thứ tự phân loại từ lớn đến nhỏ bắt đầu bằng bậc nào?|Giới;Tên khoa học hai phần gồm những gì?|Tên chi và tên loài;Nhóm nào gồm các sinh vật có khả năng tự dưỡng quang hợp chủ yếu?|Giới Thực vật;Phân loại giúp ích gì?|Sắp xếp và nhận biết sự đa dạng sinh vật');
sc(6,'Khóa lưỡng phân','Mỗi bước của khóa lưỡng phân có bao nhiêu lựa chọn đối lập?|Hai;Đặc điểm dùng phân nhánh nên có tính chất gì?|Rõ ràng và dễ quan sát;Khóa lưỡng phân dùng để làm gì?|Nhận biết và phân loại đối tượng;Có cánh và không có cánh là ví dụ về gì?|Cặp đặc điểm đối lập;Sau khi chọn một nhánh cần làm gì?|Theo chỉ dẫn đến bước kế tiếp hoặc tên sinh vật');
sc(6,'Vi khuẩn','Vi khuẩn thuộc kiểu tế bào nào?|Nhân sơ;Vi khuẩn sinh sản phổ biến bằng cách nào?|Phân đôi;Vi khuẩn lactic có ích trong việc gì?|Làm sữa chua;Một biện pháp hạn chế vi khuẩn gây bệnh qua tay là gì?|Rửa tay bằng xà phòng;Hình dạng vi khuẩn có thể là gì?|Hình cầu hình que hoặc hình xoắn');
sc(6,'Thực hành: Làm sữa chua và quan sát vi khuẩn','Vi sinh vật chính lên men sữa chua là gì?|Vi khuẩn lactic;Đường trong sữa được lên men tạo chất nào khiến sữa chua?|Acid lactic;Vì sao không trộn men với sữa đang sôi?|Nhiệt cao làm chết vi khuẩn men;Ủ sữa chua cần điều kiện nhiệt thế nào?|Ấm phù hợp cho vi khuẩn phát triển;Dụng cụ làm sữa chua cần được xử lí thế nào?|Làm sạch để hạn chế nhiễm tạp');
sc(6,'Virus','Virus đã có cấu tạo tế bào hoàn chỉnh chưa?|Chưa có cấu tạo tế bào;Virus chỉ nhân lên ở đâu?|Trong tế bào sống phù hợp;Lõi virus chứa thành phần nào?|Vật chất di truyền;Lớp ngoài bảo vệ lõi virus thường là gì?|Vỏ protein;Vaccine có vai trò gì trong phòng bệnh do virus?|Giúp cơ thể hình thành miễn dịch đặc hiệu');
sc(6,'Nguyên sinh vật','Trùng roi xanh có thể quang hợp nhờ cấu trúc nào?|Lục lạp;Trùng giày di chuyển bằng gì?|Lông bơi;Trùng biến hình di chuyển bằng gì?|Chân giả;Tảo đơn bào thuộc nhóm nào?|Nguyên sinh vật;Trùng sốt rét truyền sang người chủ yếu qua vật trung gian nào?|Muỗi Anopheles');
sc(6,'Thực hành: Quan sát nguyên sinh vật','Nguồn mẫu có thể chứa nguyên sinh vật là gì?|Nước ao sạch phù hợp theo hướng dẫn;Tiêu bản giọt nước được đậy bằng gì?|Lá kính;Quan sát chuyển động của nguyên sinh vật cần chú ý điều gì?|Hướng và cách di chuyển;Vì sao dùng lượng mẫu nhỏ?|Tạo lớp mỏng để ánh sáng đi qua;Sau quan sát nước mẫu cần xử lí ra sao?|Theo hướng dẫn vệ sinh của giáo viên');
sc(6,'Nấm','Nấm có lục lạp không?|Không có lục lạp;Nấm hấp thụ chất dinh dưỡng theo kiểu nào?|Dị dưỡng;Nấm men thường có cơ thể thế nào?|Đơn bào;Nấm mốc sinh sản phổ biến nhờ gì?|Bào tử;Khi gặp nấm lạ ngoài tự nhiên cần làm gì?|Không tự ý hái ăn');
sc(6,'Thực hành: Quan sát các loại nấm','Bộ phận dễ thấy của nấm rơm gồm gì?|Mũ nấm và cuống nấm;Nấm mốc bánh mì thường tạo cấu trúc dạng gì?|Sợi nấm;Quan sát nấm men thường dùng dụng cụ nào?|Kính hiển vi;Mẫu nấm mốc cần tránh hành động gì?|Đưa sát mũi hít hoặc phát tán bào tử;Ghi chép quan sát nấm nên thể hiện điều gì?|Hình dạng màu sắc và cấu trúc nhìn thấy');
sc(6,'Thực vật','Nhóm thực vật chưa có mạch dẫn điển hình là gì?|Rêu;Nhóm thực vật có hạt nằm lộ trên lá noãn là gì?|Hạt trần;Nhóm thực vật có hoa quả và hạt nằm trong quả là gì?|Hạt kín;Dương xỉ sinh sản bằng gì?|Bào tử;Thực vật giúp bảo vệ đất bằng cách nào?|Rễ giữ đất hạn chế xói mòn');
sc(6,'Thực hành: Quan sát và phân biệt một số nhóm thực vật','Lá non dương xỉ thường có dạng gì?|Cuộn tròn ở đầu;Cây thông thuộc nhóm nào?|Hạt trần;Cây lúa thuộc nhóm nào?|Hạt kín;Rêu thường sống nơi nào?|Ẩm ướt;Đặc điểm giúp nhận ra cây hạt kín là gì?|Có hoa và quả chứa hạt');
sc(6,'Động vật','Nhóm nào có cột sống?|Cá lưỡng cư bò sát chim và thú;Giun đất thuộc động vật có xương sống không?|Không có xương sống;Chim có lớp phủ cơ thể đặc trưng nào?|Lông vũ;Thú nuôi con bằng gì?|Sữa mẹ;Côn trùng thường có bao nhiêu đôi chân?|Ba đôi');
sc(6,'Thực hành: Quan sát và nhận biết một số nhóm động vật ngoài thiên nhiên','Quan sát động vật ngoài tự nhiên cần tránh gì?|Bắt giữ hoặc làm hại động vật;Cá thích nghi hô hấp trong nước bằng cơ quan nào?|Mang;Bướm thuộc nhóm động vật nào?|Côn trùng;Ếch trưởng thành có môi trường sống điển hình nào?|Cả nước và cạn;Mô tả động vật cần ghi nhận gì?|Đặc điểm cơ thể và môi trường sống');
sc(6,'Đa dạng sinh học','Đa dạng sinh học thể hiện qua những mức nào?|Số loài số cá thể và môi trường sống;Hoạt động nào làm suy giảm đa dạng sinh học?|Phá rừng và săn bắt trái phép;Khu bảo tồn giúp ích gì?|Bảo vệ loài và sinh cảnh;Đa dạng sinh học cung cấp cho con người nguồn gì?|Thực phẩm dược liệu và nguyên liệu;Hành động phù hợp khi thấy buôn bán động vật quý hiếm là gì?|Báo cơ quan chức năng phù hợp');
sc(6,'Tìm hiểu sinh vật ngoài thiên nhiên','Công cụ ghi hình sinh vật mà ít gây tác động là gì?|Máy ảnh;Quan sát ở một địa điểm nên ghi thông tin nền nào?|Thời gian địa điểm và điều kiện môi trường;Mẫu nào nên tránh thu thập?|Loài quý hiếm hoặc không được phép;Bảng điều tra sinh vật có thể gồm cột nào?|Tên loài số lượng và nơi gặp;Kết luận khảo sát phải dựa trên gì?|Dữ liệu thực tế đã ghi nhận');
sc(6,'Lực là gì?','Lực là tác dụng dạng nào giữa các vật?|Đẩy hoặc kéo;Lực có thể làm chuyển động thay đổi ra sao?|Thay đổi tốc độ hoặc hướng;Lực còn có thể gây tác dụng nào lên hình dạng?|Làm vật biến dạng;Đơn vị lực là gì?|Newton;Dụng cụ đo lực là gì?|Lực kế');
sc(6,'Biểu diễn lực','Lực được biểu diễn bằng hình gì?|Mũi tên;Gốc mũi tên biểu diễn điều gì?|Điểm đặt lực;Hướng mũi tên biểu diễn điều gì?|Phương và chiều lực;Độ dài mũi tên theo tỉ xích biểu diễn gì?|Độ lớn lực;Tỉ xích 1 cm ứng 2 N, lực 6 N cần mũi tên dài bao nhiêu?|3 cm');
sc(6,'Biến dạng của lò xo','Sau khi bỏ lực, lò xo trở về hình dạng cũ là biến dạng gì?|Đàn hồi;Độ dãn của lò xo tính bằng gì?|Chiều dài khi dãn trừ chiều dài tự nhiên;Lò xo dài tự nhiên 10 cm, khi treo vật dài 13 cm. Độ dãn bao nhiêu?|3 cm;Trong giới hạn đàn hồi, treo vật nặng hơn làm độ dãn thế nào?|Tăng;Bộ phận đàn hồi thường có trong lực kế là gì?|Lò xo');
sc(6,'Trọng lượng, lực hấp dẫn','Lực hút của Trái Đất lên vật gọi là gì?|Trọng lực;Trọng lực có phương nào gần mặt đất?|Thẳng đứng;Trọng lực có chiều nào?|Hướng về tâm Trái Đất;Vật khối lượng 2 kg có trọng lượng gần đúng bao nhiêu?|20 N;Lực hấp dẫn xuất hiện giữa những vật nào?|Mọi vật có khối lượng');
sc(6,'Lực ma sát','Ma sát trượt xuất hiện khi nào?|Một vật trượt trên bề mặt vật khác;Ma sát nghỉ có tác dụng gì?|Giữ vật chưa trượt khi có tác dụng kéo phù hợp;Tăng độ nhám mặt tiếp xúc thường làm ma sát thế nào?|Tăng;Tra dầu vào ổ trục nhằm làm gì?|Giảm ma sát;Ma sát có ích khi đi bộ vì sao?|Giúp chân bám mặt đường');
sc(6,'Lực cản của nước','Lực cản của nước tác dụng lên vật khi nào?|Vật chuyển động trong nước;Chiều lực cản so với chuyển động là gì?|Ngược chiều chuyển động;Thân cá thuôn giúp ích gì?|Giảm lực cản nước;Cùng hình dạng, vật chuyển động nhanh hơn thường gặp lực cản thế nào?|Lớn hơn;Mái chèo đẩy nước về sau giúp thuyền thế nào?|Tiến về phía trước');
sc(6,'Năng lượng và sự truyền năng lượng','Năng lượng gắn với khả năng nào?|Gây ra tác dụng lực hoặc biến đổi;Đơn vị năng lượng là gì?|Joule;Đun nước là truyền năng lượng theo cách nào?|Truyền nhiệt;Đá quả bóng là truyền năng lượng qua cách nào?|Tác dụng lực;Vật nhận năng lượng có thể thay đổi gì?|Chuyển động nhiệt độ hoặc trạng thái');
sc(6,'Một số dạng năng lượng','Vật đang chuyển động có dạng năng lượng nào?|Động năng;Vật ở trên cao có dạng năng lượng nào?|Thế năng hấp dẫn;Lò xo bị nén dự trữ dạng năng lượng nào?|Thế năng đàn hồi;Pin lưu trữ chủ yếu dạng năng lượng nào?|Hóa năng;Ánh sáng mang dạng năng lượng nào?|Quang năng');
sc(6,'Sự chuyển hóa năng lượng','Bóng đèn chuyển điện năng chủ yếu thành gì?|Quang năng và nhiệt năng;Quạt điện chuyển điện năng thành dạng có ích nào?|Động năng cánh quạt;Tấm pin mặt trời chuyển quang năng thành gì?|Điện năng;Nến cháy chuyển hóa năng thành gì?|Nhiệt năng và quang năng;Năng lượng có tự sinh ra hoặc tự mất đi không?|Không, chỉ truyền hoặc chuyển hóa');
sc(6,'Năng lượng hao phí','Năng lượng hao phí là phần năng lượng thế nào?|Không phục vụ mục đích sử dụng mong muốn;Động cơ nóng lên khi chạy thể hiện phần hao phí nào?|Nhiệt truyền ra môi trường;Đèn LED ít hao phí hơn đèn sợi đốt ở điểm nào?|Ít năng lượng chuyển thành nhiệt cho cùng độ sáng;Giảm ma sát không cần thiết giúp ích gì?|Giảm hao phí năng lượng;Năng lượng hao phí có mất khỏi tự nhiên không?|Không, thường phân tán ra môi trường');
sc(6,'Năng lượng tái tạo','Nguồn năng lượng nào tái tạo?|Ánh sáng Mặt Trời;Nguồn năng lượng nào không tái tạo?|Than đá;Tua-bin gió sử dụng nguồn nào?|Năng lượng gió;Thủy điện khai thác nguồn năng lượng chính nào?|Dòng nước;Ưu điểm môi trường của năng lượng tái tạo là gì?|Giảm phụ thuộc nhiên liệu hóa thạch');
sc(6,'Tiết kiệm năng lượng','Ra khỏi phòng không dùng điện cần làm gì?|Tắt thiết bị không cần thiết;Chọn thiết bị có nhãn năng lượng hiệu suất cao giúp gì?|Giảm điện tiêu thụ cho cùng công việc;Sử dụng ánh sáng tự nhiên ban ngày giúp thế nào?|Giảm thời gian bật đèn;Đi xe đạp quãng ngắn thay xe máy giúp gì?|Giảm dùng nhiên liệu;Để điều hòa hoạt động hiệu quả cần làm gì?|Đóng cửa và đặt nhiệt độ phù hợp');
sc(6,'Chuyển động nhìn thấy của Mặt Trời, Thiên thể','Mặt Trời thường mọc ở hướng nào?|Đông;Mặt Trời thường lặn ở hướng nào?|Tây;Chuyển động hằng ngày nhìn thấy của Mặt Trời chủ yếu do đâu?|Trái Đất tự quay;Thiên thể nào tự phát sáng mạnh ở gần Trái Đất nhất?|Mặt Trời;Quan sát trực tiếp Mặt Trời bằng mắt hoặc kính thường có an toàn không?|Không an toàn');
sc(6,'Mặt Trăng','Mặt Trăng là vệ tinh tự nhiên của thiên thể nào?|Trái Đất;Mặt Trăng sáng chủ yếu do đâu?|Phản xạ ánh sáng Mặt Trời;Hình dạng sáng nhìn thấy của Mặt Trăng thay đổi do gì?|Vị trí tương đối Mặt Trời Trái Đất và Mặt Trăng;Trăng tròn nhìn thấy khi phần nào hướng về ta được chiếu sáng?|Gần toàn bộ nửa cầu hướng về ta;Mặt Trăng có tự phát ánh sáng nhìn thấy như Mặt Trời không?|Không');
sc(6,'Hệ Mặt Trời','Thiên thể trung tâm Hệ Mặt Trời là gì?|Mặt Trời;Hệ Mặt Trời có bao nhiêu hành tinh?|Tám;Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?|Thứ ba;Hành tinh lớn nhất Hệ Mặt Trời là gì?|Sao Mộc;Các hành tinh chuyển động quanh Mặt Trời theo dạng quỹ đạo nào?|Gần elip');
sc(6,'Ngân Hà','Ngân Hà thuộc loại hệ thiên thể nào?|Thiên hà;Hệ Mặt Trời nằm trong đâu?|Ngân Hà;Ngân Hà chứa chủ yếu những gì?|Rất nhiều sao khí và bụi;Dải sáng Ngân Hà nhìn trên trời là gì?|Ánh sáng tổng hợp từ rất nhiều sao ở xa;So với Hệ Mặt Trời, Ngân Hà có kích thước thế nào?|Lớn hơn rất nhiều');
sc(7,'Phương pháp và kĩ năng học tập môn Khoa học tự nhiên','Quan sát khoa học cần dựa trên gì?|Giác quan và dụng cụ phù hợp;Dự đoán khoa học cần được làm gì?|Kiểm tra bằng dữ liệu hoặc thí nghiệm;Biến được chủ động thay đổi trong thí nghiệm gọi là gì?|Biến độc lập;Đồ thị giúp ích gì?|Biểu diễn mối liên hệ giữa các đại lượng;Báo cáo thực hành cần trình bày gì?|Mục đích cách làm kết quả và kết luận');
sc(7,'Nguyên tử','Nguyên tử gồm hạt nhân và phần nào?|Vỏ electron;Hạt nào mang điện tích dương?|Proton;Hạt nào không mang điện?|Neutron;Hạt nào mang điện tích âm?|Electron;Nguyên tử trung hòa có số proton thế nào với số electron?|Bằng nhau');
sc(7,'Nguyên tố hóa học','Các nguyên tử cùng nguyên tố có cùng số hạt nào?|Proton;Kí hiệu hóa học của oxygen là gì?|O;Kí hiệu hóa học của hydrogen là gì?|H;Kí hiệu hóa học của sodium là gì?|Na;Khối lượng nguyên tử được biểu diễn thường dùng đơn vị nào?|amu');
sc(7,'Sơ lược về bảng tuần hoàn các nguyên tố hóa học','Các nguyên tố được xếp theo chiều tăng đại lượng nào?|Điện tích hạt nhân;Hàng ngang của bảng tuần hoàn gọi là gì?|Chu kì;Cột dọc gồm các nguyên tố tính chất gần nhau gọi là gì?|Nhóm;Số thứ tự ô nguyên tố bằng đại lượng nào?|Số proton;Nhóm khí hiếm nằm ở vị trí nào trong bảng dạng dài?|Cột cuối cùng bên phải');
sc(7,'Phân tử - Đơn chất - Hợp chất','Đơn chất được tạo từ bao nhiêu nguyên tố?|Một nguyên tố;Hợp chất được tạo từ bao nhiêu nguyên tố?|Hai nguyên tố trở lên;O₂ thuộc loại chất nào?|Đơn chất;H₂O thuộc loại chất nào?|Hợp chất;Khối lượng phân tử CO₂ với C = 12 và O = 16 bằng bao nhiêu?|44 amu');
sc(7,'Giới thiệu về liên kết hóa học','Liên kết ion hình thành chủ yếu do tương tác nào?|Hút tĩnh điện giữa các ion trái dấu;Liên kết cộng hóa trị hình thành bằng cách nào?|Dùng chung electron;Nguyên tử nhường electron trở thành gì?|Ion dương;Nguyên tử nhận electron trở thành gì?|Ion âm;Trong phân tử H₂, hai nguyên tử dùng chung mấy cặp electron?|Một cặp');
sc(7,'Hóa trị và công thức hóa học','Công thức nước là gì?|H₂O;Trong H₂O, oxygen có hóa trị bao nhiêu?|II;Với A hóa trị III và O hóa trị II, công thức oxide là gì?|A₂O₃;Quy tắc hóa trị của AₓBᵧ được viết thế nào?|x nhân hóa trị A bằng y nhân hóa trị B;Phần trăm khối lượng oxygen trong H₂O xấp xỉ bao nhiêu?|88,9%');
sc(7,'Tốc độ chuyển động','Công thức tính tốc độ là gì?|v = s/t;Đơn vị tốc độ SI là gì?|m/s;Đi 120 m trong 20 s có tốc độ bao nhiêu?|6 m/s;36 km/h tương đương bao nhiêu m/s?|10 m/s;Cùng quãng đường, thời gian ngắn hơn cho tốc độ thế nào?|Lớn hơn');
sc(7,'Đo tốc độ','Đo tốc độ bằng quãng đường và thời gian cần dụng cụ gì?|Thước đo và đồng hồ;Cổng quang điện kết hợp đồng hồ giúp đo gì?|Thời gian vật đi qua chính xác;Tốc kế trên xe hiển thị gì?|Tốc độ tức thời gần đúng;Vật đi 2 m trong 0,5 s có tốc độ bao nhiêu?|4 m/s;Để giảm sai số đo tốc độ nên làm gì?|Đo lặp lại và xử lí kết quả');
sc(7,'Đồ thị quãng đường - thời gian','Trục đứng đồ thị s–t thường biểu diễn gì?|Quãng đường;Trục ngang đồ thị s–t biểu diễn gì?|Thời gian;Đoạn đồ thị nằm ngang nghĩa là gì?|Vật đứng yên;Đường thẳng qua gốc tọa độ có độ dốc không đổi mô tả gì?|Chuyển động có tốc độ không đổi;Đồ thị đi qua t = 4 s và s = 20 m cho tốc độ bao nhiêu nếu đều từ gốc?|5 m/s');
sc(7,'Thảo luận về ảnh hưởng của tốc độ trong an toàn giao thông','Tốc độ lớn làm quãng đường dừng xe thường thế nào?|Dài hơn;Khoảng cách an toàn giúp người lái có thêm gì?|Thời gian phản ứng và phanh;Mặt đường ướt cần điều chỉnh tốc độ thế nào?|Giảm tốc độ;Biển báo giới hạn tốc độ quy định gì?|Tốc độ tối đa cho phép trong điều kiện áp dụng;Dùng điện thoại khi lái xe ảnh hưởng gì?|Làm giảm tập trung và tăng thời gian phản ứng');
sc(7,'Sóng âm','Nguồn âm là vật có đặc điểm gì?|Dao động;Âm truyền trong không khí nhờ dạng nào?|Sóng âm;Âm có truyền được trong chân không không?|Không;Môi trường nào truyền được âm?|Rắn lỏng và khí;Màng loa phát âm do chuyển động nào?|Dao động qua lại');
sc(7,'Độ to và độ cao của âm','Độ cao âm phụ thuộc đại lượng nào?|Tần số dao động;Độ to âm liên quan chủ yếu đại lượng nào?|Biên độ dao động;Đơn vị tần số là gì?|Hertz;Tần số càng lớn thì âm thế nào?|Càng cao;Biên độ càng lớn thì âm thường thế nào?|Càng to');
sc(7,'Phản xạ âm, chống ô nhiễm tiếng ồn','Âm dội lại khi gặp vật chắn gọi là gì?|Âm phản xạ;Vật nào hấp thụ âm tốt?|Rèm vải dày;Bề mặt nào phản xạ âm tốt?|Tường cứng nhẵn;Đặt màn chắn tiếng ồn nhằm làm gì?|Ngăn bớt âm truyền tới người nghe;Tiếng ồn kéo dài quá lớn có thể gây hại gì?|Ảnh hưởng thính lực và sức khỏe');
sc(7,'Năng lượng ánh sáng. Tia sáng, vùng tối','Ánh sáng mang dạng năng lượng nào?|Quang năng;Đường truyền ánh sáng trong môi trường trong suốt đồng tính là gì?|Đường thẳng;Tia sáng được biểu diễn bằng gì?|Đường có mũi tên chỉ hướng truyền;Vùng hoàn toàn không nhận ánh sáng từ nguồn là gì?|Vùng tối;Tấm pin quang điện chứng tỏ ánh sáng có khả năng gì?|Chuyển thành điện năng');
sc(7,'Sự phản xạ ánh sáng','Tia tới gương gặp gương tại điểm nào?|Điểm tới;Đường vuông góc mặt gương tại điểm tới gọi là gì?|Pháp tuyến;Góc phản xạ bằng đại lượng nào?|Góc tới;Tia tới hợp pháp tuyến 35° thì góc phản xạ bao nhiêu?|35°;Phản xạ trên mặt gồ ghề được gọi là gì?|Phản xạ khuếch tán');
sc(7,'Ảnh của vật qua gương phẳng','Ảnh qua gương phẳng thuộc loại nào?|Ảnh ảo;Kích thước ảnh so với vật thế nào?|Bằng vật;Khoảng cách ảnh tới gương so với vật tới gương thế nào?|Bằng nhau;Vật cách gương 20 cm thì khoảng cách vật–ảnh bao nhiêu?|40 cm;Ảnh có hứng được trên màn đặt sau gương không?|Không hứng được');
sc(7,'Nam châm','Nam châm có bao nhiêu cực?|Hai cực;Hai cực cùng tên đặt gần nhau tương tác thế nào?|Đẩy nhau;Hai cực khác tên tương tác thế nào?|Hút nhau;Vật liệu nào bị nam châm hút mạnh?|Sắt;Tác dụng từ mạnh nhất ở vùng nào của nam châm thẳng?|Gần hai cực');
sc(7,'Từ trường','Không gian quanh nam châm có gì?|Từ trường;Dụng cụ phát hiện từ trường là gì?|Kim nam châm;Đường sức ngoài nam châm có chiều từ đâu tới đâu?|Cực Bắc đến cực Nam;Trái Đất có đặc điểm từ nào?|Có từ trường;Quanh dây dẫn có dòng điện tồn tại gì?|Từ trường');
sc(7,'Chế tạo nam châm điện đơn giản','Nam châm điện đơn giản gồm gì?|Cuộn dây có dòng điện quấn quanh lõi sắt;Tăng số vòng dây thường làm lực hút thế nào nếu giữ dòng điện?|Tăng;Ngắt dòng điện thì từ tính lõi sắt non thường thế nào?|Giảm mạnh;Đổi chiều dòng điện làm hai cực nam châm điện thế nào?|Đổi chỗ;Ưu điểm điều khiển của nam châm điện là gì?|Có thể bật tắt và thay đổi lực hút');
sc(7,'Khái quát về trao đổi chất và chuyển hóa năng lượng','Trao đổi chất với môi trường gồm hoạt động gì?|Lấy chất cần thiết và thải chất không cần;Chuyển hóa năng lượng là gì?|Biến đổi năng lượng giữa các dạng;Thực vật lấy khí nào để quang hợp?|Carbon dioxide;Động vật thường lấy năng lượng từ đâu?|Thức ăn;Trao đổi chất và chuyển hóa năng lượng có quan hệ thế nào?|Gắn bó chặt chẽ');
sc(7,'Quang hợp ở thực vật','Nguyên liệu chính của quang hợp là gì?|Nước và carbon dioxide;Nguồn năng lượng cho quang hợp là gì?|Ánh sáng;Sắc tố chủ yếu hấp thụ ánh sáng là gì?|Diệp lục;Sản phẩm khí của quang hợp là gì?|Oxygen;Chất hữu cơ tạo thành ban đầu của quang hợp gồm gì?|Đường glucose');
sc(7,'Một số yếu tố ảnh hưởng đến quang hợp','Yếu tố ánh sáng ảnh hưởng gì tới quang hợp?|Cường độ quang hợp trong giới hạn phù hợp;Thiếu nước ảnh hưởng thế nào?|Giảm quang hợp;CO₂ là yếu tố gì đối với quang hợp?|Nguyên liệu;Nhiệt độ quá cao có thể làm gì?|Giảm hoặc ngừng quang hợp;Trồng cây với mật độ phù hợp giúp gì?|Cây nhận đủ ánh sáng');
sc(7,'Thực hành: Chứng minh quang hợp ở thực vật','Thuốc thử nhận biết tinh bột trong lá là gì?|Dung dịch iodine;Lá có tinh bột gặp iodine đổi màu thế nào?|Xanh tím;Che tối một phần lá nhằm kiểm tra vai trò gì?|Ánh sáng;Đun cách thủy lá trong cồn nhằm loại chất nào?|Diệp lục;Bọt khí từ cây thủy sinh ngoài sáng chủ yếu là khí nào?|Oxygen');
sc(7,'Hô hấp tế bào','Hô hấp tế bào phân giải chủ yếu chất gì?|Chất hữu cơ như glucose;Hô hấp hiếu khí cần khí nào?|Oxygen;Hô hấp tế bào giải phóng gì?|Năng lượng cho hoạt động sống;Sản phẩm của hô hấp hiếu khí gồm gì?|Carbon dioxide và nước;Hô hấp diễn ra ở những tế bào nào?|Các tế bào sống');
sc(7,'Một số yếu tố ảnh hưởng đến hô hấp tế bào','Nhiệt độ quá thấp thường khiến hô hấp thế nào?|Chậm lại;Hạt khô có cường độ hô hấp thế nào so với hạt nảy mầm?|Thấp hơn;Bảo quản rau lạnh nhằm mục đích gì?|Giảm hô hấp và chậm hư hỏng;Nồng độ oxygen quá thấp có thể gây gì?|Cản trở hô hấp hiếu khí;Phơi khô hạt trước khi bảo quản làm giảm yếu tố nào?|Hàm lượng nước');
sc(7,'Thực hành: Hô hấp ở thực vật','Hạt nảy mầm trong bình kín làm CO₂ thay đổi thế nào?|Tăng lên;Sục lượng CO₂ vừa đủ vào nước vôi trong ban đầu gây hiện tượng gì?|Vẩn đục do tạo CaCO₃;Nhiệt kế trong khối hạt nảy mầm cho thấy gì?|Nhiệt độ có thể tăng;Mẫu hạt luộc chín có vai trò gì trong thí nghiệm?|Đối chứng không còn hô hấp bình thường;Dùng hạt nảy mầm để khảo sát vì sao?|Cường độ hô hấp mạnh');
sc(7,'Trao đổi khí ở sinh vật','Cơ quan trao đổi khí chủ yếu ở lá là gì?|Khí khổng;Cá trao đổi khí chủ yếu qua gì?|Mang;Người trao đổi khí chủ yếu tại đâu?|Phế nang phổi;Khí khuếch tán theo chiều nào?|Từ nơi nồng độ cao tới nơi thấp;Thực vật hô hấp lấy khí nào?|Oxygen');
sc(7,'Vai trò của nước và chất dinh dưỡng đối với sinh vật','Nước có vai trò dung môi như thế nào?|Hòa tan và vận chuyển nhiều chất;Cơ thể thiếu nước nặng dẫn đến gì?|Rối loạn hoạt động sống;Chất dinh dưỡng cung cấp gì?|Nguyên liệu và năng lượng;Khoáng chất thực vật hấp thụ chủ yếu dưới dạng nào?|Ion hòa tan;Khẩu phần đa dạng giúp ích gì?|Cung cấp cân đối các nhóm dinh dưỡng');
sc(7,'Trao đổi nước và chất dinh dưỡng ở thực vật','Bộ phận hấp thụ nước và khoáng chủ yếu là gì?|Lông hút của rễ;Mạch gỗ vận chuyển chủ yếu những gì?|Nước và ion khoáng từ rễ;Mạch rây vận chuyển chủ yếu chất gì?|Chất hữu cơ từ cơ quan nguồn;Thoát hơi nước diễn ra chủ yếu qua đâu?|Khí khổng ở lá;Thoát hơi nước tạo lực có ích nào?|Kéo nước từ rễ lên lá');
sc(7,'Trao đổi nước và chất dinh dưỡng ở động vật','Thức ăn được biến đổi thành chất dễ hấp thụ qua quá trình nào?|Tiêu hóa;Chất dinh dưỡng hấp thụ chủ yếu tại đâu ở người?|Ruột non;Máu có vai trò vận chuyển gì?|Nước chất dinh dưỡng và nhiều chất khác;Nước được thải qua đường nào?|Nước tiểu mồ hôi và hơi thở;Uống nước cần điều chỉnh theo gì?|Nhu cầu cơ thể và mức hoạt động');
sc(7,'Thực hành: Chứng minh thân vận chuyển nước và lá thoát hơi nước','Cắm cành hoa trắng vào nước màu giúp thấy gì?|Nước được vận chuyển trong thân;Bó mạch nhuộm màu chủ yếu là mô nào?|Mạch gỗ;Bọc túi trong suốt quanh lá thấy giọt nước chứng minh gì?|Lá thoát hơi nước;Cành bỏ lá thường làm nước mất thế nào so với cành có lá?|Ít hơn;Trong thí nghiệm cần giữ yếu tố nào giống nhau giữa các mẫu?|Điều kiện ngoài yếu tố đang khảo sát');
sc(7,'Cảm ứng ở sinh vật và tập tính ở động vật','Cảm ứng là khả năng gì?|Tiếp nhận và phản ứng với kích thích;Cây mọc hướng về cửa sổ là phản ứng với gì?|Ánh sáng;Lá trinh nữ cụp khi chạm là kiểu phản ứng nào?|Ứng động do tiếp xúc;Tập tính ở động vật là gì?|Chuỗi phản ứng trả lời kích thích;Nhện giăng tơ là ví dụ loại tập tính nào?|Bẩm sinh');
sc(7,'Vận dụng hiện tượng cảm ứng ở sinh vật vào thực tiễn','Làm giàn cho bầu bí dựa trên phản ứng nào?|Hướng tiếp xúc;Bẫy đèn bắt một số côn trùng dựa trên gì?|Phản ứng với ánh sáng;Huấn luyện chó theo hiệu lệnh là ứng dụng gì?|Tập tính học được;Tưới nước đều quanh gốc giúp rễ thế nào?|Phát triển tới vùng có nước;Không phá tổ chim trong mùa sinh sản giúp gì?|Bảo vệ tập tính sinh sản tự nhiên');
sc(7,'Thực hành: Cảm ứng ở sinh vật','Đặt chậu cây nhận sáng một phía nhằm khảo sát gì?|Tính hướng sáng;Quan sát rễ mọc xuống giúp nhận biết gì?|Hướng trọng lực;Kích thích nhẹ lá trinh nữ bằng gì?|Chạm nhẹ;Thời gian quan sát cây hướng sáng cần thế nào?|Đủ dài để thấy sinh trưởng;Ghi chép trước và sau kích thích nhằm làm gì?|So sánh phản ứng của sinh vật');
sc(7,'Khái quát về sinh trưởng và phát triển ở sinh vật','Sinh trưởng là sự tăng về gì?|Kích thước và khối lượng;Phát triển bao gồm điều gì?|Biến đổi cấu trúc chức năng và trưởng thành;Mô giúp thực vật tăng chiều dài ở đỉnh là gì?|Mô phân sinh đỉnh;Bướm trải qua các giai đoạn nào?|Trứng sâu nhộng bướm;Biến thái hoàn toàn có giai đoạn đặc trưng nào?|Nhộng');
sc(7,'Ứng dụng sinh trưởng và phát triển ở sinh vật vào thực tiễn','Cho vật nuôi ăn đủ chất nhằm hỗ trợ gì?|Sinh trưởng và phát triển phù hợp;Nhiệt độ chuồng nuôi cần thế nào?|Phù hợp với loài và giai đoạn;Tỉa cành giúp cây ăn quả thế nào?|Phân bố nguồn lực và ánh sáng hợp lí;Đèn chiếu sáng có thể điều chỉnh cây trồng qua yếu tố nào?|Quang chu kì;Dùng chất điều hòa sinh trưởng cần nguyên tắc gì?|Đúng hướng dẫn và quy định');
sc(7,'Thực hành: Quan sát, mô tả sự sinh trưởng và phát triển ở một số sinh vật','Theo dõi cây đậu có thể đo chỉ tiêu nào?|Chiều cao cây theo thời gian;Hạt nảy mầm cần điều kiện chính nào?|Nước oxygen và nhiệt độ phù hợp;Giai đoạn ếch sống chủ yếu trong nước ban đầu là gì?|Nòng nọc;Đồ thị chiều cao–thời gian thể hiện gì?|Quá trình sinh trưởng;Mẫu cây theo dõi cần đánh dấu vì sao?|So sánh cùng một cá thể qua các lần đo');
sc(7,'Sinh sản vô tính ở sinh vật','Sinh sản vô tính cần sự hợp nhất giao tử không?|Không;Khoai lang mọc từ đoạn thân là dạng sinh sản nào?|Sinh sản sinh dưỡng;Thủy tức tạo cá thể con bằng cách nào?|Nảy chồi;Giâm cành là ứng dụng kiểu sinh sản nào?|Vô tính;Con sinh sản vô tính thường có di truyền thế nào so với mẹ?|Rất giống cơ thể mẹ nếu không có đột biến');
sc(7,'Sinh sản hữu tính ở sinh vật','Sự hợp nhất giao tử đực và cái gọi là gì?|Thụ tinh;Sản phẩm trực tiếp của thụ tinh là gì?|Hợp tử;Bộ phận hoa tạo hạt phấn là gì?|Nhị;Noãn sau thụ tinh thường phát triển thành gì?|Hạt;Sinh sản hữu tính tạo ưu thế biến dị nào?|Tổ hợp di truyền đa dạng ở con');
sc(7,'Một số yếu tố ảnh hưởng và điều hòa, điều khiển sinh sản ở sinh vật','Yếu tố môi trường nào có thể ảnh hưởng sinh sản?|Ánh sáng nhiệt độ và dinh dưỡng;Thụ phấn nhân tạo hỗ trợ quá trình nào?|Đưa hạt phấn tới đầu nhụy;Thụ tinh nhân tạo ở vật nuôi phục vụ mục đích gì?|Nâng hiệu quả chọn giống và sinh sản;Điều hòa hormone trong sinh sản thuộc loại yếu tố nào?|Bên trong cơ thể;Điều khiển sinh sản cần lưu ý gì?|Đặc điểm loài an toàn và quy định');
sc(7,'Cơ thể sinh vật là một thể thống nhất','Các cơ quan trong cơ thể có hoạt động độc lập hoàn toàn không?|Không, chúng phối hợp;Quang hợp cung cấp cho hô hấp chất nào?|Chất hữu cơ và oxygen;Hô hấp cung cấp cho hoạt động sống gì?|Năng lượng sử dụng được;Rễ hút nước hỗ trợ hoạt động nào ở lá?|Quang hợp và thoát hơi nước;Một cơ quan bị tổn thương có thể ảnh hưởng gì?|Nhiều cơ quan và toàn cơ thể');
sc(8,'Sử dụng một số hóa chất, thiết bị cơ bản trong phòng thí nghiệm','Trước khi dùng hóa chất phải đọc thông tin nào?|Nhãn và cảnh báo trên chai;Lấy hóa chất rắn thường dùng dụng cụ nào?|Thìa lấy hóa chất;Dụng cụ đo thể tích chất lỏng có vạch chia là gì?|Ống đong;Nguồn điện thực hành cần dùng thế nào?|Theo đúng hiệu điện thế cho phép;Hóa chất còn thừa xử lí thế nào?|Theo hướng dẫn, không tự đổ lại chai gốc');
sc(8,'Phản ứng hóa học','Phản ứng hóa học là quá trình gì?|Chất ban đầu biến thành chất mới;Chất ban đầu của phản ứng gọi là gì?|Chất phản ứng;Chất mới tạo thành gọi là gì?|Sản phẩm;Trong phản ứng các nguyên tử thay đổi thế nào?|Sắp xếp lại liên kết;Dấu hiệu có thể cho biết phản ứng xảy ra là gì?|Xuất hiện khí kết tủa hoặc đổi màu kèm tạo chất mới');
sc(8,'Mol và tỉ khối chất khí','Một mol chứa xấp xỉ bao nhiêu hạt?|6,022 × 10²³;Công thức tính số mol theo khối lượng là gì?|n = m/M;Khối lượng 2 mol CO₂ với M = 44 g/mol là bao nhiêu?|88 g;Tỉ khối khí A đối với B tính thế nào?|d = M(A)/M(B);Thể tích mol khí ở 25°C và 1 bar gần bao nhiêu?|24,79 L/mol');
sc(8,'Dung dịch và nồng độ','Dung dịch gồm những thành phần nào?|Chất tan và dung môi;Nồng độ phần trăm tính thế nào?|Khối lượng chất tan chia khối lượng dung dịch nhân 100%;10 g muối trong 100 g dung dịch có nồng độ bao nhiêu?|10%;Nồng độ mol tính thế nào?|Số mol chất tan chia thể tích dung dịch theo lít;Hòa tan 0,2 mol chất trong 0,5 L dung dịch có nồng độ bao nhiêu?|0,4 mol/L');
sc(8,'Định luật bảo toàn khối lượng và phương trình hóa học','Tổng khối lượng trước và sau phản ứng trong hệ kín thế nào?|Bằng nhau;Cân bằng phương trình nhằm bảo toàn số gì?|Nguyên tử mỗi nguyên tố;Hệ số tối giản của H₂ + O₂ → H₂O là gì?|2 : 1 : 2;Có 12 g carbon phản ứng đủ 32 g oxygen tạo bao nhiêu CO₂?|44 g;Được tự thay chỉ số công thức khi cân bằng không?|Không, chỉ thay hệ số');
sc(8,'Tính theo phương trình hóa học','Hệ số phương trình cho biết tỉ lệ gì?|Tỉ lệ số mol các chất;2H₂ + O₂ → 2H₂O, 3 mol O₂ đủ phản ứng với bao nhiêu H₂?|6 mol;CaCO₃ → CaO + CO₂, 1 mol CaCO₃ tạo bao nhiêu CO₂?|1 mol;Hiệu suất phản ứng tính thế nào?|Lượng thực tế chia lượng lí thuyết nhân 100%;Lí thuyết 20 g, thực tế 16 g cho hiệu suất bao nhiêu?|80%');
sc(8,'Tốc độ phản ứng và chất xúc tác','Tốc độ phản ứng cho biết gì?|Mức nhanh chậm của phản ứng;Tăng nhiệt độ thường làm tốc độ thế nào?|Tăng;Nghiền nhỏ chất rắn thường tăng yếu tố nào?|Diện tích tiếp xúc;Chất xúc tác có tác dụng gì?|Làm tăng tốc độ phản ứng và không bị tiêu hao sau phản ứng;Tăng nồng độ chất phản ứng thường làm số va chạm thế nào?|Nhiều hơn');
sc(8,'Acid','Dung dịch acid làm quỳ tím chuyển màu gì?|Đỏ;Acid thường cung cấp ion nào trong nước?|H⁺;Hydrochloric acid có công thức gì?|HCl;Acid phản ứng với nhiều kim loại giải phóng khí gì?|Hydrogen;Acid phản ứng với base tạo sản phẩm gì?|Muối và nước');
sc(8,'Base. Thang pH','Dung dịch base làm quỳ tím chuyển màu gì?|Xanh;Dung dịch trung tính ở điều kiện thường có pH gần bao nhiêu?|7;pH nhỏ hơn 7 biểu thị môi trường gì?|Acid;pH lớn hơn 7 biểu thị môi trường gì?|Base;Sodium hydroxide có công thức gì?|NaOH');
sc(8,'Oxide','Oxide gồm oxygen liên kết với bao nhiêu nguyên tố khác?|Một;CO₂ thuộc loại oxide nào?|Oxide acid;CaO thuộc loại oxide nào?|Oxide base;Oxide base tác dụng acid thường tạo gì?|Muối và nước;CO₂ tác dụng dung dịch Ca(OH)₂ vừa đủ tạo kết tủa gì?|CaCO₃');
sc(8,'Muối','Muối gồm thành phần chính nào?|Ion kim loại hoặc ammonium và gốc acid;Sodium chloride có công thức gì?|NaCl;Phản ứng trao đổi dung dịch thường xảy ra khi tạo gì?|Kết tủa khí hoặc nước;AgNO₃ phản ứng NaCl tạo kết tủa gì?|AgCl;Muối carbonate tác dụng acid thường giải phóng khí gì?|CO₂');
sc(8,'Phân bón hóa học','Phân đạm cung cấp nguyên tố chính nào?|Nitrogen;Phân lân cung cấp nguyên tố chính nào?|Phosphorus;Phân kali cung cấp nguyên tố chính nào?|Potassium;Phân NPK cung cấp những nguyên tố nào?|Nitrogen phosphorus potassium;Bón phân quá mức có thể gây gì?|Ô nhiễm đất nước và hại cây');
sc(8,'Khối lượng riêng','Khối lượng riêng tính thế nào?|D = m/V;Đơn vị SI của khối lượng riêng là gì?|kg/m³;Vật 2 kg thể tích 0,001 m³ có khối lượng riêng bao nhiêu?|2000 kg/m³;Hai vật cùng chất đồng nhất thường có đại lượng nào bằng nhau?|Khối lượng riêng;1000 kg/m³ bằng bao nhiêu g/cm³?|1 g/cm³');
sc(8,'Thực hành xác định khối lượng riêng','Đo khối lượng vật cần dụng cụ gì?|Cân;Đo thể tích chất lỏng cần dụng cụ gì?|Ống đong;Vật không thấm nước hình dạng bất kì có thể đo thể tích bằng gì?|Độ tăng thể tích nước khi nhúng chìm;Vật nặng 54 g chiếm 20 cm³ có D bao nhiêu?|2,7 g/cm³;Đọc vạch chất lỏng cần đặt mắt thế nào?|Ngang mặt khum cần đọc');
sc(8,'Áp suất trên một bề mặt','Áp suất tính thế nào?|p = F/S;Đơn vị SI của áp suất là gì?|Pascal;Áp lực vuông góc 100 N trên diện tích 0,5 m² tạo áp suất bao nhiêu?|200 Pa;Giảm diện tích khi giữ lực không đổi làm áp suất thế nào?|Tăng;Lưỡi dao sắc cắt tốt hơn vì sao?|Diện tích tiếp xúc nhỏ tạo áp suất lớn');
sc(8,'Áp suất chất lỏng. Áp suất khí quyển','Áp suất chất lỏng tăng theo yếu tố nào?|Độ sâu;Chất lỏng gây áp suất theo hướng nào?|Mọi phương;Áp suất khí quyển do đâu?|Trọng lượng lớp không khí;Bình thông nhau chứa cùng chất lỏng đứng yên có mặt thoáng thế nào?|Cùng độ cao nếu cùng áp suất ngoài;Lên cao áp suất khí quyển thường thế nào?|Giảm');
sc(8,'Lực đẩy Archimedes','Lực đẩy Archimedes có chiều nào?|Từ dưới lên;Độ lớn lực đẩy bằng trọng lượng phần nào?|Chất lỏng hoặc khí bị vật chiếm chỗ;Công thức lực đẩy trong chất lỏng là gì?|F = dV;Vật nổi cân bằng có lực đẩy thế nào với trọng lượng?|Bằng trọng lượng;Tăng thể tích phần chìm trong cùng chất lỏng làm lực đẩy thế nào?|Tăng');
sc(8,'Tác dụng làm quay của lực. Moment lực','Moment lực đặc trưng tác dụng nào?|Làm quay của lực;Công thức moment lực là gì?|M = Fd;Đơn vị moment lực là gì?|N·m;Cánh tay đòn là khoảng cách nào?|Từ trục quay tới giá của lực;Lực 10 N có cánh tay đòn 0,2 m tạo moment bao nhiêu?|2 N·m');
sc(8,'Đòn bẩy và ứng dụng','Đòn bẩy quay quanh bộ phận nào?|Điểm tựa;Cân bằng đòn bẩy với hai lực ngược moment có hệ thức nào?|F₁d₁ = F₂d₂;Đặt lực xa điểm tựa hơn giúp gì?|Giảm lực cần dùng cho cùng moment;Xà beng là ứng dụng của máy cơ nào?|Đòn bẩy;Kéo cắt có điểm tựa ở đâu?|Chốt nối hai lưỡi');
sc(8,'Hiện tượng nhiễm điện do cọ xát','Vật nhiễm điện có khả năng gì?|Hút các vật nhẹ phù hợp;Hai điện tích cùng dấu tương tác thế nào?|Đẩy nhau;Hai điện tích trái dấu tương tác thế nào?|Hút nhau;Nhiễm điện do cọ xát liên quan sự di chuyển hạt nào?|Electron;Vật ban đầu trung hòa điện, sau khi mất electron có điện tích gì?|Dương');
sc(8,'Dòng điện, nguồn điện','Dòng điện là gì?|Dòng các hạt mang điện chuyển dời có hướng;Nguồn điện có vai trò gì?|Duy trì hiệu điện thế giữa hai cực;Pin có bao nhiêu cực chính?|Hai cực;Vật liệu nào dẫn điện tốt?|Đồng;Vật liệu nào cách điện thường dùng?|Nhựa khô');
sc(8,'Mạch điện đơn giản','Dòng điện duy trì trong mạch khi nào?|Mạch kín có nguồn phù hợp;Công tắc có tác dụng gì?|Đóng hoặc ngắt mạch;Chiều dòng điện quy ước ngoài nguồn từ đâu tới đâu?|Cực dương đến cực âm;Sơ đồ mạch điện sử dụng gì?|Kí hiệu quy ước các bộ phận;Nối trực tiếp hai cực nguồn bằng dây dẫn gây gì?|Đoản mạch nguy hiểm');
sc(8,'Tác dụng của dòng điện','Dây tóc bóng đèn nóng lên là tác dụng gì?|Tác dụng nhiệt;Chuông điện dùng nam châm điện thể hiện tác dụng gì?|Tác dụng từ;Đèn LED phát sáng thể hiện tác dụng gì?|Tác dụng phát sáng;Mạ kim loại thể hiện tác dụng gì?|Tác dụng hóa học;Dòng điện qua cơ thể có tác dụng nguy hiểm nào?|Tác dụng sinh lí');
sc(8,'Cường độ dòng điện và hiệu điện thế','Cường độ dòng điện có đơn vị gì?|Ampere;Hiệu điện thế có đơn vị gì?|Volt;Dụng cụ đo cường độ dòng điện là gì?|Ampe kế;Dụng cụ đo hiệu điện thế là gì?|Vôn kế;250 mA bằng bao nhiêu A?|0,25 A');
sc(8,'Thực hành đo cường độ dòng điện và hiệu điện thế','Ampe kế mắc thế nào với thiết bị cần đo?|Nối tiếp;Vôn kế mắc thế nào với hai đầu thiết bị?|Song song;Cực dương dụng cụ đo nối về phía cực nào của nguồn?|Cực dương;Ban đầu chọn thang đo như thế nào?|Lớn hơn giá trị dự kiến;Không được mắc ampe kế trực tiếp vào đâu?|Hai cực nguồn khi không có tải bảo vệ');
sc(8,'Năng lượng nhiệt và nội năng','Nội năng liên quan những dạng năng lượng vi mô nào?|Động năng và thế năng tương tác của phân tử;Nhiệt độ tăng thường làm chuyển động phân tử thế nào?|Nhanh hơn;Làm thay đổi nội năng có những cách nào?|Thực hiện công hoặc truyền nhiệt;Nhiệt năng có đơn vị gì?|Joule;Vật nóng truyền nhiệt cho vật lạnh đến khi nào nếu cô lập?|Cân bằng nhiệt');
sc(8,'Thực hành đo năng lượng nhiệt bằng joulemeter','Joulemeter đo đại lượng gì?|Năng lượng điện cung cấp;Điện trở nhúng trong nước chuyển điện năng chủ yếu thành gì?|Nhiệt năng;Nhiệt kế dùng theo dõi gì?|Độ tăng nhiệt độ nước;Cần cách nhiệt bình để làm gì?|Giảm nhiệt truyền ra môi trường;Số chỉ 1500 J tương ứng bao nhiêu kJ?|1,5 kJ');
sc(8,'Sự truyền nhiệt','Dẫn nhiệt xảy ra tốt trong vật liệu nào?|Kim loại;Đối lưu gắn với chuyển động khối của môi trường nào?|Chất lỏng và chất khí;Bức xạ nhiệt truyền được trong môi trường nào?|Cả chân không;Nước nóng từ đáy nồi đi lên do đâu?|Khối lượng riêng giảm tạo dòng đối lưu;Mặt tối thường hấp thụ bức xạ nhiệt thế nào?|Tốt hơn mặt sáng tương tự');
sc(8,'Sự nở vì nhiệt','Phần lớn chất rắn nóng lên thì kích thước thế nào?|Tăng;Khe hở giữa các thanh ray nhằm mục đích gì?|Chừa chỗ cho nở vì nhiệt;Các chất khác nhau nở nhiệt thế nào?|Khác nhau;Băng kép cong khi nóng lên do đâu?|Hai kim loại nở vì nhiệt khác nhau;Chất khí nóng lên trong điều kiện nở tự do thường có thể tích thế nào?|Tăng');
sc(8,'Khái quát về cơ thể người','Cơ thể người có tổ chức theo cấp nào?|Tế bào mô cơ quan hệ cơ quan;Hệ vận động gồm những bộ phận chính nào?|Xương và cơ;Hệ tuần hoàn vận chuyển chủ yếu bằng gì?|Máu;Hệ thần kinh có vai trò gì?|Điều khiển và phối hợp hoạt động;Các hệ cơ quan liên hệ nhau thế nào?|Phối hợp duy trì sự sống');
sc(8,'Hệ vận động ở người','Xương và cơ phối hợp tạo ra gì?|Vận động;Khớp nối có vai trò gì?|Liên kết các xương;Cơ co tác động lên xương thông qua gì?|Gân;Ngồi học sai tư thế kéo dài có thể gây gì?|Cong vẹo cột sống;Chất khoáng nào quan trọng cho độ cứng xương?|Calcium');
sc(8,'Dinh dưỡng và tiêu hóa ở người','Tiêu hóa cơ học ở miệng chủ yếu là gì?|Nhai và trộn thức ăn;Enzyme trong nước bọt bắt đầu phân giải chất nào?|Tinh bột;Hấp thụ dinh dưỡng chủ yếu ở đâu?|Ruột non;Dịch mật hỗ trợ tiêu hóa chất nào?|Chất béo;Khẩu phần hợp lí cần đặc điểm gì?|Đủ và cân đối chất dinh dưỡng');
sc(8,'Máu và hệ tuần hoàn của cơ thể người','Hồng cầu vận chuyển chủ yếu khí nào?|Oxygen;Bạch cầu có vai trò gì?|Bảo vệ cơ thể;Tiểu cầu tham gia quá trình nào?|Đông máu;Tim có vai trò gì?|Bơm máu;Mạch máu đưa máu từ tim đi gọi là gì?|Động mạch');
sc(8,'Hệ hô hấp ở người','Trao đổi khí chủ yếu diễn ra ở đâu?|Phế nang;Khi hít vào lồng ngực có thể tích thế nào?|Tăng;Khí thở ra thường nhiều chất nào hơn khí hít vào?|Carbon dioxide;Lông và chất nhầy đường hô hấp giúp gì?|Giữ lại bụi và tác nhân lạ;Hút thuốc ảnh hưởng chủ yếu thế nào?|Gây hại hệ hô hấp và nhiều cơ quan');
sc(8,'Hệ bài tiết ở người','Cơ quan tạo nước tiểu là gì?|Thận;Đơn vị chức năng cơ bản của thận là gì?|Nephron;Nước tiểu từ thận xuống bóng đái qua gì?|Niệu quản;Bóng đái có chức năng gì?|Chứa nước tiểu tạm thời;Bài tiết giúp cơ thể làm gì?|Thải chất dư thừa và chất thải chuyển hóa');
sc(8,'Điều hòa môi trường trong của cơ thể người','Môi trường trong gồm những thành phần nào?|Máu dịch mô và bạch huyết;Cân bằng nội môi nghĩa là gì?|Duy trì tương đối ổn định các điều kiện bên trong;Thận góp phần điều hòa yếu tố nào?|Nước và muối khoáng;Insulin giúp điều hòa đại lượng nào?|Đường huyết;Mất nước nhiều có thể làm môi trường trong thế nào?|Mất cân bằng');
sc(8,'Hệ thần kinh và các giác quan ở người','Đơn vị cấu tạo chức năng hệ thần kinh là gì?|Neuron;Hệ thần kinh trung ương gồm gì?|Não và tủy sống;Mắt tiếp nhận loại kích thích nào?|Ánh sáng;Tai tiếp nhận chủ yếu kích thích nào?|Âm thanh;Thiếu ngủ kéo dài ảnh hưởng gì?|Giảm khả năng tập trung và hoạt động thần kinh');
sc(8,'Hệ nội tiết ở người','Tuyến nội tiết tiết sản phẩm gì?|Hormone;Hormone đi tới cơ quan đích chủ yếu bằng đường nào?|Máu;Tuyến giáp tiết hormone liên quan gì?|Chuyển hóa và phát triển;Tuyến tụy điều hòa yếu tố nào?|Đường huyết;Hormone có đặc điểm tác động thế nào?|Tác động ở nồng độ thấp tới tế bào đích phù hợp');
sc(8,'Da và điều hòa thân nhiệt ở người','Da có chức năng bảo vệ gì?|Ngăn tác nhân bên ngoài và hạn chế mất nước;Mồ hôi bay hơi giúp cơ thể thế nào?|Tỏa nhiệt;Khi lạnh, mạch máu dưới da thường thế nào?|Co lại;Khi nóng, mạch máu dưới da thường thế nào?|Giãn ra;Giữ da sạch có lợi gì?|Hạn chế bệnh da và hỗ trợ chức năng bảo vệ');
sc(8,'Sinh sản ở người','Giao tử đực ở người là gì?|Tinh trùng;Giao tử cái ở người là gì?|Trứng;Thụ tinh thường xảy ra ở đâu?|Ống dẫn trứng;Phôi phát triển chủ yếu tại đâu?|Tử cung;Chăm sóc sức khỏe sinh sản vị thành niên cần điều gì?|Kiến thức đúng vệ sinh và tìm hỗ trợ y tế khi cần');
sc(8,'Môi trường và các nhân tố sinh thái','Nhân tố vô sinh là gì?|Yếu tố vật lí hóa học của môi trường;Nhân tố hữu sinh là gì?|Tác động từ các sinh vật;Ánh sáng thuộc nhóm nhân tố nào?|Vô sinh;Quan hệ giữa cây và sâu ăn lá thuộc nhóm tác động nào?|Hữu sinh;Giới hạn sinh thái là gì?|Khoảng chịu đựng của sinh vật với một nhân tố');
sc(8,'Quần thể sinh vật','Quần thể gồm các cá thể có đặc điểm gì?|Cùng loài sống trong khu vực xác định và có thể sinh sản;Mật độ quần thể là gì?|Số cá thể trên đơn vị diện tích hoặc thể tích;Tỉ lệ giới tính là gì?|Tỉ lệ cá thể đực và cái;Nhóm tuổi có thể chia cơ bản thế nào?|Trước sinh sản sinh sản và sau sinh sản;Quần thể tăng khi yếu tố nào lớn hơn tử vong và xuất cư?|Sinh sản và nhập cư');
sc(8,'Quần xã sinh vật','Quần xã gồm những gì?|Nhiều quần thể khác loài cùng sống trong khu vực;Loài ưu thế có đặc điểm gì?|Số lượng sinh khối hoặc tác động lớn;Quan hệ cộng sinh có đặc điểm gì?|Hai loài cùng có lợi và gắn bó;Quan hệ cạnh tranh xuất hiện khi nào?|Các loài dùng nguồn sống hạn chế giống nhau;Độ đa dạng quần xã phản ánh gì?|Mức phong phú về loài và số lượng cá thể');
sc(8,'Hệ sinh thái','Hệ sinh thái gồm những phần nào?|Quần xã và môi trường vô sinh;Sinh vật sản xuất thường là gì?|Sinh vật tự dưỡng;Sinh vật phân giải có vai trò gì?|Phân hủy chất hữu cơ thành chất vô cơ;Chuỗi thức ăn biểu thị quan hệ gì?|Dinh dưỡng giữa các loài;Năng lượng đi qua các bậc dinh dưỡng thường thế nào?|Giảm dần do hao phí');
sc(8,'Sinh quyển','Sinh quyển là phần Trái Đất có đặc điểm gì?|Có sự sống;Sinh quyển gồm phần nào của khí quyển thủy quyển thạch quyển?|Các phần có sinh vật sống;Khu sinh học rừng mưa nhiệt đới có đặc điểm gì?|Nóng ẩm và đa dạng sinh học cao;Nhân tố chi phối lớn phân bố khu sinh học cạn là gì?|Khí hậu;Con người cần bảo vệ sinh quyển vì sao?|Duy trì điều kiện sống và tài nguyên sinh học');
sc(8,'Cân bằng tự nhiên','Cân bằng tự nhiên là trạng thái gì?|Ổn định tương đối của các thành phần và quan hệ sinh thái;Thiên địch giúp quần thể con mồi thế nào?|Khống chế số lượng;Loài ngoại lai xâm hại có thể gây gì?|Phá vỡ cân bằng hệ sinh thái;Phá rừng diện rộng ảnh hưởng gì?|Mất sinh cảnh và rối loạn quan hệ sinh thái;Biện pháp hỗ trợ cân bằng là gì?|Bảo vệ sinh cảnh và đa dạng sinh học');
sc(8,'Bảo vệ môi trường','Ô nhiễm môi trường là gì?|Biến đổi môi trường gây hại sinh vật và con người;Phân loại rác tại nguồn hỗ trợ điều gì?|Tái chế và xử lí phù hợp;Trồng rừng có tác dụng gì?|Bảo vệ đất và hấp thụ CO₂;Sử dụng tiết kiệm tài nguyên giúp gì?|Giảm áp lực khai thác;Phát triển bền vững cần cân bằng những mặt nào?|Kinh tế xã hội và môi trường');
sc(9,'Nhận biết một số dụng cụ, hóa chất. Thuyết trình một vấn đề khoa học','Trước khi dùng hóa chất cần xác định gì?|Tên nồng độ và cảnh báo nguy hiểm;Dụng cụ đo hiệu điện thế là gì?|Vôn kế;Dụng cụ tách chất lỏng không trộn lẫn là gì?|Phễu chiết;Thuyết trình khoa học phải có căn cứ gì?|Dữ liệu và nguồn đáng tin cậy;Kết luận thí nghiệm phải phù hợp với gì?|Kết quả quan sát và giới hạn phép đo');
sc(9,'Động năng, thế năng','Động năng phụ thuộc những đại lượng nào?|Khối lượng và bình phương tốc độ;Công thức động năng là gì?|Wđ = mv²/2;Thế năng trọng trường gần mặt đất tính thế nào?|Wt = mgh;Vật 2 kg chuyển động 3 m/s có động năng bao nhiêu?|9 J;Tăng tốc độ gấp đôi làm động năng thế nào?|Gấp bốn');
sc(9,'Cơ năng','Cơ năng là tổng của những dạng nào?|Động năng và thế năng;Vật rơi khi bỏ qua lực cản chuyển hóa thế nào?|Thế năng giảm động năng tăng;Cơ năng bảo toàn khi nào trong mô hình đơn giản?|Chỉ trọng lực thực hiện công, bỏ qua ma sát và lực cản;Có ma sát thì một phần cơ năng chuyển thành gì?|Nội năng;Con lắc ở vị trí cao nhất có dạng năng lượng nào lớn nhất?|Thế năng');
sc(9,'Công và công suất','Công của lực cùng hướng chuyển dời tính thế nào?|A = Fs;Đơn vị công suất là gì?|Watt;Công suất tính thế nào?|P = A/t;Lực 20 N kéo vật đi 3 m theo hướng lực thực hiện công bao nhiêu?|60 J;Làm công 600 J trong 10 s có công suất bao nhiêu?|60 W');
sc(9,'Khúc xạ ánh sáng','Khúc xạ ánh sáng là hiện tượng gì?|Đổi hướng khi truyền xiên qua mặt phân cách hai môi trường;Tia đi từ không khí vào nước thường lệch thế nào?|Gần pháp tuyến hơn;Chiết suất tuyệt đối tính theo gì?|n = c/v;Góc khúc xạ đo giữa những đường nào?|Tia khúc xạ và pháp tuyến;Tia tới vuông góc mặt phân cách thường truyền thế nào?|Không đổi hướng');
sc(9,'Phản xạ toàn phần','Phản xạ toàn phần xảy ra khi ánh sáng truyền từ đâu?|Môi trường chiết suất lớn sang nhỏ;Theo SGK, góc tới cần thế nào so với góc tới hạn?|Lớn hơn hoặc bằng góc tới hạn;Khi phản xạ toàn phần, năng lượng ánh sáng truyền khúc xạ thế nào lí tưởng?|Không có tia khúc xạ;Cáp quang ứng dụng hiện tượng gì?|Phản xạ toàn phần;Ở góc tới giới hạn, góc khúc xạ bằng bao nhiêu?|90°');
sc(9,'Lăng kính','Lăng kính thường có tiết diện chính dạng gì?|Tam giác;Ánh sáng trắng qua lăng kính phân tách thành gì?|Dải màu;Hiện tượng phân tách màu gọi là gì?|Tán sắc ánh sáng;Tia ló qua lăng kính thường lệch về phía nào?|Đáy lăng kính;Ánh sáng đơn sắc có đặc điểm gì?|Một màu xác định không tách thành dải màu qua lăng kính');
sc(9,'Thấu kính','Thấu kính hội tụ thường có phần giữa thế nào so với rìa?|Dày hơn;Chùm tia song song trục chính qua kính hội tụ đi tới đâu?|Tiêu điểm ảnh;Thấu kính phân kì thường có phần giữa thế nào?|Mỏng hơn rìa;Quang tâm có tính chất gì với tia qua nó trong mô hình mỏng?|Tia truyền thẳng;Tiêu cự là khoảng cách nào?|Từ quang tâm đến tiêu điểm');
sc(9,'Thực hành đo tiêu cự của thấu kính hội tụ','Ảnh thật qua thấu kính hội tụ có hứng trên màn không?|Có;Khi vật rất xa, ảnh rõ gần vị trí nào?|Mặt phẳng tiêu;Đo khoảng cách nào để xấp xỉ tiêu cự với vật xa?|Thấu kính tới màn ảnh rõ;Trục thấu kính và tâm vật màn cần bố trí thế nào?|Cùng đường thẳng phù hợp;Đo nhiều lần nhằm mục đích gì?|Giảm ảnh hưởng sai số ngẫu nhiên');
sc(9,'Kính lúp. Bài tập thấu kính','Kính lúp dùng loại thấu kính nào?|Hội tụ tiêu cự ngắn;Vật quan sát qua kính lúp đặt ở đâu?|Trong khoảng tiêu cự;Ảnh qua kính lúp khi quan sát đúng cách thuộc loại nào?|Ảnh ảo cùng chiều lớn hơn vật;Độ bội giác kính lúp quy ước tính thế nào khi f theo cm?|G = 25/f;Kính lúp tiêu cự 5 cm có G bao nhiêu?|5 lần');
sc(9,'Điện trở. Định luật Ohm','Định luật Ohm viết thế nào?|I = U/R;Đơn vị điện trở là gì?|Ohm;Điện trở 6 Ω đặt dưới 12 V có dòng điện bao nhiêu?|2 A;Giữ R không đổi, tăng U gấp đôi thì I thế nào?|Gấp đôi;Điện trở dây dẫn tăng khi chiều dài thế nào nếu cùng vật liệu tiết diện?|Tăng');
sc(9,'Đoạn mạch nối tiếp, song song','Điện trở tương đương nối tiếp tính thế nào?|R = R₁ + R₂;Cường độ dòng điện trong đoạn nối tiếp thế nào?|Bằng nhau qua các phần tử;Hiệu điện thế các nhánh song song thế nào?|Bằng nhau;Hai điện trở 6 Ω giống nhau mắc song song có R tương đương bao nhiêu?|3 Ω;Dòng điện mạch chính song song liên hệ các nhánh thế nào?|Bằng tổng dòng các nhánh');
sc(9,'Năng lượng của dòng điện và công suất điện','Công suất điện tính thế nào?|P = UI;Điện năng tiêu thụ tính thế nào?|A = Pt;1 kWh bằng bao nhiêu joule?|3,6 × 10⁶ J;Thiết bị 100 W hoạt động 2 h tiêu thụ bao nhiêu?|0,2 kWh;Số 220 V trên thiết bị cho biết gì?|Hiệu điện thế định mức');
sc(9,'Cảm ứng điện từ. Nguyên tắc tạo ra dòng điện xoay chiều','Dòng điện cảm ứng xuất hiện khi đại lượng nào qua tiết diện cuộn dây thay đổi?|Số đường sức từ;Di chuyển nam châm tới cuộn dây kín có thể tạo gì?|Dòng điện cảm ứng;Dòng điện xoay chiều có đặc điểm gì?|Chiều thay đổi luân phiên;Máy phát điện chuyển hóa chủ yếu gì?|Cơ năng thành điện năng;Quay cuộn dây trong từ trường nhằm làm gì?|Làm biến thiên từ thông qua cuộn dây');
sc(9,'Tác dụng của dòng điện xoay chiều','Bếp điện xoay chiều dùng tác dụng chủ yếu nào?|Tác dụng nhiệt;Động cơ điện dùng tác dụng nào?|Tác dụng từ;Dòng xoay chiều qua cơ thể có nguy hiểm không?|Có thể gây điện giật nguy hiểm;Đèn phát sáng khi dùng điện xoay chiều thể hiện tác dụng gì?|Phát sáng;Đo giá trị dòng xoay chiều cần thiết bị nào?|Ampe kế có thang AC phù hợp');
sc(9,'Vòng năng lượng trên Trái Đất. Năng lượng hóa thạch','Nguồn năng lượng lớn cho nhiều quá trình trên Trái Đất là gì?|Mặt Trời;Than dầu khí chứa năng lượng có nguồn gốc chủ yếu từ đâu?|Sinh vật cổ qua quá trình địa chất;Nhiên liệu hóa thạch có tái tạo nhanh theo đời người không?|Không;Đốt nhiên liệu hóa thạch làm tăng khí nào?|CO₂;Dòng năng lượng qua hệ sinh thái cuối cùng thường phân tán dưới dạng nào?|Nhiệt');
sc(9,'Một số dạng năng lượng tái tạo','Điện mặt trời chuyển hóa dạng nào?|Quang năng thành điện năng;Điện gió khai thác năng lượng gì?|Động năng không khí;Năng lượng địa nhiệt khai thác gì?|Nhiệt từ trong lòng đất;Sinh khối có nguồn từ đâu?|Vật chất hữu cơ có thể tái tạo;Hạn chế thường gặp của điện gió và mặt trời là gì?|Phụ thuộc điều kiện tự nhiên');
sc(9,'Tính chất chung của kim loại','Kim loại thường dẫn điện thế nào?|Tốt;Tính dẻo cho phép kim loại làm gì?|Dát mỏng và kéo sợi;Nhiều kim loại tác dụng oxygen tạo gì?|Oxide kim loại;Kim loại trước hydrogen có thể tác dụng acid loãng tạo khí gì?|H₂;Kim loại nào lỏng ở nhiệt độ phòng thông thường?|Thủy ngân');
sc(9,'Dãy hoạt động hóa học','Dãy hoạt động hóa học sắp xếp kim loại theo gì?|Mức hoạt động hóa học giảm dần;Kim loại đứng trước có thể đẩy kim loại sau khỏi đâu khi phù hợp?|Dung dịch muối;Fe tác dụng CuSO₄ tạo kim loại gì?|Cu;Cu có đẩy H₂ khỏi HCl loãng không?|Không;Kim loại nào hoạt động mạnh hơn giữa Mg và Fe?|Mg');
sc(9,'Tách kim loại và việc sử dụng hợp kim','Kim loại hoạt động mạnh thường được điều chế bằng cách nào?|Điện phân nóng chảy hợp chất phù hợp;Hợp kim là vật liệu gồm gì?|Kim loại nền và một hoặc nhiều nguyên tố khác;Thép có thành phần nền chủ yếu là gì?|Sắt;Nhôm có thể tách công nghiệp từ oxide bằng gì?|Điện phân;Tái chế kim loại giúp ích gì?|Tiết kiệm tài nguyên và năng lượng');
sc(9,'Sự khác nhau cơ bản giữa phi kim và kim loại','Kim loại thường có xu hướng electron nào khi phản ứng?|Nhường electron;Phi kim thường có xu hướng electron nào khi tạo ion đơn giản?|Nhận electron;Phi kim thường dẫn điện thế nào trừ một số ngoại lệ?|Kém;Oxide của nhiều phi kim thuộc loại nào?|Oxide acid;Phi kim dẫn điện tốt là ngoại lệ quen thuộc nào?|Than chì');
sc(9,'Giới thiệu về hợp chất hữu cơ','Hợp chất hữu cơ chứa nguyên tố đặc trưng nào?|Carbon;Hydrocarbon chỉ chứa những nguyên tố nào?|Carbon và hydrogen;CH₄ thuộc nhóm chất nào?|Hydrocarbon;Hợp chất chứa C nhưng không xếp hữu cơ ở cấp học này là gì?|CO₂;Dẫn xuất hydrocarbon có thể chứa thêm gì?|Oxygen nitrogen hoặc nguyên tố khác');
sc(9,'Alkane','Trong alkane từ hai nguyên tử carbon, liên kết giữa các carbon là gì?|Liên kết đơn;Công thức chung alkane mạch hở là gì?|CₙH₂ₙ₊₂;Methane có công thức gì?|CH₄;Đốt cháy hoàn toàn alkane tạo gì?|CO₂ và H₂O;Methane là thành phần chính của khí nào?|Khí thiên nhiên');
sc(9,'Alkene','Alkene mạch hở có một liên kết đôi có công thức chung nào?|CₙH₂ₙ;Ethylene có công thức gì?|C₂H₄;Alkene làm dung dịch bromine thay đổi thế nào?|Mất màu;Phản ứng đặc trưng tại liên kết đôi là gì?|Phản ứng cộng;Trùng hợp ethylene tạo chất gì?|Polyethylene');
sc(9,'Nguồn nhiên liệu','Dầu mỏ là hỗn hợp chủ yếu của nhóm chất nào?|Hydrocarbon;Chưng cất dầu mỏ dựa trên khác biệt gì?|Nhiệt độ sôi;Khí thiên nhiên chứa chủ yếu gì?|Methane;Cracking biến hydrocarbon mạch dài thành gì?|Phân tử nhỏ hơn;Sử dụng nhiên liệu hiệu quả cần điều gì?|Cung cấp đủ oxygen và hạn chế thất thoát nhiệt');
sc(9,'Ethylic alcohol','Ethylic alcohol có công thức thu gọn gì?|C₂H₅OH;Nhóm chức đặc trưng là gì?|–OH;Ethanol có tan trong nước không?|Tan tốt;Ethanol cháy hoàn toàn tạo gì?|CO₂ và nước;Độ cồn 40° nghĩa là gì ở quy ước thể tích?|40 mL ethanol trong 100 mL dung dịch');
sc(9,'Acetic acid','Acetic acid có công thức gì?|CH₃COOH;Nhóm chức đặc trưng là gì?|–COOH;Giấm ăn chứa chủ yếu acid hữu cơ nào?|Acetic acid;Acetic acid tác dụng ethanol tạo loại chất nào?|Ester và nước;Acetic acid làm quỳ tím đổi màu gì?|Đỏ');
sc(9,'Lipid','Chất béo thuộc nhóm chất nào?|Lipid;Chất béo thường tan tốt trong gì?|Dung môi hữu cơ phù hợp;Thủy phân chất béo trong kiềm tạo gì?|Glycerol và muối acid béo;Chất béo có vai trò năng lượng thế nào?|Dự trữ và cung cấp năng lượng;Dầu thực vật thường ở trạng thái nào ở nhiệt độ phòng?|Lỏng');
sc(9,'Carbohydrate. Glucose và saccharose','Glucose có công thức phân tử gì?|C₆H₁₂O₆;Saccharose có công thức gì?|C₁₂H₂₂O₁₁;Đường nào tham gia phản ứng tráng bạc theo kiến thức bài học?|Glucose;Thủy phân saccharose tạo gì?|Glucose và fructose;Glucose lên men rượu tạo gì?|Ethanol và carbon dioxide');
sc(9,'Tinh bột và cellulose','Tinh bột gặp iodine có màu gì?|Xanh tím;Cellulose là thành phần chính của gì?|Thành tế bào thực vật;Thủy phân hoàn toàn tinh bột tạo gì?|Glucose;Tinh bột có nhiều trong thực phẩm nào?|Gạo và khoai;Cellulose được dùng làm nguyên liệu gì?|Giấy và sợi nhân tạo phù hợp');
sc(9,'Protein','Protein được tạo từ các đơn vị cơ bản nào?|Amino acid;Protein chứa nguyên tố nào ngoài C H O thường có?|Nitrogen;Đun nóng nhiều protein gây hiện tượng gì?|Đông tụ hoặc biến tính;Thủy phân protein tạo gì?|Amino acid hoặc chuỗi peptide ngắn;Vai trò quan trọng của protein là gì?|Cấu trúc và chức năng sinh học');
sc(9,'Polymer','Polymer gồm các phân tử có đặc điểm gì?|Khối lượng lớn do nhiều mắt xích;Monomer ethylene trùng hợp tạo gì?|Polyethylene;Polymer tự nhiên nào có trong bông?|Cellulose;Cao su có tính chất cơ học nổi bật gì?|Đàn hồi;Rác nhựa khó phân hủy cần được xử lí thế nào?|Giảm dùng tái sử dụng và phân loại thu gom');
sc(9,'Sơ lược về hóa học vỏ Trái Đất và khai thác tài nguyên từ vỏ Trái Đất','Nguyên tố chiếm tỉ lệ khối lượng lớn nhất vỏ Trái Đất là gì?|Oxygen;Nguyên tố phổ biến thứ hai trong vỏ Trái Đất là gì?|Silicon;Quặng là loại vật liệu địa chất gì?|Chứa chất có thể khai thác có ích về kinh tế;Khai thác quá mức gây hậu quả gì?|Cạn kiệt tài nguyên và tổn hại môi trường;Dùng tài nguyên hiệu quả cần làm gì?|Tiết kiệm tái chế và khai thác có kiểm soát');
sc(9,'Khai thác đá vôi. Công nghiệp silicate','Thành phần chính của đá vôi là gì?|CaCO₃;Nung đá vôi tạo những chất nào?|CaO và CO₂;Công nghiệp silicate gồm ngành nào?|Thủy tinh gốm và xi măng;Nguyên liệu quan trọng để sản xuất thủy tinh là gì?|Cát silica;Bụi trong khai thác đá cần được làm gì?|Kiểm soát để bảo vệ sức khỏe và môi trường');
sc(9,'Khai thác nhiên liệu hóa thạch. Nguồn carbon. Chu trình carbon và sự ấm lên toàn cầu','Quang hợp đưa carbon từ đâu vào sinh vật?|CO₂ trong môi trường;Hô hấp trả carbon về môi trường chủ yếu dưới dạng gì?|CO₂;Đốt nhiên liệu hóa thạch ảnh hưởng chu trình carbon thế nào?|Tăng nhanh carbon vào khí quyển;Khí CO₂ tăng góp phần gây gì?|Tăng hiệu ứng nhà kính;Biện pháp giảm phát thải là gì?|Tiết kiệm năng lượng và dùng nguồn ít carbon');
sc(9,'Khái quát về di truyền học','Di truyền là hiện tượng gì?|Truyền đạt đặc điểm qua các thế hệ;Biến dị là hiện tượng gì?|Con khác nhau và khác bố mẹ về một số đặc điểm;Đối tượng Mendel nghiên cứu điển hình là gì?|Đậu Hà Lan;Tính trạng là gì?|Đặc điểm hình thái cấu tạo hoặc sinh lí;Cặp tính trạng tương phản là gì?|Hai biểu hiện đối lập của cùng tính trạng');
sc(9,'Các quy luật di truyền của Mendel','Allele là gì?|Các dạng khác nhau của cùng gene;Cơ thể AA có kiểu gene loại nào?|Đồng hợp trội;Cơ thể Aa có kiểu gene loại nào?|Dị hợp;Aa × Aa với trội hoàn toàn cho tỉ lệ kiểu hình nào?|3 trội : 1 lặn;Lai phân tích cá thể trội dùng đối tượng nào?|Cá thể đồng hợp lặn');
sc(9,'Nucleic acid và gene','DNA gồm các đơn phân nào?|Nucleotide;Bốn loại base trong DNA là gì?|A T G C;Nguyên tắc bổ sung DNA là gì?|A với T và G với C;Gene là đoạn DNA có vai trò gì?|Mang thông tin tạo sản phẩm chức năng;RNA dùng base nào thay T?|U');
sc(9,'Tái bản DNA và phiên mã tạo RNA','Tái bản DNA tạo ra gì?|Hai phân tử DNA con;Nguyên tắc bán bảo tồn nghĩa là gì?|Mỗi DNA con có một mạch cũ và một mạch mới;Phiên mã tạo sản phẩm gì?|RNA;Mạch khuôn DNA có A thì RNA bổ sung loại nào?|U;Mạch khuôn DNA có G thì RNA bổ sung loại nào?|C');
sc(9,'Dịch mã và mối quan hệ từ gene đến tính trạng','Dịch mã tổng hợp sản phẩm gì?|Chuỗi polypeptide;Bào quan thực hiện dịch mã là gì?|Ribosome;Bộ ba trên mRNA gọi là gì?|Codon;Mỗi codon gồm bao nhiêu nucleotide?|Ba;Chuỗi quan hệ thông tin cơ bản là gì?|DNA → RNA → protein → tính trạng');
sc(9,'Đột biến gene','Đột biến gene là biến đổi ở đâu?|Trình tự nucleotide của gene;Mất một cặp nucleotide là dạng biến đổi nào?|Đột biến mất cặp nucleotide;Tác nhân nào có thể gây đột biến?|Tia phóng xạ và một số hóa chất;Đột biến luôn có hại trong mọi môi trường không?|Không, ảnh hưởng tùy trường hợp;Đột biến có vai trò gì cho tiến hóa?|Nguồn biến dị di truyền');
sc(9,'Nhiễm sắc thể và bộ nhiễm sắc thể','Nhiễm sắc thể ở sinh vật nhân thực gồm chủ yếu gì?|DNA và protein;Bộ nhiễm sắc thể lưỡng bội kí hiệu thế nào?|2n;Giao tử thường có bộ nhiễm sắc thể nào?|n;Cặp nhiễm sắc thể tương đồng có nguồn gốc thế nào?|Một từ bố và một từ mẹ;Người bình thường có bao nhiêu nhiễm sắc thể ở tế bào sinh dưỡng?|46');
sc(9,'Nguyên phân và giảm phân','Nguyên phân từ một tế bào mẹ thường tạo bao nhiêu tế bào con?|Hai;Giảm phân một tế bào mẹ tạo tối đa bao nhiêu tế bào con?|Bốn;Bộ nhiễm sắc thể sau nguyên phân so với mẹ thế nào?|Giữ nguyên;Bộ nhiễm sắc thể giao tử sau giảm phân thế nào so với tế bào mẹ lưỡng bội?|Giảm một nửa;Thụ tinh khôi phục bộ nhiễm sắc thể nào?|Lưỡng bội');
sc(9,'Nhiễm sắc thể giới tính và cơ chế xác định giới tính','Nữ người thường có cặp nhiễm sắc thể giới tính nào?|XX;Nam người thường có cặp nhiễm sắc thể giới tính nào?|XY;Trứng người bình thường mang nhiễm sắc thể giới tính nào?|X;Tinh trùng người có thể mang loại nào?|X hoặc Y;Theo mô hình XX–XY, loại giao tử nào quyết định cặp XX hay XY ở hợp tử?|Tinh trùng');
sc(9,'Di truyền liên kết','Gene liên kết nằm ở đâu?|Trên cùng nhiễm sắc thể;Các gene liên kết có xu hướng di truyền thế nào?|Cùng nhau;Nhóm gene liên kết tương ứng với gì?|Một nhiễm sắc thể trong bộ đơn bội;Di truyền liên kết hạn chế loại biến dị nào so với phân li độc lập?|Biến dị tổ hợp;Gene trên hai cặp nhiễm sắc thể khác nhau thường tuân quy luật nào?|Phân li độc lập trong điều kiện phù hợp');
sc(9,'Đột biến nhiễm sắc thể','Đột biến cấu trúc nhiễm sắc thể gồm dạng nào?|Mất lặp đảo và chuyển đoạn;Thể ba có số nhiễm sắc thể thế nào?|2n + 1;Thể một có số nhiễm sắc thể thế nào?|2n − 1;Đa bội là biến đổi gì?|Tăng nguyên lần bộ đơn bội lớn hơn 2n;Hội chứng Down thường liên quan gì?|Thừa một nhiễm sắc thể 21');
sc(9,'Di truyền học với con người','Phả hệ dùng để nghiên cứu điều gì?|Sự di truyền tính trạng qua các thế hệ;Tư vấn di truyền có mục đích gì?|Cung cấp thông tin nguy cơ và lựa chọn phù hợp;Bệnh di truyền có luôn biểu hiện ngay lúc sinh không?|Không;Hôn nhân cận huyết làm tăng nguy cơ gì?|Biểu hiện allele lặn gây hại;Thông tin di truyền cá nhân cần được bảo vệ thế nào?|Tôn trọng quyền riêng tư và sự đồng ý');
sc(9,'Ứng dụng công nghệ di truyền vào đời sống','Công nghệ gene can thiệp chủ yếu vào gì?|Vật chất di truyền;DNA tái tổ hợp là gì?|DNA được kết hợp từ các nguồn phù hợp;Vi khuẩn được chuyển gene có thể sản xuất chất nào?|Insulin người;Cây biến đổi gene có thể được tạo để làm gì?|Mang tính trạng mong muốn đã đánh giá;Ứng dụng công nghệ di truyền cần đánh giá gì?|Hiệu quả an toàn sinh học và đạo đức');
sc(9,'Khái niệm tiến hóa và các hình thức chọn lọc','Tiến hóa sinh học là gì?|Biến đổi di truyền của quần thể qua thế hệ;Chọn lọc tự nhiên tác động qua quá trình nào?|Khác biệt sống sót và sinh sản;Chọn lọc nhân tạo do ai định hướng?|Con người;Thích nghi là gì?|Đặc điểm giúp sinh vật phù hợp môi trường;Chọn lọc tự nhiên có mục đích dự kiến trước không?|Không');
sc(9,'Cơ chế tiến hóa','Nguồn tạo allele mới chủ yếu là gì?|Đột biến;Giao phối và tái tổ hợp tạo ra gì?|Tổ hợp allele mới;Chọn lọc tự nhiên làm thay đổi gì qua thế hệ?|Tần số allele và kiểu gene;Di nhập gene xảy ra khi nào?|Cá thể hoặc giao tử trao đổi giữa quần thể;Biến động di truyền tác động mạnh hơn ở quần thể nào?|Quần thể nhỏ');
sc(9,'Sự phát sinh và phát triển sự sống trên Trái Đất','Sự sống đầu tiên hình thành trước hay sau sinh vật đa bào?|Trước sinh vật đa bào;Sinh vật quang hợp cổ làm tăng khí nào trong khí quyển?|Oxygen;Hóa thạch cung cấp bằng chứng gì?|Sinh vật và môi trường trong quá khứ;Lịch sử sự sống gồm đặc điểm nào?|Phân hóa đa dạng và có các đợt tuyệt chủng;Con người hiện đại có quan hệ thế nào với các loài khác?|Có chung tổ tiên xa trong lịch sử tiến hóa');

focus(7,2,[['Tính 2/3 × (−9/4).','−3/2','3/2','−8/27'],['Tính −3/5 : 9/10.','−2/3','−27/50','2/3'],['Tính 7/8 − 1/4.','5/8','6/4','3/8']]);
focus(7,4,[['Tính 2 + 3 × 4².','50','80','26'],['Chuyển vế x + 2/3 = 1/6 được x bằng bao nhiêu?','−1/2','5/6','1/2'],['Tính (1/2 + 1/3) : 5/6.','1','25/36','5/3']]);
focus(7,6,[['Số nào là số vô tỉ?','√2','0,25','1/3'],['Căn bậc hai số học của 0 bằng bao nhiêu?','0','1','Không xác định'],['√81 có bằng −9 không?','Không, √81 = 9','Có vì (−9)² = 81','Có cả hai giá trị']]);
focus(7,8,[['Hai góc đối đỉnh có quan hệ gì?','Bằng nhau','Luôn bù nhau','Luôn vuông'],['Hai góc kề bù có một góc 65°. Góc kia bằng bao nhiêu?','115°','65°','25°'],['Hai góc có chung cạnh nhưng hai cạnh còn lại không đối nhau có chắc kề bù không?','Không','Có','Chỉ khi bằng nhau']]);
focus(7,16,[['Điểm M nằm trên trung trực AB thì MA và MB thế nào?','Bằng nhau','MA luôn lớn hơn','MB luôn lớn hơn'],['Tam giác ABC có AB = AC thì hai góc nào bằng nhau?','B và C','A và B','A và C'],['Tam giác có ba cạnh bằng nhau thì mỗi góc bằng bao nhiêu?','60°','90°','45°']]);
focus(7,25,[['Đa thức 3x² + 2x² − 5 có hệ số cao nhất sau thu gọn bằng bao nhiêu?','5','3','2'],['Giá trị P(2) với P(x) = x² − 4 bằng bao nhiêu?','0','4','8'],['Số 1 có là nghiệm của x² − 1 không?','Có vì thay x = 1 cho giá trị 0','Không vì bậc là 2','Không vì hệ số tự do âm']]);
focus(7,26,[['(3x² + 2x) − (x² − x) bằng gì?','2x² + 3x','2x² + x','4x² + x'],['Cộng hai đa thức cần nhóm các hạng tử nào?','Cùng bậc của biến','Cùng dấu bất kì','Có hệ số giống nhau bất kể bậc'],['Hệ số tự do của (x + 5) + (2x − 3) là bao nhiêu?','2','8','3']]);
focus(7,34,[['Giao ba đường phân giác tam giác cách đều những đối tượng nào?','Ba cạnh tam giác','Ba đỉnh tam giác','Ba trung điểm cạnh'],['Trọng tâm chia trung tuyến theo tỉ lệ nào tính từ đỉnh?','2 : 1','1 : 1','3 : 1'],['Đường trung tuyến nối đỉnh với điểm nào?','Trung điểm cạnh đối diện','Chân đường vuông góc bất kì','Một đỉnh khác']]);
focus(7,35,[['Giao ba đường cao tam giác gọi là gì?','Trực tâm','Trọng tâm','Tâm đường tròn nội tiếp'],['Đường cao từ A có đặc điểm nào?','Qua A và vuông góc BC','Qua A và trung điểm BC trong mọi tam giác','Chia góc A thành hai phần bằng nhau'],['Giao ba đường trung trực cách đều những điểm nào?','Ba đỉnh tam giác','Ba cạnh tam giác','Ba chân đường cao']]);
focus(7,36,[['Hình lập phương cạnh 3 cm có thể tích bao nhiêu?','27 cm³','9 cm³','18 cm³'],['Hình hộp chữ nhật dài 4 rộng 3 cao 2 cm có diện tích xung quanh bao nhiêu?','28 cm²','24 cm²','52 cm²'],['Hình lập phương có bao nhiêu mặt?','6','8','12']]);
focus(7,37,[['Lăng trụ đứng có chu vi đáy 12 cm và cao 5 cm. Diện tích xung quanh bao nhiêu?','60 cm²','30 cm²','17 cm²'],['Lăng trụ đứng tam giác có bao nhiêu mặt bên?','3','4','5'],['Lăng trụ đứng tứ giác có bao nhiêu đỉnh?','8','6','4']]);
focus(8,6,[['Phân tích x² − 25.','(x − 5)(x + 5)','(x − 5)²','(x + 5)²'],['Khai triển (x − 3)².','x² − 6x + 9','x² − 9','x² + 6x + 9'],['Tính nhanh 102².','10404','10004','10204']]);
focus(8,7,[['Khai triển (x − 1)³.','x³ − 3x² + 3x − 1','x³ − 1','x³ + 3x² + 3x + 1'],['Hệ số của x trong (x + 2)³ bằng bao nhiêu?','12','6','8'],['Hệ số tự do trong (x − 2)³ bằng bao nhiêu?','−8','8','−6']]);
focus(8,8,[['Phân tích x³ + 8.','(x + 2)(x² − 2x + 4)','(x − 2)(x² + 2x + 4)','(x + 2)³'],['Tính nhanh 11³ − 1.','1330','1332','1210'],['Nhân (a − b)(a² + ab + b²) được gì?','a³ − b³','a³ + b³','(a − b)³']]);
focus(8,9,[['Phân tích x² − 4x + 4.','(x − 2)²','(x + 2)²','(x − 4)²'],['Phân tích x² − y² + x − y.','(x − y)(x + y + 1)','(x + y)(x − y + 1)','(x − y)(x + y − 1)'],['Giải x(x − 3) = 0.','x = 0 hoặc x = 3','Chỉ x = 3','Chỉ x = 0']]);
focus(8,14,[['Tứ giác có bốn cạnh bằng nhau là hình gì?','Hình thoi','Luôn là hình vuông','Luôn là hình chữ nhật'],['Hình chữ nhật có hai cạnh kề bằng nhau là hình gì?','Hình vuông','Hình thang không cân','Tam giác'],['Hai đường chéo hình thoi có tính chất nào?','Vuông góc và cắt nhau tại trung điểm','Luôn bằng nhau','Không bao giờ vuông góc']]);
focus(8,17,[['AD là phân giác, AB = 6, AC = 9. Tỉ số BD/DC bằng gì?','2/3','3/2','1/2'],['Đường phân giác trong của góc A chia cạnh đối diện theo tỉ số nào?','Hai cạnh kề góc A','Hai góc B và C','Hai đường cao tương ứng'],['AB/AC = 1/2, BD = 3 cm. DC bằng bao nhiêu?','6 cm','1,5 cm','3 cm']]);
focus(8,23,[['Với x ≠ 0, tính 5/x − 2/x.','3/x','3/(2x)','7/x'],['Với x ≠ 0, −1, quy đồng 1/x và 1/(x + 1) có mẫu chung nào?','x(x + 1)','2x + 1','x²'],['Tính 1/(x + 1) − 1/(x + 1) với x ≠ −1.','0','1','2/(x + 1)']]);
focus(8,24,[['Với x ≠ 0, tính (2/x) : (4/x).','1/2','2','8/x²'],['Khi chia hai phân thức cần điều kiện nào với phân thức chia?','Xác định và khác 0','Chỉ tử số được bằng 0','Không cần điều kiện'],['Nghịch đảo của x/(x + 1) với x ≠ 0, −1 là gì?','(x + 1)/x','x + 1','−x/(x + 1)']]);
focus(8,28,[['Đồ thị y = 3x − 2 đi qua điểm nào?','(1; 1)','(0; 2)','(2; 3)'],['Hàm số y = ax + b là bậc nhất khi nào?','a ≠ 0','a = 0','b ≠ 0'],['Đường thẳng y = −2x cắt trục hoành tại điểm nào?','(0; 0)','(1; 0)','(0; −2)']]);
focus(8,33,[['Hai tam giác đồng dạng tỉ số 2 thì tỉ số diện tích bằng bao nhiêu?','4','2','8'],['Hai tam giác đồng dạng có các góc tương ứng thế nào?','Bằng nhau','Tỉ lệ theo k','Bù nhau'],['Hai tam giác bằng nhau có phải đồng dạng không?','Có, với k = 1','Không','Chỉ khi vuông']]);
focus(8,38,[['Chóp tam giác đều có mặt đáy là hình gì?','Tam giác đều','Tam giác vuông bất kì','Hình vuông'],['Diện tích xung quanh chóp đều được tính thế nào?','Nửa chu vi đáy nhân trung đoạn','Diện tích đáy nhân chiều cao','Chu vi đáy nhân chiều cao đứng'],['Chóp tam giác đều có bao nhiêu mặt bên?','3','4','6']]);
focus(8,39,[['Chóp tứ giác đều có đáy là hình gì?','Hình vuông','Hình thoi bất kì','Hình thang'],['Chóp tứ giác đều cạnh đáy 4 cm trung đoạn 5 cm có diện tích xung quanh bao nhiêu?','40 cm²','80 cm²','20 cm²'],['Đường cao chóp tứ giác đều hạ xuống đâu của đáy?','Tâm hình vuông','Một đỉnh','Trung điểm cạnh']]);
focus(9,1,[['Phương trình nào là bậc nhất hai ẩn?','2x + y = 5','x² + y = 5','xy = 5'],['Cặp (1; 2) có là nghiệm hệ x + y = 3, x − y = −1 không?','Có','Không vì x âm','Không vì hai phương trình khác nhau'],['Nghiệm của hệ phải thỏa điều kiện nào?','Tất cả phương trình của hệ','Chỉ một phương trình','Chỉ tổng hai vế trái']]);
focus(9,7,[['√(−3) có xác định trong số thực không?','Không','Có bằng −√3','Có bằng 3'],['√((-5)²) bằng bao nhiêu?','5','−5','25'],['Căn bậc hai của 16 là các số nào?','4 và −4','Chỉ 4','Chỉ −4']]);
focus(9,11,[['Tam giác vuông có cạnh kề α = 4, huyền = 5. cos α bằng gì?','4/5','3/5','5/4'],['Tam giác vuông có cạnh đối α = 3, cạnh kề = 4. tan α bằng gì?','3/4','4/3','3/5'],['sin 30° bằng bao nhiêu?','1/2','√3/2','1']]);
focus(9,15,[['Cung 90° của đường tròn bán kính 4 cm có độ dài bao nhiêu?','2π cm','4π cm','8π cm'],['Vành khuyên có bán kính ngoài 5 cm trong 3 cm. Diện tích bao nhiêu?','16π cm²','4π cm²','34π cm²'],['Hình quạt tròn chiếm 1/3 hình tròn có góc ở tâm bao nhiêu?','120°','90°','60°']]);
focus(9,19,[['Phương trình x² − 5x + 6 = 0 có nghiệm nào?','2 và 3','−2 và −3','1 và 6'],['Biệt thức Δ của ax² + bx + c = 0 là gì?','b² − 4ac','b² + 4ac','a² − 4bc'],['Δ < 0 thì phương trình bậc hai có bao nhiêu nghiệm thực?','Không có','Một','Hai']]);
focus(9,20,[['x² − 5x + 6 = 0 có tích hai nghiệm bằng bao nhiêu?','6','5','−6'],['Hai số có tổng 7 tích 12 là cặp nào?','3 và 4','2 và 5','−3 và −4'],['Với ax² + bx + c = 0 có nghiệm thực, tổng hai nghiệm bằng gì?','−b/a','c/a','b/a']]);
focus(9,28,[['Tâm đường tròn nội tiếp tam giác là giao của các đường nào?','Phân giác','Trung tuyến','Đường cao'],['Tâm đường tròn ngoại tiếp tam giác là giao của các đường nào?','Trung trực','Phân giác','Đường cao'],['Đường tròn nội tiếp tam giác có quan hệ nào với các cạnh?','Tiếp xúc cả ba cạnh','Đi qua ba đỉnh','Cắt mỗi cạnh hai điểm']]);
focus(9,31,[['Hình nón bán kính 3 cm, cao 4 cm có thể tích bao nhiêu?','12π cm³','36π cm³','9π cm³'],['Hình trụ bán kính 2 cm, cao 5 cm có diện tích xung quanh bao nhiêu?','20π cm²','10π cm²','40π cm²'],['Hình nón bán kính 3 cm, đường sinh 5 cm có diện tích xung quanh bao nhiêu?','15π cm²','30π cm²','25π cm²']]);
focus(9,32,[['Hình cầu bán kính 3 cm có thể tích bao nhiêu?','36π cm³','12π cm³','27π cm³'],['Cắt hình cầu bởi mặt phẳng qua tâm được hình gì?','Hình tròn lớn bán kính bằng bán kính cầu','Một điểm','Tam giác đều'],['Tăng bán kính cầu gấp đôi làm thể tích thế nào?','Gấp tám','Gấp bốn','Gấp hai']]);

const mathMethods={
6:[
 'Một tập hợp gồm các phần tử xác định. Liệt kê mỗi phần tử một lần, dùng ∈ để chỉ thuộc và ∉ để chỉ không thuộc.',
 'Hệ thập phân có giá trị chữ số theo vị trí. Mỗi hàng bên trái có giá trị gấp 10 lần hàng liền bên phải.',
 'Trên tia số, số ở bên phải lớn hơn. Số liền sau n là n + 1, số liền trước n > 0 là n − 1.',
 'Cộng có tính giao hoán và kết hợp. Với a ≥ b, hiệu a − b là số cộng với b được a.',
 'Nhân phân phối với cộng. Phép chia có dư thỏa a = bq + r, 0 ≤ r < b và b ≠ 0.',
 'aⁿ là tích n thừa số a. Cùng cơ số: nhân cộng số mũ, chia trừ số mũ; lũy thừa của lũy thừa nhân số mũ.',
 'Tính trong ngoặc trước, rồi lũy thừa, nhân chia và cộng trừ. Các phép cùng mức thực hiện từ trái sang phải.',
 'a chia hết cho b khác 0 nếu a = bk với k nguyên. b là ước của a và a là bội của b.',
 'Chia hết cho 2 xét chữ số tận cùng chẵn, cho 5 xét 0 hoặc 5, cho 3 hoặc 9 xét tổng chữ số.',
 'Số nguyên tố lớn hơn 1 chỉ có hai ước dương. Hợp số lớn hơn 1 có nhiều hơn hai ước; 1 không thuộc hai loại.',
 'ƯCLN là ước chung dương lớn nhất. Khi phân tích thừa số nguyên tố, lấy thừa số chung với số mũ nhỏ nhất.',
 'BCNN là bội chung dương nhỏ nhất. Lấy thừa số nguyên tố chung và riêng với số mũ lớn nhất.',
 'Số nguyên gồm số nguyên âm, 0 và số nguyên dương. Hai số đối nhau có tổng bằng 0.',
 'Cộng cùng dấu cộng độ lớn giữ dấu; khác dấu lấy hiệu độ lớn và dấu số có độ lớn lớn hơn. Trừ là cộng số đối.',
 'Trước ngoặc là dấu trừ thì đổi dấu mọi hạng tử khi bỏ ngoặc; dấu cộng thì giữ nguyên dấu.',
 'Nhân hai số cùng dấu được dương, khác dấu được âm. Tích có thừa số 0 bằng 0.',
 'Chia hai số nguyên cùng dấu được dương, khác dấu được âm. Không chia cho 0; ước và bội có thể âm.',
 'Tam giác đều có 3 cạnh bằng nhau và 3 góc 60°. Hình vuông có 4 cạnh bằng nhau, 4 góc vuông. Lục giác đều có 6 cạnh bằng nhau.',
 'Hình chữ nhật có bốn góc vuông; hình thoi có bốn cạnh bằng nhau; hình bình hành có hai cặp cạnh đối song song; hình thang cân là hình thang có hai góc kề một đáy bằng nhau.',
 'Diện tích hình chữ nhật ab, bình hành ah, hình thoi d₁d₂/2, hình thang (a + b)h/2. Chu vi là tổng độ dài các cạnh.',
 'Trục đối xứng chia hình thành hai phần chồng khít khi gấp. Điểm và ảnh của nó có đường nối vuông góc trục tại trung điểm.',
 'Hình có tâm O nếu mỗi điểm A có điểm A′ thuộc hình sao cho O là trung điểm AA′. Quay nửa vòng quanh O giữ nguyên hình.',
 'Phân số a/b có b ≠ 0. Hai phân số bằng nhau nếu tích chéo bằng nhau. Nhân hoặc chia cả tử mẫu cùng số khác 0 giữ nguyên giá trị.',
 'Quy đồng mẫu dương rồi so sánh tử số. Hỗn số dương gồm phần nguyên và phần phân số nhỏ hơn 1.',
 'Quy đồng rồi cộng hoặc trừ tử số và giữ mẫu. Có thể rút gọn kết quả sau tính.',
 'Nhân tử với tử, mẫu với mẫu. Chia cho phân số khác 0 bằng nhân nghịch đảo của nó.',
 'Tìm m/n của a bằng a × m/n. Tìm số ban đầu khi biết m/n của nó là b bằng b : (m/n).',
 'Số thập phân có phần nguyên và phần thập phân. Hàng phần mười, phần trăm lần lượt tương ứng 1/10 và 1/100.',
 'Cộng trừ đặt thẳng hàng dấu phẩy. Nhân đếm tổng chữ số thập phân; chia có thể chuyển dấu phẩy để số chia thành số nguyên.',
 'Làm tròn xét chữ số ngay bên phải hàng giữ lại: dưới 5 giữ nguyên, từ 5 tăng một đơn vị. Ước lượng giúp kiểm tra tính hợp lí.',
 'Tỉ số phải dùng cùng đơn vị. Tỉ số phần trăm của a và b là a/b × 100%; giảm p% giữ lại (100 − p)% giá trị.',
 'Qua hai điểm phân biệt có đúng một đường thẳng. Ba điểm thẳng hàng cùng thuộc một đường thẳng.',
 'Nếu B nằm giữa A và C thì AB + BC = AC. Hai tia đối nhau có chung gốc và hợp thành một đường thẳng.',
 'Đoạn AB gồm hai đầu mút và các điểm nằm giữa. Độ dài đoạn không âm và cần đổi về cùng đơn vị trước tính.',
 'Trung điểm M của AB vừa nằm giữa A và B vừa thỏa AM = MB = AB/2.',
 'Góc gồm hai tia chung gốc. Góc nhọn lớn hơn 0° và nhỏ hơn 90°, vuông bằng 90°, tù từ hơn 90° đến dưới 180°, bẹt bằng 180°.',
 'Đặt tâm thước đo góc tại đỉnh, vạch 0 trùng một cạnh và đọc thang thích hợp. Tia nằm trong góc chia số đo thành tổng hai góc nhỏ.',
 'Dữ liệu có thể là số hoặc không phải số. Thu thập bằng quan sát đo đạc khảo sát và cần ghi đúng đối tượng đơn vị.',
 'Bảng thống kê sắp xếp dữ liệu theo nhóm. Biểu đồ tranh dùng một biểu tượng đại diện số lượng xác định.',
 'Biểu đồ cột so sánh số lượng theo chiều cao cột và thang đo trên trục. Đọc đủ nhãn và đơn vị.',
 'Biểu đồ cột kép đặt hai cột cho mỗi nhóm để so sánh hai dãy dữ liệu cùng đơn vị.',
 'Liệt kê đầy đủ kết quả có thể của phép thử. Một sự kiện gồm các kết quả thỏa điều kiện xác định.',
 'Xác suất thực nghiệm bằng số lần sự kiện xảy ra chia tổng số lần thử, luôn nằm từ 0 đến 1.'
],
7:[
 'Số hữu tỉ viết được dưới dạng a/b với a, b nguyên và b khác 0. So sánh bằng quy đồng mẫu dương hoặc trục số.',
 'Bốn phép tính hữu tỉ tuân quy tắc phân số và dấu. Chia cho số khác 0 là nhân số nghịch đảo.',
 'Quy tắc lũy thừa cùng cơ số áp dụng cho hữu tỉ; (a/b)ⁿ = aⁿ/bⁿ với b ≠ 0.',
 'Tính theo ngoặc, lũy thừa, nhân chia, cộng trừ. Khi chuyển một hạng tử qua vế kia phải đổi dấu.',
 'Số thập phân vô hạn tuần hoàn có nhóm chữ số lặp mãi; số hữu tỉ có biểu diễn thập phân hữu hạn hoặc vô hạn tuần hoàn.',
 'Căn bậc hai số học của a ≥ 0 là số không âm có bình phương bằng a. Số vô tỉ có thập phân vô hạn không tuần hoàn.',
 'Số thực gồm số hữu tỉ và vô tỉ. Giá trị tuyệt đối là khoảng cách tới 0 nên luôn không âm.',
 'Hai góc đối đỉnh bằng nhau; hai góc kề bù có tổng 180°. Tia phân giác chia góc thành hai góc bằng nhau.',
 'Hai đường thẳng song song khi một cát tuyến tạo cặp góc so le trong hoặc đồng vị bằng nhau.',
 'Qua một điểm ngoài đường thẳng có duy nhất một đường thẳng song song. Các góc đồng vị bằng nhau và trong cùng phía bù nhau.',
 'Định lí gồm giả thiết và kết luận. Chứng minh dùng các điều đã biết để suy ra kết luận, không chỉ dựa hình vẽ.',
 'Tổng ba góc tam giác bằng 180°. Trong tam giác vuông, hai góc nhọn phụ nhau.',
 'Hai tam giác bằng nhau có cạnh góc tương ứng bằng nhau. Trường hợp c.c.c dùng ba cặp cạnh bằng nhau.',
 'c.g.c dùng hai cạnh và góc xen giữa bằng nhau. g.c.g dùng một cạnh và hai góc kề cạnh bằng nhau.',
 'Tam giác vuông có thể bằng nhau theo hai cạnh góc vuông, cạnh huyền–cạnh góc vuông hoặc cạnh huyền–góc nhọn tương ứng.',
 'Tam giác cân có hai cạnh bên và hai góc đáy bằng nhau. Mọi điểm trên trung trực đoạn thẳng cách đều hai đầu mút.',
 'Dữ liệu số mô tả bằng số, dữ liệu định tính mô tả loại hoặc thuộc tính. Cần chọn cách thu thập phù hợp.',
 'Biểu đồ quạt tròn biểu diễn các phần của tổng. Tỉ lệ p% tương ứng góc 3,6p độ.',
 'Biểu đồ đoạn thẳng biểu diễn biến động theo thời gian. Đọc cặp tọa độ, so sánh mức tăng giảm giữa các mốc.',
 'Tỉ lệ thức a/b = c/d với b,d khác 0 tương đương ad = bc. Dùng tích chéo tìm số chưa biết.',
 'Nếu a/b = c/d thì bằng (a + c)/(b + d) khi mẫu hợp lệ. Kết hợp tổng hoặc hiệu để tìm các số.',
 'Hai đại lượng tỉ lệ thuận có y = kx với k khác 0. Tỉ số y/x không đổi.',
 'Hai đại lượng tỉ lệ nghịch có y = a/x với a khác 0. Tích xy không đổi.',
 'Biểu thức đại số kết hợp số biến và phép toán. Tính giá trị bằng thay biến rồi tính đúng thứ tự.',
 'Đa thức một biến là tổng các đơn thức cùng biến. Thu gọn trước khi xác định bậc và hệ số cao nhất.',
 'Cộng trừ đa thức bằng nhóm hạng tử cùng bậc. Khi trừ một đa thức phải đổi dấu mọi hạng tử của nó.',
 'Nhân từng hạng tử của đa thức này với từng hạng tử của đa thức kia rồi thu gọn.',
 'Chia đa thức theo bậc từ cao xuống thấp. Khi chia hết có đa thức bị chia bằng tích đa thức chia và thương.',
 'Biến cố chắc chắn luôn xảy ra. Biến cố không thể là biến cố không bao giờ xảy ra. Biến cố ngẫu nhiên có thể xảy ra hoặc không.',
 'Trong mô hình đồng khả năng, xác suất bằng số kết quả thuận lợi chia tổng số kết quả có thể.',
 'Trong một tam giác, cạnh lớn hơn đối diện góc lớn hơn và ngược lại.',
 'Đường vuông góc từ một điểm đến một đường thẳng ngắn hơn mọi đường xiên từ điểm đó tới đường thẳng.',
 'Ba độ dài tạo tam giác khi mỗi cạnh nhỏ hơn tổng và lớn hơn hiệu hai cạnh kia.',
 'Ba trung tuyến đồng quy tại trọng tâm, chia mỗi trung tuyến theo tỉ lệ 2:1 từ đỉnh. Ba phân giác đồng quy tại điểm cách đều ba cạnh.',
 'Ba trung trực đồng quy tại điểm cách đều ba đỉnh. Ba đường cao đồng quy tại trực tâm.',
 'Hộp chữ nhật có V = abc và Sxq = 2(a + b)h. Lập phương cạnh a có V = a³ và Stp = 6a².',
 'Lăng trụ đứng có hai đáy bằng nhau song song, mặt bên chữ nhật. V = Sđáy × h và Sxq = chu vi đáy × h.'
]};
const advancedMethods={
8:[
 'Đơn thức là tích một số với các biến có số mũ nguyên không âm. Bậc bằng tổng số mũ của các biến sau thu gọn.',
 'Đa thức là tổng các đơn thức. Thu gọn hạng tử đồng dạng; bậc đa thức là bậc lớn nhất của hạng tử khác 0.',
 'Cộng trừ đa thức bằng gộp hạng tử đồng dạng và đổi dấu đúng khi bỏ ngoặc sau dấu trừ.',
 'Dùng tính phân phối, nhân từng hạng tử rồi cộng các tích và thu gọn.',
 'Chia từng hạng tử cho đơn thức chia; mỗi biến trong số chia cần có số mũ không lớn hơn ở từng hạng tử bị chia.',
 'a² − b² = (a − b)(a + b); (a ± b)² = a² ± 2ab + b². Dùng các công thức để khai triển, tính nhanh và nhận dạng nhân tử.',
 '(a ± b)³ = a³ ± 3a²b + 3ab² ± b³. Chú ý dấu của hạng tử b³ và hạng tử a²b.',
 'a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²).',
 'Phân tích thành nhân tử bằng đặt nhân tử chung, dùng hằng đẳng thức hoặc nhóm hạng tử; có thể phối hợp các cách.',
 'Tứ giác có bốn cạnh bốn đỉnh; tổng bốn góc trong bằng 360°. Muốn tìm một góc còn thiếu, lấy 360° trừ tổng ba góc đã biết.',
 'Hình thang cân có hai góc kề một đáy bằng nhau và hai đường chéo bằng nhau.',
 'Hình bình hành có hai cặp cạnh đối song song, các cạnh đối bằng nhau và đường chéo cắt nhau tại trung điểm.',
 'Hình chữ nhật là hình bình hành có một góc vuông, có hai đường chéo bằng nhau.',
 'Hình thoi có bốn cạnh bằng nhau và đường chéo vuông góc. Hình vuông vừa là hình chữ nhật vừa là hình thoi.',
 'Đường thẳng song song một cạnh tam giác cắt hai cạnh còn lại tạo các đoạn tương ứng tỉ lệ; định lí đảo dùng để chứng minh song song.',
 'Đường trung bình nối trung điểm hai cạnh tam giác, song song cạnh thứ ba và bằng nửa cạnh đó.',
 'Phân giác trong AD của tam giác ABC cho BD/DC = AB/AC. Chọn đúng cạnh kề góc được chia.',
 'Phân biệt dữ liệu số và định tính, kiểm tra tính hợp lí và tính đại diện của cách thu thập.',
 'Chọn biểu đồ cột để so sánh, đoạn thẳng để theo dõi biến động, quạt tròn để thể hiện cơ cấu.',
 'Phân tích bảng và biểu đồ qua tổng chênh lệch tỉ lệ và xu thế; kết luận trong phạm vi dữ liệu.',
 'Phân thức A/B xác định khi B khác 0. Giá trị phân thức được tính bằng thay biến thỏa điều kiện.',
 'Nhân hoặc chia cả tử và mẫu cùng đa thức khác 0 giữ giá trị phân thức ở miền xác định; cần giữ điều kiện ban đầu.',
 'Quy đồng mẫu rồi cộng trừ tử số, giữ mẫu chung và rút gọn nếu được.',
 'Nhân tử với tử và mẫu với mẫu; chia bằng nhân nghịch đảo, phân thức chia phải khác 0.',
 'Phương trình ax + b = 0, a khác 0 có nghiệm x = −b/a. Biến đổi tương đương phải thực hiện đúng ở hai vế.',
 'Chọn ẩn và điều kiện, biểu diễn đại lượng, lập và giải phương trình, kiểm tra nghiệm với điều kiện bài toán.',
 'Hàm số gán mỗi giá trị x đúng một giá trị y. Điểm (x;y) thuộc đồ thị khi tọa độ thỏa công thức.',
 'Hàm số y = ax + b, a khác 0 có đồ thị đường thẳng. Dùng hai điểm phân biệt để vẽ.',
 'Hệ số góc của y = ax + b là a. Hai đường thẳng có cùng a khác b thì song song.',
 'Liệt kê không gian mẫu rồi chọn các kết quả thỏa biến cố để tránh thiếu hoặc đếm lặp.',
 'Với các kết quả đồng khả năng, P(A) = số kết quả thuận lợi / tổng số kết quả có thể.',
 'Khi số lần thử tăng, xác suất thực nghiệm thường gần xác suất lí thuyết hơn; có thể dùng để ước lượng thực tế.',
 'Tam giác đồng dạng có góc tương ứng bằng nhau và cạnh tương ứng tỉ lệ; chu vi tỉ lệ k, diện tích tỉ lệ k².',
 'Các dấu hiệu đồng dạng là góc–góc, cạnh–cạnh–cạnh và cạnh–góc–cạnh với góc xen giữa.',
 'Trong tam giác vuông c² = a² + b², c là cạnh huyền. Định lí đảo dùng để nhận biết tam giác vuông.',
 'Tam giác vuông đồng dạng khi có một góc nhọn bằng nhau hoặc hai cặp cạnh phù hợp tỉ lệ.',
 'Hình đồng dạng có cùng hình dạng và kích thước tỉ lệ. Phép phóng to thu nhỏ giữ các góc và tỉ lệ độ dài.',
 'Chóp tam giác đều có đáy tam giác đều, chân đường cao ở tâm đáy. V = Sđáyh/3 và Sxq = nửa chu vi đáy × trung đoạn.',
 'Chóp tứ giác đều có đáy vuông, các mặt bên tam giác cân bằng nhau. Phân biệt chiều cao đứng và trung đoạn.'
],
9:[
 'Phương trình ax + by = c có a,b không đồng thời bằng 0. Nghiệm hệ là cặp thỏa đồng thời mọi phương trình.',
 'Giải hệ bằng thế hoặc cộng đại số để khử một ẩn, rồi thế lại tìm ẩn còn lại và kiểm tra.',
 'Chọn hai ẩn có điều kiện, lập hai phương trình từ dữ kiện độc lập, giải hệ rồi đối chiếu thực tế.',
 'Đưa phương trình tích về từng thừa số bằng 0. Phương trình chứa mẫu cần điều kiện mẫu khác 0 trước quy đồng.',
 'Cộng cùng số giữ chiều bất đẳng thức; nhân số dương giữ chiều, nhân số âm đổi chiều.',
 'Giải bất phương trình bậc nhất bằng chuyển vế và chia hệ số; chia số âm phải đổi chiều dấu.',
 '√A xác định khi A ≥ 0 và luôn không âm; √(A²) = |A|. Số a > 0 có hai căn bậc hai trái dấu.',
 '√(AB) = √A√B với A,B ≥ 0; √(A/B) = √A/√B với A ≥ 0, B > 0. Kiểm tra điều kiện các biểu thức trước khi áp dụng khai căn.',
 'Đưa thừa số bình phương ra ngoài căn, gộp căn đồng dạng và trục căn ở mẫu với điều kiện xác định.',
 'Căn bậc ba của a là số x thỏa x³ = a, xác định với mọi số thực và giữ dấu của a.',
 'sin = đối/huyền, cos = kề/huyền, tan = đối/kề, cot = kề/đối trong tam giác vuông với góc nhọn đang xét.',
 'Cạnh góc vuông bằng cạnh huyền nhân sin góc đối hoặc cos góc kề; cũng bằng cạnh kia nhân tan góc đối.',
 'Đường tròn tâm O bán kính R gồm điểm cách O đúng R. Đường kính bằng 2R, các bán kính bằng nhau.',
 'Trong cùng đường tròn, cung nhỏ bằng nhau tương ứng dây bằng nhau; đường kính vuông góc dây đi qua trung điểm dây.',
 'Độ dài cung n° là πRn/180. Diện tích quạt là πR²n/360. Vành khuyên là π(R² − r²).',
 'So sánh khoảng cách tâm đến đường thẳng d với R: d < R cắt hai điểm, d = R tiếp xúc, d > R không giao.',
 'So sánh khoảng cách hai tâm với tổng và hiệu hai bán kính để xác định cắt, tiếp xúc hoặc không giao.',
 'Đồ thị y = ax² là parabol đối xứng qua Oy, đỉnh O; a > 0 mở lên và a < 0 mở xuống.',
 'Phương trình ax² + bx + c = 0, a ≠ 0 có Δ = b² − 4ac. Δ dương có hai nghiệm, bằng 0 có nghiệm kép, âm không có nghiệm thực.',
 'Nếu có nghiệm x₁,x₂ thì x₁ + x₂ = −b/a và x₁x₂ = c/a. Dùng tổng tích để tìm hai số.',
 'Chọn ẩn có điều kiện và lập phương trình từ quan hệ thực tế; loại nghiệm không thỏa điều kiện.',
 'Tần số là số lần giá trị xuất hiện; tổng các tần số bằng số quan sát. Biểu đồ tần số thể hiện số lượng.',
 'Tần số tương đối là tần số chia tổng số quan sát, có thể viết theo phần trăm; tổng bằng 100%.',
 'Ghép nhóm dữ liệu theo các khoảng không chồng lấn. Tần số nhóm đếm các giá trị thuộc đúng khoảng quy định.',
 'Không gian mẫu là tập mọi kết quả có thể của phép thử ngẫu nhiên; liệt kê không thiếu và không trùng.',
 'Với kết quả đồng khả năng, xác suất biến cố bằng số kết quả thuận lợi chia số phần tử không gian mẫu.',
 'Góc nội tiếp bằng nửa số đo cung bị chắn. Các góc nội tiếp chắn cùng cung bằng nhau.',
 'Tâm ngoại tiếp là giao trung trực và cách đều ba đỉnh. Tâm nội tiếp là giao phân giác và cách đều ba cạnh.',
 'Tứ giác nội tiếp có hai góc đối bù nhau. Có thể dùng điều kiện này để nhận biết tứ giác nội tiếp.',
 'Đa giác đều có các cạnh và các góc bằng nhau. Góc ở tâm giữa hai đỉnh liên tiếp bằng 360°/n.',
 'Hình trụ có V = πr²h, Sxq = 2πrh. Hình nón có V = πr²h/3, Sxq = πrl với l là đường sinh.',
 'Hình cầu bán kính R có diện tích mặt cầu 4πR² và thể tích 4πR³/3. Mặt cắt qua tâm là hình tròn lớn.'
]};
Object.assign(mathMethods,advancedMethods);

replaceMath(7,11,[
 ['Trong định lí «Hai góc đối đỉnh thì bằng nhau», giả thiết là gì?','Hai góc đối đỉnh','Hai góc bằng nhau','Hai góc kề nhau'],
 ['Trong định lí «Hai góc đối đỉnh thì bằng nhau», kết luận là gì?','Hai góc bằng nhau','Hai góc kề nhau','Hai góc bất kì'],
 ['Một hình vẽ riêng lẻ có đủ chứng minh định lí cho mọi trường hợp không?','Không','Có','Chỉ cần hình đẹp'],
 ['Trong định lí về tổng góc tam giác, giả thiết yêu cầu gì?','Ba góc là ba góc trong của một tam giác','Ba góc bất kì','Ba góc đều nhọn'],
 ['Để bác bỏ phát biểu «Mọi số nguyên tố đều lẻ», ví dụ nào phù hợp?','Số 2','Số 9','Số 15'],
 ['Phát biểu đảo của «Nếu A thì B» có dạng nào?','Nếu B thì A','Nếu không A thì B','A và B luôn sai'],
 ['Giả thiết thường kí hiệu rút gọn thế nào?','GT','KL','ĐPCM'],
 ['Kết luận thường kí hiệu rút gọn thế nào?','KL','GT','VD'],
 ['Chứng minh định lí cần lập luận dựa vào gì?','Giả thiết và các kiến thức đã biết','Cảm giác hình vẽ','Kết quả mong muốn mà không có lí do'],
 ['Nếu hai đường thẳng cùng vuông góc đường thẳng thứ ba, kết luận đúng là gì?','Chúng song song hoặc trùng nhau','Chúng luôn cắt nhau tại góc nhọn','Chúng vuông góc nhau']
]);
focus(6,37,[['Góc xOy = 120°, Oz nằm trong góc và xOz = 35°. zOy bằng bao nhiêu?','85°','155°','95°'],['Thước đo góc thường chia theo đơn vị nào?','Độ','Centimet','Kilogram'],['Khi đo góc, tâm thước đặt tại đâu?','Đỉnh góc','Trung điểm một cạnh','Điểm bất kì trong góc']]);
focus(6,38,[['Dữ liệu «màu mắt» thuộc loại nào?','Không phải số','Số tự nhiên','Số thập phân'],['Nguồn nào là dữ liệu đo trực tiếp chiều dài lớp học?','Kết quả dùng thước đo','Bài đăng đoán trên mạng','Số học sinh của lớp'],['Vì sao bảng dữ liệu cân nặng cần ghi đơn vị?','Để hiểu và so sánh đúng giá trị','Để số luôn lớn hơn','Để bỏ qua sai số']]);
focus(6,39,[['Một hình ngôi sao biểu thị 4 quyển. 3 ngôi sao và nửa ngôi sao biểu thị bao nhiêu quyển?','14 quyển','12 quyển','16 quyển'],['Chú giải biểu đồ tranh cho biết gì?','Giá trị ứng với mỗi biểu tượng','Tên tất cả học sinh','Chiều cao cột'],['Tổng số lượng trong bảng 4, 6, 10 bằng bao nhiêu?','20','10','16']]);
focus(6,40,[['Cột cao nhất trong biểu đồ số sách cho biết gì?','Nhóm có nhiều sách nhất','Nhóm có ít sách nhất','Nhóm có tên dài nhất'],['Trục số lượng bắt đầu từ 10 thay vì 0 có thể gây điều gì?','Làm chênh lệch trông lớn hơn thực tế','Thay đổi dữ liệu gốc','Làm mọi cột bằng nhau'],['Dãy cột 8, 12, 10 có tổng bằng bao nhiêu?','30','20','22']]);
focus(6,41,[['Biểu đồ cột kép hữu ích nhất khi nào?','So sánh hai dãy số lượng theo cùng nhóm','Mô tả một góc','Đo chính xác chiều dài bàn'],['Hai cột của nhóm A là 12 và 18. Chênh lệch bằng bao nhiêu?','6','30','3'],['Chú giải màu trong biểu đồ cột kép giúp gì?','Phân biệt hai dãy dữ liệu','Thay thế thang đo','Thay đổi tổng số']]);
focus(6,42,[['Gieo xúc xắc sáu mặt. Sự kiện nào không thể?','Xuất hiện số 7','Xuất hiện số chẵn','Xuất hiện số nhỏ hơn 5'],['Tung đồng xu có những kết quả nào?','Sấp hoặc ngửa','Một đến sáu','Đỏ hoặc xanh hoặc vàng'],['Rút thẻ số 1 đến 5. Sự kiện «số chẵn» gồm kết quả nào?','2 và 4','1 và 3 và 5','Chỉ 2']]);
focus(6,43,[['Tung 50 lần được 28 lần ngửa. Xác suất thực nghiệm sấp bằng bao nhiêu?','22/50','28/50','1/50'],['Xác suất thực nghiệm có thể lớn hơn 1 không?','Không','Có nếu thử nhiều','Có nếu sự kiện chắc chắn'],['Thử 20 lần mà sự kiện không xảy ra. Xác suất thực nghiệm bằng bao nhiêu?','0','1','20']]);
focus(7,5,[['Chu kì của 0,(123) là nhóm chữ số nào?','123','12','23'],['Số 0,5 thuộc dạng thập phân nào?','Hữu hạn','Vô hạn không tuần hoàn','Vô hạn tuần hoàn với chu kì 5'],['1/3 có biểu diễn thập phân nào?','0,(3)','0,3 chính xác','0,13']]);
focus(7,7,[['Số thực nào nhỏ nhất trong −√2, 0, 1?','−√2','0','1'],['Mọi số hữu tỉ có phải số thực không?','Có','Không','Chỉ số nguyên'],['Nếu |x| = 3 thì x nhận những giá trị nào?','3 hoặc −3','Chỉ 3','Chỉ −3']]);
focus(7,9,[['Hai góc đồng vị bằng nhau có giúp chứng minh hai đường thẳng song song không?','Có','Không bao giờ','Chỉ khi đều vuông'],['Hai góc trong cùng phía bù nhau thì hai đường bị cắt thế nào?','Song song','Vuông góc','Trùng với cát tuyến'],['Hai đường thẳng cùng vuông góc đường d và phân biệt thì thế nào?','Song song','Cắt nhau tại góc 45°','Không thể tồn tại']]);
focus(7,17,[['«Mức độ thích: thích, bình thường, không thích» thuộc dạng dữ liệu nào?','Định tính có thứ tự','Định lượng liên tục','Chỉ là số tự nhiên'],['Khảo sát môn yêu thích nên hỏi ai để đại diện cả lớp?','Toàn bộ lớp hoặc mẫu chọn hợp lí','Chỉ bạn cùng bàn','Chỉ các bạn thích toán'],['Dữ liệu chiều cao 1800 cm của học sinh có cần kiểm tra không?','Có vì bất hợp lí','Không bao giờ','Chỉ cần đổi tên']]);
focus(7,18,[['Hình quạt 90° ứng với bao nhiêu phần trăm toàn hình tròn?','25%','90%','50%'],['Tổng các tỉ lệ phần trăm trong biểu đồ cơ cấu đầy đủ bằng bao nhiêu?','100%','360%','50%'],['Nhóm 12 người trong tổng 40 người có góc quạt bao nhiêu?','108°','120°','30°']]);
focus(7,19,[['Đường biểu diễn đi xuống từ trái sang phải cho biết đại lượng thế nào?','Giảm trong khoảng đang xét','Tăng liên tục','Không đổi'],['Đoạn nằm ngang biểu thị điều gì?','Giá trị không đổi giữa các mốc','Không có dữ liệu','Giá trị bằng 0'],['Số lượng tăng từ 20 lên 25 rồi xuống 22. Từ đầu đến cuối tăng bao nhiêu?','2','5','3']]);
focus(7,20,[['Từ 2/3 = 4/6 có đẳng thức tích chéo nào?','2 × 6 = 3 × 4','2 × 4 = 3 × 6','2 + 6 = 3 + 4'],['Tìm x: 3/x = 6/10.','5','20','2'],['Có thể dùng a/b khi b bằng 0 không?','Không','Có nếu a = 0','Luôn được']]);
focus(7,21,[['x/3 = y/5 và y − x = 4. Tìm x.','6','10','12'],['Nếu a/2 = b/3 = k thì a + b bằng gì?','5k','6k','k/5'],['Hai số tỉ lệ 2:3 có tổng 40. Số lớn bằng bao nhiêu?','24','16','20']]);
focus(7,22,[['y = 3x thì khi x tăng gấp đôi, y thế nào?','Gấp đôi','Giảm một nửa','Không đổi'],['Mua 2 kg gạo 30 nghìn, cùng đơn giá thì 5 kg giá bao nhiêu?','75 nghìn','60 nghìn','150 nghìn'],['y tỉ lệ thuận x, y = 12 khi x = 4. Hệ số k bằng bao nhiêu?','3','48','1/3']]);
focus(7,23,[['Cùng công việc, 4 người làm 6 ngày. 8 người cùng năng suất làm mấy ngày?','3','12','6'],['x và y tỉ lệ nghịch, x tăng gấp ba thì y thế nào?','Giảm còn một phần ba','Tăng gấp ba','Không đổi'],['x = 2, y = 9 và xy không đổi. Khi x = 6 thì y bằng bao nhiêu?','3','27','12']]);
focus(7,24,[['Biểu thức chu vi hình chữ nhật cạnh x và y là gì?','2(x + y)','xy','x + y'],['Tính x² + 2x tại x = −2.','0','8','−8'],['Biến trong biểu thức 3a + 5 là kí hiệu nào?','a','3','5']]);
focus(7,27,[['(x + 1)(x − 1) bằng gì?','x² − 1','x² + 1','x² − 2x + 1'],['Bậc của tích hai đa thức khác 0 bậc 2 và 3 là bao nhiêu?','5','6','1'],['Hệ số tự do của (x + 3)(x + 4) bằng bao nhiêu?','12','7','1']]);
focus(7,28,[['(x² − 1) : (x − 1) có thương đa thức nào?','x + 1','x − 1','x² + 1'],['Chia đa thức A cho B khác 0 có dư R thì quan hệ nào đúng?','A = BQ + R','A = B + QR','A = Q/B + R'],['Khi chia đa thức cho đa thức bậc 2, số dư khác 0 có bậc thế nào?','Nhỏ hơn 2','Luôn bằng 2','Lớn hơn 2']]);
focus(7,29,[['Tung xúc xắc sáu mặt, biến cố «số không lớn hơn 6» thuộc loại gì?','Chắc chắn','Không thể','Ngẫu nhiên'],['Tung xúc xắc sáu mặt, biến cố «ra số 8» thuộc loại gì?','Không thể','Chắc chắn','Ngẫu nhiên'],['Tung đồng xu, biến cố «ra mặt ngửa» thuộc loại gì?','Ngẫu nhiên','Chắc chắn','Không thể']]);
focus(7,30,[['Xúc xắc cân đối sáu mặt có xác suất ra số chẵn bao nhiêu?','1/2','1/6','2/3'],['Biến cố chắc chắn có xác suất bao nhiêu?','1','0','1/2'],['Biến cố không thể có xác suất bao nhiêu?','0','1','−1']]);
focus(7,31,[['Tam giác có các cạnh AB = 3, BC = 4, AC = 5. Góc nào lớn nhất?','B','A','C'],['Trong tam giác, cạnh đối diện góc nhỏ nhất có đặc điểm gì?','Ngắn nhất','Dài nhất','Luôn bằng cạnh khác'],['Tam giác ABC có B > C. So sánh AC và AB.','AC > AB','AC < AB','AC = AB']]);
focus(7,32,[['AH vuông góc d tại H, B thuộc d và B khác H. So sánh AH với AB.','AH < AB','AH > AB','AH = AB'],['Khoảng cách từ A thuộc d tới d bằng bao nhiêu?','0','1','Không xác định'],['Đường ngắn nhất nối A ngoài d tới d là gì?','Đoạn vuông góc','Bất kì đường xiên','Đoạn song song d']]);
focus(7,33,[['Ba đoạn 2, 3, 5 có tạo thành tam giác không?','Không vì 2 + 3 = 5','Có vì tổng bằng cạnh lớn','Có vì mọi độ dài đều dương'],['Hai cạnh 4 cm và 7 cm thì cạnh thứ ba x thỏa điều kiện nào?','3 < x < 11','x > 11','0 < x < 3'],['Bộ nào là ba cạnh tam giác?','3; 4; 5','1; 2; 4','2; 2; 4']]);
// Applied tasks replace three of the matching checks in each science lesson.
function apps(g,n,text){const rows=text.split('\n').map(x=>x.split('|'));if(rows.length!==3||rows.some(x=>x.length!==4))throw Error(`applications ${g}/${n}`);[1,3,5].forEach((at,i)=>{scienceSpecs[g][n-1].rows[at]=rows[i];});}
apps(6,1,`Một bạn nghiên cứu vì sao sắt bị gỉ. Lĩnh vực nào phù hợp nhất?|Hóa học|Thiên văn học|Âm nhạc
Một nhóm theo dõi cây đậu cao thêm mỗi ngày. Họ đang nghiên cứu đối tượng nào?|Sinh vật và sự sinh trưởng|Vật thể không sống|Chuyển động thiên thể
Xe máy dùng nhiên liệu để chạy có phải vật sống không?|Không, không có các đặc trưng sống như sinh sản tế bào|Có vì chuyển động|Có vì tiêu thụ nhiên liệu`);
apps(6,2,`Một chai hóa chất không có nhãn được tìm thấy trên bàn. Em nên làm gì?|Không dùng và báo giáo viên|Nếm một giọt để nhận biết|Trộn với hóa chất khác
Ống nghiệm đang đun cần hướng miệng về đâu?|Nơi không có người|Mặt mình để nhìn rõ|Bạn đứng cạnh
Bạn làm vỡ cốc thủy tinh. Cách xử lí đúng là gì?|Báo giáo viên, tránh chạm tay trần vào mảnh vỡ|Dùng tay nhặt nhanh|Giấu dưới bàn`);
apps(6,3,`Một chiếc lá nhìn mờ qua kính lúp. Cần làm gì trước?|Điều chỉnh khoảng cách kính tới lá|Đổi màu lá|Ấn mạnh kính lên lá
Muốn xem rõ chân kiến nhưng không cần thấy tế bào, chọn dụng cụ nào?|Kính lúp|Ống đong|Nhiệt kế
Bạn lau kính lúp bằng giấy nhám. Điều gì có thể xảy ra?|Mặt kính bị xước, ảnh kém rõ|Độ phóng đại tăng|Ảnh tự sáng hơn`);
apps(6,4,`Thị kính 10× và vật kính 20× cho độ phóng đại nào?|200 lần|30 lần|2 lần
Ảnh tiêu bản chưa rõ ở vật kính nhỏ. Em cần làm gì?|Điều chỉnh ốc lấy nét theo hướng dẫn|Vặn vật kính ép vào tiêu bản|Tháo thị kính bỏ ra
Muốn nhìn tế bào biểu bì hành thay vì toàn củ hành, chọn gì?|Tiêu bản mỏng dưới kính hiển vi|Toàn củ đặt trên bàn kính|Kính lúp ở xa 2 m`);
apps(6,5,`Cần đo chiều dài sân trường khoảng 30 m. Chọn dụng cụ nào?|Thước cuộn 50 m|Thước kẻ 15 cm|Nhiệt kế
Thước chia vạch 1 mm, đầu vật ở vạch 2 cm và cuối ở 8,4 cm. Vật dài bao nhiêu?|6,4 cm|8,4 cm|10,4 cm
Mắt nhìn xiên vạch thước dễ gây lỗi gì?|Sai lệch khi đọc vạch|Thay đổi chiều dài thật|Thước tự co lại`);
apps(6,6,`Một túi hàng nặng 1,2 kg và túi khác 800 g. Tổng khối lượng bao nhiêu?|2 kg|2,8 kg|1,28 kg
Cân chỉ 20 g khi chưa đặt vật. Trước khi cân cần làm gì?|Chỉnh về 0 hoặc trừ bì theo hướng dẫn|Coi 20 g là khối lượng vật|Tăng vật nặng lên
Muốn cân 3 kg gạo, cân có giới hạn đo 2 kg có phù hợp không?|Không, phải chọn cân giới hạn lớn hơn|Có vì 3 gần 2|Có nếu bấm nhanh`);
apps(6,7,`Bạn chạy bắt đầu lúc 8 giờ 00 phút 10 giây và kết thúc lúc 8 giờ 00 phút 26 giây. Thời gian chạy bao nhiêu?|16 s|36 s|26 s
Ba lần đo thời gian là 10 s, 11 s, 12 s. Giá trị trung bình bao nhiêu?|11 s|10 s|12 s
Bấm đồng hồ chậm sau hiệu lệnh xuất phát làm thời gian đo có xu hướng thế nào?|Ngắn hơn thời gian thật nếu lúc dừng chính xác|Dài hơn chắc chắn|Không ảnh hưởng`);
apps(6,8,`Cần đo nước khoảng 80°C. Nhiệt kế y tế giới hạn 42°C có phù hợp không?|Không, vượt giới hạn đo|Có vì dùng đo nhiệt|Có nếu nhúng lâu
Nhiệt độ tăng từ 25°C lên 32°C là tăng bao nhiêu?|7°C|57°C|−7°C
Khi đo nước, bầu nhiệt kế nên đặt thế nào?|Ngập trong nước và không chạm đáy thành bình|Tì chặt đáy đang đun|Chỉ đặt trên miệng bình`);
apps(6,9,`Một chiếc thìa thép bị uốn cong, chưa tạo chất mới. Đó là biến đổi gì?|Biến đổi vật lí|Biến đổi hóa học|Sinh sản
Đốt tờ giấy tạo tro và khí. Dấu hiệu nào cho thấy biến đổi hóa học?|Tạo chất mới|Tờ giấy đổi vị trí|Không còn hình chữ nhật
Nồi làm bằng nhôm còn tay cầm bằng nhựa. Cách dùng vật liệu này dựa vào gì?|Tính dẫn nhiệt khác nhau|Cả hai luôn dẫn nhiệt giống nhau|Nhựa là kim loại`);
apps(6,10,`Đá trong cốc tan thành nước. Quá trình nào xảy ra?|Nóng chảy|Đông đặc|Ngưng tụ
Giọt nước bám ngoài cốc nước đá chủ yếu từ đâu?|Hơi nước trong không khí ngưng tụ|Nước xuyên qua thành kính|Đá bắn xuyên cốc
Quần áo phơi gió khô nhờ quá trình nào?|Nước bay hơi|Nước đông đặc|Vải nóng chảy`);
apps(6,11,`Úp cốc lên nến đang cháy, một lúc nến tắt. Giải thích phù hợp là gì?|Oxygen trong cốc giảm không đủ duy trì cháy|Nitrogen cháy hết|Sáp biến thành nước
Một phòng kín có nhiều người, cần mở thông gió vì sao?|Bổ sung không khí và giảm CO₂ tích tụ|Làm oxygen biến thành nitrogen|Loại toàn bộ khí nitrogen
Trong 100 L không khí khô bình thường có xấp xỉ bao nhiêu oxygen?|21 L|78 L|1 L`);
apps(6,12,`Muốn làm dây dẫn điện, chọn lõi đồng hay nhựa?|Đồng vì dẫn điện tốt|Nhựa vì dẫn điện tốt hơn|Hai loại đều cách điện
Cần một cửa vừa chắn gió vừa cho ánh sáng qua. Chọn vật liệu nào?|Thủy tinh|Gỗ dày|Thép kín
Thay túi nhựa dùng một lần bằng túi vải dùng nhiều lần có lợi gì?|Giảm lượng chất thải nhựa|Làm nhựa tự biến mất|Tăng khai thác dầu ngay lập tức`);
apps(6,13,`Một nhà máy muốn sản xuất xi măng. Nguyên liệu nào phù hợp?|Đá vôi và đất sét phù hợp|Sữa tươi|Cao su
Thu gom nhôm cũ để luyện lại giúp giảm điều gì?|Nhu cầu khai thác quặng mới|Số nguyên tố trong nhôm|Khả năng tái chế
Cát dùng làm thủy tinh và cốc thủy tinh thành phẩm có vai trò gì?|Cát là nguyên liệu, thủy tinh là vật liệu|Cát là nhiên liệu, thủy tinh là thực phẩm|Cả hai đều là sinh vật`);
apps(6,14,`Đốt than trong phòng kín dễ nguy hiểm vì sao?|Có thể tích tụ CO độc và thiếu oxygen|Than tạo thêm nhiều oxygen|Khí độc chỉ có ngoài trời
Chẻ củi nhỏ trước khi đốt giúp gì?|Tăng diện tích tiếp xúc không khí|Làm củi mất hết năng lượng|Ngăn oxygen tiếp xúc
Bếp gas không dùng cần khóa van để làm gì?|Hạn chế rò khí và cháy nổ|Tăng lượng khí thất thoát|Làm gas thành chất rắn`);
apps(6,15,`Một bữa chỉ gồm cơm trắng thường thiếu gì so với bữa cân đối?|Đạm chất béo vitamin và khoáng đa dạng|Chỉ thiếu tinh bột|Không thiếu gì
Thịt có mùi lạ và đổi màu nên xử lí thế nào?|Không ăn, báo người lớn xử lí phù hợp|Nếm thử để kiểm tra|Trộn gia vị là luôn an toàn
Để thức ăn chín ngoài trời nóng lâu dễ xảy ra gì?|Vi sinh vật phát triển làm hư hỏng|Thức ăn tự tiệt trùng|Chất đạm tự tăng`);
apps(6,16,`Khuấy muối vừa đủ vào nước thấy tan hết. Hỗn hợp thu được là gì?|Dung dịch đồng nhất|Hỗn hợp cát và nước|Chất tinh khiết duy nhất
Lắc dầu và nước rồi để yên thấy hai lớp. Kết luận gì?|Hai chất không hòa tan tốt vào nhau|Dầu đã biến thành nước|Hỗn hợp là một nguyên tố
Thêm đường đến mức còn hạt không tan ở đáy. Điều gì phù hợp?|Lượng đường vượt khả năng hòa tan ở điều kiện đó|Đường không bao giờ tan|Nước không phải dung môi`);
apps(6,17,`Hỗn hợp nước cát muối tan cần thu riêng cát và muối. Trình tự nào đúng?|Lọc lấy cát rồi cô cạn nước lọc lấy muối|Chỉ dùng nam châm|Chỉ gạn dầu
Mạt sắt lẫn vụn gỗ có thể tách bằng gì?|Nam châm|Nhiệt kế|Ống nghe
Lọc nước muối qua giấy lọc có giữ được muối đã tan không?|Không, muối tan đi qua cùng nước|Có, giữ toàn bộ muối|Chỉ khi giấy màu đỏ`);
apps(6,18,`Một sinh vật chỉ có một tế bào vẫn dinh dưỡng và sinh sản. Kết luận nào đúng?|Một tế bào có thể đảm nhiệm hoạt động sống|Mọi sinh vật phải có nhiều cơ quan|Nó không phải vật sống
Da bị trầy rồi liền lại liên quan hoạt động nào?|Tế bào sinh trưởng và phân chia|Tế bào biến thành kim loại|Chỉ do nước bay hơi
Không thấy tế bào bằng mắt thường có chứng minh vật không cấu tạo từ tế bào không?|Không, phần lớn tế bào rất nhỏ|Có trong mọi trường hợp|Có nếu vật màu xanh`);
apps(6,19,`Tế bào lá quang hợp tốt thường có bào quan nào?|Lục lạp|Hồng cầu|Sợi nấm
Một tế bào có nhân rõ và thành tế bào nhưng không có lục lạp có chắc là tế bào động vật không?|Không, tế bào rễ thực vật cũng có thể như vậy|Có vì không có lục lạp|Có vì có thành tế bào
Màng tế bào bị tổn thương có thể ảnh hưởng trực tiếp việc gì?|Kiểm soát chất ra vào tế bào|Đếm số lá cây|Tạo ánh sáng Mặt Trời`);
apps(6,20,`Từ 2 tế bào, mỗi tế bào phân chia 2 lần liên tiếp. Thu được bao nhiêu tế bào?|8|4|16
Một tế bào tăng kích thước nhưng chưa phân chia. Số tế bào thay đổi thế nào?|Không đổi|Gấp đôi|Giảm một nửa
Cây lớn lên nhờ chỉ tế bào to ra hay còn hoạt động nào?|Tế bào còn phân chia tăng số lượng|Chỉ thân hút đất thành gỗ|Không cần tế bào mới`);
apps(6,21,`Tiêu bản hành quá dày khiến nhiều lớp tế bào chồng nhau. Cần cải thiện thế nào?|Lấy lớp biểu bì mỏng hơn|Chồng thêm nhiều lớp|Bỏ nguồn sáng
Quan sát tế bào má không thấy thành tế bào cứng. Điều này phù hợp với gì?|Đặc điểm tế bào động vật|Tế bào không có màng|Mẫu chắc chắn không sống
Để phân biệt hai loại tế bào, nên dựa vào gì?|Cấu trúc thực sự quan sát được|Tên bạn làm tiêu bản|Màu vở ghi`);
apps(6,22,`Trùng giày chết khi tế bào duy nhất bị phá hủy. Vì sao?|Tế bào đó là toàn bộ cơ thể|Nó là cơ thể đa bào|Nó không cần tế bào
Một lá cây gồm rất nhiều tế bào. Cây thuộc loại cơ thể nào?|Đa bào|Đơn bào|Không có tế bào
Robot có thể đi và trả lời nhưng không có tế bào. Có nên coi là sinh vật theo tiêu chí này không?|Không|Có vì chuyển động|Có vì dùng điện`);
apps(6,23,`Nhiều tế bào cơ tim phối hợp tạo mô cơ tim. Đây là chuyển từ cấp nào?|Tế bào đến mô|Cơ quan đến tế bào|Cơ thể đến nguyên tử
Tim và mạch máu cùng vận chuyển máu. Chúng tạo cấp tổ chức nào?|Hệ cơ quan|Một tế bào|Một mô duy nhất
Ở cây, rễ thân lá phối hợp. Cây hoàn chỉnh thuộc cấp nào?|Cơ thể|Mô|Bào quan`);
apps(6,24,`Nhìn qua kính thấy một trùng roi chỉ có một tế bào. Có cần tìm tim của nó không?|Không, nó không có cơ quan đa bào như tim|Có, mọi sinh vật đều có tim|Có, tim luôn màu đỏ
Cây đậu thiếu rễ khỏe dễ thiếu nước. Điều này cho thấy gì?|Các cơ quan phối hợp duy trì cơ thể|Mỗi cơ quan hoàn toàn độc lập|Lá không cần nước
Để mô tả cá an toàn, cách nào phù hợp?|Quan sát cá trong bể mà không làm tổn thương|Để cá lâu trên bàn khô|Chạm mạnh vào mang`);
apps(6,25,`Hai sinh vật cùng chi nhưng khác loài có tên khoa học giống phần nào?|Tên chi|Toàn bộ tên hai phần|Chắc chắn cùng một loài
Một cây và con mèo được xếp vào hai giới khác nhau chủ yếu do đâu?|Khác đặc điểm cấu tạo và dinh dưỡng|Khác nơi chụp ảnh|Khác tên người quan sát
Muốn tìm loài trong nhóm sinh vật, nên so sánh gì?|Đặc điểm phân loại ổn định|Chỉ kích thước ảnh in|Chỉ sở thích của người xem`);
apps(6,26,`Khóa bước 1 chia «có cánh/không cánh». Con kiến thợ không cánh cần theo nhánh nào?|Không cánh|Có cánh|Cả hai cùng lúc
Hai nhánh «màu đẹp/màu xấu» có phù hợp làm khóa không?|Không, tiêu chí chủ quan khó thống nhất|Có vì dễ khen|Có nếu người dùng thích
Khóa cho kết quả khác mẫu quan sát. Cần làm gì?|Kiểm tra lại đặc điểm và đường lựa chọn|Tự đổi tên loài theo ý thích|Bỏ qua mọi đặc điểm`);
apps(6,27,`Để sữa ấm với men lactic đúng quy trình có thể thu sản phẩm nào?|Sữa chua|Kim loại|Tinh thể muối
Thức ăn chưa che đậy dễ nhiễm vi khuẩn. Biện pháp nào phù hợp?|Che đậy và bảo quản đúng cách|Để gần rác|Nếm thử thường xuyên
Vi khuẩn tăng số lượng nhanh trong điều kiện phù hợp là nhờ gì?|Phân đôi liên tiếp|Mọc thêm chân|Biến thành virus`);
apps(6,28,`Men cho vào sữa đang sôi có thể khiến mẻ ủ không chua vì sao?|Vi khuẩn men bị nhiệt làm chết|Nhiệt cao tạo thêm đường vô hạn|Men biến thành thủy tinh
Hai mẻ cùng thành phần, một mẻ có men một mẻ không. Mẻ không men dùng làm gì?|Đối chứng|Nguồn nhiệt|Thuốc thử tinh bột
Mẻ sữa chua có mốc lạ nên làm gì?|Không ăn và xử lí vệ sinh|Khuấy mốc vào ăn|Chỉ thêm đường là an toàn`);
apps(6,29,`Kháng sinh có diệt được mọi virus gây cảm không?|Không, kháng sinh không phải thuốc trị mọi virus|Có vì virus là vi khuẩn|Có nếu tự tăng liều
Virus được đặt trong nước dinh dưỡng không có tế bào sống có tự nhân lên không?|Không|Có như mọi vi khuẩn|Có nếu bình lớn
Tiêm vaccine trước khi mắc một bệnh phù hợp nhằm mục đích gì?|Tạo khả năng phòng bệnh đặc hiệu|Chữa mọi bệnh ngay lập tức|Thay thế hoàn toàn vệ sinh`);
apps(6,30,`Thấy sinh vật đơn bào di chuyển bằng chân giả, phù hợp nhất với nhóm nào?|Trùng biến hình|Trùng giày|Cây thông
Mắc màn khi ngủ giúp giảm nguy cơ bệnh nào liên quan nguyên sinh vật?|Sốt rét|Gãy xương|Cận thị
Một tế bào có lục lạp và roi bơi có thể là gì?|Trùng roi xanh|Virus cúm|Nấm rơm`);
apps(6,31,`Mẫu nước quá dày khiến hình ảnh khó quan sát. Cách sửa nào phù hợp?|Nhỏ giọt mỏng hơn và đậy lá kính|Đổ cả bình lên bàn kính|Tắt mọi nguồn sáng
Chưa thấy sinh vật ở vùng đầu tiên của tiêu bản. Cần làm gì?|Di chuyển tiêu bản có kiểm soát để tìm vùng khác|Kết luận nước không có sinh vật|Dùng tay chọc vật kính
Quan sát một tế bào có lông bơi quanh thân giúp suy luận gì?|Có thể là trùng giày|Chắc chắn là cây lúa|Chắc chắn là virus`);
apps(6,32,`Bánh mì mốc dù chỉ một góc nên xử lí thế nào?|Không dùng làm thực phẩm|Cắt mốc rồi luôn an toàn|Phơi nắng là chắc chắn hết độc
Nấm men làm bột bánh nở do tạo khí nào khi lên men?|Carbon dioxide|Oxygen tinh khiết|Nitrogen mới
Nấm không quang hợp nên cần lấy chất hữu cơ từ đâu?|Nguồn hữu cơ trong môi trường hoặc sinh vật khác|Chỉ ánh sáng|Đá khô nguyên chất`);
apps(6,33,`Quan sát nấm lạ ở rừng có màu đẹp. Có thể xác định ăn được chỉ bằng màu không?|Không|Có nếu màu trắng|Có nếu có côn trùng đậu
Mẫu nấm mốc cần đựng kín khi không quan sát vì sao?|Hạn chế phát tán bào tử|Để nấm phát sáng|Để tăng oxygen ngoài phòng
Vẽ mũ nấm và cuống từ mẫu thật giúp thực hiện kĩ năng nào?|Quan sát và mô tả cấu tạo|Đo tốc độ ánh sáng|Cân bằng phản ứng`);
apps(6,34,`Cây có hoa và quả chứa hạt được xếp nhóm nào?|Hạt kín|Rêu|Hạt trần
Lá dương xỉ có túi bào tử mặt dưới. Điều này liên quan hoạt động nào?|Sinh sản bằng bào tử|Tạo quả|Nuôi con bằng sữa
Phá rừng trên sườn dốc làm nguy cơ gì tăng?|Xói mòn và sạt lở đất|Đất luôn màu mỡ hơn|Tất cả loài đều tăng`);
apps(6,35,`Mẫu cây nhỏ ưa ẩm không có rễ thật, sinh sản bằng bào tử phù hợp nhóm nào?|Rêu|Hạt kín|Hạt trần
Quan sát cây thông có nón nhưng không có quả thật. Xếp nhóm nào?|Hạt trần|Hạt kín|Nấm
Để phân biệt rêu và dương xỉ, đặc điểm nào có ích?|Dương xỉ có mạch dẫn và rễ thật|Cả hai luôn có hoa|Rêu có quả to`);
apps(6,36,`Một động vật có sáu chân và ba phần đầu ngực bụng. Xếp nhóm nào?|Côn trùng|Thú|Cá
Cá voi sống trong nước nhưng nuôi con bằng sữa. Nó thuộc nhóm nào?|Thú|Cá xương|Lưỡng cư
Con vật có lông vũ và đẻ trứng phù hợp nhóm nào?|Chim|Bò sát|Giun đốt`);
apps(6,37,`Gặp rắn chưa biết loài khi khảo sát. Cách xử lí phù hợp?|Giữ khoảng cách và báo người hướng dẫn|Bắt bằng tay để xem răng|Chọc cho rắn di chuyển
Đếm các đôi chân của nhện thấy bốn đôi. Nhện có phải côn trùng không?|Không, côn trùng có ba đôi chân|Có vì đều nhỏ|Có vì đều bò
Chụp ảnh và ghi vị trí con chim giúp ích gì?|Nhận diện và lưu bằng chứng khảo sát|Chứng minh mọi chim cùng loài|Thay thế mọi dữ liệu số lượng`);
apps(6,38,`Một khu rừng chỉ còn một loài cây trồng thay nhiều loài trước đó. Đa dạng loài thay đổi thế nào?|Giảm|Tăng chắc chắn|Không thay đổi
Bảo vệ một loài chim nhưng phá hết nơi làm tổ có hiệu quả bền vững không?|Không, cần bảo vệ cả sinh cảnh|Có vì chỉ cần cấm bắt|Có nếu đổi tên rừng
Mua thú rừng quý hiếm để thả tự phát có phải luôn là cách bảo tồn tốt không?|Không, cần xử lí theo chuyên môn và quy định|Có trong mọi trường hợp|Có vì thú nào cũng sống ở mọi nơi`);
apps(6,39,`Hai nhóm khảo sát khác giờ khác diện tích mà so tổng số loài trực tiếp có hạn chế gì?|Điều kiện và phạm vi không tương đương|Số liệu tự trở thành giống nhau|Không cần ghi thời gian
Không gặp ếch trong một lần khảo sát có chứng minh nơi đó không có ếch không?|Không|Có tuyệt đối|Có nếu trời sáng
Một nhóm ghi tên loài không chắc chắn. Cách báo cáo phù hợp?|Đánh dấu chưa xác định và lưu ảnh để kiểm tra|Bịa tên nghe hợp lí|Xóa toàn bộ dữ liệu khác`);
apps(6,40,`Thủ môn bắt bóng khiến bóng dừng. Lực đã làm gì?|Thay đổi chuyển động|Chỉ đổi màu bóng|Tạo thêm khối lượng
Bóp miếng bọt biển làm nó lõm. Đây là tác dụng nào của lực?|Biến dạng|Bay hơi|Quang hợp
Một lực có thể vừa đổi chuyển động vừa làm biến dạng không?|Có, như đá bóng|Không bao giờ|Chỉ với vật sống`);
apps(6,41,`Tỉ xích 1 cm ứng 5 N. Lực 15 N biểu diễn dài bao nhiêu?|3 cm|15 cm|5 cm
Lực kéo xe sang phải phải có mũi tên theo chiều nào?|Sang phải|Sang trái|Luôn hướng lên
Hai mũi tên cùng chiều cùng tỉ xích, dài 2 cm và 4 cm. Lực thứ hai thế nào?|Gấp đôi lực thứ nhất|Bằng lực thứ nhất|Bằng một nửa`);
apps(6,42,`Lò xo tự nhiên 12 cm, treo vật dài 15 cm. Độ dãn bao nhiêu?|3 cm|15 cm|27 cm
Treo 1 quả nặng dãn 2 cm, treo 2 quả giống nhau trong giới hạn đàn hồi dãn khoảng bao nhiêu?|4 cm|1 cm|2 cm
Kéo quá giới hạn rồi bỏ tay, lò xo không về cũ. Điều gì xảy ra?|Biến dạng không còn đàn hồi hoàn toàn|Năng lượng tự mất hết|Lò xo biến thành khí`);
apps(6,43,`Lấy g xấp xỉ 10 N/kg, vật 0,5 kg có trọng lượng bao nhiêu?|5 N|50 N|0,05 N
Quả táo rơi xuống đất cho thấy lực nào tác dụng?|Trọng lực|Chỉ lực điện|Chỉ lực từ
Đưa vật lên Mặt Trăng, khối lượng và trọng lượng có nhất thiết cùng không đổi không?|Không, khối lượng giữ còn trọng lượng thay đổi|Cả hai luôn bằng 0|Trọng lượng luôn bằng khối lượng`);
apps(6,44,`Đi giày đế có rãnh trên đường ướt nhằm làm gì?|Tăng khả năng bám và giảm trượt|Loại bỏ mọi ma sát|Tăng tốc độ tự động
Tra dầu xích xe giúp giảm loại tác động nào?|Ma sát không có ích|Trọng lực|Lực hấp dẫn giữa Trái Đất và xe
Đẩy tủ nhẹ mà tủ chưa trượt có thể do lực nào cân bằng lực đẩy?|Ma sát nghỉ|Ma sát lăn chắc chắn|Lực cản nước`);
apps(6,45,`Hai miếng bìa cùng vật liệu kéo trong nước, miếng quay cạnh mỏng về phía trước thường thế nào?|Gặp lực cản nhỏ hơn|Gặp lực cản lớn hơn chắc chắn|Không có lực cản nào
Người bơi tăng diện tích bàn tay khi quạt nước giúp gì?|Tăng tác dụng đẩy nước|Giảm mọi tương tác với nước|Tạo thêm trọng lượng
Muốn so lực cản theo hình dạng cần giữ yếu tố nào giống nhau?|Tốc độ và môi trường nước|Chỉ màu bể|Tên người đo`);
apps(6,46,`Tay đẩy xe làm xe nhanh lên. Năng lượng truyền chủ yếu bằng cách nào?|Thực hiện công của lực|Chỉ phát sáng|Chỉ phản xạ âm
Cốc nước lạnh ấm dần trong phòng. Năng lượng truyền từ đâu?|Môi trường ấm hơn vào nước|Nước tự tạo năng lượng|Nước sang môi trường lạnh hơn
Một quả bóng làm lò xo nén lại chứng tỏ bóng có gì?|Năng lượng gây biến đổi|Không có tương tác|Chỉ có màu sắc`);
apps(6,47,`Cuốn sách nằm trên giá cao có thể rơi làm vật khác chuyển động. Nó có gì?|Thế năng hấp dẫn|Chỉ quang năng|Chỉ điện năng
Dây cung kéo căng tích trữ dạng năng lượng nào?|Thế năng đàn hồi|Năng lượng hạt nhân chủ yếu|Chỉ âm năng
Xe đạp đang chạy có năng lượng gắn trực tiếp với chuyển động nào?|Động năng|Hóa năng trong khung xe|Quang năng`);
apps(6,48,`Đạp xe làm máy phát nhỏ thắp sáng đèn. Chuỗi chuyển hóa nào phù hợp?|Cơ năng → điện năng → quang năng và nhiệt|Quang năng → hóa năng → cơ năng|Điện năng tự sinh từ không có gì
Ấm điện làm nước nóng lên. Phần chuyển hóa có ích là gì?|Điện năng thành nhiệt năng nước|Nhiệt thành điện tích mới|Nước thành oxygen
Khi bóng rơi không cản không khí, thế năng giảm thì động năng thế nào?|Tăng|Giảm cùng tốc độ|Luôn bằng 0`);
apps(6,49,`Quạt chạy làm không khí chuyển động nhưng mô-tơ nóng. Phần nhiệt đó thường được xem là gì?|Năng lượng hao phí đối với mục đích làm mát|Năng lượng tự biến mất|Năng lượng không có nguồn
Bôi trơn máy để giảm nóng do ma sát có thể giúp gì?|Giảm hao phí và tăng hiệu quả|Tạo năng lượng vô hạn|Loại bỏ mọi điện năng đầu vào
Hai bóng cùng độ sáng, bóng A dùng 8 W còn B dùng 40 W. Bóng nào thường tiết kiệm điện hơn?|A|B|Chắc chắn bằng nhau`);
apps(6,50,`Một trang trại ở nơi nhiều nắng muốn tạo điện tái tạo. Phương án nào phù hợp?|Lắp pin mặt trời|Đốt thêm than|Khai thác dầu
Dầu mỏ mất thời gian địa chất rất dài để hình thành. Vì sao không coi tái tạo nhanh?|Tốc độ hình thành quá chậm so với tiêu thụ|Vì không cháy|Vì là chất khí
Tua-bin gió dừng khi lặng gió cho thấy hạn chế nào?|Nguồn cung phụ thuộc điều kiện tự nhiên|Gió không mang năng lượng|Mọi năng lượng tái tạo đều vô ích`);
apps(6,51,`Đèn 20 W bật không cần thiết 5 giờ tiêu thụ bao nhiêu điện năng?|100 Wh|4 Wh|25 Wh
Tủ lạnh mở cửa lâu ảnh hưởng tiêu thụ điện thế nào?|Thường tăng do phải làm lạnh thêm|Luôn giảm|Không thể thay đổi
Nhà có thể tận dụng nắng và thông gió để giảm gì?|Nhu cầu đèn và làm mát bằng điện|Mọi nhu cầu nước|Khối lượng ngôi nhà`);
apps(6,52,`Buổi sáng bóng cột dài, gần trưa bóng ngắn hơn. Nguyên nhân chính nào?|Độ cao nhìn thấy của Mặt Trời thay đổi|Cột ngắn lại|Mặt Trời đổi kích thước thật liên tục
Nhìn Mặt Trời từ đông sang tây có nghĩa Mặt Trời quay quanh Trái Đất mỗi ngày không?|Không, chủ yếu do Trái Đất tự quay|Có chắc chắn|Có vì mắt luôn đúng về mô hình
Muốn xác định hướng tương đối khi thấy Mặt Trời mọc, nên xem đó là hướng nào gần đúng?|Đông|Tây|Bắc`);
apps(6,53,`Đêm không thấy Mặt Trăng có chứng minh Mặt Trăng đã biến mất không?|Không, vị trí và pha ảnh hưởng khả năng nhìn|Có|Có vì không tự sáng
Mặt Trăng sáng nhưng không tự phát sáng mạnh. Năng lượng sáng đến từ đâu?|Mặt Trời|Đèn thành phố là chính|Lõi Trái Đất
Sau nhiều đêm quan sát, phần sáng thay đổi nhưng vật thể có đổi thành hình lưỡi liềm thật không?|Không, chỉ phần được chiếu sáng nhìn thấy đổi|Có, Mặt Trăng co giãn|Có, vật chất mất dần mỗi tháng`);
apps(6,54,`Sao Kim sáng trên trời có được coi là ngôi sao tự phát sáng như Mặt Trời không?|Không, đó là hành tinh phản xạ ánh sáng|Có vì tên có chữ Sao|Có vì nhìn rất sáng
Đặt mô hình hành tinh theo thứ tự từ Mặt Trời, Trái Đất đứng sau hành tinh nào?|Sao Kim|Sao Mộc|Sao Hải Vương
Một vật thể chuyển động quanh hành tinh được gọi phù hợp là gì?|Vệ tinh|Thiên hà|Ngôi sao trung tâm`);
apps(6,55,`Bản đồ đánh dấu Mặt Trời trong Ngân Hà cho thấy điều gì?|Hệ Mặt Trời chỉ là phần rất nhỏ của thiên hà|Ngân Hà nằm trong Trái Đất|Mặt Trời chứa toàn bộ thiên hà
Thấy một dải mờ kéo dài trong đêm tối, không nên kết luận gì?|Đó là một đám mây nước gần mặt đất trong mọi trường hợp|Có thể gồm ánh sáng nhiều sao xa|Cần điều kiện quan sát và nhận diện
Một thiên hà khác chứa rất nhiều sao. So với một hệ hành tinh, quy mô thường thế nào?|Lớn hơn rất nhiều|Nhỏ hơn một hành tinh|Bằng một vệ tinh`);
apps(7,1,`Hai chậu chỉ khác lượng nước dùng kiểm tra ảnh hưởng nước. Yếu tố cần giữ giống nhau là gì?|Loài cây ánh sáng và loại đất|Chỉ nhãn chậu|Số người xem
Số liệu không phù hợp dự đoán ban đầu cần xử lí thế nào?|Kiểm tra rồi báo cáo trung thực|Sửa số cho khớp dự đoán|Bỏ hết kết quả trái ý
Muốn kết luận muối làm nước sôi ở nhiệt độ khác, cần đo gì?|Nhiệt độ sôi trong điều kiện so sánh kiểm soát|Chỉ màu cốc|Khối lượng thước`);
apps(7,2,`Nguyên tử có 8 proton và trung hòa điện. Có bao nhiêu electron?|8|16|0
Hạt nhân có 6 proton và 6 neutron. Tổng số hạt trong hạt nhân bao nhiêu?|12|6|18
Nguyên tử mất một electron sẽ có điện tích thế nào?|Dương|Âm|Vẫn trung hòa chắc chắn`);
apps(7,3,`Hai nguyên tử đều có 6 proton nhưng khác neutron thuộc quan hệ nào?|Cùng nguyên tố|Khác nguyên tố chắc chắn|Một là phân tử
Một nguyên tử có 11 proton được xác định nguyên tố bằng thông tin nào?|Số proton bằng 11|Màu sắc mẫu|Số neutron bất kì
Bạn viết kí hiệu sodium bằng cả hai chữ hoa. Quy tắc viết đúng là gì?|Chữ đầu hoa, chữ sau thường|Cả hai chữ đều hoa|Cả hai chữ đều thường`);
apps(7,4,`Nguyên tố có số thứ tự 8 thì nguyên tử trung hòa có bao nhiêu electron?|8|16|4
Nguyên tố ở cùng một cột chính thường có điểm gì đáng chú ý?|Tính chất hóa học có sự tương tự|Luôn cùng khối lượng|Luôn cùng số lớp electron
Muốn dự đoán tính chất nguyên tố chưa quen, nên xem gì?|Vị trí và nhóm trong bảng tuần hoàn|Màu bìa bảng|Tên người tìm ra`);
apps(7,5,`H₂SO₄ gồm mấy nguyên tố hóa học?|3|7|4
Phân tử nước có H = 1, O = 16 thì khối lượng bao nhiêu?|18 amu|17 amu|34 amu
Mẫu chỉ gồm nguyên tử Cu thuộc loại nào?|Đơn chất|Hợp chất|Dung dịch nước`);
apps(7,6,`Na nhường một electron cho Cl. Hai ion tạo liên kết nhờ gì?|Điện tích trái dấu hút nhau|Cùng dấu đẩy nhau|Trọng lượng bằng nhau
Hai nguyên tử oxygen dùng chung electron. Liên kết được gọi là gì?|Cộng hóa trị|Chỉ cơ học|Chỉ hấp dẫn
Một nguyên tử nhận hai electron có xu hướng mang điện tích nào?|2−|2+|0 luôn luôn`);
apps(7,7,`Al hóa trị III và O hóa trị II tạo công thức nào?|Al₂O₃|Al₃O₂|AlO
Hóa trị của N trong NH₃ khi H hóa trị I là bao nhiêu?|III|I|II
CO₂ có khối lượng phân tử 44 amu, carbon 12 amu. Carbon chiếm khoảng bao nhiêu phần trăm?|27,3%|72,7%|12%`);
apps(7,8,`Xe đi 90 km trong 1,5 h. Tốc độ trung bình bao nhiêu?|60 km/h|135 km/h|45 km/h
Người đi 4 m/s trong 30 s được bao xa?|120 m|7,5 m|34 m
Xe chạy 72 km/h tương đương bao nhiêu m/s?|20 m/s|72 m/s|259,2 m/s`);
apps(7,9,`Đo xe đi 1,2 m trong 0,4 s. Tốc độ bao nhiêu?|3 m/s|0,48 m/s|0,8 m/s
Thước có sai số tương đối lớn trên quãng ngắn. Làm gì để phép đo tốc độ thường tốt hơn?|Chọn quãng đường đủ dài phù hợp|Đo càng ngắn càng tốt|Bỏ qua thời gian
Đồng hồ chạy trước khi xe xuất phát làm thời gian ghi lớn hơn thật. Tốc độ tính có xu hướng thế nào?|Nhỏ hơn thật|Lớn hơn thật|Không đổi`);
apps(7,10,`Đồ thị s–t đi qua (2 s, 6 m) và (4 s, 12 m) trên đoạn thẳng. Tốc độ bao nhiêu?|3 m/s|6 m/s|2 m/s
Đồ thị giữ s = 10 m từ giây 3 đến giây 7. Vật làm gì?|Đứng yên 4 s|Đi thêm 10 m|Chạy ngược chắc chắn
Hai đường từ gốc, A dốc hơn B. Vật nào nhanh hơn?|A|B|Bằng nhau`);
apps(7,11,`Lái xe tăng tốc gấp đôi nhưng khoảng cách tới xe trước không đổi. Nguy cơ nào tăng?|Không đủ quãng đường dừng an toàn|Xe tự dừng nhanh hơn|Thời gian phản ứng bằng 0
Trời mưa đường trơn, cách lái phù hợp là gì?|Giảm tốc và tăng khoảng cách|Tăng tốc để thoát mưa|Bám sát xe trước
Biển tối đa 40 km/h có nghĩa nên chạy 40 trong mọi điều kiện không?|Không, có thể cần chậm hơn để an toàn|Có luôn luôn|Có nếu xe mới`);
apps(7,12,`Gõ âm thoa rồi chạm nhẹ thấy rung. Rung đó liên quan gì?|Nguồn tạo âm dao động|Âm thoa tự tạo chân không|Chỉ màu sắc đổi
Chuông trong bình rút dần không khí nghe nhỏ đi. Kết luận phù hợp?|Âm cần môi trường truyền|Âm truyền tốt nhất trong chân không|Không khí tạo ra mọi nguồn âm
Áp tai vào bàn nghe tiếng gõ rõ chứng tỏ gì?|Chất rắn truyền được âm|Gỗ không truyền dao động|Âm chỉ truyền trong khí`);
apps(7,13,`Dây đàn rung nhanh hơn cho âm thế nào nếu xét độ cao?|Cao hơn|Thấp hơn|Nhỏ hơn chắc chắn
Gảy mạnh cùng dây đàn thường làm âm thế nào?|To hơn do biên độ lớn hơn|Cao hơn chỉ do tần số chắc chắn tăng|Không có dao động
Vật dao động 500 lần trong 2 s có tần số bao nhiêu?|250 Hz|1000 Hz|502 Hz`);
apps(7,14,`Phòng trống tường nhẵn vang hơn phòng có rèm vì sao?|Tường nhẵn phản xạ âm tốt hơn|Rèm tăng tốc độ âm|Phòng có rèm không có không khí
Đặt nguồn ồn xa nhà dân là biện pháp giảm ồn theo cách nào?|Giảm âm tới nơi cần bảo vệ|Tăng biên độ nguồn|Làm chân không cả khu vực
Dùng nút tai đúng cách trong nơi ồn có tác dụng gì?|Hạn chế âm truyền vào tai|Tạo âm lớn hơn|Xóa nguồn ồn`);
apps(7,15,`Đặt vật chắn trước đèn nhỏ tạo bóng sắc nét. Điều đó phù hợp tính chất nào?|Ánh sáng truyền thẳng trong môi trường đồng tính|Ánh sáng luôn vòng qua mọi vật|Ánh sáng không mang năng lượng
Tấm pin ngoài nắng làm mô-tơ quay. Chuỗi chuyển hóa phù hợp?|Quang năng → điện năng → cơ năng|Cơ năng → quang năng → hóa năng|Năng lượng tự sinh
Nguồn sáng lớn có thể tạo vùng nửa tối vì sao?|Chỉ một phần nguồn bị che|Mọi tia đều bị che hoàn toàn|Vật không cản ánh sáng`);
apps(7,16,`Tia tới hợp mặt gương 30°. Góc phản xạ bao nhiêu?|60°|30°|90°
Muốn đổi hướng tia sáng bằng gương, phải dựa vào quan hệ nào?|Góc tới bằng góc phản xạ|Góc tới luôn 0|Góc phản xạ luôn 90°
Chiếu chùm song song lên tờ giấy nhám, tia phản xạ tỏa nhiều hướng vì sao?|Pháp tuyến tại các điểm không cùng hướng|Định luật phản xạ bị mất hiệu lực|Giấy không nhận ánh sáng`);
apps(7,17,`Vật cách gương 30 cm, ảnh cách gương bao nhiêu?|30 cm|60 cm|15 cm
Người tiến lại gương 10 cm thì khoảng cách người–ảnh giảm bao nhiêu?|20 cm|10 cm|5 cm
Đặt màn ở nơi tưởng thấy ảnh sau gương nhưng không hứng được. Giải thích nào đúng?|Ảnh là ảnh ảo do đường kéo dài tia phản xạ|Ảnh đã biến mất vì màn trắng|Ánh sáng không phản xạ`);
apps(7,18,`Đầu Bắc nam châm đặt gần đầu Bắc khác sẽ thế nào?|Đẩy nhau|Hút nhau|Không tương tác bao giờ
Cắt nam châm thẳng làm hai phần thì mỗi phần có gì?|Cả hai cực Bắc và Nam|Chỉ một cực riêng lẻ|Không còn tính từ chắc chắn
Nhặt đinh sắt lẫn mảnh nhựa bằng nam châm dựa vào gì?|Tính hút vật liệu sắt|Màu của đinh|Khối lượng nhựa luôn nhỏ`);
apps(7,19,`Đưa la bàn lại gần dây có dòng điện thấy lệch. Kết luận gì?|Dòng điện gây từ trường|Dây tạo trọng lực mới|Kim hết từ tính
Một vùng không nhìn thấy gì nhưng kim nam châm bị định hướng. Có thể tồn tại gì?|Từ trường|Chắc chắn không có vật lí nào|Chỉ quang năng
Đường sức vẽ dày gần cực thường biểu thị gì?|Từ trường mạnh hơn ở vùng đó|Kim loại biến mất|Tốc độ ánh sáng tăng`);
apps(7,20,`Giữ lõi và số vòng dây, tăng dòng điện phù hợp làm nam châm điện thế nào?|Hút mạnh hơn|Luôn yếu hơn|Không thể thay đổi
Đảo cực pin nối cuộn dây, hai cực nam châm điện thế nào?|Đổi chỗ|Biến mất vĩnh viễn|Cùng trở thành Bắc
Dùng dây trần để quấn nhiều vòng sát nhau có vấn đề gì?|Các vòng dễ chập không tạo cuộn đúng|Từ trường chắc chắn lớn vô hạn|Không cần nguồn điện`);
apps(7,21,`Cây lấy nước CO₂ và ánh sáng tạo chất hữu cơ. Đây thể hiện điều gì?|Trao đổi chất gắn chuyển hóa năng lượng|Không có trao đổi với môi trường|Chỉ thay đổi hình dạng
Cơ thể ngừng thải chất cặn kéo dài sẽ thế nào?|Hoạt động sống bị rối loạn|Luôn sinh trưởng nhanh|Không ảnh hưởng vì đã ăn đủ
Con người vận động cần ăn uống hợp lí vì sao?|Bù chất và năng lượng cho cơ thể|Thức ăn thay thế oxygen|Nước tạo năng lượng vô hạn`);
apps(7,22,`Cây để tối lâu tạo tinh bột ít hơn vì thiếu gì?|Năng lượng ánh sáng|Khí nitrogen là nguyên liệu duy nhất|Đất màu xanh
Cây thủy sinh dưới đèn tạo bọt khí có thể chứa nhiều khí nào?|Oxygen|Hydrogen nguyên chất|Helium
Nếu không có CO₂, quang hợp có duy trì bình thường không?|Không, thiếu nguyên liệu carbon|Có vì chỉ cần ánh sáng|Có vì lá tự tạo carbon`);
apps(7,23,`Hai cây cùng loài cùng nước, một cây đủ sáng một cây thiếu sáng. Khác biệt tinh bột kiểm tra yếu tố nào?|Ánh sáng|Loài cây|Lượng nước
Tưới đủ nhưng cây ở nhiệt độ quá cao vẫn quang hợp kém. Kết luận nào đúng?|Nhiệt độ cũng ảnh hưởng quang hợp|Chỉ nước ảnh hưởng|Mọi nhiệt độ đều tối ưu
Trồng quá dày khiến lá tầng dưới quang hợp giảm chủ yếu vì sao?|Bị che ánh sáng|Có quá nhiều oxygen luôn gây chết|Cây không có rễ`);
apps(7,24,`Lá che một phần rồi chiếu sáng, phần không che xanh tím với iodine. Điều đó chứng minh gì?|Ánh sáng cần cho tạo tinh bột ở lá|Iodine tạo tinh bột|Bóng tối tạo nhiều đường hơn
Không tẩy diệp lục trước thử iodine có hạn chế gì?|Màu xanh lá có thể che màu phản ứng|Lá tự mất toàn bộ carbon|Tạo thêm oxygen
Một mẫu không có lá trong thí nghiệm khí dùng làm gì?|Đối chứng để so nguồn tạo khí|Tăng quang hợp|Thay thế ánh sáng`);
apps(7,25,`Hạt nảy mầm tỏa nhiệt chứng tỏ hô hấp có đặc điểm gì?|Giải phóng năng lượng|Chỉ hấp thụ ánh sáng|Tạo nhiệt từ không có nguồn
Khi chạy nhanh, tế bào cơ cần năng lượng nhiều hơn. Hô hấp tế bào thường thế nào?|Tăng đáp ứng nhu cầu|Ngừng hoàn toàn|Không liên quan năng lượng
Cây ban đêm có hô hấp không?|Có vì tế bào vẫn cần năng lượng|Không vì không quang hợp|Chỉ khi có hoa`);
apps(7,26,`Cất hạt giống khô nơi mát nhằm làm gì?|Giảm hô hấp và hạn chế hư hỏng|Tăng hô hấp tối đa|Làm mất khả năng hút nước vĩnh viễn
Rau để lạnh lâu hỏng chậm hơn ở nhiệt độ thường chủ yếu do gì?|Hoạt động sinh học và hô hấp chậm lại|Rau ngừng có tế bào|Nước biến thành chất đạm
Hạt ngâm ngập nước kín lâu thiếu oxygen có thể thế nào?|Hô hấp hiếu khí bị hạn chế|Nảy mầm luôn nhanh nhất|Không cần năng lượng`);
apps(7,27,`Bình hạt nảy mầm làm nước vôi đục còn bình hạt chín không. Kết luận phù hợp?|Hạt sống thải CO₂ khi hô hấp|Hạt chín quang hợp mạnh|Nước vôi tạo ra hạt
Nhiệt độ bình hạt nảy mầm tăng hơn đối chứng. Năng lượng đó đến từ đâu?|Phân giải chất hữu cơ trong hạt|Không khí tự sinh năng lượng|Thủy tinh tạo nhiệt vô hạn
Thí nghiệm chỉ đo một bình không đối chứng có hạn chế gì?|Khó loại ảnh hưởng nhiệt độ môi trường|Không thể đo nhiệt|Mọi kết luận đều chắc chắn`);
apps(7,28,`Khí khổng đóng khi cây thiếu nước cũng ảnh hưởng điều gì?|Trao đổi CO₂ và oxygen|Số nguyên tử trong lá|Màu của đất chắc chắn
Cá đưa khỏi nước lâu có thể chết vì sao?|Mang không trao đổi khí hiệu quả như trong nước|Cá không cần oxygen|Không khí không có oxygen
Phế nang có thành mỏng và nhiều mao mạch giúp gì?|Khí khuếch tán hiệu quả|Ngăn mọi trao đổi khí|Lọc máu thành nước tiểu`);
apps(7,29,`Cây héo sau nắng gắt có thể do nguyên nhân nào?|Mất nước vượt lượng rễ hấp thụ|Tăng vô hạn chất đạm|Không có tế bào
Trẻ ăn đủ năng lượng nhưng thiếu khoáng vitamin vẫn có vấn đề không?|Có vì cần nhiều nhóm dinh dưỡng|Không, chỉ calo quan trọng|Không nếu chỉ ăn đường
Tập thể thao trời nóng thường cần điều chỉnh gì?|Bù nước phù hợp nhu cầu|Ngừng uống nước cả ngày|Chỉ ăn muối khô`);
apps(7,30,`Cắt cành cắm nước màu thấy mạch thân nhuộm. Đường vận chuyển chủ yếu là gì?|Mạch gỗ|Mạch rây chỉ chở đường|Khí khổng thân
Rễ cây ngập nước lâu thiếu oxygen có thể làm cây héo vì sao?|Rễ bị ảnh hưởng hấp thụ nước|Cây nhận quá nhiều ánh sáng|Mạch rây biến thành gỗ
Bóc vòng vỏ làm tích đường phía trên vết bóc cho thấy vai trò gì?|Mạch rây vận chuyển chất hữu cơ|Mạch gỗ chỉ chở tinh bột|Lá không tạo chất hữu cơ`);
apps(7,31,`Ruột non tổn thương làm hấp thụ kém dù ăn đủ. Hệ quả nào có thể xảy ra?|Thiếu chất dinh dưỡng|Tự tăng năng lượng vô hạn|Không ảnh hưởng vì đã nuốt
Mồ hôi ra nhiều khi vận động cho thấy nước đi ra qua đâu?|Da|Chỉ thận|Chỉ ruột
Sau tiêu hóa, chất dinh dưỡng cần hệ nào đưa tới tế bào?|Tuần hoàn|Chỉ hệ xương|Chỉ lớp men răng`);
apps(7,32,`Túi bọc cành có lá có nhiều giọt hơn túi cành bỏ lá. Kết luận nào được hỗ trợ?|Lá góp phần thoát hơi nước|Thân không bao giờ có nước|Túi tự tạo toàn bộ nước
Nước màu lên cao trong cành hoa sau vài giờ cho thấy gì?|Nước được vận chuyển dọc thân|Hoa tự tạo màu từ không khí|Chỉ cánh hoa hút đất
Muốn so hai cành công bằng cần giữ yếu tố nào?|Kích thước và điều kiện môi trường tương tự|Một cành phơi nắng một cành trong tủ|Chỉ tên loài không cần gì khác`);
apps(7,33,`Cây trong hộp có lỗ sáng một bên nghiêng về lỗ. Đây là gì?|Cảm ứng hướng sáng|Không có phản ứng|Sinh sản hữu tính
Chó nghe tiếng mở hộp thức ăn rồi chạy tới sau nhiều lần lặp là ví dụ gì?|Tập tính học được|Luôn là phản xạ bẩm sinh duy nhất|Quang hợp
Lá trinh nữ cụp không cần sinh trưởng về phía tay. Phân loại phù hợp?|Ứng động do kích thích tiếp xúc|Hướng sáng|Trao đổi khí`);
apps(7,34,`Nông dân làm giàn cho đậu leo dựa trên đặc điểm nào?|Tua hoặc thân phản ứng tiếp xúc|Cây không cần ánh sáng|Cây có chân
Huấn luyện vật nuôi cần lặp tín hiệu và thưởng phù hợp để hình thành gì?|Liên hệ học được|Biến đổi thành loài mới ngay|Tăng số nhiễm sắc thể
Dùng bẫy đèn ban đêm phải cân nhắc gì?|Có thể ảnh hưởng cả côn trùng có ích|Chỉ bắt đúng một loài mọi lúc|Không có tác động sinh thái`);
apps(7,35,`Hai cây đặt một cây sáng đều một cây sáng một phía. So sánh thân giúp kiểm tra gì?|Phản ứng hướng sáng|Vai trò khí oxygen trong cháy|Khối lượng phân tử
Chạm quá mạnh vào lá trinh nữ có thể làm sai lệch gì?|Gây tổn thương thay vì chỉ quan sát cảm ứng|Tạo quang hợp tức thì|Không có ảnh hưởng nào
Ghi thời điểm lá khép rồi mở lại cung cấp dữ liệu gì?|Diễn biến phản ứng theo thời gian|Chỉ tên loài|Nồng độ đường máu`);
apps(7,36,`Cây cao từ 10 lên 15 cm là biểu hiện nào?|Sinh trưởng|Chỉ sinh sản|Chỉ di truyền
Sâu biến thành nhộng rồi bướm thể hiện gì ngoài tăng kích thước?|Phát triển và biến thái|Chỉ giữ nguyên cấu trúc|Không còn hoạt động sống
Một con gà tăng cân nhưng chưa sinh dục trưởng thành. Kết luận nào phù hợp?|Sinh trưởng và trưởng thành không đồng nhất|Tăng cân luôn là sinh sản|Không thể sinh trưởng`);
apps(7,37,`Cây nhận đủ nước nhưng thiếu khoáng vẫn còi. Biện pháp nào phù hợp?|Bổ sung dinh dưỡng hợp lí theo nhu cầu|Chỉ tăng nước vô hạn|Tắt mọi ánh sáng
Nuôi gà con cần giữ ấm thích hợp vì sao?|Nhiệt độ ảnh hưởng sinh trưởng và sống sót|Gà không cần thức ăn|Ấm tạo thêm gene
Muốn điều chỉnh ra hoa bằng ánh sáng cần tìm hiểu gì?|Đặc điểm quang chu kì của loài|Chỉ màu chậu|Số lá của cây khác loài`);
apps(7,38,`Cây cao 8 cm ngày 1 và 14 cm ngày 4. Tăng bao nhiêu?|6 cm|22 cm|3 cm
Đếm lá và đo chiều cao cùng một cây mỗi ngày giúp gì?|Theo dõi nhiều chỉ tiêu sinh trưởng|Chứng minh mọi cây giống nhau|Thay đổi loài cây
Quan sát nòng nọc mọc chân cho thấy quá trình nào?|Phát triển|Chỉ tăng khối lượng|Sinh sản phân đôi`);
apps(7,39,`Giâm cành khoai lang tạo cây mới không hợp nhất giao tử. Thuộc kiểu nào?|Sinh sản vô tính|Sinh sản hữu tính|Thụ tinh ngoài
Một vườn nhân từ cùng một cây mẹ có lợi điểm gì?|Giữ nhiều đặc điểm giống cây mẹ|Tạo vô hạn tổ hợp mới|Không thể mắc cùng bệnh
Cắt cành giâm cần giữ điều kiện nào để sống?|Độ ẩm và môi trường phù hợp|Phơi khô hoàn toàn lâu ngày|Ngâm trong dầu máy`);
apps(7,40,`Phấn từ nhị tới đầu nhụy là bước nào?|Thụ phấn|Thụ tinh đã hoàn tất chắc chắn|Nảy chồi
Hạt hình thành sau thụ tinh khác giâm cành ở điểm nào?|Có sự kết hợp vật chất di truyền từ giao tử|Không có tế bào|Luôn giống hệt mẹ
Hoa thiếu nhị có thể nhận phấn từ cây khác để tạo hạt không?|Có nếu tương hợp và điều kiện phù hợp|Không bao giờ|Chỉ bằng phân đôi`);
apps(7,41,`Trồng dưa trong nhà kính ít côn trùng, có thể hỗ trợ tạo quả bằng gì?|Thụ phấn nhân tạo phù hợp|Bẻ hết nhụy|Không cần thụ phấn mọi giống
Thay đổi ánh sáng theo loài có thể tác động gì?|Thời điểm sinh sản|Số nguyên tố trong cơ thể|Khối lượng electron
Vật nuôi thiếu thức ăn thường sinh sản kém vì sao?|Dinh dưỡng là yếu tố ảnh hưởng sinh sản|Sinh sản không cần năng lượng|Thiếu ánh sáng là nguyên nhân duy nhất`);
apps(7,42,`Rễ cây hư khiến lá héo và quang hợp giảm chứng tỏ điều gì?|Các hoạt động cơ thể liên hệ nhau|Lá hoàn toàn độc lập rễ|Nước không liên quan lá
Lá tạo đường rồi đường dùng trong hô hấp. Quan hệ này là gì?|Quang hợp cung cấp nguyên liệu cho hô hấp|Hai quá trình không liên quan|Hô hấp chỉ xảy ra ở rễ
Tim hoạt động kém có thể ảnh hưởng cơ vì sao?|Máu đưa oxygen và dinh dưỡng tới cơ giảm|Cơ không cần máu|Tim chỉ liên quan da`);

apps(8,1,`Hóa chất còn thừa trong ống nghiệm nên làm gì?|Thu gom đúng hướng dẫn|Đổ lại chai gốc tùy ý|Đổ vào thức ăn
Ống đong cần đọc thể tích khi đặt thế nào?|Trên mặt phẳng ngang, mắt ngang vạch|Cầm nghiêng 45°|Úp ngược
Muốn đo điện thế pin nhỏ, cần chọn thang nào?|DC phù hợp giá trị dự kiến|Thang khối lượng|Thang điện trở khi đang cấp nguồn`);
apps(8,2,`Đốt magnesium tạo bột trắng khác kim loại ban đầu. Bằng chứng chính là gì?|Tạo chất mới|Chỉ đổi vị trí|Chỉ thay dụng cụ
Băng tan rồi đông lại có phải phản ứng hóa học không?|Không vì vẫn là nước|Có vì đổi thể|Có vì đổi nhiệt độ
Khối than cháy nhỏ dần. Carbon chuyển chủ yếu đi đâu khi cháy hoàn toàn?|Thành CO₂ vào môi trường|Biến mất khỏi tự nhiên|Thành nguyên tử oxygen`);
apps(8,3,`Có 9 g nước với M = 18 g/mol. Số mol bao nhiêu?|0,5 mol|2 mol|162 mol
Khí CO₂ có M = 44, khí H₂ có M = 2. CO₂ nặng hơn H₂ bao nhiêu lần?|22|46|42
Ở 25°C, 1 bar, 2 mol khí lí tưởng chiếm thể tích xấp xỉ bao nhiêu?|49,58 L|24,79 L|12,395 L`);
apps(8,4,`Hòa 20 g muối vào 180 g nước. Nồng độ phần trăm bao nhiêu?|10%|11,1%|20%
Có 0,3 mol chất tan trong 1,5 L dung dịch. Nồng độ mol bao nhiêu?|0,2 mol/L|0,45 mol/L|5 mol/L
Thêm nước vào dung dịch không mất chất tan làm nồng độ thế nào?|Giảm|Tăng|Luôn không đổi`);
apps(8,5,`Đốt 4 g hydrogen với 32 g oxygen vừa đủ trong hệ kín tạo nước bao nhiêu?|36 g|28 g|128 g
Cân bằng Fe + O₂ → Fe₃O₄ cần tỉ lệ hệ số nào?|3 : 2 : 1|1 : 1 : 1|2 : 3 : 1
Bình hở phản ứng tạo khí có khối lượng sau giảm. Có vi phạm bảo toàn khối lượng không?|Không, khí thoát ra chưa được cân|Có, vật chất tự mất|Có vì mọi phản ứng phải tăng cân`);
apps(8,6,`CaCO₃ → CaO + CO₂. 2 mol CaCO₃ phân hủy hoàn toàn tạo bao nhiêu CO₂?|2 mol|1 mol|4 mol
Phản ứng dự kiến tạo 50 g sản phẩm, thực tế 40 g. Hiệu suất bao nhiêu?|80%|125%|10%
2H₂ + O₂ → 2H₂O. Có 4 mol H₂ phản ứng đủ, cần bao nhiêu O₂?|2 mol|4 mol|8 mol`);
apps(8,7,`Viên đá vôi và bột đá vôi cùng khối lượng phản ứng acid, bột thường nhanh hơn vì sao?|Diện tích tiếp xúc lớn hơn|Bột có nguyên tố mới|Khối lượng bột luôn lớn hơn
Giữ mọi điều kiện khác, tăng nhiệt độ thường làm phản ứng thế nào?|Nhanh hơn|Luôn dừng|Luôn chậm hơn
Xúc tác thu hồi sau phản ứng có bị coi là nguyên liệu tiêu hao chính không?|Không|Có trong mọi trường hợp|Chỉ khi màu trắng`);
apps(8,8,`Nhỏ acid vào đá vôi có bọt khí. Khí thường là gì?|CO₂|H₂ trong mọi trường hợp|O₂ nguyên chất
Muốn trung hòa HCl bằng base phù hợp, sản phẩm chính là gì?|Muối chloride và nước|Kim loại mới và oxygen|Chỉ hydrogen
Dung dịch làm quỳ tím đỏ có thể suy luận gì ở mức bài học?|Có tính acid|Chắc chắn là NaOH|Chắc chắn là nước tinh khiết`);
apps(8,9,`Dung dịch pH = 3 có môi trường nào?|Acid|Base|Trung tính
Dung dịch pH = 11 so với pH = 8 đều có đặc điểm chung nào?|Đều có tính base|Đều trung tính|Đều là acid mạnh
Nhỏ HCl vừa đủ vào NaOH, sản phẩm nào tạo thành?|NaCl và H₂O|Na và Cl₂|H₂ và O₂`);
apps(8,10,`CaO tác dụng nước tạo Ca(OH)₂. CaO được xếp loại nào?|Oxide base|Oxide acid|Muối
Sục CO₂ vừa đủ vào nước vôi trong thấy vẩn đục do gì?|CaCO₃ kết tủa|NaCl kết tinh|O₂ đông đặc
Chất NaCl có phải oxide không?|Không vì không chứa oxygen|Có vì có hai nguyên tố|Có vì là chất rắn`);
apps(8,11,`Trộn dung dịch AgNO₃ và NaCl thấy chất rắn trắng. Đó là gì?|AgCl|NaNO₃|Ag kim loại chắc chắn
CaCO₃ tác dụng HCl tạo khí, có thể nhận khí bằng cách nào?|Làm nước vôi trong vẩn đục|Làm que đóm bùng cháy như oxygen|Khí có màu tím
Muối tan trong nước có mất bản chất hóa học chỉ vì hòa tan không?|Không, các ion phân tán trong nước|Có thành nước tinh khiết|Có thành nguyên tố`);
apps(8,12,`Cây cần bổ sung potassium, loại phân nào đáp ứng trực tiếp?|Phân kali|Chỉ phân đạm|Chỉ đường glucose
Bón quá nhiều phân trước mưa lớn gây nguy cơ gì?|Dinh dưỡng bị rửa trôi gây ô nhiễm nước|Mọi chất ở lại rễ|Không có ảnh hưởng
Nhãn NPK cho biết cung cấp những nhóm nguyên tố nào?|N P K|Na Pb Kr|Ni Pt Ca`);
apps(8,13,`Vật khối lượng 270 g thể tích 100 cm³ có khối lượng riêng bao nhiêu?|2,7 g/cm³|27 g/cm³|0,37 g/cm³
Hai khối nhôm cùng chất có thể tích gấp đôi nhau. Khối lượng riêng thế nào?|Bằng nhau trong cùng điều kiện|Gấp đôi|Bằng một nửa
Một chất có D = 800 kg/m³, thể tích 0,01 m³. Khối lượng bao nhiêu?|8 kg|80 kg|0,08 kg`);
apps(8,14,`Mực nước tăng từ 40 lên 55 mL khi thả vật chìm. Thể tích vật bao nhiêu?|15 cm³|55 cm³|95 cm³
Vật 120 g có thể tích 40 cm³. D bao nhiêu?|3 g/cm³|4800 g/cm³|0,33 g/cm³
Vật nổi không chìm hoàn toàn trong ống đong có thể lấy độ tăng nước làm toàn bộ thể tích không?|Không, chỉ đo phần chìm|Có luôn luôn|Có vì vật nhẹ`);
apps(8,15,`Lực ép 200 N trên diện tích 0,02 m² tạo áp suất bao nhiêu?|10000 Pa|4 Pa|400 Pa
Giày tuyết có đế rộng giúp người ít lún vì sao?|Tăng diện tích giảm áp suất|Tăng trọng lượng|Giảm khối lượng cơ thể
Cùng lực ép, diện tích giảm còn nửa làm áp suất thế nào?|Gấp đôi|Bằng nửa|Không đổi`);
apps(8,16,`Hai lỗ cùng độ sâu ở hai phía bình nước có áp suất thế nào?|Bằng nhau nếu cùng điều kiện|Phía trái luôn lớn hơn|Phụ thuộc màu bình
Thợ lặn xuống sâu hơn cần chú ý gì?|Áp suất nước tăng|Áp suất nước luôn bằng 0|Không còn trọng lực
Uống bằng ống hút chủ yếu nhờ yếu tố nào đẩy nước lên khi giảm áp suất trong miệng?|Áp suất khí quyển lên mặt nước|Lực hút nam châm|Nước tự tạo động cơ`);
apps(8,17,`Vật chiếm 0,002 m³ nước, d nước = 10000 N/m³. Lực đẩy bao nhiêu?|20 N|5 N|200 N
Vật chìm hoàn toàn giữ cùng thể tích trong nước, tăng độ sâu có làm lực đẩy tăng theo độ sâu không?|Không đáng kể nếu nước có cùng khối lượng riêng|Luôn gấp đôi mỗi mét|Luôn bằng 0
Thuyền nổi yên có trọng lượng 500 N. Lực đẩy nước bao nhiêu?|500 N|250 N|1000 N`);
apps(8,18,`Lực 30 N có cánh tay đòn 0,4 m tạo moment bao nhiêu?|12 N·m|75 N·m|30,4 N·m
Đẩy cửa ở xa bản lề dễ hơn vì sao?|Cánh tay đòn lớn hơn|Cửa mất khối lượng|Trọng lực bị triệt tiêu
Lực có giá đi qua trục quay cho moment bao nhiêu?|0|Bằng lực|Luôn lớn nhất`);
apps(8,19,`Lực 20 N cách trục 0,3 m cân bằng lực F cách trục 0,1 m. F bằng bao nhiêu?|60 N|6,67 N|20 N
Dùng xà beng dài hơn cùng điểm tựa giúp gì?|Tạo cùng moment với lực nhỏ hơn|Tự sinh thêm năng lượng|Không cần lực
Kìm cắt có chốt gần lưỡi và tay cầm dài khai thác điều gì?|Lợi về lực của đòn bẩy|Tăng điện trở|Giảm mọi ma sát bằng 0`);
apps(8,20,`Thanh nhựa cọ tóc hút mẩu giấy nhẹ. Giải thích nào phù hợp?|Thanh đã nhiễm điện|Thanh trở thành nam châm hút mọi chất|Giấy không còn trọng lực
Vật ban đầu trung hòa điện, sau khi nhận thêm electron có điện tích gì?|Âm|Dương|Không thể xác định dấu nếu chỉ nhận electron
Hai quả cầu nhiễm điện đẩy nhau cho biết gì?|Chúng mang điện cùng dấu|Chúng trái dấu chắc chắn|Một quả trung hòa chắc chắn`);
apps(8,21,`Bóng đèn chỉ sáng khi nối kín với pin phù hợp vì sao?|Có dòng điện trong mạch|Pin tạo dây dẫn mới|Không cần điện tích chuyển động
Dây đồng bọc nhựa có vai trò hai lớp nào?|Đồng dẫn điện và nhựa cách điện|Nhựa dẫn còn đồng cách điện|Cả hai chỉ trang trí
Nguồn pin hết năng lượng hóa học làm mạch không hoạt động bình thường vì sao?|Không còn duy trì hiệu điện thế phù hợp|Electron biến mất hết khỏi dây|Dây tự thành chân không`);
apps(8,22,`Công tắc đang mở, đèn không sáng. Đóng công tắc giúp gì?|Hoàn thành đường dẫn kín|Làm bóng mất điện trở|Tạo ánh sáng không cần nguồn
Nối tắt bóng bằng dây kim loại có nguy cơ nào?|Dòng lớn gây nóng và hỏng nguồn|Luôn tiết kiệm an toàn|Tăng tuổi thọ pin vô hạn
Sơ đồ mạch có ưu điểm gì so ảnh chụp phức tạp?|Thể hiện rõ liên kết bằng kí hiệu chuẩn|Thay đổi hiệu điện thế thật|Thay thế mọi thử nghiệm`);
apps(8,23,`Bàn là nóng khi có điện ứng dụng tác dụng nào?|Nhiệt|Chỉ từ|Chỉ hóa học
Đinh sắt bị cuộn dây có dòng hút lên ứng dụng gì?|Tác dụng từ|Tác dụng quang học|Tác dụng lên men
Chạm vào dây điện hở có thể gây co cơ. Đó là tác dụng nào?|Sinh lí nguy hiểm|Quang hợp|Tán sắc`);
apps(8,24,`Dòng 0,5 A tương đương bao nhiêu mA?|500 mA|50 mA|5 mA
Hiệu điện thế 1,5 kV bằng bao nhiêu V?|1500 V|150 V|15 V
Chọn dụng cụ nào để xem hai đầu bóng đèn chênh lệch điện thế bao nhiêu?|Vôn kế|Ampe kế nối trực tiếp|Nhiệt kế`);
apps(8,25,`Vôn kế nối tiếp bóng đèn có đúng cách đo điện thế hai đầu bóng không?|Không, phải mắc song song|Có mọi trường hợp|Chỉ đúng khi pin mới
Ampe kế giới hạn 0,6 A có phù hợp đo dòng dự kiến 2 A không?|Không, cần thang lớn hơn|Có vì số càng nhỏ càng tốt|Có nếu đọc nhanh
Cực đo bị đảo trong mạch DC có thể gây gì?|Số âm hoặc lệch ngược tùy dụng cụ|Luôn tự tăng độ chính xác|Không bao giờ ảnh hưởng`);
apps(8,26,`Cọ xát tay làm tay ấm lên là thay đổi nội năng bằng cách nào?|Thực hiện công|Chỉ truyền nhiệt từ Mặt Trời|Biến đổi nguyên tố
Thìa lạnh đặt vào nước nóng nhận năng lượng bằng cách nào?|Truyền nhiệt|Chỉ thực hiện công cơ học|Tự sinh nhiệt vô hạn
Hai vật cùng nhiệt độ có nhất thiết cùng nội năng không?|Không, còn phụ thuộc lượng chất và cấu tạo|Có luôn luôn|Nội năng đều bằng 0`);
apps(8,27,`Joulemeter chỉ từ 200 J lên 1700 J. Năng lượng cung cấp thêm bao nhiêu?|1500 J|1900 J|8,5 J
Không cách nhiệt bình khiến phần điện năng đi đâu ngoài làm nóng nước?|Truyền ra môi trường và dụng cụ|Tự mất khỏi tự nhiên|Biến hết thành khối lượng
Hai lần thí nghiệm cùng nước nhưng một lần đậy cách nhiệt tốt hơn có thể thu gì?|Mức tăng nhiệt lớn hơn với cùng năng lượng cấp|Luôn cùng kết quả tuyệt đối|Không đo được nhiệt độ`);
apps(8,28,`Cán nồi bằng nhựa giảm bỏng chủ yếu nhờ gì?|Nhựa dẫn nhiệt kém|Nhựa ngăn mọi bức xạ|Nhựa tạo hơi lạnh
Điều hòa thường đặt cao để khí lạnh xuống hỗ trợ quá trình nào?|Đối lưu|Chỉ dẫn nhiệt qua kim loại|Thẩm thấu
Nhiệt từ Mặt Trời qua khoảng chân không tới Trái Đất bằng cách nào?|Bức xạ|Đối lưu không khí liên hành tinh|Dẫn nhiệt qua dây`);
apps(8,29,`Nắp kim loại kẹt được làm ấm nhẹ theo hướng dẫn có thể dễ mở vì sao?|Nắp nở vì nhiệt|Nắp mất hết nguyên tử|Thủy tinh biến thành nhựa
Đường ray không chừa khe có thể cong khi nóng vì sao?|Nở dài bị cản trở|Nhiệt làm ray ngắn đi|Không có lực nào
Hai kim loại băng kép nở khác nhau khi nóng dẫn tới gì?|Băng cong|Băng luôn thẳng|Hai kim loại đổi nguyên tố`);
apps(8,30,`Khi chạy, tim và nhịp thở cùng tăng cho thấy gì?|Các hệ cơ quan phối hợp|Mỗi hệ hoàn toàn độc lập|Cơ không cần oxygen
Một tế bào cơ không thể thay cả hệ vận động vì sao?|Cơ thể cần tổ chức nhiều cấp phối hợp|Tế bào không sống|Hệ vận động chỉ gồm nước
Thức ăn hấp thụ rồi máu chở tới cơ là sự phối hợp hệ nào?|Tiêu hóa và tuần hoàn|Chỉ bài tiết và da|Chỉ xương`);
apps(8,31,`Đeo cặp quá nặng một bên lâu ngày có nguy cơ gì?|Tư thế lệch và ảnh hưởng cột sống|Tăng chiều cao chắc chắn|Xương tự thành sắt
Cơ co kéo xương qua gân tạo chuyển động tại đâu?|Khớp|Phế nang|Nephron
Vận động hợp lí và dinh dưỡng đủ hỗ trợ xương thế nào?|Phát triển và duy trì độ chắc khỏe|Xóa mọi nguy cơ chấn thương|Không cần calcium`);
apps(8,32,`Nhai kĩ giúp tiêu hóa theo cách nào?|Tăng nghiền nhỏ và trộn với nước bọt|Thay thế hoàn toàn ruột non|Tạo thêm vitamin vô hạn
Ruột non có nhiều nếp gấp và lông ruột giúp gì?|Tăng diện tích hấp thụ|Ngăn hấp thụ|Chỉ tạo tiếng động
Một bữa chỉ bánh kẹo kéo dài có hạn chế gì?|Thiếu cân đối các nhóm dinh dưỡng|Đủ mọi chất vì có đường|Không ảnh hưởng nếu ngon`);
apps(8,33,`Số hồng cầu giảm có thể ảnh hưởng chức năng nào?|Vận chuyển oxygen|Tiêu hóa tinh bột ở miệng|Tạo mật
Vết thương nhỏ ngừng chảy máu có sự tham gia của thành phần nào?|Tiểu cầu và cơ chế đông máu|Chỉ hồng cầu mang oxygen|Chỉ nước uống
Tim bơm máu nhanh hơn khi vận động nhằm đáp ứng gì?|Nhu cầu oxygen và chất dinh dưỡng tăng|Tạo thêm xương|Ngừng hô hấp tế bào`);
apps(8,34,`Làm việc nơi nhiều bụi nên dùng biện pháp nào?|Giảm nguồn bụi và dùng bảo vệ hô hấp phù hợp|Hít sâu bụi để quen|Chỉ uống nước thay mọi bảo vệ
Khi hít vào, cơ hoành co hạ xuống giúp gì?|Tăng thể tích lồng ngực|Giảm thể tích lồng ngực|Đóng phế nang
Khói thuốc gây hại cả người đứng gần cho thấy điều gì?|Cần tránh phơi nhiễm khói thuốc thụ động|Chỉ người hút bị ảnh hưởng|Khói thuốc là khí sạch`);
apps(8,35,`Nhịn tiểu thường xuyên không có lợi vì sao?|Ảnh hưởng hoạt động bài tiết và tăng nguy cơ vấn đề tiết niệu|Làm thận không cần lọc máu|Tự tăng khối lượng xương
Uống nước phù hợp giúp hệ bài tiết thế nào?|Hỗ trợ tạo và thải nước tiểu|Thay thế hoàn toàn thận|Loại mọi bệnh thận
Thận suy làm chất thải tích tụ cho thấy vai trò nào?|Lọc máu và duy trì môi trường trong|Chỉ chứa nước tiểu|Chỉ co cơ`);
apps(8,36,`Sau vận động nhiều, mất nước và muối cần được chú ý vì sao?|Có thể làm rối loạn cân bằng nội môi|Chỉ làm đổi màu áo|Không liên quan cơ thể
Đường huyết tăng sau ăn được cơ thể điều chỉnh nhằm mục đích gì?|Giữ môi trường trong ổn định tương đối|Làm mọi tế bào ngừng sống|Tăng đường mãi
Môi trường ngoài nóng nhưng thân nhiệt ổn định trong khoảng phù hợp thể hiện gì?|Cơ chế điều hòa cơ thể|Không có trao đổi nhiệt|Cơ thể không sinh nhiệt`);
apps(8,37,`Đọc sách quá gần và thiếu sáng kéo dài có thể làm gì?|Gây mỏi mắt và tăng nguy cơ vấn đề thị giác|Mắt tự khỏe hơn chắc chắn|Không cần điều chỉnh tư thế
Nghe tai nghe âm lượng lớn lâu dài có nguy cơ gì?|Tổn thương thính lực|Tăng số tế bào thần kinh vô hạn|Chữa mọi bệnh tai
Chạm vật nóng rụt tay nhanh là ví dụ gì?|Phản xạ thần kinh bảo vệ|Chỉ hormone tăng trưởng|Tiêu hóa`);
apps(8,38,`Hormone được máu đưa khắp cơ thể nhưng chỉ tác động tế bào phù hợp vì sao?|Tế bào đích có khả năng tiếp nhận tín hiệu|Mọi tế bào phản ứng giống nhau|Hormone không vào máu
Tuyến tụy thiếu insulin có thể ảnh hưởng gì?|Điều hòa đường huyết|Độ dài xương ngay lập tức|Màu mắt di truyền
Tự dùng hormone tăng trưởng không có chỉ định có phù hợp không?|Không, cần đánh giá chuyên môn y tế|Có vì hormone luôn an toàn|Có nếu bạn bè dùng`);
apps(8,39,`Mồ hôi khó bay hơi trong không khí quá ẩm làm cơ thể tỏa nhiệt thế nào?|Kém hiệu quả hơn|Tăng vô hạn|Không cần tỏa nhiệt
Khi lạnh nổi da gà và co mạch dưới da hỗ trợ gì?|Giảm mất nhiệt|Tăng bay hơi tối đa|Giảm mọi hoạt động thần kinh
Ra nắng gắt cần bảo vệ da bằng cách nào?|Che chắn và biện pháp chống nắng phù hợp|Phơi càng lâu càng tốt|Bôi hóa chất không rõ nguồn`);
apps(8,40,`Tinh trùng và trứng hợp nhất tạo tế bào nào?|Hợp tử|Tế bào da trưởng thành|Hồng cầu
Khi có thắc mắc về dậy thì, nguồn hỗ trợ nào phù hợp?|Người lớn tin cậy và nhân viên y tế|Tin đồn không kiểm chứng|Thuốc quảng cáo vô danh
Dấu hiệu bất thường sức khỏe sinh sản cần làm gì?|Tìm hỗ trợ y tế phù hợp|Tự dùng thuốc tùy ý|Giấu mọi người và bỏ qua`);
apps(8,41,`Cùng loài cá nhưng vượt nhiệt độ chịu đựng lâu có thể chết. Đây minh họa gì?|Giới hạn sinh thái|Sinh vật không phụ thuộc môi trường|Mọi loài có giới hạn giống nhau
Sâu ăn lá tác động lên cây thuộc nhóm nhân tố nào?|Hữu sinh|Chỉ vô sinh|Không phải sinh thái
Nồng độ muối nước thay đổi ảnh hưởng cá thuộc tác động nào?|Nhân tố vô sinh|Chỉ cạnh tranh|Chỉ cộng sinh`);
apps(8,42,`Ao 100 m² có 500 cá cùng loài. Mật độ bao nhiêu?|5 cá/m²|50000 cá/m²|0,2 cá/m²
Một đàn chim có nhiều loài có phải một quần thể không?|Không, quần thể là cùng loài|Có vì cùng bay|Có vì cùng màu
Quần thể có 20 con sinh ra, 5 chết, không di cư. Số lượng tăng bao nhiêu?|15|25|4`);
apps(8,43,`Trong rừng có cây chim côn trùng nấm cùng tương tác. Tập hợp này là gì?|Quần xã|Một quần thể|Một cá thể
Hai loài cùng dùng thức ăn khan hiếm có thể xảy ra gì?|Cạnh tranh|Luôn cộng sinh bắt buộc|Không thể tương tác
Nấm và tảo trong địa y cùng có lợi là ví dụ gì?|Cộng sinh|Vật ăn thịt và con mồi|Cạnh tranh đơn thuần`);
apps(8,44,`Trong chuỗi cỏ → thỏ → cáo, sinh vật sản xuất là gì?|Cỏ|Thỏ|Cáo
Nếu loại hết sinh vật phân giải, vấn đề nào xảy ra?|Chất hữu cơ chết tích tụ và chu trình vật chất bị ảnh hưởng|Mọi chất dinh dưỡng tự tăng|Năng lượng không còn hao phí
Năng lượng ở cáo ít hơn tổng năng lượng cỏ ban đầu chủ yếu vì sao?|Hao phí và không truyền hết qua các bậc|Cáo không cần năng lượng|Năng lượng tự biến mất khỏi tự nhiên`);
apps(8,45,`Rừng mưa và sa mạc khác nhau lớn về khí hậu dẫn tới gì?|Các khu sinh học và sinh vật đặc trưng khác nhau|Mọi loài giống nhau hoàn toàn|Không có ảnh hưởng
Phần đá sâu nóng không có sự sống có thuộc vùng sinh quyển thực tế không?|Không|Có vì toàn bộ Trái Đất đều có sinh vật|Chỉ khi đá màu xanh
Bảo vệ rừng ở một quốc gia có thể góp ích toàn cầu vì sao?|Các quá trình khí hậu và vật chất liên hệ trong sinh quyển|Không có liên hệ nào|Rừng chỉ tạo tác động trong một chiếc lá`);
apps(8,46,`Diệt hết rắn ăn chuột ở ruộng có thể khiến điều gì?|Chuột tăng làm hại mùa màng|Chuột chắc chắn tuyệt chủng|Không ảnh hưởng lưới thức ăn
Thả loài ngoại lai chưa đánh giá vào hồ có rủi ro gì?|Cạnh tranh và phá vỡ quan hệ sinh thái|Chắc chắn tăng mọi loài bản địa|Không bao giờ sinh sản
Giữ thiên địch có ích là cách gì?|Hỗ trợ kiểm soát sinh học và cân bằng|Tăng ô nhiễm hóa học bắt buộc|Thay thế mọi quan trắc`);
apps(8,47,`Dòng nước thải chưa xử lí vào sông có thể gây gì?|Ô nhiễm và hại sinh vật thủy sinh|Tăng chất lượng nước mọi lúc|Không ảnh hưởng nếu không nhìn thấy
Mua đồ bền sửa được thay đồ một lần giúp gì?|Giảm tài nguyên và rác thải|Tăng rác ngay lập tức|Làm tài nguyên vô hạn
Dự án kinh tế có lợi nhuận nhưng phá nguồn nước cần đánh giá thế nào?|Cả tác động kinh tế xã hội và môi trường|Chỉ lợi nhuận ngắn hạn|Chỉ màu biển quảng cáo`);
apps(9,1,`Bạn lấy acid không đọc nhãn vì thấy màu trong. Sai ở đâu?|Không thể nhận độ an toàn chỉ từ màu|Mọi dung dịch trong đều an toàn|Acid nào cũng giống nước
Muốn thuyết trình chất lượng nước, dữ liệu nào có ích nhất?|Kết quả đo có phương pháp và thời điểm rõ|Chỉ lời đồn|Chỉ ảnh bầu trời
Thí nghiệm chỉ có ba lần đo thì báo cáo nên làm gì?|Nêu kết quả cùng giới hạn số lần đo|Khẳng định đúng tuyệt đối|Tạo thêm số liệu chưa đo`);
apps(9,2,`Vật 4 kg chuyển động 2 m/s có động năng bao nhiêu?|8 J|16 J|4 J
Vật 2 kg ở độ cao 3 m, g = 10 m/s² có thế năng bao nhiêu so mốc đất?|60 J|6 J|15 J
Hai xe cùng khối lượng, xe B nhanh gấp ba A. Động năng B gấp mấy?|9|3|6`);
apps(9,3,`Vật có thế năng 30 J và động năng 20 J. Cơ năng bao nhiêu?|50 J|10 J|600 J
Bóng rơi không cản, thế năng giảm 8 J. Động năng tăng bao nhiêu?|8 J|4 J|0 J
Con lắc dao động nhỏ dần do ma sát. Cơ năng đi đâu?|Chuyển thành nội năng và truyền ra môi trường|Biến mất khỏi tự nhiên|Tạo thêm cơ năng ở mỗi chu kì`);
apps(9,4,`Kéo vật bằng lực 50 N cùng hướng đi 4 m. Công bao nhiêu?|200 J|12,5 J|54 J
Máy làm công 1200 J trong 30 s. Công suất bao nhiêu?|40 W|36000 W|1230 W
Hai máy làm cùng công, máy A mất nửa thời gian B. Công suất A thế nào?|Gấp đôi B|Bằng nửa B|Bằng B`);
apps(9,5,`Tia từ không khí vào thủy tinh xiên tới thường có góc khúc xạ thế nào?|Nhỏ hơn góc tới|Luôn bằng 90°|Luôn lớn hơn góc tới
Vật dưới nước nhìn nông hơn vị trí thật có thể giải thích bằng gì?|Khúc xạ ánh sáng tại mặt nước|Nước làm vật nổi thật mọi lúc|Mắt phát tia kéo vật lên
Môi trường có n = 1,5, c = 3 × 10⁸ m/s. Tốc độ sáng bao nhiêu?|2 × 10⁸ m/s|4,5 × 10⁸ m/s|1,5 m/s`);
apps(9,6,`Ánh sáng từ nước ra không khí với góc tới lớn hơn giới hạn. Hiện tượng nào?|Phản xạ toàn phần|Chỉ truyền thẳng không phản xạ|Tạo ánh sáng mới
Chiếu từ không khí vào thủy tinh có xảy ra phản xạ toàn phần tại mặt đó không?|Không theo điều kiện chiết suất|Có với mọi góc|Có chỉ vì kính trong
Sợi quang dẫn ánh sáng quanh đường uốn phù hợp nhờ gì?|Nhiều lần phản xạ toàn phần ở biên lõi|Âm thanh kéo ánh sáng|Dòng nước bên trong`);
apps(9,7,`Chiếu chùm sáng trắng hẹp qua lăng kính thấy dải màu. Kết luận nào?|Các thành phần màu bị lệch khác nhau|Mọi màu có cùng góc lệch|Lăng kính tạo mọi năng lượng mới
Chiếu ánh sáng đỏ đơn sắc qua lăng kính cho gì?|Chùm đỏ bị lệch|Dải đủ màu như trắng|Ánh sáng chắc chắn biến thành xanh
Cầu vồng liên hệ quá trình nào trong giọt nước?|Khúc xạ phản xạ và tán sắc|Chỉ dòng điện|Chỉ âm phản xạ`);
apps(9,8,`Tia song song trục chính qua kính hội tụ sẽ đi thế nào?|Qua tiêu điểm ảnh|Luôn song song tia tới|Quay ngược về nguồn mọi lúc
Tia qua quang tâm thấu kính mỏng được vẽ thế nào?|Truyền thẳng|Luôn qua tiêu điểm|Bị phản xạ toàn phần chắc chắn
Một kính giữa mỏng rìa dày trong không khí thường là loại nào?|Phân kì|Hội tụ|Gương phẳng`);
apps(9,9,`Ảnh rõ của cảnh vật rất xa nằm cách kính 12 cm. Tiêu cự xấp xỉ bao nhiêu?|12 cm|24 cm|6 cm
Màn đặt lệch trục khiến ảnh khó tìm. Cần sửa gì?|Căn vật kính màn thẳng hàng phù hợp|Chỉ đổi màu màn|Tắt nguồn sáng ngay
Đo f ba lần 9,8 cm, 10,0 cm, 10,2 cm. Trung bình bao nhiêu?|10,0 cm|30,0 cm|0,2 cm`);
apps(9,10,`Kính lúp f = 10 cm có bội giác quy ước bao nhiêu?|2,5|10|0,4
Đặt vật ngoài tiêu cự kính hội tụ rồi thấy ảnh thật không phải cách dùng kính lúp thông thường. Cần điều chỉnh gì?|Đưa vật vào trong tiêu cự để quan sát ảnh ảo phóng đại|Đặt vật xa hơn vô hạn|Bỏ kính đi để tăng bội giác
Hai kính f = 5 cm và 2,5 cm. Kính nào có bội giác lớn hơn?|Kính 2,5 cm|Kính 5 cm|Bằng nhau`);
apps(9,11,`Điện trở 4 Ω mắc 12 V có dòng bao nhiêu?|3 A|48 A|0,33 A
Dây cùng chất và tiết diện dài gấp đôi thì R thế nào?|Gấp đôi|Bằng nửa|Không đổi
U = 6 V và I = 0,5 A, điện trở bao nhiêu?|12 Ω|3 Ω|0,083 Ω`);
apps(9,12,`Điện trở 3 Ω và 6 Ω nối tiếp có R tương đương bao nhiêu?|9 Ω|2 Ω|18 Ω
Hai điện trở 6 Ω và 3 Ω song song có R tương đương bao nhiêu?|2 Ω|9 Ω|3 Ω
Hai nhánh song song có dòng 0,2 A và 0,3 A. Dòng chính bao nhiêu?|0,5 A|0,1 A|0,06 A`);
apps(9,13,`Thiết bị thuần trở dùng điện áp 220 V, dòng điện 2 A, công suất bao nhiêu?|440 W|110 W|222 W
Đèn 20 W dùng 5 h tiêu thụ bao nhiêu?|0,1 kWh|100 kWh|4 kWh
Thiết bị công suất 1 kW dùng 2 h mỗi ngày trong 30 ngày dùng bao nhiêu điện?|60 kWh|15 kWh|30 kWh`);
apps(9,14,`Nam châm đứng yên so với cuộn dây kín thì có duy trì dòng cảm ứng liên tục chỉ nhờ đứng yên không?|Không vì từ thông không đổi|Có luôn|Có vì cuộn dây bằng đồng
Đưa nam châm vào rồi kéo ra cuộn dây làm dòng cảm ứng có thể thế nào?|Đổi chiều giữa hai thao tác|Luôn cùng chiều bất kể biến thiên|Biến thành dòng khí
Máy phát cần tác động cơ học để quay. Điều này cho thấy gì?|Điện năng có nguồn chuyển hóa từ cơ năng|Máy tạo năng lượng từ không có gì|Từ trường tự cung vô hạn công`);
apps(9,15,`Cắm bàn là đúng điện áp AC, bộ phận phát nóng hoạt động dựa vào gì?|Dòng điện gây tỏa nhiệt|Chỉ chiều dòng không đổi|Chỉ phản ứng quang hợp
Dùng đồng hồ chỉ có thang DC để đo AC có phải luôn cho kết quả đúng không?|Không, phải chọn thang phù hợp|Có mọi trường hợp|Có nếu dây đỏ đẹp
Điện AC trong nhà có thể gây điện giật không?|Có, cần tránh chạm phần mang điện|Không vì đổi chiều|Không nếu chỉ một tay`);
apps(9,16,`Dùng than nhanh hơn tốc độ hình thành làm trữ lượng thế nào?|Giảm dần|Tăng vô hạn|Không đổi tự động
Mặt Trời làm nóng mặt đất gây gió. Đây là liên hệ gì?|Chuyển hóa và truyền năng lượng trong tự nhiên|Năng lượng không có nguồn|Chỉ phản ứng hạt nhân trong gió
Thay nguồn điện than bằng nguồn ít carbon có thể giúp gì?|Giảm phát thải trong vận hành phù hợp|Loại mọi tác động môi trường|Tạo thêm than tức thì`);
apps(9,17,`Điện mặt trời giảm mạnh ban đêm. Hệ thống cần cân nhắc gì?|Lưu trữ hoặc nguồn bổ trợ|Coi nguồn luôn đều|Loại mọi thiết bị bảo vệ
Xây điện gió cần khảo sát yếu tố nào trước?|Chế độ gió và tác động địa điểm|Chỉ tên địa phương|Chỉ màu turbine
Năng lượng tái tạo có nghĩa hoàn toàn không tác động môi trường không?|Không, vẫn cần đánh giá vòng đời và sinh thái|Có trong mọi trường hợp|Có vì không dùng than`);
apps(9,18,`Lá nhôm mỏng được sản xuất nhờ tính chất nào?|Tính dẻo|Tính giòn tuyệt đối|Không dẫn điện
Đốt Mg tạo MgO chứng minh phản ứng loại nào?|Kim loại tác dụng oxygen|Muối tác dụng nước|Hữu cơ lên men
Sắt tác dụng HCl loãng tạo khí nào?|Hydrogen|Oxygen|Chlorine`);
apps(9,19,`Thả Fe vào dung dịch CuSO₄ thấy lớp đồng. Vì sao?|Fe hoạt động mạnh hơn Cu|Cu mạnh hơn Fe|Sulfate biến thành sắt
Thả Cu vào HCl loãng thường có giải phóng H₂ không?|Không theo dãy hoạt động thông thường|Có rất mạnh luôn luôn|Có vì Cu đứng trước H
Zn có đẩy Ag khỏi dung dịch muối bạc phù hợp không?|Có vì Zn hoạt động mạnh hơn Ag|Không vì bạc trắng|Không kim loại nào đẩy được`);
apps(9,20,`Dùng carbon khử oxide của kim loại rất hoạt động như Al có phải phương pháp công nghiệp phù hợp thường dùng không?|Không, nhôm thường cần điện phân nóng chảy|Có vì carbon khử mọi oxide|Có nếu dùng nhiều than
Tái chế lon nhôm có lợi gì?|Giảm nhu cầu quặng và năng lượng chế biến mới|Tạo nguyên tố nhôm từ hư không|Không cần phân loại vật liệu
Thêm carbon và nguyên tố khác vào nền Fe để tạo thép nhằm mục đích gì?|Điều chỉnh tính chất vật liệu|Biến Fe thành nguyên tố mới|Xóa mọi khả năng gỉ`);
apps(9,21,`Than chì dẫn điện dù là phi kim cho thấy điều gì?|Tính chất nêu chung có ngoại lệ|Mọi phi kim đều là kim loại|Mọi kim loại cách điện
Na nhường electron còn Cl nhận electron. Nguyên tố nào thể hiện tính kim loại?|Na|Cl|Cả hai là khí hiếm
SO₂ hòa nước tạo môi trường acid phù hợp đặc điểm loại oxide nào?|Oxide phi kim có tính acid|Oxide base điển hình|Kim loại nguyên chất`);
apps(9,22,`Chất C₂H₆ chỉ có C và H nên thuộc loại nào?|Hydrocarbon|Dẫn xuất có oxygen|Muối carbonate
Ethanol C₂H₅OH có thêm oxygen nên phân loại thế nào?|Dẫn xuất hydrocarbon|Hydrocarbon thuần|Đơn chất
CO₂ có carbon nhưng có xếp hợp chất hữu cơ theo bài học không?|Không|Có vì mọi chất carbon đều hữu cơ|Chỉ khi màu trắng`);
apps(9,23,`Alkane có 3 nguyên tử carbon có công thức nào?|C₃H₈|C₃H₆|C₃H₄
Đốt cháy hoàn toàn CH₄ cần tỉ lệ mol CH₄:O₂ nào?|1:2|1:1|2:1
Rò methane trong phòng kín cần tránh hành động nào?|Bật công tắc hoặc tạo lửa gây cháy nổ|Rời xa báo hỗ trợ|Thông gió an toàn theo hướng dẫn`);
apps(9,24,`Cho ethylene qua dung dịch bromine, dấu hiệu phù hợp là gì?|Màu bromine nhạt hoặc mất|Bromine thành kim loại|Sinh tinh bột
Alkene mạch hở một nối đôi có 4 carbon, công thức nào?|C₄H₈|C₄H₁₀|C₄H₆
Nhiều phân tử ethylene nối thành chuỗi là phản ứng nào?|Trùng hợp|Trung hòa acid-base|Phân rã hạt nhân`);
apps(9,25,`Tách các phân đoạn dầu mỏ bằng chưng cất dựa vào gì?|Khác nhiệt độ sôi|Khác màu nhãn chai|Chỉ khác khối lượng chai
Dầu mỏ có phải một chất tinh khiết duy nhất không?|Không, là hỗn hợp nhiều hydrocarbon|Có, chỉ CH₄|Có, chỉ C₂H₄
Đốt nhiên liệu thiếu oxygen có thể tăng sản phẩm nguy hiểm nào?|Carbon monoxide|Oxygen tinh khiết|Helium`);
apps(9,26,`Dung dịch 100 mL có 30 mL ethanol theo quy ước có độ cồn bao nhiêu?|30°|70°|3°
Đốt ethanol hoàn toàn tạo CO₂ và nước. Đây là phản ứng gì?|Cháy|Trùng hợp cellulose|Trung hòa với muối
Ethanol dễ cháy nên cần bảo quản tránh gì?|Nguồn lửa và nhiệt không an toàn|Mọi nhãn cảnh báo|Chai kín phù hợp`);
apps(9,27,`Giấm làm sủi bọt khi gặp baking soda phù hợp vì tạo khí nào?|CO₂|O₂|Cl₂
Acetic acid và NaOH vừa đủ tạo muối nào?|CH₃COONa|Na₂CO₃|NaCl
Acid acetic tác dụng ethanol có xúc tác thích hợp tạo chất gì?|Ethyl acetate và nước|Methane và oxygen|Tinh bột`);
apps(9,28,`Dầu ăn không tan trong nước gợi ý tính chất nào?|Chất béo ít tan trong nước|Dầu luôn là ion muối|Dầu là kim loại lỏng
Đun chất béo với kiềm trong quy trình phù hợp tạo muối acid béo dùng làm gì?|Xà phòng|Thủy tinh|Xi măng
Ăn chất béo cần nguyên tắc nào?|Đủ và cân đối trong khẩu phần|Loại hoàn toàn mọi chất béo|Dùng càng nhiều càng tốt`);
apps(9,29,`Dung dịch glucose cho phản ứng tráng bạc theo điều kiện bài học cho thấy tính chất nào?|Có khả năng khử ion bạc phù hợp|Là kim loại bạc sẵn|Không chứa carbon
Saccharose thủy phân tạo hai loại đường nào?|Glucose và fructose|Ethanol và methane|Cellulose và protein
Lên men glucose tạo ethanol và khí nào?|CO₂|O₂|NH₃`);
apps(9,30,`Nhỏ iodine lên lát khoai thấy xanh tím chứng tỏ có gì?|Tinh bột|Chỉ dầu|Chỉ muối ăn
Giấy chủ yếu từ cellulose nên có nguồn nguyên liệu nào phù hợp?|Sợi thực vật|Quặng sắt|Khí neon
Thủy phân hoàn toàn tinh bột và cellulose đều có thể thu đường nào?|Glucose|Saccharose duy nhất|Lactose bắt buộc`);
apps(9,31,`Lòng trắng trứng đông khi đun minh họa gì?|Protein biến tính và đông tụ|Protein biến thành nguyên tố carbon|Đường trùng hợp
Tiêu hóa protein phân cắt dần để tạo đơn vị nào cơ thể hấp thụ?|Amino acid|Chỉ glucose|Ethylene
Đốt tóc có mùi khét liên quan thành phần nào?|Protein|Kim loại|Thủy tinh`);
apps(9,32,`Túi polyethylene được tạo từ monomer nào?|Ethylene|Glucose|Amino acid
Sợi bông và nhựa PE khác nguồn gốc polymer thế nào?|Bông tự nhiên, PE tổng hợp|Cả hai đều kim loại|PE là protein
Đốt rác nhựa tùy tiện có phù hợp bảo vệ môi trường không?|Không vì có thể phát sinh chất ô nhiễm|Có vì mọi nhựa cháy sạch|Có vì nhựa tự thành oxygen`);
apps(9,33,`Khai quặng làm biến đổi địa hình, cần biện pháp nào?|Đánh giá tác động và phục hồi môi trường|Bỏ mặc hố khai thác|Xả bùn tùy ý
Tái chế vật liệu giúp sử dụng tài nguyên vỏ Trái Đất thế nào?|Tiết kiệm nguồn khai thác mới|Làm tài nguyên vô hạn|Không liên quan nguyên liệu
Phát hiện khoáng vật có kim loại không đồng nghĩa điều gì?|Luôn khai thác kinh tế và an toàn|Có thể cần đánh giá hàm lượng|Có thể cần đánh giá môi trường`);
apps(9,34,`Nung 1 mol CaCO₃ phân hủy hoàn toàn tạo bao nhiêu CO₂?|1 mol|2 mol|0,5 mol
Thủy tinh thông dụng cần nguyên liệu silica, nguồn nào phù hợp?|Cát phù hợp|Dầu ăn|Sữa
Khu nghiền đá phát tán bụi cần làm gì?|Thu gom bụi và bảo vệ người lao động|Chỉ đổi màu máy|Tăng bụi để dễ nhìn`);
apps(9,35,`Phá rừng rồi đốt gỗ ảnh hưởng carbon theo hai hướng nào?|Giảm hấp thụ và tăng phát thải CO₂|Tăng hấp thụ và giảm phát thải chắc chắn|Không thay đổi chu trình
CO₂ tăng không có nghĩa oxygen biến thành carbon. Carbon phát thải có nguồn nào?|Carbon dự trữ trong nhiên liệu và sinh khối|Tự sinh nguyên tố mới|Chỉ từ nước tinh khiết
Trồng cây có thay thế hoàn toàn việc giảm đốt hóa thạch không?|Không, cần phối hợp nhiều biện pháp|Có trong mọi mức phát thải|Có vì cây hấp thụ vô hạn`);
apps(9,36,`Con có một số nét giống bố mẹ minh họa hiện tượng gì?|Di truyền|Chỉ biến đổi khí hậu|Nhiễm điện
Anh chị em cùng bố mẹ vẫn khác một số đặc điểm minh họa gì?|Biến dị|Không có di truyền|Biến thành loài khác
Nghiên cứu tính trạng cần phân biệt yếu tố nào?|Di truyền và ảnh hưởng môi trường|Chỉ tên người|Chỉ màu sách`);
apps(9,37,`Aa × aa với trội hoàn toàn cho tỉ lệ kiểu hình nào?|1 trội : 1 lặn|3 trội : 1 lặn|Toàn trội
AA × aa tạo F₁ kiểu gene loại nào?|Toàn dị hợp|Toàn đồng hợp trội|Toàn đồng hợp lặn
Aa × Aa cho xác suất con aa bao nhiêu?|1/4|1/2|3/4`);
apps(9,38,`Đoạn DNA có 100 nucleotide A, theo bổ sung có bao nhiêu T?|100|50|200
Một mạch DNA có trình tự A T G C, mạch bổ sung là gì?|T A C G|A T G C|U A C G
Phân tử RNA dùng U thay T, nếu thấy U thì điều nào phù hợp?|Có thể là RNA|Chắc chắn DNA thông thường|Là protein`);
apps(9,39,`Một DNA nhân đôi hai lần tạo bao nhiêu phân tử DNA nếu hoàn tất?|4|2|8
Mạch khuôn DNA A T G được phiên mã thành RNA nào?|U A C|T A C|A U G
DNA nhân đôi giữ một mạch cũ trong mỗi phân tử con gọi là gì?|Bán bảo tồn|Phân li độc lập|Trung hòa`);
apps(9,40,`mRNA có 12 nucleotide mã hóa liên tiếp chia thành bao nhiêu bộ ba?|4|12|36
Một gene đổi trình tự có thể làm protein đổi vì sao?|Thông tin qua mRNA quy định trình tự amino acid|Protein không liên quan gene|RNA luôn giống protein
Nếu ribosome không hoạt động bình thường, quá trình nào bị ảnh hưởng trực tiếp?|Dịch mã|Tái bản DNA duy nhất|Quang hợp ngoài cơ thể`);
apps(9,41,`Mất một nucleotide trong vùng mã hóa có thể gây hậu quả gì?|Thay đổi cách đọc bộ ba phía sau|Luôn không ảnh hưởng|Tạo thêm toàn bộ nhiễm sắc thể
Mọi đột biến gene có truyền cho con không?|Không, phụ thuộc tế bào và sinh sản liên quan|Có luôn luôn|Không bao giờ
Một đột biến có lợi trong môi trường này có chắc có lợi mọi nơi không?|Không|Có vì có lợi là tuyệt đối|Có nếu hiếm`);
apps(9,42,`Loài có 2n = 12 thì giao tử bình thường có bao nhiêu nhiễm sắc thể?|6|12|24
Ở người, tế bào sinh dưỡng bình thường có 23 cặp, tổng bao nhiêu?|46|23|92
Hai nhiễm sắc thể tương đồng có phải luôn mang allele giống hệt không?|Không, có thể mang allele khác của cùng gene|Có luôn luôn|Không có gene`);
apps(9,43,`Tế bào 2n = 8 nguyên phân tạo hai tế bào con, mỗi tế bào có bao nhiêu nhiễm sắc thể?|8|4|16
Tế bào 2n = 8 giảm phân bình thường tạo tế bào n có bao nhiêu?|4|8|16
Giao tử n = 4 kết hợp giao tử n = 4 tạo hợp tử bao nhiêu nhiễm sắc thể?|8|4|16`);
apps(9,44,`Trứng X kết hợp tinh trùng Y tạo cặp nào?|XY|XX|YY
Theo mô hình ngẫu nhiên đơn giản, tinh trùng X và Y tỉ lệ ngang nhau cho xác suất XX xấp xỉ bao nhiêu?|1/2|1/4|1
Có thể đổ trách nhiệm sinh con trai hay gái cho người mẹ theo mô hình XX–XY không?|Không, trứng thường chỉ mang X|Có vì mẹ tạo cả X và Y|Có vì bố chỉ tạo X`);
apps(9,45,`Hai gene trên cùng nhiễm sắc thể thường có xu hướng nào?|Di truyền cùng nhau|Luôn phân li độc lập hoàn toàn|Không thể được truyền
Nếu bộ đơn bội loài có n = 5, số nhóm liên kết tối đa cơ bản là bao nhiêu?|5|10|25
Giữ một nhóm tính trạng tốt qua các thế hệ có thể liên quan điều gì?|Các gene liên kết cùng nhiễm sắc thể|Không có vật chất di truyền|Mọi gene ở nhiễm sắc thể khác nhau`);
apps(9,46,`Loài 2n = 10, thể ba có tổng bao nhiêu nhiễm sắc thể?|11|9|30
Loài 2n = 10, thể một có tổng bao nhiêu?|9|11|20
Loài n = 5, thể tam bội có bao nhiêu nhiễm sắc thể?|15|6|12`);
apps(9,47,`Gia đình có bệnh di truyền muốn hiểu nguy cơ cho con nên tìm ai?|Chuyên gia tư vấn di truyền hoặc cơ sở y tế phù hợp|Người đoán qua ảnh|Quảng cáo không căn cứ
Một kết quả gene cá nhân có thể công khai không cần đồng ý không?|Không, cần tôn trọng quyền riêng tư và quy định|Có vì là khoa học|Có nếu tò mò
Hôn nhân cận huyết tăng nguy cơ allele lặn có hại biểu hiện vì sao?|Tăng khả năng hai người cùng mang allele từ tổ tiên chung|Luôn tạo gene mới có hại|Làm mọi gene trở thành trội`);
apps(9,48,`Vi khuẩn mang gene insulin người tạo sản phẩm nào là mục tiêu?|Insulin|Tế bào người hoàn chỉnh|Nhiễm sắc thể người đầy đủ
Một giống cây chuyển gene trước ứng dụng cần làm gì?|Đánh giá hiệu quả và an toàn theo quy định|Chỉ xem màu cây|Bỏ qua tác động sinh thái
Công nghệ gene khác chọn giống truyền thống chủ yếu ở điểm nào?|Có thể tác động trực tiếp vật chất di truyền|Không có DNA|Không cần thử nghiệm`);
apps(9,49,`Vi khuẩn có biến dị kháng thuốc sống sót và sinh sản khi dùng kháng sinh. Minh họa gì?|Chọn lọc tự nhiên|Vi khuẩn muốn kháng nên tự tạo đúng biến dị|Thuốc luôn tạo cùng gene ở mọi tế bào
Người chọn cây quả lớn làm giống là hình thức nào?|Chọn lọc nhân tạo|Chỉ chọn lọc tự nhiên|Không có di truyền
Cá thể thích nghi tốt có ý nghĩa tiến hóa khi nào?|Có khả năng sống sót và sinh sản truyền đặc điểm|Chỉ sống lâu nhưng không sinh sản luôn đủ|Chỉ có kích thước lớn`);
apps(9,50,`Một số chim di cư nhập vào quần thể và sinh sản có thể gây gì?|Di nhập gene|Chỉ mất mọi allele|Không ảnh hưởng di truyền bao giờ
Bão làm chết ngẫu nhiên nhiều cá thể quần thể nhỏ có thể đổi tần số allele bởi gì?|Biến động di truyền|Mọi allele được chọn theo lợi ích|Tái bản không theo bổ sung
Đột biến và tái tổ hợp khác nhau chủ yếu thế nào?|Đột biến có thể tạo allele mới, tái tổ hợp sắp xếp allele|Cả hai luôn tạo nguyên tố mới|Tái tổ hợp không liên quan sinh sản`);
apps(9,51,`Hóa thạch sinh vật biển ở lớp đá cổ giúp suy luận gì?|Khu vực từng có môi trường biển trong lịch sử phù hợp|Biển hiện nay chắc chắn đang ở đó|Sinh vật hóa thạch còn sống
Sinh vật đa bào xuất hiện sau tế bào đơn giản cho thấy điều gì?|Lịch sử sự sống có quá trình biến đổi lâu dài|Mọi loài xuất hiện đồng thời|Không có quan hệ tiến hóa
Tuyệt chủng hàng loạt làm lịch sử sự sống thế nào?|Nhiều nhóm mất đi và nhóm sống sót tiếp tục phân hóa|Mọi sinh vật luôn biến mất hết|Không ảnh hưởng đa dạng`);


// Keep semantically equivalent wording out of the same answer set.
scienceSpecs[7][18].rows[0]=['Không gian quanh nam châm có gì?','Từ trường','Không có tác dụng vật lí','Chỉ có trọng lực mà không có tác dụng từ'];
scienceSpecs[7][18].rows[6]=['Trái Đất có đặc điểm từ nào?','Có từ trường','Không có từ trường','Chỉ có từ trường bên trong lõi và không bên ngoài'];
scienceSpecs[7][18].rows[8]=['Quanh dây dẫn có dòng điện tồn tại gì?','Từ trường','Không có tác dụng từ','Chỉ có vùng chân không'];
focus(8,1,[['Thu gọn 2x × 3x²y được gì?','6x³y','5x³y','6x²y'],['Hệ số của −5x²y là bao nhiêu?','−5','5','2'],['Hai đơn thức nào đồng dạng?','3x²y và −2x²y','3x²y và 3xy²','x và x²']]);
focus(8,2,[['Thu gọn 2x²y + 3x²y − 1 được gì?','5x²y − 1','5x⁴y² − 1','6x²y − 1'],['Giá trị x² + y tại x = 2, y = −1 bằng bao nhiêu?','3','5','−5'],['Đa thức x² − x² + 3 có bậc bao nhiêu?','0','2','1']]);
focus(8,3,[['(x + y) + (2x − y) bằng gì?','3x','3x + 2y','x'],['(x + y) − (x − y) bằng gì?','2y','0','2x'],['Tại x = 1, y = 2, tổng x + y và x − y bằng bao nhiêu?','2','4','0']]);
focus(8,4,[['Nhân 2x(x + y) được gì?','2x² + 2xy','2x² + y','2x + 2xy'],['(x + y)(x − y) bằng gì?','x² − y²','x² + y²','x² − 2xy + y²'],['Trong (x + 2)(x + 3), hệ số tự do bao nhiêu?','6','5','1']]);
focus(8,5,[['6x²y : 3xy bằng gì?','2x','2xy','3x'],['Đa thức x² + xy có chia hết cho đơn thức x không?','Có, thương x + y','Không vì có y','Có, thương x²y'],['Chia 4x³ − 8x² cho 4x², thương là gì?','x − 2','x + 2','x² − 2']]);
focus(8,10,[['Tứ giác có ba góc vuông thì góc thứ tư bao nhiêu?','90°','180°','60°'],['Tứ giác có bao nhiêu đường chéo?','2','4','6'],['Các góc 80°, 100°, 90°, 100° có thể là bốn góc tứ giác không?','Không vì tổng là 370°','Có vì mọi góc dưới 180°','Có vì có góc vuông']]);
focus(8,11,[['Hình thang cân có hai đường chéo thế nào?','Bằng nhau','Luôn vuông góc','Luôn song song'],['Góc A của hình thang cân ABCD, AB song song CD, bằng 70°. Góc D bao nhiêu?','110°','70°','90°'],['Hình thang có hai góc kề một đáy bằng nhau thì là gì?','Hình thang cân','Luôn hình vuông','Luôn hình thoi']]);
focus(8,12,[['Hai đường chéo hình bình hành có tính chất nào?','Cắt nhau tại trung điểm mỗi đường','Luôn bằng nhau','Luôn vuông góc'],['Hình bình hành có cạnh đối AB = 7 cm thì CD bằng bao nhiêu?','7 cm','14 cm','3,5 cm'],['Tứ giác có hai cặp cạnh đối bằng nhau là hình gì?','Hình bình hành','Luôn hình vuông','Luôn tam giác']]);
focus(8,13,[['Hình chữ nhật có đường chéo 10 cm, một cạnh 6 cm. Cạnh còn lại bao nhiêu?','8 cm','4 cm','16 cm'],['Hình bình hành có một góc vuông là hình gì?','Hình chữ nhật','Luôn hình thoi','Không thể tồn tại'],['Hai đường chéo hình chữ nhật có quan hệ nào?','Bằng nhau và cắt tại trung điểm','Luôn vuông góc','Không bằng nhau']]);
focus(8,15,[['Trong tam giác ABC, D nằm giữa A,B; E nằm giữa A,C; DE song song BC. AD = 2, DB = 4, AE = 3. EC bằng bao nhiêu?','6','3','1,5'],['Trong tam giác ABC, D nằm giữa A,B; E nằm giữa A,C và AD/AB = AE/AC. DE thế nào với BC theo Thalès đảo?','Song song','Vuông góc','Trùng nhau'],['Trong tam giác ABC, D nằm giữa A,B; E nằm giữa A,C; DE song song BC và AD/AB = 1/3. Tỉ số DE/BC bằng gì?','1/3','2/3','3']]);
focus(8,16,[['M,N là trung điểm AB,AC. MN thế nào với BC?','Song song','Vuông góc trong mọi tam giác','Trùng BC'],['Đường trung bình MN dài 4 cm thì cạnh song song nó dài bao nhiêu?','8 cm','2 cm','4 cm'],['Qua trung điểm một cạnh và song song cạnh thứ hai thì cắt cạnh còn lại tại đâu?','Trung điểm cạnh đó','Đỉnh đối diện','Điểm bất kì']]);
focus(8,18,[['Dữ liệu nào có thứ tự tự nhiên?','Mức hài lòng: thấp, vừa, cao','Màu mắt','Tên tỉnh'],['Muốn biết chiều cao trung bình học sinh trường, chỉ đo đội bóng rổ có hạn chế gì?','Mẫu có thể không đại diện','Mẫu luôn hoàn hảo','Không thể tính trung bình'],['Dữ liệu số lượng sách 2, 3, −5 có điểm nào cần kiểm tra?','−5 vì số sách không âm','2 vì quá chẵn','3 vì là số nguyên tố']]);
focus(8,19,[['Theo dõi nhiệt độ từng giờ phù hợp biểu đồ nào?','Đoạn thẳng','Chỉ quạt tròn','Không biểu đồ nào'],['Tỉ lệ 25% toàn bộ tương ứng góc quạt bao nhiêu?','90°','25°','180°'],['So sánh lượng mưa hai vùng theo tháng phù hợp nhất biểu đồ nào?','Cột kép','Chỉ một con số','Sơ đồ góc tam giác']]);
focus(8,20,[['Sản lượng tăng từ 40 lên 50 tấn. Tăng bao nhiêu phần trăm?','25%','10%','20%'],['Mẫu có 20 người trong tổng 100 người. Nhóm đó chiếm bao nhiêu?','20%','80%','5%'],['Biểu đồ cột bỏ gốc 0 có thể khiến nhận xét sai thế nào?','Phóng đại chênh lệch thị giác','Thay đổi số liệu thật','Chứng minh quan hệ nhân quả']]);
focus(8,21,[['(x + 1)/(x² − 4) xác định khi nào?','x khác 2 và −2','Chỉ x khác 2','Mọi x'],['Tại x = 2, phân thức (x + 1)/x có giá trị nào?','3/2','2/3','3'],['Hai phân thức A/B và C/D bằng nhau khi nào ở miền xác định?','AD = BC','AB = CD','A + B = C + D']]);
focus(8,22,[['Rút gọn (x² − 1)/(x − 1), giữ x ≠ 1, được gì?','x + 1','x − 1','x² + 1'],['Rút gọn phân thức có được bỏ điều kiện mẫu ban đầu không?','Không','Có luôn','Chỉ khi tử bằng 0'],['Nhân cả tử mẫu 1/x với x + 1, cần điều kiện nào thêm?','x khác −1','x bằng −1','Không cần quan tâm']]);
focus(8,25,[['2x − 6 = 0 có nghiệm bao nhiêu?','3','−3','12'],['Phương trình 0x = 5 có bao nhiêu nghiệm?','Không có','Một nghiệm x = 5','Vô số'],['Phương trình 0x = 0 có bao nhiêu nghiệm?','Vô số','Không có','Chỉ x = 0']]);
focus(8,26,[['Tuổi mẹ hơn con 25 và tổng tuổi 45. Con bao nhiêu tuổi?','10','20','35'],['Chọn ẩn số sản phẩm cần điều kiện gì?','Số nguyên không âm phù hợp bài','Mọi số thực âm','Không cần điều kiện'],['Giải được nghiệm âm cho chiều dài cần xử lí thế nào?','Loại vì không thỏa điều kiện','Luôn nhận','Đổi dấu thành dương tùy ý']]);
focus(8,27,[['Quan hệ y² = x có luôn xác định một hàm số y theo x trên x > 0 không?','Không vì mỗi x có hai y','Có vì có chữ y','Có vì là phương trình'],['Điểm (2; 5) có thuộc y = 2x + 1 không?','Có','Không vì 2 + 1 khác 5','Không vì x khác y'],['Trong bảng hàm số, mỗi giá trị x được gán bao nhiêu y?','Đúng một','Luôn hai','Không giới hạn']]);
focus(8,29,[['y = 2x + 1 và y = 2x − 3 có vị trí nào?','Song song','Vuông góc','Trùng nhau'],['Đường thẳng y = −3x + 2 có hệ số góc nào?','−3','2','3'],['Hai đường thẳng có hệ số góc khác nhau thì thế nào trong mặt phẳng?','Cắt nhau','Song song','Luôn trùng nhau']]);
focus(8,30,[['Gieo xúc xắc sáu mặt, kết quả thuận lợi số lớn hơn 4 gồm gì?','5 và 6','4 và 5 và 6','Chỉ 6'],['Tung hai đồng xu phân biệt có bao nhiêu kết quả có thể?','4','2','3'],['Hộp thẻ 1 đến 10 có bao nhiêu kết quả thuận lợi cho số chia hết cho 3?','3','4','5']]);
focus(8,31,[['Tung hai đồng xu cân đối độc lập, xác suất cả hai ngửa là gì?','1/4','1/2','3/4'],['Gieo xúc xắc cân đối, xác suất số lớn hơn 4 là gì?','1/3','2/3','1/6'],['Xác suất luôn thuộc khoảng nào?','Từ 0 đến 1','Lớn hơn 1','Nhỏ hơn 0']]);
focus(8,32,[['100 lần thử có 47 lần thành công. Xác suất thực nghiệm bao nhiêu?','0,47','0,53','47'],['Xác suất lí thuyết 1/2 có đảm bảo đúng 50 lần thành công trong 100 lần không?','Không','Có chắc chắn','Chỉ nếu thử nhanh'],['Nên tăng số lần thử để làm gì?','Thường cải thiện độ ổn định của ước lượng','Đảm bảo không còn ngẫu nhiên','Đổi xác suất lí thuyết tùy ý']]);
focus(8,34,[['Hai tam giác có hai góc tương ứng bằng nhau thì kết luận nào?','Đồng dạng theo g.g','Luôn bằng nhau','Luôn vuông'],['Hai cạnh tỉ lệ 2:3 và góc xen giữa bằng nhau đủ kết luận gì?','Đồng dạng theo c.g.c','Bằng nhau theo c.c.c','Không liên quan'],['Các cạnh 2,3,4 và 4,6,9 có đủ tỉ lệ để đồng dạng c.c.c không?','Không','Có vì hai cặp tỉ lệ','Có vì đều tam giác']]);
focus(8,35,[['Ba cạnh 5,12,13 tạo tam giác vuông không?','Có vì 5² + 12² = 13²','Không vì 5 + 12 khác 13','Không vì đều lẻ'],['Tam giác vuông cạnh huyền 10 cm, cạnh góc vuông 6 cm. Cạnh còn lại bao nhiêu?','8 cm','4 cm','16 cm'],['Thang dài 5 m chân cách tường 3 m, tường vuông đất. Đầu thang cao bao nhiêu?','4 m','2 m','8 m']]);
focus(8,36,[['Hai tam giác vuông có một góc nhọn bằng nhau thì sao?','Đồng dạng','Luôn bằng nhau','Không có quan hệ'],['Hai tam giác vuông có hai cạnh góc vuông tương ứng tỉ lệ thì sao?','Đồng dạng','Luôn cân','Luôn đều'],['Hai tam giác vuông cùng cạnh huyền nhưng khác góc nhọn có chắc đồng dạng không?','Không','Có luôn','Chỉ vì cùng vuông nên có']]);
focus(8,37,[['Ảnh phóng to k = 2 có diện tích gấp bao nhiêu hình gốc?','4','2','8'],['Hai hình đồng dạng có góc tương ứng thế nào?','Bằng nhau','Gấp k','Gấp k²'],['Thu nhỏ độ dài còn 1/3 làm chu vi thế nào?','Còn 1/3','Còn 1/9','Không đổi']]);
focus(9,2,[['Hệ x + y = 5, x − y = 1 có nghiệm nào?','(3; 2)','(2; 3)','(1; 4)'],['Hệ x + y = 1, 2x + 2y = 3 có bao nhiêu nghiệm?','Không có','Một','Vô số'],['Hệ x + y = 1, 2x + 2y = 2 có bao nhiêu nghiệm?','Vô số','Không có','Đúng hai']]);
focus(9,3,[['Tổng hai số 20, hiệu số lớn với số nhỏ là 4. Số lớn bao nhiêu?','12','8','16'],['Hai ẩn là số gà và chó cần điều kiện nào?','Nguyên không âm','Mọi số thực','Luôn âm'],['Giải hệ được số vé là 2,5 chiếc cần làm gì?','Đối chiếu dữ kiện vì không thỏa tính nguyên','Luôn nhận','Tự làm tròn mà không kiểm tra']]);
focus(9,4,[['(x − 2)(x + 3) = 0 có nghiệm nào?','2 và −3','−2 và 3','Chỉ 2'],['Phương trình chứa mẫu x − 1 cần điều kiện nào?','x ≠ 1','x = 1','Mọi x'],['Sau quy đồng thu nghiệm x = 1 nhưng mẫu ban đầu x − 1. Cần xử lí thế nào?','Loại nghiệm','Nhận nghiệm','Tự đổi thành −1']]);
focus(9,5,[['Nếu a < b, nhân hai vế với −3 được gì?','−3a > −3b','−3a < −3b','−3a = −3b'],['Nếu a ≤ b thì a + 5 và b + 5 thế nào?','a + 5 ≤ b + 5','a + 5 ≥ b + 5 luôn','a + 5 = b + 5 luôn'],['Với x thực, x² luôn thỏa điều gì?','x² ≥ 0','x² < 0','x² > 0 không có ngoại lệ']]);
focus(9,6,[['Giải −2x > 6.','x < −3','x > −3','x < 3'],['Số nào thỏa 3x − 1 ≤ 5?','2','3','4'],['Bất phương trình x > 2 có nhận x = 2 không?','Không','Có','Chỉ khi nguyên']]);
focus(9,8,[['√(9 × 4) bằng bao nhiêu?','6','36','13'],['√(25/16) bằng bao nhiêu?','5/4','25/4','4/5'],['Có áp dụng √(ab) = √a√b trong số thực cho a = b = −1 không?','Không vì căn từng số âm không xác định','Có vì tích bằng 1','Có trong mọi trường hợp']]);
focus(9,9,[['Rút gọn 3√2 + 2√2.','5√2','5√4','6√2'],['Trục căn 1/√2 được gì?','√2/2','√2','2√2'],['Rút gọn √(x²) với x < 0.','−x','x','x²']]);
focus(9,10,[['Căn bậc ba của 0 bằng bao nhiêu?','0','1','Không xác định'],['Căn bậc ba của x³ với x thực bằng gì?','x','|x|','x²'],['Căn bậc ba của 1/8 bằng bao nhiêu?','1/2','1/4','1/8']]);
focus(9,12,[['Tam giác vuông có cạnh kề góc 45° dài 5 cm. Cạnh đối góc đó dài bao nhiêu?','5 cm','10 cm','2,5 cm'],['Thang 10 m tạo với đất góc 30°. Độ cao đầu thang bao nhiêu?','5 m','10 m','20 m'],['Cạnh đối α = 6 và cạnh kề α = 8. tan α bằng bao nhiêu?','3/4','4/3','3/5']]);
focus(9,13,[['Điểm M cách O 3 cm với đường tròn (O;5 cm) nằm ở đâu?','Bên trong đường tròn','Trên đường tròn','Bên ngoài'],['Đường tròn đường kính 12 cm có bán kính bao nhiêu?','6 cm','24 cm','12 cm'],['Đường tròn có bao nhiêu trục đối xứng?','Vô số','Một','Hai']]);
focus(9,14,[['Đường kính vuông góc một dây không qua tâm thì đi qua đâu của dây?','Trung điểm dây','Một đầu mút','Điểm bất kì'],['Trong cùng đường tròn, hai dây bằng nhau chắn các cung nhỏ thế nào?','Bằng nhau','Luôn bù nhau','Không thể so sánh'],['Dây lớn nhất trong một đường tròn là gì?','Đường kính','Bán kính','Mọi dây bằng nhau']]);
focus(9,16,[['Đường tròn R = 5 cm và d từ tâm đến đường thẳng bằng 3 cm có mấy giao điểm?','2','1','0'],['Bán kính qua tiếp điểm với tiếp tuyến có quan hệ nào?','Vuông góc','Song song','Tạo góc 30° luôn'],['Từ M ngoài đường tròn có hai tiếp tuyến MA,MB. Độ dài thế nào?','MA = MB','MA luôn gấp đôi MB','Không có quan hệ']]);
focus(9,17,[['Hai đường tròn R = 5, r = 2, khoảng cách tâm 8 có vị trí nào?','Ngoài nhau','Cắt nhau','Tiếp xúc ngoài'],['Hai đường tròn R = 5, r = 2, khoảng cách tâm 3 có vị trí nào?','Tiếp xúc trong','Tiếp xúc ngoài','Cắt nhau hai điểm'],['Hai đường tròn bán kính 5 và 3, tâm cách 4 có mấy giao điểm?','2','1','0']]);
focus(9,18,[['Đồ thị y = −2x² mở về phía nào?','Phía dưới','Phía trên','Sang phải'],['Đồ thị y = 3x² đối xứng qua đường nào?','Trục Oy','Trục Ox','Đường y = x'],['Điểm nào thuộc y = x²?','(−2; 4)','(2; −4)','(0; 1)']]);
focus(9,21,[['Hình chữ nhật rộng x dài x + 3 có diện tích 40. Phương trình nào?','x(x + 3) = 40','2x + 3 = 40','x² + 3 = 40'],['Giải phương trình thực tế được chiều rộng −8 và 5. Chọn gì?','5','−8','Cả hai'],['Hai số liên tiếp có tích 20, biết đều dương. Hai số là gì?','4 và 5','−5 và −4','2 và 10']]);
focus(9,22,[['Dữ liệu 1,2,2,3,2 có tần số giá trị 2 bao nhiêu?','3','2','5'],['Tổng tần số trong bảng bằng gì?','Tổng số quan sát','Số nhóm bất kì','Trung bình dữ liệu'],['Giá trị có tần số lớn nhất gọi thường là gì?','Mốt','Trung điểm','Bán kính']]);
focus(9,23,[['Giá trị xuất hiện 6 lần trong 24 quan sát có tần số tương đối bao nhiêu?','25%','6%','24%'],['Tổng tần số tương đối của mọi nhóm đầy đủ bằng bao nhiêu?','100%','24%','360%'],['Nhóm chiếm 30% của 200 quan sát có tần số bao nhiêu?','60','30','6000']]);
focus(9,24,[['Giá trị 20 thuộc nhóm nào trong [10;20) và [20;30)?','[20;30)','[10;20)','Cả hai'],['Nhóm [10;20) có giá trị đại diện bao nhiêu?','15','10','20'],['Tần số hai nhóm 8 và 12 trên tổng 40, phần còn lại có tần số bao nhiêu?','20','40','4']]);
focus(9,25,[['Tung hai đồng xu phân biệt có không gian mẫu bao nhiêu kết quả?','4','2','3'],['Gieo hai xúc xắc phân biệt có bao nhiêu cặp kết quả có thứ tự?','36','12','6'],['Rút thẻ số 1 đến 5, biến cố số lớn hơn 5 thuộc loại nào?','Không thể','Chắc chắn','Có xác suất 1']]);
focus(9,26,[['Hai xúc xắc cân đối độc lập có xác suất tổng bằng 2 là bao nhiêu?','1/36','1/6','1/12'],['Xác suất biến cố đối của A khi P(A) = 0,3 bằng bao nhiêu?','0,7','0,3','1,3'],['Tung hai đồng xu cân đối độc lập, xác suất có đúng một ngửa bao nhiêu?','1/2','1/4','3/4']]);
focus(9,27,[['Góc nội tiếp chắn nửa đường tròn bằng bao nhiêu?','90°','180°','45°'],['Hai góc nội tiếp chắn cùng một cung có quan hệ nào?','Bằng nhau','Luôn bù nhau','Gấp đôi nhau'],['Góc nội tiếp 40° chắn cung có số đo bao nhiêu?','80°','20°','140°']]);
focus(9,29,[['Tứ giác có góc đối 80° và 100° cùng tổng 180° có thể dùng để chứng minh gì?','Nội tiếp đường tròn','Luôn là hình vuông','Luôn có bốn cạnh bằng nhau'],['Góc A = 90° trong tứ giác nội tiếp ABCD thì góc C bao nhiêu?','90°','180°','45°'],['Mọi hình chữ nhật có nội tiếp được một đường tròn không?','Có','Không','Chỉ hình vuông']]);
focus(9,30,[['Góc ở tâm chắn cạnh của lục giác đều bằng bao nhiêu?','60°','120°','90°'],['Mỗi góc trong ngũ giác đều bằng bao nhiêu?','108°','72°','120°'],['Đa giác đều có n cạnh thì tổng góc trong bằng gì?','(n − 2) × 180°','n × 180°','360°/n']]);

// Additional comparisons and explanations; no question-text answer matching.
function extra(g,n,text){const r=text.split('\n').map(x=>x.split('|'));if(r.length!==2||r.some(x=>x.length!==4))throw Error(`extra ${g}/${n}`);scienceSpecs[g][n-1].rows[7]=r[0];scienceSpecs[g][n-1].rows[9]=r[1];}
extra(6,1,`Nghiên cứu sự sống khác nghiên cứu thiên thể chủ yếu ở yếu tố nào?|Đối tượng nghiên cứu|Màu sách|Số người học
Máy giặt tự hoạt động nhưng cây đậu là vật sống. Điểm phân biệt chính nào?|Cây có tế bào và thực hiện các hoạt động sống|Máy có chuyển động|Cây luôn cao hơn máy`);
extra(6,2,`Vì sao không nếm hóa chất chưa biết?|Có thể độc hoặc gây bỏng|Mọi chất đều ngọt|Nếm làm tăng độ chính xác
Cầm ống nghiệm bằng kẹp khi đun có lợi gì?|Hạn chế tiếp xúc trực tiếp với vật nóng|Làm hóa chất mất độc|Ngăn mọi phản ứng`);
extra(6,3,`Quan sát gân lá bằng kính lúp khác nhìn thường ở điểm nào?|Chi tiết nhìn thấy được phóng lớn|Lá thật tăng kích thước|Lá tự phát sáng
Vì sao phải giữ mặt kính sạch?|Bụi làm giảm độ rõ ảnh|Bụi làm kính thành nam châm|Bụi tăng độ phóng đại`);
extra(6,4,`Quan sát tế bào cần tiêu bản mỏng vì sao?|Ánh sáng dễ đi qua, ít lớp chồng ảnh|Làm tế bào lớn thật|Thay thế hoàn toàn nguồn sáng
Từ vật kính 10× sang 40× với thị kính giữ nguyên, độ phóng đại tăng mấy lần?|4 lần|30 lần|40 lần`);
extra(6,5,`Thước 20 cm chia 1 mm và thước 1 m chia 1 cm, thước nào phù hợp đo đường kính bút?|Thước chia 1 mm|Thước chia 1 cm|Cả hai có độ chia như nhau
Vì sao đặt một đầu vật đúng vạch 0?|Đọc trực tiếp chiều dài ở đầu kia|Loại mọi sai số tuyệt đối|Làm vật thẳng hơn`);
extra(6,6,`Cân 500 g và cân 5 kg khác nhau điều gì nếu cùng kiểu?|Giới hạn đo|Đơn vị thời gian|Tính chất của vật được cân
Vì sao cần trừ khối lượng hộp khi cân gạo trong hộp?|Chỉ cần khối lượng gạo|Hộp không có khối lượng|Gạo làm hộp nhẹ đi`);
extra(6,7,`Đồng hồ bấm giây thích hợp đo cuộc chạy hơn lịch tháng vì sao?|Độ chia thời gian phù hợp hơn|Lịch không có số|Chạy không cần thời gian
Thời gian trung bình ba lượt 12, 13, 14 s là bao nhiêu?|13 s|39 s|2 s`);
extra(6,8,`Cốc 60°C và cốc 30°C cho tiếp xúc nhiệt, năng lượng truyền chủ yếu chiều nào?|Từ cốc nóng sang cốc lạnh|Từ lạnh sang nóng tự phát|Không truyền vì cùng là nước
Vì sao cần chờ số chỉ nhiệt kế ổn định?|Nhiệt kế cần gần cân bằng nhiệt với vật đo|Nhiệt độ luôn tăng vô hạn|Thang chia tự đổi`);
extra(6,9,`Đường và muối đều trắng nhưng có cùng mọi tính chất không?|Không, chúng là các chất khác nhau|Có vì cùng màu|Có vì đều hạt nhỏ
Nến nóng chảy và nến cháy khác nhau ở điểm nào?|Cháy tạo chất mới, nóng chảy chỉ đổi thể|Cả hai chỉ đổi màu|Nóng chảy luôn tạo khí mới`);
extra(6,10,`Nước trong chai đổi hình theo chai nhưng giữ thể tích cho thấy thể nào?|Thể lỏng|Thể rắn|Chân không
Hơi nước gặp nắp lạnh và nước đóng đá khác nhau thế nào?|Ngưng tụ là khí→lỏng, đông đặc là lỏng→rắn|Cả hai là lỏng→khí|Cả hai là rắn→lỏng`);
extra(6,11,`Nitrogen nhiều hơn oxygen trong không khí nhưng nến cần khí nào để cháy?|Oxygen|Nitrogen|Carbon dioxide
Vì sao cần giảm bụi từ công trường?|Bụi có thể làm ô nhiễm và hại hô hấp|Bụi làm tăng oxygen|Bụi luôn là chất dinh dưỡng`);
extra(6,12,`Cao su làm dây chun còn thủy tinh làm cốc vì khác tính chất nào?|Đàn hồi và độ cứng, trong suốt|Cả hai đều là khí|Cả hai đều dẫn điện như đồng
Vì sao không dùng tay cầm kim loại trần cho nồi nóng?|Kim loại truyền nhiệt tốt dễ gây bỏng|Kim loại không bền|Kim loại luôn tan trong nước`);
extra(6,13,`Quặng sắt và thanh thép khác nhau ở vai trò sản xuất nào?|Quặng là nguyên liệu, thép là vật liệu đã chế biến|Cả hai đều thức ăn|Thép là nguyên liệu tự nhiên duy nhất
Vì sao tận dụng phế liệu có thể giảm khai mỏ?|Thay thế một phần nguyên liệu mới|Tạo thêm quặng dưới đất|Làm quặng tự tái tạo nhanh`);
extra(6,14,`Than và khí thiên nhiên giống nhau ở vai trò nào?|Đều có thể làm nhiên liệu|Đều luôn ở thể rắn|Đều không cháy
Vì sao bếp cháy thiếu không khí thường kém hiệu quả?|Không đủ oxygen cho cháy hoàn toàn|Có quá nhiều oxygen|Nhiên liệu tự hết năng lượng trước cháy`);
extra(6,15,`Cơm và trứng bổ sung nhau trong bữa ăn vì sao?|Cung cấp các nhóm chất khác nhau|Có cùng thành phần hoàn toàn|Trứng không có dinh dưỡng
Vì sao cần rửa rau đúng cách trước chế biến?|Giảm đất bẩn và tác nhân nhiễm bẩn|Tạo thêm protein|Biến rau thành chất tinh khiết`);
extra(6,16,`Nước cất và nước muối khác nhau ở thành phần thế nào?|Nước muối có thêm chất tan|Cả hai chỉ có muối|Nước cất là hỗn hợp dầu
Vì sao khuấy giúp đường tan nhanh hơn trong nước?|Tăng tiếp xúc giữa đường và nước|Đổi đường thành nguyên tố|Làm nước thành chất rắn`);
extra(6,17,`Lọc và cô cạn khác nhau ở cơ sở nào?|Lọc theo kích thước hạt, cô cạn cho dung môi bay hơi|Cả hai chỉ dùng từ tính|Cô cạn luôn giữ nguyên nước lỏng
Vì sao dùng nam châm không tách được muối đã tan khỏi nước?|Muối tan không bị hút như mạt sắt|Nước không có thể tích|Muối biến mất hoàn toàn`);
extra(6,18,`Cơ thể đơn bào và đa bào khác nhau trước hết ở đâu?|Số tế bào tạo cơ thể|Có hay không có sự sống|Có hay không có khối lượng
Vì sao nói tế bào là đơn vị cơ bản của sự sống?|Cấu tạo và hoạt động sống diễn ra ở tế bào|Mọi tế bào đều thấy bằng mắt|Tế bào chỉ có ở động vật`);
extra(6,19,`Tế bào thực vật và động vật thường khác nhau ở cấu trúc nào?|Thành tế bào và lục lạp ở nhiều tế bào thực vật|Động vật không có màng|Thực vật không có tế bào chất
Vì sao nhân có vai trò điều khiển hoạt động tế bào?|Chứa vật chất di truyền|Chứa toàn bộ nước cơ thể|Là nơi duy nhất có khối lượng`);
extra(6,20,`Lớn lên và phân chia tế bào khác nhau ở kết quả trực tiếp nào?|Lớn lên tăng kích thước, phân chia tăng số tế bào|Cả hai chỉ tăng màu sắc|Cả hai làm số tế bào giảm
Bốn tế bào cùng phân chia một lần tạo bao nhiêu tế bào con?|8|4|16`);
extra(6,21,`Vì sao cần đặt lá kính nhẹ và nghiêng khi làm tiêu bản?|Hạn chế bọt khí che mẫu|Làm kính dày hơn|Thay tế bào thành bọt khí
Ảnh tế bào hành xếp đều như ô giúp nhận biết điều gì?|Các tế bào có ranh giới thành tế bào|Hành không có tế bào|Mỗi ô là một cơ quan hoàn chỉnh`);
extra(6,22,`Vì sao trùng giày không cần mô và cơ quan như người?|Một tế bào thực hiện các chức năng sống|Nó không cần trao đổi chất|Nó chỉ là vật không sống
Con mèo bị mất vài tế bào da vẫn sống, khác trùng giày ra sao?|Mèo có nhiều tế bào phối hợp|Mèo không có tế bào|Trùng giày có nhiều hệ cơ quan`);
extra(6,23,`Mô và cơ quan khác nhau như thế nào?|Cơ quan phối hợp nhiều mô|Mô gồm nhiều hệ cơ quan|Cơ quan nhỏ hơn một tế bào
Vì sao lá được xem là cơ quan ở cây?|Có nhiều mô cùng thực hiện chức năng|Chỉ có một tế bào|Không trao đổi chất`);
extra(6,24,`Quan sát cây có rễ thân lá cho thấy điều gì về tổ chức cơ thể?|Có nhiều cơ quan khác nhau|Chỉ là một tế bào|Không có mô
Vì sao cần quan sát cả hình dạng và bộ phận sinh vật?|Có căn cứ mô tả và phân biệt đối tượng|Tên loài luôn đủ mọi thông tin|Chỉ màu sắc là đủ`);
extra(6,25,`Loài và giới khác nhau ở phạm vi phân loại nào?|Giới rộng hơn, chứa nhiều loài|Loài rộng hơn mọi giới|Hai bậc luôn giống nhau
Vì sao tên khoa học có ích khi tên địa phương khác nhau?|Giúp thống nhất nhận diện sinh vật|Thay đổi đặc điểm sinh vật|Loại bỏ cần quan sát`);
extra(6,26,`Vì sao mỗi bước khóa phải chọn một trong hai đặc điểm đối lập?|Dẫn theo nhánh phân loại rõ ràng|Để mọi mẫu cùng kết quả|Để không cần xem mẫu
Khóa dùng «có xương sống/không xương sống» đang dựa tiêu chí gì?|Đặc điểm cấu tạo|Sở thích người phân loại|Màu giấy`);
extra(6,27,`Vi khuẩn có ích và gây bệnh khác nhau ở ảnh hưởng nào?|Ảnh hưởng tới con người và môi trường|Một loại không có tế bào|Một loại luôn to bằng mắt
Vì sao phải dùng kháng sinh theo chỉ định, không tự ý lạm dụng?|Giảm sử dụng sai và nguy cơ kháng thuốc|Kháng sinh chữa mọi bệnh|Dùng càng nhiều càng an toàn`);
extra(6,28,`Ủ sữa quá lạnh có thể làm quá trình chua chậm vì sao?|Vi khuẩn lactic hoạt động chậm|Không còn chất nào trong sữa|Cốc tự tạo chất kiềm
Vì sao cần giữ dụng cụ làm sữa chua sạch?|Hạn chế vi sinh vật lạ nhiễm vào|Để men không cần sống|Để sữa mất hết nước`);
extra(6,29,`Virus khác vi khuẩn cơ bản ở cấu tạo nào?|Virus chưa có cấu tạo tế bào|Virus luôn có nhiều tế bào|Vi khuẩn không có vật chất di truyền
Vì sao virus phụ thuộc tế bào chủ để nhân lên?|Cần bộ máy của tế bào sống|Không có bất cứ vật chất nào|Chỉ sinh sản ngoài không khí`);
extra(6,30,`Trùng roi và trùng giày khác nhau ở cơ quan di chuyển nào?|Roi và lông bơi|Chân khớp và cánh|Vây và lông vũ
Vì sao nguyên sinh vật vẫn là sinh vật dù rất nhỏ?|Có cấu tạo tế bào và hoạt động sống|Đều có tim|Đều có hoa`);
extra(6,31,`Vì sao không được suy tên loài chỉ từ màu mẫu nước?|Màu nước không đủ đặc điểm nhận diện|Mọi sinh vật cùng màu nước|Tên loài do màu cốc quyết định
Vẽ kèm chú thích roi hoặc lông bơi giúp gì?|So sánh cấu tạo và cách di chuyển|Thay đổi tế bào đang sống|Tạo thêm sinh vật`);
extra(6,32,`Nấm và cây xanh khác nhau chủ yếu ở dinh dưỡng nào?|Nấm không quang hợp, lấy chất hữu cơ sẵn có|Nấm luôn quang hợp mạnh hơn|Cây xanh không có tế bào
Vì sao nấm dễ phát triển trên thực phẩm ẩm?|Có nước và nguồn chất hữu cơ phù hợp|Thực phẩm biến thành bào tử ngay|Nấm không cần môi trường`);
extra(6,33,`Nấm men và nấm rơm khác nhau nổi bật về tổ chức nào?|Nấm men đơn bào, nấm rơm đa bào|Cả hai là virus|Nấm rơm không có tế bào
Vì sao không dựa mùi thơm để kết luận nấm ăn được?|Mùi không đủ xác định độc tính|Mọi nấm thơm đều độc|Mọi nấm không mùi đều ăn được`);
extra(6,34,`Hạt trần và hạt kín khác nhau ở vị trí hạt nào?|Hạt kín có hạt nằm trong quả|Hạt trần không có hạt|Hạt kín không có hoa
Rêu và dương xỉ đều không có quả thật nhưng khác nhau ở gì?|Dương xỉ có hệ mạch dẫn phát triển|Rêu có nhiều hoa hơn|Dương xỉ là động vật`);
extra(6,35,`Vì sao quan sát hoa quả giúp phân biệt nhiều nhóm thực vật?|Là đặc điểm sinh sản có giá trị phân loại|Chỉ vì hoa đẹp|Mọi nhóm đều có quả giống nhau
Một cây có rễ thân lá và bào tử, không có hạt phù hợp nhóm nào?|Dương xỉ|Hạt kín|Hạt trần`);
extra(6,36,`Dơi và chim đều bay nhưng khác nhau ở đặc điểm nào?|Dơi có lông mao và nuôi con bằng sữa|Dơi có lông vũ|Chim nuôi con bằng sữa
Côn trùng và nhện khác nhau ở số chân nào?|Côn trùng 6 chân, nhện 8 chân|Côn trùng 8, nhện 6|Cả hai luôn 4 chân`);
extra(6,37,`Vì sao khảo sát động vật cần ghi môi trường sống?|Giúp giải thích phân bố và nhận biết|Môi trường không liên quan sinh vật|Chỉ để trang trí bảng
Quan sát con vật vận động nên ưu tiên cách nào?|Theo dõi từ xa không làm hại|Bắt giữ mọi con|Phá nơi ở để dễ thấy`);
extra(6,38,`Vì sao bảo tồn không chỉ đếm số cá thể một loài?|Còn cần bảo vệ nhiều loài và sinh cảnh|Số loài không quan trọng|Mọi loài có vai trò giống hệt
Một vùng có nhiều môi trường sống thường hỗ trợ điều gì?|Nhiều kiểu sinh vật cùng tồn tại|Chỉ một loài sống được|Không có quan hệ với đa dạng`);
extra(6,39,`Dữ liệu khảo sát khác dự đoán nên được báo cáo thế nào?|Trung thực và nêu điều kiện quan sát|Sửa tên loài cho khớp dự đoán|Bịa thêm cá thể
Vì sao cần giới hạn khu vực khảo sát rõ?|So sánh kết quả trong phạm vi xác định|Để sinh vật không di chuyển|Để không cần đếm`);
extra(6,40,`Kéo xe và ép lò xo thể hiện hai tác dụng nào?|Đổi chuyển động và gây biến dạng|Chỉ tạo chất mới|Chỉ trao đổi khí
Vì sao không thể thấy lực trực tiếp như một vật thể?|Nhận biết qua tác dụng và tương tác|Lực không có thật|Lực chỉ là màu sắc`);
extra(6,41,`Mũi tên lực thiếu tỉ xích thì khó xác định điều gì?|Độ lớn lực từ độ dài mũi tên|Chiều mũi tên|Điểm đặt đã ghi
Hai lực bằng độ lớn nhưng ngược chiều có mũi tên thế nào cùng tỉ xích?|Dài bằng nhau, hướng ngược nhau|Dài khác nhau cùng hướng|Không vẽ được`);
extra(6,42,`Lò xo tự nhiên 8 cm, sau treo vật 10 cm. Độ dãn bao nhiêu?|2 cm|18 cm|10 cm
Vì sao lực kế phải dùng trong giới hạn đo?|Tránh hỏng và sai lệch do quá giới hạn đàn hồi|Để lò xo dài vô hạn|Để không cần chỉnh số 0`);
extra(6,43,`Khối lượng đo bằng kg còn trọng lượng đo bằng gì?|Newton|Mét|Giây
Vì sao nói trọng lượng khác khối lượng?|Trọng lượng là lực hút, khối lượng là lượng chất|Hai đại lượng luôn cùng đơn vị|Khối lượng chỉ có trên Trái Đất`);
extra(6,44,`Ma sát nghỉ và trượt khác nhau ở trạng thái tiếp xúc nào?|Có hay chưa có trượt tương đối|Có hay không có khối lượng|Một loại chỉ ở chân không
Vì sao ổ bi làm trục quay dễ hơn?|Giảm ma sát cản chuyển động|Loại bỏ trọng lượng|Tạo năng lượng miễn phí`);
extra(6,45,`Vì sao người lội nước khó nhanh như đi trên bờ?|Nước tạo lực cản đáng kể|Nước làm khối lượng biến mất|Không có lực tác dụng
Thân tàu thuôn có lợi gì so với mặt trước phẳng rộng?|Thường giảm lực cản khi chuyển động|Làm nước không còn khối lượng|Tăng mọi lực cản`);
extra(6,46,`Truyền năng lượng và chuyển hóa năng lượng khác nhau thế nào?|Truyền giữa vật, chuyển hóa giữa các dạng|Cả hai luôn tạo năng lượng mới|Cả hai làm năng lượng biến mất
Vì sao vật nóng có thể làm vật lạnh nóng lên?|Có sự truyền năng lượng nhiệt|Vật lạnh không có phân tử|Nhiệt tự chỉ truyền ngược`);
extra(6,47,`Pin và lò xo nén dự trữ năng lượng khác dạng nào?|Hóa năng và thế năng đàn hồi|Cả hai chỉ quang năng|Cả hai chỉ năng lượng âm
Hai xe cùng khối lượng, xe nhanh hơn có xu hướng động năng thế nào?|Lớn hơn|Nhỏ hơn|Luôn bằng nhau`);
extra(6,48,`Điện năng vào đèn có biến hoàn toàn thành ánh sáng có ích không?|Không, một phần thành nhiệt|Có luôn luôn|Điện năng tự biến mất
Vì sao nói máy không tạo năng lượng từ hư không?|Năng lượng đầu ra có nguồn truyền hoặc chuyển hóa|Vì máy không có lực|Vì mọi máy đều dùng than`);
extra(6,49,`Năng lượng hao phí ở động cơ vẫn tuân bảo toàn không?|Có, thường chuyển thành nhiệt và phân tán|Không, hao phí là biến mất|Chỉ khi máy mới
Vì sao cách nhiệt bình nước nóng giúp tiết kiệm năng lượng?|Giảm nhiệt truyền ra môi trường|Tạo thêm nhiệt liên tục|Làm nước không còn nhiệt độ`);
extra(6,50,`Gió và than khác nhau về khả năng bổ sung nguồn thế nào?|Gió tái tạo, than hình thành rất chậm|Than tái tạo hằng ngày|Gió không có năng lượng
Vì sao cần nguồn bổ trợ cho một số điện tái tạo?|Nắng và gió biến đổi theo điều kiện|Chúng luôn ổn định tuyệt đối|Không thể lưu trữ bất cứ năng lượng nào`);
extra(6,51,`Tiết kiệm điện có nghĩa chỉ tắt mọi thiết bị suốt ngày không?|Không, dùng hiệu quả theo nhu cầu|Có, không được dùng điện|Chỉ cần mua nhiều thiết bị
Vì sao thiết bị hiệu suất cao giảm tiền điện cho cùng công việc?|Ít năng lượng đầu vào bị hao phí hơn|Tạo điện từ không khí mọi lúc|Không cần bảo dưỡng`);
extra(6,52,`Vì sao có ngày và đêm luân phiên?|Trái Đất tự quay làm nơi đó hướng vào rồi khuất Mặt Trời|Mặt Trời tắt mỗi tối|Mặt Trăng che Mặt Trời hằng đêm
Sao nhìn như di chuyển trên trời đêm chủ yếu vì gì trong một đêm?|Trái Đất tự quay|Mọi sao quay quanh người quan sát|Mây đẩy các sao`);
extra(6,53,`Pha Mặt Trăng và bóng Trái Đất che Mặt Trăng có phải luôn cùng hiện tượng không?|Không, pha thường do hình học chiếu sáng|Có, mọi pha đều nguyệt thực|Có, Trái Đất che nửa trăng hằng đêm
Vì sao chỉ thấy phần Mặt Trăng được Mặt Trời chiếu sáng?|Mặt Trăng phản xạ ánh sáng tới mắt|Mặt Trăng luôn tự sáng như sao|Mặt Trăng là một đèn điện`);
extra(6,54,`Hành tinh và ngôi sao khác nhau ở ánh sáng nhìn thấy chủ yếu nào?|Hành tinh phản xạ, sao tự phát sáng|Cả hai chỉ phản xạ|Hành tinh luôn tự sáng hơn sao
Vì sao các hành tinh được xếp cùng Hệ Mặt Trời?|Chuyển động quanh Mặt Trời|Đều có sự sống đã xác nhận|Đều có kích thước bằng nhau`);
extra(6,55,`Ngân Hà và Hệ Mặt Trời có quan hệ phạm vi nào?|Hệ Mặt Trời nằm trong Ngân Hà|Ngân Hà nằm trong Mặt Trời|Hai hệ hoàn toàn cùng kích thước
Vì sao dải Ngân Hà khó thấy giữa thành phố sáng?|Ánh sáng nhân tạo làm giảm độ tương phản trời đêm|Các sao biến mất thật|Ngân Hà chỉ tồn tại ở nông thôn`);
extra(7,1,`Đo lặp lại khác sửa số liệu theo ý muốn ở đâu?|Đo lặp tạo dữ liệu thật để đánh giá độ tin cậy|Cả hai đều tăng độ chính xác|Sửa số luôn đúng hơn đo
Vì sao thí nghiệm cần chỉ rõ biến được thay đổi?|Để xác định quan hệ đang kiểm tra|Để không cần đối chứng|Để kết quả luôn như mong muốn`);
extra(7,2,`Proton và electron khác nhau ở điện tích thế nào?|Trái dấu|Cùng dương|Đều không mang điện
Vì sao nguyên tử trung hòa không có nghĩa không có hạt mang điện?|Số điện tích dương và âm cân bằng|Mọi proton biến thành neutron|Electron không tồn tại`);
extra(7,3,`Số neutron thay đổi nhưng số proton giữ nguyên có đổi nguyên tố không?|Không|Có luôn|Chỉ tùy màu nguyên tử
Vì sao kí hiệu hóa học phải viết thống nhất?|Tránh nhầm nguyên tố khi trao đổi thông tin|Để thay đổi khối lượng|Để nguyên tử lớn hơn`);
extra(7,4,`Hai nguyên tố cùng chu kì có số lớp electron quan hệ nào ở mô hình cơ bản?|Bằng nhau|Luôn khác nhau|Đều chỉ có một lớp
Vì sao số thứ tự nguyên tố giúp nhận diện nguyên tử?|Nó bằng số proton đặc trưng|Nó là số neutron luôn đúng|Nó bằng khối lượng mọi nguyên tử`);
extra(7,5,`Đơn chất O₂ và hợp chất CO₂ khác nhau ở điều gì?|Số loại nguyên tố tạo nên chất|Có hay không có nguyên tử|Một loại không có khối lượng
Phân tử NH₃ có tổng bao nhiêu nguyên tử?|4|2|3`);
extra(7,6,`Ion dương và ion âm khác nhau ở quá trình electron thường gặp nào?|Nhường và nhận electron|Đều nhận proton từ không khí|Đều không có điện tích
Vì sao dùng chung electron khác chuyển electron trong mô hình liên kết?|Một bên chia sẻ, một bên tạo ion rồi hút nhau|Cả hai đều không cần electron|Cả hai tạo nguyên tố mới`);
extra(7,7,`Với X hóa trị II và Cl hóa trị I, công thức hợp chất nào?|XCl₂|X₂Cl|XCl₃
Vì sao không tùy ý đổi chỉ số công thức của chất?|Chỉ số thể hiện thành phần xác định|Chỉ số chỉ để trang trí|Mọi chỉ số đều cho cùng chất`);
extra(7,8,`Hai bạn đi cùng quãng đường, A mất 10 s còn B mất 12 s. Ai nhanh hơn?|A|B|Bằng nhau
Vì sao tốc độ và quãng đường là hai đại lượng khác nhau?|Tốc độ tính cả thời gian đi|Quãng đường không có đơn vị|Tốc độ luôn bằng số mét`);
extra(7,9,`Tốc độ trung bình của cả hành trình cần dùng dữ kiện nào?|Tổng quãng đường chia tổng thời gian|Chỉ tốc độ lớn nhất|Chỉ thời gian dừng
Vì sao nên chọn đồng hồ phù hợp khoảng thời gian ngắn?|Giảm sai lệch đọc và độ chia không phù hợp|Làm xe nhanh hơn|Đổi quãng đường thật`);
extra(7,10,`Hai đoạn đồ thị cùng tăng 10 m nhưng đoạn thứ nhất mất ít thời gian hơn. Đoạn nào nhanh hơn?|Đoạn thứ nhất|Đoạn thứ hai|Bằng nhau
Vì sao đoạn nằm ngang không biểu thị vật đi đều có tốc độ khác 0?|Quãng đường không tăng theo thời gian|Vì trục ngang không có số|Vì vật luôn biến mất`);
extra(7,11,`Tốc độ tối đa và tốc độ an toàn có luôn bằng nhau không?|Không, điều kiện xấu đòi hỏi chậm hơn|Có mọi lúc|Chỉ phụ thuộc màu xe
Vì sao khoảng cách an toàn cần tăng khi xe chạy nhanh?|Quãng đường phản ứng và phanh tăng|Tài xế không còn khối lượng|Lực ma sát luôn bằng 0`);
extra(7,12,`Âm truyền qua thép và không khí có cần vật chất môi trường không?|Có trong cả hai trường hợp|Chỉ thép cần|Không trường hợp nào cần
Vì sao nguồn âm dao động không đảm bảo người ở mọi nơi đều nghe?|Còn phụ thuộc môi trường, khoảng cách và mức âm|Âm luôn truyền vô hạn không yếu|Mọi dao động đều nghe được`);
extra(7,13,`Âm cao và âm to có phải cùng ý nghĩa không?|Không, cao liên quan tần số còn to liên quan biên độ|Có, âm cao luôn to|Có, đều chỉ phụ thuộc khoảng cách
Hai âm có tần số 200 và 400 Hz. Âm nào cao hơn?|400 Hz|200 Hz|Bằng nhau`);
extra(7,14,`Tiếng vang và âm trực tiếp khác nhau ở đường đi thế nào?|Tiếng vang phản xạ rồi tới tai|Tiếng vang không cần nguồn|Âm trực tiếp luôn qua tường
Vì sao trồng dải cây hoặc dựng tường chắn có thể giảm tiếng ồn?|Cản và hấp thụ bớt âm truyền|Làm nguồn âm hết dao động ngay|Tạo chân không ngoài đường`);
extra(7,15,`Tia sáng và chùm sáng khác nhau về biểu diễn nào?|Tia là đường hướng truyền, chùm gồm nhiều tia|Chùm không có ánh sáng|Tia luôn là một vật rắn
Vì sao vật đục tạo bóng sau nó?|Cản ánh sáng truyền tới vùng phía sau|Tạo thêm ánh sáng đen|Làm không khí đặc lại`);
extra(7,16,`Góc tới 0° thì góc phản xạ bằng bao nhiêu?|0°|90°|180°
Phản xạ gương và khuếch tán có cùng tuân định luật tại mỗi điểm không?|Có|Không, mặt nhám không phản xạ|Chỉ khi không có ánh sáng`);
extra(7,17,`Ảnh ảo gương phẳng khác ảnh hứng trên màn ở điểm nào?|Không có chùm tia thật hội tụ tại ảnh|Ảnh không nhìn thấy được|Ảnh luôn nhỏ hơn vật
Vì sao ảnh và vật đối xứng qua gương?|Khoảng cách vuông góc tới gương bằng nhau|Vật phải chạm gương|Ảnh nằm trên mặt gương mọi lúc`);
extra(7,18,`Sắt và nhựa phản ứng khác nhau khi gần nam châm ở đâu?|Sắt bị hút rõ còn nhựa thường không|Nhựa bị hút mạnh hơn luôn|Cả hai luôn đẩy nhau
Vì sao la bàn cần đặt xa nam châm khác khi xác định hướng?|Từ trường gần có thể làm lệch kim|Kim không có cực|Nam châm làm mất phương Bắc thật`);
extra(7,19,`Đường sức từ có phải sợi vật chất thật nối hai cực không?|Không, là mô hình biểu diễn từ trường|Có, luôn nhìn thấy bằng mắt|Có, làm bằng đồng
Vì sao rắc mạt sắt giúp nhận biết hình dạng từ trường?|Mạt sắt định hướng theo tác dụng từ|Mạt sắt tự tạo mọi trường|Sắt không tương tác nam châm`);
extra(7,20,`Nam châm điện khác nam châm vĩnh cửu ở khả năng điều khiển nào?|Có thể điều khiển bằng dòng điện|Chỉ có một cực|Không hút sắt
Vì sao dùng lõi sắt non thay lõi nhựa?|Lõi sắt tăng tác dụng từ của cuộn dây|Nhựa dẫn điện mạnh hơn|Nhựa luôn biến thành nam châm vĩnh cửu`);
extra(7,21,`Lấy chất và chuyển hóa chất khác nhau ở đâu?|Một bên qua ranh giới cơ thể, một bên biến đổi bên trong|Cả hai chỉ là chuyển động chân|Cả hai không cần tế bào
Vì sao chỉ có thức ăn mà thiếu oxygen vẫn nguy hiểm ở người?|Hô hấp hiếu khí cần oxygen để giải phóng năng lượng|Thức ăn luôn chứa đủ oxygen tự do|Người không cần hô hấp`);
extra(7,22,`Quang hợp và hô hấp khác nhau ở dòng năng lượng chủ yếu nào?|Quang hợp tích lũy, hô hấp giải phóng năng lượng|Cả hai chỉ dùng ánh sáng|Cả hai không tạo biến đổi chất
Vì sao cây xanh có vai trò nguồn thức ăn trong nhiều chuỗi?|Tạo chất hữu cơ từ chất vô cơ nhờ ánh sáng|Chỉ hấp thụ sẵn thịt động vật|Không cần nguồn năng lượng`);
extra(7,23,`Tăng ánh sáng mãi có làm quang hợp tăng mãi không?|Không, còn giới hạn và yếu tố khác|Có vô hạn|Có nếu không tưới nước
Vì sao cây ưa bóng và ưa sáng cần vị trí trồng khác nhau?|Nhu cầu và khả năng chịu ánh sáng khác nhau|Mọi cây nhận sáng giống hệt|Chỉ do màu chậu`);
extra(7,24,`Lá thử iodine không xanh tím có đủ kết luận cây không quang hợp bao giờ không?|Không, phải xét điều kiện và cách thí nghiệm|Có tuyệt đối|Có vì mọi lá đều giống nhau
Vì sao cần đặt cây tối trước thí nghiệm tạo tinh bột?|Giảm tinh bột có sẵn để kiểm tra phần tạo mới|Làm cây mất hết tế bào|Biến lá thành chất vô cơ`);
extra(7,25,`Hô hấp tế bào và hít thở có phải cùng một quá trình không?|Không, hít thở hỗ trợ trao đổi khí cho tế bào|Có hoàn toàn|Hô hấp tế bào chỉ ở phổi
Vì sao hạt đang nảy mầm cần phân giải chất dự trữ?|Cung cấp năng lượng và nguyên liệu phát triển|Để hạt không lớn|Để tạo ánh sáng`);
extra(7,26,`Phơi khô và làm lạnh đều giúp bảo quản bằng điểm chung nào?|Làm chậm nhiều hoạt động sinh học|Tạo thêm mọi chất dinh dưỡng|Tăng hô hấp tối đa
Vì sao không coi mọi mức lạnh đều tốt cho mọi thực phẩm sống?|Nhu cầu và ngưỡng chịu nhiệt khác nhau|Mọi loài chịu lạnh vô hạn|Lạnh không ảnh hưởng tế bào`);
extra(7,27,`Bình hạt sống và hạt luộc khác nhau ở khả năng nào cần kiểm tra?|Hô hấp của tế bào sống|Khối lượng bình thủy tinh|Màu nhãn
Vì sao chỉ nước vôi đục chưa đủ nếu không có đối chứng?|CO₂ có thể từ nguồn khác hoặc điều kiện khác|Nước vôi không phản ứng CO₂|Hạt không bao giờ thải khí`);
extra(7,28,`Trao đổi khí ở cá và người khác nhau chủ yếu ở cơ quan nào?|Mang và phổi|Cả hai chỉ qua lá|Cả hai không có bề mặt trao đổi
Vì sao bề mặt trao đổi khí thường mỏng và ẩm?|Thuận lợi khuếch tán khí|Để ngăn mọi khí|Để tạo thêm khí nitrogen`);
extra(7,29,`Nước và thức ăn có thay thế hoàn toàn cho nhau không?|Không, có vai trò khác nhau|Có, uống nước là đủ mọi chất|Có, ăn khô thì không cần nước
Vì sao cây cần cả khoáng dù đã có nước và ánh sáng?|Khoáng là thành phần và yếu tố của hoạt động sống|Khoáng thay thế ánh sáng|Khoáng tạo nguyên tử mới`);
extra(7,30,`Mạch gỗ và mạch rây khác nhau chủ yếu ở chất vận chuyển nào?|Nước khoáng và chất hữu cơ|Cả hai chỉ vận chuyển không khí|Cả hai chỉ vận chuyển đất
Vì sao thoát hơi nước có thể giúp kéo dòng nước lên?|Tạo động lực từ lá qua cột nước|Lá đẩy đất vào rễ|Nước tự mất trọng lượng`);
extra(7,31,`Tiêu hóa và hấp thụ khác nhau ở bước nào?|Biến đổi thức ăn và đưa chất qua thành ruột|Cả hai chỉ là nhai|Hấp thụ diễn ra trước mọi biến đổi
Vì sao tuần hoàn liên hệ với dinh dưỡng tế bào?|Đưa chất hấp thụ tới các mô|Máu tạo mọi thức ăn từ không khí|Tế bào không cần chất`);
extra(7,32,`Nước màu và túi bọc lá khảo sát hai quá trình nào?|Vận chuyển nước và thoát hơi nước|Chỉ quang hợp|Chỉ sinh sản
Vì sao phải lau khô mặt ngoài túi trước khi quan sát giọt bên trong?|Tránh nhầm nước ngoài với nước thoát từ lá|Làm lá hết hô hấp|Tăng màu đỏ của nước`);
extra(7,33,`Tập tính bẩm sinh và học được khác nhau ở nguồn hình thành nào?|Di truyền và trải nghiệm học tập|Cả hai chỉ do luyện tập|Bẩm sinh không có ở động vật
Vì sao phản ứng hướng sáng giúp cây?|Tăng khả năng nhận ánh sáng phù hợp|Giảm mọi trao đổi chất|Làm cây không cần nước`);
extra(7,34,`Dẫn dụ côn trùng bằng ánh sáng và làm giàn cây giống nhau ở nguyên lí nào?|Vận dụng phản ứng với kích thích|Làm sinh vật mất cảm ứng|Không liên quan môi trường
Vì sao cần hiểu tập tính trước dùng biện pháp xua đuổi động vật?|Chọn kích thích có tác dụng phù hợp|Mọi loài phản ứng giống nhau|Chỉ cần âm càng to càng tốt`);
extra(7,35,`Hướng sáng và hướng trọng lực khác nhau ở tác nhân nào?|Ánh sáng và trọng lực|Cả hai do tiếng ồn|Cả hai không có tác nhân
Vì sao quan sát phản ứng cây cần ghi trạng thái ban đầu?|Có cơ sở so sánh sau kích thích|Để không cần kết quả cuối|Để tự chọn kết luận`);
extra(7,36,`Sinh trưởng và phát triển có thể diễn ra liên quan thế nào?|Cùng phối hợp trong vòng đời|Luôn loại trừ nhau|Chỉ xảy ra sau sinh sản
Vì sao nhộng không chỉ là sâu to hơn?|Có biến đổi cấu trúc trong quá trình phát triển|Không có tế bào|Là một loài hoàn toàn không liên quan`);
extra(7,37,`Cho ăn và giữ nhiệt phù hợp có điểm chung nào trong chăn nuôi?|Tạo điều kiện sinh trưởng tốt|Thay đổi ngay loài vật|Thay thế mọi vệ sinh
Vì sao không dùng một chế độ chăm sóc cho mọi giai đoạn?|Nhu cầu thay đổi theo tuổi và phát triển|Mọi cá thể luôn giống nhau|Con non không cần dinh dưỡng`);
extra(7,38,`Chiều cao tăng và cây ra hoa cho biết hai khía cạnh nào?|Sinh trưởng và phát triển|Cả hai chỉ là thoát hơi nước|Cả hai chỉ là hấp thụ khoáng
Vì sao nên đo cây vào thời điểm tương tự mỗi ngày?|Giảm khác biệt do điều kiện quan sát|Để cây không đổi chiều cao|Để không cần thước`);
extra(7,39,`Sinh sản vô tính và hữu tính khác nhau ở yếu tố nào?|Có hay không hợp nhất giao tử|Có hay không có tế bào|Có hay không có năng lượng
Vì sao giâm cành thường giữ được giống cây mẹ?|Không có tái tổ hợp từ hai giao tử|Cành không chứa gene|Cây mới không sinh trưởng`);
extra(7,40,`Thụ phấn và thụ tinh khác nhau thế nào?|Chuyển phấn và hợp nhất giao tử|Hai tên cho cùng một bước|Thụ phấn luôn tạo ngay hợp tử
Vì sao sinh sản hữu tính thường tạo con đa dạng hơn vô tính?|Kết hợp và tái tổ hợp vật chất di truyền|Không có di truyền|Mọi con hữu tính luôn giống hệt`);
extra(7,41,`Yếu tố bên trong và bên ngoài ảnh hưởng sinh sản khác nhau ở ví dụ nào?|Hormone và nhiệt độ môi trường|Cả hai chỉ là ánh sáng|Cả hai chỉ là thức ăn
Vì sao kích thích sinh sản cần phù hợp từng loài?|Cơ chế và điều kiện sinh sản khác nhau|Mọi loài dùng cùng hormone liều bất kì|Không cần kiểm tra sức khỏe`);
extra(7,42,`Quang hợp và hấp thụ nước phối hợp thế nào ở cây?|Rễ cung cấp nước làm nguyên liệu quang hợp|Lá không cần nước|Rễ không liên quan phần trên
Vì sao không thể chăm sóc cơ thể bằng chỉ chú ý một hệ cơ quan?|Các hệ trao đổi và phụ thuộc lẫn nhau|Các hệ đều độc lập|Mỗi hệ có thể thay tất cả hệ khác`);
extra(8,1,`Ống đong và cốc có vạch không chuẩn khác nhau ở mục đích nào?|Ống đong đo thể tích phù hợp chính xác hơn|Cốc luôn chính xác tuyệt đối|Ống đong đo khối lượng
Vì sao phải dùng kính bảo hộ dù chỉ ít hóa chất?|Giọt bắn vẫn có thể gây tổn thương mắt|Ít hóa chất luôn vô hại|Kính làm mọi phản ứng chậm`);
extra(8,2,`Phản ứng hóa học khác biến đổi vật lí ở dấu hiệu cốt lõi nào?|Có chất mới được tạo thành|Chỉ có thay đổi nhiệt độ|Chỉ đổi hình dạng
Vì sao nguyên tử được bảo toàn nhưng chất thay đổi?|Các nguyên tử sắp xếp lại liên kết|Nguyên tử tự biến mất|Mọi nguyên tố đều đổi thành nguyên tố khác`);
extra(8,3,`Một mol oxygen và một mol hydrogen có chung điều gì?|Cùng số phân tử|Cùng khối lượng|Cùng khối lượng nguyên tử
Khí A có M = 32, không khí lấy M = 29. A so với không khí thế nào?|Nặng hơn, tỉ khối khoảng 1,10|Nhẹ hơn, tỉ khối 0,91|Nặng gấp 29 lần`);
extra(8,4,`Nồng độ phần trăm và nồng độ mol khác nhau ở cơ sở tính nào?|Khối lượng dung dịch và thể tích dung dịch|Cả hai chỉ theo nhiệt độ|Cả hai không cần lượng chất tan
Vì sao pha loãng không làm thay đổi số mol chất tan nếu không thất thoát?|Chỉ thêm dung môi, không thêm bớt chất tan|Chất tan tự sinh thêm|Mọi phân tử biến mất`);
extra(8,5,`Cân bằng phương trình có được đổi H₂O thành H₂O₂ không?|Không, đó là chất khác|Có tùy ý|Chỉ khi thiếu oxygen
Vì sao phải tính cả khí thoát ra khi kiểm tra bảo toàn khối lượng?|Khí cũng là vật chất có khối lượng|Khí không thuộc sản phẩm|Khí luôn không cân được`);
extra(8,6,`Tỉ lệ hệ số phương trình là tỉ lệ mol hay luôn là tỉ lệ khối lượng?|Tỉ lệ mol|Luôn tỉ lệ khối lượng|Tỉ lệ nhiệt độ
Có 10 g sản phẩm lí thuyết và 9 g thực tế, hiệu suất bao nhiêu?|90%|111%|1%`);
extra(8,7,`Chất xúc tác và chất phản ứng khác nhau ở tiêu hao sau phản ứng nào?|Xúc tác được tái tạo, chất phản ứng bị biến đổi|Cả hai đều không biến đổi|Xúc tác luôn tạo nguyên tố mới
Vì sao bảo quản lạnh làm chậm nhiều phản ứng gây hỏng?|Giảm tốc độ quá trình trong điều kiện phù hợp|Xóa mọi phân tử|Tăng mọi phản ứng`);
extra(8,8,`Acid tác dụng kim loại và base khác nhau ở sản phẩm nào thường gặp?|Kim loại có thể cho H₂, base cho nước|Cả hai chỉ tạo oxygen|Cả hai không tạo muối
Vì sao không xác định độ mạnh acid chỉ bằng màu dung dịch?|Màu không trực tiếp cho khả năng phân li acid|Acid luôn có màu đỏ|Acid không có ion`);
extra(8,9,`Dung dịch pH 6 và pH 8 khác loại môi trường nào?|Acid và base|Cả hai đều trung tính|Cả hai đều base
Vì sao cần thang pH thay vì chỉ quan sát màu dung dịch?|Nhiều dung dịch không màu nhưng pH khác nhau|Màu luôn cho đúng pH|pH chỉ đo được chất rắn khô`);
extra(8,10,`CO₂ và CaO khác loại oxide thường xét nào?|Oxide acid và oxide base|Cả hai là kim loại|Cả hai là muối
Vì sao không phải hợp chất hai nguyên tố nào cũng là oxide?|Phải có oxygen kết hợp một nguyên tố khác|Chỉ cần có hydrogen|Oxide không chứa oxygen`);
extra(8,11,`Muối và đơn chất kim loại khác nhau ở cấu tạo nào?|Muối gồm ion dương và gốc acid|Muối chỉ có một nguyên tố|Kim loại luôn là phân tử muối
Vì sao trộn hai dung dịch muối chưa chắc có phản ứng?|Cần điều kiện tạo sản phẩm thúc đẩy trao đổi|Mọi muối đều không tan|Mọi cặp đều tạo kết tủa`);
extra(8,12,`Phân đạm và phân lân khác nhau ở nguyên tố dinh dưỡng chính nào?|Nitrogen và phosphorus|Calcium và chlorine|Sodium và sulfur
Vì sao cần bón đúng liều và đúng thời điểm?|Đáp ứng nhu cầu, giảm thất thoát và ô nhiễm|Càng nhiều luôn càng tốt|Phân không ảnh hưởng nước`);
extra(8,13,`Khối lượng và khối lượng riêng khác nhau thế nào?|Khối lượng riêng tính trên một đơn vị thể tích|Hai đại lượng cùng đơn vị|Khối lượng riêng luôn bằng khối lượng
Vật 5 kg có D = 1000 kg/m³ thì thể tích bao nhiêu?|0,005 m³|5000 m³|200 m³`);
extra(8,14,`Vì sao cần đo cả khối lượng và thể tích để tính D?|D là tỉ số m/V|D chỉ bằng m|D chỉ bằng V
Dùng nước đo vật tan trong nước có hạn chế gì?|Vật biến đổi nên thể tích đo không còn đúng ban đầu|Luôn chính xác hơn|Không có ảnh hưởng`);
extra(8,15,`Áp lực và áp suất khác nhau ở điều gì?|Áp suất là lực trên một đơn vị diện tích|Cả hai cùng đơn vị N|Áp lực không phải lực
Một viên gạch đặt mặt nhỏ xuống tạo áp suất lớn hơn vì sao?|Cùng lực nhưng diện tích nhỏ hơn|Khối lượng tự tăng|Diện tích lớn hơn`);
extra(8,16,`Áp suất khí quyển và chất lỏng có điểm chung nào?|Đều liên quan môi trường có trọng lượng|Đều chỉ tác dụng hướng xuống|Đều luôn bằng 0
Vì sao thành đập thường dày hơn ở dưới?|Áp suất nước tăng theo độ sâu|Nước dưới không có khối lượng|Mặt nước chịu áp suất lớn nhất`);
extra(8,17,`Trọng lượng vật và lực đẩy khác nhau ở chiều nào?|Trọng lượng xuống, lực đẩy lên|Cả hai luôn xuống|Cả hai luôn lên
Vì sao tàu thép vẫn nổi được trên nước?|Hình dạng giúp chiếm đủ thể tích nước để cân bằng trọng lượng|Thép không có khối lượng|Nước không gây lực đẩy`);
extra(8,18,`Độ lớn lực bằng nhau nhưng cánh tay đòn khác nhau cho moment thế nào?|Cánh tay đòn lớn cho moment lớn hơn|Luôn bằng nhau|Lực xa trục luôn không có tác dụng
Moment của lực 5 N với cánh tay đòn 2 m bằng bao nhiêu?|10 N·m|2,5 N·m|7 N·m`);
extra(8,19,`Đòn bẩy lợi về lực có tạo thêm năng lượng không?|Không, phải đổi quan hệ lực và quãng đường|Có vô hạn|Có nếu tay đòn dài
Vì sao điểm tựa phải ổn định khi dùng xà beng?|Để trục quay và cánh tay đòn làm việc đúng|Để vật không có trọng lượng|Để không cần tác dụng lực`);
extra(8,20,`Nhiễm điện dương và âm khác nhau ở electron thế nào?|Thiếu và thừa electron so với trung hòa|Thiếu và thừa neutron luôn|Cùng thừa electron
Vì sao cọ xát không tạo tổng điện tích từ hư không trong hệ cô lập?|Electron chuyển giữa các vật|Proton tự xuất hiện vô hạn|Điện tích không bảo toàn`);
extra(8,21,`Nguồn điện và dây dẫn có vai trò khác nhau thế nào?|Nguồn duy trì điện thế, dây tạo đường dẫn|Dây tạo mọi năng lượng|Nguồn chỉ cách điện
Vì sao vỏ ổ cắm thường làm từ chất cách điện?|Hạn chế dòng điện qua người khi sử dụng đúng|Tăng dòng qua người|Để kim loại không dẫn điện`);
extra(8,22,`Mạch hở và mạch kín khác nhau ở điều kiện nào?|Có hay không đường dẫn liên tục|Có hay không màu dây|Có hay không khối lượng
Vì sao công tắc cần đặt nối tiếp trong mạch cần điều khiển?|Mở công tắc sẽ ngắt đường dòng điện|Công tắc phải tạo điện mới|Nối tiếp làm điện trở luôn bằng 0`);
extra(8,23,`Tác dụng nhiệt có luôn là hao phí không?|Không, có ích trong thiết bị đun nóng|Có mọi trường hợp|Không tồn tại tác dụng nhiệt
Vì sao không thử tác dụng sinh lí bằng cơ thể người?|Có nguy cơ điện giật và tổn thương|Vì cơ thể không dẫn điện|Vì mọi dòng nhỏ đều tuyệt đối an toàn`);
extra(8,24,`Cường độ dòng điện và hiệu điện thế khác nhau ở kí hiệu đơn vị nào?|A và V|kg và m|J và s
Dòng 1200 mA bằng bao nhiêu ampere?|1,2 A|12 A|0,12 A`);
extra(8,25,`Mắc ampe kế nối tiếp và vôn kế song song khác nhau vì mục tiêu nào?|Đo dòng qua tải và điện thế hai đầu tải|Cả hai đều đo khối lượng|Cả hai phải nối tắt nguồn
Vì sao không chọn thang quá nhỏ hơn giá trị cần đo?|Có thể quá tải và hỏng dụng cụ|Để số chỉ luôn bằng 0|Thang nhỏ luôn an toàn`);
extra(8,26,`Nhiệt độ và nội năng có phải cùng một đại lượng không?|Không, nội năng còn phụ thuộc lượng chất và cấu tạo|Có vì cùng đơn vị|Có vì đều đo bằng °C
Vì sao nén khí có thể làm khí nóng lên?|Công làm tăng nội năng|Khí tạo thêm nguyên tố|Không có năng lượng truyền`);
extra(8,27,`Vì sao phải tính cả nhiệt làm nóng bình khi đánh giá cân bằng năng lượng?|Bình cũng nhận một phần năng lượng|Bình không có nhiệt độ|Mọi điện năng chỉ vào nước
Năng lượng 2 kJ tương ứng bao nhiêu joule?|2000 J|200 J|20 J`);
extra(8,28,`Dẫn nhiệt và đối lưu khác nhau ở chuyển động khối nào?|Đối lưu có dòng vật chất chuyển động|Dẫn nhiệt luôn có dòng nước|Cả hai chỉ ở chân không
Vì sao bình chân không hạn chế dẫn nhiệt và đối lưu?|Thiếu môi trường vật chất giữa hai lớp|Loại mọi bức xạ tuyệt đối|Tạo nhiệt liên tục`);
extra(8,29,`Nở vì nhiệt và nóng chảy có phải cùng hiện tượng không?|Không, nở đổi kích thước còn nóng chảy đổi thể|Có vì đều làm vật nóng|Nở luôn thành chất lỏng
Vì sao không đổ nước quá đầy bình rồi đun?|Chất lỏng nở có thể tràn|Nước luôn co lại|Bình không có giới hạn thể tích`);
extra(8,30,`Cơ quan và hệ cơ quan khác nhau ở mức tổ chức nào?|Hệ gồm nhiều cơ quan phối hợp|Cơ quan gồm nhiều cơ thể|Hai mức luôn giống nhau
Vì sao vận động làm tăng nhu cầu tiêu hóa và tuần hoàn về lâu dài?|Cơ cần thêm chất và năng lượng|Xương tự quang hợp|Máu thay thế mọi thức ăn`);
extra(8,31,`Gân và xương phối hợp thế nào khi cơ co?|Gân truyền lực cơ kéo xương|Gân tạo nước tiểu|Xương tự co như cơ
Vì sao tư thế và luyện tập hợp lí đều quan trọng?|Giảm tải sai và hỗ trợ hệ vận động|Chỉ luyện một lần là đủ suốt đời|Cơ không ảnh hưởng xương`);
extra(8,32,`Tiêu hóa cơ học và hóa học khác nhau ở biến đổi nào?|Nghiền trộn và phân giải bằng chất xúc tác sinh học|Cả hai chỉ nhai|Hóa học không làm đổi thức ăn
Vì sao rửa tay trước ăn hỗ trợ hệ tiêu hóa?|Giảm tác nhân gây bệnh theo thức ăn|Tạo thêm enzyme dạ dày ngay|Làm thức ăn tự tiệt trùng`);
extra(8,33,`Hồng cầu và bạch cầu khác nhau ở chức năng nổi bật nào?|Vận chuyển khí và bảo vệ cơ thể|Cả hai chỉ đông máu|Cả hai đều tạo mật
Vì sao máu cần lưu thông liên tục?|Đưa chất cần và mang chất thải đi|Để mọi cơ quan đứng yên|Để không cần hô hấp`);
extra(8,34,`Thông khí và trao đổi khí ở phế nang khác nhau ở đâu?|Đưa khí vào ra và khuếch tán qua bề mặt trao đổi|Cả hai chỉ xảy ra ở mũi|Cả hai không cần chênh lệch khí
Vì sao thở bằng mũi thường có lợi hơn thở miệng khi bình thường?|Khí được lọc làm ấm và ẩm phần nào|Mũi tạo thêm oxygen|Miệng luôn không có không khí`);
extra(8,35,`Thận và bóng đái khác nhau ở chức năng nào?|Tạo nước tiểu và chứa tạm nước tiểu|Cả hai chỉ bơm máu|Bóng đái tạo mọi tế bào máu
Vì sao không nhịn tiểu kéo dài theo thói quen?|Có thể ảnh hưởng sức khỏe hệ tiết niệu|Làm nước tiểu biến mất an toàn|Tạo thêm dinh dưỡng`);
extra(8,36,`Ổn định nội môi có nghĩa mọi chỉ số bất biến tuyệt đối không?|Không, dao động trong khoảng phù hợp|Có, không bao giờ thay đổi|Chỉ là giữ nguyên nhiệt độ ngoài trời
Vì sao các hệ điều hòa cần nhận thông tin thay đổi bên trong?|Để điều chỉnh đáp ứng phù hợp|Để ngừng mọi hoạt động|Vì môi trường trong không liên quan tế bào`);
extra(8,37,`Tín hiệu thần kinh khác hormone về đường truyền chủ yếu nào?|Theo neuron so với theo máu|Cả hai chỉ qua xương|Cả hai chỉ qua ruột
Vì sao ngủ đủ hỗ trợ học tập?|Giúp hoạt động thần kinh và phục hồi phù hợp|Thay thế hoàn toàn việc học|Tạo trí nhớ vô hạn`);
extra(8,38,`Tuyến nội tiết và ngoại tiết khác nhau ở cách đưa sản phẩm nào?|Nội tiết đưa hormone vào môi trường trong, thường qua máu|Cả hai luôn có ống đổ ra da|Nội tiết không tiết chất
Vì sao hormone rất ít vẫn có thể tác động rõ?|Tế bào đích nhạy với tín hiệu phù hợp|Hormone luôn có khối lượng lớn hơn cơ thể|Không cần thụ thể hay tế bào đích`);
extra(8,39,`Co mạch khi lạnh và giãn mạch khi nóng phục vụ mục tiêu nào?|Điều chỉnh mất nhiệt qua da|Tạo thêm tế bào máu tức thì|Ngừng mọi trao đổi chất
Vì sao da vừa bảo vệ vừa tham gia điều nhiệt?|Có hàng rào, mạch máu và tuyến mồ hôi|Da không có cấu trúc|Da chỉ có màu sắc`);
extra(8,40,`Thụ tinh và thai phát triển khác nhau ở giai đoạn nào?|Hợp nhất giao tử và phát triển phôi thai|Cả hai chỉ là dậy thì|Cả hai xảy ra ngoài cơ thể luôn
Vì sao thông tin sức khỏe sinh sản phải đúng nguồn?|Tránh hiểu sai và hành động gây hại|Tin đồn luôn phù hợp|Mọi quảng cáo đều được kiểm chứng`);
extra(8,41,`Giới hạn chịu đựng và khoảng thuận lợi khác nhau thế nào?|Khoảng thuận lợi nằm trong giới hạn chịu đựng|Hai khoảng luôn bằng nhau|Thuận lợi nằm ngoài giới hạn
Vì sao cùng ánh sáng có thể tốt cho loài này nhưng hại loài khác?|Đặc điểm sinh thái của loài khác nhau|Mọi loài có cùng nhu cầu|Ánh sáng không phải nhân tố sinh thái`);
extra(8,42,`Mật độ và tổng số cá thể khác nhau ở điều gì?|Mật độ còn tính trên diện tích hoặc thể tích|Hai đại lượng luôn bằng nhau|Mật độ chỉ là số loài
Quần thể 100 con thêm 10 sinh, 5 nhập, 8 chết, 2 xuất. Còn bao nhiêu?|105|125|95`);
extra(8,43,`Quần xã và quần thể khác nhau chủ yếu ở số loài nào?|Quần xã gồm nhiều loài, quần thể cùng loài|Quần xã chỉ một cá thể|Quần thể luôn nhiều giới
Vì sao quan hệ cạnh tranh có thể tăng khi nguồn sống giảm?|Nhiều cá thể dùng chung nguồn hạn chế|Mọi loài tự tạo đủ thức ăn|Không có tương tác giữa loài`);
extra(8,44,`Chuỗi thức ăn và lưới thức ăn khác nhau ở độ liên kết nào?|Lưới gồm nhiều chuỗi có mắt xích chung|Chuỗi luôn có mọi loài hệ sinh thái|Lưới không có quan hệ dinh dưỡng
Vì sao vật chất có thể tuần hoàn nhưng năng lượng cần cấp thêm?|Năng lượng phân tán dần dưới dạng nhiệt|Vật chất tự biến mất|Năng lượng luôn quay lại hoàn toàn`);
extra(8,45,`Sinh quyển rộng hơn một hệ sinh thái như thế nào?|Gồm tổng thể vùng có sự sống trên Trái Đất|Chỉ gồm một hồ|Chỉ gồm rừng nhiệt đới
Vì sao biến đổi khí hậu có thể đổi phân bố khu sinh học?|Khí hậu chi phối điều kiện sống|Sinh vật không phụ thuộc nhiệt độ|Khí hậu chỉ là tên địa lí`);
extra(8,46,`Cân bằng tự nhiên có phải số cá thể mọi loài không đổi không?|Không, ổn định tương đối có dao động|Có, bất biến mãi|Chỉ có khi không còn sinh vật
Vì sao mất một loài chủ chốt có thể ảnh hưởng nhiều loài khác?|Các quan hệ sinh thái liên kết thành mạng|Mọi loài đều độc lập|Chỉ tên loài thay đổi`);
extra(8,47,`Giảm phát sinh rác và tái chế khác nhau ở bước nào?|Ngăn tạo rác và xử lí vật liệu đã dùng|Hai việc đều làm tăng rác|Tái chế không cần phân loại
Vì sao bảo vệ môi trường cần hành động cộng đồng?|Nguồn ô nhiễm và tác động vượt phạm vi cá nhân|Mỗi người sống trong môi trường tách biệt|Chỉ một người có thể xóa mọi ô nhiễm`);
extra(9,1,`Bằng chứng khoa học khác ý kiến cá nhân ở đâu?|Có dữ liệu và phương pháp kiểm tra|Chỉ cần nhiều người thích|Luôn không cần nguồn
Vì sao thuyết trình cần nêu điều chưa chắc chắn?|Để người nghe hiểu giới hạn kết luận|Để che giấu số liệu|Để mọi giả thuyết thành đúng`);
extra(9,2,`Động năng và thế năng hấp dẫn phụ thuộc khác nhau ở yếu tố nào?|Tốc độ và độ cao so mốc|Cả hai chỉ phụ thuộc màu|Cả hai chỉ phụ thuộc thời gian
Cùng khối lượng, độ cao gấp đôi thì thế năng hấp dẫn thế nào?|Gấp đôi nếu cùng mốc và g|Gấp bốn|Không đổi`);
extra(9,3,`Bảo toàn cơ năng khác bảo toàn năng lượng toàn phần ở điểm nào?|Cơ năng có thể chuyển sang dạng khác khi có ma sát|Năng lượng toàn phần luôn mất|Cơ năng luôn tăng tự phát
Con lắc không ma sát ở vị trí thấp nhất có dạng năng lượng nào lớn nhất?|Động năng|Thế năng hấp dẫn|Cả hai bằng 0 luôn`);
extra(9,4,`Công và công suất khác nhau ở yếu tố nào?|Công suất tính công trong một đơn vị thời gian|Hai đại lượng cùng đơn vị W|Công chỉ có khi đứng yên
Nâng vật bằng lực 100 N lên 2 m đều theo lực, công bao nhiêu?|200 J|50 J|102 J`);
extra(9,5,`Góc tới và khúc xạ đều được đo với đường nào?|Pháp tuyến tại điểm tới|Mặt phân cách|Mặt đất bất kì
Vì sao không dùng góc với mặt nước thay luôn cho góc tới?|Hai góc phụ nhau|Hai góc luôn bằng nhau|Góc tới không có đơn vị`);
extra(9,6,`Phản xạ thông thường và toàn phần khác nhau chủ yếu thế nào?|Toàn phần không có tia khúc xạ truyền sang môi trường kia|Toàn phần không có tia phản xạ|Phản xạ thường không tuân định luật
Vì sao góc tới lớn chưa đủ để có phản xạ toàn phần?|Còn cần truyền từ chiết suất lớn sang nhỏ|Chỉ cần nguồn thật sáng|Chỉ cần gương phẳng`);
extra(9,7,`Ánh sáng trắng và đơn sắc khác nhau ở thành phần nào?|Trắng gồm nhiều thành phần màu|Trắng chỉ có một màu duy nhất|Đơn sắc gồm mọi màu
Vì sao lăng kính tách màu mà không cần tạo chất mới?|Các thành phần ánh sáng bị khúc xạ khác nhau|Ánh sáng biến thành sơn|Thủy tinh cháy tạo màu`);
extra(9,8,`Hội tụ và phân kì khác nhau với chùm song song thế nào?|Một loại gom tia, loại kia làm tia loe ra|Cả hai luôn phản xạ ngược|Cả hai chỉ đổi màu
Vì sao khi dựng ảnh cần ít nhất hai tia đặc biệt?|Xác định vị trí giao của tia hoặc đường kéo dài|Để ảnh có hai vật|Một tia luôn đủ xác định mọi điểm ảnh`);
extra(9,9,`Ảnh rõ và ảnh mờ trên màn khác nhau ở vị trí nào?|Màn có ở mặt phẳng ảnh hay chưa|Chỉ màu của màn|Chỉ tên vật
Vì sao đo vật ở rất xa có thể ước lượng tiêu cự?|Chùm tới gần song song tạo ảnh gần tiêu điểm|Vật xa không phát hoặc phản xạ ánh sáng|Tiêu cự phụ thuộc tên cảnh`);
extra(9,10,`Bội giác lớn hơn có đồng nghĩa vật thật to lên không?|Không, ảnh quan sát có góc trông lớn hơn|Có, vật thật tăng kích thước|Có, khối lượng tăng
Vì sao kính lúp thường dùng f ngắn?|Cho bội giác lớn hơn theo G = 25/f|Để không tạo ảnh|Để mọi vật ở ngoài tiêu cự`);
extra(9,11,`Điện trở và cường độ dòng điện khác nhau ở vai trò nào?|Điện trở cản dòng, dòng phụ thuộc U và R|Điện trở luôn là dòng điện|Cả hai cùng đơn vị volt
Giữ U không đổi, tăng R gấp ba thì I thế nào?|Giảm còn một phần ba|Gấp ba|Không đổi`);
extra(9,12,`Nối tiếp và song song khác nhau ở dòng phân nhánh thế nào?|Song song có nhánh, nối tiếp cùng đường dòng|Nối tiếp luôn có nhiều nhánh|Cả hai không có dòng
Vì sao đồ điện gia đình thường mắc song song?|Mỗi thiết bị nhận cùng điện áp và có thể độc lập|Để điện áp luôn bằng 0|Để một đèn hỏng thì tất cả tắt`);
extra(9,13,`Công suất và điện năng tiêu thụ khác nhau thế nào?|Điện năng còn phụ thuộc thời gian sử dụng|Hai đại lượng luôn bằng nhau|Điện năng chỉ đo bằng watt
Thiết bị 500 W dùng 4 h tiêu thụ bao nhiêu?|2 kWh|2000 kWh|125 Wh`);
extra(9,14,`Dòng cảm ứng và dòng điện xoay chiều có phải luôn cùng nghĩa không?|Không, dòng cảm ứng có thể chỉ xuất hiện trong thời gian biến thiên|Có, mọi dòng cảm ứng đổi chiều tuần hoàn|Dòng cảm ứng không có điện tích
Vì sao cần chuyển động tương đối hoặc biến đổi từ trường để phát điện cảm ứng?|Làm từ thông qua mạch biến thiên|Chỉ cần dây nhiều màu|Chỉ cần nam châm đứng yên mãi`);
extra(9,15,`Dòng xoay chiều đổi chiều nhưng vẫn làm nóng điện trở vì sao?|Tỏa nhiệt xảy ra ở cả hai chiều dòng điện|Chỉ một chiều có năng lượng|Dòng đổi chiều không mang điện
Vì sao thiết bị AC vẫn cần cách điện và bảo vệ?|Có nguy cơ quá dòng và điện giật|Đổi chiều làm mọi rủi ro mất đi|AC không gây nhiệt`);
extra(9,16,`Năng lượng hóa thạch và mặt trời hiện tại khác nhau về thời gian tích lũy nào?|Hóa thạch tích lũy qua quá trình địa chất lâu dài|Hóa thạch hình thành trong một buổi|Mặt Trời chỉ là than cháy
Vì sao sử dụng hóa thạch gây vấn đề khí hậu?|Giải phóng nhanh carbon dự trữ thành CO₂|Biến toàn bộ nitrogen thành carbon|Không có khí phát thải`);
extra(9,17,`Tái tạo và không tái tạo khác nhau ở tốc độ bổ sung nào?|Tái tạo được bổ sung trong chu kì phù hợp đời sống|Tái tạo không cần nguồn|Không tái tạo không có năng lượng
Vì sao lựa chọn nguồn điện cần xét địa điểm?|Tiềm năng và tác động môi trường khác nhau|Mọi nguồn phù hợp mọi nơi|Chỉ giá thiết bị là đủ`);
extra(9,18,`Dẫn điện và tính dẻo phục vụ hai ứng dụng nào của đồng?|Dây dẫn và kéo thành sợi|Chỉ làm nhiên liệu khí|Chỉ làm phân bón
Vì sao kim loại có tính chung nhưng không phản ứng giống hệt nhau?|Mức hoạt động hóa học khác nhau|Mọi kim loại cùng nguyên tố|Màu quyết định mọi phản ứng`);
extra(9,19,`Dãy hoạt động giúp dự đoán điều gì trước khi làm phản ứng?|Khả năng phản ứng và đẩy kim loại phù hợp|Mọi điều kiện đều không quan trọng|Chỉ nhiệt độ nóng chảy
Mg và Ag, kim loại nào thường nhường electron dễ hơn theo dãy hoạt động?|Mg|Ag|Hoàn toàn bằng nhau`);
extra(9,20,`Kim loại nguyên chất và hợp kim khác nhau về thành phần nào?|Hợp kim gồm kim loại nền và nguyên tố thêm|Hợp kim chỉ có một nguyên tố|Kim loại nguyên chất luôn chứa nhiều kim loại
Vì sao không dùng một phương pháp tách cho mọi kim loại?|Độ hoạt động và hợp chất quặng khác nhau|Mọi oxide giống nhau|Chỉ màu quặng quan trọng`);
extra(9,21,`Oxide kim loại và phi kim có luôn phân loại acid-base chỉ bằng tên không?|Không, cần xét tính chất và ngoại lệ|Có, mọi oxide đều acid|Có, mọi oxide đều base
Vì sao nói phi kim thường dẫn điện kém chứ không nói tất cả?|Có ngoại lệ như than chì|Không phi kim nào tồn tại|Chỉ vì không biết tên`);
extra(9,22,`Hydrocarbon và dẫn xuất khác nhau ở thành phần nguyên tố nào?|Dẫn xuất có thể chứa thêm O N hoặc nguyên tố khác|Hydrocarbon không có C|Dẫn xuất không có nguyên tử
Vì sao công thức chứa C chưa đủ kết luận chất hữu cơ?|Có ngoại lệ như CO₂ và carbonate|Mọi chất có C đều kim loại|Carbon không tạo hợp chất`);
extra(9,23,`Alkane và alkene khác nhau ở liên kết carbon đặc trưng nào?|Alkane chỉ đơn, alkene có nối đôi|Alkane luôn có nối ba|Alkene không có hydrogen
Butane C₄H₁₀ có phù hợp công thức alkane mạch hở không?|Có vì H = 2 × 4 + 2|Không vì có 4 carbon|Không vì là chất hữu cơ`);
extra(9,24,`Phản ứng cộng và trùng hợp alkene có điểm chung liên kết nào?|Liên kết đôi tham gia biến đổi|Đều chỉ xảy ra với methane|Đều không đổi cấu trúc
Vì sao dung dịch bromine giúp phân biệt ethylene với methane ở điều kiện bài học?|Ethylene phản ứng cộng làm mất màu|Methane luôn làm mất màu nhanh hơn|Bromine chỉ đo khối lượng`);
extra(9,25,`Chưng cất và cracking dầu mỏ khác nhau ở bản chất nào?|Tách theo sôi và biến đổi phân tử|Cả hai chỉ lọc cơ học|Cả hai tạo nguyên tố mới
Vì sao cần sử dụng nhiên liệu tiết kiệm dù còn trữ lượng?|Nguồn hữu hạn và có tác động môi trường|Nhiên liệu tự tái tạo tức thì|Tiêu thụ không tạo khí`);
extra(9,26,`Ethanol và nước đều không màu nhưng khác nhau ở tính chất nào?|Ethanol cháy được trong điều kiện phù hợp|Nước cháy như ethanol|Cả hai đều là hydrocarbon
Vì sao không thể xác định uống an toàn chỉ từ độ cồn?|Còn thành phần độc hại và vấn đề sức khỏe, quy định|Độ cồn càng cao càng an toàn|Mọi dung dịch ethanol đều uống được`);
extra(9,27,`Acetic acid và ethanol khác nhóm chức nào?|–COOH và –OH|Cả hai chỉ có –COOH|Cả hai không có oxygen
Vì sao giấm phản ứng carbonate tạo bọt?|Acid giải phóng CO₂ từ carbonate|Giấm tạo oxygen từ không khí|Muối biến mất không sản phẩm`);
extra(9,28,`Lipid và carbohydrate có cùng mọi tính chất hòa tan không?|Không, chất béo thường ít tan trong nước|Có vì đều dinh dưỡng|Có vì cùng carbon
Vì sao thủy phân kiềm chất béo được gọi là xà phòng hóa?|Tạo muối acid béo dùng làm xà phòng|Tạo thủy tinh|Tạo nguyên tố sodium mới`);
extra(9,29,`Glucose và saccharose có cùng công thức phân tử không?|Không|Có vì đều ngọt|Có vì đều tan
Vì sao cần phân biệt công thức và tính chất hai loại đường?|Có cấu tạo và phản ứng khác nhau|Mọi đường phản ứng giống hệt|Chỉ tên thương mại khác`);
extra(9,30,`Tinh bột và cellulose giống nhau ở sản phẩm thủy phân cuối nào?|Glucose|Chỉ ethanol|Chỉ protein
Vì sao không dùng phản ứng iodine để nhận biết mọi carbohydrate?|Màu xanh tím đặc trưng với tinh bột, không phải mọi loại|Mọi đường đều xanh tím|Iodine chỉ đổi màu với nước`);
extra(9,31,`Protein và tinh bột khác nhau ở đơn vị cấu tạo nào?|Amino acid và glucose|Cả hai chỉ gồm ethylene|Cả hai là kim loại
Vì sao chế biến quá mạnh có thể làm thay đổi tính chất protein?|Cấu trúc protein bị biến tính|Mọi nguyên tố biến mất|Protein không có cấu trúc`);
extra(9,32,`Monomer và polymer khác nhau ở mức tổ chức nào?|Đơn vị nhỏ và chuỗi nhiều mắt xích|Hai tên luôn chỉ cùng phân tử|Polymer không có nguyên tử
Vì sao phân loại loại nhựa có ích cho tái chế?|Tính chất và quy trình xử lí khác nhau|Mọi polymer giống hệt|Đốt chung luôn an toàn nhất`);
extra(9,33,`Khoáng vật chứa kim loại và quặng khai thác có ích khác nhau ở yếu tố nào?|Hàm lượng, khả năng khai thác và giá trị kinh tế|Chỉ màu giấy ghi tên|Mọi khoáng vật đều khai thác như nhau
Vì sao phục hồi sau khai mỏ là cần thiết?|Giảm tác động lâu dài tới đất nước và sinh cảnh|Làm quặng tái tạo tức thì|Thay thế mọi an toàn khi khai thác`);
extra(9,34,`Đá vôi và vôi sống khác công thức nào?|CaCO₃ và CaO|Cả hai CaCl₂|Cả hai NaOH
Vì sao nung đá vôi có phát thải CO₂ ngay từ nguyên liệu?|Carbonate phân hủy tạo CO₂|Oxygen tự thành carbon|Chỉ do bụi bay lên`);
extra(9,35,`Chu trình carbon tự nhiên và phát thải nhanh từ hóa thạch khác nhau ở tác động nào?|Có thể làm mất cân bằng lượng CO₂ khí quyển|Mọi phát thải đều được hấp thụ ngay|Không có liên hệ khí hậu
Vì sao tăng rừng và giảm phát thải là hai biện pháp bổ sung?|Một bên tăng hấp thụ, một bên giảm nguồn thải|Cả hai tạo thêm than|Cả hai không liên quan carbon`);
extra(9,36,`Di truyền và biến dị có loại trừ nhau không?|Không, cùng xuất hiện trong sinh sản|Có, con giống bố mẹ thì không có gene|Có, biến dị nghĩa không di truyền gì
Vì sao nghiên cứu tính trạng cần nhiều cá thể và thế hệ?|Thấy quy luật và phân biệt dao động ngẫu nhiên|Một cá thể luôn đủ kết luận mọi loài|Để chọn số liệu theo ý muốn`);
extra(9,37,`Đồng hợp và dị hợp khác nhau ở hai allele thế nào?|Giống nhau và khác nhau|Cùng không có gene|Khác số nhiễm sắc thể luôn
Vì sao tỉ lệ 3:1 không đảm bảo mọi nhóm bốn con đúng ba trội một lặn?|Là xác suất trên số lượng đủ lớn|Vì Mendel không nói về di truyền|Vì không có tính ngẫu nhiên`);
extra(9,38,`DNA và RNA khác nhau ở base đặc trưng nào?|DNA có T, RNA thường có U|DNA chỉ có U|Cả hai không có base
Vì sao trình tự nucleotide có thể mang thông tin?|Thứ tự các đơn vị mã hóa thông tin di truyền|Chỉ tổng khối lượng quyết định mọi tính trạng|Các nucleotide không có thứ tự`);
extra(9,39,`Tái bản và phiên mã khác sản phẩm chủ yếu nào?|DNA và RNA|Cả hai chỉ protein|Cả hai chỉ lipid
Vì sao tái bản cần nguyên tắc bổ sung?|Giúp sao chép thông tin theo mạch khuôn|Để tạo trình tự ngẫu nhiên hoàn toàn|Để không cần nucleotide`);
extra(9,40,`Phiên mã và dịch mã khác nhau ở sản phẩm nào?|RNA và polypeptide|Cả hai chỉ DNA|Cả hai chỉ đường glucose
Vì sao protein là khâu liên hệ gene với nhiều tính trạng?|Tham gia cấu trúc và hoạt động tế bào|Protein không chịu thông tin gene|Mọi tính trạng chỉ là tên allele`);
extra(9,41,`Đột biến gene khác thay đổi môi trường không đổi gene ở điểm nào?|Làm đổi trình tự di truyền|Chỉ thay nhiệt độ|Chỉ đổi màu ánh sáng
Vì sao đột biến có thể không biểu hiện ngay ra kiểu hình?|Phụ thuộc vị trí, allele và bối cảnh di truyền|Mọi đột biến đều không có tác động|Đột biến không liên quan gene`);
extra(9,42,`Nhiễm sắc thể tương đồng và chromatid chị em khác nguồn gốc nào?|Tương đồng từ bố mẹ, chị em do nhân đôi|Cả hai luôn từ hai loài|Cả hai không có DNA
Vì sao bộ đơn bội trong giao tử quan trọng cho sinh sản hữu tính?|Kết hợp hai giao tử khôi phục bộ lưỡng bội|Làm số nhiễm sắc thể tăng gấp đôi mỗi thế hệ|Giao tử không truyền gene`);
extra(9,43,`Nguyên phân và giảm phân khác số lần phân bào chính nào?|Một và hai|Hai và một|Cả hai đều ba
Vì sao giảm phân và thụ tinh phối hợp duy trì bộ nhiễm sắc thể qua thế hệ?|Giảm nửa rồi khôi phục gấp đôi|Cả hai luôn tăng gấp đôi|Cả hai đều không đổi số lượng`);
extra(9,44,`Nhiễm sắc thể thường và giới tính khác vai trò nổi bật nào?|Giới tính tham gia cơ chế xác định giới tính|NST thường không chứa gene|NST giới tính không di truyền
Vì sao không suy từ một lần sinh con để biết chắc giới tính lần tiếp theo?|Mỗi lần thụ tinh có yếu tố ngẫu nhiên|Lần trước quyết định tuyệt đối|Trứng mẹ luôn có Y`);
extra(9,45,`Liên kết gene và phân li độc lập khác vị trí gene nào thường xét?|Cùng nhiễm sắc thể và khác cặp nhiễm sắc thể|Cả hai không có gene|Cả hai chỉ ở RNA tự do
Vì sao liên kết có thể giảm số tổ hợp so với độc lập?|Các allele cùng nhiễm sắc thể thường truyền cùng|Mọi allele biến mất|Không có giao tử`);
extra(9,46,`Đột biến cấu trúc và số lượng nhiễm sắc thể khác nhau ở đâu?|Đổi đoạn và đổi số nhiễm sắc thể|Cả hai chỉ đổi một nucleotide|Cả hai không có vật chất di truyền
Thể tứ bội của loài n = 6 có bao nhiêu nhiễm sắc thể?|24|12|10`);
extra(9,47,`Nguy cơ di truyền và chẩn đoán chắc chắn có phải cùng ý nghĩa không?|Không, nguy cơ là khả năng cần đánh giá|Có, có nguy cơ là chắc chắn mắc|Có, không thấy bệnh là không có nguy cơ
Vì sao tư vấn cần thông tin gia đình chính xác và bảo mật?|Để đánh giá phù hợp và tôn trọng quyền riêng tư|Để công khai mọi người|Để thay xét nghiệm bằng lời đồn`);
extra(9,48,`Ứng dụng gene trong y tế và nông nghiệp khác mục tiêu ví dụ nào?|Tạo protein điều trị và tính trạng cây mong muốn|Cả hai chỉ tạo nhiên liệu than|Cả hai không cần kiểm chứng
Vì sao hiệu quả cao chưa đủ để triển khai công nghệ gene?|Còn cần đánh giá an toàn đạo đức và quy định|Chỉ cần quảng cáo|Mọi biến đổi đều luôn vô hại`);
extra(9,49,`Chọn lọc tự nhiên và nhân tạo khác tác nhân định hướng nào?|Điều kiện sống và lựa chọn của con người|Cả hai do sinh vật tự mong muốn|Cả hai không liên quan sinh sản
Vì sao thích nghi không có nghĩa hoàn hảo ở mọi môi trường?|Lợi thế phụ thuộc điều kiện cụ thể|Mọi môi trường giống nhau|Thích nghi không có cơ sở di truyền`);
extra(9,50,`Đột biến và di nhập gene khác nguồn allele vào quần thể nào?|Đột biến tạo mới, di nhập mang từ quần thể khác|Cả hai chỉ thay nhiệt độ|Cả hai không di truyền
Vì sao biến động di truyền mạnh ở quần thể nhỏ?|Ngẫu nhiên tác động lớn hơn lên tỉ lệ allele|Quần thể nhỏ không có gene|Mọi cá thể luôn giống hệt`);
extra(9,51,`Hóa thạch và suy đoán không bằng chứng khác nhau ở giá trị nào?|Hóa thạch là dấu tích vật chất có thể nghiên cứu|Cả hai luôn ngang nhau|Hóa thạch chỉ là tên gọi
Vì sao không nói loài hiện đại là tổ tiên trực tiếp của mọi loài khác?|Các loài có thể chung tổ tiên xa và phân nhánh|Mọi loài xuất hiện độc lập chắc chắn|Tiến hóa chỉ là tăng kích thước`);

const chapterRanges={
 6:{math:[[1,7],[8,12],[13,17],[18,20],[21,22],[23,27],[28,31],[32,37],[38,43]],science:[[1,8],[9,11],[12,15],[16,17],[18,21],[22,24],[25,39],[40,45],[46,51],[52,55]]},
 7:{math:[[1,4],[5,7],[8,11],[12,16],[17,19],[20,23],[24,28],[29,30],[31,35],[36,37]],science:[[2,4],[5,7],[8,11],[12,14],[15,17],[18,20],[21,32],[33,35],[36,38],[39,42]]},
 8:{math:[[1,5],[6,9],[10,14],[15,17],[18,20],[21,24],[25,29],[30,32],[33,37],[38,39]],science:[[2,7],[8,12],[13,17],[18,19],[20,25],[26,29],[30,40],[41,47]]},
 9:{math:[[1,3],[4,6],[7,10],[11,12],[13,17],[18,21],[22,24],[25,26],[27,30],[31,32]],science:[[2,4],[5,10],[11,13],[14,15],[16,17],[18,21],[22,25],[26,27],[28,32],[33,35],[36,41],[42,46],[47,48],[49,51]]}
};
function review(g,subject,title,start,end,id){
 const bank=subject==='math'?mathSpecs[g]:scienceSpecs[g];
 const numbered=bank.slice(start-1,end);
 const pool=numbered.flatMap(l=>l.rows).filter((r,i,a)=>a.findIndex(v=>v[0]===r[0])===i);
 const rows=ten(i=>pool[Math.floor((i-1)*pool.length/10)].slice());
 const notes=subject==='math'?mathMethods[g].slice(start-1,end):numbered.map(l=>l.rows.filter((_,i)=>i%2===0).map(r=>`${r[0]} ${r[1]}.`).join(' '));
 bank.push({title,rows,customId:id,sourceUnits:Array.from({length:end-start+1},(_,i)=>String(start+i)),summary:`Ôn tập liên kết các kiến thức từ bài ${start} đến bài ${end}. ${notes.join(' ')}`,lastSourceUnit:end});
}
for(const g of [6,7,8,9])for(const subject of ['math','science']){
 const ranges=chapterRanges[g][subject];
 ranges.forEach(([a,b],i)=>review(g,subject,`Ôn tập chương ${i+1}`,a,b,`review-chapter-${i+1}`));
 const last=ranges.at(-1)[1],mid=subject==='math'?{6:22,7:19,8:20,9:17}[g]:{6:24,7:20,8:29,9:25}[g];
 review(g,subject,'Ôn tập học kì I',1,mid,'review-semester-1');
 review(g,subject,'Ôn tập học kì II',mid+1,last,'review-semester-2');
 review(g,subject,'Ôn tập cuối năm',1,last,'review-year');
}
const practice=(g,title,units,summary,rows)=>mathSpecs[g].push({title,sourceUnits:units.map(String),summary,rows,customId:`practice-${mathSpecs[g].filter(x=>x.customId?.startsWith('practice-')).length+1}`,lastSourceUnit:Math.max(...units)});
practice(6,'Thực hành: Kế hoạch chi tiêu cá nhân và gia đình',[27,29,31],'Lập bảng khoản thu và chi cùng đơn vị. Tổng chi không vượt khoản tiền có thể dùng. Tính tỉ lệ tiết kiệm bằng tiền tiết kiệm chia thu nhập, kiểm tra phương án trước thay đổi giá.',ten(i=>numeric(`Gia đình có ${100+10*i} nghìn đồng cho hoạt động, chi ${50+5*i} nghìn ăn và 20 nghìn đi lại. Còn bao nhiêu nghìn đồng?`,30+5*i)));
practice(6,'Thực hành: Hoạt động thể thao nào được yêu thích nhất trong hè?',[38,39,40,41],'Khảo sát cùng câu hỏi, mỗi bạn chọn một hoạt động. Lập bảng tần số, tính tổng lượt, vẽ cột có nhãn và thang đo. Kết luận môn được chọn nhiều nhất trong đúng nhóm khảo sát.',ten(i=>numeric(`Khảo sát ghi bóng đá ${i+10}, bơi ${i+8}, cầu lông ${i+12} lượt, mỗi bạn chọn một môn. Tổng số bạn bao nhiêu?`,3*i+30)));
practice(6,'Thực hành: Vẽ hình đơn giản với phần mềm GeoGebra',[32,34,35,36,37],'Dùng công cụ điểm, đoạn thẳng và góc để dựng hình, đặt tên rồi kiểm tra số đo. Trung điểm được dựng bằng công cụ trung điểm thay vì ước lượng bằng mắt; kéo hình để kiểm tra quan hệ được giữ.',ten(i=>numeric(`Dựng AB dài ${2*(i+2)} đơn vị rồi dùng công cụ trung điểm tạo M. Số đo AM phải bằng bao nhiêu đơn vị?`,i+2)));
practice(7,'Thực hành: Vẽ hình đơn giản với phần mềm GeoGebra',[8,9,10,16],'Dựng đường vuông góc, song song và trung trực bằng công cụ đúng. Số đo góc và độ dài kiểm tra quan hệ hình học; hình kéo thả vẫn giữ ràng buộc đã dựng.',ten(i=>numeric(`Trong GeoGebra dựng Oz phân giác góc xOy = ${2*(i+25)}°. Công cụ đo góc phải cho xOz bằng bao nhiêu độ?`,i+25)));
practice(7,'Thực hành: Dân số và cơ cấu dân số Việt Nam',[17,18,19],'Dùng một bảng số liệu có năm, địa bàn và nguồn rõ ràng. Tính tổng và phần trăm từng nhóm để vẽ biểu đồ cơ cấu. Các số trong bài tập là số liệu giả định nhằm rèn tính toán, không phải thống kê thực tế.',ten(i=>numeric(`Số liệu giả định có ${i*10} nghìn người thuộc một nhóm trong tổng 200 nghìn người. Nhóm chiếm bao nhiêu phần trăm?`,i*5)));
practice(7,'Thực hành: Đại lượng tỉ lệ trong đời sống',[20,21,22,23],'Xác định yếu tố cố định trước chọn mô hình: cùng đơn giá thì tiền tỉ lệ thuận khối lượng, cùng khối lượng việc và năng suất thì thời gian tỉ lệ nghịch số người. Luôn kiểm tra đơn vị và điều kiện.',ten(i=>numeric(`Cùng đơn giá 15 nghìn đồng/kg, mua ${i+2} kg gạo hết bao nhiêu nghìn đồng?`,15*(i+2))));
practice(7,'Thực hành: Vòng quay may mắn',[29,30],'Vòng quay chia phần bằng nhau có các vùng đồng khả năng. Xác suất màu bằng số phần màu đó chia tổng số phần. Kết quả một lượt không đảm bảo kết quả lượt tiếp theo.',ten(i=>fq(`Vòng quay có ${4*(i+1)} phần bằng nhau, ${i+1} phần màu đỏ. Xác suất dừng ở đỏ là bao nhiêu?`,1,4)));
practice(7,'Thực hành: Hộp quà và chân đế lịch để bàn của em',[36,37],'Vẽ khai triển hộp với đúng kích thước mặt, tính diện tích vật liệu và thể tích chứa. Với lăng trụ đứng, hai đáy bằng nhau, mặt bên chữ nhật và chiều cao vuông góc đáy.',ten(i=>numeric(`Hộp quà hình hộp chữ nhật dài ${i+3} cm, rộng 4 cm, cao 5 cm. Thể tích chứa bao nhiêu cm³?`,20*(i+3))));
practice(8,'Thực hành: Công thức lãi kép',[6,7,9],'Lãi kép tính lãi kì sau trên cả vốn và lãi đã nhập. Sau n kì lãi suất r, số tiền A = P(1 + r)ⁿ nếu không thêm rút tiền. Phân biệt số tiền cuối và riêng tiền lãi.',ten(i=>numeric(`Vốn giả định ${100*i} nghìn đồng, lãi kép 10% mỗi kì, không nộp rút tiền. Sau hai kì có bao nhiêu nghìn đồng?`,121*i)));
practice(8,'Thực hành: Tính toán trên đa thức với GeoGebra',[1,2,3,4,5,9],'Nhập biểu thức với dấu nhân và ngoặc đúng. Lệnh khai triển và phân tích thành nhân tử giúp kiểm tra phép biến đổi; vẫn phải hiểu quy tắc phân phối và hằng đẳng thức để giải thích kết quả.',ten(i=>[`Phần mềm khai triển (x + ${i})(x + 1). Hệ số của x cần bằng bao nhiêu?`,String(i+1),String(i),String(i+2)]));
practice(8,'Thực hành: Vẽ hình đơn giản với GeoGebra',[10,11,12,13,14,15,16,17],'Dựng tứ giác bằng ràng buộc song song và vuông góc, không chỉ ước lượng hình dáng. Dùng đo góc và độ dài để kiểm tra tính chất; kéo một đỉnh để xem ràng buộc còn đúng.',ten(i=>numeric(`Dựng hình bình hành ABCD có góc A = ${50+i}°. Khi kiểm tra, góc B phải bằng bao nhiêu độ?`,130-i)));
practice(8,'Thực hành: Phân tích đặc điểm khí hậu Việt Nam',[18,19,20],'Đọc bảng khí hậu phải xác định trạm, năm và đơn vị. So sánh nhiệt độ và lượng mưa theo tháng, tính biên độ và nhận xét trong phạm vi số liệu. Bài tập dùng số giả định, không thay thế số liệu khí hậu chính thức.',ten(i=>numeric(`Bảng giả định có nhiệt độ tháng cao nhất ${i+25}°C và thấp nhất ${i+15}°C. Biên độ nhiệt năm là bao nhiêu °C?`,10)));
practice(8,'Thực hành: Ứng dụng hàm số bậc nhất trong tài chính',[25,26,27,28,29],'Mô hình chi phí y = ax + b gồm phần biến đổi a theo số lượng x và phần cố định b. Tìm giao điểm hai mô hình để so sánh chi phí, giữ điều kiện x không âm và đúng đơn vị.',ten(i=>numeric(`Chi phí dịch vụ y = 5x + 20 (nghìn đồng). Dùng x = ${i+2} đơn vị dịch vụ thì trả bao nhiêu nghìn đồng?`,5*(i+2)+20)));
practice(8,'Thực hành: Đo chiều cao và khoảng cách',[15,16,17,33,34,35,36],'Dùng tam giác đồng dạng hoặc Pythagore để suy chiều cao, khoảng cách khó đo trực tiếp. Kiểm tra góc vuông, cùng góc chiếu sáng và đúng cặp cạnh tương ứng trước lập tỉ số.',ten(i=>numeric(`Cọc 2 m có bóng 1 m. Cùng thời điểm trên đất phẳng, cây có bóng ${i+3} m. Ước tính chiều cao cây bao nhiêu m?`,2*(i+3))));
practice(8,'Thực hành: Phân thức và đồ thị hàm số với GeoGebra',[21,22,23,24,27,28,29],'Dùng phần mềm kiểm tra rút gọn phân thức và vẽ đường thẳng. Giữ điều kiện mẫu ban đầu khác 0 dù biểu thức sau rút gọn đơn giản hơn; tọa độ điểm thuộc đồ thị phải thỏa công thức.',ten(i=>numeric(`Đồ thị y = 3x − ${i} trong phần mềm có tung độ tại x = 2 bằng bao nhiêu?`,6-i)));
practice(8,'Thực hành: Mô tả thí nghiệm ngẫu nhiên với Excel',[30,31,32],'Mô phỏng cần nêu không gian mẫu và cách tạo kết quả ngẫu nhiên. Dùng hàm đếm tính số lần biến cố và chia số lần thử; so với xác suất lí thuyết, không sửa dữ liệu để ép trùng khớp.',ten(i=>fq(`Mô phỏng ${100*i} lượt có ${47*i} lượt thành công. Xác suất thực nghiệm bằng bao nhiêu?`,47,100)));
practice(9,'Thực hành: Pha chế dung dịch theo nồng độ yêu cầu',[1,2,3],'Mô hình trộn dùng bảo toàn lượng chất tan. Khối lượng dung dịch bằng tổng các thành phần nếu không thất thoát; nồng độ phần trăm tính trên khối lượng dung dịch. Thực hành hóa chất chỉ theo hướng dẫn an toàn.',ten(i=>numeric(`Bài toán giả định trộn ${i*10} g dung dịch muối 10% với ${i*10} g nước. Nồng độ phần trăm mới bằng bao nhiêu?`,5)));
practice(9,'Thực hành: Tính chiều cao và xác định khoảng cách',[11,12],'Vẽ tam giác vuông mô tả đo đạc. Chọn sin, cos hoặc tan theo cạnh đã biết và góc đo; chiều cao tổng cần cộng chiều cao máy nếu đặt máy cao hơn đất.',ten(i=>numeric(`Góc nâng tới ngọn cột là 45°, điểm ngắm ở mặt đất cách chân cột ${i+4} m, nền phẳng. Cột cao bao nhiêu m?`,i+4)));
practice(9,'Thực hành: Giải phương trình, hệ phương trình và đồ thị với GeoGebra',[1,2,4,18,19,20],'Kiểm tra nghiệm do phần mềm trả bằng thế vào phương trình gốc. Giao điểm hai đồ thị là nghiệm chung; nghiệm phương trình chứa mẫu phải thỏa điều kiện xác định.',ten(i=>numeric(`Phần mềm giải hệ x + y = ${3*i}, x − y = ${i}. Tọa độ x của giao điểm cần bằng bao nhiêu?`,2*i)));
practice(9,'Thực hành: Vẽ hình đơn giản với GeoGebra',[13,14,15,16,17,27,28,29,30],'Dùng công cụ đường tròn và dựng tiếp tuyến hoặc đường tròn qua ba điểm đúng quan hệ. Dùng đo góc kiểm tra góc nội tiếp và góc ở tâm cùng chắn cung, rồi giải thích bằng định lí.',ten(i=>numeric(`Trong hình động, góc ở tâm chắn cung AB là ${2*(i+30)}°. Góc nội tiếp cùng chắn cung AB bằng bao nhiêu độ?`,i+30)));
practice(9,'Thực hành: Tần số và biểu đồ bằng Excel',[22,23,24],'Nhập dữ liệu theo một cột, lập bảng đếm giá trị hoặc nhóm, chia tổng để tính tần số tương đối. Tổng tần số phải bằng số dòng quan sát và tổng phần trăm gần 100% sau làm tròn.',ten(i=>numeric(`Bảng tính có ${20*i} quan sát, nhóm A được đếm ${5*i} lần. Tần số tương đối A là bao nhiêu phần trăm?`,25)));
practice(9,'Thực hành: Gene trội trong các thế hệ lai',[25,26],'Mô hình xác suất gene dùng các giả định rõ: một gene hai allele, trội hoàn toàn, giao tử đồng khả năng và kết hợp ngẫu nhiên. Kết quả tỉ lệ lí thuyết mô tả nhiều con, không quyết định chắc chắn từng cá thể.',ten(i=>numeric(`Mô hình Aa × Aa dự kiến 1/4 con biểu hiện lặn. Với ${40*i} con giả định, số con lặn kì vọng bao nhiêu?`,10*i)));


const chapterNames={
6:{math:['Tập hợp các số tự nhiên','Tính chia hết trong tập hợp các số tự nhiên','Số nguyên','Một số hình phẳng trong thực tiễn','Tính đối xứng của hình phẳng trong tự nhiên','Phân số','Số thập phân','Những hình hình học cơ bản','Dữ liệu và xác suất thực nghiệm'],science:['Mở đầu về khoa học tự nhiên','Chất quanh ta','Vật liệu, nguyên liệu, nhiên liệu, lương thực – thực phẩm','Hỗn hợp và tách chất','Tế bào','Từ tế bào đến cơ thể','Đa dạng thế giới sống','Lực trong đời sống','Năng lượng','Trái Đất và bầu trời']},
7:{math:['Số hữu tỉ','Số thực','Góc và đường thẳng song song','Tam giác bằng nhau','Thu thập và biểu diễn dữ liệu','Tỉ lệ thức và đại lượng tỉ lệ','Biểu thức đại số và đa thức một biến','Biến cố và xác suất của biến cố','Quan hệ giữa các yếu tố trong tam giác','Một số hình khối trong thực tiễn'],science:['Nguyên tử và bảng tuần hoàn','Phân tử và liên kết hóa học','Tốc độ','Âm thanh','Ánh sáng','Từ','Trao đổi chất và chuyển hóa năng lượng ở sinh vật','Cảm ứng ở sinh vật','Sinh trưởng và phát triển ở sinh vật','Sinh sản ở sinh vật']},
8:{math:['Đa thức','Hằng đẳng thức đáng nhớ và ứng dụng','Tứ giác','Định lí Thalès','Dữ liệu và biểu đồ','Phân thức đại số','Phương trình và hàm số bậc nhất','Mở đầu về tính xác suất của biến cố','Tam giác đồng dạng','Một số hình khối trong thực tiễn'],science:['Phản ứng hóa học','Một số hợp chất thông dụng','Khối lượng riêng và áp suất','Tác dụng làm quay của lực','Điện','Nhiệt','Sinh học cơ thể người','Sinh vật và môi trường']},
9:{math:['Phương trình và hệ hai phương trình bậc nhất hai ẩn','Phương trình và bất phương trình bậc nhất một ẩn','Căn bậc hai và căn bậc ba','Hệ thức lượng trong tam giác vuông','Đường tròn','Hàm số và phương trình bậc hai một ẩn','Tần số và tần số tương đối','Xác suất của biến cố','Đường tròn ngoại tiếp và đường tròn nội tiếp','Một số hình khối trong thực tiễn'],science:['Năng lượng cơ học','Ánh sáng','Điện','Điện từ','Năng lượng với cuộc sống','Kim loại và phi kim','Hợp chất hữu cơ, hydrocarbon và nhiên liệu','Ethylic alcohol và acetic acid','Lipid, carbohydrate, protein, polymer','Khai thác tài nguyên từ vỏ Trái Đất','Di truyền Mendel và cơ sở phân tử','Di truyền nhiễm sắc thể','Di truyền học với con người và đời sống','Tiến hóa']}
};
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV'];
function chapterFor(g,subject,n,v){
 if(v.customId?.startsWith('practice-'))return 'Thực hành và trải nghiệm';
 if(v.customId?.startsWith('review-semester-')||v.customId==='review-year')return 'Ôn tập học kì và cuối năm';
 const j=chapterRanges[g][subject].findIndex(([a,b])=>n>=a&&n<=b);
 return j<0?'Mở đầu':`Chương ${roman[j]}. ${chapterNames[g][subject][j]}`;
}
export const secondaryStemBanks=Object.fromEntries([6,7,8,9].map(g=>[g,{
 math:mathSpecs[g].map((v,i)=>({id:`stem-math-${g}-${v.customId||i+1}`,title:v.customId?v.title:`Bài ${i+1}. ${v.title}`,chapter:chapterFor(g,'math',v.lastSourceUnit||i+1,v),summary:v.summary||mathMethods[g][i],sourceUnits:v.sourceUnits||[String(i+1)],rows:v.rows,sourceUrl:((g===6&&(v.lastSourceUnit||i+1)>=23)||(g===7&&(v.lastSourceUnit||i+1)>=20)||(g===8&&(v.lastSourceUnit||i+1)>=21)||(g===9&&(v.lastSourceUnit||i+1)>=18))?sources[g].math2:sources[g].math})),
 science:scienceSpecs[g].map((v,i)=>({id:`stem-science-${g}-${v.customId||i+1}`,title:v.customId?v.title:`Bài ${i+1}. ${v.title}`,chapter:chapterFor(g,'science',v.lastSourceUnit||i+1,v),summary:v.summary||v.rows.filter((_,j)=>j%2===0).map(r=>`${r[0]} ${r[1]}.`).join(' '),sourceUnits:v.sourceUnits||[String(i+1)],rows:v.rows,sourceUrl:sources[g].science}))
}]));
