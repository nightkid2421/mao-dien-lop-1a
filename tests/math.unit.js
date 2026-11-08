import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mathLessons,buildMathLesson,MATH_VERSION,createMathProgress,migrateMathProgress} from '../src/math-curriculum.js';
import {createStore} from '../server/store.js';
import {answersMatch} from '../src/subjects.js';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createApp} from '../server/app.js';

test('all 400 questions respect operation, gradual limits and no carrying/borrowing',()=>{
 assert.equal(mathLessons.length,180);
 assert.equal(new Set(mathLessons.map(l=>l.id)).size,180);
 for(const lesson of mathLessons.slice(0,40)){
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

test('server gates all ten questions, preserves migration and continues past lesson forty and finishes the whole year',async t=>{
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
 await call('/auth/me');assert.equal(current.revision,43);assert.equal(current.state.score,55);assert.equal(current.state.subjects.math.level,1);assert.equal(current.state.subjects.math.legacyProgress.level,18);assert.equal(current.state.subjects.english.legacyProgress.level,2);
 await call('/auth/me');assert.equal(current.revision,43);
 assert.equal((await call('/answer',{subject:'math',level:1,index:0,answer:'2',curriculumVersion:'old',requestId:'stale-question-00001'})).status,409);
 assert.equal((await call('/answer',{subject:'math',level:1,index:10,answer:'2',requestId:'invalid-index-00001'})).status,409);
 for(let level=1;level<=mathLessons.length;level++){
  assert.equal(current.state.subjects.math.level,level);
  for(let index=0;index<10;index++){
   if(index===3){assert.equal((await call('/next-lesson',{})).status,400);assert.equal(current.state.subjects.math.level,level);}
   const exercise=current.state.subjects.math.tasks[index];
   assert.equal((await call('/answer',{subject:'math',level,index,answer:exercise.answer,requestId:`math-${level}-question-${index}-test`})).status,200);
  }
  const result=await call('/next-lesson',{});assert.equal(result.status,200);
  if(level===40)assert.equal(current.state.subjects.math.level,41);
  if(level===mathLessons.length)assert.equal(result.data.result.courseComplete,true);
 }
 assert.equal(current.state.subjects.math.level,mathLessons.length);assert.equal(current.state.score,55+mathLessons.length*10);
 assert.equal((await call('/next-lesson',{})).data.result.courseComplete,true);
 assert.equal(current.state.score,55+mathLessons.length*10);
});

test('extension preserves every published question and existing v1 progress',async()=>{
 const fixture=JSON.parse(await readFile(new URL('./fixtures/math-foundations-v1.json',import.meta.url),'utf8'));
 assert.equal(fixture.version,MATH_VERSION);
 for(const {level,sha256} of fixture.lessons)assert.equal(createHash('sha256').update(JSON.stringify(buildMathLesson(level))).digest('hex'),sha256);
 for(const level of [12,40,80,180]){
  const progress=createMathProgress(level);progress.tasks[0].solved=true;
  const subjects={math:progress};assert.equal(migrateMathProgress(subjects),false);assert.equal(subjects.math.level,level);assert.equal(subjects.math.tasks[0].solved,true);
 }
});
test('the complete year covers book skills with answerable visual and mixed questions',()=>{
 const skills=new Set(),book=new Set();
 for(const lesson of mathLessons){
  lesson.book.forEach(id=>book.add(id));const tasks=buildMathLesson(lesson.level);assert.equal(tasks.length,10);
  for(const task of tasks){
   assert.ok(task.prompt&&task.hint&&task.boardPrompt&&task.answer);assert.equal(task.solved,false);
   if(task.options){assert.ok(task.options.includes(task.answer));assert.equal(new Set(task.options).size,task.options.length);assert.ok(task.options.length>=2);}
   if(task.skill)skills.add(task.skill);
   if(lesson.level<=40)continue;
   if(/^\d+$/.test(task.answer))assert.ok(Number(task.answer)<=100);
   const model=task.model||(Number.isInteger(task.a)?task:null);
   if(model){
    const result=model.operation==='+'?model.a+model.b:model.a-model.b;
    assert.ok(result>=0&&result<=lesson.cap);if(task.kind==='calculation'||task.kind==='story')assert.equal(result,Number(task.answer));
    if(lesson.cap>10)assert.ok(model.operation==='+'?model.a%10+model.b%10<10:model.a%10>=model.b%10,`borrowing/carrying in lesson ${lesson.level}`);
   }
   if(task.terms){
    let value=task.terms[0];
    task.operators.forEach((op,i)=>{const right=task.terms[i+1];if(lesson.cap>10)assert.ok(op==='+'?value%10+right%10<10:value%10>=right%10);value=op==='+'?value+right:value-right;assert.ok(value>=0&&value<=lesson.cap);});
    assert.equal(Number(task.answer),value);
   }
   const v=task.visual;
   if(v?.type==='ruler')assert.equal(Number(task.answer),v.end-v.start);
   if(v?.type==='clock'){assert.equal(Number(task.answer),v.hour);assert.ok(task.options.every(value=>Number(value)>=1&&Number(value)<=12));}
   if(v?.type==='hundred-chart')assert.equal(Number(task.answer),v.hidden);
   if(v?.type==='base-ten'&&task.skill==='count')assert.equal(Number(task.answer),v.n);
   if(v?.type==='split'){assert.ok(v.a+v.b<=lesson.cap);if(lesson.cap>10)assert.ok(v.a%10+v.b%10<10);}
  }
 }
 assert.deepEqual([...book].sort((a,b)=>a-b),Array.from({length:41},(_,i)=>i+1));
 for(const skill of ['quantity-comparison','count','read-write','place-value','comparison','composition','sequence','ordering','hundred-chart','plane-shapes','shape-counting','solids','spatial-position','shape-composition','length-comparison','informal-measure','ruler','centimetres','measurement-problem','estimation','round-tens','add-unit','add-two','sub-unit','sub-two','two-operations','word-problem','model-equation','whole-hours','weekdays','weekday-order','calendar','time-application'])assert.ok(skills.has(skill),skill);
 assert.ok(answersMatch({answer:'1, 2, 3, 4',skill:'ordering'},'1,2,3,4'));
 assert.ok(answersMatch({answer:'7',skill:'ruler'},'7 cm'));
 assert.ok(answersMatch({answer:'12 − 2 = 10',skill:'model-equation'},'12-2=10'));
 assert.equal(answersMatch({answer:'7',skill:'ruler'},'8 cm'),false);
});

test('number bands teach counting then reading the next numbers before comparison',()=>{
 for(const [countLevel,readLevel,min,max] of [[61,62,11,30],[65,66,31,50],[69,70,51,70],[73,74,71,100]]){
  const counted=buildMathLesson(countLevel),read=buildMathLesson(readLevel);
  assert.ok(counted.every(t=>t.skill==='count'&&Number(t.answer)>=min&&Number(t.answer)<=max));
  assert.ok(read.every(t=>t.skill==='read-write'&&Number(t.answer)>=min&&Number(t.answer)<=max));
  assert.ok(Math.max(...counted.map(t=>Number(t.answer)))<Math.min(...read.map(t=>Number(t.answer))));
 }
 assert.ok(buildMathLesson(75).some(t=>t.visual?.n===100));
});
