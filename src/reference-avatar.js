import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey} from './avatar-config.js';

// Pixar/Disney-styled Vietnamese Primary School 3D Avatars (Grades 1-5)
const cache=new Map();
const material=(color,roughness=.75)=>new THREE.MeshStandardMaterial({color,roughness});
const white=material('#faf9f6',.78),navy=material('#243150',.88),trim=material('#3b4a6f',.8);
const shirtWhite=material('#faf9f6',.78);
const shoeWhite=material('#ffffff',.65),shoeNavy=material('#222e48',.72);
const hairMat=material('#2b201a',.58),pink=material('#f08aa8',.65);

if(typeof document!=='undefined'){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d');
 c.fillStyle='#2b201a';c.fillRect(0,0,256,256);
 for(let i=0;i<120;i++){
  const x=i*2.2;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x-4,60,x+6,180,x+1,256);
  c.strokeStyle=i%2===0?'#3d2e26':'#1f1713';c.lineWidth=1.2;c.stroke();
 }
 const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;
 hairMat.map=map;
}

const eyeWhite=new THREE.MeshPhysicalMaterial({color:'#ffffff',roughness:.12,clearcoat:.9,clearcoatRoughness:.05});
const irisMat=material('#4a3120',.20),pupilMat=material('#120d0a',.15),shine=new THREE.MeshBasicMaterial({color:'#ffffff'});
const lip=material('#b85c49',.82),mouth=material('#662e24',.95),tongue=material('#d8857d',.8),red=material('#d32f2f',.87);
const skinPalette={light:'#fde6d6',warm:'#f5d0b0',tan:'#d69f78',deep:'#9e6e4f'};
const gradeRibbonColors={1:'#f08aa8',2:'#f5e8d8',3:'#ba68c8',4:'#e066a3',5:'#e91e63'};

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

// Sculpted Pixar/Disney Child Head with chubby cheeks, soft chin and cute button nose
function childHead(){return shared('child-head',()=>{
 const geo=new THREE.SphereGeometry(1,64,48),p=geo.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
  const ux=p.getX(i),uy=p.getY(i),uz=p.getZ(i);
  let x=ux*.224, y=uy*.236, z=uz*.192;
  
  if(uz > 0){
   // Eye socket gentle indentation
   const eye=Math.exp(-((Math.abs(x)-.082)**2/.0018+(y+.008)**2/.0020));
   z -= eye*.018;

   // Adorable chubby cheeks
   const cheek=Math.exp(-((Math.abs(x)-.118)**2/.0025+(y+.052)**2/.0020));
   x += Math.sign(x)*cheek*.025;
   y -= cheek*.005;
   z += cheek*.038;

   // Cute button nose
   const nose=Math.exp(-(x**2/.00032+(y+.038)**2/.0006));
   z += nose*.026;

   // Soft rounded child chin
   const chin=Math.exp(-(x**2/.0012+(y+.142)**2/.0014));
   z += chin*.018;
   y -= chin*.004;
  }
  
  // Taper lower jaw gently
  const lower=Math.max(0,-uy);
  x *= (1 - lower*.10);
  p.setXYZ(i,x,y,z);

  // Soft rosy peach cheek blush
  const blush = uz > 0 ? Math.exp(-((Math.abs(x)-.115)**2/.0016+(y+.062)**2/.0014))*.26 : 0;
  colors.push(1, 1 - blush*.85, 1 - blush*.78);
 }
 geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 geo.computeVertexNormals();
 return geo;
});}

