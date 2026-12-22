import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  wide?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}

/** Side panel on the native dialog element, which supplies focus trapping, Escape and the backdrop. */
export function Sheet({ open, onClose, title, side = 'right', wide = false, children, footer }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      document.body.style.overflow = 'hidden';
    } else if (!open && el.open) {
      el.close();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <dialog ref={ref} className="sheet" data-side={side} aria-labelledby={titleId} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && (
        <div className={`sheet-panel absolute inset-y-0 flex w-full flex-col bg-white shadow-2xl ${wide ? 'max-w-xl' : 'max-w-md'} ${side === 'left' ? 'left-0' : 'right-0'}`}>
          <header className="flex h-16 shrink-0 items-center justify-between border-b border-g200 pr-3 pl-5">
            <h2 id={titleId} className="text-lg">{title}</h2>
            <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-control hover:bg-g100">
              <X size={20} />
            </button>
          </header>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
          {footer && <footer className="shrink-0 border-t border-g200 px-5 py-4">{footer}</footer>}
        </div>
      )}
    </dialog>
  );
}
