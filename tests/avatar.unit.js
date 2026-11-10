import {test} from 'node:test';import assert from 'node:assert/strict';import {once} from 'node:events';
import {normalizeAvatar,validateAvatar} from '../src/avatar-config.js';import {createStore} from '../server/store.js';import {createApp} from '../server/app.js';
test('old appearance defaults and independent outfit choices',()=>{assert.equal(normalizeAvatar(null).style,'boy');assert.equal(normalizeAvatar({style:'girl'}).hair,'pigtails');assert.equal(validateAvatar({style:'girl',outfit:'pants'}).outfit,'pants');assert.throws(()=>validateAvatar({hair:'untrusted'}));assert.throws(()=>validateAvatar({skin:'warm',extra:true}));});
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

test('human facial details share the selected skin and reduced motion restores a neutral pose',async()=>{
 const THREE=await import('three');
 const {sculptHead,addHumanFace,addForearmAndHand,animateHumanDetails}=await import('../src/avatar-anatomy.js');
 const avatar=new THREE.Group(),torso=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial());avatar.add(torso);
 const skin=new THREE.MeshStandardMaterial({color:'#edc4a5'}),head=new THREE.Mesh(sculptHead(),skin);avatar.add(head);addHumanFace(head);
 const arm=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial());avatar.add(arm);addForearmAndHand(arm,skin,-1);
 skin.color.set('#956749');
 assert.equal(head.geometry.morphAttributes.position[0].count,head.geometry.attributes.position.count);
 assert.ok(head.geometry.morphAttributes.position[0].array.some(v=>Math.abs(v)>0));
 assert.equal(arm.getObjectByName('forearm-and-fingers').material,skin);
 assert.equal(arm.getObjectByName('forearm-and-fingers').geometry.attributes.color.count,arm.getObjectByName('forearm-and-fingers').geometry.attributes.position.count);
 avatar.userData.blinkPhase=0;animateHumanDetails(avatar,.075);
 assert.ok(head.morphTargetInfluences[0]>.9);
 animateHumanDetails(avatar,.075,true);
 assert.equal(head.morphTargetInfluences[0],0);assert.equal(torso.scale.y,1);
 avatar.traverse(mesh=>{if(mesh.geometry){for(const value of mesh.geometry.attributes.position.array)assert.ok(Number.isFinite(value));}});
 // Ordinary scene serialization must remain valid after adding animated facial parts.
 assert.doesNotThrow(()=>JSON.stringify(avatar.toJSON()));
});

test('reference schoolchildren keep body anchors, independent appearance and accessory visibility',async()=>{
 const THREE=await import('three');
 const {buildReferenceAvatar,updateReferenceAvatar}=await import('../src/reference-avatar.js');
 const {animateHumanDetails}=await import('../src/avatar-anatomy.js');
 function create(){const g=new THREE.Group();for(let i=0;i<12;i++)g.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial()));const parts=[...g.children];buildReferenceAvatar(g);assert.deepEqual(g.children.slice(0,12),parts);return g;}
 const girl=create(),boy=create();updateReferenceAvatar(girl,{style:'girl'},'#db9bb6');updateReferenceAvatar(boy,{style:'boy'},'#3d517a');
 assert.equal(girl.userData.avatar.hair,'pigtails');assert.ok(girl.getObjectByName('reference-pink-bows'));
 assert.equal(girl.getObjectByName('reference-skirt').visible,true);assert.equal(girl.children[3].getObjectByName('reference-shorts').visible,false);
 assert.equal(boy.getObjectByName('reference-skirt').visible,false);assert.equal(boy.children[3].getObjectByName('reference-shorts').visible,true);
 const originalBoySkin=boy.children[1].material.color.getHex();
 updateReferenceAvatar(girl,{style:'girl',hair:'short',skin:'deep',outfit:'pants',scarf:false},'#123456');
 assert.equal(girl.getObjectByName('reference-skirt').visible,false);assert.equal(girl.children[9].visible,false);assert.equal(girl.getObjectByName('reference-pink-bows'),undefined);
 assert.equal(girl.children[10].material.color.getHexString(),'123456');assert.equal(boy.children[1].material.color.getHex(),originalBoySkin);
 girl.userData.blinkPhase=0;animateHumanDetails(girl,.08);assert.ok(girl.getObjectByName('reference-eyes').scale.y<.1);animateHumanDetails(girl,.08,true);assert.equal(girl.getObjectByName('reference-eyes').scale.y,1);
 girl.traverse(m=>{if(m.geometry)for(const v of m.geometry.attributes.position.array)assert.ok(Number.isFinite(v));});
 assert.doesNotThrow(()=>JSON.stringify(girl.toJSON()));
});

test('grade 1 to 5 progression adjusts proportions, wristwatches and grade-specific accessories',async()=>{
 const THREE=await import('three');
 const {buildReferenceAvatar,updateReferenceAvatar}=await import('../src/reference-avatar.js');
 const {validateAvatar,normalizeAvatar}=await import('../src/avatar-config.js');
 assert.equal(validateAvatar({grade:1}).grade,1);
 assert.equal(validateAvatar({grade:5}).grade,5);
 assert.throws(()=>validateAvatar({grade:0}));
 assert.throws(()=>validateAvatar({grade:6}));
 assert.throws(()=>validateAvatar({grade:'bad'}));
 function create(){const g=new THREE.Group();for(let i=0;i<12;i++)g.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial()));buildReferenceAvatar(g);return g;}
 const boy=create();
 updateReferenceAvatar(boy,{style:'boy',grade:1});
 assert.equal(boy.children[7].getObjectByName('reference-wristwatch').visible,false);
 updateReferenceAvatar(boy,{style:'boy',grade:3});
 assert.equal(boy.children[7].getObjectByName('reference-wristwatch').visible,true);
 assert.ok(boy.scale.x>1.0);
 const girl=create();
 updateReferenceAvatar(girl,{style:'girl',hair:'ponytail',grade:2});
 assert.ok(girl.getObjectByName('reference-ponytail-bow'));
 updateReferenceAvatar(girl,{style:'girl',hair:'ponytail',grade:5});
 assert.ok(girl.getObjectByName('reference-ponytail-bow'));
 assert.ok(girl.scale.x>1.05);
});

