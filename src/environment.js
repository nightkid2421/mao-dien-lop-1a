import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { sharedSphere, sharedCylinder, schoolMaterial, batchStaticMeshes } from './graphics-assets.js';
import { applySquash, easeOutBack, easeOutCubic, easeInOutCubic, seg } from './pro-animator.js';

function mergeParts(group, material) {
  const parts = group.children.filter(p => p.isMesh);
  const geometries = parts.map(p => {
    p.updateMatrix();
    return p.geometry.clone().applyMatrix4(p.matrix);
  });
  const merged = mergeGeometries(geometries, false);
  group.clear();
  group.add(new THREE.Mesh(merged, material));
  for (const g of geometries) g.dispose();
}

/* ──────────────────────── SKY DOME ──────────────────────── */
export function createSkyDome(sunPosition = new THREE.Vector3(-17, 21, 15)) {
  const sky = new Sky();
  sky.name = 'daylight-atmosphere';
  sky.scale.setScalar(160);
  sky.renderOrder = -1;
  // Balance the analytic sky radiance with the school's art-directed sun.
  sky.material.fragmentShader = sky.material.fragmentShader.replace(
    'vec4( texColor, 1.0 )', 'vec4( texColor * 0.32, 1.0 )'
  );
  const uniforms = sky.material.uniforms;
  uniforms.sunPosition.value.copy(sunPosition);
  uniforms.turbidity.value = 2.2;
  uniforms.rayleigh.value = 1.35;
  uniforms.mieCoefficient.value = 0.0035;
  uniforms.mieDirectionalG.value = 0.84;
  uniforms.cloudScale.value = 0.00032;
  uniforms.cloudCoverage.value = 0.36;
  uniforms.cloudDensity.value = 0.56;
  uniforms.cloudElevation.value = 0.28;
  uniforms.cloudSpeed.value = 0.000008;
  return sky;
}

export function animateSky(sky, time) {
  sky.material.uniforms.time.value = time * 0.001;
}

