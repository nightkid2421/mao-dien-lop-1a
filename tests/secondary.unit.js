import {test} from 'node:test';
import assert from 'node:assert/strict';
import {course,buildCourseLesson,subjectsForGrade,createCourseProgress,selectGrade,upgradeStudyState,availableGrades,coverageSummary} from '../src/curriculum/index.js';
import {secondaryCourses,SECONDARY_VERSION,secondarySubjectIds,readySecondaryGrades} from '../src/curriculum/secondary-grade6.js';
import {answersMatch} from '../src/subjects.js';
import primaryCoverage from '../docs/primary-coverage.json' with {type:'json'};

test('secondary grades open only when all twelve course components contain complete, stable practice lessons',()=>{
 assert.deepEqual(readySecondaryGrades,[6,7,8,9]);assert.deepEqual(availableGrades,[1,2,3,4,5,6,7,8,9]);
 assert.deepEqual(Object.keys(subjectsForGrade(6)),secondarySubjectIds);
 for(const grade of [7,8,9])assert.deepEqual(Object.keys(subjectsForGrade(grade)),secondarySubjectIds);
 assert.equal(course(10,'math'),null);
 const ids=new Set();let questions=0;
 for(const id of secondarySubjectIds){
  const c=course(6,id);assert.equal(c.version,SECONDARY_VERSION);assert.ok(c.lessons.length>=3);
  for(const lesson of c.lessons){
   assert.ok(!ids.has(lesson.id));ids.add(lesson.id);assert.ok(lesson.id.startsWith(`g6-${id}-`));
   assert.ok(lesson.summary&&lesson.activity&&lesson.rubric.length>=3);
   const tasks=buildCourseLesson(6,id,lesson.level);assert.equal(tasks.length,10);questions+=tasks.length;
   assert.deepEqual(tasks,buildCourseLesson(6,id,lesson.level));
   assert.equal(new Set(tasks.map(t=>t.prompt)).size,10);
   for(const t of tasks){
    assert.ok(t.prompt&&t.answer&&t.hint&&t.passage);assert.equal(t.solved,false);assert.ok(t.answer.length<=80,`${lesson.id}: answer exceeds input limit`);
    assert.equal(/undefined|NaN|Infinity|[\u0590-\u05ff]/.test(t.prompt+t.answer+t.hint),false);
    assert.equal(t.options.length,3);assert.equal(new Set(t.options).size,3);assert.ok(answersMatch(t,t.answer));
    for(const option of t.options.filter(o=>o!==t.answer))assert.equal(answersMatch(t,option),false,`${lesson.id}: ${t.prompt}`);
   }
  }
 assert.equal(createCourseProgress(6,id,9999).level,c.lessons.length);
 }
 assert.equal(questions,ids.size*10);
});

test('grade 7, 8 and 9 banks validate every authored lesson without an arbitrary course cap',()=>{
 const ids=new Set();
 for(const grade of [7,8,9])for(const subject of secondarySubjectIds){
  const selected=course(grade,subject);assert.ok(selected);assert.ok(selected.lessons.length>=3);
  for(const lesson of selected.lessons){
   assert.ok(lesson.id.startsWith(`g${grade}-${subject}-`));assert.ok(lesson.summary&&lesson.activity&&lesson.rubric.length>=3);
   assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
   const tasks=buildCourseLesson(grade,subject,lesson.level);assert.equal(tasks.length,10);assert.deepEqual(tasks,buildCourseLesson(grade,subject,lesson.level));
   assert.equal(new Set(tasks.map(task=>task.prompt)).size,10);
   for(const task of tasks){
    assert.ok(task.prompt&&task.answer&&task.hint&&task.passage);assert.ok(task.answer.length<=80,`${lesson.id}: answer exceeds input limit`);assert.equal(task.options.length,3);assert.equal(new Set(task.options).size,3);
    assert.equal(/[\p{Script=Hebrew}\p{Script=Arabic}]/u.test([task.prompt,task.answer,task.hint,task.passage,...task.options].join(' ')),false,`${lesson.id}: unexpected writing system`);
    assert.ok(answersMatch(task,task.answer));for(const option of task.options.filter(value=>value!==task.answer))assert.equal(answersMatch(task,option),false,`${lesson.id}: ${task.prompt}`);
   }
  }
 }
 assert.ok(ids.size>360);
 assert.deepEqual(course(8,'history').lessons.slice(0,3).map(lesson=>lesson.title),[
  'Cách mạng tư sản Anh và độc lập của 13 thuộc địa Bắc Mỹ',
  'Cách mạng Pháp và Cách mạng công nghiệp',
  'Đông Nam Á và Việt Nam từ thế kỉ XVI đến XVIII'
 ]);
});

