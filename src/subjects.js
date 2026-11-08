import {buildMathLesson} from './math-curriculum.js';
export const subjects={
  math:{name:'Toán',icon:'＋',description:'Cộng, trừ từng bước · Lớp 1',title:'Cùng học phép cộng',example:'Cộng là thêm vào.'},
  vietnamese:{name:'Tiếng Việt',icon:'Aa',description:'Chữ cái, tiếng và từ',title:'Vui học Tiếng Việt',example:'Đọc kỹ, chọn từ đúng.'},
  english:{name:'Tiếng Anh',icon:'ABC',description:'Từ vựng đầu tiên của em',title:'Hello! Cùng học tiếng Anh',example:'Hello nghĩa là xin chào.'},
  nature:{name:'Tự nhiên & Xã hội',icon:'☀',description:'Cơ thể, gia đình và thiên nhiên',title:'Khám phá quanh em',example:'Quan sát và cùng khám phá.'}
};
// Three stages: recognition, familiar words, and applying knowledge.
const banks={
vietnamese:[
[['Chữ đầu của “bà” là gì?','b',['b','a','m'],'Đọc chậm tiếng “bà”, chú ý âm đầu.'],['Chữ nào là nguyên âm?','a',['b','a','c'],'Nguyên âm có thể phát âm riêng thành tiếng.'],['Chữ đầu của “mẹ” là gì?','m',['n','m','b'],'Đọc chậm tiếng “mẹ” và nghe âm đầu.']],
[['Điền chữ: con c_','á',['á','ó','í'],'Con vật này bơi dưới nước.'],['Từ nào chỉ người?','bà',['bà','cá','lá'],'Ai thường kể chuyện cho em nghe?'],['Từ nào chỉ đồ dùng học tập?','bút',['mèo','bút','gà'],'Em dùng vật này để viết.']],
[['Điền từ: Em đi ___.','học',['học','ngủ','ăn'],'Buổi sáng em đến trường để làm gì?'],['Câu nào viết đúng?','Em yêu mẹ.',['em yêu mẹ.','Em yêu mẹ.','Em yêu mẹ'],'Đầu câu viết hoa, cuối câu có dấu chấm.'],['Từ nào trái nghĩa với “to”?','nhỏ',['cao','nhỏ','dài'],'Hãy nghĩ về một con voi và một con kiến.']]],
english:[
[['“Cat” là con gì?','mèo',['mèo','chó','gà'],'Con vật này kêu meo meo.'],['“Red” là màu gì?','đỏ',['đỏ','xanh lá','vàng'],'Đây là màu của lá cờ Việt Nam.'],['“One” là số mấy?','1',['1','2','3'],'Đây là số đầu tiên khi em bắt đầu đếm.']],
[['“Dog” là con gì?','chó',['mèo','chó','cá'],'Con vật này thường trông nhà.'],['“Blue” là màu gì?','xanh dương',['đỏ','xanh dương','vàng'],'Hãy nghĩ đến màu bầu trời trong xanh.'],['“Three” là số mấy?','3',['2','3','4'],'Đếm one, two, rồi đến three.']],
[['Điền từ: a red ___ (quả táo)','apple',['apple','cat','dog'],'Từ chỉ quả táo bắt đầu bằng chữ a.'],['Chọn lời chào bằng tiếng Anh.','Hello',['Hello','Cat','Red'],'Em nói từ này khi gặp một người bạn.'],['“Two cats” là mấy con mèo?','2',['1','2','3'],'Two đứng sau one khi đếm.']]],
nature:[
[['Em dùng bộ phận nào để nhìn?','mắt',['mắt','tai','mũi'],'Bộ phận này giúp em thấy màu sắc.'],['Em dùng bộ phận nào để nghe?','tai',['tay','tai','chân'],'Bộ phận này giúp em nghe tiếng cô.'],['Cây cần gì để phát triển?','nước',['nước','kẹo','nhựa'],'Em thường tưới gì cho cây?']],
[['Trước khi ăn, em cần làm gì?','rửa tay',['rửa tay','chơi đất','đi ngủ'],'Hãy làm sạch đôi tay để bảo vệ sức khỏe.'],['Con vật nào sống dưới nước?','cá',['gà','cá','mèo'],'Con vật này có vây để bơi.'],['Ai dạy em học ở trường?','thầy cô',['thầy cô','người bán hàng','bác thợ xây'],'Người đứng trên bục giảng mỗi ngày.']],
[['Gặp đèn đỏ, em phải làm gì?','dừng lại',['đi tiếp','dừng lại','chạy nhanh'],'Đèn đỏ báo hiệu chưa được đi.'],['Thấy ổ điện, em nên làm gì?','không chạm vào',['chọc tay vào','không chạm vào','đổ nước vào'],'Điện nguy hiểm, hãy giữ khoảng cách.'],['Rác cần được bỏ vào đâu?','thùng rác',['sân trường','thùng rác','gốc cây'],'Bỏ đúng nơi để giữ trường sạch đẹp.']]]
};
export function buildLesson(subject,level){
 if(subject==='math')return buildMathLesson(level);
 const stages=banks[subject];return stages[Math.min(level-1,2)].map(([prompt,answer,options,hint])=>({prompt,answer,options:[...options],hint,solved:false}));
}
export const normalizeAnswer=value=>String(value).normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('vi');

export function answersMatch(task,raw){
 const canonical=value=>{
  let text=normalizeAnswer(value);
  if(task.skill==='ordering')text=text.replace(/\s*,\s*/g,',');
  if(task.skill==='model-equation')text=text.replace(/−/g,'-').replace(/\s*([+=-])\s*/g,'$1');
  if(['ruler','centimetres','measurement-problem','estimation'].includes(task.skill))text=text.replace(/\s*cm$/,'');
  return text;
 };
 return [task.answer,...(task.acceptedAnswers||[])].some(answer=>canonical(raw)===canonical(answer));
}
