import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {sharedSphere,sharedCylinder,batchStaticMeshes} from './graphics-assets.js';
function mergeParts(group,material){const parts=group.children.filter(p=>p.isMesh),geometries=parts.map(p=>{p.updateMatrix();return p.geometry.clone().applyMatrix4(p.matrix);});const merged=mergeGeometries(geometries,false);group.clear();group.add(new THREE.Mesh(merged,material));for(const g of geometries)g.dispose();}

/* ──────────────────────── SKY DOME ──────────────────────── */
export function createSkyDome() {
  const geo = new THREE.SphereGeometry(85, 32, 15);
  const canvas = document.createElement('canvas');
  canvas.width = 4;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#3a8bd6');
  g.addColorStop(0.15, '#5da8e2');
  g.addColorStop(0.3, '#7ec4ea');
  g.addColorStop(0.5, '#a6d8f0');
  g.addColorStop(0.65, '#d9e8ed');
  g.addColorStop(0.8, '#e5ece9');
  g.addColorStop(1, '#edf0e7');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map: tex, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped:false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -1;
  return mesh;
}

/* ──────────────────────── CLOUDS ──────────────────────── */
export function createCloud(x, y, z, scale) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff', roughness: 1,
    transparent: true, opacity: 0.82, flatShading: false
  });
  const blobs = [
    [0, 0, 0, 1.6], [-1.4, .15, .3, 1.15], [1.3, .1, -.25, 1.25],
    [-.5, .35, -.3, .95], [.6, .3, .45, 1.0], [.1, .2, -.5, .8]
  ];
  for (const [bx, by, bz, r] of blobs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), mat);
    m.position.set(bx, by, bz);
    m.scale.y = 0.5;
    group.add(m);
  }
  mergeParts(group,mat);
  group.position.set(x, y, z);
  group.scale.setScalar(scale);
  group.userData.baseX = x;
  group.userData.speed = 0.12 + Math.random() * 0.2;
  group.userData.drift = Math.random() * Math.PI * 2;
  return group;
}

export function createCloudField(parent) {
  const clouds = [];
  const spots = [
    [-28, 23, -32, 2.0], [18, 26, -38, 2.4], [38, 21, -22, 1.6],
    [-12, 28, -42, 2.1], [30, 24, 8, 1.8], [-38, 25, 6, 1.7],
    [6, 27, 28, 1.5], [-22, 22, 22, 2.0]
  ];
  for (const [x, y, z, s] of spots) {
    const c = createCloud(x, y, z, s);
    parent.add(c);
    clouds.push(c);
  }
  return clouds;
}

/* ──────────────────── GROUND DECORATIONS ──────────────────── */
export function createGroundDecor(parent) {
  const decor=new THREE.Group();decor.name='school-ground-detail';parent.add(decor);
  const grassMat = new THREE.MeshStandardMaterial({
    color: '#72b050', roughness: 0.9, side: THREE.DoubleSide
  });
  const tufts = [];

  for (let i = 0; i < 45; i++) {
    const gx = (Math.random() - 0.5) * 28;
    const gz = (Math.random() - 0.5) * 22;
    if (Math.abs(gz + 9) < 3.5 && Math.abs(gx) < 12) continue;
    if (Math.abs(gz - 9) < 2.5 && Math.abs(gx) < 4) continue;
    const tuft = new THREE.Group();
    tuft.position.set(gx, 0, gz);
    for (let b = 0; b < 3 + Math.floor(Math.random() * 3); b++) {
      const blade = new THREE.Mesh(
        new THREE.PlaneGeometry(0.05, 0.16 + Math.random() * 0.14), grassMat
      );
      blade.position.set(
        (Math.random() - 0.5) * 0.14,
        0.08 + Math.random() * 0.04,
        (Math.random() - 0.5) * 0.14
      );
      blade.rotation.y = Math.random() * Math.PI;
      blade.rotation.x = -0.15 + Math.random() * 0.1;
      tuft.add(blade);
    }
    mergeParts(tuft,grassMat);
    decor.add(tuft);
    tufts.push(tuft);
  }

  /* small flowers scattered on the ground */
  const flowerPalette = ['#f0a0b8', '#f5d76e', '#a8c8f0', '#ffa07a', '#d4a0f0', '#ff9ecf'];
  for (let i = 0; i < 25; i++) {
    const fx = (Math.random() - 0.5) * 26;
    const fz = (Math.random() - 0.5) * 20;
    if (Math.abs(fz + 9) < 4 && Math.abs(fx) < 12) continue;
    if (Math.abs(fz - 9) < 3 && Math.abs(fx) < 4) continue;
    const fc = flowerPalette[Math.floor(Math.random() * flowerPalette.length)];
    const stem = new THREE.Mesh(
      sharedCylinder(.018,.2,.012,4),
      new THREE.MeshStandardMaterial({ color: '#6a9a55' })
    );
    stem.position.set(fx, 0.1, fz);
    decor.add(stem);
    const petal = new THREE.Mesh(
      sharedSphere(.055,8,6),
      new THREE.MeshStandardMaterial({ color: fc, roughness: 0.6 })
    );
    petal.position.set(fx, 0.22, fz);
    petal.scale.y = 0.45;
    decor.add(petal);
    const center = new THREE.Mesh(
      sharedSphere(.025,6,4),
      new THREE.MeshStandardMaterial({ color: '#ffe066' })
    );
    center.position.set(fx, 0.235, fz);
    decor.add(center);
  }
  decor.userData.drawCallsSaved=batchStaticMeshes(decor,{exclude:node=>tufts.includes(node)});
  return tufts;
}

