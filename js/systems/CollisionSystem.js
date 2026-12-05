export class CollisionSystem {
  same(a, b) {
    return Boolean(a && b && a.x === b.x && a.y === b.y);
  }

  blocked(map, x, y) {
    return !map[y] || map[y][x] === '#';
  }

  distance(a, b) {
    return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  }
}