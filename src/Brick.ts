import { Graphics, uid } from 'pixi.js';
import { BRICK_WIDTH, BRICK_HEIGHT } from './constants';

const COLORS = [
  0x008000,
  0xF5CF18,
  0xFF0000,
]

export class Brick extends Graphics {
  #strength;
  #posX;
  #posY;

  constructor(posX: number, posY: number, strength = 1) {
    super();

    this.rect(posX, posY, BRICK_WIDTH, BRICK_HEIGHT).fill(COLORS[strength - 1])
    this.label = `brick-${uid()}`;
    this.#strength = strength - 1;
    this.#posX = posX;
    this.#posY = posY;
  }

  onCollision() {
    if (this.#strength === 0) {
      this.destroy();
      return;
    }

    this.#strength -= 1;
    this.clear();
    this.rect(this.#posX, this.#posY, BRICK_WIDTH, BRICK_HEIGHT).fill(COLORS[this.#strength])
  }
}
