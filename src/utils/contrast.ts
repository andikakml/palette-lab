import {
  clamp,
  getContrastRatio,
  hexToOklch,
  normalizeHex,
  oklchToHex,
} from './colorMath';

export interface ContrastEvaluation {
  ratio: number;
  aaNormal: boolean; // >= 4.5
  aaLarge: boolean; // >= 3.0
  aaaNormal: boolean; // >= 7.0
  aaaLarge: boolean; // >= 4.5
  rating: 'AAA' | 'AA' | 'AA Large' | 'Fail';
}

export function evaluateContrast(fgHex: string, bgHex: string): ContrastEvaluation {
  const ratio = getContrastRatio(fgHex, bgHex);
  const aaNormal = ratio >= 4.5;
  const aaLarge = ratio >= 3.0;
  const aaaNormal = ratio >= 7.0;
  const aaaLarge = ratio >= 4.5;

  let rating: ContrastEvaluation['rating'] = 'Fail';
  if (aaaNormal) rating = 'AAA';
  else if (aaNormal) rating = 'AA';
  else if (aaLarge) rating = 'AA Large';

  return {
    ratio,
    aaNormal,
    aaLarge,
    aaaNormal,
    aaaLarge,
    rating,
  };
}

export interface AutoFixResult {
  suggestedHex: string;
  ratio: number;
  changed: boolean;
  direction: 'lighter' | 'darker' | 'none';
  achievable: boolean;
}

/**
 * Finds the perceptually closest color to `targetHex` (preserving hue & chroma in OKLCH)
 * that meets `minRatio` contrast against `referenceHex`.
 */
export function autoFixContrast(
  fgHex: string,
  bgHex: string,
  minRatio = 4.5,
  adjust: 'foreground' | 'background' = 'foreground'
): AutoFixResult {
  const fg = normalizeHex(fgHex) ?? '#18181B';
  const bg = normalizeHex(bgHex) ?? '#FFFFFF';

  const currentRatio = getContrastRatio(fg, bg);
  if (currentRatio >= minRatio) {
    return {
      suggestedHex: adjust === 'foreground' ? fg : bg,
      ratio: currentRatio,
      changed: false,
      direction: 'none',
      achievable: true,
    };
  }

  const targetHex = adjust === 'foreground' ? fg : bg;
  const referenceHex = adjust === 'foreground' ? bg : fg;
  const base = hexToOklch(targetHex);

  let bestCandidate: { hex: string; dist: number; ratio: number; dir: 'lighter' | 'darker' } | null =
    null;

  const searchDirection = (dir: 'lighter' | 'darker', chromaScale: number) => {
    const startL = base.l;
    const endL = dir === 'lighter' ? 1 : 0;
    const endHex = oklchToHex({ l: endL, c: base.c * chromaScale, h: base.h });
    const endRatio = getContrastRatio(endHex, referenceHex);

    if (endRatio < minRatio) {
      return null;
    }

    // Binary search for the lightness closest to startL that meets minRatio
    let low = 0; // t=0 => startL
    let high = 1; // t=1 => endL
    let bestHex = endHex;
    let bestRatio = endRatio;
    let bestL = endL;

    for (let i = 0; i < 24; i++) {
      const mid = (low + high) / 2;
      const testL = clamp(startL + (endL - startL) * mid, 0, 1);
      const testHex = oklchToHex({ l: testL, c: base.c * chromaScale, h: base.h });
      const testRatio = getContrastRatio(testHex, referenceHex);
      if (testRatio >= minRatio) {
        bestHex = testHex;
        bestRatio = testRatio;
        bestL = testL;
        high = mid;
      } else {
        low = mid;
      }
    }

    const chromaPenalty = (1 - chromaScale) * 0.25;
    return {
      hex: bestHex,
      dist: Math.abs(bestL - startL) + chromaPenalty,
      ratio: bestRatio,
      dir,
    };
  };

  // Try full chroma first, then gently desaturate if needed to reach high contrast targets
  const chromaScales = [1, 0.85, 0.65, 0.4, 0.15, 0];
  for (const scale of chromaScales) {
    const lighter = searchDirection('lighter', scale);
    const darker = searchDirection('darker', scale);

    for (const candidate of [lighter, darker]) {
      if (candidate && (!bestCandidate || candidate.dist < bestCandidate.dist)) {
        bestCandidate = candidate;
      }
    }
    if (bestCandidate && scale === 1) {
      break;
    }
  }

  if (bestCandidate) {
    return {
      suggestedHex: bestCandidate.hex,
      ratio: bestCandidate.ratio,
      changed: true,
      direction: bestCandidate.dir,
      achievable: true,
    };
  }

  // Ultimate fallback: pick whichever of white or pure black maximizes contrast
  const whiteRatio = getContrastRatio('#FFFFFF', referenceHex);
  const blackRatio = getContrastRatio('#000000', referenceHex);
  const fallbackHex = whiteRatio >= blackRatio ? '#FFFFFF' : '#000000';
  const fallbackRatio = Math.max(whiteRatio, blackRatio);

  return {
    suggestedHex: fallbackHex,
    ratio: fallbackRatio,
    changed: fallbackHex !== targetHex,
    direction: fallbackHex === '#FFFFFF' ? 'lighter' : 'darker',
    achievable: fallbackRatio >= minRatio,
  };
}
