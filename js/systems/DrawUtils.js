const TILE = 40;

export function drawWall(ctx, x, y) {
  const px = x * TILE;
  const py = y * TILE;

  ctx.save();

  ctx.fillStyle = '#10233e';
  ctx.fillRect(px + 1, py + 1, 38, 38);

  ctx.strokeStyle = '#087c9b';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(px + 4, py + 4, 32, 32);

  ctx.fillStyle = 'rgba(0,245,255,.13)';
  ctx.fillRect(px + 7, py + 7, 26, 2);

  ctx.fillStyle = '#00eaff';
  ctx.shadowColor = '#00eaff';
  ctx.shadowBlur = 8;
  ctx.fillRect(px + 5, py + 5, 3, 3);
  ctx.fillRect(px + 32, py + 32, 3, 3);

  ctx.restore();
}

export function drawCore(ctx, point, time = Date.now()) {
  const x = point.x * TILE + 20;
  const y = point.y * TILE + 20;
  const pulse = 1 + Math.sin(time / 160) * .16;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(time / 900);
  ctx.scale(pulse, pulse);

  ctx.shadowColor = '#6dff9a';
  ctx.shadowBlur = 25;
  ctx.fillStyle = '#6dff9a';

  ctx.beginPath();
  ctx.moveTo(0, -11);
  ctx.lineTo(11, 0);
  ctx.lineTo(0, 11);
  ctx.lineTo(-11, 0);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawExit(ctx, point, unlocked = false) {
  const x = point.x * TILE + 20;
  const y = point.y * TILE + 20;
  const time = Date.now();
  const radius = 13 + Math.sin(time / 220) * 2;

  ctx.save();
  ctx.translate(x, y);

  ctx.strokeStyle = unlocked ? '#a855f7' : '#52617a';
  ctx.shadowColor = unlocked ? '#a855f7' : '#52617a';
  ctx.shadowBlur = unlocked ? 24 : 5;
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.rotate(-time / 700);
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0.5, Math.PI * 1.7);
  ctx.stroke();

  ctx.restore();
}

export function drawPlayer(ctx, player, time = Date.now()) {
  const x = player.x * TILE + 20;
  const y = player.y * TILE + 20;
  const bob = Math.sin(time / 130) * 1.5;

  ctx.save();
  ctx.translate(x, y + bob);

  ctx.shadowColor = '#00f5ff';
  ctx.shadowBlur = 23;

  ctx.fillStyle = '#00f5ff';
  ctx.beginPath();
  ctx.roundRect(-11, -11, 22, 22, 6);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#06243a';
  ctx.fillRect(-6, -5, 12, 10);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-3, -3, 6, 3);

  ctx.restore();
}

export function drawGuard(ctx, guard, time = Date.now()) {
  const x = guard.x * TILE + 20;
  const y = guard.y * TILE + 20;
  const pulse = 1 + Math.sin(time / 120) * .12;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  ctx.fillStyle = 'rgba(255,56,107,.13)';
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = '#ff386b';
  ctx.shadowBlur = 22;
  ctx.fillStyle = '#ff386b';

  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#280615';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}