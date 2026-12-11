import { test, expect } from '@playwright/test';
import { spawn } from 'node:child_process';

test.use({ channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome' });
const servers = [];
const targets = [
  { name: 'development', base: 'http://127.0.0.1:5290', port: '5290', preview: false },
  { name: 'production build', base: 'http://127.0.0.1:5291', port: '5291', preview: true }
];
test.beforeAll(async () => {
  for (const target of targets) {
    const args = ['node_modules/vite/bin/vite.js', ...(target.preview ? ['preview'] : []), '--host', '127.0.0.1', '--port', target.port, '--strictPort'];
    servers.push(spawn(process.execPath, args, { stdio: 'ignore' }));
    await expect.poll(async () => {
      try { return (await fetch(target.base)).status; } catch { return 0; }
    }, { timeout: 20000 }).toBe(200);
  }
});
test.afterAll(() => servers.forEach(server => server.kill()));

for (const target of targets) for (const width of [390, 1280]) {
  test(`${target.name}: missing optional teachers cause no HTTP requests at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const requests = [], failures = [], errors = [];
    page.on('request', request => {
      if (/\/models\/avatars\/teacher_(male|female)\.glb/.test(request.url())) requests.push(request.url());
    });
    page.on('response', response => {
      if (response.url().startsWith(target.base) && response.status() >= 400 && !response.url().includes('/api/auth/me')) failures.push({ url: response.url(), status: response.status() });
    });
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/api/auth/me', route => route.fulfill({ status: 401, contentType: 'application/json', body: '{}' }));
    if (!target.preview) {
      // Observe all four real teacher instances without altering their appearance.
      await page.route('**/src/main.js*', async route => {
        const response = await route.fetch();
        const code = await response.text();
        await route.fulfill({ response, body: code + `
          window.teacherTestState = () => [teacherOutside, secondaryTeacher, classroomTeacher, secondaryClassroomTeacher].map(group => ({
            gender: group.userData.teacherStyle,
            visibleBodyParts: group.children.filter(part => part.visible && part.isMesh).length,
            hiddenPlaceholders: group.children.slice(9, 11).every(part => !part.visible),
            height: new THREE.Box3().setFromObject(group).getSize(new THREE.Vector3()).y
          }));
        ` });
      });
    }
    await page.goto(target.base);
    await expect(page.locator('#account-form')).toBeVisible();
    await expect(page.locator('#world canvas')).toBeVisible();
    if (!target.preview) {
      const teachers = await page.evaluate(() => window.teacherTestState());
      expect(teachers.map(teacher => teacher.gender).sort()).toEqual(['female', 'female', 'male', 'male']);
      for (const teacher of teachers) {
        expect(teacher.visibleBodyParts).toBeGreaterThanOrEqual(9);
        expect(teacher.hiddenPlaceholders).toBe(true);
        expect(teacher.height).toBeGreaterThan(1.4);
        expect(teacher.height).toBeLessThan(2.5);
      }
    }
    expect(requests).toEqual([]);
    expect(failures).toEqual([]);
    expect(errors).toEqual([]);
  });
}
