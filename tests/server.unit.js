import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {randomBytes} from 'node:crypto';
import {createStore} from '../server/store.js';
import {MATH_VERSION} from '../src/math-curriculum.js';
import {createApp} from '../server/app.js';

test('accounts synchronize across clients; server owns scores, sessions and revisions',async t=>{
 const adminSecret=randomBytes(32).toString('hex');
 const store=await createStore({url:'',localPath:':memory:'});const server=createApp(store,{adminSecret}).listen(0,'127.0.0.1');await once(server,'listening');
 t.after(async()=>{await new Promise(resolve=>server.close(resolve));await store.close();});
 const base='http://127.0.0.1:'+server.address().port;
 async function request(path,{cookie,method='GET',body,origin}={}){const response=await fetch(base+'/api'+path,{method,headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{}),...(origin?{Origin:origin}:{})},...(body?{body:JSON.stringify(body)}:{})});return {status:response.status,data:await response.json(),cookie:response.headers.get('set-cookie')?.split(';')[0]};}
 assert.equal((await request('/leaderboard')).status,401);
 const registered=await request('/auth/register',{method:'POST',body:{username:'student_a',password:'test-password-123',name:'Minh Anh',color:'#789cc5'}});
 assert.equal(registered.status,200);assert.ok(registered.cookie);assert.equal(registered.data.state.score,0);
 assert.equal(registered.data.player.password_hash,undefined);
 const a=registered.cookie;
 assert.equal((await request('/auth/login',{method:'POST',body:{username:'student_a',password:'wrong-password'}})).status,401);
 const second=await request('/auth/login',{method:'POST',body:{username:'student_a',password:'test-password-123'}});const b=second.cookie;
 const world={mode:'class',seated:true,seatNumber:40,position:[0,0,0],rotation:0,chooseSubject:false};
 const saved=await request('/state',{method:'PUT',cookie:a,body:{revision:0,world,score:9999,color:'#659c87'}});
 assert.equal(saved.status,200);assert.equal(saved.data.state.score,0);assert.equal(saved.data.state.world.seatNumber,40);
 let current=(await request('/auth/me',{cookie:b})).data;
 assert.equal(current.player.color,'#659c87');assert.equal(current.state.world.seated,true);assert.equal(current.state.world.position[0],6.475);
 const stale=await request('/state',{cookie:b,method:'PUT',body:{revision:0,world:{mode:'yard'}}});assert.equal(stale.status,409);assert.equal(stale.data.latest.revision,1);
 const submit=async(index,answer,requestId)=>request('/answer',{cookie:b,method:'POST',body:{revision:current.revision,subject:current.state.subject,level:current.state.subjects[current.state.subject].level,curriculumVersion:MATH_VERSION,index,answer,requestId}});
 let result=await submit(0,'99','incorrect-request-0001');assert.equal(result.data.result.delta,-1);current=result.data;
 const repeat=await submit(0,'99','incorrect-request-0001');assert.equal(repeat.data.state.score,-1);assert.equal(repeat.data.revision,current.revision);
 for(let index=0;index<10;index++){result=await submit(index,current.state.subjects.math.tasks[index].answer,'correct-request-000'+index);assert.equal(result.status,200);current=result.data;}
 assert.equal(current.state.score,9);
 result=await submit(0,'3','correct-request-again');assert.equal(result.data.result.delta,0);current=result.data;
 const advanced=await request('/next-lesson',{cookie:b,method:'POST',body:{revision:current.revision,curriculumVersion:MATH_VERSION}});assert.equal(advanced.data.state.subjects.math.level,2);assert.equal(advanced.data.state.score,9);current=advanced.data;
 const switched=await request('/subject',{cookie:b,method:'POST',body:{revision:current.revision,subject:'english'}});assert.equal(switched.data.state.subject,'english');assert.equal(switched.data.state.subjects.math.level,2);
 const refreshed=(await request('/auth/me',{cookie:a})).data;assert.equal(refreshed.state.subject,'english');assert.equal(refreshed.state.score,9);
 await request('/auth/register',{method:'POST',body:{username:'student_b',password:'test-password-456',name:'Minh Anh'}});
 const ranking=await request('/leaderboard',{cookie:a});assert.equal(ranking.data.total,2);assert.equal(ranking.data.players[0].id,registered.data.player.id);assert.equal(ranking.data.players[0].score,9);assert.equal(ranking.data.players[0].username,undefined);
 assert.equal((await request('/state',{cookie:a,method:'PUT',origin:'https://evil.example',body:{revision:99}})).status,403);
 await request('/auth/logout',{cookie:a,method:'POST',body:{}});
 assert.equal((await request('/auth/me',{cookie:a})).status,401);
 assert.equal((await request('/auth/me',{cookie:b})).status,200);

 const p1=await request('/presence',{method:'POST',body:{clientId:'client-unit-1',mode:'yard',x:1.5,y:0,z:2.5,rot:0.5,name:'Bé Lan',color:'#ff5500'}});
 assert.equal(p1.status,200);assert.equal(p1.data.others.length,0);

 const p2=await request('/presence',{method:'POST',body:{clientId:'client-unit-2',mode:'yard',x:-2,y:0,z:4,rot:1.2,name:'Bé Minh',color:'#00aa55'}});
 assert.equal(p2.status,200);assert.equal(p2.data.others.length,1);
 assert.equal(p2.data.others[0].id,'client-unit-1');assert.equal(p2.data.others[0].name,'Bé Lan');assert.equal(p2.data.others[0].color,'#ff5500');

 const p1Again=await request('/presence',{method:'POST',body:{clientId:'client-unit-1',mode:'yard',x:2,y:0,z:2.5,rot:0.5,name:'Bé Lan',color:'#ff5500'}});
 assert.equal(p1Again.data.others.length,1);assert.equal(p1Again.data.others[0].id,'client-unit-2');assert.equal(p1Again.data.others[0].name,'Bé Minh');

 await request('/presence/leave',{method:'POST',body:{clientId:'client-unit-2'}});
 const p1AfterLeave=await request('/presence',{method:'POST',body:{clientId:'client-unit-1',mode:'yard',x:2,y:0,z:2.5,rot:0.5,name:'Bé Lan',color:'#ff5500'}});
 assert.equal(p1AfterLeave.data.others.length,0);

 const delForbidden=await request('/admin/remove-player',{method:'POST',body:{secret:'wrong-secret',name:'student_b'}});
 assert.equal(delForbidden.status,403);
 const delAdmin=await request('/admin/remove-player',{method:'POST',body:{secret:adminSecret,name:'student_b'}});
 assert.equal(delAdmin.status,200);
 assert.equal(delAdmin.data.deleted.length,1);
 assert.equal(delAdmin.data.deleted[0].username,'student_b');

 const delSelf=await request('/auth/delete-account',{cookie:b,method:'POST',body:{}});
 assert.equal(delSelf.status,200);
 assert.equal((await request('/auth/me',{cookie:b})).status,401);

 // Password change tests
 const pwUser=await request('/auth/register',{method:'POST',body:{username:'student_pw',password:'initialPass123',name:'Học Sinh PW'}});
 assert.equal(pwUser.status,200);
 const pwCookie=pwUser.cookie;

 // Fail on wrong old password
 const wrongOld=await request('/auth/change-password',{cookie:pwCookie,method:'POST',body:{oldPassword:'wrongPass123',newPassword:'newPassword456'}});
 assert.equal(wrongOld.status,401);

 // Fail on same password
 const samePw=await request('/auth/change-password',{cookie:pwCookie,method:'POST',body:{oldPassword:'initialPass123',newPassword:'initialPass123'}});
 assert.equal(samePw.status,400);

 // Fail on short password
 const shortPw=await request('/auth/change-password',{cookie:pwCookie,method:'POST',body:{oldPassword:'initialPass123',newPassword:'short'}});
 assert.equal(shortPw.status,400);

 // Success while logged in
 const changeSuccess=await request('/auth/change-password',{cookie:pwCookie,method:'POST',body:{oldPassword:'initialPass123',newPassword:'newPassword456'}});
 assert.equal(changeSuccess.status,200);

 // Log in with new password
 const loginNew=await request('/auth/login',{method:'POST',body:{username:'student_pw',password:'newPassword456'}});
 assert.equal(loginNew.status,200);

 // Success unauthenticated (from login screen)
 const changeFromLogin=await request('/auth/change-password',{method:'POST',body:{username:'student_pw',oldPassword:'newPassword456',newPassword:'anotherPass789'}});
 assert.equal(changeFromLogin.status,200);

 // Admin reset password
 const adminReset=await request('/admin/reset-password',{method:'POST',body:{secret:adminSecret,username:'student_pw',newPassword:'adminSetPass999'}});
 assert.equal(adminReset.status,200);
 assert.equal(adminReset.data.player.username,'student_pw');

 const loginAdminReset=await request('/auth/login',{method:'POST',body:{username:'student_pw',password:'adminSetPass999'}});
 assert.equal(loginAdminReset.status,200);

 // Admin set score
 const badScoreAuth=await request('/admin/set-score',{method:'POST',body:{secret:'wrong',username:'student_pw',score:502}});
 assert.equal(badScoreAuth.status,403);
 const badScoreVal=await request('/admin/set-score',{method:'POST',body:{secret:adminSecret,username:'student_pw',score:'502'}});
 assert.equal(badScoreVal.status,400);
 const setScore=await request('/admin/set-score',{method:'POST',body:{secret:adminSecret,username:'student_pw',score:502}});
 assert.equal(setScore.status,200);
 assert.equal(setScore.data.player.previousScore,0);
 assert.equal(setScore.data.player.score,502);
 const meAfterScore=await request('/auth/me',{cookie:loginAdminReset.cookie});
 assert.equal(meAfterScore.data.state.score,502);
});


