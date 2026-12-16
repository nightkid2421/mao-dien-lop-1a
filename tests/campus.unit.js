import {test} from 'node:test';
import assert from 'node:assert/strict';
import {campusGroundHeight,campusTransfer,moveWithinCampus,campusWalkPath,SECONDARY_X} from '../src/campus-navigation.js';
import {restoreWorldState} from '../src/player-state.js';

test('school transfer requires leaving the gate and walking in the correct direction',()=>{
  for(const z of [-5,0,8,9.2,10.1])assert.equal(campusTransfer({x:14,z},'primary'),null);
  assert.equal(campusTransfer({x:-11,z:11.4},'primary'),null);
  assert.equal(campusTransfer({x:12,z:11.4},'primary'),null);
  const arrival=campusTransfer({x:13.3,z:11.4},'primary');
  assert.deepEqual(arrival,{school:'secondary',x:36,z:11.4});
  assert.equal(campusTransfer(arrival,'secondary'),null,'arrival must not immediately bounce back');
  assert.deepEqual(campusTransfer({x:22.7,z:11.4},'secondary'),{school:'primary',x:0,z:11.4});
});

test('both gates allow passage and fences stop sideways shortcuts',()=>{
  for(const [school,center] of [['primary',0],['secondary',SECONDARY_X]]){
    assert.deepEqual(moveWithinCampus({x:center,z:8.4},{x:center,z:8.7},school),{x:center,z:8.7});
    assert.deepEqual(moveWithinCampus({x:center+5,z:8.4},{x:center+5,z:8.7},school),{x:center+5,z:8.5});
    assert.deepEqual(moveWithinCampus({x:center+5,z:10.3},{x:center+5,z:10},school),{x:center+5,z:10.2});
    const path=campusWalkPath({x:center+5,z:0},{x:center+10,z:12},school);
    assert.deepEqual(path,[{x:center,z:8},{x:center,z:11.4},{x:center+10,z:12}]);
  }
});

test('saved secondary school positions and walking targets survive reload',()=>{
  const state=restoreWorldState({mode:'yard',position:[36,0,11.4],target:[37,0,4]},[]);
  assert.deepEqual(state.position,[36,0,11.4]);
  assert.deepEqual(state.target,[37,0,4]);
  assert.deepEqual(restoreWorldState(null,[]).position,[0,0,11]);
});

test('feet rest on the painted crossings and the raised classroom entrances',()=>{
  for(const x of [0, SECONDARY_X]){
    assert.equal(campusGroundHeight({x,z:11}),.103);
    assert.equal(campusGroundHeight({x,z:2}),.02);
  }
  assert.equal(campusGroundHeight({x:4.5,z:-5.8}),.25);
  assert.equal(campusGroundHeight({x:SECONDARY_X+4.5,z:-5.8}),.27);
});
