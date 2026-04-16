import { EventEmitter } from 'pixi.js';

export class Input extends EventEmitter {
  keys: Record<string, boolean> = {};

  constructor() {
    super();

    window.addEventListener('keydown', (e) => this.keys[e.code] = true);
    window.addEventListener('keyup', (e) => this.keys[e.code] = false);
  }

  getDirection(): number | undefined {
    if (this.keys?.['ArrowLeft'] === true) {
      return -1
    }

    if (this.keys?.['ArrowRight'] === true) {
      return 1
    }
  }
}
