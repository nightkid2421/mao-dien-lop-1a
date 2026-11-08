import {exercise,expandUnits,fraction,decimal} from './common.js';
const unit=(title,mode,cap=100,extra={})=>({title,chapter:title,mode,cap,activity:'Giải thích cách làm một câu bằng lời của em. Với bài hình và đo lường, thực hành vẽ hoặc đo bằng dụng cụ phù hợp rồi xin nhận xét.',rubric:['Nêu đúng cách làm','Ghi đúng đơn vị khi cần','Kiểm tra và giải thích kết quả'],example:'Đọc đề, chọn cách tính rồi kiểm tra lại.',...extra});
const scopes={
2:[
 unit('Ôn số và tia số đến 100','numbers',100),unit('Cộng không nhớ đến 100','add',100,{noCarry:true}),unit('Trừ không nhớ đến 100','sub',100,{noCarry:true}),
 unit('Tên thành phần phép cộng, trừ','components'),unit('Cộng qua chục trong phạm vi 20','add',20,{carry:true}),unit('Trừ qua chục trong phạm vi 20','sub',20,{carry:true}),
 unit('Cộng có nhớ đến 100','add',100,{carry:true}),unit('Trừ có nhớ đến 100','sub',100,{carry:true}),unit('Hơn, kém và toán một bước','story'),
 unit('Điểm, đoạn thẳng, đường thẳng','geometry'),unit('Đường gấp khúc và tứ giác','geometry'),unit('Khối trụ và khối cầu','geometry'),
 unit('Bảng nhân 2','multiply',100,{table:2}),unit('Bảng chia 2','divide',100,{table:2}),unit('Bảng nhân 5','multiply',100,{table:5}),unit('Bảng chia 5','divide',100,{table:5}),
 unit('Trăm, chục, đơn vị đến 1000','numbers',1000),unit('So sánh và sắp xếp đến 1000','order',1000),unit('Cộng không nhớ đến 1000','add',1000,{noCarry:true}),unit('Trừ không nhớ đến 1000','sub',1000,{noCarry:true}),
 unit('Cộng có nhớ một lượt đến 1000','add',1000,{carry:true}),unit('Trừ có nhớ một lượt đến 1000','sub',1000,{carry:true}),unit('Hai dấu cộng, trừ','expression',1000),
 unit('Độ dài dm, m và km','units'),unit('Khối lượng kg và dung tích lít','units'),unit('Giờ, phút và lịch','time'),unit('Tiền Việt Nam','money',1000),
 unit('Độ dài đường gấp khúc','perimeter'),unit('Biểu đồ tranh và kiểm đếm','statistics'),unit('Có thể, chắc chắn, không thể','chance'),unit('Ôn tập cuối năm','review',1000)
],
3:[
 unit('Ôn số và phép tính đến 1000','numbers',1000),unit('Cộng, trừ trong phạm vi 1000','add',1000),
 ...[3,4,6,7,8,9].flatMap(table=>[unit(`Bảng nhân ${table}`,'multiply',100,{table}),unit(`Bảng chia ${table}`,'divide',100,{table})]),
 unit('Nhân với số có một chữ số','multiply',1000),unit('Chia cho số có một chữ số','divide',1000),unit('Chia có dư','remainder',1000),unit('Gấp, giảm một số lần','story',1000),
 unit('Thứ tự thực hiện phép tính','expression',1000),unit('Biểu thức có dấu ngoặc','brackets',1000),unit('Tìm thành phần chưa biết','missing',1000),unit('Một phần mấy','fraction-part'),
 unit('Góc vuông và góc không vuông','geometry'),unit('Trung điểm, hình tròn','geometry'),unit('Chu vi hình vuông, chữ nhật','perimeter'),unit('Diện tích và xăng-ti-mét vuông','area'),
 unit('Các số đến 10000','numbers',10000),unit('Các số đến 100000','numbers',100000),unit('So sánh và làm tròn số','round',100000),unit('Chữ số La Mã đến XX','roman'),
 unit('Cộng số có năm chữ số','add',100000),unit('Trừ số có năm chữ số','sub',100000),unit('Nhân số có nhiều chữ số với một chữ số','multiply',100000),unit('Chia số có nhiều chữ số cho một chữ số','divide',100000),
 unit('Bài toán hai bước tính','story',100000),unit('Độ dài, khối lượng và dung tích','units'),unit('Giờ, phút, tháng, năm','time'),unit('Nhiệt độ và tiền Việt Nam','money',100000),
 unit('Bảng số liệu và khả năng xảy ra','statistics'),unit('Ôn tập cuối năm','review',100000)
],
4:[
 unit('Ôn các số và phép tính đến 100000','numbers',100000),unit('Số chẵn và số lẻ','parity'),unit('Số có nhiều chữ số đến lớp triệu','numbers',999999999),unit('So sánh, sắp xếp và làm tròn','round',999999999),
 unit('Cộng các số có nhiều chữ số','add',999999999),unit('Trừ các số có nhiều chữ số','sub',999999999),unit('Tính chất giao hoán, kết hợp','properties'),
 unit('Nhân với số có một chữ số','multiply',1000000),unit('Nhân với số có hai chữ số','multiply',1000000,{twoDigit:true}),unit('Chia cho số có một chữ số','divide',1000000),unit('Chia cho số có hai chữ số','divide',1000000,{twoDigit:true}),
 unit('Nhân, chia với 10, 100, 1000','scale'),unit('Biểu thức chứa chữ','variable'),unit('Biểu thức và tính thuận tiện','expression',100000),unit('Trung bình cộng','average'),unit('Tìm hai số biết tổng và hiệu','sum-difference'),unit('Rút về đơn vị','unit-rate'),
 unit('Hai đường thẳng vuông góc, song song','geometry'),unit('Góc nhọn, vuông, tù, bẹt','angles'),unit('Hình bình hành và hình thoi','geometry'),unit('Đơn vị khối lượng và thời gian','units'),unit('Diện tích mét vuông, đề-xi-mét vuông','units'),
 unit('Khái niệm phân số, tử và mẫu','fraction-part'),unit('Phân số bằng nhau, rút gọn','fraction-reduce'),unit('Quy đồng và so sánh phân số','fraction-compare'),unit('Cộng phân số cùng mẫu','fraction-add'),unit('Cộng phân số khác mẫu','fraction-add',100,{different:true}),unit('Trừ phân số','fraction-sub'),unit('Nhân phân số','fraction-mul'),unit('Chia phân số','fraction-div'),unit('Phân số của một số','fraction-of'),
 unit('Chu vi, diện tích và bài toán thực tế','area'),unit('Biểu đồ cột và số trung bình','statistics'),unit('Thực nghiệm khả năng xảy ra','chance'),unit('Ôn tập cuối năm','review',1000000)
],
5:[
 unit('Ôn tập số tự nhiên và phép tính','numbers',999999999),unit('Ôn phân số và hỗn số','fraction-reduce'),unit('Tính với phân số','fraction-add',100,{different:true}),unit('Nhân, chia phân số','fraction-div'),
 unit('Phân số thập phân','decimal-read'),unit('Đọc, viết và cấu tạo số thập phân','decimal-read'),unit('So sánh số thập phân','decimal-compare'),unit('Làm tròn số thập phân','decimal-round'),
 unit('Cộng số thập phân','decimal-add'),unit('Trừ số thập phân','decimal-sub'),unit('Nhân số thập phân','decimal-mul'),unit('Chia số thập phân','decimal-div'),unit('Nhân, chia nhẩm với 10, 100, 1000','decimal-scale'),
 unit('Đơn vị diện tích và héc-ta','units'),unit('Số đo độ dài, khối lượng dạng thập phân','units'),unit('Tỉ số và tỉ số phần trăm','percent'),unit('Giá trị phần trăm của một số','percent-of'),unit('Tìm hai số theo tổng và tỉ số','ratio-sum'),unit('Tìm hai số theo hiệu và tỉ số','ratio-difference'),unit('Tỉ lệ bản đồ','map'),
 unit('Hình tam giác và đường cao','geometry'),unit('Diện tích tam giác','triangle-area'),unit('Hình thang và diện tích','trapezoid-area'),unit('Đường tròn, chu vi và diện tích','circle'),
 unit('Hình hộp chữ nhật và lập phương','geometry'),unit('Diện tích xung quanh, toàn phần','surface'),unit('Thể tích và đơn vị cm³, dm³, m³','volume'),unit('Hình khai triển của khối','geometry'),
 unit('Cộng, trừ số đo thời gian','time'),unit('Nhân, chia số đo thời gian','time'),unit('Vận tốc, quãng đường, thời gian','speed'),unit('Biểu đồ hình quạt và thống kê','statistics'),unit('Thực nghiệm xác suất','chance'),unit('Bài toán thực tế nhiều bước','story',100000),unit('Ôn tập cuối năm','review',1000000)
]};
export const mathCourses=Object.fromEntries([2,3,4,5].map(grade=>[grade,expandUnits(grade,'math',scopes[grade],4)]));
export function carrying(a,b,op='+'){
 const steps=[];let carry=0,index=0;
 while(a||b){const x=a%10,y=b%10,next=op==='+'?x+y+carry>=10:x-y-carry<0;if(next)steps.push(index);carry=next?1:0;a=Math.floor(a/10);b=Math.floor(b/10);index++;}return steps;
}
export function multiplicationCarries(a,b){const steps=[];let carry=0,index=0;while(a){const value=(a%10)*b+carry;carry=Math.floor(value/10);if(carry)steps.push(index);a=Math.floor(a/10);index++;}return steps;}
function naturalPair(lesson,seed){
 const cap=lesson.cap,grade=lesson.grade,operation=lesson.mode==='sub'?'−':'+';
 const stageCap=Math.min(cap,[20,100,1000,10000,100000,1000000,999999999][Math.min(6,Math.max(0,Math.ceil(Math.log10(cap))-2)+lesson.step)]||cap);
 for(let attempt=0;attempt<3000;attempt++){
  const a=1+(seed*173+attempt*37+lesson.unit*19)%Math.max(2,stageCap-1),b=(seed*79+attempt*13+lesson.step)%Math.max(2,stageCap-a);
  const x=operation==='−'?Math.max(a,b):a,y=operation==='−'?Math.min(a,b):b,result=operation==='−'?x-y:x+y;
  const carries=carrying(x,y,operation==='−'?'-':'+'),limit=grade===2?1:grade===3?2:3;
  if(carries.length>limit||carries.some((p,i)=>i&&p===carries[i-1]+1))continue;
  if(lesson.noCarry&&carries.length||lesson.carry&&!carries.length)continue;
  return {a:x,b:y,result,operation};
 }
 throw new Error('No valid arithmetic pair: '+lesson.id);
}
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];
export function buildPrimaryMath(lesson){
 return Array.from({length:10},(_,index)=>{
  const seed=(lesson.unit-1)*43+lesson.step*11+index+1,g=lesson.grade,mode=lesson.mode,n=1+seed%9,b=1+(seed*3)%8;
  let prompt,answer,hint='Tính từng bước và kiểm tra lại kết quả.',extra={skill:mode,seed};
  if(['add','sub'].includes(mode)){const model=naturalPair(lesson,seed);prompt=`${model.a} ${model.operation} ${model.b} = ?`;answer=model.result;extra.model=model;extra.visual={type:'column',...model};hint=model.operation==='+'?'Cộng từ hàng đơn vị sang trái, ghi nhớ khi cần.':'Trừ từ hàng đơn vị sang trái, đổi một chục khi cần.';}
  else if(mode==='numbers'||mode==='order'){
   const upper=lesson.cap,base=upper>=100000000?[1000000,10000000,100000000,100000000][lesson.step]:0,value=Math.min(upper,base+(seed*719+lesson.step*1003)%Math.max(1,upper-base));
   const positions=upper>=100000000?[1,1000,1000000,100000000]:upper>=100000?[1,100,1000,10000]:[1,10,100,1000],position=positions[lesson.step],names={1:'đơn vị',10:'chục',100:'trăm',1000:'nghìn',10000:'chục nghìn',100000:'trăm nghìn',1000000:'triệu',100000000:'trăm triệu'};
   prompt=mode==='order'?`Số lớn nhất trong ${value}, ${Math.max(0,value-2)}, ${Math.max(0,value-1)} là số nào?`:`Chữ số ở hàng ${names[position]} của ${value} là mấy?`;answer=mode==='order'?value:Math.floor(value/position)%10;hint='Đọc các hàng từ phải sang trái; so sánh số chữ số rồi từng hàng.';
  }
  else if(mode==='multiply'||mode==='divide'||mode==='remainder'){
   const divisor=lesson.table||(lesson.twoDigit?11+seed%38:2+seed%8),maxQ=Math.max(1,Math.floor((lesson.cap-divisor)/divisor));let q=lesson.table?seed%11:Math.max(1,(seed*17)%Math.min(maxQ,lesson.step===0?20:maxQ));
   if(g===3&&!lesson.table&&mode==='multiply'){for(let attempt=0;attempt<1000;attempt++){const candidate=1+(q+attempt*13)%maxQ,steps=multiplicationCarries(candidate,divisor);if(steps.length<=2&&steps.every((s,i)=>!i||s!==steps[i-1]+1)){q=candidate;break;}}}
   const product=divisor*q;
   if(mode==='multiply'){prompt=`${q} × ${divisor} = ?`;answer=product;extra.multiplication={a:q,b:divisor,result:product};}else if(mode==='divide'){prompt=`${product} : ${divisor} = ?`;answer=q;}else{const remainder=1+seed%(divisor-1);prompt=`${product+remainder} : ${divisor} có số dư là bao nhiêu?`;answer=remainder;extra.division={dividend:product+remainder,divisor,quotient:q,remainder};}
   hint=mode==='multiply'?'Dùng bảng nhân hoặc đặt tính từ hàng đơn vị.':'Tìm thương rồi kiểm tra: số bị chia = thương × số chia + số dư.';
  }
  else if(mode==='components'){const list=[['Trong 8 + 5 = 13, số 13 gọi là gì?','Tổng',['Số hạng','Hiệu']],['Trong 15 − 6 = 9, số 15 gọi là gì?','Số bị trừ',['Số trừ','Hiệu']],['Trong 15 − 6 = 9, số 6 gọi là gì?','Số trừ',['Số bị trừ','Tổng']],['Trong 8 + 5 = 13, số 8 gọi là gì?','Số hạng',['Hiệu','Tổng']],['Trong 15 − 6 = 9, số 9 gọi là gì?','Hiệu',['Tổng','Số trừ']]];const row=list[index%5];return exercise(row[0],row[1],'Gọi đúng tên từng thành phần và kết quả của phép tính.',row[2],extra);}
  else if(mode==='round'){const number=(g>=4?1000000:1234)+seed*79,power=g>=4?[1,3,4,5][lesson.step]:1+lesson.step,place=10**power;prompt=`Làm tròn ${number} đến hàng ${({1:'chục',2:'trăm',3:'nghìn',4:'chục nghìn',5:'trăm nghìn'})[power]}.`;answer=Math.round(number/place)*place;hint='Nhìn chữ số ngay bên phải hàng làm tròn: từ 5 trở lên làm tròn lên.';}
  else if(mode==='roman'){const value=1+seed%20;prompt=`Số La Mã ${roman[value-1]} biểu diễn số mấy?`;answer=value;}
  else if(mode==='parity'){prompt=`${seed*13} là số chẵn hay số lẻ?`;answer=(seed*13)%2?'Số lẻ':'Số chẵn';extra.options=['Số chẵn','Số lẻ'];hint='Số tận cùng bằng 0, 2, 4, 6, 8 là số chẵn.';}
  else if(mode==='expression'||mode==='brackets'||mode==='properties'||mode==='variable'||mode==='missing'){
   const x=n+5,y=b,z=2+seed%4;
   if(mode==='variable'){prompt=`Với a = ${x}, b = ${y}, tính a × b + ${z}.`;answer=x*y+z;}
   else if(mode==='missing'){prompt=`? × ${z} = ${x*z}`;answer=x;}
   else if(mode==='brackets'){prompt=`(${x} + ${y}) × ${z} = ?`;answer=(x+y)*z;}
   else if(g===2){prompt=`${x} + ${y} − ${z} = ?`;answer=x+y-z;}
   else{prompt=`${x} + ${y} × ${z} = ?`;answer=x+y*z;}hint='Có ngoặc tính trong ngoặc trước; rồi nhân, chia trước cộng, trừ. Hai phép cùng mức tính từ trái sang phải.';
  }
  else if(mode==='average'){const x=n*4,y=x+2*b;prompt=`Trung bình cộng của ${x} và ${y} là bao nhiêu?`;answer=(x+y)/2;hint='Cộng các số rồi chia cho số lượng các số.';}
  else if(mode==='sum-difference'){const small=10+n,big=small+2*b;prompt=`Hai số có tổng ${small+big} và hiệu ${big-small}. Số bé là bao nhiêu?`;answer=small;hint='Số bé = (tổng − hiệu) : 2.';}
  else if(mode==='unit-rate'){prompt=`${b} quyển vở giá ${b*n*1000} đồng. ${b+2} quyển cùng loại giá bao nhiêu đồng?`;answer=(b+2)*n*1000;hint='Tìm giá một quyển rồi nhân với số quyển cần mua.';}
  else if(mode.startsWith('fraction')){
   const d=2+seed%7,a=1+seed%(d-1),c=1+(seed*3)%(d-1),e=lesson.different?(g===5&&lesson.step>=2?d+1:d*2):(['fraction-mul','fraction-div','fraction-compare'].includes(mode)&&lesson.step>=2?d+1:d);extra.requireReduced=!['fraction-part','fraction-compare','fraction-of'].includes(mode);extra.rational={a,d,c,e};
   if(mode==='fraction-part'){prompt=`Một hình chia ${d} phần bằng nhau, tô màu ${a} phần. Phân số phần tô màu là gì?`;answer=fraction(a,d);extra.visual={type:'fraction',parts:d,shaded:a};}
   else if(mode==='fraction-reduce'){prompt=`Rút gọn ${a*2}/${d*2}.`;answer=fraction(a,d);}
   else if(mode==='fraction-compare'){prompt=`Điền dấu: ${a}/${d} ... ${c}/${e}`;answer=a*e<c*d?'<':a*e>c*d?'>':'=';extra.options=['<','>','='];}
   else if(mode==='fraction-of'){prompt=`${a}/${d} của ${d*n} là bao nhiêu?`;answer=a*n;}
   else{const op=mode==='fraction-add'?'+':mode==='fraction-sub'?'−':mode==='fraction-mul'?'×':':';const left=mode==='fraction-sub'?a+c:a;prompt=`${left}/${d} ${op} ${c}/${e} = ? (rút gọn)`;answer=op==='+'?fraction(a*e+c*d,d*e):op==='−'?fraction((a+c)*e-c*d,d*e):op==='×'?fraction(a*c,d*e):fraction(a*e,d*c);}hint='Xác định tử, mẫu; tính đúng quy tắc rồi rút gọn kết quả.';
  }
  else if(mode.startsWith('decimal')){
   const x=lesson.step>=2?100+n+b/100:10+n+b/10,y=lesson.step>=2?b/100:b/10;
   if(mode==='decimal-read'){prompt=`Phân số ${n*10+b}/100 viết dưới dạng số thập phân là gì?`;answer=decimal((n*10+b)/100);}
   else if(mode==='decimal-compare'){prompt=`Điền dấu: ${decimal(x)} ... ${decimal(x+0.1)}`;answer='<';extra.options=['<','>','='];}
   else if(mode==='decimal-round'){prompt=`Làm tròn ${n},${b}7 đến một chữ số thập phân.`;answer=decimal(n+(b+1)/10);}
   else if(mode==='decimal-scale'){const factor=[10,100,1000,.1,.01,.001][index%6],multiply=index%2===0;prompt=`${decimal(x)} ${multiply?'×':':'} ${decimal(factor)} = ?`;answer=decimal(multiply?x*factor:x/factor);}
   else{const op=mode==='decimal-add'?'+':mode==='decimal-sub'?'−':mode==='decimal-mul'?'×':':';prompt=`${decimal(op===':'?x*y:x)} ${op} ${decimal(y)} = ?`;answer=decimal(op==='+'?x+y:op==='−'?x-y:op==='×'?x*y:x);}hint='Viết thẳng hàng các hàng khi cộng, trừ. Nhân, chia theo quy tắc số thập phân.';
  }
  else if(mode==='percent'||mode==='percent-of'){const percentage=10*(1+seed%9),total=100*(1+seed%5);prompt=mode==='percent'?`${percentage*n} trong ${100*n} chiếm bao nhiêu phần trăm? Chỉ nhập số.`:`${percentage}% của ${total} là bao nhiêu?`;answer=mode==='percent'?percentage:total*percentage/100;hint='Tỉ số phần trăm = phần : toàn bộ × 100%; giá trị phần trăm = số × tỉ số : 100.';}
  else if(mode==='ratio-sum'||mode==='ratio-difference'){const parts=2+seed%3,unit=5+n;prompt=mode==='ratio-sum'?`Hai số có tổng ${unit*(parts+1)}, tỉ số bé : lớn là 1 : ${parts}. Số bé là bao nhiêu?`:`Hai số có hiệu ${unit*(parts-1)}, tỉ số bé : lớn là 1 : ${parts}. Số bé là bao nhiêu?`;answer=unit;hint='Vẽ sơ đồ đoạn thẳng, tìm giá trị một phần.';}
  else if(mode==='map'){prompt=`Bản đồ tỉ lệ 1 : 10000. Khoảng cách ${n} cm trên bản đồ ứng với mấy mét thực tế?`;answer=n*100;hint='Nhân số đo trên bản đồ với mẫu tỉ lệ rồi đổi cm sang m.';}
  else if(mode==='scale'){const scale=10**(1+seed%3);prompt=index%2?`${n*123*scale} : ${scale} = ?`:`${n*123} × ${scale} = ?`;answer=index%2?n*123:n*123*scale;hint='Nhân số tự nhiên với 10, 100, 1000 là thêm số chữ số 0 thích hợp.';}
  else if(['perimeter','area','triangle-area','trapezoid-area','circle','surface','volume'].includes(mode)){
   const w=n+2,h=b+2;
   if(mode==='perimeter'){prompt=g===2?`Đường gấp khúc có ba đoạn ${w} cm, ${h} cm, ${n} cm. Dài tất cả mấy cm?`:`Hình chữ nhật dài ${w+h} cm, rộng ${h} cm. Chu vi là mấy cm?`;answer=g===2?w+h+n:(w+2*h)*2;}
   else if(mode==='area'){prompt=`Hình chữ nhật dài ${w+h} cm, rộng ${h} cm. Diện tích là mấy cm²?`;answer=(w+h)*h;}
   else if(mode==='triangle-area'){prompt=`Tam giác có đáy ${w*2} cm, chiều cao ${h} cm. Diện tích là mấy cm²?`;answer=w*h;}
   else if(mode==='trapezoid-area'){prompt=`Hình thang có hai đáy ${w*2} cm và ${h*2} cm, cao ${n} cm. Diện tích là mấy cm²?`;answer=(w+h)*n;}
   else if(mode==='circle'){prompt=`Hình tròn bán kính ${n} cm. ${index%2?'Diện tích là mấy cm²':'Chu vi là mấy cm'}? Dùng π = 3,14.`;answer=decimal(index%2?n*n*3.14:2*n*3.14);}
   else if(mode==='surface'){const cube=index%2===0,lateral=index%4<2;prompt=cube?`Khối lập phương cạnh ${n} cm. Diện tích ${lateral?'xung quanh':'toàn phần'} là mấy cm²?`:`Hộp chữ nhật dài ${w} cm, rộng ${h} cm, cao ${n} cm. Diện tích ${lateral?'xung quanh':'toàn phần'} là mấy cm²?`;answer=cube?(lateral?4:6)*n*n:2*(w+h)*n+(lateral?0:2*w*h);}
   else{prompt=`Hình hộp chữ nhật dài ${w} cm, rộng ${h} cm, cao ${n} cm. Thể tích là mấy cm³?`;answer=w*h*n;}hint='Ghi đúng công thức; dùng các số đo cùng đơn vị trước khi tính.';
  }
  else if(mode==='units'){if(g===2&&lesson.title.includes('Khối lượng')){const x=2+seed%18,y=x+1+seed%5;prompt=index%2?`Bình A có ${x} lít nước, thêm ${n} lít. Có tất cả mấy lít?`:`Túi A nặng ${x} kg, túi B nặng ${y} kg. Túi nào nặng hơn?`;answer=index%2?x+n:'Túi B';hint='So sánh số đo cùng đơn vị hoặc cộng lượng nước đã cho.';if(index%2===0)extra.options=['Túi A','Túi B'];return exercise(prompt,answer,hint,extra.options,extra);}const conversions=g===2?[['dm','cm',10],['m','cm',100],['km','m',1000],['kg','kg',1],['l','l',1]]:g===3?[['m','mm',1000],['kg','g',1000],['l','ml',1000],['m','cm',100]]:g===4?[['tấn','kg',1000],['yến','kg',10],['m²','dm²',100],['phút','giây',60]]:[['ha','m²',10000],['m³','dm³',1000],['dm³','cm³',1000],['kg','g',1000]];const [from,to,factor]=conversions[index%conversions.length];prompt=`${n} ${from} = ? ${to}`;answer=n*factor;hint=`1 ${from} = ${factor} ${to}.`;}
  else if(mode==='time'){const minutes=g===2?(seed%2?15:30):(seed*7)%60,hour=1+seed%12;prompt=g===5?`Một hoạt động kéo dài ${n} giờ ${b*5} phút. Bằng bao nhiêu phút?`:`${hour} giờ ${minutes} phút ứng với bao nhiêu phút kể từ 0 giờ?`;answer=g===5?n*60+b*5:hour*60+minutes;hint='Một giờ bằng 60 phút.';extra.visual={type:'clock',hour,minute:minutes};if(g===2){prompt=index%2?'Theo đồng hồ, số phút trong giờ hiện tại là bao nhiêu?':'Theo đồng hồ, số giờ hiện tại là bao nhiêu?';answer=index%2?minutes:hour;hint='Kim ngắn chỉ giờ; kim dài chỉ 3 là 15 phút, chỉ 6 là 30 phút.';}if(g===5){const first=n*60+b*5,second=30;prompt=index%4===0?`${n} giờ ${b*5} phút + 30 phút bằng mấy phút?`:index%4===1?`${n} giờ ${b*5} phút − 30 phút bằng mấy phút?`:index%4===2?`${n} giờ ${b*5} phút nhân 2 bằng mấy phút?`:`${first*3} phút chia 3 bằng mấy phút?`;answer=index%4===0?first+second:index%4===1?first-second:index%4===2?first*2:first;delete extra.visual;}}
  else if(mode==='speed'){prompt=index%3===0?`Xe đi ${n*10*b} km trong ${b} giờ. Vận tốc là mấy km/giờ?`:index%3===1?`Xe đi ${n*10*b} km với vận tốc ${n*10} km/giờ. Đi mất mấy giờ?`:`Xe đi với vận tốc ${n*10} km/giờ trong ${b} giờ. Quãng đường là mấy km?`;answer=index%3===0?n*10:index%3===1?b:n*10*b;hint='Quãng đường = vận tốc × thời gian.';}
  else if(mode==='money'){prompt=g===3&&lesson.step===3?`Nhiệt kế chỉ ${20+n}°C. Đọc số đo nhiệt độ (chỉ nhập số).`:`Mua vở hết ${n*1000} đồng, đưa ${n*1000+b*1000} đồng. Được trả lại bao nhiêu đồng?`;answer=g===3&&lesson.step===3?20+n:b*1000;if(g===2){const cost=100*(1+seed%5);prompt=`Mua hàng hết ${cost} đồng, trả 1000 đồng. Được trả lại mấy đồng?`;answer=1000-cost;}hint='Tiền trả lại = tiền đưa − tiền mua hàng.';}
  else if(mode==='statistics'){const values=[n+2,b+3,n+b];prompt=`Bảng ghi số sách: An ${values[0]}, Bình ${values[1]}, Chi ${values[2]}. Tổng cộng bao nhiêu quyển?`;answer=values.reduce((a,b)=>a+b,0);hint='Đọc đủ ba ô trong bảng rồi cộng các số liệu.';extra.visual={type:g===2?'pictogram':g===4?'bar-chart':g===5?'pie-chart':'data-table',values,labels:['An','Bình','Chi']};extra.passage=`Bạn | Số sách\nAn | ${values[0]}\nBình | ${values[1]}\nChi | ${values[2]}`;}
  else if(mode==='chance'){const certain=seed%3;prompt=certain===0?'Trong hộp chỉ có bi đỏ. Lấy một viên, việc lấy được bi đỏ là:':certain===1?'Trong hộp chỉ có bi đỏ. Lấy một viên, việc lấy được bi xanh là:':'Trong hộp có bi đỏ và bi xanh. Lấy một viên, việc lấy được bi đỏ là:';answer=['Chắc chắn','Không thể','Có thể'][certain];extra.options=['Chắc chắn','Có thể','Không thể'];hint='Xét tất cả các loại bi trong hộp.';}
  else if(mode==='geometry'||mode==='angles'){
   const rows=mode==='angles'?[['Góc nhỏ hơn góc vuông gọi là gì?','Góc nhọn'],['Góc lớn hơn góc vuông và nhỏ hơn góc bẹt gọi là gì?','Góc tù'],['Góc vuông có số đo bao nhiêu độ?','90'],['Góc bẹt có số đo bao nhiêu độ?','180']]:g===2?[['Hình có bốn cạnh gọi chung là gì?','Hình tứ giác'],['Đường nối hai điểm A, B bằng nét thẳng và có hai đầu mút gọi là gì?','Đoạn thẳng'],['Lon nước thường có dạng khối gì?','Khối trụ'],['Quả bóng thường có dạng khối gì?','Khối cầu']]:g===3?[['Góc giống góc của ê ke là góc gì?','Góc vuông'],['Điểm ở giữa và cách đều hai đầu đoạn thẳng gọi là gì?','Trung điểm'],['Đoạn nối tâm với một điểm trên đường tròn gọi là gì?','Bán kính'],['Đường kính gấp mấy lần bán kính?','2']]:g===4?[['Hai đường thẳng tạo thành góc vuông gọi là hai đường thẳng gì?','Vuông góc'],['Hai đường thẳng cùng mặt phẳng không cắt nhau gọi là gì?','Song song'],['Tên gọi chung của tứ giác có hai cặp cạnh đối song song là gì?','Hình bình hành'],['Tứ giác có bốn cạnh bằng nhau gọi là hình gì?','Hình thoi']]:[['Tam giác có ba cạnh bằng nhau gọi là gì?','Tam giác đều'],['Tứ giác có một cặp cạnh đối song song gọi là gì?','Hình thang'],['Hình lập phương có mấy mặt?','6'],['Hình hộp chữ nhật có mấy đỉnh?','8']];const row=rows[index%rows.length];prompt=row[0];answer=row[1];hint='Nhớ đặc điểm của hình hoặc góc đã học.';extra.options=rows.map(r=>r[1]);
  }
  else {const price=g===2?2:g===3?5:12,quantity=n+2;prompt=g===2?`Lan có ${n+10} nhãn vở, cho bạn ${b} nhãn. Còn bao nhiêu nhãn?`:`Mỗi hộp có ${price} bút. Mua ${quantity} hộp rồi tặng ${price} bút. Còn bao nhiêu bút?`;answer=g===2?n+10-b:price*(quantity-1);hint='Ghi từng bước tính theo thứ tự sự việc trong đề.';}
  if(mode==='review'){const modes=g===2?['add','sub','multiply','divide','units','time','statistics','chance']:g===3?['add','sub','multiply','divide','fraction-part','perimeter','area','units','time','statistics']:g===4?['add','sub','multiply','divide','fraction-add','fraction-mul','average','units','statistics','geometry']:['decimal-add','decimal-div','fraction-add','percent','ratio-sum','triangle-area','volume','speed','units','statistics'];return buildPrimaryMath({...lesson,mode:modes[index%modes.length],cap:g===2?1000:g===3?100000:g===4?1000000:1000000,table:g===2?(index%2?2:5):undefined})[index];}
  const task=exercise(prompt,answer,hint,extra.options,extra);if(task.prompt.length>42)task.boardPrompt=lesson.title;return task;
 });
}
