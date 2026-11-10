import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {normalizeAvatar,avatarKey} from './avatar-config.js';

// ============================================================
// GRADE 1-5 Vietnamese Primary School 3D Avatars
// Art Direction: Pixar/chibi style matching the official
// reference turnaround sheets (Grade 1-5, boy & girl).
// Art Director: clean round eyes, natural hair, correct uniform.
// Technical Artist: optimized geometry, shared caches.
// ============================================================

const cache = new Map();

// ---- Core material helpers ----
const mat = (color, roughness = 0.72, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

// Canonical uniform palette (extracted from reference sheets)
const SHIRT    = mat('#eef0f9', 0.76);           // off-white lavender áo trắng
const NAVY     = mat('#263557', 0.88);            // navy xanh đậm quần/váy
const TRIM     = mat('#1d2a44', 0.86);            // collar trim, hem, belt
const SCARF_R  = mat('#d32020', 0.80);            // khăn quàng đỏ
const HAIR_MAT = new THREE.MeshStandardMaterial({ color: '#1a1008', roughness: 0.44, metalness: 0.03 });
const SOCK_W   = mat('#f5f5f5', 0.78);            // white socks
const SHOE_BOY = mat('#283558', 0.72);            // navy canvas shoes (nam)
const SHOE_GRL = mat('#fafafa', 0.60);            // white sneakers (nữ)
const LACE_W   = mat('#ffffff', 0.80);
const SOLE_W   = mat('#f0f0f0', 0.70);
const EYE_WHITE_MAT = mat('#f8f8fa', 0.60);

const skinPalette = {
  light: '#f8d8c0',
  warm:  '#f4c99a',
  tan:   '#d9966a',
  deep:  '#a0714a'
};

// Girl backpack pink, boy backpack navy — matching reference sheets
const bagColors = { boy: '#2d4a7a', girl: '#d9607a' };

// Grade-specific ribbon colors (from reference turnaround)
const ribbonColor = { 1: '#f47ab6', 2: '#faedd8', 3: '#b46cc8', 4: '#d090c0', 5: '#e83c8c' };

// Grade proportions (measured from turnaround sheets)
const gradeScales = {
  1: { scale: 0.920, head: 1.10, legLen: 0.92 },
  2: { scale: 0.960, head: 1.05, legLen: 0.95 },
  3: { scale: 1.020, head: 1.00, legLen: 1.00 },
  4: { scale: 1.058, head: 0.97, legLen: 1.04 },
  5: { scale: 1.098, head: 0.94, legLen: 1.08 }
};

// ---- Geometry utilities ----
function shared(key, create) {
  if (!cache.has(key)) cache.set(key, create());
  return cache.get(key);
}
function lathe(pts, segs = 28) {
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
}
function rounded(w, h, d, r = 0.012) {
  return shared(`rbox:${w}:${h}:${d}:${r}`, () => new RoundedBoxGeometry(w, h, d, 3, r));
}
function ball(x, y, z, sx, sy, sz) {
  const g = new THREE.SphereGeometry(1, 20, 14);
  g.scale(sx, sy, sz); g.translate(x, y, z); return g;
}
function tube(pts, r = 0.004) {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))),
    14, r, 7, false
  );
}
function merged(parts) {
  const norm = parts.map(p => p.index ? p.toNonIndexed() : p);
  const geo = mergeGeometries(norm, false);
  for (const p of new Set([...parts, ...norm])) p.dispose();
  return geo;
}
function mkMesh(parent, name, geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.name = name; m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m); return m;
}
function polygon(pts, depth = 0.005) {
  const shape = new THREE.Shape();
  pts.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true,
    bevelSize: 0.002, bevelThickness: 0.001, bevelSegments: 2, steps: 1
  });
}
function whiteVertexColors(geo) {
  const c = new Float32Array(geo.attributes.position.count * 3).fill(1);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); return geo;
}
function skinGeo(parts) {
  return whiteVertexColors(merged(parts));
}

// ============================================================
// EYE TEXTURE — clean round anime eyes matching reference sheets
// Large round iris, defined lash line, luminous catchlights
// ============================================================
function createEyeTexture(isGirl) {
  if (typeof document === 'undefined') return null;
  const S = 512;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);

  const cx = S / 2, cy = S / 2;

  // --- Sclera (white of eye) — large expressive round anime contour ---
  c.save();
  c.beginPath();
  c.moveTo(cx - 185, cy + 15);
  c.bezierCurveTo(cx - 120, cy - 145, cx + 110, cy - 150, cx + 185, cy - 10);
  c.bezierCurveTo(cx + 125, cy + 148, cx - 120, cy + 144, cx - 185, cy + 15);
  c.closePath();

  // Subtle top shadow on sclera for depth
  const scGrad = c.createLinearGradient(cx, cy - 140, cx, cy + 140);
  scGrad.addColorStop(0, '#d8e2ec');
  scGrad.addColorStop(0.22, '#f6f9fc');
  scGrad.addColorStop(1, '#ffffff');
  c.fillStyle = scGrad;
  c.fill();
  c.clip();

  // --- Iris — warm amber/hazel Pixar iris with glowing lower crescent ---
  const irisX = cx + 2, irisY = cy - 4, irisR = 135;
  const irisGrad = c.createRadialGradient(irisX, irisY - 18, 12, irisX, irisY, irisR);
  irisGrad.addColorStop(0, '#221106');
  irisGrad.addColorStop(0.38, '#431f0a');
  irisGrad.addColorStop(0.70, '#8d4516');
  irisGrad.addColorStop(0.88, '#b86220');
  irisGrad.addColorStop(1, '#180a04');
  c.fillStyle = irisGrad;
  c.beginPath();
  c.arc(irisX, irisY, irisR, 0, Math.PI * 2);
  c.fill();

  // Warm golden amber glow in lower iris
  const crescent = c.createRadialGradient(irisX, irisY + 44, 8, irisX, irisY + 44, 70);
  crescent.addColorStop(0, 'rgba(255, 185, 80, 0.75)');
  crescent.addColorStop(1, 'rgba(255, 185, 80, 0)');
  crescent.addColorStop(1, 'transparent');
  c.fillStyle = crescent;
  c.beginPath();
  c.arc(irisX, irisY + 44, 70, 0, Math.PI * 2);
  c.fill();

  // --- Pupil ---
  c.fillStyle = '#0a0503';
  c.beginPath();
  c.arc(irisX, irisY - 6, 52, 0, Math.PI * 2);
  c.fill();

  // --- Primary glossy catchlight (top-left, 10:30) ---
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(irisX - 42, irisY - 44, 26, 22, -Math.PI / 6, 0, Math.PI * 2);
  c.fill();

  // Soft glow around primary highlight
  const hlGlow = c.createRadialGradient(irisX - 42, irisY - 44, 16, irisX - 42, irisY - 44, 40);
  hlGlow.addColorStop(0, 'rgba(255, 255, 255, 0.55)');
  hlGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = hlGlow;
  c.beginPath();
  c.arc(irisX - 42, irisY - 44, 40, 0, Math.PI * 2);
  c.fill();

  // --- Secondary catchlight (bottom-right 4:30) ---
  c.fillStyle = 'rgba(255, 255, 255, 0.88)';
  c.beginPath();
  c.ellipse(irisX + 44, irisY + 42, 15, 10, Math.PI / 4, 0, Math.PI * 2);
  c.fill();

  // --- Pinpoint sparkle ---
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(irisX - 10, irisY + 48, 5.5, 0, Math.PI * 2);
  c.fill();

  c.restore();

  // --- Upper lash line & eyeliner ---
  c.beginPath();
  c.moveTo(cx - 192, cy + 16);
  c.bezierCurveTo(cx - 128, cy - 150, cx + 110, cy - 156, cx + 192, cy - 12);
  if (isGirl) {
    c.bezierCurveTo(cx + 218, cy - 36, cx + 230, cy - 46, cx + 242, cy - 52);
    c.bezierCurveTo(cx + 214, cy - 26, cx + 192, cy - 4, cx + 178, cy + 8);
  } else {
    c.lineTo(cx + 178, cy + 8);
  }
  c.bezierCurveTo(cx + 102, cy - 122, cx - 120, cy - 118, cx - 192, cy + 16);
  c.closePath();
  c.fillStyle = '#160e0a';
  c.fill();

  // Double eyelid crease
  c.beginPath();
  c.moveTo(cx - 128, cy - 142);
  c.bezierCurveTo(cx - 28, cy - 184, cx + 78, cy - 178, cx + 158, cy - 114);
  c.lineWidth = 5.5;
  c.strokeStyle = 'rgba(65, 32, 22, 0.40)';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// SMILE TEXTURE — clean simple cheerful smile (not open grin)
