import { Input } from './input.js';
import { AudioSystem } from './audio.js';
import { Storage } from './storage.js';
import { Renderer } from './renderer.js';
import { UI } from './ui.js';
import { Game } from './game.js';

const canvas = document.getElementById('game');
const storage = new Storage();
const input = new Input(canvas);
const audio = new AudioSystem(storage);
const ui = new UI(storage);
const game = new Game(canvas, input, audio, storage, ui);
const renderer = new Renderer(canvas);

let lastTime = performance.now();

function frame(now) {
  const dt = Math.min(0.033, (now - lastTime) / 1000 || 0.016);
  lastTime = now;
  game.update(dt);
  renderer.render(game);
  window.requestAnimationFrame(frame);
}

window.requestAnimationFrame(frame);
