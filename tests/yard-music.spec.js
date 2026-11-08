import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let vite;
const base='http://127.0.0.1:5184';
test.beforeAll(async()=>{
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5184','--strictPort'],{stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());
async function prepare(page){
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.addInitScript(()=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn nghe nhạc',color:'#ed9b57'}));});
  await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
  await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
  await page.route('**/api/presence/leave',r=>r.fulfill({contentType:'application/json',body:'{"ok":true}'}));
  await page.route('**/src/main.js*',async route=>{
    const response=await route.fetch();let code=(await response.text())
      .replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);');
    code+='\nwindow.musicState=()=>({playing:yardMusic.playing,voices:yardMusic.voices?.size||0,context:audioContext?.state,track:yardMusic.currentTitle});window.projectPoint=(x,y,z)=>screenPoint(new THREE.Vector3(x,y,z).project(camera),gameViewport());';
    await route.fulfill({response,body:code});
  });
  await page.goto(base);await expect(page.locator('#login')).toBeHidden();return errors;
}

test('yard music waits for interaction, stops in class, obeys mute and tab visibility',async({page})=>{
  await page.setViewportSize({width:1280,height:900});const errors=await prepare(page);
  expect((await page.evaluate(()=>window.musicState())).playing).toBe(false);
  await page.keyboard.press('Shift');
  await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await expect.poll(()=>page.evaluate(()=>window.musicState().voices)).toBeGreaterThan(0);
  await page.locator('#sound').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(false);
  expect(await page.evaluate(()=>localStorage.getItem('mao-dien-sound'))).toBe('off');
  await page.reload();await expect(page.locator('#login')).toBeHidden();await page.keyboard.press('Shift');
  expect((await page.evaluate(()=>window.musicState())).playing).toBe(false);
  await page.locator('#sound').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await page.waitForTimeout(1500);
  const door=await page.evaluate(()=>window.projectPoint(4.4,0,-5));await page.mouse.click(door.x,door.y);
  await expect(page.locator('#interact')).toBeVisible({timeout:20000});await page.locator('#interact').click();
  await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(false);
  await page.locator('#back').click();await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));});
  await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(false);
  await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'));});
  await expect.poll(()=>page.evaluate(()=>window.musicState().playing)).toBe(true);
  // Advance the shared audio clock at the composition boundary to verify playlist rotation.
  const titles=await page.evaluate(async()=>{
    const {YardMusic}=await import('/src/yard-music.js');
    const context=new AudioContext();await context.resume();
    const music=new YardMusic({getContext:()=>context});music.update({active:true,enabled:true});music.unlock();
    await new Promise(resolve=>setTimeout(resolve,50));const titles=[music.currentTitle];
    for(let i=0;i<3;i++){music.nextTime=context.currentTime-music.songDuration-.1;music.eventIndex=music.events.length;music.schedule();titles.push(music.currentTitle);}
    music.stop();await context.close();return titles;
  });
  expect(titles).toEqual(['Nắng sân trường','Bước chân nhỏ','Bạn mới','Nắng sân trường']);
  expect(errors).toEqual([]);
});

test('all three soft compositions render audible, unclipped audio',async({page})=>{
  await prepare(page);
  const results=await page.evaluate(async()=>{
    const {yardSongs,musicTone}=await import('/src/yard-music.js');const results=[];
    for(const song of yardSongs){
      const context=new OfflineAudioContext(1,22050*5,22050),output=context.createGain();output.gain.value=.28;output.connect(context.destination);
      let time=0;
      for(const [note,length] of song.melody.slice(0,4)){musicTone(context,output,note,time,Math.min(length*60/song.bpm*.85,1.8));time+=length*60/song.bpm;}
      musicTone(context,output,song.bass[0],0,2.4,.09);
      const samples=(await context.startRendering()).getChannelData(0);let peak=0,energy=0;
      for(const value of samples){peak=Math.max(peak,Math.abs(value));energy+=value*value;}
      results.push({title:song.title,peak,rms:Math.sqrt(energy/samples.length)});
    }return results;
  });
  for(const result of results){expect(result.peak).toBeGreaterThan(.01);expect(result.peak).toBeLessThan(.2);expect(result.rms).toBeGreaterThan(.001);}
});
