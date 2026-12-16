import {buildReferenceAvatar,updateReferenceAvatar} from './reference-avatar.js';
import {buildTeacherAvatar} from './teacher-avatar.js';

export function refineAvatar(group, teacher=false, avatar=null, accent) {
  if (!teacher) return buildReferenceAvatar(group,avatar,accent);
  return buildTeacherAvatar(group,{gender:teacher.gender || avatar?.gender || 'female'});
}

export function applyStudentAppearance(group,value,accent='#ed9b57') {
  return updateReferenceAvatar(group,value,accent);
}
