import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { syncTeacherGLB } from './avatar-model-loader.js';
import { attachContactShadow } from './pro-animator.js';

// ============================================================
// STYLIZED PIXAR/GHIBLI VIETNAMESE TEACHER 3D AVATARS
// Cohesive with the stylized student avatars (reference-avatar.js):
// - Female Primary Teacher ("Cô giáo"):
//   Graceful pastel lotus-pink Vietnamese Áo dài (cổ tàu, fitted bodice,
//   flowing front & back tà panels over white silk trousers), low chignon bun
//   with gold-pearl hairpin, warm friendly smiling face, pearl stud earrings.
// - Male Secondary Teacher ("Thầy Thái"):
//   Crisp sky-blue collared dress shirt, sculpted 3D knotted navy necktie,
//   tailored navy trousers with leather belt & brass buckle, thin-rimmed glasses,
//   modern side-parted dark hair, dark-brown Oxford dress shoes.
// ============================================================

const cache = new Map();

function shared(key, create) {
  if (!cache.has(key)) cache.set(key, create());
  return cache.get(key);
}

function lathe(pts, segs = 28) {
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), segs);
}

function ball(x, y, z, sx, sy, sz, segW = 20, segH = 14) {
  const g = new THREE.SphereGeometry(1, segW, segH);
  g.scale(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

function rounded(w, h, d, r = 0.012) {
  return shared(`trbox:${w}:${h}:${d}:${r}`, () => new RoundedBoxGeometry(w, h, d, 3, r));
}

function tube(pts, r = 0.004, segs = 16) {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))),
    segs, r, 8, false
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

