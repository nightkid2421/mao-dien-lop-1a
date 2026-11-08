import {test,expect} from '@playwright/test';
import {createStore} from '../server/store.js';
import {createApp} from '../server/app.js';
import {createMathProgress,mathLessons} from '../src/math-curriculum.js';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
let store,api,vite;const base='http://127.0.0.1:5189';
test.beforeAll(async()=>{
 store=await createStore({url:'',localPath:':memory:'});api=createApp(store).listen(3012,'127.0.0.1');await once(api,'listening');
 vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5189','--strictPort'],{env:{...process.env,API_TARGET:'http://127.0.0.1:3012'},stdio:'ignore'});
 await expect.poll(async()=>{try{return(await fetch(base+'/api/health')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(async()=>{vite?.kill();await new Promise(resolve=>api.close(resolve));await store.close();});
async function prepare(page){
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.route('**/src/main.js*',async route=>{
  const response=await route.fetch();const code=(await response.text()).replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false').replace('renderer.setPixelRatio(Math.min(devicePixelRatio,2))','renderer.setPixelRatio(.8)').replace('renderer.render(scene,camera);','scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}').replace('new YardMusic({','new YardMusic({autoPlay:false,')+`
   window.mathView=()=>({level:lessonLevel,score,page:exercisePage,tasks:exercises});
   window.mathPoint=index=>{const ex=exercises[index];return screenPoint(new THREE.Vector3(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59).project(camera),gameViewport());};
   window.mathCamera=()=>camera.position.y;
  `;await route.fulfill({response,body:code});
 });return errors;
}
async function settled(page){await expect.poll(()=>page.evaluate(()=>window.mathCamera())).toBeLessThan(2.7);}
async function open(page,index){const point=await page.evaluate(i=>window.mathPoint(i),index);await page.mouse.click(point.x,point.y);await expect(page.locator('#answer-dialog')).toBeVisible();}
async function answer(page,index){const expected=await page.evaluate(i=>window.mathView().tasks[i].answer,index);await page.locator('#exercise-answer').fill(expected);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();await page.locator('#close-answer').click();}
async function screenshot(page,path){await page.bringToFront();await page.evaluate(()=>window.drawTestFrame=true);await expect.poll(()=>page.evaluate(()=>window.drawTestFrame),{timeout:30000}).toBe(false);await page.screenshot({path});}

test('an existing completed lesson 40 continues locally without resetting points or old work',async({page})=>{
 const errors=await prepare(page),progress=createMathProgress(40);progress.tasks.forEach(t=>t.solved=true);
 await page.addInitScript(progress=>{
  if(localStorage.getItem('mao-dien-profile'))return;
  localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn học tiếp',color:'#ed9b57'}));
  localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Bạn học tiếp',color:'#ed9b57',score:37,level:40,subject:'math',subjects:{math:progress},world:{mode:'class',seated:true,seatNumber:40,chooseSubject:false}}]));
 },progress);
 await page.goto(base);await expect(page.locator('#score-badge')).toHaveText('★ 37 điểm · Bài 40');await expect(page.locator('#lesson-advance')).toBeEnabled();
 await page.locator('#lesson-advance').click();await expect(page.locator('#score-badge')).toHaveText('★ 37 điểm · Bài 41');await settled(page);
 await open(page,0);await answer(page,0);await expect(page.locator('#score-badge')).toHaveText('★ 38 điểm · Bài 41');
 await page.reload();await expect(page.locator('#score-badge')).toHaveText('★ 38 điểm · Bài 41');await expect(page.locator('#lesson-page')).toContainText('Đúng 1/10');
 await page.locator('#math-roadmap-open').click();await expect(page.locator('#math-roadmap-progress')).toContainText('41/180 · 1800');await expect(page.locator('#math-roadmap li')).toHaveCount(180);await expect(page.locator('#math-roadmap [aria-current="step"]')).toHaveCount(1);await page.locator('#math-roadmap-close').click();expect(errors).toEqual([]);
});

test('visual lessons, word answers and final-year completion synchronize to another device',async({browser})=>{
 test.setTimeout(180000);
 const context=await browser.newContext({viewport:{width:1280,height:900}}),page=await context.newPage(),errors=await prepare(page);
 await page.goto(base);await expect(page.locator('#account-submit')).toBeEnabled();await page.locator('[data-auth="register"]').click();await page.locator('#account-username').fill('whole_year_math');await page.locator('#account-password').fill('test-password-123');await page.locator('#account-name').fill('Bạn học cả năm');await page.locator('#account-submit').click();await expect(page.locator('#login')).toBeHidden();
 const identity=(await (await page.request.get(base+'/api/auth/me')).json()).player.id;
 async function seed(level){
  const row=(await store.query('SELECT * FROM players WHERE id=$1',[identity])).rows[0];row.state.subject='math';row.state.subjects.math=createMathProgress(level);row.state.score=37;row.state.world={mode:'class',seated:true,seatNumber:40,chooseSubject:false};
  await store.query('UPDATE players SET state=$1,revision=revision+1 WHERE id=$2',[JSON.stringify(row.state),identity]);
  await page.reload();await expect(page.locator('#score-badge')).toHaveText(`★ 37 điểm · Bài ${level}`);await settled(page);
 }
 const cases=[['compare-groups','groups'],['left-right','position'],['shape','shape'],['shape-count','shapes'],['solid','solid'],['compose','house'],['place','base-ten'],['units','units'],['ruler','ruler'],['add-two','place-equation'],['clock','clock'],['calendar','calendar']];
 for(const [mode,visual] of cases){
  const lesson=mathLessons.find(l=>l.mode===mode);await seed(lesson.level);await open(page,0);await expect(page.locator('#math-counters')).toHaveAttribute('data-visual',visual);
  if(mode==='place')await expect(page.locator('.ten-rod')).not.toHaveCount(0);
  if(mode==='ruler')await screenshot(page,'test-results/math-ruler.png');
  if(mode==='clock')await screenshot(page,'test-results/math-clock.png');
  if(mode==='shape')await screenshot(page,'test-results/math-shape.png');
  await answer(page,0);await expect(page.locator('#score-badge')).toHaveText(`★ 38 điểm · Bài ${lesson.level}`);
 }
 const table=mathLessons.find(l=>l.mode==='table'&&l.cap===100);await seed(table.level);await open(page,0);await expect(page.locator('#math-counters svg rect')).toHaveCount(100);await answer(page,0);
 const ordering=mathLessons.find(l=>l.mode==='order');await seed(ordering.level);await open(page,0);const ordered=await page.evaluate(()=>window.mathView().tasks[0].answer.replaceAll(', ',','));await page.locator('#exercise-answer').fill(ordered);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();await page.locator('#close-answer').click();
 await seed(180);for(let i=0;i<10;i++){if(i>0&&i%3===0)await page.locator('#lesson-next').click();await open(page,i);await answer(page,i);}
 await expect(page.locator('#lesson-advance')).toHaveText('Đã hoàn thành 180 bài');await expect(page.locator('#lesson-advance')).toBeDisabled();await expect(page.locator('#score-badge')).toHaveText('★ 47 điểm · Bài 180');
 await page.reload();await expect(page.locator('#lesson-advance')).toHaveText('Đã hoàn thành 180 bài');await settled(page);
 await page.setViewportSize({width:768,height:1024});await settled(page);await screenshot(page,'test-results/math-year-tablet.png');
 await page.setViewportSize({width:390,height:844});await expect(page.locator('#lesson-navigation')).toBeInViewport();await page.locator('#math-roadmap-open').click();await expect(page.locator('#math-roadmap')).toBeInViewport();await page.locator('#math-roadmap-close').click();
 const second=await browser.newContext(),remote=await second.newPage(),remoteErrors=await prepare(remote);await remote.goto(base);await expect(remote.locator('#account-submit')).toBeEnabled();await remote.locator('#account-username').fill('whole_year_math');await remote.locator('#account-password').fill('test-password-123');await remote.locator('#account-submit').click();await expect(remote.locator('#score-badge')).toHaveText('★ 47 điểm · Bài 180');await expect(remote.locator('#lesson-advance')).toBeDisabled();
 expect(errors).toEqual([]);expect(remoteErrors).toEqual([]);await context.close();await second.close();
});
