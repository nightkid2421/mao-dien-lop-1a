import * as THREE from 'three';
import { detailedBox, sharedCylinder, sharedSphere, schoolMaterial, addContactShadows, batchStaticMeshes } from './graphics-assets.js';
import { addLeafCanopy, addPhoenixBlossoms } from './tree-foliage.js';
import { buildPlayground } from './playground.js';
import { buildSecondaryCampus } from './secondary-campus.js';

/* Helper mesh creators */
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
  const mat = schoolMaterial(color, { roughness: 0.85, ...matProps });
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function createTextCanvas(text, w = 1024, h = 160, bg = '#fff4d7', fg = '#375d4b', fontSize = 66, font = 'bold 66px Arial', options = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (bg !== 'transparent') {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
  }
  if (options.borderColor) {
    ctx.strokeStyle = options.borderColor;
    ctx.lineWidth = options.borderWidth || 10;
    ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
  }
  ctx.fillStyle = fg;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const lines = String(text).split('\n');
  if (lines.length === 1) {
    ctx.fillText(lines[0], w / 2, h / 2 + 2, w * 0.92);
  } else {
    const step = h / (lines.length + 0.6);
    const startY = (h - step * (lines.length - 1)) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, w / 2, startY + idx * step, w * 0.88);
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeCanvasLabel(parent, text, x, y, z, w = 4, h = 0.7, bg = '#fff4d7', fg = '#375d4b', fontSize = 66, options = {}) {
  const isTall = h > w * 1.4;
  const cw = isTall ? 320 : 1024;
  const ch = isTall ? 920 : 160;
  const tex = createTextCanvas(text, cw, ch, bg, fg, fontSize, `bold ${fontSize}px "Be Vietnam Pro", Arial, sans-serif`, options);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.48,
      side: THREE.DoubleSide,
      transparent: bg === 'transparent'
    })
  );
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

/* Crisp mathematically exact 5-pointed Vietnamese star flag texture */
function createVietnamFlagTexture() {
  const w = 512, h = 340;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  // Rich crimson silk with subtle woven sheen
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, '#e3261d');
  g.addColorStop(0.5, '#da2119');
  g.addColorStop(1, '#c41912');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Exact 5-pointed golden star
  const cx = w / 2, cy = h / 2, outerR = 96, innerR = 37;
  ctx.fillStyle = '#ffeb3b';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let sharedFlagTexture;
export function createBillowingFlag(parent, poleX, y, poleZ, width = 1.85, height = 1.2) {
  sharedFlagTexture ??= createVietnamFlagTexture();
  const geo = new THREE.PlaneGeometry(width, height, 18, 10);
  // Shift geometry so x=0 is anchored cleanly to the flagpole mast
  geo.translate(width / 2, 0, 0);
  const basePos = new Float32Array(geo.attributes.position.array);
  const mat = new THREE.MeshStandardMaterial({
    map: sharedFlagTexture,
    roughness: 0.56,
    metalness: 0.04,
    side: THREE.DoubleSide
  });
  const flag = new THREE.Mesh(geo, mat);
  flag.position.set(poleX + 0.06, y, poleZ);
  flag.castShadow = true;
  flag.userData.isFlag = true;
  flag.userData.flagWidth = width;
  flag.userData.flagBasePos = basePos;
  parent.add(flag);
  return flag;
}

export function animateFlag(flagMesh, timeMs) {
  if (!flagMesh?.geometry || !flagMesh.userData.flagBasePos) return;
  const t = timeMs * 0.0042;
  const pos = flagMesh.geometry.attributes.position;
  const base = flagMesh.userData.flagBasePos;
  const w = flagMesh.userData.flagWidth || 1.85;
  for (let i = 0; i < pos.count; i++) {
    const bx = base[i * 3];
    const by = base[i * 3 + 1];
    const u = Math.max(0, bx / w); // 0 at pole, 1 at trailing edge
    const wave1 = Math.sin(u * 5.2 - t * 1.45 + by * 0.9) * 0.14 * u;
    const wave2 = Math.sin(u * 9.5 - t * 2.2 - by * 1.6) * 0.045 * u * u;
    pos.array[i * 3] = bx - u * u * 0.05;
    pos.array[i * 3 + 1] = by + Math.sin(u * 3.8 - t) * 0.03 * u;
    pos.array[i * 3 + 2] = wave1 + wave2;
  }
  pos.needsUpdate = true;
  flagMesh.geometry.computeVertexNormals();
}

/* Crisp School Clock Pediment with real animated hands */
let sharedClockFaceTex;
function createClockFaceTexture() {
  if (sharedClockFaceTex) return sharedClockFaceTex;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2, cy = size / 2;

  ctx.fillStyle = '#fffcf0';
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#9b351e';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#d4a238';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 102, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI * 2) / 60;
    const isHour = i % 5 === 0;
    ctx.strokeStyle = isHour ? '#22382f' : '#857862';
    ctx.lineWidth = isHour ? 5 : 2;
    const r1 = isHour ? 82 : 90;
    const r2 = 97;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.stroke();
  }

  ctx.fillStyle = '#1f3b2e';
  ctx.font = 'bold 20px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [num, ang] of [['12', -Math.PI / 2], ['3', 0], ['6', Math.PI / 2], ['9', Math.PI]]) {
    ctx.fillText(num, cx + Math.cos(ang) * 65, cy + Math.sin(ang) * 65);
  }

  sharedClockFaceTex = new THREE.CanvasTexture(c);
  sharedClockFaceTex.colorSpace = THREE.SRGBColorSpace;
  return sharedClockFaceTex;
}

