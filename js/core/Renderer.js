import {
  drawWall,
  drawCore,
  drawExit,
  drawPlayer,
  drawGuard
} from '../systems/DrawUtils.js';

const TILE = 40;
const COLS = 18;
const ROWS = 12;

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  draw(game) {
    const ctx = this.ctx;
    const time = Date.now();

    ctx.clearRect(0, 0, 720, 480);

    const bg = ctx.createLinearGradient(0, 0, 720, 480);
    bg.addColorStop(0, '#07162a');
    bg.addColorStop(1, '#08091b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 480);

    // Digital grid
    ctx.strokeStyle = 'rgba(0,245,255,.09)';
    ctx.lineWidth = 1;

    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath();
      ctx.moveTo(x * TILE, 0);
      ctx.lineTo(x * TILE, 480);
      ctx.stroke();
    }

    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * TILE);
      ctx.lineTo(720, y * TILE);
      ctx.stroke();
    }

    // Maze walls
    game.map.forEach((row, y) => {
      row.forEach((cell, x) => {
        if (cell === '#') drawWall(ctx, x, y);
      });
    });

    // Decorative scan line
    const scanY = (time / 18) % 480;
    const scan = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
    scan.addColorStop(0, 'rgba(0,245,255,0)');
    scan.addColorStop(.5, 'rgba(0,245,255,.08)');
    scan.addColorStop(1, 'rgba(0,245,255,0)');
    ctx.fillStyle = scan;
    ctx.fillRect(0, scanY - 20, 720, 40);

    drawExit(ctx, game.exit, game.state.dataCollected);

    if (!game.state.dataCollected) {
      drawCore(ctx, game.data, time);
    }

    game.guards.forEach(guard => {
      drawGuard(ctx, guard, time);
    });

    drawPlayer(ctx, game.player, time);

    // Canvas border glow
    ctx.strokeStyle = 'rgba(0,245,255,.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 718, 478);
  }
}