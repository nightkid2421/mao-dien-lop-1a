import * as THREE from 'three';

// ============================================================
// PRO 3D ANIMATOR ENGINE (12 Classical Principles for Three.js)
// Implements easing library, volume-preserving squash & stretch,
// anticipation -> action -> settle cycles, overlapping action,
// grounded dynamic contact shadows, and tactile ground ripples.
// ============================================================

export const clamp01 = x => Math.min(1, Math.max(0, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b, ease = easeInOutCubic) => (b > a ? ease(clamp01((t - a) / (b - a))) : 1);

/* ── Easing Library (no default linear motion on living things) ── */
export const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
export const easeInCubic = x => x * x * x;
export const easeInOutCubic = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOutBack = (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
export const easeInOutQuint = x => (x < 0.5 ? 16 * Math.pow(x, 5) : 1 - Math.pow(-2 * x + 2, 5) / 2);
export const easeOutElastic = x => (
  x <= 0 || x >= 1
    ? x
    : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1
);

/* ── Damped Spring & Smooth Angular Interpolation ── */
export function spring(cur, target, vel, stiffness = 120, damping = 14, dt = 1 / 60) {
  const step = Math.min(dt, 0.05);
  vel += (stiffness * (target - cur) - damping * vel) * step;
  return [cur + vel * step, vel];
}

export function damp(cur, target, lambda, dt) {
  return lerp(cur, target, 1 - Math.exp(-lambda * Math.min(dt, 0.05)));
}

export function shortestAngleDelta(from, to) {
  let diff = (to - from) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function dampAngle(cur, target, lambda, dt) {
  const diff = shortestAngleDelta(cur, target);
  return cur + diff * (1 - Math.exp(-lambda * Math.min(dt, 0.05)));
}

/* ── Volume-Preserving Squash & Stretch (scale Y by s, X/Z by 1/sqrt(s)) ── */
export function applySquash(object3d, s, baseScale = null, axis = 'y') {
  if (!object3d) return;
  const clamped = Math.max(0.65, Math.min(1.42, s));
  const rest = 1 / Math.sqrt(clamped);
  const bx = baseScale ? baseScale.x : 1;
  const by = baseScale ? baseScale.y : 1;
  const bz = baseScale ? baseScale.z : 1;
  if (axis === 'y') object3d.scale.set(bx * rest, by * clamped, bz * rest);
  else if (axis === 'x') object3d.scale.set(bx * clamped, by * rest, bz * rest);
  else object3d.scale.set(bx * rest, by * rest, bz * clamped);
}

/* ── Quadratic Bézier Arc for Natural Hops & Flight ── */
export function arcPoint(a, b, height, t, out = new THREE.Vector3()) {
  const u = clamp01(t);
  const inv = 1 - u;
  const mx = (a.x + b.x) * 0.5;
  const my = (a.y + b.y) * 0.5 + height;
  const mz = (a.z + b.z) * 0.5;
  return out.set(
    inv * inv * a.x + 2 * inv * u * mx + u * u * b.x,
    inv * inv * a.y + 2 * inv * u * my + u * u * b.y,
    inv * inv * a.z + 2 * inv * u * mz + u * u * b.z
  );
}

/* ── Crisp 3-Frame Blink Timing Curve (close -> hold -> open) ── */
export function blinkCurve(cycleTime, duration = 0.16) {
  if (cycleTime < 0 || cycleTime >= duration) return 0;
  const closeEnd = duration * 0.34;
  const holdEnd = duration * 0.66;
  if (cycleTime < closeEnd) return easeOutCubic(cycleTime / closeEnd);
  if (cycleTime <= holdEnd) return 1;
  return 1 - easeOutCubic((cycleTime - holdEnd) / (duration - holdEnd));
}

/* ── Grounded Character Contact Shadow (Non-Negotiable #5) ── */
let _actorShadowTex = null;
let _actorShadowGeo = null;

function getActorShadowResources() {
  if (!_actorShadowGeo) {
    _actorShadowGeo = new THREE.PlaneGeometry(1, 1);
    _actorShadowGeo.rotateX(-Math.PI / 2);
  }
  if (!_actorShadowTex && typeof document !== 'undefined') {
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    g.addColorStop(0, 'rgba(28, 34, 42, 0.44)');
    g.addColorStop(0.46, 'rgba(28, 34, 42, 0.22)');
    g.addColorStop(0.78, 'rgba(28, 34, 42, 0.06)');
    g.addColorStop(1, 'rgba(28, 34, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    _actorShadowTex = new THREE.CanvasTexture(canvas);
    _actorShadowTex.colorSpace = THREE.SRGBColorSpace;
  }
  return { geo: _actorShadowGeo, tex: _actorShadowTex };
}

/**
 * Attaches a soft, grounded radial contact shadow right under a character's feet.
 * Keeps child indices 0..11 untouched by appending after existing parts.
 */
export function attachContactShadow(group, diameter = 0.82, opacity = 0.85) {
  if (!group || typeof document === 'undefined') return null;
  let shadow = group.getObjectByName('pro-contact-shadow');
  if (shadow) return shadow;
  const { geo, tex } = getActorShadowResources();
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false
  });
  shadow = new THREE.Mesh(geo, mat);
  shadow.name = 'pro-contact-shadow';
  shadow.position.set(0, 0.016, 0.01);
  shadow.scale.set(diameter, 1, diameter * 0.92);
  shadow.userData.baseDiameter = diameter;
  shadow.userData.baseOpacity = opacity;
  shadow.renderOrder = 1;
  group.add(shadow);
  return shadow;
}

export function updateContactShadow(group, heightOffset = 0, hidden = false) {
  const shadow = group?.getObjectByName?.('pro-contact-shadow');
  if (!shadow) return;
  if (hidden) {
    shadow.visible = false;
    return;
  }
  shadow.visible = true;
  const lift = Math.max(0, heightOffset);
  const d = shadow.userData.baseDiameter || 0.82;
  // Shadow stays pinned to ground while shrinking & softening as character lifts
  shadow.position.y = 0.016 - heightOffset;
  const scaleFactor = Math.max(0.62, 1 - lift * 0.45);
  shadow.scale.set(d * scaleFactor, 1, d * 0.92 * scaleFactor);
  shadow.material.opacity = (shadow.userData.baseOpacity || 0.85) * Math.max(0.35, 1 - lift * 0.65);
}

/* ── Character Rig State Helper (preserves existing 0..11 indices) ── */
function ensureAnimState(group) {
  if (!group.userData._proAnim) {
    group.userData._proAnim = {
      walkPhase: 0,
      walkBlend: 0,
      stopSettle: 0,
      lastStepHalf: -1,
      turnBank: 0,
      baseScale: null
    };
  }
  return group.userData._proAnim;
}

/**
 * Animates a procedural student/character walking with full 12-principle craft:
 * - Counter-phase legs + forward foot lift
 * - Arm counter-swing with +0.25 rad phase lag (overlapping action)
 * - Torso counter-yaw + subtle forward stride lean
 * - Head stabilization counter-yaw + micro bob
 * - Volume-preserving squash & stretch on foot impact
 * - Smooth shortest-angle turning + banking lean into turns
 * - Natural damped settle when coming to a halt
 *
 * Returns { stepTriggered: boolean } for exact ±1 frame footstep SFX sync.
 */
export function updateProCharacterLocomotion(group, {
  dt = 0.016,
  moving = false,
  targetYaw = null,
  seated = false,
  activeEmote = null,
  nowMs = 0,
  reducedMotion = false,
  cadence = 10.5
} = {}) {
  const state = ensureAnimState(group);
  const [torso, head, hair, legL, legR, shoeL, shoeR, armL, armR, scarf, bag] = group.children;
  if (!torso || !head || !legL || !legR || !armL || !armR) return { stepTriggered: false };

  const baseShoeZ = group.userData.humanProportions?.footZ ?? 0.04;
  const baseShoeY = group.userData.humanProportions?.footY ?? 0.048;
  let stepTriggered = false;

  // Capture base scale once (or whenever grade scale changes externally)
  if (!state.baseScale || Math.abs(group.scale.y - state.lastAppliedScaleY) > 0.015) {
    state.baseScale = group.scale.clone();
  }

  // Smooth shortest-angle turning + subtle banking lean into turns
  if (moving && targetYaw !== null) {
    const yawDiff = shortestAngleDelta(group.rotation.y, targetYaw);
    group.rotation.y = dampAngle(group.rotation.y, targetYaw, 14, dt);
    const desiredBank = reducedMotion ? 0 : THREE.MathUtils.clamp(-yawDiff * 0.14, -0.14, 0.14);
    state.turnBank = damp(state.turnBank, desiredBank, 12, dt);
  } else {
    state.turnBank = damp(state.turnBank, 0, 10, dt);
  }

  const armSpread = group.userData.armSpread ?? .08;

  // Smooth blend between walk & idle + trigger settle overshoot on stop
  const prevBlend = state.walkBlend;
  state.walkBlend = damp(state.walkBlend, moving && !seated ? 1 : 0, moving ? 12 : 9, dt);
  if (prevBlend > 0.35 && !moving && state.stopSettle <= 0.01) {
    state.stopSettle = 1.0; // trigger landing/stop settle
  }
  if (state.stopSettle > 0) {
    state.stopSettle = Math.max(0, state.stopSettle - dt * 4.2);
  }

  if (reducedMotion) {
    group.position.y = seated ? -0.15 : 0;
    group.scale.copy(state.baseScale);
    state.lastAppliedScaleY = group.scale.y;
    torso.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    if (hair) hair.rotation.set(0, 0, 0);
    legL.rotation.x = legR.rotation.x = 0;
    armL.rotation.set(0, 0, -armSpread);
    armR.rotation.set(0, 0, armSpread);
    if (shoeL && shoeR) {
      shoeL.position.z = shoeR.position.z = baseShoeZ;
      shoeL.position.y = shoeR.position.y = baseShoeY;
    }
    updateContactShadow(group, 0, seated);
    return { stepTriggered: false };
  }

  // Active Emote takes priority over idle (when not walking & not seated)
  if (!moving && !seated && activeEmote && nowMs < activeEmote.until) {
    applyProEmote(group, activeEmote, nowMs, state.baseScale, baseShoeZ, baseShoeY);
    state.lastAppliedScaleY = group.scale.y;
    return { stepTriggered: false };
  }

  const w = state.walkBlend;
  if (w > 0.01 && !seated) {
    state.walkPhase += dt * cadence * (0.45 + 0.55 * w);
    const p = state.walkPhase;

    // Detect exact foot-plant contact crossing (twice per full stride cycle)
    const halfStep = Math.floor((p + Math.PI * 0.5) / Math.PI);
    if (moving && halfStep !== state.lastStepHalf) {
      state.lastStepHalf = halfStep;
      stepTriggered = true;
    }

    const strideSin = Math.sin(p);
    const strideCos = Math.cos(p);
    const bounce = Math.abs(strideCos); // peaks at passing pose (2x per stride)

    // Root hop & volume-preserving foot-impact squash/stretch
    const hopY = bounce * 0.048 * w;
    group.position.y = hopY;
    const squashFactor = 1 + (bounce - 0.52) * 0.068 * w;
    applySquash(group, squashFactor, state.baseScale, 'y');

    // Counter-phase legs with slight swing-through lift
    const legSwing = 0.54 * w;
    legL.rotation.x = strideSin * legSwing;
    legR.rotation.x = -strideSin * legSwing;

    // Grounded shoes track stride forward & clear floor on swing
    if (shoeL && shoeR) {
      const liftL = Math.max(0, strideSin) * 0.045 * w;
      const liftR = Math.max(0, -strideSin) * 0.045 * w;
      const legLength = (group.userData.humanProportions?.legY ?? .3) - baseShoeY;
      shoeL.position.z = baseShoeZ - Math.sin(legL.rotation.x) * legLength;
      shoeR.position.z = baseShoeZ - Math.sin(legR.rotation.x) * legLength;
      shoeL.position.y = baseShoeY + liftL + legLength * (1 - Math.cos(legL.rotation.x));
      shoeR.position.y = baseShoeY + liftR + legLength * (1 - Math.cos(legR.rotation.x));
      shoeL.rotation.x = -Math.max(0, strideSin) * 0.18 * w;
      shoeR.rotation.x = -Math.max(0, -strideSin) * 0.18 * w;
    }

    // Arms counter-swing with +0.25 rad phase lag (overlapping action!)
    const armLagL = Math.sin(p + 0.25);
    const armLagR = Math.sin(p + Math.PI + 0.25);
    armL.rotation.x = -armLagL * 0.48 * w;
    armR.rotation.x = -armLagR * 0.48 * w;
    armL.rotation.z = -armSpread;
    armR.rotation.z = armSpread;
    armL.rotation.y = 0;
    armR.rotation.y = 0;

    // Torso counter-yaw + forward energy lean + subtle turn bank
    torso.rotation.x = 0.055 * w;
    torso.rotation.y = -0.10 * strideSin * w;
    torso.rotation.z = state.turnBank + 0.025 * strideSin * w;

    // Head stabilizes forward gaze (counter-rotates torso yaw) + gentle follow-through nod
    head.rotation.y = 0.055 * strideSin * w;
    head.rotation.x = -0.02 * w + Math.sin(p * 2 - 0.5) * 0.018 * w;
    head.rotation.z = -0.022 * strideSin * w + state.turnBank * 0.4;
    if (hair) {
      hair.rotation.copy(head.rotation);
    }

    // Scarf & backpack subtle secondary bounce (follow-through lag)
    if (scarf) scarf.rotation.x = Math.sin(p * 2 - 0.9) * 0.06 * w;
    if (bag) bag.rotation.x = -0.03 * w + Math.sin(p * 2 - 0.8) * 0.03 * w;

    updateContactShadow(group, hopY, false);
  } else {
    // Idle or Seated with smooth settle overshoot
    const settleBounce = state.stopSettle > 0
      ? Math.sin(state.stopSettle * Math.PI * 2) * state.stopSettle * 0.035
      : 0;
    group.position.y = seated ? -0.15 : 0;
    applySquash(group, 1 - settleBounce, state.baseScale, 'y');

    const nowSec = nowMs * 0.001;
    const phase = group.userData.blinkPhase ?? 0;

    // Rest limbs softly toward relaxed idle pose
    legL.rotation.x = damp(legL.rotation.x, 0, 12, dt);
    legR.rotation.x = damp(legR.rotation.x, 0, 12, dt);

    // Gentle out-of-phase idle arm sway (never frozen statue)
    const idleArmL = seated ? -0.35 : Math.sin(nowSec * 1.65 + phase) * 0.038;
    const idleArmR = seated ? -0.35 : Math.sin(nowSec * 1.65 + phase + 0.9) * 0.038;
    armL.rotation.x = damp(armL.rotation.x, idleArmL, 10, dt);
    armR.rotation.x = damp(armR.rotation.x, idleArmR, 10, dt);
    armL.rotation.z = damp(armL.rotation.z, -armSpread, 10, dt);
    armR.rotation.z = damp(armR.rotation.z, armSpread, 10, dt);
    armL.rotation.y = damp(armL.rotation.y, 0, 10, dt);
    armR.rotation.y = damp(armR.rotation.y, 0, 10, dt);

    // Subtle idle torso sway & curious head micro-look-around
    const sway = seated ? 0 : Math.sin(nowSec * 1.25 + phase) * 0.022;
    torso.rotation.x = damp(torso.rotation.x, 0, 10, dt);
    torso.rotation.y = damp(torso.rotation.y, Math.sin(nowSec * 0.9 + phase + 1.1) * 0.028, 8, dt);
    torso.rotation.z = damp(torso.rotation.z, sway, 8, dt);

    const headYaw = Math.sin(nowSec * 0.72 + phase) * 0.085;
    const headPitch = Math.sin(nowSec * 1.05 + phase + 0.5) * 0.028;
    head.rotation.y = damp(head.rotation.y, headYaw, 8, dt);
    head.rotation.x = damp(head.rotation.x, headPitch, 8, dt);
    head.rotation.z = damp(head.rotation.z, -sway * 0.6, 8, dt);
    if (hair) {
      hair.rotation.copy(head.rotation);
    }

    if (shoeL && shoeR) {
      shoeL.position.z = damp(shoeL.position.z, baseShoeZ, 12, dt);
      shoeR.position.z = damp(shoeR.position.z, baseShoeZ, 12, dt);
      shoeL.position.y = damp(shoeL.position.y, baseShoeY, 12, dt);
      shoeR.position.y = damp(shoeR.position.y, baseShoeY, 12, dt);
      shoeL.rotation.x = damp(shoeL.rotation.x, 0, 12, dt);
      shoeR.rotation.x = damp(shoeR.rotation.x, 0, 12, dt);
    }
    if (scarf) scarf.rotation.x = damp(scarf.rotation.x, 0, 10, dt);
    if (bag) bag.rotation.x = damp(bag.rotation.x, 0, 10, dt);

    updateContactShadow(group, 0, seated);
  }

  state.lastAppliedScaleY = group.scale.y;
  return { stepTriggered };
}

/* ── Timing-Sheet Driven Emote Animations (Anticipation -> Action -> Settle) ── */
function applyProEmote(group, emote, nowMs, baseScale, baseShoeZ, baseShoeY) {
  const [torso, head, hair, legL, legR, shoeL, shoeR, armL, armR] = group.children;
  const dur = emote.duration || 2400;
  const start = emote.startedAt ?? (emote.until - dur);
  const t = clamp01((nowMs - start) / dur);

  // Neutralize legs during standing emotes
  legL.rotation.x *= 0.85;
  legR.rotation.x *= 0.85;
  if (shoeL && shoeR) {
    shoeL.position.z = baseShoeZ;
    shoeR.position.z = baseShoeZ;
    shoeL.position.y = baseShoeY;
    shoeR.position.y = baseShoeY;
  }

  if (emote.type === 'wave') {
    // 0..0.09 anticipation crouch -> 0.09..0.28 easeOutBack raise -> wave -> 0.78..1.0 settle
    const antic = seg(t, 0, 0.08, easeInOutCubic) * (1 - seg(t, 0.08, 0.16, easeOutCubic));
    const raise = Math.min(seg(t, 0.08, 0.28, easeOutBack), 1 - seg(t, 0.78, 1.0, easeInOutCubic));
    const waveOsc = Math.sin(t * Math.PI * 10) * Math.min(seg(t, 0.22, 0.34, easeOutCubic), 1 - seg(t, 0.76, 0.92, easeInOutCubic));
    const hop = Math.sin(seg(t, 0.08, 0.26, x => x) * Math.PI) * 0.06;

    group.position.y = hop;
    applySquash(group, 1 - antic * 0.08 + hop * 0.9, baseScale, 'y');

    armR.rotation.z = 2.15 * raise + waveOsc * 0.38;
    armR.rotation.x = -0.22 * raise;
    armR.rotation.y = 0;
    armL.rotation.z = 0.14 * raise;
    armL.rotation.x = 0.08 * raise;

    torso.rotation.z = -0.07 * raise;
    torso.rotation.x = 0;
    head.rotation.z = 0.14 * raise + waveOsc * 0.04;
    head.rotation.y = 0.06 * raise;
    if (hair) hair.rotation.copy(head.rotation);
    updateContactShadow(group, hop, false);

  } else if (emote.type === 'bow') {
    // 0..0.10 inhale rise -> 0.10..0.34 bow easeOutCubic -> hold -> 0.74..1.0 rise easeOutBack
    const inhale = seg(t, 0, 0.10, easeOutCubic) * (1 - seg(t, 0.10, 0.20, easeInOutCubic));
    const bowAmt = Math.min(seg(t, 0.10, 0.34, easeOutCubic), 1 - seg(t, 0.74, 0.98, easeOutBack));
    // Head follows through slightly after torso (+0.05 phase overlap)
    const headBow = Math.min(seg(t, 0.15, 0.40, easeOutCubic), 1 - seg(t, 0.70, 0.95, easeInOutCubic));

    group.position.y = 0;
    applySquash(group, 1 + inhale * 0.04 - bowAmt * 0.04, baseScale, 'y');

    torso.rotation.x = 0.34 * bowAmt;
    torso.rotation.z = 0;
    head.rotation.x = 0.18 * headBow;
    head.rotation.z = 0;
    if (hair) hair.rotation.copy(head.rotation);

    armL.rotation.x = -1.05 * bowAmt;
    armR.rotation.x = -1.05 * bowAmt;
    armL.rotation.z = 0.38 * bowAmt;
    armR.rotation.z = -0.38 * bowAmt;
    armL.rotation.y = 0.22 * bowAmt;
    armR.rotation.y = -0.22 * bowAmt;
    updateContactShadow(group, 0, false);

  } else if (emote.type === 'clap') {
    // Joyful hop + energetic rhythmic claps with torso bounce
    const raise = Math.min(seg(t, 0.06, 0.24, easeOutBack), 1 - seg(t, 0.80, 1.0, easeInOutCubic));
    const clapWave = Math.sin(t * Math.PI * 14);
    const bounce = Math.abs(Math.sin(t * Math.PI * 7)) * 0.055 * raise;

    group.position.y = bounce;
    applySquash(group, 1 + (bounce - 0.025) * 1.1 * raise, baseScale, 'y');

    armL.rotation.x = -0.95 * raise;
    armR.rotation.x = -0.95 * raise;
    armL.rotation.y = (0.34 + clapWave * 0.28) * raise;
    armR.rotation.y = (-0.34 - clapWave * 0.28) * raise;
    armL.rotation.z = 0.08 * raise;
    armR.rotation.z = -0.08 * raise;

    torso.rotation.z = clapWave * 0.04 * raise;
    torso.rotation.x = -0.04 * raise;
    head.rotation.z = -clapWave * 0.06 * raise;
    head.rotation.x = Math.abs(clapWave) * 0.05 * raise;
    if (hair) hair.rotation.copy(head.rotation);
    updateContactShadow(group, bounce, false);

  } else if (emote.type === 'flower') {
    // Anticipation squash -> celebratory jump arc -> squash landing + proud open arms!
    const antic = seg(t, 0, 0.10, easeInOutCubic) * (1 - seg(t, 0.10, 0.18, easeOutCubic));
    const jumpP = seg(t, 0.10, 0.42, x => x);
    const jumpY = Math.sin(jumpP * Math.PI) * 0.28;
    const landSquash = seg(t, 0.40, 0.48, easeOutCubic) * (1 - seg(t, 0.48, 0.66, easeOutBack));
    const open = Math.min(seg(t, 0.10, 0.30, easeOutBack), 1 - seg(t, 0.78, 1.0, easeInOutCubic));
    const sway = Math.sin(t * Math.PI * 6) * 0.07 * open;

    group.position.y = jumpY;
    const stretch = 1 - antic * 0.14 + Math.sin(jumpP * Math.PI) * 0.12 - landSquash * 0.14;
    applySquash(group, stretch, baseScale, 'y');

    armL.rotation.z = -1.75 * open;
    armR.rotation.z = 1.75 * open;
    armL.rotation.x = -0.35 * open;
    armR.rotation.x = -0.35 * open;

    torso.rotation.z = sway;
    torso.rotation.x = -0.06 * open;
    head.rotation.z = -sway * 1.2;
    head.rotation.x = -0.08 * open;
    if (hair) hair.rotation.copy(head.rotation);
    updateContactShadow(group, jumpY, false);
  }
}

/* ── Lifelike Teacher Animation (Warm Greeting & Engaging Teaching Cycles) ── */
export function animateTeacherPro(group, role = 'yard-greet', nowSec = 0, phase = 0, reducedMotion = false) {
  if (!group || !group.children?.length) return;
  const [torso, head, hair, , , , , armL, armR] = group.children;
  if (!torso || !head || !armL || !armR) return;

  if (reducedMotion) {
    torso.rotation.set(0, 0, 0);
    head.rotation.set(0, 0, 0);
    if (hair) hair.rotation.set(0, 0, 0);
    armL.rotation.set(0.04, 0, -0.07);
    armR.rotation.set(0.04, 0, 0.07);
    return;
  }

  const t = nowSec + phase;

  if (role === 'yard-greet') {
    // 6.4s loop: friendly wave with anticipation & easeOutBack -> relaxed warm smile idle
    const loopT = t % 6.4;
    const raise = Math.min(seg(loopT, 0.5, 1.15, easeOutBack), 1 - seg(loopT, 3.4, 4.15, easeInOutCubic));
    const wave = Math.sin(loopT * 7.2) * 0.28 * Math.min(seg(loopT, 1.0, 1.35, easeOutCubic), 1 - seg(loopT, 3.2, 3.7, easeInOutCubic));

    armR.rotation.z = 0.07 + 2.1 * raise + wave;
    armR.rotation.x = 0.04 - 0.35 * raise + Math.sin(t * 1.8) * 0.05;
    armL.rotation.x = 0.04 + Math.sin(t * 1.4 + 0.6) * 0.04;
    armL.rotation.z = -0.07 - 0.04 * raise;

    torso.rotation.z = -0.035 * raise + Math.sin(t * 1.1) * 0.014;
    torso.rotation.y = Math.sin(t * 0.65) * 0.045;
    head.rotation.z = 0.08 * raise + Math.sin(t * 1.1 + 0.5) * 0.025;
    head.rotation.y = Math.sin(t * 0.85) * 0.11;
    head.rotation.x = Math.sin(t * 1.35) * 0.035;
    if (hair) hair.rotation.copy(head.rotation);
  } else {
    // Classroom lecturer: expressive hand gestures + scanning class warmly + gentle nod
    const loopT = t % 8.0;
    const pointR = Math.min(seg(loopT, 0.4, 1.1, easeOutBack), 1 - seg(loopT, 3.6, 4.3, easeInOutCubic));
    const explainL = Math.min(seg(loopT, 4.2, 4.9, easeOutBack), 1 - seg(loopT, 7.0, 7.7, easeInOutCubic));

    armR.rotation.z = 0.07 + 0.97 * pointR + Math.sin(t * 3.0) * 0.14 * pointR;
    armR.rotation.x = 0.04 - 0.38 * pointR + Math.sin(t * 2.2) * 0.08 * pointR;
    armL.rotation.z = -0.07 - 0.62 * explainL;
    armL.rotation.x = 0.04 - 0.45 * explainL + Math.cos(t * 2.5) * 0.08 * explainL;

    group.rotation.y = Math.sin(t * 0.55) * 0.16;
    torso.rotation.z = (-0.03 * pointR + 0.03 * explainL) + Math.sin(t * 1.0) * 0.012;
    head.rotation.y = Math.sin(t * 0.78) * 0.14;
    head.rotation.x = Math.sin(t * 1.9) * 0.045; // encouraging teaching nod
    head.rotation.z = 0.05 * pointR - 0.04 * explainL;
    if (hair) hair.rotation.copy(head.rotation);
  }
}

/* ── Tactile Expanding Ground Ripple Pool (Click-to-Walk & Drum Shockwave) ── */
export class GroundRippleSystem {
  constructor(parent, poolSize = 4) {
    this.ripples = [];
    const geo = new THREE.RingGeometry(0.28, 0.42, 32);
    geo.rotateX(-Math.PI / 2);

    for (let i = 0; i < poolSize; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: '#ffd166',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      mesh.renderOrder = 2;
      parent.add(mesh);
      this.ripples.push({ mesh, mat, active: false, t: 0, duration: 0.55, maxScale: 2.2 });
    }
  }

  spawn(x, z, { y = 0.045, color = '#ffd166', maxScale = 2.1, duration = 0.55 } = {}) {
    const slot = this.ripples.find(r => !r.active) || this.ripples[0];
    slot.active = true;
    slot.t = 0;
    slot.duration = duration;
    slot.maxScale = maxScale;
    slot.mat.color.set(color);
    slot.mat.opacity = 0.85;
    slot.mesh.position.set(x, y, z);
    slot.mesh.scale.setScalar(0.35);
    slot.mesh.visible = true;
  }

  update(dt) {
    for (const r of this.ripples) {
      if (!r.active) continue;
      r.t += Math.min(dt, 0.05);
      const p = clamp01(r.t / r.duration);
      const eased = easeOutCubic(p);
      r.mesh.scale.setScalar(lerp(0.35, r.maxScale, eased));
      r.mat.opacity = (1 - eased) * 0.82;
      if (p >= 1) {
        r.active = false;
        r.mesh.visible = false;
      }
    }
  }
}
