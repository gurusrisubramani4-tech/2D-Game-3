export class Guard {
  constructor(route) {
    this.route = route.map(([x, y]) => ({ x, y }));
    this.step = 0;

    this.x = this.route[0].x;
    this.y = this.route[0].y;
    this.next = this.route[1] || this.route[0];
  }

  advance() {
    this.step = (this.step + 1) % this.route.length;

    this.x = this.route[this.step].x;
    this.y = this.route[this.step].y;

    this.next = this.route[(this.step + 1) % this.route.length];
  }
}