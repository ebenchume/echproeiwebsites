import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  variant?: 'bar' | 'surface';
}

export function ThemeToggle({ isDark, onToggle, variant = 'surface' }: ThemeToggleProps) {
  const barClasses =
    'border-white/15 bg-white/5 text-[#f2f0ec] hover:bg-white/15 focus-visible:outline-[#c9ab94]';
  const surfaceClasses =
    'border-[#d6d2cc] bg-white text-[#0c0f14] hover:border-[#102f6d] hover:text-[#102f6d] dark:border-[#2a3140] dark:bg-[#141923] dark:text-[#f2f0ec] dark:hover:border-[#5b8ef7] dark:hover:text-[#7aa6ff] focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7]';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Activar modo claro' : 'Activar modo nocturno'}
      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        variant === 'bar' ? barClasses : surfaceClasses
      }`}
    >
      {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
      <span>{isDark ? 'Modo claro' : 'Modo nocturno'}</span>
    </button>
  );
}
