import { useState } from 'react';
import { Moon, Shuffle, Sun } from 'lucide-react';
import type { Swatch } from '../../types/palette';
import { PreviewShowcase } from './PreviewShowcase';

interface LivePreviewProps {
  swatches: Swatch[];
  onGenerate: () => void;
}

export function LivePreview({ swatches, onGenerate }: LivePreviewProps) {
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');

  return (
    <div className="space-y-6">
      {/* Clean Top Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-zinc-950">
            Live UI Preview
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Uji kenyamanan palet warna langsung pada komponen produk nyata.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Compact 5-dot active palette indicator */}
          <div className="hidden items-center gap-1 pr-1 sm:flex">
            {swatches.map((sw) => (
              <span
                key={sw.id}
                title={`${sw.name}: ${sw.hex}`}
                className="h-4 w-4 rounded-full ring-1 ring-black/15"
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>

          {/* Clean Light/Dark Switch */}
          <div className="inline-flex items-center rounded-full bg-zinc-100 p-1">
            <button
              type="button"
              onClick={() => setThemeMode('light')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition ${
                themeMode === 'light'
                  ? 'bg-white text-zinc-950 shadow-2xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
              Terang
            </button>
            <button
              type="button"
              onClick={() => setThemeMode('dark')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium transition ${
                themeMode === 'dark'
                  ? 'bg-zinc-900 text-white shadow-2xs'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              Gelap
            </button>
          </div>

          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Acak
          </button>
        </div>
      </div>

      {/* Realistic UI Preview Frame */}
      <PreviewShowcase swatches={swatches} themeMode={themeMode} />
    </div>
  );
}
