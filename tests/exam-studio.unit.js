import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import {once} from 'node:events';
import {autoMatrix,allocate,validateMatrix,fromBank,readQuestions,slotsFor,totals,importMatrixText,numberedQuestions,promptFor,blankQuestion,splitLines,autoScoreConfig} from '../public/de-thi/core.mjs';
import {pilotBank} from '../public/de-thi/bank.mjs';
import {docx} from '../public/de-thi/docx.mjs';
import {installExamRoutes,examConfig} from '../server/exam.js';

const meta={grade:5,subject:'Toán',title:'Đề mẫu',kind:'exam',minutes:40,school:'TRƯỜNG MẪU',source:'Phân số'};
const topics=[{topic:'Phân số',objective:'Thực hiện phép tính và giải bài toán liên quan phân số.'}];
const counts=(c=10)=>({mcq:{count:c,points:1000},tf:{count:0,points:0},short:{count:0,points:0},essay:{count:0,points:0}});
const rows=autoMatrix(topics,counts(),[40,30,30]);
const questions=fromBank(rows,pilotBank,5,'Toán').questions;
const clone=x=>structuredClone(x);
test('allocation exact and deterministic',()=>{for(let count=0;count<=80;count++){const v=allocate(count,[40,30,30]);assert.equal(v.reduce((s,n)=>s+n,0),count);assert.ok(v.every(n=>n>=0));}assert.deepEqual(allocate(10,[40,30,30]),[4,3,3]);});
test('matrix uses exact hundredths, types and levels',()=>{
 const m=autoMatrix([...topics,{topic:'Đơn vị',objective:'Đổi đơn vị'}],{mcq:{count:13,points:550},tf:{count:2,points:200},short:{count:3,points:150},essay:{count:1,points:100}},[30,40,30]);
 assert.deepEqual(totals(m),{count:19,points:1000});assert.equal(slotsFor(m).reduce((a,s)=>a+s.points,0),1000);assert.equal(new Set(m.map(r=>r.topic)).size,2);
});
test('rejects missing total, invalid weights, duplicate IDs',()=>{
 assert.throws(()=>autoMatrix(topics,counts(10),[50,30,10]));
 const r=clone(rows);r[0].points--;assert.throws(()=>validateMatrix(r),/10 điểm/);
 const a=clone(rows);a[1].id=a[0].id;assert.throws(()=>validateMatrix(a));
});
test('Excel paste and matrix JSON import preserve scores',()=>{
 const a=importMatrixText('Chủ đề\tYêu cầu\tMức\tDạng\tSố câu\tĐiểm\nPhân số\tÔn tập\tMức 1\tNhiều lựa chọn\t40\t10');
 assert.deepEqual(totals(validateMatrix(a)),{count:40,points:1000});
 assert.deepEqual(importMatrixText(JSON.stringify(rows)),rows);assert.throws(()=>importMatrixText('bad\trow'));
});
test('bank respects exact matrix, scope and no duplicates',()=>{
 assert.equal(readQuestions(questions,rows).length,10);
 const m=autoMatrix([{topic:'Thông tin và thiết bị',objective:'Nhận biết và vận dụng thông tin'}],counts(),[40,30,30]);
 assert.equal(readQuestions(fromBank(m,pilotBank,3,'Tin học').questions,m).length,10);
 const out=fromBank(rows,pilotBank,12,'Toán');assert.equal(Object.values(out.shortages).reduce((a,b)=>a+b,0),10);assert.ok(out.questions.every(q=>!q.prompt));
});
test('invalid duplicate, missing option, wrong key, mismatched ID all blocked',()=>{
 for(const mut of [q=>{q[1].prompt=q[0].prompt;},q=>{q[0].options[0]=q[0].options[1];},q=>{q[0].answer=4;},q=>{q[0].rowId='r92';},q=>{q[0].explanation='';},q=>{q.pop();}]){const a=clone(questions);mut(a);assert.throws(()=>readQuestions(a,rows));}
});
test('all four types and exact essay rubric',()=>{
 const m=[{id:'r1',...topics[0],type:'mcq',level:1,count:1,points:100},{id:'r2',...topics[0],type:'tf',level:2,count:1,points:200},{id:'r3',...topics[0],type:'short',level:2,count:1,points:200},{id:'r4',...topics[0],type:'essay',level:3,count:1,points:500}];
 const a=slotsFor(m).map(s=>({...blankQuestion(s),prompt:'Nội dung '+s.type,explanation:'Hướng dẫn',options:s.type==='mcq'?['a','b','c','d']:s.type==='tf'?['a','b','c','d']:[],answer:s.type==='mcq'?1:s.type==='tf'?[true,false,true,false]:'Đáp án mẫu',rubric:s.type==='essay'?[{criterion:'Lập luận',points:300},{criterion:'Kết quả',points:200}]:[]}));
 assert.equal(readQuestions(a,m).length,4);const bad=clone(a);bad[3].rubric[0].points=200;assert.throws(()=>readQuestions(bad,m),/tiêu chí/);
 bad[3]=clone(a[3]);bad[1].answer=[true,false];assert.throws(()=>readQuestions(bad,m),/4 nhận định/);
});
test('prompt contains IDs and slot scores, excludes institutional field',()=>{
 const p=promptFor(meta,rows);assert.ok(p.includes('r1-1')&&p.includes('"points":100')&&p.includes('Phân số'));assert.ok(!p.includes('TRƯỜNG MẪU'));
});
test('Word OOXML generated separately, answer does not leak into student file',()=>{
 const a=clone(questions);a[0].explanation='DẤU_HIỆU_ĐÁP_ÁN_CHỈ_GIÁO_VIÊN';const dec=new TextDecoder();
 const b=docx(meta,rows,a,'exam');assert.deepEqual([...b.slice(0,4)],[80,75,3,4]);assert.ok(!dec.decode(b).includes(a[0].explanation));assert.ok(dec.decode(docx(meta,rows,a,'key')).includes(a[0].explanation));assert.ok(dec.decode(docx(meta,rows,a,'matrix')).includes('MA TRẬN ĐỀ'));assert.ok(dec.decode(docx(meta,rows,a,'spec')).includes('BẢN ĐẶC TẢ ĐỀ'));
});
test('AI gate default off; config requires explicit bounded quota and distinct token',()=>{assert.equal(examConfig({}),null);assert.equal(examConfig({EXAM_AI_ENABLED:'true',EXAM_AI_ACCESS:'short',EXAM_AI_KEY:'mock',EXAM_AI_MODEL:'mock',EXAM_AI_DAILY_LIMIT:'2'}),null);});
test('API authorization, consent, schema, quota, mock provider, corrupt and failure paths',async()=>{
 const env={EXAM_AI_ENABLED:'true',EXAM_AI_ACCESS:'t'.repeat(32),EXAM_AI_KEY:'fake-key',EXAM_AI_MODEL:'fake-model',EXAM_AI_DAILY_LIMIT:'3'};
 let calls=0,count=0,mode='ok';
 const app=express();app.use(express.json());installExamRoutes(app,{query:async()=>({rows:[{count:++count}]})},{env,fetcher:async(url,opts)=>{
  calls++;assert.equal(url,'https://api.openai.com/v1/responses');const req=JSON.parse(opts.body);assert.equal(req.store,false);assert.equal(req.model,'fake-model');assert.ok(!req.input.includes(meta.school));assert.equal(opts.redirect,'error');
  if(mode==='error')throw Error('mock network fail');
  const raw=mode==='bad'?{questions:[]}: {questions};
  return {ok:true,json:async()=>({status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(raw)}]}]})};
 }});
 const server=app.listen(0,'127.0.0.1');await once(server,'listening');const base='http://127.0.0.1:'+server.address().port;
 const req=(body,token=env.EXAM_AI_ACCESS)=>fetch(base+'/api/exam/generate',{method:'POST',headers:{'Content-Type':'application/json','x-exam-access':token},body:JSON.stringify(body)});
 try{
  assert.equal((await (await fetch(base+'/api/exam/status')).json()).enabled,true);
  const payload={meta,rows,consent:true};
  assert.equal((await req(payload,'bad-token')).status,403);assert.equal((await req({...payload,consent:false})).status,400);assert.equal((await req({...payload,rows:[]})).status,400);assert.equal(calls,0);
  const ok=await req(payload);assert.equal(ok.status,200);assert.equal((await ok.json()).questions.length,10);
  mode='bad';assert.equal((await req(payload)).status,422);
  mode='error';assert.equal((await req(payload)).status,502);
  assert.equal((await req(payload)).status,429);assert.equal(calls,3);
  env.EXAM_AI_ENABLED='false';assert.equal((await req(payload)).status,503);
 }finally{server.close();}
});
test('server app route inherits same-origin/client guard and disabled default',async()=>{
 const {createApp}=await import('../server/app.js');
 const previous=process.env.EXAM_AI_ENABLED;process.env.EXAM_AI_ENABLED='false';
 const app=createApp({query:async()=>{throw Error('must not touch database');}});
 const srv=app.listen(0,'127.0.0.1');await once(srv,'listening');const base='http://127.0.0.1:'+srv.address().port;
 try{
  assert.equal((await (await fetch(base+'/api/exam/status')).json()).enabled,false);
  const opts={method:'POST',headers:{'Content-Type':'application/json'},body:'{}'};
  assert.equal((await fetch(base+'/api/exam/generate',opts)).status,403);
  assert.equal((await fetch(base+'/api/exam/generate',{...opts,headers:{...opts.headers,'x-school-client':'1'}})).status,503);
  assert.equal((await fetch(base+'/api/exam/generate',{...opts,headers:{...opts.headers,'x-school-client':'1',origin:'https://elsewhere.test'}})).status,403);
 }finally{srv.close();if(previous===undefined)delete process.env.EXAM_AI_ENABLED;else process.env.EXAM_AI_ENABLED=previous;}
});

