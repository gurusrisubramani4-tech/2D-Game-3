export class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.previousX = x;
    this.previousY = y;
  }

  move(x, y) {
    this.previousX = this.x;
    this.previousY = this.y;
    this.x = x;
    this.y = y;
  }
}