import type { Swatch } from '../../types/palette';
import { evaluateContrast } from '../../utils/contrast';

interface ContrastMatrixProps {
  swatches: Swatch[];
  activeFg: string;
  activeBg: string;
  onSelectPair: (fg: string, bg: string) => void;
}

export function ContrastMatrix({
  swatches,
  activeFg,
  activeBg,
  onSelectPair,
}: ContrastMatrixProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[540px] border-separate border-spacing-1.5">
        <thead>
          <tr>
            <th className="p-2 text-left font-mono text-[11px] font-medium text-zinc-400">
              Teks ↓ / Latar →
            </th>
            {swatches.map((bg) => (
              <th key={bg.id} className="p-1.5 text-center">
                <div className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-black/15"
                    style={{ backgroundColor: bg.hex }}
                  />
                  <span className="text-xs font-medium capitalize text-zinc-600">
                    {bg.name}
                  </span>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {swatches.map((fg) => (
            <tr key={fg.id}>
              <td className="p-1.5">
                <div className="inline-flex items-center gap-1.5">
                  <span
                    className="h-3 w-3 rounded-full ring-1 ring-black/15"
                    style={{ backgroundColor: fg.hex }}
                  />
                  <span className="text-xs font-medium capitalize text-zinc-600">
                    {fg.name}
                  </span>
                </div>
              </td>
              {swatches.map((bg) => {
                const isSame = fg.id === bg.id;
                const ev = evaluateContrast(fg.hex, bg.hex);
                const isSelected =
                  fg.hex.toUpperCase() === activeFg.toUpperCase() &&
                  bg.hex.toUpperCase() === activeBg.toUpperCase();

                const scoreColor =
                  ev.rating === 'AAA'
                    ? 'text-emerald-600'
                    : ev.rating === 'AA'
                    ? 'text-sky-600'
                    : ev.rating === 'AA Large'
                    ? 'text-amber-600'
                    : 'text-rose-500';

                return (
                  <td key={`${fg.id}-${bg.id}`} className="p-0.5">
                    <button
                      type="button"
                      disabled={isSame}
                      onClick={() => onSelectPair(fg.hex, bg.hex)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-2.5 py-2 transition ${
                        isSame
                          ? 'cursor-default bg-zinc-50 opacity-30'
                          : isSelected
                          ? 'bg-zinc-100 ring-2 ring-zinc-950'
                          : 'bg-zinc-50/70 hover:bg-zinc-100'
                      }`}
                    >
                      <span
                        className="flex h-6 w-9 items-center justify-center rounded-md text-xs font-bold ring-1 ring-black/10"
                        style={{
                          backgroundColor: bg.hex,
                          color: fg.hex,
                        }}
                      >
                        Aa
                      </span>
                      <div className="text-left">
                        <div className="font-mono text-[11px] font-semibold text-zinc-800">
                          {ev.ratio.toFixed(1)}
                        </div>
                        {!isSame && (
                          <div className={`font-mono text-[9px] font-bold ${scoreColor}`}>
                            {ev.rating === 'AA Large'
                              ? 'AA+'
                              : ev.rating === 'Fail'
                              ? 'Gagal'
                              : ev.rating}
                          </div>
                        )}
                      </div>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
