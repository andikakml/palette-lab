import { useMemo } from 'react';
import { SHADE_STEPS, type ColorFormat, type Swatch } from '../../types/palette';
import { formatColor, getReadableTextColor } from '../../utils/colorMath';
import { generateShadeScale, getClosestShadeStep } from '../../utils/shades';

interface ShadeScalePanelProps {
  swatches: Swatch[];
  activeSwatchId: string;
  onSelectSwatch: (id: string) => void;
  colorFormat: ColorFormat;
  onCopyColor: (hex: string, label?: string) => void;
}

export function ShadeScalePanel({
  swatches,
  activeSwatchId,
  onSelectSwatch,
  colorFormat,
  onCopyColor,
}: ShadeScalePanelProps) {
  const activeSwatch =
    swatches.find((s) => s.id === activeSwatchId) ?? swatches[0];

  const scale = useMemo(
    () => generateShadeScale(activeSwatch.hex),
    [activeSwatch.hex]
  );

  const anchorStep = useMemo(
    () => getClosestShadeStep(activeSwatch.hex),
    [activeSwatch.hex]
  );

  return (
    <section className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <h2 className="font-display text-sm font-semibold text-zinc-900">
            Skala Warna 50–950
          </h2>
          <span className="text-xs text-zinc-400">
            Klik kotak untuk salin ({colorFormat.toUpperCase()})
          </span>
        </div>

        {/* Clean Swatch Switcher */}
        <div className="flex items-center gap-1.5">
          {swatches.map((sw) => {
            const isSelected = sw.id === activeSwatch.id;
            return (
              <button
                key={sw.id}
                type="button"
                onClick={() => onSelectSwatch(sw.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  isSelected
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
                  style={{ backgroundColor: sw.hex }}
                />
                <span className="capitalize">{sw.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Seamless 11-Step Scale Strip */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 lg:grid-cols-11">
        {SHADE_STEPS.map((step) => {
          const hex = scale[step];
          const textColor = getReadableTextColor(hex);
          const isBase = step === anchorStep;
          const formatted = formatColor(hex, colorFormat);

          return (
            <button
              key={step}
              type="button"
              onClick={() => onCopyColor(hex, `${activeSwatch.name}-${step}`)}
              title={`Salin ${activeSwatch.name}-${step}: ${formatted}`}
              className="group flex h-20 flex-col justify-between rounded-xl p-2.5 text-left ring-1 ring-inset ring-black/6 transition-transform duration-150 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-zinc-900"
              style={{
                backgroundColor: hex,
                color: textColor,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold">
                  {step}
                </span>
                {isBase && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: textColor }}
                    title="Warna dasar"
                  />
                )}
              </div>
              <span className="font-mono text-[10px] opacity-80 transition group-hover:opacity-100">
                {hex}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
