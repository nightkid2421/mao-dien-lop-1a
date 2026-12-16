import {fitCharacter} from './cast-parts.js';
import {syncTeacherGLB} from './avatar-model-loader.js';

export function buildTeacherAvatar(group,{gender='female'}={}) {
  const female=gender==='female';
  group.userData.teacherStyle=gender;
  fitCharacter(group,{
    teacher:true, style:female?'girl':'boy', grade:5,
    skin:female?'warm':'tan',hair:female?'bun':'side-part'
  },female?1.02:1.07);
  return syncTeacherGLB(group,gender);
}
