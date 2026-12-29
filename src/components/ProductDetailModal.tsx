import { useEffect, useState } from 'react';
import {
  FilePlus2,
  Heart,
  MessageCircle,
  Ruler,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { QUANTITY_TIERS } from '../data/catalog';
import { SmartImage } from './SmartImage';

export function ProductDetailModal() {
  const {
    products,
    selectedProductId,
    closeProduct,
    savedIds,
    toggleSaved,
    addToQuoteBrief,
    openSizeGuide,
    scrollToInquiry,
    storeSettings,
  } = useStore();

  const product = products.find((p) => p.id === selectedProductId) ?? null;

  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('');
  const [estimatedUnits, setEstimatedUnits] = useState('');
  const [customNote, setCustomNote] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0]?.name ?? 'Custom Finish');
      setSelectedSpec(product.sizes[0] ?? 'Standard');
      setEstimatedUnits(product.moqLabel);
      setCustomNote('');
    }
  }, [product?.id]);

  if (!product) return null;

  const isSaved = savedIds.includes(product.id);
  const categoryLabel =
    product.category === 'shoes'
      ? 'Footwear'
      : product.category === 'watches'
        ? 'Horology'
        : 'Leather Goods';

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum Sip Sup, I'd like a custom OEM/ODM quote for the ${product.name} (${selectedVariant}, ${selectedSpec}, target: ${estimatedUnits}).`,
  );

  const handleAdd = (goToForm: boolean) => {
    addToQuoteBrief(product, selectedVariant, selectedSpec, estimatedUnits, customNote);
    if (goToForm) {
      scrollToInquiry(product.category);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6">
      <div
        className="absolute inset-0 bg-[#161513]/50 backdrop-blur-[2px]"
        onClick={closeProduct}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        className="relative bg-[#FAF9F7] w-full max-w-5xl max-h-full sm:max-h-[90vh] overflow-y-auto sm:rounded-sm border border-[#E2DDD5] shadow-2xl animate-modal-reveal"
      >
        <button
          type="button"
          onClick={closeProduct}
          aria-label="Close silhouette details"
          className="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 rounded-full bg-[#FAF9F7]/90 border border-[#E2DDD5] flex items-center justify-center text-[#161513] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 clear-both lg:clear-none">
          {/* Left Watermarked Gallery */}
          <div className="lg:col-span-6 p-5 sm:p-8 lg:sticky lg:top-0 lg:self-start space-y-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F2F0EC] border border-[#E2DDD5]">
              <SmartImage
                src={product.image}
                alt={product.name}
                category={product.category}
                loading="eager"
                watermarkSize="lg"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#625E56]">
              <span className="uppercase tracking-[0.09em]">{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.material}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#8C6D46] font-medium tabular-nums">{product.moqLabel}</span>
            </div>

            <div className="p-4 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm space-y-2 text-xs">
              <p className="font-semibold text-[#161513]">Private-Label Customization Options</p>
              <ul className="space-y-1.5 text-[#625E56]">
                {product.customOptions.map((opt) => (
                  <li key={opt} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8C6D46] mt-1.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Tailored Quote Configuration Module */}
          <div className="lg:col-span-6 p-5 sm:p-8 lg:pl-2 lg:pr-10 space-y-6 border-t lg:border-t-0 lg:border-l border-[#E2DDD5]">
            <div className="space-y-2 pr-6">
              {product.shortTag && (
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#8C6D46]">
                  {product.shortTag}
                </p>
              )}
              <h2 className="font-display text-3xl sm:text-[2.25rem] font-medium leading-[1.08] text-[#161513]">
                {product.name}
              </h2>
              <p className="text-sm text-[#625E56]">{product.subtitle}</p>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="text-base font-semibold text-[#161513]">Tailored Quote</span>
                <span aria-hidden="true" className="text-[#CCC5B9]">
                  ·
                </span>
                <span className="text-[#8C6D46] font-medium tabular-nums">{product.moqLabel}</span>
                <span aria-hidden="true" className="text-[#CCC5B9]">
                  ·
                </span>
                <span className="text-[#625E56] tabular-nums">{product.leadTime}</span>
              </div>
            </div>

            <p className="text-sm leading-[1.7] text-[#625E56]">{product.description}</p>

            {/* Finish Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161513]">Reference Finish</span>
                <span className="text-[#625E56]">{selectedVariant}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant.name;
                  return (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(variant.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs rounded-sm border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#161513] bg-[#FFFFFF] text-[#161513] font-medium'
                          : 'border-[#E2DDD5] bg-transparent text-[#625E56] hover:border-[#CCC5B9]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[#161513]/20 shrink-0"
                        style={{ backgroundColor: variant.hex }}
                        aria-hidden="true"
                      />
                      {variant.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Spec / Configuration Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#161513]">{product.sizeLabel}</span>
                {product.category !== 'leather' && (
                  <button
                    type="button"
                    onClick={() => openSizeGuide(product.category === 'watches' ? 'watches' : 'shoes')}
                    className="inline-flex items-center gap-1 text-[#8C6D46] hover:text-[#161513] underline underline-offset-4 cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSpec === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSpec(size)}
                      className={`min-w-[68px] px-3 py-2 text-xs rounded-sm border transition-colors tabular-nums cursor-pointer ${
                        active
                          ? 'border-[#161513] bg-[#161513] text-[#FAF9F7] font-medium'
                          : 'border-[#E2DDD5] bg-[#FFFFFF] text-[#161513] hover:border-[#161513]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimated Run & Note */}
            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#161513] block">
                  Estimated Production Volume
                </label>
                <select
                  value={estimatedUnits}
                  onChange={(e) => setEstimatedUnits(e.target.value)}
                  className="w-full h-10 px-3 bg-[#FFFFFF] border border-[#CCC5B9] rounded-sm text-xs text-[#161513] focus:border-[#8C6D46] focus:outline-none cursor-pointer"
                >
                  <option value={product.moqLabel}>{product.moqLabel} (standard minimum)</option>
                  {QUANTITY_TIERS.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                placeholder="Optional note: logo placement, custom leather color, dial printing, packaging..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                className="w-full p-3 bg-[#FFFFFF] border border-[#E2DDD5] rounded-sm text-xs text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none resize-none"
              />
            </div>

            {/* Inquiry Actions */}
            <div className="space-y-3">
              <div className="flex items-stretch gap-3">
                <button
                  type="button"
                  onClick={() => handleAdd(false)}
                  className="flex-1 h-11 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-sm font-medium rounded-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FilePlus2 className="w-4 h-4" />
                  Add to Quote Brief
                </button>
                <button
                  type="button"
                  onClick={() => toggleSaved(product.id)}
                  aria-label={isSaved ? 'Remove from saved' : 'Save silhouette'}
                  className="w-11 h-11 border border-[#CCC5B9] bg-[#FFFFFF] hover:border-[#161513] rounded-sm flex items-center justify-center text-[#161513] transition-colors shrink-0 cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${isSaved ? 'fill-[#8C6D46] text-[#8C6D46]' : ''}`}
                  />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleAdd(true)}
                  className="h-10 border border-[#161513] text-[#161513] hover:bg-[#F2F0EC] text-xs font-medium rounded-sm transition-colors cursor-pointer"
                >
                  Request Quote Now
                </button>
                <a
                  href={`https://wa.me/${storeSettings.whatsappRaw}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 border border-[#CCC5B9] text-[#161513] hover:border-[#2F5D46] hover:text-[#2F5D46] text-xs font-medium rounded-sm transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Inquiry
                </a>
              </div>
            </div>

            {/* OEM Specifications */}
            <div className="pt-4 border-t border-[#E2DDD5]">
              <p className="text-xs font-semibold text-[#161513] mb-3">
                Manufacturing Specifications
              </p>
              <dl className="divide-y divide-[#E2DDD5]/70 text-xs">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-baseline justify-between gap-4"
                  >
                    <dt className="text-[#625E56] shrink-0">{spec.label}</dt>
                    <dd className="text-[#161513] font-medium text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
