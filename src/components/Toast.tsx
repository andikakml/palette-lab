import { Check, X } from 'lucide-react';
import type { ToastMessage } from '../types/palette';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/95 px-3.5 py-2.5 text-sm font-medium text-white shadow-xl backdrop-blur-md transition-all"
        >
          {toast.swatchHex ? (
            <span
              className="h-4 w-4 shrink-0 rounded-md border border-white/25 shadow-inner"
              style={{ backgroundColor: toast.swatchHex }}
            />
          ) : (
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3 w-3" />
            </span>
          )}
          <span className="max-w-xs truncate">{toast.text}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="ml-1 rounded-md p-0.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            aria-label="Tutup notifikasi"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
