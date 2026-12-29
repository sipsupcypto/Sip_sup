import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_ATELIER_IMAGE, STORE_CONTACT } from '../data/catalog';
import { SmartImage } from './SmartImage';

export function Hero() {
  const { scrollToInquiry, storeSettings } = useStore();

  return (
    <section
      id="top"
      className="border-b border-[#E2DDD5] bg-[#FAF9F7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Proposition */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6D46] uppercase">
              Bespoke OEM &amp; ODM Atelier
            </p>
            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#161513] [text-wrap:balance]">
              Footwear, watches, and leather goods — built to your label.
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.7] text-[#625E56] max-w-[46ch]">
              Partner with Sip Sup for private-label production and small-batch bespoke
              manufacturing. Every project is quoted individually by material grade, custom
              tooling, branding finish, and quantity tier.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToInquiry()}
                className="px-6 py-3 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-sm font-medium tracking-[0.02em] rounded-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                Request Custom Quote
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </button>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-6 py-3 bg-transparent text-[#161513] border border-[#CCC5B9] hover:border-[#161513] hover:bg-[#F2F0EC] text-sm font-medium tracking-[0.02em] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore Silhouettes
              </button>
            </div>

            <div className="pt-5 border-t border-[#E2DDD5] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#625E56]">
              <span>Tailored quotes only</span>
              <span aria-hidden="true">·</span>
              <span>{storeSettings.sampleTurnaround}</span>
              <span aria-hidden="true">·</span>
              <span>{STORE_CONTACT.address}</span>
            </div>
          </div>

          {/* Right Wide 16:9 Bespoke Atelier Visual */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-[#E2DDD5] bg-[#F2F0EC]">
              <SmartImage
                src={HERO_ATELIER_IMAGE}
                alt="Sip Sup bespoke footwear leather patterns, brushed steel watch chassis, and calfskin hides"
                category="leather"
                loading="eager"
                watermarkSize="lg"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4 pt-3 border-t border-[#E2DDD5]/80 text-xs">
              <div>
                <p className="font-semibold text-[#161513]">Footwear</p>
                <p className="text-[#625E56] mt-0.5 tabular-nums">From 25–40 pairs</p>
              </div>
              <div>
                <p className="font-semibold text-[#161513]">Watches</p>
                <p className="text-[#625E56] mt-0.5 tabular-nums">From 20–25 pieces</p>
              </div>
              <div>
                <p className="font-semibold text-[#161513]">Leather Goods</p>
                <p className="text-[#625E56] mt-0.5 tabular-nums">From 40–50 sets</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
