import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mathLessons,buildMathLesson,MATH_VERSION,createMathProgress,migrateMathProgress} from '../src/math-curriculum.js';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';

test('all 400 questions respect operation, gradual limits and no carrying/borrowing',()=>{
 assert.equal(mathLessons.length,40);
 assert.equal(new Set(mathLessons.map(l=>l.id)).size,40);
 for(const lesson of mathLessons){
  const tasks=buildMathLesson(lesson.level);assert.equal(tasks.length,10);
  for(const task of tasks){
   assert.equal(task.operation,lesson.level<=10||lesson.level>20&&lesson.level<=30?'+':'−');
   const result=task.operation==='+'?task.a+task.b:task.a-task.b;
   assert.equal(Number(task.answer),result);
   assert.ok(Math.min(task.a,task.b,result)>=0);
   assert.ok(Math.max(task.a,task.b,result)<=lesson.cap);
   assert.ok(lesson.level>20||Math.max(task.a,task.b,result)<=10);
   if(lesson.range===20){
    if(task.operation==='+')assert.ok(task.a%10+task.b%10<10);
    else assert.ok(task.a%10>=task.b%10);
   }
   assert.ok(task.hint&&task.prompt&&task.boardPrompt);assert.equal(task.solved,false);
  }
  assert.ok(tasks.some(t=>t.kind==='objects')&&tasks.some(t=>t.kind==='story'));
  assert.ok(tasks.some(t=>Math.max(t.a,t.b,Number(t.answer))===lesson.cap));
 }
});
test('migration archives legacy math once and leaves other subjects intact',()=>{
 const legacy={level:18,tasks:[{a:43,b:40,solved:true}]},english={level:3,tasks:[]};
 const subjects={math:legacy,english};assert.equal(migrateMathProgress(subjects),true);
 assert.equal(subjects.math.level,1);assert.equal(subjects.math.tasks.length,10);
 assert.deepEqual(subjects.math.legacyProgress,legacy);assert.equal(subjects.english,english);
 subjects.math.tasks[4].solved=true;assert.equal(migrateMathProgress(subjects),false);assert.equal(subjects.math.tasks[4].solved,true);
});

test('server gates all ten questions, preserves migration and finishes after forty lessons',async t=>{
 const store=await createStore({url:'',localPath:':memory:'});const server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');
 t.after(async()=>{await new Promise(resolve=>server.close(resolve));await store.close();});
 let cookie,current;
 async function call(path,body){
  const response=await fetch(`http://127.0.0.1:${server.address().port}/api${path}`,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify({revision:current?.revision,curriculumVersion:MATH_VERSION,...body})}:{})});
  cookie=response.headers.get('set-cookie')?.split(';')[0]||cookie;
  const data=await response.json();if(response.ok&&data.state)current=data;
  return {status:response.status,data};
 }
 assert.equal((await call('/auth/register',{username:'math_student',name:'Bé học Toán',password:'test-password-123'})).status,200);
 const legacy={score:55,subject:'math',subjects:{math:{level:18,tasks:[{a:43,b:40,answer:'83',solved:true}]},english:{level:2,tasks:[]}},world:current.state.world};
 await store.query('UPDATE players SET state=$1,revision=42 WHERE id=$2',[JSON.stringify(legacy),current.player.id]);
 await call('/auth/me');assert.equal(current.revision,43);assert.equal(current.state.score,55);assert.equal(current.state.subjects.math.level,1);assert.equal(current.state.subjects.math.legacyProgress.level,18);assert.equal(current.state.subjects.english.level,2);
 await call('/auth/me');assert.equal(current.revision,43);
 assert.equal((await call('/answer',{subject:'math',level:1,index:0,answer:'2',curriculumVersion:'old',requestId:'stale-question-00001'})).status,409);
 assert.equal((await call('/answer',{subject:'math',level:1,index:10,answer:'2',requestId:'invalid-index-00001'})).status,409);
 for(let level=1;level<=40;level++){
  assert.equal(current.state.subjects.math.level,level);
  for(let index=0;index<10;index++){
   if(index===3){assert.equal((await call('/next-lesson',{})).status,400);assert.equal(current.state.subjects.math.level,level);}
   const exercise=current.state.subjects.math.tasks[index];
   assert.equal((await call('/answer',{subject:'math',level,index,answer:exercise.answer,requestId:`math-${level}-question-${index}-test`})).status,200);
  }
  const result=await call('/next-lesson',{});assert.equal(result.status,200);
  if(level===40)assert.equal(result.data.result.courseComplete,true);
 }
 assert.equal(current.state.subjects.math.level,40);assert.equal(current.state.score,455);
 assert.equal((await call('/next-lesson',{})).data.result.courseComplete,true);
 assert.equal(current.state.score,455);
});
