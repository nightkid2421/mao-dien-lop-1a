import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { applySquash } from './pro-animator.js';
import { normalizeAvatar } from './avatar-config.js';

// ============================================================
// 3D AVATAR & TEACHER GLTF/GLB MODEL LOADER (Draco + PBR + Animation)
// Supports realistic & stylized .glb models for:
// - Students (Lớp 1–9):
//     1) /models/avatars/{style}_grade{grade}.glb   (exact grade override)
//     2) /models/avatars/{style}_secondary.glb      (grades 6–9 fallback)
//     3) /models/avatars/{style}_primary.glb        (grades 1–5 fallback)
// - Teachers:
//     /models/avatars/teacher_female.glb            (Cô giáo Tiểu học)
//     /models/avatars/teacher_male.glb              (Thầy Thái THCS)
// Automatically decodes Draco compression, preserves realistic PBR maps,
// normalizes height/ground alignment, and crossfades Idle/Walk/Wave/Sit clips.
// ============================================================

const modelCache = new Map();
const teacherProceduralVisibility = new WeakMap();
const gltfLoader = new GLTFLoader();
const availableTeacherModels = new Set(
  typeof __TEACHER_MODEL_URLS__ === 'undefined' ? [] : __TEACHER_MODEL_URLS__
);

if (typeof window !== 'undefined') {
  try {
    const draco = new DRACOLoader();
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    gltfLoader.setDRACOLoader(draco);
  } catch {
    // Graceful fallback if Draco decoder cannot initialize
  }
}

// Target height in meters (matching school world coordinate scale)
const targetHeights = {
  1: 1.44,
  2: 1.49,
  3: 1.54,
  4: 1.59,
  5: 1.64,
  6: 1.66,
  7: 1.69,
  8: 1.72,
  9: 1.75
};

const teacherHeights = {
  female: 1.68,
  male: 1.76
};

export function getAvatarModelUrl(style = 'boy', grade = 1) {
  const s = style === 'girl' ? 'girl' : 'boy';
  const g = Math.max(1, Math.min(9, Number(grade) || 1));
  return `/models/avatars/${s}_grade${g}.glb`;
}

export function getAvatarModelCandidates(style = 'boy', grade = 1) {
  const s = style === 'girl' ? 'girl' : 'boy';
  const g = Math.max(1, Math.min(9, Number(grade) || 1));
  const tier = g >= 6 ? 'secondary' : 'primary';
  return [
    `/models/avatars/${s}_grade${g}.glb`,
    `/models/avatars/${s}_${tier}.glb`
  ];
}

export function getTeacherModelUrl(gender = 'female') {
  return `/models/avatars/teacher_${gender === 'male' ? 'male' : 'female'}.glb`;
}

export async function checkAvatarModelExists(url) {
  try {
    if (typeof fetch === 'undefined') return false;
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

async function loadRawGLTF(url) {
  if (modelCache.has(url)) return modelCache.get(url);

  const promise = new Promise(resolve => {
    gltfLoader.load(
      url,
      gltf => {
        gltf.scene.traverse(node => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.geometry && !node.geometry.attributes.normal) {
              node.geometry.computeVertexNormals();
            }
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            for (const m of mats) {
              if (!m) continue;
              m.flatShading = false;
              if (m.map) {
                m.map.colorSpace = THREE.SRGBColorSpace;
                m.map.minFilter = THREE.LinearMipmapLinearFilter;
                m.map.magFilter = THREE.LinearFilter;
                m.map.generateMipmaps = true;
                m.map.anisotropy = 4;
                m.map.needsUpdate = true;
              }
              // Keep realistic PBR maps intact; only soften unmapped metallic artifacts
              if (!m.metalnessMap && m.metalness !== undefined && m.metalness > 0.35) {
                m.metalness = 0.05;
              }
              if (!m.roughnessMap && m.roughness !== undefined && m.roughness < 0.25) {
                m.roughness = 0.52;
              }
            }
          }
        });
        resolve(gltf);
      },
      undefined,
      () => resolve(null)
    );
  });

  modelCache.set(url, promise);
  return promise;
}

