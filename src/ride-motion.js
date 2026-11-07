import {getPlaygroundSlot} from './playground-state.js';

export const rideLevels = {1:.6, 2:.8, 3:1};
export function isRideSlot(id) {
  return ['swing','seesaw'].includes(getPlaygroundSlot(id)?.type);
}
export function rideRequest(id, request = {}) {
  if (!isRideSlot(id)) return null;
  return {playing:request.playing !== false, level:[1,2,3].includes(request.level) ? request.level : 2};
}
export function rideGain(motion, now) {
  if (!motion || !Number.isFinite(motion.changedAt) || !Number.isFinite(motion.from)) return 0;
  const t = Math.max(0,Math.min(1,(now-motion.changedAt)/1000));
  const smooth = t*t*(3-2*t);
  const target = motion.playing ? rideLevels[motion.level] ?? .8 : 0;
  const from = Math.max(0,Math.min(1,motion.from));
  return from+(target-from)*smooth;
}
export function nextRideMotion(previous, previousSlot, slot, request, now) {
  const desired = rideRequest(slot,request);
  if (!desired) return null;
  if (previousSlot === slot && previous && previous.playing === desired.playing && previous.level === desired.level &&
    Number.isFinite(previous.changedAt) && Number.isFinite(previous.from)) return previous;
  return {...desired,from:previousSlot === slot ? rideGain(previous,now) : 0,changedAt:now};
}
export function rideAngles(riders, now) {
  const gains = new Map();
  for (const rider of riders) {
    if (rider.mode !== 'yard' || !isRideSlot(rider.activitySlot)) continue;
    gains.set(rider.activitySlot,rideGain(rider.activityMotion,now));
  }
  const seconds = now/1000;
  const left = gains.get('seesaw-1') ?? 0, right = gains.get('seesaw-2') ?? 0;
  // Two students add effort to the same beam; either end can also play on its own.
  const seesawGain = Math.min(1,Math.max(left,right)+Math.min(left,right)*.3);
  return {
    swings:[0,1].map(i=>Math.sin(seconds*2+i*1.3)*.65*(gains.get(`swing-${i+1}`) ?? 0)),
    seesaw:Math.sin(seconds*1.9)*.34*seesawGain
  };
}
