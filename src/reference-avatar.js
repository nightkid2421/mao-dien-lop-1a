import {normalizeAvatar} from './avatar-config.js';
import {fitCharacter} from './cast-parts.js';
import {syncAvatarGLB} from './avatar-model-loader.js';

export function buildReferenceAvatar(group, initialAvatar, accent) {
  return updateReferenceAvatar(group,initialAvatar,accent);
}

export function updateReferenceAvatar(group,value,accent='#3d517a') {
  const avatar=normalizeAvatar(value);
  const grade=avatar.grade||1;
  const scale=[0,.92,.97,1.02,1.065,1.11][grade];
  group.userData.avatar=avatar;
  fitCharacter(group,{...avatar,grade},scale);
  const bag=group.children[10];
  bag.material.color.set(accent==='#3d517a' ? avatar.style==='girl'?'#ec4d80':'#267cc1' : accent);
  group.children[9].visible=avatar.scarf;
  return syncAvatarGLB(group,avatar,accent,scale);
}
