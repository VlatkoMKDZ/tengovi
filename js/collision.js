import { rectsOverlap } from './utils.js';

export const TILE = {
  EMPTY: 0,
  BRICK: 1,
  STEEL: 2,
  TREE: 3,
  WATER: 4,
  CRATE: 5,
};

export const SOLID_TILES = new Set([TILE.BRICK, TILE.STEEL, TILE.WATER, TILE.CRATE]);

export function tileAt(level, x, y) {
  const col = Math.floor(x / level.tileSize);
  const row = Math.floor(y / level.tileSize);
  if (row < 0 || row >= level.rows || col < 0 || col >= level.cols) return TILE.STEEL;
  return level.tiles[row][col];
}

export function isSolidTile(level, x, y) {
  return SOLID_TILES.has(tileAt(level, x, y));
}

export function collideCircleWithMap(entity, level) {
  const bounds = { x: entity.x - entity.radius, y: entity.y - entity.radius, w: entity.radius * 2, h: entity.radius * 2 };

  for (let i = 0; i < level.solids.length; i += 1) {
    const tile = level.solids[i];
    if (!rectsOverlap(bounds, tile)) continue;

    const overlapX = Math.min(bounds.x + bounds.w - tile.x, tile.x + tile.w - bounds.x);
    const overlapY = Math.min(bounds.y + bounds.h - tile.y, tile.y + tile.h - bounds.y);

    if (overlapX < overlapY) {
      entity.x += bounds.x < tile.x ? -overlapX : overlapX;
      entity.vx *= -0.15;
      bounds.x = entity.x - entity.radius;
    } else {
      entity.y += bounds.y < tile.y ? -overlapY : overlapY;
      entity.vy *= -0.15;
      bounds.y = entity.y - entity.radius;
    }
  }
}

export function lineBlocked(level, x1, y1, x2, y2) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const steps = Math.max(1, Math.ceil(length / 12));
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    if (isSolidTile(level, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) return true;
  }
  return false;
}
