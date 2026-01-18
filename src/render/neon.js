import { Config } from '../core/config.js';

const NEON = {
  glowLarge: 50,
  glowMedium: 30,
  glowSmall: 10,
  glowEdge: 15,
  rectLineWidth: 1,
  strokeOuterWidth: 4,
  strokeInnerWidth: 3,
  lineDash: [10, 10],
  digitFont: '"Press Start 2P", "Doto", monospace',
};

const resetOffsets = (ctx) => {
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
};

const applyShadow = (ctx, color, blur) => {
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;
};

export function drawNeonRect(
  ctx,
  x,
  y,
  width,
  height,
  color = Config.getPrimaryColor(),
  innerColor = '#FFFFFF'
) {
  ctx.save();
  resetOffsets(ctx);

  applyShadow(ctx, color, NEON.glowLarge);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);

  applyShadow(ctx, color, NEON.glowMedium);
  ctx.fillRect(x, y, width, height);

  applyShadow(ctx, innerColor, NEON.glowSmall);
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = NEON.rectLineWidth;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  applyShadow(ctx, color, NEON.glowEdge);
  ctx.strokeStyle = color;
  ctx.lineWidth = NEON.rectLineWidth;
  ctx.strokeRect(x, y, width, height);

  ctx.restore();
}

export function drawNeonBall(
  ctx,
  x,
  y,
  width,
  height,
  color = Config.getPrimaryColor()
) {
  ctx.save();
  resetOffsets(ctx);

  applyShadow(ctx, color, 40);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);

  applyShadow(ctx, color, 20);
  ctx.fillRect(x, y, width, height);

  applyShadow(ctx, '#FFFFFF', NEON.glowSmall);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  ctx.fillStyle = '#ffffff';
  const centerSize = width / 3;
  const centerOffset = (width - centerSize) / 2;
  ctx.fillRect(x + centerOffset, y + centerOffset, centerSize, centerSize);

  ctx.restore();
}

export function drawNeonStroke(
  ctx,
  x,
  y,
  width,
  height,
  color = Config.getPrimaryColor(),
  innerColor = '#FFFFFF'
) {
  ctx.save();
  resetOffsets(ctx);

  applyShadow(ctx, color, NEON.glowLarge);
  ctx.strokeStyle = color;
  ctx.lineWidth = NEON.strokeOuterWidth;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  applyShadow(ctx, color, NEON.glowMedium);
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  applyShadow(ctx, innerColor, NEON.glowSmall);
  ctx.strokeStyle = innerColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2, y + 2, width - 4, height - 4);

  applyShadow(ctx, color, NEON.glowEdge);
  ctx.strokeStyle = color;
  ctx.lineWidth = NEON.strokeInnerWidth;
  ctx.strokeRect(x, y, width, height);

  ctx.restore();
}

export function drawNeonLine(
  ctx,
  x1,
  y1,
  x2,
  y2,
  color = Config.getPrimaryColor(),
  lineWidth = 2
) {
  ctx.save();
  resetOffsets(ctx);

  ctx.globalAlpha = 0.3;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth + 2;
  ctx.setLineDash(NEON.lineDash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.setLineDash([]);
  ctx.restore();
}

export function drawNeonDigit(
  ctx,
  x,
  y,
  digit,
  color = Config.getPrimaryColor(),
  fontSize = 64
) {
  const text = String(digit).slice(0, 1);
  ctx.save();
  resetOffsets(ctx);

  ctx.font = `bold ${fontSize}px ${NEON.digitFont}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  applyShadow(ctx, color, 40);
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);

  ctx.restore();
}