export function buildClockPediment(parent, x, y, z, accentColor = '#a84d36', wallColor = '#f7e3af') {
  const g = new THREE.Group();
  g.name = 'school-clock-pediment';
  g.position.set(x, y, z);
  parent.add(g);

  // Sculpted gable dormer backing that sits cleanly proud of the pitched roofline
  const pedimentShape = new THREE.Shape();
  pedimentShape.moveTo(-1.35, -0.78);
  pedimentShape.lineTo(1.35, -0.78);
  pedimentShape.lineTo(1.35, 0.05);
  pedimentShape.lineTo(0, 1.02);
  pedimentShape.lineTo(-1.35, 0.05);
  pedimentShape.closePath();
  const pedGeo = new THREE.ExtrudeGeometry(pedimentShape, { depth: 1.45, bevelEnabled: false });
  pedGeo.translate(0, 0, -1.45);
  const pedMesh = new THREE.Mesh(pedGeo, schoolMaterial(wallColor, { surface: 'plaster' }));
  pedMesh.castShadow = pedMesh.receiveShadow = true;
  g.add(pedMesh);

  // Twin sloped terracotta eave caps on the pediment
  for (const side of [-1, 1]) {
    const cap = createBox(g, 1.72, 0.14, 1.68, accentColor, side * 0.72, 0.56, -0.70, { surface: 'roof' });
    cap.rotation.z = side * -0.62;
  }
  // Gold apex finial
  const finial = new THREE.Mesh(
    sharedSphere(0.11, 12, 8),
    schoolMaterial('#f5c542', { metalness: 0.75, roughness: 0.25 })
  );
  finial.position.set(0, 1.15, 0.04);
  g.add(finial);

  // Clock dial housing
  const rim = createCyl(g, 0.62, 0.12, '#9b351e', 0, 0.04, 0.02, 0.62, 24, { roughness: 0.45 });
  rim.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(0.56, 28),
    new THREE.MeshStandardMaterial({ map: createClockFaceTexture(), roughness: 0.35 })
  );
  face.position.set(0, 0.04, 0.09);
  g.add(face);

  // Live animated hour & minute hands pivoted at clock center
  const handMat = new THREE.MeshStandardMaterial({ color: '#1b2e26', roughness: 0.4, metalness: 0.3 });
  const hourPivot = new THREE.Group();
  hourPivot.position.set(0, 0.04, 0.105);
  hourPivot.userData.isAnimated = true;
  const hourBlade = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.30, 0.02), handMat);
  hourBlade.position.y = 0.12;
  hourPivot.add(hourBlade);

  const minPivot = new THREE.Group();
  minPivot.position.set(0, 0.04, 0.115);
  minPivot.userData.isAnimated = true;
  const minBlade = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.42, 0.02), handMat);
  minBlade.position.y = 0.18;
  minPivot.add(minBlade);

  const pin = new THREE.Mesh(sharedSphere(0.045, 10, 8), schoolMaterial('#f5c542', { metalness: 0.8, roughness: 0.2 }));
  pin.position.set(0, 0.04, 0.125);
  g.add(hourPivot, minPivot, pin);

  return { group: g, hourPivot, minPivot };
}

export function updateSchoolClocks(clocks) {
  if (!clocks?.length) return;
  const d = new Date();
  const hours = (d.getHours() % 12) + d.getMinutes() / 60;
  const mins = d.getMinutes() + d.getSeconds() / 60;
  for (const clk of clocks) {
    clk.hourPivot.rotation.z = -(hours / 12) * Math.PI * 2;
    clk.minPivot.rotation.z = -(mins / 60) * Math.PI * 2;
  }
}

/* True triangular ExtrudeGeometry gable — fits cleanly under sloped pitched roofs with ZERO clipping */
export function createTriangularGable(parent, halfSpanZ, heightY, thicknessX, x, baseY, centerZ, wallColor) {
  const shape = new THREE.Shape();
  shape.moveTo(-halfSpanZ, 0);
  shape.lineTo(halfSpanZ, 0);
  shape.lineTo(0, heightY);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thicknessX, bevelEnabled: false });
  geo.rotateY(Math.PI / 2);
  geo.translate(-thicknessX / 2, 0, 0);
  const mesh = new THREE.Mesh(geo, schoolMaterial(wallColor, { surface: 'plaster' }));
  mesh.position.set(x, baseY, centerZ);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);

  // Decorative Vietnamese circular gable ventilation medallion (ô thoáng tròn)
  const vent = createCyl(parent, 0.36, thicknessX + 0.06, '#5a3a22', x, baseY + heightY * 0.42, centerZ, 0.36, 16);
  vent.rotation.z = Math.PI / 2;
  const innerVent = createCyl(parent, 0.26, thicknessX + 0.09, '#2b473b', x, baseY + heightY * 0.42, centerZ, 0.26, 16);
  innerVent.rotation.z = Math.PI / 2;
  return mesh;
}

/* ──────────────────── STYLIZED STUDENT BICYCLE ──────────────────── */
const sharedBikeTireGeo = new THREE.TorusGeometry(0.28, 0.036, 8, 18);
const sharedBikeRimGeo = new THREE.TorusGeometry(0.22, 0.015, 6, 16);
const sharedRosetteGeo = new THREE.TorusGeometry(0.08, 0.015, 8, 16);

