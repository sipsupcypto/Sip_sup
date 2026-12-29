import { useState } from 'react';
import {
  ArrowDown,
  Check,
  Palette,
  Ruler,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  COLOR_PALETTES,
  DRESS_TYPES,
  EMBELLISHMENT_OPTIONS,
  FABRIC_CHOICES,
  FIT_PREFERENCES,
  INDIVIDUAL_COLORS,
  OCCASION_THEMES,
  SIZE_PREFERENCES,
} from '../data/designPreferences';
import type { DesignPreferences } from '../types/store';

export function DesignPreferencesSection() {
  const { setAttachedDesignPreferences, scrollToInquiry, showToast } = useStore();

  const [dressType, setDressType] = useState(DRESS_TYPES[1]); // Maxi
  const [fabricChoice, setFabricChoice] = useState(FABRIC_CHOICES[2].name); // Pure Silk
  const [colorPalette, setColorPalette] = useState(COLOR_PALETTES[0].name);
  const [selectedColors, setSelectedColors] = useState<string[]>(['Ivory Pearl', 'Antique Gold']);
  const [customColorHex, setCustomColorHex] = useState('#8C6D46');
  const [useCustomHex, setUseCustomHex] = useState(false);
  const [embellishments, setEmbellishments] = useState<string[]>([
    EMBELLISHMENT_OPTIONS[0],
    EMBELLISHMENT_OPTIONS[3],
  ]);
  const [embellishmentNote, setEmbellishmentNote] = useState('');
  const [size, setSize] = useState(SIZE_PREFERENCES[2]); // M
  const [fit, setFit] = useState(FIT_PREFERENCES[1].name); // Classic Regular
  const [measurementNote, setMeasurementNote] = useState('');
  const [occasion, setOccasion] = useState(OCCASION_THEMES[0]); // Wedding / Bridal

  const toggleColor = (name: string) => {
    setSelectedColors((prev) => {
      if (prev.includes(name)) {
        return prev.length === 1 ? prev : prev.filter((c) => c !== name);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), name];
      }
      return [...prev, name];
    });
  };

  const toggleEmbellishment = (item: string) => {
    setEmbellishments((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item],
    );
  };

  const handleAttachToQuote = () => {
    const prefs: DesignPreferences = {
      dressType,
      fabricChoice,
      colorPalette,
      selectedColors,
      customColorHex: useCustomHex ? customColorHex : undefined,
      embellishments,
      embellishmentNote: embellishmentNote.trim() || undefined,
      size,
      fit,
      measurementNote: measurementNote.trim() || undefined,
      occasion,
    };
    setAttachedDesignPreferences(prefs);
    showToast(`${dressType} · ${fabricChoice} preferences attached to inquiry`, 'success');
    scrollToInquiry();
  };

  return (
    <section
      id="design-preferences"
      aria-labelledby="design-preferences-heading"
      className="bg-[#F2F0EC] border-y border-[#E2DDD5] py-20 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl pb-10 border-b border-[#D8D1C6]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8C6D46]">
            Bespoke Customization Guide
          </p>
          <h2
            id="design-preferences-heading"
            className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#161513] tracking-[-0.015em]"
          >
            Design, Fabric &amp; Customer Preferences
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#625E56] leading-relaxed">
            Tailor every ensemble detail before requesting your custom quotation—choose your
            silhouette, fabric weave, color palette, handwork embellishments, fit profile, and
            occasion theme.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Interactive Configurator */}
          <div className="lg:col-span-8 space-y-8">
            {/* 01. Dress Type */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Scissors className="w-4 h-4 text-[#8C6D46] stroke-[1.6]" />
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  01. Dress Type
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {DRESS_TYPES.map((type) => {
                  const active = dressType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDressType(type)}
                      className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161513] text-[#FAF9F7] border-[#161513]'
                          : 'bg-[#FAF9F7] text-[#625E56] border-[#E2DDD5] hover:border-[#161513] hover:text-[#161513]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 02. Fabric Choice */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  02. Fabric Choice
                </h3>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#8C6D46]">
                  {fabricChoice}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                {FABRIC_CHOICES.map((fab) => {
                  const active = fabricChoice === fab.name;
                  return (
                    <button
                      key={fab.name}
                      type="button"
                      onClick={() => setFabricChoice(fab.name)}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#161513] bg-[#FAF9F7]'
                          : 'border-[#E2DDD5] bg-white hover:border-[#C7BFAF]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#161513]">{fab.name}</p>
                      <p className="text-[11px] text-[#625E56] mt-0.5 leading-snug">{fab.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 03. Color Palette & Color Selection */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-6">
              <div className="flex items-center gap-2.5">
                <Palette className="w-4 h-4 text-[#8C6D46] stroke-[1.6]" />
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  03. Color Palette &amp; Color Selection
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {COLOR_PALETTES.map((pal) => {
                  const active = colorPalette === pal.name;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => setColorPalette(pal.name)}
                      className={`p-3.5 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#161513] bg-[#FAF9F7]'
                          : 'border-[#E2DDD5] bg-white hover:border-[#C7BFAF]'
                      }`}
                    >
                      <div className="flex h-6 w-full overflow-hidden border border-[#E2DDD5]">
                        {pal.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="flex-1 h-full"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs font-semibold text-[#161513]">{pal.name}</p>
                      <p className="text-[11px] text-[#625E56]">{pal.mood}</p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 pt-2 border-t border-[#F2F0EC]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#625E56]">
                    Individual Shades (pick up to 4)
                  </p>
                  <label className="inline-flex items-center gap-2 text-xs text-[#161513] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useCustomHex}
                      onChange={(e) => setUseCustomHex(e.target.checked)}
                      className="accent-[#8C6D46]"
                    />
                    <span>Custom shade</span>
                    {useCustomHex && (
                      <input
                        type="color"
                        value={customColorHex}
                        onChange={(e) => setCustomColorHex(e.target.value)}
                        aria-label="Pick custom color shade"
                        className="w-6 h-6 border border-[#D4CEC4] cursor-pointer bg-transparent p-0"
                      />
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {INDIVIDUAL_COLORS.map((swatch) => {
                    const active = selectedColors.includes(swatch.name);
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => toggleColor(swatch.name)}
                        className={`flex items-center gap-2 px-2.5 py-2 border text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#161513] bg-[#FAF9F7] text-[#161513] font-medium'
                            : 'border-[#E2DDD5] bg-white text-[#625E56] hover:border-[#C7BFAF]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 shrink-0 border border-[#D4CEC4]"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="truncate">{swatch.name}</span>
                        {active && <Check className="w-3 h-3 ml-auto text-[#8C6D46] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 04. Embroidery, Lace & Embellishment Details */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#8C6D46] stroke-[1.6]" />
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  04. Embroidery, Lace &amp; Embellishment Details
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EMBELLISHMENT_OPTIONS.map((opt) => {
                  const checked = embellishments.includes(opt);
                  return (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 px-3 py-2.5 border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#8C6D46] bg-[#8C6D46]/8 text-[#161513] font-medium'
                          : 'border-[#E2DDD5] bg-[#FAF9F7]/60 text-[#625E56] hover:border-[#C7BFAF]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleEmbellishment(opt)}
                        className="accent-[#8C6D46]"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>

              <input
                type="text"
                maxLength={300}
                value={embellishmentNote}
                onChange={(e) => setEmbellishmentNote(e.target.value)}
                placeholder="Optional handwork note (e.g. heavy neckline, scalloped dupatta border, pearl cuffs)..."
                className="w-full border border-[#D4CEC4] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#161513] placeholder:text-[#857F75] focus:outline-none focus:border-[#161513]"
              />
            </div>

            {/* 05. Size & Fitting Preferences */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <Ruler className="w-4 h-4 text-[#8C6D46] stroke-[1.6]" />
                <h3 className="font-serif text-2xl font-medium text-[#161513]">
                  05. Size &amp; Fitting Preferences
                </h3>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#625E56]">
                  Standard Size or Custom Measurements
                </p>
                <div className="flex flex-wrap gap-2">
                  {SIZE_PREFERENCES.map((s) => {
                    const active = size === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#161513] text-[#FAF9F7] border-[#161513] font-medium'
                            : 'bg-[#FAF9F7] text-[#625E56] border-[#E2DDD5] hover:border-[#161513]'
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {FIT_PREFERENCES.map((f) => {
                  const active = fit === f.name;
                  return (
                    <button
                      key={f.name}
                      type="button"
                      onClick={() => setFit(f.name)}
                      className={`p-3 text-left border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#161513] bg-[#FAF9F7]'
                          : 'border-[#E2DDD5] bg-white hover:border-[#C7BFAF]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#161513]">{f.name}</p>
                      <p className="text-[11px] text-[#625E56] mt-0.5 leading-snug">{f.desc}</p>
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                maxLength={300}
                value={measurementNote}
                onChange={(e) => setMeasurementNote(e.target.value)}
                placeholder="Optional fitting / measurement notes (e.g. chest 38, waist 31, length 54 in, full sleeves)..."
                className="w-full border border-[#D4CEC4] bg-[#FAF9F7] px-3 py-2.5 text-sm text-[#161513] placeholder:text-[#857F75] focus:outline-none focus:border-[#161513]"
              />
            </div>

            {/* 06. Special Occasion or Theme */}
            <div className="bg-white border border-[#E2DDD5] p-6 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#161513]">
                06. Special Occasion or Theme
              </h3>
              <div className="flex flex-wrap gap-2">
                {OCCASION_THEMES.map((occ) => {
                  const active = occasion === occ;
                  return (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setOccasion(occ)}
                      className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#161513] text-[#FAF9F7] border-[#161513]'
                          : 'bg-[#FAF9F7] text-[#625E56] border-[#E2DDD5] hover:border-[#161513] hover:text-[#161513]'
                      }`}
                    >
                      {occ}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sticky Specification Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="bg-[#161513] text-[#FAF9F7] p-6 sm:p-7 space-y-5">
              <div className="border-b border-[#2F2C27] pb-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C4A57B]">
                  Live Specification Sheet
                </p>
                <h3 className="mt-1 font-serif text-2xl font-medium text-[#FAF9F7]">
                  Your Custom Brief
                </h3>
              </div>

              <dl className="space-y-3.5 text-xs">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                    Dress Type
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#FAF9F7]">{dressType}</dd>
                </div>

                <div>
                  <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                    Fabric Choice
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#FAF9F7]">{fabricChoice}</dd>
                </div>

                <div>
                  <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                    Color Palette &amp; Shades
                  </dt>
                  <dd className="mt-0.5 text-sm text-[#FAF9F7]">{colorPalette}</dd>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedColors.map((c) => (
                      <span
                        key={c}
                        className="border border-[#3D3933] px-2 py-0.5 text-[10px] text-[#FAF9F7]/85"
                      >
                        {c}
                      </span>
                    ))}
                    {useCustomHex && (
                      <span className="inline-flex items-center gap-1 border border-[#C4A57B]/50 px-2 py-0.5 text-[10px] text-[#C4A57B]">
                        <span
                          className="w-2.5 h-2.5 border border-white/30"
                          style={{ backgroundColor: customColorHex }}
                        />
                        {customColorHex.toUpperCase()}
                      </span>
                    )}
                  </dd>
                </div>

                <div>
                  <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                    Embellishments
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#FAF9F7]/85 leading-relaxed">
                    {embellishments.length > 0 ? embellishments.join(' · ') : 'None selected'}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                      Size
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[#FAF9F7]">{size}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                      Fit
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[#FAF9F7]">{fit}</dd>
                  </div>
                </div>

                <div>
                  <dt className="uppercase tracking-[0.14em] text-[10px] text-[#FAF9F7]/55">
                    Occasion / Theme
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#C4A57B]">{occasion}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleAttachToQuote}
                className="w-full h-12 bg-[#FAF9F7] text-[#161513] hover:bg-[#ECE8E1] text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Attach to Custom Quote
                <ArrowDown className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#FAF9F7]/55 leading-relaxed">
                Your selected design, fabric, and fitting details will automatically attach to the
                inquiry desk below for an itemized tailored quote.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
