import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {readFile} from 'node:fs/promises';

test.use(process.env.PLAYWRIGHT_EXECUTABLE?{launchOptions:{executablePath:process.env.PLAYWRIGHT_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']}}:{channel:process.env.PLAYWRIGHT_CHANNEL||'chrome'});
const base='http://127.0.0.1:5187';let preview;
test.beforeAll(async()=>{
 preview=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','5187','--strictPort'],{stdio:'ignore'});
 await expect.poll(async()=>{try{return (await fetch(base+'/de-thi/index.html')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>preview?.kill());

test('teacher journey from Class learning index to matrix, 10 questions and four real Word downloads',async({page})=>{
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))external.push(r.url());});
 await page.goto(base+'/hoc-lieu.html');
 await page.getByRole('link',{name:/Dành cho giáo viên/}).click();
 await expect(page).toHaveURL(base+'/de-thi/index.html');
 await page.locator('#auto').click();await expect(page.locator('#matrix-status')).toContainText('10 câu · đúng 10 điểm');
 await page.locator('#confirm-matrix').click();await expect(page.locator('#use-bank')).toContainText('10/10');
 await page.locator('#use-bank').click();await page.locator('#review').click();
 await expect(page.locator('#paper-preview .q')).toHaveCount(10);
 await expect(page.locator('#paper-preview')).toContainText('DỰ THẢO');
 for(const kind of ['exam','key','matrix','spec']){
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('[data-doc="'+kind+'"]').click()]);
  const b=await readFile(await download.path());expect(b.subarray(0,4).toString('hex')).toBe('504b0304');
  if(kind==='exam')expect(b.toString('utf8')).not.toContain('ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM');
 }
 await page.locator('#teacher-review').check();await expect(page.locator('#paper-preview')).not.toContainText('DỰ THẢO');
 expect(errors).toEqual([]);expect(external).toEqual([]);
});
test('matrix errors block creation; THPT import, shortage, and mobile are honest',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'/de-thi/');
 await page.locator('#auto').click();await page.locator('[data-row="0:points"]').fill('3');await page.locator('#confirm-matrix').click();
 await expect(page.locator('#message')).toContainText('10 điểm');await expect(page.locator('#steps [data-step="2"]')).toBeDisabled();
 await page.locator('#steps [data-step="0"]').click();await page.locator('[data-meta="grade"]').selectOption('12');
 await page.locator('[data-meta="subject"]').fill('Vật lí');await page.locator('[data-meta="title"]').focus();
 await page.locator('#existing-matrix').click();await page.locator('#matrix-json').fill('Dao động\tGiải bài toán dao động\tVận dụng\tTrả lời ngắn\t5\t10');
 await page.locator('#matrix-import').click();await page.locator('#confirm-matrix').click();
 await expect(page.locator('#use-bank')).toContainText('0/5');await page.locator('#use-bank').click();await expect(page.locator('#message')).toContainText('còn 5 ô thiếu');
 await page.locator('#review').click();await expect(page.locator('#message')).toContainText('thiếu đề');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('teacher enters only topics and edits subject then generates on first click',async({page})=>{
 await page.goto(base+'/de-thi/');
 await page.locator('[data-meta="grade"]').selectOption('12');
 await page.locator('#topics').fill('Định dạng văn bản\nBảng biểu');
 await page.locator('[data-meta="subject"]').fill('Tin học');
 // Deliberately no blur or focus helper: old code destroyed the button on change.
 await page.locator('#auto').click();
 await expect(page.locator('#page-title')).toHaveText('Xây ma trận đề');
 await expect(page.locator('#matrix-status')).toContainText('10 câu · đúng 10 điểm');
 await expect(page.locator('#message')).toContainText('gợi ý yêu cầu cần đạt');
 const objectives=await page.locator('[data-row$=":objective"]').evaluateAll(nodes=>nodes.map(n=>n.value));
 expect(objectives.every(v=>v.length>10)).toBeTruthy();
});
test('visible setup status, score helper and bank selection on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto(base+'/de-thi/');
 await page.locator('[data-meta="grade"]').selectOption('3');
 await page.locator('[data-meta="subject"]').fill('Tin học');
 await page.locator('#topics').focus();
 await page.locator('#bank-topic').selectOption('Thông tin và thiết bị');
 await expect(page.locator('#topics')).toHaveValue('Thông tin và thiết bị');
 await page.locator('[data-config="mcq:count"]').fill('30');
 await page.locator('[data-config="short:count"]').fill('5');
 await page.locator('[data-config="essay:count"]').fill('5');
 await page.locator('#auto').click();
 await expect(page.locator('#setup-status')).toContainText('Chia tự động 10 điểm');
 expect(await page.locator('#setup-status').evaluate(el=>el.getBoundingClientRect().top>0&&el.getBoundingClientRect().bottom<innerHeight)).toBeTruthy();
 await page.locator('#auto-score').click();
 await expect(page.locator('[data-config="mcq:points"]')).toHaveValue('7.5');
 await expect(page.locator('[data-config="short:points"]')).toHaveValue('1.25');
 await expect(page.locator('#setup-status')).toContainText('40 câu · 10 điểm');
 await page.locator('#auto').click();
 await expect(page.locator('#matrix-status')).toContainText('40 câu · đúng 10 điểm');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
