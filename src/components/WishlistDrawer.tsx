import { FilePlus2, Heart, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function WishlistDrawer() {
  const {
    isSavedDrawerOpen,
    closeSavedDrawer,
    savedIds,
    products,
    toggleSaved,
    openProduct,
    addToQuoteBrief,
  } = useStore();

  if (!isSavedDrawerOpen) return null;

  const savedProducts = products.filter((p) => savedIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#161513]/45 backdrop-blur-[2px]"
        onClick={closeSavedDrawer}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Saved Reference Silhouettes"
        className="relative w-full max-w-md bg-[#FAF9F7] border-l border-[#E2DDD5] shadow-2xl h-full flex flex-col animate-slide-in-right"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD5]">
          <h2 className="font-display text-2xl font-medium text-[#161513]">
            Saved Silhouettes ({savedProducts.length})
          </h2>
          <button
            type="button"
            onClick={closeSavedDrawer}
            aria-label="Close saved silhouettes"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#625E56] hover:text-[#161513] hover:bg-[#F2F0EC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <Heart className="w-8 h-8 stroke-[1.3] text-[#857F75]" />
              <p className="font-display text-2xl text-[#161513]">No saved silhouettes yet</p>
              <p className="text-xs text-[#625E56] max-w-[28ch]">
                Bookmark any footwear, watch, or leather accessory base platform to compare before
                quoting.
              </p>
              <button
                type="button"
                onClick={closeSavedDrawer}
                className="mt-2 px-5 py-2.5 bg-[#161513] text-[#FAF9F7] text-xs font-medium rounded-sm hover:bg-[#2A2825] cursor-pointer"
              >
                Explore Portfolio
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2DDD5]">
              {savedProducts.map((product) => {
                const defaultVariant = product.variants[0]?.name ?? 'Custom Finish';
                const defaultSpec = product.sizes[0] ?? 'Standard';
                return (
                  <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                    <button
                      type="button"
                      onClick={() => openProduct(product.id)}
                      className="w-24 aspect-[4/3] shrink-0 overflow-hidden bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm cursor-pointer"
                    >
                      <SmartImage
                        src={product.image}
                        alt={product.name}
                        category={product.category}
                        watermarkSize="sm"
                      />
                    </button>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-[0.08em] text-[#625E56]">
                            {product.category === 'leather' ? 'Leather' : product.category}
                          </p>
                          <button
                            type="button"
                            onClick={() => openProduct(product.id)}
                            className="text-sm font-medium text-[#161513] hover:text-[#8C6D46] truncate block text-left cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSaved(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#857F75] hover:text-[#9B3A32] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#8C6D46] tabular-nums">
                          {product.moqLabel}
                        </span>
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
                          className="px-3 py-1.5 border border-[#161513] text-[#161513] hover:bg-[#161513] hover:text-[#FAF9F7] text-xs font-medium rounded-sm transition-colors inline-flex items-center gap-1 cursor-pointer"
                        >
                          <FilePlus2 className="w-3.5 h-3.5" />
                          Add to Brief
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
