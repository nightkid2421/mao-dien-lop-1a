import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';

let vite;
const base='http://127.0.0.1:5183';
test.beforeAll(async()=>{
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5183','--strictPort'],{stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());

async function prepare(page,{fail=false}={}){
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn thử',color:'#ed9b57'}));});
  await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
  await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
  await page.route('**/api/presence/leave',r=>r.fulfill({contentType:'application/json',body:'{"ok":true}'}));
  let scripts=0;
  await page.route('https://pagead2.googlesyndication.com/**',r=>{
    scripts++;
    return fail?r.abort('blockedbyclient'):r.fulfill({contentType:'application/javascript',body:'window.testAdRequests=[];window.adsbygoogle={push:function(request){window.testAdRequests.push(request);}};'});
  });
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch();
    let code=(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,').replace('new AdSensePanel()','new AdSensePanel({serveAds:true})')
      .replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
    code+='\nwindow.projectPoint=(x,y,z)=>screenPoint(new THREE.Vector3(x,y,z).project(camera),gameViewport());';
    await route.fulfill({response,body:code});
  });
  await page.goto(base);await expect(page.locator('#login')).toBeHidden();
  return{errors,scriptCount:()=>scripts};
}

test('ad replaces the journey card, keeps the full-screen game viewport and uses child-restricted units on large screens',async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  const state=await prepare(page);
  await expect(page.locator('.quest,#progress,#step1')).toHaveCount(0);
  await expect(page.locator('#school-ad')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(2);
  const ad=page.locator('#school-ad ins.adsbygoogle');
  await expect(ad).toHaveAttribute('data-ad-client','ca-pub-3118526872076971');
  await expect(ad).toHaveAttribute('data-ad-slot','7904495340');
  await expect(ad).toHaveAttribute('data-tag-for-age-treatment','1');
  const canvas=await page.locator('#world canvas').boundingBox(),panel=await page.locator('#school-ad').boundingBox();
  expect(canvas).toMatchObject({x:0,y:0,width:1280,height:900});
  expect(panel.x).toBe(1280-36-283);expect(panel.y).toBe(145);expect(panel.width).toBe(283);
  expect((await ad.boundingBox()).width).toBe(250);expect((await ad.boundingBox()).height).toBe(250);
  await page.waitForTimeout(1800);
  const roof=await page.evaluate(()=>window.projectPoint(0,7.8,-9.2));
  const heading=await page.locator('.intro h1').boundingBox();
  expect(heading.y+heading.height).toBeLessThan(roof.y);
  const door=await page.evaluate(()=>window.projectPoint(4.4,0,-5));await page.mouse.click(door.x,door.y);
  await expect(page.locator('#interact')).toBeVisible({timeout:20000});await page.locator('#interact').click();
  await expect(page.locator('#location-text')).toContainText('Lớp 1A');
  await page.locator('#back').click();await expect(page.locator('#back')).toBeHidden();
  const bottom=page.locator('#school-ad-bottom');
  const bottomBox=await bottom.boundingBox();
  expect(bottomBox.x+bottomBox.width/2).toBe(640);expect(bottomBox.y+bottomBox.height).toBe(896);
  expect(await page.evaluate(()=>document.documentElement.scrollHeight)).toBe(900);
  await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(2);
  for(const selector of ['.controls','.location','#sound','#playground-controls','.student-chat']){
    const control=page.locator(selector);if(await control.isVisible()){const box=await control.boundingBox();expect(box.y+box.height<=bottomBox.y-12||box.x+box.width<=bottomBox.x-12||box.x>=bottomBox.x+bottomBox.width+12).toBe(true);}
  }
  const banner=page.locator('#ad-content-bottom ins');
  await expect(banner).toHaveAttribute('data-ad-slot','9245322165');
  await expect(banner).toHaveAttribute('data-tag-for-age-treatment','1');
  expect((await banner.boundingBox()).width).toBe(728);expect((await banner.boundingBox()).height).toBe(90);
  await page.evaluate(()=>{window.drawTestFrame=true;});await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:30000}).toBe(false);
  await page.screenshot({path:'test-results/adsense-bottom.png'});
  await page.setViewportSize({width:390,height:844});await expect(page.locator('#school-ad')).toBeHidden();
  await expect(bottom).toBeHidden();
  await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight)).toBe(true);
  await expect.poll(async()=>(await page.locator('#world canvas').boundingBox()).width).toBe(390);
  await page.setViewportSize({width:1280,height:900});await expect(page.locator('#school-ad')).toBeVisible();
  expect(state.scriptCount()).toBe(1);expect(await page.evaluate(()=>window.testAdRequests.length)).toBe(2);
  await page.evaluate(()=>{window.drawTestFrame=true;});await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:30000}).toBe(false);await page.screenshot({path:'test-results/adsense-layout.png'});
  expect(state.errors).toEqual([]);
});