test('admin mutations deny access before touching storage when configuration is disabled',async t=>{
 const original=process.env.ADMIN_SECRET;
 delete process.env.ADMIN_SECRET;
 t.after(()=>{
  if(original===undefined)delete process.env.ADMIN_SECRET;
  else process.env.ADMIN_SECRET=original;
 });
 for(const [label,options] of [['unset',undefined],['empty',{adminSecret:''}],['blank',{adminSecret:'   '}]]) {
  await t.test(label,async sub=>{
   let access=0;
   const store={query(){access++;throw new Error('Unexpected storage access');},transaction(){access++;throw new Error('Unexpected storage access');}};
   const server=createApp(store,options).listen(0,'127.0.0.1');
   sub.after(()=>new Promise((resolve,reject)=>server.close(err=>err?reject(err):resolve())));
   await once(server,'listening');
   for(const path of ['remove-player','reset-password','set-score']){
    const response=await fetch(`http://127.0.0.1:${server.address().port}/api/admin/${path}`,{
     method:'POST',headers:{'Content-Type':'application/json','X-School-Client':'1'},
     body:JSON.stringify({secret:randomBytes(32).toString('hex')})
    });
    assert.equal(response.status,403);
    await response.json();
   }
   assert.equal(access,0);
  });
 }
});
