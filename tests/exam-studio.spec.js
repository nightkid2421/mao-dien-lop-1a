import {test,expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {readFile} from 'node:fs/promises';

test.use(process.env.PLAYWRIGHT_EXECUTABLE?{launchOptions:{executablePath:process.env.PLAYWRIGHT_EXECUTABLE,args:['--no-sandbox','--disable-dev-shm-usage']}}:{channel:process.env.PLAYWRIGHT_CHANNEL||'chrome'});
const live=process.env.EXAM_TEST_ORIGIN;
const base=live||'http://127.0.0.1:5187';let preview;
test.beforeAll(async()=>{
 if(live)return;
 preview=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','5187','--strictPort'],{stdio:'ignore'});
 await expect.poll(async()=>{try{return (await fetch(base+'/de-thi/index.html')).status;}catch{return 0;}},{timeout:20000}).toBe(200);
});
test.afterAll(()=>preview?.kill());

test('teacher journey from Class learning index to matrix, 10 questions and four real Word downloads',async({page})=>{
 const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))external.push(r.url());});
 if(live)await page.route('**/*',r=>r.request().url().startsWith(base)||/^(blob:|data:)/.test(r.request().url())?r.continue():r.abort());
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
 await expect(page.locator('#use-bank')).toContainText('0/5');await expect(page.locator('#use-bank')).toBeDisabled();await expect(page.locator('#question-bank-coverage')).toContainText('Thiếu 5 ô');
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

test('unequal score requires acknowledgement on real teacher flow; exact 30-question points',async({page})=>{
 await page.goto(base+'/de-thi/');
 await page.locator('[data-config="mcq:count"]').fill('30');
 await page.locator('#auto').click();
 await expect(page.locator('#score-review')).toContainText('20 câu × 0,33 đ + 10 câu × 0,34 đ');
 await page.locator('#confirm-matrix').click();
 await expect(page.locator('#message')).toContainText('xác nhận bảng phân bố điểm');
 await expect(page.locator('#steps [data-step="2"]')).toBeDisabled();
 await page.locator('#score-ack').check();await page.locator('#confirm-matrix').click();
 await expect(page.locator('.qcard')).toHaveCount(30);
 const labels=await page.locator('.qcard header .pill').allTextContents();
 expect(labels.filter(x=>x.includes('0,33 đ'))).toHaveLength(20);
 expect(labels.filter(x=>x.includes('0,34 đ'))).toHaveLength(10);
});

test('edited matrix backup retains old questions and can restore previous confirmed matrix',async({page})=>{
 const save=async()=>{const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#save').click()]);return JSON.parse(await readFile(await download.path(),'utf8'));};
 const load=async(v)=>page.locator('#load').setInputFiles({name:'synthetic.json',mimeType:'application/json',buffer:Buffer.from(typeof v==='string'?v:JSON.stringify(v))});
 await page.goto(base+'/de-thi/');await page.locator('#sample-it').click();
 const original=await save();expect(original.questions).toHaveLength(10);
 const normalized=q=>q.map(x=>({...x,rubric:x.rubric||[]}));
 await page.locator('#steps [data-step="1"]').click();await page.locator('[data-row="0:points"]').fill('1');
 await expect(page.locator('#restore-matrix')).toBeVisible();
 const stale=await save();expect(stale.questions).toEqual(original.questions);expect(stale.approved).toBe(original.approved);
 await page.reload();await load(stale);await expect(page.locator('#message')).toContainText('câu hỏi cũ được giữ');
 await expect(page.locator('#restore-matrix')).toBeVisible();
 const reopened=await save();expect(normalized(reopened.questions)).toEqual(normalized(original.questions));expect(reopened.rows).toEqual(stale.rows);
 await page.locator('#restore-matrix').click();await expect(page.locator('#matrix-status')).toContainText('10 câu · đúng 10 điểm');
 await page.locator('#confirm-matrix').click();await page.locator('#review').click();await expect(page.locator('#paper-preview .q')).toHaveCount(10);
 const restored=await save();expect(restored.rows).toEqual(original.rows);expect(normalized(restored.questions)).toEqual(normalized(original.questions));
 // Old version without the saved prior matrix: reject explicitly, never lose content silently.
 await load({...stale,approved:'',scoreAccepted:''});await expect(page.locator('#message')).toContainText('Giữ file này để phục hồi');
 expect(normalized((await save()).questions)).toEqual(normalized(original.questions));
 const corrupt=structuredClone(original);corrupt.questions[0].prompt='x'.repeat(1801);
 await load(corrupt);await expect(page.locator('#message')).toContainText('Chưa nhập đè');
 expect(normalized((await save()).questions)).toEqual(normalized(original.questions));
});

test('old V1.1 approved unequal draft must be acknowledged again without losing authored content',async({page})=>{
 await page.goto(base+'/de-thi/');await page.locator('[data-config="mcq:count"]').fill('30');await page.locator('#auto').click();
 await page.locator('#score-ack').check();await page.locator('#confirm-matrix').click();
 await page.locator('[data-q="0:prompt"]').fill('Nội dung đã nhập từ phiên trước');
 const [dl]=await Promise.all([page.waitForEvent('download'),page.locator('#save').click()]);
 const old=JSON.parse(await readFile(await dl.path(),'utf8'));delete old.scoreAccepted;
 await page.reload();await page.locator('#load').setInputFiles({name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))});
 await expect(page.locator('#score-ack')).toBeVisible();await expect(page.locator('#steps [data-step="2"]')).toBeDisabled();
 await page.locator('#score-ack').check();await page.locator('#confirm-matrix').click();
 await expect(page.locator('[data-q="0:prompt"]')).toHaveValue('Nội dung đã nhập từ phiên trước');
});

