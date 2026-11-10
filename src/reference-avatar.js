import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey} from './avatar-config.js';

// Schoolchild proportions and clothing follow Vietnamese Primary School designs (Grades 1-5).
const cache=new Map();
const material=(color,roughness=.75)=>new THREE.MeshStandardMaterial({color,roughness});
const white=material('#f8f8f5',.78),navy=material('#263352',.88),trim=material('#3e4b70',.8);
const shirtWhite=material('#f8f8f5',.78);
const shoeWhite=material('#ffffff',.7),shoeNavy=material('#242e47',.7);
const hairMat=material('#2c201a',.60),pink=material('#f08aa8',.68);
if(typeof document!=='undefined'){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d');c.fillStyle='#dfd3c3';c.fillRect(0,0,256,256);
 for(let i=0;i<110;i++){const x=i*2.6;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x-5,65,x+8,180,x+2,256);c.strokeStyle=i%3?'#b6a08a':'#f1e2ce';c.lineWidth=.5;c.stroke();}
 const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;hairMat.map=map;
 const bump=map.clone();bump.colorSpace=THREE.NoColorSpace;hairMat.bumpMap=bump;hairMat.bumpScale=.0015;
}
const eyeWhite=new THREE.MeshPhysicalMaterial({color:'#fffdfa',roughness:.20,clearcoat:.6,clearcoatRoughness:.1});
const iris=material('#4e3424',.24),pupil=material('#18110e',.18),shine=new THREE.MeshBasicMaterial({color:'#ffffff'});
const lip=material('#b05c49',.85),mouth=material('#70362c',.93),tongue=material('#d8857d',.8),red=material('#d32f2f',.87);
const skinPalette={light:'#fde2d0',warm:'#f4cca9',tan:'#d49e77',deep:'#9c6d4e'};
const gradeRibbonColors={1:'#f08aa8',2:'#f5e8d8',3:'#ba68c8',4:'#e066a3',5:'#e91e63'};
const gradeScales={
 1:{scale:0.96,head:1.03},
 2:{scale:1.00,head:1.00},
 3:{scale:1.04,head:0.98},
 4:{scale:1.08,head:0.96},
 5:{scale:1.13,head:0.93}
};

function shared(key,create){if(!cache.has(key))cache.set(key,create());return cache.get(key);}
function lathe(points,segments=28){return new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),segments);}
function rounded(w,h,d,r=.015){return shared(`box:${w}:${h}:${d}:${r}`,()=>new RoundedBoxGeometry(w,h,d,3,r));}
function ball(x,y,z,sx,sy,sz){const g=new THREE.SphereGeometry(1,24,16);g.scale(sx,sy,sz);g.translate(x,y,z);return g;}
function tube(points,radius=.003){return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),14,radius,6,false);}
function merged(parts){const normalized=parts.map(p=>p.index?p.toNonIndexed():p);const geo=mergeGeometries(normalized,false);for(const p of new Set([...parts,...normalized]))p.dispose();return geo;}
function mesh(parent,name,geometry,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geometry,mat);m.name=name;m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
function whiteColors(geometry){const colors=new Float32Array(geometry.attributes.position.count*3);colors.fill(1);geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));return geometry;}
function skinParts(parts){const geo=merged(parts);return whiteColors(geo);}
function polygon(points,depth=.004){const shape=new THREE.Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();return new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.002,bevelThickness:.001,bevelSegments:2,steps:1});}

function childHead(){return shared('child-head',()=>{
 const geo=new THREE.SphereGeometry(1,56,40),p=geo.attributes.position,colors=[];
 for(let i=0;i<p.count;i++){
  const ux=p.getX(i),uy=p.getY(i),uz=p.getZ(i),lower=Math.max(0,-uy);
  const x=ux*.213*(1-lower*.13),y=uy*.237;
  let z=uz*.181;
  if(uz>0){
   const eye=Math.exp(-((Math.abs(x)-.085)**2/.0010+(y+.005)**2/.0012));
   z-=eye*.010;
   z+=.014*Math.exp(-(x*x/.0005+(y+.061)**2/.0006));
  }
  p.setXYZ(i,x,y,z);
  const blush=uz>0?Math.exp(-((Math.abs(x)-.13)**2/.0012+(y+.073)**2/.0009))*.16:0;
  colors.push(1,1-blush,1-blush*.92);
 }
 geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();return geo;
});}

