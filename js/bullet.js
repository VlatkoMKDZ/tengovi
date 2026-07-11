import { Pool } from './utils.js';
import { isSolidTile } from './collision.js';

export class Bullet {
  constructor() {
    this.active = false;
  }

  spawn(x, y, angle, owner) {
    this.active = true;
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
    this.vx = Math.cos(angle) * 540;
    this.vy = Math.sin(angle) * 540;
    this.radius = 4;
    this.life = 1.4;
    this.owner = owner;
    this.damage = owner && owner.kind === 'player' ? 1 : 1;
  }

  update(dt, game) {
    if (!this.active) return;

    this.prevX = this.x;
    this.prevY = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;

    if (this.life <= 0 || isSolidTile(game.level, this.x, this.y)) {
      this.active = false;
      game.impact(this.x, this.y);
    }
  }
}

export function makeBulletPool() {
  return new Pool(() => new Bullet(), 128);
}
