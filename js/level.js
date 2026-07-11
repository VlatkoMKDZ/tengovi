import { randi } from './utils.js';
import { TILE, SOLID_TILES } from './collision.js';

export class Level {
  constructor(number) {
    this.number = number;
    this.tileSize = 32;
    this.cols = 34;
    this.rows = 24;
    this.width = this.cols * this.tileSize;
    this.height = this.rows * this.tileSize;
    this.playerSpawn = { x: 80, y: 80 };
    this.enemySpawns = [];
    this.tiles = [];
    this.solids = [];
    this.generate();
  }

  generate() {
    for (let row = 0; row < this.rows; row += 1) {
      this.tiles[row] = [];
      for (let col = 0; col < this.cols; col += 1) {
        this.tiles[row][col] = this.pickTile(col, row);
      }
    }

    this.clearArea(1, 1, 5, 5);
    this.createEnemySpawns();
    this.rebuildSolids();
  }

  pickTile(col, row) {
    const border = col === 0 || row === 0 || col === this.cols - 1 || row === this.rows - 1;
    if (border) return TILE.STEEL;

    const roll = Math.random();
    const wallChance = 0.10 + this.number * 0.006;
    if (roll < wallChance) return Math.random() < 0.72 ? TILE.BRICK : TILE.STEEL;
    if (roll < wallChance + 0.055) return TILE.TREE;
    if (roll < wallChance + 0.085) return TILE.WATER;
    if (roll < wallChance + 0.115) return TILE.CRATE;
    return TILE.EMPTY;
  }

  clearArea(startCol, startRow, width, height) {
    for (let row = startRow; row < startRow + height; row += 1) {
      for (let col = startCol; col < startCol + width; col += 1) {
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) this.tiles[row][col] = TILE.EMPTY;
      }
    }
  }

  createEnemySpawns() {
    this.enemySpawns = [];
    const attempts = 80;
    for (let i = 0; i < attempts && this.enemySpawns.length < 14; i += 1) {
      const col = randi(6, this.cols - 3);
      const row = randi(3, this.rows - 3);
      if (this.tiles[row][col] !== TILE.EMPTY) continue;
      this.clearArea(col - 1, row - 1, 3, 3);
      this.enemySpawns.push({ x: col * this.tileSize + this.tileSize / 2, y: row * this.tileSize + this.tileSize / 2 });
    }

    while (this.enemySpawns.length < 8) {
      const col = randi(8, this.cols - 4);
      const row = randi(4, this.rows - 4);
      this.clearArea(col - 1, row - 1, 3, 3);
      this.enemySpawns.push({ x: col * this.tileSize + 16, y: row * this.tileSize + 16 });
    }
  }

  rebuildSolids() {
    this.solids = [];
    for (let row = 0; row < this.rows; row += 1) {
      for (let col = 0; col < this.cols; col += 1) {
        const tile = this.tiles[row][col];
        if (SOLID_TILES.has(tile)) {
          this.solids.push({ x: col * this.tileSize, y: row * this.tileSize, w: this.tileSize, h: this.tileSize, tile });
        }
      }
    }
  }
}
