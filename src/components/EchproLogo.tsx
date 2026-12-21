interface EchproLogoProps {
  variant?: 'auto' | 'light' | 'dark';
}

export function EchproLogo({ variant = 'auto' }: EchproLogoProps) {
  const frameStroke =
    variant === 'dark'
      ? 'stroke-[#F4F3F1]'
      : variant === 'light'
      ? 'stroke-[#0C0F14]'
      : 'stroke-[#0C0F14] dark:stroke-[#F2F0EC]';

  const blueFill =
    variant === 'dark'
      ? 'fill-[#4F86F7]'
      : variant === 'light'
      ? 'fill-[#102F6D]'
      : 'fill-[#102F6D] dark:fill-[#5B8EF7]';

  const inkFill =
    variant === 'dark'
      ? 'fill-[#F4F3F1]'
      : variant === 'light'
      ? 'fill-[#0C0F14]'
      : 'fill-[#0C0F14] dark:fill-[#F2F0EC]';

  const textClass =
    variant === 'dark'
      ? 'text-[#f4f3f1]'
      : variant === 'light'
      ? 'text-[#0c0f14]'
      : 'text-[#0c0f14] dark:text-[#f2f0ec]';

  const proClass =
    variant === 'dark'
      ? 'text-[#6a9bff]'
      : variant === 'light'
      ? 'text-[#102f6d]'
      : 'text-[#102f6d] dark:text-[#6a9bff]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="5"
          strokeWidth="2"
          className={frameStroke}
        />
        <rect x="6.5" y="6.5" width="3.5" height="15" rx="1" className={blueFill} />
        <rect x="12" y="6.5" width="9.5" height="3.2" rx="1" className={inkFill} />
        <rect x="12" y="12.4" width="7" height="3.2" rx="1" className="fill-[#8C6D56] dark:fill-[#C9AB94]" />
        <rect x="12" y="18.3" width="9.5" height="3.2" rx="1" className={blueFill} />
      </svg>

      <span className={`font-display text-lg font-extrabold tracking-[-0.04em] ${textClass}`}>
        ECH<span className={proClass}>PRO</span>
      </span>
    </span>
  );
}
