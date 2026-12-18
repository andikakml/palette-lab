import { describe, expect, it } from 'vitest';
import {
  formatColor,
  getContrastRatio,
  hexToHsl,
  hexToOklch,
  hslToHex,
  normalizeHex,
  oklchToHex,
} from './colorMath';
import { autoFixContrast, evaluateContrast } from './contrast';
import { generateShadeScale } from './shades';
import { generateHarmonyPalette, INITIAL_SWATCHES } from './harmony';
import { decodePaletteFromSearch, encodePaletteToSearch } from './storage';
import {
  exportCssVariables,
  exportJsonTokens,
  exportTailwindV4,
} from './exporters';
import { SHADE_STEPS } from '../types/palette';

describe('colorMath', () => {
  it('normalizes 3-digit and 6-digit hex codes', () => {
    expect(normalizeHex('#abc')).toBe('#AABBCC');
    expect(normalizeHex('2563eb')).toBe('#2563EB');
    expect(normalizeHex('invalid')).toBeNull();
  });

  it('roundtrips HEX -> HSL -> HEX and HEX -> OKLCH -> HEX accurately', () => {
    const samples = ['#2563EB', '#EF4444', '#10B981', '#F59E0B', '#18181B'];
    for (const hex of samples) {
      const hslHex = hslToHex(hexToHsl(hex));
      expect(hslHex).toMatch(/^#[0-9A-F]{6}$/);

      const oklchHex = oklchToHex(hexToOklch(hex));
      expect(oklchHex).toBe(hex);
    }
  });

  it('formats colors in HEX, RGB, HSL, and OKLCH', () => {
    expect(formatColor('#2563EB', 'hex')).toBe('#2563EB');
    expect(formatColor('#2563EB', 'rgb')).toBe('rgb(37, 99, 235)');
    expect(formatColor('#2563EB', 'hsl')).toMatch(/^hsl\(\d+, \d+%, \d+%\)$/);
    expect(formatColor('#2563EB', 'oklch')).toMatch(/^oklch\([\d.]+ [\d.]+ [\d.]+\)$/);
  });
});

describe('WCAG contrast & auto-fix', () => {
  it('computes exact WCAG reference contrast ratios', () => {
    expect(getContrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 2);
    expect(getContrastRatio('#767676', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#767676', '#FFFFFF')).toBeLessThan(4.6);

    const failEval = evaluateContrast('#9CA3AF', '#FFFFFF');
    expect(failEval.aaNormal).toBe(false);
    expect(failEval.rating).toBe('Fail');
  });

  it('auto-fixes failing foreground colors to pass WCAG AA (>= 4.5:1)', () => {
    const failingPairs: Array<[string, string]> = [
      ['#93C5FD', '#FFFFFF'],
      ['#FDE047', '#FFFFFF'],
      ['#374151', '#111827'],
      ['#FB7185', '#FFF1F2'],
    ];

    for (const [fg, bg] of failingPairs) {
      const fix = autoFixContrast(fg, bg, 4.5, 'foreground');
      expect(fix.changed).toBe(true);
      expect(fix.achievable).toBe(true);
      expect(getContrastRatio(fix.suggestedHex, bg)).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('shade scale, harmony & exporters', () => {
  it('generates 11 monotonically darkening shades (50-950) containing base hex', () => {
    const scale = generateShadeScale('#2563EB');
    expect(Object.keys(scale)).toHaveLength(11);
    expect(Object.values(scale)).toContain('#2563EB');

    for (let i = 0; i < SHADE_STEPS.length - 1; i++) {
      const lCurr = hexToOklch(scale[SHADE_STEPS[i]]).l;
      const lNext = hexToOklch(scale[SHADE_STEPS[i + 1]]).l;
      expect(lCurr).toBeGreaterThan(lNext);
    }
  });

  it('preserves locked swatches when generating harmony palettes', () => {
    const lockedInput = INITIAL_SWATCHES.map((s, idx) =>
      idx === 0 ? { ...s, locked: true } : s
    );
    const next = generateHarmonyPalette('analogous', lockedInput);
    expect(next).toHaveLength(5);
    expect(next[0].hex).toBe(lockedInput[0].hex);
  });

  it('roundtrips palette URL query encoding and decoding', () => {
    const search = encodePaletteToSearch(INITIAL_SWATCHES, 'triadic', 'Ocean Lab');
    const decoded = decodePaletteFromSearch(search);
    expect(decoded).not.toBeNull();
    expect(decoded?.harmony).toBe('triadic');
    expect(decoded?.name).toBe('Ocean Lab');
    expect(decoded?.swatches.map((s) => s.hex)).toEqual(
      INITIAL_SWATCHES.map((s) => s.hex)
    );
  });

  it('generates valid CSS, Tailwind v4, and JSON exports', () => {
    const css = exportCssVariables(INITIAL_SWATCHES, {
      includeShades: true,
      valueFormat: 'hex',
      paletteName: 'Studio',
    });
    expect(css).toContain(':root {');
    expect(css).toContain('--color-primary-500:');

    const tw4 = exportTailwindV4(INITIAL_SWATCHES, {
      includeShades: false,
      valueFormat: 'oklch',
    });
    expect(tw4).toContain('@theme {');
    expect(tw4).toContain('oklch(');

    const json = exportJsonTokens(INITIAL_SWATCHES, {
      includeShades: true,
      valueFormat: 'hex',
    });
    const parsed = JSON.parse(json);
    expect(parsed.color.primary['500']).toBeDefined();
  });
});