function createBicycle(parent, x, z, rotY, frameColor) {
  const bike = new THREE.Group();
  bike.position.set(x, 0, z);
  bike.rotation.y = rotY;
  parent.add(bike);

  const tireMat = schoolMaterial('#273036', { roughness: 0.85 });
  const rimMat = schoolMaterial('#cbd5e1', { metalness: 0.7, roughness: 0.28 });
  const frameMat = schoolMaterial(frameColor, { roughness: 0.36, metalness: 0.25 });

  for (const wx of [-0.46, 0.46]) {
    const tire = new THREE.Mesh(sharedBikeTireGeo, tireMat);
    tire.position.set(wx, 0.31, 0);
    tire.castShadow = true;
    const rim = new THREE.Mesh(sharedBikeRimGeo, rimMat);
    rim.position.set(wx, 0.31, 0);
    bike.add(tire, rim);
  }
  // Frame bars
  const bar1 = new THREE.Mesh(sharedCylinder(0.022, 0.72, 0.022, 8), frameMat);
  bar1.position.set(-0.04, 0.48, 0);
  bar1.rotation.z = 1.18;
  const bar2 = new THREE.Mesh(sharedCylinder(0.022, 0.56, 0.022, 8), frameMat);
  bar2.position.set(0.32, 0.56, 0);
  bar2.rotation.z = 0.26;
  const bar3 = new THREE.Mesh(sharedCylinder(0.02, 0.54, 0.02, 8), frameMat);
  bar3.position.set(-0.26, 0.44, 0);
  bar3.rotation.z = -0.58;
  // Handlebar & saddle
  const handle = new THREE.Mesh(sharedCylinder(0.018, 0.42, 0.018, 8), rimMat);
  handle.position.set(0.26, 0.84, 0);
  handle.rotation.x = Math.PI / 2;
  const seat = createBox(bike, 0.20, 0.06, 0.13, '#3b2c22', -0.18, 0.73, 0);
  // Front wicker basket
  createBox(bike, 0.18, 0.16, 0.24, '#d4a36a', 0.42, 0.72, 0);
  bike.add(bar1, bar2, bar3, handle, seat);
}