test('arithmetic answers are checked independently, including negative values, fractions and scale',()=>{
 const math=secondaryCourses[6].math;
 const answers=[['3','3',String(2**3),String(18-2*5),String((18-2)*5),'124','123','13','6','12'],
 ['7',String(-4+9),String(3-8),String(-3*-4),'-1','3/4','5/6','1/2','2/5',String(.5/.25)],
 [String(2*(6+4)),String(6*4),String(5*5),String(8/2),'90','180','Hình vuông','2','3/5','Biểu đồ cột']];
 math.slice(0,3).forEach((lesson,i)=>assert.deepEqual(buildCourseLesson(6,'math',lesson.level).map(t=>t.answer.replaceAll('−','-')),answers[i]));
 assert.ok(answersMatch(buildCourseLesson(6,'math',2)[5],'6 / 8'));
 assert.ok(answersMatch(buildCourseLesson(6,'math',2)[2],'-5'));
 // Core factual checks independent of the data rows, across science/history/music.
 const expected={science:['Mét','Cân','Nhiệt độ'],history:['Hiện vật','Chữ viết','Thế kỉ I'],music:['2','Nốt đen','2']};
 for(const [id,values] of Object.entries(expected))assert.deepEqual(buildCourseLesson(6,id,1).slice(0,3).map(t=>t.answer),values);
 assert.equal(buildCourseLesson(6,'history',2)[7].answer,'Ngô Quyền');
 assert.equal(buildCourseLesson(6,'history',3)[1].answer,'1');
});

test('numeric side lengths in triangle congruence exercises describe existing triangles',()=>{
 let checked=0;
 for(const lesson of secondaryCourses[7].math)for(const row of lesson.rows){
  const match=row[0].match(/AB = (\d+), BC = (\d+), CA = (\d+)\./);if(!match)continue;
  const [a,b,c]=match.slice(1).map(Number);assert.ok(a+b>c&&a+c>b&&b+c>a,row[0]);checked++;
 }
 assert.ok(checked>=4);
});

test('grade-specific labels and primary coverage/progress remain unchanged',()=>{
 assert.equal(subjectsForGrade(1).vietnamese.name,'Tiếng Việt');assert.equal(subjectsForGrade(5).ethics.name,'Đạo đức');
 assert.equal(subjectsForGrade(6).vietnamese.name,'Ngữ văn');assert.equal(subjectsForGrade(6).ethics.name,'Giáo dục công dân');
 assert.equal(subjectsForGrade(6).science.name,'Khoa học tự nhiên');
 const summary=coverageSummary().filter(c=>c.grade<=5);assert.equal(summary.length,53);
 assert.equal(summary.reduce((sum,c)=>sum+c.lessons,0),primaryCoverage.totalLessons);
 for(const expected of primaryCoverage.catalog){const actual=summary.find(c=>c.grade===expected.grade&&c.subject===expected.subject);assert.deepEqual(actual,expected);}
 const state={grade:1,primaryGrade:1,score:42,studyVersion:'primary-core-v1',subject:'math',subjects:{math:createCourseProgress(1,'math',40)},otherGrades:{}};
 state.subjects.math.tasks[0].solved=true;const before=structuredClone(state);upgradeStudyState(state);assert.deepEqual(state,before);
 selectGrade(state,6);assert.equal(state.subjects.math.curriculumVersion,SECONDARY_VERSION);state.subjects.math.tasks[0].solved=true;
 assert.equal(state.primaryGrade,1);
 selectGrade(state,1);assert.deepEqual(state.subjects,before.subjects);assert.equal(state.score,42);
 selectGrade(state,6);assert.equal(state.subjects.math.tasks[0].solved,true);assert.equal(state.score,42);
});

test('the last selected primary grade survives a secondary-school round trip',()=>{
 const state={grade:4,primaryGrade:4,score:9,subject:'math',subjects:{math:createCourseProgress(4,'math')},otherGrades:{}};
 selectGrade(state,6);assert.equal(state.grade,6);assert.equal(state.primaryGrade,4);
 selectGrade(state,4);assert.equal(state.grade,4);assert.equal(state.primaryGrade,4);
 selectGrade(state,2);assert.equal(state.grade,2);assert.equal(state.primaryGrade,2);
 selectGrade(state,6);assert.equal(state.grade,6);assert.equal(state.primaryGrade,2);
});

