import * as THREE from 'three';

const cache = new Map();
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function hash(x, y, seed = 0) {
  let n = Math.imul(x + seed * 37, 374761393) ^ Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

// Periodic noise keeps the material continuous across repeated UV boundaries.
function noise(x, y, cells, seed) {
  const px = x * cells, py = y * cells, ix = Math.floor(px), iy = Math.floor(py);
  const fx = px - ix, fy = py - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(ix % cells, iy % cells, seed), b = hash((ix + 1) % cells, iy % cells, seed);
  const c = hash(ix % cells, (iy + 1) % cells, seed), d = hash((ix + 1) % cells, (iy + 1) % cells, seed);
  return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
}

function fbm(u, v, seed) {
  return noise(u, v, 8, seed) * 0.55 + noise(u, v, 24, seed + 13) * 0.30 + noise(u, v, 64, seed + 29) * 0.15;
}

function makeTexture(canvas, kind, color = false) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  const repeat =
    kind === 'roof' ? [14, 3] :
    kind === 'floor' ? [4, 8] :
    kind === 'class-floor' ? [9, 8] :
    kind === 'grass' ? [12, 12] :
    kind === 'paving' ? [1, 1] :
    [1, 1];
  texture.repeat.set(...repeat);
  return texture;
}

export function surfaceMaps(kind) {
  if (cache.has(kind)) return cache.get(kind);
  const size = 512;
  const canvases = Array.from({ length: 3 }, () => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    return canvas;
  });
  const contexts = canvases.map(c => c.getContext('2d'));
  const buffers = contexts.map(c => c.createImageData(size, size));

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size;
      const grain = hash(x, y, 19);
      const broad = noise(u, v, 8, 7);
      const mid = noise(u, v, 24, 11);
      const fine = noise(u, v, 64, 3);

      let rShade = 0.95, gShade = 0.95, bShade = 0.95;
      let height = 0.5 + (grain - 0.5) * 0.14;
      let rough = 0.88;

      if (kind === 'wood' || kind === 'floor' || kind === 'bark') {
        const bark = kind === 'bark';
        const swirl = Math.sin((bark ? v : u) * Math.PI * 4 + broad * 3.2) * (bark ? 1.8 : 1.15);
        const wave = Math.sin((bark ? u : v) * Math.PI * 2 * (bark ? 20 : 34) + swirl + mid * 2.4);
        const fibers = Math.pow(0.5 + 0.5 * wave, bark ? 3.5 : 8);
        const knot = Math.exp(-(((u - 0.35) ** 2 + (v - 0.62) ** 2) * 85));
        let base = 0.96 - fibers * (bark ? 0.38 : 0.22) + (broad - 0.5) * 0.15 + (grain - 0.5) * 0.05;
        if (!bark) base -= knot * 0.16;
        height = (bark ? 0.62 : 0.58) - fibers * (bark ? 0.52 : 0.24) + fine * 0.09;
        rough = bark ? 0.93 : 0.52 + fibers * 0.24;

        if (kind === 'floor') {
          const row = Math.floor(y / 64);
          const seamY = y % 64;
          const plankX = (x + (row % 2) * 128) % 256;
          const plankIdx = Math.floor((x + (row % 2) * 128) / 256);
          if (seamY < 3 || plankX < 3) {
            base *= 0.62;
            height = 0.08;
            rough = 0.98;
          } else if (seamY < 6 || plankX < 6) {
            base *= 0.92;
            height -= 0.12;
          }
          base *= 0.91 + hash(row, plankIdx, 8) * 0.12;
        }
        rShade = base * 1.03;
        gShade = base * 0.99;
        bShade = base * 0.93;

      } else if (kind === 'paving') {
        // Interlocking sunlit Vietnamese courtyard stone pavers with subtle warm/cool mineral variation
        const tileSize = 128;
        const row = Math.floor(y / tileSize);
        const offsetX = (row % 2) * 64;
        const localX = (x + offsetX) % tileSize;
        const localY = y % tileSize;
        const col = Math.floor((x + offsetX) / tileSize);
        const edge = Math.min(localX, tileSize - localX, localY, tileSize - localY);
        const tileVar = hash(col, row, 5);
        const warmShift = (hash(col, row, 23) - 0.5) * 0.06;
        const speckle = grain > 0.94 ? -0.10 : grain < 0.05 ? 0.06 : 0;

        let base = 0.89 + tileVar * 0.12 + (broad - 0.5) * 0.06 + (mid - 0.5) * 0.04 + speckle;
        height = 0.68 + (fine - 0.5) * 0.14;
        rough = 0.82 + fine * 0.14;

        if (edge < 4) {
          // Recessed mortar joint with subtle mossy warmth
          base = 0.52 + grain * 0.08;
          height = 0.10;
          rough = 0.99;
          rShade = base * 0.96;
          gShade = base * 1.00;
          bShade = base * 0.92;
        } else if (edge < 8) {
          // Chamfered bevel lip catches crisp sunlit specular highlight
          const t = (edge - 4) / 4;
          height = 0.35 + t * 0.33;
          base *= 0.92 + t * 0.09;
          rShade = base * (1.01 + warmShift);
          gShade = base * 1.00;
          bShade = base * (0.98 - warmShift);
        } else {
          rShade = base * (1.01 + warmShift);
          gShade = base * 1.00;
          bShade = base * (0.98 - warmShift);
        }

      } else if (kind === 'class-floor') {
        // Polished ceramic Vietnamese school floor tiles with crisp satin sheen & subtle inlay border
        const tileSize = 256;
        const row = Math.floor(y / tileSize);
        const col = Math.floor(x / tileSize);
        const localX = x % tileSize;
        const localY = y % tileSize;
        const edge = Math.min(localX, tileSize - localX, localY, tileSize - localY);
        const tileVar = hash(col, row, 17);
        const marble = fbm(u, v, 31);
        let base = 0.93 + tileVar * 0.05 + (marble - 0.5) * 0.07 + (grain - 0.5) * 0.03;
        height = 0.66 + (fine - 0.5) * 0.06;
        rough = 0.38 + fine * 0.14;

        if (edge < 3) {
          base = 0.60 + grain * 0.05;
          height = 0.14;
          rough = 0.96;
        } else if (edge >= 18 && edge <= 21) {
          // Subtle decorative vintage tile inlay line
          base *= 0.94;
        }
        rShade = base * 1.01;
        gShade = base * 1.00;
        bShade = base * 0.97;

      } else if (kind === 'roof') {
        // Authentic Vietnamese scalloped terracotta clay roof tiles (ngói âm dương / ngói đỏ)
        const colCount = 8;
        const rowCount = 8;
        const cellW = size / colCount;
        const cellH = size / rowCount;
        const tx = (x % cellW) / cellW; // 0..1 across one curved tile
        const ty = (y % cellH) / cellH; // 0..1 down one tile course
        const col = Math.floor(x / cellW);
        const row = Math.floor(y / cellH);
        const tileRand = hash(col, row, 9);
        const arch = Math.sin(tx * Math.PI); // 0 at troughs, 1 at crest
        const scallopEdge = 0.88 + 0.08 * Math.sin(tx * Math.PI); // curved bottom lip
        const overlapShadow = ty < 0.14 ? 0.68 + (ty / 0.14) * 0.32 : 1.0;

        let base = (0.84 + tileRand * 0.15 + arch * 0.09 + (fine - 0.5) * 0.07) * overlapShadow;
        height = 0.22 + arch * 0.56 + (1 - ty) * 0.12;
        rough = 0.72 + (1 - arch) * 0.18 + fine * 0.08;

        if (ty > scallopEdge) {
          base *= 0.56;
          height = 0.06;
          rough = 0.98;
        } else if (tx < 0.07 || tx > 0.93) {
          base *= 0.78;
          height *= 0.55;
        }
        // Rich warm kiln-fired terracotta tint
        rShade = base * 1.06;
        gShade = base * 0.95;
        bShade = base * 0.87;

      } else if (kind === 'grass') {
        // Lush sunlit Vietnamese school meadow with layered blade texture & warm sunlit mottling
        const macro = fbm(u, v, 41);
        const blades = noise(u * 2.2, v * 0.7, 48, 61);
        const sunPatch = Math.pow(macro, 1.3);
        const base = 0.76 + sunPatch * 0.26 + (blades - 0.5) * 0.15 + (grain - 0.5) * 0.08;
        height = 0.30 + blades * 0.45 + fine * 0.20;
        rough = 0.92;
        rShade = base * (0.94 + sunPatch * 0.08);
        gShade = base * 1.05;
        bShade = base * 0.85;

      } else if (kind === 'fabric') {
        const warp = Math.sin(x * Math.PI * 0.5) * 0.5 + 0.5;
        const weft = Math.sin(y * Math.PI * 0.5) * 0.5 + 0.5;
        const weave = (warp * 0.5 + weft * 0.5) * 0.08;
        const base = 0.96 - weave + (broad - 0.5) * 0.03;
        height = 0.36 + weave * 4.2;
        rough = 0.94;
        rShade = gShade = bShade = base;

      } else {
        // Sunlit warm cream stucco plaster with organic trowel depth
        const stucco = fbm(u, v, 53);
        const base = 0.95 + (stucco - 0.5) * 0.07 + (grain - 0.5) * 0.035;
        height = 0.44 + (stucco - 0.5) * 0.26 + (fine - 0.5) * 0.16;
        rough = 0.85 + fine * 0.10;
        rShade = base * 1.01;
        gShade = base * 1.00;
        bShade = base * 0.97;
      }

      const i = (y * size + x) * 4;
      buffers[0].data[i] = clamp(rShade) * 255;
      buffers[0].data[i + 1] = clamp(gShade) * 255;
      buffers[0].data[i + 2] = clamp(bShade) * 255;
      const hVal = clamp(height) * 255;
      const rVal = clamp(rough) * 255;
      buffers[1].data[i] = buffers[1].data[i + 1] = buffers[1].data[i + 2] = hVal;
      buffers[2].data[i] = buffers[2].data[i + 1] = buffers[2].data[i + 2] = rVal;
      for (const buffer of buffers) buffer.data[i + 3] = 255;
    }
  }

  contexts.forEach((ctx, idx) => ctx.putImageData(buffers[idx], 0, 0));
  const result = {
    map: makeTexture(canvases[0], kind, true),
    bumpMap: makeTexture(canvases[1], kind),
    roughnessMap: makeTexture(canvases[2], kind)
  };
  for (const [name, texture] of Object.entries(result)) {
    texture.name = `school-${kind}-${name}`;
  }
  cache.set(kind, result);
  return result;
}
