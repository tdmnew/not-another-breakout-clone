import {
  Application,
  Assets,
  Renderer,
} from "pixi.js";

import { Bunny } from './Bunny';
import { Collision } from './Collision';
import { Input } from './Input';
import { Paddle } from './Paddle';
import { renderBricks, handleCollisions } from './utils';
import { LEVEL_1 } from './constants';

const setupAssets = async (app: Application<Renderer>) => {
  await app.init({ background: "#021f4b", resizeTo: window });
  document.getElementById("pixi-container")!.appendChild(app.canvas);

  await Assets.load({ alias: 'bunny', src: '/assets/bunny.png' });
}

(async () => {
  const app = new Application();
  await setupAssets(app);

  const inputDetection = new Input();
  const collisionDetection = new Collision(app.screen);

  const bunny = new Bunny(app.screen);
  const paddle = new Paddle(app.screen);
  const bricks = await renderBricks(app.screen, LEVEL_1);

  app.stage.addChild(bunny);
  app.stage.addChild(paddle);
  app.stage.addChild(bricks);

  handleCollisions(collisionDetection, bunny);

  app.ticker.add((timer) => {
    const dt = timer.deltaMS / 1000;
    bunny.update(dt);
    paddle.update(dt, inputDetection.getDirection());

    collisionDetection.checkWallCollision(bunny);
    collisionDetection.checkSweptAABBCollision(bunny, paddle);
    bricks.children.forEach((child) => {
      collisionDetection.checkSweptAABBCollision(bunny, child);
    })
  });
})();

