import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {animateHumanDetails} from './avatar-anatomy.js';
import * as THREE from 'three';
import {normalizeAvatar} from './avatar-config.js';
import {applyStudentAppearance} from './avatar-details.js';
export class AvatarEditor{
 constructor({createPerson,onOpen}){
  this.createPerson=createPerson;this.onOpen=onOpen;this.motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
  const d=this.dialog=document.createElement('dialog');d.id='avatar-editor';
  d.innerHTML=`<form method="dialog"><h2>Nhân vật của em</h2><p>Nhân vật học sinh lớp 1 theo mẫu thiết kế. Chọn tóc và đồng phục em thích.</p><div class="avatar-studio"><div class="avatar-preview" aria-label="Xem trước nhân vật 3D"></div><div class="avatar-controls"><label>Kiểu nhân vật<select name="style"><option value="boy">Nam</option><option value="girl">Nữ</option></select></label><label>Kiểu tóc<select name="hair"><option value="short">Tóc ngắn</option><option value="side-part">Tóc rẽ ngôi</option><option value="bob">Tóc ngang vai</option><option value="ponytail">Tóc đuôi ngựa</option><option value="pigtails">Tóc hai bên · Nơ hồng</option><option value="braids">Tóc tết hai bên</option></select></label><label>Tông da<select name="skin"><option value="light">Sáng</option><option value="warm">Ấm</option><option value="tan">Nâu</option><option value="deep">Nâu đậm</option></select></label><label>Đồng phục<select name="outfit"><option value="pants">Áo trắng · Quần soóc xanh</option><option value="skirt">Áo trắng · Váy xanh</option></select></label><label>Màu cặp<input name="color" type="color"></label><label class="avatar-check"><input name="scarf" type="checkbox">Đeo khăn quàng đỏ</label></div></div><div class="avatar-turn"><button type="button" data-turn="-1">↶ Xoay trái</button><button type="button" data-turn="1">Xoay phải ↷</button></div><p class="avatar-error" role="alert"></p><div class="avatar-actions"><button type="button" data-cancel>Quay lại</button><button type="submit">Dùng nhân vật này</button></div></form>`;
  document.body.appendChild(d);this.form=d.querySelector('form');
  this.form.onchange=e=>{if(e.target.name==='style'){const v=normalizeAvatar({style:e.target.value});for(const k of ['hair','outfit'])this.form.elements[k].value=v[k];}this.update();};
  d.querySelector('[data-cancel]').onclick=()=>d.close();
  for(const b of d.querySelectorAll('[data-turn]'))b.onclick=()=>{this.model.rotation.y+=Number(b.dataset.turn)*Math.PI/4;this.draw();};
  this.form.onsubmit=async e=>{e.preventDefault();const b=this.form.querySelector('[type=submit]');b.disabled=true;d.querySelector('.avatar-error').textContent='';try{await this.save(this.value(),this.form.elements.color.value);d.close();}catch(error){d.querySelector('.avatar-error').textContent=error.message;}finally{b.disabled=false;}};
 }
 value(){const f=this.form.elements;return normalizeAvatar({style:f.style.value,hair:f.hair.value,skin:f.skin.value,outfit:f.outfit.value,scarf:f.scarf.checked});}
 open(value,color,save){this.save=save;this.onOpen();const v=normalizeAvatar(value);for(const k of ['style','hair','skin','outfit'])this.form.elements[k].value=v[k];this.form.elements.scarf.checked=v.scarf;this.form.elements.color.value=color||'#ed9b57';this.dialog.querySelector('.avatar-error').textContent='';this.dialog.showModal();
  if(!this.renderer){this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});this.renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));this.renderer.setSize(260,320);this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.dialog.querySelector('.avatar-preview').appendChild(this.renderer.domElement);this.scene=new THREE.Scene();const studioEnvironment=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(this.renderer);this.scene.environment=pmrem.fromScene(studioEnvironment,.04).texture;this.scene.environmentIntensity=.3;studioEnvironment.dispose();pmrem.dispose();this.scene.add(new THREE.HemisphereLight('#edf5ff','#8d816b',1.25));const sun=new THREE.DirectionalLight('#fff1dc',2.1);sun.position.set(3,5,4);this.scene.add(sun);this.camera=new THREE.PerspectiveCamera(32,260/320,.1,20);this.camera.position.set(0,1.0,3.7);this.camera.lookAt(0,.85,0);this.model=this.createPerson();this.scene.add(this.model);}
  this.model.rotation.y=.2;this.update();
  if(!this.frame){const animate=now=>{this.frame=null;if(!this.dialog.open)return;animateHumanDetails(this.model,now*.001,this.motionPreference.matches);this.draw();this.frame=requestAnimationFrame(animate);};this.frame=requestAnimationFrame(animate);}
 }
 update(){if(!this.model)return;applyStudentAppearance(this.model,this.value(),this.form.elements.color.value);this.draw();}
 draw(){this.renderer.render(this.scene,this.camera);}
}
