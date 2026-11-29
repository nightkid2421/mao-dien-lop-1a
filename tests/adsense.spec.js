import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';
import { buildCourseLesson } from '../src/curriculum/index.js';
test.use({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });

let vite;
const base = 'http://127.0.0.1:5183';
test.beforeAll(async () => {
  vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5183', '--strictPort'], { stdio: 'ignore' });
  await expect.poll(async () => { try { return (await fetch(base)).status; } catch { return 0; } }, { timeout: 20000 }).toBe(200);
});
test.afterAll(() => vite?.kill());

async function prepare(page, { local = false, studying = false, url = base } = {}) {
  const errors = [], adRequests = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(/https:\/\/(pagead2\.googlesyndication\.com|googleads\.g\.doubleclick\.net)\//, route => {
    adRequests.push(route.request().url());
    return route.abort();
  });
  await page.route('**/api/auth/me', r => r.fulfill({ status: 401, contentType: 'application/json', body: '{}' }));
  await page.route('**/api/presence', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ serverTime: Date.now(), self: { activitySlot: null }, others: [], chat: { mode: 'yard', messages: [] } }) }));
  await page.route('**/api/presence/leave', r => r.fulfill({ contentType: 'application/json', body: '{"ok":true}' }));
  if (local) {
    await page.addInitScript(({ studying }) => {
      localStorage.setItem('mao-dien-auth-mode', 'local');
      localStorage.setItem('mao-dien-profile', JSON.stringify({ name: 'Bạn thử', color: '#ed9b57' }));
      if (studying) {
        localStorage.setItem('mao-dien-players', JSON.stringify([{ name: 'Bạn thử', color: '#ed9b57', score: 0, level: 1, subject: 'math', world: { mode: 'class', seated: true, seatNumber: 40, chooseSubject: false } }]));
      }
    }, { studying });
  }
  await page.route('**/src/main.js*', async route => {
    const response = await route.fetch();
    const code = (await response.text())
      .replace('new YardMusic({', 'new YardMusic({autoPlay:false,')
      .replace('renderer.shadowMap.enabled=true', 'renderer.shadowMap.enabled=false')
      .replace('renderer.render(scene,camera);', 'scene.updateMatrixWorld(true);if(window.drawTestFrame){renderer.render(scene,camera);window.drawTestFrame=false;}');
    await route.fulfill({ response, body: code });
  });
  await page.goto(url);
  return { errors, adRequests };
}

test('tall desktop study ad reserves top 728x90 space with >=150px separation and leaves with lesson', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.route('**/src/study-ads.js*', async route => {
    const response = await route.fetch();
    const source = (await response.text()).replace(/^const production = .*;$/m, 'const production = true;');
    await route.fulfill({ response, body: source });
  });
  const state = await prepare(page, { local: true, studying: true, url: process.env.STUDY_AD_VERIFY_URL || base });
  const ad = page.locator('#study-ad ins');
  await expect(ad).toBeVisible();
  const bounds = await ad.boundingBox();
  expect([bounds.width, bounds.height]).toEqual([728, 90]);
  for (const selector of ['#world', '#profile', '#back', '#lesson-navigation']) {
    const box = await page.locator(selector).boundingBox();
    expect(box.y - bounds.y - bounds.height).toBeGreaterThanOrEqual(150);
  }
  await page.locator('#change-subject').click();
  const dialog = await page.locator('#subject-dialog').boundingBox();
  expect(dialog.y - bounds.y - bounds.height).toBeGreaterThanOrEqual(150);
  await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();
  await expect(ad).toHaveCount(0);
  expect(state.adRequests).toHaveLength(1);
  expect(state.errors).toEqual([]);
});

