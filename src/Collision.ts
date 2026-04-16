import {
  EventEmitter,
  type ContainerChild,
  type Rectangle,
} from "pixi.js";

import type { Bunny } from './Bunny';

export enum HitAxis {
  Horizontal = 'Horizontal',
  Vertical = 'vertical'
}

export class Collision extends EventEmitter {
  #screen: Rectangle;

  constructor(screen: Rectangle) {
    super();

    this.#screen = screen;
  }


  checkSweptAABBCollision(
    origin: Bunny,
    target: ContainerChild,
  ) {
    const b1 = origin.getBounds();
    const b2 = target.getBounds();

    const distanceEntry = {
      x: origin.velocity.x > 0 ? b2.x - (b1.x + b1.width) : (b2.x + b2.width) - b1.x,
      y: origin.velocity.y > 0 ? b2.y - (b1.y + b1.height) : (b2.y + b2.height) - b1.y
    }

    const distanceExit = {
      x: origin.velocity.x > 0 ? (b2.x + b2.width) - b1.x : b2.x - (b1.x + b1.width),
      y: origin.velocity.y > 0 ? (b2.y + b2.height) - b1.y : b2.y - (b1.y + b1.height)
    }

    const entry = {
      x: distanceEntry.x / origin.velocity.x,
      y: distanceEntry.y / origin.velocity.y
    }

    const exit = {
      x: distanceExit.x / origin.velocity.x,
      y: distanceExit.y / origin.velocity.y,
    }

    const entryTime = Math.max(entry.x, entry.y)
    const exitTime = Math.min(exit.x, exit.y)

    if (entryTime > exitTime || entry.x < 0 && entry.y < 0 || entry.x > 1 || entry.y > 1) {
      return;
    } else {
      if (entry.x > entry.y) {
        this.emit('collision:entity', HitAxis.Horizontal, target);
        return;
      }

      this.emit('collision:entity', HitAxis.Vertical, target);
    }
  }

  checkWallCollision(origin: Bunny) {
    const { minY, maxY, minX, maxX } = origin.getBounds();

    if (minY <= 0 || maxY >= this.#screen.height) {
      this.emit('collision:wall', HitAxis.Vertical);
    }
    if (minX <= 0 || maxX >= this.#screen.width) {
      this.emit('collision:wall', HitAxis.Horizontal);
    }
  }
}
