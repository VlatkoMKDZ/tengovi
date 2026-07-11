import { angleTo, clamp } from './utils.js';
import { collideCircleWithMap } from './collision.js';

export class Player {
  constructor() {
    this.kind = 'player';
    this.radius = 14;
    this.maxHp = 5;
    this.lives = 3;
    this.reset(80, 80);
  }

  reset(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.bodyAngle = 0;
    this.turretAngle = 0;
    this.hp = this.maxHp;
    this.invulnerable = 0.9;
    this.cooldown = 0;
    this.trackTime = 0;
  }

  update(dt, game) {
    const axis = game.input.axis();
    const acceleration = 280;
    const maxSpeed = 165;

    if (axis.active) {
      this.vx += axis.x * acceleration * dt;
      this.vy += axis.y * acceleration * dt;
      this.bodyAngle = Math.atan2(this.vy, this.vx);
    }

    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSpeed) {
      this.vx = (this.vx / speed) * maxSpeed;
      this.vy = (this.vy / speed) * maxSpeed;
    }

    this.vx *= Math.pow(0.08, dt);
    this.vy *= Math.pow(0.08, dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    collideCircleWithMap(this, game.level);

    const aim = game.input.aimWorld(game.camera);
    this.turretAngle = angleTo(this.x, this.y, aim.x, aim.y);
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.invulnerable = Math.max(0, this.invulnerable - dt);
    this.trackTime += speed * dt;

    if (game.input.isFiring() && this.cooldown === 0) {
      this.cooldown = 0.32;
      game.shoot(this, this.turretAngle);
    }
  }

  damage(amount, game) {
    if (this.invulnerable > 0 || game.state !== 'play') return;
    this.hp = clamp(this.hp - amount, 0, this.maxHp);
    this.invulnerable = 0.32;
    game.audio.hit();
    game.camera.addShake(4);

    if (this.hp <= 0) {
      this.lives -= 1;
      game.explosion(this.x, this.y);
      if (this.lives > 0) this.reset(game.level.playerSpawn.x, game.level.playerSpawn.y);
      else game.setState('gameover');
    }
  }
}
