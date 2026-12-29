import { useState } from 'react';
import { FileText, Heart, Menu, Search, ShieldCheck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const {
    quoteBrief,
    savedIds,
    storeSettings,
    isOwner,
    announcementVisible,
    dismissAnnouncement,
    openQuoteDrawer,
    openSavedDrawer,
    openSearch,
    openSizeGuide,
    openOwnerModal,
    scrollToInquiry,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const jumpTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-md border-b border-[#E2DDD5]">
      {announcementVisible && (
        <div className="bg-[#161513] text-[#FAF9F7] px-4 h-9 flex items-center justify-between text-xs tracking-[0.02em]">
          <span className="hidden sm:inline-block w-6" aria-hidden="true" />
          <p className="truncate text-center flex-1">{storeSettings.announcementText}</p>
          <button
            type="button"
            onClick={dismissAnnouncement}
            aria-label="Dismiss announcement"
            className="p-1 text-[#FAF9F7]/70 hover:text-[#FAF9F7] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand wordmark + SS monogram */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="whitespace-nowrap shrink-0"
          aria-label="Sip Sup Home"
        >
          <BrandLogo tone="dark" size="sm" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#625E56]"
        >
          <button
            type="button"
            onClick={() => jumpTo('capabilities')}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Capabilities
          </button>
          <button
            type="button"
            onClick={() => jumpTo('portfolio')}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => jumpTo('process')}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Process
          </button>
          <button
            type="button"
            onClick={() => jumpTo('reviews')}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Reviews
          </button>
          <button
            type="button"
            onClick={() => openSizeGuide('shoes')}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Size Guide
          </button>
          <button
            type="button"
            onClick={() => scrollToInquiry()}
            className="hover:text-[#161513] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline decoration-[#8C6D46]"
          >
            Inquire
          </button>
        </nav>

        {/* Zone 3: Primary Quote Brief CTA + quiet affordances */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isOwner && (
            <button
              type="button"
              onClick={openOwnerModal}
              aria-label="Open Owner Control Panel"
              title="Owner Control Panel"
              className="w-10 h-10 flex items-center justify-center text-[#8C6D46] hover:bg-[#F2F0EC] rounded-sm transition-colors cursor-pointer shrink-0"
            >
              <ShieldCheck className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
          )}

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search silhouettes"
            className="w-10 h-10 flex items-center justify-center text-[#161513] hover:bg-[#F2F0EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-[18px] h-[18px] stroke-[1.6]" />
          </button>

          <button
            type="button"
            onClick={openSavedDrawer}
            aria-label={`Open saved silhouettes (${savedIds.length})`}
            className="relative w-10 h-10 flex items-center justify-center text-[#161513] hover:bg-[#F2F0EC] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.6]" />
            {savedIds.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#8C6D46] text-[#FAF9F7] text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                {savedIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openQuoteDrawer}
            className="ml-1 px-3.5 sm:px-4 h-10 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-xs font-medium tracking-[0.03em] rounded-sm transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4 stroke-[1.6]" />
            <span>Quote Brief</span>
            <span className="tabular-nums text-[#C4A57B]">({quoteBrief.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#161513] hover:bg-[#F2F0EC] rounded-sm transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E2DDD5] bg-[#FAF9F7] px-4 py-3 flex flex-col divide-y divide-[#E2DDD5]/70"
        >
          <button
            type="button"
            onClick={() => jumpTo('capabilities')}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            OEM / ODM Capabilities
          </button>
          <button
            type="button"
            onClick={() => jumpTo('portfolio')}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Base Silhouettes
          </button>
          <button
            type="button"
            onClick={() => jumpTo('process')}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Process
          </button>
          <button
            type="button"
            onClick={() => jumpTo('reviews')}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Reviews (911+)
          </button>
          <button
            type="button"
            onClick={() => jumpTo('design-preferences')}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Design &amp; Fabric
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openSizeGuide('shoes');
            }}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Size Guide
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToInquiry();
            }}
            className="py-3 text-left text-sm font-medium text-[#161513]"
          >
            Request Custom Quote
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openOwnerModal();
            }}
            className="py-3 text-left text-sm font-medium text-[#8C6D46]"
          >
            {isOwner ? 'Owner Control Panel' : 'Owner Login'}
          </button>
        </nav>
      )}
    </header>
  );
}
