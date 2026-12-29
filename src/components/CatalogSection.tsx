import { useMemo } from 'react';
import { FilePlus2, Heart, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function CatalogSection() {
  const {
    products,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    savedIds,
    toggleSaved,
    openProduct,
    addToQuoteBrief,
  } = useStore();

  const counts = useMemo(() => {
    const shoes = products.filter((p) => p.category === 'shoes').length;
    const watches = products.filter((p) => p.category === 'watches').length;
    const leather = products.filter((p) => p.category === 'leather').length;
    return { all: products.length, shoes, watches, leather };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const queryOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [products, activeCategory, searchQuery]);

  const hasFilters = activeCategory !== 'all' || searchQuery.trim() !== '';

  const categoryLabel = (cat: string) =>
    cat === 'shoes' ? 'Footwear' : cat === 'watches' ? 'Horology' : 'Leather Goods';

  return (
    <section
      id="portfolio"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E2DDD5]">
        <div className="space-y-2">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D46]">
            Base Silhouettes
          </p>
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#161513] [text-wrap:balance]">
            Customizable OEM &amp; ODM portfolio
          </h2>
          <p className="text-sm text-[#625E56]">
            Select reference silhouettes to attach directly to your tailored quote brief. No fixed
            retail pricing.
          </p>
        </div>

        {/* Category segmented filter */}
        <div
          role="tablist"
          aria-label="Filter silhouettes by discipline"
          className="inline-flex items-center p-1 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm self-start lg:self-auto overflow-x-auto max-w-full"
        >
          {(
            [
              { id: 'all', label: `All (${counts.all})` },
              { id: 'shoes', label: `Footwear (${counts.shoes})` },
              { id: 'watches', label: `Watches (${counts.watches})` },
              { id: 'leather', label: `Leather (${counts.leather})` },
            ] as const
          ).map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#161513] shadow-xs'
                    : 'text-[#625E56] hover:text-[#161513]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#857F75] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by silhouette or material..."
            aria-label="Filter portfolio silhouettes"
            className="w-full h-10 pl-9 pr-8 bg-[#FFFFFF] border border-[#E2DDD5] rounded-sm text-sm text-[#161513] placeholder:text-[#857F75] focus:border-[#8C6D46] focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#857F75] hover:text-[#161513] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-[#625E56]">
          <span className="tabular-nums">
            Showing {filteredProducts.length} of {products.length} platforms
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-[#161513] underline underline-offset-4 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Portfolio Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center border border-[#E2DDD5] bg-[#F2F0EC]/50 rounded-sm">
          <p className="font-display text-2xl text-[#161513]">No matching silhouettes</p>
          <p className="text-sm text-[#625E56] mt-2">
            Try resetting your filter or share your custom tech pack directly in the inquiry form.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="mt-5 px-5 py-2.5 bg-[#161513] text-[#FAF9F7] text-xs font-medium rounded-sm hover:bg-[#2A2825] cursor-pointer"
          >
            Show All Platforms
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isSaved = savedIds.includes(product.id);
            const defaultVariant = product.variants[0]?.name ?? 'Custom Finish';
            const defaultSpec = product.sizes[0] ?? 'Standard';

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-[#FFFFFF] border border-[#E2DDD5] rounded-sm overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F0EC]">
                  <button
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="w-full h-full block cursor-pointer"
                    aria-label={`Inspect customization specs for ${product.name}`}
                  >
                    <SmartImage
                      src={product.image}
                      alt={product.name}
                      category={product.category}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  {product.shortTag && (
                    <span className="absolute top-3 left-3 text-[11px] font-medium tracking-[0.04em] text-[#161513] bg-[#FAF9F7]/90 backdrop-blur-xs px-2.5 py-1 rounded-sm border border-[#E2DDD5]/80 pointer-events-none">
                      {product.shortTag}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleSaved(product.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from saved`
                        : `Save ${product.name} for reference`
                    }
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF9F7]/90 backdrop-blur-xs border border-[#E2DDD5]/80 flex items-center justify-center text-[#161513] hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 stroke-[1.6] ${
                        isSaved ? 'fill-[#8C6D46] text-[#8C6D46]' : ''
                      }`}
                    />
                  </button>
                </div>

                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-[0.09em] text-[#625E56]">
                    {categoryLabel(product.category)}
                  </p>

                  <button
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="mt-1 text-left cursor-pointer"
                  >
                    <h3 className="text-[15px] font-semibold text-[#161513] group-hover:text-[#8C6D46] transition-colors leading-snug">
                      {product.name}
                    </h3>
                  </button>

                  <p className="text-xs text-[#625E56] mt-1 line-clamp-1">
                    {product.material}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    {product.leadTime}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[#E2DDD5]/70">
                    <div>
                      <p className="text-xs font-semibold text-[#161513]">By Quote</p>
                      <p className="text-[11px] text-[#8C6D46] tabular-nums">{product.moqLabel}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addToQuoteBrief(
                          product,
                          defaultVariant,
                          defaultSpec,
                          product.moqLabel,
                        )
                      }
                      className="px-3 py-2 text-[11px] font-medium text-[#161513] border border-[#CCC5B9] hover:bg-[#161513] hover:text-[#FAF9F7] hover:border-[#161513] rounded-sm transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FilePlus2 className="w-3.5 h-3.5" />
                      Add to Brief
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
