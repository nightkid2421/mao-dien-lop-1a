import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SpeechTimeline, speechDuration} from '../src/speech-state.js';

test('speech replaces each student’s previous message, ignores retries and expires on server time',()=>{
  let now=10000,elapsed=0;
  const timeline=new SpeechTimeline({now:()=>now,monotonicNow:()=>elapsed});
  timeline.setContext({identity:'An',mode:'yard',enabled:true});
  const message={id:'1',senderId:'student-one',mode:'yard',text:'Xin chào!',createdAt:now};
  assert.equal(timeline.push(message),true);
  assert.equal(timeline.active().size,1);
  const expiry=timeline.active().get('student-one').expiresAt;
  now+=100;elapsed+=100;
  assert.equal(timeline.push(message),false);
  assert.equal(timeline.active().get('student-one').expiresAt,expiry);
  assert.equal(timeline.push({...message,id:'2',text:'Cùng chơi nhé!',createdAt:now}),true);
  assert.equal(timeline.active().size,1);
  assert.equal(timeline.active().get('student-one').message.text,'Cùng chơi nhé!');
  assert.equal(timeline.push(message),false);
  assert.equal(timeline.push({...message,id:'3',senderId:'student-two',createdAt:now}),true);
  assert.equal(timeline.active().size,2);
  now+=12001;elapsed+=12001;
  assert.equal(timeline.active().size,0);
  assert.equal(timeline.push(message),false);
  assert.ok(speechDuration('Hi')>=6000);
  assert.equal(speechDuration('a'.repeat(200)),12000);
});

test('speech does not replay history or follow a student across room/profile changes',()=>{
  let now=50000,elapsed=0;
  const timeline=new SpeechTimeline({now:()=>now,monotonicNow:()=>elapsed});
  timeline.setContext({identity:'An',mode:'yard',enabled:true});
  const message={id:'1',senderId:'student-one',mode:'yard',text:'Xin chào!',createdAt:now};
  assert.equal(timeline.push({...message,createdAt:now-4000}),false);
  assert.equal(timeline.push(message),true);
  timeline.setContext({identity:'An',mode:'class',enabled:true});
  assert.equal(timeline.active().size,0);
  assert.equal(timeline.push(message),false);
  assert.equal(timeline.push({...message,id:'2',mode:'class'}),true);
  timeline.setContext({identity:'Bình',mode:'class',enabled:true});
  assert.equal(timeline.active().size,0);
  timeline.setContext({identity:'Bình',mode:'class',enabled:false});
  assert.equal(timeline.push({...message,id:'3',mode:'class'}),false);
  // Learning a large server clock offset must not suppress new messages for that session.
  timeline.setContext({identity:'Bình',mode:'class',enabled:true});
  now+=100000;
  assert.equal(timeline.push({...message,id:'4',mode:'class',createdAt:now}),true);
});
