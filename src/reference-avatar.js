import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey} from './avatar-config.js';

// Pixar/Disney-styled Vietnamese Primary School 3D Avatars (Grades 1-5)
const cache=new Map();
const material=(color,roughness=.72)=>new THREE.MeshStandardMaterial({color,roughness});
const white=material('#faf9f6',.78),navy=material('#243150',.88),trim=material('#1e293b',.85);
const shirtWhite=material('#fbfcfe',.75);
const shoeWhite=material('#ffffff',.60),shoeNavy=material('#243150',.72);
const hairMat=new THREE.MeshStandardMaterial({color:'#221812',roughness:.46,metalness:.04});
const red=material('#d32f2f',.82);
const skinPalette={light:'#fde8da',warm:'#f7d5b8',tan:'#d8a37e',deep:'#9f7050'};
const gradeRibbonColors={1:'#f472b6',2:'#faeed9',3:'#ba68c8',4:'#f472b6',5:'#ec4899'};

const gradeScales={
 1:{scale:0.96,head:1.02},
 2:{scale:1.00,head:1.00},
 3:{scale:1.04,head:0.98},
 4:{scale:1.08,head:0.96},
 5:{scale:1.13,head:0.94}
};

function shared(key,create){if(!cache.has(key))cache.set(key,create());return cache.get(key);}
function lathe(points,segments=28){return new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),segments);}
function rounded(w,h,d,r=.015){return shared(`box:${w}:${h}:${d}:${r}`,()=>new RoundedBoxGeometry(w,h,d,3,r));}
function ball(x,y,z,sx,sy,sz){const g=new THREE.SphereGeometry(1,24,16);g.scale(sx,sy,sz);g.translate(x,y,z);return g;}
function tube(points,radius=.003){return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),16,radius,8,false);}
function merged(parts){const normalized=parts.map(p=>p.index?p.toNonIndexed():p);const geo=mergeGeometries(normalized,false);for(const p of new Set([...parts,...normalized]))p.dispose();return geo;}
function mesh(parent,name,geometry,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geometry,mat);m.name=name;m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
function whiteColors(geometry){const colors=new Float32Array(geometry.attributes.position.count*3);colors.fill(1);geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));return geometry;}
function skinParts(parts){const geo=merged(parts);return whiteColors(geo);}
function polygon(points,depth=.004){const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();return new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.002,bevelThickness:.001,bevelSegments:2,steps:1});}

// Ultra High-Resolution Pixar Eye Canvas Texture (512x512)
function createPixarEyeTexture(isGirl=true){
 if(typeof document==='undefined')return null;
 const size=512;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const ctx=canvas.getContext('2d');
 ctx.clearRect(0,0,size,size);

 const cx=size/2,cy=size/2;
 ctx.save();
 ctx.beginPath();
 // Large, expressive Pixar almond anime eye contour
 ctx.moveTo(cx-195,cy+12);
 ctx.bezierCurveTo(cx-135,cy-148,cx+115,cy-156,cx+195,cy-10);
 ctx.bezierCurveTo(cx+125,cy+152,cx-115,cy+146,cx-195,cy+12);
 ctx.closePath();

 // Sclera (pure white with subtle top ambient shadow)
 const scleraGrad=ctx.createLinearGradient(cx,cy-150,cx,cy+150);
 scleraGrad.addColorStop(0,'#d5dfea');
 scleraGrad.addColorStop(0.20,'#f4f8fd');
 scleraGrad.addColorStop(1,'#ffffff');
 ctx.fillStyle=scleraGrad;
 ctx.fill();
 ctx.clip();

 // Huge glowing warm amber/caramel Pixar Iris
 const irisX=cx+2,irisY=cy-6,irisR=138;
 const irisGrad=ctx.createRadialGradient(irisX,irisY-22,12,irisX,irisY,irisR);
 irisGrad.addColorStop(0,'#221006');
 irisGrad.addColorStop(0.38,'#421d0a');
 irisGrad.addColorStop(0.68,'#9c4e19');
 irisGrad.addColorStop(0.86,'#c87028');
 irisGrad.addColorStop(1,'#140a06');
 ctx.fillStyle=irisGrad;
 ctx.beginPath();
 ctx.arc(irisX,irisY,irisR,0,Math.PI*2);
 ctx.fill();

 // Radiant warm golden light crescent in lower iris
 const crescent=ctx.createRadialGradient(irisX,irisY+46,10,irisX,irisY+46,72);
 crescent.addColorStop(0,'rgba(255, 185, 85, 0.75)');
 crescent.addColorStop(1,'rgba(255, 185, 85, 0)');
 ctx.fillStyle=crescent;
 ctx.beginPath();
 ctx.arc(irisX,irisY+46,72,0,Math.PI*2);
 ctx.fill();

 // Deep velvety black pupil
 ctx.fillStyle='#070302';
 ctx.beginPath();
 ctx.arc(irisX,irisY-6,52,0,Math.PI*2);
 ctx.fill();

 // Glossy Pixar catchlights (sparkling eye reflections)
 // 1. Primary large crisp circular highlight (top-left, 10:30 position)
 ctx.fillStyle='#ffffff';
 ctx.beginPath();
 ctx.ellipse(irisX-44,irisY-46,27,24,-Math.PI/6,0,Math.PI*2);
 ctx.fill();

 const glow=ctx.createRadialGradient(irisX-44,irisY-46,18,irisX-44,irisY-46,42);
 glow.addColorStop(0,'rgba(255, 255, 255, 0.55)');
 glow.addColorStop(1,'rgba(255, 255, 255, 0)');
 ctx.fillStyle=glow;
 ctx.beginPath();
 ctx.arc(irisX-44,irisY-46,42,0,Math.PI*2);
 ctx.fill();

 // 2. Secondary soft pill highlight (bottom-right, 4:30 position)
 ctx.fillStyle='rgba(255, 255, 255, 0.88)';
 ctx.beginPath();
 ctx.ellipse(irisX+46,irisY+44,16,10,Math.PI/4,0,Math.PI*2);
 ctx.fill();

 // 3. Pinpoint sparkle
 ctx.fillStyle='#ffffff';
 ctx.beginPath();
 ctx.arc(irisX-12,irisY+50,6,0,Math.PI*2);
 ctx.fill();

 ctx.restore();

 // Thick, defined cartoon upper lash line & winged flick
 ctx.beginPath();
 ctx.moveTo(cx-200,cy+14);
 ctx.bezierCurveTo(cx-135,cy-154,cx+115,cy-162,cx+200,cy-12);
 if(isGirl){
  ctx.bezierCurveTo(cx+224,cy-36,cx+236,cy-48,cx+248,cy-54);
  ctx.bezierCurveTo(cx+220,cy-28,cx+198,cy-6,cx+185,cy+6);
 }else{
  ctx.lineTo(cx+185,cy+6);
 }
 ctx.bezierCurveTo(cx+105,cy-128,cx-125,cy-124,cx-200,cy+14);
 ctx.closePath();
 ctx.fillStyle='#180e0a';
 ctx.fill();

 // Double eyelid crease
 ctx.beginPath();
 ctx.moveTo(cx-135,cy-148);
 ctx.bezierCurveTo(cx-30,cy-192,cx+80,cy-186,cx+165,cy-118);
 ctx.lineWidth=6;
 ctx.strokeStyle='rgba(65, 32, 22, 0.42)';
 ctx.stroke();

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.needsUpdate=true;
 return tex;
}

