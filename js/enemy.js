import { angleTo, distance, rand } from './utils.js';
import { collideCircleWithMap, lineBlocked } from './collision.js';

export const ENEMY_TYPES = {
  scout: { hp: 1, speed: 116, color: '#e85d75', cooldown: 1.05, score: 100, range: 350 },
  soldier: { hp: 2, speed: 82, color: '#f7b267', cooldown: 1.35, score: 180, range: 390 },
  heavy: { hp: 4, speed: 52, color: '#8ecae6', cooldown: 1.75, score: 320, range: 420 },
};

export class Enemy {
  constructor(type, x, y, difficulty) {
    this.kind = 'enemy';
    this.type = type;
    this.stats = ENEMY_TYPES[type] || ENEMY_TYPES.soldier;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 14;
    this.hp = this.stats.hp;
    this.bodyAngle = rand(0, Math.PI * 2);
    this.turretAngle = this.bodyAngle;
    this.cooldown = rand(0.4, 1.4);
    this.patrolAngle = this.bodyAngle;
    this.rethink = rand(0.4, 1.2);
    this.difficulty = difficulty;
    this.dead = false;
  }

  update(dt, game) {
    const player = game.player;
    const canSeePlayer = distance(this.x, this.y, player.x, player.y) < this.stats.range + this.difficulty * 16 &&
      !lineBlocked(game.level, this.x, this.y, player.x, player.y);

    this.rethink -= dt;
    if (!canSeePlayer && this.rethink <= 0) {
      this.rethink = rand(0.5, 1.4);
      this.patrolAngle += rand(-1.3, 1.3);
    }

    const desiredAngle = canSeePlayer ? angleTo(this.x, this.y, player.x, player.y) : this.patrolAngle;
    this.bodyAngle = desiredAngle;
    this.vx += Math.cos(desiredAngle) * this.stats.speed * dt * 3.1;
    this.vy += Math.sin(desiredAngle) * this.stats.speed * dt * 3.1;
    this.vx *= Math.pow(0.16, dt);
    this.vy *= Math.pow(0.16, dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    collideCircleWithMap(this, game.level);

    this.turretAngle = canSeePlayer ? angleTo(this.x, this.y, player.x, player.y) : this.bodyAngle;
    this.cooldown = Math.max(0, this.cooldown - dt);
    if (canSeePlayer && this.cooldown === 0) {
      this.cooldown = this.stats.cooldown / (0.85 + this.difficulty * 0.04);
      game.shoot(this, this.turretAngle);
    }
  }

  damage(amount, game) {
    this.hp -= amount;
    game.audio.hit();
    game.impact(this.x, this.y);
    if (this.hp <= 0) {
      this.dead = true;
      game.score += this.stats.score;
      game.explosion(this.x, this.y);
    }
  }
}
