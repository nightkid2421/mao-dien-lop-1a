// Authentic Vietnamese school drum synthesis using Web Audio API
export class SchoolDrum {
  constructor() {
    this.audioContext = null;
    this.generation = 0;
  }

  getContext() {
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return null;
    this.audioContext ??= new Audio();
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume().catch(() => {});
    }
    return this.audioContext;
  }

  // Synthesizes a deep, resonant Vietnamese school drum strike ("TÙNG!")
  playSingleBeat(atTime = 0, volume = 0.8) {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = atTime || ctx.currentTime;

    // Membrane fundamental pitch drop (115Hz -> 58Hz)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(54, now + 0.35);

    // Initial sharp attack transient (mallet strike on cowhide)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(68, now);
    subOsc.frequency.exponentialRampToValueAtTime(42, now + 0.6);

    // Warm body resonance filter
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 0.5);

    // Strike noise burst (da trống & dùi gỗ)
    const bufferSize = Math.floor(ctx.sampleRate * 0.04);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(volume * 0.4, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    // Main envelope
    oscGain.gain.setValueAtTime(0, now);
    oscGain.gain.linearRampToValueAtTime(volume, now + 0.006);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

    subGain.gain.setValueAtTime(0, now);
    subGain.gain.linearRampToValueAtTime(volume * 0.9, now + 0.008);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);

    // Connections
    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(oscGain);
    noise.connect(noiseGain);

    oscGain.connect(ctx.destination);
    subGain.connect(ctx.destination);
    noiseGain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    noise.start(now);

    osc.stop(now + 0.9);
    subOsc.stop(now + 1.0);
    noise.stop(now + 0.05);
  }

  // Plays a cadence (e.g. 3 classic drum beats "Tùng... Tùng... Tùng!")
  playCadence(count = 3, intervalSeconds = 0.55, onBeat = () => {}) {
    const ctx = this.getContext();
    if (!ctx) return;
    const currentGen = ++this.generation;
    for (let i = 0; i < count; i++) {
      const scheduledTime = ctx.currentTime + i * intervalSeconds + 0.02;
      this.playSingleBeat(scheduledTime, i === count - 1 ? 0.95 : 0.75);
      setTimeout(() => {
        if (this.generation === currentGen) onBeat(i + 1, count);
      }, i * intervalSeconds * 1000);
    }
  }
}

