const STORAGE_KEY = 'pixel-tank-save-v2';

export class Storage {
  constructor() {
    this.data = { highScore: 0, settings: { sound: true, music: true } };
    this.load();
  }

  load() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) this.data = { ...this.data, ...JSON.parse(saved) };
      this.data.settings = { sound: true, music: true, ...this.data.settings };
    } catch (error) {
      this.data = { highScore: 0, settings: { sound: true, music: true } };
    }
  }

  save() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      // Browsers can disable storage; gameplay continues without persistence.
    }
  }

  setHighScore(score) {
    if (score > this.data.highScore) {
      this.data.highScore = score;
      this.save();
    }
  }

  toggleSetting(name) {
    if (Object.prototype.hasOwnProperty.call(this.data.settings, name)) {
      this.data.settings[name] = !this.data.settings[name];
      this.save();
    }
  }
}