function hairRibbon(pts, width, thickness, taper = 0.16, roll = 0) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const segs = 16, radSegs = 8;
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
    const axis = new THREE.Vector3().crossVectors(tangents[i - 1], tangents[i]);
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
    const th = thickness * THREE.MathUtils.lerp(1.0, taper * 1.35, t);
    const n = normals[i], b = binormals[i];
    for (let j = 0; j <= radSegs; j++) {
      const a = (j / radSegs) * Math.PI * 2 + roll;
      const vx = Math.cos(a) * w * 0.5;
      const vy = (Math.sin(a) + 0.16 * Math.cos(2 * a)) * th * 0.5;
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
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

// ---- Materials ----
const TEACHER_HAIR_MAT = new THREE.MeshPhysicalMaterial({
  color: '#1b1412',
  roughness: 0.42,
  metalness: 0.02,
  clearcoat: 0.24,
  clearcoatRoughness: 0.40,
  side: THREE.DoubleSide
});

const AO_DAI_MAT = new THREE.MeshPhysicalMaterial({
  color: '#dc547f',
  roughness: 0.52,
  metalness: 0.0,
  sheen: 0.45,
  sheenColor: new THREE.Color('#ffdce7'),
  sheenRoughness: 0.55,
  side: THREE.DoubleSide
});

const SILK_PANTS_MAT = new THREE.MeshPhysicalMaterial({
  color: '#f7f8fb',
  roughness: 0.58,
  sheen: 0.25,
  sheenColor: new THREE.Color('#ffffff')
});

const MALE_SHIRT_MAT = new THREE.MeshPhysicalMaterial({
  color: '#d6e7f7',
  roughness: 0.58,
  sheen: 0.30,
  sheenColor: new THREE.Color('#ffffff'),
  sheenRoughness: 0.62
});

const MALE_PANTS_MAT = new THREE.MeshPhysicalMaterial({
  color: '#1f2d42',
  roughness: 0.72,
  sheen: 0.24,
  sheenColor: new THREE.Color('#6a82a8'),
  sheenRoughness: 0.70
});

const TIE_MAT = new THREE.MeshPhysicalMaterial({
  color: '#253c63',
  roughness: 0.42,
  sheen: 0.35,
  sheenColor: new THREE.Color('#6a8ec4')
});

const GOLD_MAT = new THREE.MeshStandardMaterial({ color: '#e2b857', roughness: 0.30, metalness: 0.78 });
const PEARL_MAT = new THREE.MeshPhysicalMaterial({ color: '#fff8ef', roughness: 0.18, clearcoat: 0.9 });
const GLASSES_FRAME_MAT = new THREE.MeshStandardMaterial({ color: '#323842', roughness: 0.32, metalness: 0.65 });
const GLASSES_LENS_MAT = new THREE.MeshPhysicalMaterial({
  color: '#eef8ff',
  roughness: 0.08,
  metalness: 0.05,
  transparent: true,
  opacity: 0.24
});

// ---- Adult Pixar Eyes & Smile Textures ----
const _tEyeF = { tex: null };
const _tEyeM = { tex: null };
const _tSmileF = { tex: null };
const _tSmileM = { tex: null };

function createTeacherEyeTex(isFemale) {
  if (typeof document === 'undefined') return null;
  const S = 512;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S;
  const c = cv.getContext('2d');
  const cx = S / 2, cy = S / 2;

  // Warm gentle almond eye contour (adult Pixar proportion, friendlier & softer)
  c.save();
  c.beginPath();
  c.moveTo(cx - 195, cy + 12);
  c.bezierCurveTo(cx - 105, cy - 118, cx + 105, cy - 118, cx + 195, cy - 4);
  c.bezierCurveTo(cx + 115, cy + 105, cx - 115, cy + 105, cx - 195, cy + 12);
  c.closePath();

  const sc = c.createLinearGradient(cx, cy - 115, cx, cy + 105);
  sc.addColorStop(0, '#d5dfe9');
  sc.addColorStop(0.22, '#f9fbfd');
  sc.addColorStop(1, '#ffffff');
  c.fillStyle = sc;
  c.fill();
  c.clip();

  // Warm dark-chestnut iris
  const ir = isFemale ? 102 : 94;
  const ig = c.createRadialGradient(cx, cy - 12, 8, cx, cy, ir);
  ig.addColorStop(0, '#120805');
  ig.addColorStop(0.45, '#2c150a');
  ig.addColorStop(0.78, '#5a2d14');
  ig.addColorStop(0.95, '#864820');
  ig.addColorStop(1, '#1a0c06');
  c.fillStyle = ig;
  c.beginPath();
  c.arc(cx, cy, ir, 0, Math.PI * 2);
  c.fill();

  // Subtle warm lower glow
  const glow = c.createRadialGradient(cx, cy + 40, 4, cx, cy + 40, 56);
  glow.addColorStop(0, 'rgba(245, 170, 66, 0.55)');
  glow.addColorStop(1, 'rgba(245, 170, 66, 0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(cx, cy + 40, 56, 0, Math.PI * 2);
  c.fill();

  // Pupil
  c.fillStyle = '#090402';
  c.beginPath();
  c.arc(cx, cy - 3, 40, 0, Math.PI * 2);
  c.fill();

  // Crisp glossy catchlights
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(cx - 32, cy - 30, 22, 18, -0.4, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.beginPath();
  c.arc(cx + 32, cy + 28, 10, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Upper lash line
  c.beginPath();
  c.moveTo(cx - 200, cy + 12);
  c.bezierCurveTo(cx - 112, cy - 128, cx + 108, cy - 130, cx + 198, cy - 6);
  if (isFemale) {
    c.bezierCurveTo(cx + 216, cy - 18, cx + 228, cy - 28, cx + 234, cy - 34);
    c.bezierCurveTo(cx + 214, cy - 16, cx + 198, cy + 4, cx + 186, cy + 10);
  } else {
    c.bezierCurveTo(cx + 194, cy + 2, cx + 184, cy + 8, cx + 178, cy + 8);
  }
  c.bezierCurveTo(cx + 98, cy - 98, cx - 106, cy - 98, cx - 200, cy + 12);
  c.closePath();
  c.fillStyle = '#180c08';
  c.fill();

  // Soft double-eyelid crease
  c.beginPath();
  c.moveTo(cx - 130, cy - 122);
  c.bezierCurveTo(cx - 25, cy - 156, cx + 75, cy - 152, cx + 156, cy - 102);
  c.lineWidth = 4.5;
  c.strokeStyle = 'rgba(90, 50, 36, 0.34)';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createTeacherSmileTex(isFemale) {
  if (typeof document === 'undefined') return null;
  const W = 512, H = 256;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const cx = W / 2, cy = H / 2 - 4;

  // Warm friendly smile
  c.beginPath();
  c.moveTo(cx - 125, cy - 14);
  c.quadraticCurveTo(cx, cy + 6, cx + 125, cy - 14);
  c.bezierCurveTo(cx + 92, cy + 56, cx - 92, cy + 56, cx - 125, cy - 14);
  c.closePath();
  c.fillStyle = isFemale ? '#70202b' : '#591b22';
  c.fill();

  c.save();
  c.clip();
  // Clean white upper teeth
  c.fillStyle = '#ffffff';
  c.fillRect(cx - 110, cy - 18, 220, 28);
  // Warm tongue hint
  c.fillStyle = '#d96878';
  c.beginPath();
  c.arc(cx, cy + 44, 46, 0, Math.PI * 2);
  c.fill();
  c.restore();

  // Lip contour
  c.beginPath();
  c.moveTo(cx - 132, cy - 15);
  c.quadraticCurveTo(cx, cy + 5, cx + 132, cy - 15);
  c.lineWidth = isFemale ? 9 : 6;
  c.lineCap = 'round';
  c.strokeStyle = isFemale ? '#c84b62' : '#9c4b47';
  c.stroke();

  // Soft lower lip fullness
  c.beginPath();
  c.moveTo(cx - 72, cy + 42);
  c.quadraticCurveTo(cx, cy + 62, cx + 72, cy + 42);
  c.lineWidth = isFemale ? 11 : 6;
  c.strokeStyle = isFemale ? 'rgba(208, 84, 108, 0.72)' : 'rgba(164, 88, 82, 0.45)';
  c.stroke();

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ---- Adult Stylized Head ----
function teacherHeadGeo(isFemale) {
  return shared(`teacher-head-v1:${isFemale ? 'F' : 'M'}`, () => {
    const geo = new THREE.SphereGeometry(1, 48, 36);
    const p = geo.attributes.position;
    const colors = [];
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      let hx = x * (isFemale ? 0.132 : 0.138);
      let hy = y * (isFemale ? 0.156 : 0.160);
      let hz = z * 0.136;

      // Graceful adult jaw taper
      if (hy < -0.02) {
        const jt = THREE.MathUtils.clamp((-hy - 0.02) / 0.13, 0, 1);
        hx *= (1 - jt * (isFemale ? 0.24 : 0.16));
      }
      if (z > 0) {
        // Gentle nose bridge & tip
        const nose = Math.exp(-((hx ** 2) / 0.00011 + ((hy + 0.022) ** 2) / 0.00032));
        hz += nose * 0.017;
        // Soft cheekbones
        const cheek = Math.exp(-(((Math.abs(hx) - 0.064) ** 2) / 0.0018 + ((hy + 0.026) ** 2) / 0.0016));
        hz += cheek * 0.011;
        // Chin contour
        const chin = Math.exp(-((hx ** 2) / 0.0011 + ((hy + 0.128) ** 2) / 0.0010));
        hz += chin * 0.010;
      }
      p.setXYZ(i, hx, hy, hz);

      let r = 1, g = 1, b = 1;
      if (z > 0) {
        const blush = Math.exp(-(((Math.abs(hx) - 0.066) ** 2) / 0.0016 + ((hy + 0.028) ** 2) / 0.0014)) * (isFemale ? 0.34 : 0.18);
        r += blush * 0.06;
        g -= blush * 0.38;
        b -= blush * 0.34;
      } else {
        r *= 0.95; g *= 0.94; b *= 0.93;
      }
      colors.push(Math.min(1, Math.max(0.25, r)), Math.min(1, Math.max(0.25, g)), Math.min(1, Math.max(0.25, b)));
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  });
}

function teacherEyeGeo(isRight) {
  return shared(`teacher-eye-v2:${isRight ? 'R' : 'L'}`, () => {
    const geo = new THREE.PlaneGeometry(0.074, 0.064, 12, 10);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, -(x * x * 0.42 + y * y * 0.30));
    }
    if (isRight) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    }
    geo.computeVertexNormals();
    return geo;
  });
}

function teacherSmileGeo() {
  return shared('teacher-smile-v2', () => {
    const geo = new THREE.PlaneGeometry(0.082, 0.040, 12, 8);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i);
      p.setZ(i, -(x * x * 0.48 + y * y * 0.25));
    }
    geo.computeVertexNormals();
    return geo;
  });
}

function teacherScalpGeo(isFemale) {
  return shared(`teacher-scalp-v1:${isFemale ? 'F' : 'M'}`, () => {
    const segsU = 40, segsV = 20;
    const pos = [], uv = [], idx = [];
    const rx = isFemale ? 0.146 : 0.151;
    const ry = isFemale ? 0.168 : 0.171;
    const rz = 0.150;
    for (let j = 0; j <= segsV; j++) {
      const v = j / segsV;
      for (let i = 0; i <= segsU; i++) {
        const u = i / segsU;
        const phi = (u - 0.5) * Math.PI * 2;
        const cosP = Math.cos(phi);
        const yCut = cosP > 0.25
          ? THREE.MathUtils.lerp(0.025, 0.095, (cosP - 0.25) / 0.75)
          : THREE.MathUtils.lerp(0.025, isFemale ? -0.125 : -0.095, (-cosP + 0.25) / 1.25);
        const thetaMax = Math.acos(THREE.MathUtils.clamp(yCut / ry, -0.94, 0.94));
        const theta = v * thetaMax;
        pos.push(rx * Math.sin(theta) * Math.sin(phi), ry * Math.cos(theta), rz * Math.sin(theta) * cosP);
        uv.push(u, v);
      }
    }
    for (let j = 0; j < segsV; j++) {
      for (let i = 0; i < segsU; i++) {
        const a = j * (segsU + 1) + i, b = a + (segsU + 1);
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  });
}

function femaleTeacherHairGeo() {
  return shared('teacher-hair-F-v2', () => {
    const parts = [];
    // Full smooth side-parted crown & soft bangs framing forehead cleanly
    parts.push(hairRibbon([[-0.03, 0.168, 0.045], [-0.075, 0.145, 0.112], [-0.124, 0.088, 0.115], [-0.144, 0.005, 0.076]], 0.078, 0.026, 0.28));
    parts.push(hairRibbon([[-0.02, 0.172, 0.042], [0.048, 0.148, 0.118], [0.110, 0.098, 0.118], [0.142, 0.015, 0.078]], 0.088, 0.028, 0.28));
    parts.push(hairRibbon([[0.0, 0.176, 0.020], [0.072, 0.146, 0.095], [0.132, 0.068, 0.085], [0.145, -0.028, 0.048]], 0.074, 0.024, 0.25));
    parts.push(hairRibbon([[-0.01, 0.174, 0.025], [-0.085, 0.138, 0.090], [-0.136, 0.056, 0.076], [-0.142, -0.036, 0.040]], 0.070, 0.022, 0.25));
    // Soft ear-framing strands
    for (const side of [-1, 1]) {
      parts.push(hairRibbon([[side * 0.122, 0.105, 0.055], [side * 0.148, 0.018, 0.042], [side * 0.134, -0.088, 0.018]], 0.038, 0.016, 0.22));
    }
    // Elegant low chignon bun at nape
    parts.push(ball(0, -0.042, -0.172, 0.080, 0.070, 0.066, 24, 18));
    parts.push(ball(0, -0.038, -0.152, 0.088, 0.058, 0.048, 20, 14));
    return merged(parts);
  });
}

function maleTeacherHairGeo() {
  return shared('teacher-hair-M-v2', () => {
    const parts = [];
    // Neat modern side-parted volume on top (clean forehead above brows, gapless)
    parts.push(hairRibbon([[-0.06, 0.174, 0.028], [-0.005, 0.168, 0.100], [0.068, 0.140, 0.128], [0.130, 0.088, 0.098]], 0.092, 0.030, 0.32));
    parts.push(hairRibbon([[-0.055, 0.170, 0.038], [-0.104, 0.140, 0.104], [-0.140, 0.082, 0.082]], 0.068, 0.024, 0.34));
    parts.push(hairRibbon([[0.0, 0.182, -0.018], [0.032, 0.174, 0.062], [0.080, 0.144, 0.114]], 0.086, 0.028, 0.36));
    parts.push(hairRibbon([[-0.03, 0.178, -0.020], [-0.075, 0.152, 0.052], [-0.122, 0.102, 0.088]], 0.074, 0.024, 0.35));
    // Trim neat sides
    for (const side of [-1, 1]) {
      parts.push(hairRibbon([[side * 0.118, 0.122, 0.010], [side * 0.150, 0.056, -0.010], [side * 0.144, -0.018, -0.025]], 0.048, 0.018, 0.35));
    }
    return merged(parts);
  });
}

function aoDaiFlapGeo(isBack) {
  return shared(`aodai-flap-v1:${isBack ? 'B' : 'F'}`, () => {
    // Graceful curved Vietnamese Áo dài panel flowing from waist (y=0.92) down to mid-calf (y=0.22)
    const segsU = 16, segsV = 18;
    const pos = [], uv = [], idx = [];
    const zSign = isBack ? -1 : 1;
    for (let j = 0; j <= segsV; j++) {
      const v = j / segsV; // 0 = waist, 1 = hem
      const y = THREE.MathUtils.lerp(0.92, 0.24, v);
      const halfW = THREE.MathUtils.lerp(0.118, 0.185, Math.pow(v, 0.85));
      const zBase = zSign * THREE.MathUtils.lerp(0.095, 0.138, Math.pow(v, 0.9));
      for (let i = 0; i <= segsU; i++) {
        const u = i / segsU;
        const a = (u - 0.5) * Math.PI * 0.82;
        const x = Math.sin(a) * halfW;
        const arch = Math.cos(a);
        const fold = Math.sin(u * Math.PI * 3) * 0.005 * v;
        const z = zBase * (0.62 + 0.38 * arch) + zSign * fold;
        pos.push(x, y, z);
        uv.push(u, v);
      }
    }
    for (let j = 0; j < segsV; j++) {
      for (let i = 0; i < segsU; i++) {
        const a = j * (segsU + 1) + i, b = a + (segsU + 1);
        if (isBack) {
          idx.push(a, a + 1, b, b, a + 1, b + 1);
        } else {
          idx.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  });
}

// Follow the drape of the front panel, including the folds near its hem.
function lotusEmbroidery(group) {
  function surface(u, v) {
    const angle = (u - .5) * Math.PI * .82;
    const width = .118 + .067 * v ** .85;
    const depth = .095 + .043 * v ** .9;
    return [Math.sin(angle) * width, .92 - .68 * v,
      depth * (.62 + .38 * Math.cos(angle)) + Math.sin(u * Math.PI * 3) * .005 * v + .003];
  }
  const stems = shared('lotus-stems', () => merged([
    tube([[.23,.97],[.29,.84],[.46,.76],[.58,.63]].map(([u,v]) => surface(u,v)), .0024),
    tube([[.31,.83],[.31,.75],[.21,.68]].map(([u,v]) => surface(u,v)), .002),
    tube([[.39,.79],[.56,.81],[.77,.75]].map(([u,v]) => surface(u,v)), .002),
    tube(Array.from({length:17}, (_,i) => surface(i/16,.97)), .0025)
  ]));
  const petals = shared('lotus-petals', () => {
    const parts = [];
    for (const [u,v,size] of [[.58,.63,1],[.21,.68,.62],[.77,.75,.68]]) {
      const [x,y,z] = surface(u,v);
      for (let i=-2; i<=2; i++) {
        const length = size * (.036 - Math.abs(i)*.003);
        parts.push(ball(0,length*.9,0,.012*size,length,.003,12,8)
          .rotateZ(.54*i).rotateY((u-.5)*.75).translate(x,y,z+.004));
      }
    }
    return merged(parts);
  });
  mkMesh(group, 'lotus-gold-thread', stems, GOLD_MAT);
  mkMesh(group, 'lotus-petals', petals, PEARL_MAT);
}

function addTeacherHand(arm, skinMat, side, isFemale) {
  const forearmLen = isFemale ? -0.25 : -0.27;
  const rWrist = isFemale ? 0.023 : 0.027;
  const parts = [
    ball(0, forearmLen - 0.022, 0.004, rWrist * 1.15, 0.032, 0.017)
  ];
  for (let i = 0; i < 4; i++) {
    parts.push(ball((i - 1.5) * 0.011, forearmLen - 0.056 + Math.abs(i - 1.5) * 0.004, 0.006, 0.0062, 0.024, 0.0068));
  }
  parts.push(ball(-side * 0.024, forearmLen - 0.026, 0.012, 0.0085, 0.019, 0.009));
  const geo = merged(parts);
  const c = new Float32Array(geo.attributes.position.count * 3).fill(1);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  mkMesh(arm, 'forearm-and-fingers', geo, skinMat);
}

function addGlasses(head) {
  const g = new THREE.Group();
  g.name = 'teacher-glasses';
  for (const side of [-1, 1]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.0032, 8, 24), GLASSES_FRAME_MAT);
    rim.position.set(side * 0.044, 0.006, 0.144);
    rim.scale.set(1.12, 0.86, 1);
    rim.rotation.y = side * 0.10;
    g.add(rim);

    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.030, 20), GLASSES_LENS_MAT);
    lens.position.set(side * 0.044, 0.006, 0.144);
    lens.scale.set(1.10, 0.84, 1);
    lens.rotation.y = side * 0.10;
    g.add(lens);

    // Temple arm
    const temple = new THREE.Mesh(
      tube([[side * 0.078, 0.008, 0.138], [side * 0.132, 0.010, 0.055], [side * 0.138, 0.006, -0.015]], 0.0024, 10),
      GLASSES_FRAME_MAT
    );
    g.add(temple);
  }
  const bridge = new THREE.Mesh(tube([[-0.012, 0.012, 0.146], [0, 0.015, 0.149], [0.012, 0.012, 0.146]], 0.0026, 8), GLASSES_FRAME_MAT);
  g.add(bridge);
  head.add(g);
}

function sculptedTieGeo() {
  return shared('teacher-tie-v2', () => {
    const knot = rounded(0.036, 0.032, 0.024, 0.008).clone();
    knot.translate(0, 0.178, 0.162);

    const shape = new THREE.Shape();
    shape.moveTo(-0.014, 0.168);
    shape.lineTo(0.014, 0.168);
    shape.lineTo(0.028, -0.105);
    shape.lineTo(0, -0.148);
    shape.lineTo(-0.028, -0.105);
    shape.closePath();
    const blade = new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelSize: 0.002,
      bevelThickness: 0.002,
      bevelSegments: 2
    });
    blade.translate(0, 0, 0.158);
    return merged([knot, blade]);
  });
}

