import {test} from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {once} from 'node:events';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';

test('chat uses connected identities, isolates rooms, protects presence and deduplicates retries', async t => {
  const store = await createStore({url:'',localPath:':memory:'});
  const server = createApp(store).listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));await store.close();});
  const base = `http://127.0.0.1:${server.address().port}/api`;
  const one = {clientId:'chat-student-one',chatToken:'a'.repeat(40),name:'Bé An',color:'#ed9b57',mode:'yard'};
  const two = {clientId:'chat-student-two',chatToken:'b'.repeat(40),name:'Bé Bình',mode:'yard'};
  const three = {clientId:'chat-student-three',chatToken:'c'.repeat(40),name:'Bé Chi',mode:'class'};
  async function post(path,body){const res=await fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json','X-School-Client':'1'},body:JSON.stringify(body)});return {status:res.status,data:await res.json()};}
  const heartbeat = student=>post('/presence',student);
  const message = (student,text,requestId=randomUUID())=>post('/chat',{...student,text,requestId,name:'Tên giả mạo'});
  for(const student of [one,two,three])assert.equal((await heartbeat(student)).status,200);
  assert.equal((await message({...one,chatToken:two.chatToken},'Giả danh')).status,403);
  assert.equal((await heartbeat({...one,chatToken:two.chatToken,name:'Tên giả'})).status,403);
  // A public client ID cannot be used to disconnect another student.
  await post('/presence/leave',{clientId:one.clientId,chatToken:two.chatToken});
  assert.equal((await heartbeat(two)).data.others.find(p=>p.id===one.clientId).name,'Bé An');
  const requestId=randomUUID();
  const first=await message(one,'Xin chào  các bạn!',requestId);
  assert.equal(first.status,200);assert.equal(first.data.message.name,'Bé An');
  assert.equal(first.data.message.text,'Xin chào các bạn!');
  const retry=await message(one,'Xin chào  các bạn!',requestId);
  assert.equal(retry.status,200);assert.equal(retry.data.message.id,first.data.message.id);
  assert.equal((await message(one,'Đổi nội dung',requestId)).status,409);
  assert.equal((await message(one,'Gửi quá nhanh')).status,429);
  const yard=(await heartbeat(two)).data;
  assert.deepEqual(yard.chat.messages.map(m=>m.text),['Xin chào các bạn!']);
  assert.deepEqual((await heartbeat({...two,chatKnownIds:[first.data.message.id]})).data.chat.messages,[]);
  // Omitting an ID re-delivers a message after an interrupted response.
  assert.equal((await heartbeat({...two,chatKnownIds:[]})).data.chat.messages[0].id,first.data.message.id);
  assert.ok(!JSON.stringify(yard).includes(one.chatToken));
  assert.ok(!JSON.stringify(yard).includes('chat_token_hash'));
  assert.equal((await heartbeat(three)).data.chat.messages.length,0);
  // The server checks the room against presence instead of accepting an arbitrary channel.
  assert.equal((await message({...one,mode:'class'},'Gửi nhầm phòng')).status,409);
  assert.equal((await message(three,'Chào lớp học')).status,200);
  assert.equal((await heartbeat(two)).data.chat.messages.length,1);
  two.mode='class';
  assert.deepEqual((await heartbeat(two)).data.chat.messages.map(m=>m.text),['Chào lớp học']);
  assert.equal((await message(two,' ')).status,400);
  assert.equal((await message(two,'a'.repeat(201))).status,400);
  assert.equal((await message(two,'\u0000\u0001')).status,400);
  const markup='<img src=x onerror="window.chatInjected=true">';
  assert.equal((await message(two,markup)).data.message.text,markup);
  // Concurrent distinct sends from one student cannot bypass the cooldown.
  await store.query('UPDATE chat_messages SET created_at=$1 WHERE sender_id=$2',[Date.now()-2000,two.clientId]);
  const simultaneous=await Promise.all([message(two,'Lời nhắn 1'),message(two,'Lời nhắn 2')]);
  assert.deepEqual(simultaneous.map(r=>r.status).sort(),[200,429]);
  // Room snapshots and cleanup respect the one-hour retention window.
  await store.query('UPDATE chat_messages SET created_at=$1',[Date.now()-3600001]);
  assert.deepEqual((await heartbeat(three)).data.chat.messages,[]);
  assert.equal((await message(three,'Giờ học mới')).status,200);
  assert.equal(Number((await store.query('SELECT COUNT(*) AS n FROM chat_messages')).rows[0].n),1);
  await store.query('UPDATE presence SET updated_at=$1 WHERE id=$2',[Date.now()-7000,two.clientId]);
  assert.equal((await message(two,'Đã ngắt kết nối')).status,409);
  await post('/presence/leave',{clientId:one.clientId,chatToken:one.chatToken});
  assert.equal((await message(one,'Đã rời trường')).status,403);
});
