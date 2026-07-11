import { clamp, rand } from './utils.js';

export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
    this.shake = 0;
  }

  follow(target, level) {
    this.x = clamp(target.x - this.width / 2, 0, Math.max(0, level.width - this.width));
    this.y = clamp(target.y - this.height / 2, 0, Math.max(0, level.height - this.height));

    if (this.shake > 0.05) {
      this.x += rand(-this.shake, this.shake);
      this.y += rand(-this.shake, this.shake);
      this.shake *= 0.84;
    } else {
      this.shake = 0;
    }
  }

  addShake(amount) {
    this.shake = Math.max(this.shake, amount);
  }
}