function shirtCollarGeo() {
  return shared('teacher-collar-v1', () => {
    const parts = [];
    for (const side of [-1, 1]) {
      const s = new THREE.Shape();
      s.moveTo(0, 0.016);
      s.lineTo(side * 0.068, 0.004);
      s.lineTo(side * 0.044, -0.052);
      s.lineTo(side * 0.008, -0.014);
      s.closePath();
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.007, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.001, bevelSegments: 2 });
      parts.push(g);
    }
    return merged(parts);
  });
}

export function buildTeacherAvatar(group, options = {}) {
  const isFemale = options.gender !== 'male';
  const [torso, head, hair, left, right, shoeL, shoeR, armL, armR] = group.children;
  group.userData.referenceModel = true;
  group.userData.teacherStyle = isFemale ? 'female' : 'male';
  group.userData.blinkPhase = Math.random() * 4.7;

  // Hide legacy extra placeholder children [9], [10] created by person()
  for (let i = 9; i < group.children.length; i++) {
    group.children[i].visible = false;
  }

  // Graceful adult scale (matches school doorways & students naturally)
  group.scale.setScalar(isFemale ? 1.04 : 1.09);

  // Warm stylized skin material
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: isFemale ? '#efc1a1' : '#e4b38f',
    vertexColors: true,
    roughness: 0.54,
    metalness: 0.0,
    sheen: 0.22,
    sheenColor: new THREE.Color('#ffd9c4'),
    sheenRoughness: 0.72
  });

  // ---- Torso ----
  if (isFemale) {
    torso.geometry = shared('teacher-torso-F-v1', () =>
      lathe([
        [0.108, -0.22], [0.102, -0.10], [0.118, 0.02],
        [0.132, 0.12], [0.122, 0.19], [0.072, 0.23], [0.052, 0.255], [0.050, 0.285]
      ], 32));
    torso.position.set(0, 1.07, 0);
    torso.scale.set(1.0, 1.0, 0.76);
    torso.material = AO_DAI_MAT;

    // Mandarin collar trim (cổ tàu) + small gold pearl brooch/clasp
    mkMesh(torso, 'aodai-collar', lathe([[0.053, 0.245], [0.056, 0.288], [0.051, 0.292]], 24), AO_DAI_MAT);
    mkMesh(torso, 'aodai-clasp', ball(0.044, 0.242, 0.056, 0.008, 0.008, 0.006), PEARL_MAT);

    // Flowing front & back Áo dài panels
    lotusEmbroidery(group);
    mkMesh(group, 'aodai-flap-front', aoDaiFlapGeo(false), AO_DAI_MAT);
    mkMesh(group, 'aodai-flap-back', aoDaiFlapGeo(true), AO_DAI_MAT);
  } else {
    torso.geometry = shared('teacher-torso-M-v1', () =>
      lathe([
        [0.134, -0.24], [0.136, -0.10], [0.146, 0.06],
        [0.160, 0.16], [0.148, 0.215], [0.076, 0.25], [0.058, 0.27]
      ], 32));
    torso.position.set(0, 1.08, 0);
    torso.scale.set(1.0, 1.0, 0.78);
    torso.material = MALE_SHIRT_MAT;

    // Shirt collar + sculpted knotted necktie + chest pocket (positioned cleanly on chest front)
    const collar = mkMesh(torso, 'teacher-collar', shirtCollarGeo(), MALE_SHIRT_MAT, 0, 0.236, 0.125);
    collar.rotation.x = 0.22;
    mkMesh(torso, 'teacher-tie', sculptedTieGeo(), TIE_MAT, 0, 0.032, 0.008);
    mkMesh(torso, 'teacher-pocket', rounded(0.054, 0.058, 0.010, 0.003), new THREE.MeshStandardMaterial({ color: '#b7d4ee', roughness: 0.7 }), -0.072, 0.095, 0.156);

    const tieBars = shared('tie-bars', () => merged([-.036,.026,.088].map((y,i) =>
      rounded(.047 - i*.005, .007, .003, .001).rotateZ(.44).translate(0, y, .186))));
    mkMesh(torso, 'teacher-tie-stripes', tieBars, GOLD_MAT);
    mkMesh(torso, 'teacher-pocket-pen', rounded(.008,.044,.009,.002), TIE_MAT, -.085,.13,.163);
    mkMesh(torso, 'teacher-pen-clip', rounded(.004,.024,.004,.001), GOLD_MAT, -.085,.119,.169);

    // Tailored pelvis + leather belt & brass buckle
    const pelvis = mkMesh(group, 'teacher-pelvis', lathe([[0.128, -0.08], [0.140, 0.02], [0.138, 0.09]], 28), MALE_PANTS_MAT, 0, 0.80, 0);
    pelvis.scale.set(1.0, 1.0, 0.78);
    const belt = mkMesh(group, 'teacher-belt', lathe([[0.142, -0.016], [0.144, 0.016]], 28), new THREE.MeshStandardMaterial({ color: '#3b261c', roughness: 0.45 }), 0, 0.865, 0);
    belt.scale.set(1.0, 1.0, 0.78);
    mkMesh(group, 'teacher-buckle', rounded(0.032, 0.026, 0.008, 0.003), GOLD_MAT, 0, 0.865, 0.112);
  }

  // ---- Head & Expressive Adult Pixar Face ----
  head.geometry = teacherHeadGeo(isFemale);
  head.position.set(0, isFemale ? 1.50 : 1.52, 0);
  head.scale.setScalar(1.09);
  head.material = skinMat;

  // Neck + ears
  const neckAndEars = shared(`teacher-neck-ears-v1:${isFemale ? 'F' : 'M'}`, () => {
    const rNeck = isFemale ? 0.042 : 0.049;
    const g = merged([
      lathe([[rNeck, -0.22], [rNeck * 0.96, -0.15], [rNeck * 1.04, -0.10]], 20),
      ball(-0.134, -0.006, -0.008, 0.019, 0.028, 0.014),
      ball( 0.134, -0.006, -0.008, 0.019, 0.028, 0.014)
    ]);
    const c = new Float32Array(g.attributes.position.count * 3).fill(1);
    g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    return g;
  });
  mkMesh(head, 'teacher-neck-ears', neckAndEars, skinMat);

  if (isFemale) {
    mkMesh(head, 'teacher-earring-L', ball(-0.140, -0.028, -0.002, 0.007, 0.007, 0.007), PEARL_MAT);
    mkMesh(head, 'teacher-earring-R', ball( 0.140, -0.028, -0.002, 0.007, 0.007, 0.007), PEARL_MAT);
  }

  // Eyes (named 'reference-eyes' so animateHumanDetails blinks them automatically!)
  const eyes = new THREE.Group();
  eyes.name = 'reference-eyes';
  eyes.position.set(0, 0.004, 0);
  head.add(eyes);

  if (isFemale && !_tEyeF.tex) _tEyeF.tex = createTeacherEyeTex(true);
  if (!isFemale && !_tEyeM.tex) _tEyeM.tex = createTeacherEyeTex(false);
  const eyeMat = new THREE.MeshStandardMaterial({
    emissiveMap: isFemale ? _tEyeF.tex : _tEyeM.tex,
    emissive: 0x808080,
    map: isFemale ? _tEyeF.tex : _tEyeM.tex,
    roughness: 0.14,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });
  const eyeL = mkMesh(eyes, 'teacher-eye-L', teacherEyeGeo(false), eyeMat, -0.044, 0, 0.139);
  eyeL.rotation.y = -0.12;
  const eyeR = mkMesh(eyes, 'teacher-eye-R', teacherEyeGeo(true), eyeMat, 0.044, 0, 0.139);
  eyeR.rotation.y = 0.12;
  for (const eye of [eyeL, eyeR]) eye.scale.set(1.16, 1.45, 1);

  // Eyebrows
  const browParts = [];
  for (const side of [-1, 1]) {
    browParts.push(tube([
      [side * 0.018, 0.042, 0.134],
      [side * 0.046, isFemale ? 0.049 : 0.047, 0.138],
      [side * 0.076, 0.038, 0.125]
    ], isFemale ? 0.0028 : 0.0038, 10));
  }
  mkMesh(head, 'teacher-brows', merged(browParts), TEACHER_HAIR_MAT);

  // Smile
  if (isFemale && !_tSmileF.tex) _tSmileF.tex = createTeacherSmileTex(true);
  if (!isFemale && !_tSmileM.tex) _tSmileM.tex = createTeacherSmileTex(false);
  const smileMat = new THREE.MeshStandardMaterial({
    map: isFemale ? _tSmileF.tex : _tSmileM.tex,
    roughness: 0.42,
    transparent: true,
    alphaTest: 0.02,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3
  });
  mkMesh(head, 'teacher-smile', teacherSmileGeo(), smileMat, 0, -.056, .135).scale.set(1.56, 1.45, 1);

  // Glasses for Thầy Thái
  if (!isFemale) addGlasses(head);

  // ---- Hair ----
  hair.geometry = teacherScalpGeo(isFemale);
  hair.position.copy(head.position);
  hair.scale.copy(head.scale);
  hair.material = TEACHER_HAIR_MAT;
  hair.castShadow = false;
  for (const ch of [...hair.children]) hair.remove(ch);
  const hairStyled = mkMesh(hair, 'teacher-hair-styled', isFemale ? femaleTeacherHairGeo() : maleTeacherHairGeo(), TEACHER_HAIR_MAT);
  hairStyled.castShadow = false;
  hairStyled.scale.set(1, .93, .89);
  if (isFemale) {
    // Decorative gold & pearl hairpin on chignon bun
    const pin = mkMesh(hair, 'teacher-hairpin', tube([[-0.072, -0.018, -0.178], [0.068, -0.056, -0.172]], 0.0038, 8), GOLD_MAT);
    pin.castShadow = false;
    mkMesh(hair, 'teacher-hairpin-pearl', ball(-0.072, -0.018, -0.178, 0.011, 0.011, 0.011), PEARL_MAT);
  }

  // ---- Arms (rounded natural deltoid shoulders + long sleeves + graceful hands) ----
  const armGeo = shared(`teacher-arm-v2:${isFemale ? 'F' : 'M'}`, () =>
    lathe(isFemale
      ? [[0.030, -0.25], [0.034, -0.14], [0.040, -0.02], [0.042, 0.045], [0.036, 0.088], [0.022, 0.112], [0, 0.120]]
      : [[0.036, -0.27], [0.040, -0.14], [0.046, -0.02], [0.048, 0.052], [0.040, 0.095], [0.024, 0.118], [0, 0.126]],
      22));
  for (const [arm, side] of [[armL, -1], [armR, 1]]) {
    arm.geometry = armGeo;
    arm.position.set(side * (isFemale ? 0.134 : 0.162), isFemale ? 1.17 : 1.20, 0);
    arm.scale.set(1, 1, 0.92);
    arm.rotation.set(0.04, 0, side * 0.07);
    arm.material = isFemale ? AO_DAI_MAT : MALE_SHIRT_MAT;
    const cuffY = isFemale ? -.24 : -.257;
    const radius = isFemale ? .032 : .038;
    mkMesh(arm, 'teacher-cuff', shared('cuff-'+radius, () =>
      lathe([[radius,cuffY-.009],[radius+.001,cuffY+.009]],20)), isFemale ? GOLD_MAT : MALE_SHIRT_MAT);
    addTeacherHand(arm, skinMat, side, isFemale);
  }

  // ---- Legs (White silk trousers for Cô giáo, Tailored navy trousers for Thầy Thái) ----
  const legGeo = shared(`teacher-leg-v1:${isFemale ? 'F' : 'M'}`, () =>
    lathe(isFemale
      ? [[0.068, -0.394], [0.064, -0.20], [0.060, 0.0], [0.064, 0.22], [0.066, 0.34]]
      : [[0.054, -0.393], [0.056, -0.18], [0.062, 0.02], [0.070, 0.24], [0.068, 0.36]],
      24));
  for (const [leg, side] of [[left, -1], [right, 1]]) {
    leg.geometry = legGeo;
    leg.position.set(side * (isFemale ? 0.068 : 0.078), 0.44, 0);
    leg.scale.set(1, 1, 0.94);
    leg.material = isFemale ? SILK_PANTS_MAT : MALE_PANTS_MAT;
  }

  // ---- Shoes ----
  const shoeGeo = shared('teacher-shoe-v1', () => {
    const g = new THREE.SphereGeometry(1, 20, 14);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i) * 0.048;
      let y = Math.max(-0.55, p.getY(i)) * 0.034;
      let z = p.getZ(i) * 0.105;
      if (z > 0.04) x *= 0.82;
      p.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  });
  const shoeMat = isFemale
    ? new THREE.MeshPhysicalMaterial({ color: '#e6cfc0', roughness: 0.42, clearcoat: 0.36, clearcoatRoughness: 0.35 })
    : new THREE.MeshPhysicalMaterial({ color: '#3b261d', roughness: 0.34, clearcoat: 0.45, clearcoatRoughness: 0.32 });
  for (const [shoe, side] of [[shoeL, -1], [shoeR, 1]]) {
    shoe.geometry = shoeGeo;
    shoe.position.set(side * (isFemale ? 0.068 : 0.078), 0.028, 0.025);
    shoe.scale.set(1.15, 1.24, 1.1);
    shoe.material = shoeMat;
    mkMesh(shoe, 'teacher-sole', shared('teacher-sole', () => rounded(.089,.015,.167,.007)), MALE_PANTS_MAT,0,-.014,-.002);
  }

  // Ground teacher cleanly with soft contact shadow
  attachContactShadow(group, 0.90, 0.90);

  // Automatically swap in realistic 3D GLB model if present in /models/avatars/
  syncTeacherGLB(group, isFemale ? 'female' : 'male');
}
