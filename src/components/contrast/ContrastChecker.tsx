import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Sparkles,
  X,
} from 'lucide-react';
import type { Swatch } from '../../types/palette';
import { normalizeHex } from '../../utils/colorMath';
import { autoFixContrast, evaluateContrast } from '../../utils/contrast';
import { ContrastMatrix } from './ContrastMatrix';

interface ContrastCheckerProps {
  swatches: Swatch[];
  onCopyColor: (hex: string, label?: string) => void;
  onUpdateSwatchHex: (id: string, hex: string) => void;
}

export function ContrastChecker({
  swatches,
  onCopyColor,
  onUpdateSwatchHex,
}: ContrastCheckerProps) {
  const [fgHex, setFgHex] = useState<string>(swatches[0]?.hex ?? '#2563EB');
  const [bgHex, setBgHex] = useState<string>(swatches[3]?.hex ?? '#F4F5F7');
  const [fgInput, setFgInput] = useState<string>(swatches[0]?.hex ?? '#2563EB');
  const [bgInput, setBgInput] = useState<string>(swatches[3]?.hex ?? '#F4F5F7');
  const [fixTarget, setFixTarget] = useState<'foreground' | 'background'>('foreground');
  const [fixGoal, setFixGoal] = useState<4.5 | 7>(4.5);
  const [showMatrix, setShowMatrix] = useState(true);

  const evaluation = useMemo(() => evaluateContrast(fgHex, bgHex), [fgHex, bgHex]);

  const autoFixSuggestion = useMemo(
    () => autoFixContrast(fgHex, bgHex, fixGoal, fixTarget),
    [fgHex, bgHex, fixGoal, fixTarget]
  );

  const matchingFgSwatch = swatches.find(
    (s) => s.hex.toUpperCase() === fgHex.toUpperCase()
  );

  const setFg = (hex: string) => {
    const norm = normalizeHex(hex);
    if (!norm) return;
    setFgHex(norm);
    setFgInput(norm);
  };

  const setBg = (hex: string) => {
    const norm = normalizeHex(hex);
    if (!norm) return;
    setBgHex(norm);
    setBgInput(norm);
  };

  const handleSwap = () => {
    const prevFg = fgHex;
    const prevBg = bgHex;
    setFg(prevBg);
    setBg(prevFg);
  };

  const handleApplyAutoFix = (syncToPalette = false) => {
    if (!autoFixSuggestion.changed) return;
    if (fixTarget === 'foreground') {
      if (syncToPalette && matchingFgSwatch) {
        onUpdateSwatchHex(matchingFgSwatch.id, autoFixSuggestion.suggestedHex);
      }
      setFg(autoFixSuggestion.suggestedHex);
    } else {
      const matchingBg = swatches.find(
        (s) => s.hex.toUpperCase() === bgHex.toUpperCase()
      );
      if (syncToPalette && matchingBg) {
        onUpdateSwatchHex(matchingBg.id, autoFixSuggestion.suggestedHex);
      }
      setBg(autoFixSuggestion.suggestedHex);
    }
  };

  const quickColors = [
    ...swatches.map((s) => ({ label: s.name, hex: s.hex })),
    { label: 'Putih', hex: '#FFFFFF' },
    { label: 'Hitam', hex: '#09090B' },
  ];

  const ratingBadgeStyle =
    evaluation.rating === 'AAA'
      ? 'bg-emerald-50 text-emerald-700'
      : evaluation.rating === 'AA'
      ? 'bg-sky-50 text-sky-700'
      : evaluation.rating === 'AA Large'
      ? 'bg-amber-50 text-amber-700'
      : 'bg-rose-50 text-rose-700';

  const criteriaList = [
    { label: 'AA Normal', req: '≥ 4.5:1', pass: evaluation.aaNormal },
    { label: 'AA Besar', req: '≥ 3.0:1', pass: evaluation.aaLarge },
    { label: 'AAA Normal', req: '≥ 7.0:1', pass: evaluation.aaaNormal },
    { label: 'AAA Besar', req: '≥ 4.5:1', pass: evaluation.aaaLarge },
  ];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-xl font-bold tracking-tight text-zinc-950">
            Penguji Kontras WCAG
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Pastikan keterbacaan teks dan antarmuka memenuhi standar aksesibilitas AA & AAA.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSwap}
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          Tukar Warna
        </button>
      </div>

      {/* Main Clean 2-Column Studio Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Minimal Color Pickers & Smart Auto-fix */}
        <div className="space-y-6 lg:col-span-5">
          {/* Foreground */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-700">
                Warna Teks
              </label>
              <button
                type="button"
                onClick={() => onCopyColor(fgHex, 'Warna Teks')}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-zinc-900"
              >
                <Copy className="h-3 w-3" />
                Salin
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={fgHex}
                onChange={(e) => setFg(e.target.value)}
                className="h-11 w-11 shrink-0 cursor-pointer rounded-xl border border-zinc-200 bg-white p-1"
                aria-label="Pemilih warna teks"
              />
              <input
                type="text"
                value={fgInput}
                onChange={(e) => {
                  setFgInput(e.target.value);
                  const norm = normalizeHex(e.target.value);
                  if (norm) setFgHex(norm);
                }}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 font-mono text-sm font-semibold uppercase text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
            {/* Clean Circular Swatch Dots */}
            <div className="flex items-center gap-2 pt-0.5">
              {quickColors.map((item) => {
                const selected = fgHex.toUpperCase() === item.hex.toUpperCase();
                return (
                  <button
                    key={`fg-${item.label}-${item.hex}`}
                    type="button"
                    onClick={() => setFg(item.hex)}
                    title={`${item.label} (${item.hex})`}
                    className={`h-6 w-6 rounded-full border border-black/15 transition ${
                      selected ? 'scale-110 ring-2 ring-zinc-950 ring-offset-2' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: item.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Background */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-zinc-700">
                Latar Belakang
              </label>
              <button
                type="button"
                onClick={() => onCopyColor(bgHex, 'Latar Belakang')}
                className="inline-flex items-center gap-1 text-xs text-zinc-400 transition hover:text-zinc-900"
              >
                <Copy className="h-3 w-3" />
                Salin
              </button>
            </div>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={bgHex}
                onChange={(e) => setBg(e.target.value)}
                className="h-11 w-11 shrink-0 cursor-pointer rounded-xl border border-zinc-200 bg-white p-1"
                aria-label="Pemilih warna latar belakang"
              />
              <input
                type="text"
                value={bgInput}
                onChange={(e) => {
                  setBgInput(e.target.value);
                  const norm = normalizeHex(e.target.value);
                  if (norm) setBgHex(norm);
                }}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 font-mono text-sm font-semibold uppercase text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2 pt-0.5">
              {quickColors.map((item) => {
                const selected = bgHex.toUpperCase() === item.hex.toUpperCase();
                return (
                  <button
                    key={`bg-${item.label}-${item.hex}`}
                    type="button"
                    onClick={() => setBg(item.hex)}
                    title={`${item.label} (${item.hex})`}
                    className={`h-6 w-6 rounded-full border border-black/15 transition ${
                      selected ? 'scale-110 ring-2 ring-zinc-950 ring-offset-2' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: item.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Minimal Auto-Fix Box */}
          <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-zinc-900">
                Auto-fix WCAG
              </span>
              <div className="flex items-center gap-1 text-[11px]">
                <button
                  type="button"
                  onClick={() =>
                    setFixTarget((t) =>
                      t === 'foreground' ? 'background' : 'foreground'
                    )
                  }
                  className="rounded-full bg-white px-2.5 py-0.5 font-medium text-zinc-600 ring-1 ring-zinc-200 transition hover:text-zinc-950"
                >
                  {fixTarget === 'foreground' ? 'Ubah Teks' : 'Ubah Latar'}
                </button>
                <button
                  type="button"
                  onClick={() => setFixGoal((g) => (g === 4.5 ? 7 : 4.5))}
                  className="rounded-full bg-white px-2.5 py-0.5 font-mono font-medium text-zinc-600 ring-1 ring-zinc-200 transition hover:text-zinc-950"
                >
                  Target {fixGoal === 4.5 ? 'AA' : 'AAA'}
                </button>
              </div>
            </div>

            {!autoFixSuggestion.changed ? (
              <p className="flex items-center gap-2 text-xs font-medium text-emerald-700">
                <Check className="h-4 w-4 shrink-0" />
                Sudah memenuhi standar WCAG {fixGoal === 7 ? 'AAA (7.0:1)' : 'AA (4.5:1)'}.
              </p>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-white p-2.5 ring-1 ring-zinc-200/80">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-8 w-8 rounded-lg border border-black/10"
                      style={{ backgroundColor: autoFixSuggestion.suggestedHex }}
                    />
                    <div>
                      <div className="font-mono text-xs font-semibold text-zinc-900">
                        {autoFixSuggestion.suggestedHex}
                      </div>
                      <div className="text-[11px] font-medium text-emerald-600">
                        Rasio {autoFixSuggestion.ratio.toFixed(2)}:1
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleApplyAutoFix(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Auto-fix
                  </button>
                </div>

                {fixTarget === 'foreground' && matchingFgSwatch && (
                  <button
                    type="button"
                    onClick={() => handleApplyAutoFix(true)}
                    className="w-full text-left text-xs font-medium text-zinc-500 underline-offset-2 transition hover:text-zinc-900 hover:underline"
                  >
                    Terapkan sekaligus ke swatch “{matchingFgSwatch.name}” di palet
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Sculptural Score + Clean Typography Preview */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          {/* Score & 4 Clean Inline Status Pills */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-zinc-200/80 bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <span className="text-xs font-medium text-zinc-400">
                Rasio Kontras
              </span>
              <div className="mt-1 flex items-center gap-3">
                <span className="font-display text-5xl font-extrabold tracking-tight text-zinc-950">
                  {evaluation.ratio.toFixed(2)}:1
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${ratingBadgeStyle}`}
                >
                  {evaluation.rating === 'Fail'
                    ? 'Gagal'
                    : evaluation.rating === 'AA Large'
                    ? 'AA Besar'
                    : evaluation.rating}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {criteriaList.map((item) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs font-medium ${
                    item.pass
                      ? 'bg-emerald-50/80 text-emerald-800'
                      : 'bg-rose-50/80 text-rose-700'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.pass ? (
                    <Check className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <X className="h-3.5 w-3.5 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Clean Live Readability Preview */}
          <div
            className="flex flex-1 flex-col justify-between rounded-3xl p-7 ring-1 ring-black/8 transition-colors sm:p-8"
            style={{ backgroundColor: bgHex, color: fgHex }}
          >
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Sistem warna yang baik nyaman dibaca di segala layar.
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed opacity-90 sm:text-base">
                Teks paragraf normal (16px) membutuhkan rasio minimal 4.5:1 untuk standar WCAG AA agar tetap tajam dan tidak melelahkan mata.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span
                className="rounded-full px-4 py-2 text-xs font-semibold"
                style={{ backgroundColor: fgHex, color: bgHex }}
              >
                Tombol Utama
              </span>
              <span className="rounded-full border border-current/35 px-4 py-2 text-xs font-semibold">
                Tombol Outline
              </span>
              <span className="ml-auto font-mono text-xs opacity-70">
                {fgHex} / {bgHex}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Minimal Contrast Matrix */}
      <div className="border-t border-zinc-100 pt-6">
        <button
          type="button"
          onClick={() => setShowMatrix((v) => !v)}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-zinc-800 transition hover:text-zinc-950"
        >
          <span>Matriks Kontras Palet (5×5)</span>
          {showMatrix ? (
            <ChevronUp className="h-4 w-4 text-zinc-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-zinc-400" />
          )}
        </button>

        {showMatrix && (
          <ContrastMatrix
            swatches={swatches}
            activeFg={fgHex}
            activeBg={bgHex}
            onSelectPair={(fg, bg) => {
              setFg(fg);
              setBg(bg);
            }}
          />
        )}
      </div>
    </div>
  );
}
