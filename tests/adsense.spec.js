import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {buildCourseLesson} from '../src/curriculum/index.js';

let vite;
const base='http://127.0.0.1:5183';
test.beforeAll(async()=>{
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5183','--strictPort'],{stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());

async function prepare(page,{local=false,studying=false}={}){
  const errors=[],adRequests=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/https:\/\/(pagead2\.googlesyndication\.com|googleads\.g\.doubleclick\.net)\//,route=>{adRequests.push(route.request().url());return route.abort();});
  await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
  await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
  await page.route('**/api/presence/leave',r=>r.fulfill({contentType:'application/json',body:'{"ok":true}'}));
  if(local)await page.addInitScript(({studying})=>{
    localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn thử',color:'#ed9b57'}));
    if(studying)localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Bạn thử',color:'#ed9b57',score:0,level:1,subject:'math',world:{mode:'class',seated:true,seatNumber:40,chooseSubject:false}}]));
  },{studying});
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch();let code=(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,')
      .replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
    await route.fulfill({response,body:code});
  });
  await page.goto(base);
  return {errors,adRequests};
}

for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  test(`sign-in and game send no AdSense requests at ${viewport.width}px`,async({page})=>{
    await page.setViewportSize(viewport);
    const state=await prepare(page);
    await expect(page.locator('#account-form')).toBeVisible();
    await expect(page.locator('.public-nav a[href="/hoc-lieu.html"]')).toBeVisible();
    await expect(page.locator('#account-form a[href="/hoc-lieu.html"]')).toBeVisible();
    await expect(page.locator('#school-ad,#school-ad-bottom,ins.adsbygoogle,script[src*="adsbygoogle"]')).toHaveCount(0);
    await page.locator('.public-nav a[href="/hoc-lieu.html"]').click();
    await expect(page.getByRole('heading',{level:1})).toHaveText('Học một điều nhỏ mỗi ngày.');
    await page.goto(base);
    await page.locator('#play-local').click();
    await page.locator('#player-name').fill('Bạn thử');
    await page.locator('#login-form .start').click();
    await expect(page.locator('#login')).toBeHidden();
    await expect(page.locator('#choose-playground')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await expect(page.locator('body')).not.toHaveClass(/ads-layout/);
    expect(state.adRequests).toEqual([]);expect(state.errors).toEqual([]);
  });
}

test('learning has no ads and public navigation does not cover lesson controls',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  const state=await prepare(page,{local:true,studying:true});
  await expect(page.locator('body')).toHaveClass(/studying/);
  await expect(page.locator('.public-nav')).toBeHidden();
  await expect(page.locator('#lesson-navigation')).toBeVisible();
  await expect(page.locator('#change-subject')).toBeVisible();
  await page.locator('#change-subject').click();
  await expect(page.locator('#subject-dialog')).toBeVisible();
  await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();
  await expect(page.locator('.public-nav')).toBeVisible();
  expect(state.adRequests).toEqual([]);expect(state.errors).toEqual([]);
});

test('public samples contain the actual lesson, answers and local links, without login or ad SDK',async({page})=>{
  await page.goto(base+'/hoc-lieu.html');
  const links=page.locator('.cards h2 a');expect(await links.count()).toBe(5);
  const samples=[['toan-1-cong-trong-pham-vi-10',1,'math',10],['tieng-viet-2-vuon-truong',2,'vietnamese',13],['tieng-anh-3-chao-hoi',3,'english',1],['khoa-hoc-4-nuoc-va-khong-khi',4,'science',1],['toan-5-on-phan-so',5,'math',5]];
  for(const [slug,grade,subject,level] of samples){
    await page.goto(base+`/hoc-lieu/${slug}.html`);
    await expect(page.locator('.exercises>li')).toHaveCount(10);
    await expect(page.locator('.question').first()).toHaveText(buildCourseLesson(grade,subject,level)[0].prompt);
    await page.locator('summary').first().click();
    await expect(page.locator('details').first()).toContainText(buildCourseLesson(grade,subject,level)[0].answer);
    await expect(page.locator('script,iframe,ins.adsbygoogle,#login')).toHaveCount(0);
    const internal=await page.locator('a[href^="/"]').evaluateAll(nodes=>[...new Set(nodes.map(a=>a.getAttribute('href')))]);
    for(const path of internal)expect((await fetch(base+path)).status).toBe(200);
  }
  expect((await(await fetch(base+'/ads.txt')).text()).trim()).toBe('google.com, pub-3118526872076971, DIRECT, f08c47fec0942fa0');
});