function buildAnimationController(clonedScene, animations = []) {
  if (!animations || animations.length === 0) return null;
  const mixer = new THREE.AnimationMixer(clonedScene);
  const actions = {};
  const matchers = {
    idle: /idle|breath|stand/i,
    walk: /walk|run|jog|move/i,
    wave: /wave|greet|hello|talk|teach/i,
    sit: /sit|seat|chair/i
  };

  for (const [state, pattern] of Object.entries(matchers)) {
    const clip = animations.find(c => pattern.test(c.name));
    if (clip) actions[state] = mixer.clipAction(clip);
  }
  if (!actions.idle) {
    actions.idle = mixer.clipAction(animations[0]);
  }
  actions.idle.play();

  return {
    mixer,
    actions,
    currentState: 'idle',
    currentAction: actions.idle
  };
}

function instantiateGLTF(gltf, targetH, meta) {
  const clonedScene = SkeletonUtils.clone(gltf.scene);
  clonedScene.name = 'avatar-glb-root';

  const bbox = new THREE.Box3().setFromObject(clonedScene);
  const size = bbox.getSize(new THREE.Vector3());
  const center = bbox.getCenter(new THREE.Vector3());

  const currentH = size.y || 1;
  const scale = targetH / currentH;
  clonedScene.scale.setScalar(scale);

  const scaledBbox = new THREE.Box3().setFromObject(clonedScene);
  clonedScene.position.set(-center.x * scale, -scaledBbox.min.y, -center.z * scale);

  const wrapper = new THREE.Group();
  wrapper.name = 'avatar-glb-container';
  wrapper.add(clonedScene);
  wrapper.userData = { isGLB: true, ...meta };

  const animCtrl = buildAnimationController(clonedScene, gltf.animations);
  return {
    wrapper,
    model: clonedScene,
    mixer: animCtrl?.mixer || null,
    animCtrl,
    animations: gltf.animations || [],
    height: targetH
  };
}

export async function loadAvatarModel(style = 'boy', grade = 1) {
  const g = Math.max(1, Math.min(9, Number(grade) || 1));
  const candidates = getAvatarModelCandidates(style, g);
  let gltf = null;
  let loadedUrl = null;
  for (const url of candidates) {
    const res = await loadRawGLTF(url);
    if (res && res.scene) {
      gltf = res;
      loadedUrl = url;
      break;
    }
  }
  if (!gltf) return null;
  const targetH = targetHeights[g] || 1.54;
  return instantiateGLTF(gltf, targetH, { style, grade: g, url: loadedUrl });
}

export async function loadTeacherModel(gender = 'female') {
  const g = gender === 'male' ? 'male' : 'female';
  const url = getTeacherModelUrl(g);
  if (!availableTeacherModels.has(url)) return null;
  const gltf = await loadRawGLTF(url);
  if (!gltf || !gltf.scene) return null;
  return instantiateGLTF(gltf, teacherHeights[g], { teacher: true, gender: g, url });
}

function toggleProceduralParts(group, visible, avatarValue = null) {
  for (const child of group.children) {
    if (child.name === 'avatar-glb-container' || child.name === 'pro-contact-shadow') continue;
    child.visible = visible;
  }
  if (visible && avatarValue) {
    const skirt = group.getObjectByName('reference-skirt');
    if (skirt) skirt.visible = avatarValue.outfit === 'skirt';
    const shortHips = group.getObjectByName('reference-short-hips');
    if (shortHips) shortHips.visible = avatarValue.outfit !== 'skirt';
    if (group.userData.referenceModel && group.children[9]) group.children[9].visible = avatarValue.scarf !== false;
  }
}