test('bare topics generate provisional level-specific objectives and preserve explicit objective',()=>{
 const t=splitLines('Định dạng văn bản\nBảng biểu | Tạo bảng và định dạng');
 const m=autoMatrix(t,counts(10),[40,30,30]);
 assert.deepEqual(totals(m),{count:10,points:1000});
 assert.ok(m.filter(r=>r.topic==='Định dạng văn bản').every(r=>r.objective.includes('Định dạng văn bản')));
 assert.equal(new Set(m.filter(r=>r.topic==='Định dạng văn bản').map(r=>r.objective)).size,3);
 assert.ok(m.filter(r=>r.topic==='Bảng biểu').every(r=>r.objective==='Tạo bảng và định dạng'));
 assert.throws(()=>autoMatrix(splitLines('A\nB'),counts(1),[100,0,0]),/ít hơn số chủ đề/);
});
test('explicit auto score distributes exact 10 points between enabled types only',()=>{
 const c=autoScoreConfig({mcq:{count:30,points:0},tf:{count:0,points:0},short:{count:5,points:0},essay:{count:5,points:0}});
 assert.deepEqual(Object.values(c).map(r=>r.points),[750,0,125,125]);
 assert.deepEqual(totals(autoMatrix(splitLines('Word'),c,[40,30,30])),{count:40,points:1000});
});

