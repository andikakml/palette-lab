import { SHADE_STEPS, type ColorFormat, type Swatch } from '../types/palette';
import { formatColor, sanitizeTokenName } from './colorMath';
import { generateShadeScale } from './shades';

export interface ExportOptions {
  includeShades: boolean;
  valueFormat: Extract<ColorFormat, 'hex' | 'oklch'>;
  paletteName?: string;
}

function getUniqueTokenNames(swatches: Swatch[]): string[] {
  const counts = new Map<string, number>();
  return swatches.map((sw, idx) => {
    const base = sanitizeTokenName(sw.name, `color-${idx + 1}`);
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    return seen === 0 ? base : `${base}-${seen + 1}`;
  });
}

export function exportCssVariables(
  swatches: Swatch[],
  options: ExportOptions
): string {
  const names = getUniqueTokenNames(swatches);
  const lines: string[] = [
    `/* Palette Lab — ${options.paletteName?.trim() || 'Custom Palette'} */`,
    ':root {',
  ];

  swatches.forEach((sw, idx) => {
    const token = names[idx];
    const baseVal = formatColor(sw.hex, options.valueFormat);
    lines.push(`  --color-${token}: ${baseVal};`);

    if (options.includeShades) {
      const scale = generateShadeScale(sw.hex);
      SHADE_STEPS.forEach((step) => {
        const shadeVal = formatColor(scale[step], options.valueFormat);
        lines.push(`  --color-${token}-${step}: ${shadeVal};`);
      });
      if (idx < swatches.length - 1) lines.push('');
    }
  });

  lines.push('}');
  return lines.join('\n');
}

export function exportTailwindV4(
  swatches: Swatch[],
  options: ExportOptions
): string {
  const names = getUniqueTokenNames(swatches);
  const lines: string[] = [
    `/* Tailwind CSS v4 (@theme) — ${options.paletteName?.trim() || 'Custom Palette'} */`,
    '@import "tailwindcss";',
    '',
    '@theme {',
  ];

  swatches.forEach((sw, idx) => {
    const token = names[idx];
    const baseVal = formatColor(sw.hex, options.valueFormat);
    lines.push(`  --color-${token}: ${baseVal};`);

    if (options.includeShades) {
      const scale = generateShadeScale(sw.hex);
      SHADE_STEPS.forEach((step) => {
        const shadeVal = formatColor(scale[step], options.valueFormat);
        lines.push(`  --color-${token}-${step}: ${shadeVal};`);
      });
      if (idx < swatches.length - 1) lines.push('');
    }
  });

  lines.push('}');
  return lines.join('\n');
}

export function exportTailwindV3(
  swatches: Swatch[],
  options: ExportOptions
): string {
  const names = getUniqueTokenNames(swatches);
  const colorsObj: Record<string, string | Record<string, string>> = {};

  swatches.forEach((sw, idx) => {
    const token = names[idx];
    const baseVal = formatColor(sw.hex, options.valueFormat);

    if (options.includeShades) {
      const scale = generateShadeScale(sw.hex);
      const shadeObj: Record<string, string> = { DEFAULT: baseVal };
      SHADE_STEPS.forEach((step) => {
        shadeObj[String(step)] = formatColor(scale[step], options.valueFormat);
      });
      colorsObj[token] = shadeObj;
    } else {
      colorsObj[token] = baseVal;
    }
  });

  const indented = JSON.stringify(colorsObj, null, 2)
    .split('\n')
    .map((line, i) => (i === 0 ? line : `        ${line}`))
    .join('\n');

  return [
    `// tailwind.config.js — ${options.paletteName?.trim() || 'Custom Palette'}`,
    '/** @type {import("tailwindcss").Config} */',
    'export default {',
    '  theme: {',
    '    extend: {',
    `      colors: ${indented},`,
    '    },',
    '  },',
    '};',
  ].join('\n');
}

export function exportJsonTokens(
  swatches: Swatch[],
  options: ExportOptions
): string {
  const names = getUniqueTokenNames(swatches);
  const colorTokens: Record<string, unknown> = {};

  swatches.forEach((sw, idx) => {
    const token = names[idx];
    if (options.includeShades) {
      const scale = generateShadeScale(sw.hex);
      const scaleEntries: Record<string, unknown> = {
        DEFAULT: {
          $type: 'color',
          $value: formatColor(sw.hex, options.valueFormat),
          hex: sw.hex,
          oklch: formatColor(sw.hex, 'oklch'),
        },
      };
      SHADE_STEPS.forEach((step) => {
        scaleEntries[String(step)] = {
          $type: 'color',
          $value: formatColor(scale[step], options.valueFormat),
        };
      });
      colorTokens[token] = scaleEntries;
    } else {
      colorTokens[token] = {
        $type: 'color',
        $value: formatColor(sw.hex, options.valueFormat),
        hex: sw.hex,
        rgb: formatColor(sw.hex, 'rgb'),
        hsl: formatColor(sw.hex, 'hsl'),
        oklch: formatColor(sw.hex, 'oklch'),
      };
    }
  });

  return JSON.stringify(
    {
      $schema: 'https://tr.designtokens.org/format/',
      meta: {
        name: options.paletteName?.trim() || 'Palette Lab Export',
        generator: 'Palette Lab',
      },
      color: colorTokens,
    },
    null,
    2
  );
}
