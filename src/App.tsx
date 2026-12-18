import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { SavedPalettesDrawer } from './components/SavedPalettesDrawer';
import { ToastContainer } from './components/Toast';
import { ContrastChecker } from './components/contrast/ContrastChecker';
import { TokenExport } from './components/export/TokenExport';
import { PaletteGenerator } from './components/generator/PaletteGenerator';
import { LivePreview } from './components/preview/LivePreview';
import type {
  AppTab,
  ColorFormat,
  HarmonyMode,
  SavedPalette,
  Swatch,
  ToastMessage,
} from './types/palette';
import { formatColor } from './utils/colorMath';
import {
  DEFAULT_SWATCH_NAMES,
  generateHarmonyPalette,
  INITIAL_SWATCHES,
} from './utils/harmony';
import {
  decodePaletteFromSearch,
  encodePaletteToSearch,
  loadSavedPalettes,
  persistSavedPalettes,
} from './utils/storage';

interface InitialState {
  swatches: Swatch[];
  harmony: HarmonyMode;
  paletteName: string;
}

function getInitialState(): InitialState {
  if (typeof window !== 'undefined') {
    const decoded = decodePaletteFromSearch(window.location.search);
    if (decoded) {
      return {
        swatches: decoded.swatches,
        harmony: decoded.harmony,
        paletteName: decoded.name ?? 'Palet Dibagikan',
      };
    }
  }
  return {
    swatches: INITIAL_SWATCHES,
    harmony: 'analogous',
    paletteName: 'Studio Kobalt',
  };
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [initial] = useState<InitialState>(getInitialState);
  const [activeTab, setActiveTab] = useState<AppTab>('generator');
  const [swatches, setSwatches] = useState<Swatch[]>(initial.swatches);
  const [harmony, setHarmony] = useState<HarmonyMode>(initial.harmony);
  const [paletteName, setPaletteName] = useState<string>(initial.paletteName);
  const [colorFormat, setColorFormat] = useState<ColorFormat>('hex');

  // Undo / Redo history
  const [past, setPast] = useState<Swatch[][]>([]);
  const [future, setFuture] = useState<Swatch[][]>([]);

  // Saved Favorites (localStorage)
  const [savedPalettes, setSavedPalettes] = useState<SavedPalette[]>(() =>
    loadSavedPalettes()
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback((text: string, swatchHex?: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, swatchHex }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const commitSwatches = useCallback((updater: (prev: Swatch[]) => Swatch[]) => {
    setSwatches((prev) => {
      const next = updater(prev);
      setPast((p) => [...p.slice(-29), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const handleGenerate = useCallback(
    (overrideMode?: HarmonyMode) => {
      const modeToUse = overrideMode ?? harmony;
      commitSwatches((prev) => generateHarmonyPalette(modeToUse, prev));
    },
    [harmony, commitSwatches]
  );

  const handleHarmonyChange = useCallback(
    (nextMode: HarmonyMode) => {
      setHarmony(nextMode);
      handleGenerate(nextMode);
    },
    [handleGenerate]
  );

  const handleUndo = useCallback(() => {
    setPast((prevPast) => {
      if (prevPast.length === 0) return prevPast;
      const previous = prevPast[prevPast.length - 1];
      setSwatches((curr) => {
        setFuture((f) => [curr, ...f.slice(0, 29)]);
        return previous;
      });
      return prevPast.slice(0, -1);
    });
  }, []);

  const handleRedo = useCallback(() => {
    setFuture((prevFuture) => {
      if (prevFuture.length === 0) return prevFuture;
      const next = prevFuture[0];
      setSwatches((curr) => {
        setPast((p) => [...p.slice(-29), curr]);
        return next;
      });
      return prevFuture.slice(1);
    });
  }, []);

  // Spacebar shortcut for instant palette generation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        target.isContentEditable
      ) {
        return;
      }
      if (drawerOpen) return;
      e.preventDefault();
      handleGenerate();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGenerate, drawerOpen]);

  const handleToggleLock = useCallback((id: string) => {
    setSwatches((prev) =>
      prev.map((s) => (s.id === id ? { ...s, locked: !s.locked } : s))
    );
  }, []);

  const handleUnlockAll = useCallback(() => {
    setSwatches((prev) => prev.map((s) => ({ ...s, locked: false })));
  }, []);

  const handleUpdateHex = useCallback((id: string, hex: string) => {
    setSwatches((prev) =>
      prev.map((s) => (s.id === id ? { ...s, hex: hex.toUpperCase() } : s))
    );
  }, []);

  const handleUpdateName = useCallback((id: string, name: string) => {
    setSwatches((prev) =>
      prev.map((s) => (s.id === id ? { ...s, name } : s))
    );
  }, []);

  const handleReorder = useCallback(
    (fromIndex: number, toIndex: number) => {
      commitSwatches((prev) => {
        const next = [...prev];
        const [moved] = next.splice(fromIndex, 1);
        next.splice(toIndex, 0, moved);
        return next;
      });
    },
    [commitSwatches]
  );

  const handleCopyColor = useCallback(
    async (hex: string, label?: string) => {
      const formatted = formatColor(hex, colorFormat);
      await copyToClipboard(formatted);
      pushToast(
        label ? `Tersalin ${label}: ${formatted}` : `Tersalin ${formatted}`,
        hex
      );
    },
    [colorFormat, pushToast]
  );

  const handleCopyText = useCallback(
    async (text: string, label: string) => {
      if (text) {
        await copyToClipboard(text);
        pushToast(`${label} berhasil disalin ke clipboard`);
      } else {
        pushToast(label);
      }
    },
    [pushToast]
  );

  const handleSaveCurrent = useCallback(
    (customName?: string) => {
      const name =
        customName?.trim() ||
        paletteName.trim() ||
        `Palet ${savedPalettes.length + 1}`;
      const newEntry: SavedPalette = {
        id: `pal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        harmony,
        swatches: swatches.map((s) => ({ hex: s.hex, name: s.name })),
        createdAt: Date.now(),
      };
      setSavedPalettes((prev) => {
        const updated = [newEntry, ...prev];
        persistSavedPalettes(updated);
        return updated;
      });
      pushToast(`“${name}” disimpan ke Koleksi Favorit`, swatches[0]?.hex);
    },
    [harmony, paletteName, pushToast, savedPalettes.length, swatches]
  );

  const handleLoadPalette = useCallback(
    (palette: SavedPalette) => {
      commitSwatches(() =>
        palette.swatches.map((s, idx) => ({
          id: `sw-${idx + 1}`,
          hex: s.hex,
          name: s.name || DEFAULT_SWATCH_NAMES[idx],
          locked: false,
        }))
      );
      setHarmony(palette.harmony);
      setPaletteName(palette.name);
      pushToast(`Memuat palet “${palette.name}”`, palette.swatches[0]?.hex);
    },
    [commitSwatches, pushToast]
  );

  const handleDeletePalette = useCallback(
    (id: string) => {
      setSavedPalettes((prev) => {
        const updated = prev.filter((p) => p.id !== id);
        persistSavedPalettes(updated);
        return updated;
      });
      pushToast('Palet dihapus dari Koleksi');
    },
    [pushToast]
  );

  const handleSharePalette = useCallback(async () => {
    const query = encodePaletteToSearch(swatches, harmony, paletteName);
    const shareUrl = `${window.location.origin}${window.location.pathname}${query}`;
    window.history.replaceState(null, '', query);
    await copyToClipboard(shareUrl);
    pushToast('Tautan palet berhasil disalin!', swatches[0]?.hex);
  }, [harmony, paletteName, pushToast, swatches]);

  const handleShareSaved = useCallback(
    async (palette: SavedPalette) => {
      const tempSwatches: Swatch[] = palette.swatches.map((s, i) => ({
        id: `sw-${i + 1}`,
        hex: s.hex,
        name: s.name,
        locked: false,
      }));
      const query = encodePaletteToSearch(
        tempSwatches,
        palette.harmony,
        palette.name
      );
      const shareUrl = `${window.location.origin}${window.location.pathname}${query}`;
      await copyToClipboard(shareUrl);
      pushToast(`Tautan untuk “${palette.name}” disalin`, palette.swatches[0]?.hex);
    },
    [pushToast]
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        swatches={swatches}
        savedCount={savedPalettes.length}
        onGenerate={() => handleGenerate()}
        onShare={handleSharePalette}
        onOpenSaved={() => setDrawerOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-8 sm:px-8 sm:py-10">
        {activeTab === 'generator' && (
          <PaletteGenerator
            swatches={swatches}
            harmony={harmony}
            colorFormat={colorFormat}
            paletteName={paletteName}
            canUndo={past.length > 0}
            canRedo={future.length > 0}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onSavePalette={() => handleSaveCurrent()}
            onPaletteNameChange={setPaletteName}
            onHarmonyChange={handleHarmonyChange}
            onColorFormatChange={setColorFormat}
            onToggleLock={handleToggleLock}
            onUnlockAll={handleUnlockAll}
            onUpdateHex={handleUpdateHex}
            onUpdateName={handleUpdateName}
            onReorder={handleReorder}
            onCopyColor={handleCopyColor}
          />
        )}

        {activeTab === 'contrast' && (
          <ContrastChecker
            swatches={swatches}
            onCopyColor={handleCopyColor}
            onUpdateSwatchHex={handleUpdateHex}
          />
        )}

        {activeTab === 'preview' && (
          <LivePreview swatches={swatches} onGenerate={() => handleGenerate()} />
        )}

        {activeTab === 'export' && (
          <TokenExport
            swatches={swatches}
            harmony={harmony}
            paletteName={paletteName}
            onPaletteNameChange={setPaletteName}
            onCopyText={handleCopyText}
            onSavePalette={() => handleSaveCurrent()}
          />
        )}
      </main>

      <footer className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-5 text-xs text-zinc-400 sm:px-8">
          <span>
            <strong className="font-semibold text-zinc-700">Palette Lab</strong> — Studio Palet Warna & Design Tokens
          </span>
          <span className="font-mono text-[11px]">
            OKLCH • WCAG 2.1 • Tailwind v4
          </span>
        </div>
      </footer>

      <SavedPalettesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedPalettes={savedPalettes}
        currentSwatches={swatches}
        currentHarmony={harmony}
        paletteName={paletteName}
        onPaletteNameChange={setPaletteName}
        onSaveCurrent={handleSaveCurrent}
        onLoadPalette={handleLoadPalette}
        onDeletePalette={handleDeletePalette}
        onShareSaved={handleShareSaved}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