/* ────────────── SEAMLESS COUNTRYSIDE HORIZON ────────────── */
export function createCountrysideHorizon(parent) {
  const world = new THREE.Group();
  world.name = 'countryside-horizon';
  parent.add(world);

  // Expansive sunlit meadow ground plane eliminating any floating-box edge into void
  const groundMat = schoolMaterial('#78985c', { surface: 'grass', roughness: 0.94 });
  const groundGeo = new THREE.PlaneGeometry(240, 180);
  const meadow = new THREE.Mesh(groundGeo, groundMat);
  meadow.rotation.x = -Math.PI / 2;
  meadow.position.set(18, -0.54, -4);
  meadow.receiveShadow = true;
  world.add(meadow);

  // Soft wide rolling countryside hills & distant green ridges framing the back & sides
  const hillGeo = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.48);
  const hillSpecs = [
    [-38, -42, 42, 4.6, 22, '#698f55'],
    [2, -46, 48, 5.4, 24, '#60874e'],
    [42, -44, 46, 5.0, 22, '#668c53'],
    [82, -40, 42, 5.2, 24, '#5e844d'],
    [-54, -10, 28, 3.4, 30, '#6e9359'],
    [90, -8, 30, 3.8, 32, '#678c53'],
    [18, -62, 68, 8.8, 28, '#779d70'],
    [66, -64, 62, 8.2, 26, '#7ba076'],
    [-30, -62, 60, 7.8, 26, '#799e73']
  ];
  const hillMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, metalness: 0 });
  const hills = new THREE.InstancedMesh(hillGeo, hillMat, hillSpecs.length);
  hills.name = 'countryside-hills';
  hills.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  hillSpecs.forEach(([x, z, sx, sy, sz, hex], i) => {
    dummy.position.set(x, -0.65, z);
    dummy.rotation.set(0, i * 0.4, 0);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    hills.setMatrixAt(i, dummy.matrix);
    hills.setColorAt(i, col.set(hex));
  });
  hills.instanceColor.needsUpdate = true;
  hills.computeBoundingSphere();
  world.add(hills);

  // Distant village tree groves & bamboo lines behind both schools (2 draw calls total!)
  const grovePositions = [];
  for (let i = 0; i < 42; i++) {
    const t = i / 41;
    const x = -28 + t * 102 + Math.sin(i * 4.7) * 2.2;
    const z = -19.5 - (i % 3) * 3.8 - Math.abs(Math.cos(i * 2.3)) * 2.5;
    const s = 0.95 + (i % 5) * 0.22;
    grovePositions.push([x, z, s, i]);
  }
  // Side hedgerow trees outside far left & right boundaries
  for (let i = 0; i < 12; i++) {
    grovePositions.push([-23 - (i % 2) * 3.5, -14 + i * 2.8, 0.9 + (i % 3) * 0.2, i + 50]);
    grovePositions.push([59 + (i % 2) * 3.5, -14 + i * 2.8, 0.95 + (i % 3) * 0.18, i + 70]);
  }

  // Frame the approach to both gates while keeping the crossings in view.
  for (let i = 0; i < 23; i++) {
    const x = -21 + i * 3.6;
    if (Math.abs(x) < 6 || Math.abs(x - 36) < 6) continue;
    grovePositions.push([x, 20 + Math.cos(i * 2), .9 + .15 * (i % 3), 90 + i]);
    grovePositions.push([x + 1.4, 24 + Math.sin(i), 1.25 + .13 * (i % 5), 120 + i]);
  }
  const trunkInst = new THREE.InstancedMesh(
    sharedCylinder(0.18, 2.2, 0.12, 8),
    schoolMaterial('#6b4f35', { roughness: 0.92 }),
    grovePositions.length
  );
  trunkInst.name = 'distant-grove-trunks';
  const crownGeo = new THREE.IcosahedronGeometry(1.45, 1);
  const crownInst = new THREE.InstancedMesh(
    crownGeo,
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, flatShading: false }),
    grovePositions.length
  );
  crownInst.name = 'distant-grove-crowns';
  crownInst.castShadow = false;
  crownInst.receiveShadow = true;

  const crownPalette = ['#4b7c46', '#5a8c4e', '#3f6e44', '#699754', '#528047'];
  grovePositions.forEach(([x, z, s, seed], i) => {
    dummy.position.set(x, 0.55 * s, z);
    dummy.rotation.set(0, seed * 0.7, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(x, 2.35 * s, z);
    dummy.scale.set(s * 1.12, s * (0.85 + (seed % 3) * 0.14), s * 1.08);
    dummy.updateMatrix();
    crownInst.setMatrixAt(i, dummy.matrix);
    crownInst.setColorAt(i, col.set(crownPalette[seed % crownPalette.length]));
  });
  crownInst.instanceColor.needsUpdate = true;
  trunkInst.computeBoundingSphere();
  crownInst.computeBoundingSphere();
  world.add(trunkInst, crownInst);

  // Subtle paved countryside avenue apron in front of both gates (z = 11..16)
  const roadMat = schoolMaterial('#b9b4a6', { surface: 'paving', roughness: 0.92 });
  const road = new THREE.Mesh(new THREE.BoxGeometry(116, 0.08, 4.8), roadMat);
  road.position.set(18, -0.09, 12.2);
  road.receiveShadow = true;
  world.add(road);

  // Crisp white dashed center lane lines along the village avenue (1 instanced draw call)
  const dashCount = 24;
  const dashMesh = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1.9, 0.14),
    new THREE.MeshStandardMaterial({ color: '#f6f2e4', roughness: 0.8 }),
    dashCount
  );
  dashMesh.receiveShadow = true;
  for (let i = 0; i < dashCount; i++) {
    dummy.position.set(-22 + i * 3.6, -0.04, 12.2);
    dummy.rotation.set(-Math.PI / 2, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    dashMesh.setMatrixAt(i, dummy.matrix);
  }
  dashMesh.computeBoundingSphere();
  world.add(dashMesh);

  return world;
}

