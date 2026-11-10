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
function makeTexture(canvas, kind, color = false) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  const repeat = kind === 'roof' ? [12, 2] : kind === 'floor' ? [4, 8] : ['class-floor', 'grass'].includes(kind) ? [8, 8] : [1, 1];
  texture.repeat.set(...repeat);
  return texture;
}

export function surfaceMaps(kind) {
  if (cache.has(kind)) return cache.get(kind);
  const size = 512;
  const canvases = Array.from({length: 3}, () => {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = size; return canvas;
  });
  const contexts = canvases.map(c => c.getContext('2d'));
  const buffers = contexts.map(c => c.createImageData(size, size));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, grain = hash(x, y, 19);
    const broad = noise(u, v, 8, 7), fine = noise(u, v, 64, 3);
    let shade = .94 + (grain - .5) * .05, height = .5 + (grain - .5) * .14, rough = .9;
    let warmth = 0;
    if (kind === 'wood' || kind === 'floor' || kind === 'bark') {
      const bark = kind === 'bark';
      const wave = Math.sin((bark ? u : v) * Math.PI * 2 * (bark ? 23 : 38) + Math.sin((bark ? v : u) * Math.PI * 4) * 1.3 + broad * 3);
      const fibers = Math.pow(.5 + .5 * wave, bark ? 5 : 12);
      shade = .94 - fibers * (bark ? .32 : .2) + (broad - .5) * .13 + (grain - .5) * .06;
      height = .6 - fibers * (bark ? .5 : .2) + fine * .07;
      rough = bark ? .94 : .74 + fibers * .2;
      warmth = .025;
      if (kind === 'floor') {
        const row = Math.floor(y / 64), seamY = y % 64, seamX = (x + (row % 2) * 128) % 256;
        if (seamY < 2 || seamX < 2) { shade *= .67; height = .12; rough = 1; }
        shade *= .94 + hash(row, Math.floor((x + (row % 2) * 128) / 256), 8) * .06;
      }
    } else if (kind === 'paving' || kind === 'class-floor') {
      const tileSize = kind === 'paving' ? 128 : 256, row = Math.floor(y / tileSize);
      const localX = (x + (kind === 'paving' ? (row % 2) * 64 : 0)) % tileSize;
      const edge = Math.min(localX, tileSize - localX, y % tileSize, tileSize - y % tileSize);
      const tile = hash(Math.floor((x + (row % 2) * (kind === 'paving' ? 64 : 0)) / tileSize), row, 5);
      shade = .88 + tile * .1 + (broad - .5) * .055 + (grain - .5) * .06;
      height = .65 + (fine - .5) * .1;
      rough = kind === 'paving' ? .94 : .73 + fine * .18;
      if (edge < 3) { shade = .57 + grain * .06; height = .14; rough = 1; }
      else if (edge < 6) { height -= (6 - edge) * .07; shade *= .94; }
    } else if (kind === 'roof') {
      const ridge = .5 + .5 * Math.cos(u * Math.PI * 16), seam = (y % 64) / 64;
      height = .25 + ridge * .5;
      shade = .87 + hash(Math.floor(x / 64), Math.floor(y / 64), 9) * .11 + (fine - .5) * .08;
      rough = .86 + fine * .12;
      if (seam < .055) { height = .08; shade *= .68; }
      warmth = .035;
    } else if (kind === 'grass') {
      shade = .77 + broad * .21 + (grain - .5) * .14;
      height = .35 + fine * .3; rough = .98; warmth = .015;
    } else if (kind === 'fabric') {
      const weave = (x % 4 < 2 ? .04 : 0) + (y % 4 < 2 ? .04 : 0);
      height = .35 + weave * 3; shade = .94 - weave; rough = .98;
    } else {
      shade = .96 + (broad - .5) * .035 + (grain - .5) * .04;
      height = .45 + (fine - .5) * .15 + (grain - .5) * .18;
      rough = .9 + fine * .08;
    }
    const i = (y * size + x) * 4;
    for (let channel = 0; channel < 3; channel++) {
      buffers[0].data[i + channel] = clamp(shade - channel * warmth) * 255;
      buffers[1].data[i + channel] = clamp(height) * 255;
      buffers[2].data[i + channel] = clamp(rough) * 255;
    }
    for (const buffer of buffers) buffer.data[i + 3] = 255;
  }
  contexts.forEach((ctx, i) => ctx.putImageData(buffers[i], 0, 0));
  const result = {map: makeTexture(canvases[0], kind, true), bumpMap: makeTexture(canvases[1], kind), roughnessMap: makeTexture(canvases[2], kind)};
  for (const [name, texture] of Object.entries(result)) texture.name = `school-${kind}-${name}`;
  cache.set(kind, result);
  return result;
}