// ============================================================
function createSmileTexture() {
  if (typeof document === 'undefined') return null;
  const W = 512, H = 256;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, W, H);
  const cx = W / 2, cy = H / 2;

  // Simple cute smile arc
  c.beginPath();
  c.moveTo(cx - 90, cy - 10);
  c.bezierCurveTo(cx - 55, cy - 22, cx + 55, cy - 22, cx + 90, cy - 10);
  c.bezierCurveTo(cx + 60, cy + 44, cx - 60, cy + 44, cx - 90, cy - 10);
  c.closePath();
  c.fillStyle = '#5a1218';
  c.fill();

  // Clip to smile shape
  c.save();
  c.beginPath();
  c.moveTo(cx - 90, cy - 10);
  c.bezierCurveTo(cx - 55, cy - 22, cx + 55, cy - 22, cx + 90, cy - 10);
  c.bezierCurveTo(cx + 60, cy + 44, cx - 60, cy + 44, cx - 90, cy - 10);
  c.closePath();
  c.clip();

  // Teeth strip (simple, not detailed)
  c.fillStyle = '#f8f8f8';
  c.fillRect(cx - 80, cy - 22, 160, 22);

  // Pink tongue hint
  const tGrad = c.createRadialGradient(cx, cy + 36, 8, cx, cy + 36, 42);
  tGrad.addColorStop(0, '#f08090');
  tGrad.addColorStop(1, '#d06070');
  c.fillStyle = tGrad;
  c.beginPath();
  c.arc(cx, cy + 36, 42, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Upper lip line
  c.beginPath();
  c.moveTo(cx - 94, cy - 12);
  c.bezierCurveTo(cx - 55, cy - 24, cx + 55, cy - 24, cx + 94, cy - 12);
  c.lineWidth = 4.5;
  c.strokeStyle = '#c05048';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// BLUSH — soft rosy cheeks
// ============================================================
function createBlushTexture() {
  if (typeof document === 'undefined') return null;
  const S = 256;
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const c = cv.getContext('2d');
  c.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S / 2;
  const g = c.createRadialGradient(cx, cy, 4, cx, cy, cx * 0.88);
  g.addColorStop(0, 'rgba(255,100,110,0.42)');
  g.addColorStop(0.5, 'rgba(255,110,118,0.20)');
  g.addColorStop(1, 'rgba(255,115,122,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(cx, cy, cx * 0.88, 0, Math.PI * 2);
  c.fill();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ============================================================
// HEAD — round chibi child head with chubby cheeks
// Art direction: very round, 65% wide relative to height,
// chubby cheeks, small button nose, soft chin
// ============================================================
function childHead() {
  return shared('ref-head-v7', () => {
    const geo = new THREE.SphereGeometry(1, 56, 42);
    const p = geo.attributes.position;
    const colors = [];
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      // Flatten into chibi head shape: wider, slightly taller than deep
      let hx = x * 0.238, hy = y * 0.230, hz = z * 0.198;

      if (z > 0) {
        // Eye socket indent (clears the eye plane)
        const eye = Math.exp(-((Math.abs(hx) - 0.070) ** 2 / 0.0032 + (hy - 0.004) ** 2 / 0.0032));
        hz -= eye * 0.016;

        // Chubby baby cheeks (placed comfortably below the eyes)
        const ck = Math.exp(-((Math.abs(hx) - 0.112) ** 2 / 0.0035 + (hy + 0.065) ** 2 / 0.0020));
        hx += Math.sign(hx) * ck * 0.018;
        hz += ck * 0.028;

        // Button nose
        const ns = Math.exp(-(hx ** 2 / 0.00032 + (hy + 0.048) ** 2 / 0.00058));
        hz += ns * 0.022;

        // Soft round chin
        const ch = Math.exp(-(hx ** 2 / 0.0012 + (hy + 0.142) ** 2 / 0.0015));
        hz += ch * 0.016; hy -= ch * 0.003;
      }

      // Taper jaw
      const jt = Math.max(0, -y);
      hx *= (1 - jt * 0.085);

      p.setXYZ(i, hx, hy, hz);

      // Peach-pink vertex blush
      const blush = z > 0 ? Math.exp(-((Math.abs(hx) - 0.108) ** 2 / 0.0022 + (hy + 0.054) ** 2 / 0.0020)) * 0.28 : 0;
      colors.push(1, 1 - blush * 0.80, 1 - blush * 0.72);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  });
}

// ============================================================
// EYE GEOMETRY — curved plane hugging head surface
// ============================================================
function eyeGeo(isRight = false) {
  return shared(`eye-geo-v5:${isRight ? 'R' : 'L'}`, () => {
    const geo = new THREE.PlaneGeometry(0.144, 0.122, 12, 10);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, -(x * x * 0.65 + y * y * 0.45));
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
// SMILE GEOMETRY — curved plane
// ============================================================
function smileGeo() {
  return shared('smile-geo-v5', () => {
    const geo = new THREE.PlaneGeometry(0.116, 0.062, 8, 6);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, -(x * x * 0.70 + y * y * 0.45));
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
  // Extra skin details (earlobes, nose, neck)
  const faceDetails = shared('ref-face-skin-v7', () => skinGeo([
    ball(-0.212, -0.038, -0.002, 0.034, 0.048, 0.025), // left earlobe
    ball( 0.212, -0.038, -0.002, 0.034, 0.048, 0.025), // right earlobe
    ball(0,      -0.044,  0.204, 0.020, 0.016, 0.020), // button nose tip
    ball(0,      -0.220, -0.010, 0.056, 0.074, 0.054)  // neck blend
  ]));
  mkMesh(head, 'reference-face-skin', faceDetails, skinMat);

  const innerEarGeo = shared('ref-inner-ears-v7', () =>
    merged([ball(-0.224, -0.038, 0.012, 0.012, 0.026, 0.009),
            ball( 0.224, -0.038, 0.012, 0.012, 0.026, 0.009)]));
  const earMat = skinMat.clone();
  earMat.vertexColors = false;
  earMat.color.offsetHSL(0, -0.02, -0.06);
  mkMesh(head, 'reference-inner-ears', innerEarGeo, earMat);

  // Eyes group (animated blink by animateHumanDetails)
  const eyes = new THREE.Group();
  eyes.name = 'reference-eyes';
  eyes.position.set(0, -0.008, 0);
  head.add(eyes);

  if (!_eyeTexG.tex) _eyeTexG.tex = createEyeTexture(true);
  if (!_eyeTexB.tex) _eyeTexB.tex = createEyeTexture(false);

  const mkEyeMat = tex => new THREE.MeshBasicMaterial({
    map: tex, transparent: true, alphaTest: 0.01,
    depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -4, polygonOffsetUnits: -4
  });
  const eyeMatGirl = mkEyeMat(_eyeTexG.tex);
  const eyeMatBoy  = mkEyeMat(_eyeTexB.tex);

  // Position: eyes forward on face, safely clearing the head mesh
  const eyeL = mkMesh(eyes, 'reference-eye-L', eyeGeo(false), eyeMatGirl, -0.070, 0.004, 0.204);
  const eyeR = mkMesh(eyes, 'reference-eye-R', eyeGeo(true),  eyeMatGirl,  0.070, 0.004, 0.204);
  eyes.userData = { eyeL, eyeR, eyeMatGirl, eyeMatBoy };

  // Eyebrows — soft slightly arched
  const browParts = [];
  for (const side of [-1, 1]) {
    browParts.push(tube([
      [side * 0.030, 0.052, 0.202],
      [side * 0.070, 0.066, 0.210],
      [side * 0.108, 0.050, 0.192]
    ], 0.0062));
  }
  mkMesh(head, 'reference-brows', merged(browParts), HAIR_MAT);

  // Smile
  if (!_smileTex.tex) _smileTex.tex = createSmileTexture();
  const smileMat = new THREE.MeshBasicMaterial({
    map: _smileTex.tex, transparent: true, alphaTest: 0.01,
    depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -4, polygonOffsetUnits: -4
  });
  mkMesh(head, 'reference-smile', smileGeo(), smileMat, 0, -0.106, 0.202);

  // Cheek blush
  if (!_blushTex.tex) _blushTex.tex = createBlushTexture();
  const blushMat = new THREE.MeshBasicMaterial({
    map: _blushTex.tex, transparent: true, opacity: 0.72,
    depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -3, polygonOffsetUnits: -3
  });
  for (const side of [-1, 1]) {
    const cheek = mkMesh(head, `reference-blush-${side > 0 ? 'R' : 'L'}`,
      rounded(0.090, 0.068, 0.002, 0.001), blushMat,
      side * 0.112, -0.052, 0.202);
    cheek.rotation.y = side * 0.32;
    cheek.rotation.x = -0.10;
  }
}

// ============================================================
// HAIR — volumetric clump system
// Art direction: natural messy hair matching reference sheets
// ============================================================
function hairClump(pts, rx, ry, taperEnd = 0.08, roll = 0) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const segs = 16, radSegs = 10;
  const frames = curve.computeFrenetFrames(segs, false);
  const pos = [], uv = [], idx = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const pt = curve.getPointAt(t);
    const swell = Math.sin((0.15 + t * 0.85) * Math.PI) ** 0.6;
    const scale = (1 - t * (1 - taperEnd)) * Math.max(0.18, swell);
    const rxi = rx * scale, ryi = ry * scale;
    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * Math.PI * 2 + roll;
      const n = frames.normals[i], b = frames.binormals[i];
      const v = pt.clone().addScaledVector(n, Math.cos(a) * rxi).addScaledVector(b, Math.sin(a) * ryi);
      pos.push(v.x, v.y, v.z); uv.push(j / radSegs, t);
    }
  }
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * (radSegs + 1) + j, bv = a + (radSegs + 1);
      idx.push(a, a + 1, bv, bv, a + 1, bv + 1);
    }
  }
  // Root cap
  const rPt = curve.getPointAt(0), rIdx = pos.length / 3;
  pos.push(rPt.x, rPt.y, rPt.z); uv.push(0.5, 0);
  for (let j = 0; j < radSegs; j++) idx.push(rIdx, j + 1, j);
  // Tip cap
  const tPt = curve.getPointAt(1), tIdx = pos.length / 3;
  pos.push(tPt.x, tPt.y, tPt.z); uv.push(0.5, 1);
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
// SCALP BASE — covers top/sides/back of head
// Carefully tuned front cutoff: forehead stays clear of hair
// ============================================================
function scalp() {
  return shared('ref-scalp-v6', () => {
    const g = new THREE.SphereGeometry(1, 44, 30, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const phi   = Math.atan2(z, -x);
      const t     = Math.acos(THREE.MathUtils.clamp(y, -1, 1)) / (Math.PI / 2);
      const front = (Math.sin(phi) + 1) * 0.5;
      // Front cutoff keeps forehead clear; raises hairline naturally
      const theta = t * (2.26 - 1.35 * front ** 1.55);
      p.setXYZ(i,
        -0.244 * Math.cos(phi) * Math.sin(theta),
         0.266 * Math.cos(theta),
         0.214 * Math.sin(phi) * Math.sin(theta)
      );
    }
    g.computeVertexNormals();
    return g;
  });
}

// ============================================================
// HAIR GEOMETRY per style
// Art direction from reference sheets:
//   BOY all grades: messy natural tufts, slight front peak
//   GIRL G1: short pigtails (level with ears, not drooping)
//   GIRL G2: low side ponytail with thin white headband
//   GIRL G3: side ponytail with purple bow
//   GIRL G4: side ponytail with lilac/pink scrunchie
//   GIRL G5: higher side ponytail, big hot-pink bow
// ============================================================
function hairGeometry(style) {
  return shared(`hair-v7:${style}`, () => {
    const parts = [];
    const isGirl = ['pigtails', 'ponytail', 'bob', 'braids'].includes(style);

    if (isGirl) {
      // ---- Girl base: swept bangs ----
      const bangs = [
        [[-0.02, 0.22, 0.10], [-0.04, 0.16, 0.16], [-0.07, 0.09, 0.188], [-0.09, 0.034, 0.182]],
        [[ 0.02, 0.22, 0.10], [ 0.04, 0.16, 0.16], [ 0.07, 0.09, 0.188], [ 0.09, 0.034, 0.182]],
        [[-0.07, 0.21, 0.08], [-0.11, 0.15, 0.15], [-0.14, 0.08, 0.178], [-0.17, 0.02, 0.172]],
        [[ 0.07, 0.21, 0.08], [ 0.11, 0.15, 0.15], [ 0.14, 0.08, 0.178], [ 0.17, 0.02, 0.172]],
        [[0, 0.225, 0.11], [0, 0.155, 0.170], [0.01, 0.07, 0.192]],
        [[-0.04, 0.23, 0.09], [0, 0.24, 0.13], [0.04, 0.23, 0.09]]
      ];
      for (const pts of bangs) parts.push(hairClump(pts, 0.065, 0.024, 0.10));

      // Side tendrils framing face
      for (const side of [-1, 1]) {
        parts.push(hairClump([
          [side * 0.14, 0.17, 0.08], [side * 0.19, 0.09, 0.11],
          [side * 0.20, -0.03, 0.10], [side * 0.18, -0.14, 0.07]
        ], 0.038, 0.020, 0.12));
        parts.push(hairClump([
          [side * 0.16, 0.14, -0.02], [side * 0.21, 0.04, 0.02],
          [side * 0.22, -0.08, -0.01], [side * 0.19, -0.18, -0.03]
        ], 0.034, 0.018, 0.14));
      }
      // Crown + back volume
      for (let i = 0; i < 8; i++) {
        const x = -0.14 + i * 0.04;
        parts.push(hairClump([
          [x * 0.70, 0.24, -0.05], [x * 0.90, 0.26, -0.13],
          [x * 1.02, 0.14, -0.21], [x * 0.90, -0.08, -0.22]
        ], 0.052, 0.026, 0.14));
      }

    } else {
      // ---- Boy base: handsome layered Pixar schoolboy cut ----
      // Layered bangs sweeping down across upper forehead
      const boyBangs = [
        // Main sweeping lock from right to center-left
        [[ 0.02, 0.21, 0.12], [-0.02, 0.16, 0.16], [-0.06, 0.10, 0.188], [-0.09, 0.05, 0.182]],
        // Supporting lock to the left
        [[-0.06, 0.20, 0.11], [-0.10, 0.15, 0.15], [-0.13, 0.09, 0.175], [-0.15, 0.04, 0.170]],
        // Center delicate lock
        [[ 0.05, 0.21, 0.12], [ 0.04, 0.16, 0.165], [ 0.01, 0.10, 0.188], [-0.02, 0.05, 0.185]],
        // Right side soft sweep
        [[ 0.09, 0.20, 0.10], [ 0.12, 0.15, 0.15], [ 0.13, 0.09, 0.172], [ 0.12, 0.04, 0.170]],
        // Far left temple lock
        [[-0.12, 0.19, 0.08], [-0.16, 0.14, 0.12], [-0.18, 0.07, 0.14], [-0.19, 0.01, 0.135]],
        // Far right temple lock
        [[ 0.14, 0.19, 0.08], [ 0.17, 0.14, 0.12], [ 0.18, 0.07, 0.14], [ 0.18, 0.01, 0.135]]
      ];
      for (const pts of boyBangs) parts.push(hairClump(pts, 0.062, 0.026, 0.10));

      // Crown textured layers hugging the head with gentle volume
      for (let i = 0; i < 6; i++) {
        const x = -0.11 + i * 0.044;
        parts.push(hairClump([
          [x * 0.7, 0.22, -0.04], [x * 0.85, 0.25, 0.02],
          [x * 0.95, 0.23, 0.09], [x, 0.17, 0.13]
        ], 0.056, 0.028, 0.14));
      }
      // Sides and back
      for (const side of [-1, 1]) {
        parts.push(hairClump([
          [side * 0.12, 0.18, -0.04], [side * 0.18, 0.11, -0.06],
          [side * 0.21, 0.00, -0.05], [side * 0.19, -0.09, -0.04]
        ], 0.034, 0.018, 0.16));
        parts.push(hairClump([
          [side * 0.07, 0.19, -0.08], [side * 0.15, 0.11, -0.13],
          [side * 0.17, -0.02, -0.15], [side * 0.14, -0.13, -0.12]
        ], 0.032, 0.018, 0.16));
      }
      for (let i = 0; i < 7; i++) {
        const x = -0.12 + i * 0.04;
        parts.push(hairClump([
          [x, 0.21, -0.06], [x + 0.01, 0.13, -0.17],
          [x - 0.01, 0.00, -0.20], [x * 0.9, -0.12, -0.16]
        ], 0.036, 0.018, 0.16));
      }
    }

    // ---- Style-specific ponytail / pigtails ----
    if (style === 'pigtails') {
      // Grade 1 girl: twin perky pigtails arching gracefully out to both sides
      for (const side of [-1, 1]) {
        parts.push(hairClump([
          [side * 0.19, 0.08, -0.02],
          [side * 0.32, 0.14, -0.03],
          [side * 0.38, 0.02, -0.02],
          [side * 0.35, -0.12, 0.01],
          [side * 0.26, -0.22, 0.03]
        ], 0.064, 0.038, 0.12));
        parts.push(hairClump([
          [side * 0.18, 0.07,  0.02],
          [side * 0.29, 0.11,  0.01],
          [side * 0.34, -0.02, 0.02],
          [side * 0.28, -0.16, 0.04]
        ], 0.050, 0.030, 0.14));
        parts.push(hairClump([
          [side * 0.20, 0.08, -0.05],
          [side * 0.31, 0.12, -0.06],
          [side * 0.36, -0.03, -0.05],
          [side * 0.30, -0.17, -0.02]
        ], 0.052, 0.030, 0.14));
      }

    } else if (style === 'ponytail') {
      // Grade 2-5 girl: side ponytail arching high and cascading over the right shoulder
      parts.push(hairClump([
        [ 0.12, 0.16, -0.06],
        [ 0.20, 0.21, -0.08],
        [ 0.26, 0.12, -0.04],
        [ 0.27, -0.02, 0.03],
        [ 0.23, -0.16, 0.07],
        [ 0.17, -0.28, 0.06]
      ], 0.068, 0.040, 0.12));
      parts.push(hairClump([
        [ 0.14, 0.15, -0.04],
        [ 0.22, 0.18, -0.04],
        [ 0.25, 0.06,  0.02],
        [ 0.23, -0.10, 0.07],
        [ 0.16, -0.22, 0.07]
      ], 0.052, 0.032, 0.14));
      parts.push(hairClump([
        [ 0.10, 0.14, -0.08],
        [ 0.16, 0.17, -0.11],
        [ 0.20, 0.06, -0.08],
        [ 0.18, -0.12, -0.03]
      ], 0.046, 0.028, 0.14));

    } else if (style === 'bob') {
      for (const side of [-1, 1]) {
        parts.push(hairClump([
          [side * 0.16, 0.08, -0.02], [side * 0.22, -0.06, -0.06],
          [side * 0.22, -0.19, -0.07], [side * 0.18, -0.24, -0.06]
        ], 0.042, 0.026, 0.16));
      }
    } else if (style === 'braids') {
      for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
        const bPts = [];
        for (let j = 0; j < 16; j++) {
          const a = j * 0.9 + k * Math.PI * 2 / 3;
          bPts.push([side * 0.22 + Math.cos(a) * 0.016, -0.04 - j * 0.018, -0.055 + Math.sin(a) * 0.016]);
        }
        parts.push(tube(bPts, 0.013));
      }
    }

    return merged(parts);
  });
}

// ============================================================
// RIBBON / BOW accessories (Grade-specific)
// ============================================================
function pigtailBows() {
  return shared('pigtail-bows-v5', () => {
    const parts = [];
    for (const side of [-1, 1]) {
      // Main bow wings
      for (const flip of [-1, 1]) {
        const g = polygon([
          [0, 0], [flip * 0.046, 0.034], [flip * 0.062, 0.016], [flip * 0.050, -0.022]
        ], 0.020);
        g.rotateZ(side * 0.32); g.translate(side * 0.218, 0.064, -0.01);
        parts.push(g);
      }
      // Bow center knot
      parts.push(ball(side * 0.218, 0.064, 0.012, 0.018, 0.020, 0.018));
      // Ribbon tails
      for (const flip of [-0.014, 0.014]) {
        parts.push(tube([
          [side * 0.218 + flip, 0.064, 0.008],
          [side * 0.245 + flip, -0.022, 0.008],
          [side * 0.270 + flip, -0.108, -0.012]
        ], 0.005));
      }
    }
    return merged(parts);
  });
}

function ponytailScrunchie(grade) {
  return shared(`ponytail-scrunchie-v6:${grade}`, () => {
    const parts = [];
    // Scrunchie ring (at the base of side ponytail)
    const ring = new THREE.TorusGeometry(0.034, 0.013, 10, 22);
    ring.rotateX(Math.PI / 2); ring.rotateY(0.4); ring.translate(0.14, 0.17, -0.06);
    parts.push(ring);

    // Cute side bow for Grade 3, 4, 5
    if (grade >= 3) {
      const bowScale = grade === 5 ? 1.40 : 1.15;
      for (const flip of [-1, 1]) {
        const g = polygon([
          [0, 0], [flip * 0.046 * bowScale, 0.034 * bowScale],
          [flip * 0.062 * bowScale, 0.016 * bowScale], [flip * 0.050 * bowScale, -0.022 * bowScale]
        ], 0.020);
        g.rotateZ(0.25); g.rotateY(0.35);
        g.translate(0.16, 0.19, -0.04);
        parts.push(g);
      }
      parts.push(ball(0.16, 0.19, -0.035, 0.017 * bowScale, 0.020 * bowScale, 0.017 * bowScale));
      if (grade === 5) {
        for (const s of [-0.014, 0.014]) {
          parts.push(tube([
            [0.16 + s, 0.19, -0.035], [0.18 + s * 1.5, 0.05, -0.04],
            [0.21 + s * 2.2, -0.08, -0.03]
          ], 0.005));
        }
      }
    }

    return merged(parts);
  });
}

// Thin headband for Grade 2 girl (white band visible on top of head)
function headband() {
  return shared('ref-headband-v5', () => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const a = -0.55 + (i / 24) * (Math.PI + 1.10);
      const r = 0.250, py = 0.244 + Math.sin(a) * 0.012;
      pts.push(new THREE.Vector3(Math.cos(a) * r * 0.98, py, -Math.sin(a) * r * 0.70));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.008, 6, false);
  });
}