test('30-question exact allocation must disclose unequal point weights',async()=>{
 const {scoringGroups,unequalScoreNote}=await import('../public/de-thi/core.mjs');
 const m=autoMatrix(splitLines('Word\nBảng biểu'),counts(30),[40,30,30]);
 assert.deepEqual(scoringGroups(m),[{type:'mcq',count:30,weights:[{points:33,count:20},{points:34,count:10}]}]);
 assert.match(unequalScoreNote(m),/20 câu × 0,33 đ.*10 câu × 0,34 đ/);
 assert.equal(unequalScoreNote(autoMatrix(topics,counts(40),[40,30,30])),'');
 for(let n=1;n<=80;n++){
  const r=autoMatrix(topics,counts(n),[40,30,30]);
  assert.equal(scoringGroups(r).flatMap(g=>g.weights).reduce((a,w)=>a+w.points*w.count,0),1000);
 }
 const q=slotsFor(m).map((slot,i)=>({...blankQuestion(slot),prompt:'Câu thử '+(i+1),options:['A','B','C','D'],answer:0,explanation:'Hướng dẫn thử'}));
 for(const kind of ['exam','key','matrix','spec'])assert.match(new TextDecoder().decode(docx(meta,m,q,kind)),/Điểm không đồng đều trong cùng dạng/);
});

