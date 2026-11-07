const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
export function restoreWorldState(raw,seats){
  const mode=raw?.mode==='class'?'class':'yard';
  const position=raw?.position;
  const valid=Array.isArray(position)&&position.length===3&&position.every(Number.isFinite);
  const seat=mode==='class'?seats.find(s=>s.n===raw?.seatNumber):null;
  const seated=!!seat&&raw?.seated===true;
  const point=valid?{x:clamp(position[0],mode==='class'?-8:-11,mode==='class'?8:11),z:clamp(position[2],mode==='class'?-4.7:-5.3,mode==='class'?7:12)}:mode==='class'?{x:0,z:7}:{x:0,z:11};
  const target=raw?.target;
  const validTarget=Array.isArray(target)&&target.length===3&&target.every(Number.isFinite);
  return {mode,seated,seatNumber:seat?.n??null,position:seated?[seat.x,-.15,seat.z]:[point.x,0,point.z],rotation:seated?Math.PI:Number.isFinite(raw?.rotation)?raw.rotation:0,
    target:!seated&&validTarget?[clamp(target[0],mode==='class'?-8:-11,mode==='class'?8:11),0,clamp(target[2],mode==='class'?-4.7:-5.2,mode==='class'?7:12)]:null,
    chooseSubject:seated&&raw?.chooseSubject===true};
}
