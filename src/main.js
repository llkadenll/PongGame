import { Config } from './core/config.js';
import { Board } from './core/board.js';
import { Player } from './core/player.js';
import { Ball } from './core/ball.js';
import { InputHandler } from './core/input.js';
import { SoundManager } from './core/sound.js';

window.addEventListener('load', async function() {
  await Config.init();
  const canvas = this.document.getElementById('canvas1');
  const ctx = canvas.getContext('2d');
  canvas.width = Config.getSize();
  canvas.height = canvas.width;

  class Game {
    static WINNING_SCORE = 10;
    
    constructor(width, height) {
      this.width = width;
      this.height = height;
      this.board = new Board(width, height);
      this.soundManager = new SoundManager();
      this.playerLeft = new Player(this, Player.PADDING, Config.getPlayerControls('left'));
      this.playerRight = new Player(this, width - Player.PADDING - this.playerLeft.width, Config.getPlayerControls('right'));
      this.ball = new Ball(this);
      this.input = new InputHandler();
    }
    update() {
      this.playerLeft.update(this.input.keys);
      this.playerRight.update(this.input.keys);
      this.ball.update(this.playerLeft, this.playerRight);
    }
    draw(context) {
      this.board.drawBorders(context);
      this.board.drawMiddleSeparator(context);
      this.board.drawScore(context, this.playerLeft.score, this.playerRight.score, Config.getPrimaryColor());
      
      this.playerLeft.draw(context);
      this.playerRight.draw(context);
      
      this.ball.draw(context);
    }
  }

  const game = new Game(canvas.width, canvas.height);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    game.update();
    game.draw(ctx);
    requestAnimationFrame(animate);
  }
  animate();
});
