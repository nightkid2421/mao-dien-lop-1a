import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export function configureSchoolRendering(renderer,scene,sun){
 const compact=matchMedia('(pointer: coarse)').matches||innerWidth<900;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
 renderer.setPixelRatio(Math.min(devicePixelRatio,compact?1.5:2));
 renderer.shadowMap.type=THREE.PCFShadowMap;
 sun.shadow.mapSize.set(compact?1024:2048,compact?1024:2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.00015;sun.shadow.radius=2.5;
 Object.assign(sun.shadow.camera,{left:-27,right:27,top:29,bottom:-25,near:.5,far:85});sun.shadow.camera.updateProjectionMatrix();
 // The economical rendering path omits the reflection capture as well as shadows.
 if(renderer.shadowMap.enabled){const environment=new RoomEnvironment(),generator=new THREE.PMREMGenerator(renderer);const target=generator.fromScene(environment,.06);scene.environment=target.texture;scene.environmentIntensity=.3;environment.dispose();generator.dispose();}
 return {compact,pixelRatio:renderer.getPixelRatio(),shadowSize:sun.shadow.mapSize.x};
}