// ============================================================
// HANDS
// ============================================================
function addHands(arm, skinMat, side) {
  const parts = [lathe([
    [0.025, -0.34], [0.030, -0.27], [0.042, -0.14],
    [0.049, -0.042], [0.046, -0.015]
  ], 20)];
  parts.push(ball(0, -0.364, 0.007, 0.032, 0.038, 0.022));
  for (let i = 0; i < 4; i++) {
    parts.push(ball((i - 1.5) * 0.014, -0.410 + Math.abs(i - 1.5) * 0.006, 0.011,
      0.0082, 0.030 - Math.abs(i - 1.5) * 0.004, 0.009));
  }
  const thumb = ball(-side * 0.032, -0.364, 0.018, 0.012, 0.025, 0.013);
  thumb.rotateZ(-side * 0.12); parts.push(thumb);
  mkMesh(arm, 'forearm-and-fingers', skinGeo(parts), skinMat);
}

// ============================================================
// SKIRT — 16-pleat knife-pleated navy
// ============================================================
function pleatedSkirt() {
  return shared('ref-skirt-v5', () => {
    const g = new THREE.CylinderGeometry(0.144, 0.260, 0.310, 120, 7, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const a = Math.atan2(z, x), t = (0.155 - y) / 0.310;
      const pleat = 1 + Math.sin(a * 16) * (0.013 + t * 0.058);
      p.setXYZ(i, x * pleat, y, z * pleat * 0.84);
    }
    g.computeVertexNormals();
    return g;
  });
}

