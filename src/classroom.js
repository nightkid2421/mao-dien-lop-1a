import * as THREE from 'three';
import {detailedBox,sharedCylinder,schoolMaterial,addContactShadows,batchStaticMeshes} from './graphics-assets.js';

function createBox(parent, w, h, d, color, x, y, z, matProps = {}) {
  const geo = detailedBox(w,h,d);
  const mat = schoolMaterial(color,matProps);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createCyl(parent, r, h, color, x, y, z, r2 = r, seg = 16) {
  const geo = sharedCylinder(r,h,r2,seg);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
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

export function buildClassroom(room, seats, seatTargets, boxHelper, labelHelper) {
  const classroomGroup = new THREE.Group();
  room.add(classroomGroup);

  // 1. Neutral ceramic floor with fine grout and stone grain.
  createBox(classroomGroup,18.4,.28,16.4,'#dedbd1',0,-.16,0,{surface:'class-floor',roughness:.78});

  // 2. Front Wall, Side Walls & Back Wall
  // Front wall (warm cream tone)
  createBox(classroomGroup, 18.4, 5.2, 0.35, '#faf1d8', 0, 2.5, -8.0);
  // Left wall with high classroom windows
  createBox(classroomGroup, 0.35, 3.8, 16.4, '#f8eed2', -9.1, 1.8, 0);
  // Right wall (corridor side)
  createBox(classroomGroup, 0.35, 1.4, 16.4, '#ecdcb8', 9.1, 0.7, 0);
  // Back wall base
  createBox(classroomGroup, 18.4, 1.2, 0.35, '#ecdcb8', 0, 0.6, 8.0);

  // Baseboards / Skirting board (Len chân tường gỗ ấm cúng)
  createBox(classroomGroup, 18.4, 0.28, 0.42, '#8d633e', 0, 0.14, -7.8);
  createBox(classroomGroup, 0.42, 0.28, 16.4, '#8d633e', -8.9, 0.14, 0);

  // 3. Teacher Podium (Bục giảng gỗ nâng cao)
  createBox(classroomGroup, 18.2, 0.16, 3.2, '#b8895b', 0, 0.08, -6.4);

  // 4. Large Green Chalkboard Frame & Details
  // Wooden outer frame (placed safely behind the green canvas board)
  createBox(classroomGroup, 8.6, 3.1, 0.12, '#6d4527', 0, 2.55, -7.7);
  // Chalk tray below the blackboard
  createBox(classroomGroup, 8.4, 0.1, 0.28, '#52341b', 0, 0.98, -7.56);
  // Sticks of chalk & eraser on the tray
  createBox(classroomGroup, 0.45, 0.06, 0.16, '#3d2817', -2.2, 1.04, -7.56); // Wooden eraser
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ffffff', -1.2, 1.02, -7.56); // White chalk
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ffea79', -1.0, 1.02, -7.56); // Yellow chalk
  createBox(classroomGroup, 0.12, 0.03, 0.03, '#ff8fa3', -0.8, 1.02, -7.56); // Pink chalk

  // 5. Above the chalkboard: a single school slogan
  // Red Slogan Banner: "TIÊN HỌC LỄ  ★  HẬU HỌC VĂN" at the very top
  const topBannerTex = createTextCanvas(
    'TIÊN HỌC LỄ  ★  HẬU HỌC VĂN',
    1024, 140, '#c72c21', '#ffea79',
    'bold 56px "Be Vietnam Pro", Arial, sans-serif'
  );
  const topBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 0.65),
    new THREE.MeshStandardMaterial({ map: topBannerTex, roughness: 0.5 })
  );
  topBanner.position.set(0, 4.72, -7.78);
  classroomGroup.add(topBanner);

  // Gold-framed Portrait of Uncle Ho (Ảnh Bác Hồ với thiếu nhi Việt Nam)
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
    new THREE.MeshStandardMaterial({ map: uncleHoTex, roughness: 0.5 })
  );
  uncleHoMesh.position.set(0, 3.82, -7.77);
  classroomGroup.add(uncleHoMesh);
  createBox(classroomGroup, 1.75, 1.25, 0.06, '#f5c542', 0, 3.82, -7.81, { metalness: 0.6, roughness: 0.3 }); // Gold leaf frame

  // Traditional 3-blade ceiling fans (Quạt trần Điện cơ Thống Nhất trường học)
  for (const fz of [-3.5, 1.5, 6.0]) {
    createCyl(classroomGroup, 0.04, 0.6, '#3a3a3a', 0, 4.7, fz); // Downrod
    const hub = createCyl(classroomGroup, 0.22, 0.12, '#3a7260', 0, 4.38, fz); // Motor hub
    hub.castShadow = true;
    for (let b = 0; b < 3; b++) {
      const a = (b * Math.PI * 2) / 3;
      const blade = createBox(classroomGroup, 1.25, 0.02, 0.18, '#2f5e4f', Math.cos(a) * 0.68, 4.38, fz + Math.sin(a) * 0.68);
      blade.rotation.y = a;
      blade.rotation.z = 0.08;
    }
  }

  // Left of board: "5 ĐIỀU BÁC HỒ DẠY"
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
    i => i === 0 ? 'bold 50px "Be Vietnam Pro", Arial' : '36px "Be Vietnam Pro", Arial'
  );
  const rules5Mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.55),
    new THREE.MeshStandardMaterial({ map: uncleHo5RulesTex, roughness: 0.6 })
  );
  rules5Mesh.position.set(-5.6, 3.2, -7.78);
  classroomGroup.add(rules5Mesh);
  createBox(classroomGroup, 2.3, 1.65, 0.06, '#8d633e', -5.6, 3.2, -7.82); // Wooden frame

  // Right of board: "NỘI QUY LỚP 1A" (Class Rules)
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
    i => i === 0 ? 'bold 50px "Be Vietnam Pro", Arial' : '36px "Be Vietnam Pro", Arial'
  );
  const classRulesMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 1.55),
    new THREE.MeshStandardMaterial({ map: classRulesTex, roughness: 0.6 })
  );
  classRulesMesh.position.set(5.6, 3.2, -7.78);
  classroomGroup.add(classRulesMesh);
  createBox(classroomGroup, 2.3, 1.65, 0.06, '#8d633e', 5.6, 3.2, -7.82);

  // 6. Teacher's Desk & Elevated Items
  // Teacher desk with warm mahogany wood
  createBox(classroomGroup, 2.8, 1.05, 1.1, '#a67244', -5.0, 0.7, -6.3);
  // Red-and-white checkered desk runner / cloth
  createBox(classroomGroup, 2.6, 0.04, 0.9, '#c74438', -5.0, 1.25, -6.3);

  // Items on Teacher's Desk:
  // Globe (Quả địa cầu tí hon)
  const globeStand = createCyl(classroomGroup, 0.08, 0.2, '#cda250', -5.8, 1.38, -6.3);
  const globeSphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshStandardMaterial({ color: '#3a86c8', roughness: 0.4 })
  );
  globeSphere.position.set(-5.8, 1.58, -6.3);
  classroomGroup.add(globeSphere);

  // Vase with fresh sunflowers / flowers (Lọ hoa tươi bàn cô giáo)
  const vase = createCyl(classroomGroup, 0.1, 0.28, '#ffffff', -4.2, 1.42, -6.3, 0.07);
  // Flowers in vase
  for (let f = 0; f < 3; f++) {
    const fl = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 6, 4),
      new THREE.MeshStandardMaterial({ color: '#f9ca24', roughness: 0.5 })
    );
    fl.position.set(-4.2 + (f - 1) * 0.08, 1.64, -6.3);
    classroomGroup.add(fl);
  }

  // Teacher's textbooks & lesson planner notebook
  createBox(classroomGroup, 0.38, 0.07, 0.28, '#2b7a78', -4.9, 1.3, -6.3);
  createBox(classroomGroup, 0.35, 0.05, 0.26, '#e85a4f', -4.9, 1.36, -6.3);
  // Pen holder with colorful pens
  createCyl(classroomGroup, 0.06, 0.14, '#fff9e6', -5.4, 1.35, -6.3);

  // Teacher's comfortable wooden chair
  createBox(classroomGroup, 0.75, 0.1, 0.7, '#7d5230', -5.0, 0.62, -7.1);
  createBox(classroomGroup, 0.75, 0.85, 0.1, '#7d5230', -5.0, 1.05, -7.4);
  createCyl(classroomGroup, 0.05, 0.6, '#3a3a3a', -5.25, 0.3, -7.3);
  createCyl(classroomGroup, 0.05, 0.6, '#3a3a3a', -4.75, 0.3, -7.3);
  createCyl(classroomGroup, 0.05, 0.6, '#3a3a3a', -5.25, 0.3, -6.9);
  createCyl(classroomGroup, 0.05, 0.6, '#3a3a3a', -4.75, 0.3, -6.9);

  // 7. Left Wall - Large Arched Windows with Sunbeams & Green Trees View
  for (const z of [-4, 0, 4]) {
    // Window opening frame
    createBox(classroomGroup, 0.18, 2.2, 2.8, '#ffffff', -8.88, 2.2, z);
    // Translucent sunny glass
    createBox(classroomGroup, 0.08, 2.0, 2.6, '#c6e7f0', -8.84, 2.2, z, {
      transparent: true, opacity: .45, roughness: .12, metalness: 0, envMapIntensity: 1.25
    });
    // Window mullions (Khung chia ô cửa sổ)
    createBox(classroomGroup, 0.12, 0.08, 2.6, '#82a997', -8.76, 2.2, z);
    createBox(classroomGroup, 0.12, 2.0, 0.08, '#82a997', -8.76, 2.2, z);

    // Warm classroom curtains tied with ribbon
    createBox(classroomGroup, 0.14, 2.2, 0.35, '#f4d58d', -8.72, 2.2, z - 1.25, {surface: 'fabric'});
    createBox(classroomGroup, 0.14, 2.2, 0.35, '#f4d58d', -8.72, 2.2, z + 1.25, {surface: 'fabric'});
  }

  // 8. Right Side Classroom Features
  // Reading Corner / "GÓC THƯ VIỆN THÂN THIỆN" bookshelf
  const bookShelfX = 8.6, bookShelfZ = 3.5;
  createBox(classroomGroup, 0.75, 2.4, 2.8, '#a67244', bookShelfX, 1.2, bookShelfZ);
  // Shelves & colorful books
  const bookColors = ['#e63946', '#457b9d', '#2a9d8f', '#e9c46a', '#f4a261', '#9b5de5', '#00bbf9'];
  for (let s = 0; s < 3; s++) {
    const shelfY = 0.45 + s * 0.75;
    createBox(classroomGroup, 0.7, 0.06, 2.7, '#85562e', bookShelfX, shelfY, bookShelfZ);
    // Rows of cute storybooks
    for (let b = 0; b < 10; b++) {
      createBox(
        classroomGroup, 0.45, 0.45, 0.08,
        bookColors[(s * 3 + b) % bookColors.length],
        bookShelfX, shelfY + 0.25, bookShelfZ - 1.1 + b * 0.24
      );
    }
  }
  // Sign above the bookshelf
  const libTex = createTextCanvas(
    'GÓC THƯ VIỆN LỚP 1A', 512, 120,
    '#32746d', '#fff275', 'bold 42px "Be Vietnam Pro", Arial'
  );
  const libMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.45),
    new THREE.MeshStandardMaterial({ map: libTex, roughness: 0.6 })
  );
  libMesh.position.set(bookShelfX - 0.4, 2.65, bookShelfZ);
  libMesh.rotation.y = -Math.PI / 2;
  classroomGroup.add(libMesh);

  // Creative Art Display / "GÓC SÁNG TẠO" (Tranh vẽ của các bé lớp 1A)
  const artZ = -2.5;
  createBox(classroomGroup, 0.1, 2.2, 3.6, '#dfc298', 8.85, 2.2, artZ);
  // Drawings pinned with colorful pins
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
      new THREE.MeshStandardMaterial({ map: drawingTex, roughness: 0.8 })
    );
    dMesh.position.set(8.78, 1.6 + row * 1.05, artZ - 0.8 + col * 1.6);
    dMesh.rotation.y = -Math.PI / 2;
    classroomGroup.add(dMesh);
  }

  return classroomGroup;
}

