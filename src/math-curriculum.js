import {extensionLessons,buildExtensionLesson} from './math-grade1-topics.js';
// Original practice aligned with Grade 1 Kết nối tri thức / CTGDPT 2018.
// These are short practice lessons, not the textbook's numbered lessons.
export const MATH_VERSION='grade1-foundations-v1';
const caps=[3,4,5,5,6,7,8,9,10,10];
const focuses=['Đếm thêm hoặc bớt 1','Làm quen với 2','Luyện trong phạm vi 5','Ghép và tách nhóm nhỏ','Làm quen với số 0','Luyện với số 7','Luyện với số 8','Luyện với số 9','Luyện với số 10','Ôn tập và vận dụng'];
export const mathLessons=Array.from({length:40},(_,i)=>{
 const block=Math.floor(i/10),step=i%10,operation=block%2?'−':'+',range=block<2?10:20;
 const cap=range===10?caps[step]:11+step;
 return Object.freeze({level:i+1,id:`g1-${operation==='+'?'add':'sub'}${range}-${String(step+1).padStart(2,'0')}`,operation,range,cap,step,
  book:[operation==='+'?10:11,12,13],title:`${operation==='+'?'Cộng':'Trừ'} trong phạm vi ${range}`,
  focus:range===10?focuses[step]:step===9?'Ôn tập đến 20':`Luyện đến ${cap}, không nhớ`,
  example:operation==='+'?'Cộng là thêm vào.':'Trừ là bớt đi.'});
}).concat(extensionLessons);
export const mathLesson=level=>mathLessons[Math.max(0,Math.min(mathLessons.length-1,Math.trunc(Number(level)||1)-1))];
function pairsFor(lesson){
 const {operation,range,cap,step}=lesson,pairs=[];
 for(let a=0;a<=cap;a++)for(let b=0;b<=cap;b++){
  const result=operation==='+'?a+b:a-b;
  if(result<0||result>cap)continue;
  if(range===10){
   if(a<1||(step<4&&b<1))continue;
   if(step===0&&b!==1||step>0&&step<3&&b>2)continue;
  }else{
   if(operation==='+'&&(a<10||a+b<11||a%10+b%10>=10))continue;
   if(operation==='−'&&(a<11||a%10<b%10))continue;
   // First teen lessons introduce only small unit changes; tens come later.
   if(step<3&&b>2||step<6&&b>5||step<8&&b>10)continue;
  }
  pairs.push({a,b,result});
 }
 return pairs;
}
export function buildMathLesson(level){
 const lesson=mathLesson(level);
 if(lesson.level>40)return buildExtensionLesson(lesson);
 const pairs=pairsFor(lesson);
 // Spread practice across the available facts; rotate between arithmetic,
 // counting objects and familiar situations, rather than jumping number ranges.
 return Array.from({length:10},(_,i)=>{
  let pair=pairs[pairs.length<10?i%pairs.length:Math.floor(i*(pairs.length-1)/9)];
  // Include the newly introduced boundary, including the whole number 20.
  if(i===9&&lesson.cap===20)pair=lesson.operation==='+'?{a:10,b:10,result:20}:{a:20,b:10,result:10};
  const {a,b,result}=pair,op=lesson.operation;
  const equation=`${a} ${op} ${b} = ?`,addition=op==='+';
  let prompt=equation,kind='calculation';
  if(i===2||i===6){kind='objects';prompt=addition?`Có ${a} chấm tròn, thêm ${b} chấm tròn. Có tất cả bao nhiêu chấm tròn?`:`Có ${a} chấm tròn, bớt ${b} chấm tròn. Còn bao nhiêu chấm tròn?`;}
  if(i===4||i===9){kind='story';prompt=addition?`Lan có ${a} bút chì, mẹ cho thêm ${b} bút chì. Lan có tất cả bao nhiêu bút chì?`:`Nam có ${a} nhãn vở, tặng bạn ${b} nhãn vở. Nam còn bao nhiêu nhãn vở?`;}
  return {a,b,operation:op,kind,boardPrompt:equation,prompt,answer:String(result),hint:addition?`Bắt đầu ở ${a}, đếm thêm ${b} bước. Có thể dùng que tính để ghép hai nhóm.`:`Bắt đầu ở ${a}, đếm lùi ${b} bước. Có thể dùng que tính rồi bớt đi ${b} que.`,solved:false};
 });
}
export const createMathProgress=(level=1)=>({curriculumVersion:MATH_VERSION,lessonId:mathLesson(level).id,level:mathLesson(level).level,tasks:buildMathLesson(level)});
export function migrateMathProgress(subjects){
 const previous=subjects.math;
 if(previous?.curriculumVersion===MATH_VERSION)return false;
 const progress=createMathProgress();
 // Preserve the old position/history without treating three old questions as
 // mastery of a new ten-question lesson. Total scores belong to the player.
 if(previous)progress.legacyProgress=previous;
 subjects.math=progress;
 return true;
}
