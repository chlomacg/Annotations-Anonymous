import { useEffect } from 'react';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export function MinimalDialog({ open, onClose, title, children }: DialogProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      // Use invisible/visible instead of opacity-0 on the parent wrapper
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-[visibility] duration-200 ${
        open ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
    >
      {/* Backdrop: transition background & backdrop-blur directly without opacity-0 */}
      <div
        onClick={onClose}
        className={`fixed inset-0 transition-all duration-200 ${
          open ? 'bg-black/50 backdrop-blur-xs' : 'bg-black/0 backdrop-blur-[0px]'
        }`}
      />

      {/* Dialog Panel: fade & scale the panel independently */}
      <div
        className={`relative z-10 w-full max-w-md rounded-lg p-6 shadow-xl bg-primary-foreground dark:border dark:border-zinc-800 transition-all duration-200 ${
          open ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="flex items-center font-sans justify-between mb-4">
          <h2 id="dialog-title" className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-zinc-400 cursor-pointer hover:text-zinc-600 dark:hover:text-zinc-200"
          >
            ✕
          </button>
        </div>
        <div className="text-sm font-sans text-muted-foreground">{children}</div>
      </div>
    </div>
  );
}
