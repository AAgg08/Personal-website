import { PORTFOLIO_ITEMS } from '../data/content';
import { ArrowUpRight, LogoMark } from './Icons';
import { Eyebrow, LineReveal, Reveal, TagChip } from './Primitives';

interface PortfolioProps {
  onSelectProject: (projectName: string) => void;
}

export function Portfolio({ onSelectProject }: PortfolioProps) {
  return (
    <section id="works" className="bg-white">
      <div className="shell px-[1.25rem] pb-[5rem] pt-[2.5rem] sm:px-[2rem] lg:pb-[7rem]">
        <div className="mb-[3rem] flex flex-col items-center gap-[1.25rem] text-center sm:mb-[3.5rem]">
          <Reveal y={12} duration={700}>
            <Eyebrow bordered>Portfolio</Eyebrow>
          </Reveal>
          <h2 className="w-fit text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111] sm:text-[3rem]">
            <LineReveal delay={120} lines={['Selected Work']} />
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-[1.5rem] md:grid-cols-2">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <li key={item.id}>
              <Reveal y={48} delay={index * 90} duration={850}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProject(item.name);
                  }}
                  aria-label={`Inquire about ${item.name} — ${item.category} (${item.year})`}
                  className="portfolio-card-link block rounded-[2rem]"
                >
                  <article className="portfolio-card-article relative min-h-[22rem] overflow-hidden rounded-[2rem] bg-[#0a0a0a] p-[1.5rem] text-white ring-1 ring-white/5 sm:min-h-[26rem] sm:p-[2rem]">
                    {/* Top meta row */}
                    <div className="relative z-10 flex items-center justify-between gap-[1rem] text-[0.75rem] uppercase tracking-[0.025em] text-white/45">
                      <span>
                        {item.category} — {item.year}
                      </span>
                      <span
                        className="portfolio-card-badge grid h-[2.75rem] w-[2.75rem] shrink-0 place-items-center rounded-full bg-white/10 text-[1rem] text-white ring-1 ring-white/15"
                        aria-hidden="true"
                      >
                        <ArrowUpRight />
                      </span>
                    </div>

                    {/* Centered watermark */}
                    <div
                      className="pointer-events-none absolute inset-0 grid place-items-center"
                      aria-hidden="true"
                    >
                      <div className="flex items-start">
                        <LogoMark className="text-[4.5rem] text-white/90" />
                        <span className="ml-[0.125rem] mt-[0.25rem] text-[0.75rem] text-white/60">
                          ®
                        </span>
                      </div>
                    </div>

                    {/* Bottom block */}
                    <div className="absolute inset-x-[1.5rem] bottom-[1.5rem] z-10 sm:inset-x-[2rem] sm:bottom-[2rem]">
                      <h3 className="text-[1.5rem] font-medium tracking-[-0.01em] text-white sm:text-[1.875rem]">
                        {item.name}
                      </h3>
                      <p className="mt-[0.5rem] max-w-[28rem] text-[0.875rem] leading-[1.5] text-white/55">
                        {item.description}
                      </p>
                      <div className="mt-[1.25rem] flex flex-wrap gap-[0.5rem]">
                        {item.tags.map((tag) => (
                          <TagChip key={tag}>{tag}</TagChip>
                        ))}
                      </div>
                    </div>
                  </article>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
