import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const geometries=new Map(),textures=new Map();
export function detailedBox(w,h,d){
 const bevel=Math.min(w,h,d)>=.05&&Math.max(w,h,d)<=3?Math.min(.025,Math.min(w,h,d)*.16):0,key=`${w}:${h}:${d}:${bevel}`;
 if(!geometries.has(key))geometries.set(key,bevel?new RoundedBoxGeometry(w,h,d,1,bevel):new THREE.BoxGeometry(w,h,d));
 return geometries.get(key);
}
export function sharedCylinder(r,h,r2=r,segments=16){const key=`c:${r}:${h}:${r2}:${segments}`;if(!geometries.has(key))geometries.set(key,new THREE.CylinderGeometry(r2,r,h,segments));return geometries.get(key);}
export function sharedSphere(radius,width=16,height=10){const key=`s:${radius}:${width}:${height}`;if(!geometries.has(key))geometries.set(key,new THREE.SphereGeometry(radius,width,height));return geometries.get(key);}
function random(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function surfaceTexture(kind){
 if(textures.has(kind))return textures.get(kind);
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const c=canvas.getContext('2d'),rng=random(9147+kind.length*31);
 c.fillStyle=kind==='roof'?'#f2d4bd':['paving','class-floor'].includes(kind)?'#e7e2d7':kind==='floor'?'#e9dbc6':'#f4f1e9';c.fillRect(0,0,512,512);
 if(['wood','floor','bark'].includes(kind)){
  for(let i=0;i<320;i++){const y=rng()*512;c.beginPath();c.moveTo(0,y);for(let x=0;x<=512;x+=16)c.lineTo(x,y+Math.sin(x*.018+i)*(.5+rng()*2));c.strokeStyle=`rgba(79,57,32,${.025+rng()*.11})`;c.lineWidth=.3+rng()*1.3;c.stroke();}
  if(kind==='floor'){c.strokeStyle='#9f8a7070';c.lineWidth=2;for(let y=0;y<512;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke();for(let x=(y%128?100:0);x<512;x+=200){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+64);c.stroke();}}}
 }else if(kind==='roof'){
  for(let row=0;row<8;row++)for(let col=0;col<8;col++){const x=col*64,y=row*64,g=c.createLinearGradient(x,0,x+64,0);g.addColorStop(0,'#a5795b');g.addColorStop(.2,'#eed8c0');g.addColorStop(.6,'#f4dfc9');g.addColorStop(1,'#b88d6c');c.fillStyle=g;c.fillRect(x,y,64,63);c.strokeStyle='#68483280';c.lineWidth=2;c.strokeRect(x,y,64,64);}
 }else if(['paving','class-floor'].includes(kind)){
  c.strokeStyle='#b5b1a7';c.lineWidth=3;for(let y=0;y<=512;y+=128){c.beginPath();c.moveTo(0,y);c.lineTo(512,y);c.stroke();for(let x=(y%256?64:0);x<=512;x+=128){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+128);c.stroke();}}
 }
 // Fine grain gives plaster, stone and cloth a surface without external image downloads.
 for(let i=0;i<14000;i++){const v=rng()>.5?255:70;c.fillStyle=`rgba(${v},${v},${v},${kind==='fabric'?.065:.035})`;const size=kind==='plaster'?1.5:1;c.fillRect(rng()*512,rng()*512,size,size);}
 if(kind==='grass'){c.strokeStyle='#58624d35';c.lineWidth=1;for(let i=0;i<3000;i++){const x=rng()*512,y=rng()*512;c.beginPath();c.moveTo(x,y);c.lineTo(x+(rng()-.5)*5,y-2-rng()*5);c.stroke();}}
 if(kind==='fabric'){c.strokeStyle='#79796b15';c.lineWidth=.6;for(let i=0;i<512;i+=4){c.beginPath();c.moveTo(i,0);c.lineTo(i,512);c.moveTo(0,i);c.lineTo(512,i);c.stroke();}}
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=4;
 if(kind==='roof')texture.repeat.set(12,2);if(kind==='floor')texture.repeat.set(4,8);if(kind==='class-floor'||kind==='grass')texture.repeat.set(8,8);
 texture.name=`school-${kind}`;textures.set(kind,texture);return texture;
}
const wood=new Set(['#cfa472','#b8895b','#7d5230','#85562e','#a67244','#6d4527','#52341b','#d8c29d','#dfc298','#ded3b8','#45715d','#57836e','#2b5443']);
const plaster=new Set(['#f7e3af','#e5cc96','#fcf5e2','#faf1d8','#f8eed2','#ecdcb8']);
export function schoolMaterial(color,options={}){
 const {surface,...overrides}=options,kind=surface||(color==='#6d5338'?'bark':color==='#80976c'?'grass':wood.has(color)?(color==='#d8c29d'?'floor':'wood'):plaster.has(color)?'plaster':null);
 return new THREE.MeshStandardMaterial({color,roughness:kind==='wood'?.65:kind==='floor'?.8:.88,metalness:0,...(kind&&typeof document!=='undefined'?{map:surfaceTexture(kind),bumpMap:surfaceTexture(kind),bumpScale:kind==='plaster'?.018:kind==='roof'?.055:.012}:{}),...overrides});
}
let contactTexture;
export function addContactShadows(parent,spots,opacity=.2){
 if(!contactTexture){const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d'),g=c.createRadialGradient(64,64,10,64,64,64);g.addColorStop(0,'rgba(26,37,30,.55)');g.addColorStop(.5,'rgba(26,37,30,.28)');g.addColorStop(1,'rgba(26,37,30,0)');c.fillStyle=g;c.fillRect(0,0,128,128);contactTexture=new THREE.CanvasTexture(canvas);}
 const material=new THREE.MeshBasicMaterial({map:contactTexture,transparent:true,opacity,depthWrite:false,toneMapped:false}),mesh=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),material,spots.length),matrix=new THREE.Object3D();mesh.name='soft-contact-shadows';
 spots.forEach(([x,z,w,d,y=.025],i)=>{matrix.position.set(x,y,z);matrix.rotation.x=-Math.PI/2;matrix.scale.set(w,d,1);matrix.updateMatrix();mesh.setMatrixAt(i,matrix.matrix);});mesh.computeBoundingSphere();parent.add(mesh);return mesh;
}

