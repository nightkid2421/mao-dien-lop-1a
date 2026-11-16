import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
const port=5205,base=`http://127.0.0.1:${port}`;
const vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port',String(port),'--strictPort'],{stdio:'ignore'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||undefined});const page=await browser.newPage({viewport:{width:1000,height:1000},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/THREE|WebGL/.test(m.text()))errors.push(m.text());});
 await page.route('**/api/**',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
 await page.route('**/src/main.js*',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text()).replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);').replace('new YardMusic({','new YardMusic({autoPlay:false,')+'\nwindow.portraitStudio=avatarEditor;window.portraitPerson=person;'});});
 await page.goto(base);await page.waitForFunction(()=>window.portraitStudio);
 await page.evaluate(()=>{
  const studio=window.portraitStudio;studio.open({style:'girl',hair:'pigtails',skin:'light',scarf:true},'#db9bb6',async()=>{});
  cancelAnimationFrame(studio.frame);studio.frame=null;
  studio.model.position.x=-.33;studio.model.rotation.y=.13;
  const boy=window.portraitPerson(studio.scene,.33,0,'#3d517a',false,{style:'boy',hair:'side-part',skin:'light',scarf:true});boy.rotation.y=-.13;
  const canvas=studio.renderer.domElement,background=document.createElement('div');
  background.style='position:fixed;inset:0;background:radial-gradient(ellipse at 50% 90%,#c3cec4,transparent 55%),linear-gradient(#e0eced,#f6f3e8);z-index:99999';
  document.body.append(background);background.append(canvas);canvas.style='width:1000px;height:1000px;display:block';studio.dialog.close();
  studio.renderer.setPixelRatio(1);studio.renderer.setSize(1000,1000);studio.camera.aspect=1;studio.camera.position.set(0,1,3.8);studio.camera.lookAt(0,.84,0);studio.camera.updateProjectionMatrix();studio.draw();
 });
 await mkdir('test-results',{recursive:true});await page.screenshot({path:'test-results/avatar-human-preview.png'});
 for(const [label,rotation] of [['side',Math.PI/2],['back',Math.PI]]){
  await page.evaluate(rotation=>{const s=window.portraitStudio;for(const child of s.scene.children)if(child.userData.referenceModel)child.rotation.y=rotation;s.draw();},rotation);
  await page.screenshot({path:`test-results/avatar-reference-${label}.png`});
 }
 await page.evaluate(()=>{const s=window.portraitStudio;for(const child of s.scene.children)if(child.userData.referenceModel)child.rotation.y=0;s.draw();});
 await page.evaluate(()=>{const s=window.portraitStudio;s.camera.position.set(-.33,1.18,.95);s.camera.lookAt(-.33,1.16,0);s.camera.updateProjectionMatrix();s.draw();});
 await page.screenshot({path:'test-results/avatar-face-closeup.png'});
 await page.evaluate(()=>{const s=window.portraitStudio;s.camera.position.set(.33,1.34,.95);s.camera.lookAt(.33,1.32,0);s.camera.updateProjectionMatrix();s.draw();});
 await page.screenshot({path:'test-results/avatar-boy-face-closeup.png'});
 if(errors.length)throw new Error(errors.join('\n'));
 console.log('Saved full-body and facial close-up renders without WebGL errors.');
}finally{await browser?.close();vite.kill();}
