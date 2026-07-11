export const TAU = Math.PI * 2;

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

export function rand(min, max) {
  return min + Math.random() * (max - min);
}

export function randi(min, max) {
  return Math.floor(rand(min, max + 1));
}

export function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

export function angleTo(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1);
}

export function rectsOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class Pool {
  constructor(factory, initialSize) {
    this.factory = factory;
    this.items = Array.from({ length: initialSize }, factory);
  }

  get() {
    let item = this.items.find((entry) => !entry.active);
    if (!item) {
      item = this.factory();
      this.items.push(item);
    }
    item.active = true;
    return item;
  }

  forEachActive(callback) {
    for (let i = 0; i < this.items.length; i += 1) {
      if (this.items[i].active) callback(this.items[i]);
    }
  }

  clear() {
    this.items.forEach((item) => {
      item.active = false;
    });
  }
}
