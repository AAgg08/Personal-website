import { useState } from 'react';
import { HERO_CARD_ITEMS, PARTNERS } from '../data/content';
import { wrapCarouselIndex } from '../utils/lumora';
import { ArrowRight, CircleDotIcon, LogoMark, StarIcon } from './Icons';
import { LiquidReveal } from './LiquidReveal';
import { Eyebrow, LineReveal, PillButton, Reveal } from './Primitives';

interface HeroProps {
  ready: boolean;
  onOpenContact: () => void;
  onViewWork: () => void;
}

export function Hero({ ready, onOpenContact, onViewWork }: HeroProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [animKey, setAnimKey] = useState(0);

  const stepCarousel = (step: 1 | -1) => {
    setDirection(step);
    setCardIndex((prev) => wrapCarouselIndex(prev, step, HERO_CARD_ITEMS.length));
    setAnimKey((k) => k + 1);
  };

  const activeItem = HERO_CARD_ITEMS[cardIndex];

  return (
    <section
      id="home"
      className="relative isolate flex flex-col overflow-hidden rounded-b-[2rem] bg-[#c9c9c9] lg:min-h-[100lvh]"
    >
      {/* A) LiquidReveal full-bleed background */}
      <LiquidReveal />

      {/* B) Legibility vignette (stronger soft wash on narrow mobile viewports where portrait sits behind text) */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.35), transparent, rgba(255,255,255,0.35))',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
        style={{
          background:
            'linear-gradient(to bottom, rgba(236,235,233,0.78) 0%, rgba(236,235,233,0.62) 55%, rgba(236,235,233,0.78) 100%)',
        }}
        aria-hidden="true"
      />

      {/* C) Brand watermark */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[4rem] z-[1] select-none text-center text-white/40 sm:bottom-[5.5rem]"
        aria-hidden="true"
        style={{
          opacity: ready ? 0.36 : 0,
          transform: ready ? 'translate3d(0, 0, 0)' : 'translate3d(0, 20px, 0)',
          transition:
            'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 300ms',
        }}
      >
        <span className="watermark-text block">LUMORA</span>
      </div>

      {/* D) Content grid */}
      <div className="shell relative z-20 flex flex-1 flex-col gap-[2rem] px-[1.25rem] pb-[3.5rem] pt-[6.5rem] sm:px-[2rem] lg:grid lg:grid-cols-12 lg:items-center lg:gap-[2.5rem] lg:pb-[4.5rem] lg:pt-[7rem]">
        {/* Left column */}
        <div className="flex flex-col gap-[1.75rem] lg:col-span-7">
          <Reveal enabled={ready} delay={200} y={10} duration={700}>
            <Eyebrow>Independent Studio</Eyebrow>
          </Reveal>

          <h1 className="max-w-[18ch] text-[2.25rem] font-semibold leading-[0.98] tracking-[-0.02em] text-[#111111] sm:text-[3rem] md:text-[3.75rem]">
            <LineReveal
              enabled={ready}
              delay={250}
              lineStagger={120}
              lines={['Bold ideas,', 'shipped with', 'quiet precision']}
            />
          </h1>

          <Reveal enabled={ready} delay={650} y={10} duration={700}>
            <div className="flex items-center gap-[0.75rem]">
              <span
                className="inline-flex items-center gap-[0.125rem] text-[1rem] text-[#b15f2c]"
                aria-label="5 out of 5 stars"
              >
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
              </span>
              <span className="text-[0.875rem] font-medium text-[#111111]/75">
                200+ brands shipped
              </span>
            </div>
          </Reveal>

          <Reveal enabled={ready} delay={750} y={12} duration={700}>
            <div className="flex flex-wrap items-center gap-[0.75rem]">
              <PillButton variant="dark" withArrow onClick={onOpenContact}>
                Let&apos;s Talk
              </PillButton>
              <PillButton
                variant="outline"
                onClick={onViewWork}
                className="bg-white/45 backdrop-blur-[6px] lg:bg-transparent lg:backdrop-blur-none"
              >
                View Work
              </PillButton>
            </div>
          </Reveal>
        </div>

        {/* Right column */}
        <div className="flex flex-col items-start gap-[2rem] lg:col-span-5 lg:items-end">
          {/* HeroCard carousel */}
          <Reveal
            enabled={ready}
            delay={400}
            y={16}
            scaleFrom={0.96}
            duration={800}
            className="w-full max-w-[24rem] lg:w-[20rem]"
          >
            <div
              className="rounded-[1.25rem] bg-white/75 p-[0.5rem] shadow-sm ring-1 ring-[#e6e5e2]/70 backdrop-blur-[12px]"
              data-testid="hero-carousel"
            >
              <div className="flex gap-[0.5rem]">
                <button
                  type="button"
                  onClick={() => stepCarousel(1)}
                  aria-label="Next studio highlight"
                  className="grid aspect-square w-[6rem] shrink-0 place-items-center rounded-[0.875rem] bg-[#0a0a0a] text-[1.875rem] text-white transition-transform hover:scale-[1.02]"
                >
                  <LogoMark className="text-[#cf8047]" />
                </button>

                <div className="flex flex-1 flex-col justify-between rounded-[0.875rem] bg-[#f1f0ee]/70 p-[0.75rem]">
                  <button
                    type="button"
                    onClick={() => stepCarousel(1)}
                    className="relative min-h-[3.25rem] overflow-hidden text-left"
                    aria-label={`${activeItem.caption}: ${activeItem.title}. Click for next.`}
                  >
                    <div
                      key={animKey}
                      className="flex flex-col gap-[0.125rem]"
                      style={{
                        animation: `carousel-enter-${direction > 0 ? 'next' : 'prev'} 360ms cubic-bezier(0.22, 1, 0.36, 1) both`,
                      }}
                    >
                      <span className="text-[0.65rem] font-medium uppercase tracking-[0.05em] text-[#111111]/45">
                        {activeItem.caption}
                      </span>
                      <span className="max-w-[9rem] text-[0.875rem] font-medium leading-[1.35] text-[#111111]">
                        {activeItem.title}
                      </span>
                    </div>
                  </button>

                  <div className="mt-[0.5rem] flex items-center justify-between gap-[0.5rem]">
                    <div className="flex items-center gap-[0.25rem]" aria-hidden="true">
                      {HERO_CARD_ITEMS.map((item, idx) => (
                        <span
                          key={item.caption}
                          className={`h-[0.25rem] rounded-full transition-all duration-300 ${
                            idx === cardIndex
                              ? 'w-[1rem] bg-[#111111]/70'
                              : 'w-[0.375rem] bg-[#111111]/20'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-[0.25rem]">
                      <button
                        type="button"
                        onClick={() => stepCarousel(-1)}
                        aria-label="Previous highlight"
                        className="grid h-[1.75rem] w-[1.75rem] place-items-center rounded-full bg-white text-[0.75rem] text-[#111111]/70 ring-1 ring-[#e6e5e2] transition-colors hover:text-[#111111]"
                      >
                        <ArrowRight className="rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepCarousel(1)}
                        aria-label="Next highlight"
                        className="grid h-[1.75rem] w-[1.75rem] place-items-center rounded-full bg-white text-[0.75rem] text-[#111111]/70 ring-1 ring-[#e6e5e2] transition-colors hover:text-[#111111]"
                      >
                        <ArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Partners */}
          <Reveal
            enabled={ready}
            delay={550}
            y={14}
            duration={800}
            className="w-full max-w-[24rem] lg:w-[23.5rem]"
          >
            <div id="partners">
              <p className="mb-[0.75rem] text-left text-[0.75rem] font-medium text-[#111111]/55 lg:text-right">
                Trusted by
              </p>
              <ul className="grid grid-cols-2 gap-x-[1.25rem] gap-y-[0.75rem] sm:grid-cols-4 sm:gap-x-[1rem]">
                {PARTNERS.map((partner) => (
                  <li key={partner}>
                    <span className="hover-lift-partner flex items-center gap-[0.375rem] whitespace-nowrap text-[0.75rem] text-[#111111]/80">
                      <CircleDotIcon className="shrink-0 text-[0.875rem] text-[#111111]/45" />
                      <span>{partner}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* E) Bottom status bar */}
      <Reveal enabled={ready} delay={900} y={0} duration={700} className="relative z-20">
        <div className="shell flex items-center justify-between gap-[0.75rem] border-t border-[#111111]/10 px-[1.25rem] py-[1.25rem] text-[0.75rem] font-medium uppercase tracking-[0.025em] text-[#111111]/65 sm:px-[2rem]">
          <span>Working since 2014</span>
          <span className="hidden sm:inline">Remote-first, worldwide</span>
          <button
            type="button"
            onClick={onViewWork}
            className="inline-flex items-center gap-[0.5rem] transition-colors hover:text-[#111111]"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </Reveal>

      <style>{`
        @keyframes carousel-enter-next {
          from { opacity: 0; transform: translate3d(0, 14px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        @keyframes carousel-enter-prev {
          from { opacity: 0; transform: translate3d(0, -14px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
      `}</style>
    </section>
  );
}
