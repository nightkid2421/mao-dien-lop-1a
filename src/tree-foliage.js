import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

let sprigGeometry;
let sprigTexture;
const windUniform = { value: 0 };

function createSprigGeometry() {
  if (sprigGeometry) return sprigGeometry;
  const a = new THREE.PlaneGeometry(1, 1);
  const b = new THREE.PlaneGeometry(1, 1);
  b.rotateY(Math.PI * 0.42);
  b.rotateX(0.18);
  sprigGeometry = mergeGeometries([a, b], false);
  a.dispose();
  b.dispose();
  return sprigGeometry;
}

function createSprigTexture() {
  if (sprigTexture) return sprigTexture;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, size, size);

  c.strokeStyle = '#5d6b47';
  c.lineWidth = 4;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(128, 240);
  c.quadraticCurveTo(124, 150, 128, 42);
  c.stroke();

  const leaves = [
    { x: 128, y: 54, rx: 32, ry: 46, rot: 0, light: '#f4f8e0', dark: '#9bb384' },
    { x: 76, y: 92, rx: 30, ry: 44, rot: -0.68, light: '#ebf2d4', dark: '#8fa979' },
    { x: 180, y: 92, rx: 30, ry: 44, rot: 0.68, light: '#f1f7dc', dark: '#95af7e' },
    { x: 64, y: 152, rx: 32, ry: 46, rot: -0.92, light: '#dde8c3', dark: '#7c9968' },
    { x: 192, y: 152, rx: 32, ry: 46, rot: 0.92, light: '#e4edd0', dark: '#85a170' },
    { x: 92, y: 204, rx: 28, ry: 40, rot: -0.58, light: '#d0dfb4', dark: '#6d8a5a' },
    { x: 164, y: 204, rx: 28, ry: 40, rot: 0.58, light: '#d5e3ba', dark: '#739160' }
  ];

  for (const lf of leaves) {
    c.save();
    c.translate(lf.x, lf.y);
    c.rotate(lf.rot);
    const g = c.createLinearGradient(-lf.rx, -lf.ry, lf.rx, lf.ry);
    g.addColorStop(0, lf.light);
    g.addColorStop(0.55, '#cfe0b4');
    g.addColorStop(1, lf.dark);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, -lf.ry);
    c.bezierCurveTo(lf.rx * 1.15, -lf.ry * 0.45, lf.rx * 1.05, lf.ry * 0.55, 0, lf.ry);
    c.bezierCurveTo(-lf.rx * 1.05, lf.ry * 0.55, -lf.rx * 1.15, -lf.ry * 0.45, 0, -lf.ry);
    c.closePath();
    c.fill();

    c.strokeStyle = 'rgba(72, 98, 56, 0.35)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, lf.ry * 0.85);
    c.lineTo(0, -lf.ry * 0.72);
    c.stroke();
    c.restore();
  }

  sprigTexture = new THREE.CanvasTexture(canvas);
  sprigTexture.colorSpace = THREE.SRGBColorSpace;
  sprigTexture.anisotropy = 4;
  return sprigTexture;
}

function attachWindSway(material) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uWindTime = windUniform;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uWindTime;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          float sway = sin(uWindTime * 1.7 + instWorld.x * 1.9 + instWorld.z * 1.4) * 0.045;
          float flutter = cos(uWindTime * 2.9 + instWorld.y * 2.6 + instWorld.x) * 0.02;
          transformed.x += sway * (position.y + 0.5);
          transformed.z += flutter * (position.y + 0.5);
        #endif`
      );
  };
  material.customProgramCacheKey = () => 'school-foliage-wind-v2';
}

let sharedLeafMaterial;
function getLeafMaterial() {
  if (sharedLeafMaterial) return sharedLeafMaterial;
  sharedLeafMaterial = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: createSprigTexture(),
    alphaTest: 0.42,
    alphaToCoverage: true,
    side: THREE.DoubleSide,
    roughness: 0.84,
    metalness: 0
  });
  attachWindSway(sharedLeafMaterial);
  return sharedLeafMaterial;
}

export function updateFoliageWind(timeMs) {
  windUniform.value = timeMs * 0.001;
}

