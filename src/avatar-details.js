import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey,skinColors} from './avatar-config.js';
import {surfaceTexture,sharedSphere} from './graphics-assets.js';
const hairstyles=new Map();
let faceTexture,hairTexture,torsoGeometry,armGeometry,legGeometry,scarfGeometry;
function face(){
 if(faceTexture)return faceTexture;const canvas=document.createElement('canvas');canvas.width=256;canvas.height=160;const c=canvas.getContext('2d');
 for(const x of [80,176]){c.fillStyle='#faf6e9';c.beginPath();c.ellipse(x,72,19,8,0,0,Math.PI*2);c.fill();c.fillStyle='#41372f';c.beginPath();c.ellipse(x,73,8,8,0,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x-3,69,3,0,Math.PI*2);c.fill();c.strokeStyle='#49372c';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-19,48);c.quadraticCurveTo(x,43,x+17,48);c.stroke();}
 c.strokeStyle='#a26258';c.lineWidth=4;c.beginPath();c.moveTo(105,125);c.quadraticCurveTo(128,137,151,125);c.stroke();faceTexture=new THREE.CanvasTexture(canvas);faceTexture.colorSpace=THREE.SRGBColorSpace;return faceTexture;
}
function hairSurface(){
 if(hairTexture)return hairTexture;const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;const c=canvas.getContext('2d');c.fillStyle='#c6b6a4';c.fillRect(0,0,256,128);for(let i=0;i<90;i++){const x=i*3;c.strokeStyle=i%3?'#a18f7e':'#e3d3bf';c.lineWidth=.6;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x-7,40,x+5,90,x+2,128);c.stroke();}hairTexture=new THREE.CanvasTexture(canvas);hairTexture.colorSpace=THREE.SRGBColorSpace;return hairTexture;
}
export function refineAvatar(group,teacher=false){
 const torso=group.children[0],head=group.children[1],hair=group.children[2];
 torsoGeometry??=new THREE.CapsuleGeometry(.22,.25,4,12);torso.geometry=torsoGeometry;torso.scale.set(1.14,1,.85);torso.material.map=surfaceTexture('fabric');torso.material.roughness=.9;
 head.geometry=sharedSphere(.21,24,16);head.scale.set(1,1.08,.93);head.material.roughness=.84;
 hair.geometry=new THREE.SphereGeometry(.218,24,12,0,Math.PI*2,0,Math.PI*.46);hair.scale.set(1,1.08,.93);hair.material.roughness=.88;hair.material.map=hairSurface();
 const portrait=new THREE.Mesh(new THREE.SphereGeometry(.212,20,12,Math.PI/2-.65,1.3,Math.PI/2-.45,.9),new THREE.MeshStandardMaterial({map:face(),transparent:true,depthWrite:false,roughness:.85}));head.add(portrait);
 armGeometry??=new THREE.CapsuleGeometry(.065,.37,4,12);legGeometry??=new THREE.CapsuleGeometry(.078,.264,4,12);
 for(const i of [7,8]){group.children[i].geometry=armGeometry;group.children[i].scale.z=1.1;}
 for(const i of [3,4]){group.children[i].geometry=legGeometry;group.children[i].scale.z=1.1;}
 const skin=head.material;
 for(const side of [-1,1]){
  const ear=new THREE.Mesh(sharedSphere(.045,12,8),skin);ear.position.set(side*.2,-.01,0);ear.scale.set(.6,1,.7);head.add(ear);
  const hand=new THREE.Mesh(sharedSphere(.064,12,8),skin);hand.position.set(0,-.26,0);hand.scale.set(.8,1.15,.8);group.children[side<0?7:8].add(hand);
 }
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.075,.08,.10,12),skin);neck.position.set(0,-.21,0);head.add(neck);
 const nose=new THREE.Mesh(sharedSphere(.024,12,8),skin);nose.position.set(0,-.025,.201);head.add(nose);
 if(teacher){const bun=new THREE.Mesh(sharedSphere(.1,16,10),hair.material);bun.position.set(0,-.05,-.16);hair.add(bun);}
}