// High-Resolution Pixar Smile Canvas Texture (512x256)
function createPixarSmileTexture(){
 if(typeof document==='undefined')return null;
 const w=512,h=256;
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d');
 ctx.clearRect(0,0,w,h);

 const cx=w/2,cy=h/2-10;
 ctx.save();
 ctx.beginPath();
 // Warm, cheerful curved open smile contour
 ctx.moveTo(cx-155,cy-15);
 ctx.bezierCurveTo(cx-70,cy-28,cx+70,cy-28,cx+155,cy-15);
 ctx.bezierCurveTo(cx+125,cy+88,cx-125,cy+88,cx-155,cy-15);
 ctx.closePath();

 // Dark wine-red oral cavity interior
 ctx.fillStyle='#5a1218';
 ctx.fill();
 ctx.clip();

 // Cute pink tongue at the bottom
 const tongueGrad=ctx.createRadialGradient(cx,cy+70,15,cx,cy+60,80);
 tongueGrad.addColorStop(0,'#f58c96');
 tongueGrad.addColorStop(1,'#db5c6c');
 ctx.fillStyle=tongueGrad;
 ctx.beginPath();
 ctx.arc(cx,cy+80,74,0,Math.PI*2);
 ctx.fill();

 // Pearly white upper teeth row
 ctx.fillStyle='#ffffff';
 ctx.beginPath();
 ctx.moveTo(cx-150,cy-24);
 ctx.bezierCurveTo(cx-65,cy-34,cx+65,cy-34,cx+150,cy-24);
 ctx.bezierCurveTo(cx+118,cy+14,cx-118,cy+14,cx-150,cy-24);
 ctx.closePath();
 ctx.fill();

 // Subtle tooth divisions
 ctx.strokeStyle='rgba(175, 190, 205, 0.45)';
 ctx.lineWidth=2.5;
 for(const xOff of [-50,-18,18,50]){
  ctx.beginPath();
  ctx.moveTo(cx+xOff,cy-14);
  ctx.lineTo(cx+xOff,cy+10);
  ctx.stroke();
 }

 ctx.restore();

 // Soft rosy lip border
 ctx.beginPath();
 ctx.moveTo(cx-160,cy-15);
 ctx.bezierCurveTo(cx-70,cy-28,cx+70,cy-28,cx+160,cy-15);
 ctx.lineWidth=5.5;
 ctx.strokeStyle='#b8564a';
 ctx.stroke();

 // Lower lip plump shadow / highlight
 ctx.beginPath();
 ctx.moveTo(cx-80,cy+70);
 ctx.bezierCurveTo(cx-25,cy+90,cx+25,cy+90,cx+80,cy+70);
 ctx.lineWidth=4.5;
 ctx.strokeStyle='rgba(185, 80, 70, 0.45)';
 ctx.stroke();

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.needsUpdate=true;
 return tex;
}

