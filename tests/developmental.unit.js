import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {course,createCourseProgress,upgradeStudyState} from '../src/curriculum/index.js';
import {developmentalCourses,buildDevelopmental} from '../src/curriculum/developmental.js';
import {validateDrawing} from '../src/practice-artifact.js';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';

test('25 developmental courses have practical tasks, gradual note ranges and reproducible audio',()=>{
 assert.equal(Object.keys(developmentalCourses).length,25);let lessons=0,clips=0;
 for(const [key,list] of Object.entries(developmentalCourses)){
  assert.equal(list.length,key.endsWith(':experience')?36:32);lessons+=list.length;
  for(const lesson of list){assert.ok(lesson.activity.includes('Bước '+(lesson.step+1)));assert.ok(lesson.rubric.length>=3);assert.ok(lesson.reference.includes('Kết nối'));
   const tasks=buildDevelopmental(lesson);for(const task of tasks){if(task.tones){clips++;for(const tone of task.tones){assert.ok(tone.midi>=36&&tone.midi<=96);assert.ok(tone.duration>0&&tone.duration<=3);if(tone.volume)assert.ok(tone.volume<=.12);}}
    if(lesson.grade===1&&task.visual?.type==='music-staff')assert.ok(task.visual.notes.every(n=>[60,62,64].includes(n)));
    if(task.visual?.type==='music-staff'){const names={60:'Đô',62:'Rê',64:'Mi',65:'Fa',67:'Sol',69:'La',71:'Si'};assert.equal(task.answer,names[task.visual.notes[task.visual.index]]);}
    if(lesson.grade<5)assert.equal(task.prompt.includes('chấm dôi'),false);
   }
  }
 }
 assert.equal(lessons,820);assert.ok(clips>500);
 const math=createCourseProgress(1,'math',40),state={grade:1,score:18,subject:'math',subjects:{math},otherGrades:{},studyVersion:'primary-core-v1'};const before=structuredClone(state);upgradeStudyState(state);assert.deepEqual(state,{...before,primaryGrade:1});
 assert.equal(course(5,'experience').lessons.at(-1).level,36);
});
test('drawing validation allows bounded strokes and rejects markup, overflow and invalid coordinates',()=>{
 const value={type:'drawing',strokes:[{color:'#438870',width:7,points:[[0,0],[1000,600]]}]};assert.deepEqual(validateDrawing(value),value);assert.equal(validateDrawing(null),null);
 for(const invalid of [{type:'svg',strokes:[]},{type:'drawing',strokes:[{...value.strokes[0],color:'url(http://example.com)'}]},{type:'drawing',strokes:[{...value.strokes[0],points:[[-1,3]]}]},{type:'drawing',strokes:[{...value.strokes[0],points:[[1,NaN]]}]},{type:'drawing',strokes:[{...value.strokes[0],points:Array(1501).fill([1,1])}]},{type:'drawing',strokes:Array(101).fill(value.strokes[0])}])assert.throws(()=>validateDrawing(invalid));
});
test('artwork is private, survives grade switches and saves without changing scores',async t=>{
 const store=await createStore({url:'',localPath:':memory:'}),server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');t.after(async()=>{await new Promise(r=>server.close(r));await store.close();});let cookie,current;
 async function request(path,body){const response=await fetch(`http://127.0.0.1:${server.address().port}/api${path}`,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify({revision:current?.revision,...body})}:{})});cookie=response.headers.get('set-cookie')?.split(';')[0]||cookie;const data=await response.json();if(response.ok&&data.state)current=data;return {status:response.status,data};}
 await request('/auth/register',{username:'drawing_child',password:'test-password-123',name:'Bạn vẽ'});await request('/grade',{grade:5});await request('/subject',{subject:'art'});
 const artifact={type:'drawing',strokes:[{color:'#438870',width:7,points:[[100,100],[200,220]]}]},body={grade:5,subject:'art',lessonId:current.state.subjects.art.lessonId,text:'Em vẽ một khu vườn.',artifact};
 assert.equal((await request('/practice',body)).status,200);assert.equal(current.state.score,0);assert.deepEqual(current.state.subjects.art.practiceResponse.artifact,artifact);assert.equal(current.state.subjects.art.practiceResponse.status,'submitted');
 assert.deepEqual((await request('/practice')).data.entries[0].artifact,artifact);
 assert.equal((await request('/practice',{...body,artifact:{type:'drawing',strokes:[{color:'#ffffff',width:5,points:[[1001,0]]}]}})).status,400);
 assert.deepEqual((await request('/practice')).data.entries[0].artifact,artifact);
 await request('/grade',{grade:1});await request('/subject',{subject:'art'});assert.deepEqual((await request('/practice')).data.entries,[]);
 await request('/subject',{subject:'pe'});assert.equal((await request('/practice',{grade:1,subject:'pe',lessonId:current.state.subjects.pe.lessonId,text:'X',artifact})).status,400);
 await request('/grade',{grade:5});assert.deepEqual(current.state.subjects.art.practiceResponse.artifact,artifact);
 cookie=null;await request('/auth/register',{username:'drawing_other',password:'test-password-123',name:'Bạn khác'});await request('/grade',{grade:5});await request('/subject',{subject:'art'});assert.deepEqual((await request('/practice')).data.entries,[]);
});
