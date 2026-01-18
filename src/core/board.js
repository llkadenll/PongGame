import { drawNeonStroke, drawNeonLine, drawNeonDigit } from '../render/neon.js';

export class Board {
  static SCORE_FONT_MULTIPLIER = 0.35;
  static MIDDLE_SEPARATOR_PADDING_Y = 5;
  static LEFT_SCORE_ADDITIONAL_X = 0.03;
  static RIGHT_SCORE_ADDITIONAL_X = 0.01;

  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
  }

  drawBorders(ctx) {
    drawNeonStroke(ctx, this.x, this.y, this.width, this.height);
  }

  drawMiddleSeparator(ctx) {
    drawNeonLine(ctx, this.width / 2, Board.MIDDLE_SEPARATOR_PADDING_Y, this.width / 2, this.height - Board.MIDDLE_SEPARATOR_PADDING_Y);
  }

  drawScore(ctx, playerLeftScore, playerRightScore, color) {
    const fontSize = Math.floor(this.width * Board.SCORE_FONT_MULTIPLIER);
    const leftScorePosition = this.width * (0.25 + Board.LEFT_SCORE_ADDITIONAL_X);
    const rightScorePosition = this.width * (0.75 + Board.RIGHT_SCORE_ADDITIONAL_X);
    
    drawNeonDigit(ctx, leftScorePosition, this.height * 0.52, playerLeftScore, color, fontSize);
    drawNeonDigit(ctx, rightScorePosition, this.height * 0.52, playerRightScore, color, fontSize);
  }
}
