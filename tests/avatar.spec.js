import {test,expect} from '@playwright/test';import {createStore} from '../server/store.js';import {createApp} from '../server/app.js';import {spawn} from 'node:child_process';import {once} from 'node:events';
let store,api,vite;const base='http://127.0.0.1:5199';
test.beforeAll(async()=>{store=await createStore({url:'',localPath:':memory:'});api=createApp(store).listen(3020,'127.0.0.1');await once(api,'listening');vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5199','--strictPort'],{env:{...process.env,API_TARGET:'http://127.0.0.1:3020'},stdio:'ignore'});await expect.poll(async()=>{try{return(await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);});test.afterAll(async()=>{vite?.kill();await new Promise(r=>api.close(r));await store.close();});
test('3D avatar choices persist and update live for another student',async({browser})=>{
 test.setTimeout(150000);const a=await browser.newContext({viewport:{width:1100,height:850}}),b=await browser.newContext();try{const page=await a.newPage(),remote=await b.newPage(),errors=[];
 for(const p of [page,remote]){p.on('pageerror',e=>errors.push(e.message));await p.route('**/src/main.js*',async route=>{const r=await route.fetch();await route.fulfill({response:r,body:(await r.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false').replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);').replace('new YardMusic({','new YardMusic({autoPlay:false,')+'\n window.avatarSnapshot=()=>({local:player.userData.avatar,others:[...multiplayer.remotePlayers.values()].map(p=>p.mesh.userData.avatar)});'});});}
 await page.goto(base);await page.locator('[data-auth=register]').click();await page.locator('#account-username').fill('avatar_ui');await page.locator('#account-password').fill('test-password-123');await page.locator('#account-name').fill('Lan');await page.locator('#register-fields select').selectOption('girl');await page.locator('#register-fields button').click();
 const editor=page.locator('#avatar-editor');await expect(editor).toBeVisible();await editor.locator('[name=hair]').selectOption('braids');await editor.locator('[name=skin]').selectOption('tan');await editor.locator('[name=scarf]').check();await page.screenshot({path:'test-results/avatar-girl.png'});await editor.locator('[type=submit]').click();await page.locator('#account-submit').click();await expect(page.locator('#login')).toBeHidden();await expect.poll(()=>page.evaluate(()=>window.avatarSnapshot().local.hair)).toBe('braids');
 await remote.goto(base);await remote.locator('#play-local').click();await remote.locator('#player-name').fill('Bạn Nam');await remote.locator('#login-form [type=submit]').click();await expect(remote.locator('#login')).toBeHidden();await expect.poll(()=>remote.evaluate(()=>window.avatarSnapshot().others.some(x=>x.hair==='braids')),{timeout:15000}).toBe(true);
 await page.locator('#profile').click();await page.locator('#edit-avatar').click();await editor.locator('[name=style]').selectOption('boy');await editor.locator('[name=hair]').selectOption('side-part');await page.screenshot({path:'test-results/avatar-boy.png'});await editor.locator('[type=submit]').click();await expect(editor).toBeHidden();await page.locator('#close-account').click();await expect.poll(()=>remote.evaluate(()=>window.avatarSnapshot().others.some(x=>x.hair==='side-part')),{timeout:15000}).toBe(true);
 await page.reload();await expect(page.locator('#login')).toBeHidden();await expect.poll(()=>page.evaluate(()=>window.avatarSnapshot().local.hair)).toBe('side-part');expect(errors).toEqual([]);
 }finally{await a.close();await b.close();}
});
test('local avatar editor fits a phone and remembers appearance without resetting progress',async({browser})=>{
 test.setTimeout(90000);const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});try{const page=await context.newPage();await page.addInitScript(()=>{localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'An',color:'#789abc',avatar:{style:'girl',hair:'bob',outfit:'pants'}}));localStorage.setItem('mao-dien-players',JSON.stringify([{name:'An',score:7,level:1,subject:'math',color:'#789abc'}]));});
 await page.route('**/src/main.js*',async route=>{const r=await route.fetch();await route.fulfill({response:r,body:(await r.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false').replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);').replace('new YardMusic({','new YardMusic({autoPlay:false,')});});
 await page.goto(base);await expect(page.locator('#login')).toBeHidden();await expect(page.locator('#score-badge')).toContainText('7 điểm');
 const camera=page.locator('#student-camera');
 await camera.click();
 await expect(camera).toHaveAttribute('aria-pressed','true');
 await camera.click();
 await expect(camera).toHaveAttribute('aria-pressed','false');
 await page.locator('#profile').click();await expect(page.locator('#login-form select')).toHaveValue('girl');await page.locator('#login-form .avatar-choice button').click();const d=page.locator('#avatar-editor');await expect(d.locator('[name=hair]')).toHaveValue('bob');await d.locator('[name=hair]').selectOption('ponytail');await d.locator('[data-turn="1"]').click();await d.locator('[type=submit]').scrollIntoViewIfNeeded();await page.screenshot({path:'test-results/avatar-mobile.png'});const bounds=await d.boundingBox();expect(bounds.x).toBeGreaterThanOrEqual(0);expect(bounds.x+bounds.width).toBeLessThanOrEqual(390);await d.locator('[type=submit]').click();await page.locator('#login-form [type=submit]').click();await expect(page.locator('#score-badge')).toContainText('7 điểm');const stored=await page.evaluate(()=>JSON.parse(localStorage.getItem('mao-dien-profile')));expect(stored.color).toBe('#789abc');expect(stored.avatar.hair).toBe('ponytail');expect(stored.avatar.outfit).toBe('pants');
 }finally{await context.close();}
});
test('studio renders the animated bag and respects edited uniform choices', async ({page}) => {
  test.setTimeout(90000);
  await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.route('**/src/main.js*', async route=>{
    const response=await route.fetch();
    const body=(await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);');
    await route.fulfill({response,body:body+'\nwindow.studio = avatarEditor;'});
  });
  await page.goto(base);
  await page.click('#play-local');
  await page.click('#login-form .avatar-choice button');
  const editor = page.locator('#avatar-editor');
  await expect(editor.locator('[data-mode="3d"]')).toHaveClass(/active/);
  await page.waitForFunction(()=>window.studio.model.getObjectByName('schoolbag'));
  const isAttached = () => page.evaluate(() => {
    const bag = window.studio.model.getObjectByName('schoolbag');
    return bag.isSkinnedMesh && bag.visible &&
      bag.skeleton.bones[bag.geometry.attributes.skinIndex.getX(0)].name === 'Chest' &&
      bag.geometry.attributes.skinWeight.getX(0) === 1;
  });
  expect(await isAttached()).toBe(true);
  await editor.locator('.preview-zoom').click();
  await expect(editor.locator('.preview-zoom')).toHaveAttribute('aria-pressed','true');
  await editor.locator('.avatar-preview').screenshot({path:'test-results/model-close.png'});
  await editor.locator('.preview-zoom').click();
  await editor.locator('[data-preset="back"]').click();
  await editor.locator('.avatar-preview').screenshot({path:'test-results/model-back.png'});
  await editor.locator('[name=scarf]').uncheck();
  const appearance = await page.evaluate(()=>{
    const group = window.studio.model;
    return [!!group.getObjectByName('avatar-glb-container'),group.children[1].visible,group.children[9].visible,
      group.getObjectByName('reference-skirt').visible,group.getObjectByName('reference-short-hips').visible];
  });
  expect(appearance).toEqual([false,true,false,false,true]);
  await editor.locator('[name=scarf]').check();
  await page.waitForFunction(()=>window.studio.model.getObjectByName('schoolbag'));
  expect(await isAttached()).toBe(true);
  expect(errors).toEqual([]);
});
