import {buildReferenceAvatar,updateReferenceAvatar} from './reference-avatar.js';
import {buildTeacherAvatar} from './teacher-avatar.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey,skinColors} from './avatar-config.js';
import {sculptHead,fittedScalp,addHumanFace,addForearmAndHand} from './avatar-anatomy.js';
import {surfaceTexture} from './graphics-assets.js';

const hairstyles=new Map();
let torsoGeometry,armGeometry,legGeometry,shoeGeometry,scarfGeometry;
const cloth=color=>new THREE.MeshStandardMaterial({color,roughness:.96,map:surfaceTexture('fabric')});
function lathe(points,segments=24){return new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),segments);}
function hairStyle(style){
 if(hairstyles.has(style))return hairstyles.get(style);
 const parts=[];
 function strand(points,radius){parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),18,radius,7,false));}
 // Small swept locks follow the forehead; no solid spherical fringe.
 for(let i=0;i<12;i++){
  const u=i/11;
  strand([[-.072+u*.13,.126,.043],[-.06+u*.125,.116,.071],[-.045+u*.12,.098,.096]],.0014);
 }
 if(style==='bob')for(const side of [-1,1])for(let i=0;i<7;i++)strand([[side*.091,.055,-.03],[side*(.104+i*.001),-.035,-.055],[side*.091,-.115,-.056-i*.003]],.008);
 if(style==='ponytail'){
  for(let i=0;i<9;i++){const a=i*Math.PI*2/9;strand([[Math.cos(a)*.018,.07,-.132],[Math.cos(a)*.024,-.035,-.159],[Math.cos(a)*.013,-.19,-.147]],.008);}
 }
 if(style==='braids')for(const side of [-1,1])for(let i=0;i<3;i++){
  const points=[];for(let j=0;j<14;j++){const a=j*.85+i*Math.PI*2/3;points.push([side*.102+Math.cos(a)*.009,.01-j*.014,-.068+Math.sin(a)*.009]);}strand(points,.006);
 }
 if(style==='side-part')for(let i=0;i<10;i++)strand([[-.06,.132-i*.001,.027],[-.008,.128-i*.001,.064],[.053,.104+i*.001,.087]],.0016);
 const geometry=mergeGeometries(parts,false);parts.forEach(p=>p.dispose());hairstyles.set(style,geometry);return geometry;
}
export function refineAvatar(group, teacher = false, avatar = null) {
  if (!teacher) { buildReferenceAvatar(group, avatar); return; }
  const gender = typeof teacher === 'object' ? teacher.gender : (avatar?.gender || 'female');
  buildTeacherAvatar(group, { gender });
  return;
 const [torso,head,hair,left,right,shoeL,shoeR,armL,armR]=group.children;
 torsoGeometry??=lathe([[.145,-.32],[.15,-.26],[.139,-.09],[.151,.11],[.162,.20],[.14,.25],[.065,.30],[.053,.31]]);
 torso.geometry=torsoGeometry;torso.position.y=.98;torso.scale.set(1,1,.70);torso.material.map=surfaceTexture('fabric');torso.material.roughness=.96;
 head.geometry=sculptHead();head.position.set(0,1.49,0);head.scale.set(1,1,1);head.material.roughness=.74;head.material.vertexColors=true;
 addHumanFace(head);group.userData.blinkPhase=Math.random()*4.7;
 hair.geometry=fittedScalp();hair.position.copy(head.position);hair.scale.set(1,1,1);hair.material.color.set('#211d18');hair.material.roughness=.91;
 hair.material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 scalpPosition;').replace('#include <begin_vertex>','#include <begin_vertex>\nscalpPosition=position;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 scalpPosition;').replace('#include <color_fragment>',`#include <color_fragment>
   float frontHair=smoothstep(.015,.09,scalpPosition.z);
   float temple=smoothstep(.05,.105,abs(scalpPosition.x));
   float hairline=max(mix(-.055,.082,frontHair)-temple*.03,temple*.04-.015);
   if(scalpPosition.y<hairline)discard;
   float fibres=.85+.15*sin(scalpPosition.x*6500.+sin(scalpPosition.y*40.)*3.);
   diffuseColor.rgb*=fibres;
  `);
 };
 hair.material.customProgramCacheKey=()=> 'anatomical-scalp-v1';hair.castShadow=false;
 armGeometry??=lathe([[.044,-.016],[.05,.03],[.051,.135],[.045,.18],[.025,.20],[0,.205]],20);
 legGeometry??=lathe([[0,-.265],[.044,-.26],[.045,-.18],[.05,-.035],[.054,.04],[.065,.22],[.064,.30],[.055,.34]],24);
 if(!shoeGeometry){shoeGeometry=new THREE.SphereGeometry(1,24,16);const p=shoeGeometry.attributes.position;for(let i=0;i<p.count;i++){p.setY(i,Math.max(-.65,p.getY(i)));p.setX(i,p.getX(i)*(p.getZ(i)>.2?.88:1));}shoeGeometry.computeVertexNormals();}
 for(const [arm,side] of [[armL,-1],[armR,1]]){
  arm.geometry=armGeometry;arm.position.set(side*.18,1.015,0);arm.scale.set(1,1,1);arm.rotation.z=side*.035;
  arm.material.map=surfaceTexture('fabric');arm.material.roughness=.96;addForearmAndHand(arm,head.material,side);
 }
 for(const [leg,side] of [[left,-1],[right,1]]){leg.geometry=legGeometry;leg.position.set(side*.085,.36,0);leg.scale.set(1,1,.92);leg.material.map=surfaceTexture('fabric');}
 for(const [shoe,side] of [[shoeL,-1],[shoeR,1]]){shoe.geometry=shoeGeometry;shoe.position.set(side*.085,.063,.04);shoe.scale.set(.055,.047,.105);shoe.material.roughness=.86;}
 group.userData.humanProportions={footX:.085,footY:.063,footZ:.04,legY:.36};
 if(teacher){group.children[9].scale.set(.65,1.05,.65);group.children[10].scale.set(.6,1,.6);}
}
function collarGeometry(){
 const parts=[];
 for(const side of [-1,1]){
  const shape=new THREE.Shape();shape.moveTo(side*.035,.045);shape.lineTo(side*.083,.005);shape.lineTo(side*.043,-.045);shape.lineTo(0,.005);shape.closePath();
  const geo=new THREE.ExtrudeGeometry(shape,{depth:.004,bevelEnabled:false});parts.push(geo);
 }
 const result=mergeGeometries(parts,false);parts.forEach(p=>p.dispose());return result;
}
export function applyStudentAppearance(group,value,accent='#ed9b57'){
 if(group.userData.referenceModel){updateReferenceAvatar(group,value,accent);return;}
 const avatar=normalizeAvatar(value),key=avatarKey(avatar)+accent;
 if(group.userData.appearanceKey===key)return;
 group.userData.appearanceKey=key;group.userData.avatar=avatar;
 const [shirt,head,hair,left,right,shoeL,shoeR,armL,armR,scarf,bag,pocket]=group.children;
 for(const part of [shirt,armL,armR])part.material.color.set('#f0f0e9');
 head.material.color.set(skinColors[avatar.skin]);
 for(const leg of [left,right]){leg.material.color.set(avatar.outfit==='skirt'?skinColors[avatar.skin]:'#273647');leg.material.map=avatar.outfit==='skirt'?null:surfaceTexture('fabric');}
 for(const shoe of [shoeL,shoeR])shoe.material.color.set('#28302f');
 bag.material.color.set(accent);bag.position.set(0,.99,-.13);bag.scale.set(.76,.85,.8);
 pocket.material.color.set(accent).offsetHSL(0,-.1,.1);pocket.position.set(0,.96,-.208);pocket.scale.set(.8,.8,.8);
 if(!scarfGeometry){const shape=new THREE.Shape();shape.moveTo(-.075,.018);shape.lineTo(.075,.018);shape.lineTo(.007,-.105);shape.closePath();scarfGeometry=new THREE.ExtrudeGeometry(shape,{depth:.005,bevelEnabled:false});}
 scarf.geometry=scarfGeometry;scarf.visible=avatar.scarf;scarf.position.set(0,1.245,.119);scarf.scale.set(1,1,1);scarf.material.roughness=.98;
 let details=group.getObjectByName('student-uniform-details');
 if(!details){
  details=new THREE.Group();details.name='student-uniform-details';group.add(details);
  const navy=cloth('#273647');
  const skirt=new THREE.Mesh(lathe([[.205,-.16],[.178,-.02],[.16,.12],[.145,.16]]),navy);skirt.position.y=.56;skirt.scale.z=.78;skirt.castShadow=true;details.add(skirt);
  const collar=new THREE.Mesh(collarGeometry(),cloth('#e5e8e2'));collar.position.set(0,1.255,.106);details.add(collar);
  const badge=new THREE.Mesh(new THREE.PlaneGeometry(.033,.026),cloth('#426777'));badge.position.set(-.078,1.116,.108);details.add(badge);
  const hips=new THREE.Mesh(lathe([[.12,-.06],[.14,.025],[.135,.06]]),navy);hips.position.y=.685;hips.scale.z=.65;hips.castShadow=true;details.add(hips);
  for(const leg of [left,right]){
   const sock=new THREE.Mesh(lathe([[.048,-.265],[.049,-.13],[.050,-.12]],16),cloth('#dddcd1'));sock.name='student-sock';leg.add(sock);
  }
  const seam=new THREE.Mesh(new THREE.PlaneGeometry(.004,.4),cloth('#d5d8d0'));seam.position.set(0,.91,.108);details.add(seam);
  for(const y of [1.10,1.0,.9,.8]){const button=new THREE.Mesh(new THREE.SphereGeometry(.0032,8,6),cloth('#bdc0b7'));button.position.set(.008,y,.112);details.add(button);}
 }
 details.children[0].visible=avatar.outfit==='skirt';details.children[3].visible=avatar.outfit==='pants';
 for(const leg of [left,right])leg.getObjectByName('student-sock').visible=avatar.outfit==='skirt';
 if(hair.userData.style!==avatar.hair){
  for(const child of [...hair.children])hair.remove(child);
  const mesh=new THREE.Mesh(hairStyle(avatar.hair),new THREE.MeshStandardMaterial({color:'#211d18',roughness:.92}));mesh.castShadow=true;hair.add(mesh);hair.userData.style=avatar.hair;
 }
}
