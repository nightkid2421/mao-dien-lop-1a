import * as THREE from 'three';
import {Sky} from 'three/addons/objects/Sky.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {sharedSphere,sharedCylinder,batchStaticMeshes} from './graphics-assets.js';
function mergeParts(group,material){const parts=group.children.filter(p=>p.isMesh),geometries=parts.map(p=>{p.updateMatrix();return p.geometry.clone().applyMatrix4(p.matrix);});const merged=mergeGeometries(geometries,false);group.clear();group.add(new THREE.Mesh(merged,material));for(const g of geometries)g.dispose();}

/* ──────────────────────── SKY DOME ──────────────────────── */
export function createSkyDome(sunPosition = new THREE.Vector3(-16, 22, 14)) {
  const sky = new Sky();
  sky.name = 'daylight-atmosphere';
  sky.scale.setScalar(140);
  sky.renderOrder = -1;
  // Balance the analytic sky radiance with the school's art-directed sun.
  sky.material.fragmentShader = sky.material.fragmentShader.replace(
    'vec4( texColor, 1.0 )', 'vec4( texColor * 0.28, 1.0 )'
  );
  const uniforms = sky.material.uniforms;
  uniforms.sunPosition.value.copy(sunPosition);
  uniforms.turbidity.value = 2.8;
  uniforms.rayleigh.value = 1.5;
  uniforms.mieCoefficient.value = .003;
  uniforms.mieDirectionalG.value = .85;
  uniforms.cloudScale.value = .00032;
  uniforms.cloudCoverage.value = .38;
  uniforms.cloudDensity.value = .55;
  uniforms.cloudElevation.value = .25;
  uniforms.cloudSpeed.value = .000006;
  return sky;
}

export function animateSky(sky, time) {
  sky.material.uniforms.time.value = time * .001;
}

/* ──────────────────── GROUND DECORATIONS ──────────────────── */
export function createGroundDecor(parent) {
  const decor=new THREE.Group();decor.name='school-ground-detail';parent.add(decor);
  const grassMat = new THREE.MeshStandardMaterial({
    color: '#6b8c52', roughness: 0.95, side: THREE.DoubleSide
  });
  const tufts = [];

  for (let i = 0; i < 45; i++) {
    const gx = (Math.random() - 0.5) * 36;
    const gz = (Math.random() - 0.5) * 28;
    if (Math.abs(gx) < 13.3 && Math.abs(gz) < 10.8) continue;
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
    const fx = (Math.random() - 0.5) * 36;
    const fz = (Math.random() - 0.5) * 28;
    if (Math.abs(fx) < 13.3 && Math.abs(fz) < 10.8) continue;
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

/* ──────────────── POINCIANA PETALS (HOA PHƯỢNG) ──────────────── */
export function createPetals(parent) {
  const petals = [];
  const petalGeo = new THREE.PlaneGeometry(0.12, 0.08);
  const colors = ['#e63946', '#f25c54', '#e76f51', '#f4a261', '#d90429'];
  for (let i = 0; i < 36; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: colors[i % colors.length],
      side: THREE.DoubleSide,
      roughness: 0.8,
      transparent: true,
      opacity: 0.88
    });
    const p = new THREE.Mesh(petalGeo, mat);
    p.position.set(
      (Math.random() - 0.5) * 26,
      1.5 + Math.random() * 5.5,
      (Math.random() - 0.5) * 22
    );
    p.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    p.userData = {
      driftX: 0.004 + Math.random() * 0.006,
      fallSpeed: 0.4 + Math.random() * 0.45,
      swaySpeed: 1.6 + Math.random() * 2.0,
      swayDist: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2
    };
    parent.add(p);
    petals.push(p);
  }
  return petals;
}

/* ──────────────── WHITE PIGEONS (CHIM BỒ CÂU TRẮNG) ──────────────── */
export function createPigeons(parent) {
  const pigeons = [];
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.7 });
  const beakMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.6 });
  const feetMat = new THREE.MeshStandardMaterial({ color: '#e11d48', roughness: 0.8 });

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

    const body = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 6), whiteMat);
    body.rotation.x = Math.PI / 2 + 0.25;
    body.position.y = 0.12;
    pigeon.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), whiteMat);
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

  /* Poinciana petals floating across the yard */
  for (const p of petals) {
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

  /* Pigeons pecking and fluttering */
  for (const pig of pigeons) {
    const ud = pig.userData;
    if (ud.state === 'idle') {
      ud.head.rotation.x = Math.sin(t * 6.5 + ud.phase) * 0.28;
      ud.wingL.rotation.z = 0;
      ud.wingR.rotation.z = 0;
      if (!ud.onRoof && playerPos) {
        const dist = pig.position.distanceTo(playerPos);
        if (dist < 3.2) {
          ud.state = 'flying';
          ud.flightTime = 0;
        }
      }
    } else if (ud.state === 'flying') {
      ud.flightTime += 0.024;
      const progress = ud.flightTime / 2.2;
      const flap = Math.sin(t * 34) * 0.85;
      ud.wingL.rotation.z = flap;
      ud.wingR.rotation.z = -flap;
      pig.position.y = ud.basePos.y + Math.sin(progress * Math.PI) * 1.6;
      pig.position.x = ud.basePos.x + Math.sin(progress * Math.PI * 2) * 1.2;
      pig.position.z = ud.basePos.z + (1 - Math.cos(progress * Math.PI * 2)) * 0.8;
      if (progress >= 1) {
        ud.state = 'idle';
        pig.position.copy(ud.basePos);
      }
    }
  }
}

