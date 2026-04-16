import {
  Container,
  type Rectangle,
  type ContainerChild
} from 'pixi.js';

import { Brick } from "./Brick";
import { Bunny } from './Bunny';
import { Collision, HitAxis } from './Collision';

import { BRICK_HEIGHT, BRICK_WIDTH, BRICK_GAP } from './constants';

export const renderBricks = async (screen: Rectangle, level: number[][]) => {
  const bricks = new Container();

  const bricksWidth = (BRICK_WIDTH + BRICK_GAP) * level.length;

  const rowStart = (BRICK_GAP / 2) + (screen.width - bricksWidth) / 2;
  const colStart = screen.height / 10;

  for (let row = 0; row < level.length; row++) {
    for (let col = 0; col < level.length; col++) {
      if (level[col][row] !== 0) {
        bricks.addChild(
          new Brick(
            rowStart + (BRICK_WIDTH + BRICK_GAP) * row,
            colStart + (BRICK_HEIGHT + BRICK_GAP) * col,
            level[col][row]
          )
        )
      }
    }
  }

  return bricks;
}

export const handleCollisions = (collisionDetection: Collision, bunny: Bunny) => {
  collisionDetection.on('collision:entity', (direction: HitAxis, target?: ContainerChild) => {
    if (!target) return;

    bunny.onCollision(direction);

    if (target.label.includes('brick')) {
      (target as Brick).onCollision();
    }
  });

  collisionDetection.on('collision:wall', (direction: HitAxis) => {
    bunny.onCollision(direction);
  });
}
