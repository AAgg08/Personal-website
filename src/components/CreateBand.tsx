import { CREATE_BAND_ITEMS } from '../data/content';
import { ArrowRight } from './Icons';
import { Reveal } from './Primitives';

export function CreateBand() {
  return (
    <section className="bg-white" aria-label="We Build Better">
      <ul className="shell flex flex-col gap-[0.75rem] px-[1.25rem] py-[2.5rem] sm:flex-row sm:gap-[1rem] sm:px-[2rem]">
        {CREATE_BAND_ITEMS.map((item, index) => {
          const variantClass =
            item.variant === 'light'
              ? 'bg-[#f1f0ee] text-[#111111]'
              : item.variant === 'accent'
                ? 'bg-gradient-to-br from-[#cf8047] to-[#97501f] text-white'
                : item.variant === 'dark'
                  ? 'bg-[#0a0a0a] text-white'
                  : 'bg-[#f1f0ee]/60 text-[#111111]/35';

          return (
            <li key={item.label} className="flex-1">
              <Reveal y={28} delay={index * 120} duration={780}>
                <div
                  className={`create-tile hover-scale-tile grid h-[6rem] place-items-center rounded-full text-[1.875rem] font-medium sm:h-[10rem] sm:text-[2.25rem] ${variantClass}`}
                  aria-label={item.isArrow ? 'Arrow forward' : undefined}
                >
                  {item.isArrow ? (
                    <ArrowRight className="text-[2.25rem] sm:text-[3rem]" />
                  ) : (
                    <span>{item.label}</span>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
