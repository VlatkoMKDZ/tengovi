import { Pool, rand } from './utils.js';

class Particle {
  constructor() {
    this.active = false;
  }

  spawn(x, y, color, power, lifeScale = 1) {
    const angle = rand(0, Math.PI * 2);
    const speed = rand(20, 120) * power;
    this.active = true;
    this.x = x;
    this.y = y;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = rand(0.25, 0.8) * lifeScale;
    this.maxLife = this.life;
    this.color = color;
    this.size = rand(2, 6);
  }

  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vx *= Math.pow(0.04, dt);
    this.vy *= Math.pow(0.04, dt);
    this.life -= dt;
    if (this.life <= 0) this.active = false;
  }
}

export class Particles {
  constructor() {
    this.pool = new Pool(() => new Particle(), 260);
  }

  burst(x, y, color, count, power = 1, lifeScale = 1) {
    for (let i = 0; i < count; i += 1) this.pool.get().spawn(x, y, color, power, lifeScale);
  }

  update(dt) {
    this.pool.forEachActive((particle) => particle.update(dt));
  }
}