function addFace(head,skin){
 const details=shared('face-skin',()=>skinParts([
  ball(-.210,-.040,-.002,.032,.047,.025),ball(.210,-.040,-.002,.032,.047,.025),
  ball(0,-.062,.181,.022,.018,.022),ball(0,-.227,-.012,.057,.074,.054)
 ]));mesh(head,'reference-face-skin',details,skin);
 const ears=shared('inner-ears',()=>merged([ball(-.224,-.041,.014,.012,.027,.009),ball(.224,-.041,.014,.012,.027,.009)]));
 const earMaterial=skin.clone();earMaterial.vertexColors=false;earMaterial.color.offsetHSL(0,-.02,-.06);mesh(head,'reference-inner-ears',ears,earMaterial);
 const eyes=new THREE.Group();eyes.name='reference-eyes';eyes.position.y=-.005;head.add(eyes);
 for(const [name,mat,rx,ry,rz,z,dy] of [
  ['sclera',eyeWhite,.043,.049,.017,.165,0],['iris',iris,.029,.034,.003,.182,-.003],['pupils',pupil,.018,.024,.002,.186,-.003]
 ])mesh(eyes,`reference-${name}`,shared(name,()=>merged([-1,1].map(side=>ball(side*.085,dy,z,rx,ry,rz)))),mat);
 mesh(eyes,'reference-eye-glints',shared('eye-glints',()=>merged([-1,1].flatMap(side=>[ball(side*.085-.010,.013,.190,.007,.008,.0015),ball(side*.085+.013,-.017,.190,.003,.0035,.0015)]))),shine);
 const brows=[],lids=[];
 for(const side of [-1,1]){
  brows.push(tube([[side*.048,.079,.150],[side*.079,.092,.159],[side*.117,.077,.146]],.005));
  lids.push(tube([[side*.046,.018,.173],[side*.077,.043,.178],[side*.112,.032,.170],[side*.128,.004,.161]],.002));
 }
 mesh(head,'reference-brows',merged(brows),hairMat);mesh(eyes,'reference-lids',merged(lids),hairMat,0,.005,0);
 const smileShape=new THREE.Shape();smileShape.moveTo(-.036,-.113);smileShape.quadraticCurveTo(0,-.123,.036,-.113);smileShape.quadraticCurveTo(.024,-.140,0,-.140);smileShape.quadraticCurveTo(-.024,-.140,-.036,-.113);
 const smileGeometry=new THREE.ShapeGeometry(smileShape,20);smileGeometry.translate(0,.127,0);const smile=mesh(head,'reference-smile',smileGeometry,mouth,0,-.121,.156);smile.scale.y=.22;
 mesh(head,'reference-lower-lip',tube([[-.03,-.120,.153],[0,-.127,.156],[.03,-.120,.153]],.0018),lip);
 const teeth=mesh(head,'reference-smile-teeth',shared('smile-teeth',()=>{
  const s=new THREE.Shape();s.moveTo(-.026,0);s.quadraticCurveTo(0,-.003,.026,0);s.lineTo(.024,.006);s.lineTo(-.024,.006);s.closePath();
  return new THREE.ShapeGeometry(s,12);
 }),white,0,-.118,.157);
 teeth.visible=true;
 mesh(head,'reference-smile-tongue',ball(0,-.137,.159,.015,.0035,.001),tongue).visible=false;
}

function lock(points,width,depth){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),frames=curve.computeFrenetFrames(18,false),pos=[],uv=[],indices=[];
 for(let i=0;i<=18;i++){
  const t=i/18,p=curve.getPointAt(t),radius=Math.max(.035,Math.sin((.12+t*.88)*Math.PI)**.65);
  for(let j=0;j<=10;j++){const a=j/10*Math.PI*2,v=p.clone().addScaledVector(frames.normals[i],Math.cos(a)*width*radius).addScaledVector(frames.binormals[i],Math.sin(a)*depth*radius);pos.push(v.x,v.y,v.z);uv.push(j/10,t);}
 }
 for(let i=0;i<18;i++)for(let j=0;j<10;j++){const a=i*11+j,b=a+11;indices.push(a,a+1,b,b,a+1,b+1);}
 const root=curve.getPointAt(0),rootIndex=pos.length/3;pos.push(root.x,root.y,root.z);uv.push(.5,0);for(let j=0;j<10;j++)indices.push(rootIndex,j+1,j);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

