import { useState } from 'react';
import { Bookmark, Check, Clock, Plus, Share2, Trash2, X } from 'lucide-react';
import type { HarmonyMode, SavedPalette, Swatch } from '../types/palette';

interface SavedPalettesDrawerProps {
  open: boolean;
  onClose: () => void;
  savedPalettes: SavedPalette[];
  currentSwatches: Swatch[];
  currentHarmony: HarmonyMode;
  paletteName: string;
  onPaletteNameChange: (name: string) => void;
  onSaveCurrent: (name: string) => void;
  onLoadPalette: (palette: SavedPalette) => void;
  onDeletePalette: (id: string) => void;
  onShareSaved: (palette: SavedPalette) => void;
}

export function SavedPalettesDrawer({
  open,
  onClose,
  savedPalettes,
  currentSwatches,
  currentHarmony,
  paletteName,
  onPaletteNameChange,
  onSaveCurrent,
  onLoadPalette,
  onDeletePalette,
  onShareSaved,
}: SavedPalettesDrawerProps) {
  const [inputName, setInputName] = useState(paletteName);

  if (!open) return null;

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName =
      inputName.trim() || paletteName.trim() || `Palet ${savedPalettes.length + 1}`;
    onPaletteNameChange(finalName);
    onSaveCurrent(finalName);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Latar Belakang */}
      <div
        className="fixed inset-0 bg-zinc-950/30 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Panel Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-zinc-900" />
            <h2 className="font-display text-base font-bold text-zinc-950">
              Palet Tersimpan
            </h2>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-600">
              {savedPalettes.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-950"
            aria-label="Tutup koleksi"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form Simpan Palet Saat Ini */}
        <form
          onSubmit={handleSaveSubmit}
          className="border-b border-zinc-200 bg-zinc-50/70 p-5"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Simpan Palet Saat Ini
          </p>
          <div className="mb-3 flex h-8 overflow-hidden rounded-lg border border-zinc-200 shadow-2xs">
            {currentSwatches.map((sw) => (
              <div
                key={sw.id}
                className="flex-1"
                style={{ backgroundColor: sw.hex }}
                title={`${sw.name}: ${sw.hex}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder={`mis. Studio Laut (${currentHarmony})`}
              className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
            >
              <Plus className="h-3.5 w-3.5" />
              Simpan
            </button>
          </div>
        </form>

        {/* Daftar Palet Tersimpan */}
        <div className="flex-1 overflow-y-auto p-5">
          {savedPalettes.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 px-6 py-12 text-center">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                <Bookmark className="h-4 w-4" />
              </div>
              <p className="text-sm font-semibold text-zinc-800">
                Belum ada palet tersimpan
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Simpan kombinasi warna favoritmu di atas. Semua koleksi tersimpan lokal di browser kamu.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {savedPalettes.map((palette) => (
                <div
                  key={palette.id}
                  className="group rounded-xl border border-zinc-200 bg-white p-3.5 transition hover:border-zinc-300 hover:shadow-xs"
                >
                  <div className="mb-2.5 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-zinc-900">
                        {palette.name}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 text-[11px] text-zinc-500">
                        <span className="capitalize">{palette.harmony}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(palette.createdAt).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onShareSaved(palette)}
                        title="Salin tautan bagikan"
                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePalette(palette.id)}
                        title="Hapus palet"
                        className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Strip Warna */}
                  <div className="mb-3 flex h-10 overflow-hidden rounded-lg border border-zinc-200/80">
                    {palette.swatches.map((sw, idx) => (
                      <div
                        key={`${palette.id}-${idx}`}
                        className="flex flex-1 items-end justify-center pb-1"
                        style={{ backgroundColor: sw.hex }}
                        title={`${sw.name}: ${sw.hex}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {palette.swatches.map((sw, idx) => (
                        <span
                          key={idx}
                          className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-600"
                        >
                          {sw.hex}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onLoadPalette(palette);
                        onClose();
                      }}
                      className="flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-700"
                    >
                      <Check className="h-3 w-3" />
                      Muat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