/* ──────────────────── STYLIZED 3D CLOUDS ──────────────────── */
export function createClouds(parent) {
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#fffdf8',
    roughness: 0.92,
    metalness: 0,
    transparent: true,
    opacity: 0.88
  });

  const specs = [
    [-22, 24, -28, 1.35, 0.08, 0.2],
    [10, 26, -34, 1.55, 0.06, 1.7],
    [42, 25, -30, 1.40, 0.07, 3.1],
    [-8, 28, -46, 1.80, 0.05, 4.4],
    [26, 27, -48, 1.65, 0.055, 5.2]
  ];

  for (const [x, y, z, scale, speed, drift] of specs) {
    const g = new THREE.Group();
    const puffs = [
      [0, 0, 0, 2.2, 1.25, 1.4],
      [-1.8, -0.25, 0.2, 1.5, 0.95, 1.1],
      [1.9, -0.2, -0.1, 1.65, 1.0, 1.2],
      [0.7, 0.55, -0.2, 1.35, 0.9, 1.05],
      [-0.85, 0.4, 0.15, 1.2, 0.85, 1.0]
    ];
    for (const [px, py, pz, sx, sy, sz] of puffs) {
      const m = new THREE.Mesh(sharedSphere(1, 12, 8), cloudMat);
      m.position.set(px, py, pz);
      m.scale.set(sx, sy, sz);
      g.add(m);
    }
    mergeParts(g, cloudMat);
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    g.userData = { baseX: x, baseY: y, speed, drift };
    parent.add(g);
    clouds.push(g);
  }
  return clouds;
}

/* ──────────────── VOLUMETRIC-STYLE SUNBEAMS ──────────────── */
let sunbeamTexture;
function getSunbeamTexture() {
  if (sunbeamTexture) return sunbeamTexture;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(255, 246, 206, 0.0)');
  g.addColorStop(0.18, 'rgba(255, 244, 198, 0.65)');
  g.addColorStop(0.65, 'rgba(255, 238, 178, 0.28)');
  g.addColorStop(1, 'rgba(255, 234, 168, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 256);

  // Soft horizontal feathering so beam edges never look hard
  ctx.globalCompositeOperation = 'destination-in';
  const h = ctx.createLinearGradient(0, 0, 128, 0);
  h.addColorStop(0, 'rgba(255,255,255,0)');
  h.addColorStop(0.28, 'rgba(255,255,255,1)');
  h.addColorStop(0.72, 'rgba(255,255,255,1)');
  h.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = h;
  ctx.fillRect(0, 0, 128, 256);

  sunbeamTexture = new THREE.CanvasTexture(c);
  sunbeamTexture.colorSpace = THREE.SRGBColorSpace;
  return sunbeamTexture;
}

export function createSunbeams(parent, specs) {
  const group = new THREE.Group();
  group.name = 'sunlight-shafts';
  const tex = getSunbeamTexture();
  for (const [x, y, z, w, h, rotX, rotY, rotZ, opacity = 0.13] of specs) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#fff3c4',
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    beam.position.set(x, y, z);
    beam.rotation.set(rotX, rotY, rotZ);
    beam.userData.moodRole = 'sunbeam';
    beam.renderOrder = 3;
    group.add(beam);
  }
  parent.add(group);
  return group;
}