// ============================================================
// SHOE DETAILS — laces, sole, rubber
// ============================================================
function addShoeDetails(shoe, side, isGirl) {
  const soles = shared('ref-shoe-details-v5', () => {
    const parts = [];
    const sole = rounded(0.144, 0.030, 0.258, 0.012).clone(); sole.translate(0, -0.045, 0); parts.push(sole);
    const toe = ball(0, -0.007, 0.088, 0.062, 0.022, 0.042); parts.push(toe);
    for (let i = 0; i < 4; i++) {
      parts.push(tube([[-0.042, 0.044, -0.032 + i * 0.025], [0, 0.050, -0.026 + i * 0.025], [0.042, 0.044, -0.032 + i * 0.025]], 0.0028));
    }
    return merged(parts);
  });
  mkMesh(shoe, 'reference-rubber-and-laces', soles, SOLE_W);

  // Shoe side accent stripe
  const accentParts = [];
  for (const s of [-1, 1]) {
    const g = rounded(0.004, 0.044, 0.118, 0.002).clone(); g.translate(s * 0.065, -0.003, -0.028); accentParts.push(g);
  }
  // Girl shoes: pink-white accent; Boy shoes: navy accent
  const accentColor = isGirl ? '#f4a0b8' : '#3a5080';
  mkMesh(shoe, 'reference-shoe-accent', merged(accentParts), mat(accentColor, 0.80));
}

