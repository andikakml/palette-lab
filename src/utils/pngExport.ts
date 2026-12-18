import { SHADE_STEPS, type HarmonyMode, type Swatch } from '../types/palette';
import { formatColor, getReadableTextColor } from './colorMath';
import { generateShadeScale } from './shades';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function renderPaletteCardToCanvas(
  canvas: HTMLCanvasElement,
  swatches: Swatch[],
  paletteName: string,
  harmony: HarmonyMode
): void {
  const width = 1200;
  const height = 740;
  const dpr = 2;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);

  // Clean studio background
  ctx.fillStyle = '#FAFAFA';
  ctx.fillRect(0, 0, width, height);

  // Outer card surface
  const cardX = 36;
  const cardY = 36;
  const cardW = width - 72;
  const cardH = height - 72;

  ctx.fillStyle = '#FFFFFF';
  roundRect(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fill();
  ctx.strokeStyle = '#E4E4E7';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Header
  ctx.fillStyle = '#09090B';
  ctx.font = '700 28px "Plus Jakarta Sans", Inter, system-ui, sans-serif';
  ctx.fillText(paletteName.trim() || 'Palet Tanpa Nama', cardX + 40, cardY + 62);

  ctx.fillStyle = '#71717A';
  ctx.font = '500 14px Inter, system-ui, sans-serif';
  ctx.fillText(
    `Harmoni: ${harmony.charAt(0).toUpperCase() + harmony.slice(1)}  •  5 Token Warna + Skala 50–950`,
    cardX + 40,
    cardY + 88
  );

  // Palette Lab pill badge top-right
  const badgeText = 'PALETTE LAB';
  ctx.font = '700 12px "JetBrains Mono", monospace';
  const badgeW = ctx.measureText(badgeText).width + 28;
  const badgeX = cardX + cardW - 40 - badgeW;
  const badgeY = cardY + 40;
  ctx.fillStyle = '#18181B';
  roundRect(ctx, badgeX, badgeY, badgeW, 30, 999);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(badgeText, badgeX + 14, badgeY + 19);

  // 5 Color Swatches
  const gap = 18;
  const innerX = cardX + 40;
  const innerW = cardW - 80;
  const swatchW = (innerW - gap * (swatches.length - 1)) / swatches.length;
  const swatchY = cardY + 122;
  const swatchH = 340;

  swatches.forEach((sw, idx) => {
    const x = innerX + idx * (swatchW + gap);
    const scale = generateShadeScale(sw.hex);
    const textColor = getReadableTextColor(sw.hex);

    // Main color block
    ctx.fillStyle = sw.hex;
    roundRect(ctx, x, swatchY, swatchW, swatchH, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Swatch role tag inside top-left
    ctx.fillStyle =
      textColor === '#FFFFFF' ? 'rgba(255,255,255,0.18)' : 'rgba(9,9,11,0.08)';
    const label = sw.name.toUpperCase();
    ctx.font = '600 11px "JetBrains Mono", monospace';
    const labelW = Math.min(swatchW - 24, ctx.measureText(label).width + 18);
    roundRect(ctx, x + 14, swatchY + 14, labelW, 24, 999);
    ctx.fill();

    ctx.fillStyle = textColor;
    ctx.fillText(label, x + 23, swatchY + 30);

    // Hex code bottom-left inside swatch
    ctx.font = '700 20px "JetBrains Mono", monospace';
    ctx.fillText(sw.hex.toUpperCase(), x + 16, swatchY + swatchH - 42);

    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.globalAlpha = 0.8;
    ctx.fillText(formatColor(sw.hex, 'oklch'), x + 16, swatchY + swatchH - 20);
    ctx.globalAlpha = 1;

    // Mini 11-step shade bar underneath each swatch
    const barY = swatchY + swatchH + 14;
    const barH = 38;
    const stepW = swatchW / SHADE_STEPS.length;

    ctx.save();
    roundRect(ctx, x, barY, swatchW, barH, 8);
    ctx.clip();
    SHADE_STEPS.forEach((step, sIdx) => {
      ctx.fillStyle = scale[step];
      ctx.fillRect(x + sIdx * stepW, barY, stepW + 0.5, barH);
    });
    ctx.restore();

    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 1;
    roundRect(ctx, x, barY, swatchW, barH, 8);
    ctx.stroke();

    // RGB / HSL metadata underneath bar
    ctx.fillStyle = '#52525B';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText(formatColor(sw.hex, 'rgb'), x + 2, barY + barH + 22);
    ctx.fillStyle = '#71717A';
    ctx.fillText(formatColor(sw.hex, 'hsl'), x + 2, barY + barH + 40);
  });

  // Footer divider & text
  const footerY = cardY + cardH - 44;
  ctx.strokeStyle = '#F4F4F5';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(innerX, footerY - 22);
  ctx.lineTo(innerX + innerW, footerY - 22);
  ctx.stroke();

  ctx.fillStyle = '#71717A';
  ctx.font = '500 13px Inter, system-ui, sans-serif';
  ctx.fillText(
    'Dibuat dengan Palette Lab — Studio Palet Warna & Design Tokens',
    innerX,
    footerY + 6
  );

  const hexSummary = swatches.map((s) => s.hex).join('  ');
  ctx.fillStyle = '#A1A1AA';
  ctx.font = '500 12px "JetBrains Mono", monospace';
  const sumW = ctx.measureText(hexSummary).width;
  ctx.fillText(hexSummary, innerX + innerW - sumW, footerY + 6);

  ctx.restore();
}

export function downloadPalettePng(
  swatches: Swatch[],
  paletteName: string,
  harmony: HarmonyMode
): void {
  const canvas = document.createElement('canvas');
  renderPaletteCardToCanvas(canvas, swatches, paletteName, harmony);

  const link = document.createElement('a');
  const slug =
    paletteName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'palette-lab';
  link.download = `${slug}-card.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
