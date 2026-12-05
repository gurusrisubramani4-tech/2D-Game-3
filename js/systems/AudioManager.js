export class AudioManager {
  constructor() {
    this.context = null;
  }

  init() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    if (!this.context) this.context = new AudioContext();

    if (this.context.state === 'suspended') {
      this.context.resume();
    }

    return this.context;
  }

  tone(frequency, duration = 0.1, type = 'sine', volume = 0.045) {
    const context = this.init();
    if (!context) return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + duration);
  }

  start() {
    this.tone(420, .12);
    setTimeout(() => this.tone(680, .15), 100);
  }

  move() {
    this.tone(300, .045, 'square', .018);
  }

  blocked() {
    this.tone(120, .08, 'square', .025);
  }

  collect() {
    this.tone(650, .12);
    setTimeout(() => this.tone(900, .16), 110);
    setTimeout(() => this.tone(1200, .2), 220);
  }

  win() {
    this.tone(550, .18);
    setTimeout(() => this.tone(750, .18), 160);
    setTimeout(() => this.tone(1000, .3), 320);
  }

  fail() {
    this.tone(180, .35, 'sawtooth', .06);
    setTimeout(() => this.tone(90, .4, 'sawtooth', .04), 180);
  }
}