// ============================================================
// SAILOR COLLAR
// ============================================================
function sailorCollar(isBoy) {
  const parts = [];
  if (isBoy) {
    for (const side of [-1, 1]) {
      parts.push(polygon([
        [side * 0.024, 0.016], [side * 0.082, -0.015],
        [side * 0.044, -0.080], [0, -0.014]
      ], 0.005));
    }
  } else {
    for (const side of [-1, 1]) {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0.012);
      shape.quadraticCurveTo(side * 0.052, 0.025, side * 0.085, -0.018);
      shape.quadraticCurveTo(side * 0.093, -0.052, side * 0.050, -0.063);
      shape.quadraticCurveTo(side * 0.019, -0.050, 0, 0.012);
      parts.push(new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: false }));
    }
  }
  return merged(parts);
}

// ============================================================
// KHĂN QUÀNG ĐỎ (Pioneer scarf)
// ============================================================
function scarfGeo() {
  return shared('ref-scarf-v5', () => {
    const parts = [];
    for (const side of [-1, 1]) {
      const g = polygon([
        [0, 0], [side * 0.028, -0.020], [side * 0.044, -0.158], [side * 0.011, -0.126]
      ], 0.006);
      parts.push(g);
    }
    parts.push(ball(0, -0.007, 0.006, 0.018, 0.015, 0.012));
    return merged(parts);
  });
}

