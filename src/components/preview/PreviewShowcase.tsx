import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  CheckCircle2,
  Layers,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { Swatch } from '../../types/palette';
import { getContrastRatio, getReadableTextColor } from '../../utils/colorMath';
import { generateShadeScale } from '../../utils/shades';

interface PreviewShowcaseProps {
  swatches: Swatch[];
  themeMode: 'light' | 'dark';
}

export function PreviewShowcase({ swatches, themeMode }: PreviewShowcaseProps) {
  const [toggleEmail, setToggleEmail] = useState(true);
  const [toggleDigest, setToggleDigest] = useState(false);
  const [projectInput, setProjectInput] = useState('Sistem Desain Nusantara');
  const [emailInput, setEmailInput] = useState('desain@palettelab.id');

  const tokens = useMemo(() => {
    const primaryHex = swatches[0]?.hex ?? '#2563EB';
    const secondaryHex = swatches[1]?.hex ?? '#7C3AED';
    const accentHex = swatches[2]?.hex ?? '#0D9488';
    const surfaceHex = swatches[3]?.hex ?? '#F4F5F7';
    const inkHex = swatches[4]?.hex ?? '#0F172A';

    const pScale = generateShadeScale(primaryHex);
    const sScale = generateShadeScale(secondaryHex);
    const aScale = generateShadeScale(accentHex);
    const surfScale = generateShadeScale(surfaceHex);
    const inkScale = generateShadeScale(inkHex);

    const isDark = themeMode === 'dark';

    const canvasBg = isDark ? inkScale[950] : surfScale[50];
    const cardBg = isDark ? inkScale[900] : '#FFFFFF';
    const subtleBg = isDark ? inkScale[800] : surfScale[100];
    const borderCol = isDark ? inkScale[700] : surfScale[200];

    // Ensure readable foreground typography in both light & dark modes
    const textPrimary = isDark
      ? getContrastRatio(surfScale[50], cardBg) >= 7
        ? surfScale[50]
        : '#F8FAFC'
      : getContrastRatio(inkScale[950], cardBg) >= 7
      ? inkScale[950]
      : '#09090B';

    const textMuted = isDark ? surfScale[300] : inkScale[600];

    const primaryAction = isDark ? pScale[400] : primaryHex;
    const primaryActionText = getReadableTextColor(primaryAction);

    const secondaryAction = isDark ? sScale[400] : secondaryHex;
    const secondaryActionText = getReadableTextColor(secondaryAction);

    const accentAction = isDark ? aScale[400] : accentHex;
    const accentActionText = getReadableTextColor(accentAction);

    return {
      isDark,
      canvasBg,
      cardBg,
      subtleBg,
      borderCol,
      textPrimary,
      textMuted,
      primaryAction,
      primaryActionText,
      secondaryAction,
      secondaryActionText,
      accentAction,
      accentActionText,
      pScale,
      sScale,
      aScale,
    };
  }, [swatches, themeMode]);

  const barData = [
    { label: 'Sen', p: 64, s: 42 },
    { label: 'Sel', p: 82, s: 58 },
    { label: 'Rab', p: 56, s: 70 },
    { label: 'Kam', p: 94, s: 62 },
    { label: 'Jum', p: 76, s: 88 },
    { label: 'Sab', p: 68, s: 52 },
  ];

  return (
    <div
      className="overflow-hidden rounded-2xl border shadow-sm transition-colors duration-300"
      style={{
        backgroundColor: tokens.canvasBg,
        borderColor: tokens.borderCol,
        color: tokens.textPrimary,
      }}
    >
      {/* 1. Navbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 transition-colors"
        style={{
          backgroundColor: tokens.cardBg,
          borderColor: tokens.borderCol,
        }}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg shadow-xs"
              style={{
                backgroundColor: tokens.primaryAction,
                color: tokens.primaryActionText,
              }}
            >
              <Layers className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-bold tracking-tight">
              Acme Studio
            </span>
          </div>

          <nav className="hidden items-center gap-4 text-xs font-medium sm:flex">
            <span
              className="rounded-md px-2.5 py-1 font-semibold"
              style={{
                backgroundColor: tokens.isDark ? tokens.pScale[900] : tokens.pScale[50],
                color: tokens.isDark ? tokens.pScale[200] : tokens.pScale[700],
              }}
            >
              Ringkasan
            </span>
            <span style={{ color: tokens.textMuted }}>Design Token</span>
            <span style={{ color: tokens.textMuted }}>Komponen</span>
            <span style={{ color: tokens.textMuted }}>Analitik</span>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="hidden items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs md:flex"
            style={{
              backgroundColor: tokens.subtleBg,
              borderColor: tokens.borderCol,
              color: tokens.textMuted,
            }}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Cari cepat...</span>
          </div>
          <button
            type="button"
            className="relative rounded-lg border p-2"
            style={{
              borderColor: tokens.borderCol,
              backgroundColor: tokens.cardBg,
              color: tokens.textPrimary,
            }}
            aria-label="Notifikasi"
          >
            <Bell className="h-3.5 w-3.5" />
            <span
              className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full"
              style={{ backgroundColor: tokens.accentAction }}
            />
          </button>
          <button
            type="button"
            className="rounded-lg px-3 py-1.5 text-xs font-semibold shadow-2xs transition hover:opacity-90"
            style={{
              backgroundColor: tokens.primaryAction,
              color: tokens.primaryActionText,
            }}
          >
            Publikasikan
          </button>
        </div>
      </div>

      {/* Main Preview Content */}
      <div className="space-y-5 p-5 sm:p-6">
        {/* 2. Hero Card */}
        <div
          className="relative overflow-hidden rounded-2xl border p-6 sm:p-7"
          style={{
            backgroundColor: tokens.cardBg,
            borderColor: tokens.borderCol,
          }}
        >
          {/* Decorative soft glow from Primary & Secondary */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-15 blur-3xl"
            style={{ backgroundColor: tokens.primaryAction }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-20 h-48 w-48 rounded-full opacity-15 blur-3xl"
            style={{ backgroundColor: tokens.secondaryAction }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: tokens.isDark ? tokens.aScale[900] : tokens.aScale[50],
                  color: tokens.isDark ? tokens.aScale[200] : tokens.aScale[700],
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Mesin Token v2.4 Telah Hadir</span>
              </div>

              <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                Bangun antarmuka konsisten dengan{' '}
                <span style={{ color: tokens.primaryAction }}>
                  token warna yang presisi
                </span>
                .
              </h3>
              <p
                className="mt-2.5 text-sm leading-relaxed"
                style={{ color: tokens.textMuted }}
              >
                Lihat langsung bagaimana tombol utama, hierarki sekunder, permukaan kartu, dan aksen status bekerja pada produk nyata sebelum menulis satu baris CSS pun.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-sm transition hover:opacity-90"
                  style={{
                    backgroundColor: tokens.primaryAction,
                    color: tokens.primaryActionText,
                  }}
                >
                  <span>Mulai Sekarang</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
                  style={{
                    backgroundColor: tokens.secondaryAction,
                    color: tokens.secondaryActionText,
                  }}
                >
                  <span>Tombol Sekunder</span>
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition"
                  style={{
                    borderColor: tokens.borderCol,
                    backgroundColor: tokens.subtleBg,
                    color: tokens.textPrimary,
                  }}
                >
                  <span>Dokumentasi</span>
                </button>
              </div>
            </div>

            {/* Right Mini Highlight Stat */}
            <div
              className="grid shrink-0 grid-cols-2 gap-3 rounded-xl border p-4 lg:w-72"
              style={{
                backgroundColor: tokens.subtleBg,
                borderColor: tokens.borderCol,
              }}
            >
              <div>
                <span className="text-[11px] font-medium" style={{ color: tokens.textMuted }}>
                  Sinkron Token
                </span>
                <div className="mt-1 font-display text-xl font-extrabold">99,8%</div>
                <span
                  className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-semibold"
                  style={{ color: tokens.accentAction }}
                >
                  <TrendingUp className="h-3 w-3" /> +4,2%
                </span>
              </div>
              <div>
                <span className="text-[11px] font-medium" style={{ color: tokens.textMuted }}>
                  Kesiapan UI
                </span>
                <div className="mt-1 font-display text-xl font-extrabold">WCAG</div>
                <span
                  className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    backgroundColor: tokens.isDark ? tokens.sScale[900] : tokens.sScale[100],
                    color: tokens.isDark ? tokens.sScale[200] : tokens.sScale[700],
                  }}
                >
                  Terverifikasi
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Lower Grid: Mini Dashboard Card + Form & Badges */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Mini Dashboard Card */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-5 lg:col-span-7"
            style={{
              backgroundColor: tokens.cardBg,
              borderColor: tokens.borderCol,
            }}
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold">
                    Ringkasan Mini Dashboard
                  </h4>
                  <p className="text-xs" style={{ color: tokens.textMuted }}>
                    Konversi mingguan & adopsi sistem desain
                  </p>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: tokens.isDark ? tokens.pScale[900] : tokens.pScale[50],
                    color: tokens.isDark ? tokens.pScale[200] : tokens.pScale[700],
                  }}
                >
                  Data Langsung
                </span>
              </div>

              {/* 3 KPI Stat Cards */}
              <div className="mb-5 grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Pengguna Aktif', value: '24,8rb', delta: '+18%', accent: tokens.primaryAction },
                  { label: 'Komponen', value: '142', delta: '+12', accent: tokens.secondaryAction },
                  { label: 'Skor Rata-rata', value: '98,4', delta: 'AA+', accent: tokens.accentAction },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border p-3"
                    style={{
                      backgroundColor: tokens.subtleBg,
                      borderColor: tokens.borderCol,
                    }}
                  >
                    <span className="text-[11px]" style={{ color: tokens.textMuted }}>
                      {kpi.label}
                    </span>
                    <div className="mt-1 flex items-baseline justify-between gap-1">
                      <span className="font-display text-base font-extrabold sm:text-lg">
                        {kpi.value}
                      </span>
                      <span
                        className="font-mono text-[10px] font-bold"
                        style={{ color: kpi.accent }}
                      >
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini Dual Bar Chart */}
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: tokens.subtleBg,
                  borderColor: tokens.borderCol,
                }}
              >
                <div className="mb-3 flex items-center justify-between text-[11px]">
                  <span className="font-semibold">Kecepatan Interaksi</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: tokens.primaryAction }}
                      />
                      Utama
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: tokens.secondaryAction }}
                      />
                      Sekunder
                    </span>
                  </div>
                </div>
                <div className="grid h-32 grid-cols-6 items-end gap-3 pt-2">
                  {barData.map((col) => (
                    <div key={col.label} className="flex h-full flex-col items-center justify-end gap-1.5">
                      <div className="flex h-full w-full items-end justify-center gap-1">
                        <div
                          className="w-3 rounded-t-md transition-all"
                          style={{
                            height: `${col.p}%`,
                            backgroundColor: tokens.primaryAction,
                          }}
                        />
                        <div
                          className="w-3 rounded-t-md transition-all"
                          style={{
                            height: `${col.s}%`,
                            backgroundColor: tokens.secondaryAction,
                            opacity: 0.85,
                          }}
                        />
                      </div>
                      <span
                        className="font-mono text-[10px]"
                        style={{ color: tokens.textMuted }}
                      >
                        {col.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Badges & Tags Strip */}
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t pt-4" style={{ borderColor: tokens.borderCol }}>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: tokens.primaryAction,
                  color: tokens.primaryActionText,
                }}
              >
                Badge Utama
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: tokens.secondaryAction,
                  color: tokens.secondaryActionText,
                }}
              >
                Sekunder
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: tokens.accentAction,
                  color: tokens.accentActionText,
                }}
              >
                Label Aksen
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  backgroundColor: tokens.isDark ? tokens.pScale[900] : tokens.pScale[100],
                  color: tokens.isDark ? tokens.pScale[200] : tokens.pScale[800],
                }}
              >
                Tint Lembut
              </span>
              <span
                className="rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                style={{
                  borderColor: tokens.accentAction,
                  color: tokens.accentAction,
                }}
              >
                Status Outline
              </span>
            </div>
          </div>

          {/* Interactive Form & Settings Card */}
          <div
            className="flex flex-col justify-between rounded-2xl border p-5 lg:col-span-5"
            style={{
              backgroundColor: tokens.cardBg,
              borderColor: tokens.borderCol,
            }}
          >
            <div>
              <h4 className="font-display text-sm font-bold">
                Form Pengaturan Workspace
              </h4>
              <p className="mt-0.5 text-xs" style={{ color: tokens.textMuted }}>
                Uji input form, aksen fokus, tombol switch, dan kontras tombol aksi.
              </p>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Nama Proyek
                  </label>
                  <input
                    type="text"
                    value={projectInput}
                    onChange={(e) => setProjectInput(e.target.value)}
                    className="w-full rounded-xl border px-3 py-2 text-xs font-medium outline-none transition"
                    style={{
                      backgroundColor: tokens.subtleBg,
                      borderColor: tokens.borderCol,
                      color: tokens.textPrimary,
                    }}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Email Notifikasi Tim
                  </label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-xl border-2 px-3 py-2 text-xs font-medium outline-none"
                    style={{
                      backgroundColor: tokens.cardBg,
                      borderColor: tokens.primaryAction,
                      color: tokens.textPrimary,
                    }}
                  />
                  <span
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium"
                    style={{ color: tokens.accentAction }}
                  >
                    <CheckCircle2 className="h-3 w-3" /> Domain workspace terverifikasi
                  </span>
                </div>

                {/* Toggle switches */}
                <div
                  className="space-y-2.5 rounded-xl border p-3"
                  style={{
                    backgroundColor: tokens.subtleBg,
                    borderColor: tokens.borderCol,
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold">Sinkronisasi token otomatis</div>
                      <div className="text-[11px]" style={{ color: tokens.textMuted }}>
                        Perbarui CSS variables saat palet diubah
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={toggleEmail}
                      onClick={() => setToggleEmail((v) => !v)}
                      className="relative h-5 w-9 shrink-0 rounded-full transition-colors"
                      style={{
                        backgroundColor: toggleEmail
                          ? tokens.primaryAction
                          : tokens.borderCol,
                      }}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          toggleEmail ? 'translate-x-4.5' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold">Ringkasan audit mingguan</div>
                      <div className="text-[11px]" style={{ color: tokens.textMuted }}>
                        Laporan rasio kontras & aksesibilitas WCAG
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={toggleDigest}
                      onClick={() => setToggleDigest((v) => !v)}
                      className="relative h-5 w-9 shrink-0 rounded-full transition-colors"
                      style={{
                        backgroundColor: toggleDigest
                          ? tokens.accentAction
                          : tokens.borderCol,
                      }}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                          toggleDigest ? 'translate-x-4.5' : 'translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition"
                style={{
                  borderColor: tokens.borderCol,
                  color: tokens.textPrimary,
                }}
              >
                Batal
              </button>
              <button
                type="button"
                className="rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition hover:opacity-90"
                style={{
                  backgroundColor: tokens.primaryAction,
                  color: tokens.primaryActionText,
                }}
              >
                Simpan Perubahan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