function addFace(head,skin){
 const details=shared('face-skin',()=>skinParts([
  ball(-.212,-.038,-.002,.034,.050,.026),ball(.212,-.038,-.002,.034,.050,.026), // Outer earlobes
  ball(0,-.040,.192,.022,.017,.022), // Nose tip
  ball(0,-.218,-.012,.058,.076,.056) // Neck blend
 ]));mesh(head,'reference-face-skin',details,skin);

 const ears=shared('inner-ears',()=>merged([ball(-.224,-.039,.012,.013,.028,.010),ball(.224,-.039,.012,.013,.028,.010)]));
 const earMaterial=skin.clone();earMaterial.vertexColors=false;earMaterial.color.offsetHSL(0,-.02,-.06);mesh(head,'reference-inner-ears',ears,earMaterial);

 const eyes=new THREE.Group();eyes.name='reference-eyes';eyes.position.y=-.012;head.add(eyes);

 // Large, expressive Disney/Pixar anime eyes
 for(const [name,mat,rx,ry,rz,z,dy] of [
  ['sclera',eyeWhite,.058,.068,.020,.172,0],
  ['iris',irisMat,.042,.050,.006,.188,-.003],
  ['pupils',pupilMat,.026,.033,.003,.192,-.003]
 ])mesh(eyes,`reference-${name}`,shared(name,()=>merged([-1,1].map(side=>ball(side*.082,dy,z,rx,ry,rz)))),mat);

 // Rich catchlights (sparkling eye glints)
 mesh(eyes,'reference-eye-glints',shared('eye-glints',()=>merged([-1,1].flatMap(side=>[
  ball(side*.082-.014,.022,.195,.011,.013,.0025), // Big upper catchlight
  ball(side*.082+.015,-.020,.195,.005,.006,.0020), // Small lower catchlight
  ball(side*.082-.002,-.024,.194,.004,.004,.0015)  // Subtle spark
 ]))),shine);

 // Eyelids, Eyelashes, Eyebrows
 const brows=[],lids=[],lashes=[];
 for(const side of [-1,1]){
  // Soft arched eyebrows
  brows.push(tube([[side*.038,.082,.156],[side*.078,.102,.168],[side*.124,.082,.152]],.006));
  // Double eyelid crease
  lids.push(tube([[side*.036,.060,.178],[side*.078,.076,.185],[side*.120,.062,.172]],.0025));
  // Thick cartoon upper eyeliner with winged outer tip
  lashes.push(tube([[side*.028,.038,.176],[side*.062,.054,.188],[side*.100,.048,.186],[side*.132,.032,.174],[side*.146,.044,.166]],.0048));
 }
 mesh(head,'reference-brows',merged(brows),hairMat);
 mesh(eyes,'reference-lids',merged(lids),hairMat,0,.005,0);
 mesh(eyes,'reference-eyelashes',merged(lashes),hairMat,0,0,0);

 // Cheerful warm Pixar smile with white teeth
 const smileShape=new THREE.Shape();
 smileShape.moveTo(-.042,-.108);
 smileShape.quadraticCurveTo(0,-.120,.042,-.108);
 smileShape.quadraticCurveTo(.028,-.144,0,-.144);
 smileShape.quadraticCurveTo(-.028,-.144,-.042,-.108);
 const smileGeometry=new THREE.ShapeGeometry(smileShape,24);smileGeometry.translate(0,.127,0);
 const smile=mesh(head,'reference-smile',smileGeometry,mouth,0,-.118,.158);
 smile.scale.y=.26;

 mesh(head,'reference-lower-lip',tube([[-.034,-.124,.156],[0,-.132,.160],[.034,-.124,.156]],.0025),lip);

 // Neat white upper teeth row
 const teeth=mesh(head,'reference-smile-teeth',shared('smile-teeth',()=>{
  const s=new THREE.Shape();
  s.moveTo(-.032,0);s.quadraticCurveTo(0,-.004,.032,0);s.lineTo(.030,.008);s.lineTo(-.030,.008);s.closePath();
  return new THREE.ShapeGeometry(s,16);
 }),white,0,-.114,.159);
 teeth.visible=true;
}

// Thick, stylized volumetric 3D hair lock (curved tapered clump)
function lock(points,width,depth){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),frames=curve.computeFrenetFrames(20,false),pos=[],uv=[],indices=[];
 for(let i=0;i<=20;i++){
  const t=i/20,p=curve.getPointAt(t),radius=Math.max(.04,Math.sin((.1+t*.9)*Math.PI)**.65);
  for(let j=0;j<=12;j++){
   const a=j/12*Math.PI*2;
   const v=p.clone().addScaledVector(frames.normals[i],Math.cos(a)*width*radius).addScaledVector(frames.binormals[i],Math.sin(a)*depth*radius);
   pos.push(v.x,v.y,v.z);uv.push(j/12,t);
  }
 }
 for(let i=0;i<20;i++)for(let j=0;j<12;j++){const a=i*13+j,b=a+13;indices.push(a,a+1,b,b,a+1,b+1);}
 const root=curve.getPointAt(0),rootIndex=pos.length/3;pos.push(root.x,root.y,root.z);uv.push(.5,0);for(let j=0;j<12;j++)indices.push(rootIndex,j+1,j);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

