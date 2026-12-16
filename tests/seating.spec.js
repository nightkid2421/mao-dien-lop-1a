import { test, expect } from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
let store,api,vite;
test.beforeAll(async()=>{
 store=await createStore({url:'',localPath:':memory:'});api=createApp(store).listen(3003,'127.0.0.1');await once(api,'listening');
 vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5175','--strictPort'],{env:{...process.env,API_TARGET:'http://127.0.0.1:3003'},stdio:'ignore'});
 await expect.poll(async()=>{try{return (await fetch('http://localhost:5175/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(async()=>{vite?.kill();await new Promise(resolve=>api.close(resolve));await store.close();});

test('clicking desk and chair surfaces selects the correct seat and completes sitting', async ({ page }) => {
  test.setTimeout(140000);
  // Observe world coordinates without exposing test helpers in the shipped app.
  await page.route('**/src/sound-kit.js*', async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace('ctx = new AudioCtor()', 'ctx = window.schoolAudio = new AudioCtor()');
    await route.fulfill({response, body});
  });
  await page.route('**/src/main.js*', async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false').replace('renderer.setPixelRatio(Math.min(devicePixelRatio,2))','renderer.setPixelRatio(.6)').replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}').replace('new YardMusic({','new YardMusic({autoPlay:false,') + `
      window.projectPoint=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return screenPoint(p,gameViewport());};
      window.lessonState=()=>({subject:currentSubject,level:lessonLevel,score,exercises:exercises.map(ex=>({...ex}))});
      window.rewardAudioState=()=>window.schoolAudio?.state;
      window.worldState=()=>({mode,seated,seatNumber,position:player.position.toArray(),target:target?.toArray(),color:profile.color});
      window.cameraState=()=>({position:camera.position.toArray(),fov:camera.fov,playerVisible:player.visible,seat:seatNumber,classroomTarget:classroomFrame.position});
      // The lower, wider view exposes the chair back; its seat pan sits behind the next desk.
      window.seatPoint=(n,part)=>{const s=seats[n-1];return window.projectPoint(s.x,part==='desk'?1.025:1.1,part==='desk'?s.z-.75:s.z+.37);};
    ` });
  });
  await page.goto('http://localhost:5175');
  await expect(page.locator('#account-submit')).toBeEnabled();
  await page.locator('#play-local').click();
  await page.locator('#player-name').fill('Bạn thử nghiệm');
  await page.locator('#login-form .start').click();
  const door = await page.evaluate(() => window.projectPoint(4.4, 0, -5));
  await page.mouse.click(door.x, door.y);
  await expect(page.locator('#interact')).toBeVisible({ timeout: 20000 });
  await page.locator('#interact').click();
  await page.waitForTimeout(1800);
  for (const [n, part] of [[1,'desk'],[8,'chair'],[20,'desk'],[33,'chair'],[40,'desk']]) {
    const point = await page.evaluate(([n,part]) => window.seatPoint(n,part), [n,part]);
    await page.mouse.click(point.x, point.y);
    await expect(page.locator('#toast')).toHaveText(`Đang đến chỗ ngồi số ${n}…`);
  }
  await expect(page.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40', { timeout: 20000 });
  await expect(page.locator('#subject-dialog')).toBeVisible();
  await expect(page.locator('[data-subject]')).toHaveCount(9);
  await page.locator('[data-subject="math"]').click();
  await expect(page.locator('#leave-seat')).toBeVisible();
  await expect.poll(async () => page.evaluate(() => window.cameraState().position[1])).toBeLessThan(2.7);
  const camera = await page.evaluate(() => window.cameraState());
  expect(camera.position[0]).toBeCloseTo(0, 0);
  expect(camera.position[2]).toBeLessThan(3);
  expect(camera.fov).toBeCloseTo(38, 0);
  expect(camera.playerVisible).toBe(false);
  await expect(page.locator('.intro h1')).toBeHidden();
  await page.evaluate(()=>window.drawTestFrame=true);await expect.poll(()=>page.evaluate(()=>window.drawTestFrame)).toBe(false);await page.screenshot({path:'test-results/student-view.png'});
  const firstExercisePoint = () => page.evaluate(() => {
    const ex = window.lessonState().exercises[0];
    return window.projectPoint(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59);
  });
  const exercisePoint = await firstExercisePoint();
  await page.mouse.click(exercisePoint.x,exercisePoint.y);
  await expect(page.locator('#answer-dialog')).toBeVisible();
  await page.locator('#exercise-answer').fill('9');
  await page.locator('#submit-answer').click();
  await expect(page.locator('#score-badge')).toHaveText('★ -1 điểm · Bài 1');
  await expect(page.locator('#teacher-feedback')).toContainText('đếm thêm 1 bước');
  // Capture the brief animation as it appears, even on a busy rendering worker.
  await page.evaluate(()=>{window.lastReward=null;const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes){const banner=node.querySelector?.('.reward-banner');if(banner){window.lastReward={text:banner.textContent,confetti:node.querySelectorAll('.confetti').length};observer.disconnect();}}});observer.observe(document.getElementById('answer-dialog'),{childList:true});});
  await page.locator('#exercise-answer').fill(await page.evaluate(()=>window.lessonState().exercises[0].answer));
  await page.locator('#submit-answer').click();
  await expect(page.locator('#score-badge')).toHaveText('★ 0 điểm · Bài 1');
  await expect(page.locator('#teacher-feedback')).toContainText('Cô khen em');
  await expect.poll(()=>page.evaluate(()=>window.lastReward)).toEqual({text:'★ Hoan hô! +1 điểm ★',confetti:65});
  await expect.poll(()=>page.evaluate(()=>window.rewardAudioState())).toBe('running');
  await page.locator('#reward-sound').click();
  await expect(page.locator('#reward-sound')).toHaveAttribute('aria-pressed','false');
  await expect.poll(()=>page.evaluate(()=>window.rewardAudioState())).toBe('suspended');
  await expect(page.locator('#submit-answer')).toBeDisabled();
  await page.locator('#close-answer').click();
  const solvedPoint = await firstExercisePoint();
  await page.mouse.click(solvedPoint.x,solvedPoint.y);
  await expect(page.locator('#submit-answer')).toBeDisabled();
  await expect(page.locator('#score-badge')).toHaveText('★ 0 điểm · Bài 1');
  await page.locator('#close-answer').click();
  for(let index=1;index<10;index++){
    if(index%3===0)await page.locator('#lesson-next').click();
    const ex=await page.evaluate(i=>window.lessonState().exercises[i],index);
    const point=await page.evaluate(ex=>window.projectPoint(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59),ex);
    await page.mouse.click(point.x,point.y);
    await page.locator('#exercise-answer').fill(String(ex.a+ex.b));
    await page.locator('#submit-answer').click();
    await page.locator('#close-answer').click();
    if(index===2){await expect(page.locator('#lesson-advance')).toBeDisabled();expect((await page.evaluate(()=>window.lessonState())).level).toBe(1);}
  }
  await expect(page.locator('#lesson-page')).toContainText('Đúng 10/10');
  await page.locator('#lesson-advance').click();
  await expect.poll(()=>page.evaluate(()=>window.lessonState().level)).toBe(2);
  await expect(page.locator('#answer-dialog')).toBeHidden();
  await expect(page.locator('#score-badge')).toHaveText('★ 9 điểm · Bài 2');
  const next=await page.evaluate(()=>window.lessonState());
  expect(next.exercises.every(ex=>!ex.solved&&ex.a+ex.b<=4)).toBe(true);
  expect(next.exercises).toHaveLength(10);
  for(const subject of ['vietnamese','english','nature']){
    await page.locator('#change-subject').click();
    await page.locator(`[data-subject="${subject}"]`).click();
    const ex=await page.evaluate(()=>window.lessonState().exercises[0]);
    const point=await page.evaluate(ex=>window.projectPoint(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59),ex);
    await page.mouse.click(point.x,point.y);
    await expect(page.locator('#exercise-title')).toHaveText(ex.prompt);
    await page.locator('#answer-options button').filter({hasText:ex.answer}).click();
    await expect(page.locator('#teacher-feedback')).toContainText('Cô khen em');
    await page.locator('#close-answer').click();
  }
  await page.locator('#change-subject').click();
  await page.locator('[data-subject="vietnamese"]').click();
  expect((await page.evaluate(()=>window.lessonState())).exercises[0].solved).toBe(true);
  await page.locator('#change-subject').click();
  await page.locator('[data-subject="math"]').click();
  await expect(page.locator('#score-badge')).toHaveText('★ 12 điểm · Bài 2');
  await page.reload();
  await expect(page.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');
  await expect(page.locator('#subject-dialog')).toBeHidden();
  await expect(page.locator('#score-badge')).toHaveText('★ 12 điểm · Bài 2');
  expect((await page.evaluate(()=>window.worldState())).seated).toBe(true);
  await page.locator('#change-subject').click();
  await page.locator('[data-subject="vietnamese"]').click();
  expect((await page.evaluate(()=>window.lessonState())).exercises[0].solved).toBe(true);
  await page.reload();
  await expect(page.locator('#location-text')).toHaveText('Lớp 1A · Chỗ ngồi 40 / 40');
  expect((await page.evaluate(()=>window.lessonState())).subject).toBe('vietnamese');
  await page.locator('#change-subject').click();
  await page.locator('[data-subject="math"]').click();

  await page.locator('#leave-seat').click();
  await expect(page.locator('#leave-seat')).toBeHidden();
  await expect.poll(async () => page.evaluate(() => Math.abs(window.cameraState().position[1]-window.cameraState().classroomTarget[1]))).toBeLessThan(.1);
  expect(await page.evaluate(() => window.cameraState().playerVisible)).toBe(true);
  await page.locator('#back').click();
  await expect(page.locator('#back')).toBeHidden();
  await page.locator('#ranking-button').click();
  await expect(page.locator('.ranking-row.is-me')).toContainText('Bạn thử nghiệm (em)');
  await expect(page.locator('.ranking-row.is-me')).toContainText('12 điểm');
  await expect(page.locator('.ranking-row.is-me')).toContainText('Đang học bài 2');
  await page.reload();
  await page.locator('#ranking-button').click();
  await expect(page.locator('.ranking-row.is-me')).toContainText('12 điểm');
  await page.locator('#close-ranking').click();
  await page.locator('#profile').click();
  await page.locator('#player-name').fill('Bạn mới');
  await page.locator('#login-form .start').click();
  await page.locator('#ranking-button').click();
  await expect(page.locator('.ranking-row')).toHaveCount(2);
  await expect(page.locator('.ranking-row').first()).toContainText('Bạn thử nghiệm');
  await expect(page.locator('.ranking-row.is-me')).toContainText('0 điểm');
  await page.locator('#close-ranking').click();
  const fresh=await page.evaluate(()=>window.worldState());
  expect(fresh.mode).toBe('yard');expect(fresh.seated).toBe(false);
  expect(fresh.position[0]).toBe(0);expect(fresh.position[2]).toBe(11);
  await page.locator('#profile').click();
  await page.locator('#player-name').fill('Bạn thử nghiệm');
  await page.locator('#login-form .start').click();
  const restored=await page.evaluate(()=>window.worldState());
  expect(restored.mode).toBe('yard');expect(restored.position[0]).toBeCloseTo(4.4);
  expect(restored.position[2]).toBeCloseTo(-4);
  expect((await page.evaluate(()=>window.lessonState())).score).toBe(12);


});
