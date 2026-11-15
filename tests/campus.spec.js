import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
test.use({channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome'});
let vite;const base='http://127.0.0.1:5198';
test.beforeAll(async()=>{
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5198','--strictPort'],{stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());
for(const mobile of [false,true])test(`walk out and right to the two-storey secondary school, then return (${mobile?'touch':'keyboard'})`,async({browser})=>{
  test.setTimeout(120000);
  const context=await browser.newContext(mobile?{viewport:{width:800,height:900},hasTouch:true,isMobile:true}:{viewport:{width:1376,height:900}});
  try{
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{
      localStorage.setItem('mao-dien-auth-mode','local');
      localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Khám phá trường',color:'#688c9b'}));
    });
    await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
    await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
    await page.route('**/src/main.js*',async route=>{
      const response=await route.fetch();let code=(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,');
      code=code.replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
      code+=`
        window.campusState=()=>({school:activeSchool,position:player.position.toArray(),floors:secondaryCampus.userData.floors,cameraX:camera.position.x,target:target?.toArray(),queue:walkQueue.length});
        window.campusStart=(x,z)=>{clearWalk();player.position.set(x,0,z);activeSchool=schoolAt(player.position);};
        window.campusPoint=(x,z)=>screenPoint(new THREE.Vector3(x,0,z).project(camera),gameViewport());
        window.campusSave=()=>saveProgress();
      `;
      await route.fulfill({response,body:code});
    });
    await page.goto(base);await expect(page.locator('#login')).toBeHidden();
    // Start inside: walking right against the fence cannot transfer schools.
    await page.evaluate(()=>window.campusStart(10,7));
    await page.keyboard.down('d');await page.waitForTimeout(900);await page.keyboard.up('d');
    expect((await page.evaluate(()=>window.campusState())).school).toBe('primary');
    await page.keyboard.down('s');await page.waitForTimeout(900);await page.keyboard.up('s');
    expect((await page.evaluate(()=>window.campusState())).position[2]).toBeLessThanOrEqual(8.51);
    async function photograph(name){
      await expect(page.locator('#toast')).toHaveCSS('opacity','0');
      await page.evaluate(()=>window.drawTestFrame=true);
      await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:60000}).toBe(false);
      await page.screenshot({path:`production/screenshots/${name}-${mobile?'touch':'desktop'}.png`});
    }
    // A real canvas click routes through the gate rather than through the fence.
    await page.evaluate(()=>window.campusStart(3,7));await page.waitForTimeout(1200);
    await photograph('primary-school-route');
    const street=await page.evaluate(()=>window.campusPoint(0,11));
    if(mobile)await page.touchscreen.tap(street.x,street.y);else await page.mouse.click(street.x,street.y);
    await expect.poll(()=>page.evaluate(()=>window.campusState().position[2]),{timeout:15000}).toBeGreaterThan(10.7);
    const touch=mobile?await context.newCDPSession(page):null;
    async function holdDirection(key,pressed){
      if(!mobile){await page.keyboard[pressed?'down':'up'](key);return;}
      const button=page.locator(`[data-key="${key==='d'?'arrowright':'arrowleft'}"]`);
      const bounds=await button.boundingBox();
      await touch.send('Input.dispatchTouchEvent',pressed?{type:'touchStart',touchPoints:[{x:bounds.x+bounds.width/2,y:bounds.y+bounds.height/2}]}:{type:'touchEnd',touchPoints:[]});
    }
    await holdDirection('d',true);
    await expect.poll(()=>page.evaluate(()=>window.campusState().school),{timeout:10000}).toBe('secondary');
    await holdDirection('d',false);
    await expect(page.locator('#location-text')).toContainText('THCS');
    await expect(page.locator('#choose-playground')).toBeHidden();
    await expect.poll(()=>page.evaluate(()=>Math.abs(window.campusState().cameraX-36))).toBeLessThan(.05);
    expect((await page.evaluate(()=>window.campusState())).floors).toBe(2);
    await photograph('secondary-school-gate');
    // Walk into the courtyard for a second unobstructed view of the two floors.
    await page.keyboard.down('w');await page.waitForTimeout(1200);await page.keyboard.up('w');
    await photograph('secondary-school-courtyard');
    await page.keyboard.down('s');await page.waitForTimeout(1200);await page.keyboard.up('s');
    // Save/reload retains the secondary gate and correctly centers the camera.
    await page.evaluate(()=>window.campusSave());await page.reload();
    await expect.poll(()=>page.evaluate(()=>window.campusState().school)).toBe('secondary');
    await holdDirection('a',true);
    await expect.poll(()=>page.evaluate(()=>window.campusState().school),{timeout:12000}).toBe('primary');
    await holdDirection('a',false);
    await expect(page.locator('#location-text')).toContainText('tiểu học');
    expect(errors).toEqual([]);
  }finally{await context.close();}
});
