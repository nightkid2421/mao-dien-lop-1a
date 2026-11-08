import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let vite;
const base='http://127.0.0.1:5184';
test.beforeAll(async()=>{
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5184','--strictPort'],{stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());
const fakeAPI=`window.youtubePlayers=[];window.YT={Player:class {
  constructor(host,options){this.options=options;this.time=0;this.calls=[];this.frame=document.createElement('iframe');this.frame.src=options.host+'/embed/'+options.videoId;host.replaceWith(this.frame);window.youtubePlayers.push(this);queueMicrotask(()=>options.events.onReady({target:this}));}
  emit(data){this.options.events.onStateChange({data,target:this});}
  playVideo(){this.calls.push('play');this.emit(1);}
  pauseVideo(){this.calls.push('pause');this.emit(2);}
  loadVideoById(data){this.calls.push(data.videoId);this.frame.src=this.options.host+'/embed/'+data.videoId;this.emit(1);}
  setVolume(value){this.volume=value;}
  getCurrentTime(){return this.time;}
  getIframe(){return this.frame;}
  destroy(){this.destroyed=true;this.frame.remove();}
}};window.onYouTubeIframeAPIReady();`;
async function prepare(page,{fail=false,hold=false}={}){
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn nghe nhạc',color:'#ed9b57'}));});
  await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
  await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
  await page.route('**/api/presence/leave',r=>r.fulfill({contentType:'application/json',body:'{"ok":true}'}));
  let apiRequests=0,release;const gate=new Promise(resolve=>release=resolve);
  await page.route('https://www.youtube.com/iframe_api',async route=>{apiRequests++;if(hold)await gate;return fail?route.abort('blockedbyclient'):route.fulfill({contentType:'application/javascript',body:fakeAPI});});
  await page.route('https://www.youtube-nocookie.com/embed/**',route=>route.fulfill({contentType:'text/html',body:'<body style="background:#17241e;color:white;font:18px sans-serif;display:grid;place-items:center;height:95vh">YouTube · Video kiểm thử</body>'}));
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch();let code=(await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
    code+='\nwindow.musicState=()=>({playing:yardMusic.playing,ready:yardMusic.ready,index:yardMusic.songIndex,position:yardMusic.position});window.projectPoint=(x,y,z)=>screenPoint(new THREE.Vector3(x,y,z).project(camera),gameViewport());';
    await route.fulfill({response,body:code});
  });
  await page.goto(base);await expect(page.locator('#login')).toBeHidden();return{errors,apiRequests:()=>apiRequests,release};
}
async function enterClass(page){
  await page.waitForTimeout(1400);const door=await page.evaluate(()=>window.projectPoint(4.4,0,-5));await page.mouse.click(door.x,door.y);
  await expect(page.locator('#interact')).toBeVisible({timeout:20000});await page.locator('#interact').click();
}

test('official visible videos play only after opening, cycle curated tracks and obey class/mute/visibility',async({page})=>{
  await page.setViewportSize({width:1280,height:900});const state=await prepare(page);
  expect(state.apiRequests()).toBe(0);await expect(page.locator('#music-video iframe')).toHaveCount(0);
  await expect(page.locator('#music-panel')).toBeVisible();
  expect((await page.locator('#music-panel').boundingBox()).height).toBeLessThan(160);
  expect((await page.locator('#music-panel').boundingBox()).width).toBeLessThanOrEqual(240);
  await page.locator('#music-play').click();await expect(page.locator('#music-status')).toContainText('Đang phát: Bống Bống Bang Bang');
  const frame=page.locator('#music-video iframe');await expect(frame).toHaveAttribute('src','https://www.youtube-nocookie.com/embed/BwN3NiZt-PU');
  await expect(frame).toHaveAttribute('referrerpolicy','strict-origin-when-cross-origin');
  const size=await frame.boundingBox();expect(size.width).toBeGreaterThanOrEqual(200);expect(size.height).toBeGreaterThanOrEqual(200);
  expect(await page.evaluate(()=>window.youtubePlayers[0].volume)).toBe(25);
  await page.locator('#music-next').click();await expect(page.locator('#music-song')).toHaveValue('1');
  await page.evaluate(()=>window.youtubePlayers.at(-1).emit(0));await expect(page.locator('#music-song')).toHaveValue('2');
  await page.evaluate(()=>window.youtubePlayers.at(-1).emit(0));await expect(page.locator('#music-song')).toHaveValue('0');
  await page.locator('#music-play').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(false);
  await expect(page.locator('#music-video iframe')).toHaveCount(0);
  expect((await page.locator('#music-panel').boundingBox()).height).toBeLessThan(160);
  await page.locator('#music-play').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await enterClass(page);await expect(page.locator('#yard-music')).toBeHidden();await expect(frame).toHaveCount(0);
  await page.locator('#back').click();await expect(frame).toBeVisible();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await page.locator('#sound').click();await expect(frame).toHaveCount(0);expect(await page.evaluate(()=>localStorage.getItem('mao-dien-sound'))).toBe('off');
  await page.locator('#music-play').click();await expect(frame).toBeVisible();expect(await page.evaluate(()=>localStorage.getItem('mao-dien-sound'))).toBe('on');
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});await expect(frame).toHaveCount(0);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));});await expect(frame).toBeVisible();
  await page.locator('#music-close').click();await expect(frame).toHaveCount(0);await expect(page.locator('#music-open')).toBeVisible();
  expect(state.apiRequests()).toBe(1);expect(state.errors).toEqual([]);
});