// Renders an entire multi-tone tree crown in ONE InstancedMesh draw call using per-instance color!
export function addLeafCanopy(parent, clusters, seed = 1) {
  const rng = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const perCluster = 110;
  const geo = createSprigGeometry();
  const material = getLeafMaterial();
  const leaves = new THREE.InstancedMesh(geo, material, clusters.length * perCluster);
  leaves.name = 'natural-leaf-canopy';
  leaves.castShadow = leaves.receiveShadow = true;

  const transform = new THREE.Object3D();
  const baseColor = new THREE.Color();
  const tint = new THREE.Color();

  let index = 0;
  for (const [cx, cy, cz, radius, colorHex] of clusters) {
    baseColor.set(colorHex);
    for (let i = 0; i < perCluster; i++) {
      const a = rng() * Math.PI * 2;
      const z = rng() * 2 - 1;
      const shell = 0.42 + 0.58 * Math.cbrt(rng());
      const r = radius * shell;
      const side = Math.sqrt(1 - z * z);
      const lx = cx + Math.cos(a) * side * r;
      const ly = cy + z * r * 0.82;
      const lz = cz + Math.sin(a) * side * r;

      transform.position.set(lx, ly, lz);
      transform.rotation.set(
        (rng() - 0.5) * 1.1,
        rng() * Math.PI * 2,
        (rng() - 0.5) * 1.1
      );
      const s = 0.38 + rng() * 0.26;
      transform.scale.set(s, s * 1.08, s);
      transform.updateMatrix();
      leaves.setMatrixAt(index, transform.matrix);

      // Multiply cluster foliage color with canopy AO + sunlit upper tip glow
      const heightFactor = THREE.MathUtils.clamp((z + 1) * 0.5, 0, 1);
      const shade = 0.65 + heightFactor * 0.44 + (shell - 0.5) * 0.14 + (rng() - 0.5) * 0.08;
      tint.copy(baseColor).multiplyScalar(shade);
      tint.r = THREE.MathUtils.clamp(tint.r * (0.98 + heightFactor * 0.08), 0, 1.3);
      tint.g = THREE.MathUtils.clamp(tint.g * 1.02, 0, 1.3);
      tint.b = THREE.MathUtils.clamp(tint.b * (0.92 - heightFactor * 0.06), 0, 1.2);
      leaves.setColorAt(index, tint);
      index++;
    }
  }
  leaves.instanceColor.needsUpdate = true;
  leaves.computeBoundingSphere();
  parent.add(leaves);
  return leaves;
}

let blossomGeo;
let blossomMat;
export function addPhoenixBlossoms(parent, clusters, seed = 7) {
  const rng = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  if (!blossomGeo) {
    const shape = new THREE.Shape();
    for (let i = 0; i <= 36; i++) {
      const angle = (i * Math.PI * 2) / 36;
      const r = 0.62 + 0.38 * Math.cos(angle * 5);
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    blossomGeo = new THREE.ShapeGeometry(shape);
  }
  if (!blossomMat) {
    blossomMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.55,
      side: THREE.DoubleSide
    });
    attachWindSway(blossomMat);
  }
  const palette = [
    new THREE.Color('#ff3b24'),
    new THREE.Color('#ff5a1f'),
    new THREE.Color('#e62e2d'),
    new THREE.Color('#ff7b1c')
  ];
  const perCluster = 14;
  const total = clusters.length * perCluster;
  const mesh = new THREE.InstancedMesh(blossomGeo, blossomMat, total);
  mesh.name = 'phoenix-blossoms';
  mesh.castShadow = false;
  const dummy = new THREE.Object3D();
  const center = new THREE.Vector3();
  const normal = new THREE.Vector3();
  let idx = 0;
  for (const [cx, cy, cz, radius] of clusters) {
    center.set(cx, cy, cz);
    for (let i = 0; i < perCluster; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = 0.18 + rng() * 1.15;
      const r = radius * (0.94 + rng() * 0.22);
      dummy.position.set(
        cx + Math.sin(phi) * Math.cos(theta) * r,
        cy + Math.cos(phi) * r * 0.82,
        cz + Math.sin(phi) * Math.sin(theta) * r
      );
      normal.copy(dummy.position).sub(center).normalize();
      dummy.lookAt(dummy.position.clone().add(normal));
      dummy.rotateZ(rng() * Math.PI * 2);
      dummy.scale.setScalar(0.11 + rng() * 0.08);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, palette[idx % palette.length]);
      idx++;
    }
  }
  mesh.instanceColor.needsUpdate = true;
  mesh.computeBoundingSphere();
  parent.add(mesh);
  return mesh;
}
