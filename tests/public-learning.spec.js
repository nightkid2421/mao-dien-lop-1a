import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
import { lessonNotes } from '../scripts/public-lesson-notes.mjs';

test.use({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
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
  for (const [slug, notes] of Object.entries(lessonNotes)) {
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
  await page.locator('#login-form a[href="/hoc-lieu.html"]').click();
  await expect(page.locator('.cards h4 a')).toHaveCount(36);
  await page.getByRole('contentinfo').getByRole('link', { name: 'Biên soạn học liệu', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Cách biên soạn và sử dụng học liệu');
  await expect(page.locator('script[src="/lesson-ads.js"],ins.adsbygoogle')).toHaveCount(0);
  await context.close();
});
