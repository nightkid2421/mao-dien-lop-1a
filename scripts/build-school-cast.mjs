// Rebuild with node scripts/build-school-cast.mjs. The motion-only rig was
// extracted from boy_grade3.glb in c561d27 with --extract-rig.
import { readFileSync, writeFileSync } from 'node:fs';
import { Quaternion, Vector3 } from 'three';
import { normalizeAvatar } from '../src/avatar-config.js';
import { sculptCast } from '../src/school-sculpt.js';

const root = new URL('../public/models/avatars/', import.meta.url);
const rigFile = new URL('school-motion.glb', import.meta.url);
function parse(file) {
  const data=readFileSync(file);
  const end=20+data.readUInt32LE(12);
  return [JSON.parse(data.toString('utf8',20,end)),data.subarray(end+8)];
}

function pack(doc,blocks) {
  const bin=Buffer.concat(blocks);
  doc.buffers=[{byteLength:bin.length}];
  const text=Buffer.from(JSON.stringify(doc));
  const json=Buffer.concat([text, Buffer.alloc((4-text.length%4)%4,32)]);
  const header=Buffer.alloc(20), chunk=Buffer.alloc(8);
  header.write('glTF');
  header.writeUInt32LE(2,4);
  header.writeUInt32LE(28+json.length+bin.length,8);
  header.writeUInt32LE(json.length,12);
  header.write('JSON',16);
  chunk.writeUInt32LE(bin.length);
  chunk.write('BIN',4);
  return Buffer.concat([header,json,chunk,bin]);
}

function append(doc,blocks,values,type,componentType,options={}) {
  const byteLength=values.byteLength;
  const data=Buffer.from(values.buffer,values.byteOffset,byteLength);
  const bufferView=doc.bufferViews.push({
    buffer:0,byteOffset:blocks.reduce((sum,b)=>sum+b.length,0),byteLength
  })-1;
  blocks.push(data,Buffer.alloc((4-byteLength%4)%4));
  const size={VEC3:3,VEC4:4,SCALAR:1}[type];
  return doc.accessors.push({bufferView,type,componentType,count:values.length/size,...options})-1;
}

function extractRig() {
  const [source,bin]=parse(new URL('boy_grade3.glb',root));
  if(source.nodes[30]?.name!=='StudentArmature') throw Error('Expected original rig from c561d27');
  const nodes=source.nodes.slice(0,19);
  nodes.push({...source.nodes[30],children:[18]});
  const doc={asset:{version:'2.0'},scene:0,scenes:[{nodes:[19]}],nodes,
    skins:source.skins,animations:source.animations,accessors:[],bufferViews:[]};
  const blocks=[], remap=new Map();
  function keep(id) {
    if(remap.has(id))return remap.get(id);
    const accessor=source.accessors[id],view=source.bufferViews[accessor.bufferView];
    const offset=view.byteOffset||0;
    const index=append(doc,blocks,bin.subarray(offset,offset+view.byteLength),accessor.type,
      accessor.componentType,{...accessor,bufferView:doc.bufferViews.length});
    remap.set(id,index);
    return index;
  }
  for(const skin of doc.skins)skin.inverseBindMatrices=keep(skin.inverseBindMatrices);
  for(const clip of doc.animations)for(const sampler of clip.samplers){
    sampler.input=keep(sampler.input);
    sampler.output=keep(sampler.output);
  }
  writeFileSync(rigFile,pack(doc,blocks));
}
if(process.argv.includes('--extract-rig'))extractRig();

// Rotate in the character's frontal plane, converted to each joint's local axes.
function retargetWave(doc,blocks) {
  const clip=doc.animations.find(a=>a.name==='Wave');
  const duration=doc.accessors[clip.samplers[0].input].max[0];
  const steps=24;
  const times=Float32Array.from({length:steps+1},(_,i)=>duration*i/steps);
  const input=append(doc,blocks,times,'SCALAR',5126,{min:[0],max:[times[steps]]});
  const axis=new Vector3(0,0,1);
  const rest=node=>new Quaternion(...(node.rotation||[0,0,0,1]));
  for(const [name,bend,swing] of [['UpperArm_R',-1.03,0],['LowerArm_R',-1.32,.34],['Hand_R',0,.13]]){
    const index=doc.nodes.findIndex(n=>n.name===name);
    const channel=clip.channels.find(c=>c.target.node===index && c.target.path==='rotation');
    const parent=new Quaternion();
    let ancestor=index;
    while((ancestor=doc.nodes.findIndex(n=>n.children?.includes(ancestor)))>=0){
      parent.premultiply(rest(doc.nodes[ancestor]));
    }
    const values=[];
    for(let i=0;i<=steps;i++){
      const t=i/steps;
      const rise=Math.min(1,4*t,4*(1-t));
      const angle=(bend+swing*Math.sin(t*Math.PI*8))*rise*rise*(3-2*rise);
      const q=parent.clone().invert().multiply(new Quaternion().setFromAxisAngle(axis,angle))
        .multiply(parent).multiply(rest(doc.nodes[index])).normalize();
      values.push(...q.toArray());
    }
    clip.samplers[channel.sampler]={input,output:append(doc,blocks,new Float32Array(values),'VEC4',5126)};
  }
}

