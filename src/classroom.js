import * as THREE from 'three';
import { detailedBox, sharedCylinder, schoolMaterial, addContactShadows, batchStaticMeshes } from './graphics-assets.js';
import { createSunbeams } from './environment.js';

function createBox(parent, w, h, d, color, x, y, z, matProps = {}) {
  const geo = detailedBox(w, h, d);
  const mat = schoolMaterial(color, matProps);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createCyl(parent, r, h, color, x, y, z, r2 = r, seg = 16, matProps = {}) {
  const geo = sharedCylinder(r, h, r2, seg);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...matProps });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createTextCanvas(lines, w = 1024, h = 512, bg = '#fffdf5', fg = '#1e3d30', fonts = 'bold 36px Arial') {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (bg !== 'transparent') {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (Array.isArray(lines)) {
    const step = h / (lines.length + 1);
    lines.forEach((line, idx) => {
      ctx.font = typeof fonts === 'function' ? fonts(idx) : fonts;
      ctx.fillText(line, w / 2, step * (idx + 1));
    });
  } else {
    ctx.font = fonts;
    ctx.fillText(lines, w / 2, h / 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlobeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2d82c6';
  ctx.fillRect(0, 0, 256, 128);
  // Stylized green continents
  ctx.fillStyle = '#5fb366';
  const blobs = [
    [52, 42, 26, 16], [70, 74, 14, 22], [134, 40, 22, 18],
    [138, 74, 16, 20], [186, 44, 34, 20], [204, 88, 16, 11]
  ];
  for (const [x, y, rx, ry] of blobs) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle latitude/longitude grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 256; x += 32) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke();
  }
  for (let y = 32; y < 128; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildClassroom(room, seats, seatTargets, boxHelper, labelHelper) {
  const classroomGroup = new THREE.Group();
  room.add(classroomGroup);

  // 1. Polished ceramic classroom floor with subtle reflections
  createBox(classroomGroup, 18.4, 0.28, 16.4, '#e4e0d5', 0, -0.16, 0, { surface: 'class-floor', roughness: 0.42 });

  // 2. Front Wall, Side Walls & Back Wall
  createBox(classroomGroup, 18.4, 5.2, 0.35, '#fbf2da', 0, 2.5, -8.0);
  createBox(classroomGroup, 0.35, 3.8, 16.4, '#f8eed2', -9.1, 1.8, 0);
  createBox(classroomGroup, 0.35, 1.4, 16.4, '#ecdcb8', 9.1, 0.7, 0);
  createBox(classroomGroup, 18.4, .48, .35, '#68ac9f', 0, .24, 8);
  createBox(classroomGroup, 18.4, .1, .4, '#ba8154', 0, .53, 8);
  createBox(classroomGroup, 18.6, .42, 16.6, '#245864', 0, -.49, 0);
  createBox(classroomGroup, 18.5, .09, 16.5, '#efad58', 0, -.27, 0);
  createBox(classroomGroup, 18.4, .15, .4, '#398883', 0, 5.1, -8);
  for (const side of [-1, 1]) {
    createBox(classroomGroup, .1, 1, 16, '#7ec4b2', side * 8.89, .52, 0);
    createBox(classroomGroup, .15, .09, 16, '#bd8050', side * 8.87, 1.04, 0);
    createBox(classroomGroup, 4.55, 1.35, .08, '#7ec4b2', side * 6.6, .72, -7.77);
    createBox(classroomGroup, 4.55, .08, .13, '#bd8050', side * 6.6, 1.4, -7.74);
  }

  // Warm wooden baseboards & front wall wainscot molding
  createBox(classroomGroup, 18.4, 0.28, 0.42, '#8d633e', 0, 0.14, -7.8);
  createBox(classroomGroup, 0.42, 0.28, 16.4, '#8d633e', -8.9, 0.14, 0);

  // 3. Teacher Podium (Bục giảng gỗ ấm áp)
  createBox(classroomGroup, 18.2, 0.16, 3.2, '#b98959', 0, 0.08, -6.4, { surface: 'floor', roughness: 0.6 });

  // 4. Large Green Chalkboard Frame & Details
  createBox(classroomGroup, 8.6, 3.1, 0.12, '#6d4527', 0, 2.55, -7.7);
  createBox(classroomGroup, 8.4, 0.1, 0.28, '#52341b', 0, 0.98, -7.56);
  // Chalk, wooden eraser & yellow wooden classroom ruler on tray
  createBox(classroomGroup, 0.45, 0.06, 0.16, '#3d2817', -2.2, 1.04, -7.56);
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ffffff', -1.2, 1.02, -7.56);
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ffea79', -1.0, 1.02, -7.56);
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ff8fa3', -0.8, 1.02, -7.56);
  createBox(classroomGroup, 1.15, 0.03, 0.08, '#e8b94d', 1.8, 1.03, -7.54);

  // 5. Above the chalkboard: School Slogan & Uncle Ho Portrait
  const topBannerTex = createTextCanvas(
    'TIÊN HỌC LỄ  ★  HẬU HỌC VĂN',
    1024, 140, '#c72c21', '#ffea79',
    'bold 56px "Be Vietnam Pro", Arial, sans-serif'
  );
  const topBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 0.65),
    new THREE.MeshStandardMaterial({ map: topBannerTex, roughness: 0.48 })
  );
  topBanner.position.set(0, 4.72, -7.78);
  classroomGroup.add(topBanner);

  const uncleHoTex = createTextCanvas(
    [
      'CHỦ TỊCH HỒ CHÍ MINH',
      '★',
      'ĐỜI ĐỜI NHỚ ƠN BÁC HỒ VĨ ĐẠI'
    ],
    512, 360, '#b91c1c', '#ffd700',
    i => (i === 1 ? 'bold 64px Arial' : i === 0 ? 'bold 36px "Be Vietnam Pro", Arial' : '26px "Be Vietnam Pro", Arial')
  );
  const uncleHoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.15),
    new THREE.MeshStandardMaterial({ map: uncleHoTex, roughness: 0.45 })
  );
  uncleHoMesh.position.set(0, 3.82, -7.77);
  classroomGroup.add(uncleHoMesh);
  createBox(classroomGroup, 1.76, 1.26, 0.06, '#f5c542', 0, 3.82, -7.81, { metalness: 0.65, roughness: 0.26 });

  // Warm classroom LED tube fixtures along front & upper ceiling line
  const tubeGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#fff6db',
    emissiveIntensity: 0.95,
    roughness: 0.2
  });
  for (const lx of [-4.6, 4.6]) {
    createBox(classroomGroup, 2.4, 0.08, 0.14, '#e2e8f0', lx, 4.82, -7.65);
    const tube = new THREE.Mesh(detailedBox(2.25, 0.05, 0.08), tubeGlowMat);
    tube.position.set(lx, 4.77, -7.60);
    classroomGroup.add(tube);
  }

  // Animated 3-blade ceiling fans (Quạt trần Điện cơ Thống Nhất trường học)
  const fans = [];
  for (const [fx, fz] of [[-5.5, 1], [5.5, 1], [0, 5.8]]) {
    createCyl(classroomGroup, 0.04, 0.6, '#3a3a3a', fx, 4.7, fz, 0.04, 12, { metalness: 0.5, roughness: 0.35 });
    const fanRotor = new THREE.Group();
    fanRotor.position.set(fx, 4.38, fz);
    fanRotor.userData.isAnimated = true;
    classroomGroup.add(fanRotor);

    const hub = createCyl(fanRotor, 0.22, 0.12, '#3a7260', 0, 0, 0, 0.22, 16, { metalness: 0.25, roughness: 0.4 });
    hub.castShadow = true;
    for (let b = 0; b < 3; b++) {
      const a = (b * Math.PI * 2) / 3;
      const blade = createBox(fanRotor, 1.25, 0.022, 0.19, '#2f5e4f', Math.cos(a) * 0.68, 0, Math.sin(a) * 0.68, { metalness: 0.2, roughness: 0.45 });
      blade.rotation.y = -a;
      blade.rotation.z = 0.08;
    }
    fans.push(fanRotor);
  }
  classroomGroup.userData.fans = fans;
  room.userData.fans = fans;

  // Left & right posters beside the board
  const uncleHo5RulesTex = createTextCanvas(
    [
      '5 ĐIỀU BÁC HỒ DẠY',
      '1. Yêu Tổ quốc, yêu đồng bào',
      '2. Học tập tốt, lao động tốt',
      '3. Đoàn kết tốt, kỷ luật tốt',
      '4. Giữ gìn vệ sinh thật tốt',
      '5. Khiêm tốn, thật thà, dũng cảm'
    ],
    1024, 600, '#fffcf0', '#254b38',
    i => (i === 0 ? 'bold 50px "Be Vietnam Pro", Arial' : '36px "Be Vietnam Pro", Arial')
  );
  const rules5Mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.55),
    new THREE.MeshStandardMaterial({ map: uncleHo5RulesTex, roughness: 0.58 })
  );
  rules5Mesh.position.set(-5.6, 3.2, -7.78);
  classroomGroup.add(rules5Mesh);
  createBox(classroomGroup, 2.3, 1.65, 0.06, '#8d633e', -5.6, 3.2, -7.82);

  const classRulesTex = createTextCanvas(
    [
      'NỘI QUY LỚP 1A',
      '✦ Đi học đúng giờ',
      '✦ Lắng nghe cô giảng',
      '✦ Giơ tay phát biểu',
      '✦ Giữ gìn vệ sinh',
      '✦ Yêu thương bạn bè'
    ],
    1024, 600, '#fffcf0', '#8b3d2b',
    i => (i === 0 ? 'bold 50px "Be Vietnam Pro", Arial' : '36px "Be Vietnam Pro", Arial')
  );
  const classRulesMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.55),
    new THREE.MeshStandardMaterial({ map: classRulesTex, roughness: 0.58 })
  );
  classRulesMesh.position.set(5.6, 3.2, -7.78);
  classroomGroup.add(classRulesMesh);
  createBox(classroomGroup, 2.3, 1.65, 0.06, '#8d633e', 5.6, 3.2, -7.82);

  // 6. Teacher's Desk & High-Craft Props
  createBox(classroomGroup, 2.8, 1.05, 1.1, '#a67244', -5.0, 0.7, -6.3);
  createBox(classroomGroup, 2.6, 0.04, 0.9, '#c74438', -5.0, 1.25, -6.3, { surface: 'fabric' });

  // Detailed Miniature Globe with Brass Meridian Arc & Continent Map
  createCyl(classroomGroup, 0.10, 0.06, '#cda250', -5.8, 1.30, -6.3, 0.08, 14, { metalness: 0.65, roughness: 0.28 });
  createCyl(classroomGroup, 0.03, 0.16, '#cda250', -5.8, 1.40, -6.3, 0.03, 10, { metalness: 0.65, roughness: 0.28 });
  const meridian = new THREE.Mesh(
    new THREE.TorusGeometry(0.19, 0.014, 8, 20, Math.PI * 1.15),
    new THREE.MeshStandardMaterial({ color: '#dfb34a', metalness: 0.75, roughness: 0.25 })
  );
  meridian.position.set(-5.8, 1.60, -6.3);
  meridian.rotation.z = -0.35;
  classroomGroup.add(meridian);
  const globeSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 16, 12),
    new THREE.MeshStandardMaterial({ map: createGlobeTexture(), roughness: 0.35 })
  );
  globeSphere.position.set(-5.8, 1.60, -6.3);
  globeSphere.rotation.z = 0.38;
  classroomGroup.add(globeSphere);

  // Ceramic Vase with Lush Sunflowers
  createCyl(classroomGroup, 0.10, 0.28, '#f8fafc', -4.2, 1.42, -6.3, 0.07, 16, { roughness: 0.22 });
  for (let f = 0; f < 3; f++) {
    const ox = -4.2 + (f - 1) * 0.09;
    const oy = 1.66 + (f === 1 ? 0.06 : 0);
    createCyl(classroomGroup, 0.012, 0.22, '#3d7a42', ox, 1.54, -6.3, 0.012, 6);
    const petals = new THREE.Mesh(
      new THREE.SphereGeometry(0.082, 10, 8),
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.45 })
    );
    petals.position.set(ox, oy, -6.3);
    petals.scale.set(1, 0.85, 0.55);
    const center = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 8, 6),
      new THREE.MeshStandardMaterial({ color: '#5c3317', roughness: 0.85 })
    );
    center.position.set(ox, oy, -6.25);
    classroomGroup.add(petals, center);
  }

  // Teacher's textbooks & pen holder
  createBox(classroomGroup, 0.38, 0.07, 0.28, '#2b7a78', -4.9, 1.3, -6.3);
  createBox(classroomGroup, 0.35, 0.05, 0.26, '#e85a4f', -4.9, 1.36, -6.3);
  createCyl(classroomGroup, 0.06, 0.14, '#fff9e6', -5.4, 1.35, -6.3);

  // Teacher's chair
  createBox(classroomGroup, 0.75, 0.1, 0.7, '#7d5230', -5.0, 0.62, -7.1);
  createBox(classroomGroup, 0.75, 0.85, 0.1, '#7d5230', -5.0, 1.05, -7.4);
  for (const [cx, cz] of [[-5.25, -7.3], [-4.75, -7.3], [-5.25, -6.9], [-4.75, -6.9]]) {
    createCyl(classroomGroup, 0.045, 0.6, '#3a3a3a', cx, 0.3, cz, 0.045, 10, { metalness: 0.45, roughness: 0.4 });
  }

  // 7. Left Wall - Sunlit Classroom Windows with Glossy Glass & Diagonal Volumetric Sunbeams!
  const windowGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#bde6f5',
    emissive: '#fff4cf',
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.46,
    roughness: 0.08,
    clearcoat: 0.8,
    envMapIntensity: 1.4
  });
  for (const z of [-4, 0, 4]) {
    createBox(classroomGroup, 0.18, 2.2, 2.8, '#ffffff', -8.88, 2.2, z);
    const pane = new THREE.Mesh(detailedBox(0.08, 2.0, 2.6), windowGlassMat);
    pane.position.set(-8.84, 2.2, z);
    classroomGroup.add(pane);
    createBox(classroomGroup, 0.12, 0.08, 2.6, '#6e9a87', -8.76, 2.2, z);
    createBox(classroomGroup, 0.12, 2.0, 0.08, '#6e9a87', -8.76, 2.2, z);

    // Warm classroom curtains
    createBox(classroomGroup, 0.14, 2.2, 0.35, '#f4d58d', -8.72, 2.2, z - 1.25, { surface: 'fabric' });
    createBox(classroomGroup, 0.14, 2.2, 0.35, '#f4d58d', -8.72, 2.2, z + 1.25, { surface: 'fabric' });
  }

  // Diagonal golden sunlight shafts streaming gently through the 3 left windows across the room
  createSunbeams(classroomGroup, [
    [-5.9, 1.55, -3.8, 2.6, 5.4, 0, 0, 0.86, 0.11],
    [-5.9, 1.55, 0.2, 2.6, 5.4, 0, 0, 0.86, 0.11],
    [-5.9, 1.55, 4.2, 2.6, 5.4, 0, 0, 0.86, 0.10]
  ]);

  // 8. Right Side Classroom Features (Bookshelf & Art Corner)
  const bookShelfX = 8.6, bookShelfZ = 3.5;
  createBox(classroomGroup, 0.75, 2.4, 2.8, '#a67244', bookShelfX, 1.2, bookShelfZ);
  const bookColors = ['#e63946', '#457b9d', '#2a9d8f', '#e9c46a', '#f4a261', '#9b5de5', '#00bbf9'];
  for (let s = 0; s < 3; s++) {
    const shelfY = 0.45 + s * 0.75;
    createBox(classroomGroup, 0.7, 0.06, 2.7, '#85562e', bookShelfX, shelfY, bookShelfZ);
    for (let b = 0; b < 10; b++) {
      createBox(
        classroomGroup, 0.45, 0.45, 0.08,
        bookColors[(s * 3 + b) % bookColors.length],
        bookShelfX, shelfY + 0.25, bookShelfZ - 1.1 + b * 0.24
      );
    }
  }
  const libTex = createTextCanvas(
    'GÓC THƯ VIỆN LỚP 1A', 512, 120,
    '#32746d', '#fff275', 'bold 42px "Be Vietnam Pro", Arial'
  );
  const libMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.45),
    new THREE.MeshStandardMaterial({ map: libTex, roughness: 0.55 })
  );
  libMesh.position.set(bookShelfX - 0.4, 2.65, bookShelfZ);
  libMesh.rotation.y = -Math.PI / 2;
  classroomGroup.add(libMesh);

  const artZ = -2.5;
  createBox(classroomGroup, 0.1, 2.2, 3.6, '#dfc298', 8.85, 2.2, artZ);
  const artDrawings = ['🌻 Hoa hướng dương', '🏠 Ngôi nhà của em', '🌈 Cầu vồng tuổi thơ', '🐱 Chú mèo con'];
  const artCols = ['#fff7d6', '#e3f2fd', '#fce4ec', '#e8f5e9'];
  for (let a = 0; a < 4; a++) {
    const row = Math.floor(a / 2);
    const col = a % 2;
    const drawingTex = createTextCanvas(
      artDrawings[a], 512, 360, artCols[a], '#37474f', 'bold 36px Arial'
    );
    const dMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.85),
      new THREE.MeshStandardMaterial({ map: drawingTex, roughness: 0.75 })
    );
    dMesh.position.set(8.78, 1.6 + row * 1.05, artZ - 0.8 + col * 1.6);
    dMesh.rotation.y = -Math.PI / 2;
    classroomGroup.add(dMesh);
  }

  return classroomGroup;
}

