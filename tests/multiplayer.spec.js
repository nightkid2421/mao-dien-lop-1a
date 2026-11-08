import {test, expect} from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

let store, api, vite;
const base = 'http://127.0.0.1:5182';

test.beforeAll(async () => {
  store = await createStore({url:'',localPath:':memory:'});
  api = createApp(store).listen(3012,'127.0.0.1');
  await once(api,'listening');
  vite = spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5182','--strictPort'],
    {env:{...process.env,API_TARGET:'http://127.0.0.1:3012'},stdio:'ignore'});
  await expect.poll(async () => {try{return (await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});

test.afterAll(async () => {
  vite?.kill();
  if (api) await new Promise(resolve=>api.close(resolve));
  await store?.close();
});

test('multiplayer real-time presence synchronizes multiple students in yard and classroom', async ({browser}) => {
  test.setTimeout(120000);
  const a = await browser.newContext({viewport:{width:1280,height:900}});
  const b = await browser.newContext({viewport:{width:1280,height:900}});
  const one = await a.newPage(), two = await b.newPage();
  const errors = [];

  try {
    for (const [page, name, color] of [[one, 'Minh Anh', '#ed9b57'], [two, 'Bảo Châu', '#789cc5']]) {
      page.on('pageerror', e => errors.push(e.message));
      await page.route('**/src/main.js*', async route => {
        const response = await route.fetch();
        let code = (await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,').replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
          .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
        code += `
          window.projectPoint=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return screenPoint(p,gameViewport());};
          window.getMultiplayerPlayers=()=>[...multiplayer.remotePlayers.values()].map(r=>({
            name:r.name,mode:r.mode,seated:r.seated,seatNumber:r.seatNumber,visible:r.mesh.visible
          }));
        `;
        await route.fulfill({response, body: code});
      });
      await page.goto(base);
      await expect(page.locator('#account-submit')).toBeEnabled();
      await page.locator('#play-local').click();
      await page.locator('#player-name').fill(name);
      if (color !== '#ed9b57') {
        await page.locator(`#colors button[data-color="${color}"]`).click();
      }
      await page.locator('#login-form .start').click();
      await expect(page.locator('#login')).toBeHidden();
    }

    // Both students are in the yard and see each other's live presence
    await expect.poll(() => one.evaluate(() => window.getMultiplayerPlayers().find(r => r.name === 'Bảo Châu')?.visible), {timeout: 15000}).toBe(true);
    await expect.poll(() => two.evaluate(() => window.getMultiplayerPlayers().find(r => r.name === 'Minh Anh')?.visible), {timeout: 15000}).toBe(true);

    // Student One enters Classroom 1A
    const door = await one.evaluate(() => window.projectPoint(4.4, 0, -5));
    await one.mouse.click(door.x, door.y);
    await expect(one.locator('#interact')).toBeVisible({timeout: 20000});
    await one.locator('#interact').click();
    await expect(one.locator('#location-text')).toContainText('Lớp 1A');

    // Student Two (still in yard) does not see Student One in the yard anymore
    await expect.poll(() => two.evaluate(() => {
      const p = window.getMultiplayerPlayers().find(r => r.name === 'Minh Anh');
      return p ? p.visible : false;
    }), {timeout: 10000}).toBe(false);

    // Student One sits at desk 40
    await one.waitForTimeout(1000);
    const desk = await one.evaluate(() => window.projectPoint(6.475, 1.025, 4.4));
    await one.mouse.click(desk.x, desk.y);
    await expect(one.locator('#subject-dialog')).toBeVisible({timeout: 15000});
    await expect(one.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');

    // Now Student Two also enters Classroom 1A!
    const doorB = await two.evaluate(() => window.projectPoint(4.4, 0, -5));
    await two.mouse.click(doorB.x, doorB.y);
    await expect(two.locator('#interact')).toBeVisible({timeout: 20000});
    await two.locator('#interact').click();
    await expect(two.locator('#location-text')).toContainText('Lớp 1A');

    // Student Two now sees Student One sitting in Classroom 1A at desk 40!
    await expect.poll(() => two.evaluate(() => {
      const p = window.getMultiplayerPlayers().find(r => r.name === 'Minh Anh');
      return p ? {visible: p.visible, mode: p.mode, seated: p.seated, seatNumber: p.seatNumber} : null;
    }), {timeout: 15000}).toEqual({
      visible: true,
      mode: 'class',
      seated: true,
      seatNumber: 40
    });

    // Student One closes tab (leaves)
    await one.close();

    // Student Two sees Student One disappear cleanly
    await expect.poll(() => two.evaluate(() => {
      return window.getMultiplayerPlayers().some(r => r.name === 'Minh Anh');
    }), {timeout: 15000}).toBe(false);

    expect(errors).toEqual([]);
  } finally {
    await a.close();
    await b.close();
  }
});