function weights(name,x,y) {
  const side=x>0?'_L':'_R';
  const blend=(low,high,at,width)=>[low,high,Math.max(0,Math.min(1,(y-at)/width+.5))];
  if (['Hair','Eyes','Face','Bow','Glasses'].includes(name)) return ['Head'];
  if (name.endsWith('Shoe'))return ['Foot'+side];
  if (name.endsWith('Arm')||name==='Watch') {
    if (y<.89) return blend('Hand'+side,'LowerArm'+side,.70,.12);
    return blend('LowerArm'+side,'UpperArm'+side,1,.115);
  }
  if(name.endsWith('Shorts'))return blend('UpperLeg'+side,'Hips',.72,.15);
  if (name.endsWith('Leg'))return blend('LowerLeg'+side,'UpperLeg'+side,.458,.114);
  if (name==='Hips')return ['Hips'];
  if (name==='Skirt') {
    // Let the hem follow both knees across the center seam.
    if(y<.60)return ['UpperLeg_R','UpperLeg_L',Math.max(0,Math.min(1,.5+x/.30))];
    return blend('UpperLeg'+side,'Hips',.69,.14);
  }
  if (name==='Shirt')return blend('Spine','Chest',1.02,.19);
  return ['Chest'];
}

function primitive(doc,blocks,parts,material,blink=false) {
  const pos=[],normal=[],color=[],joints=[],influence=[],indices=[],delta=[];
  const bones=doc.skins[0].joints.map(i=>doc.nodes[i].name);
  const min=[Infinity,Infinity,Infinity],max=min.map(v=>-v);
  const id = name => {
    const i=bones.indexOf(name);
    if(i<0)throw Error('Missing joint '+name);
    return i;
  };
  for(const [name,g] of parts) {
    const {position:p,normal:n,color:c}=g.attributes;
    const seen=new Map(),map=[];
    for(let i=0;i<p.count;i++) {
      const v=[p.getX(i),p.getY(i),p.getZ(i)];
      const key=v.map(a=>Math.round(a*1e6)).join(',');
      if(seen.has(key)){map.push(seen.get(key));continue;}
      const index=pos.length/3;
      map.push(index);seen.set(key,index);
      const [a,b=a,t=0]=weights(name,v[0],v[1]);
      joints.push(id(a),id(b),0,0);
      const amount=Math.round(t*255);
      influence.push(255-amount,amount,0,0);
      if(blink) delta.push(0,(g.userData.eyeLine-v[1])*.94,0);
      v[1]+=doc.nodes[19].translation[1];
      pos.push(...v);
      for(let k=0;k<3;k++){
        min[k]=Math.min(min[k],v[k]);
        max[k]=Math.max(max[k],v[k]);
      }
      const length=Math.hypot(n.getX(i),n.getY(i),n.getZ(i));
      normal.push(...(length?[n.getX(i),n.getY(i),n.getZ(i)]:[0,1,0]));
      for(const ch of [c.getX(i),c.getY(i),c.getZ(i)])color.push(Math.round(255*ch));
      color.push(255);
    }
    for(let i=0;i<g.index.count;i+=3){
      const [a,b,c]=[0,1,2].map(k=>map[g.index.getX(i+k)]);
      if(a!==b&&b!==c&&c!==a) indices.push(a,b,c);
    }
  }
  const result={material,indices:append(doc,blocks,new Uint16Array(indices),'SCALAR',5123),attributes:{
    POSITION:append(doc,blocks,new Float32Array(pos),'VEC3',5126,{min,max}),
    NORMAL:append(doc,blocks,new Float32Array(normal),'VEC3',5126),
    COLOR_0:append(doc,blocks,new Uint8Array(color),'VEC4',5121,{normalized:true}),
    JOINTS_0:append(doc,blocks,new Uint8Array(joints),'VEC4',5121),
    WEIGHTS_0:append(doc,blocks,new Uint8Array(influence),'VEC4',5121,{normalized:true})
  }};
  if(blink)result.targets=[{POSITION:append(doc,blocks,new Float32Array(delta),'VEC3',5126,
    {min:[0,Math.min(...delta),0],max:[0,Math.max(...delta),0]})}];
  return result;
}

for(const style of ['boy','girl'])for(let grade=1;grade<=5;grade++){
  const [doc,bin]=parse(rigFile),blocks=[bin];
  retargetWave(doc,blocks);
  const parts=sculptCast(normalizeAvatar({style,grade}));
  parts.Eyes.userData.eyeLine=1.296+.303*(1.04-(grade-1)*.03);
  doc.asset.generator='Class.id.vn School Cast';
  doc.materials=[];doc.meshes=[];
  const sets={Uniform:[],Hair:[],Eyes:[],Bag:[],Face:[]};
  if(grade<3)delete parts.Watch;
  for(const [name,g] of Object.entries(parts)) (sets[name]||sets.Uniform).push([name,g]);
  for(const [name,items] of Object.entries(sets)){
    const base=name==='Bag' ? (style==='boy'?[.02,.19,.52,1]:[.84,.075,.216,1]):[1,1,1,1];
    const blink=name==='Eyes';
    const material=doc.materials.push({name,doubleSided:true,pbrMetallicRoughness:{
      baseColorFactor:base,metallicFactor:0,roughnessFactor:blink?.42:name==='Hair'?.57:.76
    }})-1;
    const mesh=doc.meshes.push({name,primitives:[primitive(doc,blocks,items,material,blink)],
      ...(blink?{weights:[0],extras:{targetNames:['Blink']}}:{})})-1;
    const node=doc.nodes.push({name:name==='Bag'?'schoolbag':name,mesh,skin:0})-1;
    doc.scenes[0].nodes.push(node);
  }
  const data=pack(doc,blocks);
  const filename=style+'_grade'+grade+'.glb';
  console.log(filename,data.length);
  if(data.length>700*1024)throw Error('Model exceeds 700 KiB');
  writeFileSync(new URL(filename,root),data);
}
