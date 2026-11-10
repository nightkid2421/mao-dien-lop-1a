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
  const tube = new THREE.CylinderGeometry(1, 1, 1, 10);
  function mesh(geometry, color, x, y, z, sx, sy, sz) {
    if (!materials.has(color)) materials.set(color, schoolMaterial(color,{roughness:.84,surface:['#e3e7dc','#a4afa5','#c5ccc1'].includes(color)?'plaster':undefined}));
    const part = new THREE.Mesh(geometry, materials.get(color));
    part.position.set(x, y, z);
    part.scale.set(sx, sy, sz);
    part.castShadow = part.receiveShadow = true;
    return part;
  }
  function box(owner, w, h, d, color, x, y, z) {
    const part = mesh(cube, color, x, y, z, w, h, d);
    owner.add(part);
    return part;
  }
  function bar(owner, from, to, radius, color) {
    const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
    const direction = b.clone().sub(a);
    const center = a.clone().add(b).multiplyScalar(.5);
    const part = mesh(tube, color, center.x, center.y, center.z, radius, direction.length(), radius);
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

  // A compact play corner stays clear of the entrance, flagpole and classroom door.
  const swings = at('double-swing', rideCenters.swing.x, rideCenters.swing.z);
  box(swings, 4.7, .07, 3.8, '#6aa99a', 0, .055, 0);
  for (const x of [-1.95, 1.95]) {
    for (const z of [-.95, .95]) {
      bar(swings, [x, .12, z], [x, 3.05, 0], .075, '#e7b04d');
      box(swings, .32, .12, .32, '#dfdac7', x, .14, z);
    }
    bar(swings, [x, 1.2, -.62], [x, 1.2, .62], .045, '#42918b');
  }
  bar(swings, [-2.1, 3.05, 0], [2.1, 3.05, 0], .105, '#42918b');
  const swingPivots = [];
  for (const [index, x] of [-.95, .95].entries()) {
    const pivot = new THREE.Group();
    pivot.name = `swing-seat-${index + 1}`;
    pivot.position.set(x, 3, 0);
    swings.add(pivot);
    for (const side of [-1, 1]) {
      bar(pivot, [side * .36, 0, 0], [side * .36, -2.25, -.21], .018, '#d3dfdc');
      bar(pivot, [side * .36, 0, 0], [side * .36, -2.25, .21], .018, '#d3dfdc');
    }
    box(pivot, .9, .12, .58, index ? '#e88f69' : '#f4d36b', 0, -2.25, 0);
    swingPivots.push(pivot);
    addSlot(pivot, `swing-${index + 1}`, 0, -2.25 + .06 - .48, 0);
  }
  makeLabel(swings, 'GÓC VUI CHƠI', 0, 3.05, .12, 2.7, .32, '#42918b', '#fff5ce', 50);

  const seesaw = at('seesaw', rideCenters.seesaw.x, rideCenters.seesaw.z, -.18);
  box(seesaw, 4.8, .06, 2.3, '#d9ba87', 0, .05, 0);
  const support = new THREE.Mesh(new THREE.ConeGeometry(.45, .72, 3), materials.get('#42918b'));
  support.position.y = .43;
  support.rotation.y = Math.PI / 2;
  support.castShadow = true;
  seesaw.add(support);
  bar(seesaw, [0, .77, -.4], [0, .77, .4], .1, '#42918b');
  const rocker = new THREE.Group();
  rocker.name = 'seesaw-beam';
  rocker.position.y = .8;
  seesaw.add(rocker);
  box(rocker, 3.7, .15, .25, '#e7b04d', 0, 0, 0);
  for (const side of [-1, 1]) {
    box(rocker, .68, .13, .68, side < 0 ? '#e88f69' : '#42918b', side * 1.5, .13, 0);
    bar(rocker, [side * 1.05, .1, 0], [side * 1.05, .57, 0], .035, '#42918b');
    bar(rocker, [side * 1.05, .57, -.22], [side * 1.05, .57, .22], .04, '#42918b');
    box(seesaw, .55, .15, .55, '#52665e', side * 1.5, .15, 0);
    addSlot(rocker, `seesaw-${side < 0 ? 1 : 2}`, side * 1.5, .195 - .48, 0, -side * Math.PI / 2);
  }

  // Granite benches face the courtyard; lettering faces the camera and seated visitors.
  const benches = [];
  for (const [index, [x, z, angle]] of benchLayout.entries()) {
    const bench = at(`stone-bench-${index + 1}`, x, z, angle);
    for (const side of [-1, 1]) {
      box(bench, .28, .5, .62, '#a4afa5', side * .88, .3, 0);
      box(bench, .42, .12, .76, '#c5ccc1', side * .88, .11, 0);
      box(bench, .12, .65, .13, '#a4afa5', side * .95, .8, -.25);
      box(bench, .14, .12, .59, '#e3e7dc', side * 1.05, .84, 0);
    }
    box(bench, 2.45, .16, .73, '#e3e7dc', 0, .6, 0);
    box(bench, 2.38, .51, .15, '#e3e7dc', 0, 1, -.29);
    makeLabel(bench, 'TIỂU HỌC MÃO ĐIỀN', 0, 1.02, -.205, 1.95, .22, 'transparent', '#3a664e', 40);
    // Small inset flecks suggest terrazzo without loading external textures.
    for (let i = 0; i < 9; i++) box(bench, .035, .025, .008, '#b1bbaa', -.96 + i * .24, .84 + i % 3 * .13, -.209);
    benches.push(bench);
    for (const [j, x] of [-.55, .55].entries()) addSlot(bench, `bench-${index + 1}-${j + 1}`, x, .2, 0);
  }

  for (const [index, x] of [4.8, 11.7].entries()) {
    const planter = at(`flower-planter-${index + 1}`, x, 7);
    box(planter, .75, .48, .75, '#bd805f', 0, .28, 0);
    box(planter, .84, .12, .84, '#d29b77', 0, .54, 0);
    box(planter, .66, .04, .66, '#594835', 0, .61, 0);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      const x = Math.cos(a) * .21, z = Math.sin(a) * .21;
      bar(planter, [x, .61, z], [x, .91, z], .018, '#42918b');
      const flower = new THREE.Mesh(new THREE.IcosahedronGeometry(.12, 0), materials.get(i % 2 ? '#e88f69' : '#f4d36b'));
      flower.position.set(x, .94, z);
      planter.add(flower);
    }
  }

  group.userData.drawCallsSaved=benches.reduce((sum,bench)=>sum+batchStaticMeshes(bench,{keepRaycasts:true}),0);
  group.userData.autoAnimate = true;
  group.userData.update = (seconds, riders = []) => {
    if (!group.userData.autoAnimate) return;
    // Riding is an explicit play action, rather than a decorative animation.
    // Every observer uses the same server time and motion, including reduced-motion views.
    const angles = rideAngles(riders,seconds*1000);
    swingPivots.forEach((pivot, i) => { pivot.rotation.x = angles.swings[i]; });
    rocker.rotation.z = angles.seesaw;
    swings.updateMatrixWorld(true);
    seesaw.updateMatrixWorld(true);
  };
  // Main loop supplies server-aligned time before posing both local and remote students.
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