// ============================================================
// WRISTWATCH — Grade 3+ boys
// ============================================================
function wristwatchGeo() {
  return shared('ref-wristwatch-v5', () => {
    const parts = [];
    const strap = new THREE.TorusGeometry(0.034, 0.005, 7, 22); strap.rotateX(Math.PI / 2); parts.push(strap);
    const dial = rounded(0.018, 0.024, 0.009, 0.002).clone(); dial.translate(0, 0, 0.036); parts.push(dial);
    return merged(parts);
  });
}

// ============================================================
// BACKPACK
// ============================================================
function addBackpackStraps(group) {
  const straps = [];
  for (const side of [-1, 1]) {
    straps.push(tube([
      [side * 0.112, 1.072, -0.132], [side * 0.144, 1.098, -0.034],
      [side * 0.130, 1.006, 0.108], [side * 0.116, 0.852, 0.102],
      [side * 0.112, 0.782, -0.080]
    ], 0.015));
  }
  mkMesh(group, 'reference-backpack-straps', merged(straps), mat('#3a4f78', 0.78));
  const piping = [];
  for (const side of [-1, 1]) {
    piping.push(tube([
      [side * 0.142, 0.776, -0.212], [side * 0.155, 0.918, -0.252],
      [side * 0.112, 1.052, -0.228], [side * 0.030, 1.068, -0.228]
    ], 0.003));
  }
  mkMesh(group, 'reference-backpack-piping', merged(piping), mat('#8898b8', 0.80));
}

