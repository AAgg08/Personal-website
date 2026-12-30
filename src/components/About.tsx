import { CircleDotIcon, GlobeIcon, XIcon } from './Icons';
import { Eyebrow, PillButton, Reveal, WordReveal } from './Primitives';

interface AboutProps {
  onNavigate: (target: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <section id="about" className="bg-white">
      <div className="shell grid grid-cols-1 items-center gap-[3rem] px-[1.25rem] py-[5rem] sm:px-[2rem] lg:grid-cols-2 lg:py-[7rem]">
        {/* Left — globe block */}
        <div className="relative flex min-h-[14rem] flex-col justify-between lg:min-h-[20rem]">
          <GlobeIcon
            strokeWidth={0.4}
            className="pointer-events-none absolute left-[-1rem] top-1/2 -translate-y-1/2 text-[12rem] text-[#111111]/10 sm:text-[16rem] lg:left-[-1.5rem] lg:text-[20rem]"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <Eyebrow>The Studio</Eyebrow>
          </div>

          <Reveal y={12} duration={700} className="relative z-10">
            <div className="flex items-center gap-[0.75rem] text-[0.875rem] text-[#111111]/70">
              <GlobeIcon className="shrink-0 text-[1.5rem] text-[#111111]" />
              <span className="max-w-[14rem] leading-[1.45]">
                A distributed team building across every time zone.
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right — statement */}
        <div className="flex flex-col gap-[2.5rem]">
          <h2 className="text-[1.5rem] font-medium leading-[1.35] tracking-[-0.01em] text-[#111111] sm:text-[1.875rem]">
            <WordReveal
              wordStagger={35}
              segments={[
                { text: 'We partner with ambitious teams to ship' },
                {
                  text: 'digital products, brand systems, and the strategy that holds them together.',
                  className: 'text-[#8d8d8d]',
                },
              ]}
            />
          </h2>

          <Reveal y={12} delay={200} duration={700}>
            <div className="flex flex-wrap items-end justify-between gap-[1.5rem] border-t border-[#e6e5e2] pt-[1.5rem]">
              <div className="flex flex-col gap-[0.75rem]">
                <span className="text-[0.875rem] text-[#111111]/45">
                  Find us online
                </span>
                <div className="flex items-center gap-[0.5rem]">
                  <a
                    href="#social-x"
                    aria-label="X / Twitter"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('footer');
                    }}
                    className="social-chip grid h-[2.25rem] w-[2.25rem] place-items-center rounded-full bg-[#b15f2c] text-[0.875rem] text-white"
                  >
                    <span className="hover-scale-social inline-flex">
                      <XIcon />
                    </span>
                  </a>
                  <a
                    href="#social-behance"
                    aria-label="Behance"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('footer');
                    }}
                    className="social-chip grid h-[2.25rem] w-[2.25rem] place-items-center rounded-full bg-[#f1f0ee] text-[0.875rem] text-[#111111]/70"
                  >
                    <span className="hover-scale-social inline-flex">
                      <CircleDotIcon />
                    </span>
                  </a>
                  <a
                    href="#social-dribbble"
                    aria-label="Dribbble"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('footer');
                    }}
                    className="social-chip grid h-[2.25rem] w-[2.25rem] place-items-center rounded-full bg-[#f1f0ee] text-[0.875rem] text-[#111111]/70"
                  >
                    <span className="hover-scale-social inline-flex">
                      <CircleDotIcon />
                    </span>
                  </a>
                </div>
              </div>

              <PillButton
                variant="outline"
                withArrow
                href="#about"
                onClick={() => onNavigate('works')}
              >
                About Us
              </PillButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