// Soft Airbrushed Cheek Blush Canvas Texture
function createBlushTexture(){
 if(typeof document==='undefined')return null;
 const size=256;
 const canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
 const ctx=canvas.getContext('2d');
 ctx.clearRect(0,0,size,size);

 const cx=size/2,cy=size/2;
 const grad=ctx.createRadialGradient(cx,cy,5,cx,cy,cx*0.9);
 grad.addColorStop(0,'rgba(255, 115, 110, 0.55)');
 grad.addColorStop(0.5,'rgba(255, 120, 115, 0.25)');
 grad.addColorStop(1,'rgba(255, 125, 120, 0)');
 ctx.fillStyle=grad;
 ctx.beginPath();
 ctx.arc(cx,cy,cx*0.9,0,Math.PI*2);
 ctx.fill();

 const tex=new THREE.CanvasTexture(canvas);
 tex.colorSpace=THREE.SRGBColorSpace;
 tex.needsUpdate=true;
 return tex;
}

// Sculpted Pixar/Disney Child Head with chubby cheeks, soft chin and button nose
function childHead(){return shared('child-head-v2',()=>{
 const geo=new THREE.SphereGeometry(1,64,48),p=geo.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
  const ux=p.getX(i),uy=p.getY(i),uz=p.getZ(i);
  // Adorable rounded child head proportions (slightly wider across cheeks)
  let x=ux*.236, y=uy*.228, z=uz*.202;
  
  if(uz > 0){
   // Eye socket gentle indentation
   const eye=Math.exp(-((Math.abs(x)-.068)**2/.0022+(y+.012)**2/.0025));
   z -= eye*.010;

   // Adorable chubby cheeks (baby fat)
   const cheek=Math.exp(-((Math.abs(x)-.112)**2/.0035+(y+.046)**2/.0028));
   x += Math.sign(x)*cheek*.022;
   y -= cheek*.004;
   z += cheek*.036;

   // Cute button nose
   const nose=Math.exp(-(x**2/.00035+(y+.045)**2/.0006));
   z += nose*.025;

   // Soft rounded child chin
   const chin=Math.exp(-(x**2/.0014+(y+.138)**2/.0016));
   z += chin*.018;
   y -= chin*.003;
  }
  
  // Taper lower jaw gently
  const lower=Math.max(0,-uy);
  x *= (1 - lower*.08);
  p.setXYZ(i,x,y,z);

  // Soft rosy peach cheek blush
  const blush = uz > 0 ? Math.exp(-((Math.abs(x)-.112)**2/.0020+(y+.052)**2/.0018))*.32 : 0;
  colors.push(1, 1 - blush*.85, 1 - blush*.78);
 }
 geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 geo.computeVertexNormals();
 return geo;
});}

// Curved eye patch conforming to the head surface
function curvedEyeGeometry(isRight=false){
 const key=`eye-geo-v3:${isRight?'R':'L'}`;
 return shared(key,()=>{
  const w=0.146,h=0.124,segsX=14,segsY=12;
  const geo=new THREE.PlaneGeometry(w,h,segsX,segsY);
  const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i);
   const curveZ=-(x*x*1.05+y*y*0.85);
   p.setZ(i,curveZ);
  }
  if(isRight){
   const uv=geo.attributes.uv;
   for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));
  }
  geo.computeVertexNormals();
  return geo;
 });
}

// Curved smile mesh
function curvedSmileGeometry(){
 return shared('smile-geo-v3',()=>{
  const w=0.130,h=0.068,geo=new THREE.PlaneGeometry(w,h,10,8),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i);
   p.setZ(i,-(x*x*1.15+y*y*0.85));
  }
  geo.computeVertexNormals();
  return geo;
 });
}

