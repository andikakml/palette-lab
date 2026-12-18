export type HarmonyMode =
  | 'random'
  | 'analogous'
  | 'complementary'
  | 'triadic'
  | 'monochromatic';

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';

export type AppTab = 'generator' | 'contrast' | 'preview' | 'export';

export interface Swatch {
  id: string;
  hex: string;
  name: string;
  locked: boolean;
}

export const SHADE_STEPS = [
  50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950,
] as const;

export type ShadeStep = (typeof SHADE_STEPS)[number];

export type ShadeScale = Record<ShadeStep, string>;

export interface SavedPalette {
  id: string;
  name: string;
  harmony: HarmonyMode;
  swatches: Array<{ hex: string; name: string }>;
  createdAt: number;
}

export interface RGB {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

export interface HSL {
  h: number; // 0-360
  s: number; // 0-100
  l: number; // 0-100
}

export interface OKLab {
  L: number; // 0-1
  a: number;
  b: number;
}

export interface OKLCH {
  l: number; // 0-1
  c: number; // 0-0.4
  h: number; // 0-360
}

export interface ToastMessage {
  id: string;
  text: string;
  swatchHex?: string;
}
