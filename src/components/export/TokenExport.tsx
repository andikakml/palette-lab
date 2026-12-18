import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Check, Copy, Download } from 'lucide-react';
import type { HarmonyMode, Swatch } from '../../types/palette';
import {
  exportCssVariables,
  exportJsonTokens,
  exportTailwindV3,
  exportTailwindV4,
} from '../../utils/exporters';
import {
  downloadPalettePng,
  renderPaletteCardToCanvas,
} from '../../utils/pngExport';

interface TokenExportProps {
  swatches: Swatch[];
  harmony: HarmonyMode;
  paletteName: string;
  onPaletteNameChange: (name: string) => void;
  onCopyText: (text: string, label: string) => void;
  onSavePalette: () => void;
}

type ExportFormatTab = 'css' | 'tailwind4' | 'tailwind3' | 'json' | 'png';

const EXPORT_TABS: Array<{
  id: ExportFormatTab;
  label: string;
  ext: string;
  mime: string;
}> = [
  { id: 'css', label: 'CSS Variables', ext: 'css', mime: 'text/css' },
  { id: 'tailwind4', label: 'Tailwind v4', ext: 'css', mime: 'text/css' },
  { id: 'tailwind3', label: 'Tailwind v3', ext: 'js', mime: 'application/javascript' },
  { id: 'json', label: 'JSON Tokens', ext: 'json', mime: 'application/json' },
  { id: 'png', label: 'Kartu PNG', ext: 'png', mime: 'image/png' },
];

export function TokenExport({
  swatches,
  harmony,
  paletteName,
  onPaletteNameChange,
  onCopyText,
  onSavePalette,
}: TokenExportProps) {
  const [formatTab, setFormatTab] = useState<ExportFormatTab>('css');
  const [includeShades, setIncludeShades] = useState(true);
  const [valueFormat, setValueFormat] = useState<'hex' | 'oklch'>('hex');
  const [justCopied, setJustCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const codeOutput = useMemo(() => {
    const opts = {
      includeShades,
      valueFormat,
      paletteName,
    };
    switch (formatTab) {
      case 'css':
        return exportCssVariables(swatches, opts);
      case 'tailwind4':
        return exportTailwindV4(swatches, opts);
      case 'tailwind3':
        return exportTailwindV3(swatches, opts);
      case 'json':
        return exportJsonTokens(swatches, opts);
      case 'png':
      default:
        return '';
    }
  }, [swatches, formatTab, includeShades, valueFormat, paletteName]);

  useEffect(() => {
    if (formatTab === 'png' && canvasRef.current) {
      renderPaletteCardToCanvas(canvasRef.current, swatches, paletteName, harmony);
    }
  }, [formatTab, swatches, paletteName, harmony]);

  const activeMeta = EXPORT_TABS.find((t) => t.id === formatTab)!;

  const handleCopyCode = () => {
    onCopyText(codeOutput, activeMeta.label);
    setJustCopied(true);
    window.setTimeout(() => setJustCopied(false), 1600);
  };

  const handleDownloadCode = () => {
    const slug =
      paletteName
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'palette-lab';
    const filename =
      formatTab === 'tailwind3'
        ? 'tailwind.config.js'
        : `${slug}-${formatTab}.${activeMeta.ext}`;

    const blob = new Blob([codeOutput], { type: activeMeta.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    downloadPalettePng(swatches, paletteName, harmony);
    onCopyText('', 'Kartu Palet PNG berhasil diunduh');
  };

  return (
    <div className="space-y-6">
      {/* Clean Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-zinc-950">
            Export Design Tokens
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Salin atau unduh token siap pakai untuk proyek web dan desain kamu.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={paletteName}
            onChange={(e) => onPaletteNameChange(e.target.value)}
            placeholder="Nama palet..."
            aria-label="Nama palet untuk ekspor"
            className="w-44 rounded-full border border-zinc-200 bg-zinc-50/70 px-3.5 py-1.5 text-xs font-medium text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={onSavePalette}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
          >
            <Bookmark className="h-3.5 w-3.5" />
            Simpan
          </button>
        </div>
      </div>

      {/* Format Tabs + Minimal Inline Options */}
      <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-1">
          {EXPORT_TABS.map((tab) => {
            const isActive = formatTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFormatTab(tab.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {formatTab !== 'png' ? (
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-zinc-600">
              <input
                type="checkbox"
                checked={includeShades}
                onChange={(e) => setIncludeShades(e.target.checked)}
                className="h-3.5 w-3.5 rounded border-zinc-300 accent-zinc-950"
              />
              <span>Skala 50–950</span>
            </label>

            <div className="inline-flex rounded-full bg-zinc-100 p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setValueFormat('hex')}
                className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                  valueFormat === 'hex'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                HEX
              </button>
              <button
                type="button"
                onClick={() => setValueFormat('oklch')}
                className={`rounded-full px-2.5 py-0.5 font-medium transition ${
                  valueFormat === 'oklch'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                OKLCH
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" />
            Unduh Kartu PNG
          </button>
        )}
      </div>

      {/* Output Area */}
      {formatTab === 'png' ? (
        <div className="rounded-3xl border border-zinc-200/80 bg-zinc-50 p-4 sm:p-6">
          <canvas
            ref={canvasRef}
            className="mx-auto block h-auto w-full max-w-4xl rounded-2xl shadow-sm"
          />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
          <div className="flex items-center justify-between border-b border-zinc-800/90 px-5 py-3">
            <span className="font-mono text-xs text-zinc-400">
              {activeMeta.label} • {includeShades ? '60 token' : '5 token'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadCode}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
              >
                <Download className="h-3 w-3" />
                Unduh
              </button>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                {justCopied ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Salin Kode
                  </>
                )}
              </button>
            </div>
          </div>

          <pre className="max-h-[520px] overflow-auto p-5 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{codeOutput}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
