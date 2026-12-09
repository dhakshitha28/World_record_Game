// Procedural Web Audio API sound synthesizer (zero external audio dependencies)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.45;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  _ensureCtx() {
    if (!this.enabled) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.12, type = 'sine', gainScale = 0.25) {
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const peak = Math.max(0.001, this.volume * gainScale);
    gain.gain.setValueAtTime(peak, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playClick() {
    this.playTone(620, 0.06, 'triangle', 0.18);
  }

  playJolt() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.28);
    gain.gain.setValueAtTime(this.volume * 0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playCyanPass() {
    this.playTone(523.25, 0.1, 'sine', 0.2);
    setTimeout(() => this.playTone(783.99, 0.14, 'sine', 0.2), 65);
  }

  playAmberWarn() {
    this.playTone(330, 0.14, 'triangle', 0.22);
  }

  playDangerHit() {
    this.playTone(130, 0.22, 'square', 0.32);
    setTimeout(() => this.playTone(95, 0.22, 'sawtooth', 0.28), 80);
  }

  playPhaseShift() {
    this.playTone(440, 0.08, 'sine', 0.1);
  }

  playLevelComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.22, 'triangle', 0.25), idx * 95);
    });
  }

  playGameOver() {
    const notes = [330, 261.63, 196, 130.81];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.24, 'sawtooth', 0.24), idx * 110);
    });
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