function hairGeometry(style){return shared(`hair:${style}`,()=>{
 const parts=[];
 const longHair=['pigtails','ponytail','bob','braids'].includes(style);
 if(longHair){
  for(let i=0;i<8;i++){
   const t=i/7,x=-.13+t*.25;
   parts.push(lock([[x*.55,.19,-.015],[x-.015,.223,.065],[x+.008,.15,.145],[x+.020,.082+.028*Math.sin(i*1.7),.168]],.025,.006));
  }
 }else{
  for(let i=0;i<9;i++){
   const t=i/8,x=-.14+t*.26,arch=Math.sin(t*Math.PI);
   parts.push(lock([[x*.65,.17+arch*.025,-.035],[x-.025,.24+arch*.02,.014],[x+.015,.193+arch*.02,.125],[x+.025,.075+arch*.065+.009*Math.sin(i*2.4),.17]],.034,.007));
  }
  for(let i=0;i<3;i++)parts.push(lock([[-.075+i*.025,.19,-.03],[-.09+i*.03,.27-i*.005,.018],[-.01+i*.035,.246-i*.005,.10],[.09+i*.02,.175-i*.015,.13]],.036,.009));
 }
 for(const side of [-1,1])for(let i=0;i<6;i++){
  const t=i/5;parts.push(lock([[side*.075,.194,-.08],[side*.175,.125,-.08-t*.035],[side*.207,.015,-.035-t*.08],[side*.183,-.10+t*.025,-.045-t*.07]],.025,.006));
 }
 for(let i=0;i<9;i++){const x=-.14+i*.035;parts.push(lock([[x,.19,-.07],[x+.015,.11,-.17],[x-.01,-.035,-.19],[x*.85,-.125+.022*Math.sin(i*2.1),-.135]],.028,.006));}
 if(style==='bob')for(const side of [-1,1])for(let i=0;i<5;i++)parts.push(lock([[side*.15,.07,-.03],[side*.215,-.06,-.065],[side*.21,-.19,-.07],[side*.17,-.22,-.065-i*.012]],.026,.020));
 if(style==='pigtails')for(const side of [-1,1])for(let i=0;i<4;i++){
  const a=i*Math.PI*2/4;parts.push(lock([[side*.21,-.025,-.035],[side*(.28+Math.cos(a)*.025),-.09,-.055+Math.sin(a)*.035],[side*(.31+Math.cos(a)*.025),-.19,-.06+Math.sin(a)*.035],[side*.25,-.28,-.03]],.033,.013));
 }
 if(style==='ponytail')for(let i=0;i<7;i++){const a=i*Math.PI*2/7;parts.push(lock([[0,.025,-.17],[Math.cos(a)*.04,-.07,-.22+Math.sin(a)*.025],[Math.cos(a)*.035,-.21,-.23+Math.sin(a)*.025],[.015,-.29,-.15]],.028,.018));}
 if(style==='braids')for(const side of [-1,1])for(let i=0;i<3;i++){const points=[];for(let j=0;j<15;j++){const a=j*.9+i*Math.PI*2/3;points.push([side*.217+Math.cos(a)*.014,-.04-j*.017,-.055+Math.sin(a)*.014]);}parts.push(tube(points,.011));}
 return merged(parts);
});}

function scalp(){return shared('reference-scalp',()=>{
 const g=new THREE.SphereGeometry(1,40,28,0,Math.PI*2,0,Math.PI/2),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),phi=Math.atan2(z,-x),t=Math.acos(THREE.MathUtils.clamp(y,-1,1))/(Math.PI/2),front=(Math.sin(phi)+1)*.5;
  const theta=t*(2.13-.96*front**3);
  p.setXYZ(i,-.219*Math.cos(phi)*Math.sin(theta),.248*Math.cos(theta),.190*Math.sin(phi)*Math.sin(theta));
 }
 g.computeVertexNormals();return g;
});}

function bows(){return shared('bows',()=>{
 const parts=[];
 for(const side of [-1,1]){
  for(const flip of [-1,1]){const g=polygon([[0,0],[flip*.033,.025],[flip*.045,.013],[flip*.038,-.015]],.012);g.rotateZ(side*.3);g.translate(side*.235,-.018,.024);parts.push(g);}
  parts.push(ball(side*.235,-.018,.035,.012,.014,.012));
 }
 return merged(parts);
});}

