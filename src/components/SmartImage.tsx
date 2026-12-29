import { useState } from 'react';
import { Briefcase, Footprints, Watch } from 'lucide-react';
import type { ProductCategory } from '../types/store';
import { MonogramMark } from './BrandLogo';

interface SmartImageProps {
  src: string;
  alt: string;
  category?: ProductCategory;
  className?: string;
  loading?: 'lazy' | 'eager';
  watermark?: boolean;
  watermarkSize?: 'sm' | 'md' | 'lg';
}

export function SmartImage({
  src,
  alt,
  category = 'shoes',
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  watermark = true,
  watermarkSize = 'md',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = src.startsWith('/src/assets/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F2F0EC] via-[#EAE5DC] to-[#E2DDD5] text-[#625E56] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        {category === 'watches' ? (
          <Watch className="w-8 h-8 stroke-[1.25] text-[#8C6D46]" />
        ) : category === 'leather' ? (
          <Briefcase className="w-8 h-8 stroke-[1.25] text-[#8C6D46]" />
        ) : (
          <Footprints className="w-8 h-8 stroke-[1.25] text-[#8C6D46]" />
        )}
        <span className="font-display text-lg text-[#161513] leading-tight max-w-[16ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      <img
        src={resolvedSrc}
        alt={alt}
        loading={loading}
        draggable={false}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />

      {watermark && watermarkSize === 'lg' && (
        <>
          {/* Subtle centered brand crest seal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.14]"
          >
            <MonogramMark tone="dark" className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-sm" />
          </div>
          {/* Crisp bottom-right Sip Sup signature watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-2 px-2.5 py-1.5 rounded-sm bg-[#FAF9F7]/75 backdrop-blur-[2px] border border-[#161513]/10 opacity-90 shadow-xs"
          >
            <MonogramMark tone="dark" className="w-6 h-6" />
            <span className="font-display text-sm font-semibold tracking-[0.08em] text-[#161513] leading-none">
              Sip Sup
            </span>
          </div>
        </>
      )}

      {watermark && watermarkSize === 'md' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2 py-1 rounded-sm bg-[#FAF9F7]/78 backdrop-blur-[2px] border border-[#161513]/10 opacity-88 shadow-xs"
        >
          <MonogramMark tone="dark" className="w-5 h-5" />
          <span className="font-display text-[13px] font-semibold tracking-[0.07em] text-[#161513] leading-none">
            Sip Sup
          </span>
        </div>
      )}

      {watermark && watermarkSize === 'sm' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-1 p-0.5 rounded-full bg-[#FAF9F7]/80 backdrop-blur-[1px] border border-[#161513]/10 opacity-85"
        >
          <MonogramMark tone="dark" className="w-4 h-4" />
        </div>
      )}
    </div>
  );
}