/* ──────────────────── GROUND DECORATIONS ──────────────────── */
export function createGroundDecor(parent) {
  const decor = new THREE.Group();
  decor.name = 'school-ground-detail';
  parent.add(decor);
  const grassMat = new THREE.MeshStandardMaterial({
    color: '#5f8b46',
    roughness: 0.92,
    side: THREE.DoubleSide
  });

  // Single merged 4-blade tuft geometry rendered in 1 InstancedMesh draw call!
  const bladeParts = [];
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.PlaneGeometry(0.06, 0.22 + (b % 2) * 0.08);
    blade.rotateX(-0.14);
    blade.rotateY((b * Math.PI) / 4);
    blade.translate(Math.cos(b * 1.6) * 0.04, 0.11, Math.sin(b * 1.6) * 0.04);
    bladeParts.push(blade);
  }
  const tuftGeo = mergeGeometries(bladeParts, false);
  bladeParts.forEach(g => g.dispose());

  const tuftPositions = [];
  for (let i = 0; i < 60; i++) {
    const gx = (Math.random() - 0.5) * 38;
    const gz = (Math.random() - 0.5) * 28;
    if (Math.abs(gx) < 13.3 && Math.abs(gz) < 10.8) continue;
    if (Math.abs(gz - 9) < 2.5 && Math.abs(gx) < 4) continue;
    tuftPositions.push({ x: gx, z: gz, rotY: Math.random() * Math.PI, scale: 0.8 + Math.random() * 0.5 });
  }
  const tuftInst = new THREE.InstancedMesh(tuftGeo, grassMat, tuftPositions.length);
  tuftInst.name = 'instanced-grass-tufts';
  const dummy = new THREE.Object3D();
  tuftPositions.forEach((p, idx) => {
    dummy.position.set(p.x, 0, p.z);
    dummy.rotation.set(0, p.rotY, 0);
    dummy.scale.setScalar(p.scale);
    dummy.updateMatrix();
    tuftInst.setMatrixAt(idx, dummy.matrix);
  });
  tuftInst.computeBoundingSphere();
  tuftInst.userData.tuftPositions = tuftPositions;
  decor.add(tuftInst);

  /* small vibrant flowers scattered on the lawn */
  const flowerPalette = ['#ff8fb1', '#ffd95a', '#9ad0ff', '#ff9b71', '#d8a8ff', '#ff7aa8'];
  for (let i = 0; i < 30; i++) {
    const fx = (Math.random() - 0.5) * 38;
    const fz = (Math.random() - 0.5) * 28;
    if (Math.abs(fx) < 13.3 && Math.abs(fz) < 10.8) continue;
    if (Math.abs(fz - 9) < 3 && Math.abs(fx) < 4) continue;
    const fc = flowerPalette[Math.floor(Math.random() * flowerPalette.length)];
    const stem = new THREE.Mesh(
      sharedCylinder(0.018, 0.2, 0.012, 4),
      new THREE.MeshStandardMaterial({ color: '#5d9349' })
    );
    stem.position.set(fx, 0.1, fz);
    decor.add(stem);
    const petal = new THREE.Mesh(
      sharedSphere(0.06, 8, 6),
      new THREE.MeshStandardMaterial({ color: fc, roughness: 0.55 })
    );
    petal.position.set(fx, 0.22, fz);
    petal.scale.y = 0.45;
    decor.add(petal);
    const center = new THREE.Mesh(
      sharedSphere(0.026, 6, 4),
      new THREE.MeshStandardMaterial({ color: '#ffe066' })
    );
    center.position.set(fx, 0.235, fz);
    decor.add(center);
  }
  decor.userData.drawCallsSaved = batchStaticMeshes(decor, { exclude: node => node === tuftInst });
  return [tuftInst];
}

/* ────────────── FLOATING GOLDEN BOKEH MOTES ────────────── */
let moteTexture;
function getMoteTexture() {
  if (moteTexture) return moteTexture;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255, 250, 215, 1)');
  g.addColorStop(0.35, 'rgba(255, 232, 165, 0.72)');
  g.addColorStop(1, 'rgba(255, 224, 140, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  moteTexture = new THREE.CanvasTexture(c);
  moteTexture.colorSpace = THREE.SRGBColorSpace;
  return moteTexture;
}

