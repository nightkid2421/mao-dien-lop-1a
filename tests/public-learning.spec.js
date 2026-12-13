import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
import { lessonNotes } from '../scripts/public-lesson-notes.mjs';
import { publicV2Notes } from '../scripts/public-lesson-v2.mjs';

test.use(process.env.PLAYWRIGHT_EXECUTABLE
  ? { launchOptions: { executablePath: process.env.PLAYWRIGHT_EXECUTABLE, args: ['--enable-unsafe-swiftshader'] } }
  : { channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
const base = 'http://127.0.0.1:5185';
let preview;
test.beforeAll(async () => {
  preview = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '5185', '--strictPort'], { stdio: 'ignore' });
  await expect.poll(async () => {
    try { return (await fetch(base)).status; } catch { return 0; }
  }, { timeout: 20000 }).toBe(200);
});
test.afterAll(() => preview?.kill());

test('all 36 built lessons work without JavaScript and have complete, distinct exercises and working links', async ({ browser, request }) => {
  test.setTimeout(90000);
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const internal = new Set();
  for (const [slug, original] of Object.entries(lessonNotes)) {
    const notes = { ...original, ...publicV2Notes[slug] };
    const path = `/hoc-lieu/${slug}.html`;
    await page.goto(base + path);
    await expect(page.locator('.lead')).toHaveText(notes.focus);
    await expect(page.locator('#bai-giang')).toContainText(notes.example);
    await expect(page.locator('#bai-giang')).toContainText(notes.misconception);
    await expect(page.locator('#thuc-hanh')).toContainText(notes.practice);
    await expect(page.locator('#thuc-hanh')).toContainText(notes.check);
    await expect(page.locator('.exercises>li')).toHaveCount(10);
    const questions = await page.locator('.exercises>li').evaluateAll(items => items.map(item => [item.querySelector('.question').textContent, item.querySelector('.options')?.textContent || ''].join('|')));
    expect(new Set(questions).size, slug).toBe(10);
    await page.locator('summary').first().click();
    await expect(page.locator('details').first()).toHaveAttribute('open', '');
    await expect(page.locator('details').first()).toContainText('Đáp án:');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.class.id.vn' + path);
    const schema = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(schema.teaches).toBe(notes.focus);
    expect(schema.url).toBe('https://www.class.id.vn' + path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll(items => items.map(item => item.getAttribute('href')))) internal.add(href);
    await expect(page.locator('ins.adsbygoogle,iframe')).toHaveCount(0);
  }
  expect(Object.keys(lessonNotes)).toHaveLength(36);
  for (const path of internal) expect((await request.get(base + path)).status(), path).toBe(200);
  const sitemap = await (await request.get(base + '/sitemap.xml')).text();
  expect(sitemap).toContain('https://www.class.id.vn/bien-soan.html');
  for (const slug of Object.keys(lessonNotes)) expect(sitemap).toContain(`/hoc-lieu/${slug}.html`);
  await context.close();
});

test('printing hides answers even when expanded, removes ads and leaves working space', async ({ page }) => {
  await page.goto(base + '/hoc-lieu/toan-5-on-phan-so.html');
  await page.evaluate(() => { window.print = () => { window.printWasCalled = true; }; });
  await page.getByRole('button', { name: 'In phiếu tự luyện' }).click();
  expect(await page.evaluate(() => window.printWasCalled)).toBe(true);
  await page.locator('summary').first().click();
  await expect(page.locator('details').first()).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  for (const details of await page.locator('details').all()) await expect(details).toBeHidden();
  await expect(page.locator('.lesson-toc')).toBeHidden();
  await expect(page.locator('#bai-giang')).toBeVisible();
  await expect(page.locator('.exercises>li').first()).toHaveCSS('break-inside', 'avoid');
  expect(parseFloat(await page.locator('.exercises>li').first().evaluate(item => getComputedStyle(item).paddingBottom))).toBeGreaterThanOrEqual(40);
});

