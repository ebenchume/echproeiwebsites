interface EchproLogoProps {
  variant?: 'light' | 'dark';
}

export function EchproLogo({ variant = 'light' }: EchproLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Architectural Monogram Mark: Interlocking E/P Precision Grid */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer precision frame */}
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="5"
          stroke={isDark ? '#F4F3F1' : '#0C0F14'}
          strokeWidth="2"
        />
        {/* Deep Blue vertical spine */}
        <rect
          x="6.5"
          y="6.5"
          width="3.5"
          height="15"
          rx="1"
          fill={isDark ? '#4F86F7' : '#102F6D'}
        />
        {/* Upper E-bar in Rich Black / White */}
        <rect
          x="12"
          y="6.5"
          width="9.5"
          height="3.2"
          rx="1"
          fill={isDark ? '#F4F3F1' : '#0C0F14'}
        />
        {/* Middle structural accent in Warm Brown / Bronze */}
        <rect
          x="12"
          y="12.4"
          width="7"
          height="3.2"
          rx="1"
          fill="#8C6D56"
        />
        {/* Lower bar in Deep Blue */}
        <rect
          x="12"
          y="18.3"
          width="9.5"
          height="3.2"
          rx="1"
          fill={isDark ? '#4F86F7' : '#102F6D'}
        />
      </svg>

      {/* Wordmark */}
      <span
        className={`font-display text-lg font-extrabold tracking-[-0.04em] ${
          isDark ? 'text-[#f4f3f1]' : 'text-[#0c0f14]'
        }`}
      >
        ECH<span className={isDark ? 'text-[#6a9bff]' : 'text-[#102f6d]'}>PRO</span>
      </span>
    </span>
  );
}
