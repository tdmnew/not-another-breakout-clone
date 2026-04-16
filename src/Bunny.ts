import { Sprite, Texture, type Rectangle } from 'pixi.js';

import { HitAxis } from './Collision';

const SPEED = 6.5;

type Velocity = {
  x: number;
  y: number;
}

export class Bunny extends Sprite {
  velocity: Velocity;

  constructor(screen: Rectangle) {
    super();

    this.velocity = { x: -SPEED, y: SPEED };
    this.texture = Texture.from('bunny');
    this.position.set(screen.width / 2, screen.height / 2);
    this.anchor.set(0.5);
    this.scale.set(2);
  }

  onCollision(direction: HitAxis) {
    switch (direction) {
      case HitAxis.Vertical:
        this.velocity.y = -this.velocity.y;
        break;
      case HitAxis.Horizontal:
        this.velocity.x = -this.velocity.x;
        break;
    }
  }

  update(dt: number) {
    this.position.x += this.velocity.x + SPEED * dt;
    this.position.y += this.velocity.y + SPEED * dt;
  }
}
