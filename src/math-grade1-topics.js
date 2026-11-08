// Original ten-question practice sets. Book references identify the skill,
// not copied textbook questions. The first 40 published lessons stay stable.
const specs=[];
function group(count,chapter,title,modes,cap,book,example,activity=''){
 for(let step=0;step<count;step++)specs.push({level:41+specs.length,id:`g1-topic-${41+specs.length}`,chapter,title,focus:`Luyện tập ${step+1}/${count}`,mode:modes[step%modes.length],cap:typeof cap==='function'?cap(step):cap,step,book,example,activity});
}
group(10,'Ôn nền tảng','Số và so sánh đến 20',['count','read','compare-groups','split','order','count','read','place','sequence','compare'],s=>s<5?10:20,[1,2,3,4,5,6,17],'Đếm, ghép nhóm rồi so sánh.');
group(10,'Hình học','Hình và vị trí',['left-right','above-below','front-back','middle','shape','shape','shape-count','solid','compose','geometry-review'],10,[7,8,9,14,15,16,19],'Quan sát hình rồi chọn đáp án.','Em hãy tìm đồ vật có dạng hình hoặc khối vừa học ở quanh mình.');
group(20,'Số đến 100','Đọc, viết và so sánh số',['count','read','place','compare','count','read','place','order','count','read','place','sequence','count','read','place','table','compare','order','sequence','table'],s=>s<4?30:s<8?50:s<12?70:100,[21,22,23,24],'Một chục bằng mười đơn vị.');
group(10,'Đo độ dài','Độ dài và xăng-ti-mét',['length-compare','units','ruler','ruler','length-read','length-add','length-compare','estimate','ruler','length-review'],100,[25,26,27,28],'Mỗi khoảng trên thước là 1 cm.','Em thử đo bút chì bằng thước, bắt đầu từ vạch 0. Sau đó đo bàn bằng gang tay và so sánh với bạn.');
group(10,'Tính nhẩm tròn chục','Cộng, trừ số tròn chục',['tens-add','tens-sub'],s=>Math.min(100,30+s*10),[29,30,31,32,33],'Tính số chục trước, viết thêm 0.');
const arithmeticCaps=[30,40,50,60,70,80,90,100,100,100];
group(10,'Cộng đến 100','Cộng với số có một chữ số',['add-unit'],s=>arithmeticCaps[s],[29],'Cộng đơn vị, giữ nguyên số chục.');
group(10,'Cộng đến 100','Cộng hai số có hai chữ số',['add-two'],s=>arithmeticCaps[s],[30],'Cộng đơn vị rồi cộng các chục.');
group(10,'Trừ đến 100','Trừ số có một chữ số',['sub-unit'],s=>arithmeticCaps[s],[31],'Trừ đơn vị, giữ nguyên số chục.');
group(10,'Trừ đến 100','Trừ hai số có hai chữ số',['sub-two'],s=>arithmeticCaps[s],[32],'Trừ đơn vị rồi trừ các chục.');
group(10,'Vận dụng','Hai phép tính và bài toán',['expression','expression','expression','equation','equation','equation','story','story','story','expression'],s=>s%3===0?10:s%3===1?20:100,[13,18,20,33],'Đọc đề, chọn phép tính thích hợp.');
group(10,'Giờ và lịch','Xem đồng hồ và ngày trong tuần',['clock','clock','clock-match','weekday','week-next','week-before','calendar','calendar-next','time-story','time-review'],100,[34,35,36,37],'Kim dài chỉ 12: đọc giờ đúng.','Em hãy xem lịch hôm nay và chỉ giờ bắt đầu một việc quen thuộc của em.');
group(20,'Ôn tập cuối năm','Cùng ôn hết Toán lớp 1',['year-review'],s=>s<4?10:s<8?20:100,[38,39,40,41],'Đọc kỹ, quan sát rồi làm từng bước.','Em thử đếm đồ vật, xếp hình bằng giấy và đo một đồ vật quanh em.');
export const extensionLessons=specs.map(Object.freeze);
export const weekdays=['Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy','Chủ nhật'];
const names=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
export function numberWords(n){
 if(n<10)return names[n];if(n===100)return 'một trăm';
 const tens=Math.floor(n/10),unit=n%10;
 return (tens===1?'mười':`${names[tens]} mươi`)+(unit?' '+(unit===5?'lăm':unit===1&&tens>1?'mốt':names[unit]):'');
}
function choices(answer,others,seed){const options=[...new Set([String(answer),...others.map(String)])].slice(0,3);const shift=seed%options.length;return [...options.slice(shift),...options.slice(0,shift)];}
function question(skill,prompt,answer,seed,extra={}){
 return {skill,kind:'practice',prompt,answer:String(answer),hint:'Quan sát hình và làm từng bước nhé.',boardPrompt:prompt.length<=36?prompt:'Quan sát và trả lời',solved:false,...extra,...(extra.options?{options:choices(answer,extra.options,seed)}:{})};
}
function numeric(skill,prompt,answer,seed,extra={}){
 return question(skill,prompt,answer,seed,{...extra,options:extra.options||[answer-1,answer+1,answer-2,answer+2].filter(n=>n>=0&&n<=100)});
}
function fact(mode,cap,seed,step=9){
 const addition=mode.startsWith('add')||mode==='tens-add',tens=mode.startsWith('tens'),unit=mode.endsWith('unit');
 const pool=[];
 for(let a=tens?10:10;a<=cap;a++)for(let b=tens?10:unit?0:10;b<=cap;b++){
  if(tens&&(a%10||b%10)||unit&&(b>9||step===0&&b>2))continue;
  const result=addition?a+b:a-b;
  if(result<0||result>cap)continue;
  if(addition?a%10+b%10>=10:a%10<b%10)continue;
  if(!tens&&!unit&&step<2&&b%10!==0)continue;
  pool.push({a,b,result});
 }
 const pair=pool[(seed*17+Math.floor(seed/10)*7)%pool.length];
 const {a,b,result}=pair,operation=addition?'+':'−',equation=`${a} ${operation} ${b} = ?`;
 const story=seed%5===4;
 return question(tens?'round-tens':unit?(addition?'add-unit':'sub-unit'):(addition?'add-two':'sub-two'),story?(addition?`Lớp có ${a} quyển vở, được tặng thêm ${b} quyển. Có tất cả bao nhiêu quyển vở?`:`Có ${a} cây bút, phát cho các bạn ${b} cây. Còn bao nhiêu cây bút?`):equation,result,seed,
  {a,b,operation,kind:story?'story':'calculation',boardPrompt:equation,hint:addition?'Cộng ở hàng đơn vị rồi hàng chục; bài này không cần nhớ.':'Trừ ở hàng đơn vị rồi hàng chục; bài này không cần mượn.',visual:{type:'place-equation',a,b,operation}});
}
function make(mode,cap,seed,step,min=0){
 const span=cap-min+1,n=min+seed%span,m=min+(seed*7+3)%span;
 if(['add-unit','add-two','sub-unit','sub-two','tens-add','tens-sub'].includes(mode))return fact(mode,cap,seed,step);
 if(mode==='count')return numeric('count',`Có bao nhiêu ${cap>20?'đơn vị trong hình (mỗi thanh là 10)':'chấm tròn trong hình'}?`,n,seed,{visual:{type:cap>20?'base-ten':'dots',n},hint:'Một thanh gồm 10 đơn vị. Đếm từng nhóm rồi đếm những đơn vị lẻ.'});
 if(mode==='read')return numeric('read-write',`Số “${numberWords(n)}” viết là số nào?`,n,seed,{boardPrompt:'Đọc số rồi chọn cách viết',hint:'Đọc số chục trước rồi đến đơn vị.'});
 if(mode==='place'){
  const value=min>=10?n:10+seed%Math.max(1,Math.min(89,cap-9)),tens=Math.floor(value/10),units=value%10,ask=seed%2===0;
  return numeric('place-value',ask?`${value} gồm mấy chục?`:`${value} gồm mấy đơn vị lẻ?`,ask?tens:units,seed,{visual:{type:'base-ten',n:value},hint:'Mỗi thanh là một chục; các chấm rời là đơn vị lẻ.'});
 }
 if(mode==='compare-groups')return question('quantity-comparison','Số chấm của nhóm A so với nhóm B như thế nào?',n>m?'Nhiều hơn':n<m?'Ít hơn':'Bằng nhau',seed,{options:['Nhiều hơn','Ít hơn','Bằng nhau'],visual:{type:'groups',a:n,b:m},hint:'Ghép mỗi chấm của nhóm A với một chấm của nhóm B. Xem nhóm nào còn thừa.',boardPrompt:'So sánh hai nhóm chấm'});
 if(mode==='compare')return question('comparison',`Điền dấu: ${n} ... ${m}`,n>m?'>':n<m?'<':'=',seed,{options:['>','<','='],hint:'So sánh số chục trước. Nếu bằng nhau, so sánh đơn vị.'});
 if(mode==='split'){
  const parts=Array.from({length:n+1},(_,a)=>a).filter(a=>n<=10||a%10<=n%10),a=parts[seed%parts.length],b=n-a;
  return numeric('composition',`${n} gồm ${a} và mấy?`,b,seed,{visual:{type:'split',a,b},hint:'Đếm nhóm còn lại rồi kiểm tra tổng của hai nhóm.'});
 }
 if(mode==='table')return numeric('hundred-chart','Điền số còn thiếu trong bảng các số.',1+seed%cap,seed,{visual:{type:'hundred-chart',max:cap,hidden:1+seed%cap},hint:'Sang phải thêm 1, xuống một hàng thêm 10.',boardPrompt:'Tìm số trong bảng'});
 if(mode==='sequence'){
  const before=min+seed%Math.max(1,cap-min-1),answer=before+1;
  return numeric(mode==='table'?'hundred-chart':'sequence',`Điền số: ${before}, ?, ${before+2}`,answer,seed,{visual:{type:'number-line',start:before,end:before+2,hidden:answer},hint:'Các số liền nhau hơn kém nhau 1.'});
 }
 if(mode==='order'){
  const start=min+seed%Math.max(1,cap-min-3),values=[start,start+2,start+4,start+1],answer=values.slice().sort((a,b)=>a-b).join(', ');
  return question('ordering',`Xếp từ bé đến lớn: ${values.join(', ')}`,answer,seed,{options:[values.slice().reverse().join(', '),values.join(', ')],boardPrompt:'Xếp bốn số từ bé đến lớn',hint:'Tìm số nhỏ nhất trước, rồi tiếp tục với các số còn lại.'});
 }
 const shapeNames=['Hình tròn','Hình vuông','Hình tam giác','Hình chữ nhật'];
 if(mode==='shape')return question('plane-shapes','Hình trong tranh là hình gì?',shapeNames[seed%4],seed,{options:shapeNames.filter((_,i)=>i!==seed%4),visual:{type:'shape',shape:seed%4},hint:'Quan sát đường bao và các cạnh của hình.'});
 if(mode==='shape-count'){
  const shapes=Array.from({length:4+seed%4},(_,i)=>(seed+i*3+Math.floor(i/2))%4),target=(seed*3+1)%4;
  return numeric('shape-counting',`Có mấy ${shapeNames[target].toLocaleLowerCase('vi')} trong tranh?`,shapes.filter(s=>s===target).length,seed,{visual:{type:'shapes',shapes},hint:'Chỉ đếm các hình đúng loại được hỏi.'});
 }
 if(mode==='solid'){
  const cube=seed%2===0;
  return question('solids','Khối trong hình là khối gì?',cube?'Khối lập phương':'Khối hộp chữ nhật',seed,{options:['Khối lập phương','Khối hộp chữ nhật'],visual:{type:'solid',cube},hint:'Khối lập phương có các mặt là những hình vuông bằng nhau.'});
 }
 if(['left-right','above-below','front-back','middle'].includes(mode)){
  const side=seed%2===0,answer=mode==='left-right'?(side?'Bên trái':'Bên phải'):mode==='above-below'?(side?'Bên trên':'Bên dưới'):mode==='front-back'?(side?'Phía trước':'Phía sau'):'Ở giữa';
  return question('spatial-position',mode==='middle'?'Chấm đỏ ở đâu so với hai hình xanh?':'Chấm đỏ ở vị trí nào so với hình xanh?',answer,seed,{options:mode==='left-right'?['Bên trái','Bên phải']:mode==='above-below'?['Bên trên','Bên dưới']:mode==='front-back'?['Phía trước','Phía sau']:['Bên trái','Bên phải'],visual:{type:'position',mode,side},hint:mode==='front-back'?'Mũi tên chỉ phía trước của hàng.':'Quan sát vị trí của chấm đỏ và hình xanh.'});
 }
 if(mode==='compose'){
  const roof=seed%2===0;
  return question('shape-composition',roof?'Mái của ngôi nhà được ghép bằng hình gì?':'Thân của ngôi nhà được ghép bằng hình gì?',roof?'Hình tam giác':'Hình vuông',seed,{options:shapeNames.filter(s=>s!==(roof?'Hình tam giác':'Hình vuông')),visual:{type:'house'},hint:'Tách ngôi nhà thành phần mái và phần thân.'});
 }
 if(mode==='geometry-review')return make(['shape','solid','left-right','compose'][seed%4],cap,seed,step);
 if(mode==='length-compare'){
  const a=2+seed%8,b=a+(seed%2?1:-1),answer=a>b?'Thanh đỏ':'Thanh xanh';
  return question('length-comparison','Thanh nào dài hơn?',answer,seed,{options:['Thanh đỏ','Thanh xanh'],visual:{type:'lengths',a,b},hint:'Hai thanh đặt cùng vạch bắt đầu. So sánh đầu còn lại.'});
 }
 if(mode==='units'){
  const count=2+seed%8;
  return numeric('informal-measure',`Đoạn dây dài bằng mấy que tính bằng nhau?`,count,seed,{visual:{type:'units',count},hint:'Đếm các que tính được đặt nối tiếp, không chồng lên nhau.'});
 }
 if(mode==='ruler'){
  const start=step<3?0:seed%3,length=1+seed%8,end=start+length;
  return numeric('ruler',`Đoạn màu đỏ dài bao nhiêu cm? Chỉ nhập số.`,length,seed,{visual:{type:'ruler',start,end,max:12},hint:`Đọc vạch ở hai đầu. Đếm các khoảng 1 cm từ ${start} đến ${end}.`});
 }
 if(mode==='length-read'){
  const value=1+seed%100;
  return numeric('centimetres',`Số đo “${numberWords(value)} xăng-ti-mét” viết là mấy cm?`,value,seed,{hint:'cm là cách viết tắt của xăng-ti-mét.',boardPrompt:'Đọc và viết số đo cm'});
 }
 if(mode==='length-add'){
  const a=10+10*(seed%3)+seed%3,b=1+seed%5,result=a+b;
  return numeric('measurement-problem',`Dây đỏ dài ${a} cm, dây xanh dài ${b} cm. Nối hai dây, tổng độ dài là mấy cm?`,result,seed,{hint:`Dùng phép cộng ${a} + ${b}.`,boardPrompt:'Nối hai đoạn dây'});
 }
 if(mode==='estimate'){
  const hand=2+seed%8;
  return numeric('estimation',`Một gang tay dài khoảng 10 cm. Bàn dài khoảng ${hand} gang như vậy. Bàn dài khoảng bao nhiêu cm?`,hand*10,seed,{options:[(hand-1)*10,(hand+1)*10],hint:'Đếm thêm từng chục theo số gang tay.',boardPrompt:'Ước lượng bằng gang tay',visual:{type:'units',count:hand}});
 }
 if(mode==='length-review')return make(['ruler','units','estimate','length-compare'][seed%4],cap,seed,step);
 if(mode==='expression'){
  const a=cap===10?1+seed%4:cap===20?10+seed%3:10+10*(seed%7),b=1+seed%3,c=seed%(b+1),add=seed%2===0;
  // Both intermediate steps are within range and require no carrying/borrowing.
  const intermediate=a+b,result=add?intermediate+c:intermediate-c;
  return numeric('two-operations',`${a} + ${b} ${add?'+':'−'} ${c} = ?`,result,seed,{terms:[a,b,c],operators:['+',add?'+':'−'],hint:`Tính từ trái sang phải: trước hết ${a} + ${b}, rồi ${add?'cộng':'trừ'} ${c}.`});
 }
 if(mode==='equation'||mode==='story'){
  const a=cap===10?2+seed%6:cap===20?14+seed%3:24+10*(seed%6),b=1+seed%3,add=seed%2===0,result=add?a+b:a-b;
  const story=add?`Lan có ${a} bông hoa, hái thêm ${b} bông. Lan có tất cả bao nhiêu bông hoa?`:`Nam có ${a} viên bi, cho bạn ${b} viên. Nam còn bao nhiêu viên bi?`;
  if(mode==='story')return numeric('word-problem',story,result,seed,{model:{a,b,operation:add?'+':'−',result},hint:`${add?'Thêm vào dùng cộng':'Bớt đi dùng trừ'}: ${a} ${add?'+':'−'} ${b}.`,boardPrompt:'Đọc đề và tìm kết quả'});
  const correct=`${a} ${add?'+':'−'} ${b} = ${result}`;
  return question('model-equation',`${story} Chọn phép tính phù hợp.`,correct,seed,{model:{a,b,operation:add?'+':'−',result},options:[`${a} ${add?'−':'+'} ${b} = ${add?a-b:a+b}`,`${a} + 0 = ${a}`],hint:'Xác định đề nói thêm vào hay bớt đi.',boardPrompt:'Chọn phép tính theo đề bài'});
 }
 const hour=1+seed%12;
 if(mode==='clock'||mode==='clock-match')return numeric('whole-hours',mode==='clock'?'Đồng hồ đang chỉ mấy giờ? Chỉ nhập số.':`Đồng hồ này ứng với giờ nào?`,hour,seed,{options:[hour===12?1:hour+1,hour===1?12:hour-1],visual:{type:'clock',hour},hint:'Kim dài chỉ số 12. Xem kim ngắn chỉ số nào.',boardPrompt:'Đọc giờ trên đồng hồ'});
 if(mode==='weekday')return question('weekdays',seed%2?'Một tuần có bao nhiêu ngày?':'Ngày đầu tiên của tuần là ngày nào?',seed%2?'7':'Thứ hai',seed,{options:seed%2?['5','6']:['Thứ ba','Chủ nhật'],hint:'Các ngày từ thứ hai đến chủ nhật tạo thành một tuần.'});
 if(mode==='week-next'||mode==='week-before'){
  const day=seed%7,delta=mode==='week-next'?1:-1,answer=weekdays[(day+delta+7)%7];
  return question('weekday-order',`Hôm nay là ${weekdays[day].toLowerCase()}. ${delta===1?'Ngày mai':'Hôm qua'} là ngày nào?`,answer,seed,{options:[weekdays[day],weekdays[(day+3)%7]],hint:'Đọc các ngày trong tuần theo thứ tự.',boardPrompt:'Hôm qua, hôm nay, ngày mai'});
 }
 if(mode==='calendar'||mode==='calendar-next'){
  const date=1+seed%27,day=(new Date(Date.UTC(2026,10,date)).getUTCDay()+6)%7;
  return mode==='calendar'?question('calendar',`Tờ lịch cho biết ngày ${date} tháng 11 là thứ mấy?`,weekdays[day],seed,{visual:{type:'calendar',date,day:weekdays[day]},options:[weekdays[(day+1)%7],weekdays[(day+3)%7]],hint:'Đọc dòng ghi thứ trên tờ lịch.',boardPrompt:'Xem thứ trên tờ lịch'}):numeric('calendar',`Theo tờ lịch, ngày mai là ngày mấy trong tháng 11?`,date+1,seed,{visual:{type:'calendar',date,day:weekdays[day]},hint:'Ngày mai liền sau ngày hôm nay.',boardPrompt:'Xem ngày trên lịch'});
 }
 if(mode==='time-story')return numeric('time-application',`An bắt đầu đọc sách vào giờ trên đồng hồ. An bắt đầu đọc sách lúc mấy giờ?`,hour,seed,{options:[hour===12?1:hour+1,hour===1?12:hour-1],visual:{type:'clock',hour},hint:'Nhìn kim ngắn, kim dài chỉ 12.',boardPrompt:'Đồng hồ và việc hằng ngày'});
 if(mode==='time-review')return make(['clock','week-next','calendar','calendar-next'][seed%4],cap,seed,step);
 throw new Error(`Unknown Grade 1 skill: ${mode}`);
}
export function buildExtensionLesson(lesson){
 return Array.from({length:10},(_,i)=>{
  const seed=lesson.step*11+i;
  if(lesson.chapter==='Số đến 100'&&lesson.step<16){const min=lesson.cap===30?11:lesson.cap===50?31:lesson.cap===70?51:71;return make(lesson.mode,lesson.cap,(lesson.step%4)*10+i,lesson.step,min);}
  if(lesson.mode!=='year-review')return make(lesson.mode,lesson.cap,seed,lesson.step);
  const modes=lesson.step<4?['count','read','compare','split','shape','left-right','story','order','sequence','equation']:lesson.step<8?['place','read','compare','shape-count','solid','ruler','story','clock','week-next','expression']:lesson.step<12?['place','read','compare','order','table','tens-add','add-unit','add-two','sub-unit','sub-two']:lesson.step<16?['shape','compose','solid','above-below','ruler','estimate','clock','calendar','units','week-before']:['read','order','add-two','sub-two','expression','equation','shape-count','ruler','clock','calendar'];
  return make(modes[i],lesson.cap,seed,9);
 });
}