test('select grade and subject auto-fills suggested topics/objectives, preserves teacher edits',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/de-thi/');
 await page.locator('[data-meta="grade"]').selectOption('3');await page.locator('[data-meta="subject"]').fill('Tin học');
 await expect(page.locator('#topics')).toHaveValue(/Thông tin và thiết bị \| Nhận biết thông tin/);
 await expect(page.locator('#topics')).toHaveValue(/Chuột, bàn phím và gõ chữ \| Nhận diện thao tác chuột/);
 await expect(page.locator('#topic-suggestion')).toContainText('Đã tự điền 3 chủ đề');
 await page.locator('#catalog-topic').selectOption('Chia việc và mô tả công việc');
 await page.locator('#topic-add').click();await expect(page.locator('#topics')).toHaveValue(/Chia việc và mô tả công việc \|/);
 await page.locator('#topics').fill('Tùy chỉnh của giáo viên | Giữ nguyên nội dung');
 await page.locator('[data-meta="grade"]').selectOption('12');await page.locator('[data-meta="subject"]').fill('Tin học');await page.locator('#topics').focus();
 await expect(page.locator('#topics')).toHaveValue('Tùy chỉnh của giáo viên | Giữ nguyên nội dung');
 await expect(page.locator('#topic-suggestion')).toContainText('giữ nguyên');
 page.once('dialog',d=>d.accept());await page.locator('#topic-autofill').click();
 await expect(page.locator('#topics')).toHaveValue(/Trí tuệ nhân tạo trong đời sống \| Giải thích/);
 await expect(page.locator('#topic-source-link')).toBeVisible();
 await page.locator('[data-meta="subject"]').fill('Môn chưa có danh mục');await page.locator('#topics').focus();
 await expect(page.locator('#topics')).toHaveValue('');await expect(page.locator('#topic-suggestion')).toContainText('Chưa có danh mục đúng lớp/môn');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});


test('automatic grade-specific high school Mathematics topics are different and sourced',async({page})=>{
 await page.goto(base+'/de-thi/');
 await page.locator('[data-meta="grade"]').selectOption('10');await expect(page.locator('#topics')).toHaveValue(/Mệnh đề toán học và tập hợp/);
 await page.locator('[data-meta="grade"]').selectOption('11');await expect(page.locator('#topics')).toHaveValue(/Lượng giác và phương trình/);
 await page.locator('[data-meta="grade"]').selectOption('12');await expect(page.locator('#topics')).toHaveValue(/Khảo sát hàm số bằng đạo hàm/);
 await expect(page.locator('#topics')).toHaveValue(/Nguyên hàm, tích phân và ứng dụng/);
 await expect(page.locator('#topic-source-link')).toBeVisible();
 await page.locator('#auto').click();await expect(page.locator('#matrix-status')).toContainText('10 câu · đúng 10 điểm');
});

