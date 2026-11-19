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

async function prepare(page,{local=false,studying=false,url=base}={}){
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
  await page.goto(url);
  return {errors,adRequests};
}

test('desktop study ad reserves its space before loading and leaves with the lesson', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 1000});
  await page.route('**/src/study-ads.js*', async route => {
    const response = await route.fetch();
    const source = (await response.text()).replace(/^const production = .*;$/m, 'const production = true;');
    await route.fulfill({response, body: source});
  });
  const state = await prepare(page, {
    local: true, studying: true, url: process.env.STUDY_AD_VERIFY_URL || base,
  });
  const ad = page.locator('#study-ad ins');
  await expect(ad).toBeVisible();
  const bounds = await ad.boundingBox();
  expect([bounds.width, bounds.height]).toEqual([728, 90]);
  for (const selector of ['#world', '#profile', '#back', '#lesson-navigation']) {
    const box = await page.locator(selector).boundingBox();
    expect(box.y - bounds.y - bounds.height).toBeGreaterThanOrEqual(150);
  }
  await page.locator('#change-subject').click();
  const dialog = await page.locator('#subject-dialog').boundingBox();
  expect(dialog.y - bounds.y - bounds.height).toBeGreaterThanOrEqual(150);
  await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();
  await expect(ad).toHaveCount(0);
  expect(state.adRequests).toHaveLength(1);
  expect(state.errors).toEqual([]);
});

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
    await expect(page.locator('#location-text')).toContainText(/Cổng trường|Sân trường/);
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
    await expect(page.locator('script[src="/lesson-ads.js"]')).toHaveCount(1);
    await expect(page.locator('iframe,ins.adsbygoogle,#login,script[src*="googlesyndication"]')).toHaveCount(0);
    const internal=await page.locator('a[href^="/"]').evaluateAll(nodes=>[...new Set(nodes.map(a=>a.getAttribute('href')))]);
    for(const path of internal)expect((await fetch(base+path)).status).toBe(200);
  }
  expect((await(await fetch(base+'/ads.txt')).text()).trim()).toBe('google.com, pub-3118526872076971, DIRECT, f08c47fec0942fa0');
});

const lessonPaths=['toan-1-cong-trong-pham-vi-10','tieng-viet-2-vuon-truong','tieng-anh-3-chao-hoi','khoa-hoc-4-nuoc-va-khong-khi','toan-5-on-phan-so'].map(slug=>`/hoc-lieu/${slug}.html`);
async function fakeSdk(page,{fail=false}={}){
  const scripts=[];const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://pagead2.googlesyndication.com/**',route=>{
    scripts.push(route.request().url());
    return fail?route.abort('blockedbyclient'):route.fulfill({contentType:'application/javascript',body:'window.testAdRequests=[];window.adsbygoogle={push:function(){window.testAdRequests.push({});}};'});
  });
  await page.route('https://googleads.g.doubleclick.net/**',route=>route.abort());
  return {scripts,errors};
}
async function requestTestAd(page){await page.evaluate(async()=>{const module=await import('/lesson-ads.js');module.initLessonAds({serveAds:true});});}

test('only five full lesson URLs include ads; localhost does not call Google',async({page})=>{
  const state=await fakeSdk(page);
  for(const path of ['/hoc-lieu.html','/gioi-thieu.html','/huong-dan.html','/privacy.html',...lessonPaths]){
    await page.goto(base+path);
    const lesson=lessonPaths.includes(path);
    await expect(page.locator('[data-lesson-ad]')).toHaveCount(lesson?1:0);
    await expect(page.locator('script[src="/lesson-ads.js"]')).toHaveCount(lesson?1:0);
    await expect(page.locator('ins.adsbygoogle,#lesson-adsense-sdk')).toHaveCount(0);
    if(!lesson){
      // Even if the loader is accidentally imported elsewhere, URL policy blocks it.
      await requestTestAd(page);
      await expect(page.locator('ins.adsbygoogle,#lesson-adsense-sdk')).toHaveCount(0);
    }
  }
  // A path outside the allowlist stays blocked even with a copied full lesson DOM.
  await page.route('**/hoc-lieu/not-approved.html',async route=>{
    const source=await fetch(base+lessonPaths[0]);await route.fulfill({contentType:'text/html',body:await source.text()});
  });
  await page.goto(base+'/hoc-lieu/not-approved.html');await requestTestAd(page);
  await expect(page.locator('ins.adsbygoogle,#lesson-adsense-sdk')).toHaveCount(0);
  expect(state.scripts).toEqual([]);expect(state.errors).toEqual([]);
});

test('each full lesson requests one child-treated ad using the existing slot',async({page})=>{
  const state=await fakeSdk(page);
  for(const path of lessonPaths){
    await page.goto(base+path);await requestTestAd(page);
    const unit=page.locator('ins.adsbygoogle');
    await expect(unit).toHaveCount(1);
    await expect(unit).toHaveAttribute('data-ad-client','ca-pub-3118526872076971');
    await expect(unit).toHaveAttribute('data-ad-slot','9245322165');
    await expect(unit).toHaveAttribute('data-tag-for-age-treatment','1');
    await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(1);
    await requestTestAd(page);await requestTestAd(page);
    await expect.poll(()=>page.evaluate(()=>window.testAdRequests.length)).toBe(1);
  }
  expect(state.scripts).toHaveLength(5);expect(state.errors).toEqual([]);
});

for(const width of [320,390,768,1280]){
  test(`article ad stays in flow, away from answer controls at ${width}px`,async({page})=>{
    await page.setViewportSize({width,height:900});const state=await fakeSdk(page);
    await page.goto(base+lessonPaths[1]);await requestTestAd(page);
    await expect.poll(()=>page.evaluate(()=>window.testAdRequests?.length)).toBe(1);
    const ad=page.locator('[data-lesson-ad]'),unit=page.locator('ins.adsbygoogle');
    const box=await ad.boundingBox(),lastAnswer=await page.locator('summary').last().boundingBox();
    const practice=await page.getByRole('heading',{name:'Thực hành sau bài học',exact:true}).boundingBox();
    expect(box.y-lastAnswer.y-lastAnswer.height).toBeGreaterThanOrEqual(64);
    expect(practice.y-box.y-box.height).toBeGreaterThanOrEqual(64);
    await expect(ad).toHaveCSS('position','static');await expect(ad.locator('.ad-label')).toHaveText('Quảng cáo');
    const dimensions=await unit.boundingBox();expect(dimensions.width).toBe(width>=1000?728:width>=600?468:250);expect(dimensions.height).toBe(width>=1000?90:width>=600?60:250);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await ad.scrollIntoViewIfNeeded();
    await page.screenshot({path:`test-results/lesson-ad-${width}.png`});
    await page.setViewportSize({width:width===1280?390:1280,height:900});
    expect(await page.evaluate(()=>window.testAdRequests.length)).toBe(1);expect(state.scripts).toHaveLength(1);expect(state.errors).toEqual([]);
  });
}

test('a blocked SDK leaves the article and answer controls usable without retrying',async({page})=>{
  const state=await fakeSdk(page,{fail:true});await page.goto(base+lessonPaths[0]);await requestTestAd(page);
  await expect(page.locator('[data-lesson-ad]')).toHaveAttribute('data-ad-state','unavailable');
  await page.locator('summary').first().click();await expect(page.locator('details').first()).toHaveAttribute('open','');
  await requestTestAd(page);expect(state.scripts).toHaveLength(1);expect(state.errors).toEqual([]);
});
