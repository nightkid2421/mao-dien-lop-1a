import {test,expect} from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

let store,api,vite;
const base='http://127.0.0.1:5181';
test.beforeAll(async()=>{
  store=await createStore({url:'',localPath:':memory:'});
  api=createApp(store).listen(3011,'127.0.0.1');await once(api,'listening');
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5181','--strictPort'],
    {env:{...process.env,API_TARGET:'http://127.0.0.1:3011'},stdio:'ignore'});
  await expect.poll(async()=>{try{return(await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(async()=>{vite?.kill();if(api)await new Promise(resolve=>api.close(resolve));await store?.close();});

test('two students chat by area, keep drafts, see unread messages and retry without duplicates',async({browser})=>{
  test.setTimeout(150000);
  const a=await browser.newContext({viewport:{width:1280,height:900}});
  const b=await browser.newContext({viewport:{width:1280,height:900}});
  const one=await a.newPage(),two=await b.newPage(),errors=[];
  try{
    for(const [page,name] of [[one,'Bé An'],[two,'Bé Bình']]){
      page.on('pageerror',error=>errors.push(error.message));
      await page.route('**/src/main.js*',async route=>{
        const response=await route.fetch();
        let code=(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,').replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
          .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
        code+=`\nwindow.projectPoint=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return screenPoint(p,gameViewport());};window.avatarPosition=()=>player.position.toArray();`;
        await route.fulfill({response,body:code});
      });
      await page.goto(base);await expect(page.locator('#account-submit')).toBeEnabled();
      await page.locator('#play-local').click();await page.locator('#player-name').fill(name);await page.locator('#login-form .start').click();
      await expect(page.locator('#chat-toggle')).toBeVisible();await page.locator('#chat-toggle').click();
      await expect(page.locator('#chat-heading')).toHaveText('Trò chuyện · Sân trường');
    }
    await expect(two.locator('#chat-connection')).toContainText('bạn đang ở đây');
    async function send(page,text){
      await page.locator('#chat-input').fill(text);await page.locator('#chat-send').click();
      await expect(page.locator('#chat-input')).toHaveValue('',{timeout:15000});
      await expect(page.locator('#chat-error')).toBeEmpty();
    }
    async function enter(page){
      // Collapse the chat overlay before clicking a world object beneath it.
      const chatOpen=await page.locator('#chat-panel').isVisible();
      if(chatOpen)await page.locator('#chat-close').click();
      if(await page.locator('#leave-playground').isVisible()){
        await page.locator('#leave-playground').click();
        await page.waitForTimeout(1800);
      }
      const door=await page.evaluate(()=>window.projectPoint(4.4,0,-5));await page.mouse.click(door.x,door.y);
      await expect(page.locator('#interact')).toBeVisible({timeout:25000});await page.locator('#interact').click();
      if(chatOpen)await page.locator('#chat-toggle').click();
      await expect(page.locator('#chat-heading')).toHaveText('Trò chuyện · Lớp học 1A');
    }
    await send(one,'Chào các bạn ở sân trường!');
    await expect(two.locator('.chat-text').filter({hasText:'Chào các bạn ở sân trường!'})).toHaveCount(1,{timeout:10000});
    await expect(one.locator('.speech-bubble.is-me')).toContainText('Chào các bạn ở sân trường!');
    await expect(two.locator('.speech-bubble')).toContainText('Chào các bạn ở sân trường!');
    await expect(two.locator('.speech-bubble')).toBeVisible();
    const before=await one.locator('.speech-bubble.is-me').boundingBox();
    await one.mouse.click(640,85);await one.keyboard.down('d');await one.waitForTimeout(250);await one.keyboard.up('d');
    await expect.poll(async()=>{const box=await one.locator('.speech-bubble.is-me').boundingBox();return box.x-before.x;}).toBeGreaterThan(1);
    await one.locator('#chat-toggle').click();
    await one.locator('#chat-toggle').click();
    const position=await one.evaluate(()=>window.avatarPosition());
    await one.locator('#chat-input').pressSequentially('wasd vẫn đứng yên');
    expect(await one.evaluate(()=>window.avatarPosition())).toEqual(position);
    await two.locator('#chat-close').click();
    await one.waitForTimeout(1600);await one.locator('#chat-send').click();
    await expect(one.locator('#chat-input')).toHaveValue('');
    await expect(two.locator('#chat-toggle')).toHaveAttribute('data-unread','1',{timeout:10000});
    await expect(two.locator('.speech-bubble')).toContainText('wasd vẫn đứng yên');
    await expect(two.locator('.speech-bubble')).toHaveCount(1);
    await two.setViewportSize({width:390,height:844});
    await expect.poll(async()=>{const bubble=await two.locator('.speech-bubble').boundingBox();return !!bubble&&bubble.x>=0&&bubble.x+bubble.width<=390;}).toBe(true);
    await two.setViewportSize({width:1280,height:900});
    await two.locator('#chat-toggle').click();await expect(two.locator('#chat-toggle')).toHaveAttribute('data-unread','0');
    await two.locator('#chat-input').fill('Bản nháp ở sân trường');
    await one.locator('#choose-playground').click();
    await one.locator('[data-activity-slot="swing-1"]').click();
    await expect(one.locator('#playground-controls')).toHaveAttribute('data-activity-slot','swing-1',{timeout:20000});
    await send(one,'Mình đang chơi xích đu!');
    await expect(one.locator('#playground-controls')).toHaveAttribute('data-activity-slot','swing-1');
    await expect(two.locator('.chat-text').filter({hasText:'Mình đang chơi xích đu!'})).toHaveCount(1,{timeout:10000});
    await expect(two.locator('.speech-bubble')).toContainText('Mình đang chơi xích đu!');
    await expect(two.locator('.speech-bubble')).toBeVisible();
    await enter(one);await send(one,'Chào lớp học 1A!');
    await two.waitForTimeout(1000);await expect(two.locator('.chat-text').filter({hasText:'Chào lớp học 1A!'})).toHaveCount(0);
    await expect(two.locator('.speech-bubble:visible')).toHaveCount(0);
    await expect(one.locator('.chat-text').filter({hasText:'Chào các bạn ở sân trường!'})).toHaveCount(0);
    await enter(two);await expect(two.locator('#chat-input')).toHaveValue('');
    await expect(two.locator('.chat-text').filter({hasText:'Chào lớp học 1A!'})).toHaveCount(1,{timeout:10000});
    await expect(two.locator('.speech-bubble')).toHaveCount(0);
    await two.waitForTimeout(1400);
    const desk=await two.evaluate(()=>window.projectPoint(-6.475,1.025,4.4));await two.mouse.click(desk.x,desk.y);
    await expect(two.locator('#subject-dialog')).toBeVisible({timeout:15000});
    await two.locator('[data-subject="math"]').click();
    await expect(two.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 33 / 40');
    await send(two,'Mình vào lớp rồi, cùng học nhé!');
    await expect(two.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 33 / 40');
    await expect(one.locator('.chat-text').filter({hasText:'Mình vào lớp rồi, cùng học nhé!'})).toHaveCount(1,{timeout:10000});
    await expect(one.locator('.speech-bubble').filter({hasText:'Mình vào lớp rồi, cùng học nhé!'})).toBeVisible();
    await expect(two.locator('.speech-bubble.is-me')).toBeHidden();
    await one.locator('#chat-close').click();
    await one.evaluate(()=>{window.drawTestFrame=true;});await one.waitForTimeout(400);
    await one.screenshot({path:'test-results/chat-speech-classroom.png'});
    await one.locator('#chat-toggle').click();
    // Literal markup must remain text in the receiver's DOM.
    await one.waitForTimeout(1600);
    const markup='<img src=x onerror="window.chatInjected=true">';await send(one,markup);
    await expect(two.locator('.chat-text').filter({hasText:markup})).toHaveCount(1,{timeout:10000});
    await expect(two.locator('.chat-text img')).toHaveCount(0);
    await expect(one.locator('.speech-bubble img')).toHaveCount(0);
    expect(await two.evaluate(()=>window.chatInjected)).toBeUndefined();
    // A failed send preserves the draft and retry sends it exactly once.
    await two.route('**/api/chat',route=>route.abort('internetdisconnected'));
    await two.locator('#chat-input').fill('Mình gửi lại được rồi!');await two.locator('#chat-send').click();
    await expect(two.locator('#chat-error')).toContainText('Nội dung vẫn được giữ',{timeout:15000});
    await expect(two.locator('#chat-input')).toHaveValue('Mình gửi lại được rồi!');
    await two.unroute('**/api/chat');await two.waitForTimeout(1600);await two.locator('#chat-send').click();
    await expect(one.locator('.chat-text').filter({hasText:'Mình gửi lại được rồi!'})).toHaveCount(1,{timeout:15000});
    await two.locator('#back').click();await expect(two.locator('#chat-heading')).toHaveText('Trò chuyện · Sân trường');
    await expect(two.locator('#chat-input')).toHaveValue('Bản nháp ở sân trường');
    await expect(two.locator('.speech-bubble')).toHaveCount(0);
    await two.setViewportSize({width:390,height:844});
    const panel=await two.locator('#chat-panel').boundingBox();
    expect(panel.x).toBeGreaterThanOrEqual(0);expect(panel.x+panel.width).toBeLessThanOrEqual(390);expect(panel.y).toBeGreaterThanOrEqual(0);
    await one.evaluate(()=>{window.drawTestFrame=true;});await one.waitForTimeout(400);
    await one.screenshot({path:'test-results/student-chat.png'});
    await expect(one.locator('.speech-bubble')).toHaveCount(0,{timeout:14000});
    expect(errors).toEqual([]);
  }finally{await a.close();await b.close();}
});
