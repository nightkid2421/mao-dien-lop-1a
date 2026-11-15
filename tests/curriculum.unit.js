import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {coverageSummary,course,buildCourseLesson,createCourseProgress,subjectsForGrade,upgradeStudyState,selectGrade,STUDY_VERSION} from '../src/curriculum/index.js';
import {carrying,multiplicationCarries} from '../src/curriculum/math-primary.js';
import {answersMatch} from '../src/subjects.js';
import {createApp} from '../server/app.js';
import {createStore} from '../server/store.js';

test('101 grade courses have finite, answerable ten-question lessons with stable IDs',()=>{
 const summary=coverageSummary();assert.equal(summary.length,101);let total=0;
 assert.deepEqual(Object.keys(subjectsForGrade(1)),['math','vietnamese','english','nature','ethics','music','art','pe','experience']);
 assert.deepEqual(Object.keys(subjectsForGrade(5)),['math','vietnamese','english','science','history','informatics','technology','ethics','music','art','pe','experience']);
 for(const c of summary){
  const selected=course(c.grade,c.subject);assert.equal(new Set(selected.lessons.map(l=>l.id)).size,selected.lessons.length);
  for(const lesson of selected.lessons){
   const tasks=buildCourseLesson(c.grade,c.subject,lesson.level);assert.equal(tasks.length,10);total+=10;
   assert.deepEqual(tasks,buildCourseLesson(c.grade,c.subject,lesson.level));
   for(const task of tasks){assert.ok(task.prompt&&task.hint&&task.answer);assert.equal(typeof task.answer,'string');assert.equal(task.solved,false);assert.equal(/NaN|undefined|Infinity/.test(task.prompt+task.answer),false,selected.title+': '+lesson.title);assert.ok(task.answer.length<=80);
    if(task.options){assert.ok(task.options.length>=2&&task.options.length<=4);assert.equal(new Set(task.options).size,task.options.length);assert.ok(task.options.includes(task.answer));}
    assert.ok(answersMatch(task,task.answer));
    if(task.options)for(const other of task.options.filter(value=>value!==task.answer))assert.equal(answersMatch(task,other),false,`${c.title} ${lesson.level}: ${task.prompt} -> ${other}`);
    if(c.grade===3&&task.multiplication){const steps=multiplicationCarries(task.multiplication.a,task.multiplication.b);assert.ok(steps.length<=2&&steps.every((s,i)=>!i||s!==steps[i-1]+1));}
    if(c.subject==='math'&&c.grade>=2&&task.model){const m=task.model;assert.equal(Number(task.answer),m.operation==='+'?m.a+m.b:m.a-m.b);assert.ok(m.result>=0&&m.result<=lesson.cap);const steps=carrying(m.a,m.b,m.operation==='+'?'+':'-');assert.ok(steps.length<=(c.grade===2?1:c.grade===3?2:3));assert.ok(steps.every((s,i)=>!i||s!==steps[i-1]+1));}
   }
  }
  assert.equal(createCourseProgress(c.grade,c.subject,999999).level,selected.lessons.length);
 }
 assert.ok(total>21000);
 assert.ok(answersMatch({answer:'1/2',skill:'fraction-add'},'2 / 4'));
 assert.equal(answersMatch({answer:'Nguyễn An',skill:'capitals'},'nguyễn an'),false);
 assert.equal(answersMatch({answer:'a',skill:'letter',caseSensitive:true},'A'),false);
 assert.ok(answersMatch({answer:'1,25',skill:'decimal-add'},'1.25'));
 assert.equal(answersMatch({answer:'1/2',skill:'fraction-reduce',requireReduced:true},'2/4'),false);
 assert.ok(answersMatch({answer:'1/2',skill:'fraction-reduce',requireReduced:true},'1 / 2'));
});
test('switching grades preserves all existing math work and isolates subjects and practice',()=>{
 const state={score:42,subject:'math',subjects:{math:createCourseProgress(1,'math',40),english:{level:3,tasks:[]}}};state.subjects.math.tasks[9].solved=true;
 upgradeStudyState(state);assert.equal(state.studyVersion,STUDY_VERSION);assert.equal(state.subjects.math.level,40);assert.equal(state.subjects.english.legacyProgress.level,3);
 for(const grade of [2,3,4,5]){selectGrade(state,grade);assert.equal(state.subject,'math');assert.equal(state.subjects.math.level,1);state.subjects.math.tasks[0].solved=true;state.subjects.math.practiceResponse={text:'Lớp '+grade};}
 selectGrade(state,1);assert.equal(state.subjects.math.level,40);assert.equal(state.subjects.math.tasks[9].solved,true);assert.equal(state.score,42);
 for(const grade of [2,3,4,5]){selectGrade(state,grade);assert.equal(state.subjects.math.tasks[0].solved,true);assert.equal(state.subjects.math.practiceResponse.text,'Lớp '+grade);assert.equal(state.otherGrades[grade],undefined);}
});
test('API enforces grade boundaries, ten answers, finite courses and private ungraded submissions',async t=>{
 const store=await createStore({url:'',localPath:':memory:'}),server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');t.after(async()=>{await new Promise(r=>server.close(r));await store.close();});
 let cookie,current;
 async function request(path,body){const response=await fetch(`http://127.0.0.1:${server.address().port}/api${path}`,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify({revision:current?.revision,...body})}:{})});cookie=response.headers.get('set-cookie')?.split(';')[0]||cookie;const data=await response.json();if(response.ok&&data.state)current=data;return {status:response.status,data};}
 await request('/auth/register',{username:'primary_courses',password:'test-password-123',name:'Bạn học các lớp'});
 assert.equal((await request('/grade',{grade:10})).status,400);assert.equal((await request('/subject',{subject:'science'})).status,400);
 for(const c of coverageSummary()){
  assert.equal((await request('/grade',{grade:c.grade})).status,200);assert.equal((await request('/subject',{subject:c.subject})).status,200);
  const initial=current.state.subjects[c.subject],version=initial.curriculumVersion;
  assert.equal((await request('/next-lesson',{grade:c.grade,curriculumVersion:version})).status,400);
  const wrongGrade=c.grade===5?4:5;
  assert.equal((await request('/answer',{grade:wrongGrade,subject:c.subject,level:initial.level,curriculumVersion:version,index:0,answer:initial.tasks[0].answer,requestId:`wrong-grade-${c.grade}-${c.subject}`})).status,409);
  for(let index=0;index<10;index++){const task=current.state.subjects[c.subject].tasks[index];const result=await request('/answer',{grade:c.grade,subject:c.subject,level:1,curriculumVersion:version,index,answer:task.answer,requestId:`grade-${c.grade}-${c.subject}-answer-${index}`});assert.equal(result.status,200,JSON.stringify(result.data));}
  assert.equal((await request('/next-lesson',{grade:c.grade,curriculumVersion:version})).status,200);assert.equal(current.state.subjects[c.subject].level,2);
 }
 await request('/grade',{grade:1});await request('/subject',{subject:'vietnamese'});
 const progress=current.state.subjects.vietnamese,before=current.state.score;
 assert.equal((await request('/practice',{grade:1,subject:'vietnamese',lessonId:progress.lessonId,text:'Em viết một câu về trường.'})).status,200);
 assert.equal(current.state.score,before);assert.equal(current.state.subjects.vietnamese.practiceResponse.status,'submitted');
 assert.equal((await request('/practice')).data.entries[0].body,'Em viết một câu về trường.');
 await request('/grade',{grade:2});await request('/subject',{subject:'vietnamese'});assert.deepEqual((await request('/practice')).data.entries,[]);
 await request('/grade',{grade:1});await request('/subject',{subject:'vietnamese'});assert.equal(current.state.subjects.vietnamese.practiceResponse.text,'Em viết một câu về trường.');
 // Reach the terminal lesson through a trusted fixture; clients cannot set it via /state.
 const row=(await store.query('SELECT * FROM players WHERE id=$1',[current.player.id])).rows[0];row.state.subjects.vietnamese=createCourseProgress(1,'vietnamese',9999);row.state.subjects.vietnamese.tasks.forEach(t=>t.solved=true);await store.query('UPDATE players SET state=$1,revision=revision+1 WHERE id=$2',[JSON.stringify(row.state),row.id]);await request('/auth/me');
 const last=current.state.subjects.vietnamese;assert.equal((await request('/next-lesson',{grade:1,curriculumVersion:last.curriculumVersion})).data.result.courseComplete,true);assert.equal(current.state.subjects.vietnamese.level,course(1,'vietnamese').lessons.length);
 cookie=null;await request('/auth/register',{username:'different_child',password:'test-password-123',name:'Bạn khác'});await request('/subject',{subject:'vietnamese'});assert.deepEqual((await request('/practice')).data.entries,[]);
});
