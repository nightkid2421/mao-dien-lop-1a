import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

export function configureSchoolRendering(renderer, scene, sun, sky) {
  const compact = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.5 : 2));
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  sun.shadow.mapSize.set(compact ? 1024 : 2048, compact ? 1024 : 2048);
  sun.shadow.normalBias = .018;
  sun.shadow.bias = -.00012;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, {left: -27, right: 27, top: 29, bottom: -25, near: .5, far: 85});
  sun.shadow.camera.updateProjectionMatrix();
  // Capture the same daylight used by the visible sky for consistent reflections.
  if (renderer.shadowMap.enabled) {
    const environment = sky ? new THREE.Scene() : new RoomEnvironment();
    const generator = new THREE.PMREMGenerator(renderer);
    let sunDisc;
    if (sky) {
      sunDisc = sky.material.uniforms.showSunDisc.value;
      sky.material.uniforms.showSunDisc.value = 0;
      environment.add(sky.clone());
    }
    const target = generator.fromScene(environment, .04, .1, 200);
    if (sky) { sky.material.uniforms.showSunDisc.value = sunDisc; environment.clear(); }
    else environment.dispose();
    scene.environment = target.texture;
    scene.environmentIntensity = .28;
    generator.dispose();
  }
  return {compact, pixelRatio: renderer.getPixelRatio(), shadowSize: sun.shadow.mapSize.x};
}