test('mobile makes no Google ad request; ads.txt and verification metadata are public',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  const state=await prepare(page);
  await expect(page.locator('#school-ad')).toBeHidden();
  await expect(page.locator('#school-ad-bottom')).toBeHidden();
  expect(state.scriptCount()).toBe(0);
  await expect(page.locator('meta[name="google-adsense-account"]')).toHaveAttribute('content','ca-pub-3118526872076971');
  expect((await(await fetch(base+'/ads.txt')).text()).trim()).toBe('google.com, pub-3118526872076971, DIRECT, f08c47fec0942fa0');
  expect((await fetch(base+'/privacy.html')).status).toBe(200);
  expect(state.errors).toEqual([]);
});

test('ad blocker leaves the game usable without retrying or surfacing script errors',async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  const state=await prepare(page,{fail:true});
  await expect(page.locator('#school-ad')).toHaveAttribute('data-state','unavailable');
  await expect(page.locator('#school-ad .ad-placeholder')).toBeVisible();
  await expect(page.locator('#choose-playground')).toBeVisible();
  expect(state.scriptCount()).toBe(1);expect(state.errors).toEqual([]);
});


for(const size of [{width:768,height:1024},{width:1024,height:768}]){
  test(`tablet ${size.width}×${size.height} shows both ad slots without horizontal overflow`,async({browser})=>{
    const context=await browser.newContext({viewport:size,hasTouch:true,isMobile:true});
    try{
      const page=await context.newPage();const state=await prepare(page);
      await expect(page.locator('#school-ad')).toBeVisible();
      await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(2);
      const bottom=page.locator('#school-ad-bottom');
      await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(2);
      const box=await bottom.boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(size.width);expect(box.y+box.height).toBe(size.height-4);expect(box.x+box.width/2).toBe(size.width/2);
      for(const selector of ['.mobile-pad','.location','#sound','.student-chat','.ad-privacy']){const control=page.locator(selector);if(await control.isVisible()){const r=await control.boundingBox();expect(r.y+r.height<=box.y-8||r.x+r.width<=box.x-8||r.x>=box.x+box.width+8).toBe(true);}}
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(size.width);
      await page.setViewportSize({width:size.height,height:size.width});
      await expect(page.locator('#school-ad')).toBeVisible();
      expect(state.scriptCount()).toBe(1);expect(await page.evaluate(()=>window.testAdRequests.length)).toBe(2);
      expect(state.errors).toEqual([]);
    }finally{await context.close();}
  });
}

test('a landscape phone makes no Google ad request',async({browser})=>{
  const context=await browser.newContext({viewport:{width:932,height:430},hasTouch:true,isMobile:true});
  try{
    const page=await context.newPage();const state=await prepare(page);
    await expect(page.locator('#school-ad')).toBeHidden();
    await expect(page.locator('#school-ad-bottom')).toBeHidden();
    expect(state.scriptCount()).toBe(0);expect(state.errors).toEqual([]);
  }finally{await context.close();}
});

test('learning hides the footer ad and motto, with controls below the unobstructed board',async({page})=>{
  await page.setViewportSize({width:1280,height:900});
  await page.addInitScript(()=>localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Bạn thử',color:'#ed9b57',score:0,level:1,subject:'math',world:{mode:'class',seated:true,seatNumber:40,chooseSubject:false}}])));
  const state=await prepare(page);await expect(page.locator('body')).toHaveClass(/studying/);
  await expect(page.locator('#school-ad-bottom')).toBeHidden();await expect(page.locator('.intro h1')).toBeHidden();await expect(page.locator('#school-ad')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.projectPoint(4.1,1.115,-7.59).x)).toBeLessThan(950);
  const corners=await page.evaluate(()=>({top:window.projectPoint(-4.1,3.985,-7.59),bottom:window.projectPoint(4.1,1.115,-7.59)})),dock=await page.locator('#lesson-navigation').boundingBox(),side=await page.locator('#school-ad').boundingBox();
  expect(dock.y).toBeGreaterThan(corners.bottom.y+8);expect(side.x).toBeGreaterThan(corners.bottom.x+12);
  expect(await page.locator('#world').evaluate(e=>getComputedStyle(e).clipPath)).toBe('none');
  await expect(page.locator('#lesson-navigation #change-subject')).toBeVisible();await expect(page.locator('#lesson-navigation #leave-seat')).toBeVisible();
  await page.locator('#change-subject').click();await expect(page.locator('#subject-dialog')).toBeVisible();await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();await expect(page.locator('#school-ad-bottom')).toBeVisible();await expect(page.locator('.intro h1')).toBeVisible();
  await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(2);await page.setViewportSize({width:1024,height:768});await page.setViewportSize({width:1280,height:900});expect(await page.evaluate(()=>window.testAdRequests.length)).toBe(2);
  expect(state.scriptCount()).toBe(1);expect(state.errors).toEqual([]);
});
