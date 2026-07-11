export class AudioSystem {
  constructor(storage) {
    this.storage = storage;
    this.context = null;
  }

  init() {
    if (!this.context) this.context = new (window.AudioContext || window.webkitAudioContext)();
    if (this.context.state === 'suspended') this.context.resume();
  }

  tone(frequency, duration, type, volume, slide = 0) {
    if (!this.storage.data.settings.sound) return;
    this.init();
    const now = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (slide !== 0) osc.frequency.exponentialRampToValueAtTime(Math.max(20, frequency + slide), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain).connect(this.context.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  shoot() { this.tone(300, 0.08, 'square', 0.06, -130); }
  hit() { this.tone(150, 0.08, 'sawtooth', 0.06, -60); }
  explode() { this.tone(75, 0.28, 'sawtooth', 0.11, -45); }
  menu() { this.tone(540, 0.07, 'triangle', 0.05, 90); }
  victory() { [420, 560, 700, 840].forEach((f, i) => window.setTimeout(() => this.tone(f, 0.12, 'square', 0.06), i * 90)); }
  gameOver() { [220, 170, 120].forEach((f, i) => window.setTimeout(() => this.tone(f, 0.2, 'sawtooth', 0.07), i * 130)); }
}
