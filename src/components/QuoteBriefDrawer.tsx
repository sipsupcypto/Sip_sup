import { ArrowRight, FileText, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

export function QuoteBriefDrawer() {
  const {
    isQuoteDrawerOpen,
    closeQuoteDrawer,
    quoteBrief,
    removeFromQuoteBrief,
    clearQuoteBrief,
    scrollToInquiry,
  } = useStore();

  if (!isQuoteDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-[#161513]/45 backdrop-blur-[2px]"
        onClick={closeQuoteDrawer}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Custom Quote Brief"
        className="relative w-full max-w-md bg-[#FAF9F7] border-l border-[#E2DDD5] shadow-2xl h-full flex flex-col animate-slide-in-right"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DDD5] shrink-0">
          <h2 className="font-display text-2xl font-medium text-[#161513]">
            Quote Brief ({quoteBrief.length})
          </h2>
          <button
            type="button"
            onClick={closeQuoteDrawer}
            aria-label="Close quote brief"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#625E56] hover:text-[#161513] hover:bg-[#F2F0EC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {quoteBrief.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <FileText className="w-8 h-8 stroke-[1.3] text-[#857F75]" />
              <p className="font-display text-2xl text-[#161513]">Your quote brief is empty</p>
              <p className="text-xs text-[#625E56] max-w-[30ch]">
                Add footwear, watch, or leather accessory silhouettes to request a bundled custom
                OEM/ODM quote — or submit a blank brief with your tech pack.
              </p>
              <button
                type="button"
                onClick={() => scrollToInquiry()}
                className="mt-2 px-5 py-2.5 bg-[#161513] text-[#FAF9F7] text-xs font-medium rounded-sm hover:bg-[#2A2825] cursor-pointer"
              >
                Open Inquiry Form
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E2DDD5]">
              {quoteBrief.map((item) => (
                <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                  <div className="w-20 aspect-[4/3] shrink-0 overflow-hidden bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm">
                    <SmartImage
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      watermarkSize="sm"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-[#161513] truncate">{item.name}</p>
                      <button
                        type="button"
                        onClick={() => removeFromQuoteBrief(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#857F75] hover:text-[#9B3A32] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#625E56]">
                      {item.variantName} · {item.specChoice}
                    </p>
                    <p className="text-[11px] font-medium text-[#8C6D46] tabular-nums">
                      Target: {item.estimatedUnits}
                    </p>
                    {item.customizationNote && (
                      <p className="text-[11px] text-[#625E56] italic line-clamp-2">
                        “{item.customizationNote}”
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {quoteBrief.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E2DDD5] bg-[#FFFFFF] space-y-3 shrink-0">
            <p className="text-xs text-[#625E56]">
              All pricing is tailored individually based on hides, movements, tooling, and volume.
            </p>
            <button
              type="button"
              onClick={() => scrollToInquiry()}
              className="w-full h-11 bg-[#161513] text-[#FAF9F7] hover:bg-[#2A2825] text-sm font-medium rounded-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Custom Inquiry
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={clearQuoteBrief}
              className="w-full h-8 text-xs text-[#625E56] hover:text-[#161513] cursor-pointer"
            >
              Clear Brief
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
