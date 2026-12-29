import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OEM_CAPABILITIES } from '../data/catalog';
import type { ProductCategory } from '../types/store';

export function CapabilitiesSection() {
  const { scrollToInquiry } = useStore();
  const categoryOrder: ProductCategory[] = ['shoes', 'watches', 'leather'];

  return (
    <section
      id="capabilities"
      className="bg-[#F2F0EC] border-b border-[#E2DDD5] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl space-y-3 pb-10 border-b border-[#E2DDD5]">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D46]">
            Manufacturing Capabilities
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#161513] [text-wrap:balance]">
            Three disciplines crafted under one private-label partner.
          </h2>
          <p className="text-sm sm:text-[15px] leading-[1.7] text-[#625E56]">
            No published retail catalog rates—every quote reflects your exact hides, watch
            movements, custom hardware molds, packaging finishes, and production volume.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
          {OEM_CAPABILITIES.map((cap, idx) => {
            const isHeroCard = idx === 0;
            const cat = categoryOrder[idx];
            return (
              <article
                key={cap.index}
                className={`bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm p-7 sm:p-8 flex flex-col justify-between gap-8 ${
                  isHeroCard ? 'lg:col-span-6 lg:row-span-2' : 'lg:col-span-6'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#625E56]">
                    <span>
                      {cap.index}. {cap.discipline}
                    </span>
                    <span className="tabular-nums text-[#8C6D46] font-medium">{cap.moq}</span>
                  </div>

                  <h3
                    className={`font-display font-medium text-[#161513] leading-[1.12] ${
                      isHeroCard ? 'text-3xl sm:text-[2.25rem]' : 'text-2xl sm:text-3xl'
                    }`}
                  >
                    {cap.title}
                  </h3>

                  <p className="text-sm leading-[1.7] text-[#625E56]">{cap.description}</p>

                  <ul className="space-y-2 pt-2 text-xs text-[#161513]">
                    {cap.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#8C6D46] mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E2DDD5] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-[#625E56] tabular-nums">{cap.sample}</span>
                  <button
                    type="button"
                    onClick={() => scrollToInquiry(cat)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161513] hover:text-[#8C6D46] transition-colors cursor-pointer"
                  >
                    Inquire for {cap.discipline.split(' ')[0]}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
