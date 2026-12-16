import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { normalizeAvatar, avatarKey } from './avatar-config.js';
import { syncAvatarGLB } from './avatar-model-loader.js';
import { attachContactShadow } from './pro-animator.js';

// ============================================================
// GRADE 1-5 Vietnamese Primary School 3D Avatars
// Game Studio Masterpiece (Art Director & Technical Artist):
// 100% faithful to the official turnaround concept sheets (Grade 1-5, boy & girl).
// - Proportions: Chibi child anatomy (heart-shaped jaw, chubby cheeks, button nose, slender neck).
// - Eyes: Sparkling Disney/Pixar anime eyes (warm amber/brown iris, golden crescent,
//         crisp dual catchlights, elegant lashes, zero scary sclera gap).
// - Hair: Full volumetric styling with 100% cranial coverage (zero baldness from any angle).
//         DoubleSide shading guarantees seamless solid appearance.
//         Girl: Sculpted 3D bangs with 5 tapered anime locks, side tendrils,
//               Grade 1 bouncy twin pigtails with strawberry pink bows,
//               Grade 2-5 high ponytail with grade-specific scrunchie/ribbon.
//         Boy: Modern stylish layered side-part cut with textured crown tufts and side-swept fringe.
// - Uniform: Peter Pan sailor collar with navy piping (Girl), lapel collar (Boy),
//   khăn quàng đỏ (red pioneer scarf) with 3D central knot and draped silk tails,
//   16-pleat knife skirt in school navy (#223150), tailored shorts, contoured sneakers.
// ============================================================

const cache = new Map();

// ---- Core material helpers ----
const mat = (color, roughness = 0.72, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

// Canonical uniform palette (Stylized Pixar PBR — soft sheen & clearcoat, zero flat gray)
const SHIRT = new THREE.MeshPhysicalMaterial({
  color: '#fbfcfd',
  roughness: 0.54,
  metalness: 0.0,
  sheen: 0.34,
  sheenColor: new THREE.Color('#ffffff'),
  sheenRoughness: 0.62
});
const NAVY = new THREE.MeshPhysicalMaterial({
  color: '#1e2b48',
  roughness: 0.70,
  metalness: 0.0,
  sheen: 0.28,
  sheenColor: new THREE.Color('#7088ba'),
  sheenRoughness: 0.68
});
const TRIM = mat('#151e34', 0.76);           // collar trim, waistband, pocket piping
const SCARF_R = new THREE.MeshPhysicalMaterial({
  color: '#c41b28',
  roughness: 0.44,
  metalness: 0.0,
  sheen: 0.44,
  sheenColor: new THREE.Color('#ff8a93'),
  sheenRoughness: 0.48
});
const HAIR_MAT = new THREE.MeshPhysicalMaterial({
  color: '#1b1412',
  roughness: 0.53,
  metalness: 0.02,
  clearcoat: 0.12,
  clearcoatRoughness: 0.36,
  sheen: 0.22,
  sheenColor: new THREE.Color('#6b5344'),
  side: THREE.DoubleSide
});
const SOCK_W = new THREE.MeshPhysicalMaterial({
  color: '#f8f9fb',
  roughness: 0.72,
  sheen: 0.26,
  sheenColor: new THREE.Color('#ffffff')
});
const SHOE_BOY = new THREE.MeshPhysicalMaterial({
  color: '#25355a',
  roughness: 0.58,
  clearcoat: 0.28,
  clearcoatRoughness: 0.45
});
const SHOE_GRL = new THREE.MeshPhysicalMaterial({
  color: '#ffffff',
  roughness: 0.44,
  clearcoat: 0.38,
  clearcoatRoughness: 0.38
});
const LACE_W = mat('#ffffff', 0.76);
const SOLE_W = mat('#f4f4f4', 0.60);

const skinPalette = {
  light: '#f5cba8',
  warm: '#ebb894',
  tan: '#cf9670',
  deep: '#9c6442'
};

// Backpack colors matching reference sheets: boy=navy, girl=pink
const bagColors = { boy: '#2b4c7e', girl: '#e8668c' };

// Grade-specific ribbon colors (from reference turnaround)
const ribbonColor = { 1: '#f47ab6', 2: '#faedd8', 3: '#b46cc8', 4: '#d090c0', 5: '#e83c8c' };

// Grade proportions (measured from turnaround sheets)
const gradeScales = {
  1: { scale: 0.920, head: 1.06, legLen: 0.92 },
  2: { scale: 0.960, head: 1.03, legLen: 0.95 },
  3: { scale: 1.020, head: 1.00, legLen: 1.00 },
  4: { scale: 1.058, head: 0.97, legLen: 1.04 },
  5: { scale: 1.098, head: 0.94, legLen: 1.08 }
};

// ---- Geometry utilities ----
function shared(key, create) {
  if (!cache.has(key)) cache.set(key, create());
  return cache.get(key);
}

function lathe(pts, segs = 32) {
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
}

function rounded(w, h, d, r = 0.012) {
  return shared(`rbox:${w}:${h}:${d}:${r}`, () => new RoundedBoxGeometry(w, h, d, 3, r));
}

function ball(x, y, z, sx, sy, sz, segW = 20, segH = 14) {
  const g = new THREE.SphereGeometry(1, segW, segH);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

function tube(pts, r = 0.004, tubularSegments = 16) {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))),
    tubularSegments, r, 8, false
  );
}

function merged(parts) {
  const norm = parts.map(p => (p.index ? p.toNonIndexed() : p));
  const geo = mergeGeometries(norm, false);
  for (const p of new Set([...parts, ...norm])) p.dispose();
  return geo;
}

function mkMesh(parent, name, geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.name = name;
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}

function polygon(pts, depth = 0.005) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.002,
    bevelThickness: 0.001,
    bevelSegments: 2,
    steps: 1
  });
}

function whiteVertexColors(geo) {
  const c = new Float32Array(geo.attributes.position.count * 3).fill(1);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}

function skinGeo(parts) {
  return whiteVertexColors(merged(parts));
}

