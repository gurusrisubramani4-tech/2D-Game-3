export class CollisionSystem {
  same(a,b){return Boolean(a&&b&&a.x===b.x&&a.y===b.y);}
  blocked(map,x,y){return !map[y]||map[y][x]==='#';}
}
