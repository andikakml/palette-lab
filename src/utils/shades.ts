import { SHADE_STEPS, type ShadeScale, type ShadeStep } from '../types/palette';
import { clamp, hexToOklch, normalizeHex, oklchToHex } from './colorMath';

const TARGET_LIGHTNESS: Record<ShadeStep, number> = {
  50: 0.974,
  100: 0.942,
  200: 0.882,
  300: 0.802,
  400: 0.704,
  500: 0.602,
  600: 0.506,
  700: 0.422,
  800: 0.346,
  900: 0.274,
  950: 0.202,
};

// Chroma multiplier curve across 50-950 so tints/shades feel refined like Radix/Tailwind
const CHROMA_FACTOR: Record<ShadeStep, number> = {
  50: 0.14,
  100: 0.26,
  200: 0.46,
  300: 0.68,
  400: 0.88,
  500: 1.0,
  600: 1.0,
  700: 0.92,
  800: 0.8,
  900: 0.66,
  950: 0.52,
};

/**
 * Generates an 11-step perceptual shade scale (50-950) in OKLCH space.
 * Anchors the base color cleanly at its closest shade step so the exact
 * swatch color is preserved while maintaining smooth lightness progression.
 */
export function generateShadeScale(baseHex: string): ShadeScale {
  const normalized = normalizeHex(baseHex) ?? '#3B82F6';
  const base = hexToOklch(normalized);

  // Pick the closest shade step to the base color's lightness
  let anchorIndex = 5; // default 500
  let smallestDiff = Infinity;
  SHADE_STEPS.forEach((step, idx) => {
    const diff = Math.abs(TARGET_LIGHTNESS[step] - base.l);
    if (diff < smallestDiff) {
      smallestDiff = diff;
      anchorIndex = idx;
    }
  });

  const anchorStep = SHADE_STEPS[anchorIndex];
  const anchorFactor = CHROMA_FACTOR[anchorStep] || 1;
  // Estimate peak chroma at 500/600 from base color's chroma
  const peakChroma =
    base.c < 0.012
      ? base.c // preserve neutral grays without adding unintended saturation
      : clamp(base.c / Math.max(anchorFactor, 0.35), 0.02, 0.29);

  const scale = {} as ShadeScale;

  SHADE_STEPS.forEach((step, idx) => {
    if (idx === anchorIndex) {
      scale[step] = normalized;
      return;
    }

    let targetL: number;
    if (idx < anchorIndex) {
      // Interpolate smoothly from 50 (lightest) down to anchor
      const topL = Math.max(TARGET_LIGHTNESS[50], base.l + 0.02);
      const t = anchorIndex === 0 ? 0 : idx / anchorIndex;
      const defaultBlend = TARGET_LIGHTNESS[step];
      const linearInterp = topL + (base.l - topL) * t;
      // Blend toward perceptual curve while guaranteeing monotonic decrease
      targetL = clamp(linearInterp * 0.65 + defaultBlend * 0.35, base.l + 0.015 * (anchorIndex - idx), 0.985);
    } else {
      // Interpolate smoothly from anchor down to 950 (darkest)
      const bottomL = Math.min(TARGET_LIGHTNESS[950], Math.max(0.14, base.l - 0.04));
      const stepsRemaining = SHADE_STEPS.length - 1 - anchorIndex;
      const t = stepsRemaining === 0 ? 1 : (idx - anchorIndex) / stepsRemaining;
      const defaultBlend = TARGET_LIGHTNESS[step];
      const linearInterp = base.l + (bottomL - base.l) * t;
      targetL = clamp(linearInterp * 0.65 + defaultBlend * 0.35, 0.14, base.l - 0.015 * (idx - anchorIndex));
    }

    const targetC =
      base.c < 0.012 ? base.c * 0.85 : peakChroma * CHROMA_FACTOR[step];

    scale[step] = oklchToHex({
      l: targetL,
      c: targetC,
      h: base.h,
    });
  });

  return scale;
}

export function getClosestShadeStep(baseHex: string): ShadeStep {
  const { l } = hexToOklch(baseHex);
  let bestStep: ShadeStep = 500;
  let bestDiff = Infinity;
  for (const step of SHADE_STEPS) {
    const diff = Math.abs(TARGET_LIGHTNESS[step] - l);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestStep = step;
    }
  }
  return bestStep;
}
