import { NAV_ITEMS } from '../data/content';
import { LogoMark, MenuGridIcon } from './Icons';

interface HeaderProps {
  ready: boolean;
  clock: { time: string; date: string };
  onNavigate: (target: string) => void;
  onOpenContact: () => void;
  onOpenMenu: () => void;
}

export function Header({
  ready,
  clock,
  onNavigate,
  onOpenContact,
  onOpenMenu,
}: HeaderProps) {
  return (
    <header
      className="absolute inset-x-0 top-0 z-50"
      style={{
        opacity: ready ? 1 : 0,
        transform: ready ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
        transition:
          'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) 150ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 150ms',
      }}
    >
      <div className="shell flex items-center justify-between gap-[1.5rem] px-[1.25rem] py-[1.25rem] sm:px-[2rem] sm:py-[1.5rem]">
        {/* Left — brand button */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="brand-trigger shrink-0 rounded-[0.875rem] focus-visible:outline-2"
          aria-label="Lumora Home"
        >
          <span className="hover-scale-logo flex items-center gap-[0.5rem] whitespace-nowrap text-[1.125rem] font-semibold tracking-[-0.01em] text-[#111111]">
            <LogoMark className="text-[1.25rem] text-[#b15f2c]" />
            <span>Lumora</span>
          </span>
        </button>

        {/* Center — primary nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex">
          <ul className="flex items-center gap-[2rem] text-[0.875rem] font-medium">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  aria-current={item.isCurrent ? 'page' : undefined}
                  onClick={() =>
                    item.isContact ? onOpenContact() : onNavigate(item.target)
                  }
                  className="nav-trigger whitespace-nowrap shrink-0"
                >
                  <span className="hover-lift-nav inline-flex items-center gap-[0.25rem]">
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <span
                        className="text-[0.75rem] leading-none opacity-60"
                        aria-hidden="true"
                      >
                        ▾
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right — clock chip + Menu */}
        <div className="flex shrink-0 items-center gap-[0.75rem]">
          <div
            className="hidden items-center gap-[0.75rem] whitespace-nowrap rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/40 px-[0.75rem] py-[0.5rem] text-[0.75rem] text-[#111111]/70 backdrop-blur-[4px] md:flex"
            aria-label={`Local time ${clock.time}, ${clock.date}`}
          >
            <span className="text-[#111111]/45">Local time</span>
            <span className="min-w-[3.5rem] font-medium tabular-nums text-[#111111]">
              {clock.time}
            </span>
            <span className="text-[#111111]/30" aria-hidden="true">
              •
            </span>
            <span className="font-medium tabular-nums">{clock.date}</span>
          </div>

          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="menu-trigger shrink-0 rounded-[0.875rem] border border-[#e6e5e2]/80 bg-white/40 backdrop-blur-[4px] transition-colors hover:bg-white/70"
          >
            <span className="hover-scale-menu flex items-center gap-[0.5rem] whitespace-nowrap px-[1rem] py-[0.5rem] text-[0.75rem] font-medium uppercase tracking-[0.05em] text-[#111111]">
              <MenuGridIcon className="text-[0.875rem]" />
              <span className="hidden sm:inline">Menu</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
