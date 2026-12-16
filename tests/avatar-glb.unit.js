import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Replace only the network GLB loader; keep real Three.js transforms, bones and mixer.
const fixtureLoader = `export class GLTFLoader {
  load(url, onLoad, _onProgress, onError) {
    globalThis.__avatarGLBFixtureLoad(url, onLoad, onError);
  }
}`;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'three/addons/loaders/GLTFLoader.js') {
      return { url: `data:text/javascript,${encodeURIComponent(fixtureLoader)}`, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  }
});

const fixtures = new Map();
const requests = [];
globalThis.__avatarGLBFixtureLoad = (url, onLoad, onError) => {
  requests.push(url);
  queueMicrotask(() => {
    const create = fixtures.get(url);
    if (create) onLoad(create());
    else onError(new Error(`GLB fixture unavailable: ${url}`));
  });
};

// Model the build's discovery of a female asset but no male asset.
globalThis.__TEACHER_MODEL_URLS__ = ['/models/avatars/teacher_female.glb'];
const { loadAvatarModel, syncAvatarGLB, updateAvatarGLBAnimation, loadTeacherModel, syncTeacherGLB } =
  await import('../src/avatar-model-loader.js');
delete globalThis.__TEACHER_MODEL_URLS__;

function staticGLB() {
  const scene = new THREE.Group();
  scene.add(new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), new THREE.MeshBasicMaterial()));
  return { scene, animations: [] };
}

function skeletalGLB() {
  const scene = new THREE.Group();
  const mesh = new THREE.SkinnedMesh(new THREE.BoxGeometry(1, 2, 1), new THREE.MeshBasicMaterial());
  const count = mesh.geometry.attributes.position.count;
  const skinIndex = new Uint16Array(count * 4);
  const skinWeight = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) skinWeight[i * 4] = 1;
  mesh.geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
  mesh.geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
  const hip = new THREE.Bone();
  hip.name = 'Hip';
  mesh.add(hip);
  mesh.bind(new THREE.Skeleton([hip]));
  scene.add(mesh);
  const clip = (name, angle) => new THREE.AnimationClip(name, 1, [
    new THREE.NumberKeyframeTrack('Hip.rotation[z]', [0, 0.5, 1], [0, angle, 0])
  ]);
  return { scene, animations: [clip('Idle_Breath', 0.08), clip('Walk_Cycle', 0.6), clip('Wave_Greet', 0.3)] };
}

function actor(result) {
  const group = new THREE.Group();
  group.userData.blinkPhase = 0.25;
  group.add(result.wrapper);
  group.userData.glbAnim = result.animCtrl;
  group.userData.glbMixer = result.mixer;
  return group;
}

test('static GLB breathes at rest, hops while walking and resets when motion is reduced', async () => {
  fixtures.set('/models/avatars/boy_grade1.glb', staticGLB);
  const loaded = await loadAvatarModel('boy', 1);
  assert.ok(loaded);
  assert.equal(loaded.animCtrl, null);
  assert.equal(loaded.wrapper.userData.grade, 1);
  assert.ok(Math.abs(new THREE.Box3().setFromObject(loaded.wrapper).getSize(new THREE.Vector3()).y - 1.44) < 1e-6);
  const group = actor(loaded);
  updateAvatarGLBAnimation(group, 'idle', 0.016, 0.5);
  assert.equal(loaded.wrapper.position.y, 0);
  assert.notEqual(loaded.wrapper.rotation.z, 0);
  assert.notEqual(loaded.wrapper.scale.y, 1);
  updateAvatarGLBAnimation(group, 'walk', 0.016, 0.2);
  assert.ok(loaded.wrapper.position.y > 0);
  assert.notEqual(loaded.wrapper.rotation.z, 0);
  const walkVolume = loaded.wrapper.scale.x * loaded.wrapper.scale.y * loaded.wrapper.scale.z;
  assert.ok(Math.abs(walkVolume - 1) < 1e-6);

  updateAvatarGLBAnimation(group, 'walk', 0.016, 0.2, true);
  assert.equal(loaded.wrapper.position.y, 0);
  assert.deepEqual(loaded.wrapper.scale.toArray(), [1, 1, 1]);
  assert.equal(loaded.wrapper.rotation.z, 0);
  updateAvatarGLBAnimation(group, 'idle', 0.016, 0.5, false);
  assert.notEqual(loaded.wrapper.scale.y, 1, 'turning reduced motion off resumes breathing');
});

