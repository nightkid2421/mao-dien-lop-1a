import {test} from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import * as THREE from 'three';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {buildPlayground} from '../src/playground.js';
import {playgroundSlots} from '../src/playground-state.js';

test('shared playground anchors carry avatars with moving seats and restore standing limbs', () => {
  const yard = new THREE.Group();
  const playground = buildPlayground(yard, () => {});
  const avatar = new THREE.Group();
  for (let i = 0; i < 9; i++) avatar.add(new THREE.Object3D());
  yard.add(avatar);
  yard.updateMatrixWorld(true);
  assert.equal(playground.slots.size, 12);
  for (const slot of playgroundSlots) {
    const riders=[{mode:'yard',activitySlot:slot.id,activityMotion:{playing:true,level:2,from:0,changedAt:0}}];
    playground.update(100,riders);
    assert.equal(playground.applyPose(avatar, slot.id), true);
    const initial = avatar.position.clone();
    const anchor = playground.slots.get(slot.id).anchor;
    assert.ok(initial.distanceTo(anchor.getWorldPosition(new THREE.Vector3())) < 1e-8);
    playground.update(101,riders);
    playground.applyPose(avatar, slot.id);
    if (slot.type !== 'bench') assert.ok(initial.distanceTo(avatar.position) > .01);
    assert.ok(avatar.position.toArray().every(Number.isFinite));
    playground.resetPose(avatar);
    assert.equal(avatar.children[3].position.y, .3);
    assert.equal(avatar.children[3].rotation.x, 0);
    assert.equal(avatar.children[5].position.z, .07);
    assert.equal(avatar.rotation.x, 0);
  }
});

test('presence arbitrates simultaneous playground claims, releases and expired occupants', async t => {
  const store = await createStore({url: '', localPath: ':memory:'});
  const server = createApp(store).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => { await new Promise(resolve => server.close(resolve)); await store.close(); });
  const base = `http://127.0.0.1:${server.address().port}/api`;
  async function presence(id, activitySlot, mode = 'yard') {
    const response = await fetch(`${base}/presence`, {method: 'POST', headers: {'Content-Type':'application/json','X-School-Client':'1'},
      body: JSON.stringify({clientId:id, activitySlot, mode, x:0, y:0, z:0, name:id})});
    assert.equal(response.status, 200);
    return response.json();
  }
  for (const id of ['swing-1', 'seesaw-2', 'bench-3-1']) {
    const results = await Promise.all([presence('student-one', id), presence('student-two', id)]);
    assert.equal(results.filter(r => r.self.activitySlot === id).length, 1);
    assert.equal(results.filter(r => r.activityError === 'occupied').length, 1);
    const winner = results[0].self.activitySlot === id ? 'student-one' : 'student-two';
    const loser = winner === 'student-one' ? 'student-two' : 'student-one';
    const observer = await presence('student-observer', null);
    assert.equal(observer.others.find(p => p.id === winner).activitySlot, id);
    assert.ok(Math.abs(observer.serverTime - Date.now()) < 1000);
    // A heartbeat with no activity releases the claim immediately.
    await presence(winner, null);
    assert.equal((await presence(loser, id)).self.activitySlot, id);
    await presence(loser, null);
  }
  assert.equal((await presence('student-one', 'not-a-slot')).self.activitySlot, null);
  assert.equal((await presence('student-one', 'swing-1', 'class')).self.activitySlot, null);
  await presence('student-one', 'swing-1');
  await store.query('UPDATE presence SET updated_at=$1 WHERE id=$2', [Date.now() - 7000, 'student-one']);
  assert.equal((await presence('student-two', 'swing-1')).self.activitySlot, 'swing-1');
  await fetch(`${base}/presence/leave`, {method:'POST',headers:{'Content-Type':'application/json','X-School-Client':'1'},body:JSON.stringify({clientId:'student-two'})});
  assert.equal((await presence('student-one', 'swing-1')).self.activitySlot, 'swing-1');
  // Different seats on the same piece of equipment can be occupied together.
  assert.equal((await presence('student-two', 'swing-2')).self.activitySlot, 'swing-2');
  const result = await presence('student-observer', null);
  assert.equal(result.others.filter(p => p.activitySlot?.startsWith('swing-')).length, 2);
});
