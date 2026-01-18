import { Config } from './config.js';
import { drawNeonBall } from '../render/neon.js';

export class Ball {
  static SIZE = 10;
  static WAIT_TIME_MS = 2000;
  
  constructor(game) {
    this.game = game;
    this.size = Ball.SIZE;
    this.x = game.width / 2 - this.size / 2;
    this.y = game.height / 2 - this.size / 2;
    this.directionX = this.#getRandomDirection();
    this.directionY = this.#getRandomDirection();
    this.#setBalancedSpeed();
    this.ballSpeedIncreaseFactor = Config.getBallSpeedIncreaseFactor();
    this.startTime = Date.now();
  }

  update() {
    // Wait before starting the movement
    if (Date.now() - this.startTime < Ball.WAIT_TIME_MS) {
      return;
    }

    this.#moveTheBall();
    this.#handleCollitionWithWalls();
    this.#handleCollisionWithPaddles();

    if (this.x < 0) {
      this.#score(this.game.playerRight, this.game.playerLeft);
    } else if (this.x + this.size > this.game.width) {
      this.#score(this.game.playerLeft, this.game.playerRight);
    }
  }

  draw(ctx) {
    // Blink while waiting to start
    const timeSinceStart = Date.now() - this.startTime;
    if (timeSinceStart < Ball.WAIT_TIME_MS) {
      const blinkPhase = Math.floor((timeSinceStart / 500) % 2);
      if (blinkPhase === 1) {
        return;
      }
    }

    drawNeonBall(ctx, this.x, this.y, this.size, this.size);
  }

  reset() {
    this.x = this.game.width / 2 - this.size / 2;
    this.y = this.game.height / 2 - this.size / 2;
    this.directionX = this.#getRandomDirection();
    this.directionY = this.#getRandomDirection();
    this.#setBalancedSpeed();
    this.startTime = Date.now();
  }

  #moveTheBall() {
    this.x += this.directionX * this.speedX;
    this.y += this.directionY * this.speedY;
  }

  #handleCollitionWithWalls() {
    if (this.y <= 0 || this.y + this.size >= this.game.height) {
      this.directionY = -this.directionY;
      this.#playHitSound();
    }
  }

  #handleCollisionWithPaddles() {
    if (this.#isCollisionWithLeftPaddle() || this.#isCollisionWithRightPaddle()) {
      this.speedX = -this.speedX;
      this.#playHitSound();
      this.speedX *= this.ballSpeedIncreaseFactor;
      this.speedY *= this.ballSpeedIncreaseFactor;
    }
  }

  #isCollisionWithLeftPaddle() {
    return this.x <= this.game.playerLeft.x + this.game.playerLeft.width &&
      this.x >= this.game.playerLeft.x &&
      this.y + this.size >= this.game.playerLeft.y &&
      this.y <= this.game.playerLeft.y + this.game.playerLeft.height;
  }

  #isCollisionWithRightPaddle() {
    return this.x + this.size >= this.game.playerRight.x &&
      this.x + this.size <= this.game.playerRight.x + this.game.playerRight.width &&
      this.y + this.size >= this.game.playerRight.y &&
      this.y <= this.game.playerRight.y + this.game.playerRight.height;
  }

  #playHitSound() {
    this.game.soundManager.play('hit');
  }

  #playScoreSound() {
    this.game.soundManager.play('score');
  }

  #score(scoringPlayer, opponentPlayer) {
    this.#playScoreSound();
    this.#updateScore(scoringPlayer, opponentPlayer);
  }

  #updateScore(scoringPlayer, opponentPlayer) {
    scoringPlayer.score += 1;
    if (scoringPlayer.score > 9) {
      scoringPlayer.score = 0;
      opponentPlayer.score = 0;
    }
    this.reset();
  }

  #getRandomDirection() {
    return Math.random() < 0.5 ? -1 : 1;
  }

  #setBalancedSpeed() {
    // Random proportion between 0.35 and 0.65 to ensure balanced diagonal movement
    const proportion = 0.35 + Math.random() * 0.3;
    const totalSpeed = Config.getBallSpeed();
    this.speedX = totalSpeed * proportion;
    this.speedY = totalSpeed * (1 - proportion);
  }
}
