import { LEVELS } from '../levels/levelData.js';
import { Renderer } from './Renderer.js';
import { Player } from '../entities/Player.js';
import { Guard } from '../entities/Guard.js';
import { CollisionSystem } from '../systems/CollisionSystem.js';
import { Timer } from '../systems/Timer.js';

export class Game {
  constructor({ canvas, hud, overlay, audio }) {
    this.canvas = canvas;
    this.hud = hud;
    this.overlay = overlay;
    this.audio = audio;

    this.renderer = new Renderer(canvas);
    this.collision = new CollisionSystem();

    this.state = {
      level: 0,
      score: 0,
      seconds: 0,
      started: false,
      ended: false,
      dataCollected: false,
      alert: 'LOW'
    };

    this.timer = new Timer(() => {
      this.state.seconds++;
      this.hud.update(this.state);
    });
  }

  loadLevel(index) {
    this.timer.stop();

    this.state.level = index;
    this.state.seconds = 0;
    this.state.started = false;
    this.state.ended = false;
    this.state.dataCollected = false;
    this.state.alert = 'LOW';

    const level = LEVELS[index];

    this.map = level.map.map(row => row.split(''));
    this.player = new Player(level.start.x, level.start.y);
    this.data = { ...level.data };
    this.exit = { ...level.exit };
    this.guards = level.guards.map(item => new Guard(item.route));

    this.moves = 0;

    this.hud.setLevel(level.name, index);
    this.hud.setTip('MISSION INTEL', level.tip);
    this.hud.setObjective('OBJECTIVE: LOCATE DATA CORE');
    this.hud.update(this.state);

    this.overlay.show(
      'INCOMING TRANSMISSION',
      index === 0 ? 'WELCOME, RUNNER.' : 'SECURITY LEVEL 02',
      'Collect the encrypted data. Avoid the security AI and reach the extraction gate.',
      'INITIALIZE MISSION'
    );
  }

  start() {
    if (this.state.ended) return;
    this.state.started = true;
    this.overlay.hide();
    this.timer.start();
    this.audio.start();
    this.hud.update(this.state);
  }

  move(direction) {
    if (!this.state.started || this.state.ended) return;

    const nx = this.player.x + direction.x;
    const ny = this.player.y + direction.y;

    if (this.collision.blocked(this.map, nx, ny)) {
      this.audio.blocked();
      return;
    }

    this.player.move(nx, ny);
    this.moves++;
    this.state.score += 5;
    this.audio.move();

    if (!this.state.dataCollected && this.collision.same(this.player, this.data)) {
      this.state.dataCollected = true;
      this.state.score += 250;
      this.audio.collect();
      this.hud.setObjective('OBJECTIVE: REACH EXTRACTION');
      this.hud.setTip('DATA ACQUIRED', 'Encrypted data secured. Reach the purple extraction gate.');
    }

    if (this.guards.some(guard => this.collision.same(guard, this.player))) {
      this.finish(false);
      return;
    }

    if (this.state.dataCollected && this.collision.same(this.player, this.exit)) {
      this.finish(true);
      return;
    }

    if (this.moves % 2 === 0) {
      this.guards.forEach(guard => guard.advance());

      if (this.guards.some(guard => this.collision.same(guard, this.player))) {
        this.finish(false);
        return;
      }
    }

    const danger = this.guards.some(guard => {
      const distance = Math.abs(guard.x - this.player.x) + Math.abs(guard.y - this.player.y);
      return distance <= 3;
    });

    this.state.alert = danger ? 'HIGH' : 'LOW';
    this.hud.update(this.state);
  }

  finish(won) {
    this.state.ended = true;
    this.state.started = false;
    this.timer.stop();

    if (won) {
      this.state.score += Math.max(100, 500 - this.state.seconds * 3);
      this.audio.win();

      if (this.state.level === 0) {
        this.overlay.show(
          'SECTOR 01 CLEARED',
          'FIREWALL BREACHED!',
          'Training sector completed. A harder security grid is waiting.',
          'ENTER LEVEL 02',
          () => this.loadLevel(1)
        );
      } else {
        this.overlay.show(
          'MISSION COMPLETE',
          'SYSTEM BREACHED!',
          `Both sectors cleared. Final score: ${this.state.score}`,
          'PLAY AGAIN',
          () => {
            this.state.score = 0;
            this.loadLevel(0);
          }
        );
      }
    } else {
      this.audio.fail();
      this.overlay.show(
        'SECURITY BREACH',
        'YOU WERE DETECTED!',
        'The security AI intercepted your signal. Try a different route.',
        'RETRY SECTOR',
        () => this.loadLevel(this.state.level)
      );
    }

    this.hud.update(this.state);
  }

  restart() {
    this.loadLevel(this.state.level);
  }
}