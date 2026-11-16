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

test('server auto-upgrades legacy secondary curriculum versions during answer mutation without 409 conflict',async t=>{
 const {createStore}=await import('../server/store.js');
 const {createApp}=await import('../server/app.js');
 const {once}=await import('node:events');
 const store=await createStore({url:'',localPath:':memory:'});
 const server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');
 t.after(async()=>{await new Promise(resolve=>server.close(resolve));await store.close();});
 const base='http://127.0.0.1:'+server.address().port;
 async function req(path,{cookie,method='GET',body}={}){const res=await fetch(base+'/api'+path,{method,headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});return {status:res.status,data:await res.json(),cookie:res.headers.get('set-cookie')?.split(';')[0]};}
 const reg=await req('/auth/register',{method:'POST',body:{username:'legacy_sec_user',password:'securePass123',name:'Học Sinh Lớp 6'}});
 const switched=await req('/grade',{cookie:reg.cookie,method:'POST',body:{revision:reg.data.revision,grade:6}});
 assert.equal(switched.status,200);
 const player=(await store.query('SELECT * FROM players WHERE id=$1',[reg.data.player.id])).rows[0];
 player.state.subjects.math.curriculumVersion='secondary-core-v1';
 await store.query('UPDATE players SET state=$1 WHERE id=$2',[JSON.stringify(player.state),player.id]);
 const c6=course(6,'math');const p1=createCourseProgress(6,'math',1);
 const ans=await req('/answer',{cookie:reg.cookie,method:'POST',body:{revision:switched.data.revision,grade:6,subject:'math',level:1,curriculumVersion:c6.version,index:0,answer:p1.tasks[0].answer,requestId:'ans-legacy-req-0001'}});
 assert.equal(ans.status,200);
 assert.equal(ans.data.result.correct,true);
 assert.equal(ans.data.result.delta,1);
 assert.equal(ans.data.state.subjects.math.curriculumVersion,c6.version);
});