test('new modules carry traceable sources and never use the retired generic annual prompts',()=>{
 const retired=/Khi học chủ đề|Tự đánh giá sau bài|Cách trình bày .+ rõ ràng cần dựa vào đâu|Cuối bài .+ em nên tự đánh giá/;
 for(const [grade,subjects] of Object.entries(secondaryCourses))for(const [subject,lessons] of Object.entries(subjects)){
  for(const lesson of lessons.slice(3)){
   assert.ok(/^https:\/\//.test(lesson.sourceUrl),`${grade}/${subject}/${lesson.title}: source`);
   assert.ok(lesson.summary.length>=60,`${lesson.id}: teaching note`);
   for(const row of lesson.rows)assert.equal(retired.test(row[0]),false,`${lesson.id}: retired generic question`);
  }
  const last=lessons.at(-1);assert.equal(createCourseProgress(Number(grade),subject,99999).lessonId,last.id);
  assert.deepEqual(buildCourseLesson(Number(grade),subject,last.level),buildCourseLesson(Number(grade),subject,99999));
 }
});

test('published opening lesson IDs remain stable as new modules are appended',()=>{
 for(const grade of [7,8,9])for(const subject of secondarySubjectIds)assert.deepEqual(course(grade,subject).lessons.slice(0,3).map(l=>l.id),[1,2,3].map(n=>`g${grade}-${subject}-topic-${n}`));
 assert.equal(course(6,'math').lessons[0].id,'g6-math-so-tu-nhien');
});

test('full-year maps retain the final numbered book lessons and all arts themes',()=>{
 const counts={6:{math:43,science:55,art:16},7:{math:37,science:42,art:16},8:{math:39,science:47,art:16},9:{math:32,science:51,art:16}};
 for(const grade of [6,7,8,9]){
  for(const [subject,count] of Object.entries(counts[grade])){
   const modules=secondaryCourses[grade][subject].slice(3);
   for(let n=1;n<=count;n++)assert.ok(modules.some(l=>l.title.startsWith(`Bài ${n}. `)&&l.sourceUnits.map(String).includes(String(n))),`${grade}/${subject}: missing numbered lesson ${n}`);
  }
  const music=secondaryCourses[grade].music.slice(3);assert.equal(music.length,8);
  for(let n=1;n<=8;n++)assert.ok(music.some(l=>l.sourceUnits.includes(`Chủ đề ${n}`)));
 }
 const english=secondaryCourses[9].english.slice(3);
 for(const [unit,title] of [[6,'Vietnamese lifestyle'],[7,'Natural wonders'],[8,'Tourism'],[9,'World Englishes'],[10,'Planet Earth'],[11,'Electronic devices'],[12,'Career choices']]){
  const modules=english.filter(l=>(l.bookUnits||[]).includes(unit));assert.equal(modules.length,3);assert.ok(modules.every(l=>l.title.includes(title)));
 }
 assert.ok(english.filter(l=>l.title.includes('Unit 6:')&&l.title.includes('Grammar')).every(l=>/infinitive|infinitives|gerund|V-ing/i.test(l.summary)));
});

test('source-section coverage includes both IT branches and all three optional technology9 strands',()=>{
 const sections=(grade,subject)=>new Set(secondaryCourses[grade][subject].slice(3).flatMap(l=>l.sourceUnits||l.bookUnits||[]).map(String));
 for(const grade of [8,9]){
  const actual=sections(grade,'informatics'),first=grade===8?8:9,last=grade===8?11:13;
  for(const suffix of ['a','b'])for(let n=first;n<=last;n++)assert.ok(actual.has(`${n}${suffix}`));
 }
 const technology=sections(9,'technology');
 for(const [strand,count] of [['electric',7],['fruit',8],['food',7]])for(let n=1;n<=count;n++)assert.ok(technology.has(`${strand}-${n}`),`${strand}/${n}`);
 for(const grade of [6,7,8,9])for(let topic=1;topic<=9;topic++)assert.ok(sections(grade,'experience').has(String(topic)));
});

test('informatics, civic education and technology retain individual modules for every numbered book section',()=>{
 for(const grade of [6,7,8,9]){
  const numeric=Array.from({length:{6:17,7:16,8:16,9:17}[grade]},(_,i)=>String(i+1));
  const branches=grade<8?[]:['a','b'].flatMap(s=>Array.from({length:grade===8?4:5},(_,i)=>`${i+(grade===8?8:9)}${s}`));
  const replaced=grade===8?[8,9,10,11]:grade===9?[9,10,11,12,13]:[];
  const expected=[...numeric.filter(n=>!replaced.includes(Number(n))),...branches];
  for(const [subject,units] of [['informatics',expected],['ethics',Array.from({length:grade===6?12:10},(_,i)=>String(i+1))]]){
   for(const unit of units)assert.ok(secondaryCourses[grade][subject].slice(3).some(l=>l.sourceUnits?.length===1&&String(l.sourceUnits[0])===unit),`${grade}/${subject}: only grouped coverage for ${unit}`);
  }
 }
 for(const [grade,count] of [[6,14],[7,16],[8,20],[9,5]])for(let n=1;n<=count;n++)assert.ok(secondaryCourses[grade].technology.slice(3).some(l=>l.title.startsWith(`Bài ${n}. `)&&l.sourceUnits?.length===1&&String(l.sourceUnits[0])===String(n)),`${grade}/technology: missing individual lesson ${n}`);
 for(const [branch,count] of [['electric',7],['fruit',8],['food',7]])for(let n=1;n<=count;n++)assert.ok(secondaryCourses[9].technology.slice(3).some(l=>l.sourceUnits?.length===1&&l.sourceUnits[0]===`${branch}-${n}`));
});
