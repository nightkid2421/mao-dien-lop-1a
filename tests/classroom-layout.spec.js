import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let vite;const base='http://127.0.0.1:5195';
test.beforeAll(async()=>{vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5195','--strictPort'],{stdio:'ignore'});await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);});
test.afterAll(()=>vite?.kill());
async function prepare(page,{studying=false}={}){
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(studying=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Minh Anh',color:'#ed9b57'}));localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Minh Anh',color:'#ed9b57',score:0,level:1,subject:'math',world:{mode:'class',seated:studying,seatNumber:studying?40:null,chooseSubject:false}}]));},studying);
 await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'class',messages:[]}})}));
 await page.route('**/src/main.js*',async route=>{const response=await route.fetch(),source=(await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false').replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}').replace('new YardMusic({','new YardMusic({autoPlay:false,')+`
 window.studyScreen=()=>{const p=(x,y,z)=>screenPoint(new THREE.Vector3(x,y,z).project(camera),gameViewport());return {top:p(-4.1,3.985,-7.59),bottom:p(4.1,1.115,-7.59),banner:p(0,4.825,-7.78)};}; window.studyTaskPoint=()=>{const ex=exercises[0];return screenPoint(new THREE.Vector3(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59).project(camera),gameViewport());}; window.clearClassroomWalk=()=>{target=null;}; window.classroomScreen=()=>{const points=[];for(const x of [-9.35,9.35])for(const [y,z] of [[-.3,-8.3],[5.3,-8.3],[-.3,8.3],[1.4,8.3]])points.push(new THREE.Vector3(x,y,z));const bounds=cam=>{cam.updateMatrixWorld();const projected=points.map(p=>screenPoint(p.clone().project(cam),gameViewport()));return {left:Math.min(...projected.map(p=>p.x)),right:Math.max(...projected.map(p=>p.x)),top:Math.min(...projected.map(p=>p.y)),bottom:Math.max(...projected.map(p=>p.y))};};const old=new THREE.PerspectiveCamera(38,camera.aspect,.1,150);old.position.set(0,24,26);old.lookAt(0,2.2,0);return {frame:classroomFrame.frame,bounds:bounds(camera),old:bounds(old),settled:camera.position.distanceTo(new THREE.Vector3(...(seated?studyFrame.position:classroomFrame.position))),seats:seats.map(s=>screenPoint(new THREE.Vector3(s.x,1,s.z-.75).project(camera),gameViewport())),chairs:seats.map(s=>screenPoint(new THREE.Vector3(s.x,1.1,s.z+.37).project(camera),gameViewport()))};};
 `;await route.fulfill({response,body:source});});
 await page.goto(base);await expect(page.locator('#login')).toBeHidden();await expect(page.locator('body')).toHaveClass(studying?/studying/:/classroom-overview/);await expect.poll(()=>page.evaluate(()=>window.classroomScreen().settled)).toBeLessThan(.02);return errors;
}
for(const size of [{width:1376,height:742},{width:2048,height:1043},{width:1440,height:900},{width:768,height:1024},{width:390,height:844}]){
 test(`classroom fills a clear frame at ${size.width}×${size.height}`,async({page})=>{
  await page.setViewportSize(size);const errors=await prepare(page),state=await page.evaluate(()=>window.classroomScreen()),{frame,bounds}=state;
  expect(bounds.left).toBeGreaterThanOrEqual(frame.left-2);expect(bounds.right).toBeLessThanOrEqual(frame.left+frame.width+2);expect(bounds.top).toBeGreaterThanOrEqual(frame.top-2);expect(bounds.bottom).toBeLessThanOrEqual(frame.top+frame.height+2);
  const heading=page.locator('.intro h1');await expect(heading).toBeVisible();await expect(heading).toContainText('Mỗi ngày đến trường');const title=await heading.boundingBox();expect(title.y+title.height).toBeLessThan(bounds.top);
  if(size.width>=1100)expect(bounds.right-bounds.left).toBeGreaterThan(frame.width*.93);
  if(size.width===1376)expect(bounds.right-bounds.left).toBeGreaterThan(718*1.2);
  if(size.width===2048)expect(bounds.right-bounds.left).toBeGreaterThan(1230*1.2);
  if(size.width>=1440)expect((bounds.right-bounds.left)/(state.old.right-state.old.left)).toBeGreaterThan(1.1);
  for(const point of state.seats){expect(point.x).toBeGreaterThan(0);expect(point.x).toBeLessThan(size.width);expect(point.y).toBeGreaterThan(title.y+title.height);expect(point.y).toBeLessThan(size.height-(size.width>=768?122:70));}
  await expect(page.locator('#toast')).toHaveCSS('opacity','0');
  await page.evaluate(()=>window.drawTestFrame=true);await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:30000}).toBe(false);await page.screenshot({path:`test-results/classroom-layout-${size.width}.png`});
  const choices=size.width===1376?[...state.seats.map((point,i)=>({point,n:i+1})),...state.chairs.map((point,i)=>({point,n:i+1}))]:[{point:state.seats[39],n:40}];
  for(const {point,n} of choices){await page.mouse.click(point.x,point.y);await expect(page.locator('#toast')).toHaveText(`Đang đến chỗ ngồi số ${n}…`);await page.evaluate(()=>window.clearClassroomWalk());}expect(errors).toEqual([]);
 });
}

for(const size of [{width:1376,height:742},{width:768,height:1024},{width:390,height:844}]){
 test(`learning board stays clear of ads and controls at ${size.width}×${size.height}`,async({page})=>{
  await page.setViewportSize(size);const errors=await prepare(page,{studying:true});
  await expect(page.locator('#school-ad-bottom')).toBeHidden();await expect(page.locator('.intro')).toBeHidden();await expect(page.locator('.location')).toBeHidden();
  const points=await page.evaluate(()=>window.studyScreen()),dock=await page.locator('#lesson-navigation').boundingBox();expect(points.top.x).toBeGreaterThan(8);expect(points.bottom.x).toBeLessThan(size.width-8);expect(points.top.y).toBeGreaterThan(105);expect(points.bottom.y).toBeLessThan(dock.y-8);
  expect(points.banner.y).toBeGreaterThan(100);if(size.width>=768){await expect(page.locator('#school-ad')).toBeVisible();const side=await page.locator('#school-ad').boundingBox();expect(points.bottom.x).toBeLessThan(side.x-12);const badge=await page.locator('#score-badge').boundingBox();expect(badge.y+badge.height).toBeLessThan(side.y-4);}
  await expect(page.locator('#lesson-navigation #change-subject')).toBeVisible();await expect(page.locator('#lesson-navigation #leave-seat')).toBeVisible();
  await expect(page.locator('#toast')).toHaveCSS('opacity','0');await page.evaluate(()=>window.drawTestFrame=true);await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:30000}).toBe(false);await page.screenshot({path:`test-results/study-layout-${size.width}.png`});
  const point=await page.evaluate(()=>window.studyTaskPoint());await page.mouse.click(point.x,point.y);await expect(page.locator('#answer-dialog')).toBeVisible();await page.locator('#close-answer').click();await page.locator('#leave-seat').click();await expect(page.locator('.intro')).toBeVisible();if(size.width>=768)await expect(page.locator('#school-ad-bottom')).toBeVisible();expect(errors).toEqual([]);
 });
}
