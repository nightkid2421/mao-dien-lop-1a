import {clampCampusPoint,schoolAt} from './campus-navigation.js';
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
export function restoreWorldState(raw,seats){
  const mode=raw?.mode==='class'?'class':'yard';
  const position=raw?.position;
  const valid=Array.isArray(position)&&position.length===3&&position.every(Number.isFinite);
  const seat=mode==='class'?seats.find(s=>s.n===raw?.seatNumber):null;
  const seated=!!seat&&raw?.seated===true;
  const point=valid?mode==='class'?{x:clamp(position[0],-8,8),z:clamp(position[2],-4.7,7)}:clampCampusPoint({x:position[0],z:position[2]}):mode==='class'?{x:0,z:7}:{x:0,z:11};
  const target=raw?.target;
  const validTarget=Array.isArray(target)&&target.length===3&&target.every(Number.isFinite);
  const restoredTarget=validTarget?(mode==='class'?{x:clamp(target[0],-8,8),z:clamp(target[2],-4.7,7)}:clampCampusPoint({x:target[0],z:target[2]},schoolAt(point))):null;
  return {mode,...(raw?.school==='secondary'?{school:'secondary'}:{}),seated,seatNumber:seat?.n??null,position:seated?[seat.x,-.15,seat.z]:[point.x,0,point.z],rotation:seated?Math.PI:Number.isFinite(raw?.rotation)?raw.rotation:0,
    target:!seated&&validTarget?[restoredTarget.x,0,restoredTarget.z]:null,
    chooseSubject:seated&&raw?.chooseSubject===true};
}
