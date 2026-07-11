import { clamp } from './utils.js';

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.mouse = { x: canvas.width / 2, y: canvas.height / 2, down: false };
    this.touchMove = { x: 0, y: 0 };
    this.touchAim = null;
    this.fireHeld = false;
    this.setupKeyboard();
    this.setupMouse();
    this.setupTouchControls();
  }

  setupKeyboard() {
    window.addEventListener('keydown', (event) => this.keys.add(event.code));
    window.addEventListener('keyup', (event) => this.keys.delete(event.code));
  }

  setupMouse() {
    this.canvas.addEventListener('mousemove', (event) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = (event.clientX - rect.left) * (this.canvas.width / rect.width);
      this.mouse.y = (event.clientY - rect.top) * (this.canvas.height / rect.height);
    });
    this.canvas.addEventListener('mousedown', () => { this.mouse.down = true; });
    window.addEventListener('mouseup', () => { this.mouse.down = false; });
  }

  setupTouchControls() {
    const base = document.getElementById('joyBase');
    const knob = document.getElementById('joyKnob');
    const fireButton = document.getElementById('fireButton');
    if (!base || !knob || !fireButton) return;

    let joystickId = null;
    const updateJoystick = (event) => {
      event.preventDefault();
      const touch = Array.from(event.changedTouches).find((entry) => joystickId === null || entry.identifier === joystickId);
      if (!touch) return;
      joystickId = touch.identifier;
      const rect = base.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clamp(touch.clientX - centerX, -50, 50);
      const dy = clamp(touch.clientY - centerY, -50, 50);
      this.touchMove.x = dx / 50;
      this.touchMove.y = dy / 50;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const clearJoystick = () => {
      joystickId = null;
      this.touchMove.x = 0;
      this.touchMove.y = 0;
      knob.style.transform = 'translate(0, 0)';
    };

    base.addEventListener('touchstart', updateJoystick, { passive: false });
    base.addEventListener('touchmove', updateJoystick, { passive: false });
    base.addEventListener('touchend', clearJoystick);
    base.addEventListener('touchcancel', clearJoystick);
    fireButton.addEventListener('touchstart', (event) => { event.preventDefault(); this.fireHeld = true; }, { passive: false });
    fireButton.addEventListener('touchend', () => { this.fireHeld = false; });
    fireButton.addEventListener('touchcancel', () => { this.fireHeld = false; });
  }

  axis() {
    let x = 0;
    let y = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) y += 1;
    x += this.touchMove.x;
    y += this.touchMove.y;
    const length = Math.hypot(x, y);
    return length > 0 ? { x: x / length, y: y / length, active: true } : { x: 0, y: 0, active: false };
  }

  aimWorld(camera) {
    if (this.touchMove.x !== 0 || this.touchMove.y !== 0) {
      return { x: camera.x + this.canvas.width / 2 + this.touchMove.x * 120, y: camera.y + this.canvas.height / 2 + this.touchMove.y * 120 };
    }
    return { x: camera.x + this.mouse.x, y: camera.y + this.mouse.y };
  }

  isFiring() {
    return this.mouse.down || this.fireHeld;
  }
}
