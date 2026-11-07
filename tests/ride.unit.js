import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {nextRideMotion,rideAngles,rideGain} from '../src/ride-motion.js';
import {estimateServerClockOffset} from '../src/multiplayer.js';

test('ride clock synchronization excludes time spent processing a heartbeat on the server',()=>{
  // 25 ms in each direction and a server clock 20 ms ahead, with a slow database query.
  assert.equal(estimateServerClockOffset({serverReceivedAt:10045,serverTime:12045},10000,12050),20);
  assert.equal(estimateServerClockOffset({serverReceivedAt:10045,serverTime:10045},10000,10050),20);
});

test('rides ramp smoothly, pause, change strength and share one seesaw beam',()=>{
  const start=nextRideMotion(null,null,'swing-1',{playing:true,level:2},10000);
  assert.equal(rideGain(start,10000),0);assert.equal(rideGain(start,11000),.8);
  assert.equal(rideGain(start,10500),.4);
  assert.equal(nextRideMotion(start,'swing-1','swing-1',{playing:true,level:2},12000),start);
  const stronger=nextRideMotion(start,'swing-1','swing-1',{playing:true,level:3},12000);
  assert.equal(rideGain(stronger,12000),.8);assert.equal(rideGain(stronger,13000),1);
  const pause=nextRideMotion(stronger,'swing-1','swing-1',{playing:false,level:3},13500);
  assert.equal(rideGain(pause,13500),1);assert.equal(rideGain(pause,14500),0);
  const resumed=nextRideMotion(pause,'swing-1','swing-1',{playing:true,level:3},15000);
  assert.equal(rideGain(resumed,15000),0);assert.equal(rideGain(resumed,16000),1);
  assert.equal(nextRideMotion(start,'swing-1','bench-1-1',{},12000),null);
  assert.equal(nextRideMotion(start,'swing-1','swing-2',{},12000).from,0);
  const motion={playing:true,level:2,from:0,changedAt:0};
  const a={mode:'yard',activitySlot:'seesaw-1',activityMotion:motion};
  const b={mode:'yard',activitySlot:'seesaw-2',activityMotion:motion};
  const solo=rideAngles([a],100000).seesaw;
  assert.ok(Math.abs(solo)>.1);
  assert.ok(Math.abs(rideAngles([a,b],100000).seesaw)>Math.abs(solo));
  assert.equal(rideAngles([{...a,activityMotion:{...motion,playing:false}},b],100000).seesaw,solo);
  const idle=rideAngles([],100000);
  assert.ok(idle.swings.every(angle=>angle===0));assert.ok(idle.seesaw===0);
});

test('presence owns ride timing and synchronizes play/pause/strength without restarting every heartbeat',async t=>{
  const store=await createStore({url:'',localPath:':memory:'});
  const server=createApp(store).listen(0,'127.0.0.1');await once(server,'listening');
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));await store.close();});
  const base=`http://127.0.0.1:${server.address().port}/api`;
  async function presence(clientId,options={}){
    const response=await fetch(base+'/presence',{method:'POST',headers:{'Content-Type':'application/json','X-School-Client':'1'},
      body:JSON.stringify({clientId,name:clientId,mode:'yard',...options})});
    assert.equal(response.status,200);return response.json();
  }
  const first=await presence('rider-one',{activitySlot:'swing-1',activityPlaying:true,activityLevel:3,activityMotion:{from:99,changedAt:0}});
  const motion=first.self.activityMotion;
  assert.ok(first.serverTime>=first.serverReceivedAt);
  assert.equal(motion.playing,true);assert.equal(motion.level,3);assert.equal(motion.from,0);
  assert.ok(Math.abs(motion.changedAt-Date.now())<2000);
  const repeat=await presence('rider-one',{activitySlot:'swing-1',activityPlaying:true,activityLevel:3});
  assert.deepEqual(repeat.self.activityMotion,motion);
  assert.deepEqual((await presence('rider-observer')).others.find(p=>p.id==='rider-one').activityMotion,motion);
  const conflict=await presence('rider-two',{activitySlot:'swing-1'});
  assert.equal(conflict.activityError,'occupied');assert.equal(conflict.self.activityMotion,null);
  const paused=await presence('rider-one',{activitySlot:'swing-1',activityPlaying:false,activityLevel:3});
  assert.equal(paused.self.activityMotion.playing,false);
  const stopped=(await presence('rider-observer')).others.find(p=>p.id==='rider-one').activityMotion;
  assert.equal(rideGain(stopped,stopped.changedAt+1001),0);
  const sanitized=await presence('rider-one',{activitySlot:'swing-1',activityLevel:999});
  assert.equal(sanitized.self.activityMotion.level,2);
  assert.equal((await presence('rider-one',{activitySlot:'bench-1-1',activityPlaying:true})).self.activityMotion,null);
  assert.equal((await presence('rider-one',{mode:'class',activitySlot:'swing-1'})).self.activityMotion,null);
  for(const [id,slot] of [['rider-one','seesaw-1'],['rider-two','seesaw-2']]){
    const result=await presence(id,{activitySlot:slot});
    assert.equal(result.self.activityMotion.playing,true);
  }
  const riders=(await presence('rider-observer')).others.filter(p=>p.activitySlot?.startsWith('seesaw-'));
  assert.equal(riders.length,2);
  assert.ok(riders.every(p=>p.activityMotion.playing));
});
