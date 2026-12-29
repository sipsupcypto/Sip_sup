interface MonogramMarkProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export function MonogramMark({ tone = 'dark', className = 'h-9 w-9' }: MonogramMarkProps) {
  const strokeColor = tone === 'light' ? '#FAF9F7' : '#161513';
  const accentColor = tone === 'light' ? '#C4A57B' : '#8C6D46';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <rect
        x="5"
        y="5"
        width="34"
        height="34"
        transform="rotate(45 22 22)"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.34"
      />
      <rect
        x="7.5"
        y="7.5"
        width="29"
        height="29"
        rx="14.5"
        stroke={accentColor}
        strokeWidth="1.05"
      />
      <text
        x="13"
        y="26.5"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="17"
        fontWeight="600"
        fill={strokeColor}
        letterSpacing="-0.5"
      >
        S
      </text>
      <text
        x="21.5"
        y="29.5"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="17"
        fontWeight="500"
        fontStyle="italic"
        fill={accentColor}
      >
        S
      </text>
      <circle cx="22" cy="11.5" r="0.9" fill={accentColor} />
      <circle cx="22" cy="32.5" r="0.9" fill={accentColor} />
    </svg>
  );
}

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function BrandLogo({ tone = 'dark', size = 'md' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-[#FAF9F7]' : 'text-[#161513]';
  const iconSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <MonogramMark tone={tone} className={iconSize} />
      <span
        className={`font-display text-[1.45rem] font-semibold tracking-[0.06em] leading-none whitespace-nowrap ${textColor}`}
      >
        Sip Sup
      </span>
    </span>
  );
}