test('standard laptop desktop (1366x768) uses separated right-rail 300x250 study ad without overlapping board or controls', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.route('**/src/study-ads.js*', async route => {
    const response = await route.fetch();
    const source = (await response.text()).replace(/^const production = .*;$/m, 'const production = true;');
    await route.fulfill({ response, body: source });
  });
  const state = await prepare(page, { local: true, studying: true });
  const panel = page.locator('#study-ad');
  const ad = page.locator('#study-ad ins');
  await expect(ad).toBeVisible();
  await expect(panel).toHaveAttribute('data-layout', 'rail');
  const adBox = await ad.boundingBox();
  const panelBox = await panel.boundingBox();
  expect([adBox.width, adBox.height]).toEqual([300, 250]);
  for (const selector of ['#world', '#profile', '#lesson-navigation']) {
    const box = await page.locator(selector).boundingBox();
    expect(box.x + box.width).toBeLessThanOrEqual(panelBox.x + 1);
  }
  await page.locator('#change-subject').click();
  const dialog = await page.locator('#subject-dialog').boundingBox();
  expect(dialog.x + dialog.width).toBeLessThanOrEqual(panelBox.x);
  await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();
  await expect(ad).toHaveCount(0);
  expect(state.adRequests).toHaveLength(1);
  expect(state.errors).toEqual([]);
});

