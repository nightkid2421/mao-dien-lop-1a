import * as T from 'three';
import {sculptCast} from './school-sculpt.js';
import {attachContactShadow} from './pro-animator.js';

// The game uses stable body pivots for gestures, playground poses and emotes.
const slots=['Shirt','Face','Hair','LeftLeg','RightLeg','LeftShoe','RightShoe','LeftArm','RightArm','Scarf','Bag','BagTrim'];
const pivots=[
  [0,1.02,0],[0,1.41,0],[0,1.41,0],[-.107,.78,0],[.107,.78,0],
  [-.107,.08,.045],[.107,.08,.045],[-.195,1.19,0],[.195,1.19,0],
  [0,1.2,.17],[0,1,-.2],[0,1,-.2]
];
const cloth=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.74});
const hair=cloth.clone();
hair.roughness=.57;
const glass=cloth.clone();
glass.roughness=.4;
const empty=new T.BufferGeometry();
empty.setAttribute('position',new T.Float32BufferAttribute([],3));

function child(parent,name,geometry,material=cloth) {
  const node=new T.Mesh(geometry||empty,material);
  node.visible=!!geometry;
  node.name=name;
  node.castShadow=!!geometry;
  node.receiveShadow=true;
  parent.add(node);
  return node;
}

const previous=new WeakMap();
export function fitCharacter(group, design, scale) {
  const adult=design.teacher;
  const key=JSON.stringify(design);
  const old=previous.get(group);
  // Geometry is owned by this actor. Dispose it on restyling, but keep the
  // original twelve mesh objects that motion and multiplayer hold references to.
  if(old?.key===key) return;
  if(old){
    for(const geo of Object.values(old.parts))geo.dispose();
    for(const node of old.extras)group.remove(node);
  }
  const parts=sculptCast(design);
  const k=adult?.9:.722;
  const extras=[];
  const bagMaterial=old?.bagMaterial||cloth.clone();
  const translate=(name,pivot)=>{
    const shape=parts[name];
    if(shape)shape.translate(...pivot.map(v=>-v)).scale(k,k,k);
    return shape;
  };
  for(let i=0;i<slots.length;i++){
    const name=slots[i], node=group.children[i];
    if(!node || (adult && i>=9))continue;
    node.clear();
    node.geometry=translate(name,pivots[i])||empty;
    node.material=name==='Hair'?hair:name==='Bag'?bagMaterial:cloth;
    node.position.fromArray(pivots[i]).multiplyScalar(k);
    node.scale.setScalar(1);
    node.rotation.set(0,0,0);
    node.castShadow=node.receiveShadow=true;
    node.visible=node.geometry!==empty;
  }
  if(adult) for(const i of [9,10])group.children[i].visible=false;
  const [,head,scalp,l,r,,,arm]=group.children;
  const eyeY=1.296+.303*(adult?.79:1.04-(design.grade-1)*.03);
  const eyes=child(head,'reference-eyes',translate('Eyes',[0,eyeY,0]),glass);
  eyes.position.y=(eyeY-pivots[1][1])*k;
  if(parts.Glasses)child(head,'spectacles',translate('Glasses',pivots[1]),hair);
  if(parts.Bow)child(scalp,design.hair==='ponytail'?'reference-ponytail-bow':'reference-pink-bows',translate('Bow',pivots[2]));
  const watch=child(arm,'reference-wristwatch',translate('Watch',pivots[7]));
  watch.visible=adult||design.grade>=3;
  child(l,'reference-shorts',translate('LeftShorts',pivots[3]));
  child(r,'reference-shorts',translate('RightShorts',pivots[4]));
  for(const [name,id] of [['Skirt','reference-skirt'],['Hips','reference-short-hips'],['Dress','lotus-ao-dai']]){
    if(name==='Dress'?!adult:adult&&!parts[name])continue;
    const node=child(group,id,translate(name,[0,0,0]));
    extras.push(node);
  }
  group.userData.referenceModel=true;
  group.userData.blinkPhase??=Math.random()*4.7;
  group.userData.armSpread=.025;
  group.userData.humanProportions={footX:.107*k,footY:.08*k,footZ:.045*k,legY:.78*k};
  group.scale.setScalar(scale);
  attachContactShadow(group,adult?.88:.76,.8);
  previous.set(group,{key,parts,extras,bagMaterial});
}
