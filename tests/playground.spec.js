import {test, expect} from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

let store, api, vite;
const base = 'http://127.0.0.1:5180';
test.beforeAll(async () => {
  store = await createStore({url:'',localPath:':memory:'});
  api = createApp(store).listen(3010,'127.0.0.1');
  await once(api,'listening');
  vite = spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5180','--strictPort'],
    {env:{...process.env,API_TARGET:'http://127.0.0.1:3010'},stdio:'ignore'});
  await expect.poll(async () => {try{return (await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(async () => {vite?.kill();if(api)await new Promise(resolve=>api.close(resolve));await store?.close();});

test('students share playground poses, see occupied seats, stand up and switch activities', async ({browser}) => {
  test.setTimeout(150000);
  const a = await browser.newContext({viewport:{width:1280,height:900}});
  const b = await browser.newContext({viewport:{width:1280,height:900}});
  const one = await a.newPage(), two = await b.newPage();
  const errors = [];
  try {
    for (const [page, name] of [[one,'Bé An'],[two,'Bé Bình']]) {
      page.on('pageerror', e=>errors.push(e.message));
      await page.route('**/src/main.js*',async route=>{
        const response = await route.fetch();
        // Keep animation, input, matrices and actual network running at full speed.
        // Draw only for screenshots: software WebGL otherwise starves two headless clients.
        let code = (await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
          .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
        code += `
          window.playgroundState=()=>({slot:playgroundController.activitySlot,pending:playgroundController.pendingSlot,confirmed:playgroundController.confirmed,position:player.position.toArray(),remote:[...multiplayer.remotePlayers.values()].map(r=>({name:r.name,slot:r.activitySlot,position:r.mesh.position.toArray()}))});
          window.playgroundPoint=id=>{const p=playground.slots.get(id).hit.getWorldPosition(new THREE.Vector3()).project(camera);return{x:(p.x*.5+.5)*innerWidth,y:(-p.y*.5+.5)*innerHeight};};
          window.projectPoint=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return{x:(p.x*.5+.5)*innerWidth,y:(-p.y*.5+.5)*innerHeight};};
        `;
        await route.fulfill({response,body:code});
      });
      await page.goto(base);
      await expect(page.locator('#account-submit')).toBeEnabled();
      await page.locator('#play-local').click();
      await page.locator('#player-name').fill(name);
      await page.locator('#login-form .start').click();
      await expect(page.locator('#choose-playground')).toBeVisible();
    }
    async function choose(page, id) {
      await page.locator('#choose-playground').click();
      await page.locator(`[data-activity-slot="${id}"]`).click();
      await expect.poll(()=>page.evaluate(()=>window.playgroundState()),{timeout:30000})
        .toMatchObject({slot:id,confirmed:true});
    }
    for (const [id, otherId] of [['bench-3-1','bench-3-2'],['swing-1','swing-2'],['seesaw-1','seesaw-2']]) {
      await choose(one,id);
      await expect.poll(()=>two.evaluate(()=>window.playgroundState().remote.find(r=>r.name==='Bé An')?.slot),{timeout:10000}).toBe(id);
      await two.locator('#choose-playground').click();
      await expect(two.locator(`[data-activity-slot="${id}"]`)).toBeDisabled();
      await two.locator('#close-playground').click();
      await choose(two,otherId);
      await expect.poll(()=>one.evaluate(()=>window.playgroundState().remote.find(r=>r.name==='Bé Bình')?.slot),{timeout:10000}).toBe(otherId);
      if (id === 'swing-1') {
        await one.evaluate(()=>{window.drawTestFrame=true;});
        await one.waitForTimeout(500);
        await one.screenshot({path:'test-results/playground-swings.png'});
      }
      await one.locator('#leave-playground').click();
      await expect.poll(()=>two.evaluate(()=>window.playgroundState().remote.find(r=>r.name==='Bé An')?.slot),{timeout:10000}).toBe(null);
      await two.keyboard.press('w');
      await expect(two.locator('#playground-controls')).toHaveAttribute('data-activity-slot','');
    }
    // Direct picking uses the same 3D hit target as the real playground.
    const point = await one.evaluate(()=>window.playgroundPoint('bench-3-1'));
    await one.mouse.click(point.x,point.y);
    await expect.poll(()=>one.evaluate(()=>window.playgroundState()),{timeout:30000}).toMatchObject({slot:'bench-3-1',confirmed:true});
    await one.evaluate(()=>{window.drawTestFrame=true;});
    await one.waitForTimeout(500);
    await one.screenshot({path:'test-results/playground-shared.png'});
    // Closing the page frees its seat for another student.
    await one.close();
    await expect.poll(()=>two.evaluate(()=>window.playgroundState().remote.some(r=>r.name==='Bé An')),{timeout:15000}).toBe(false);
    await choose(two,'bench-3-1');
    await two.locator('#leave-playground').click();
    const door = await two.evaluate(()=>window.projectPoint(4.4,0,-5));
    await two.mouse.click(door.x,door.y);
    await expect(two.locator('#interact')).toBeVisible({timeout:20000});
    await two.locator('#interact').click();
    await expect(two.locator('#choose-playground')).toBeHidden();
    await two.waitForTimeout(1500);
    const desk = await two.evaluate(()=>window.projectPoint(6.475,1.025,4.4));
    await two.mouse.click(desk.x,desk.y);
    await expect(two.locator('#subject-dialog')).toBeVisible({timeout:15000});
    await expect(two.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');
    expect(errors).toEqual([]);
  } finally {await a.close();await b.close();}
});