test('default suggested topics now yield 10/10 on Tin 3 and all three high-school Tin/Math scopes',async({page})=>{
 for(const [g,s] of [[3,'Tin học'],...[10,11,12].flatMap(g=>['Toán','Tin học'].map(s=>[g,s]))]){
  await page.goto(base+'/de-thi/');await page.locator('[data-meta="grade"]').selectOption(String(g));await page.locator('[data-meta="subject"]').fill(s);
  await expect(page.locator('#setup-bank-coverage')).toContainText('10/10');
  await page.locator('#auto').click();await expect(page.locator('#matrix-bank-coverage')).toContainText('10/10');
  await page.locator('#confirm-matrix').click();await expect(page.locator('#use-bank')).toContainText('10/10');await page.locator('#use-bank').click();
  await expect(page.locator('#question-bank-coverage')).toContainText('Không còn ô trống');await page.locator('#review').click();
  await expect(page.locator('#paper-preview .q')).toHaveCount(10);
 }
});

test('filling remaining bank slots never replaces teacher work or duplicates its prompt',async({page})=>{
 await page.goto(base+'/de-thi/');await page.locator('#auto').click();await page.locator('#confirm-matrix').click();
 await page.locator('[data-q="0:prompt"]').fill('Câu đang biên soạn, cần giữ nguyên');
 await expect(page.locator('#use-bank')).toContainText('9/9');
 await page.locator('#use-bank').click();
 await expect(page.locator('[data-q="0:prompt"]')).toHaveValue('Câu đang biên soạn, cần giữ nguyên');
 await expect(page.locator('#message')).toContainText('giữ 1 ô đã nhập');
 await expect(page.locator('#use-bank')).toBeDisabled();
 await page.locator('#review').click();await expect(page.locator('#message')).toContainText('thiếu đề hoặc hướng dẫn chấm');
});

test('gap-only JSON import preserves edited cells; stale and repeated gap inputs are rejected',async({page})=>{
 await page.goto(base+'/de-thi/');await page.locator('#auto').click();await page.locator('#confirm-matrix').click();
 // Save a clean bank draft to construct a synthetic teacher gap file.
 await page.locator('#use-bank').click();
 const save=async()=>{const [d]=await Promise.all([page.waitForEvent('download'),page.locator('#save').click()]);return JSON.parse(await readFile(await d.path(),'utf8'));};
 const full=await save();await page.reload();
 await page.locator('#auto').click();await page.locator('#confirm-matrix').click();
 await page.locator('[data-q="0:prompt"]').fill('Giữ câu đang sửa');
 await page.locator('#questions-json').fill(JSON.stringify({questions:full.questions.slice(1)}));
 await page.locator('#import-missing-questions').click();
 await expect(page.locator('#message')).toContainText('Đã nhập bổ sung 9 ô');
 await expect(page.locator('[data-q="0:prompt"]')).toHaveValue('Giữ câu đang sửa');
 await expect(page.locator('#import-missing-questions')).toBeDisabled();
 await expect(page.locator('[data-q="1:prompt"]')).toHaveValue(full.questions[1].prompt);
});

test('bank arriving after matrix confirmation updates coverage without erasing draft',async({page})=>{
 if(live)test.skip(true,'Synthetic delayed source is local only.');
 let unblock;const barrier=new Promise(r=>{unblock=r;});
 await page.route('**/learning-bank.json',async route=>{await barrier;await route.continue();});
 await page.goto(base+'/de-thi/',{waitUntil:'domcontentloaded'});
 await page.locator('[data-meta="grade"]').selectOption('1');
 await page.locator('#topics').fill('Cộng trong phạm vi 10 | Thực hiện phép cộng');
 await page.locator('[data-config="mcq:count"]').fill('0');await page.locator('[data-config="mcq:points"]').fill('0');
 await page.locator('[data-config="short:count"]').fill('10');await page.locator('[data-config="short:points"]').fill('10');
 await page.locator('[data-weight="0"]').fill('100');await page.locator('[data-weight="1"]').fill('0');await page.locator('[data-weight="2"]').fill('0');
 await page.locator('#auto').click();await page.locator('#confirm-matrix').click();await expect(page.locator('#question-bank-coverage')).toContainText('Đang tải');
 await page.locator('[data-q="0:prompt"]').fill('Câu nhập trước khi tải xong');
 unblock();
 await expect(page.locator('#use-bank')).toContainText('9/9');
 await expect(page.locator('[data-q="0:prompt"]')).toHaveValue('Câu nhập trước khi tải xong');
});
