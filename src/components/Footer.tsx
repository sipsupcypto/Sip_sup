import { useState } from 'react';
import { Check, Copy, Mail, MapPin, MessageCircle, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_CONTACT } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const {
    setActiveCategory,
    openSizeGuide,
    openOwnerModal,
    scrollToInquiry,
    isOwner,
    storeSettings,
    showToast,
  } = useStore();
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const jumpToCategory = (cat: 'all' | 'shoes' | 'watches' | 'leather') => {
    setActiveCategory(cat);
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopy = (value: string, field: 'phone' | 'email', label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    showToast(`Copied ${label}`);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <footer className="bg-[#161513] text-[#FAF9F7] border-t border-[#2A2825]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <div className="md:col-span-4 space-y-4">
            <BrandLogo tone="light" size="md" />
            <p className="text-sm text-[#FAF9F7]/70 leading-relaxed max-w-[36ch]">
              Bespoke OEM &amp; ODM manufacturing atelier specializing in private-label footwear,
              watches, and full-grain leather accessories. Every project is quoted individually.
            </p>
            <p className="text-xs text-[#C4A57B]">{storeSettings.hours}</p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C4A57B]">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF9F7]/75">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('shoes')}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Footwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('watches')}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Watches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('leather')}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Leather Goods
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('all')}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  All Silhouettes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C4A57B]">
              Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF9F7]/75">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToInquiry()}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Client Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('design-preferences')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Design &amp; Fabric
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openSizeGuide('shoes')}
                  className="hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  Size Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openOwnerModal}
                  className="text-[#C4A57B] hover:text-[#FAF9F7] transition-colors cursor-pointer"
                >
                  {isOwner ? 'Owner Control Panel' : 'Owner Login'}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C4A57B]">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF9F7]/80">
              <li className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-[#C4A57B] mt-0.5 shrink-0 stroke-[1.6]" />
                <span>
                  <span className="text-[#FAF9F7] font-medium">{STORE_CONTACT.ownerName}</span>
                  <span className="block text-xs text-[#FAF9F7]/55">Founder &amp; Managing Director</span>
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C4A57B] mt-0.5 shrink-0 stroke-[1.6]" />
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={`https://wa.me/${storeSettings.whatsappRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C4A57B] transition-colors tabular-nums"
                  >
                    WhatsApp: {storeSettings.whatsappDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(storeSettings.whatsappDisplay, 'phone', 'WhatsApp number')
                    }
                    aria-label="Copy WhatsApp number"
                    className="p-1 text-[#FAF9F7]/55 hover:text-[#FAF9F7] cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-[#C4A57B]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C4A57B] mt-0.5 shrink-0 stroke-[1.6]" />
                <div className="flex items-center gap-2 min-w-0">
                  <a
                    href={`mailto:${STORE_CONTACT.email}`}
                    className="hover:text-[#C4A57B] transition-colors truncate"
                  >
                    {STORE_CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(STORE_CONTACT.email, 'email', 'email address')}
                    aria-label="Copy email address"
                    className="p-1 text-[#FAF9F7]/55 hover:text-[#FAF9F7] shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-[#C4A57B]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C4A57B] mt-0.5 shrink-0 stroke-[1.6]" />
                <span>{STORE_CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#2A2825] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FAF9F7]/55">
          <p>© {new Date().getFullYear()} Sip Sup · Bespoke OEM &amp; ODM Atelier.</p>
          <p>Footwear · Watches · Leather Accessories · Tailored Quotes Only</p>
        </div>
      </div>
    </footer>
  );
}
