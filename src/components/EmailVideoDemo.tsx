import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ShieldCheck, Send, CheckCircle2, Mail } from 'lucide-react';
import { EchproLogo } from './EchproLogo';

const TOTAL_SECONDS = 18;

interface SceneInfo {
  id: number;
  label: string;
  start: number;
  end: number;
  caption: string;
}

const SCENES: SceneInfo[] = [
  {
    id: 0,
    label: '01 Composição',
    start: 0,
    end: 6,
    caption: 'Envio de proposta comercial a partir de info@echpro.com',
  },
  {
    id: 1,
    label: '02 Segurança DNS',
    start: 6,
    end: 12,
    caption: 'Assinatura SPF, DKIM e DMARC validada antes da entrega',
  },
  {
    id: 2,
    label: '03 Caixa Principal',
    start: 12,
    end: 18,
    caption: 'Cliente recebe com confiança na Caixa Principal e responde',
  },
];

function formatTime(sec: number): string {
  const s = Math.floor(sec);
  return `00:${s < 10 ? `0${s}` : s}`;
}

export function EmailVideoDemo() {
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPlaying(false);
      return;
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.1;
        if (next >= TOTAL_SECONDS) {
          return 0;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [playing]);

  const activeScene =
    SCENES.find((s) => elapsed >= s.start && elapsed < s.end) ?? SCENES[0];
  const progressPercent = Math.min(100, (elapsed / TOTAL_SECONDS) * 100);

  function jumpToScene(startSec: number) {
    setElapsed(startSec);
    setPlaying(true);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#2a2d35] bg-[#0c0f14] text-[#f4f3f1] shadow-[0_24px_60px_-28px_rgba(12,15,20,0.45)] dark:border-white/15">
      {/* Top Cinema Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-[#6a9bff]" />
          <span className="font-mono text-xs text-[#d6d2cc]">
            Simulação · E-mail Corporativo info@echpro.com
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {SCENES.map((scene) => {
            const isCurrent = activeScene.id === scene.id;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => jumpToScene(scene.start)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'bg-[#102f6d] text-white'
                    : 'text-[#a3a09a] hover:bg-white/5 hover:text-white'
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Stage Viewport */}
      <div className="relative min-h-[340px] bg-gradient-to-br from-[#0c0f14] via-[#111622] to-[#1d1714] p-6 sm:p-10">
        {/* Scene 1: Composing & Sending from info@echpro.com */}
        {activeScene.id === 0 && (
          <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-[#141821] p-6 transition-opacity duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <EchproLogo variant="dark" />
              <span className="font-mono text-xs text-[#c7b3a1]">Nova Mensagem</span>
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex flex-wrap items-baseline gap-2 border-b border-white/5 pb-2.5">
                <span className="w-16 text-xs text-[#9b9892]">De:</span>
                <span className="font-mono text-sm font-medium text-[#7aa6ff]">
                  info@echpro.com
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2 border-b border-white/5 pb-2.5">
                <span className="w-16 text-xs text-[#9b9892]">Para:</span>
                <span className="font-mono text-sm text-[#e8e5e0]">
                  direcao@empresamz.co.mz
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2 border-b border-white/5 pb-2.5">
                <span className="w-16 text-xs text-[#9b9892]">Assunto:</span>
                <span className="font-medium text-white">
                  Proposta Comercial — Website Institucional & E-mail Corporativo
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2 text-xs leading-relaxed text-[#b9b6b0] sm:text-sm">
              <p>Caro(a) Director(a),</p>
              <p>
                Segue em anexo o plano de execução para o novo website institucional e contas de e-mail corporativo com entrega em 10 dias úteis.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
              <span className="font-mono text-xs text-[#c7b3a1]">
                Anexo: Proposta_Echpro_2026.pdf (420 KB)
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-[#102f6d] px-4 py-2 text-xs font-semibold text-white">
                <Send className="h-3.5 w-3.5" />
                {elapsed > 3.5 ? 'Enviado com TLS 1.3' : 'A enviar proposta...'}
              </span>
            </div>
          </div>
        )}

        {/* Scene 2: DNS Authentication & Trust Layer */}
        {activeScene.id === 1 && (
          <div className="mx-auto max-w-2xl space-y-5 transition-opacity duration-200">
            <div className="rounded-xl border border-[#7aa6ff]/30 bg-[#141821] p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#7aa6ff]" />
                  <div>
                    <p className="font-mono text-sm font-semibold text-white">
                      info@echpro.com
                    </p>
                    <p className="text-xs text-[#a3a09a]">
                      Autenticação criptográfica do domínio verificada
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#7aa6ff]">
                  100% Verificado
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-white/10 bg-black/30 p-3.5">
                  <span className="font-mono text-[11px] text-[#9b9892]">SPF Record</span>
                  <p className="mt-1 font-mono text-xs font-semibold text-white">
                    PASS · Autorizado
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/30 p-3.5">
                  <span className="font-mono text-[11px] text-[#9b9892]">DKIM Sign</span>
                  <p className="mt-1 font-mono text-xs font-semibold text-white">
                    RSA-2048 Válida
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/30 p-3.5">
                  <span className="font-mono text-[11px] text-[#9b9892]">DMARC Policy</span>
                  <p className="mt-1 font-mono text-xs font-semibold text-white">
                    Protegido contra fraude
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#8c6d56]/40 bg-[#221a15]/70 px-5 py-3.5 text-xs">
              <span className="text-[#d9c7b8]">
                Ao contrário de contas gratuitas sem verificação empresarial, a mensagem evita a pasta de Spam.
              </span>
              <span className="font-mono text-[#e8dfd7]">Rota: Caixa Principal</span>
            </div>
          </div>
        )}

        {/* Scene 3: Recipient Inbox & Fast Deal */}
        {activeScene.id === 2 && (
          <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-[#141821] p-6 transition-opacity duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-xs text-[#9b9892]">Caixa de Entrada do Cliente</span>
                <p className="mt-0.5 font-mono text-sm font-semibold text-white">
                  info@echpro.com
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7aa6ff]">
                <CheckCircle2 className="h-4 w-4" />
                Remetente fiável
              </span>
            </div>

            <div className="mt-5 rounded-lg border border-white/10 bg-black/25 p-5">
              <p className="text-xs text-[#c7b3a1]">Resposta recebida · 14 min depois</p>
              <p className="mt-2 text-base font-medium leading-relaxed text-white">
                “Proposta recebida e aprovada pela direcção. O vosso domínio corporativo e clareza técnica passaram total confiança. Podemos agendar o arranque?”
              </p>
              <p className="mt-3 font-mono text-xs text-[#9b9892]">
                direcao@empresamz.co.mz · Via E-mail Corporativo
              </p>
            </div>
          </div>
        )}

        {/* Scene subtitle */}
        <p className="mt-6 text-center text-xs text-[#c9c5be]">
          {activeScene.caption}
        </p>
      </div>

      {/* Video Player Controls Bar */}
      <div className="border-t border-white/10 bg-[#090b0f] px-5 py-3.5 sm:px-7">
        {/* Scrubber Track */}
        <div
          className="mb-3 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/10"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setElapsed(ratio * TOTAL_SECONDS);
          }}
          role="slider"
          aria-label="Linha de tempo da simulação de e-mail"
          aria-valuemin={0}
          aria-valuemax={TOTAL_SECONDS}
          aria-valuenow={Math.round(elapsed)}
          tabIndex={0}
        >
          <div
            className="h-full bg-[#4f86f7] transition-[width] duration-100"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex h-9 items-center gap-2 rounded-lg bg-white/10 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
              aria-label={playing ? 'Pausar simulação' : 'Reproduzir simulação'}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? 'Pausar' : 'Reproduzir'}
            </button>

            <button
              type="button"
              onClick={() => {
                setElapsed(0);
                setPlaying(true);
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#c9c5be] transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Reiniciar simulação"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="font-mono text-xs tabular-nums text-[#a3a09a]">
            {formatTime(elapsed)} / {formatTime(TOTAL_SECONDS)}
          </span>
        </div>
      </div>
    </div>
  );
}
