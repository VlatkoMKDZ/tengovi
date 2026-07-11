# PIXEL TANK

A complete offline HTML5 Canvas retro arcade tank shooter built with vanilla JavaScript, CSS, and the Web Audio API.

## Run

Open `index.html` in any modern desktop or mobile browser. No build tools, installs, network access, or external libraries are required.

## Controls

- **WASD**: Move with acceleration and friction
- **Mouse**: Aim turret
- **Left Click**: Fire cannon
- **ESC**: Pause/resume
- **ENTER**: Start, continue, or restart
- **S**: Toggle sound effects
- **M**: Toggle music setting
- **F**: Toggle fullscreen
- **Mobile**: Use the virtual joystick and FIRE button

## Gameplay

Destroy every enemy tank in each arena. PIXEL TANK includes 10 progressively harder generated levels, three enemy archetypes (Scout, Soldier, Heavy), destructible-feeling effects, camera shake, high score saving, pause, game-over, and victory screens.

## Project Structure

- `index.html` — page shell and canvas
- `css/style.css` — responsive pixel-art presentation and touch controls
- `js/main.js` — bootstraps the game loop
- `js/game.js` — state, levels, scoring, combat orchestration
- `js/renderer.js` — Canvas drawing and pixel-art rendering
- `js/camera.js` — camera follow and shake
- `js/input.js` — keyboard, mouse, and touch input
- `js/audio.js` — procedural retro sound effects
- `js/player.js`, `js/enemy.js`, `js/bullet.js` — core entities
- `js/collision.js` — map and projectile collision helpers
- `js/particles.js` — pooled explosions, smoke, impacts, dust
- `js/level.js` — random arena generation
- `js/ui.js` — HUD and menu overlays
- `js/storage.js` — LocalStorage high score/settings
- `js/utils.js` — shared math and pooling helpers
- `assets/` — reserved offline asset folders; visuals and audio are generated in code

## Extending

### Add a level

Edit `js/level.js` to change generation probabilities, map size, or tile placement. Edit `Game.loadLevel()` in `js/game.js` to alter enemy count or wave composition.

### Add an enemy type

Add a new entry to the `DATA` object in `js/enemy.js` with `hp`, `speed`, `color`, `cool`, and `score`, then include its key in the `types` array in `Game.loadLevel()`.
