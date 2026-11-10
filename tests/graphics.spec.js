import {test,expect} from '@playwright/test';import {spawn} from 'node:child_process';
let vite;const base='http://127.0.0.1:5197';
test.beforeAll(async()=>{vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5197','--strictPort'],{stdio:'ignore'});await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);});test.afterAll(()=>vite?.kill());
for(const {mode,compact} of [{mode:'yard',compact:false},{mode:'class',compact:false},{mode:'study',compact:false},{mode:'yard',compact:true}])test(`semi-realistic ${mode} ${compact?'tablet':'desktop'} renders with actual shadows, reflections and bounded draw calls`,async({browser})=>{
 const context=await browser.newContext(compact?{viewport:{width:1024,height:768},hasTouch:true,isMobile:true,deviceScaleFactor:2}:{viewport:{width:1376,height:900}});
 try{const page=await context.newPage();
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/THREE.WebGLProgram|shader error|VALIDATE_STATUS/.test(m.text()))errors.push(m.text());});
 await page.addInitScript(mode=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Minh Anh',color:'#688c9b'}));localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Minh Anh',color:'#688c9b',score:0,level:1,subject:'math',world:{mode:mode==='yard'?'yard':'class',seated:mode==='study',seatNumber:mode==='study'?40:null,chooseSubject:false}}]));},mode);
 await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:mode==='yard'?'yard':'class',messages:[]}})}));
 await page.route('**/src/main.js*',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text()).replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}').replace('new YardMusic({','new YardMusic({autoPlay:false,')+`
 window.graphicsSettled=()=>mode==='yard'?cameraFocus.distanceTo(new THREE.Vector3(0,2.6,-.5)):camera.position.distanceTo(new THREE.Vector3(...(seated?studyFrame.position:classroomFrame.position))); window.graphicsSnapshot=()=>({calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,shadowEnabled:renderer.shadowMap.enabled,environment:!!scene.environment,exposure:renderer.toneMappingExposure,quality:graphics,roomSaved:room.userData.drawCallsSaved,yardSaved:campusGroup.userData.drawCallsSaved,raycastProxies:seatTargets.filter(p=>p.userData.raycastOnly).length});
 `});});
 await page.goto(base);await expect(page.locator('#login')).toBeHidden();await expect(page.locator('#toast')).toHaveCSS('opacity','0');await expect.poll(()=>page.evaluate(()=>window.graphicsSettled()),{timeout:30000}).toBeLessThan(.02);await page.evaluate(()=>window.drawTestFrame=true);await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:60000}).toBe(false);
 if(mode==='yard'&&!compact){
 const surfaces=await page.evaluate(async()=>{
  const {schoolMaterial}=await import('/src/graphics-assets.js');
  return ['wood','roof','paving','class-floor','bark','fabric','grass','plaster'].map(surface=>{
   const material=schoolMaterial('#ffffff',{surface});
   const {map,bumpMap,roughnessMap}=material;
   const height=bumpMap.image.getContext('2d').getImageData(0,0,512,512).data;
   let min=255,max=0;for(let i=0;i<height.length;i+=4){min=Math.min(min,height[i]);max=Math.max(max,height[i]);}
   return {surface,separate:map!==bumpMap&&bumpMap!==roughnessMap,color:map.colorSpace,height:bumpMap.colorSpace,roughness:roughnessMap.colorSpace,relief:max-min,cached:schoolMaterial('#ffffff',{surface}).bumpMap===bumpMap};
  });
 });
 for(const surface of surfaces){expect(surface.separate,surface.surface).toBe(true);expect(surface.color).toBe('srgb');expect(surface.height).toBe('');expect(surface.roughness).toBe('');expect(surface.relief).toBeGreaterThan(10);expect(surface.cached).toBe(true);}
 }
 const stats=await page.evaluate(()=>window.graphicsSnapshot());console.log(mode,compact?'tablet':'desktop',JSON.stringify(stats));await expect(page.locator('#toast')).toHaveCSS('opacity','0');await page.screenshot({path:`test-results/graphics-${mode}${compact?'-tablet':''}.png`});expect(stats.shadowEnabled).toBe(true);expect(stats.environment).toBe(true);expect(stats.calls).toBeLessThan(650);expect(stats.roomSaved).toBeGreaterThan(400);expect(stats.yardSaved).toBeGreaterThan(100);expect(stats.raycastProxies).toBeGreaterThan(400);expect(stats.quality.compact).toBe(compact);expect(stats.quality.shadowSize).toBe(compact?1024:2048);if(compact)expect(stats.quality.pixelRatio).toBe(1.5);expect(errors).toEqual([]);
 }finally{await context.close();}
});