/* ──────────────────── DETAILED STUDENT DESKS & CHAIRS ──────────────────── */
export function buildStudentSeats(room, seats, seatTargets, boxHelper, labelHelper) {
  // 5 rows x 8 columns = 40 seats
  // Backpack colors for little 1st graders
  const backpackColors = ['#f78259', '#3f88c5', '#52b788', '#e05780', '#e9c46a', '#7209b7', '#00bbf9'];
  const notebookColors = ['#ffd166', '#06d6a0', '#118ab2', '#ef476f', '#f78c6b'];

  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const x = (col - 3.5) * 1.75 + (col < 4 ? -0.35 : 0.35);
      const z = -3.6 + row * 2.0;
      const n = row * 8 + col + 1;
      const firstPart = room.children.length;

      // Desk Top - Warm solid wood with smooth surface & rounded aesthetic
      boxHelper(room, 1.35, 0.12, 0.78, '#cfa472', x, 0.95, z);
      // Desk book compartment shelf under desktop
      boxHelper(room, 1.25, 0.05, 0.68, '#b8895b', x, 0.68, z);
      // Desk steel legs (Khung sắt sơn tĩnh điện xanh rêu/ghi sáng)
      boxHelper(room, 0.06, 0.92, 0.68, '#59695c', x - 0.52, 0.46, z);
      boxHelper(room, 0.06, 0.92, 0.68, '#59695c', x + 0.52, 0.46, z);
      // Bottom foot crossbar
      boxHelper(room, 1.1, 0.04, 0.04, '#59695c', x, 0.06, z);

      // School accessories on the desk:
      // Student notebook (Vở tập viết ô ly lớp 1)
      const nbCol = notebookColors[n % notebookColors.length];
      boxHelper(room, 0.35, 0.025, 0.28, nbCol, x - 0.28, 1.025, z);
      // Pencil case (Hộp bút nhỏ xinh)
      boxHelper(room, 0.12, 0.04, 0.32, '#f8b195', x + 0.35, 1.03, z);
      // Yellow pencil
      boxHelper(room, 0.02, 0.02, 0.22, '#ffea79', x + 0.25, 1.025, z);

      // Chair - Wooden seat & curved backrest
      const chairSeat = boxHelper(room, 0.82, 0.11, 0.72, '#7da797', x, 0.50, z + 0.8);
      const chairBack = boxHelper(room, 0.82, 0.62, 0.10, '#7da797', x, 0.86, z + 1.12);
      // Chair steel legs
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x - 0.35, 0.24, z + 0.55);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x + 0.35, 0.24, z + 0.55);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x - 0.35, 0.24, z + 1.05);
      boxHelper(room, 0.05, 0.48, 0.05, '#59695c', x + 0.35, 0.24, z + 1.05);

      // Cute School Backpack hanging on the back of the chair (Cặp sách / Ba lô đi học)
      const bpCol = backpackColors[n % backpackColors.length];
      boxHelper(room, 0.46, 0.52, 0.22, bpCol, x, 0.78, z + 1.25);
      // Backpack front pocket & straps
      boxHelper(room, 0.36, 0.26, 0.08, '#fffdf0', x, 0.70, z + 1.38);

      // Interactive Click Target Ground Plate
      const hit = boxHelper(room, 1.35, 0.015, 1.55, '#b5c597', x, 0.015, z + 0.45);
      hit.material.transparent = true;
      hit.material.opacity = 0.08;
      hit.userData.seat = n;

      seats.push({ n, x, z: z + 0.75, hit, chair: chairSeat });

      // Seat Number Label on Desk Top
      const number = labelHelper(
        room, String(n).padStart(2, '0'),
        x, 1.025, z + 0.08,
        0.4, 0.18, '#caa170', '#765d41'
      );
      number.rotation.x = -Math.PI / 2;

      // Assign seat number to all meshes in this desk unit for raycasting
      for (const part of room.children.slice(firstPart)) {
        part.userData.seat = n;
        seatTargets.push(part);
      }
    }
  }
  addContactShadows(room,seats.map(s=>[s.x,s.z-.25,1.9,2.2,.006]),.24);
  room.userData.drawCallsSaved=batchStaticMeshes(room,{keepRaycasts:true,exclude:node=>node.name==='soft-contact-shadows'});
}