for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  test(`sign-in and game yard send no AdSense requests at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const state = await prepare(page);
    await expect(page.locator('#account-form')).toBeVisible();
    await expect(page.locator('.public-nav a[href="/hoc-lieu.html"]')).toBeVisible();
    await expect(page.locator('#account-form a[href="/hoc-lieu.html"]')).toBeVisible();
    await expect(page.locator('#school-ad,#school-ad-bottom,ins.adsbygoogle,script[src*="adsbygoogle"]')).toHaveCount(0);
    await page.locator('.public-nav a[href="/hoc-lieu.html"]').click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Học một điều nhỏ mỗi ngày.');
    await page.goto(base);
    await page.locator('#play-local').click();
    await page.locator('#player-name').fill('Bạn thử');
    await page.locator('#login-form .start').click();
    await expect(page.locator('#login')).toBeHidden();
    await expect(page.locator('#location-text')).toContainText(/Cổng trường|Sân trường/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.locator('body')).not.toHaveClass(/study-ad-layout/);
    expect(state.adRequests).toEqual([]);
    expect(state.errors).toEqual([]);
  });
}

test('mobile learning has no ads and public navigation does not cover lesson controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const state = await prepare(page, { local: true, studying: true });
  await expect(page.locator('body')).toHaveClass(/studying/);
  await expect(page.locator('.public-nav')).toBeHidden();
  await expect(page.locator('#lesson-navigation')).toBeVisible();
  await expect(page.locator('#change-subject')).toBeVisible();
  await page.locator('#change-subject').click();
  await expect(page.locator('#subject-dialog')).toBeVisible();
  await page.locator('#close-subject').click();
  await page.locator('#leave-seat').click();
  await expect(page.locator('.public-nav')).toBeVisible();
  expect(state.adRequests).toEqual([]);
  expect(state.errors).toEqual([]);
});

const lessonPaths = [
  'toan-1-cong-trong-pham-vi-10',
  'tieng-viet-2-vuon-truong',
  'tieng-anh-3-chao-hoi',
  'khoa-hoc-4-nuoc-va-khong-khi',
  'toan-5-on-phan-so',
  'toan-6-so-nguyen',
  'khoa-hoc-tu-nhien-7-nguyen-tu',
  'lich-su-dia-li-8-cach-mang-tu-san',
  'cong-nghe-9-dien-dan-dung'
].map(slug => `/hoc-lieu/${slug}.html`);

async function fakeSdk(page, { fail = false } = {}) {
  const scripts = [], errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('https://pagead2.googlesyndication.com/**', route => {
    scripts.push(route.request().url());
    return fail
      ? route.abort('blockedbyclient')
      : route.fulfill({ contentType: 'application/javascript', body: 'window.testAdRequests=[];window.adsbygoogle={push:function(){window.testAdRequests.push({});}};' });
  });
  await page.route('https://googleads.g.doubleclick.net/**', route => route.abort());
  return { scripts, errors };
}
async function requestTestAd(page) {
  await page.evaluate(async () => {
    const module = await import('/lesson-ads.js');
    module.initLessonAds({ serveAds: true });
  });
}

test('public library contains 36 K-9 lessons with answers, JSON-LD and valid internal links', async ({ page }) => {
  await page.goto(base + '/hoc-lieu.html');
  expect(await page.locator('.cards h2 a').count()).toBe(36);
  const samples = [
    ['toan-1-cong-trong-pham-vi-10', 1, 'math', 10],
    ['tieng-viet-2-vuon-truong', 2, 'vietnamese', 13],
    ['toan-6-so-nguyen', 6, 'math', 2],
    ['cong-nghe-9-dien-dan-dung', 9, 'technology', 1]
  ];
  for (const [slug, grade, subject, level] of samples) {
    await page.goto(base + `/hoc-lieu/${slug}.html`);
    await expect(page.locator('.exercises>li')).toHaveCount(10);
    await expect(page.locator('.question').first()).toHaveText(buildCourseLesson(grade, subject, level)[0].prompt);
    await page.locator('summary').first().click();
    await expect(page.locator('details').first()).toContainText(buildCourseLesson(grade, subject, level)[0].answer);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('script[src="/lesson-ads.js"]')).toHaveCount(1);
    await expect(page.locator('iframe,ins.adsbygoogle,#login,script[src*="googlesyndication"]')).toHaveCount(0);
    const internal = await page.locator('a[href^="/"]').evaluateAll(nodes => [...new Set(nodes.map(a => a.getAttribute('href')))]);
    for (const path of internal) expect((await fetch(base + path)).status).toBe(200);
  }
  expect((await (await fetch(base + '/ads.txt')).text()).trim()).toBe('google.com, pub-3118526872076971, DIRECT, f08c47fec0942fa0');
});

test('approved lesson & editorial URLs load child-treated ads; privacy/about/unapproved stay blocked', async ({ page }) => {
  const state = await fakeSdk(page);
  for (const path of ['/gioi-thieu.html', '/privacy.html']) {
    await page.goto(base + path);
    await expect(page.locator('[data-lesson-ad]')).toHaveCount(0);
    await expect(page.locator('script[src="/lesson-ads.js"]')).toHaveCount(0);
    await requestTestAd(page);
    await expect(page.locator('ins.adsbygoogle,#lesson-adsense-sdk')).toHaveCount(0);
  }
  for (const path of ['/hoc-lieu.html', '/huong-dan.html']) {
    await page.goto(base + path);
    await expect(page.locator('[data-lesson-ad]')).toHaveCount(1);
    await requestTestAd(page);
    await expect(page.locator('ins.adsbygoogle')).toHaveCount(1);
    await expect(page.locator('ins.adsbygoogle').first()).toHaveAttribute('data-tag-for-age-treatment', '1');
  }
  // Unapproved path stays blocked even with copied lesson DOM
  await page.route('**/hoc-lieu/not-approved.html', async route => {
    const source = await fetch(base + lessonPaths[0]);
    await route.fulfill({ contentType: 'text/html', body: await source.text() });
  });
  await page.goto(base + '/hoc-lieu/not-approved.html');
  await requestTestAd(page);
  await expect(page.locator('ins.adsbygoogle,#lesson-adsense-sdk')).toHaveCount(0);
  expect(state.errors).toEqual([]);
});

test('each full lesson loads SDK once and requests two child-treated in-flow ads', async ({ page }) => {
  const state = await fakeSdk(page);
  for (const path of lessonPaths.slice(0, 5)) {
    await page.goto(base + path);
    await requestTestAd(page);
    const units = page.locator('ins.adsbygoogle');
    await expect(units).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      await expect(units.nth(i)).toHaveAttribute('data-ad-client', 'ca-pub-3118526872076971');
      await expect(units.nth(i)).toHaveAttribute('data-ad-slot', '9245322165');
      await expect(units.nth(i)).toHaveAttribute('data-tag-for-age-treatment', '1');
    }
    await expect.poll(() => page.evaluate(() => window.testAdRequests?.length)).toBe(2);
    await requestTestAd(page);
    await expect.poll(() => page.evaluate(() => window.testAdRequests.length)).toBe(2);
  }
  expect(state.scripts).toHaveLength(5);
  expect(state.errors).toEqual([]);
});

for (const width of [320, 390, 768, 1280]) {
  test(`both article ads stay in flow, away from answer controls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const state = await fakeSdk(page);
    await page.goto(base + lessonPaths[1]);
    await requestTestAd(page);
    await expect.poll(() => page.evaluate(() => window.testAdRequests?.length)).toBe(2);

    const midAd = page.locator('[data-lesson-ad="mid"]');
    const endAd = page.locator('[data-lesson-ad="end"]');
    const fifthAnswer = await page.locator('summary').nth(4).boundingBox();
    const sixthQuestion = await page.locator('.question').nth(5).boundingBox();
    const lastAnswer = await page.locator('summary').last().boundingBox();
    const practice = await page.getByRole('heading', { name: 'Thực hành sau bài học', exact: true }).boundingBox();

    const midBox = await midAd.boundingBox();
    const endBox = await endAd.boundingBox();
    expect(midBox.y - fifthAnswer.y - fifthAnswer.height).toBeGreaterThanOrEqual(64);
    expect(sixthQuestion.y - midBox.y - midBox.height).toBeGreaterThanOrEqual(64);
    expect(endBox.y - lastAnswer.y - lastAnswer.height).toBeGreaterThanOrEqual(64);
    expect(practice.y - endBox.y - endBox.height).toBeGreaterThanOrEqual(64);

    for (const ad of [midAd, endAd]) {
      await expect(ad).toHaveCSS('position', 'static');
      await expect(ad.locator('.ad-label')).toHaveText('Quảng cáo');
      const dims = await ad.locator('ins.adsbygoogle').boundingBox();
      expect(dims.width).toBe(width >= 1000 ? 728 : width >= 600 ? 468 : 250);
      expect(dims.height).toBe(width >= 1000 ? 90 : width >= 600 ? 60 : 250);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(state.scripts).toHaveLength(1);
    expect(state.errors).toEqual([]);
  });
}

