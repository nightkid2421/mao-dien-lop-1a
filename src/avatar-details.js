import * as THREE from 'three';
import {surfaceTexture,sharedSphere} from './graphics-assets.js';
let faceTexture,torsoGeometry;
function face(){
 if(faceTexture)return faceTexture;const canvas=document.createElement('canvas');canvas.width=256;canvas.height=160;const c=canvas.getContext('2d');
 for(const x of [80,176]){c.fillStyle='#faf6e9';c.beginPath();c.ellipse(x,72,22,12,0,0,Math.PI*2);c.fill();c.fillStyle='#41372f';c.beginPath();c.ellipse(x,73,9,11,0,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-3,69,3,0,Math.PI*2);c.fill();c.strokeStyle='#49372c';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-19,48);c.quadraticCurveTo(x,43,x+17,48);c.stroke();}
 c.strokeStyle='#a26258';c.lineWidth=4;c.beginPath();c.moveTo(105,125);c.quadraticCurveTo(128,137,151,125);c.stroke();faceTexture=new THREE.CanvasTexture(canvas);faceTexture.colorSpace=THREE.SRGBColorSpace;return faceTexture;
}
export function refineAvatar(group,teacher=false){
 const torso=group.children[0],head=group.children[1],hair=group.children[2];
 torsoGeometry??=new THREE.CapsuleGeometry(.22,.25,4,12);torso.geometry=torsoGeometry;torso.scale.set(1.14,1,.85);torso.material.map=surfaceTexture('fabric');torso.material.roughness=.9;
 head.geometry=sharedSphere(.21,24,16);head.scale.set(1,1.08,.93);head.material.roughness=.84;
 hair.geometry=new THREE.SphereGeometry(.218,24,12,0,Math.PI*2,0,Math.PI*.52);hair.scale.set(1,1.08,.93);hair.material.roughness=.95;
 const portrait=new THREE.Mesh(new THREE.SphereGeometry(.212,20,12,Math.PI/2-.65,1.3,Math.PI/2-.45,.9),new THREE.MeshStandardMaterial({map:face(),transparent:true,depthWrite:false,roughness:.85}));head.add(portrait);
 const skin=head.material;
 for(const side of [-1,1]){
  const ear=new THREE.Mesh(sharedSphere(.045,12,8),skin);ear.position.set(side*.2,-.01,0);ear.scale.set(.6,1,.7);head.add(ear);
  const hand=new THREE.Mesh(sharedSphere(.064,12,8),skin);hand.position.set(0,-.26,0);hand.scale.set(.8,1.15,.8);group.children[side<0?7:8].add(hand);
 }
 const nose=new THREE.Mesh(sharedSphere(.024,12,8),skin);nose.position.set(0,-.025,.201);head.add(nose);
 if(teacher){const bun=new THREE.Mesh(sharedSphere(.1,16,10),hair.material);bun.position.set(0,-.05,-.16);hair.add(bun);}
}