test('skeletal GLB crossfades between clips and pauses mixer while motion is reduced', async () => {
  fixtures.set('/models/avatars/girl_grade2.glb', skeletalGLB);
  const loaded = await loadAvatarModel('girl', 2);
  assert.ok(loaded?.animCtrl);
  const group = actor(loaded);
  const anim = loaded.animCtrl;
  assert.equal(anim.currentState, 'idle');
  assert.equal(anim.actions.idle.isRunning(), true);
  const hip = loaded.model.getObjectByName('Hip');
  assert.ok(hip?.isBone);
  updateAvatarGLBAnimation(group, 'idle', 0.5);
  assert.equal(anim.mixer.time, 0.1, 'large frame intervals are capped');
  assert.notEqual(hip.rotation.z, 0, 'the mixer animates a cloned bone');

  const fades = [];
  const fade = anim.actions.idle.crossFadeTo;
  anim.actions.idle.crossFadeTo = function (...args) {
    fades.push(args);
    return fade.apply(this, args);
  };
  updateAvatarGLBAnimation(group, 'walk', 0.05);
  assert.equal(anim.currentState, 'walk');
  assert.equal(anim.currentAction, anim.actions.walk);
  assert.equal(anim.actions.walk.isRunning(), true);
  assert.deepEqual(fades[0], [anim.actions.walk, 0.22, false]);
  const frozenTime = anim.mixer.time;
  const frozenAngle = hip.rotation.z;
  updateAvatarGLBAnimation(group, 'wave', 0.05, 0, true);
  assert.equal(anim.currentState, 'wave');
  assert.equal(anim.mixer.time, frozenTime);
  assert.equal(hip.rotation.z, frozenAngle);
  updateAvatarGLBAnimation(group, 'wave', 0.05, 0, false);
  assert.ok(anim.mixer.time > frozenTime);
  updateAvatarGLBAnimation(group, 'unavailable', 0.016);
  assert.equal(anim.currentState, 'idle', 'unknown states fall back to idle');
});

test('missing exact GLB tries the tier model before using procedural fallback', async () => {
  fixtures.set('/models/avatars/boy_secondary.glb', staticGLB);
  const loaded = await loadAvatarModel('boy', 6);
  assert.ok(loaded);
  assert.equal(loaded.wrapper.userData.url, '/models/avatars/boy_secondary.glb');
  assert.deepEqual(requests.slice(-2), [
    '/models/avatars/boy_grade6.glb', '/models/avatars/boy_secondary.glb'
  ]);
});

