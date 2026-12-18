import {
  ArrowLeft,
  ArrowRight,
  Copy,
  GripHorizontal,
  Lock,
  SlidersHorizontal,
  Unlock,
} from 'lucide-react';
import type { ColorFormat, Swatch } from '../../types/palette';
import { formatColor, getReadableTextColor } from '../../utils/colorMath';

interface SwatchCardProps {
  swatch: Swatch;
  index: number;
  total: number;
  colorFormat: ColorFormat;
  isEditing: boolean;
  isScaleActive: boolean;
  isDragging: boolean;
  isDragOver: boolean;
  onToggleLock: () => void;
  onToggleEdit: () => void;
  onSelectScale: () => void;
  onCopy: () => void;
  onMoveLeft: () => void;
  onMoveRight: () => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: () => void;
  onDragEnd: () => void;
}

export function SwatchCard({
  swatch,
  index,
  total,
  colorFormat,
  isEditing,
  isScaleActive,
  isDragging,
  isDragOver,
  onToggleLock,
  onToggleEdit,
  onSelectScale,
  onCopy,
  onMoveLeft,
  onMoveRight,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
}: SwatchCardProps) {
  const textColor = getReadableTextColor(swatch.hex);
  const isLightText = textColor === '#FFFFFF';
  const formattedPrimary = formatColor(swatch.hex, colorFormat);

  const subtleBtnClass = isLightText
    ? 'hover:bg-white/18 text-white/90 hover:text-white'
    : 'hover:bg-black/10 text-zinc-900/80 hover:text-zinc-950';

  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={onSelectScale}
      className={`group relative flex min-h-[128px] flex-col justify-between p-5 transition-all duration-200 lg:min-h-[410px] ${
        isDragging ? 'opacity-50' : ''
      } ${isDragOver ? 'ring-2 ring-inset ring-white/80' : ''}`}
      style={{ backgroundColor: swatch.hex, color: textColor }}
    >
      {/* Top Row: Minimal hover controls + persistent Lock state */}
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex cursor-grab items-center gap-1 text-[11px] font-medium opacity-0 transition-opacity group-hover:opacity-75 active:cursor-grabbing"
          title="Seret untuk mengubah urutan"
        >
          <GripHorizontal className="h-4 w-4" />
        </span>

        <div
          className={`flex items-center gap-0.5 transition-opacity duration-150 ${
            swatch.locked || isEditing
              ? 'opacity-100'
              : 'opacity-100 lg:opacity-0 lg:group-hover:opacity-100'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onMoveLeft}
            disabled={index === 0}
            title="Geser ke kiri"
            aria-label="Geser ke kiri"
            className={`hidden rounded-lg p-1.5 transition disabled:opacity-20 lg:inline-flex ${subtleBtnClass}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onMoveRight}
            disabled={index === total - 1}
            title="Geser ke kanan"
            aria-label="Geser ke kanan"
            className={`hidden rounded-lg p-1.5 transition disabled:opacity-20 lg:inline-flex ${subtleBtnClass}`}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleEdit}
            title="Atur warna & token"
            aria-label="Atur warna"
            className={`rounded-lg p-1.5 transition ${
              isEditing
                ? isLightText
                  ? 'bg-white text-zinc-950'
                  : 'bg-zinc-950 text-white'
                : subtleBtnClass
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleLock}
            title={swatch.locked ? 'Buka kunci warna' : 'Kunci warna'}
            aria-label={swatch.locked ? 'Buka kunci warna' : 'Kunci warna'}
            className={`rounded-lg p-1.5 transition ${
              swatch.locked
                ? isLightText
                  ? 'bg-white/25 text-white'
                  : 'bg-black/15 text-zinc-950'
                : subtleBtnClass
            }`}
          >
            {swatch.locked ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Unlock className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom: Clean Typographic Color Identity */}
      <div className="mt-auto pt-4" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={onCopy}
          title={`Klik untuk menyalin ${formattedPrimary}`}
          className="group/copy -mx-2 flex w-full flex-col items-start rounded-xl px-2 py-1.5 text-left transition hover:bg-black/8 focus:outline-none"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span className="font-mono text-xl font-semibold tracking-tight">
              {swatch.hex}
            </span>
            <Copy className="h-3.5 w-3.5 opacity-0 transition group-hover/copy:opacity-80" />
          </div>

          <div className="mt-0.5 flex w-full items-center justify-between gap-2">
            <span className="text-xs font-medium capitalize opacity-75">
              {swatch.name}
            </span>
            {colorFormat !== 'hex' && (
              <span className="truncate font-mono text-[10px] opacity-65">
                {formattedPrimary}
              </span>
            )}
          </div>
        </button>

        {/* Active Scale Indicator Dot */}
        <div className="mt-2 flex items-center gap-1.5">
          <span
            className={`h-1 rounded-full transition-all ${
              isScaleActive ? 'w-6 opacity-90' : 'w-1.5 opacity-0 group-hover:opacity-40'
            }`}
            style={{ backgroundColor: textColor }}
          />
        </div>
      </div>
    </div>
  );
}
