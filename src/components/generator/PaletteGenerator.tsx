import { useState } from 'react';
import { Bookmark, Redo2, Undo2, Unlock } from 'lucide-react';
import type { ColorFormat, HarmonyMode, Swatch } from '../../types/palette';
import { HARMONY_MODES } from '../../utils/harmony';
import { ShadeScalePanel } from './ShadeScalePanel';
import { SwatchCard } from './SwatchCard';
import { SwatchEditor } from './SwatchEditor';

interface PaletteGeneratorProps {
  swatches: Swatch[];
  harmony: HarmonyMode;
  colorFormat: ColorFormat;
  paletteName: string;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onSavePalette: () => void;
  onPaletteNameChange: (name: string) => void;
  onHarmonyChange: (mode: HarmonyMode) => void;
  onColorFormatChange: (format: ColorFormat) => void;
  onToggleLock: (id: string) => void;
  onUnlockAll: () => void;
  onUpdateHex: (id: string, hex: string) => void;
  onUpdateName: (id: string, name: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onCopyColor: (hex: string, label?: string) => void;
}

const COLOR_FORMATS: Array<{ id: ColorFormat; label: string }> = [
  { id: 'hex', label: 'HEX' },
  { id: 'rgb', label: 'RGB' },
  { id: 'hsl', label: 'HSL' },
  { id: 'oklch', label: 'OKLCH' },
];

export function PaletteGenerator({
  swatches,
  harmony,
  colorFormat,
  paletteName,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onSavePalette,
  onPaletteNameChange,
  onHarmonyChange,
  onColorFormatChange,
  onToggleLock,
  onUnlockAll,
  onUpdateHex,
  onUpdateName,
  onReorder,
  onCopyColor,
}: PaletteGeneratorProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [scaleSwatchId, setScaleSwatchId] = useState<string>(
    swatches[0]?.id ?? 'sw-1'
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const lockedCount = swatches.filter((s) => s.locked).length;
  const editingSwatch = swatches.find((s) => s.id === editingId) ?? null;

  return (
    <div className="space-y-7">
      {/* Clean Minimal Control Strip */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Editable Palette Title + Harmony Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={paletteName}
            onChange={(e) => onPaletteNameChange(e.target.value)}
            placeholder="Beri nama palet..."
            aria-label="Nama palet"
            className="w-44 rounded-lg border border-transparent bg-transparent px-2 py-1 font-display text-lg font-bold tracking-tight text-zinc-950 transition hover:border-zinc-200 hover:bg-zinc-50 focus:border-zinc-300 focus:bg-white focus:outline-none"
          />

          <span className="hidden h-4 w-px bg-zinc-200 sm:inline-block" />

          <div className="flex flex-wrap items-center gap-1">
            {HARMONY_MODES.map((mode) => {
              const isActive = harmony === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => onHarmonyChange(mode.id)}
                  title={mode.description}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    isActive
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Right Utility Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={colorFormat}
            onChange={(e) => onColorFormatChange(e.target.value as ColorFormat)}
            aria-label="Format salin warna"
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-zinc-700 transition hover:border-zinc-300 focus:border-zinc-900 focus:outline-none"
          >
            {COLOR_FORMATS.map((fmt) => (
              <option key={fmt.id} value={fmt.id}>
                Salin: {fmt.label}
              </option>
            ))}
          </select>

          {lockedCount > 0 && (
            <button
              type="button"
              onClick={onUnlockAll}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950"
            >
              <Unlock className="h-3.5 w-3.5" />
              <span>Buka ({lockedCount})</span>
            </button>
          )}

          <div className="flex items-center gap-0.5 rounded-full border border-zinc-200 bg-white p-0.5">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title="Urungkan"
              aria-label="Urungkan"
              className="rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-30"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title="Ulangi"
              aria-label="Ulangi"
              className="rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950 disabled:opacity-30"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onSavePalette}
            title="Simpan palet ke Koleksi"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Simpan</span>
          </button>
        </div>
      </div>

      {/* Seamless Hero 5-Color Swatch Strip */}
      <section aria-label="Palet 5 warna" className="space-y-3">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl shadow-sm ring-1 ring-black/8 lg:grid-cols-5">
          {swatches.map((swatch, idx) => (
            <SwatchCard
              key={swatch.id}
              swatch={swatch}
              index={idx}
              total={swatches.length}
              colorFormat={colorFormat}
              isEditing={editingId === swatch.id}
              isScaleActive={scaleSwatchId === swatch.id}
              isDragging={dragIndex === idx}
              isDragOver={dragOverIndex === idx && dragIndex !== idx}
              onToggleLock={() => onToggleLock(swatch.id)}
              onToggleEdit={() =>
                setEditingId((prev) => (prev === swatch.id ? null : swatch.id))
              }
              onSelectScale={() => setScaleSwatchId(swatch.id)}
              onCopy={() => onCopyColor(swatch.hex, swatch.name)}
              onMoveLeft={() => idx > 0 && onReorder(idx, idx - 1)}
              onMoveRight={() =>
                idx < swatches.length - 1 && onReorder(idx, idx + 1)
              }
              onDragStart={() => setDragIndex(idx)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverIndex(idx);
              }}
              onDrop={() => {
                if (dragIndex !== null && dragIndex !== idx) {
                  onReorder(dragIndex, idx);
                }
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDragOverIndex(null);
              }}
            />
          ))}
        </div>

        <p className="text-center text-xs text-zinc-400">
          Tekan <kbd className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600">Space</kbd> untuk generate instan • Klik kode warna untuk menyalin • Arahkan kursor untuk mengunci atau mengatur
        </p>
      </section>

      {/* Spacious Inline Color Editor (only shown when user clicks Adjust) */}
      {editingSwatch && (
        <SwatchEditor
          swatch={editingSwatch}
          onChangeHex={(hex) => onUpdateHex(editingSwatch.id, hex)}
          onChangeName={(name) => onUpdateName(editingSwatch.id, name)}
          onClose={() => setEditingId(null)}
        />
      )}

      {/* Calm Perceptual Shade Scale 50-950 */}
      <ShadeScalePanel
        swatches={swatches}
        activeSwatchId={scaleSwatchId}
        onSelectSwatch={setScaleSwatchId}
        colorFormat={colorFormat}
        onCopyColor={onCopyColor}
      />
    </div>
  );
}
