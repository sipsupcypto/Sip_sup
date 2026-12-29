import { CheckCircle2, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 bg-[#161513] text-[#FAF9F7] border border-[#2A2825] rounded-sm shadow-xl text-xs animate-fade-in-up"
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#C4A57B] shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-[#C4A57B] shrink-0" />
          )}
          <span className="flex-1 leading-snug">{toast.text}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#FAF9F7]/60 hover:text-[#FAF9F7] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
