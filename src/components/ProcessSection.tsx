import { PRODUCTION_PROCESS } from '../data/catalog';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="bg-[#161513] text-[#FAF9F7] border-y border-[#2A2825] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#2A2825]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#C4A57B]">
              Production Workflow
            </p>
            <h2 className="font-display text-[clamp(2rem,3.3vw,2.9rem)] font-medium leading-[1.08] text-[#FAF9F7]">
              From sketch to finished private-label run.
            </h2>
          </div>
          <p className="text-xs text-[#FAF9F7]/65 max-w-[36ch]">
            Dedicated direct communication with founder Syed Naqeeb ur Rehman from swatch selection
            through final packing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {PRODUCTION_PROCESS.map((stage) => (
            <div
              key={stage.step}
              className="p-6 border border-[#2A2825] bg-[#1E1C19] rounded-sm space-y-3"
            >
              <span className="font-display text-3xl text-[#C4A57B] leading-none block">
                {stage.step}
              </span>
              <h3 className="text-base font-semibold text-[#FAF9F7]">{stage.title}</h3>
              <p className="text-xs leading-[1.7] text-[#FAF9F7]/70">{stage.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
