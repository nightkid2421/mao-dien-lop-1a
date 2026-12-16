import {test} from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
import {detailedBox,batchStaticMeshes} from '../src/graphics-assets.js';
test('static furniture batching reduces rendering objects and keeps seat raycasts at their original positions',()=>{
 const scene=new THREE.Scene(),room=new THREE.Group();room.position.set(2,0,-1);scene.add(room);const targets=[];
 for(let i=0;i<5;i++){const part=new THREE.Mesh(detailedBox(1.35,.12,.78),new THREE.MeshStandardMaterial({color:'#cfa472'}));part.position.set(i*2,1,-3);part.userData.seat=i+1;room.add(part);targets.push(part);}
 scene.updateMatrixWorld(true);const ray=new THREE.Raycaster(new THREE.Vector3(6,4,-4),new THREE.Vector3(0,-1,0));const before=ray.intersectObjects(targets)[0];assert.equal(before.object.userData.seat,3);
 const saved=batchStaticMeshes(room,{keepRaycasts:true});scene.updateMatrixWorld(true);const after=ray.intersectObjects(targets)[0];assert.equal(after.object.userData.seat,3);assert.ok(after.point.distanceTo(before.point)<1e-6);assert.equal(saved,4);assert.equal(targets.every(p=>!p.visible),true);
 const batch=room.children.find(p=>p.isInstancedMesh);assert.equal(batch.count,5);const matrix=new THREE.Matrix4();batch.getMatrixAt(2,matrix);assert.ok(new THREE.Vector3().setFromMatrixPosition(matrix).distanceTo(targets[2].position)<1e-6);
});
test('batching preserves interactive and animated objects and material differences',()=>{
 const root=new THREE.Group(),interactive=new THREE.Group();interactive.name='school-playground';root.add(interactive);
 for(let i=0;i<4;i++)interactive.add(new THREE.Mesh(detailedBox(1,1,1),new THREE.MeshStandardMaterial({color:'red'})));
 const flag=new THREE.Mesh(detailedBox(1,1,1),new THREE.MeshStandardMaterial());flag.userData.isFlag=true;root.add(flag);
 const plates=Array.from({length:3},()=>new THREE.Mesh(detailedBox(1,.1,1),new THREE.MeshStandardMaterial({color:'green',transparent:true,opacity:.08})));root.add(...plates);
 assert.equal(batchStaticMeshes(root,{exclude:n=>n===interactive}),0);assert.equal(interactive.children.length,4);assert.ok(flag.parent);plates[0].material.color.set('yellow');assert.notEqual(plates[0].material.color.getHex(),plates[1].material.color.getHex());
 assert.equal(detailedBox(1,1,1),detailedBox(1,1,1));assert.notEqual(detailedBox(1,1,1),detailedBox(2,1,1));
});
test('batching keeps surfaces with different roughness maps separate',()=>{
 const root=new THREE.Group(),geometry=detailedBox(1,1,1);
 const smooth=new THREE.Texture(),worn=new THREE.Texture();
 for(const roughnessMap of [smooth,worn])for(let i=0;i<3;i++){
  root.add(new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:'#cfa472',roughnessMap})));
 }
 assert.equal(batchStaticMeshes(root),4);
 const batches=root.children.filter(n=>n.isInstancedMesh);
 assert.equal(batches.length,2);
 assert.deepEqual(batches.map(n=>n.count),[3,3]);
 assert.notEqual(batches[0].material.roughnessMap,batches[1].material.roughnessMap);
});

test('pro-3d-animator preserves squash volume, smooth turns, walk footsteps and reduced motion',async()=>{
 const {applySquash,blinkCurve,easeOutBack,dampAngle,arcPoint,updateProCharacterLocomotion,animateTeacherPro}=await import('../src/pro-animator.js');
 const obj=new THREE.Group();obj.scale.set(1.05,1.05,1.05);
 const base=obj.scale.clone();
 applySquash(obj,0.8,base,'y');
 const origVol=base.x*base.y*base.z;
 const newVol=obj.scale.x*obj.scale.y*obj.scale.z;
 assert.ok(Math.abs(newVol-origVol)<1e-6,'squash must preserve volume');
 assert.ok(easeOutBack(0.75)>1.0,'easeOutBack must overshoot for settle');
 assert.equal(blinkCurve(0.08,0.16),1,'blink curve holds peak closure');
 const turned=dampAngle(0,Math.PI*0.5,12,0.05);
 assert.ok(turned>0&&turned<Math.PI*0.5,'turning eases smoothly instead of snapping');
 const mid=arcPoint(new THREE.Vector3(0,0,0),new THREE.Vector3(2,0,0),1.5,0.5);
 assert.ok(mid.y>0.7,'arc peaks above straight line');

 // Procedural character locomotion + footstep trigger + reduced motion reset
 const actor=new THREE.Group();
 for(let i=0;i<12;i++)actor.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial()));
 let triggered=0;
 for(let i=0;i<24;i++){
  const res=updateProCharacterLocomotion(actor,{dt:0.03,moving:true,targetYaw:1.0,nowMs:i*30});
  if(res.stepTriggered)triggered++;
 }
 assert.ok(triggered>=1,'walk stride fires footstep contact cues');
 assert.ok(Math.abs(actor.children[0].rotation.y)>0.001,'torso counter-rotates while walking');
 updateProCharacterLocomotion(actor,{dt:0.03,moving:false,reducedMotion:true,nowMs:1000});
 assert.equal(actor.children[0].rotation.y,0,'reducedMotion restores neutral torso');

 // Teacher pro greeting cycle
 const teacher=new THREE.Group();
 for(let i=0;i<10;i++)teacher.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial()));
 animateTeacherPro(teacher,'yard-greet',1.5,0,false);
 assert.ok(teacher.children[8].rotation.z>Math.PI/2,'greeting raises the positive-X arm above shoulder height');
 animateTeacherPro(teacher,'yard-greet',1.5,0,true);
 assert.equal(teacher.children[0].rotation.z,0,'reducedMotion neutralizes teacher');
});
