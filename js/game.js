import { Camera } from './camera.js';
import { Level } from './level.js';
import { Player } from './player.js';
import { Enemy } from './enemy.js';
import { makeBulletPool } from './bullet.js';
import { Particles } from './particles.js';
import { distance } from './utils.js';

export class Game {
  constructor(canvas, input, audio, storage, ui) {
    this.canvas = canvas;
    this.input = input;
    this.audio = audio;
    this.storage = storage;
    this.ui = ui;
    this.camera = new Camera(canvas.width, canvas.height);
    this.bullets = { pool: makeBulletPool() };
    this.particles = new Particles();
    this.player = new Player();
    this.levelNumber = 1;
    this.level = new Level(this.levelNumber);
    this.enemies = [];
    this.score = 0;
    this.state = 'title';
    this.bindMenuKeys();
  }

  bindMenuKeys() {
    window.addEventListener('keydown', (event) => {
      if (event.code === 'Enter') {
        this.audio.menu();
        if (this.state === 'title' || this.state === 'gameover' || this.state === 'victory') this.newGame();
        else if (this.state === 'pause') this.state = 'play';
      }

      if (event.code === 'Escape') {
        if (this.state === 'play') this.state = 'pause';
        else if (this.state === 'pause') this.state = 'play';
      }

      if (event.code === 'KeyS') this.storage.toggleSetting('sound');
      if (event.code === 'KeyM') this.storage.toggleSetting('music');
      if (event.code === 'KeyF') this.toggleFullscreen();
    });
  }

  toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }

  newGame() {
    this.score = 0;
    this.levelNumber = 1;
    this.player.lives = 3;
    this.loadLevel();
  }

  loadLevel() {
    this.level = new Level(this.levelNumber);
    this.player.reset(this.level.playerSpawn.x, this.level.playerSpawn.y);
    this.enemies = [];
    this.bullets.pool.clear();
    this.particles.pool.clear();

    const enemyCount = 4 + this.levelNumber * 2;
    const types = ['scout', 'soldier', 'heavy'];
    for (let i = 0; i < enemyCount; i += 1) {
      const spawn = this.level.enemySpawns[i % this.level.enemySpawns.length];
      const typeIndex = Math.min(2, Math.floor((i + this.levelNumber * 0.5) % 3));
      this.enemies.push(new Enemy(types[typeIndex], spawn.x, spawn.y, this.levelNumber));
    }

    this.camera.follow(this.player, this.level);
    this.state = 'play';
  }

  setState(state) {
    if (this.state === state) return;
    this.state = state;
    this.storage.setHighScore(this.score);
    if (state === 'victory') this.audio.victory();
    if (state === 'gameover') this.audio.gameOver();
  }

  shoot(owner, angle) {
    const bullet = this.bullets.pool.get();
    bullet.spawn(owner.x + Math.cos(angle) * 23, owner.y + Math.sin(angle) * 23, angle, owner);
    this.audio.shoot();
    this.particles.burst(bullet.x, bullet.y, '#fff3a3', 4, 0.4, 0.6);
  }

  impact(x, y) {
    this.particles.burst(x, y, '#cbd5e1', 7, 0.6, 0.7);
  }

  explosion(x, y) {
    this.audio.explode();
    this.camera.addShake(10);
    this.particles.burst(x, y, '#ffcf5a', 35, 1.5, 1.1);
    this.particles.burst(x, y, '#586069', 24, 0.9, 1.4);
  }

  update(dt) {
    this.ui.fps = Math.round(1 / Math.max(0.001, dt));
    this.particles.update(dt);

    if (this.state !== 'play') return;

    this.player.update(dt, this);
    this.enemies.forEach((enemy) => enemy.update(dt, this));
    this.bullets.pool.forEachActive((bullet) => bullet.update(dt, this));
    this.handleBulletHits();
    this.enemies = this.enemies.filter((enemy) => !enemy.dead);
    this.camera.follow(this.player, this.level);

    if (this.enemies.length === 0) {
      if (this.levelNumber >= 10) this.setState('victory');
      else {
        this.levelNumber += 1;
        this.loadLevel();
      }
    }
  }

  handleBulletHits() {
    this.bullets.pool.forEachActive((bullet) => {
      if (bullet.owner === this.player) {
        for (let i = 0; i < this.enemies.length; i += 1) {
          const enemy = this.enemies[i];
          if (!enemy.dead && distance(bullet.x, bullet.y, enemy.x, enemy.y) < bullet.radius + enemy.radius) {
            bullet.active = false;
            enemy.damage(bullet.damage, this);
            break;
          }
        }
      } else if (distance(bullet.x, bullet.y, this.player.x, this.player.y) < bullet.radius + this.player.radius) {
        bullet.active = false;
        this.player.damage(bullet.damage, this);
      }
    });
  }
}
