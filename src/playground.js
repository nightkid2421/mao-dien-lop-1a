import * as THREE from 'three';
import {detailedBox,schoolMaterial,batchStaticMeshes} from './graphics-assets.js';
import {benchLayout, getPlaygroundSlot, rideCenters} from './playground-state.js';
import {rideAngles} from './ride-motion.js';

// Scene geometry and avatar poses; claims and shared occupancy belong to presence.
export function buildPlayground(parent, makeLabel) {
  const group = new THREE.Group();
  group.name = 'school-playground';
  parent.add(group);
  const materials = new Map();
  const slots = new Map();
  const hitTargets = [];
  const cube = detailedBox(1,1,1);
  const tube = new THREE.CylinderGeometry(1, 1, 1, 16);
  const sphereGeo = new THREE.SphereGeometry(1, 16, 12);

  function getMat(color, roughness = 0.65, metalness = 0.05) {
    if (!materials.has(color)) {
      materials.set(color, schoolMaterial(color, {
        roughness,
        metalness,
        surface: ['#e3e7dc','#a4afa5','#c5ccc1'].includes(color)?'plaster':undefined
      }));
    }
    return materials.get(color);
  }

  function mesh(geometry, color, x, y, z, sx, sy, sz, roughness = 0.65, metalness = 0.05) {
    const part = new THREE.Mesh(geometry, getMat(color, roughness, metalness));
    part.position.set(x, y, z);
    part.scale.set(sx, sy, sz);
    part.castShadow = part.receiveShadow = true;
    return part;
  }
  function box(owner, w, h, d, color, x, y, z, roughness = 0.65, metalness = 0.05) {
    const part = mesh(cube, color, x, y, z, w, h, d, roughness, metalness);
    owner.add(part);
    return part;
  }
  function bar(owner, from, to, radius, color, metalness = 0.25) {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
    const direction = b.clone().sub(a);
    const center = a.clone().add(b).multiplyScalar(.5);
    const part = mesh(tube, color, center.x, center.y, center.z, radius, direction.length(), radius, 0.45, metalness);
    part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    owner.add(part);
    return part;
  }
  function at(name, x, z, rotation = 0) {
    const item = new THREE.Group();
    item.name = name;
    item.position.set(x, 0, z);
    item.rotation.y = rotation;
    group.add(item);
    return item;
  }
  function addSlot(owner, id, x, y, z, rotation = 0) {
    const anchor = new THREE.Object3D();
    anchor.name = id;
    anchor.position.set(x, y, z);
    anchor.rotation.y = rotation;
    owner.add(anchor);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(.95, .55, .85),
      new THREE.MeshBasicMaterial({transparent: true, opacity: 0, depthWrite: false}));
    hit.position.set(x, y + .46, z);
    hit.userData.activitySlot = id;
    owner.add(hit);
    slots.set(id, {...getPlaygroundSlot(id), anchor, hit});
    hitTargets.push(hit);
  }

  // ============================================================
  // 1. XÍCH ĐU ĐÔI CAO CẤP (HIGH-FIDELITY DOUBLE SWINGS)
  // ============================================================
  const swings = at('double-swing', rideCenters.swing.x, rideCenters.swing.z);
  // Protective soft-fall rubber tile mat under the swings (thảm cao su giảm chấn)
  box(swings, 4.9, .08, 4.0, '#3f6257', 0, .04, 0, 0.9, 0);
  box(swings, 5.1, .03, 4.2, '#d4a373', 0, .015, 0, 0.85, 0); // Bevel border

  for (const x of [-1.95, 1.95]) {
    for (const z of [-.95, .95]) {
      // Sturdy primary A-frame columns
      bar(swings, [x, .12, z], [x, 3.05, 0], .08, '#f59e0b', 0.15); // Warm golden amber
      // Column base pedestals with cast-iron brackets
      box(swings, .36, .14, .36, '#475569', x, .12, z, 0.5, 0.3);
      box(swings, .42, .04, .42, '#334155', x, .02, z, 0.5, 0.3);
    }
    // Lateral reinforcement crossbar
    bar(swings, [x, 1.25, -.62], [x, 1.25, .62], .05, '#059669', 0.2);
    // Gusset plates connecting A-frame apex
    box(swings, .06, .35, .55, '#059669', x, 2.92, 0, 0.4, 0.2);
  }
  // Heavy-duty overhead crossbar
  bar(swings, [-2.2, 3.05, 0], [2.2, 3.05, 0], .11, '#059669', 0.25);
  // End safety caps
  for (const sx of [-2.22, 2.22]) {
    const cap = mesh(sphereGeo, '#f59e0b', sx, 3.05, 0, .14, .14, .14, 0.4, 0.2);
    swings.add(cap);
  }

  const swingPivots = [];
  for (const [index, x] of [-.95, .95].entries()) {
    const pivot = new THREE.Group();
    pivot.name = `swing-seat-${index + 1}`;
    pivot.position.set(x, 3, 0);
    swings.add(pivot);

    // Industrial suspension bearing brackets
    for (const side of [-1, 1]) {
      box(pivot, .08, .12, .14, '#1e293b', side * .36, .02, 0, 0.4, 0.4);
      // Dual suspension link chains with metallic luster
      bar(pivot, [side * .36, 0, 0], [side * .36, -2.25, -.20], .022, '#94a3b8', 0.6);
      bar(pivot, [side * .36, 0, 0], [side * .36, -2.25, .20], .022, '#94a3b8', 0.6);
    }
    // Ergonomic curved safety bucket seat (ghế ngồi đúc bo tròn)
    const seatCol = index ? '#ec4899' : '#38bdf8'; // Cheerful pink and sky blue
    box(pivot, .92, .12, .58, seatCol, 0, -2.25, 0, 0.45, 0.05);
    // Ergonomic side safety lips
    box(pivot, .08, .16, .56, '#f8fafc', -.44, -2.18, 0, 0.4, 0.1);
    box(pivot, .08, .16, .56, '#f8fafc', .44, -2.18, 0, 0.4, 0.1);
    // Back support curve
    box(pivot, .92, .24, .08, seatCol, 0, -2.14, -.26, 0.45, 0.05);

    swingPivots.push(pivot);
    addSlot(pivot, `swing-${index + 1}`, 0, -2.25 + .06 - .48, 0);
  }
  makeLabel(swings, 'GÓC VUI CHƠI', 0, 3.12, .14, 2.8, .36, '#059669', '#fef08a', 52);

  // ============================================================
  // 2. BẬP BÊNH ĐÔI CHỐNG VA ĐẬP (HIGH-FIDELITY ERGONOMIC SEESAW)
  // ============================================================
  const seesaw = at('seesaw', rideCenters.seesaw.x, rideCenters.seesaw.z, -.18);
  // Sand safety foundation pad
  box(seesaw, 5.0, .06, 2.4, '#e2cb9b', 0, .04, 0, 0.95, 0);
  box(seesaw, 5.2, .03, 2.6, '#b49168', 0, .015, 0, 0.9, 0);

  // Heavy steel fulcrum base & support cone with industrial pivot
  const support = new THREE.Mesh(new THREE.ConeGeometry(.48, .76, 16), getMat('#059669', 0.5, 0.2));
  support.position.y = .42;
  support.rotation.y = Math.PI / 2;
  support.castShadow = true;
  seesaw.add(support);
  // Heavy axle spindle & bearing housing
  bar(seesaw, [0, .78, -.44], [0, .78, .44], .11, '#1e293b', 0.5);
  box(seesaw, .28, .26, .32, '#f59e0b', 0, .78, 0, 0.4, 0.2);

  const rocker = new THREE.Group();
  rocker.name = 'seesaw-beam';
  rocker.position.y = .8;
  seesaw.add(rocker);
  // Main rocker beam: vibrant sunshine yellow with rounded safety edge
  box(rocker, 3.8, .16, .26, '#f59e0b', 0, 0, 0, 0.4, 0.1);
  box(rocker, 3.82, .04, .28, '#d97706', 0, .06, 0, 0.4, 0.1);

  for (const side of [-1, 1]) {
    // Molded ergonomic seat in playful contrasting colors
    const seatColor = side < 0 ? '#ef4444' : '#0284c7';
    box(rocker, .72, .14, .72, seatColor, side * 1.5, .13, 0, 0.4, 0.05);
    // Rounded safety backrest
    box(rocker, .12, .24, .68, seatColor, side * 1.82, .22, 0, 0.4, 0.05);
    // Dual safety grab handles with ergonomic grips
    bar(rocker, [side * 1.05, .08, 0], [side * 1.05, .62, 0], .04, '#10b981', 0.3);
    bar(rocker, [side * 1.05, .62, -.24], [side * 1.05, .62, .24], .045, '#10b981', 0.3);
    // Handle grip ends in soft rubber
    for (const hz of [-.24, .24]) {
      const grip = mesh(sphereGeo, '#1e293b', side * 1.05, .62, hz, .06, .06, .06, 0.8, 0);
      rocker.add(grip);
    }
    // Rubber impact bumper tires under both ends on the ground (lốp cao su giảm chấn)
    box(seesaw, .58, .18, .58, '#1e293b', side * 1.5, .14, 0, 0.95, 0);
    box(seesaw, .42, .08, .42, '#0f172a', side * 1.5, .20, 0, 0.95, 0);
    // Seat slot for player occupancy
    addSlot(rocker, `seesaw-${side < 0 ? 1 : 2}`, side * 1.5, .195 - .48, 0, -side * Math.PI / 2);
  }

  // ============================================================
  // 3. ĐU QUAY TRÒN TUỔI THƠ (INTERACTIVE REVOLVING ROUNDABOUT/CAROUSEL)
  // ============================================================
  const carouselGroup = at('school-carousel', -8.7, 2.6);
  // Ground safety circular perimeter
  const groundRing = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 1.95, .04, 32),
    getMat('#334155', 0.8, 0.1)
  );
  groundRing.position.y = .02;
  groundRing.receiveShadow = true;
  carouselGroup.add(groundRing);

  // Rotating carousel rotor assembly
  const carouselRotor = new THREE.Group();
  carouselRotor.name = 'carousel-rotor';
  carouselRotor.position.y = .18;
  carouselGroup.add(carouselRotor);

  // Main revolving platform deck (đĩa đu quay)
  const deck = new THREE.Mesh(
    new THREE.CylinderGeometry(1.7, 1.7, .12, 32),
    getMat('#0284c7', 0.45, 0.1) // Vibrant cyan-blue deck
  );
  deck.castShadow = deck.receiveShadow = true;
  carouselRotor.add(deck);

  // Outer safety rim in bright sunshine yellow
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(1.74, 1.74, .08, 32),
    getMat('#f59e0b', 0.4, 0.2)
  );
  rim.position.y = .02;
  carouselRotor.add(rim);

  // Concentric non-slip radial sectors (hoa văn chống trượt)
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI * 2) / 8;
    const rib = box(carouselRotor, 1.55, .03, .06, i % 2 ? '#fef08a' : '#38bdf8', Math.cos(angle) * .78, .07, Math.sin(angle) * .78);
    rib.rotation.y = -angle;
  }

  // Central stationary pivot shaft & rotating steering wheel
  bar(carouselGroup, [0, 0, 0], [0, .85, 0], .10, '#475569', 0.6); // Heavy central axle
  // Steering wheel (vô lăng đẩy đu quay trung tâm)
  const steerWheel = new THREE.Mesh(
    new THREE.TorusGeometry(.42, .045, 12, 24),
    getMat('#e11d48', 0.4, 0.2)
  );
  steerWheel.position.y = .82;
  steerWheel.rotation.x = Math.PI / 2;
  carouselRotor.add(steerWheel);

  // 4 spokes connecting steering wheel to center
  for (let i = 0; i < 4; i++) {
    const spoke = box(carouselRotor, .42, .035, .05, '#f43f5e', 0, .82, 0, 0.4, 0.2);
    spoke.rotation.y = (i * Math.PI) / 4;
  }

  // 4 safety curved tubular handrails around the perimeter
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI * 2) / 4 + Math.PI / 4;
    const rx = Math.cos(angle) * 1.25, rz = Math.sin(angle) * 1.25;
    // Vertical riser bars
    bar(carouselRotor, [rx - .25 * Math.sin(angle), .06, rz + .25 * Math.cos(angle)], [rx - .25 * Math.sin(angle), .72, rz + .25 * Math.cos(angle)], .032, '#10b981', 0.3);
    bar(carouselRotor, [rx + .25 * Math.sin(angle), .06, rz - .25 * Math.cos(angle)], [rx + .25 * Math.sin(angle), .72, rz - .25 * Math.cos(angle)], .032, '#10b981', 0.3);
    // Horizontal top guard bar
    bar(carouselRotor, [rx - .25 * Math.sin(angle), .72, rz + .25 * Math.cos(angle)], [rx + .25 * Math.sin(angle), .72, rz - .25 * Math.cos(angle)], .036, '#10b981', 0.3);

    // Contoured molded bench seat
    box(carouselRotor, .55, .10, .42, i % 2 ? '#ec4899' : '#f59e0b', rx * .65, .24, rz * .65, 0.45, 0.05);
  }

  // ============================================================
  // 4. GHẾ ĐÁ TRƯỜNG HỌC MÀI HOA CƯƠNG (POLISHED TERRAZZO BENCHES)
  // ============================================================
  const benches = [];
  for (const [index, [x, z, angle]] of benchLayout.entries()) {
    const bench = at(`stone-bench-${index + 1}`, x, z, angle);
    // Sculpted curved stone supports with base plinths
    for (const side of [-1, 1]) {
      box(bench, .32, .54, .66, '#94a3b8', side * .88, .3, 0, 0.7, 0.05); // Granite leg
      box(bench, .46, .14, .82, '#64748b', side * .88, .11, 0, 0.8, 0.05); // Heavy base
      box(bench, .14, .68, .16, '#94a3b8', side * .95, .8, -.25, 0.7, 0.05);
      box(bench, .16, .14, .64, '#cbd5e1', side * 1.05, .84, 0, 0.6, 0.05);
    }
    // Main polished terrazzo seat slab with bevelled edges
    box(bench, 2.50, .18, .76, '#e2e8f0', 0, .6, 0, 0.45, 0.02);
    // Ergonomic stone backrest
    box(bench, 2.42, .54, .16, '#e2e8f0', 0, 1.02, -.29, 0.45, 0.02);

    // Golden engraved school inscription: "TIỂU HỌC MÃO ĐIỀN"
    makeLabel(bench, 'TIỂU HỌC MÃO ĐIỀN', 0, 1.05, -.202, 2.0, .24, 'transparent', '#15803d', 44);

    // Inset terrazzo mineral specks (thạch anh & hoa cương hạt nhuyễn)
    for (let i = 0; i < 12; i++) {
      box(bench, .036, .026, .010, i % 2 ? '#0f172a' : '#b45309', -.98 + i * .18, .84 + (i % 3) * .12, -.208, 0.5, 0);
    }
    benches.push(bench);
    for (const [j, x] of [-.55, .55].entries()) addSlot(bench, `bench-${index + 1}-${j + 1}`, x, .2, 0);
  }

  // ============================================================
  // 5. BỒN HOA & CÂY XANH TRANG TRÍ (ORNAMENTAL FLOWER PLANTERS)
  // ============================================================
  for (const [index, x] of [4.8, 11.7].entries()) {
    const planter = at(`flower-planter-${index + 1}`, x, 7);
    // Terracotta brick box with ornamental bevel molding
    box(planter, .82, .52, .82, '#c2410c', 0, .28, 0, 0.8, 0);
    box(planter, .92, .14, .92, '#ea580c', 0, .56, 0, 0.75, 0);
    box(planter, .74, .06, .74, '#451a03', 0, .63, 0, 0.95, 0); // Rich soil

    // Blooming flowers with multi-colored blossoms and leaves
    const flowerCols = ['#ec4899', '#f59e0b', '#8b5cf6', '#ef4444', '#10b981'];
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      const fx = Math.cos(a) * .23, fz = Math.sin(a) * .23;
      bar(planter, [fx, .63, fz], [fx, .95, fz], .022, '#15803d', 0);
      // Blossom with yellow pistil
      const flower = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.13, 1),
        getMat(flowerCols[i % flowerCols.length], 0.5, 0.05)
      );
      flower.position.set(fx, .98, fz);
      planter.add(flower);

      const pistil = mesh(sphereGeo, '#fef08a', fx, 1.02, fz, .045, .045, .045, 0.4, 0);
      planter.add(pistil);
    }
  }

  group.userData.drawCallsSaved =
    batchStaticMeshes(group, {
      mergeByMaterial: true,
      exclude: node =>
        swingPivots.includes(node) ||
        node === rocker ||
        node === carouselRotor ||
        hitTargets.includes(node)
    }) +
    swingPivots.reduce((sum, pivot) => sum + batchStaticMeshes(pivot, { mergeByMaterial: true, exclude: node => hitTargets.includes(node) }), 0) +
    batchStaticMeshes(rocker, { mergeByMaterial: true, exclude: node => hitTargets.includes(node) }) +
    batchStaticMeshes(carouselRotor, { mergeByMaterial: true, exclude: node => hitTargets.includes(node) });
  group.userData.autoAnimate = true;
  group.userData.update = (seconds, riders = []) => {
    if (!group.userData.autoAnimate) return;
    const angles = rideAngles(riders, seconds * 1000);
    swingPivots.forEach((pivot, i) => { pivot.rotation.x = angles.swings[i]; });
    rocker.rotation.z = angles.seesaw;
    // Smooth continuous carousel spinning
    if (carouselRotor) {
      carouselRotor.rotation.y = seconds * 0.75;
    }
    swings.updateMatrixWorld(true);
    seesaw.updateMatrixWorld(true);
    carouselGroup.updateMatrixWorld(true);
  };

  const worldPosition = new THREE.Vector3();
  const worldRotation = new THREE.Quaternion();
  function applyPose(avatar, id) {
    const slot = slots.get(id);
    if (!slot) return false;
    slot.anchor.getWorldPosition(worldPosition);
    slot.anchor.getWorldQuaternion(worldRotation);
    avatar.position.copy(worldPosition);
    avatar.quaternion.copy(worldRotation);
    const parts = avatar.children;
    for (const i of [3, 4]) {
      if (!parts[i]) continue;
      parts[i].rotation.x = Math.PI / 2;
      parts[i].position.y = .48;
      parts[i].position.z = .19;
    }
    for (const i of [5, 6]) {
      if (!parts[i]) continue;
      parts[i].position.y = .25;
      parts[i].position.z = .4;
    }
    for (const i of [7, 8]) if (parts[i]) parts[i].rotation.set(slot.type === 'bench' ? -.4 : -1, 0, 0);
    return true;
  }
  function resetPose(avatar) {
    avatar.rotation.x = avatar.rotation.z = 0;
    for (const i of [3, 4]) if (avatar.children[i]) {
      avatar.children[i].rotation.x = 0;
      avatar.children[i].position.y = avatar.userData.humanProportions?.legY ?? .3;
      avatar.children[i].position.z = 0;
    }
    for (const i of [5, 6]) if (avatar.children[i]) avatar.children[i].position.set((i === 5 ? -1 : 1)*(avatar.userData.humanProportions?.footX??.13),avatar.userData.humanProportions?.footY??.09,avatar.userData.humanProportions?.footZ??.07);
    for (const i of [7, 8]) avatar.children[i]?.rotation.set(0, 0, 0);
  }
  function exitPoint(id) {
    const slot = getPlaygroundSlot(id);
    return slot ? new THREE.Vector3(
      THREE.MathUtils.clamp(slot.x + Math.sin(slot.rotation) * 1.15, -11, 11), 0,
      THREE.MathUtils.clamp(slot.z + Math.cos(slot.rotation) * 1.15, -5.2, 12)
    ) : null;
  }

  return {group, swingPivots, rocker, benches, slots, hitTargets, applyPose, resetPose, exitPoint, update: group.userData.update};
}
