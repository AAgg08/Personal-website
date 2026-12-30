import { FOOTER_COLUMNS } from '../data/content';
import { LogoMark } from './Icons';
import { AnimatedLink, LineReveal, PillButton } from './Primitives';

interface FooterProps {
  onNavigate: (target: string) => void;
  onOpenContact: () => void;
}

export function Footer({ onNavigate, onOpenContact }: FooterProps) {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden rounded-t-[2rem] bg-[#0a0a0a] text-white"
    >
      <div className="shell relative z-10 px-[1.25rem] pb-[2.5rem] pt-[5rem] sm:px-[2rem] lg:pt-[6rem]">
        {/* CTA row */}
        <div className="flex flex-col gap-[2rem] border-b border-white/10 pb-[4rem] lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-[16ch] text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.02em] text-white sm:text-[3rem] md:text-[3.75rem]">
            <LineReveal
              lineStagger={100}
              lines={['Have a project in mind?', "Let's get to work."]}
            />
          </h2>
          <div className="shrink-0">
            <PillButton
              variant="light"
              withArrow
              arrow="up-right"
              onClick={onOpenContact}
            >
              Start a project
            </PillButton>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-[3rem] pb-[5.5rem] pt-[4rem] md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="flex flex-col gap-[1rem]">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex w-fit items-center gap-[0.5rem] text-[1.125rem] font-semibold tracking-[-0.01em] text-white"
            >
              <LogoMark className="text-[1.25rem] text-[#cf8047]" />
              <span>Lumora</span>
            </button>
            <p className="max-w-[20rem] text-[0.875rem] leading-[1.55] text-white/55">
              An independent studio crafting brands, products, and the systems that
              connect them.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-[1rem]">
              <h3 className="text-[0.75rem] font-medium uppercase tracking-[0.025em] text-white/40">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-[0.625rem] text-[0.875rem]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <AnimatedLink
                      href={link.href}
                      onClick={() => {
                        if (link.isContact) {
                          onOpenContact();
                        } else if (link.scrollTarget) {
                          onNavigate(link.scrollTarget);
                        } else {
                          onOpenContact();
                        }
                      }}
                    >
                      {link.label}
                    </AnimatedLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal bar */}
        <div className="flex flex-col items-center justify-between gap-[1rem] border-t border-white/10 pt-[2rem] text-[0.75rem] text-white/45 sm:flex-row">
          <p>© 2025 Lumora Studio. All rights reserved.</p>
          <div className="flex items-center gap-[1.5rem]">
            <AnimatedLink
              href="#privacy"
              variant="legal"
              onClick={() => onNavigate('about')}
            >
              Privacy
            </AnimatedLink>
            <AnimatedLink
              href="#terms"
              variant="legal"
              onClick={() => onNavigate('about')}
            >
              Terms
            </AnimatedLink>
          </div>
        </div>
      </div>

      {/* Bottom watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[-1.5rem] z-0 select-none text-center text-white/5"
        aria-hidden="true"
      >
        <span className="watermark-text block">LUMORA</span>
      </div>
    </footer>
  );
}
