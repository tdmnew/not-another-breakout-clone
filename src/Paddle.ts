import { Graphics, type Rectangle } from "pixi.js";

import { BRICK_WIDTH, BRICK_HEIGHT } from './constants';

const SPEED = 500;

export class Paddle extends Graphics {
  constructor(screen: Rectangle) {
    super();

    this.label = 'paddle';
    this.rect(
      (screen.width / 2) - (BRICK_WIDTH / 2),
      screen.height - BRICK_HEIGHT,
      BRICK_WIDTH,
      BRICK_HEIGHT
    )
    this.fill(0xff0000);
  }

  update(dt: number, direction?: number) {
    if (direction) {
      this.position.x += (direction * SPEED) * dt;
    }
  }
}
