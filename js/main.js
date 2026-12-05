import { Game } from './core/Game.js';
import { InputController } from './systems/InputController.js';
import { AudioManager } from './systems/AudioManager.js';
import { HUD } from './ui/HUD.js';
import { Overlay } from './ui/Overlay.js';

const canvas = document.querySelector('#gameCanvas');
const hud = new HUD();
const overlay = new Overlay();
const audio = new AudioManager();

const game = new Game({ canvas, hud, overlay, audio });
new InputController(direction => game.move(direction));

document.querySelector('#restartBtn').addEventListener('click', () => {
  game.restart();
});

document.addEventListener('cyber:start', () => game.start());

game.loadLevel(0);

function animationLoop() {
  game.renderer.draw(game);
  requestAnimationFrame(animationLoop);
}

animationLoop();