export class Timer {
  constructor(onTick) {
    this.onTick = onTick;
    this.id = null;
  }

  start() {
    this.stop();
    this.id = setInterval(() => {
      this.onTick();
    }, 1000);
  }

  stop() {
    if (this.id !== null) {
      clearInterval(this.id);
      this.id = null;
    }
  }
}