function addFace(head,skin){
 const details=shared('face-skin',()=>skinParts([
  ball(-.212,-.038,-.002,.034,.050,.026),ball(.212,-.038,-.002,.034,.050,.026), // Outer earlobes
  ball(0,-.045,.204,.022,.018,.022), // Cute button nose tip
  ball(0,-.218,-.012,.058,.076,.056) // Neck blend
 ]));mesh(head,'reference-face-skin',details,skin);

 const ears=shared('inner-ears',()=>merged([ball(-.224,-.039,.012,.013,.028,.010),ball(.224,-.039,.012,.013,.028,.010)]));
 const earMaterial=skin.clone();earMaterial.vertexColors=false;earMaterial.color.offsetHSL(0,-.02,-.06);mesh(head,'reference-inner-ears',ears,earMaterial);

 // reference-eyes group (animated by animateHumanDetails for realistic blinks!)
 const eyes=new THREE.Group();eyes.name='reference-eyes';eyes.position.set(0,-.012,0);head.add(eyes);

 const girlEyeTex=createPixarEyeTexture(true),boyEyeTex=createPixarEyeTexture(false);
 const eyeMatGirl=new THREE.MeshBasicMaterial({map:girlEyeTex,transparent:true,alphaTest:.01,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 const eyeMatBoy=new THREE.MeshBasicMaterial({map:boyEyeTex,transparent:true,alphaTest:.01,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});

 const eyeL=mesh(eyes,'reference-eye-L',curvedEyeGeometry(false),eyeMatGirl,-.068,.003,.202);
 const eyeR=mesh(eyes,'reference-eye-R',curvedEyeGeometry(true),eyeMatGirl,.068,.003,.202);
 eyes.userData={eyeL,eyeR,eyeMatGirl,eyeMatBoy};

 // Soft, arched Pixar eyebrows
 const brows=[];
 for(const side of [-1,1]){
  brows.push(tube([[side*.028,.046,.198],[side*.068,.064,.208],[side*.112,.044,.188]],.0065));
 }
 mesh(head,'reference-brows',merged(brows),hairMat);

 // Beaming Pixar Smile
 const smileTex=createPixarSmileTexture();
 const smileMat=new THREE.MeshBasicMaterial({map:smileTex,transparent:true,alphaTest:.01,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});
 mesh(head,'reference-smile',curvedSmileGeometry(),smileMat,0,-.106,.198);

 // Rosy Airbrushed Cheek Blush Discs
 const blushTex=createBlushTexture();
 const blushMat=new THREE.MeshBasicMaterial({map:blushTex,transparent:true,opacity:.78,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 for(const side of [-1,1]){
  const cheek=mesh(head,`reference-blush-${side>0?'R':'L'}`,rounded(.090,.068,.002,.001),blushMat,side*.112,-.050,.200);
  cheek.rotation.y=side*.35;cheek.rotation.x=-.12;
 }
}

// Volumetric sculpted Pixar hair clump with smooth rounded caps and elliptical cross-section
function hairClump(points,radiusX,radiusY,taperEnd=.08,roll=0){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
 const segments=18,radialSegments=12;
 const frames=curve.computeFrenetFrames(segments,false);
 const pos=[],uv=[],indices=[];

 for(let i=0;i<=segments;i++){
  const t=i/segments;
  const p=curve.getPointAt(t);
  const swell=Math.sin((0.15+t*0.85)*Math.PI)**0.65;
  const scale=(1-t*(1-taperEnd))*Math.max(0.2,swell);
  const rx=radiusX*scale,ry=radiusY*scale;

  for(let j=0;j<=radialSegments;j++){
   const angle=(j/radialSegments)*Math.PI*2+roll;
   const normal=frames.normals[i];
   const binormal=frames.binormals[i];
   const v=p.clone().addScaledVector(normal,Math.cos(angle)*rx).addScaledVector(binormal,Math.sin(angle)*ry);
   pos.push(v.x,v.y,v.z);
   uv.push(j/radialSegments,t);
  }
 }

 for(let i=0;i<segments;i++){
  for(let j=0;j<radialSegments;j++){
   const a=i*(radialSegments+1)+j;
   const b=a+(radialSegments+1);
   indices.push(a,a+1,b,b,a+1,b+1);
  }
 }

 // Close root cap
 const rootPt=curve.getPointAt(0),rootIdx=pos.length/3;
 pos.push(rootPt.x,rootPt.y,rootPt.z);uv.push(.5,0);
 for(let j=0;j<radialSegments;j++)indices.push(rootIdx,j+1,j);

 // Close tip cap
 const tipPt=curve.getPointAt(1),tipIdx=pos.length/3;
 pos.push(tipPt.x,tipPt.y,tipPt.z);uv.push(.5,1);
 const tipStart=segments*(radialSegments+1);
 for(let j=0;j<radialSegments;j++)indices.push(tipIdx,tipStart+j,tipStart+j+1);

 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 geo.setIndex(indices);
 geo.computeVertexNormals();
 return geo;
}

// Smooth Volumetric Scalp Base (Enclosing back, sides, crown; forehead open)
function scalp(){return shared('reference-scalp-v5',()=>{
 const g=new THREE.SphereGeometry(1,48,32,0,Math.PI*2,0,Math.PI/2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),phi=Math.atan2(z,-x),t=Math.acos(THREE.MathUtils.clamp(y,-1,1))/(Math.PI/2),front=(Math.sin(phi)+1)*.5;
  const theta=t*(2.32-1.40*front**1.6);
  p.setXYZ(i,-.238*Math.cos(phi)*Math.sin(theta),.260*Math.cos(theta),.210*Math.sin(phi)*Math.sin(theta));
 }
 g.computeVertexNormals();return g;
});}

// Stylized Volumetric Pixar Hair Geometries
function hairGeometry(style){return shared(`hair-v5:${style}`,()=>{
 const parts=[];
 const isGirl=['pigtails','ponytail','bob','braids'].includes(style);

 if(isGirl){
  // Beautiful stylized curved curtain & swept bangs hugging the forehead
  const bangs=[
   // Center-left swept bang
   [[-.02,.22,.10],[-.04,.16,.16],[-.07,.09,.188],[-.09,.035,.182]],
   // Center-right swept bang
   [[.02,.22,.10],[.04,.16,.16],[.07,.09,.188],[.09,.035,.182]],
   // Left outer sweep
   [[-.07,.21,.08],[-.11,.15,.15],[-.14,.08,.178],[-.16,.02,.172]],
   // Right outer sweep
   [[.07,.21,.08],[.11,.15,.15],[.14,.08,.178],[.16,.02,.172]],
   // Center delicate lock
   [[0,.225,.11],[0,.15,.17],[.01,.07,.192]],
   // Forehead top filler
   [[-.04,.23,.08],[0,.24,.12],[.04,.23,.08]]
  ];
  for(const pts of bangs)parts.push(hairClump(pts,.066,.024,.10));

  // Face-framing side tendrils (Tóc mai mềm mại 2 bên má)
  for(const side of [-1,1]){
   parts.push(hairClump([[side*.14,.18,.08],[side*.19,.10,.12],[side*.21,-.02,.11],[side*.19,-.16,.08],[side*.16,-.24,.05]],.042,.022,.10));
   parts.push(hairClump([[side*.17,.16,-.02],[side*.22,.06,.02],[side*.23,-.07,-.01],[side*.20,-.18,-.02]],.038,.020,.12));
  }

  // Crown and back volume
  for(let i=0;i<8;i++){
   const x=-.14+i*.04;
   parts.push(hairClump([[x*.7,.24,-.05],[x*.9,.26,-.13],[x*1.02,.14,-.20],[x*.9,-.06,-.21]],.055,.028,.15));
  }
 }else{
  // Handsome Korean/Pixar textured boy bangs (Tóc mái tỉa lớp tự nhiên)
  const boyBangs=[
   // Main sweeping bang
   [[-.02,.22,.10],[-.05,.16,.16],[-.09,.10,.186],[-.12,.04,.180]],
   // Second sweep
   [[-.07,.21,.08],[-.11,.15,.15],[-.15,.08,.176],[-.17,.02,.170]],
   // Center transition
   [[.03,.22,.10],[.01,.16,.17],[-.02,.08,.192]],
   // Right gentle side sweep
   [[.07,.21,.08],[.11,.15,.15],[.15,.09,.176],[.17,.03,.170]],
   // Right outer lock
   [[.12,.20,.05],[.17,.15,.10],[.19,.06,.150]]
  ];
  for(const pts of boyBangs)parts.push(hairClump(pts,.062,.026,.10));

  // Crown textured tufts (Tóc đỉnh đầu phồng tự nhiên)
  for(let i=0;i<5;i++){
   const x=-.10+i*.05;
   parts.push(hairClump([[x*.7,.22,-.02],[x-.02,.29,.02],[x+.02,.27,.09],[x+.03,.20,.13]],.056,.028,.15));
  }

  // Sides and nape
  for(const side of [-1,1]){
   parts.push(hairClump([[side*.12,.19,-.04],[side*.19,.12,-.06],[side*.21,.01,-.04],[side*.19,-.08,-.04]],.036,.018,.15));
   parts.push(hairClump([[side*.06,.20,-.08],[side*.16,.12,-.12],[side*.17,-.02,-.14],[side*.14,-.12,-.12]],.034,.018,.15));
  }
  for(let i=0;i<7;i++){
   const x=-.12+i*.04;
   parts.push(hairClump([[x,.21,-.06],[x+.01,.13,-.16],[x-.01,0,-.19],[x*.9,-.12,-.15]],.038,.018,.15));
  }
 }

 // Style-specific features
 if(style==='pigtails'){
  // Big perky twin pigtails arching up and curving gracefully out & down (Bé gái Lớp 1)
  for(const side of [-1,1]){
   parts.push(hairClump([
    [side*.20,.05,-.03],
    [side*.32,.10,-.04],
    [side*.38,-.02,-.05],
    [side*.34,-.16,-.04],
    [side*.24,-.26,-.01]
   ],.062,.038,.12));
   parts.push(hairClump([
    [side*.19,.04,-.01],
    [side*.30,.08,-.02],
    [side*.35,-.05,-.02],
    [side*.28,-.18,-.01]
   ],.048,.028,.15));
   parts.push(hairClump([
    [side*.21,.05,-.05],
    [side*.32,.09,-.07],
    [side*.36,-.06,-.07],
    [side*.30,-.19,-.04]
   ],.050,.030,.15));
  }
 }else if(style==='ponytail'){
  // High voluminous ponytail cascading down in an elegant S-curve (Bé gái Lớp 2-5)
  parts.push(hairClump([
   [0,.12,-.16],
   [0,.16,-.23],
   [-.01,.06,-.28],
   [0,-.12,-.27],
   [.01,-.28,-.21],
   [0,-.38,-.17]
  ],.068,.040,.12));
  for(const side of [-1,1]){
   parts.push(hairClump([
    [side*.03,.11,-.16],
    [side*.04,.14,-.22],
    [side*.03,.04,-.26],
    [side*.02,-.14,-.25],
    [0,-.32,-.18]
   ],.052,.030,.14));
  }
 }else if(style==='bob'){
  for(const side of [-1,1]){
   parts.push(hairClump([[side*.16,.08,-.03],[side*.22,-.05,-.06],[side*.22,-.18,-.07],[side*.18,-.23,-.06]],.044,.026,.15));
  }
 }else if(style==='braids'){
  for(const side of [-1,1])for(let i=0;i<3;i++){
   const points=[];
   for(let j=0;j<16;j++){
    const a=j*.9+i*Math.PI*2/3;
    points.push([side*.22+Math.cos(a)*.016,-.04-j*.018,-.055+Math.sin(a)*.016]);
   }
   parts.push(tube(points,.014));
  }
 }

 return merged(parts);
});}

// Large 3D Pink Ribbon Bows on twin pigtails (Lớp 1 bé gái)
function bows(){return shared('bows-v4',()=>{
 const parts=[];
 for(const side of [-1,1]){
  for(const flip of [-1,1]){
   const g=polygon([[0,0],[flip*.052,.040],[flip*.072,.020],[flip*.058,-.026]],.022);
   g.rotateZ(side*.38);
   g.translate(side*.23,.07,-.01);
   parts.push(g);
  }
  // Plump bow knot ball
  parts.push(ball(side*.23,.07,.015,.022,.024,.022));
  // Flowing ribbon tails
  for(const flip of [-.016,.016]){
   parts.push(tube([[side*.23+flip,.07,.01],[side*.26+flip,-.02,.01],[side*.29+flip,-.11,-.01]],.006));
  }
 }
 return merged(parts);
});}

// Ponytail Ribbon / Scrunchie for Grades 2-5
function ponytailBow(grade=1){return shared(`ponytail-bow-v4:${grade}`,()=>{
 const parts=[];
 const ring=new THREE.TorusGeometry(.038,.014,12,24);
 ring.rotateX(Math.PI/2);ring.translate(0,.12,-.16);parts.push(ring);
 
 if(grade===1||grade===3||grade===4||grade===5){
  const scale=grade===5?1.45:1.15;
  for(const flip of [-1,1]){
   const g=polygon([[0,0],[flip*.048*scale,.038*scale],[flip*.068*scale,.020*scale],[flip*.054*scale,-.026*scale]],.022);
   g.rotateY(Math.PI);g.translate(0,.14,-.18);parts.push(g);
  }
  parts.push(ball(0,.14,-.19,.019*scale,.023*scale,.019*scale));
  if(grade===5){
   for(const side of [-.018,.018]){
    parts.push(tube([[side,.14,-.19],[side*1.6,-.02,-.24],[side*2.5,-.20,-.21]],.006));
   }
  }
 }
 return merged(parts);
});}

function addHands(arm,skin,side){
 const parts=[lathe([[.025,-.34],[.03,-.27],[.043,-.14],[.05,-.042],[.047,-.015]],20)];
 parts.push(ball(0,-.366,.007,.033,.039,.023));
 for(let i=0;i<4;i++)parts.push(ball((i-1.5)*.015,-.413+Math.abs(i-1.5)*.006,.012,.0085,.032-Math.abs(i-1.5)*.004,.010));
 const thumb=ball(-side*.033,-.366,.019,.013,.027,.014);thumb.rotateZ(-side*.12);parts.push(thumb);
 mesh(arm,'reference-forearm-hand',skinParts(parts),skin);
}

// 16-pleat knife pleated navy skirt (Chân váy xếp ly xoè)
function skirt(){return shared('pleated-skirt-v2',()=>{
 const g=new THREE.CylinderGeometry(.148,.265,.305,128,8,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),t=(.1525-y)/.305;
  const pleat=1+Math.sin(a*16)*(.014+t*.060);
  p.setXYZ(i,x*pleat,y,z*pleat*.85);
 }
 g.computeVertexNormals();return g;
});}

function addShoeDetails(shoe,side){
 const soles=shared('shoe-white-details',()=>{
  const parts=[];const sole=rounded(.146,.033,.263,.013).clone();sole.translate(0,-.047,0);parts.push(sole);
  const toe=ball(0,-.008,.090,.065,.024,.044);parts.push(toe);
  for(let i=0;i<4;i++)parts.push(tube([[-.044,.045,-.033+i*.026],[0,.051,-.027+i*.026],[.044,.045,-.033+i*.026]],.003));
  return merged(parts);
 });
 mesh(shoe,'reference-rubber-and-laces',soles,white);
 const accentParts=[];
 for(const s of [-1,1]){const g=rounded(.005,.048,.121,.002).clone();g.translate(s*.067,-.003,-.028);accentParts.push(g);}
 mesh(shoe,'reference-shoe-accent',merged(accentParts),material('#3d517a',.8));
}

function collar(boy){const parts=[];
 if(boy){for(const side of [-1,1])parts.push(polygon([[side*.025,.017],[side*.085,-.014],[side*.045,-.083],[0,-.015]],.005));}
 else for(const side of [-1,1]){
  const shape=new THREE.Shape();shape.moveTo(0,.013);shape.quadraticCurveTo(side*.055,.027,side*.088,-.018);shape.quadraticCurveTo(side*.097,-.054,side*.051,-.065);shape.quadraticCurveTo(side*.02,-.052,0,.013);parts.push(new THREE.ExtrudeGeometry(shape,{depth:.006,bevelEnabled:false}));
 }
 return merged(parts);
}

function scarf(){return shared('tied-scarf',()=>{
 const parts=[];
 for(const side of [-1,1]){const g=polygon([[0,0],[side*.031,-.022],[side*.048,-.166],[side*.012,-.132]],.006);parts.push(g);}
 parts.push(ball(0,-.008,.006,.019,.016,.013));return merged(parts);
});}

function wristwatchGeometry(){return shared('reference-wristwatch-geo',()=>{
 const parts=[];
 const strap=new THREE.TorusGeometry(.035,.005,8,24);
 strap.rotateX(Math.PI/2);parts.push(strap);
 const dial=rounded(.019,.025,.009,.002).clone();
 dial.translate(0,0,.037);parts.push(dial);
 return merged(parts);
});}

function backpackParts(group){
 const straps=[];
 for(const side of [-1,1])straps.push(tube([[side*.115,1.076,-.13],[side*.147,1.10,-.035],[side*.132,1.008,.111],[side*.118,.854,.105],[side*.115,.784,-.08]],.016));
 mesh(group,'reference-backpack-straps',merged(straps),material('#3d517a',.78));
 const piping=[];
 for(const side of [-1,1])piping.push(tube([[side*.145,.778,-.21],[side*.158,.92,-.25],[side*.115,1.055,-.225],[side*.03,1.07,-.225]],.003));
 mesh(group,'reference-backpack-piping',merged(piping),material('#8491ac',.8));
}

export function buildReferenceAvatar(group){
 const [shirt,head,hair,left,right,shoeL,shoeR,armL,armR,scarfMesh,bag,pocket]=group.children;
 group.userData.referenceModel=true;group.userData.blinkPhase=Math.random()*4.7;
 
 shirt.geometry=shared('reference-shirt',()=>lathe([[.135,-.235],[.145,-.20],[.14,-.05],[.168,.10],[.164,.15],[.123,.19],[.055,.215]],36));
 shirt.position.set(0,.94,0);shirt.scale.set(1,1,.79);shirt.material=shirtWhite;

 head.geometry=childHead();head.position.set(0,1.38,0);head.scale.set(1,1,1);
 head.material=new THREE.MeshStandardMaterial({color:skinPalette.warm,vertexColors:true,roughness:.60});
 addFace(head,head.material);

 hair.geometry=scalp();hair.position.copy(head.position);hair.scale.set(1.02,1.02,1.03);hair.material=hairMat;hair.castShadow=false;

 for(const [arm,side] of [[armL,-1],[armR,1]]){
  arm.geometry=shared('reference-sleeve',()=>lathe([[.062,-.045],[.072,-.025],[.076,.035],[.067,.105],[.039,.125],[0,.13]],28));
  arm.position.set(side*.193,.995,0);arm.scale.set(1,1,.95);arm.rotation.z=side*.12;arm.material=shirtWhite;
  addHands(arm,head.material,side);
  mesh(arm,'reference-sleeve-cuff',shared('sleeve-cuff',()=>new THREE.TorusGeometry(.062,.004,6,28)),trim,0,-.038,0).rotation.x=Math.PI/2;
 }
 mesh(armL,'reference-wristwatch',wristwatchGeometry(),material('#1f232b',.4),0,-.315,0).visible=false;

 for(const [leg,side] of [[left,-1],[right,1]]){
  leg.geometry=shared('reference-leg',()=>whiteColors(lathe([[.040,-.16],[.043,-.12],[.056,-.06],[.054,.04],[.066,.16],[.072,.32],[0,.33]],28)));
  leg.position.set(side*.096,.30,0);leg.scale.set(1,1,.94);leg.material=head.material;
  const shorts=mesh(leg,'reference-shorts',shared('shorts-leg',()=>lathe([[.080,.125],[.083,.14],[.080,.27],[.072,.40]],28)),navy);
  const rearPocket=mesh(shorts,'reference-rear-pocket',shared('rear-pocket',()=>polygon([[-.028,.29],[.028,.29],[.027,.22],[0,.205],[-.027,.22]],.001)),trim,0,0,-.078);
  rearPocket.rotation.y=Math.PI;
  mesh(leg,'reference-shorts-hem',shared('shorts-hem',()=>lathe([[.081,.12],[.084,.125],[.084,.145],[.081,.15]],28)),trim);
  mesh(leg,'reference-sock',shared('school-sock',()=>lathe([[.043,-.155],[.046,-.15],[.052,-.045],[.054,-.035]],28)),white);
 }

 for(const [shoe,side] of [[shoeL,-1],[shoeR,1]]){
  shoe.geometry=shared('sneaker-upper',()=>{
   const g=new THREE.SphereGeometry(1,32,20),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const z=p.getZ(i)*.119;p.setXYZ(i,p.getX(i)*.068,Math.max(-.031,p.getY(i)*.055)*(z>.035?.80:1),z);}
   g.computeVertexNormals();return g;
  });
  shoe.position.set(side*.096,.070,.045);shoe.scale.set(1,1,1);shoe.material=white;addShoeDetails(shoe,side);
 }

 scarfMesh.geometry=scarf();scarfMesh.position.set(0,1.138,.131);scarfMesh.scale.set(1,1,1);scarfMesh.material=red;
 bag.geometry=rounded(.30,.35,.14,.04);bag.position.set(0,.904,-.175);bag.scale.set(1,1,1);bag.material=material('#3d517a',.8);
 pocket.geometry=rounded(.235,.145,.035,.018);pocket.position.set(0,.841,-.258);pocket.scale.set(1,1,1);pocket.material=material('#465d85',.8);
 backpackParts(group);

 const uniform=new THREE.Group();uniform.name='reference-uniform';group.add(uniform);
 mesh(uniform,'reference-skirt',skirt(),navy,0,.556,0);
 mesh(uniform,'reference-short-hips',rounded(.30,.11,.15,.03),navy,0,.660,0);
 mesh(uniform,'reference-waistband',shared('waistband',()=>lathe([[.14,-.024],[.145,-.021],[.145,.021],[.14,.024]],36)),navy,0,.695,0).scale.z=.83;
 mesh(uniform,'reference-boy-collar',shared('boy-collar',()=>collar(true)),white,0,1.134,.128);
 const collarEdge=mesh(uniform,'reference-girl-collar-trim',shared('girl-collar-trim',()=>collar(false)),navy,0,1.134,.126);collarEdge.scale.set(1.045,1.045,1);
 mesh(uniform,'reference-girl-collar',shared('girl-collar',()=>collar(false)),white,0,1.134,.128);
 const front=[];for(const y of [.79,.85,.91,.97])front.push(ball(.012,y,.121,.004,.004,.002));mesh(uniform,'reference-shirt-buttons',merged(front),material('#c8c9cf',.8));
 const seam=rounded(.003,.29,.002,.001);mesh(uniform,'reference-shirt-placket',seam,material('#dce0e7',.8),0,.865,.121);
 const belt=[];for(const x of [-.1,.1]){const g=rounded(.012,.035,.009,.002).clone();g.translate(x,.692,.123);belt.push(g);}mesh(uniform,'reference-belt-loops',merged(belt),trim);
 mesh(uniform,'reference-boy-belt',shared('boy-belt',()=>lathe([[.142,-.013],[.146,-.011],[.146,.011],[.142,.013]],36)),material('#1c202a',.6),0,.695,0).scale.z=.84;
 mesh(uniform,'reference-belt-buckle',shared('belt-buckle',()=>rounded(.028,.022,.006,.002)),material('#d5d9e2',.25),0,.695,.123);
 group.userData.humanProportions={footX:.096,footY:.070,footZ:.045,legY:.30};
}

export function updateReferenceAvatar(group,value,accent='#3d517a'){
 const avatar=normalizeAvatar(value),key=avatarKey(avatar)+accent;
 if(group.userData.appearanceKey===key)return;
 group.userData.appearanceKey=key;group.userData.avatar=avatar;
 const grade=Number(avatar.grade)||1;
 const config=gradeScales[grade]||gradeScales[1];
 group.scale.set(config.scale,config.scale,config.scale);
 const [,head,hair,left,right,shoeL,shoeR,armL,,scarfMesh,bag,pocket]=group.children;
 head.scale.set(config.head,config.head,config.head);
 hair.scale.set(config.head,config.head,config.head);
 group.userData.humanProportions={footX:.096*config.scale,footY:.070*config.scale,footZ:.045*config.scale,legY:.30*config.scale};

 head.material.color.set(skinPalette[avatar.skin]);
 const ear=head.getObjectByName('reference-inner-ears');if(ear)ear.material.color.set(skinPalette[avatar.skin]).offsetHSL(0,-.02,-.06);
 const skirtMode=avatar.outfit==='skirt',girl=avatar.style==='girl';
 const skirtMesh=group.getObjectByName('reference-skirt');if(skirtMesh)skirtMesh.visible=skirtMode;
 const boyCollar=group.getObjectByName('reference-boy-collar');if(boyCollar)boyCollar.visible=!girl;
 const girlCollar=group.getObjectByName('reference-girl-collar');if(girlCollar)girlCollar.visible=girl;
 const girlCollarTrim=group.getObjectByName('reference-girl-collar-trim');if(girlCollarTrim)girlCollarTrim.visible=girl;
 const beltLoops=group.getObjectByName('reference-belt-loops');if(beltLoops)beltLoops.visible=!skirtMode;
 const shortHips=group.getObjectByName('reference-short-hips');if(shortHips)shortHips.visible=!skirtMode;
 const boyBelt=group.getObjectByName('reference-boy-belt');if(boyBelt)boyBelt.visible=!skirtMode&&grade>=3;
 const beltBuckle=group.getObjectByName('reference-belt-buckle');if(beltBuckle)beltBuckle.visible=!skirtMode&&grade>=3;
 const watch=armL.getObjectByName('reference-wristwatch');if(watch)watch.visible=!girl&&grade>=3;

 const boySleeve=shared('reference-sleeve-boy',()=>lathe([[.062,-.045],[.072,-.025],[.076,.035],[.067,.105],[.039,.125],[0,.13]],28));
 const girlSleeve=shared('reference-sleeve-girl',()=>lathe([[.054,-.040],[.085,-.012],[.088,.045],[.072,.105],[.040,.125],[0,.13]],28));
 for(const arm of [armL,group.children[8]]){
  arm.geometry=girl?girlSleeve:boySleeve;
  const cuff=arm.getObjectByName('reference-sleeve-cuff');
  if(cuff){
   cuff.visible=girl;
   cuff.material=navy;
  }
 }

 // Update eye material (girl has winged lash, boy has sporty anime lash)
 const eyes=head.getObjectByName('reference-eyes');
 if(eyes&&eyes.userData){
  const mat=girl?eyes.userData.eyeMatGirl:eyes.userData.eyeMatBoy;
  if(eyes.userData.eyeL)eyes.userData.eyeL.material=mat;
  if(eyes.userData.eyeR)eyes.userData.eyeR.material=mat;
 }

 for(const leg of [left,right])for(const name of ['reference-shorts','reference-shorts-hem']){
  const part=leg.getObjectByName(name);if(part)part.visible=!skirtMode;
 }
 scarfMesh.visible=avatar.scarf;
 for(const shoe of [shoeL,shoeR]){
  const accentPart=shoe.getObjectByName('reference-shoe-accent');
  if(accentPart)accentPart.material.color.set(girl?'#f472b6':'#2c3957');
  shoe.material=girl?shoeWhite:shoeNavy;
 }
 bag.material.color.set(accent);pocket.material.color.set(accent).offsetHSL(0,-.05,.06);
 const straps=group.getObjectByName('reference-backpack-straps');if(straps)straps.material.color.set(accent);

 const bowColor=gradeRibbonColors[grade]||gradeRibbonColors[1];
 if(hair.userData.style!==avatar.hair||hair.userData.grade!==grade){
  for(const child of [...hair.children])hair.remove(child);
  const layered=mesh(hair,'reference-layered-hair',hairGeometry(avatar.hair),hairMat);
  layered.castShadow=false;hair.castShadow=false;
  if(['pigtails','braids'].includes(avatar.hair)){
   mesh(hair,'reference-pink-bows',bows(),material(bowColor,.60));
  }else if(avatar.hair==='ponytail'){
   mesh(hair,'reference-ponytail-bow',ponytailBow(grade),material(bowColor,.60));
  }
  hair.userData.style=avatar.hair;
  hair.userData.grade=grade;
 }
}