export function createParticles(parent) {
  const count = 90;
  const positions = new Float32Array(count * 3);
  const velocities = [];
  for (let i = 0; i < count; i++) {
    positions[i * 3] = -14 + Math.random() * 64;
    positions[i * 3 + 1] = 1.0 + Math.random() * 7.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 26;
    velocities.push({
      phase: Math.random() * Math.PI * 2,
      speed: 0.38 + Math.random() * 0.55
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: '#fff1b8',
    map: getMoteTexture(),
    size: 0.24,
    transparent: true,
    opacity: 0.62,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const pts = new THREE.Points(geo, mat);
  pts.userData.velocities = velocities;
  parent.add(pts);
  return pts;
}

/* ──────────────────── BUTTERFLIES ──────────────────── */
export function createButterflies(parent) {
  const butterflies = [];
  const colors = ['#ff85a8', '#7cc7ff', '#ffd859', '#9be884', '#ffa463', '#d49eff'];
  for (let i = 0; i < 6; i++) {
    const g = new THREE.Group();
    const bc = colors[i % colors.length];
    const wingMat = new THREE.MeshStandardMaterial({
      color: bc,
      emissive: bc,
      emissiveIntensity: 0.14,
      roughness: 0.45,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92
    });
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.CircleGeometry(0.13, 6), wingMat);
      wing.position.x = side * 0.065;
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

/* ──────────────── POINCIANA PETALS (HOA PHƯỢNG) ──────────────── */
export function createPetals(parent) {
  const count = 40;
  const petalGeo = new THREE.PlaneGeometry(0.13, 0.09);
  const mat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    side: THREE.DoubleSide,
    roughness: 0.72,
    transparent: true,
    opacity: 0.92
  });
  const inst = new THREE.InstancedMesh(petalGeo, mat, count);
  inst.name = 'poinciana-petals';
  const colors = ['#ef233c', '#ff4d4d', '#f25c54', '#ff7b3b', '#d90429'].map(c => new THREE.Color(c));
  const data = [];
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const item = {
      x: (Math.random() - 0.5) * 26,
      y: 1.5 + Math.random() * 5.5,
      z: (Math.random() - 0.5) * 22,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      rz: Math.random() * Math.PI,
      driftX: 0.004 + Math.random() * 0.006,
      fallSpeed: 0.4 + Math.random() * 0.45,
      swaySpeed: 1.6 + Math.random() * 2.0,
      swayDist: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2
    };
    data.push(item);
    dummy.position.set(item.x, item.y, item.z);
    dummy.rotation.set(item.rx, item.ry, item.rz);
    dummy.updateMatrix();
    inst.setMatrixAt(i, dummy.matrix);
    inst.setColorAt(i, colors[i % colors.length]);
  }
  inst.instanceColor.needsUpdate = true;
  inst.userData.petalData = data;
  parent.add(inst);
  return [inst];
}

/* ──────────────── WHITE PIGEONS (CHIM BỒ CÂU TRẮNG) ──────────────── */
export function createPigeons(parent) {
  const pigeons = [];
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.62 });
  const beakMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.55 });
  const feetMat = new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.78 });

  const spawns = [
    { x: 3.5, y: 7.78, z: -9.2, onRoof: true },
    { x: -3.8, y: 0.12, z: 0.8, onRoof: false },
    { x: 2.2, y: 0.12, z: -1.6, onRoof: false }
  ];

  for (let i = 0; i < spawns.length; i++) {
    const sp = spawns[i];
    const pigeon = new THREE.Group();
    pigeon.name = `pigeon-${i}`;
    pigeon.position.set(sp.x, sp.y, sp.z);

    const body = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 8), whiteMat);
    body.rotation.x = Math.PI / 2 + 0.25;
    body.position.y = 0.12;
    pigeon.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), whiteMat);
    head.position.set(0, 0.23, 0.11);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.065, 4), beakMat);
    beak.rotation.x = -Math.PI / 2;
    beak.position.set(0, 0.23, 0.19);
    pigeon.add(head, beak);

    const wingGeo = new THREE.BoxGeometry(0.02, 0.13, 0.24);
    const wingL = new THREE.Mesh(wingGeo, whiteMat);
    wingL.position.set(0.1, 0.13, -0.02);
    wingL.rotation.y = 0.15;
    const wingR = new THREE.Mesh(wingGeo, whiteMat);
    wingR.position.set(-0.1, 0.13, -0.02);
    wingR.rotation.y = -0.15;
    pigeon.add(wingL, wingR);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.15), whiteMat);
    tail.position.set(0, 0.14, -0.2);
    tail.rotation.x = -0.25;
    pigeon.add(tail);

    for (const sx of [-0.045, 0.045]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.07, 4), feetMat);
      foot.position.set(sx, 0.035, 0);
      pigeon.add(foot);
    }

    pigeon.userData = {
      basePos: pigeon.position.clone(),
      wingL,
      wingR,
      head,
      onRoof: sp.onRoof,
      state: 'idle',
      flightTime: 0,
      phase: i * 1.8
    };

    parent.add(pigeon);
    pigeons.push(pigeon);
  }
  return pigeons;
}

