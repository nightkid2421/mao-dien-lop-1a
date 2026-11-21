import * as THREE from 'three';
import { detailedBox, sharedCylinder, sharedSphere, schoolMaterial, batchStaticMeshes, addContactShadows } from './graphics-assets.js';
import { SECONDARY_X } from './campus-navigation.js';

export function buildSecondaryCampus(yard, makeLabel, buildTree, helpers = {}) {
  const school = new THREE.Group();
  school.name = 'secondary-school';
  school.position.x = SECONDARY_X;
  school.userData.floors = 2;
  yard.add(school);

  const box = (w, h, d, color, x, y, z, props = {}) => {
    const mesh = new THREE.Mesh(detailedBox(w, h, d), schoolMaterial(color, props));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    school.add(mesh);
    return mesh;
  };
  const cyl = (r, h, color, x, y, z, r2 = r, seg = 16, props = {}) => {
    const mesh = new THREE.Mesh(sharedCylinder(r, h, r2, seg), schoolMaterial(color, props));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    school.add(mesh);
    return mesh;
  };

  const lampMat = helpers.lampMat || new THREE.MeshStandardMaterial({
    color: '#fffbf0', emissive: '#ffd166', emissiveIntensity: 0.55, roughness: 0.2
  });
  const windowGlowMat = helpers.windowGlowMat || new THREE.MeshStandardMaterial({
    color: '#ffe8ba', emissive: '#ffcf78', emissiveIntensity: 0.16, roughness: 0.65
  });
  const glassMat = helpers.glassMat || new THREE.MeshPhysicalMaterial({
    color: '#88bed2', transparent: true, opacity: 0.48, roughness: 0.08, metalness: 0.05, clearcoat: 0.8, envMapIntensity: 1.5
  });

  // 1. Ground & Courtyard Pavers
  box(34, 0.4, 30, '#78965c', 0, -0.32, 0, { surface: 'grass' });
  box(26, 0.16, 21, '#cbc6b8', 0, -0.08, 0, { surface: 'paving' });
  for (let x = -10; x <= 10; x += 2) {
    for (let z = -4; z <= 8; z += 2) {
      box(1.94, 0.025, 1.94, (x + z) % 4 === 0 ? '#dad5c7' : '#cdc8ba', x, 0.005, z, { surface: 'paving' });
    }
  }
  // Courtyard accent perimeter curb
  box(24.6, 0.035, 0.24, '#36687f', 0, 0.017, 8.75);
  box(0.24, 0.035, 15.6, '#36687f', -12.2, 0.017, 1.0);
  box(0.24, 0.035, 15.6, '#36687f', 12.2, 0.017, 1.0);

  // 2. Two Complete Floors with Colonial-Modern Vietnamese Secondary Architecture
  const wallCol = '#f5e2b6';
  const roofRed = '#b4482e';
  const roofRidge = '#8e2b18';
  const accentBlue = '#255d78';

  for (let floor = 0; floor < 2; floor++) {
    const base = floor * 3.5;
    const wing = box(24, 3.5, 4.6, wallCol, 0, base + 1.75, -9.2);
    wing.name = `secondary-floor-${floor + 1}`;
    box(24.8, 0.24, 6.5, '#d8c7a6', 0, base + 0.12, -8.3);
    box(24.8, 0.22, 1.95, '#eee4cd', 0, base + 0.16, -6.0);

    for (let i = 0; i < 5; i++) {
      const x = -9.6 + i * 4.8;
      // Veranda pillar with base & capital
      box(0.30, 3.4, 0.30, '#fff5dc', x - 2, base + 1.75, -5.25);
      box(0.40, 0.18, 0.40, '#dfd0ae', x - 2, base + 0.26, -5.25);
      box(0.40, 0.18, 0.40, '#dfd0ae', x - 2, base + 3.36, -5.25);

      // Door with paneled detail & brass handle
      box(1.14, 2.6, 0.14, '#244f63', x, base + 1.45, -6.82);
      box(0.86, 2.32, 0.08, '#366b82', x, base + 1.45, -6.76);
      cyl(0.028, 0.11, '#f8d576', x + 0.30, base + 1.38, -6.68, 0.028, 10, { metalness: 0.65, roughness: 0.28 });

      // Window with warm backlit glow, reflective glass & louvered teal shutters
      const wx = x + 1.65;
      box(1.82, 1.48, 0.15, '#faf0d4', wx, base + 2.0, -6.8);
      const glow = new THREE.Mesh(detailedBox(1.54, 1.20, 0.04), windowGlowMat);
      glow.position.set(wx, base + 2.0, -6.78);
      school.add(glow);
      const glass = new THREE.Mesh(detailedBox(1.56, 1.22, 0.06), glassMat);
      glass.position.set(wx, base + 2.0, -6.71);
      school.add(glass);
      box(0.06, 1.22, 0.13, accentBlue, wx, base + 2.0, -6.64);
      box(1.56, 0.06, 0.13, accentBlue, wx, base + 2.0, -6.64);
      for (const sx of [wx - 1.02, wx + 1.02]) {
        box(0.36, 1.38, 0.04, '#245269', sx, base + 2.0, -6.68);
      }

      makeLabel(school, `${floor ? '8' : '6'}${String.fromCharCode(65 + i)}`, x, base + 3.0, -6.64, 1.05, 0.36, accentBlue, '#fff4d7', 52);
    }

    if (floor) {
      box(24.6, 0.12, 0.12, '#2d5d73', 0, base + 1.18, -5.18);
      box(24.6, 0.10, 0.12, '#2d5d73', 0, base + 0.48, -5.18);
      for (let x = -12; x <= 12; x += 0.6) {
        box(0.06, 0.95, 0.06, '#43748a', x, base + 0.72, -5.18);
      }
    }
  }

  // Top cornice & sculpted scalloped pitched roof
  box(25.2, 0.28, 6.6, '#e6d2ad', 0, 7.12, -8.3);
  const roofGeo = new THREE.BoxGeometry(25.8, 0.26, 4.1, 144, 1, 12);
  const rp = roofGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    if (rp.getY(i) > 0.08) {
      const u = (rp.getX(i) + 12.9) / 25.8;
      rp.setY(i, rp.getY(i) + Math.sin(u * 80 * Math.PI) ** 2 * 0.05);
    }
  }
  roofGeo.computeVertexNormals();
  const roofMat = schoolMaterial(roofRed, { surface: 'roof', roughness: 0.78 });
  const front = new THREE.Mesh(roofGeo, roofMat);
  front.position.set(0, 7.82, -7.85);
  front.rotation.x = 0.36;
  front.castShadow = front.receiveShadow = true;
  const rear = new THREE.Mesh(roofGeo, roofMat);
  rear.position.set(0, 7.82, -10.55);
  rear.rotation.x = -0.36;
  rear.castShadow = rear.receiveShadow = true;
  school.add(front, rear);
  box(26.0, 0.30, 0.38, roofRidge, 0, 8.54, -9.2);

  // True triangular gables + rooftop live Clock Pediment
  if (helpers.createTriangularGable) {
    for (const side of [-1, 1]) {
      helpers.createTriangularGable(school, 2.35, 1.38, 0.36, side * 12.02, 7.16, -9.2, wallCol);
    }
  }
  if (helpers.buildClockPediment) {
    school.userData.clock = helpers.buildClockPediment(school, 0, 8.05, -6.35, roofRed, wallCol);
  }

  // Facade banner with embossed gold frame
  box(10.4, 0.72, 0.10, '#f0be46', 0, 6.62, -5.12, { metalness: 0.55, roughness: 0.32 });
  makeLabel(school, 'TRƯỜNG TRUNG HỌC CƠ SỞ', 0, 6.62, -5.04, 10.1, 0.62, accentBlue, '#fff4c8', 54);

  // Outdoor stair with railing handrail
  for (let i = 0; i < 18; i++) {
    box(1.7, (i + 1) * 0.194, 0.3, '#d0c4ad', -11, (i + 1) * 0.097, -0.1 - i * 0.3);
  }
  box(0.09, 3.5, 5.5, '#356578', -11.9, 1.75, -2.65);

  // 3. Secondary School Entrance Gate with Glowing Lamps & Vertical Plaques
  for (const side of [-1, 1]) {
    box(0.95, 3.8, 0.95, '#eee0be', side * 3.2, 1.9, 9.2);
    box(1.16, 0.28, 1.16, '#c4ad82', side * 3.2, 0.14, 9.2);
    box(1.16, 0.25, 1.16, '#c4ad82', side * 3.2, 3.9, 9.2);

    // Ornate mood-reactive globe lamp on top of pillar
    cyl(0.15, 0.18, '#26343d', side * 3.2, 4.12, 9.2, 0.11, 12);
    const globe = new THREE.Mesh(sharedSphere(0.24, 16, 12), lampMat);
    globe.position.set(side * 3.2, 4.36, 9.2);
    school.add(globe);

    // Vertical calligraphy gate plaques
    const plaqueText = side < 0 ? 'TRÍ TUỆ\n★\nSÁNG TẠO' : 'KỶ LUẬT\n★\nVƯƠN XA';
    makeLabel(school, plaqueText, side * 3.2, 2.05, 9.70, 0.70, 2.2, accentBlue, '#ffef99', 44, { borderColor: '#f5c542', borderWidth: 14 });

    // Outer fence & side walls
    box(9.5, 0.65, 0.4, '#e4d5b2', side * 8.6, 0.325, 9.2);
    box(9.5, 0.16, 0.25, '#356578', side * 8.6, 2.05, 9.2);
    for (let x = 4; x <= 13; x += 0.55) {
      box(0.07, 1.4, 0.07, '#356578', side * x, 1.3, 9.2);
    }
    box(0.35, 2.1, 21, '#e4d5b2', side * 13, 1.05, -1.5);
  }
  box(7.4, 0.95, 0.85, accentBlue, 0, 4.25, 9.2);
  box(8.1, 0.26, 1.65, roofRed, 0, 4.92, 9.2, { surface: 'roof' });
  box(8.3, 0.18, 0.28, roofRidge, 0, 5.10, 9.2);
  box(6.95, 0.76, 0.08, '#f0be46', 0, 4.25, 9.63, { metalness: 0.65, roughness: 0.28 });
  makeLabel(school, 'TRƯỜNG TRUNG HỌC CƠ SỞ', 0, 4.25, 9.69, 6.7, 0.65, accentBlue, '#fff4d7', 58);
  box(6, 0.07, 4.5, '#d2c7ab', 0, 0.035, 11.2, { surface: 'paving' });
  makeLabel(school, '← VỀ TRƯỜNG TIỂU HỌC', -6, 1.4, 11.5, 4.5, 0.6, accentBlue, '#ffffff', 52);

  // 4. Secondary Courtyard Flagpole with billowing National Flag
  const flagX = -4.8, flagZ = 0.2;
  box(2.0, 0.16, 2.0, '#c84e38', flagX, 0.08, flagZ);
  box(1.4, 0.18, 1.4, '#dc644e', flagX, 0.24, flagZ);
  cyl(0.06, 7.6, '#e4eaf0', flagX, 4.1, flagZ, 0.042, 16, { metalness: 0.75, roughness: 0.22 });
  const finial = new THREE.Mesh(
    sharedSphere(0.13, 12, 8),
    new THREE.MeshStandardMaterial({ color: '#f7d358', metalness: 0.85, roughness: 0.18 })
  );
  finial.position.set(flagX, 7.95, flagZ);
  school.add(finial);
  if (helpers.createBillowingFlag) {
    school.userData.flagMesh = helpers.createBillowingFlag(school, flagX, 7.15, flagZ, 1.72, 1.12);
  }

  // 5. Lush Phoenix & Banyan Trees + Shaded Stone Benches
  buildTree(school, -9.2, 4.2, 1.12, 'phoenix', false);
  buildTree(school, 9.4, 4.2, 1.12, 'bang', false);
  // Shaded terrazzo stone bench near left courtyard
  box(2.2, 0.14, 0.66, '#e2e8f0', -6.8, 0.56, 5.4, { roughness: 0.45 });
  box(2.14, 0.46, 0.12, '#e2e8f0', -6.8, 0.90, 5.72, { roughness: 0.45 });
  box(0.28, 0.52, 0.58, '#94a3b8', -7.6, 0.28, 5.4);
  box(0.28, 0.52, 0.58, '#94a3b8', -6.0, 0.28, 5.4);

  // 6. Upgraded Sports Court (Sân cầu lông / bóng chuyền THCS) with Metallic Posts & Net!
  box(7.2, 0.03, 6.2, '#4f9188', 5, 0.025, 0, { roughness: 0.78 });
  for (const z of [-3, 3]) box(7.1, 0.036, 0.09, '#faf4dc', 5, 0.046, z);
  for (const x of [1.5, 8.5]) box(0.09, 0.036, 6.1, '#faf4dc', x, 0.046, 0);
  box(0.09, 0.036, 6.1, '#faf4dc', 5, 0.046, 0);
  // Badminton/Volleyball Net Posts
  for (const nz of [-3.15, 3.15]) {
    cyl(0.045, 1.85, '#334155', 5, 0.92, nz, 0.045, 10, { metalness: 0.6, roughness: 0.32 });
    box(0.28, 0.14, 0.28, '#475569', 5, 0.07, nz);
  }
  // White top net tape & translucent mesh net
  box(0.04, 0.07, 6.3, '#ffffff', 5, 1.76, 0);
  const netMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(6.24, 0.72),
    new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      transparent: true,
      opacity: 0.42,
      roughness: 0.85,
      side: THREE.DoubleSide
    })
  );
  netMesh.position.set(5, 1.38, 0);
  netMesh.rotation.y = Math.PI / 2;
  school.add(netMesh);

  addContactShadows(school, [[0, -8.3, 26, 7], [-9.2, 4.2, 4.6, 4.6], [9.4, 4.2, 4.6, 4.6]], 0.24);
  school.userData.drawCallsSaved = batchStaticMeshes(school, {
    mergeByMaterial: true,
    exclude: node => node.userData.isFlag || node.userData.isAnimated
  });
  return school;
}
