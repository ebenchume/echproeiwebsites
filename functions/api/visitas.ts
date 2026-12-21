interface Env {
  VISITAS_KV?: {
    get: (key: string) => Promise<string | null>;
    put: (key: string, value: string) => Promise<void>;
  };
}

const COUNTER_KEY = 'echpro_total_visits';

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function onRequestGet(context: { env: Env }): Promise<Response> {
  if (!context.env.VISITAS_KV) {
    return jsonResponse({ error: 'kv_not_configured' }, 503);
  }

  const raw = await context.env.VISITAS_KV.get(COUNTER_KEY);
  const total = raw ? Math.max(0, Number.parseInt(raw, 10) || 0) : 0;

  return jsonResponse({ total, mode: 'online' });
}

export async function onRequestPost(context: { env: Env }): Promise<Response> {
  if (!context.env.VISITAS_KV) {
    return jsonResponse({ error: 'kv_not_configured' }, 503);
  }

  const raw = await context.env.VISITAS_KV.get(COUNTER_KEY);
  const current = raw ? Math.max(0, Number.parseInt(raw, 10) || 0) : 0;
  const total = current + 1;

  await context.env.VISITAS_KV.put(COUNTER_KEY, String(total));

  return jsonResponse({ total, mode: 'online' });
}
