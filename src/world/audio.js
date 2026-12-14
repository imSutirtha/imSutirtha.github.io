/**
 * ============================================================================
 * REFINED DUSK SOUND ENGINE (WEB AUDIO API · MUTED BY DEFAULT)
 * ============================================================================
 * Soft melodic chimes & gentle feedback tones with zero autoplay.
 */

class WorldSoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.isMuted = true;
    this.bgmTimer = null;
    this.step = 0;
    this.notes = [392.0, 493.88, 587.33, 739.99, 587.33, 493.88, 440.0, 523.25];
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.isMuted ? 0 : 0.08;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return true;
  }

  tone(freq, dur = 0.14, type = "triangle", vol = 0.24) {
    if (this.isMuted || !this.ensure()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + dur);
  }

  playChime() { this.tone(659.25, 0.18, "sine", 0.22); setTimeout(() => this.tone(880, 0.22, "sine", 0.18), 70); }
  playPat() { this.tone(523.25, 0.12, "triangle", 0.2); setTimeout(() => this.tone(783.99, 0.18, "triangle", 0.18), 80); }
  playDance() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
      setTimeout(() => this.tone(n, 0.22, "triangle", 0.2), idx * 75);
    });
  }
  playMount() { this.tone(196.0, 0.16, "sawtooth", 0.12); setTimeout(() => this.tone(261.63, 0.14, "triangle", 0.15), 90); }
  playStep() { this.tone(220, 0.04, "sine", 0.06); }
  playTypeTick(isReply = false) {
    const pitch = (isReply ? 560 : 710) + Math.random() * 65;
    this.tone(pitch, 0.024, "triangle", 0.08);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.ensure()) {
      this.master.gain.setTargetAtTime(this.isMuted ? 0 : 0.08, this.ctx.currentTime, 0.04);
    }
    if (!this.isMuted && !this.bgmTimer) {
      this.bgmTimer = setInterval(() => {
        if (this.isMuted || document.hidden) return;
        this.tone(this.notes[this.step % this.notes.length], 0.45, "sine", 0.14);
        this.step += 1;
      }, 680);
    }
    return this.isMuted;
  }
}

export const worldSound = new WorldSoundEngine();