test('failed GLB replacement restores procedural avatar and clears stale animation', async t => {
  const oldWindow = globalThis.window;
  globalThis.window = {};
  t.after(() => {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  const group = new THREE.Group();
  for (const name of ['body', 'reference-skirt', 'reference-short-hips', 'pro-contact-shadow']) {
    const part = new THREE.Group();
    part.name = name;
    group.add(part);
  }
  assert.equal(await syncAvatarGLB(group, { style: 'boy', grade: 1 }), true);
  assert.equal(group.getObjectByName('body').visible, false);
  const active = group.getObjectByName('avatar-glb-container');
  assert.ok(active);
  group.getObjectByName('body').visible = true;
  assert.equal(await syncAvatarGLB(group, { style: 'boy', grade: 1 }), true);
  assert.equal(group.getObjectByName('avatar-glb-container'), active);
  assert.equal(group.getObjectByName('body').visible, false);

  assert.equal(await syncAvatarGLB(group, { style: 'girl', grade: 9, outfit: 'skirt' }), false);
  assert.deepEqual(requests.slice(-2), [
    '/models/avatars/girl_grade9.glb', '/models/avatars/girl_secondary.glb'
  ]);
  assert.equal(group.getObjectByName('avatar-glb-container'), undefined);
  assert.equal(group.getObjectByName('body').visible, true);
  assert.equal(group.getObjectByName('reference-skirt').visible, true);
  assert.equal(group.getObjectByName('reference-short-hips').visible, false);
  assert.equal(group.getObjectByName('pro-contact-shadow').visible, true);
  assert.equal(group.userData.glbMixer, null);
  assert.equal(group.userData.glbAnim, null);
  assert.doesNotThrow(() => updateAvatarGLBAnimation(group, 'walk', 0.016, 1));
});

test('teacher assets absent from the build cause no network request', async () => {
  const before = requests.length;
  assert.equal(await loadTeacherModel('male'), null);
  assert.equal(await loadTeacherModel('male'), null);
  assert.equal(requests.length, before);
});

test('available teacher GLB loads and missing replacement restores the existing teacher', async t => {
  const oldWindow = globalThis.window;
  globalThis.window = {};
  t.after(() => {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  fixtures.set('/models/avatars/teacher_female.glb', staticGLB);
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'teacher-body';
  group.add(body);
  const placeholder = new THREE.Group();
  placeholder.name = 'legacy-placeholder';
  placeholder.visible = false;
  group.add(placeholder);
  assert.equal(await syncTeacherGLB(group, 'male'), false);
  assert.equal(body.visible, true);
  assert.equal(placeholder.visible, false);
  assert.equal(await syncTeacherGLB(group, 'female'), true);
  assert.equal(body.visible, false);
  const model = group.getObjectByName('avatar-glb-container');
  assert.equal(model.userData.url, '/models/avatars/teacher_female.glb');
  assert.ok(Math.abs(new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).y - 1.68) < 1e-6);

  const before = requests.length;
  assert.equal(await syncTeacherGLB(group, 'male'), false);
  assert.equal(requests.length, before);
  assert.equal(group.getObjectByName('avatar-glb-container'), undefined);
  assert.equal(body.visible, true);
  assert.equal(placeholder.visible, false);
  assert.equal(group.userData.glbMixer, null);
  assert.equal(group.userData.glbAnim, null);
});


test('published Grade 1–5 assets are self-contained skinned GLBs with core motions', () => {
  for (const style of ['boy', 'girl']) {
    for (const grade of [1, 2, 3, 4, 5]) {
      const file = readFileSync(new URL(`../public/models/avatars/${style}_grade${grade}.glb`, import.meta.url));
      assert.equal(file.toString('ascii', 0, 4), 'glTF');
      assert.equal(file.readUInt32LE(4), 2);
      assert.equal(file.readUInt32LE(8), file.length);
      assert.ok(file.length <= 700 * 1024);
      const end = 20 + file.readUInt32LE(12);
      assert.equal(file.toString('ascii', 16, 20), 'JSON');
      const model = JSON.parse(file.toString('utf8', 20, end));
      assert.equal(file.readUInt32LE(end + 4), 0x004e4942, 'embedded binary chunk');
      assert.equal(end + 8 + file.readUInt32LE(end), file.length);
      assert.ok(model.nodes.some(node => node.mesh !== undefined && node.skin !== undefined));
      assert.ok(model.nodes.some(node => node.name === 'schoolbag' && node.skin !== undefined));
      assert.deepEqual(model.meshes.find(mesh => mesh.name === 'Eyes').extras.targetNames, ['Blink']);
      assert.ok(model.skins.some(skin => skin.joints.length > 0));
      assert.ok(!model.buffers.some(buffer => buffer.uri), 'no external buffer');
      assert.ok(!(model.images || []).some(image => image.uri || image.bufferView === undefined), 'embedded textures');
      for (const name of ['Idle', 'Walk', 'Sit', 'Wave']) {
        assert.ok(model.animations.some(clip => clip.name === name && clip.channels.length > 0), name);
      }
    }
  }
});

test('reusing an exact Grade 2–5 avatar keeps procedural details hidden', async t => {
  const oldWindow = globalThis.window;
  globalThis.window = {};
  t.after(() => {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  fixtures.set('/models/avatars/boy_grade5.glb', skeletalGLB);
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.name = 'procedural-body';
  group.add(body);
  const value = { style: 'boy', grade: 5 };
  assert.equal(await syncAvatarGLB(group, value), true);
  const container = group.getObjectByName('avatar-glb-container');
  assert.equal(container.userData.url, '/models/avatars/boy_grade5.glb');
  assert.equal(body.visible, false);
  body.visible = true;
  assert.equal(await syncAvatarGLB(group, value), true);
  assert.equal(body.visible, false);
  assert.equal(group.getObjectByName('avatar-glb-container'), container);
  const beforeCustom = requests.length;
  assert.equal(await syncAvatarGLB(group, { ...value, hair: 'side-part' }), false);
  assert.equal(group.getObjectByName('avatar-glb-container'), undefined);
  assert.equal(body.visible, true);
  assert.equal(group.userData.glbAnim, null);
  assert.equal(requests.length, beforeCustom);
  assert.equal(await syncAvatarGLB(group, value), true);
  assert.equal(body.visible, false);
});

test('exact primary GLB uses isolated backpack colors and restores its default', async t => {
  const oldWindow = globalThis.window;
  globalThis.window = {};
  t.after(() => {
    if (oldWindow === undefined) delete globalThis.window;
    else globalThis.window = oldWindow;
  });
  const original = new THREE.MeshBasicMaterial({ color: '#2a5698' });
  original.name = 'Bag';
  fixtures.set('/models/avatars/girl_grade5.glb', () => {
    const result = staticGLB();
    result.scene.children[0].material = original;
    return result;
  });
  function bag(group) {
    return group.getObjectByName('avatar-glb-container').getObjectByProperty('isMesh', true).material;
  }
  const value = { style: 'girl', grade: 5 };
  const first = new THREE.Group();
  const second = new THREE.Group();
  await syncAvatarGLB(first, value, '#7fffd4');
  await syncAvatarGLB(second, value, '#e894ad');
  assert.equal(bag(first).color.getHexString(), '7fffd4');
  assert.equal(bag(second).color.getHexString(), 'e894ad');
  assert.equal(original.color.getHexString(), '2a5698');
  assert.notEqual(bag(first), bag(second));
  const active = first.getObjectByName('avatar-glb-container');
  await syncAvatarGLB(first, value);
  assert.equal(first.getObjectByName('avatar-glb-container'), active);
  assert.equal(bag(first).color.getHexString(), '2a5698');
  assert.equal(bag(second).color.getHexString(), 'e894ad');
  let disposed = false;
  bag(first).addEventListener('dispose', () => { disposed = true; });
  assert.equal(await syncAvatarGLB(first, { ...value, hair: 'braids' }, '#7fffd4'), false);
  assert.equal(disposed, true);
  assert.equal(bag(second).color.getHexString(), 'e894ad');
});

test('school skeleton raises the hand above the shoulder and exposes a blink control', async () => {
  const loader = new GLTFLoader();
  for (const style of ['girl', 'boy']) {
    const file = readFileSync(new URL(`../public/models/avatars/${style}_grade1.glb`, import.meta.url));
    const { scene, animations } = await loader.parseAsync(Uint8Array.from(file).buffer, '');
    const mixer = new THREE.AnimationMixer(scene);
    mixer.clipAction(animations.find(clip => clip.name === 'Wave')).play();
    mixer.setTime(1.1);
    const height = name => scene.getObjectByName(name).getWorldPosition(new THREE.Vector3()).y;
    assert.ok(height('Hand_R') > height('UpperArm_R'));
    assert.equal(scene.getObjectByName('Eyes').morphTargetDictionary.Blink, 0);
  }
});