// Keep the first twelve body parts stable: walking, seating and rides animate them.
export function applyStudentAppearance(group,value,accent='#ed9b57'){
 const avatar=normalizeAvatar(value),key=avatarKey(avatar)+accent;
 if(group.userData.appearanceKey===key)return;
 group.userData.appearanceKey=key;group.userData.avatar=avatar;
 const [shirt,head,hair,left,right,shoeL,shoeR,armL,armR,scarf,bag,pocket]=group.children;
 shirt.material.color.set('#f3f4ec');for(const arm of [armL,armR])arm.material.color.set('#f3f4ec');
 head.material.color.set(skinColors[avatar.skin]);
 for(const leg of [left,right])leg.material.color.set(avatar.outfit==='skirt'?skinColors[avatar.skin]:'#243a53');
 for(const shoe of [shoeL,shoeR])shoe.material.color.set('#26313b');
 bag.material.color.set(accent);pocket.material.color.set(accent).offsetHSL(0,-.1,.12);
 if(!scarfGeometry){const shape=new THREE.Shape();shape.moveTo(-.11,.04);shape.lineTo(.11,.04);shape.lineTo(0,-.17);shape.closePath();scarfGeometry=new THREE.ExtrudeGeometry(shape,{depth:.012,bevelEnabled:true,bevelSize:.006,bevelThickness:.004,bevelSegments:1,steps:1});}
 scarf.geometry=scarfGeometry;scarf.visible=avatar.scarf;scarf.scale.set(1,1,1);scarf.position.set(0,1.13,.205);
 hair.material.color.set('#201c1a');
 let details=group.getObjectByName('student-uniform-details');
 if(!details){
  details=new THREE.Group();details.name='student-uniform-details';group.add(details);
  const navy=new THREE.MeshStandardMaterial({color:'#243a53',roughness:.9,map:surfaceTexture('fabric')});
  const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.21,.34,.35,24),navy);skirt.position.y=.54;skirt.castShadow=true;details.add(skirt);
  const collar=new THREE.Mesh(new THREE.TorusGeometry(.115,.025,6,20,Math.PI),new THREE.MeshStandardMaterial({color:'#d0d9de',roughness:.9}));collar.rotation.x=Math.PI/2;collar.position.set(0,1.13,.03);details.add(collar);
  const badge=new THREE.Mesh(new THREE.CircleGeometry(.035,12),new THREE.MeshStandardMaterial({color:'#2b657a',roughness:.7}));badge.position.set(-.115,.96,.188);details.add(badge);
  const hips=new THREE.Mesh(new THREE.CylinderGeometry(.21,.22,.20,20),navy);hips.position.y=.51;hips.castShadow=true;details.add(hips);
  for(const leg of [left,right]){const sock=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.13,10),new THREE.MeshStandardMaterial({color:'#eeeede',roughness:1}));sock.name='student-sock';sock.position.y=-.12;leg.add(sock);}
 }
 details.children[0].visible=avatar.outfit==='skirt';details.children[3].visible=avatar.outfit==='pants';
 for(const leg of [left,right])leg.getObjectByName('student-sock').visible=avatar.outfit==='skirt';
 if(hair.userData.style!==avatar.hair){
  for(const child of [...hair.children])hair.remove(child);
  let geometry=hairstyles.get(avatar.hair);
  if(!geometry){
   const parts=[];
   const lock=(x,y,z,sx,sy,sz,angle=0)=>{const part=sharedSphere(1,12,10).clone();part.scale(sx,sy,sz);part.rotateZ(angle);part.translate(x,y,z);parts.push(part);};
   lock(0,-.04,-.13,.19,.15,.07);
   if(avatar.hair==='bob'){lock(-.17,-.10,-.02,.07,.20,.15);lock(.17,-.10,-.02,.07,.20,.15);lock(0,-.12,-.14,.18,.18,.07);}
   if(avatar.hair==='ponytail'){lock(0,-.04,-.22,.09,.10,.09);lock(0,-.21,-.25,.085,.22,.08);}
   if(avatar.hair==='braids')for(const side of [-1,1])for(let i=0;i<5;i++)lock(side*(.19+i*.009),-.05-i*.065,-.07,.052-i*.004,.055,.055);
   lock(avatar.hair==='side-part'?-.045:0,.055,.14,.17,.04,.055,avatar.hair==='side-part'?-.22:.04);
   geometry=mergeGeometries(parts);parts.forEach(part=>part.dispose());hairstyles.set(avatar.hair,geometry);
  }
  const mesh=new THREE.Mesh(geometry,hair.material);mesh.castShadow=true;hair.add(mesh);hair.userData.style=avatar.hair;
 }
}
