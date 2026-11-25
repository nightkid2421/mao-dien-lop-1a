import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const ATMOSPHERE_MOODS = {
  morning: {
    id: 'morning',
    label: '☀️ Nắng sáng',
    exposure: 1.08,
    sunColor: 0xfff1cf,
    sunIntensity: 3.15,
    sunOffset: [-17, 21, 15],
    hemiSky: 0x9ad4ff,
    hemiGround: 0x8d795c,
    hemiIntensity: 0.90,
    fillColor: 0xd9ecff,
    fillIntensity: 0.48,
    rimColor: 0xffe2c6,
    rimIntensity: 0.65,
    rimOffset: [15, 11, -18],
    bgColor: 0xb6dcf2,
    fogColor: 0xb6dcf2,
    sky: { turbidity: 2.2, rayleigh: 1.35, mieCoefficient: 0.0035, mieDirectionalG: 0.84, cloudCoverage: 0.36, cloudDensity: 0.56 },
    envIntensity: 0.52,
    lampGlow: 0.55,
    windowGlow: 0.16,
    sunbeamOpacity: 0.13
  },
  noon: {
    id: 'noon',
    label: '🌤️ Trưa rực rỡ',
    exposure: 1.11,
    sunColor: 0xfff8e6,
    sunIntensity: 3.35,
    sunOffset: [-9, 28, 12],
    hemiSky: 0x7ec8ff,
    hemiGround: 0x948264,
    hemiIntensity: 0.96,
    fillColor: 0xe2f3ff,
    fillIntensity: 0.52,
    rimColor: 0xfff2dc,
    rimIntensity: 0.55,
    rimOffset: [13, 14, -17],
    bgColor: 0xaed7f0,
    fogColor: 0xaed7f0,
    sky: { turbidity: 1.8, rayleigh: 1.05, mieCoefficient: 0.0024, mieDirectionalG: 0.80, cloudCoverage: 0.30, cloudDensity: 0.48 },
    envIntensity: 0.56,
    lampGlow: 0.25,
    windowGlow: 0.08,
    sunbeamOpacity: 0.10
  },
  sunset: {
    id: 'sunset',
    label: '🌅 Chiều hoàng hôn',
    exposure: 1.05,
    sunColor: 0xffa65c,
    sunIntensity: 2.95,
    sunOffset: [-26, 9.5, 16],
    hemiSky: 0xffb890,
    hemiGround: 0x624c44,
    hemiIntensity: 0.82,
    fillColor: 0x9eb6eb,
    fillIntensity: 0.54,
    rimColor: 0xffbfa0,
    rimIntensity: 0.88,
    rimOffset: [20, 8.5, -18],
    bgColor: 0xeca982,
    fogColor: 0xeca982,
    sky: { turbidity: 6.2, rayleigh: 2.7, mieCoefficient: 0.009, mieDirectionalG: 0.90, cloudCoverage: 0.44, cloudDensity: 0.62 },
    envIntensity: 0.45,
    lampGlow: 2.2,
    windowGlow: 0.82,
    sunbeamOpacity: 0.22
  }
};

export const MOOD_ORDER = ['morning', 'noon', 'sunset'];

function buildEnvironmentTexture(renderer, sky) {
  const environment = sky ? new THREE.Scene() : new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  let sunDisc;
  if (sky) {
    sunDisc = sky.material.uniforms.showSunDisc?.value;
    if (sky.material.uniforms.showSunDisc) sky.material.uniforms.showSunDisc.value = 0;
    environment.add(sky.clone());
  }
  const target = generator.fromScene(environment, 0.04, 0.1, 200);
  if (sky) {
    if (sky.material.uniforms.showSunDisc && sunDisc !== undefined) sky.material.uniforms.showSunDisc.value = sunDisc;
    environment.clear();
  } else {
    environment.dispose();
  }
  generator.dispose();
  return target;
}