// Share draw calls for repeated static furniture while preserving original raycast surfaces.
export function batchStaticMeshes(root,{keepRaycasts=false,exclude=()=>false}={}){
 root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert(),groups=new Map();
 function visit(node){if(exclude(node))return;if(node.isMesh&&!node.isInstancedMesh&&!Array.isArray(node.material)&&!node.material.transparent&&!node.userData.isFlag){const m=node.material,key=[node.geometry.uuid,m.color?.getHex(),m.roughness,m.metalness,m.map?.uuid,m.bumpMap?.uuid,m.bumpScale,m.side,m.toneMapped,m.flatShading,m.emissive?.getHex(),m.emissiveIntensity,m.alphaTest,m.depthWrite,node.castShadow,node.receiveShadow].join(':');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(node);}for(const child of node.children)visit(child);}
 visit(root);let saved=0;
 for(const parts of groups.values()){
  if(parts.length<3)continue;const first=parts[0],batch=new THREE.InstancedMesh(first.geometry,first.material,parts.length);batch.name='batched-school-detail';batch.castShadow=first.castShadow;batch.receiveShadow=first.receiveShadow;
  parts.forEach((part,i)=>{batch.setMatrixAt(i,new THREE.Matrix4().multiplyMatrices(inverse,part.matrixWorld));if(keepRaycasts){part.visible=false;part.userData.raycastOnly=true;}else part.removeFromParent();});batch.computeBoundingSphere();root.add(batch);saved+=parts.length-1;
 }
 return saved;
}