/* ──────────────────── ANIMATE EVERYTHING ──────────────────── */
export function animateEnv(time, clouds, particles, grassTufts, butterflies, petals = [], pigeons = [], playerPos = null) {
  const t = time * 0.001;

  /* clouds drift slowly across the sky */
  for (const c of clouds) {
    c.position.x = c.userData.baseX + Math.sin(t * c.userData.speed + c.userData.drift) * 14;
    c.position.y = (c.userData.baseY ?? c.position.y) + Math.sin(t * 0.25 + c.userData.drift) * 0.35;
  }

  /* particles float gently */
  if (particles) {
    const pos = particles.geometry.attributes.position;
    const vel = particles.userData.velocities;
    for (let i = 0; i < vel.length; i++) {
      const v = vel[i];
      pos.array[i * 3] += Math.sin(t * v.speed + v.phase) * 0.004;
      pos.array[i * 3 + 1] += Math.sin(t * 0.7 + v.phase) * 0.0025;
      pos.array[i * 3 + 2] += Math.cos(t * 0.5 + v.phase) * 0.003;
      if (pos.array[i * 3 + 1] > 10.5) pos.array[i * 3 + 1] = 1.0;
      if (pos.array[i * 3 + 1] < 0.3) pos.array[i * 3 + 1] = 8.0;
    }
    pos.needsUpdate = true;
  }

  /* grass sways in the breeze */
  const animDummy = new THREE.Object3D();
  for (const tuft of grassTufts) {
    if (tuft.isInstancedMesh && tuft.userData.tuftPositions) {
      const items = tuft.userData.tuftPositions;
      for (let i = 0; i < items.length; i++) {
        const p = items[i];
        animDummy.position.set(p.x, 0, p.z);
        animDummy.rotation.set(0, p.rotY, Math.sin(t * 1.8 + p.x * 0.5) * 0.07);
        animDummy.scale.setScalar(p.scale);
        animDummy.updateMatrix();
        tuft.setMatrixAt(i, animDummy.matrix);
      }
      tuft.instanceMatrix.needsUpdate = true;
    } else {
      tuft.rotation.z = Math.sin(t * 1.8 + tuft.position.x * 0.5) * 0.07;
    }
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
      if (b.children.length >= 2) {
        const flap = Math.sin(t * 12 + p.phase) * 0.7;
        b.children[0].rotation.y = -0.3 - flap;
        b.children[1].rotation.y = 0.3 + flap;
      }
    }
  }

  /* Poinciana petals floating across the yard */
  for (const p of petals) {
    if (p.isInstancedMesh && p.userData.petalData) {
      const items = p.userData.petalData;
      for (let i = 0; i < items.length; i++) {
        const d = items[i];
        d.y -= d.fallSpeed * 0.018;
        d.x += Math.sin(t * d.swaySpeed + d.phase) * d.swayDist + d.driftX;
        d.z += Math.cos(t * d.swaySpeed * 0.7 + d.phase) * 0.006;
        d.rx += 0.016;
        d.ry += 0.012;
        d.rz = Math.sin(t * 2.2 + d.phase) * 0.45;
        if (d.y < 0.04) {
          d.y = 5.2 + Math.random() * 3.0;
          d.x = (Math.random() - 0.5) * 24;
          d.z = (Math.random() - 0.5) * 18;
        }
        animDummy.position.set(d.x, d.y, d.z);
        animDummy.rotation.set(d.rx, d.ry, d.rz);
        animDummy.scale.set(1, 1, 1);
        animDummy.updateMatrix();
        p.setMatrixAt(i, animDummy.matrix);
      }
      p.instanceMatrix.needsUpdate = true;
    } else {
      p.position.y -= p.userData.fallSpeed * 0.018;
      p.position.x += Math.sin(t * p.userData.swaySpeed + p.userData.phase) * p.userData.swayDist + p.userData.driftX;
      p.position.z += Math.cos(t * p.userData.swaySpeed * 0.7 + p.userData.phase) * 0.006;
      p.rotation.x += 0.016;
      p.rotation.y += 0.012;
      p.rotation.z = Math.sin(t * 2.2 + p.userData.phase) * 0.45;
      if (p.position.y < 0.04) {
        p.position.y = 5.2 + Math.random() * 3.0;
        p.position.x = (Math.random() - 0.5) * 24;
        p.position.z = (Math.random() - 0.5) * 18;
      }
    }
  }

  /* Pigeons pecking, anticipating takeoff, arcing, and settling with squash & stretch */
  for (const pig of pigeons) {
    const ud = pig.userData;
    if (ud.state === 'idle') {
      // Rhythmic curious peck with soft hold (never constant robotic sine)
      const peckCycle = (t * 0.9 + ud.phase) % 2.4;
      const peck = seg(peckCycle, 0, 0.22, easeOutCubic) * (1 - seg(peckCycle, 0.22, 0.48, easeInOutCubic));
      ud.head.rotation.x = peck * 0.42;
      ud.wingL.rotation.z = 0;
      ud.wingR.rotation.z = 0;
      // Settle bounce after landing
      if (ud.settleTime > 0) {
        ud.settleTime = Math.max(0, ud.settleTime - 0.04);
        const s = 1 - Math.sin(ud.settleTime * Math.PI * 2) * ud.settleTime * 0.22;
        applySquash(pig, s);
      } else {
        pig.scale.set(1, 1, 1);
      }
      if (!ud.onRoof && playerPos) {
        const dist = pig.position.distanceTo(playerPos);
        if (dist < 3.2) {
          ud.state = 'flying';
          ud.flightTime = 0;
        }
      }
    } else if (ud.state === 'flying') {
      ud.flightTime += 0.024;
      const progress = Math.min(1, ud.flightTime / 2.4);
      if (progress < 0.12) {
        // Anticipation crouch before liftoff (pro-3d-animator §5)
        const c = seg(progress, 0, 0.12, easeInOutCubic);
        applySquash(pig, 1 - c * 0.24);
        ud.wingL.rotation.z = 0.25 * c;
        ud.wingR.rotation.z = -0.25 * c;
      } else {
        const flyP = (progress - 0.12) / 0.88;
        const arcY = Math.sin(flyP * Math.PI);
        const flap = Math.sin(t * 36) * 0.92;
        ud.wingL.rotation.z = flap;
        ud.wingR.rotation.z = -flap;
        pig.position.y = ud.basePos.y + arcY * 1.85;
        pig.position.x = ud.basePos.x + Math.sin(flyP * Math.PI * 2) * 1.35;
        pig.position.z = ud.basePos.z + (1 - Math.cos(flyP * Math.PI * 2)) * 0.88;
        pig.rotation.y = Math.atan2(
          Math.cos(flyP * Math.PI * 2) * 1.35,
          Math.sin(flyP * Math.PI * 2) * 0.88
        );
        // Stretch on takeoff rise, ease to neutral at apex
        const stretch = 1 + (1 - Math.abs(flyP - 0.18) * 2.2) * 0.14;
        applySquash(pig, Math.max(0.95, stretch));
      }
      if (progress >= 1) {
        ud.state = 'idle';
        ud.settleTime = 1.0; // trigger landing squash + settle overshoot
        pig.position.copy(ud.basePos);
        pig.rotation.y = 0;
        applySquash(pig, 0.78);
      }
    }
  }
}
