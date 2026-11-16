import {subjectCatalog,buildCourseLesson} from './curriculum/index.js';
export const subjects=subjectCatalog;
export const buildLesson=(subject,level,grade=1)=>buildCourseLesson(grade,subject,level);
export const normalizeAnswer=value=>String(value).normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase('vi');

export function answersMatch(task,raw){
 const canonical=value=>{
  let text=(task.caseSensitive||task.skill==='capitals'&&task.caseSensitive!==false)?String(value).normalize('NFC').trim().replace(/\s+/g,' '):normalizeAnswer(value);
  if(task.language==='en'){text=text.replace(/[’‘]/g,"'");if(['communication','reading'].includes(task.skill))text=text.replace(/[.!?]+$/,'').replace(/\bi'm\b/g,'i am').replace(/\bit's\b/g,'it is').replace(/\bcan't\b/g,'cannot').replace(/\bdon't\b/g,'do not').replace(/\bwon't\b/g,'will not');}
  if(task.skill?.startsWith('decimal')||task.skill==='circle'||task.skill==='music-rhythm')text=text.replace(',', '.');
  if(task.skill?.startsWith('fraction'))text=text.replace(/\s*\/\s*/g,'/');
  if(task.skill?.startsWith('fraction')&&/^\d+\/\d+$/.test(text)){const [n,d]=text.split('/').map(Number);if(d){let a=n,b=d;while(b){const r=a%b;a=b;b=r;}text=task.requireReduced&&a!==1?'not-reduced:'+text:String(n/d);}}
  if(task.skill==='ordering')text=text.replace(/\s*,\s*/g,',');
  if(task.skill==='model-equation')text=text.replace(/−/g,'-').replace(/\s*([+=-])\s*/g,'$1');
  if(['ruler','centimetres','measurement-problem','estimation'].includes(task.skill))text=text.replace(/\s*cm$/,'');
  if(task.skill==='secondary-math'||task.skill==='fraction-secondary'){
   text=text.replace(/−/g,'-');
   if(/^[+-]?\d+(?:[.,]\d+)?$/.test(text))text=String(Number(text.replace(',','.')));
   else if(/^[+-]?\d+\s*\/\s*[+-]?\d+$/.test(text)){
    const [n,d]=text.split('/').map(Number);if(d!==0)text=String(n/d);
   }
  }
  return text;
 };
 return [task.answer,...(task.acceptedAnswers||[])].some(answer=>canonical(raw)===canonical(answer));
}
