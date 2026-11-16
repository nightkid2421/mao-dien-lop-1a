import {test} from 'node:test';
import assert from 'node:assert/strict';
import {course,createCourseProgress,migrateCourseProgress,upgradeStudyState,selectGrade} from '../src/curriculum/index.js';

const oldVersion=grade=>grade===6?'secondary-core-v1':`secondary-g${grade}-opening-v1`;
test('annual migration retains verified opening answers and total points for every secondary grade',()=>{
 for(const grade of [6,7,8,9]){
  const old=createCourseProgress(grade,'math',2);old.curriculumVersion=oldVersion(grade);old.tasks[0].solved=true;
  old.tasks[1].solved=true;old.tasks[1].answer='stale answer';
  const state={grade,subject:'math',score:71,subjects:{math:old},otherGrades:{}};
  upgradeStudyState(state);
  assert.equal(state.score,71);assert.equal(state.subjects.math.level,2);
  assert.equal(state.subjects.math.tasks[0].solved,true);
  assert.equal(state.subjects.math.tasks[1].solved,false);
  assert.equal(state.subjects.math.curriculumVersion,course(grade,'math').version);
  assert.deepEqual(state.subjects.math.legacyProgress,old);
  const snapshot=structuredClone(state);upgradeStudyState(state);assert.deepEqual(state,snapshot);
 }
});
test('retired sampler questions never survive as annual lesson tasks, including archived grades',()=>{
 for(const grade of [6,7,8,9])for(const level of [4,7,10]){
  const old={level,lessonId:`old-topic-${level}`,curriculumVersion:oldVersion(grade),tasks:[{prompt:'generic',answer:'generic',solved:true}]};
  const next=migrateCourseProgress(grade,'math',old);
  assert.equal(next.level,4);assert.ok(next.tasks.every(t=>!t.solved));assert.notEqual(next.tasks[0].prompt,'generic');
  assert.deepEqual(next.legacyProgress,old);
  const state={grade:1,subject:'math',score:99,subjects:{math:createCourseProgress(1,'math')},otherGrades:{[grade]:{subject:'math',subjects:{math:old}}}};
  selectGrade(state,grade);assert.equal(state.subjects.math.level,4);assert.equal(state.score,99);
 }
});

test('secondary numeric answers accept decimal commas, minus glyphs and signed equivalent fractions',async()=>{
 const {answersMatch}=await import('../src/subjects.js');
 assert.equal(answersMatch({skill:'secondary-math',answer:'2.5'},'2,5'),true);
 assert.equal(answersMatch({skill:'secondary-math',answer:'−5'},'-5'),true);
 assert.equal(answersMatch({skill:'fraction-secondary',answer:'-3/4'},'−6 / 8'),true);
 assert.equal(answersMatch({skill:'fraction-secondary',answer:'-3/4'},'3/4'),false);
 assert.equal(answersMatch({skill:'fraction-secondary',answer:'-3/4'},'1/0'),false);
});
