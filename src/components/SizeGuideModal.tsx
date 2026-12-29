import { useMemo, useState } from 'react';
import { Footprints, Watch, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SHOE_SIZE_CHART, WATCH_SIZE_GUIDE } from '../data/catalog';

export function SizeGuideModal() {
  const { isSizeGuideOpen, closeSizeGuide, sizeGuideTab, setSizeGuideTab } = useStore();
  const [footCm, setFootCm] = useState('26.7');
  const [wristCm, setWristCm] = useState('17.5');

  const recommendedShoe = useMemo(() => {
    const val = parseFloat(footCm);
    if (Number.isNaN(val) || val < 22 || val > 31) return null;
    const match = SHOE_SIZE_CHART.find((row) => val <= row.cm + 0.35);
    return match ?? SHOE_SIZE_CHART[SHOE_SIZE_CHART.length - 1];
  }, [footCm]);

  const recommendedWatch = useMemo(() => {
    const val = parseFloat(wristCm);
    if (Number.isNaN(val) || val < 12 || val > 24) return null;
    const match = WATCH_SIZE_GUIDE.find((row) => val >= row.minCm && val <= row.maxCm);
    if (match) return match;
    return val < 14 ? WATCH_SIZE_GUIDE[0] : WATCH_SIZE_GUIDE[2];
  }, [wristCm]);

  if (!isSizeGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#161513]/50 backdrop-blur-[2px]"
        onClick={closeSizeGuide}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sip Sup Size Guide"
        className="relative bg-[#FAF9F7] border border-[#E2DDD5] rounded-sm shadow-2xl w-full max-w-2xl max-h-[88vh] overflow-y-auto animate-modal-reveal"
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[#E2DDD5]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D46]">
              Fit &amp; Proportion
            </p>
            <h2 className="font-display text-3xl font-medium text-[#161513] mt-0.5">
              Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={closeSizeGuide}
            aria-label="Close size guide"
            className="w-9 h-9 rounded-full border border-[#E2DDD5] flex items-center justify-center text-[#161513] hover:bg-[#F2F0EC] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="inline-flex items-center p-1 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm">
            <button
              type="button"
              onClick={() => setSizeGuideTab('shoes')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                sizeGuideTab === 'shoes'
                  ? 'bg-[#FFFFFF] text-[#161513] shadow-xs'
                  : 'text-[#625E56] hover:text-[#161513]'
              }`}
            >
              <Footprints className="w-3.5 h-3.5" />
              Shoes
            </button>
            <button
              type="button"
              onClick={() => setSizeGuideTab('watches')}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                sizeGuideTab === 'watches'
                  ? 'bg-[#FFFFFF] text-[#161513] shadow-xs'
                  : 'text-[#625E56] hover:text-[#161513]'
              }`}
            >
              <Watch className="w-3.5 h-3.5" />
              Watches
            </button>
          </div>

          {sizeGuideTab === 'shoes' ? (
            <div className="space-y-6">
              {/* Interactive calculator */}
              <div className="p-5 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="foot-length-cm"
                    className="text-xs font-semibold text-[#161513] block"
                  >
                    Find your size by foot length (cm)
                  </label>
                  <p className="text-xs text-[#625E56]">
                    Measure from heel to longest toe while standing.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="foot-length-cm"
                    type="number"
                    step="0.1"
                    min="22"
                    max="31"
                    value={footCm}
                    onChange={(e) => setFootCm(e.target.value)}
                    className="w-24 h-10 px-3 bg-[#FFFFFF] border border-[#CCC5B9] rounded-sm text-sm font-medium text-[#161513] tabular-nums focus:border-[#8C6D46] focus:outline-none"
                  />
                  {recommendedShoe && (
                    <div className="text-right">
                      <p className="text-[11px] text-[#625E56]">Recommended</p>
                      <p className="text-sm font-semibold text-[#8C6D46] tabular-nums">
                        {recommendedShoe.eu} ({recommendedShoe.uk})
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Conversion Table */}
              <div className="overflow-x-auto border border-[#E2DDD5] rounded-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#F2F0EC] text-[#625E56] border-b border-[#E2DDD5]">
                    <tr>
                      <th className="py-3 px-4 font-medium">EU Size</th>
                      <th className="py-3 px-4 font-medium">UK Size</th>
                      <th className="py-3 px-4 font-medium">US Size</th>
                      <th className="py-3 px-4 font-medium text-right">Foot Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD5] bg-[#FFFFFF]">
                    {SHOE_SIZE_CHART.map((row) => {
                      const matched = recommendedShoe?.eu === row.eu;
                      return (
                        <tr
                          key={row.eu}
                          className={matched ? 'bg-[#8C6D46]/10 font-semibold text-[#161513]' : 'text-[#625E56]'}
                        >
                          <td className="py-3 px-4 tabular-nums text-[#161513]">
                            {row.eu}
                            {matched && (
                              <span className="ml-2 text-[11px] font-medium text-[#8C6D46]">
                                Best match
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 tabular-nums">{row.uk}</td>
                          <td className="py-3 px-4 tabular-nums">{row.us}</td>
                          <td className="py-3 px-4 tabular-nums text-right">{row.cmLabel}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#625E56] leading-relaxed">
                Between sizes? Choose the larger size for our Horizon Suede Runner or if wearing
                thicker wool socks with the Atelier Chelsea Boot.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Interactive wrist helper */}
              <div className="p-5 bg-[#F2F0EC] border border-[#E2DDD5] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <label
                    htmlFor="wrist-circ-cm"
                    className="text-xs font-semibold text-[#161513] block"
                  >
                    Find your case size by wrist circumference (cm)
                  </label>
                  <p className="text-xs text-[#625E56]">
                    Wrap a soft tape snug around your wrist bone.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="wrist-circ-cm"
                    type="number"
                    step="0.5"
                    min="12"
                    max="24"
                    value={wristCm}
                    onChange={(e) => setWristCm(e.target.value)}
                    className="w-24 h-10 px-3 bg-[#FFFFFF] border border-[#CCC5B9] rounded-sm text-sm font-medium text-[#161513] tabular-nums focus:border-[#8C6D46] focus:outline-none"
                  />
                  {recommendedWatch && (
                    <div className="text-right">
                      <p className="text-[11px] text-[#625E56]">Recommended</p>
                      <p className="text-sm font-semibold text-[#8C6D46] tabular-nums">
                        {recommendedWatch.caseMm}mm Case
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Scale comparison visual */}
              <div className="grid grid-cols-3 gap-4 py-4 px-2 border border-[#E2DDD5] bg-[#FFFFFF] rounded-sm text-center">
                {WATCH_SIZE_GUIDE.map((item) => {
                  const matched = recommendedWatch?.caseMm === item.caseMm;
                  const scale = item.caseMm === 36 ? 48 : item.caseMm === 40 ? 58 : 66;
                  return (
                    <div key={item.caseMm} className="flex flex-col items-center gap-3">
                      <div className="h-20 flex items-center justify-center">
                        <div
                          className={`rounded-full border-2 flex items-center justify-center transition-colors ${
                            matched
                              ? 'border-[#8C6D46] bg-[#8C6D46]/10 text-[#161513]'
                              : 'border-[#CCC5B9] bg-[#F2F0EC] text-[#625E56]'
                          }`}
                          style={{ width: `${scale}px`, height: `${scale}px` }}
                        >
                          <span className="text-[11px] font-semibold tabular-nums">
                            {item.caseMm}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#161513] tabular-nums">
                          {item.caseMm} mm
                        </p>
                        <p className="text-[11px] text-[#625E56] tabular-nums">
                          {item.wristRange}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="overflow-x-auto border border-[#E2DDD5] rounded-sm">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-[#F2F0EC] text-[#625E56] border-b border-[#E2DDD5]">
                    <tr>
                      <th className="py-3 px-4 font-medium">Case</th>
                      <th className="py-3 px-4 font-medium">Lug-to-Lug</th>
                      <th className="py-3 px-4 font-medium">Strap</th>
                      <th className="py-3 px-4 font-medium">Fit Character</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DDD5] bg-[#FFFFFF]">
                    {WATCH_SIZE_GUIDE.map((row) => {
                      const matched = recommendedWatch?.caseMm === row.caseMm;
                      return (
                        <tr
                          key={row.caseMm}
                          className={matched ? 'bg-[#8C6D46]/10 text-[#161513]' : 'text-[#625E56]'}
                        >
                          <td className="py-3 px-4 font-semibold tabular-nums text-[#161513] whitespace-nowrap">
                            {row.caseMm} mm
                          </td>
                          <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                            {row.lugToLug}
                          </td>
                          <td className="py-3 px-4 tabular-nums whitespace-nowrap">
                            {row.strapWidth}
                          </td>
                          <td className="py-3 px-4">{row.fitNote}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
