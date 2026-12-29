import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  BRANDING_OPTIONS,
  QUANTITY_TIERS,
  STORE_CONTACT,
  TIMELINE_OPTIONS,
} from '../data/catalog';
import type { ProductCategory, QuoteInquiry, ServiceType } from '../types/store';

export function CustomInquirySection() {
  const {
    quoteBrief,
    removeFromQuoteBrief,
    designPreferences,
    setAttachedDesignPreferences,
    submitInquiry,
    inquiryPresetCategory,
    clearInquiryPreset,
    storeSettings,
  } = useStore();

  const [serviceType, setServiceType] = useState<ServiceType>('oem');
  const [categories, setCategories] = useState<ProductCategory[]>(['shoes']);
  const [quantityTier, setQuantityTier] = useState(QUANTITY_TIERS[2]);
  const [brandingNeeds, setBrandingNeeds] = useState<string[]>([BRANDING_OPTIONS[0]]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [contactName, setContactName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [countryCity, setCountryCity] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<QuoteInquiry | null>(null);

  useEffect(() => {
    if (inquiryPresetCategory) {
      setCategories((prev) =>
        prev.includes(inquiryPresetCategory) ? prev : [...prev, inquiryPresetCategory],
      );
      clearInquiryPreset();
    }
  }, [inquiryPresetCategory, clearInquiryPreset]);

  // Keep categories synchronized when user adds silhouettes to Quote Brief
  useEffect(() => {
    if (quoteBrief.length > 0) {
      const fromBrief = Array.from(new Set(quoteBrief.map((i) => i.category)));
      setCategories((prev) => Array.from(new Set([...prev, ...fromBrief])));
    }
  }, [quoteBrief]);

  const toggleCategory = (cat: ProductCategory) => {
    setCategories((prev) => {
      if (prev.includes(cat)) {
        return prev.length === 1 ? prev : prev.filter((c) => c !== cat);
      }
      return [...prev, cat];
    });
  };

  const toggleBranding = (item: string) => {
    setBrandingNeeds((prev) =>
      prev.includes(item) ? prev.filter((b) => b !== item) : [...prev, item],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !email.trim() || !phone.trim() || !countryCity.trim()) {
      setError('Please enter your name, email, WhatsApp/phone, and city/country.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (brief.trim().length < 5) {
      setError('Please add a brief note describing your project or customization needs.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const record = await submitInquiry({
        serviceType,
        categories,
        quantityTier,
        brandingNeeds,
        timeline,
        contactName,
        companyName,
        email,
        phone,
        countryCity,
        brief,
      });
      setSubmitted(record);
      setContactName('');
      setCompanyName('');
      setEmail('');
      setPhone('');
      setCountryCity('');
      setBrief('');
    } catch {
      setError('Unable to submit your inquiry right now. Please try again or reach us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = submitted
    ? encodeURIComponent(
        [
          `Assalam-o-Alaikum Sip Sup, I submitted bespoke inquiry ${submitted.id} (${submitted.serviceType.toUpperCase()}) for ${submitted.categories.join(', ')} — ${submitted.quantityTier}.`,
          submitted.designPreferences
            ? `Design Spec: ${submitted.designPreferences.dressType} | Fabric: ${submitted.designPreferences.fabricChoice} | Palette: ${submitted.designPreferences.colorPalette} (${submitted.designPreferences.selectedColors.join(', ')}) | Size/Fit: ${submitted.designPreferences.size}, ${submitted.designPreferences.fit} | Occasion: ${submitted.designPreferences.occasion}.`
            : '',
        ]
          .filter(Boolean)
          .join(' '),
      )
    : '';

  return (
    <section
      id="custom-inquiry"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Studio Info Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D46]">
              Tailored Quote Desk
            </p>
            <h2 className="font-display text-[clamp(2rem,3.3vw,2.9rem)] font-medium leading-[1.06] text-[#161513] [text-wrap:balance]">
              Start your custom inquiry.
            </h2>
            <p className="text-sm leading-[1.7] text-[#625E56]">
              Tell us about your footwear, watch, or leather accessory project. We prepare an
              itemized custom quotation covering materials, sampling, private-label packaging, and
              estimated lead times within 24 hours.
            </p>
          </div>

          <div className="p-6 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm space-y-4 text-xs text-[#625E56]">
            <p className="font-semibold text-[#161513] text-sm">Direct Atelier Contact</p>
            <div className="space-y-2.5">
              <p className="text-[#161513] font-medium">{STORE_CONTACT.ownerName}</p>
              <a
                href={`https://wa.me/${storeSettings.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#161513] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <span className="tabular-nums">WhatsApp: {storeSettings.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${STORE_CONTACT.email}`}
                className="flex items-center gap-2 hover:text-[#161513] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <span>{STORE_CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8C6D46] shrink-0 mt-0.5" />
                <span>{STORE_CONTACT.address}</span>
              </div>
            </div>
            <p className="pt-3 border-t border-[#E2DDD5] text-[#8C6D46] font-medium">
              {storeSettings.hours}
            </p>
          </div>
        </div>

        {/* Right Interactive RFQ Form */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div className="p-8 sm:p-10 bg-[#FFFFFF] border border-[#E2DDD5] rounded-sm space-y-6">
              <CheckCircle2 className="w-10 h-10 text-[#2F5D46] stroke-[1.5]" />
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.12em] text-[#8C6D46] font-medium">
                  Inquiry Reference · {submitted.id}
                </p>
                <h3 className="font-display text-3xl text-[#161513] leading-tight">
                  Thank you, {submitted.contactName}. Your brief is in review.
                </h3>
                <p className="text-sm text-[#625E56] leading-relaxed max-w-[54ch]">
                  {STORE_CONTACT.ownerName} has received your {submitted.serviceType.toUpperCase()}{' '}
                  request ({submitted.quantityTier}). Expect your tailored quotation and material
                  options via email or WhatsApp.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${storeSettings.whatsappRaw}?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 h-11 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-xs font-medium rounded-sm inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="px-5 h-11 border border-[#CCC5B9] text-[#161513] hover:bg-[#F2F0EC] text-xs font-medium rounded-sm transition-colors cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 bg-[#FFFFFF] border border-[#E2DDD5] rounded-sm space-y-6"
            >
              {/* Attached Quote Brief Reference Items */}
              {quoteBrief.length > 0 && (
                <div className="p-4 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm space-y-2.5">
                  <p className="text-xs font-semibold text-[#161513]">
                    Attached Reference Silhouettes ({quoteBrief.length})
                  </p>
                  <ul className="divide-y divide-[#E2DDD5]/80 text-xs">
                    {quoteBrief.map((item) => (
                      <li key={item.key} className="py-2 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="font-medium text-[#161513]">{item.name}</span>
                          <span className="text-[#625E56]">
                            {' '}
                            · {item.variantName} · {item.specChoice} · {item.estimatedUnits}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromQuoteBrief(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#857F75] hover:text-[#9B3A32] shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Attached Design, Fabric & Customer Preferences */}
              {designPreferences ? (
                <div className="p-4 bg-[#FAF9F7] border border-[#8C6D46]/45 rounded-sm space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-[#161513] uppercase tracking-[0.12em] text-[11px]">
                      Attached Design, Fabric &amp; Fitting Preferences
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          document
                            .getElementById('design-preferences')
                            ?.scrollIntoView({ behavior: 'smooth' })
                        }
                        className="text-[#8C6D46] hover:text-[#161513] underline underline-offset-2 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setAttachedDesignPreferences(null)}
                        aria-label="Remove attached design preferences"
                        className="text-[#857F75] hover:text-[#9B3A32] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[#625E56]">
                    <p>
                      <strong className="text-[#161513]">Dress:</strong>{' '}
                      {designPreferences.dressType}
                    </p>
                    <p>
                      <strong className="text-[#161513]">Fabric:</strong>{' '}
                      {designPreferences.fabricChoice}
                    </p>
                    <p>
                      <strong className="text-[#161513]">Palette:</strong>{' '}
                      {designPreferences.colorPalette}
                    </p>
                    <p>
                      <strong className="text-[#161513]">Colors:</strong>{' '}
                      {designPreferences.selectedColors.join(', ')}
                      {designPreferences.customColorHex
                        ? ` (${designPreferences.customColorHex.toUpperCase()})`
                        : ''}
                    </p>
                    <p>
                      <strong className="text-[#161513]">Size / Fit:</strong>{' '}
                      {designPreferences.size} · {designPreferences.fit}
                    </p>
                    <p>
                      <strong className="text-[#161513]">Occasion:</strong>{' '}
                      {designPreferences.occasion}
                    </p>
                  </div>
                  {designPreferences.embellishments.length > 0 && (
                    <p className="text-[#625E56]">
                      <strong className="text-[#161513]">Embellishments:</strong>{' '}
                      {designPreferences.embellishments.join(', ')}
                    </p>
                  )}
                  {(designPreferences.embellishmentNote || designPreferences.measurementNote) && (
                    <p className="text-[#8C6D46] leading-relaxed">
                      {[designPreferences.embellishmentNote, designPreferences.measurementNote]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#FAF9F7] border border-dashed border-[#D4CEC4] text-xs text-[#625E56]">
                  <span>
                    Optional: specify dress type, fabric, color palette, embroidery, size &amp;
                    occasion.
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('design-preferences')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="font-medium text-[#8C6D46] hover:text-[#161513] underline underline-offset-2 cursor-pointer"
                  >
                    Configure Preferences
                  </button>
                </div>
              )}

              {/* Service Model */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-[#161513] block">
                  01. Service Model
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'oem', title: 'OEM Manufacturing', desc: 'Your custom design / tech pack' },
                      { id: 'odm', title: 'ODM Private Label', desc: 'Rebrand our base silhouettes' },
                      { id: 'bespoke', title: 'Bespoke Small Batch', desc: 'VIP sets or executive gifting' },
                    ] as const
                  ).map((opt) => {
                    const active = serviceType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setServiceType(opt.id)}
                        className={`p-3.5 text-left border rounded-sm transition-colors cursor-pointer ${
                          active
                            ? 'border-[#161513] bg-[#FAF9F7]'
                            : 'border-[#E2DDD5] bg-[#FFFFFF] hover:border-[#CCC5B9]'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#161513]">{opt.title}</p>
                        <p className="text-[11px] text-[#625E56] mt-0.5">{opt.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Disciplines & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-[#161513] block">
                    02. Product Disciplines
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'shoes', label: 'Footwear' },
                        { id: 'watches', label: 'Watches' },
                        { id: 'leather', label: 'Leather Accessories' },
                      ] as const
                    ).map((cat) => {
                      const active = categories.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          className={`px-3.5 py-2 text-xs rounded-sm border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#161513] bg-[#161513] text-[#FAF9F7] font-medium'
                              : 'border-[#E2DDD5] bg-[#FAF9F7] text-[#625E56] hover:text-[#161513]'
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-qty"
                    className="text-xs font-semibold text-[#161513] block"
                  >
                    03. Estimated Quantity Tier
                  </label>
                  <select
                    id="inquiry-qty"
                    value={quantityTier}
                    onChange={(e) => setQuantityTier(e.target.value)}
                    className="w-full h-10 px-3 bg-[#FAF9F7] border border-[#CCC5B9] rounded-sm text-xs text-[#161513] focus:border-[#8C6D46] focus:outline-none cursor-pointer"
                  >
                    {QUANTITY_TIERS.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Branding Needs */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-[#161513] block">
                  04. Branding &amp; Finishing Options
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BRANDING_OPTIONS.map((opt) => {
                    const checked = brandingNeeds.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-sm border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#8C6D46] bg-[#8C6D46]/8 text-[#161513]'
                            : 'border-[#E2DDD5] bg-[#FAF9F7]/60 text-[#625E56] hover:border-[#CCC5B9]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBranding(opt)}
                          className="accent-[#8C6D46]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Timeline + Contact Info */}
              <div className="space-y-4 pt-2 border-t border-[#E2DDD5]">
                <span className="text-xs font-semibold text-[#161513] block">
                  05. Contact &amp; Project Brief
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Full name *"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Brand / Company name (optional)"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="email"
                    required
                    placeholder="Email address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="WhatsApp / Phone number *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="City & Country (e.g. Mirpur, PK / London, UK) *"
                    value={countryCity}
                    onChange={(e) => setCountryCity(e.target.value)}
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none"
                  />
                  <select
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    aria-label="Target timeline"
                    className="h-10 px-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-xs text-[#161513] focus:border-[#8C6D46] focus:outline-none cursor-pointer"
                  >
                    {TIMELINE_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={4}
                  required
                  placeholder="Describe your leather preferences, watch movement/case specs, sizing curve, or custom packaging requirements *"
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  className="w-full p-3 bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none resize-none"
                />
              </div>

              {error && <p className="text-xs text-[#9B3A32]">{error}</p>}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#625E56]">
                  All quotes are confidential and tailored to your specification.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 h-11 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-sm font-medium rounded-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? 'Submitting Inquiry...' : 'Submit Custom Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