// ============================================================
// BUILD — initial skeleton (called once per mesh instance)
// ============================================================
export function buildReferenceAvatar(group) {
  const [shirt, head, hair, left, right, shoeL, shoeR, armL, armR, scarfMesh, bag, pocket] = group.children;
  group.userData.referenceModel = true;
  group.userData.blinkPhase = Math.random() * 4.7;

  // Torso / shirt
  shirt.geometry = shared('ref-shirt-v5', () =>
    lathe([[0.132, -0.238], [0.142, -0.200], [0.138, -0.052], [0.165, 0.098],
           [0.162, 0.148], [0.122, 0.188], [0.054, 0.212]], 34));
  shirt.position.set(0, 0.94, 0); shirt.scale.set(1, 1, 0.80); shirt.material = SHIRT;

  // Head
  head.geometry = childHead();
  head.position.set(0, 1.38, 0); head.scale.set(1, 1, 1);
  head.material = new THREE.MeshStandardMaterial({
    color: skinPalette.warm, vertexColors: true, roughness: 0.60
  });
  addFace(head, head.material);

  // Hair (scalp + hair mesh)
  hair.geometry = scalp();
  hair.position.copy(head.position);
  hair.scale.set(1.022, 1.022, 1.032);
  hair.material = HAIR_MAT;
  hair.castShadow = false;

  // Arms / sleeves
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.geometry = shared('ref-sleeve-v5', () =>
      lathe([[0.062, -0.046], [0.072, -0.026], [0.076, 0.034],
             [0.067, 0.104], [0.038, 0.124], [0, 0.130]], 26));
    arm.position.set(side * 0.192, 0.994, 0);
    arm.scale.set(1, 1, 0.95); arm.rotation.z = side * 0.12;
    arm.material = SHIRT;
    addHands(arm, head.material, side);
    mkMesh(arm, 'reference-sleeve-cuff',
      shared('sleeve-cuff-v5', () => new THREE.TorusGeometry(0.062, 0.004, 6, 26)),
      TRIM, 0, -0.038, 0).rotation.x = Math.PI / 2;
  }
  mkMesh(armL, 'reference-wristwatch', wristwatchGeo(), mat('#1e2228', 0.40), 0, -0.314, 0).visible = false;

  // Legs
  for (const [leg, side] of [[left, -1], [right, 1]]) {
    leg.geometry = shared('ref-leg-v5', () =>
      whiteVertexColors(lathe([
        [0.040, -0.16], [0.043, -0.12], [0.055, -0.06],
        [0.053, 0.04], [0.065, 0.16], [0.071, 0.32], [0, 0.33]
      ], 26)));
    leg.position.set(side * 0.096, 0.30, 0); leg.scale.set(1, 1, 0.94);
    leg.material = head.material;

    const shorts = mkMesh(leg, 'reference-shorts',
      shared('shorts-leg-v5', () =>
        lathe([[0.078, 0.122], [0.082, 0.138], [0.079, 0.272], [0.071, 0.402]], 26)),
      NAVY);
    mkMesh(shorts, 'reference-rear-pocket',
      shared('rear-pocket-v5', () =>
        polygon([[-0.027, 0.288], [0.027, 0.288], [0.026, 0.218], [0, 0.202], [-0.026, 0.218]], 0.001)),
      TRIM, 0, 0, -0.076).rotation.y = Math.PI;
    mkMesh(leg, 'reference-shorts-hem',
      shared('shorts-hem-v5', () =>
        lathe([[0.079, 0.118], [0.082, 0.122], [0.082, 0.142], [0.079, 0.146]], 26)),
      TRIM);
    mkMesh(leg, 'reference-sock',
      shared('school-sock-v5', () =>
        lathe([[0.042, -0.154], [0.045, -0.148], [0.051, -0.045], [0.053, -0.034]], 26)),
      SOCK_W);
  }

  // Shoes
  for (const [shoe, side] of [[shoeL, -1], [shoeR, 1]]) {
    shoe.geometry = shared('sneaker-upper-v5', () => {
      const g = new THREE.SphereGeometry(1, 30, 18), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const pz = p.getZ(i) * 0.117;
        p.setXYZ(i, p.getX(i) * 0.066, Math.max(-0.030, p.getY(i) * 0.054) * (pz > 0.034 ? 0.80 : 1), pz);
      }
      g.computeVertexNormals(); return g;
    });
    shoe.position.set(side * 0.096, 0.070, 0.044);
    shoe.material = SHOE_BOY;
    addShoeDetails(shoe, side, false);
  }

  // Khăn quàng đỏ
  scarfMesh.geometry = scarfGeo();
  scarfMesh.position.set(0, 1.136, 0.130);
  scarfMesh.material = SCARF_R;

  // Backpack body
  bag.geometry = rounded(0.298, 0.348, 0.138, 0.040);
  bag.position.set(0, 0.902, -0.176);
  bag.material = mat('#2d4a7a', 0.80);

  // Front pocket
  pocket.geometry = rounded(0.232, 0.142, 0.034, 0.016);
  pocket.position.set(0, 0.840, -0.258);
  pocket.material = mat('#3f5a8c', 0.80);

  addBackpackStraps(group);

  // Uniform group: skirt + hip block + waistband + collars + buttons
  const uniform = new THREE.Group(); uniform.name = 'reference-uniform'; group.add(uniform);

  mkMesh(uniform, 'reference-skirt', pleatedSkirt(), NAVY, 0, 0.555, 0);
  mkMesh(uniform, 'reference-short-hips', rounded(0.298, 0.108, 0.148, 0.028), NAVY, 0, 0.658, 0);
  mkMesh(uniform, 'reference-waistband',
    shared('waistband-v5', () => lathe([[0.138, -0.023], [0.144, -0.020], [0.144, 0.020], [0.138, 0.023]], 34)),
    NAVY, 0, 0.693, 0).scale.z = 0.84;

  // Boy collar (smaller, lapel style)
  mkMesh(uniform, 'reference-boy-collar',
    shared('boy-collar-v5', () => sailorCollar(true)), SHIRT, 0, 1.132, 0.126);

  // Girl sailor collar (with navy trim)
  const girlCollarTrim = mkMesh(uniform, 'reference-girl-collar-trim',
    shared('girl-collar-trim-v5', () => sailorCollar(false)), NAVY, 0, 1.132, 0.124);
  girlCollarTrim.scale.set(1.046, 1.046, 1);
  mkMesh(uniform, 'reference-girl-collar',
    shared('girl-collar-v5', () => sailorCollar(false)), SHIRT, 0, 1.132, 0.126);

  // Shirt buttons (vertical placket)
  const btnParts = [];
  for (const y of [0.790, 0.848, 0.907, 0.965]) btnParts.push(ball(0.011, y, 0.120, 0.004, 0.004, 0.002));
  mkMesh(uniform, 'reference-shirt-buttons', merged(btnParts), mat('#c9cad0', 0.80));

  // Shirt placket seam line
  mkMesh(uniform, 'reference-shirt-placket', rounded(0.003, 0.288, 0.002, 0.001), mat('#dde2ea', 0.80), 0, 0.863, 0.120);

  // Belt loops
  const beltLoops = [];
  for (const x of [-0.098, 0.098]) {
    const g = rounded(0.011, 0.034, 0.009, 0.002).clone(); g.translate(x, 0.690, 0.121); beltLoops.push(g);
  }
  mkMesh(uniform, 'reference-belt-loops', merged(beltLoops), TRIM);

  // Boy belt (Grade 3+)
  mkMesh(uniform, 'reference-boy-belt',
    shared('boy-belt-v5', () => lathe([[0.140, -0.012], [0.144, -0.010], [0.144, 0.010], [0.140, 0.012]], 34)),
    mat('#1c202a', 0.60), 0, 0.693, 0).scale.z = 0.85;
  mkMesh(uniform, 'reference-belt-buckle',
    shared('belt-buckle-v5', () => rounded(0.026, 0.020, 0.006, 0.002)),
    mat('#d4d8e0', 0.26), 0, 0.693, 0.122);

  group.userData.humanProportions = { footX: 0.096, footY: 0.070, footZ: 0.044, legY: 0.30 };
}

