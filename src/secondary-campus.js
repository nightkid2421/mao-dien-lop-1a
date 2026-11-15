import * as THREE from 'three';
import {detailedBox,schoolMaterial,batchStaticMeshes,addContactShadows} from './graphics-assets.js';
import {SECONDARY_X} from './campus-navigation.js';

export function buildSecondaryCampus(yard, makeLabel, buildTree) {
  const school = new THREE.Group();
  school.name = 'secondary-school';
  school.position.x = SECONDARY_X;
  school.userData.floors = 2;
  yard.add(school);
  const box = (w,h,d,color,x,y,z,props={}) => {
    const mesh = new THREE.Mesh(detailedBox(w,h,d),schoolMaterial(color,props));
    mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;school.add(mesh);return mesh;
  };
  box(34,.4,30,'#80976c',0,-.32,0);
  box(26,.16,21,'#c9c5b8',0,-.08,0);
  for (let x=-10;x<=10;x+=2) for(let z=-4;z<=8;z+=2) box(1.94,.025,1.94,'#d7d2c3',x,.005,z,{surface:'paving'});
  // Two complete floors, with a visible upper balcony and classroom doors.
  for(let floor=0;floor<2;floor++) {
    const base=floor*3.5;
    const wing = box(24,3.5,4.6,'#f3dfb4',0,base+1.75,-9.2);
    wing.name=`secondary-floor-${floor+1}`;
    box(24.8,.23,6.5,'#d8c7a6',0,base+.12,-8.3);
    box(24.8,.22,1.9,'#eee4cd',0,base+.16,-6);
    for(let i=0;i<5;i++) {
      const x=-9.6+i*4.8;
      box(.28,3.4,.28,'#fff3d9',x-2,base+1.75,-5.25);
      box(1.1,2.6,.14,'#34647a',x,base+1.45,-6.82);
      box(1.8,1.45,.15,'#faf0d4',x+1.65,base+2,-6.8);
      box(1.56,1.22,.1,'#8ab8c6',x+1.65,base+2,-6.7);
      box(.06,1.22,.13,'#34647a',x+1.65,base+2,-6.62);
      box(1.56,.06,.13,'#34647a',x+1.65,base+2,-6.62);
      makeLabel(school,`${floor ? '8' : '6'}${String.fromCharCode(65+i)}`,x,base+3,-6.65,1,.35,'#255d78','#fff4d7',54);
    }
    if(floor) {
      box(24.5,.12,.12,'#356578',0,base+1.2,-5.18);
      box(24.5,.1,.12,'#356578',0,base+.5,-5.18);
      for(let x=-12;x<=12;x+=.6) box(.06,.95,.06,'#47788a',x,base+.72,-5.18);
    }
  }
  box(25.2,.25,6.6,'#e6d2ad',0,7.1,-8.3);
  const front=box(25.8,.25,3.8,'#a84d36',0,7.8,-7.9,{surface:'roof'});front.rotation.x=.35;
  const rear=box(25.8,.25,3.8,'#a84d36',0,7.8,-10.5,{surface:'roof'});rear.rotation.x=-.35;
  box(26,.28,.35,'#8d2d1b',0,8.5,-9.2);
  makeLabel(school,'TRƯỜNG TRUNG HỌC CƠ SỞ',0,6.5,-5.08,10,.6,'#f3dfb4','#255d78',56);
  // A compact outdoor stair makes the upper corridor read as an actual floor.
  for(let i=0;i<18;i++) box(1.7,(i+1)*.194,.3,'#d0c4ad',-11,(i+1)*.097,-.1-i*.3);
  box(.09,3.5,5.5,'#356578',-11.9,1.75,-2.65);
  for(const side of [-1,1]) {
    box(.9,3.8,.9,'#eee0be',side*3.2,1.9,9.2);
    box(1.1,.25,1.1,'#c4ad82',side*3.2,3.9,9.2);
    box(9.5,.65,.4,'#e4d5b2',side*8.6,.325,9.2);
    box(9.5,.16,.25,'#356578',side*8.6,2.05,9.2);
    for(let x=4;x<=13;x+=.55) box(.07,1.4,.07,'#356578',side*x,1.3,9.2);
    box(.35,2.1,21,'#e4d5b2',side*13,1.05,-1.5);
  }
  box(7.4,.95,.85,'#255d78',0,4.25,9.2);
  box(8,.25,1.6,'#a84d36',0,4.9,9.2,{surface:'roof'});
  makeLabel(school,'TRƯỜNG THCS MÃO ĐIỀN',0,4.25,9.68,6.7,.65,'#255d78','#fff4d7',60);
  box(6,.07,4.5,'#cfc4a8',0,.035,11.2);
  makeLabel(school,'← VỀ TRƯỜNG TIỂU HỌC',-6,1.4,11.5,4.5,.6,'#255d78','#ffffff',52);
  for(const x of [-9,9]) buildTree(school,x,4,1,'bang');
  // Small sports court and central flower bed leave the entry route open.
  box(7,.03,6,'#71988c',5,.025,0);
  for(const z of [-3,3]) box(7,.035,.08,'#f8f1d9',5,.045,z);
  for(const x of [1.5,8.5]) box(.08,.035,6,'#f8f1d9',x,.045,0);
  box(.08,.035,6,'#f8f1d9',5,.045,0);
  addContactShadows(school,[[0,-8.3,26,7]],.2);
  school.userData.drawCallsSaved=batchStaticMeshes(school);
  return school;
}
