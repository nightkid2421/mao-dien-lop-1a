import test from 'node:test';
import assert from 'node:assert/strict';
import { classroomRailMode, desktopRailAllowed } from '../src/classroom-desktop-ads.js';

test('live ads require canonical production host, explicit approval and valid slot', () => {
  const live = { hostname: 'www.class.id.vn', approved: true, slot: '1234567890' };
  assert.equal(classroomRailMode(live), 'live');
  assert.equal(classroomRailMode({ ...live, hostname: 'class.id.vn' }), 'live');
  assert.equal(classroomRailMode({ ...live, approved: false }), 'off');
  assert.equal(classroomRailMode({ ...live, slot: undefined }), 'off');
  assert.equal(classroomRailMode({ ...live, slot: '12' }), 'off');
  assert.equal(classroomRailMode({ ...live, hostname: 'example.vercel.app' }), 'off');
  assert.equal(classroomRailMode({ ...live, hostname: '127.0.0.1' }), 'off');
  assert.equal(classroomRailMode({ hostname: 'class.id.vn', demo: true }), 'off');
  assert.equal(classroomRailMode({ hostname: '127.0.0.1', demo: true }), 'demo');
});

test('rail requires wide desktop study in a visible and unobstructed non-fullscreen document', () => {
  const yes = { desktop: true, mobile: false, fullscreen: false, visible: true, studying: true, blocked: false };
  assert.equal(desktopRailAllowed(yes), true);
  for (const key of Object.keys(yes)) assert.equal(desktopRailAllowed({ ...yes, [key]: !yes[key] }), false, key);
});
