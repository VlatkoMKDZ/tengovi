export class UI {
  constructor(storage) {
    this.storage = storage;
    this.fps = 60;
  }

  draw(ctx, game) {
    this.drawHud(ctx, game);
    if (game.state !== 'play') this.drawOverlay(ctx, game);
  }

  drawHud(ctx, game) {
    ctx.save();
    ctx.fillStyle = 'rgba(0, 0, 0, 0.62)';
    ctx.fillRect(0, 0, 960, 42);
    ctx.fillStyle = '#f5f7d6';
    ctx.font = '16px monospace';
    ctx.fillText(`HP ${game.player.hp}/${game.player.maxHp}`, 14, 26);
    ctx.fillText(`LIVES ${game.player.lives}`, 120, 26);
    ctx.fillText(`SCORE ${game.score}`, 230, 26);
    ctx.fillText(`HIGH ${this.storage.data.highScore}`, 360, 26);
    ctx.fillText(`LEVEL ${game.levelNumber}/10`, 510, 26);
    ctx.fillText(`ENEMIES ${game.enemies.length}`, 650, 26);
    ctx.fillText(`FPS ${this.fps}`, 800, 26);
    ctx.restore();
  }

  drawOverlay(ctx, game) {
    const titles = { title: 'PIXEL TANK', pause: 'PAUSED', gameover: 'GAME OVER', victory: 'VICTORY!' };
    const subtitles = {
      title: ['WASD / ARROWS: MOVE', 'MOUSE: AIM   CLICK: SHOOT', 'ENTER: START   S: SOUND   F: FULLSCREEN'],
      pause: ['ENTER OR ESC: RESUME', 'S: SOUND   M: MUSIC SETTING   F: FULLSCREEN'],
      gameover: [`FINAL SCORE: ${game.score}`, 'ENTER: RESTART'],
      victory: [`FINAL SCORE: ${game.score}`, 'ENTER: PLAY AGAIN'],
    };

    ctx.save();
    ctx.fillStyle = 'rgba(4, 7, 12, 0.86)';
    ctx.fillRect(0, 0, 960, 540);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffd166';
    ctx.font = '60px monospace';
    ctx.fillText(titles[game.state] || '', 480, 155);
    ctx.fillStyle = '#f5f7d6';
    ctx.font = '20px monospace';
    (subtitles[game.state] || []).forEach((line, index) => ctx.fillText(line, 480, 238 + index * 36));
    ctx.font = '16px monospace';
    ctx.fillStyle = '#9fb3c8';
    ctx.fillText('Destroy every enemy tank through 10 generated arenas.', 480, 386);
    ctx.restore();
  }
}