test('mobile video fits, native pause persists and unavailable videos do not loop',async({page})=>{
  await page.setViewportSize({width:390,height:844});const state=await prepare(page);await page.locator('#music-play').click();
  await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  const box=await page.locator('#music-panel').boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(390);
  const frame=await page.locator('#music-video iframe').boundingBox();expect(frame.width).toBeGreaterThanOrEqual(200);expect(frame.height).toBeGreaterThanOrEqual(200);
  await page.evaluate(()=>window.youtubePlayers.at(-1).emit(2));await expect(page.locator('#music-status')).toHaveText('Đã tạm dừng.');
  await expect(page.locator('#music-video')).toBeHidden();
  await page.evaluate(()=>{window.drawTestFrame=true;});await page.waitForTimeout(300);
  await page.screenshot({path:'test-results/youtube-music-compact.png'});
  await page.locator('#music-next').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await page.evaluate(()=>window.youtubePlayers.at(-1).options.events.onError({data:101}));await expect(page.locator('#music-status')).toContainText('Video chưa phát được');
  await expect(page.locator('#music-song')).toHaveValue('1');await expect(page.locator('#music-source')).toHaveAttribute('href','https://www.youtube.com/watch?v=9AF-Zs-opjI');
  await page.locator('#music-next').click();await expect(page.locator('#music-song')).toHaveValue('2');
  await page.evaluate(()=>{window.drawTestFrame=true;});await page.waitForTimeout(300);await page.screenshot({path:'test-results/youtube-music-mobile.png'});
  expect(state.errors).toEqual([]);
});

test('a delayed YouTube API cannot create a player after leaving the yard',async({page})=>{
  await page.setViewportSize({width:1280,height:900});const state=await prepare(page,{hold:true});await page.locator('#music-play').click();
  await expect.poll(()=>state.apiRequests()).toBe(1);await enterClass(page);state.release();
  await expect.poll(()=>page.evaluate(()=>window.youtubePlayers?.length)).toBe(0);await expect(page.locator('#music-video iframe')).toHaveCount(0);
  expect(state.errors).toEqual([]);
});

test('blocked YouTube leaves gameplay usable and exposes the official fallback link',async({page})=>{
  const state=await prepare(page,{fail:true});await page.locator('#music-play').click();
  await expect(page.locator('#music-status')).toContainText('Chưa kết nối được YouTube');
  await expect(page.locator('#music-source')).toHaveAttribute('href','https://www.youtube.com/watch?v=BwN3NiZt-PU');
  await page.locator('#music-close').click();await expect(page.locator('#choose-playground')).toBeVisible();expect(state.errors).toEqual([]);
});