/* ──────────────────── DETAILED STUDENT DESKS & CHAIRS ──────────────────── */
export function buildStudentSeats(room, seats, seatTargets, boxHelper, labelHelper) {
  const backpackColors = ['#f78259', '#3f88c5', '#52b788', '#e05780', '#e9c46a', '#7209b7', '#00bbf9'];
  const notebookColors = ['#ffd166', '#06d6a0', '#118ab2', '#ef476f', '#f78c6b'];

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const x = (col - 3.5) * 1.75 + (col < 4 ? -0.35 : 0.35);
      const z = -3.6 + row * 2.0;
      const n = row * 8 + col + 1;
      const firstPart = room.children.length;

      boxHelper(room, 1.35, 0.12, 0.78, '#cfa472', x, 0.95, z);
      boxHelper(room, 1.25, 0.05, 0.68, '#b8895b', x, 0.68, z);
      boxHelper(room, 0.06, 0.92, 0.68, '#59695c', x - 0.52, 0.46, z);
      boxHelper(room, 0.06, 0.92, 0.68, '#59695c', x + 0.52, 0.46, z);
      boxHelper(room, 1.1, 0.04, 0.04, '#59695c', x, 0.06, z);

      const nbCol = notebookColors[n % notebookColors.length];
      boxHelper(room, 0.35, 0.025, 0.28, nbCol, x - 0.28, 1.025, z);
      boxHelper(room, 0.12, 0.04, 0.32, '#f8b195', x + 0.35, 1.03, z);
      boxHelper(room, 0.02, 0.02, 0.22, '#ffea79', x + 0.25, 1.025, z);

      const chairSeat = boxHelper(room, 0.82, 0.11, 0.72, '#7da797', x, 0.50, z + 0.8);
      const chairBack = boxHelper(room, 0.82, 0.62, 0.10, '#7da797', x, 0.86, z + 1.12);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x - 0.35, 0.24, z + 0.55);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x + 0.35, 0.24, z + 0.55);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x - 0.35, 0.24, z + 1.05);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x + 0.35, 0.24, z + 1.05);

      const bpCol = backpackColors[n % backpackColors.length];
      boxHelper(room, 0.46, 0.52, 0.22, bpCol, x, 0.78, z + 1.25);
      boxHelper(room, 0.36, 0.26, 0.08, '#fffdf0', x, 0.70, z + 1.38);

      const hit = boxHelper(room, 1.35, 0.015, 1.55, '#b5c597', x, 0.015, z + 0.45);
      hit.material.transparent = true;
      hit.material.opacity = 0.08;
      hit.userData.seat = n;

      seats.push({ n, x, z: z + 0.75, hit, chair: chairSeat });

      const number = labelHelper(
        room, String(n).padStart(2, '0'),
        x, 1.025, z + 0.08,
        0.4, 0.18, '#caa170', '#765d41'
      );
      number.rotation.x = -Math.PI / 2;

      for (const part of room.children.slice(firstPart)) {
        part.userData.seat = n;
        seatTargets.push(part);
      }
    }
  }
  addContactShadows(room, seats.map(s => [s.x, s.z - 0.25, 1.9, 2.2, 0.006]), 0.24);
  room.userData.drawCallsSaved = batchStaticMeshes(room, {
    keepRaycasts: true,
    exclude: node =>
      node.name === 'soft-contact-shadows' ||
      node.name === 'sunlight-shafts' ||
      node.userData.isAnimated
  });
}
