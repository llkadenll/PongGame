import { CONFIG_DATA as DEFAULT_CONFIG } from './config.data.js';

let CONFIG_DATA = { ...DEFAULT_CONFIG };

export class Config {
  static async init(url = 'config.json') {
    try {
      const resp = await fetch(url);
      if (!resp.ok) return;
      const json = await resp.json();
      CONFIG_DATA = { ...CONFIG_DATA, ...json };
    } catch (e) {
      console.warn('Config: failed to load config.json, using defaults', e);
    }
  }
  static getPrimaryColor() {
    return CONFIG_DATA.primaryColor;
  }

  static getSize() {
    const minSize = 300;
    const maxSize = 1000;
    const size = CONFIG_DATA.size;
    return Math.min(Math.max(size, minSize), maxSize);
  }

  static getPaddleWidth() {
    return CONFIG_DATA.paddleWidth;
  }

  static getPlayerSpeed() {
    return CONFIG_DATA.playerSpeed;
  }

  static getPlayerControls(player) {
    if (player === 'left') {
      return CONFIG_DATA.playerLeftControls;
    } else if (player === 'right') {
      return CONFIG_DATA.playerRightControls;
    } else {
      throw new Error('Invalid player specified. Use "left" or "right".');
    }
  }

  static getBallSpeed() {
    return CONFIG_DATA.ballSpeed;
  }

  static getBallSpeedIncreaseFactor() {
    return (CONFIG_DATA.ballSpeedIncreaseAfterPaddleHit + 1) || 1.1;
  }
}
