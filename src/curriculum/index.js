import {mathLessons,createMathProgress,MATH_VERSION,migrateMathProgress} from '../math-curriculum.js';
import {mathCourses,buildPrimaryMath} from './math-primary.js';
import {vietnameseCourses,buildVietnamese} from './vietnamese.js';
import {englishCourses,buildEnglish} from './english.js';
import {knowledgeCourses,buildKnowledge} from './knowledge.js';
import {developmentalCourses,buildDevelopmental,DEVELOPMENT_VERSION} from './developmental.js';
import {VERSION} from './common.js';
import {secondaryVersionForGrade,secondarySubjects,secondarySubjectIds,secondaryCourses,readySecondaryGrades,buildSecondaryLesson} from './secondary-grade6.js';
export const STUDY_VERSION=VERSION;
export const subjectCatalog={
 math:{name:'Toán',icon:'＋',description:'Số, phép tính, hình học và đo lường',title:'Cùng học Toán',example:'Làm từng bước và kiểm tra lại.'},
 vietnamese:{name:'Tiếng Việt',icon:'Aa',description:'Đọc, viết, từ và câu, nói và nghe',title:'Vui học Tiếng Việt',example:'Đọc kỹ và tìm căn cứ.'},
 english:{name:'Tiếng Anh',icon:'ABC',description:'Từ vựng, giao tiếp, đọc và viết',title:'Let’s learn English',example:'Read, listen and practise.'},
 nature:{name:'Tự nhiên & Xã hội',icon:'☀',description:'Gia đình, cộng đồng, sinh vật và Trái Đất',title:'Khám phá quanh em',example:'Quan sát và cùng khám phá.'},
 science:{name:'Khoa học',icon:'⚗',description:'Chất, năng lượng, sinh vật và môi trường',title:'Cùng tìm hiểu khoa học',example:'Đặt câu hỏi rồi tìm bằng chứng.'},
 history:{name:'Lịch sử & Địa lí',icon:'◎',description:'Đất nước, lịch sử, địa lí và thế giới',title:'Tìm hiểu lịch sử và địa lí',example:'Đọc tư liệu và bản đồ phù hợp.'},
 informatics:{name:'Tin học',icon:'⌨',description:'Thiết bị, thông tin, sản phẩm số và lập trình',title:'Cùng học Tin học',example:'Làm đúng bước và dùng thiết bị an toàn.'},
 ethics:{name:'Đạo đức',icon:'♡',description:'Ứng xử, trách nhiệm và tình huống cuộc sống',title:'Cùng sống tốt',example:'Suy nghĩ, lựa chọn và thực hành.'},
 music:{name:'Âm nhạc',icon:'♫',description:'Hát, nghe, tiết tấu, đọc nhạc và nhạc cụ',title:'Vui cùng âm nhạc',example:'Nghe và luyện từng mẫu ngắn.'},
 art:{name:'Mĩ thuật',icon:'◈',description:'Quan sát, sáng tạo, ứng dụng và chia sẻ',title:'Sáng tạo cùng màu sắc',example:'Quan sát và thể hiện ý tưởng.'},
 pe:{name:'Giáo dục thể chất',icon:'↗',description:'Vận động, phối hợp, trò chơi và an toàn',title:'Vận động vui khỏe',example:'Thực hành vừa sức cùng người hướng dẫn.'},
 experience:{name:'Hoạt động trải nghiệm',icon:'✿',description:'Khám phá bản thân, cộng đồng và thiên nhiên',title:'Trải nghiệm và trưởng thành',example:'Lập kế hoạch, thực hiện và nhìn lại.'},
 technology:{name:'Công nghệ',icon:'⚙',description:'Sản phẩm, cây trồng, thiết kế và lắp ghép',title:'Khám phá công nghệ',example:'Đọc yêu cầu, làm và kiểm tra.'}
};
const offered={1:['math','vietnamese','english','nature'],2:['math','vietnamese','english','nature'],3:['math','vietnamese','english','nature','informatics','technology'],4:['math','vietnamese','english','science','history','informatics','technology'],5:['math','vietnamese','english','science','history','informatics','technology']};
for(const ids of Object.values(offered))ids.push('ethics','music','art','pe','experience');
for(const grade of readySecondaryGrades)offered[grade]=[...secondarySubjectIds];
export const availableGrades=Object.keys(offered).map(Number);
export const validGrade=value=>Number.isInteger(value)&&availableGrades.includes(value);
export const subjectForGrade=(grade,id)=>({...subjectCatalog[id],...(grade>=6?secondarySubjects[id]:{})});
export const subjectsForGrade=grade=>Object.fromEntries((offered[grade]||[]).map(id=>[id,{...subjectForGrade(grade,id),description:subjectForGrade(grade,id).description+(id==='english'&&grade<=2?' · Tự chọn':'')}]));
export function course(grade,subject){
 if(!offered[grade]?.includes(subject))return null;
 if(secondaryCourses[grade]?.[subject])return {grade,subject,title:`${subjectForGrade(grade,subject).name} ${grade}`,version:secondaryVersionForGrade(grade),lessons:secondaryCourses[grade][subject]};
 const development=developmentalCourses[`${grade}:${subject}`];
 const lessons=development|| (subject==='math'?(grade===1?mathLessons:mathCourses[grade]):subject==='vietnamese'?vietnameseCourses[grade]:subject==='english'?englishCourses[grade]:knowledgeCourses[`${grade}:${subject}`]);
 return {grade,subject,title:`${subjectCatalog[subject].name} ${grade}`,version:development?DEVELOPMENT_VERSION:grade===1&&subject==='math'?MATH_VERSION:VERSION,lessons};
}
export function lessonInfo(grade,subject,level){const selected=course(grade,subject);if(!selected)return null;return selected.lessons[Math.max(0,Math.min(selected.lessons.length-1,Math.trunc(Number(level)||1)-1))];}
export function buildCourseLesson(grade,subject,level){
 const selected=course(grade,subject),lesson=lessonInfo(grade,subject,level);if(!selected)throw new Error('Môn học không có trong khối lớp này.');
 if(secondaryCourses[grade]?.[subject])return buildSecondaryLesson(lesson);
 if(grade===1&&subject==='math')return createMathProgress(level).tasks;
 return developmentalCourses[`${grade}:${subject}`]?buildDevelopmental(lesson):subject==='math'?buildPrimaryMath(lesson):subject==='vietnamese'?buildVietnamese(lesson):subject==='english'?buildEnglish(lesson):buildKnowledge(lesson);
}
export function createCourseProgress(grade,subject,level=1){
 if(grade===1&&subject==='math')return createMathProgress(level);
 const selected=course(grade,subject),lesson=lessonInfo(grade,subject,level);
 return {level:lesson.level,lessonId:lesson.id,curriculumVersion:selected.version,tasks:buildCourseLesson(grade,subject,lesson.level)};
}
// Only the first three lessons predate the retired ten-lesson topic sampler.
export function migrateCourseProgress(grade,subject,previous){
 const selected=course(grade,subject);
 if(previous?.curriculumVersion===selected.version)return previous;
 const legacySecondary=grade>=6&&/^secondary-(core-v1|g[789]-opening-v1)$/.test(previous?.curriculumVersion||'');
 const oldLevel=Number(previous?.level);
 const preservedLevel=legacySecondary&&Number.isInteger(oldLevel)&&oldLevel>=1?Math.min(oldLevel,4):1;
 const next=createCourseProgress(grade,subject,preservedLevel);
 if(legacySecondary&&oldLevel<=3&&previous.lessonId===next.lessonId&&Array.isArray(previous.tasks)){
  next.tasks=next.tasks.map((task,index)=>({...task,solved:previous.tasks[index]?.solved===true&&previous.tasks[index]?.prompt===task.prompt&&previous.tasks[index]?.answer===task.answer}));
  if(typeof previous.practiceResponse==='string')next.practiceResponse=previous.practiceResponse;
  if(previous.practiceHistory&&typeof previous.practiceHistory==='object')next.practiceHistory=structuredClone(previous.practiceHistory);
 }
 if(previous)next.legacyProgress=previous;
 return next;
}
export function upgradeStudyState(state){
 let changed=false;
 if(!validGrade(state.grade)){state.grade=1;changed=true;}
 if(!state.otherGrades||typeof state.otherGrades!=='object'){state.otherGrades={};changed=true;}
 const primaryGrade=Number.isInteger(state.primaryGrade)?state.primaryGrade:(state.grade>=1&&state.grade<=5?state.grade:1);
 if(primaryGrade<1||primaryGrade>5){state.primaryGrade=1;changed=true;}else if(state.primaryGrade!==primaryGrade){state.primaryGrade=primaryGrade;changed=true;}
 state.subjects??={};
 if(state.grade===1&&migrateMathProgress(state.subjects))changed=true;
 for(const [subject,previous] of Object.entries(state.subjects)){
  const selected=course(state.grade,subject);if(!selected)continue;
  if(previous?.curriculumVersion===selected.version)continue;
  state.subjects[subject]=migrateCourseProgress(state.grade,subject,previous);changed=true;
 }
 for(const [otherGradeStr,otherData] of Object.entries(state.otherGrades)){
  const otherGrade=Number(otherGradeStr);
  if(!validGrade(otherGrade)||!otherData||typeof otherData!=='object')continue;
  otherData.subjects??={};
  for(const [subject,previous] of Object.entries(otherData.subjects)){
   const selected=course(otherGrade,subject);if(!selected)continue;
   if(previous?.curriculumVersion===selected.version)continue;
   otherData.subjects[subject]=migrateCourseProgress(otherGrade,subject,previous);changed=true;
  }
 }
 if(!course(state.grade,state.subject)){state.subject='math';changed=true;}
 if(!state.subjects[state.subject]){state.subjects[state.subject]=createCourseProgress(state.grade,state.subject);changed=true;}
 if(state.studyVersion!==VERSION){state.studyVersion=VERSION;changed=true;}
 return changed;
}
export function selectGrade(state,grade){
 if(!validGrade(grade))throw new Error('Khối lớp không hợp lệ.');
 if(grade!==state.grade){
  if(state.grade>=1&&state.grade<=5)state.primaryGrade=state.grade;
  state.otherGrades??={};state.otherGrades[state.grade]={subject:state.subject,subjects:state.subjects};
  const target=state.otherGrades[grade];state.grade=grade;state.subject=target?.subject||'math';state.subjects=target?.subjects||{};delete state.otherGrades[grade];
  if(grade>=1&&grade<=5)state.primaryGrade=grade;
 }
 upgradeStudyState(state);
}
export function coverageSummary(){return Object.entries(offered).flatMap(([g,ids])=>ids.map(id=>{const c=course(Number(g),id);return {grade:Number(g),subject:id,title:c.title,lessons:c.lessons.length,questions:c.lessons.length*10,topics:[...new Set(c.lessons.map(l=>l.chapter||l.title))],practice:c.lessons.some(l=>!!l.activity)};}));}
