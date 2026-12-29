import { useEffect, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function SearchOverlay() {
  const {
    isSearchOpen,
    closeSearch,
    products,
    searchQuery,
    setSearchQuery,
    openProduct,
    setActiveCategory,
  } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const q = searchQuery.trim().toLowerCase();
  const matches = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q),
      )
    : products;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="absolute inset-0 bg-[#161513]/40 backdrop-blur-[2px]"
        onClick={closeSearch}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search OEM/ODM silhouettes"
        className="relative bg-[#FAF9F7] border-b border-[#E2DDD5] shadow-xl w-full animate-fade-in-up"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 border-b border-[#161513] pb-3">
            <Search className="w-5 h-5 text-[#625E56] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search footwear, watches, leather belts, cardholders..."
              className="w-full bg-transparent text-base sm:text-lg text-[#161513] placeholder:text-[#857F75] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#625E56] hover:text-[#161513] whitespace-nowrap cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-1.5 text-[#625E56] hover:text-[#161513] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-[#625E56]">
                {q ? `${matches.length} matching platform${matches.length === 1 ? '' : 's'}` : 'All Base Silhouettes'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  closeSearch();
                  document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-medium text-[#8C6D46] hover:text-[#161513] inline-flex items-center gap-1 cursor-pointer"
              >
                View full portfolio
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {matches.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#625E56]">
                No silhouettes matched “{searchQuery}”. Try “Chelsea”, “Chronograph”, “Belt”, or
                “Cardholder”.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[55vh] overflow-y-auto pr-1">
                {matches.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="flex items-center gap-3.5 p-2.5 text-left rounded-sm border border-[#E2DDD5] bg-[#FFFFFF] hover:border-[#8C6D46] transition-colors cursor-pointer"
                  >
                    <div className="w-20 aspect-[4/3] shrink-0 overflow-hidden bg-[#F2F0EC] rounded-sm">
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        watermarkSize="sm"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-[0.08em] text-[#625E56]">
                        {product.category === 'leather' ? 'Leather' : product.category}
                      </p>
                      <p className="text-sm font-medium text-[#161513] truncate">{product.name}</p>
                      <p className="text-xs text-[#8C6D46] tabular-nums mt-0.5">
                        {product.moqLabel}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
