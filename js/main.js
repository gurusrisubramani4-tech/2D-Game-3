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
const input = new InputController(direction => game.move(direction));

document.addEventListener('cyber:start', () => game.start());
document.querySelector('#restartBtn').addEventListener('click', () => game.restart());
game.loadLevel(0);
hud.update(game.state);
