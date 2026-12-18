import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { Swatch } from '../../types/palette';
import { hexToHsl, hslToHex, normalizeHex } from '../../utils/colorMath';

interface SwatchEditorProps {
  swatch: Swatch;
  onChangeHex: (hex: string) => void;
  onChangeName: (name: string) => void;
  onClose: () => void;
}

export function SwatchEditor({
  swatch,
  onChangeHex,
  onChangeName,
  onClose,
}: SwatchEditorProps) {
  const hsl = hexToHsl(swatch.hex);
  const [hexInput, setHexInput] = useState(swatch.hex);
  const [hexInvalid, setHexInvalid] = useState(false);

  useEffect(() => {
    setHexInput(swatch.hex);
    setHexInvalid(false);
  }, [swatch.hex]);

  const handleHexChange = (value: string) => {
    setHexInput(value);
    const normalized = normalizeHex(value);
    if (normalized) {
      setHexInvalid(false);
      onChangeHex(normalized);
    } else {
      setHexInvalid(true);
    }
  };

  const handleHslSlider = (channel: 'h' | 's' | 'l', val: number) => {
    const next = { ...hsl, [channel]: val };
    onChangeHex(hslToHex(next));
  };

  const hueGradient =
    'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)';
  const satGradient = `linear-gradient(to right, ${hslToHex({
    h: hsl.h,
    s: 0,
    l: hsl.l,
  })}, ${hslToHex({ h: hsl.h, s: 100, l: hsl.l })})`;
  const lightGradient = `linear-gradient(to right, #000000, ${hslToHex({
    h: hsl.h,
    s: hsl.s,
    l: 50,
  })}, #ffffff)`;

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            className="h-5 w-5 rounded-full border border-black/10 shadow-2xs"
            style={{ backgroundColor: swatch.hex }}
          />
          <span className="text-sm font-semibold text-zinc-900">
            Atur Warna — <span className="capitalize">{swatch.name}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-200/70 hover:text-zinc-900"
          aria-label="Tutup editor warna"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        {/* Token Name + HEX Input */}
        <div className="grid grid-cols-2 gap-3 lg:col-span-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
              Nama Token
            </label>
            <input
              type="text"
              value={swatch.name}
              onChange={(e) => onChangeName(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
              placeholder="primary"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-500">
              Kode HEX
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="color"
                value={swatch.hex}
                onChange={(e) => onChangeHex(e.target.value.toUpperCase())}
                className="h-9 w-9 shrink-0 cursor-pointer rounded-xl border border-zinc-200 bg-white p-1"
                aria-label="Pilih warna"
              />
              <input
                type="text"
                value={hexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                className={`w-full rounded-xl border px-2.5 py-2 font-mono text-xs uppercase focus:outline-none ${
                  hexInvalid
                    ? 'border-red-400 bg-red-50 text-red-700'
                    : 'border-zinc-200 bg-white text-zinc-900 focus:border-zinc-900'
                }`}
                placeholder="#2563EB"
              />
            </div>
          </div>
        </div>

        {/* H / S / L Sliders */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-8">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-500">Hue</span>
              <span className="font-mono font-semibold text-zinc-800">{hsl.h}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={359}
              value={hsl.h}
              onChange={(e) => handleHslSlider('h', Number(e.target.value))}
              className="studio-slider w-full"
              style={{ background: hueGradient }}
              aria-label="Hue"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-500">Saturasi</span>
              <span className="font-mono font-semibold text-zinc-800">{hsl.s}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={hsl.s}
              onChange={(e) => handleHslSlider('s', Number(e.target.value))}
              className="studio-slider w-full"
              style={{ background: satGradient }}
              aria-label="Saturasi"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-zinc-500">Kecerahan</span>
              <span className="font-mono font-semibold text-zinc-800">{hsl.l}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={hsl.l}
              onChange={(e) => handleHslSlider('l', Number(e.target.value))}
              className="studio-slider w-full"
              style={{ background: lightGradient }}
              aria-label="Kecerahan"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
