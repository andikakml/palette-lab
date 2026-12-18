import type { HarmonyMode, Swatch } from '../types/palette';
import { clamp, hexToHsl, hslToHex } from './colorMath';

export const DEFAULT_SWATCH_NAMES = [
  'primary',
  'secondary',
  'accent',
  'surface',
  'ink',
] as const;

export const HARMONY_MODES: Array<{
  id: HarmonyMode;
  label: string;
  description: string;
}> = [
  {
    id: 'random',
    label: 'Random',
    description: 'Kombinasi warna acak terkurasi yang tetap seimbang untuk UI',
  },
  {
    id: 'analogous',
    label: 'Analogous',
    description: 'Warna berdekatan di roda warna untuk nuansa yang menyatu & halus',
  },
  {
    id: 'complementary',
    label: 'Complementary',
    description: 'Pasangan warna berseberangan yang kontras tinggi dengan tint & shade pendukung',
  },
  {
    id: 'triadic',
    label: 'Triadic',
    description: 'Tiga warna berjarak seimbang (120°) untuk tampilan UI yang dinamis',
  },
  {
    id: 'monochromatic',
    label: 'Monochromatic',
    description: 'Satu rona warna dengan gradasi kedalaman dari terang hingga gelap',
  },
];

export const INITIAL_SWATCHES: Swatch[] = [
  { id: 'sw-1', hex: '#2563EB', name: 'primary', locked: false },
  { id: 'sw-2', hex: '#7C3AED', name: 'secondary', locked: false },
  { id: 'sw-3', hex: '#0D9488', name: 'accent', locked: false },
  { id: 'sw-4', hex: '#F4F5F7', name: 'surface', locked: false },
  { id: 'sw-5', hex: '#0F172A', name: 'ink', locked: false },
];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function wrapHue(h: number): number {
  return ((h % 360) + 360) % 360;
}

function makeHex(h: number, s: number, l: number): string {
  return hslToHex({
    h: Math.round(wrapHue(h)),
    s: Math.round(clamp(s, 6, 95)),
    l: Math.round(clamp(l, 10, 95)),
  });
}

/**
 * Generates 5 harmonious colors based on the chosen harmony mode.
 * Any locked swatches stay untouched, and the first locked swatch anchors the base hue.
 */
export function generateHarmonyPalette(
  mode: HarmonyMode,
  current: Swatch[]
): Swatch[] {
  const lockedSwatch = current.find((s) => s.locked);
  const anchorHsl = lockedSwatch
    ? hexToHsl(lockedSwatch.hex)
    : {
        h: Math.floor(Math.random() * 360),
        s: Math.round(rand(58, 84)),
        l: Math.round(rand(44, 58)),
      };

  const baseH = anchorHsl.h;
  const baseS = clamp(anchorHsl.s, 42, 86);

  let generatedHexes: string[] = [];

  switch (mode) {
    case 'analogous': {
      const spread = rand(18, 28);
      const dir = Math.random() > 0.5 ? 1 : -1;
      generatedHexes = [
        makeHex(baseH, clamp(baseS + rand(-6, 8), 55, 88), rand(46, 56)),
        makeHex(baseH + dir * spread, clamp(baseS - rand(4, 14), 45, 82), rand(50, 62)),
        makeHex(baseH + dir * spread * 2, clamp(baseS + rand(0, 10), 50, 86), rand(44, 58)),
        makeHex(baseH - dir * spread * 0.7, rand(14, 28), rand(90, 96)),
        makeHex(baseH + dir * spread * 0.5, rand(24, 42), rand(13, 22)),
      ];
      break;
    }

    case 'complementary': {
      const compH = wrapHue(baseH + 180);
      generatedHexes = [
        makeHex(baseH, clamp(baseS + rand(-4, 10), 58, 88), rand(44, 55)),
        makeHex(compH, clamp(baseS + rand(-8, 8), 55, 86), rand(48, 60)),
        makeHex(wrapHue(baseH + rand(-18, 18)), clamp(baseS - 18, 35, 68), rand(64, 76)),
        makeHex(baseH, rand(12, 24), rand(92, 96)),
        makeHex(compH, rand(26, 44), rand(13, 21)),
      ];
      break;
    }

    case 'triadic': {
      const h2 = wrapHue(baseH + 120 + rand(-10, 10));
      const h3 = wrapHue(baseH + 240 + rand(-10, 10));
      generatedHexes = [
        makeHex(baseH, clamp(baseS + rand(-4, 8), 58, 86), rand(45, 55)),
        makeHex(h2, clamp(baseS - rand(4, 14), 50, 80), rand(46, 58)),
        makeHex(h3, clamp(baseS - rand(2, 12), 52, 82), rand(50, 62)),
        makeHex(baseH, rand(10, 22), rand(92, 96)),
        makeHex(baseH, rand(22, 38), rand(12, 20)),
      ];
      break;
    }

    case 'monochromatic': {
      const sat = clamp(anchorHsl.s < 20 ? rand(48, 76) : anchorHsl.s, 40, 84);
      generatedHexes = [
        makeHex(baseH, sat, rand(46, 54)),
        makeHex(baseH, clamp(sat - 10, 28, 76), rand(62, 72)),
        makeHex(baseH, clamp(sat + 6, 42, 88), rand(33, 42)),
        makeHex(baseH, clamp(sat * 0.35, 10, 30), rand(91, 96)),
        makeHex(baseH, clamp(sat * 0.55, 18, 46), rand(12, 19)),
      ];
      break;
    }

    case 'random':
    default: {
      // Curated modern palette with distinct role contrast
      const offset1 = rand(35, 140);
      const offset2 = rand(170, 290);
      generatedHexes = [
        makeHex(baseH, rand(60, 88), rand(44, 56)),
        makeHex(baseH + offset1, rand(52, 82), rand(46, 60)),
        makeHex(baseH + offset2, rand(58, 88), rand(48, 62)),
        makeHex(baseH + rand(-30, 30), rand(8, 22), rand(91, 97)),
        makeHex(baseH + rand(-25, 25), rand(18, 40), rand(11, 20)),
      ];
      break;
    }
  }

  return current.map((swatch, idx) =>
    swatch.locked
      ? swatch
      : {
          ...swatch,
          hex: generatedHexes[idx] ?? swatch.hex,
        }
  );
}
