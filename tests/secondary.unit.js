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
  const c=course(6,id);assert.equal(c.version,SECONDARY_VERSION);assert.equal(c.lessons.length,10);
  for(const lesson of c.lessons){
   assert.ok(!ids.has(lesson.id));ids.add(lesson.id);assert.ok(lesson.id.startsWith(`g6-${id}-`));
   assert.ok(lesson.summary&&lesson.activity&&lesson.rubric.length>=3);
   const tasks=buildCourseLesson(6,id,lesson.level);assert.equal(tasks.length,10);questions+=tasks.length;
   assert.deepEqual(tasks,buildCourseLesson(6,id,lesson.level));
   assert.equal(new Set(tasks.map(t=>t.prompt)).size,10);
   for(const t of tasks){
    assert.ok(t.prompt&&t.answer&&t.hint&&t.passage);assert.equal(t.solved,false);assert.ok(t.answer.length<=80);
    assert.equal(/undefined|NaN|Infinity|[\u0590-\u05ff]/.test(t.prompt+t.answer+t.hint),false);
    assert.equal(t.options.length,3);assert.equal(new Set(t.options).size,3);assert.ok(answersMatch(t,t.answer));
    for(const option of t.options.filter(o=>o!==t.answer))assert.equal(answersMatch(t,option),false,`${lesson.id}: ${t.prompt}`);
   }
  }
 assert.equal(createCourseProgress(6,id,9999).level,10);
 }
 assert.equal(ids.size,120);assert.equal(questions,1200);
});

test('grade 7, 8 and 9 banks contain ten distinct ten-question lessons for every subject',()=>{
 const ids=new Set();
 for(const grade of [7,8,9])for(const subject of secondarySubjectIds){
  const selected=course(grade,subject);assert.ok(selected);assert.equal(selected.lessons.length,10);
  for(const lesson of selected.lessons){
   assert.ok(lesson.id.startsWith(`g${grade}-${subject}-`));assert.ok(lesson.summary&&lesson.activity&&lesson.rubric.length>=3);
   assert.ok(!ids.has(lesson.id));ids.add(lesson.id);
   const tasks=buildCourseLesson(grade,subject,lesson.level);assert.equal(tasks.length,10);assert.deepEqual(tasks,buildCourseLesson(grade,subject,lesson.level));
   assert.equal(new Set(tasks.map(task=>task.prompt)).size,10);
   for(const task of tasks){
    assert.ok(task.prompt&&task.answer&&task.hint&&task.passage);assert.equal(task.options.length,3);assert.equal(new Set(task.options).size,3);
    assert.equal(/[\p{Script=Hebrew}\p{Script=Arabic}]/u.test([task.prompt,task.answer,task.hint,task.passage,...task.options].join(' ')),false,`${lesson.id}: unexpected writing system`);
    assert.ok(answersMatch(task,task.answer));for(const option of task.options.filter(value=>value!==task.answer))assert.equal(answersMatch(task,option),false,`${lesson.id}: ${task.prompt}`);
   }
  }
 }
 assert.equal(ids.size,360);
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