// ============================================================
// UPDATE — applies appearance per avatar config
// ============================================================
export function updateReferenceAvatar(group, value, accent = '#3d517a') {
  const avatar = normalizeAvatar(value);
  const key = avatarKey(avatar) + accent;
  if (group.userData.appearanceKey === key) return;
  group.userData.appearanceKey = key;
  group.userData.avatar = avatar;

  const grade = Number(avatar.grade) || 1;
  const cfg = gradeScales[grade] || gradeScales[3];

  // Apply grade scale
  group.scale.set(cfg.scale, cfg.scale, cfg.scale);

  const [, head, hair, left, right, shoeL, shoeR, armL, armR, scarfMesh, bag, pocket] = group.children;
  head.scale.set(cfg.head, cfg.head, cfg.head);
  hair.scale.set(cfg.head, cfg.head, cfg.head);

  group.userData.humanProportions = {
    footX: 0.096 * cfg.scale, footY: 0.070 * cfg.scale,
    footZ: 0.044 * cfg.scale, legY:  0.30  * cfg.scale
  };

  // Skin color
  const skinColor = skinPalette[avatar.skin] || skinPalette.warm;
  head.material.color.set(skinColor);
  const earMesh = head.getObjectByName('reference-inner-ears');
  if (earMesh) earMesh.material.color.set(skinColor).offsetHSL(0, -0.02, -0.06);
  // Propagate skin to legs (they share head material reference)
  for (const leg of [left, right]) { if (leg.material) leg.material.color.set(skinColor); }
  for (const arm of [armL, armR]) {
    const fh = arm.getObjectByName('forearm-and-fingers');
    if (fh) fh.material.color.set(skinColor);
  }

  // Gender / outfit flags
  const girl = avatar.style === 'girl';
  // skirtMode respects the explicit outfit choice even for girls
  const skirtMode = avatar.outfit === 'skirt';

  // Skirt vs shorts
  const skirtMesh = group.getObjectByName('reference-skirt'); if (skirtMesh) skirtMesh.visible = skirtMode;
  const shortHips = group.getObjectByName('reference-short-hips'); if (shortHips) shortHips.visible = !skirtMode;
  for (const leg of [left, right]) {
    for (const n of ['reference-shorts', 'reference-shorts-hem']) {
      const m = leg.getObjectByName(n); if (m) m.visible = !skirtMode;
    }
  }

  // Collars
  const boyCollar   = group.getObjectByName('reference-boy-collar');   if (boyCollar) boyCollar.visible = !girl;
  const girlCollar  = group.getObjectByName('reference-girl-collar');  if (girlCollar) girlCollar.visible = girl;
  const girlTrim    = group.getObjectByName('reference-girl-collar-trim'); if (girlTrim) girlTrim.visible = girl;

  // Belt (boys Grade 3+)
  const beltLoops  = group.getObjectByName('reference-belt-loops');  if (beltLoops) beltLoops.visible = !skirtMode;
  const boyBelt    = group.getObjectByName('reference-boy-belt');    if (boyBelt) boyBelt.visible = !skirtMode && grade >= 3;
  const beltBuckle = group.getObjectByName('reference-belt-buckle'); if (beltBuckle) beltBuckle.visible = !skirtMode && grade >= 3;

  // Wristwatch (boys Grade 3+)
  const watch = armL.getObjectByName('reference-wristwatch');
  if (watch) watch.visible = !girl && grade >= 3;

  // Sleeve shape (girl sleeves slightly puffier)
  const boySlv = shared('ref-sleeve-boy-v5', () =>
    lathe([[0.062, -0.046], [0.072, -0.026], [0.076, 0.034], [0.067, 0.104], [0.038, 0.124], [0, 0.130]], 26));
  const girlSlv = shared('ref-sleeve-girl-v5', () =>
    lathe([[0.054, -0.042], [0.084, -0.014], [0.087, 0.044], [0.071, 0.104], [0.040, 0.124], [0, 0.130]], 26));
  for (const arm of [armL, armR]) {
    arm.geometry = girl ? girlSlv : boySlv;
    const cuff = arm.getObjectByName('reference-sleeve-cuff');
    if (cuff) { cuff.visible = girl; cuff.material = NAVY; }
  }

  // Eye material (girl has subtle wing, boy plain)
  const eyes = head.getObjectByName('reference-eyes');
  if (eyes && eyes.userData) {
    const eyeMat = girl ? eyes.userData.eyeMatGirl : eyes.userData.eyeMatBoy;
    if (eyes.userData.eyeL) eyes.userData.eyeL.material = eyeMat;
    if (eyes.userData.eyeR) eyes.userData.eyeR.material = eyeMat;
  }

  // Khăn quàng đỏ
  scarfMesh.visible = avatar.scarf;

  // Shoes — boy: navy canvas; girl: white/pink sneakers
  for (const shoe of [shoeL, shoeR]) {
    shoe.material = girl ? SHOE_GRL : SHOE_BOY;
    const accent2 = shoe.getObjectByName('reference-shoe-accent');
    if (accent2) accent2.material.color.set(girl ? '#f4a0b8' : '#3a5080');
  }

  // Backpack color — reference: boy=navy, girl=pink; override with user accent if set
  const defaultBag = girl ? bagColors.girl : bagColors.boy;
  const bagAccent  = accent && accent !== '#3d517a' ? accent : defaultBag;
  bag.material.color.set(bagAccent);
  pocket.material.color.set(bagAccent).offsetHSL(0, -0.04, 0.06);
  const straps = group.getObjectByName('reference-backpack-straps');
  if (straps) straps.material.color.set(bagAccent);

  // Hair + accessories (grade-aware)
  const bowCol = ribbonColor[grade] || ribbonColor[1];
  if (hair.userData.style !== avatar.hair || hair.userData.grade !== grade) {
    for (const child of [...hair.children]) hair.remove(child);

    const layered = mkMesh(hair, 'reference-layered-hair', hairGeometry(avatar.hair), HAIR_MAT);
    layered.castShadow = false; hair.castShadow = false;

    const bowMat = mat(bowCol, 0.60);
    if (avatar.hair === 'pigtails') {
      // Keep legacy name 'reference-pink-bows' for test compatibility
      mkMesh(hair, 'reference-pink-bows', pigtailBows(), bowMat);
    } else if (avatar.hair === 'ponytail') {
      // Keep legacy name 'reference-ponytail-bow' for test compatibility
      mkMesh(hair, 'reference-ponytail-bow', ponytailScrunchie(grade), bowMat);
      // Thin headband for Grade 2
      if (grade === 2) {
        mkMesh(hair, 'reference-headband', headband(), mat('#f8f4ee', 0.60));
      }
    } else if (avatar.hair === 'braids') {
      mkMesh(hair, 'reference-pink-bows', pigtailBows(), bowMat);
    }

    hair.userData.style = avatar.hair;
    hair.userData.grade = grade;
  }
}