// Grade 1 GLBs have a single baked outfit and hairstyle. Use the editable
// geometry when the selected appearance cannot be represented by that texture.
function matchesUniform(avatar, style) {
  const girl = style === 'girl';
  return (!avatar.skin || avatar.skin === 'warm') && avatar.scarf !== false &&
    (!avatar.outfit || avatar.outfit === (girl ? 'skirt' : 'pants')) &&
    (!avatar.hair || avatar.hair === (girl ? 'pigtails' : 'short'));
}

function equipSchoolbag(group, wrapper) {
  const chest = wrapper.getObjectByName('Chest');
  if (!chest || !group.userData.referenceModel) return;
  const pack = new THREE.Group();
  pack.name = 'schoolbag';
  // Share the student's materials so colour changes also reach the animated bag.
  for (const part of [group.children[10], group.children[11],
    group.getObjectByName('reference-backpack-straps'),
    group.getObjectByName('reference-backpack-piping')]) {
    if (!part) continue;
    const copy = part.clone();
    copy.name = 'rigged-' + part.name;
    copy.visible = true;
    pack.add(copy);
  }
  pack.scale.set(1.06, .93, 1.05);
  pack.position.set(0, -.017, -.012);
  wrapper.add(pack);
  chest.attach(pack);
}

const studentBagMaterials = new WeakMap();

function applyStudentBagColor(container, style, grade, accent) {
  if (grade < 2 || grade > 5 || container.userData.url !== getAvatarModelUrl(style, grade)) return;
  const hex = typeof accent === 'string' && /^#[0-9a-f]{6}$/i.test(accent) ? accent.toLowerCase() : null;
  const custom = hex && hex !== '#3d517a';
  let entry = studentBagMaterials.get(container);
  if (!entry && custom) {
    entry = new Map();
    function cloneBag(material) {
      if (material?.name !== 'Bag' || !material.color || material.map) return material;
      if (!entry.has(material)) entry.set(material, material.clone());
      return entry.get(material);
    }
    container.traverse(node => {
      if (!node.isMesh) return;
      node.material = Array.isArray(node.material) ? node.material.map(cloneBag) : cloneBag(node.material);
    });
    studentBagMaterials.set(container, entry);
  }
  if (entry) for (const [original, material] of entry) {
    if (custom) material.color.set(hex);
    else material.color.copy(original.color);
  }
}

function removeStudentGLB(group, container) {
  group.remove(container);
  const entry = studentBagMaterials.get(container);
  if (entry) {
    for (const material of entry.values()) material.dispose();
    studentBagMaterials.delete(container);
  }
}

export async function syncAvatarGLB(group, avatarValue, accent = '#3d517a', gradeScale = 1) {
  if (!group || typeof window === 'undefined') return false;

  const style = avatarValue?.style === 'girl' ? 'girl' : 'boy';
  const grade = Math.max(1, Math.min(9, Number(avatarValue?.grade || 1)));
  const syncId = (group.userData.lastGLBSyncId = (group.userData.lastGLBSyncId || 0) + 1);

  let container = group.getObjectByName('avatar-glb-container');
  const customized = grade === 1 && !matchesUniform(avatarValue || {}, style);
  if (grade >= 2 && grade <= 5) {
    // The shipped GLBs have fixed styling. Keep all personalized choices visible
    // on the procedural avatar until the GLBs can render those choices faithfully.
    const current = normalizeAvatar({ ...avatarValue, style, grade });
    const defaults = normalizeAvatar({ style, grade });
    if (['hair', 'skin', 'outfit', 'scarf'].some(key => current[key] !== defaults[key])) {
      if (container) removeStudentGLB(group, container);
      if (!group.userData.referenceModel) toggleProceduralParts(group, true, current);
      group.userData.glbMixer = null;
      group.userData.glbAnim = null;
      return false;
    }
  }
  if (!customized && container && container.userData.style === style && container.userData.grade === grade) {
    if (grade === 1 || (grade >= 2 && grade <= 5 && container.userData.url === getAvatarModelUrl(style, grade))) {
      toggleProceduralParts(group, false);
    }
    applyStudentBagColor(container, style, grade, accent);
    return true;
  }
  if (container) {
    removeStudentGLB(group, container);
    group.userData.glbMixer = null;
    group.userData.glbAnim = null;
  }

  if (customized) return false;
  const result = await loadAvatarModel(style, grade);
  if (group.userData.lastGLBSyncId !== syncId) return false;

  if (!result) {
    if (!group.userData.referenceModel) toggleProceduralParts(group, true, avatarValue);
    group.userData.glbMixer = null;
    group.userData.glbAnim = null;
    return false;
  }

  if (grade === 1) equipSchoolbag(group, result.wrapper);
  result.wrapper.scale.setScalar(1 / gradeScale);
  toggleProceduralParts(group, false);
  applyStudentBagColor(result.wrapper, style, grade, accent);
  group.add(result.wrapper);
  group.userData.glbMixer = result.mixer;
  group.userData.glbAnim = result.animCtrl;
  return true;
}