/* ──────────────────── DETAILED SCHOOL CAMPUS ──────────────────── */
export function buildSchoolCampus(yard) {
  const campusGroup = new THREE.Group();
  yard.add(campusGroup);

  // Mood-reactive shared materials (automatically updated by applyAtmosphereMood even when batched!)
  const lampMat = new THREE.MeshStandardMaterial({
    color: '#fffbf0',
    emissive: '#ffd166',
    emissiveIntensity: 0.55,
    roughness: 0.2
  });
  lampMat.userData.moodRole = 'lamp';

  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffe8ba',
    emissive: '#ffcf78',
    emissiveIntensity: 0.16,
    roughness: 0.65
  });
  windowGlowMat.userData.moodRole = 'window-glow';

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#8dc2d6',
    transparent: true,
    opacity: 0.48,
    roughness: 0.08,
    metalness: 0.05,
    reflectivity: 0.9,
    clearcoat: 0.8,
    envMapIntensity: 1.5
  });

  // 1. Ground - Multilayered grass base and warm stone courtyard paving
  createBox(campusGroup, 38, 0.4, 30, '#78965c', 0, -0.32, 0, { surface: 'grass' });
  createBox(campusGroup, 26, 0.16, 21, '#cbc6b8', 0, -0.08, 0, { surface: 'paving' });

  // Pavement checkerboard pattern with warm sunlit stone pavers (flat floor tiles don't need shadow casting)
  for (let x = -11; x <= 11; x += 2) {
    for (let z = -8; z <= 8; z += 2) {
      const tile = createBox(
        campusGroup, 1.94, 0.02, 1.94,
        (x + z) % 4 === 1 ? '#d8d3c6' : '#c9c4b5',
        x, 0.005, z,
        { surface: 'paving', roughness: 0.86 }
      );
      tile.castShadow = false;
      tile.receiveShadow = true;
    }
  }

  // Courtyard terracotta perimeter curb border
  for (const curb of [
    createBox(campusGroup, 25.2, 0.035, 0.28, '#c9724e', 0, 0.017, -9.2),
    createBox(campusGroup, 25.2, 0.035, 0.28, '#c9724e', 0, 0.017, 8.8),
    createBox(campusGroup, 0.28, 0.035, 18, '#c9724e', -12.4, 0.017, -0.2),
    createBox(campusGroup, 0.28, 0.035, 18, '#c9724e', 12.4, 0.017, -0.2)
  ]) curb.castShadow = false;

  // Hopscotch / trò chơi nhảy ô tuổi thơ trên sân trường
  const hopscotchColors = ['#f4a261', '#e76f51', '#2a9d8f', '#e9c46a', '#457b9d'];
  for (let i = 0; i < 5; i++) {
    const hop = createBox(campusGroup, 0.9, 0.016, 0.9, hopscotchColors[i], -6, 0.013, 1 + i * 1.05);
    hop.castShadow = false;
    hop.receiveShadow = true;
  }

  // 2. School Main Building - Classic Vietnamese Cream-Yellow Architecture with Scalloped Red Roof
  const wallCol = '#f8e4b0';
  const trimCol = '#e6cc93';
  const roofRed = '#b4482e';
  const roofRidge = '#8e2b18';

  // Main facade body
  createBox(campusGroup, 24, 4.6, 4.6, wallCol, 0, 2.3, -9.2);
  // Granite stone plinth
  createBox(campusGroup, 24.4, 0.36, 4.9, '#9e9382', 0, 0.18, -9.2);
  // Floor cornice molding
  createBox(campusGroup, 24.6, 0.26, 4.85, trimCol, 0, 4.6, -9.2);
  // Attic frieze wall
  createBox(campusGroup, 24.1, 1.25, 4.5, wallCol, 0, 5.32, -9.2);

  // Corridor walkway on ground floor
  createBox(campusGroup, 24.4, 0.25, 1.85, '#dfd4b9', 0, 0.125, -6.6);
  // Corridor canopy roof slab & fascia
  createBox(campusGroup, 24.6, 0.24, 2.05, trimCol, 0, 3.88, -6.6);

  // 2nd-floor decorative balustrade & polished wooden handrail (open center slot so slogan reads crisply)
  createBox(campusGroup, 24.4, 0.09, 0.13, '#6d4527', 0, 4.78, -5.65);
  createBox(campusGroup, 24.4, 0.08, 0.13, '#8d633e', 0, 4.06, -5.65);
  for (let bx = -11.8; bx <= 11.8; bx += 0.48) {
    createCyl(campusGroup, 0.032, 0.64, '#faf5e8', bx, 4.42, -5.65, 0.024, 10);
  }

  // Carved wooden eave brackets (Con sơn đỡ mái trường học)
  for (let k = -11; k <= 11; k += 2.2) {
    const bracket = createBox(campusGroup, 0.18, 0.44, 0.56, '#5c351f', k, 6.08, -6.65);
    bracket.castShadow = true;
  }

  // Traditional Scalloped Sloped Tile Roof (Ngói đỏ)
  const roofFrontGeo = new THREE.BoxGeometry(25.4, 0.28, 3.9, 192, 1, 16);
  const roofPositions = roofFrontGeo.attributes.position;
  for (let i = 0; i < roofPositions.count; i++) {
    if (roofPositions.getY(i) > 0.1) {
      const u = (roofPositions.getX(i) + 12.7) / 25.4;
      roofPositions.setY(i, roofPositions.getY(i) + Math.sin(u * 96 * Math.PI) ** 2 * 0.055);
    }
  }
  roofFrontGeo.computeVertexNormals();
  const roofMat = schoolMaterial(roofRed, { surface: 'roof', roughness: 0.78 });
  const roofFront = new THREE.Mesh(roofFrontGeo, roofMat);
  roofFront.position.set(0, 6.72, -7.95);
  roofFront.rotation.x = 0.46;
  roofFront.castShadow = roofFront.receiveShadow = true;
  campusGroup.add(roofFront);

  const roofBack = new THREE.Mesh(roofFrontGeo, roofMat);
  roofBack.position.set(0, 6.72, -10.45);
  roofBack.rotation.x = -0.46;
  roofBack.castShadow = roofBack.receiveShadow = true;
  campusGroup.add(roofBack);

  // Roof ridge crest beam (Bờ nóc) + ornamental end finials
  createBox(campusGroup, 25.6, 0.34, 0.44, roofRidge, 0, 7.56, -9.2);
  for (const sx of [-12.6, 12.6]) {
    const endOrnament = createBox(campusGroup, 0.28, 0.44, 0.48, roofRidge, sx, 7.72, -9.2);
    endOrnament.rotation.z = sx > 0 ? -0.18 : 0.18;
  }

  // FIX #1: True triangular gables that tuck cleanly beneath the pitched roof (zero clipping!)
  for (const side of [-1, 1]) {
    createTriangularGable(campusGroup, 2.25, 1.56, 0.36, side * 12.02, 5.92, -9.2, wallCol);
  }

  // FIX #2: Elevated iconic rooftop Clock Pediment rising cleanly above the roofline (live animated hands!)
  const primaryClock = buildClockPediment(campusGroup, 0, 6.75, -6.55, roofRed, wallCol);

  // FIX #3: Embossed Gold-Framed Slogan Banner cleanly mounted on the front balcony fascia (100% readable!)
  const sloganRed = '#c2251d';
  createBox(campusGroup, 10.7, 0.80, 0.12, '#f0be46', 0, 4.44, -5.56, { metalness: 0.58, roughness: 0.32 });
  createBox(campusGroup, 10.4, 0.68, 0.14, sloganRed, 0, 4.44, -5.53);
  makeCanvasLabel(campusGroup, 'TIÊN HỌC LỄ  ★  HẬU HỌC VĂN', 0, 4.44, -5.45, 10.1, 0.60, 'transparent', '#ffef85', 52);

  // Classroom doors, glossy windows with warm backlit depth, louvered shutters, and window planters
  for (let i = 0; i < 5; i++) {
    const x = -8.8 + i * 4.4;
    // Structural veranda pillar with molded plinth & capital
    createBox(campusGroup, 0.36, 3.8, 0.36, '#fcf6e4', x - 2, 1.9, -5.7);
    createBox(campusGroup, 0.48, 0.24, 0.48, '#dfd0ae', x - 2, 0.18, -5.7);
    createBox(campusGroup, 0.48, 0.22, 0.48, '#dfd0ae', x - 2, 3.74, -5.7);

    // Classroom wooden/shutter door with recessed panel & brass handle
    createBox(campusGroup, 1.28, 2.72, 0.14, '#27503f', x, 1.36, -6.88);
    createBox(campusGroup, 0.96, 2.40, 0.08, i === 3 ? '#4d7c66' : '#3d6956', x, 1.36, -6.82);
    createCyl(campusGroup, 0.032, 0.12, '#f8d576', x + 0.35, 1.3, -6.75, 0.032, 10, { metalness: 0.65, roughness: 0.28 });

    // Crisp signboard for Class 1A..1E
    const isTargetClass = i === 3;
    makeCanvasLabel(
      campusGroup,
      `LỚP 1${'BCDAE'[i]}`,
      x, 3.06, -6.74, 1.72, 0.42,
      isTargetClass ? '#c4271e' : '#2e5a49',
      isTargetClass ? '#fff2a8' : '#ffffff',
      58,
      { borderColor: isTargetClass ? '#f5c542' : '#7ba695', borderWidth: 8 }
    );

    // Multi-pane classroom window with warm backlit interior depth + sky-reflective glass
    const winX = x + 1.45;
    createBox(campusGroup, 1.72, 1.62, 0.14, '#f8edd2', winX, 2.05, -6.88);
    const backing = new THREE.Mesh(detailedBox(1.44, 1.34, 0.04), windowGlowMat);
    backing.position.set(winX, 2.05, -6.88);
    campusGroup.add(backing);
    const glass = new THREE.Mesh(detailedBox(1.45, 1.35, 0.06), glassMat);
    glass.position.set(winX, 2.05, -6.82);
    campusGroup.add(glass);

    // Window mullions
    createBox(campusGroup, 0.06, 1.35, 0.12, '#356855', winX, 2.05, -6.77);
    createBox(campusGroup, 1.45, 0.06, 0.12, '#356855', winX, 2.05, -6.77);

    // 3D Louvered Wooden Shutters
    for (const shutX of [winX - 0.98, winX + 0.98]) {
      createBox(campusGroup, 0.44, 1.48, 0.05, '#2a5644', shutX, 2.05, -6.74);
      createBox(campusGroup, 0.38, 1.42, 0.03, '#396b57', shutX, 2.05, -6.72);
      for (let l = 0; l < 6; l++) {
        createBox(campusGroup, 0.36, 0.024, 0.045, '#1f4436', shutX, 1.45 + l * 0.22, -6.70);
      }
    }

    // Terracotta window planter box with blooming flowers
    createBox(campusGroup, 1.52, 0.35, 0.42, '#a65d3b', winX, 1.05, -6.5);
    createBox(campusGroup, 1.44, 0.12, 0.34, '#473322', winX, 1.25, -6.5);
    const fcols = ['#ff5e82', '#ffd13b', '#ff9b54', '#ef3b3b', '#52b788'];
    for (let f = 0; f < 5; f++) {
      const fl = new THREE.Mesh(
        sharedSphere(0.095, 8, 6),
        new THREE.MeshStandardMaterial({ color: fcols[(i + f) % fcols.length], roughness: 0.55 })
      );
      fl.position.set(winX - 0.5 + f * 0.25, 1.36, -6.5);
      campusGroup.add(fl);
    }
  }

  // 2.5 Traditional Vietnamese School Drum (Trống trường) placed near Class 1A
  const drumGroup = new THREE.Group();
  drumGroup.name = 'school-drum';
  drumGroup.position.set(6.8, 0.14, -6.35);

  const standMat = schoolMaterial('#6a432d', { roughness: 0.82 });
  const legGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.25, 8);
  for (const sx of [-0.32, 0.32]) {
    const l1 = new THREE.Mesh(legGeo, standMat);
    l1.position.set(sx, 0.6, -0.25);
    l1.rotation.x = 0.3;
    l1.castShadow = true;
    drumGroup.add(l1);

    const l2 = new THREE.Mesh(legGeo, standMat);
    l2.position.set(sx, 0.6, 0.25);
    l2.rotation.x = -0.3;
    l2.castShadow = true;
    drumGroup.add(l2);
  }
  createBox(drumGroup, 0.85, 0.05, 0.05, '#563321', 0, 0.32, -0.22);
  createBox(drumGroup, 0.85, 0.05, 0.05, '#563321', 0, 0.32, 0.22);
  createBox(drumGroup, 0.05, 0.05, 0.6, '#563321', -0.32, 0.7, 0);
  createBox(drumGroup, 0.05, 0.05, 0.6, '#563321', 0.32, 0.7, 0);

  const drumBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 0.84, 24, 1),
    schoolMaterial('#b8281d', { roughness: 0.38, metalness: 0.06 })
  );
  drumBarrel.rotation.z = Math.PI / 2;
  drumBarrel.position.set(0, 0.82, 0);
  drumBarrel.castShadow = true;
  drumBarrel.name = 'drum-barrel';
  drumGroup.add(drumBarrel);

  const goldHoopGeo = new THREE.CylinderGeometry(0.51, 0.51, 0.05, 24, 1, true);
  const goldMat = schoolMaterial('#f5c542', { roughness: 0.28, metalness: 0.55 });
  for (const hx of [-0.3, -0.1, 0.1, 0.3]) {
    const hoop = new THREE.Mesh(goldHoopGeo, goldMat);
    hoop.rotation.z = Math.PI / 2;
    hoop.position.set(hx, 0.82, 0);
    drumGroup.add(hoop);
  }

  const faceGeo = new THREE.CircleGeometry(0.49, 24);
  const faceMat = schoolMaterial('#f2dfc5', { roughness: 0.88 });
  for (const [fx, rotY] of [[-0.421, -Math.PI / 2], [0.421, Math.PI / 2]]) {
    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.set(fx, 0.82, 0);
    face.rotation.y = rotY;
    drumGroup.add(face);
  }

  const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
  const rivetMat = schoolMaterial('#f5c542', { roughness: 0.26, metalness: 0.72 });
  for (const fx of [-0.422, 0.422]) {
    for (let r = 0; r < 16; r++) {
      const a = (r * Math.PI * 2) / 16;
      const rivet = new THREE.Mesh(rivetGeo, rivetMat);
      rivet.position.set(fx, 0.82 + Math.sin(a) * 0.45, Math.cos(a) * 0.45);
      drumGroup.add(rivet);
    }
  }

  const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.45, 8), standMat);
  stick.position.set(0, 0.38, 0.35);
  stick.rotation.set(0.2, 0.3, Math.PI / 2);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), schoolMaterial('#b82c23'));
  head.position.set(0.22, 0.38, 0.35);
  drumGroup.add(stick, head);

  makeCanvasLabel(drumGroup, 'TRỐNG TRƯỜNG', 0, 1.55, 0, 1.3, 0.26, '#b8281d', '#fff4c2', 38);
  campusGroup.add(drumGroup);
  campusGroup.userData.drumGroup = drumGroup;
  campusGroup.userData.drumBarrel = drumBarrel;

  // 2.6 Courtyard Storytelling Props (outside walk/collision corridors!)
  // Wooden School Bulletin Board ("BẢNG TIN ĐỘI") on left courtyard edge
  const board = new THREE.Group();
  board.position.set(-10.8, 0, -4.3);
  board.rotation.y = 0.35;
  campusGroup.add(board);
  createBox(board, 0.11, 2.05, 0.11, '#5e3820', -0.95, 1.02, 0);
  createBox(board, 0.11, 2.05, 0.11, '#5e3820', 0.95, 1.02, 0);
  createBox(board, 2.15, 1.18, 0.12, '#6d4527', 0, 1.48, 0);
  createBox(board, 1.92, 0.96, 0.06, '#234c3a', 0, 1.48, 0.05);
  // Colorful pinned paper notices on bulletin board
  createBox(board, 0.42, 0.50, 0.02, '#fff8db', -0.58, 1.50, 0.09);
  createBox(board, 0.42, 0.50, 0.02, '#e0f2fe', 0.0, 1.46, 0.09);
  createBox(board, 0.42, 0.44, 0.02, '#fce7f3', 0.56, 1.52, 0.09);
  // Mini red tiled roof over bulletin board
  const miniRoof = createBox(board, 2.45, 0.12, 0.68, roofRed, 0, 2.22, 0.04, { surface: 'roof' });
  miniRoof.rotation.x = 0.25;
  makeCanvasLabel(board, 'BẢNG TIN ĐỘI', 0, 2.02, 0.14, 1.4, 0.22, '#c2251d', '#ffef85', 42);

  // Cute Student Bicycle Rack neatly parked along right courtyard side
  createBox(campusGroup, 0.08, 0.08, 3.2, '#475569', 11.4, 0.05, -2.5, { metalness: 0.45, roughness: 0.4 });
  createBicycle(campusGroup, 11.15, -3.5, Math.PI * 0.52, '#ef4444');
  createBicycle(campusGroup, 11.15, -2.4, Math.PI * 0.48, '#0ea5e9');
  createBicycle(campusGroup, 11.15, -1.3, Math.PI * 0.50, '#f59e0b');

  // 3. School Entrance Gate ("CỔNG TRƯỜNG TIỂU HỌC")
  const spearGeometry = new THREE.ConeGeometry(0.06, 0.15, 4);
  const gateCol = '#ead19c';
  const gateRoofCol = '#b94029';

  for (const side of [-1, 1]) {
    // Brick pillars
    createBox(campusGroup, 0.95, 4.0, 0.95, gateCol, side * 3.2, 2.0, 9.2);
    createBox(campusGroup, 1.15, 0.3, 1.15, '#c5ab78', side * 3.2, 0.15, 9.2);
    createBox(campusGroup, 1.28, 0.16, 1.28, '#c5ab78', side * 3.2, 4.08, 9.2);
    createBox(campusGroup, 1.06, 0.12, 1.06, '#dfc79b', side * 3.2, 4.22, 9.2);

    // FIX #4: True vertical multi-line calligraphy gate pillar plaques with gold frame
    const plaqueText = side < 0 ? 'DẠY TỐT\n★\nHỌC TỐT' : 'KỶ CƯƠNG\n★\nTÌNH THƯƠNG';
    makeCanvasLabel(
      campusGroup,
      plaqueText,
      side * 3.2, 2.15, 9.70,
      0.72, 2.28,
      '#991b1b', '#ffec80', 44,
      { borderColor: '#f5c542', borderWidth: 14 }
    );

    // Ornate mood-reactive globe lamp on top of each pillar
    createCyl(campusGroup, 0.16, 0.18, '#2a2a2a', side * 3.2, 4.38, 9.2, 0.12, 12);
    const globe = new THREE.Mesh(sharedSphere(0.26, 16, 12), lampMat);
    globe.position.set(side * 3.2, 4.63, 9.2);
    campusGroup.add(globe);

    // Outer boundary walls with Vietnamese iron railings
    createBox(campusGroup, 9.5, 0.72, 0.46, gateCol, side * 8.6, 0.36, 9.2);
    createBox(campusGroup, 9.5, 0.30, 0.46, gateCol, side * 8.6, 2.2, 9.2);
    for (let rx = 4.2; rx < 13.0; rx += 0.55) {
      createBox(campusGroup, 0.07, 1.55, 0.07, '#294c3e', side * rx, 1.3, 9.2);
      const spear = new THREE.Mesh(
        spearGeometry,
        new THREE.MeshStandardMaterial({ color: '#e5bc54', metalness: 0.6, roughness: 0.28 })
      );
      spear.position.set(side * rx, 2.12, 9.2);
      campusGroup.add(spear);

      const rosette = new THREE.Mesh(
        sharedRosetteGeo,
        new THREE.MeshStandardMaterial({ color: '#294c3e', roughness: 0.55 })
      );
      rosette.position.set(side * rx, 1.35, 9.2);
      campusGroup.add(rosette);
    }

    // Terracotta flowerbed strip inside the front fence
    createBox(campusGroup, 7.6, 0.26, 0.65, '#b6613e', side * 8.4, 0.13, 8.35);
    createBox(campusGroup, 7.3, 0.10, 0.48, '#463220', side * 8.4, 0.24, 8.35);
    for (let bx = 5.2; bx <= 11.4; bx += 0.9) {
      const bush = new THREE.Mesh(
        sharedSphere(0.24, 10, 8),
        new THREE.MeshStandardMaterial({ color: bx % 1.8 < 0.9 ? '#4c8a47' : '#5e9b52', roughness: 0.82 })
      );
      bush.position.set(side * bx, 0.40, 8.35);
      bush.scale.set(1.25, 0.85, 0.9);
      bush.castShadow = true;
      campusGroup.add(bush);
    }
  }

  // Gate canopy beam & pitched red tiled roof
  createBox(campusGroup, 7.4, 0.95, 0.86, '#e6cb94', 0, 4.3, 9.2);
  const gateRoof = createBox(campusGroup, 8.0, 0.30, 1.65, gateRoofCol, 0, 4.95, 9.2, { surface: 'roof' });
  gateRoof.castShadow = true;
  createBox(campusGroup, 8.2, 0.20, 0.30, roofRidge, 0, 5.15, 9.2);

  for (const sx of [-4.05, 4.05]) {
    const eave = createBox(campusGroup, 0.44, 0.18, 0.48, gateRoofCol, sx, 5.10, 9.2);
    eave.rotation.z = sx > 0 ? 0.32 : -0.32;
  }

  // Main School Name Sign with Embossed Gold Frame
  createBox(campusGroup, 6.75, 0.82, 0.10, '#f5c542', 0, 4.3, 9.64, { metalness: 0.68, roughness: 0.26 });
  makeCanvasLabel(
    campusGroup,
    'TRƯỜNG TIỂU HỌC',
    0, 4.3, 9.71,
    6.5, 0.70,
    '#b91c1c', '#fff6a8', 62
  );

  // Sidewalk & entrance ramp leading into the campus
  createBox(campusGroup, 6.0, 0.08, 4.5, '#d2c7ab', 0, 0.04, 11.2, { surface: 'paving' });

  // 4. Grand National Flagpole with 3-tier pedestal & dynamic billowing flag
  const flagX = -4.2, flagZ = -2.5;
  createBox(campusGroup, 2.4, 0.16, 2.4, '#c84e38', flagX, 0.08, flagZ);
  createBox(campusGroup, 1.8, 0.16, 1.8, '#d45b45', flagX, 0.24, flagZ);
  createBox(campusGroup, 1.2, 0.18, 1.2, '#df6953', flagX, 0.40, flagZ);

  createCyl(campusGroup, 0.065, 8.2, '#e4eaf0', flagX, 4.5, flagZ, 0.045, 16, { metalness: 0.75, roughness: 0.22 });
  const finial = new THREE.Mesh(
    sharedSphere(0.14, 12, 8),
    new THREE.MeshStandardMaterial({ color: '#f7d358', metalness: 0.85, roughness: 0.18 })
  );
  finial.position.set(flagX, 8.65, flagZ);
  campusGroup.add(finial);

  const flagMesh = createBillowingFlag(campusGroup, flagX, 7.82, flagZ, 1.85, 1.2);

  // 5. Playground and shaded seating
  const playground = buildPlayground(campusGroup, makeCanvasLabel);

  // 6. Lush Trees with tree wells (Cây phượng vĩ & cây bàng)
  const treeLocations = [
    [-13.5, 7.5, 1.35, 'phoenix'],
    [13.5, 7.5, 1.25, 'bang'],
    [-13.5, -2.5, 1.4, 'bang'],
    [13.5, -2.5, 1.35, 'phoenix'],
    [-9.5, 3.8, 1.05, 'phoenix'],
    [9.5, 3.8, 1.05, 'bang'],
    [-13.5, -10.5, 1.15, 'bang'],
    [13.5, -10.5, 1.15, 'phoenix']
  ];

  for (const [tx, tz, ts, type] of treeLocations) {
    buildLushTree(campusGroup, tx, tz, ts, type, false);
  }

  addContactShadows(campusGroup, [
    [0, -8.5, 26, 7],
    ...treeLocations.map(([tx, tz, ts]) => [tx, tz, 4.1 * ts, 4.1 * ts])
  ], 0.25);
  campusGroup.userData.drawCallsSaved = batchStaticMeshes(campusGroup, {
    mergeByMaterial: true,
    exclude: node =>
      node === playground.group ||
      node.name === 'school-playground' ||
      node === drumGroup ||
      node.userData.isFlag ||
      node.userData.isAnimated
  }) + batchStaticMeshes(drumGroup, { mergeByMaterial: true, exclude: node => node === drumBarrel });

  const secondaryCampus = buildSecondaryCampus(yard, makeCanvasLabel, buildLushTree, {
    createTriangularGable,
    buildClockPediment,
    createBillowingFlag,
    lampMat,
    windowGlowMat,
    glassMat
  });

  const street = new THREE.Group();
  street.name = 'school-connecting-street';
  yard.add(street);
  createBox(street, 65, 0.12, 4, '#d0c6ac', 18, -0.04, 12, { surface: 'paving' });
  createBox(street, 65, 0.08, 0.22, '#e2d4b4', 18, 0.02, 14);
  makeCanvasLabel(street, 'TRƯỜNG THCS →', 7, 1.4, 11.5, 4, 0.6, '#255d78', '#ffffff', 56);

  // Painted crossings and a shared flower border between the two school gates.
  for (const center of [0, 36]) {
    for (let i = -3; i <= 3; i++) {
      createBox(street, .36, .018, 2.45, '#fff6d9', center + i * .62, .094, 12);
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 10.5 + i * 3;
    createBox(street, 2.8, .22, .94, '#ce8259', x, .06, 14.8);
    createBox(street, 2.6, .25, .76, '#53884a', x, .23, 14.8);
    for (let j = -3; j <= 3; j++) {
      const bloom = new THREE.Mesh(sharedSphere(.17, 8, 5),
        schoolMaterial(['#f3544c', '#ffbd36', '#fff2c5'][(j + i + 3) % 3]));
      bloom.position.set(x + j * .35, .4 + (j % 2) * .055, 14.8);
      street.add(bloom);
    }
  }
  batchStaticMeshes(street);
  const clockHands = [primaryClock];
  if (secondaryCampus.userData.clock) clockHands.push(secondaryCampus.userData.clock);

  return {
    campusGroup,
    secondaryCampus,
    flagMesh,
    secondaryFlagMesh: secondaryCampus.userData.flagMesh || null,
    playground,
    clockHands
  };
}

