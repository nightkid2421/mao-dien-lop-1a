import * as THREE from 'three';
import { surfaceMaps } from './surface-maps.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const geometries = new Map();
export function detailedBox(w, h, d) {
  const bevel = Math.min(w, h, d) >= 0.05 && Math.max(w, h, d) <= 3 ? Math.min(0.025, Math.min(w, h, d) * 0.16) : 0;
  const key = `${w}:${h}:${d}:${bevel}`;
  if (!geometries.has(key)) geometries.set(key, bevel ? new RoundedBoxGeometry(w, h, d, 1, bevel) : new THREE.BoxGeometry(w, h, d));
  return geometries.get(key);
}
export function sharedCylinder(r, h, r2 = r, segments = 16) {
  const key = `c:${r}:${h}:${r2}:${segments}`;
  if (!geometries.has(key)) geometries.set(key, new THREE.CylinderGeometry(r2, r, h, segments));
  return geometries.get(key);
}
export function sharedSphere(radius, width = 16, height = 10) {
  const key = `s:${radius}:${width}:${height}`;
  if (!geometries.has(key)) geometries.set(key, new THREE.SphereGeometry(radius, width, height));
  return geometries.get(key);
}
export function surfaceTexture(kind) { return surfaceMaps(kind).map; }
const wood = new Set(['#cfa472', '#b8895b', '#7d5230', '#85562e', '#a67244', '#6d4527', '#52341b', '#d8c29d', '#dfc298', '#ded3b8', '#45715d', '#57836e', '#2b5443']);
const plaster = new Set(['#f7e3af', '#f8e4b0', '#f5e2b6', '#e5cc96', '#e6cc93', '#fcf5e2', '#fcf6e4', '#faf1d8', '#fbf2da', '#f8eed2', '#ecdcb8']);
export function schoolMaterial(color, options = {}) {
  const { surface, ...overrides } = options;
  const kind = surface || (color === '#6d5338' || color === '#6b4f35' ? 'bark' : color === '#80976c' || color === '#78965c' ? 'grass' : wood.has(color) ? (color === '#d8c29d' ? 'floor' : 'wood') : plaster.has(color) ? 'plaster' : null);
  return new THREE.MeshStandardMaterial({
    color,
    roughness: kind === 'wood' ? 0.58 : kind === 'floor' ? 0.72 : 0.82,
    metalness: kind === 'wood' ? 0.02 : kind === 'plaster' ? 0.0 : 0.01,
    ...(kind && typeof document !== 'undefined' ? {
      ...surfaceMaps(kind),
      bumpScale: kind === 'plaster' ? 0.014 : kind === 'roof' ? 0.08 : kind === 'bark' ? 0.07 : kind === 'paving' ? 0.032 : 0.016
    } : {}),
    ...overrides
  });
}

let contactTexture;
export function addContactShadows(parent, spots, opacity = 0.28) {
  if (!contactTexture) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 128;
    const c = canvas.getContext('2d');
    const g = c.createRadialGradient(64, 64, 10, 64, 64, 64);
    g.addColorStop(0, 'rgba(15,25,20,.65)');
    g.addColorStop(0.5, 'rgba(15,25,20,.28)');
    g.addColorStop(1, 'rgba(15,25,20,0)');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
    contactTexture = new THREE.CanvasTexture(canvas);
  }
  const material = new THREE.MeshBasicMaterial({ map: contactTexture, transparent: true, opacity, depthWrite: false, toneMapped: false });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), material, spots.length);
  const matrix = new THREE.Object3D();
  mesh.name = 'soft-contact-shadows';
  spots.forEach(([x, z, w, d, y = 0.025], i) => {
    matrix.position.set(x, y, z);
    matrix.rotation.x = -Math.PI / 2;
    matrix.scale.set(w, d, 1);
    matrix.updateMatrix();
    mesh.setMatrixAt(i, matrix.matrix);
  });
  mesh.computeBoundingSphere();
  parent.add(mesh);
  return mesh;
}

function materialKey(node) {
  const m = node.material;
  return [
    m.type,
    m.color?.getHex(),
    m.roughness,
    m.metalness,
    m.map?.uuid,
    m.bumpMap?.uuid,
    m.bumpScale,
    m.roughnessMap?.uuid,
    m.side,
    m.toneMapped,
    m.flatShading,
    m.emissive?.getHex(),
    m.emissiveIntensity,
    m.alphaTest,
    m.depthWrite,
    m.userData?.moodRole || '',
    node.castShadow,
    node.receiveShadow
  ].join(':');
}

function normalizeForMerge(geometry, matrix) {
  const src = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  src.applyMatrix4(matrix);
  if (!src.attributes.normal) src.computeVertexNormals();
  if (!src.attributes.uv) {
    const count = src.attributes.position.count;
    src.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  for (const attr of Object.keys(src.attributes)) {
    if (attr !== 'position' && attr !== 'normal' && attr !== 'uv') src.deleteAttribute(attr);
  }
  return src;
}

// Share draw calls for repeated static furniture while preserving original raycast surfaces.
export function batchStaticMeshes(root, { keepRaycasts = false, mergeByMaterial = false, exclude = () => false } = {}) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert();
  const groups = new Map();

  function visit(node) {
    if (exclude(node)) return;
    if (node.isMesh && !node.isInstancedMesh && !Array.isArray(node.material) && !node.material.transparent && !node.userData.isFlag && !node.userData.isAnimated) {
      const key = `${node.geometry.uuid}:${materialKey(node)}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(node);
    }
    for (const child of node.children) visit(child);
  }
  visit(root);

  let saved = 0;
  const leftoverByMaterial = new Map();

  for (const parts of groups.values()) {
    if (parts.length >= 3) {
      const first = parts[0];
      const batch = new THREE.InstancedMesh(first.geometry, first.material, parts.length);
      batch.name = 'batched-school-detail';
      batch.castShadow = first.castShadow;
      batch.receiveShadow = first.receiveShadow;
      parts.forEach((part, i) => {
        batch.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(inverse, part.matrixWorld));
        if (keepRaycasts) {
          part.visible = false;
          part.userData.raycastOnly = true;
        } else {
          part.removeFromParent();
        }
      });
      batch.computeBoundingSphere();
      root.add(batch);
      saved += parts.length - 1;
    } else if (mergeByMaterial && !keepRaycasts) {
      for (const part of parts) {
        const mKey = materialKey(part);
        if (!leftoverByMaterial.has(mKey)) leftoverByMaterial.set(mKey, []);
        leftoverByMaterial.get(mKey).push(part);
      }
    }
  }

  // Optional pass: merge heterogeneous static meshes sharing identical material into 1 draw call each.
  if (mergeByMaterial && !keepRaycasts) {
    for (const parts of leftoverByMaterial.values()) {
      if (parts.length < 2) continue;
      const geos = parts.map(part => {
        const localMat = new THREE.Matrix4().multiplyMatrices(inverse, part.matrixWorld);
        return normalizeForMerge(part.geometry, localMat);
      });
      const mergedGeo = mergeGeometries(geos, false);
      geos.forEach(g => g.dispose());
      if (!mergedGeo) continue;
      const first = parts[0];
      const mergedMesh = new THREE.Mesh(mergedGeo, first.material);
      mergedMesh.name = 'merged-school-detail';
      mergedMesh.castShadow = first.castShadow;
      mergedMesh.receiveShadow = first.receiveShadow;
      for (const part of parts) part.removeFromParent();
      root.add(mergedMesh);
      saved += parts.length - 1;
    }
  }

  return saved;
}