for (const width of [320, 390, 768, 1280]) {
  test(`library navigation and worked examples fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route('https://pagead2.googlesyndication.com/**', route => route.abort());
    await page.goto(base + '/hoc-lieu.html');
    await expect(page.locator('.cards h4 a')).toHaveCount(36);
    await page.getByRole('navigation', { name: 'Chọn khối lớp' }).getByRole('link', { name: 'Lớp 9', exact: true }).click();
    await expect(page.locator('#lop-9>h3')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/adsense-library-${width}.png` });
    await page.goto(base + '/hoc-lieu/toan-5-on-phan-so.html');
    await page.getByRole('navigation', { name: 'Mục lục bài học' }).getByRole('link', { name: 'Hiểu bài', exact: true }).click();
    await expect(page.locator('#bai-giang>h2')).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `test-results/adsense-teaching-${width}.png` });
  });
}

test('homepage leads to the library and editorial information without JavaScript or login', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(base);
  await expect(page.locator('#login-form')).toBeHidden();
  await page.locator('#learning-entry a').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.cards h4 a')).toHaveCount(36);
  await page.getByRole('contentinfo').getByRole('link', { name: 'Biên soạn học liệu', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Cách biên soạn và sử dụng học liệu');
  await expect(page.locator('script[src="/lesson-ads.js"],ins.adsbygoogle')).toHaveCount(0);
  await context.close();
});

for (const mode of ['no-webgl2', 'blocked-entry']) {
  test(`startup fallback works on mobile with ${mode}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    let entryBlocked = false;
    if (mode === 'no-webgl2') {
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          if (type === 'webgl2') { window.webgl2RefusedForTest = true; return null; }
          return Reflect.apply(get, this, [type, ...args]);
        };
      });
    } else {
      await page.route(/\/assets\/index-[^/]+\.js$/, route => { entryBlocked = true; return route.abort(); });
    }
    await page.goto(base);
    if (mode === 'no-webgl2') await expect.poll(() => page.evaluate(() => window.webgl2RefusedForTest)).toBe(true);
    else expect(entryBlocked).toBe(true);
    await expect(page.locator('#login-form, #account-form').first()).toBeHidden();
    await page.locator('#learning-entry a').click();
    await expect(page.locator('.cards h4 a')).toHaveCount(36);
    await page.locator('#lop-1 .cards h4 a').first().click();
    await expect(page.locator('.exercises > li')).toHaveCount(10);
  });
}

test('no worksheet prints a copied Q&A bank, and genuine reading stays visible', async ({ page }) => {
  test.setTimeout(90000);
  await page.emulateMedia({ media: 'print' });
  for (const slug of Object.keys(lessonNotes)) {
    await page.goto(base + '/hoc-lieu/' + slug + '.html');
    const copied = await page.evaluate(() => {
      const normal = s => s.normalize('NFC').replace(/\s+/g, ' ').trim().replace(/[.]$/, '');
      const rows = [...document.querySelectorAll('.exercises > li')];
      const passages = [...document.querySelectorAll('.passage')].filter(n => n.getClientRects().length);
      return rows.filter(row => {
        const prompt = row.querySelector('.question').textContent;
        const answer = row.querySelector('details p:last-child').textContent.replace(/^Đáp án:\s*/, '');
        const pair = normal(prompt + ' ' + answer);
        return passages.some(n => n.textContent.split(/\r?\n/).some(line => normal(line) === pair));
      }).length;
    });
    expect(copied, slug).toBe(0);
    await expect(page.locator('.exercises > li')).toHaveCount(10);
    for (const detail of await page.locator('.exercises details').all()) await expect(detail).toBeHidden();
    if (['tieng-viet-2-vuon-truong', 'tieng-viet-4-dong-tu'].includes(slug)) await expect(page.locator('.passage')).toBeVisible();
  }
});
