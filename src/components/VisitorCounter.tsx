import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

interface VisitorState {
  count: number | null;
  mode: 'online' | 'local' | 'loading';
}

const LOCAL_STORAGE_KEY = 'echpro_local_visits';
const SESSION_FLAG_KEY = 'echpro_visit_counted';

function getOrUpdateLocalCount(shouldIncrement: boolean): number {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    const base = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    const next = shouldIncrement || base === 0 ? base + 1 : base;
    localStorage.setItem(LOCAL_STORAGE_KEY, String(next));
    return next;
  } catch {
    return 1;
  }
}

export function VisitorCounter({ tone = 'default' }: { tone?: 'default' | 'bar' }) {
  const [state, setState] = useState<VisitorState>({ count: null, mode: 'loading' });

  useEffect(() => {
    let active = true;

    async function syncVisits() {
      let alreadyCounted = false;
      try {
        alreadyCounted = sessionStorage.getItem(SESSION_FLAG_KEY) === '1';
      } catch {
        alreadyCounted = false;
      }

      try {
        const response = await fetch('/api/visitas', {
          method: alreadyCounted ? 'GET' : 'POST',
          headers: { Accept: 'application/json' },
        });

        if (response.ok) {
          const data = (await response.json()) as { total?: unknown };
          if (typeof data.total === 'number' && Number.isFinite(data.total) && data.total >= 0) {
            if (!alreadyCounted) {
              try {
                sessionStorage.setItem(SESSION_FLAG_KEY, '1');
              } catch {
                // ignore storage errors
              }
            }
            if (active) {
              setState({ count: data.total, mode: 'online' });
            }
            return;
          }
        }
      } catch {
        // Fallback cleanly to local browser visit tracking when /api/visitas is unavailable
      }

      const localCount = getOrUpdateLocalCount(!alreadyCounted);
      if (!alreadyCounted) {
        try {
          sessionStorage.setItem(SESSION_FLAG_KEY, '1');
        } catch {
          // ignore storage errors
        }
      }
      if (active) {
        setState({ count: localCount, mode: 'local' });
      }
    }

    syncVisits();
    return () => {
      active = false;
    };
  }, []);

  if (state.mode === 'loading' || state.count === null) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs ${
          tone === 'bar' ? 'text-[#d6d2cc]' : 'text-[#6c6f77] dark:text-[#8d929e]'
        }`}
      >
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-mono tabular-nums">—</span>
      </span>
    );
  }

  const formatted = new Intl.NumberFormat('pt-MZ').format(state.count);
  const label = state.mode === 'online' ? 'Visitantes' : 'Visitas neste navegador';

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs whitespace-nowrap shrink-0 ${
        tone === 'bar'
          ? 'text-[#e8e5e0]'
          : 'text-[#4e525b] dark:text-[#b9bcc4]'
      }`}
      title={
        state.mode === 'online'
          ? 'Contagem global registada em tempo real.'
          : 'Pré-visualização local: ao publicar na Cloudflare com KV VISITAS_KV, passa a contar visitantes globais.'
      }
    >
      <Eye
        className={`h-3.5 w-3.5 shrink-0 ${
          tone === 'bar' ? 'text-[#c9ab94]' : 'text-[#6e5544] dark:text-[#c9ab94]'
        }`}
        aria-hidden="true"
      />
      <span>{label}:</span>
      <strong
        className={`font-mono font-semibold tabular-nums ${
          tone === 'bar' ? 'text-white' : 'text-[#0c0f14] dark:text-[#f2f0ec]'
        }`}
      >
        {formatted}
      </strong>
    </span>
  );
}