export function applyAtmosphereMood(moodId, { renderer, scene, sun, sky, fillLight, hemiLight, rimLight = null, lightCenter = 0 }) {
  const mood = ATMOSPHERE_MOODS[moodId] || ATMOSPHERE_MOODS.morning;
  renderer.toneMappingExposure = mood.exposure;

  sun.color.setHex(mood.sunColor);
  sun.intensity = mood.sunIntensity;
  sun.position.set(lightCenter + mood.sunOffset[0], mood.sunOffset[1], mood.sunOffset[2]);
  sun.target.position.set(lightCenter, 0, 0);
  sun.target.updateMatrixWorld();

  if (hemiLight) {
    hemiLight.color.setHex(mood.hemiSky);
    hemiLight.groundColor.setHex(mood.hemiGround);
    hemiLight.intensity = mood.hemiIntensity;
  }
  if (fillLight) {
    fillLight.color.setHex(mood.fillColor);
    fillLight.intensity = mood.fillIntensity;
  }
  if (rimLight) {
    rimLight.color.setHex(mood.rimColor);
    rimLight.intensity = mood.rimIntensity;
    if (mood.rimOffset) {
      rimLight.position.set(lightCenter + mood.rimOffset[0], mood.rimOffset[1], mood.rimOffset[2]);
    }
  }

  scene.background?.setHex(mood.bgColor);
  if (scene.fog?.color) scene.fog.color.setHex(mood.fogColor);

  if (sky?.material?.uniforms) {
    const u = sky.material.uniforms;
    u.sunPosition.value.set(mood.sunOffset[0], mood.sunOffset[1], mood.sunOffset[2]);
    u.turbidity.value = mood.sky.turbidity;
    u.rayleigh.value = mood.sky.rayleigh;
    u.mieCoefficient.value = mood.sky.mieCoefficient;
    u.mieDirectionalG.value = mood.sky.mieDirectionalG;
    if (u.cloudCoverage) u.cloudCoverage.value = mood.sky.cloudCoverage;
    if (u.cloudDensity) u.cloudDensity.value = mood.sky.cloudDensity;
  }

  scene.environmentIntensity = mood.envIntensity;

  // Update mood-reactive emissives (lamps, sunlit window backing, sunbeams) across the scene
  scene.traverse(node => {
    if (!node.isMesh || !node.material) return;
    const role = node.userData.moodRole || node.material.userData?.moodRole;
    if (role === 'lamp') {
      node.material.emissiveIntensity = mood.lampGlow;
    } else if (role === 'window-glow') {
      node.material.emissiveIntensity = mood.windowGlow;
    } else if (role === 'sunbeam') {
      node.material.opacity = mood.sunbeamOpacity;
      node.material.color.setHex(moodId === 'sunset' ? 0xffbb73 : 0xfff3c4);
    }
  });

  // Refresh PMREM reflections when shadows/IBL are enabled
  if (renderer.shadowMap.enabled) {
    const prevTarget = scene.userData._pmremTarget;
    const nextTarget = buildEnvironmentTexture(renderer, sky);
    scene.environment = nextTarget.texture;
    scene.userData._pmremTarget = nextTarget;
    prevTarget?.dispose();
  }

  return mood;
}

export function configureSchoolRendering(renderer, scene, sun, sky, fillLight = null, hemiLight = null, rimLight = null) {
  const compact = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = ATMOSPHERE_MOODS.morning.exposure;
  renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.5 : 2));
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  sun.shadow.mapSize.set(compact ? 1024 : 2048, compact ? 1024 : 2048);
  sun.shadow.normalBias = 0.022;
  sun.shadow.bias = -0.00018;
  sun.shadow.radius = 3.5;
  Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 30, bottom: -26, near: 0.5, far: 95 });
  sun.shadow.camera.updateProjectionMatrix();

  applyAtmosphereMood('morning', { renderer, scene, sun, sky, fillLight, hemiLight, rimLight });

  return { compact, pixelRatio: renderer.getPixelRatio(), shadowSize: sun.shadow.mapSize.x };
}
