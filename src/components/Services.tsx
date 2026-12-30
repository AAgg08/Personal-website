import { SERVICE_ITEMS } from '../data/content';
import { ArrowUpRight } from './Icons';
import { Eyebrow, LineReveal, Reveal } from './Primitives';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-white">
      <div className="shell px-[1.25rem] py-[5rem] sm:px-[2rem] lg:py-[7rem]">
        <Reveal y={12} duration={700}>
          <Eyebrow>Services</Eyebrow>
        </Reveal>

        <h2 className="mb-[3rem] mt-[1.25rem] max-w-[16ch] text-[2.25rem] font-semibold tracking-[-0.02em] text-[#111111] sm:mb-[3.5rem] sm:text-[3rem]">
          <LineReveal delay={120} lines={['What we do best']} />
        </h2>

        <ul>
          {SERVICE_ITEMS.map((service, index) => (
            <li
              key={service.index}
              className={index === 0 ? '' : 'border-t border-[#e6e5e2]'}
            >
              <Reveal y={24} delay={index * 80} duration={750}>
                <a
                  href={service.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectService(service.title);
                  }}
                  className="service-row-link flex items-center gap-[1rem] rounded-[1.25rem] py-[1.5rem] sm:gap-[1.5rem] sm:py-[2rem]"
                >
                  <span className="w-[1.75rem] shrink-0 text-[0.875rem] font-medium tabular-nums text-[#111111]/40 sm:w-[2.5rem]">
                    {service.index}
                  </span>
                  <h3 className="flex-1 text-[1.5rem] font-medium tracking-[-0.01em] text-[#111111] sm:text-[1.875rem] md:text-[2.25rem]">
                    {service.title}
                  </h3>
                  <p className="hidden max-w-[20rem] text-[0.875rem] leading-[1.45] text-[#111111]/55 lg:block">
                    {service.description}
                  </p>
                  <span
                    className="grid h-[2.5rem] w-[2.5rem] shrink-0 place-items-center rounded-full bg-[#0a0a0a] text-[1rem] text-white sm:h-[3rem] sm:w-[3rem]"
                    aria-hidden="true"
                  >
                    <span className="service-row-arrow inline-flex">
                      <ArrowUpRight />
                    </span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
