import { drawWall, drawCore, drawExit, drawPlayer, drawGuard } from '../systems/DrawUtils.js';
const TILE=40,COLS=18,ROWS=12;
export class Renderer {
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');}
  draw(game){
    const c=this.ctx;c.clearRect(0,0,this.canvas.width,this.canvas.height);c.fillStyle='#080f1c';c.fillRect(0,0,720,480);
    c.strokeStyle='rgba(54,91,125,.12)';
    for(let x=0;x<=COLS;x++){c.beginPath();c.moveTo(x*TILE,0);c.lineTo(x*TILE,480);c.stroke();}
    for(let y=0;y<=ROWS;y++){c.beginPath();c.moveTo(0,y*TILE);c.lineTo(720,y*TILE);c.stroke();}
    game.map.forEach((row,y)=>row.forEach((v,x)=>{if(v==='#')drawWall(c,x,y);}));
    drawExit(c,game.exit);
    if(!game.state.dataCollected)drawCore(c,game.data);
    if(game.state.level===1)game.guards.forEach(g=>{c.fillStyle='rgba(255,79,136,.075)';c.fillRect(g.next.x*TILE+3,g.next.y*TILE+3,34,34);});
    game.guards.forEach(g=>drawGuard(c,g));drawPlayer(c,game.player);
  }
}
