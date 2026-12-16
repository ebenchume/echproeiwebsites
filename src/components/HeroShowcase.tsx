import { useState } from 'react';
import { Check, ArrowUpRight, Smartphone, Mail, Globe } from 'lucide-react';

type PreviewTab = 'website' | 'mpesa' | 'email';

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('website');

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_18px_50px_-24px_rgba(12,18,34,0.12)] sm:p-8">
      {/* Top segmented switcher */}
      <div className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-5">
        <span className="font-mono text-xs text-neutral-500 whitespace-nowrap">
          Demonstração de entrega
        </span>

        <div
          role="tablist"
          aria-label="Exemplos de projectos Echpro"
          className="inline-flex items-center gap-1 rounded-lg bg-neutral-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'website'}
            onClick={() => setActiveTab('website')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              activeTab === 'website'
                ? 'bg-white text-[#0c1222] shadow-xs'
                : 'text-neutral-600 hover:text-[#0c1222]'
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            Website
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'mpesa'}
            onClick={() => setActiveTab('mpesa')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              activeTab === 'mpesa'
                ? 'bg-white text-[#0c1222] shadow-xs'
                : 'text-neutral-600 hover:text-[#0c1222]'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            M-Pesa
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'email'}
            onClick={() => setActiveTab('email')}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              activeTab === 'email'
                ? 'bg-white text-[#0c1222] shadow-xs'
                : 'text-neutral-600 hover:text-[#0c1222]'
            }`}
          >
            <Mail className="h-3.5 w-3.5" />
            E-mail
          </button>
        </div>
      </div>

      {/* Preview stage */}
      <div className="my-6 min-h-[260px] flex flex-col justify-center">
        {activeTab === 'website' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <span className="font-mono text-xs text-neutral-500">
                https://suaempresa.co.mz
              </span>
              <span className="text-xs font-medium text-[#0a7b56]">
                Mobile-First
              </span>
            </div>

            <div className="space-y-3 py-2">
              <p className="text-xs font-medium tracking-wide text-neutral-400">
                Maxixe · Inhambane
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0c1222] leading-tight">
                Apresentação clara que transforma visitas em contactos reais.
              </h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                Estrutura leve optimizada para abrir depressa no telemóvel, com localização no mapa e botão directo para o WhatsApp da sua equipa.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
              <span className="text-xs text-neutral-500">
                Carregamento leve · SEO local
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b2a6f]">
                Contacto imediato
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        )}

        {activeTab === 'mpesa' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <span className="font-mono text-xs text-neutral-500">
                Checkout Loja Virtual
              </span>
              <span className="font-mono text-sm font-semibold tabular-nums text-[#0c1222]">
                2.450 MT
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl border border-[#0a7b56]/40 bg-[#0a7b56]/[0.03] px-4 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-[#0c1222]">M-Pesa (Vodacom)</p>
                  <p className="text-xs text-neutral-500">Confirmação instantânea por PIN</p>
                </div>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0a7b56] text-white">
                  <Check className="h-3 w-3" />
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3.5">
                <div>
                  <p className="text-sm font-medium text-neutral-700">e-Mola (Movitel)</p>
                  <p className="text-xs text-neutral-500">Pagamento móvel integrado</p>
                </div>
                <span className="font-mono text-xs text-neutral-400">Disponível</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-neutral-500">
              <span>Notificação automática da encomenda</span>
              <span className="font-medium text-[#0c1222]">24h / 7 dias</span>
            </div>
          </div>
        )}

        {activeTab === 'email' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <span className="font-mono text-xs text-[#0b2a6f] font-medium">
                geral@suaempresa.co.mz
              </span>
              <span className="text-xs font-medium text-[#0a7b56]">
                Domínio verificado
              </span>
            </div>

            <div className="space-y-3 py-1">
              <div className="space-y-1">
                <p className="text-xs text-neutral-400">Assunto</p>
                <p className="text-sm font-semibold text-[#0c1222]">
                  Proposta Comercial — Fornecimento Trimestral
                </p>
              </div>
              <p className="text-sm leading-relaxed text-neutral-600">
                Enviar propostas a partir do seu próprio domínio elimina desconfianças e posiciona a sua empresa com seriedade desde o primeiro e-mail.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-100 text-xs text-neutral-500">
              <span>Acesso no telemóvel e computador</span>
              <span className="font-mono text-neutral-600">SPF · DKIM</span>
            </div>
          </div>
        )}
      </div>

      {/* Subtle architectural footer inside showcase */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
        <span>Início a partir de <strong className="font-mono font-semibold text-[#0c1222] tabular-nums">10.000 MT</strong></span>
        <span>Atendimento presencial na Maxixe e remoto em MZ</span>
      </div>
    </div>
  );
}