// ============================================================
// EYE TEXTURE — High-Resolution Disney/Pixar Anime Eyes (1024x1024)
// Big sparkling iris, warm amber striations, lower golden crescent,
// dual glossy catchlights, elegant lashes with gentle anime flick.
// NO white sclera above or below the iris!
// ============================================================
function createEyeTexture(isGirl) {
  if (typeof document === 'undefined') return null;
  const S = 1024;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);

  const cx = S / 2, cy = S / 2 - 10;
  c.translate(cx, cy);
  c.scale(1.04, 1.32);
  c.translate(-cx, -cy);

  // Sclera contour: rounded anime almond curve
  c.save();
  c.beginPath();
  c.moveTo(cx - 370, cy + 15);
  c.bezierCurveTo(cx - 200, cy - 260, cx + 200, cy - 260, cx + 370, cy - 10);
  c.bezierCurveTo(cx + 220, cy + 250, cx - 220, cy + 250, cx - 370, cy + 15);
  c.closePath();

  // Sclera fill with soft ambient occlusion shadow along top lid
  const scGrad = c.createLinearGradient(cx, cy - 260, cx, cy + 250);
  scGrad.addColorStop(0, '#c8d4e2');
  scGrad.addColorStop(0.20, '#f8fafc');
  scGrad.addColorStop(1, '#ffffff');
  c.fillStyle = scGrad;
  c.fill();
  c.clip();

  // IRIS: Balanced anime iris (~68% width), leaving clear crisp sclera on sides
  const irisX = cx, irisY = cy - 6, irisR = 230;
  const irisGrad = c.createRadialGradient(irisX, irisY - 35, 18, irisX, irisY, irisR);
  irisGrad.addColorStop(0, '#100704');
  irisGrad.addColorStop(0.35, '#220f07');
  irisGrad.addColorStop(0.65, '#481f0b');
  irisGrad.addColorStop(0.85, '#753612');
  irisGrad.addColorStop(0.96, '#a8521a');
  irisGrad.addColorStop(1, '#150804');
  c.fillStyle = irisGrad;
  c.beginPath();
  c.arc(irisX, irisY, irisR, 0, Math.PI * 2);
  c.fill();

  // Subtle radiating iris striations
  c.save();
  c.translate(irisX, irisY);
  c.lineWidth = 2.4;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 24) {
    c.strokeStyle = a % (Math.PI / 12) < 0.01 ? 'rgba(251, 191, 36, 0.28)' : 'rgba(20, 8, 3, 0.22)';
    c.beginPath();
    c.moveTo(Math.cos(a) * 60, Math.sin(a) * 60);
    c.lineTo(Math.cos(a) * (irisR - 12), Math.sin(a) * (irisR - 12));
    c.stroke();
  }
  c.restore();

  // Warm golden amber crescent in lower third (Pixar glowing eye effect)
  const crescent = c.createRadialGradient(irisX, irisY + 85, 12, irisX, irisY + 85, 125);
  crescent.addColorStop(0, 'rgba(245, 158, 11, 0.85)');
  crescent.addColorStop(0.55, 'rgba(217, 119, 6, 0.40)');
  crescent.addColorStop(1, 'rgba(217, 119, 6, 0)');
  c.fillStyle = crescent;
  c.beginPath();
  c.arc(irisX, irisY + 85, 125, 0, Math.PI * 2);
  c.fill();

  // Pupil: deep obsidian black
  c.fillStyle = '#050201';
  c.beginPath();
  c.arc(irisX, irisY - 8, 86, 0, Math.PI * 2);
  c.fill();

  // Primary Catchlight: glossy white rounded rect at 10:30 o'clock
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(irisX - 68, irisY - 68, 46, 38, -Math.PI / 6, 0, Math.PI * 2);
  c.fill();

  // Soft luminous bloom around primary catchlight
  const hlGlow = c.createRadialGradient(irisX - 68, irisY - 68, 20, irisX - 68, irisY - 68, 65);
  hlGlow.addColorStop(0, 'rgba(255, 255, 255, 0.50)');
  hlGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = hlGlow;
  c.beginPath();
  c.arc(irisX - 68, irisY - 68, 65, 0, Math.PI * 2);
  c.fill();

  // Secondary Catchlight: soft white ellipse at 4:30 o'clock
  c.fillStyle = 'rgba(255, 255, 255, 0.88)';
  c.beginPath();
  c.ellipse(irisX + 72, irisY + 65, 24, 18, Math.PI / 4, 0, Math.PI * 2);
  c.fill();

  // Tiny sparkle dot
  c.fillStyle = 'rgba(255, 255, 255, 0.92)';
  c.beginPath();
  c.arc(irisX - 16, irisY + 80, 10, 0, Math.PI * 2);
  c.fill();

  c.restore();

  // Upper eyelid shadow cast onto eye
  c.save();
  c.beginPath();
  c.moveTo(cx - 370, cy + 15);
  c.bezierCurveTo(cx - 200, cy - 260, cx + 200, cy - 260, cx + 370, cy - 10);
  c.bezierCurveTo(cx + 220, cy + 250, cx - 220, cy + 250, cx - 370, cy + 15);
  c.closePath();
  c.clip();
  const topShadow = c.createLinearGradient(cx, cy - 200, cx, cy + 20);
  topShadow.addColorStop(0, 'rgba(15, 8, 4, 0.38)');
  topShadow.addColorStop(0.65, 'rgba(15, 8, 4, 0.12)');
  topShadow.addColorStop(1, 'rgba(15, 8, 4, 0)');
  c.fillStyle = topShadow;
  c.fillRect(cx - 400, cy - 250, 800, 300);
  c.restore();

  // Upper eyeliner & lashes
  c.beginPath();
  c.moveTo(cx - 380, cy + 18);
  c.bezierCurveTo(cx - 240, cy - 275, cx + 220, cy - 285, cx + 370, cy - 14);
  if (isGirl) {
    // Soft elegant anime wing curving gently up and outward (Pixar style)
    c.bezierCurveTo(cx + 405, cy - 35, cx + 430, cy - 58, cx + 444, cy - 70);
    c.bezierCurveTo(cx + 410, cy - 42, cx + 380, cy - 5, cx + 355, cy + 14);
  } else {
    // Handsome, clean boy upper lid line
    c.bezierCurveTo(cx + 380, cy - 20, cx + 388, cy - 30, cx + 372, cy - 8);
    c.bezierCurveTo(cx + 355, cy + 4, cx + 340, cy + 14, cx + 330, cy + 14);
  }
  c.bezierCurveTo(cx + 205, cy - 225, cx - 225, cy - 220, cx - 380, cy + 18);
  c.closePath();
  c.fillStyle = '#140804';
  c.fill();

  // Subtle lower eyelid contour (natural, no sunken look)
  c.beginPath();
  c.moveTo(cx - 240, cy + 160);
  c.bezierCurveTo(cx - 100, cy + 225, cx + 100, cy + 225, cx + 250, cy + 150);
  c.lineWidth = 4.5;
  c.strokeStyle = 'rgba(75, 38, 25, 0.28)';
  c.stroke();

  // Double eyelid fold
  c.beginPath();
  c.moveTo(cx - 250, cy - 260);
  c.bezierCurveTo(cx - 50, cy - 335, cx + 150, cy - 325, cx + 300, cy - 220);
  c.lineWidth = 9.5;
  c.strokeStyle = 'rgba(75, 38, 25, 0.38)';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// SMILE TEXTURE — Charming Disney/Pixar Child Smile (Wide & Cheerful)
