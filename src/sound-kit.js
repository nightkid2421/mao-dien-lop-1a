// ============================================================
// PRO 3D ANIMATOR — WEB AUDIO SFX KIT (Pure Synthesis, Zero Assets)
// Cohesive Puffy/Playful School palette routed through a gentle
// master DynamicsCompressor bus limiter (peaks <= -1 dBFS).
// ============================================================

export function createSchoolSoundKit({ isEnabled = () => true } = {}) {
  let ctx = null;
  let master = null;
  let comp = null;

  function ensureContext() {
    if (!isEnabled()) return null;
    const AudioCtor = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!ctx) {
      ctx = new AudioCtor();
      master = ctx.createGain();
      master.gain.value = 0.85;
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -6;
      comp.knee.value = 12;
      comp.ratio.value = 8;
      comp.attack.value = 0.003;
      comp.release.value = 0.16;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function makeNoise(audioCtx, dur) {
    const len = Math.max(1, Math.floor(audioCtx.sampleRate * dur));
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    return src;
  }

  const kit = {
    /** Soft playful "pomf" for ground clicks, seat picks, UI pops */
    pop(pitch = 520, vol = 0.22, delay = 0) {
      const c = ensureContext();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch, t0);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.34, t0 + 0.085);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.11);
      osc.connect(gain).connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.13);
    },

    /** Soft grounded footstep synced to walk stride contact frame */
    footstep(surface = 'yard') {
      const c = ensureContext();
      if (!c) return;
      const t0 = c.currentTime;
      const jitter = 0.90 + Math.random() * 0.20;
      const isIndoor = surface === 'class';

      // Soft low body tap
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime((isIndoor ? 190 : 128) * jitter, t0);
      osc.frequency.exponentialRampToValueAtTime((isIndoor ? 78 : 54) * jitter, t0 + 0.055);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(isIndoor ? 0.055 : 0.048, t0 + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.065);
      osc.connect(gain).connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.075);

      // Tiny textured brush transient
      const n = makeNoise(c, 0.035);
      const bp = c.createBiquadFilter();
      const ng = c.createGain();
      bp.type = 'bandpass';
      bp.frequency.value = (isIndoor ? 1400 : 760) * jitter;
      bp.Q.value = 1.4;
      ng.gain.setValueAtTime(isIndoor ? 0.028 : 0.032, t0);
      ng.gain.exponentialRampToValueAtTime(0.001, t0 + 0.032);
      n.connect(bp).connect(ng).connect(master);
      n.start(t0);
    },

    /** Airy whoosh for yard <-> classroom transitions & school transfers */
    whoosh(dur = 0.28, vol = 0.16, delay = 0) {
      const c = ensureContext();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const n = makeNoise(c, dur + 0.05);
      const bp = c.createBiquadFilter();
      const g = c.createGain();
      bp.type = 'bandpass';
      bp.Q.value = 1.25;
      bp.frequency.setValueAtTime(320, t0);
      bp.frequency.exponentialRampToValueAtTime(1950, t0 + dur * 0.55);
      bp.frequency.exponentialRampToValueAtTime(420, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + dur * 0.38);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      n.connect(bp).connect(g).connect(master);
      n.start(t0);
    },

    /** Warm marimba pluck for friendly wave / UI accents */
    pluck(freq = 523.25, vol = 0.22, delay = 0) {
      const c = ensureContext();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const lp = c.createBiquadFilter();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      lp.type = 'lowpass';
      lp.frequency.value = freq * 3;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.30);
      osc.connect(lp).connect(g).connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.34);
    },

    /** Magical 3-note sparkle for flower emote, seat arrival & highlights */
    sparkle(vol = 0.11, delay = 0) {
      const c = ensureContext();
      if (!c) return;
      const notes = [1567.98, 2093.0, 2637.02];
      notes.forEach((freq, i) => {
        const t0 = c.currentTime + delay + i * 0.055;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.24);
        osc.connect(g).connect(master);
        osc.start(t0);
        osc.stop(t0 + 0.26);
      });
    },

    /** Gentle chord chime for atmosphere mood switch & respectful bow */
    chime(freqs = [523.25, 659.25], vol = 0.14) {
      freqs.forEach((f, i) => kit.pluck(f, vol, i * 0.06));
    },

    /** Rhythmic crisp hand claps for clap emote */
    clap(count = 4, spacing = 0.22) {
      const c = ensureContext();
      if (!c) return;
      for (let i = 0; i < count; i++) {
        const t0 = c.currentTime + 0.14 + i * spacing;
        const n = makeNoise(c, 0.09);
        const bp = c.createBiquadFilter();
        const g = c.createGain();
        bp.type = 'bandpass';
        bp.frequency.value = 1200 + (i % 2) * 180;
        bp.Q.value = 1.6;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.18, t0 + 0.005);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.085);
        n.connect(bp).connect(g).connect(master);
        n.start(t0);
      }
    },

    /** Soft body thud for hops & landings */
    thud(vol = 0.24, delay = 0) {
      const c = ensureContext();
      if (!c) return;
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(98, t0);
      osc.frequency.exponentialRampToValueAtTime(46, t0 + 0.14);
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.18);
      osc.connect(g).connect(master);
      osc.start(t0);
      osc.stop(t0 + 0.20);
    },

    /** Plays the matching SFX cue for an emote action */
    playEmote(type) {
      if (type === 'wave') {
        kit.pluck(523.25, 0.20, 0.06);
        kit.pluck(659.25, 0.20, 0.18);
      } else if (type === 'bow') {
        kit.chime([440, 554.37, 659.25], 0.14);
      } else if (type === 'clap') {
        kit.clap(4, 0.22);
      } else if (type === 'flower') {
        kit.whoosh(0.22, 0.12, 0.08);
        kit.sparkle(0.13, 0.22);
        kit.thud(0.16, 0.42);
      }
    },

    /** Bright celebratory fanfare + applause through the bus limiter */
    playReward() {
      const c = ensureContext();
      if (!c) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      notes.forEach((freq, i) => kit.pluck(freq, 0.22, i * 0.13));
      kit.sparkle(0.12, 0.42);
      for (let i = 0; i < 8; i++) {
        const t0 = c.currentTime + 0.62 + i * 0.095;
        const n = makeNoise(c, 0.10);
        const bp = c.createBiquadFilter();
        const g = c.createGain();
        bp.type = 'bandpass';
        bp.frequency.value = 1100 + (i % 3) * 240;
        bp.Q.value = 1.4;
        g.gain.setValueAtTime(0.13, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.095);
        n.connect(bp).connect(g).connect(master);
        n.start(t0);
      }
    },

    suspend() {
      ctx?.suspend?.().catch(() => {});
    }
  };

  return kit;
}
