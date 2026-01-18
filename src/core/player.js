import { Config } from './config.js';
import { drawNeonRect } from '../render/neon.js';

export class Player {
  static PADDING = 30;
  static WIDTH = 5;

  constructor(game, x, controls) {
    this.game = game;
    this.width = Player.WIDTH;
    this.height = game.height * (Config.getPaddleWidth());
    this.x = x;
    this.y = game.height / 2 - this.height / 2;
    this.score = 0;
    this.keyUp = controls.up;
    this.keyDown = controls.down;
    this.speed = Config.getPlayerSpeed();
  }
  update(inputKeys) {
    if (inputKeys.includes(this.keyUp) && this.y > 0) {
      this.y -= this.speed;
    }
    if (inputKeys.includes(this.keyDown) && this.y + this.height < this.game.height) {
      this.y += this.speed;
    }
  }
  draw(ctx) {
    drawNeonRect(ctx, this.x, this.y, this.width, this.height);
  }
}
