// Both schools share the outdoor world. Only the street outside their gates
// connects them; walking across the courtyard must never trigger a transfer.
export const SECONDARY_X = 36;
export const GATE_Z = 9.2;
export const STREET_Z = 11.4;
export const schoolAt = point => point.x > 18 ? 'secondary' : 'primary';
export const schoolCenter = school => school === 'secondary' ? SECONDARY_X : 0;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Top surfaces of the classroom steps, gateway paving and painted crossings.
export function campusGroundHeight(point) {
  const school = schoolAt(point);
  const offset = Math.abs(point.x - schoolCenter(school));
  if (school === 'secondary' && point.z <= -5.02) return .27;
  if (point.z <= -5.675) return .25;
  if (point.z >= 10.77 && offset <= 2.1) return .103;
  if (point.z >= 8.95 && offset <= 3) return school === 'primary' ? .08 : .07;
  return .02;
}

export function clampCampusPoint(point, school = schoolAt(point)) {
  const center = schoolCenter(school);
  const z = clamp(point.z, -5.3, 13);
  return {x:clamp(point.x, center - (school === 'secondary' && z > 10.2 ? 14 : 11), center + (school === 'primary' && z > 10.2 ? 14 : 11)), z};
}

export function moveWithinCampus(previous, proposed, school) {
  const next = clampCampusPoint(proposed, school);
  const center = schoolCenter(school);
  // Keep a player-sized clearance around the pillars and fence.
  if (next.z > 8.5 && next.z < 10.2 && Math.abs(next.x - center) > 2.3) {
    next.x = previous.x;
    next.z = previous.z <= GATE_Z ? Math.min(next.z, 8.5) : Math.max(next.z, 10.2);
  } else if ((previous.z <= 8.5 && next.z >= 10.2) || (previous.z >= 10.2 && next.z <= 8.5)) {
    if (Math.abs(next.x - center) > 2.3) return {...previous};
  }
  return next;
}

export function campusTransfer(point, school) {
  if (point.z < 10.2) return null;
  if (school === 'primary' && point.x >= 13.2) return {school:'secondary',x:SECONDARY_X,z:STREET_Z};
  if (school === 'secondary' && point.x <= SECONDARY_X - 13.2) return {school:'primary',x:0,z:STREET_Z};
  return null;
}

export function campusWalkPath(start, destination, school) {
  const end = clampCampusPoint(destination, school);
  const center = schoolCenter(school);
  // Route clicks around the fence via the open gate, in either direction.
  const crossing = (start.z <= GATE_Z) !== (end.z <= GATE_Z);
  if (crossing) return [{x:center,z:start.z <= GATE_Z ? 8 : STREET_Z},{x:center,z:start.z <= GATE_Z ? STREET_Z : 8},end];
  return [end];
}