/* ──────────────────── LUSH TREES (CÂY BÀNG & CÂY PHƯỢNG) ──────────────────── */
export function buildLushTree(parent, x, z, scale = 1, type = 'phoenix', ownShadow = true) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  parent.add(g);

  if (ownShadow) addContactShadows(g, [[0, 0, 4.1, 4.1]], 0.30);

  // Brick circular tree well around trunk (Bồn cây xây gạch)
  createCyl(g, 1.35, 0.26, '#c27a52', 0, 0.13, 0, 1.35, 20);
  createCyl(g, 1.2, 0.27, '#3d2c1c', 0, 0.135, 0, 1.2, 16);

  // Trunk & buttress roots
  createCyl(g, 0.29, 2.55, '#6b4f35', 0, 1.27, 0, 0.21, 12);
  for (let a = 0; a < 4; a++) {
    const angle = (a * Math.PI) / 2 + 0.3;
    const rx = Math.cos(angle) * 0.45;
    const rz = Math.sin(angle) * 0.45;
    const root = createCyl(g, 0.12, 0.72, '#6b4f35', rx, 0.3, rz, 0.05, 8);
    root.rotation.z = Math.cos(angle) * 0.4;
    root.rotation.x = -Math.sin(angle) * 0.4;
  }

  // Primary spreading limbs
  const b1 = createCyl(g, 0.15, 1.25, '#6b4f35', -0.32, 2.42, 0.12, 0.09, 8);
  b1.rotation.z = 0.46;
  const b2 = createCyl(g, 0.14, 1.32, '#6b4f35', 0.36, 2.38, -0.2, 0.08, 8);
  b2.rotation.z = -0.42;
  const b3 = createCyl(g, 0.12, 1.05, '#6b4f35', 0.05, 2.5, -0.35, 0.07, 8);
  b3.rotation.x = -0.4;

  // Lush vibrant Ghibli-style layered canopy clusters
  const leafDeep = type === 'phoenix' ? '#3f753a' : '#2f6540';
  const leafMid = type === 'phoenix' ? '#5e9649' : '#4a8550';
  const leafHigh = type === 'phoenix' ? '#84b55b' : '#6fa361';

  const clusters = [
    [0, 3.55, 0, 1.48, leafHigh],
    [-0.92, 2.88, 0.32, 1.18, leafDeep],
    [0.88, 2.95, 0.42, 1.22, leafDeep],
    [0.1, 3.15, -0.92, 1.18, leafMid],
    [-0.56, 3.78, -0.42, 1.06, leafHigh],
    [0.62, 3.85, 0.22, 1.06, leafHigh],
    [0.05, 2.95, 0.78, 1.02, leafMid]
  ];

  const seed = Math.abs(Math.round(x * 317 + z * 997)) + 71;
  addLeafCanopy(g, clusters, seed);

  if (type === 'phoenix') {
    addPhoenixBlossoms(g, clusters, seed + 19);
  }

  return g;
}
