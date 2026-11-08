import {test} from 'node:test';import assert from 'node:assert/strict';import {once} from 'node:events';
import {normalizeAvatar,validateAvatar} from '../src/avatar-config.js';import {createStore} from '../server/store.js';import {createApp} from '../server/app.js';
test('old appearance defaults and independent outfit choices',()=>{assert.equal(normalizeAvatar(null).style,'boy');assert.equal(normalizeAvatar({style:'girl'}).hair,'ponytail');assert.equal(validateAvatar({style:'girl',outfit:'pants'}).outfit,'pants');assert.throws(()=>validateAvatar({hair:'untrusted'}));assert.throws(()=>validateAvatar({skin:'warm',extra:true}));});
test('appearance persists across sessions, preserves learning and is authoritative in presence',async t=>{
 const store=await createStore({url:'',localPath:':memory:'});const server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');t.after(async()=>{await new Promise(r=>server.close(r));await store.close();});const base=`http://127.0.0.1:${server.address().port}/api`;
 const request=async(path,body,cookie)=>{const r=await fetch(base+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-School-Client':'1',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]};};
 const a=await request('/auth/register',{username:'avatar_test',password:'test-password-123',name:'Lan',avatar:{style:'girl'}});assert.equal(a.status,200);assert.equal(a.data.player.avatar.outfit,'skirt');
 const b=await request('/auth/login',{username:'avatar_test',password:'test-password-123'});const avatar={style:'girl',hair:'braids',skin:'tan',outfit:'pants',scarf:true};
 const updated=await request('/avatar',{revision:a.data.revision,avatar,color:'#567890'},a.cookie);assert.equal(updated.status,200);assert.deepEqual(updated.data.state,a.data.state);assert.deepEqual(updated.data.player.avatar,avatar);
 assert.equal((await request('/avatar',{revision:0,avatar},b.cookie)).status,409);
 const me=await request('/auth/me',null,b.cookie);assert.deepEqual(me.data.player.avatar,avatar);
 assert.equal((await request('/avatar',{revision:me.data.revision,avatar:{hair:'bad'}},b.cookie)).status,400);assert.equal((await request('/avatar',{revision:me.data.revision,avatar,color:['#567890']},b.cookie)).status,400);assert.equal((await request('/avatar',{avatar})).status,401);
 await request('/presence',{clientId:'avatar-client-1',mode:'yard',x:0,y:0,z:0,rot:0,avatar:{style:'boy'}},a.cookie);
 const other=await request('/presence',{clientId:'avatar-client-2',mode:'yard',x:1,y:0,z:0,rot:0,name:'Guest',avatar:{style:'boy'}});assert.deepEqual(other.data.others[0].avatar,avatar);
});
