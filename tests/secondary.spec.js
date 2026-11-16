import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
let vite;const base='http://127.0.0.1:5199';
test.use({channel:process.env.PLAYWRIGHT_CHANNEL||'chrome',viewport:{width:1376,height:900}});
test.beforeAll(async()=>{
 vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5199','--strictPort'],{stdio:'ignore'});
 await expect.poll(async()=>{try{return(await fetch(base)).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>vite?.kill());
test('secondary entrance opens grades 6-9; subjects, answers, practice, reload and return work',async({page})=>{
 test.setTimeout(120000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(()=>{
  if(localStorage.getItem('mao-dien-profile'))return;
  localStorage.setItem('mao-dien-auth-mode','local');localStorage.setItem('mao-dien-profile',JSON.stringify({name:'Bạn học lớp 6',color:'#688c9b'}));
  localStorage.setItem('mao-dien-players',JSON.stringify([{name:'Bạn học lớp 6',color:'#688c9b',score:0,level:1,grade:4,primaryGrade:4,subject:'math',world:{mode:'yard',school:'secondary',position:[40.4,0,-5]}}]));
 });
 await page.route('**/api/auth/me',r=>r.fulfill({status:401,contentType:'application/json',body:'{}'}));
 await page.route('**/api/presence',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({serverTime:Date.now(),self:{activitySlot:null},others:[],chat:{mode:'yard',messages:[]}})}));
 await page.route('**/src/main.js*',async route=>{
  const response=await route.fetch();let code=(await response.text()).replace('new YardMusic({','new YardMusic({autoPlay:false,').replace('renderer.shadowMap.enabled=true','renderer.shadowMap.enabled=false');
  code+=`
   window.secondaryState=()=>({grade:currentGrade,primaryGrade,subject:currentSubject,school:activeSchool,mode,seated,position:player.position.toArray(),cameraY:camera.position.y,tasks:exercises});
   window.secondaryWalkTo=(x,z)=>walkCampusTo({x,z});
   window.secondaryOpenSubjects=showSubjects;
   window.secondaryLoadLesson=(grade,subject,level)=>{currentGrade=grade;currentSubject=subject;subjectProgress[subject]=createCourseProgress(grade,subject,level);restoreSubject();};
   window.secondarySeat=()=>screenPoint(new THREE.Vector3(6.475,1.025,4.4).project(camera),gameViewport());
   window.secondaryExercise=()=>{const ex=exercises[0];return screenPoint(new THREE.Vector3(((ex.x+ex.w/2)/2400-.5)*8.2,2.55+(.5-(ex.y+ex.h/2)/840)*2.87,-7.59).project(camera),gameViewport());};
  `;await route.fulfill({response,body:code});
 });
 await page.goto(base);await expect(page.locator('#login')).toBeHidden();await expect(page.locator('#interact')).toBeVisible();await expect(page.locator('#interact')).toContainText('Thầy Thái');await expect(page.locator('#location-text')).toContainText('THCS');
 await page.waitForTimeout(2200);await page.screenshot({path:'production/screenshots/secondary-entrance.png'});
 await page.locator('#interact').click();await expect.poll(()=>page.evaluate(()=>window.secondaryState().grade)).toBe(6);await expect.poll(()=>page.evaluate(()=>window.secondaryState().primaryGrade)).toBe(4);await expect(page.locator('#scene-description')).toContainText('Thầy Thái');await expect(page.locator('#toast')).toContainText('Thầy Thái');
 await expect.poll(()=>page.evaluate(()=>window.secondaryState().cameraY)).toBeGreaterThan(10);
 await page.waitForTimeout(1800);const seat=await page.evaluate(()=>window.secondarySeat());await page.mouse.click(seat.x,seat.y);
 await expect(page.locator('#subject-dialog')).toBeVisible({timeout:15000});await expect(page.locator('[data-subject]')).toHaveCount(12);
 await expect(page.locator('[data-subject="vietnamese"] b')).toHaveText('Ngữ văn');await expect(page.locator('[data-subject="ethics"] b')).toHaveText('Giáo dục công dân');
 await expect(page.locator('#subject-intro')).toContainText('thầy');await expect(page.locator('#grade-picker [data-grade]')).toHaveCount(4);await expect(page.locator('#grade-picker [data-grade="6"]')).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('#secondary-scope')).toContainText('Khối 6–9 có bài luyện tự biên soạn');
 for(const grade of [7,8,9]){
  const gradeButton=page.locator(`#grade-picker [data-grade="${grade}"]`);await expect(gradeButton).toBeEnabled();await gradeButton.click();
  await expect(page.locator(`#grade-picker [data-grade="${grade}"]`)).toHaveAttribute('aria-pressed','true');await expect.poll(()=>page.evaluate(()=>window.secondaryState().grade)).toBe(grade);await expect(page.locator('[data-subject]')).toHaveCount(12);
  if(grade===7)await page.screenshot({path:'production/screenshots/grade7-subjects.png'});
  await page.locator('[data-subject="math"]').click();await expect(page.locator('#subject-dialog')).toBeHidden();await expect.poll(()=>page.evaluate(()=>window.secondaryState().subject)).toBe('math');
  await page.waitForTimeout(250);const gradePoint=await page.evaluate(()=>window.secondaryExercise());await page.mouse.click(gradePoint.x,gradePoint.y);await expect(page.locator('#answer-dialog')).toBeVisible();
  const answer=await page.evaluate(()=>window.secondaryState().tasks[0].answer);await page.locator('#exercise-answer').fill(answer);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();await page.locator('#close-answer').click();
  if(grade<9){await page.locator('#change-subject').click();await expect(page.locator(`#grade-picker [data-grade="${grade}"]`)).toHaveAttribute('aria-pressed','true');}
 }
 await page.locator('#change-subject').click();await page.locator('#grade-picker [data-grade="6"]').click();await expect.poll(()=>page.evaluate(()=>window.secondaryState().grade)).toBe(6);await page.locator('[data-subject="math"]').click();await expect(page.locator('#subject-dialog')).toBeHidden();
 await page.locator('#lesson-practice-open').click();await page.locator('#practice-close').click();
 await page.locator('#change-subject').click();await page.locator('#grade-picker [data-grade="6"]').click();await expect.poll(()=>page.evaluate(()=>window.secondaryState().grade)).toBe(6);await expect(page.locator('#grade-picker [data-grade="6"]')).toHaveAttribute('aria-pressed','true');
 await page.screenshot({path:'production/screenshots/grade6-subjects.png'});
 await page.locator('[data-subject="vietnamese"]').click();await expect.poll(()=>page.evaluate(()=>window.secondaryState().cameraY)).toBeLessThan(2.7);
 await page.waitForTimeout(1200);const point=await page.evaluate(()=>window.secondaryExercise());await page.mouse.click(point.x,point.y);
 await expect(page.locator('#answer-dialog')).toBeVisible();await expect(page.locator('#reading-material')).toContainText('Truyện có nhân vật');
 await page.locator('#exercise-answer').fill('Ngôi thứ nhất');await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();
 await page.screenshot({path:'production/screenshots/grade6-reading.png'});await page.locator('#close-answer').click();
 await page.locator('#lesson-practice-open').click();await page.locator('#practice-response').fill('Em nhận xét nhân vật dựa trên hai hành động trong truyện.');await page.locator('#practice-save').click();
 await expect(page.locator('#practice-status')).toContainText('Đã lưu');await page.locator('#practice-close').click();await page.reload();await expect(page.locator('#login')).toBeHidden();
 await expect.poll(()=>page.evaluate(()=>window.secondaryState().grade)).toBe(6);expect((await page.evaluate(()=>window.secondaryState())).tasks[0].solved).toBe(true);
 await page.locator('#lesson-practice-open').click();await expect(page.locator('#practice-response')).toHaveValue('Em nhận xét nhân vật dựa trên hai hành động trong truyện.');await page.locator('#practice-close').click();
 await page.evaluate(()=>window.secondaryLoadLesson(6,'math',46));
 await page.locator('#math-roadmap-open').click();await expect(page.locator('#math-roadmap-progress')).toContainText('46/');await expect(page.locator('#math-roadmap-list')).toContainText('Xác suất thực nghiệm');
 await expect(page.locator('#math-roadmap-list details[open]')).toHaveCount(1);await expect(page.locator('#math-roadmap-list details[open] summary')).toContainText('Chương IX');await expect(page.locator('#math-roadmap-list li[aria-current="step"]')).toHaveAttribute('value','46');
 await page.locator('#math-roadmap-list li[aria-current="step"]').scrollIntoViewIfNeeded();await page.screenshot({path:'production/screenshots/grade6-full-year-roadmap.png'});await page.locator('#math-roadmap-close').click();
 await page.waitForTimeout(300);const annualPoint=await page.evaluate(()=>window.secondaryExercise());await page.mouse.click(annualPoint.x,annualPoint.y);await expect(page.locator('#answer-dialog')).toBeVisible();
 await expect(page.locator('#exercise-title')).toContainText('đồng xu');await page.screenshot({path:'production/screenshots/grade6-final-math-lesson.png'});
 const annualAnswer=await page.evaluate(()=>window.secondaryState().tasks[0].answer);await page.locator('#exercise-answer').fill(annualAnswer);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();await page.locator('#close-answer').click();
 for(const [grade,level,title] of [[7,40,'Hình lăng trụ'],[8,42,'Hình chóp'],[9,35,'Hình cầu']]){
  await page.evaluate(({grade,level})=>window.secondaryLoadLesson(grade,'math',level),{grade,level});
  await page.locator('#math-roadmap-open').click();await expect(page.locator('#math-roadmap-list')).toContainText(title);
  const sourceLinks=page.locator('#math-roadmap-list a');expect(await sourceLinks.count()).toBeGreaterThan(30);await expect(sourceLinks.first()).toHaveAttribute('rel','noopener noreferrer');
  await page.locator('#math-roadmap-close').click();await page.waitForTimeout(250);
  const lastPoint=await page.evaluate(()=>window.secondaryExercise());await page.mouse.click(lastPoint.x,lastPoint.y);await expect(page.locator('#answer-dialog')).toBeVisible();
  const finalAnswer=await page.evaluate(()=>window.secondaryState().tasks[0].answer);await page.locator('#exercise-answer').fill(finalAnswer);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();
  await page.screenshot({path:`production/screenshots/grade${grade}-final-math-lesson.png`});await page.locator('#close-answer').click();
 }
 await page.evaluate(()=>window.secondaryLoadLesson(9,'vietnamese',13));await page.waitForTimeout(250);
 const readingPoint=await page.evaluate(()=>window.secondaryExercise());await page.mouse.click(readingPoint.x,readingPoint.y);await expect(page.locator('#answer-dialog')).toBeVisible();
 await expect(page.locator('#reading-material')).toContainText('cuộc phỏng vấn giả định');await expect(page.locator('#reading-material')).toContainText('Chiếc khăn vẫn vậy');
 await page.setViewportSize({width:390,height:844});await page.waitForTimeout(400);await page.screenshot({path:'production/screenshots/grade9-reading-mobile.png'});
 const readingAnswer=await page.evaluate(()=>window.secondaryState().tasks[0].answer);await page.locator('#exercise-answer').fill(readingAnswer);await page.locator('#submit-answer').click();await expect(page.locator('#submit-answer')).toBeDisabled();await page.locator('#close-answer').click();
 await page.setViewportSize({width:1376,height:900});await page.evaluate(()=>window.secondaryLoadLesson(6,'math',46));
 await page.locator('#back').click();await expect(page.locator('#location-text')).toContainText('THCS');expect((await page.evaluate(()=>window.secondaryState())).position[0]).toBeGreaterThan(36);
 await page.evaluate(()=>window.secondaryWalkTo(22,11.4));await expect.poll(()=>page.evaluate(()=>window.secondaryState().school),{timeout:20000}).toBe('primary');
 await page.evaluate(()=>window.secondaryOpenSubjects());await expect(page.locator('#subject-intro')).toContainText('cô');await expect(page.locator('#grade-picker [data-grade]')).toHaveCount(5);await expect(page.locator('#grade-picker [data-grade="6"]')).toHaveCount(0);await expect(page.locator('#grade-picker [data-grade="4"]')).toHaveAttribute('aria-pressed','true');await expect(page.locator('[data-subject]')).toHaveCount(12);await expect(page.locator('[data-subject="vietnamese"] b')).toHaveText('Tiếng Việt');
 await page.waitForTimeout(500);await page.screenshot({path:'production/screenshots/primary-grade-picker.png'});await page.locator('#close-subject').click();
 await page.locator('#ranking-button').click();await expect(page.locator('#ranking-dialog h2')).toHaveText('Bảng xếp hạng chung');await page.screenshot({path:'production/screenshots/shared-leaderboard.png'});await page.locator('#close-ranking').click();
 expect(errors).toEqual([]);
});