/* ──────────────────── FLOATING PARTICLES ──────────────────── */
export function createParticles(parent) {
  const count = 70;
  const positions = new Float32Array(count * 3);
  const velocities = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 38;
    positions[i * 3 + 1] = 1.2 + Math.random() * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 28;
    velocities.push({
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.5
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: '#fce8b0',
    size: 0.08,
    transparent: true,
    opacity: 0.45,
    sizeAttenuation: true,
    depthWrite: false
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData.velocities = velocities;
  parent.add(pts);
  return pts;
}

/* ──────────────────── BUTTERFLIES ──────────────────── */
export function createButterflies(parent) {
  const butterflies = [];
  const colors = ['#f0a0b8', '#a8c8f0', '#f5d76e', '#b8e0a0'];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const bc = colors[i % colors.length];
    const wingMat = new THREE.MeshStandardMaterial({
      color: bc, roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.85
    });
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(
        new THREE.CircleGeometry(0.12, 5),
        wingMat
      );
      wing.position.x = side * 0.06;
      wing.rotation.y = side * 0.4;
      g.add(wing);
    }
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.015, 0.15, 4),
      new THREE.MeshStandardMaterial({ color: '#333' })
    );
    body.rotation.x = Math.PI / 2;
    g.add(body);

    g.position.set(
      (Math.random() - 0.5) * 20,
      1.5 + Math.random() * 3,
      (Math.random() - 0.5) * 16
    );
    g.userData.basePos = g.position.clone();
    g.userData.phase = Math.random() * Math.PI * 2;
    g.userData.radius = 2 + Math.random() * 4;
    g.userData.speed = 0.3 + Math.random() * 0.4;
    parent.add(g);
    butterflies.push(g);
  }
  return butterflies;
}

/* ──────────────────── ANIMATE EVERYTHING ──────────────────── */
export function animateEnv(time, clouds, particles, grassTufts, butterflies) {
  const t = time * 0.001;

  /* clouds drift slowly across the sky */
  for (const c of clouds) {
    c.position.x = c.userData.baseX +
      Math.sin(t * c.userData.speed + c.userData.drift) * 14;
    c.position.y += Math.sin(t * 0.25 + c.userData.drift) * 0.0006;
  }

  /* particles float gently */
  if (particles) {
    const pos = particles.geometry.attributes.position;
    const vel = particles.userData.velocities;
    for (let i = 0; i < vel.length; i++) {
      const v = vel[i];
      pos.array[i * 3]     += Math.sin(t * v.speed + v.phase) * 0.004;
      pos.array[i * 3 + 1] += Math.sin(t * 0.7 + v.phase) * 0.002;
      pos.array[i * 3 + 2] += Math.cos(t * 0.5 + v.phase) * 0.003;
      if (pos.array[i * 3 + 1] > 11) pos.array[i * 3 + 1] = 1.2;
      if (pos.array[i * 3 + 1] < 0.3) pos.array[i * 3 + 1] = 8;
    }
    pos.needsUpdate = true;
  }

  /* grass sways in the breeze */
  for (const tuft of grassTufts) {
    tuft.rotation.z = Math.sin(t * 1.8 + tuft.position.x * 0.5) * 0.06;
  }

  /* butterflies flutter around */
  if (butterflies) {
    for (const b of butterflies) {
      const p = b.userData;
      b.position.x = p.basePos.x + Math.sin(t * p.speed + p.phase) * p.radius;
      b.position.y = p.basePos.y + Math.sin(t * p.speed * 1.3 + p.phase) * 0.8;
      b.position.z = p.basePos.z + Math.cos(t * p.speed * 0.7 + p.phase) * p.radius * 0.6;
      b.rotation.y = Math.atan2(
        Math.cos(t * p.speed + p.phase) * p.radius,
        -Math.sin(t * p.speed * 0.7 + p.phase) * p.radius * 0.6
      );
      // Wing flap
      if (b.children.length >= 2) {
        const flap = Math.sin(t * 12 + p.phase) * 0.7;
        b.children[0].rotation.y = -0.3 - flap;
        b.children[1].rotation.y = 0.3 + flap;
      }
    }
  }
}

