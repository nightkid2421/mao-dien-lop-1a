import {test,expect} from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

let store,api,vite;
const base='http://localhost:5174';
test.beforeAll(async()=>{
 store=await createStore({url:'',localPath:':memory:'});api=createApp(store).listen(3002,'127.0.0.1');await once(api,'listening');
 vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5174','--strictPort'],{env:{...process.env,API_TARGET:'http://127.0.0.1:3002'},stdio:'ignore'});
 await expect.poll(async()=>{try{return (await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(async()=>{vite?.kill();await new Promise(resolve=>api.close(resolve));await store.close();});

test('separate devices resume an account and see a shared leaderboard',async({browser})=>{
 test.setTimeout(180000);
 const one=await browser.newContext(),two=await browser.newContext();const page=await one.newPage();const remote=await two.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));remote.on('pageerror',e=>errors.push(e.message));
 await page.route('**/src/main.js*',async route=>{const response=await route.fetch();await route.fulfill({response,body:(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,')+`
 window.projectPoint=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return screenPoint(p,gameViewport());};
 window.lessonView=()=>({score,subject:currentSubject,level:lessonLevel,tasks:exercises.map(ex=>({...ex}))});
 `});});
 await page.goto(base);await expect(page.locator('#account-submit')).toBeEnabled();
 await page.locator('[data-auth="register"]').click();await page.locator('#account-username').fill('minhanh_test');await page.locator('#account-password').fill('classroom-test-123');await page.locator('#account-name').fill('Minh Anh');await page.locator('#account-submit').click();
 await expect(page.locator('#login')).toBeHidden();await expect(page.locator('#sync-status')).toHaveText('☁ Đã lưu trực tuyến');
 const door=await page.evaluate(()=>window.projectPoint(4.4,0,-5));await page.mouse.click(door.x,door.y);await expect(page.locator('#interact')).toBeVisible({timeout:20000});await page.locator('#interact').click();await page.waitForTimeout(1600);
 const seat=await page.evaluate(()=>window.projectPoint(6.475,1.025,4.4));await page.mouse.click(seat.x,seat.y);await expect(page.locator('#subject-dialog')).toBeVisible({timeout:15000});await page.locator('[data-subject="english"]').click();await expect(page.locator('#subject-dialog')).toBeHidden();await page.waitForTimeout(1800);
 const exercise=await page.evaluate(()=>window.lessonView().tasks[0]);const point=await page.evaluate(ex=>window.projectPoint(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59),exercise);
 await page.mouse.click(point.x,point.y);await expect(page.locator('#answer-dialog')).toBeVisible();
 // A failed network request must not award points locally.
 await page.route('**/api/answer',route=>route.abort('internetdisconnected'));
 await page.locator('#exercise-answer').fill(exercise.answer);await page.locator('#submit-answer').click();await expect(page.locator('#sync-status')).toContainText('Chưa đồng bộ');await expect(page.locator('#score-badge')).toHaveText('★ 0 điểm · Bài 1');
 await page.unroute('**/api/answer');await page.locator('#submit-answer').click();await expect(page.locator('#score-badge')).toHaveText('★ 1 điểm · Bài 1');await expect(page.locator('.reward-banner')).toBeVisible();await page.locator('#close-answer').click();await expect(page.locator('#sync-status')).toHaveText('☁ Đã lưu trực tuyến');
 for(const index of [1,2]){
  const ex=await page.evaluate(i=>window.lessonView().tasks[i],index);
  const pos=await page.evaluate(ex=>window.projectPoint(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59),ex);
  await page.mouse.click(pos.x,pos.y);await page.locator('#exercise-answer').fill(ex.answer);await page.locator('#submit-answer').click();
  await expect(page.locator('#score-badge')).toHaveText(`★ ${index+1} điểm · Bài 1`);
  if(index===1)await page.locator('#close-answer').click();
 }
 await expect(page.locator('#score-badge')).toHaveText('★ 3 điểm · Bài 2',{timeout:15000});
 await expect(page.locator('#answer-dialog')).toBeHidden();

 await remote.goto(base);await expect(remote.locator('#account-submit')).toBeEnabled();await remote.locator('#account-username').fill('minhanh_test');await remote.locator('#account-password').fill('classroom-test-123');await remote.locator('#account-submit').click();
 await expect(remote.locator('#login')).toBeHidden();await expect(remote.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');await expect(remote.locator('#score-badge')).toHaveText('★ 3 điểm · Bài 2');
 await remote.locator('#ranking-button').click();await expect(remote.locator('.ranking-row.is-me')).toContainText('3 điểm');await expect(remote.locator('.ranking-note').first()).toContainText('Bảng xếp hạng chung');await remote.locator('#close-ranking').click();
 await remote.reload();await expect(remote.locator('#login')).toBeHidden();await expect(remote.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');
 await remote.locator('#profile').click();await remote.locator('#logout-account').click();await expect(remote.locator('#login')).toBeVisible();
 await remote.locator('[data-auth="register"]').click();await remote.locator('#account-username').fill('banmoi_test');await remote.locator('#account-password').fill('classroom-test-456');await remote.locator('#account-name').fill('Bạn mới');await remote.locator('#account-submit').click();await expect(remote.locator('#login')).toBeHidden();
 await remote.locator('#ranking-button').click();await expect(remote.locator('.ranking-row')).toHaveCount(2);await expect(remote.locator('.ranking-row').first()).toContainText('Minh Anh');await expect(remote.locator('.ranking-row.is-me')).toContainText('0 điểm');
 expect(errors).toEqual([]);await one.close();await two.close();
});
