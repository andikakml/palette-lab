import type { HarmonyMode, SavedPalette, Swatch } from '../types/palette';
import { normalizeHex } from './colorMath';
import { DEFAULT_SWATCH_NAMES } from './harmony';

const STORAGE_KEY = 'palette-lab:favorites:v1';

const VALID_HARMONIES = new Set<HarmonyMode>([
  'random',
  'analogous',
  'complementary',
  'triadic',
  'monochromatic',
]);

export function loadSavedPalettes(): SavedPalette[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedPalette =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Array.isArray(item.swatches) &&
        item.swatches.length === 5
    );
  } catch {
    return [];
  }
}

export function persistSavedPalettes(palettes: SavedPalette[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(palettes));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function encodePaletteToSearch(
  swatches: Swatch[],
  harmony: HarmonyMode,
  paletteName: string
): string {
  const params = new URLSearchParams();
  params.set(
    'p',
    swatches.map((s) => s.hex.replace(/^#/, '').toLowerCase()).join('-')
  );
  params.set('m', harmony);
  if (paletteName.trim()) {
    params.set('n', paletteName.trim());
  }
  const hasCustomNames = swatches.some(
    (s, idx) => s.name !== DEFAULT_SWATCH_NAMES[idx]
  );
  if (hasCustomNames) {
    params.set('t', swatches.map((s) => s.name).join(','));
  }
  return `?${params.toString()}`;
}

export function decodePaletteFromSearch(search: string): {
  swatches: Swatch[];
  harmony: HarmonyMode;
  name?: string;
} | null {
  try {
    const params = new URLSearchParams(search);
    const rawColors = params.get('p');
    if (!rawColors) return null;

    const hexParts = rawColors
      .split('-')
      .map((part) => normalizeHex(part))
      .filter((h): h is string => h !== null);

    if (hexParts.length !== 5) return null;

    const rawMode = params.get('m') as HarmonyMode | null;
    const harmony: HarmonyMode =
      rawMode && VALID_HARMONIES.has(rawMode) ? rawMode : 'random';

    const rawNames = params.get('t')?.split(',') ?? [];
    const swatches: Swatch[] = hexParts.map((hex, idx) => ({
      id: `sw-${idx + 1}`,
      hex,
      name: rawNames[idx]?.trim() || DEFAULT_SWATCH_NAMES[idx],
      locked: false,
    }));

    const name = params.get('n')?.trim() || undefined;
    return { swatches, harmony, name };
  } catch {
    return null;
  }
}
