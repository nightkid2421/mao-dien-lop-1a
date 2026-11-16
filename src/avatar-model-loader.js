import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

// ============================================================
// 3D AVATAR GLTF/GLB MODEL LOADER (Option B: Industry Standard)
// Loads, caches, normalizes, and animates authentic 3D student models (.glb)
// generated from turnaround concept sheets.
// Path convention: /models/avatars/{style}_grade{grade}.glb
// Examples: /models/avatars/girl_grade1.glb, /models/avatars/boy_grade5.glb
// ============================================================

const modelCache = new Map();
const gltfLoader = new GLTFLoader();

// Target height in meters per grade (matching school world coordinate scale)
const targetHeights = {
  1: 1.46,
  2: 1.50,
  3: 1.55,
  4: 1.60,
  5: 1.65
};

/**
 * Resolves model URL for given style and grade.
 */
export function getAvatarModelUrl(style = 'boy', grade = 1) {
  const s = style === 'girl' ? 'girl' : 'boy';
  const g = Math.max(1, Math.min(5, Number(grade) || 1));
  return `/models/avatars/${s}_grade${g}.glb`;
}

/**
 * Checks if a .glb model exists at the given URL (via HEAD request).
 */
export async function checkAvatarModelExists(url) {
  try {
    if (typeof fetch === 'undefined') return false;
    const res = await fetch(url, {method: 'HEAD'});
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Loads and caches raw GLTF object from URL.
 */
async function loadRawGLTF(url) {
  if (modelCache.has(url)) return modelCache.get(url);

  const promise = new Promise(resolve => {
    gltfLoader.load(
      url,
      gltf => {
        // Normalize materials and textures for bright, soft Pixar shading
        gltf.scene.traverse(node => {
          if (node.isMesh) {
            node.castShadow = true;
            node.receiveShadow = true;
            if (node.geometry) {
              node.geometry.computeVertexNormals();
            }
            if (node.material) {
              node.material.flatShading = false;
              if (node.material.map) {
                node.material.map.colorSpace = THREE.SRGBColorSpace;
                node.material.map.minFilter = THREE.LinearMipmapLinearFilter;
                node.material.map.magFilter = THREE.LinearFilter;
                node.material.map.generateMipmaps = true;
                node.material.map.needsUpdate = true;
              }
              // Prevent AI-generated models from appearing dark/metallic
              if (node.material.metalness !== undefined) {
                node.material.metalness = 0.0;
              }
              if (node.material.roughness !== undefined) {
                node.material.roughness = 0.52;
              }
            }
          }
        });
        resolve(gltf);
      },
      undefined,
      err => {
        // Return null instead of rejecting for graceful fallback
        resolve(null);
      }
    );
  });

  modelCache.set(url, promise);
  return promise;
}

/**
 * Instantiates an instance of the avatar 3D model for the given student.
 * Returns { wrapper, model, mixer, animations, height } or null if file not found.
 */
export async function loadAvatarModel(style = 'boy', grade = 1) {
  const url = getAvatarModelUrl(style, grade);
  const gltf = await loadRawGLTF(url);
  if (!gltf || !gltf.scene) return null;

  // Clone using SkeletonUtils to preserve bone rigging if skinned
  const clonedScene = SkeletonUtils.clone(gltf.scene);
  clonedScene.name = 'avatar-glb-root';

  // Compute bounding box to normalize scale and ground feet at y = 0
  const bbox = new THREE.Box3().setFromObject(clonedScene);
  const size = bbox.getSize(new THREE.Vector3());
  const center = bbox.getCenter(new THREE.Vector3());

  const targetH = targetHeights[grade] || 1.48;
  const currentH = size.y || 1;
  const scale = targetH / currentH;

  clonedScene.scale.setScalar(scale);

  // Re-compute ground alignment so model feet sit exactly at y = 0
  const scaledBbox = new THREE.Box3().setFromObject(clonedScene);
  clonedScene.position.set(-center.x * scale, -scaledBbox.min.y, -center.z * scale);

  // Wrapper group to allow independent rotation & positioning
  const wrapper = new THREE.Group();
  wrapper.name = 'avatar-glb-container';
  wrapper.add(clonedScene);
  wrapper.userData.isGLB = true;
  wrapper.userData.style = style;
  wrapper.userData.grade = grade;

  // Setup AnimationMixer if clips exist
  let mixer = null;
  if (gltf.animations && gltf.animations.length > 0) {
    mixer = new THREE.AnimationMixer(clonedScene);
    const clip = gltf.animations.find(c => /idle|breath/i.test(c.name)) || gltf.animations[0];
    const action = mixer.clipAction(clip);
    action.play();
  }

  return {
    wrapper,
    model: clonedScene,
    mixer,
    animations: gltf.animations || [],
    height: targetH
  };
}

/**
 * Attaches or updates a GLB model onto an existing avatar group.
 * If .glb is available, it displays the real 3D mesh and hides procedural primitives.
 * If .glb is NOT available, it removes any old GLB and keeps the procedural mesh visible.
 */
export async function syncAvatarGLB(group, avatarValue) {
  if (!group || typeof window === 'undefined') return false;

  const style = avatarValue?.style === 'girl' ? 'girl' : 'boy';
  const grade = Math.max(1, Math.min(5, Number(avatarValue?.grade || 1)));
  const syncId = (group.userData.lastGLBSyncId = (group.userData.lastGLBSyncId || 0) + 1);

  let container = group.getObjectByName('avatar-glb-container');

  // If container matches requested style and grade, keep it
  if (container && container.userData.style === style && container.userData.grade === grade) {
    return true;
  }

  // If container exists but belongs to a different style/grade, remove it immediately
  if (container) {
    group.remove(container);
    container = null;
  }

  const result = await loadAvatarModel(style, grade);

  // If another sync was initiated while loading, discard this stale result
  if (group.userData.lastGLBSyncId !== syncId) {
    return false;
  }

  if (!result) {
    // No GLB model available for this specific style/grade; restore procedural primitives
    for (let i = 0; i < Math.min(12, group.children.length); i++) {
      group.children[i].visible = true;
    }
    const skirt = group.getObjectByName('reference-skirt');
    if (skirt) skirt.visible = (avatarValue?.outfit === 'skirt');
    const shortHips = group.getObjectByName('reference-short-hips');
    if (shortHips) shortHips.visible = (avatarValue?.outfit !== 'skirt');
    return false;
  }

  // Hide procedural base primitives when true 3D GLB model is active
  for (let i = 0; i < Math.min(12, group.children.length); i++) {
    group.children[i].visible = false;
  }
  const skirt = group.getObjectByName('reference-skirt');
  if (skirt) skirt.visible = false;
  const shortHips = group.getObjectByName('reference-short-hips');
  if (shortHips) shortHips.visible = false;

  group.add(result.wrapper);
  group.userData.glbMixer = result.mixer;

  return true;
}
