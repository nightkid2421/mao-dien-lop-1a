import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import anatomy from './assets/human-anatomy.json' with {type: 'json'};
import {blinkCurve} from './pro-animator.js';

let headGeometry, scalpGeometry, handGeometry;
function buffer(data) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(data.position, 3));
  geometry.setIndex(data.index);
  if (data.color) geometry.setAttribute('color', new THREE.Float32BufferAttribute(data.color, 3));
  geometry.computeVertexNormals();
  return geometry;
}
export function sculptHead() {
  if (!headGeometry) {
    headGeometry = buffer(anatomy.head);
    headGeometry.morphAttributes.position = [new THREE.Float32BufferAttribute(anatomy.head.blink, 3)];
    headGeometry.morphTargetsRelative = true;
    // Blend the cropped lower neck into the collar without moving the chin.
    const p=headGeometry.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      if(y<-.115&&z<.075){
        let t=THREE.MathUtils.clamp((-.115-y)/.065,0,1);t=t*t*(3-2*t);
        const angle=Math.atan2(x,z+.015);
        p.setXYZ(i,THREE.MathUtils.lerp(x,Math.sin(angle)*.043,t),y-.065*t,THREE.MathUtils.lerp(z,Math.cos(angle)*.042-.015,t));
      }
    }
    headGeometry.computeVertexNormals();
    headGeometry.computeBoundingBox();
  }
  return headGeometry;
}
export function fittedScalp() {
  if (!scalpGeometry) {
    scalpGeometry = sculptHead().clone();
    scalpGeometry.morphAttributes={};scalpGeometry.morphTargetsRelative=false;
    const p=scalpGeometry.attributes.position,n=sculptHead().attributes.normal;
    for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.0015,p.getY(i)+n.getY(i)*.0015,p.getZ(i)+n.getZ(i)*.0015);
    scalpGeometry.deleteAttribute('color');
    scalpGeometry.computeVertexNormals();
  }
  return scalpGeometry;
}
const sphere = new THREE.SphereGeometry(1, 16, 12);
function ellipsoid(parts, x, y, z, sx, sy, sz) {
  const geometry = sphere.clone();geometry.scale(sx,sy,sz);geometry.translate(x,y,z);parts.push(geometry);
}
function assembled(parent,name,parts,material) {
  const geometry=mergeGeometries(parts,false);parts.forEach(p=>p.dispose());
  const mesh=new THREE.Mesh(geometry,material);mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
const white = new THREE.MeshPhysicalMaterial({color:'#dcd5c8',roughness:.22,clearcoat:.7,clearcoatRoughness:.12});
const iris = new THREE.MeshStandardMaterial({color:'#493a28',roughness:.38});
const pupil = new THREE.MeshStandardMaterial({color:'#171510',roughness:.25});
const brow = new THREE.MeshStandardMaterial({color:'#332a23',roughness:.95});
export function addHumanFace(head) {
  head.updateMorphTargets();
  const eyes=new THREE.Group();eyes.name='avatar-eyes';head.add(eyes);
  for (const [name,material,rx,ry,rz,z] of [
    ['eye-whites',white,.024,.023,.024,.098],
    ['irises',iris,.0105,.0105,.0025,.121],
    ['pupils',pupil,.0042,.0042,.0015,.1235]
  ]) {
    const parts=[];for(const side of [-1,1])ellipsoid(parts,side*.038,.011,z,rx,ry,rz);
    assembled(eyes,name,parts,material);
  }
  const brows=[];
  for(const side of [-1,1]){
    for(let i=0;i<28;i++){
      const t=i/27,x=.019+t*.042,y=.037+Math.sin(t*Math.PI)*.004-t*.004,z=.128-t*t*.01;
      const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(side*x,y-.001,z),new THREE.Vector3(side*(x+.002),y+.002,z+.0005),new THREE.Vector3(side*(x+.004),y+.0025,z)]);
      brows.push(new THREE.TubeGeometry(curve,3,.00035*(1-t*.5),3,false));
    }
  }
  assembled(head,'eyebrows',brows,brow);
}
function anatomicalHand() {
  if (!handGeometry) {
    handGeometry=buffer(anatomy.hand);
    const p=handGeometry.attributes.position;
    // Rotate the source hand from its relaxed A-pose into a hanging hand.
    const wrist=new THREE.Vector3(3.20,.29,.88);
    const axis=new THREE.Vector3(.55,-1.1,1.35).normalize();
    const rotation=new THREE.Quaternion().setFromUnitVectors(axis,new THREE.Vector3(0,-1,0));
    const v=new THREE.Vector3();
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i).sub(wrist).applyQuaternion(rotation).multiplyScalar(.075);
      p.setXYZ(i,v.x,v.y-.22,v.z);
    }
    handGeometry.computeVertexNormals();
  }
  return handGeometry;
}
export function addForearmAndHand(arm,skin,side) {
  const hand=anatomicalHand().clone();
  if(side<0){hand.scale(-1,1,1);const index=hand.index;for(let i=0;i<index.count;i+=3){const a=index.getX(i);index.setX(i,index.getX(i+2));index.setX(i+2,a);}hand.computeVertexNormals();}
  const forearm=new THREE.LatheGeometry([
    new THREE.Vector2(.020,-.29),new THREE.Vector2(.028,-.245),new THREE.Vector2(.030,-.20),new THREE.Vector2(.039,-.10),new THREE.Vector2(.043,-.025),new THREE.Vector2(.039,.02)
  ],16);
  // Both source sections are indexed and use positions/normals only.
  forearm.deleteAttribute('uv');
  for(const geometry of [forearm,hand]){const colors=new Float32Array(geometry.attributes.position.count*3);colors.fill(1);geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));}
  const mesh=assembled(arm,'forearm-and-fingers',[forearm,hand],skin);
  return mesh;
}
export function animateHumanDetails(group,seconds,reducedMotion=false) {
  const head=group.children[1],phase=group.userData.blinkPhase??0;
  const cycle=(seconds+phase)%4.7;
  const blink=reducedMotion?0:blinkCurve(cycle,.16);
  if(group.userData.glbMixer){
    const eyes=group.getObjectByName('Eyes');
    if(eyes?.morphTargetInfluences)eyes.morphTargetInfluences[0]=blink;
    return;
  }
  if(group.userData.referenceModel){const eyes=head.getObjectByName('reference-eyes');if(eyes)eyes.scale.y=Math.max(.05,1-blink);}
  else if(head?.morphTargetInfluences)head.morphTargetInfluences[0]=blink;
  const torso=group.children[0];
  if(torso){
    if(!torso.userData._baseScale)torso.userData._baseScale=torso.scale.clone();
    const base=torso.userData._baseScale;
    if(reducedMotion){
      torso.scale.copy(base);
    }else{
      const breath=1+Math.sin(seconds*2.1+phase)*.014;
      const inv=1/Math.sqrt(breath);
      torso.scale.set(base.x*inv,base.y*breath,base.z*inv);
    }
  }
}
