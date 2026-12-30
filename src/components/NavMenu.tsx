import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/content';
import { LogoMark, XIcon } from './Icons';

interface NavMenuProps {
  open: boolean;
  clockTime: string;
  onClose: () => void;
  onNavigate: (target: string) => void;
  onOpenContact: () => void;
}

export function NavMenu({
  open,
  clockTime,
  onClose,
  onNavigate,
  onOpenContact,
}: NavMenuProps) {
  const [rendered, setRendered] = useState(open);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setEntered(true));
      });
      return () => cancelAnimationFrame(id);
    }
    setEntered(false);
    const timer = window.setTimeout(() => setRendered(false), 320);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!rendered) return null;

  return (
    <div
      className="fixed inset-0 z-[115] flex flex-col bg-[#0a0a0a] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      style={{
        opacity: entered ? 1 : 0,
        transition: 'opacity 320ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Top bar */}
      <div className="shell flex items-center justify-between px-[1.25rem] py-[1.25rem] sm:px-[2rem] sm:py-[1.5rem]">
        <button
          type="button"
          onClick={() => {
            onClose();
            onNavigate('home');
          }}
          className="flex items-center gap-[0.5rem] text-[1.125rem] font-semibold tracking-[-0.01em] text-white"
        >
          <LogoMark className="text-[1.25rem] text-[#cf8047]" />
          <span>Lumora</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-[0.5rem] rounded-[0.875rem] border border-white/15 px-[1rem] py-[0.5rem] text-[0.75rem] font-medium uppercase tracking-[0.05em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
        >
          <XIcon className="text-[0.875rem]" />
          <span>Close</span>
        </button>
      </div>

      {/* Nav list */}
      <nav
        aria-label="Full screen navigation"
        className="shell flex flex-1 flex-col justify-center px-[1.25rem] sm:px-[2rem]"
      >
        <ul className="flex flex-col gap-[0.25rem]">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (item.isContact) {
                    onOpenContact();
                  } else {
                    onNavigate(item.target);
                  }
                }}
                className="group flex w-full items-baseline gap-[1rem] py-[0.5rem] text-left text-[2.25rem] font-semibold tracking-[-0.02em] sm:text-[3.75rem]"
                style={{
                  opacity: entered ? 1 : 0,
                  transform: entered ? 'translate3d(0, 0, 0)' : 'translate3d(0, 1rem, 0)',
                  transition: `opacity 500ms ease-out ${index * 45 + 80}ms, transform 500ms ease-out ${index * 45 + 80}ms`,
                }}
              >
                <span className="text-[1rem] font-normal tabular-nums text-white/30 transition-colors duration-300 group-hover:text-[#cf8047]">
                  0{index + 1}
                </span>
                <span className="text-white/70 transition-colors duration-300 group-hover:text-white">
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom bar */}
      <div className="shell flex flex-col gap-[0.75rem] border-t border-white/10 px-[1.25rem] py-[1.5rem] text-[0.75rem] uppercase tracking-[0.025em] text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-[2rem]">
        <span className="tabular-nums">
          {clockTime ? `Local time — ${clockTime}` : 'Local time'}
        </span>
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenContact();
          }}
          className="w-fit text-white/70 transition-colors hover:text-white hover:underline"
        >
          Start a project →
        </button>
      </div>
    </div>
  );
}