// ============================================================
function createSmileTexture() {
  if (typeof document === 'undefined') return null;
  const W = 512, H = 256;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2 - 10;

  // Cheerful gentle smile cavity
  c.beginPath();
  c.moveTo(cx - 110, cy - 8);
  c.bezierCurveTo(cx - 50, cy - 20, cx + 50, cy - 20, cx + 110, cy - 8);
  c.bezierCurveTo(cx + 80, cy + 42, cx - 80, cy + 42, cx - 110, cy - 8);
  c.closePath();
  c.fillStyle = '#481318';
  c.fill();

  c.save();
  c.beginPath();
  c.moveTo(cx - 110, cy - 8);
  c.bezierCurveTo(cx - 50, cy - 20, cx + 50, cy - 20, cx + 110, cy - 8);
  c.bezierCurveTo(cx + 80, cy + 42, cx - 80, cy + 42, cx - 110, cy - 8);
  c.closePath();
  c.clip();

  // Pearly white upper teeth strip
  c.fillStyle = '#f8fafc';
  c.fillRect(cx - 95, cy - 20, 190, 20);

  // Soft pink tongue / lower mouth glow
  const tGrad = c.createRadialGradient(cx, cy + 32, 8, cx, cy + 32, 45);
  tGrad.addColorStop(0, '#f27888');
  tGrad.addColorStop(1, '#cb4858');
  c.fillStyle = tGrad;
  c.beginPath();
  c.arc(cx, cy + 32, 45, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Delicate upper lip line
  c.beginPath();
  c.moveTo(cx - 126, cy - 10);
  c.bezierCurveTo(cx - 52, cy - 18, cx + 52, cy - 18, cx + 126, cy - 10);
  c.lineWidth = 8.5;
  c.lineCap = 'round';
  c.strokeStyle = '#b43d48';
  c.stroke();

  // Cute upturned mouth corner dimples
  for (const s of [-1, 1]) {
    c.beginPath();
    c.arc(cx + s * 124, cy - 11, 4.2, 0, Math.PI * 2);
    c.fillStyle = '#9c323b';
    c.fill();
  }

  // Soft rosy lower lip contour and highlight
  c.beginPath();
  c.moveTo(cx - 64, cy + 44);
  c.bezierCurveTo(cx - 24, cy + 60, cx + 24, cy + 60, cx + 64, cy + 44);
  c.lineWidth = 7.5;
  c.lineCap = 'round';
  c.strokeStyle = 'rgba(196, 68, 82, 0.62)';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// BLUSH TEXTURE — Airbrushed Peach-Pink Glow
// ============================================================
function createBlushTexture() {
  if (typeof document === 'undefined') return null;
  const S = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S / 2;
  const g = c.createRadialGradient(cx, cy, 6, cx, cy, cx * 0.90);
  g.addColorStop(0, 'rgba(255, 110, 122, 0.48)');
  g.addColorStop(0.50, 'rgba(255, 120, 130, 0.24)');
  g.addColorStop(1, 'rgba(255, 130, 140, 0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(cx, cy, cx * 0.90, 0, Math.PI * 2);
  c.fill();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// HEAD — Sculpted Pixar Chibi Child Head (True 3D Profile & Cheeks)
// Proportional child anatomy: width ~0.340, height ~0.340, depth ~0.320.
// Distinct 3D profile: perky upturned nose bridge & tip jutting forward (+26mm),
// chubby cheek apples, soft heart-shaped jaw, and small rounded chin.
// Eyes at y = -0.010, nose at y = -0.038, smile at y = -0.078, chin at y = -0.142.
// ============================================================
function childHead() {
  return shared('ref-head-v22', () => {
    const geo = new THREE.SphereGeometry(1, 64, 48);
    const p = geo.attributes.position;
    const colors = [];

    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);

      let hx = x * 0.162;
      let hy = y * 0.178;
      let hz = z * 0.156;

      if (z > 0) {
        // Recessed eye sockets: width 0.112 positioned at x = ±0.062, y = -0.010
        const eyeDist = ((Math.abs(hx) - 0.062) ** 2) / 0.0030 + ((hy - (-0.010)) ** 2) / 0.0024;
        const socket = Math.exp(-eyeDist);
        hz -= socket * 0.014;

        // Chubby cheek apples (swelling forward and outward)
        const ckDist = ((Math.abs(hx) - 0.082) ** 2) / 0.0026 + ((hy - (-0.038)) ** 2) / 0.0020;
        const cheek = Math.exp(-ckDist);
        hx += Math.sign(hx) * cheek * 0.012;
        hz += cheek * 0.020;

        // Soft button nose (organic 3D contour)
        const noseDist = (hx ** 2) / 0.00014 + ((hy - (-0.038)) ** 2) / 0.00020;
        const nose = Math.exp(-noseDist);
        hz += nose * 0.018;

        // Nose bridge connecting brow to tip
        const bridgeDist = (hx ** 2) / 0.00010 + ((hy - (-0.012)) ** 2) / 0.0008;
        hz += Math.exp(-bridgeDist) * 0.009;

        // Upper lip curve
        const uLipDist = (hx ** 2) / 0.0006 + ((hy - (-0.062)) ** 2) / 0.00014;
        hz += Math.exp(-uLipDist) * 0.008;

        // Lower lip curve
        const lLipDist = (hx ** 2) / 0.0006 + ((hy - (-0.092)) ** 2) / 0.00016;
        hz += Math.exp(-lLipDist) * 0.007;

        // Soft rounded chin jutting forward
        const chinDist = (hx ** 2) / 0.0018 + ((hy - (-0.130)) ** 2) / 0.0014;
        const chin = Math.exp(-chinDist);
        hz += chin * 0.013;
      }

      // Soft, chubby child jaw (Pixar chibi proportions - round & adorable!)
      if (hy < -0.03) {
        const jt = THREE.MathUtils.clamp((-hy - 0.03) / 0.12, 0, 1);
        hx *= 1 + jt * .06;
      }

      p.setXYZ(i, hx, hy, hz);

      // Baked vertex-color rosy cheek blush, soft ambient occlusion and lip tint
      let r = 1, g = 1, b = 1;
      if (z > 0) {
        // Rosy cheek blush
        const blush = Math.exp(-(((Math.abs(hx) - 0.082) ** 2) / 0.0022 + ((hy - (-0.038)) ** 2) / 0.0018)) * 0.45;
        r += blush * 0.08;
        g -= blush * 0.48;
        b -= blush * 0.42;

        // Soft lip tint
        const lip = Math.exp(-((hx ** 2) / 0.0006 + ((hy - (-0.078)) ** 2) / 0.00028)) * 0.40;
        r += lip * 0.05;
        g -= lip * 0.42;
        b -= lip * 0.36;

        // Subtle ambient occlusion under brow and jaw
        const browOccl = Math.exp(-((hy - 0.032) ** 2) / 0.0015) * 0.08;
        const jawOccl = hy < -0.08 ? Math.min(0.12, (-hy - 0.08) * 1.2) : 0;
        r -= (browOccl + jawOccl) * 0.25;
        g -= (browOccl + jawOccl) * 0.30;
        b -= (browOccl + jawOccl) * 0.28;
      } else {
        r *= 0.94; g *= 0.93; b *= 0.92;
      }
      colors.push(Math.min(1, Math.max(0.2, r)), Math.min(1, Math.max(0.2, g)), Math.min(1, Math.max(0.2, b)));
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// EYE GEOMETRY — Smooth convex eyeball dome (Width 0.112, Height 0.106)
// Curved to hug facial socket curvature seamlessly.
// ============================================================
function eyeGeo(isRight = false) {
  return shared(`eye-geo-v23:${isRight ? 'R' : 'L'}`, () => {
    const geo = new THREE.PlaneGeometry(0.104, 0.108, 16, 16);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      const r2 = (x / 0.052) ** 2 + (y / 0.054) ** 2;
      const zCurv = r2 < 1 ? Math.sqrt(1 - r2) * 0.010 : 0;
      p.setZ(i, zCurv - (x * x * 0.32 + y * y * 0.30));
    }
    if (isRight) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    }
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// SMILE GEOMETRY (Width 0.100, Height 0.052)
// ============================================================
function smileGeo() {
  return shared('smile-geo-v23', () => {
    const geo = new THREE.PlaneGeometry(0.100, 0.052, 14, 10);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, -(x * x * 0.50 + y * y * 0.35));
    }
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// FACE DETAILS
// ============================================================
const _eyeTexG = { tex: null };
const _eyeTexB = { tex: null };
const _smileTex = { tex: null };
const _blushTex = { tex: null };

function addFace(head, skinMat) {
  // Slender child neck connecting head to shirt collar + ears (smoothly sculpted)
  const neckGeo = lathe([
    [0.042, -0.230],
    [0.044, -0.185],
    [0.048, -0.140],
    [0.054, -0.110]
  ], 24);

  const faceDetails = shared('ref-face-skin-v23', () =>
    skinGeo([
      ball(-0.168, -0.010, -0.010, 0.024, 0.035, 0.018), // left ear
      ball(0.168, -0.010, -0.010, 0.024, 0.035, 0.018), // right ear
      neckGeo                                             // slender cute neck
    ])
  );
  mkMesh(head, 'reference-face-skin', faceDetails, skinMat);

  const innerEarGeo = shared('ref-inner-ears-v22', () =>
    merged([
      ball(-0.176, -0.010, 0.002, 0.009, 0.019, 0.007),
      ball(0.176, -0.010, 0.002, 0.009, 0.019, 0.007)
    ])
  );
  const earMat = skinMat.clone();
  earMat.vertexColors = false;
  earMat.color.offsetHSL(0, -0.02, -0.06);
  mkMesh(head, 'reference-inner-ears', innerEarGeo, earMat);

  // Eyes group (slightly lower so bangs never cut into eyes)
  const eyes = new THREE.Group();
  eyes.name = 'reference-eyes';
  eyes.position.set(0, -0.016, 0);
  head.add(eyes);

  if (!_eyeTexG.tex) _eyeTexG.tex = createEyeTexture(true);
  if (!_eyeTexB.tex) _eyeTexB.tex = createEyeTexture(false);

  const mkEyeMat = tex =>
    new THREE.MeshStandardMaterial({
      emissiveMap: tex, emissive: 0x777777,
      map: tex,
      roughness: 0.32,
      metalness: 0.0,
      transparent: true,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3
    });

  const eyeMatGirl = mkEyeMat(_eyeTexG.tex);
  const eyeMatBoy = mkEyeMat(_eyeTexB.tex);

  // Eyes positioned at x = ±0.058 for warm bright chibi spacing
  const eyeL = mkMesh(eyes, 'reference-eye-L', eyeGeo(false), eyeMatGirl, -0.058, 0, 0.148);
  eyeL.rotation.y = -0.10;
  const eyeR = mkMesh(eyes, 'reference-eye-R', eyeGeo(true), eyeMatGirl, 0.058, 0, 0.148);
  eyeR.rotation.y = 0.10;
  eyes.userData = { eyeL, eyeR, eyeMatGirl, eyeMatBoy };

  // Eyebrows: soft, friendly arched curves positioned naturally above eyes
  const browParts = [];
  for (const side of [-1, 1]) {
    browParts.push(
      tube(
        [
          [side * 0.022, 0.046, 0.148],
          [side * 0.058, 0.058, 0.152],
          [side * 0.092, 0.044, 0.142]
        ],
        0.0034
      )
    );
  }
  mkMesh(head, 'reference-brows', merged(browParts), HAIR_MAT);

  // Smile: placed at z = 0.152 to sit flush on mouth surface
  if (!_smileTex.tex) _smileTex.tex = createSmileTexture();
  const smileMat = new THREE.MeshStandardMaterial({
    emissiveMap: _smileTex.tex, emissive: 0x777777,
    map: _smileTex.tex,
    roughness: 0.45,
    metalness: 0.0,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });
  mkMesh(head, 'reference-smile', smileGeo(), smileMat, 0, -.078, .151).scale.set(1.42, 1.32, 1);

  // Cheek blush: soft airbrushed rosy flush on chubby cheeks
  if (!_blushTex.tex) _blushTex.tex = createBlushTexture();
  const blushMat = new THREE.MeshBasicMaterial({
    map: _blushTex.tex,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });
  for (const side of [-1, 1]) {
    const cheek = mkMesh(
      head,
      `reference-blush-${side > 0 ? 'R' : 'L'}`,
      rounded(0.082, 0.060, 0.002, 0.001),
      blushMat,
      side * 0.082, -0.042, 0.154
    );
    cheek.rotation.y = side * 0.28;
    cheek.rotation.x = -0.06;
  }
}

// ============================================================
// STYLIZED HAIR RIBBON GENERATOR
// ============================================================
function hairRibbon(pts, width, thickness, taper = 0.12, roll = 0) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const segs = 18, radSegs = 10;
  const pos = [], uv = [], idx = [];

  const points = [], tangents = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    points.push(curve.getPointAt(t));
    tangents.push(curve.getTangentAt(t).normalize());
  }

  let up = new THREE.Vector3(0, 1, 0);
  if (Math.abs(tangents[0].dot(up)) > 0.85) up = new THREE.Vector3(0, 0, 1);
  let normal = new THREE.Vector3().crossVectors(tangents[0], up).normalize();
  let binormal = new THREE.Vector3().crossVectors(tangents[0], normal).normalize();

  const normals = [normal.clone()], binormals = [binormal.clone()];
  for (let i = 1; i <= segs; i++) {
    const prevT = tangents[i - 1], currT = tangents[i];
    const axis = new THREE.Vector3().crossVectors(prevT, currT);
    const angle = Math.asin(THREE.MathUtils.clamp(axis.length(), -1, 1));
    if (angle > 1e-4) {
      axis.normalize();
      normal.applyAxisAngle(axis, angle);
      binormal.applyAxisAngle(axis, angle);
    }
    normals.push(normal.clone());
    binormals.push(binormal.clone());
  }

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const pt = points[i];
    const w = width * THREE.MathUtils.lerp(1.0, taper, t * t);
    const th = thickness * THREE.MathUtils.lerp(1.0, taper * 1.4, t);

    const n = normals[i], b = binormals[i];

    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * Math.PI * 2 + roll;
      const vx = Math.cos(a) * w * 0.5;
      const vy = (Math.sin(a) + 0.20 * Math.cos(2 * a)) * th * 0.5;
      const v = pt.clone().addScaledVector(n, vx).addScaledVector(b, vy);

      pos.push(v.x, v.y, v.z);
      uv.push(j / radSegs, t);
    }
  }

  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * (radSegs + 1) + j, bv = a + (radSegs + 1);
      idx.push(a, a + 1, bv, bv, a + 1, bv + 1);
    }
  }

  const rPt = points[0], rIdx = pos.length / 3;
  pos.push(rPt.x, rPt.y, rPt.z);
  uv.push(0.5, 0);
  for (let j = 0; j < radSegs; j++) idx.push(rIdx, j + 1, j);

  const tPt = points[segs], tIdx = pos.length / 3;
  pos.push(tPt.x, tPt.y, tPt.z);
  uv.push(0.5, 1);
  const tS = segs * (radSegs + 1);
  for (let j = 0; j < radSegs; j++) idx.push(tIdx, tS + j, tS + j + 1);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ============================================================
// SCULPTED VOLUMETRIC BANGS (Cohesive Quad Mesh with Smooth Normals)
// Polar spherical parameterization guarantees smooth horizontal tangent
// at the crown (normal = 0,1,0), curving seamlessly down to stylized
// anime teeth framing eyebrows. Spans temple-to-temple (x = ±0.145) with NO cone apex!
// ============================================================
function sculptedBangs(isGirl) {
  const numTeeth = isGirl ? 5 : 4;
  const colsPerTooth = 6;
  const segsU = numTeeth * colsPerTooth;
  const segsV = 18;
  const pos = [], uv = [], idx = [];

  for (let j = 0; j <= segsV; j++) {
    const v = j / segsV;
    // Polar angle theta goes from 0.08 (crown apex) down to 1.14 (cleanly framing eyebrows, never covering eyes)
    const theta = THREE.MathUtils.lerp(0.08, isGirl ? 1.12 : 1.16, v);
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);

    for (let i = 0; i <= segsU; i++) {
      const u = i / segsU;
      // Wraps from left temple to right temple
      const angle = (u - 0.5) * Math.PI * 0.94;
      const cosA = Math.cos(angle), sinA = Math.sin(angle);

      // Sized cleanly over the updated oval child head
      const rX = 0.184;
      const rZ = 0.174;
      const x = sinA * rX * sinT;

      // Bottom fringe anime teeth
      let toothOffset = 0;
      if (isGirl) {
        const toothFrac = (u * numTeeth) % 1;
        const toothProfile = Math.sin(toothFrac * Math.PI);
        toothOffset = v * (1 - toothProfile) * 0.015;
      } else {
        const toothFrac = (u * numTeeth) % 1;
        const toothProfile = Math.sin(toothFrac * Math.PI);
        const diagBase = THREE.MathUtils.lerp(0.014, -0.012, u);
        toothOffset = v * (diagBase - toothProfile * 0.012);
      }

      const bulge = Math.sin(v * Math.PI) * 0.018;
      const y = 0.190 * cosT + toothOffset;
      const z = (cosA * rZ * sinT) + bulge;

      pos.push(x, y, z);
      uv.push(u, v);
    }
  }

  for (let j = 0; j < segsV; j++) {
    for (let i = 0; i < segsU; i++) {
      const a = j * (segsU + 1) + i;
      const b = (j + 1) * (segsU + 1) + i;
      const c = (j + 1) * (segsU + 1) + (i + 1);
      const d = j * (segsU + 1) + (i + 1);
      idx.push(a, b, d);
      idx.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ============================================================
// SCALP BASE — Full Cranial Vault (100% Ellipsoidal Coverage, Zero Baldness)
// Round skull cap extending +15mm over head mesh, covering crown down to nape
// and curving naturally along the front forehead.
// Parametric spherical dome guarantees horizontal tangent at crown (no cone apex!).
// ============================================================
function scalp(isBoy = false) {
  return shared(`ref-scalp-v22:${isBoy ? 'B' : 'G'}`, () => {
    function getThetaMax(phi) {
      const cosPhi = Math.cos(phi);
      if (cosPhi > 0.20) {
        // Forehead: hairline sits above bangs tips at y = 0.085
        const t = (cosPhi - 0.20) / 0.80;
        const yHairline = THREE.MathUtils.lerp(0.010, 0.085, t);
        return Math.acos(Math.max(-0.95, Math.min(0.95, yHairline / 0.190)));
      } else {
        // Sides and back: nape extends down to y = -0.140
        const t = (-cosPhi + 0.20) / 1.20;
        const yHairline = THREE.MathUtils.lerp(0.010, -0.140, t);
        return Math.acos(Math.max(-0.95, Math.min(0.95, yHairline / 0.190)));
      }
    }

    const segsU = 48, segsV = 24;
    const positions = [], uvs = [], indices = [];

    for (let j = 0; j <= segsV; j++) {
      const v = j / segsV;

      for (let i = 0; i <= segsU; i++) {
        const u = i / segsU;
        const phi = (u - 0.5) * Math.PI * 2;
        const thetaMax = getThetaMax(phi);
        const theta = v * thetaMax;

        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const sinP = Math.sin(phi);
        const cosP = Math.cos(phi);

        // Flawless ellipsoidal cranial volume (+15mm clearance over head)
        const x = 0.186 * sinT * sinP;
        const z = 0.174 * sinT * cosP;
        const y = 0.190 * cosT;

        positions.push(x, y, z);
        uvs.push(u, v);
      }
    }

    for (let j = 0; j < segsV; j++) {
      for (let i = 0; i < segsU; i++) {
        const a = j * (segsU + 1) + i;
        const b = (j + 1) * (segsU + 1) + i;
        const c = (j + 1) * (segsU + 1) + (i + 1);
        const d = j * (segsU + 1) + (i + 1);
        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// HAIR GEOMETRY — Modeled per style and gender
// Authentic Disney/Pixar anime hairstyles from turnaround sheets
// ============================================================
function hairGeometry(style) {
  return shared(`hair-v22:${style}`, () => {
    const parts = [];
    const isGirl = ['pigtails', 'ponytail', 'bob', 'braids'].includes(style);

    // Cohesive sculpted bangs dome as the primary volumetric front (100% gapless!)
    parts.push(sculptedBangs(isGirl));

    if (isGirl) {
      // Side tendrils framing cheeks (tóc mai ôm má)
      for (const side of [-1, 1]) {
        parts.push(
          hairRibbon(
            [
              [side * 0.120, 0.145, 0.065],
              [side * 0.158, 0.080, 0.088],
              [side * 0.168, -0.015, 0.082],
              [side * 0.150, -0.095, 0.065]
            ],
            0.040,
            0.014,
            0.18
          )
        );
      }

      // Smooth radial crown locks (flowing over back of head)
      for (let i = 0; i < 5; i++) {
        const a = -0.50 + i * 0.25;
        const x = Math.sin(a) * 0.11;
        parts.push(
          hairRibbon(
            [
              [x * 0.5, 0.188, 0.02],
              [x * 0.8, 0.174, -0.07],
              [x, 0.098, -0.14],
              [x * 0.8, -0.04, -0.14]
            ],
            0.060,
            0.015,
            0.20
          )
        );
      }

    } else {
      // ---- Boy: Modern Layered Side-Parted Schoolboy Cut ----
      // Accent locks following the diagonal side-swept fringe
      const boyAccents = [
        [[0.065, 0.182, 0.035], [0.028, 0.146, 0.118], [-0.020, 0.098, 0.158], [-0.062, 0.052, 0.150]],
        [[0.070, 0.180, 0.032], [0.090, 0.142, 0.112], [0.072, 0.095, 0.150], [0.038, 0.052, 0.148]],
        [[-0.032, 0.178, 0.032], [-0.065, 0.138, 0.110], [-0.096, 0.092, 0.146], [-0.108, 0.046, 0.138]],
        [[0.010, 0.186, 0.040], [-0.035, 0.144, 0.125], [-0.075, 0.088, 0.152], [-0.090, 0.035, 0.142]]
      ];
      for (const pts of boyAccents) parts.push(hairRibbon(pts, 0.052, 0.015, 0.18));

      // Crown volume layers (soft natural slope hugging cranial contour)
      for (let i = 0; i < 5; i++) {
        const x = -0.075 + i * 0.038;
        parts.push(
          hairRibbon(
            [
              [x * 0.6, 0.176, -0.02],
              [x * 0.8, 0.182, 0.03],
              [x, 0.165, 0.08],
              [x * 0.9, 0.118, 0.10]
            ],
            0.054,
            0.015,
            0.20
          )
        );
      }

      // Sides and clean nape
      for (const side of [-1, 1]) {
        parts.push(
          hairRibbon(
            [
              [side * 0.098, 0.152, -0.032],
              [side * 0.148, 0.094, -0.046],
              [side * 0.162, 0.005, -0.042],
              [side * 0.148, -0.056, -0.032]
            ],
            0.042,
            0.014,
            0.22
          )
        );
      }

      for (let i = 0; i < 5; i++) {
        const a = -0.50 + i * 0.25;
        const x = Math.sin(a) * 0.10;
        parts.push(
          hairRibbon(
            [
              [x * 0.5, 0.185, -0.032],
              [x * 0.8, 0.130, -0.118],
              [x, 0.032, -0.146],
              [x * 0.8, -0.06, -0.132]
            ],
            0.058,
            0.016,
            0.22
          )
        );
      }
    }

    // ---- Style-specific ponytail / pigtails ----
    if (style === 'pigtails') {
      // Grade 1 Girl: Bouncy twin pigtails arching gracefully outward and downward
      // Volumetric, thick teardrop bunches matching turnaround sheets!
      for (const side of [-1, 1]) {
        // Main volumetric bunch lock (sprouts up and out, then curls down with tip flick)
        parts.push(
          hairRibbon(
            [
              [side * 0.150, 0.045, -0.028],
              [side * 0.235, 0.065, -0.012],
              [side * 0.265, -0.010, 0.012],
              [side * 0.238, -0.090, 0.025],
              [side * 0.180, -0.155, 0.032]
            ],
            0.092,
            0.058,
            0.18
          )
        );

        // Front supporting lock (giving round 3D silhouette in front view)
        parts.push(
          hairRibbon(
            [
              [side * 0.142, 0.040, -0.010],
              [side * 0.215, 0.038, 0.018],
              [side * 0.242, -0.035, 0.032],
              [side * 0.190, -0.125, 0.038]
            ],
            0.076,
            0.045,
            0.20
          )
        );

        // Top arch lock (giving perky crest)
        parts.push(
          hairRibbon(
            [
              [side * 0.144, 0.080, -0.025],
              [side * 0.222, 0.082, -0.015],
              [side * 0.248, 0.020, 0.006],
              [side * 0.202, -0.070, 0.018]
            ],
            0.070,
            0.040,
            0.20
          )
        );
      }

    } else if (style === 'ponytail') {
      // Volumetric high ponytail flowing in rich S-curve
      parts.push(
        hairRibbon(
          [
            [0.09, 0.12, -0.06],
            [0.16, 0.16, -0.08],
            [0.22, 0.08, -0.04],
            [0.23, -0.03, 0.01],
            [0.19, -0.15, 0.05],
            [0.13, -0.24, 0.04]
          ],
          0.095,
          0.055,
          0.16
        )
      );

      parts.push(
        hairRibbon(
          [
            [0.10, 0.11, -0.04],
            [0.17, 0.13, -0.04],
            [0.21, 0.04, 0.01],
            [0.19, -0.10, 0.05],
            [0.12, -0.20, 0.05]
          ],
          0.078,
          0.042,
          0.18
        )
      );

    } else if (style === 'bob') {
      for (const side of [-1, 1]) {
        parts.push(
          hairRibbon(
            [
              [side * 0.13, 0.06, -0.02],
              [side * 0.18, -0.05, -0.05],
              [side * 0.18, -0.15, -0.06],
              [side * 0.15, -0.19, -0.05]
            ],
            0.056,
            0.028,
            0.20
          )
        );
      }

    } else if (style === 'braids') {
      for (const side of [-1, 1]) {
        for (let k = 0; k < 3; k++) {
          const bPts = [];
          for (let j = 0; j < 16; j++) {
            const a = j * 0.9 + (k * Math.PI * 2) / 3;
            bPts.push([
              side * 0.17 + Math.cos(a) * 0.014,
              -0.03 - j * 0.016,
              -0.045 + Math.sin(a) * 0.014
            ]);
          }
          parts.push(tube(bPts, 0.014));
        }
      }
    }

    return merged(parts);
  });
}

// ============================================================
// RIBBON / BOW ACCESSORIES
// ============================================================
function pigtailBows() {
  return shared('pigtail-bows-v22', () => {
    const parts = [];
    for (const side of [-1, 1]) {
      for (const flip of [-1, 1]) {
        const g = polygon(
          [
            [0, 0],
            [flip * 0.048, 0.034],
            [flip * 0.066, 0.016],
            [flip * 0.052, -0.020]
          ],
          0.018
        );
        g.rotateZ(side * 0.25);
        g.rotateY(side * 0.15);
        g.translate(side * 0.150, 0.055, -0.012);
        parts.push(g);
      }
      parts.push(ball(side * 0.150, 0.055, -0.002, 0.018, 0.020, 0.018));
      for (const flip of [-0.009, 0.009]) {
        parts.push(
          tube(
            [
              [side * 0.150 + flip, 0.055, -0.002],
              [side * 0.175 + flip, -0.012, 0.002],
              [side * 0.195 + flip, -0.082, 0.006]
            ],
            0.0050
          )
        );
      }
    }
    return merged(parts);
  });
}

function ponytailScrunchie(grade) {
  return shared(`ponytail-scrunchie-v22:${grade}`, () => {
    const parts = [];
    const ring = new THREE.TorusGeometry(0.034, 0.013, 10, 22);
    ring.rotateX(Math.PI / 2);
    ring.rotateY(0.40);
    ring.translate(0.10, 0.12, -0.06);
    parts.push(ring);

    if (grade >= 3) {
      const bowScale = grade === 5 ? 1.45 : 1.20;
      for (const flip of [-1, 1]) {
        const g = polygon(
          [
            [0, 0],
            [flip * 0.046 * bowScale, 0.032 * bowScale],
            [flip * 0.064 * bowScale, 0.015 * bowScale],
            [flip * 0.050 * bowScale, -0.018 * bowScale]
          ],
          0.016
        );
        g.rotateZ(0.25);
        g.rotateY(0.35);
        g.translate(0.12, 0.14, -0.045);
        parts.push(g);
      }
      parts.push(ball(0.12, 0.14, -0.040, 0.017 * bowScale, 0.019 * bowScale, 0.017 * bowScale));
      if (grade === 5) {
        for (const s of [-0.013, 0.013]) {
          parts.push(
            tube(
              [
                [0.12 + s, 0.14, -0.040],
                [0.14 + s * 1.5, 0.03, -0.045],
                [0.17 + s * 2.2, -0.09, -0.035]
              ],
              0.0048
            )
          );
        }
      }
    }

    return merged(parts);
  });
}

function headband() {
  return shared('ref-headband-v22', () => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const a = -0.55 + (i / 24) * (Math.PI + 1.10);
      const r = 0.205;
      const py = 0.205 + Math.sin(a) * 0.010;
      pts.push(new THREE.Vector3(Math.cos(a) * r * 0.98, py, -Math.sin(a) * r * 0.70));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.0070, 6, false);
  });
}

// ============================================================
// HANDS & ARMS (Natural Relaxed Child Pose)
// ============================================================
function addHands(arm, skinMat, side) {
  const parts = [
    lathe([
      [0.024, -0.34], [0.029, -0.27], [0.041, -0.14],
      [0.048, -0.042], [0.045, -0.015]
    ], 20)
  ];
  parts.push(ball(0, -0.362, 0.007, 0.030, 0.036, 0.020));
  for (let i = 0; i < 4; i++) {
    parts.push(
      ball(
        (i - 1.5) * 0.013,
        -0.406 + Math.abs(i - 1.5) * 0.005,
        0.010,
        0.0078,
        0.028 - Math.abs(i - 1.5) * 0.004,
        0.0085
      )
    );
  }
  const thumb = ball(0, 0, 0, .011, .024, .012);
  thumb.rotateZ(-side * .24).translate(-side * .027, -.362, .016);
  parts.push(thumb);
  mkMesh(arm, 'forearm-and-fingers', skinGeo(parts), skinMat);
}

// ============================================================
// SKIRT — Authentic 16-Pleat Knife-Pleated Navy Skirt
// High-waisted A-line silhouette flaring crisply towards hem!
// ============================================================
function pleatedSkirt() {
  return shared('ref-skirt-v22', () => {
    const pleats = 16;
    const heightSegments = 8;
    const yTop = 0.170, yBottom = -0.160;
    const rTop = 0.136, rBottom = 0.207;
    const pleatDepth = 0.016;

    const positions = [];
    const uvs = [];
    const indices = [];

    const stepsPerPleat = 4;
    const totalAround = pleats * stepsPerPleat;

    for (let j = 0; j <= heightSegments; j++) {
      const v = j / heightSegments;
      const y = yTop + (yBottom - yTop) * v;
      const rBase = rTop + (rBottom - rTop) * v;
      const depth = pleatDepth * (0.30 + 0.70 * v);

      for (let i = 0; i <= totalAround; i++) {
        const pleatIdx = Math.floor(i / stepsPerPleat);
        const step = i % stepsPerPleat;
        const pleatAngle = (pleatIdx / pleats) * Math.PI * 2;
        const nextPleatAngle = ((pleatIdx + 1) / pleats) * Math.PI * 2;
        const pleatSpan = nextPleatAngle - pleatAngle;

        let angle = pleatAngle;
        let radius = rBase;

        if (step === 0) {
          angle = pleatAngle;
          radius = rBase;
        } else if (step === 1) {
          angle = pleatAngle + pleatSpan * 0.70;
          radius = rBase * 1.015;
        } else if (step === 2) {
          angle = pleatAngle + pleatSpan * 0.73;
          radius = rBase - depth;
        } else if (step === 3) {
          angle = pleatAngle + pleatSpan * 0.98;
          radius = rBase - depth;
        }

        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius * 0.88;

        positions.push(x, y, z);
        uvs.push(i / totalAround, v);
      }
    }

    for (let j = 0; j < heightSegments; j++) {
      for (let i = 0; i < totalAround; i++) {
        const a = j * (totalAround + 1) + i;
        const b = (j + 1) * (totalAround + 1) + i;
        const c = (j + 1) * (totalAround + 1) + (i + 1);
        const d = j * (totalAround + 1) + (i + 1);

        indices.push(a, b, d);
        indices.push(b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// CONTOURED SNEAKERS (Curved Outsole, Toe Spring & Laces)
// ============================================================
function sneakerBaseGeo() {
  return shared('ref-sneaker-base-v22', () => {
    // Sculpted sneaker upper with rounded toe and ankle collar
    const geo = new THREE.SphereGeometry(1, 28, 20);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);

      let sx = x * 0.062;
      let sy = y * 0.038;
      let sz = z * 0.118;

      // Flatten bottom for sole
      if (y < -0.3) sy = -0.016;

      // Toe spring (front curves up slightly)
      if (z > 0.4) sy += (z - 0.4) * 0.018;

      p.setXYZ(i, sx, sy, sz);
    }
    geo.computeVertexNormals();
    return geo;
  });
}

function addShoeDetails(shoe, side, isGirl) {
  const soles = shared('ref-shoe-details-v24', () => {
    const parts = [];

    // Sculpted contoured sneaker outsole (rounded ergonomic profile — zero boxy plate)
    const sole = new THREE.SphereGeometry(1, 24, 14);
    const sp = sole.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      let x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i);
      const taper = z > 0.2 ? 1 - (z - 0.2) * 0.14 : 1;
      let sx = x * 0.065 * taper;
      let sy = Math.max(-0.55, Math.min(0.55, y)) * 0.022;
      let sz = z * 0.124;
      if (z > 0.45) sy += (z - 0.45) * 0.012;
      sp.setXYZ(i, sx, sy - 0.022, sz);
    }
    sole.computeVertexNormals();
    parts.push(sole);

    // Front rubber toe cap
    const toe = ball(0, -0.006, 0.090, 0.054, 0.020, 0.036);
    parts.push(toe);

    // White shoe laces
    for (let i = 0; i < 4; i++) {
      parts.push(
        tube(
          [
            [-0.034, 0.033, -0.026 + i * 0.024],
            [0, 0.039, -0.020 + i * 0.024],
            [0.034, 0.033, -0.026 + i * 0.024]
          ],
          0.0028
        )
      );
    }
    return merged(parts);
  });
  mkMesh(shoe, 'reference-rubber-and-laces', soles, SOLE_W);

  // Side decorative panel / swoosh
  const accentParts = [];
  for (const s of [-1, 1]) {
    const g = rounded(0.004, 0.028, 0.095, 0.002).clone();
    g.translate(s * 0.062, -0.003, -0.020);
    accentParts.push(g);
  }
  const accentColor = isGirl ? '#f47ab6' : '#364c78';
  mkMesh(shoe, 'reference-shoe-accent', merged(accentParts), mat(accentColor, 0.65));
}

// ============================================================
// COLLARS
// ============================================================
function sailorCollar(isBoy) {
  const parts = [];
  if (isBoy) {
    for (const side of [-1, 1]) {
      parts.push(
        polygon(
          [
            [side * 0.022, 0.016],
            [side * 0.076, -0.015],
            [side * 0.040, -0.076],
            [0, -0.014]
          ],
          0.005
        )
      );
    }
  } else {
    for (const side of [-1, 1]) {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.012);
      shape.quadraticCurveTo(side * 0.048, 0.024, side * 0.080, -0.018);
      shape.quadraticCurveTo(side * 0.088, -0.048, side * 0.046, -0.060);
      shape.quadraticCurveTo(side * 0.018, -0.046, 0, 0.012);
      parts.push(new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: false }));
    }
  }
  return merged(parts);
}

// ============================================================
// KHĂN QUÀNG ĐỎ — Vibrant red pioneer scarf with 3D knot and draped silk tails
// ============================================================
function scarfGeo() {
  return shared('ref-scarf-v23', () => {
    const parts = [];
    // Soft collar neckband wrapping around the shirt collar
    const neckPts = [];
    for (let i = 0; i <= 18; i++) {
      const a = -Math.PI * 0.85 + (i / 18) * Math.PI * 1.70;
      neckPts.push([Math.sin(a) * 0.072, 0.022 + Math.cos(a) * 0.008, -0.075 + Math.cos(a) * 0.072]);
    }
    parts.push(tube(neckPts, 0.011, 20));
    for (const side of [-1, 1]) {
      const g = polygon(
        [
          [0, 0],
          [side * 0.032, -0.016],
          [side * 0.044, -0.155],
          [side * 0.010, -0.125]
        ],
        0.008
      );
      g.rotateZ(side * 0.06);
      parts.push(g);
    }
    // 3D central knot ring
    parts.push(ball(0, -0.004, 0.008, 0.022, 0.018, 0.016));
    return merged(parts);
  });
}

// ============================================================
// WRISTWATCH
// ============================================================
function wristwatchGeo() {
  return shared('ref-wristwatch-v23', () => {
    const parts = [];
    const strap = new THREE.TorusGeometry(0.028, 0.0045, 8, 22);
    strap.rotateX(Math.PI / 2);
    parts.push(strap);
    const dial = rounded(0.016, 0.020, 0.008, 0.002).clone();
    dial.translate(0, 0, 0.029);
    parts.push(dial);
    return merged(parts);
  });
}

// ============================================================
// BACKPACK
// ============================================================
function addBackpackStraps(group) {
  const straps = [];
  for (const side of [-1, 1]) {
    straps.push(
      tube(
        [
          [side * 0.088, 1.045, -0.115],
          [side * 0.106, 1.092, -0.005],
          [side * 0.118, 1.005, 0.104],
          [side * 0.122, 0.875, 0.095],
          [side * 0.126, 0.785, -0.015],
          [side * 0.102, 0.770, -0.110]
        ],
        0.016,
        22
      )
    );
  }
  mkMesh(group, 'reference-backpack-straps', merged(straps), mat('#3a4f78', 0.68));

  const piping = [];
  for (const side of [-1, 1]) {
    piping.push(
      tube(
        [
          [side * 0.106, 0.760, -0.207],
          [side * 0.116, 0.900, -0.215],
          [side * 0.105, 1.030, -0.214],
          [side * 0.030, 1.045, -0.220]
        ],
        0.003
      )
    );
  }
  mkMesh(group, 'reference-backpack-piping', merged(piping), mat('#8898b8', 0.80));
}

// ============================================================
// BUILD REFERENCE AVATAR
// ============================================================
export function buildReferenceAvatar(group, initialAvatar = null) {
  const [shirt, head, hair, left, right, shoeL, shoeR, armL, armR, scarfMesh, bag, pocket] = group.children;
  group.userData.referenceModel = true;
  group.userData.blinkPhase = Math.random() * 4.7;

  // Torso / shirt (natural child chest taper)
  shirt.geometry = shared('ref-shirt-v22', () =>
    lathe([
      [0.125, -0.230], [0.135, -0.190], [0.132, -0.050],
      [0.155, 0.090], [0.152, 0.140], [0.115, 0.180], [0.050, 0.205]
    ], 34));
  shirt.position.set(0, 0.92, 0);
  shirt.scale.set(1, 1, 0.88);
  shirt.material = SHIRT;
  const stitching = shared('uniform-placket', () => merged([
    rounded(.018,.162,.008,.003).translate(0,-.024,.143),
    ...[-.09,-.03,.03].map(y => ball(0,y,.15,.007,.007,.005,10,6))
  ]));
  mkMesh(shirt, 'shirt-placket', stitching, mat('#d8e5f4'));
  const crest = shared('school-crest', () => rounded(.042,.048,.009,.004).rotateY(.39).translate(.067,.041,.138));
  mkMesh(shirt, 'crest', crest, mat('#2562a4'));
  const pages = shared('school-crest-pages', () => merged([-1,1].map(side =>
    rounded(.014,.021,.003,.001).rotateZ(side*.22).translate(side*.008,0,.006).rotateY(.39).translate(.067,.041,.138))));
  mkMesh(shirt, 'crest-pages', pages, SHIRT);

  // Head
  head.geometry = childHead();
  head.position.set(0, 1.345, .005);
  head.scale.set(1, 1, 1);
  head.material = new THREE.MeshPhysicalMaterial({
    color: skinPalette.warm,
    vertexColors: true,
    roughness: 0.54,
    metalness: 0.0,
    sheen: 0.22,
    sheenColor: new THREE.Color('#ffd9c4'),
    sheenRoughness: 0.72
  });
  addFace(head, head.material);

  // Hair
  hair.geometry = scalp(false);
  hair.position.copy(head.position);
  hair.scale.set(1.025, 1.025, 1.030);
  hair.material = HAIR_MAT;
  hair.castShadow = false;

  // Arms / sleeves (natural tailored shoulders, no bulky shoulder pads)
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.geometry = shared('ref-sleeve-v23', () =>
      lathe([
        [0.048, -0.042], [0.055, -0.018], [0.056, 0.030],
        [0.050, 0.095], [0.030, 0.116], [0, 0.122]
      ], 26));
    arm.position.set(side * 0.156, 0.975, 0);
    arm.scale.set(1, 1, 0.94);
    arm.rotation.z = side * 0.07;
    arm.rotation.x = -.09;
    arm.material = SHIRT;
    addHands(arm, head.material, side);

    // Watch (left wrist only)
    if (side === -1) {
      const watch = mkMesh(arm, 'reference-wristwatch', wristwatchGeo(), mat('#1a1a1a', 0.40, 0.50), 0, -0.315, 0);
      watch.visible = false;
    }

    // Navy sleeve cuff (girl uniform)
    const cuffGeo = lathe([[0.046, -0.044], [0.052, -0.044], [0.052, -0.036], [0.046, -0.036]], 24);
    const cuff = mkMesh(arm, 'reference-sleeve-cuff', cuffGeo, NAVY, 0, 0, 0);
    cuff.visible = false;
  }

  // Legs / pants / socks (seamlessly entering sneaker collars without floating gap)
  const legGeo = shared('ref-leg-v23', () =>
    skinGeo([
      lathe([[0.036, -0.41], [0.038, -0.30], [0.044, -0.15], [0.050, 0.02], [0.054, 0.16], [0.056, 0.22]], 24),
      lathe([[0.038, -0.41], [0.040, -0.30], [0.044, -0.28], [0.046, -0.16], [0.042, -0.16]], 24)
    ]));

  const sockGeo = lathe([[0.039, -0.41], [0.041, -0.30], [0.045, -0.28], [0.047, -0.16], [0.043, -0.16]], 24);
  const shortsGeo = shared('ref-shorts-v23', () =>
    lathe([[0.064, -0.04], [0.072, 0.06], [0.076, 0.15], [0.072, 0.22]], 26));
  const shortsHem = shared('ref-shorts-hem-v23', () =>
    lathe([[0.063, -0.052], [0.072, -0.052], [0.072, -0.038], [0.063, -0.038]], 26));

  for (const [leg, side] of [[left, -1], [right, 1]]) {
    leg.geometry = legGeo;
    leg.position.set(side * 0.070, 0.450, 0);
    leg.scale.set(1, 1, 1);
    leg.material = head.material;

    mkMesh(leg, 'reference-sock', sockGeo, SOCK_W);
    const sh = mkMesh(leg, 'reference-shorts', shortsGeo, NAVY, 0, 0, 0);
    const hm = mkMesh(leg, 'reference-shorts-hem', shortsHem, TRIM, 0, 0, 0);
    sh.visible = hm.visible = false;
  }

  // Contoured 3D Sneakers
  for (const [shoe, side, isGirl] of [[shoeL, -1, true], [shoeR, 1, true]]) {
    shoe.geometry = sneakerBaseGeo();
    shoe.position.set(side * 0.072, 0.032, 0.015);
    shoe.scale.set(1, 1, 1);
    shoe.material = SHOE_GRL;
    addShoeDetails(shoe, side, isGirl);
  }

  // Skirt (girl uniform)
  const skirt = mkMesh(group, 'reference-skirt', pleatedSkirt(), NAVY, 0, 0.655, 0);
  skirt.scale.set(1.02, 1.0, 1.02);

  // Short hips (smooth contoured boy uniform pelvis — no boxy waist horns)
  const shortHipsGeo = shared('ref-short-hips-v23', () =>
    lathe([[0.120, -0.085], [0.136, 0.0], [0.134, 0.075], [0.128, 0.088]], 28));
  const shortHips = mkMesh(group, 'reference-short-hips', shortHipsGeo, NAVY, 0, 0.675, 0);
  shortHips.scale.set(1.0, 1.0, 0.88);
  shortHips.visible = false;

  // Belt & loops (sleek fitted waist ring for boys Grade 3+)
  const beltRingGeo = shared('ref-belt-ring-v23', () => lathe([[0.137, -0.015], [0.139, 0.015]], 28));
  const beltLoops = mkMesh(group, 'reference-belt-loops', beltRingGeo, TRIM, 0, 0.742, 0);
  beltLoops.scale.set(1.01, 1.0, 0.89);
  beltLoops.visible = false;
  const boyBelt = mkMesh(group, 'reference-boy-belt', beltRingGeo, mat('#1e2430', 0.48), 0, 0.742, 0);
  boyBelt.scale.set(1.02, 0.82, 0.90);
  boyBelt.visible = false;
  const beltBuckle = mkMesh(group, 'reference-belt-buckle', rounded(0.028, 0.024, 0.008, 0.002), mat('#d4af37', 0.30, 0.85), 0, 0.742, 0.124);
  beltBuckle.visible = false;

  // Peter Pan sailor collar (Girl) with navy piping
  const gCollar = mkMesh(shirt, 'reference-girl-collar', sailorCollar(false), SHIRT, 0, 0.194, 0.045);
  gCollar.scale.set(1.24, 1.0, 1.28);
  gCollar.rotation.x = 0.32;

  const gTrimShape = new THREE.Shape();
  gTrimShape.moveTo(0, 0.014);
  gTrimShape.quadraticCurveTo(0.082, 0.026, 0.100, -0.020);
  gTrimShape.quadraticCurveTo(0.104, -0.054, 0.050, -0.066);
  gTrimShape.quadraticCurveTo(0.018, -0.050, 0, 0.014);
  const gTrimGeo = new THREE.ExtrudeGeometry(gTrimShape, { depth: 0.003, bevelEnabled: false });
  const gTrimParts = [gTrimGeo, gTrimGeo.clone().scale(-1, 1, 1)];
  const gTrim = mkMesh(shirt, 'reference-girl-collar-trim', merged(gTrimParts), NAVY, 0, 0.194, 0.048);
  gTrim.scale.set(1.26, 1.0, 1.30);
  gTrim.rotation.x = 0.32;

  // Pointed lapel collar (Boy)
  const bCollar = mkMesh(shirt, 'reference-boy-collar', sailorCollar(true), SHIRT, 0, 0.192, 0.042);
  bCollar.scale.set(1.22, 1.0, 1.22);
  bCollar.rotation.x = 0.28;
  bCollar.visible = false;

  // Red Pioneer Scarf (khăn quàng đỏ)
  scarfMesh.geometry = scarfGeo();
  scarfMesh.position.set(0, 1.100, 0.126);
  scarfMesh.scale.set(1.08, 1.08, 1.08);
  scarfMesh.material = SCARF_R;

  // Backpack (soft satin-sheen school bag)
  bag.geometry = shared('ref-bag-v22', () => rounded(0.255, 0.315, 0.145, 0.028));
  bag.position.set(0, 0.905, -0.145);
  bag.scale.set(1, 1, 1);
  bag.material = new THREE.MeshPhysicalMaterial({
    color: bagColors.girl,
    roughness: 0.56,
    sheen: 0.30,
    sheenColor: new THREE.Color('#ffffff'),
    clearcoat: 0.14,
    clearcoatRoughness: 0.55
  });

  pocket.geometry = shared('ref-bag-pocket-v22', () => rounded(0.198, 0.165, 0.055, 0.016));
  pocket.position.set(0, 0.855, -0.222);
  pocket.scale.set(1, 1, 1);
  pocket.material = new THREE.MeshPhysicalMaterial({
    color: bagColors.girl,
    roughness: 0.58,
    sheen: 0.28,
    sheenColor: new THREE.Color('#ffffff')
  });

  addBackpackStraps(group);
  const trim = shared('pack-zip', () => merged([
    tube([[-.088,.036,-.028],[0,.04,-.029],[.088,.036,-.028]],.004),
    tube([[-.04,.205,.07],[-.031,.235,.07],[.031,.235,.07],[.04,.205,.07]],.008),
    rounded(.078,.033,.008,.003).translate(0,-.013,-.029)
  ]));
  mkMesh(pocket, 'bag-trim', trim, SHIRT);
  const badge = shared('pack-badge', () => merged([
    rounded(.013,.032,.009,.003).translate(-.065,.022,-.034),
    ...[-1,1].map(side => rounded(.027,.017,.005,.002).rotateZ(side*.19).translate(side*.015,-.013,-.035))
  ]));
  mkMesh(pocket, 'bag-book', badge, mat('#ffac21',.4,.15));

  // Store ground foot anchors for pro walk animation & attach grounded contact shadow
  group.userData.humanProportions = { footX: 0.072, footY: 0.032, footZ: 0.015, legY: 0.450 };
  attachContactShadow(group, 0.78, 0.88);

  // Hair submesh
  hair.userData = { style: null, grade: null };
  const layered = mkMesh(hair, 'reference-layered-hair', hairGeometry('pigtails'), HAIR_MAT);
  layered.castShadow = false;

  // Initialize avatar state
  updateReferenceAvatar(group, initialAvatar || { style: 'girl', hair: 'pigtails', outfit: 'skirt', scarf: true, grade: 1 });
}

// ============================================================
// UPDATE REFERENCE AVATAR
// ============================================================
export function updateReferenceAvatar(group, value, accent = '#3d517a') {
  const avatar = normalizeAvatar(value);
  group.userData.avatar = avatar;
  // Restore the editable layers before applying the independent outfit flags.
  if (group.getObjectByName('avatar-glb-container')) {
    for (const child of group.children) {
      if (child.name !== 'pro-contact-shadow') child.visible = true;
    }
  }

  const [shirt, head, hair, left, right, shoeL, shoeR, armL, armR, scarfMesh, bag, pocket] = group.children;

  // Grade proportions
  const grade = Number(avatar.grade) || 1;
  const gradeScale = gradeScales[grade] || gradeScales[1];
  const headSize = gradeScale.head * 1.13;
  group.scale.set(gradeScale.scale, gradeScale.scale, gradeScale.scale);
  head.scale.setScalar(headSize);
  hair.scale.set(1.025 * headSize, 1.025 * headSize, 1.03 * headSize);

  // Skin tone
  const skinColor = skinPalette[avatar.skin] || skinPalette.warm;
  head.material.color.set(skinColor);
  head.getObjectByName('reference-inner-ears').material.color.set(skinColor).offsetHSL(0, -.02, -.06);
  for (const leg of [left, right]) leg.material.color.set(skinColor);
  for (const arm of [armL, armR]) {
    const hand = arm.getObjectByName('forearm-and-fingers');
    if (hand) hand.material.color.set(skinColor);
  }

  // Gender / outfit flags
  const girl = avatar.style === 'girl';
  const skirtMode = avatar.outfit === 'skirt';
  // Keep hands clear of the pleats, with a relaxed bend toward the front.
  group.userData.armSpread = skirtMode ? .23 : .105;
  armL.rotation.z = -group.userData.armSpread;
  armR.rotation.z = group.userData.armSpread;

  // Scalp geometry with 100% cranial coverage
  hair.geometry = scalp(!girl);

  // Skirt vs shorts
  const skirtMesh = group.getObjectByName('reference-skirt');
  if (skirtMesh) skirtMesh.visible = skirtMode;
  const shortHips = group.getObjectByName('reference-short-hips');
  if (shortHips) shortHips.visible = !skirtMode;

  for (const leg of [left, right]) {
    for (const n of ['reference-shorts', 'reference-shorts-hem']) {
      const m = leg.getObjectByName(n);
      if (m) m.visible = !skirtMode;
    }
  }

  // Collars
  const boyCollar = group.getObjectByName('reference-boy-collar');
  if (boyCollar) boyCollar.visible = !girl;
  const girlCollar = group.getObjectByName('reference-girl-collar');
  if (girlCollar) girlCollar.visible = girl;
  const girlTrim = group.getObjectByName('reference-girl-collar-trim');
  if (girlTrim) girlTrim.visible = girl;

  // Belt (boys Grade 3+)
  const beltLoops = group.getObjectByName('reference-belt-loops');
  if (beltLoops) beltLoops.visible = !skirtMode;
  const boyBelt = group.getObjectByName('reference-boy-belt');
  if (boyBelt) boyBelt.visible = !skirtMode && grade >= 3;
  const beltBuckle = group.getObjectByName('reference-belt-buckle');
  if (beltBuckle) beltBuckle.visible = !skirtMode && grade >= 3;

  // Wristwatch (boys Grade 3+)
  const watch = armL.getObjectByName('reference-wristwatch');
  if (watch) watch.visible = !girl && grade >= 3;

  // Sleeve shape (girls soft puff, boys clean tailored short sleeve)
  const boySlv = shared('ref-sleeve-boy-v23', () =>
    lathe([[0.048, -0.042], [0.055, -0.018], [0.056, 0.030], [0.050, 0.095], [0.030, 0.116], [0, 0.122]], 26));
  const girlSlv = shared('ref-sleeve-girl-v23', () =>
    lathe([[0.046, -0.038], [0.066, -0.008], [0.068, 0.038], [0.056, 0.095], [0.032, 0.116], [0, 0.122]], 26));

  for (const arm of [armL, armR]) {
    arm.geometry = girl ? girlSlv : boySlv;
    const cuff = arm.getObjectByName('reference-sleeve-cuff');
    if (cuff) {
      cuff.visible = girl;
      cuff.material = NAVY;
    }
  }

  // Eye material
  const eyes = head.getObjectByName('reference-eyes');
  if (eyes && eyes.userData) {
    const eyeMat = girl ? eyes.userData.eyeMatGirl : eyes.userData.eyeMatBoy;
    if (eyes.userData.eyeL) eyes.userData.eyeL.material = eyeMat;
    if (eyes.userData.eyeR) eyes.userData.eyeR.material = eyeMat;
  }

  // Khăn quàng đỏ
  scarfMesh.visible = avatar.scarf;

  // Shoes
  for (const shoe of [shoeL, shoeR]) {
    shoe.material = girl ? SHOE_GRL : SHOE_BOY;
    const accentMesh = shoe.getObjectByName('reference-shoe-accent');
    if (accentMesh) accentMesh.material.color.set(girl ? '#f47ab6' : '#364c78');
  }

  // Backpack color
  const defaultBag = girl ? bagColors.girl : bagColors.boy;
  const bagAccent = accent && accent !== '#3d517a' ? accent : defaultBag;
  bag.material.color.set(bagAccent);
  pocket.material.color.set(bagAccent).offsetHSL(0, -0.04, 0.06);
  const straps = group.getObjectByName('reference-backpack-straps');
  if (straps) straps.material.color.set(bagAccent);

  // Hair and accessories
  const bowCol = ribbonColor[grade] || ribbonColor[1];
  if (hair.userData.style !== avatar.hair || hair.userData.grade !== grade) {
    for (const child of [...hair.children]) hair.remove(child);

    const layered = mkMesh(hair, 'reference-layered-hair', hairGeometry(avatar.hair), HAIR_MAT);
    layered.castShadow = false;
    hair.castShadow = false;

    const bowMat = mat(bowCol, 0.58);
    if (avatar.hair === 'pigtails') {
      mkMesh(hair, 'reference-pink-bows', pigtailBows(), bowMat);
    } else if (avatar.hair === 'ponytail') {
      mkMesh(hair, 'reference-ponytail-bow', ponytailScrunchie(grade), bowMat);
      if (grade === 2) {
        mkMesh(hair, 'reference-headband', headband(), mat('#f8f4ee', 0.60));
      }
    } else if (avatar.hair === 'braids') {
      mkMesh(hair, 'reference-pink-bows', pigtailBows(), bowMat);
    }

    hair.userData.style = avatar.hair;
    hair.userData.grade = grade;
  }

  // The GLB already has a measured height. Only the editable mesh needs grade scaling.
  return syncAvatarGLB(group, avatar, accent, gradeScale.scale);
}