function scalp(){return shared('reference-scalp',()=>{
 const g=new THREE.SphereGeometry(1,48,32,0,Math.PI*2,0,Math.PI/2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),phi=Math.atan2(z,-x),t=Math.acos(THREE.MathUtils.clamp(y,-1,1))/(Math.PI/2),front=(Math.sin(phi)+1)*.5;
  const theta=t*(2.28-.98*front**2.5);
  p.setXYZ(i,-.232*Math.cos(phi)*Math.sin(theta),.256*Math.cos(theta),.204*Math.sin(phi)*Math.sin(theta));
 }
 g.computeVertexNormals();return g;
});}

function hairGeometry(style){return shared(`hair:${style}`,()=>{
 const parts=[];
 const isGirl=['pigtails','ponytail','bob','braids'].includes(style);

 if(isGirl){
  // Full curtain & swept bangs (Tóc mái cong mềm mại phủ trán)
  for(let i=0;i<10;i++){
   const t=i/9,x=-.14+t*.28,arch=Math.sin(t*Math.PI);
   parts.push(lock([
    [x*.65,.210+arch*.025,-.01],
    [x*.90,.245+arch*.015,.065],
    [x*1.05,.175+arch*.012,.155],
    [x*1.12+Math.sin(i*2.2)*.015,.095+arch*.022,.184]
   ],.038,.018));
  }
  // Face framing side strands (Tóc mai 2 bên má dài qua cằm)
  for(const side of [-1,1]){
   parts.push(lock([[side*.14,.17,.08],[side*.19,.09,.12],[side*.21,-.04,.11],[side*.18,-.17,.08],[side*.15,-.23,.05]],.034,.018));
   parts.push(lock([[side*.17,.15,-.02],[side*.22,.04,.02],[side*.23,-.09,-.01],[side*.20,-.19,-.02]],.032,.016));
  }
  // Crown and back locks
  for(let i=0;i<12;i++){
   const x=-.16+i*.029;
   parts.push(lock([[x*.8,.24,-.05],[x,.26,-.14],[x*1.05,.13,-.21],[x*.95,-.07,-.22]],.042,.018));
  }
 }else{
  // Handsome Korean/Pixar textured boy bangs (Tóc mái tỉa lớp tự nhiên)
  for(let i=0;i<11;i++){
   const t=i/10,x=-.16+t*.32,arch=Math.sin(t*Math.PI);
   parts.push(lock([
    [x*.7,.205+arch*.03,-.02],
    [x*.95-.02,.255+arch*.02,.05],
    [x*1.05+.02,.190+arch*.025,.145],
    [x*1.10+.035,.095+arch*.045+.01*Math.sin(i*2.5),.184]
   ],.042,.020));
  }
  // Crown textured volume tufts
  for(let i=0;i<5;i++){
   const x=-.10+i*.05;
   parts.push(lock([[x*.7,.21,-.02],[x-.03,.29,.02],[x+.02,.27,.10],[x+.04,.20,.14]],.045,.022));
  }
  // Sides and nape
  for(const side of [-1,1])for(let i=0;i<6;i++){
   const t=i/5;
   parts.push(lock([[side*.08,.20,-.07],[side*.18,.13,-.08-t*.03],[side*.21,.02,-.04-t*.07],[side*.19,-.09+t*.02,-.05-t*.06]],.036,.016));
  }
  for(let i=0;i<10;i++){
   const x=-.15+i*.033;
   parts.push(lock([[x,.20,-.06],[x+.01,.12,-.17],[x-.01,-.02,-.20],[x*.9,-.13+.02*Math.sin(i*2),-.15]],.038,.016));
  }
 }

 // Style-specific extensions
 if(style==='pigtails'){
  // Big voluminous twin pigtails curving gracefully down (Lớp 1 bé gái)
  for(const side of [-1,1]){
   for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5;
    const offX=Math.cos(a)*.025,offY=Math.sin(a)*.025;
    parts.push(lock([
     [side*(.22+offX),-.02+offY,-.04],
     [side*(.30+offX),-.08+offY,-.06],
     [side*(.33+offX),-.18+offY,-.06],
     [side*(.26+offX),-.29+offY,-.03],
     [side*(.20+offX),-.33+offY,-.01]
    ],.045,.024));
   }
  }
 }else if(style==='ponytail'){
  // High voluminous ponytail cascading down in an S-curve (Lớp 2-5 bé gái)
  for(let i=0;i<8;i++){
   const a=i*Math.PI*2/8;
   const rx=Math.cos(a)*.035,ry=Math.sin(a)*.035;
   parts.push(lock([
    [rx,.06+ry,-.16],
    [rx*1.2,-.03+ry,-.23],
    [rx*1.3,-.16+ry,-.26],
    [rx*1.1,-.28+ry,-.22],
    [rx*.6,-.38+ry,-.16]
   ],.042,.024));
  }
 }else if(style==='bob'){
  for(const side of [-1,1])for(let i=0;i<6;i++){
   parts.push(lock([[side*.16,.08,-.03],[side*.22,-.05,-.06],[side*.22,-.18,-.07],[side*.18,-.23,-.06-i*.01]],.035,.022));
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
function bows(){return shared('bows',()=>{
 const parts=[];
 for(const side of [-1,1]){
  for(const flip of [-1,1]){
   const g=polygon([[0,0],[flip*.042,.032],[flip*.058,.016],[flip*.048,-.020]],.015);
   g.rotateZ(side*.35);
   g.translate(side*.24,-.018,.01);
   parts.push(g);
  }
  // Bow knot ball
  parts.push(ball(side*.24,-.018,.025,.015,.018,.015));
  // Ribbon tails
  for(const flip of [-.012,.012]){
   parts.push(tube([[side*.24+flip,-.018,.02],[side*.26+flip,-.08,.01],[side*.27+flip,-.14,-.01]],.004));
  }
 }
 return merged(parts);
});}

// Ponytail Ribbon/Scrunchie for Grades 2-5
function ponytailBow(grade=1){return shared(`ponytail-bow:${grade}`,()=>{
 const parts=[];
 const ring=new THREE.TorusGeometry(.032,.011,10,24);
 ring.rotateX(Math.PI/2);ring.translate(0,.06,-.16);parts.push(ring);
 
 if(grade===1||grade===3||grade===5){
  const scale=grade===5?1.45:1.1;
  for(const flip of [-1,1]){
   const g=polygon([[0,0],[flip*.042*scale,.032*scale],[flip*.058*scale,.016*scale],[flip*.046*scale,-.020*scale]],.015);
   g.rotateY(Math.PI);g.translate(0,.08,-.18);parts.push(g);
  }
  parts.push(ball(0,.08,-.19,.015*scale,.018*scale,.015*scale));
  if(grade===5){
   // Flowing ribbon streamers for Grade 5
   for(const side of [-.016,.016]){
    parts.push(tube([[side,.08,-.19],[side*1.6,-.06,-.24],[side*2.4,-.22,-.21]],.0045));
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
function skirt(){return shared('pleated-skirt',()=>{
 const g=new THREE.CylinderGeometry(.148,.246,.285,128,8,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),t=(.1425-y)/.285;
  const pleat=1+Math.sin(a*16)*(.010+t*.050);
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
 head.material=new THREE.MeshStandardMaterial({color:skinPalette.warm,vertexColors:true,roughness:.64});
 addFace(head,head.material);

 hair.geometry=scalp();hair.position.copy(head.position);hair.scale.set(1,1,1);hair.material=hairMat;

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

 for(const leg of [left,right])for(const name of ['reference-shorts','reference-shorts-hem']){
  const part=leg.getObjectByName(name);if(part)part.visible=!skirtMode;
 }
 scarfMesh.visible=avatar.scarf;
 for(const shoe of [shoeL,shoeR]){
  const accentPart=shoe.getObjectByName('reference-shoe-accent');
  if(accentPart)accentPart.material.color.set(girl?'#d890ac':'#2c3957');
  shoe.material=girl?shoeWhite:shoeNavy;
 }
 bag.material.color.set(accent);pocket.material.color.set(accent).offsetHSL(0,-.05,.06);
 const straps=group.getObjectByName('reference-backpack-straps');if(straps)straps.material.color.set(accent);

 const bowColor=gradeRibbonColors[grade]||gradeRibbonColors[1];
 if(hair.userData.style!==avatar.hair||hair.userData.grade!==grade){
  for(const child of [...hair.children])hair.remove(child);
  mesh(hair,'reference-layered-hair',hairGeometry(avatar.hair),hairMat);
  if(['pigtails','braids'].includes(avatar.hair)){
   mesh(hair,'reference-pink-bows',bows(),material(bowColor,.65));
  }else if(avatar.hair==='ponytail'){
   mesh(hair,'reference-ponytail-bow',ponytailBow(grade),material(bowColor,.65));
  }
  hair.userData.style=avatar.hair;
  hair.userData.grade=grade;
 }
}