test('topic catalogue covers every existing Class course, only verified high school subjects, with no duplicate titles',async()=>{
 const {topicCatalog}=await import('../public/de-thi/topic-catalog.mjs');
 const {subjectsForGrade}=await import('../src/curriculum/index.js');
 const {makeTopicCatalog}=await import('../scripts/build-exam-topics.mjs');
 assert.deepEqual(topicCatalog,makeTopicCatalog());
 for(let g=1;g<=9;g++)for(const s of Object.values(subjectsForGrade(g)))assert.ok(topicCatalog[g][s.name]?.topics.length);
 for(const subjects of Object.values(topicCatalog))for(const v of Object.values(subjects)){
  assert.equal(new Set(v.topics).size,v.topics.length);assert.ok(v.topics.every(t=>t.length<=160&&!t.includes('|')));
  for(const [t,o] of Object.entries(v.objectives||{})){assert.ok(v.topics.includes(t));assert.ok(o.length>0&&o.length<=350);}
 }
 assert.deepEqual(Object.keys(topicCatalog[12]).sort(),['Tin học','Toán'].sort());
 assert.ok(topicCatalog[12]['Toán'].topics.includes('Nguyên hàm, tích phân và ứng dụng'));
 assert.ok(topicCatalog[12]['Tin học'].topics.includes('Trang web với HTML'));
});

test('expanded bank fills 10 questions from default catalog for Tin 3 and Tin/Math 10–12',async()=>{
 const {topicCatalog}=await import('../public/de-thi/topic-catalog.mjs');
 const {expandedBank}=await import('../public/de-thi/expanded-bank.mjs');
 assert.equal(expandedBank.length,66);
 for(const [g,s] of [[3,'Tin học'],...[10,11,12].flatMap(g=>['Toán','Tin học'].map(s=>[g,s]))]){
  const entry=topicCatalog[g][s],m=autoMatrix(entry.topics.slice(0,3).map(topic=>({topic,objective:entry.objectives[topic]})),counts(),[40,30,30]);
  const r=fromBank(m,pilotBank,g,s);assert.equal(r.added,10);assert.deepEqual(r.shortages,{});assert.equal(readQuestions(r.questions,m).length,10);
 }
 for(const item of expandedBank){
  assert.ok(topicCatalog[item.grade][item.subject].topics.includes(item.topic));
  assert.ok(item.options.length===4&&new Set(item.options).size===4&&Number.isInteger(item.answer)&&item.answer>=0&&item.answer<4);
 }
});
test('bank fills only empty slots; reserves later stems and preserves incomplete edits',()=>{
 const old=slotsFor(rows).map(blankQuestion);
 old[1]=structuredClone(questions[0]);old[1].id=slotsFor(rows)[1].id;old[1].rowId=slotsFor(rows)[1].rowId;
 old[2].explanation='Giáo viên đang viết';
 const filled=fromBank(rows,pilotBank,5,'Toán',old);
 assert.equal(filled.added,8);assert.equal(filled.preserved,2);
 assert.deepEqual(filled.questions[1],old[1]);assert.deepEqual(filled.questions[2],old[2]);
 const prompts=filled.questions.map(q=>q.prompt).filter(Boolean);assert.equal(new Set(prompts).size,prompts.length);
 assert.equal(fromBank(rows,pilotBank,12,'Vật lí',old).preserved,2);
});

test('external AI missing prompt and gap import preserve existing questions and reject wrong slots',async()=>{
 const {missingSlots,mergeMissingQuestions}=await import('../public/de-thi/core.mjs');
 const old=slotsFor(rows).map(blankQuestion);old[0]=structuredClone(questions[0]);
 const gap=missingSlots(rows,old);assert.equal(gap.length,9);
 const prompt=promptFor(meta,rows,old),payload=JSON.parse(prompt.split('\n').at(-1));
 assert.equal(payload.slots.length,9);assert.deepEqual(payload.avoidDuplicatePrompts,[old[0].prompt]);
 const merged=mergeMissingQuestions(questions.slice(1),rows,old);
 assert.deepEqual(merged[0],old[0]);assert.equal(readQuestions(merged,rows).length,10);
 assert.throws(()=>mergeMissingQuestions(questions,rows,old));
 const bad=structuredClone(questions.slice(1));bad[0].prompt=old[0].prompt;
 assert.throws(()=>mergeMissingQuestions(bad,rows,old),/trùng nội dung/);
});