test('a blocked SDK leaves the article and answer controls usable without retrying', async ({ page }) => {
  const state = await fakeSdk(page, { fail: true });
  await page.goto(base + lessonPaths[0]);
  const panels = page.locator('[data-lesson-ad]');
  await expect(panels).toHaveCount(2);
  for (const panel of await panels.all()) await expect(panel).toBeHidden();
  await requestTestAd(page);
  for (const panel of await panels.all()) {
    await expect(panel).toHaveAttribute('data-ad-state', 'unavailable');
    await expect(panel).toBeHidden();
  }
  await page.locator('summary').first().click();
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
  await requestTestAd(page);
  expect(state.scripts).toHaveLength(1);
  expect(state.errors).toEqual([]);
});

test('an unfilled ad collapses while the other ad stays visible', async ({ page }) => {
  await fakeSdk(page);
  await page.goto(base + lessonPaths[0]);
  await requestTestAd(page);
  const mid = page.locator('[data-lesson-ad="mid"]');
  const end = page.locator('[data-lesson-ad="end"]');
  await expect(mid).toHaveAttribute('data-ad-state', 'requested');
  await expect(mid).toBeVisible();
  await mid.locator('ins.adsbygoogle').evaluate(unit => unit.dataset.adStatus = 'unfilled');
  await expect(mid).toBeHidden();
  await expect(end).toBeVisible();
});