export async function syncTeacherGLB(group, gender = 'female') {
  if (!group || typeof window === 'undefined') return false;

  const g = gender === 'male' ? 'male' : 'female';
  const syncId = (group.userData.lastGLBSyncId = (group.userData.lastGLBSyncId || 0) + 1);

  let container = group.getObjectByName('avatar-glb-container');
  if (container && container.userData.teacher && container.userData.gender === g) {
    return true;
  }
  if (container) {
    group.remove(container);
    container = null;
  }

  const result = await loadTeacherModel(g);
  if (group.userData.lastGLBSyncId !== syncId) return false;

  if (!result) {
    for (const [part, visible] of teacherProceduralVisibility.get(group) || []) {
      part.visible = visible;
    }
    group.userData.glbMixer = null;
    group.userData.glbAnim = null;
    return false;
  }

  // Remember authored visibility: legacy placeholders must stay hidden when
  // returning from an external model to the built-in teacher.
  if (!teacherProceduralVisibility.has(group)) {
    teacherProceduralVisibility.set(group, group.children.map(part => [part, part.visible]));
  }
  // Hide procedural teacher parts, keep only the realistic GLB
  toggleProceduralParts(group, false);
  group.scale.setScalar(1.0);
  group.add(result.wrapper);
  group.userData.glbMixer = result.mixer;
  group.userData.glbAnim = result.animCtrl;
  return true;
}

/**
 * Advances GLB skeletal animation mixer and crossfades between idle/walk/wave/sit.
 * For static GLBs without clips, applies subtle lifelike breathing motion.
 */
export function updateAvatarGLBAnimation(group, state = 'idle', dt = 0.016, seconds = 0, reducedMotion = false) {
  const container = group?.getObjectByName?.('avatar-glb-container');
  if (!container) return;

  const anim = group.userData.glbAnim;
  if (anim && anim.mixer) {
    const desired = anim.actions[state] ? state : 'idle';
    if (anim.currentState !== desired) {
      const next = anim.actions[desired];
      if (next && next !== anim.currentAction) {
        next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();
        if (anim.currentAction) anim.currentAction.crossFadeTo(next, 0.22, false);
        anim.currentAction = next;
        anim.currentState = desired;
      }
    }
    if (!reducedMotion) anim.mixer.update(Math.min(dt, 0.1));
    return;
  }

  // Static GLB (no Mixamo clips yet): volume-preserving breathing, sway & walk hop
  if (reducedMotion) {
    container.position.y = 0;
    container.scale.set(1, 1, 1);
    container.rotation.z = 0;
    return;
  }
  const phase = group.userData.blinkPhase ?? 0;
  if (state === 'walk') {
    const hop = Math.abs(Math.cos(seconds * 5.6));
    container.position.y = hop * 0.042;
    applySquash(container, 1 + (hop - 0.5) * 0.06);
    container.rotation.z = Math.sin(seconds * 5.6) * 0.035;
  } else {
    container.position.y = 0;
    applySquash(container, 1 + Math.sin(seconds * 2.1 + phase) * 0.012);
    container.rotation.z = Math.sin(seconds * 1.2 + phase) * 0.018;
  }
}
