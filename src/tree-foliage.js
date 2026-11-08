import * as THREE from 'three';
const leafGeometry=new THREE.PlaneGeometry(1,1);let leafTexture;
function texture(){
 if(leafTexture)return leafTexture;const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d'),g=c.createLinearGradient(20,0,110,0);g.addColorStop(0,'#aab69b');g.addColorStop(.5,'#f0f1df');g.addColorStop(1,'#a0ad90');c.fillStyle=g;c.beginPath();c.moveTo(64,5);c.bezierCurveTo(18,27,15,83,64,124);c.bezierCurveTo(113,83,110,27,64,5);c.fill();c.strokeStyle='#6c805b77';c.lineWidth=1.2;c.beginPath();c.moveTo(64,120);c.lineTo(64,12);for(let y=35;y<110;y+=15){c.moveTo(64,y+13);c.lineTo(38,y);c.moveTo(64,y+13);c.lineTo(90,y);}c.stroke();leafTexture=new THREE.CanvasTexture(canvas);leafTexture.colorSpace=THREE.SRGBColorSpace;leafTexture.anisotropy=4;return leafTexture;
}
export function addLeafCanopy(parent,clusters,seed=1){
 const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},groups=new Map();
 for(const cluster of clusters){const color=cluster[4];if(!groups.has(color))groups.set(color,[]);groups.get(color).push(cluster);}
 for(const [color,shapes] of groups){
  const perCluster=180,material=new THREE.MeshStandardMaterial({color,map:texture(),alphaTest:.45,alphaToCoverage:true,side:THREE.DoubleSide,roughness:.95,metalness:0}),leaves=new THREE.InstancedMesh(leafGeometry,material,shapes.length*perCluster),transform=new THREE.Object3D();leaves.name='natural-leaf-canopy';leaves.castShadow=leaves.receiveShadow=true;let index=0;
  for(const [cx,cy,cz,radius] of shapes)for(let i=0;i<perCluster;i++){
   const a=rng()*Math.PI*2,z=rng()*2-1,r=radius*Math.cbrt(rng()),side=Math.sqrt(1-z*z);
   transform.position.set(cx+Math.cos(a)*side*r,cy+z*r*.85,cz+Math.sin(a)*side*r);transform.rotation.set(rng()*Math.PI,rng()*Math.PI*2,rng()*Math.PI);const size=.8+rng()*.6;transform.scale.set(.2*size,.32*size,1);transform.updateMatrix();leaves.setMatrixAt(index,transform.matrix);leaves.setColorAt(index,new THREE.Color().setScalar(.8+rng()*.35));index++;
  }
  leaves.computeBoundingSphere();parent.add(leaves);
 }
}
