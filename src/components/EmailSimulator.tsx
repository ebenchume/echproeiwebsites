import { useState } from 'react';
import { EMAIL_TIERS } from '../data/echproData';
import { EmailVideoDemo } from './EmailVideoDemo';

function sanitizeDomain(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
  return cleaned || 'echpro';
}

export function EmailSimulator() {
  const [companyName, setCompanyName] = useState('');
  const domain = sanitizeDomain(companyName);
  const tld = companyName.trim() ? 'co.mz' : 'com';

  return (
    <section id="email" className="border-y border-[#dfdcd7] bg-white py-24 lg:py-36">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Header + Interactive Domain Input */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#6e5544]">
              E-mail corporativo · info@echpro.com &amp; .co.mz
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              O primeiro sinal de confiança antes mesmo da reunião.
            </h2>
            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#4e525b] sm:text-lg">
              Veja na simulação abaixo como um endereço corporativo como{' '}
              <span className="font-mono text-sm font-semibold text-[#102f6d]">info@echpro.com</span>{' '}
              transforma o envio de propostas comerciais em negócios fechados.
            </p>
          </div>

          <div className="lg:col-span-5">
            <label htmlFor="domain-preview-input" className="block text-xs font-medium text-[#4e525b]">
              Teste o endereço da sua empresa
            </label>
            <div className="mt-2 flex items-center border-b border-[#c9c5be] pb-2 transition-colors focus-within:border-[#102f6d]">
              <input
                id="domain-preview-input"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ex: Bahia Mar, Clínica Vida..."
                maxLength={28}
                className="w-full bg-transparent text-base font-medium text-[#0c0f14] placeholder:text-[#8f9299] focus:outline-none"
              />
              <span className="font-mono text-xs text-[#6e5544] whitespace-nowrap pl-2">
                .{tld}
              </span>
            </div>
          </div>
        </div>

        {/* Video Simulation of info@echpro.com */}
        <div className="mt-14">
          <EmailVideoDemo />
        </div>

        {/* Before / After Comparison */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#dfdcd7] bg-[#f4f3f1] p-8 sm:p-10">
            <span className="text-xs font-medium text-[#6c6f77]">Antes · Endereço genérico</span>
            <p className="mt-4 font-mono text-lg text-[#6c6f77] line-through decoration-[#8c6d56]/70 sm:text-xl break-all">
              {companyName.trim() ? `${domain}.maxixe@gmail.com` : 'negocio.maxixe@gmail.com'}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4e525b]">
              Transmite informalidade, dificulta a memorização da marca e gera desconfiança em orçamentos e facturas.
            </p>
          </div>

          <div className="rounded-2xl border border-[#102f6d]/25 bg-white p-8 shadow-[0_14px_40px_-24px_rgba(16,47,109,0.18)] sm:p-10">
            <span className="text-xs font-semibold text-[#102f6d]">
              Depois · Identidade corporativa
            </span>
            <p className="mt-4 font-mono text-lg font-semibold text-[#0c0f14] sm:text-xl break-all">
              info@{domain}.{tld}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4e525b]">
              Reforça o seu nome a cada mensagem enviada, protege contra spam e funciona em qualquer telemóvel ou computador.
            </p>
          </div>
        </div>

        {/* Three Editorial Columns */}
        <div className="mt-16 grid gap-10 border-t border-[#dfdcd7] pt-14 md:grid-cols-3 md:gap-12">
          {EMAIL_TIERS.map((tier) => (
            <div key={tier.title} className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#0c0f14]">
                {tier.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4e525b]">
                {tier.description}
              </p>
              <p className="pt-1 font-mono text-xs text-[#6e5544]">
                {tier.example}
              </p>
            </div>
          ))}
        </div>

        {/* Unboxed metadata capabilities */}
        <p className="mt-12 border-t border-[#eceae6] pt-8 text-xs text-[#6c6f77] sm:text-sm">
          Protecção anti-spam · Acesso no telemóvel e computador · Backups e segurança de dados · Suporte técnico na Maxixe
        </p>
      </div>
    </section>
  );
}
