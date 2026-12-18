import { Bookmark, Share2, Sparkles } from 'lucide-react';
import type { AppTab, Swatch } from '../types/palette';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  swatches: Swatch[];
  savedCount: number;
  onGenerate: () => void;
  onShare: () => void;
  onOpenSaved: () => void;
}

const NAV_TABS: Array<{ id: AppTab; label: string }> = [
  { id: 'generator', label: 'Generator' },
  { id: 'contrast', label: 'Kontras' },
  { id: 'preview', label: 'Preview UI' },
  { id: 'export', label: 'Export' },
];

export function Header({
  activeTab,
  onTabChange,
  swatches,
  savedCount,
  onGenerate,
  onShare,
  onOpenSaved,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/75 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onTabChange('generator')}
          className="group flex items-center gap-2.5 text-left"
        >
          <BrandLogo
            className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105"
            colors={[
              swatches[0]?.hex ?? '#3B82F6',
              swatches[1]?.hex ?? '#8B5CF6',
              swatches[2]?.hex ?? '#14B8A6',
              swatches[3]?.hex ?? '#F59E0B',
            ]}
          />
          <span className="font-display text-[15px] font-bold tracking-tight text-zinc-950">
            Palette Lab
          </span>
        </button>

        {/* Center Navigation (Desktop) */}
        <nav
          aria-label="Modul utama"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Minimal Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            title="Koleksi Palet Tersimpan"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950"
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden sm:inline">Koleksi</span>
            {savedCount > 0 && (
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-zinc-200 px-1 font-mono text-[10px] font-semibold text-zinc-800">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onShare}
            title="Bagikan tautan palet"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Bagikan</span>
          </button>

          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-1.5 text-[13px] font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.98]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Generate</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex items-center justify-center gap-1 border-t border-zinc-100 px-4 py-2 md:hidden">
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 rounded-full py-1.5 text-xs font-medium transition ${
                isActive
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