function ponytailBow(grade=1){return shared(`ponytail-bow:${grade}`,()=>{
 const parts=[];
 const ring=new THREE.TorusGeometry(.026,.009,8,20);
 ring.rotateX(Math.PI/2);ring.translate(0,.025,-.17);parts.push(ring);
 if(grade===1||grade===3||grade===5){
  const scale=grade===5?1.35:1.0;
  for(const flip of [-1,1]){
   const g=polygon([[0,0],[flip*.035*scale,.025*scale],[flip*.046*scale,.012*scale],[flip*.036*scale,-.016*scale]],.012);
   g.rotateY(Math.PI);g.translate(0,.045,-.18);parts.push(g);
  }
  parts.push(ball(0,.045,-.19,.012,.015,.012));
  if(grade===5){
   for(const side of [-.012,.012]){
    parts.push(tube([[side,.045,-.19],[side*1.5,-.06,-.22],[side*2.2,-.17,-.19]],.0035));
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

function skirt(){return shared('pleated-skirt',()=>{
 const g=new THREE.CylinderGeometry(.148,.239,.285,120,8,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),t=(.1425-y)/.285;
  const pleat=1+Math.sin(a*16)*(.008+t*.045);p.setXYZ(i,x*pleat,y,z*pleat*.84);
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
 shirt.geometry=shared('reference-shirt',()=>lathe([[.135,-.235],[.145,-.20],[.14,-.05],[.168,.10],[.164,.15],[.123,.19],[.055,.215]],36));shirt.position.set(0,.94,0);shirt.scale.set(1,1,.79);shirt.material=shirtWhite;
 head.geometry=childHead();head.position.set(0,1.40,0);head.scale.set(1,1,1);head.material=new THREE.MeshStandardMaterial({color:skinPalette.warm,vertexColors:true,roughness:.64});addFace(head,head.material);
 hair.geometry=scalp();hair.position.copy(head.position);hair.scale.set(1,1,1);hair.material=hairMat;
 for(const [arm,side] of [[armL,-1],[armR,1]]){
  arm.geometry=shared('reference-sleeve',()=>lathe([[.062,-.045],[.072,-.025],[.076,.035],[.067,.105],[.039,.125],[0,.13]],28));arm.position.set(side*.193,.995,0);arm.scale.set(1,1,.95);arm.rotation.z=side*.12;arm.material=shirtWhite;addHands(arm,head.material,side);
  mesh(arm,'reference-sleeve-cuff',shared('sleeve-cuff',()=>new THREE.TorusGeometry(.062,.004,6,28)),trim,0,-.038,0).rotation.x=Math.PI/2;
 }
 mesh(armL,'reference-wristwatch',wristwatchGeometry(),material('#1f232b',.4),0,-.315,0).visible=false;
 for(const [leg,side] of [[left,-1],[right,1]]){
  leg.geometry=shared('reference-leg',()=>whiteColors(lathe([[.040,-.16],[.043,-.12],[.056,-.06],[.054,.04],[.066,.16],[.072,.32],[0,.33]],28)));leg.position.set(side*.096,.30,0);leg.scale.set(1,1,.94);leg.material=head.material;
  const shorts=mesh(leg,'reference-shorts',shared('shorts-leg',()=>lathe([[.080,.125],[.083,.14],[.080,.27],[.072,.40]],28)),navy);
  const rearPocket=mesh(shorts,'reference-rear-pocket',shared('rear-pocket',()=>polygon([[-.028,.29],[.028,.29],[.027,.22],[0,.205],[-.027,.22]],.001)),trim,0,0,-.078);rearPocket.rotation.y=Math.PI;
  mesh(leg,'reference-shorts-hem',shared('shorts-hem',()=>lathe([[.081,.12],[.084,.125],[.084,.145],[.081,.15]],28)),trim);
  mesh(leg,'reference-sock',shared('school-sock',()=>lathe([[.043,-.155],[.046,-.15],[.052,-.045],[.054,-.035]],28)),white);
 }
 for(const [shoe,side] of [[shoeL,-1],[shoeR,1]]){
  shoe.geometry=shared('sneaker-upper',()=>{const g=new THREE.SphereGeometry(1,32,20),p=g.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)*.119;p.setXYZ(i,p.getX(i)*.068,Math.max(-.031,p.getY(i)*.055)*(z>.035?.80:1),z);}g.computeVertexNormals();return g;});shoe.position.set(side*.096,.070,.045);shoe.scale.set(1,1,1);shoe.material=white;addShoeDetails(shoe,side);
 }
 scarfMesh.geometry=scarf();scarfMesh.position.set(0,1.138,.131);scarfMesh.scale.set(1,1,1);scarfMesh.material=red;
 bag.geometry=rounded(.30,.35,.14,.04);bag.position.set(0,.904,-.175);bag.scale.set(1,1,1);bag.material=material('#3d517a',.8);
 pocket.geometry=rounded(.235,.145,.035,.018);pocket.position.set(0,.841,-.258);pocket.scale.set(1,1,1);pocket.material=material('#465d85',.8);backpackParts(group);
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
   mesh(hair,'reference-pink-bows',bows(),material(bowColor,.68));
  }else if(avatar.hair==='ponytail'){
   mesh(hair,'reference-ponytail-bow',ponytailBow(grade),material(bowColor,.68));
  }
  hair.userData.style=avatar.hair;
  hair.userData.grade=grade;
 }
}
