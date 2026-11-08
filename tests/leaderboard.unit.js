import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rankPlayers,readPlayers,progressKey} from '../src/leaderboard.js';
import {subjects,buildLesson,normalizeAnswer} from '../src/subjects.js';
import {subjectsForGrade} from '../src/curriculum/index.js';
import {restoreWorldState} from '../src/player-state.js';

test('restores safe positions and validates seat and destination data',()=>{
  const seats=[{n:40,x:6.475,z:5.15}];
  assert.deepEqual(restoreWorldState(null,seats).position,[0,0,11]);
  const seated=restoreWorldState({mode:'class',seated:true,seatNumber:40,position:[999,9,999]},seats);
  assert.equal(seated.seated,true);
  assert.deepEqual(seated.position,[6.475,-.15,5.15]);
  const invalid=restoreWorldState({mode:'yard',seated:true,seatNumber:40,position:[999,0,-999],target:[NaN,0,1]},seats);
  assert.equal(invalid.seated,false);
  assert.equal(invalid.seatNumber,null);
  assert.deepEqual(invalid.position,[11,0,-5.3]);
  assert.equal(invalid.target,null);
});

test('every subject has answerable exercises at each stage',()=>{
  for(const subject of Object.keys(subjectsForGrade(1)))for(const level of [1,2,3,4,20]){
    const tasks=buildLesson(subject,level);
    assert.equal(tasks.length,10);
    assert.ok(new Set(tasks.map(t=>t.prompt)).size>=2);
    for(const task of tasks){
      assert.ok(task.prompt&&task.hint&&task.answer);
      assert.equal(task.solved,false);
      if(task.options)assert.ok(task.options.includes(task.answer));
      else if(Number.isInteger(task.a))assert.equal(Number(task.answer),task.operation==='−'?task.a-task.b:task.a+task.b);
    }
  }
  assert.equal(normalizeAnswer('  MÈO '),normalizeAnswer('mèo'));
});

test('ranks actual totals, including ties and negative scores, without mutating input',()=>{
  const players=[{name:'An',score:-1},{name:'Bình',score:3},{name:'Chi',score:3},{name:'Dũng',score:0}];
  const ranked=rankPlayers(players);
  assert.deepEqual(ranked.map(p=>[p.score,p.rank]),[[3,1],[3,1],[0,3],[-1,4]]);
  assert.equal(players[0].name,'An');
});
test('ignores invalid stored data and normalizes Vietnamese profile names',()=>{
  assert.deepEqual(readPlayers({getItem:()=>'{bad'}),[]);
  assert.deepEqual(readPlayers({getItem:()=>'[{"name":"An","score":"10","level":1}]'}),[]);
  assert.equal(progressKey('  Ánh  '),progressKey('Ánh'));
});
