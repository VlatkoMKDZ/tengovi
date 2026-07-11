import { TILE } from './collision.js';

const TILE_COLORS = {
  [TILE.BRICK]: '#9b4f35',
  [TILE.STEEL]: '#7d8790',
  [TILE.TREE]: '#315c2b',
  [TILE.WATER]: '#1d4e89',
  [TILE.CRATE]: '#a47148',
};

export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
  }

  render(game) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.save();
    ctx.translate(-Math.round(game.camera.x), -Math.round(game.camera.y));
    this.drawLevel(ctx, game.level);
    this.drawBullets(ctx, game);
    this.drawTank(ctx, game.player);
    game.enemies.forEach((enemy) => this.drawTank(ctx, enemy));
    this.drawParticles(ctx, game);
    ctx.restore();
    game.ui.draw(ctx, game);
  }

  drawLevel(ctx, level) {
    ctx.fillStyle = '#24351f';
    ctx.fillRect(0, 0, level.width, level.height);

    for (let row = 0; row < level.rows; row += 1) {
      for (let col = 0; col < level.cols; col += 1) {
        const tile = level.tiles[row][col];
        if (tile === TILE.EMPTY) continue;
        const x = col * level.tileSize;
        const y = row * level.tileSize;
        ctx.fillStyle = TILE_COLORS[tile];
        ctx.fillRect(x, y, level.tileSize, level.tileSize);
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.strokeRect(x + 0.5, y + 0.5, level.tileSize - 1, level.tileSize - 1);
        if (tile === TILE.BRICK) this.drawBrickLines(ctx, x, y);
        if (tile === TILE.TREE) this.drawTree(ctx, x, y);
        if (tile === TILE.WATER) this.drawWater(ctx, x, y);
      }
    }
  }

  drawBrickLines(ctx, x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(x, y + 10, 32, 2);
    ctx.fillRect(x, y + 21, 32, 2);
    ctx.fillRect(x + 14, y, 2, 10);
    ctx.fillRect(x + 5, y + 12, 2, 9);
    ctx.fillRect(x + 22, y + 23, 2, 9);
  }

  drawTree(ctx, x, y) {
    ctx.fillStyle = '#203d20';
    ctx.fillRect(x + 6, y + 5, 20, 22);
    ctx.fillStyle = '#4d7c38';
    ctx.fillRect(x + 11, y + 2, 10, 28);
  }

  drawWater(ctx, x, y) {
    ctx.fillStyle = '#59a5d8';
    ctx.fillRect(x + 4, y + 9, 10, 3);
    ctx.fillRect(x + 16, y + 20, 12, 3);
  }

  drawTank(ctx, tank) {
    const isEnemy = tank.kind === 'enemy';
    const flicker = tank.kind === 'player' && tank.invulnerable > 0 && Math.floor(tank.invulnerable * 18) % 2 === 0;
    if (flicker) return;

    ctx.save();
    ctx.translate(tank.x, tank.y);
    ctx.rotate(tank.bodyAngle);
    ctx.fillStyle = '#1b2a35';
    ctx.fillRect(-17, -14, 8, 28);
    ctx.fillRect(9, -14, 8, 28);
    ctx.fillStyle = isEnemy ? tank.stats.color : '#6ee16e';
    ctx.fillRect(-13, -11, 26, 22);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(-9, -8, 18, 4);
    ctx.restore();

    ctx.save();
    ctx.translate(tank.x, tank.y);
    ctx.rotate(tank.turretAngle);
    ctx.fillStyle = isEnemy ? '#ffe066' : '#f5f7d6';
    ctx.fillRect(0, -4, 25, 8);
    ctx.fillRect(-8, -8, 16, 16);
    ctx.fillStyle = '#1b2a35';
    ctx.fillRect(20, -3, 6, 6);
    ctx.restore();
  }

  drawBullets(ctx, game) {
    game.bullets.pool.forEachActive((bullet) => {
      ctx.fillStyle = bullet.owner === game.player ? '#fff3a3' : '#ff6b6b';
      ctx.fillRect(Math.round(bullet.x - 3), Math.round(bullet.y - 3), 6, 6);
    });
  }

  drawParticles(ctx, game) {
    game.particles.pool.forEachActive((particle) => {
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.fillStyle = particle.color;
      ctx.fillRect(Math.round(particle.x - particle.size / 2), Math.round(particle.y - particle.size / 2), particle.size, particle.size);
      ctx.globalAlpha = 1;
    });
  }
}
