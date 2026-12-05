import { LEVELS } from '../levels/levelData.js';
import { Renderer } from './Renderer.js';
import { Player } from '../entities/Player.js';
import { Guard } from '../entities/Guard.js';
import { CollisionSystem } from '../systems/CollisionSystem.js';
import { Timer } from '../systems/Timer.js';

export class Game {
  constructor({canvas,hud,overlay,audio}) {
    this.canvas=canvas; this.hud=hud; this.overlay=overlay; this.audio=audio;
    this.renderer=new Renderer(canvas); this.collision=new CollisionSystem();
    this.timer=new Timer(()=>{this.state.seconds++;this.hud.update(this.state);});
    this.state={level:0,score:0,seconds:0,started:false,ended:false,dataCollected:false,alert:'LOW'};
  }
  loadLevel(index) {
    this.state.level=index; this.state.seconds=0; this.state.started=false; this.state.ended=false; this.state.dataCollected=false; this.state.alert='LOW';
    const def=LEVELS[index]; this.map=def.map.map(r=>r.split(''));
    this.player=new Player(def.start.x,def.start.y);
    this.data={...def.data}; this.exit={...def.exit};
    this.guards=def.guards.map(g=>new Guard(g.route));
    this.moves=0; this.hud.setLevel(def.name,index); this.hud.setTip(def.tip);
    this.overlay.show('INCOMING TRANSMISSION',index===0?'Ready to jack in?':'Countermeasure grid','Collect the data core, avoid detection programs and reach extraction.','START MISSION');
    this.hud.update(this.state); this.renderer.draw(this);
  }
  start(){if(this.state.started&&!this.state.ended)return;this.state.started=true;this.overlay.hide();this.timer.start();}
  move({x,y}) {
    if(!this.state.started||this.state.ended)return;
    const nx=this.player.x+x,ny=this.player.y+y;
    if(this.map[ny]?.[nx]==='#')return;
    this.player.move(nx,ny);this.moves++;this.state.score+=5;
    if(this.data&&!this.state.dataCollected&&this.collision.same(this.player,this.data)){
      this.state.dataCollected=true;this.state.score+=150;this.hud.setObjective('OBJECTIVE: REACH EXTRACTION');this.hud.setTip('Data secured','Core acquired. Reach the violet extraction portal.');this.audio.collect();
    }
    if(this.guards.some(g=>this.collision.same(g,this.player))){this.finish(false);return;}
    if(this.state.dataCollected&&this.collision.same(this.player,this.exit)){this.finish(true);return;}
    if(this.moves%2===0){this.guards.forEach(g=>g.advance());if(this.guards.some(g=>this.collision.same(g,this.player))){this.finish(false);return;}}
    const near=this.guards.some(g=>Math.abs(g.x-this.player.x)+Math.abs(g.y-this.player.y)<=2);
    this.state.alert=near?'HIGH':'LOW';this.renderer.draw(this);this.hud.update(this.state);
  }
  finish(win){
    this.state.ended=true;this.state.started=false;this.timer.stop();
    if(win){
      this.state.score+=Math.max(100,500-this.state.seconds*3);this.audio.win();
      if(this.state.level===0)this.overlay.show('SECTOR CLEARED','Training complete','Good work, runner. The countermeasure grid is live.','ENTER LEVEL 02',()=>this.loadLevel(1));
      else this.overlay.show('ALL SYSTEMS BREACHED','Mission accomplished!','You escaped both sectors. Final score: '+this.state.score,'PLAY AGAIN',()=>{this.state.score=0;this.loadLevel(0);});
    }else{this.audio.fail();this.overlay.show('DETECTION ALERT','You were traced','A detection program intercepted your signal. Retry this sector.','RETRY LEVEL',()=>this.loadLevel(this.state.level));}
    this.hud.update(this.state);
  }
  restart(){this.timer.stop();this.loadLevel(this.state.level);}
}
