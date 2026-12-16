import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { EchproLogo } from './components/EchproLogo';
import { DemoImage } from './components/DemoImage';
import { EmailSimulator } from './components/EmailSimulator';
import { EngineeringTips } from './components/EngineeringTips';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import {
  HERO_IMAGE,
  DEMO_SHOWCASES,
  WEB_SERVICES,
  PRICING_PLANS,
  PAYMENT_METHODS,
  buildWhatsAppUrl,
} from './data/echproData';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');

  function handleSelectPlan(planFormValue: string) {
    setSelectedPlan(planFormValue);
    const contactEl = document.getElementById('contactos');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Echpro! Gostaria de pedir um orçamento para o meu negócio.'
  );

  return (
    <div className="min-h-screen bg-[#f4f3f1] text-[#0c0f14]">
      <Navbar />

      <main>
        {/* 1. HERO — Generous Negative Space + Studio Visual */}
        <section id="inicio" className="pt-16 pb-24 lg:pt-28 lg:pb-32">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#6e5544]">
                  Maxixe, Inhambane · Todo Moçambique · A partir de{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#0c0f14]">
                    10.000 MT
                  </span>
                </p>

                <h1 className="mt-5 font-display text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0c0f14] sm:text-5xl lg:text-[3.5rem]">
                  Websites e e-mails que dão autoridade ao seu negócio.
                </h1>

                <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#4e525b] sm:text-lg">
                  Criamos websites leves para telemóvel, lojas virtuais com M-Pesa e e-mails corporativos{' '}
                  <span className="font-mono text-sm font-medium text-[#102f6d]">info@echpro.com</span>. Baseados na Maxixe, com atendimento em todo o país.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="#precos"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#102f6d] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0c0f14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d]"
                  >
                    Ver planos e preços
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 px-2 py-3 text-sm font-semibold text-[#0c0f14] underline-offset-4 transition-colors hover:text-[#102f6d] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d]"
                  >
                    Falar no WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="overflow-hidden rounded-2xl border border-[#dfdcd7] bg-[#0c0f14] shadow-[0_24px_60px_-28px_rgba(12,15,20,0.3)]">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <DemoImage
                      src={HERO_IMAGE}
                      alt="Estúdio digital minimalista com website corporativo em azul e branco sobre mesa castanha"
                      aspectClass="aspect-[16/9]"
                      loading="eager"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-6 py-4 text-xs text-[#d6d2cc]">
                    <span>Arquitectura web minimalista · Mobile-first</span>
                    <span className="font-mono text-[#c7b3a1]">Cloudflare Ready</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DEMONSTRAÇÕES VISUAIS — Bespoke Visual Showcase */}
        <section id="demonstracoes" className="border-t border-[#dfdcd7] bg-white py-24 lg:py-32">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-wide text-[#6e5544]">
                  Imagens demonstrativas
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl">
                  Interfaces pensadas para clareza e resultado.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#4e525b] lg:col-span-5 sm:text-base">
                Cada projecto combina leitura confortável em ecrãs móveis, identidade sóbria e caminhos curtos para o cliente fechar contacto.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {DEMO_SHOWCASES.map((item) => (
                <article
                  key={item.number}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#dfdcd7] bg-[#f4f3f1]/50"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#dfdcd7] bg-[#0c0f14]">
                    <DemoImage
                      src={item.image}
                      alt={item.alt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium tabular-nums text-[#6e5544]">
                          {item.number}
                        </span>
                        <span className="text-[#6c6f77]">{item.category}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#0c0f14]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4e525b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SERVIÇOS DE WEB — Editorial Numbered Grid */}
        <section id="servicos" className="border-t border-[#dfdcd7] py-24 lg:py-36">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium tracking-wide text-[#6e5544]">
                  Serviços de web
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl">
                  Soluções digitais para o mercado moçambicano.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#4e525b] sm:text-base">
                  Cada formato é desenhado com foco na clareza, rapidez em redes móveis e conversão directa por WhatsApp ou M-Pesa.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                  {WEB_SERVICES.map((service) => (
                    <article
                      key={service.number}
                      className="border-t border-[#d6d2cc] pt-6"
                    >
                      <span className="font-mono text-xs font-medium tabular-nums text-[#6e5544]">
                        {service.number}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-semibold text-[#0c0f14]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4e525b]">
                        {service.description}
                      </p>
                      <p className="mt-4 text-xs font-medium text-[#102f6d]">
                        {service.scope}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. E-MAIL CORPORATIVO — Video Simulation of info@echpro.com + Domain Tester */}
        <EmailSimulator />

        {/* 5. PREÇOS EM METICAIS */}
        <section id="precos" className="py-24 lg:py-36">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#6e5544]">
                Investimento transparente
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                Preços claros em Meticais, sem custos escondidos.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4e525b]">
                Escolha o ponto de partida ideal. Para projectos à medida, alinhamos os detalhes numa conversa rápida.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl p-8 transition-colors duration-150 sm:p-9 ${
                    plan.featured
                      ? 'border-2 border-[#102f6d] bg-white shadow-[0_20px_50px_-26px_rgba(16,47,109,0.22)]'
                      : 'border border-[#dfdcd7] bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-bold text-[#0c0f14]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="text-xs font-semibold text-[#102f6d] whitespace-nowrap">
                          Mais procurado
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-[#6c6f77]">{plan.subtitle}</p>

                    <div className="mt-8 border-y border-[#eceae6] py-5">
                      <span className="block text-xs text-[#6c6f77]">A partir de</span>
                      <span className="mt-1 block font-display text-3xl font-extrabold tracking-tight tabular-nums text-[#0c0f14]">
                        {plan.price}
                      </span>
                    </div>

                    <ul className="mt-7 space-y-3.5 text-sm text-[#262930]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.formValue)}
                    className={`mt-9 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] ${
                      plan.featured
                        ? 'bg-[#102f6d] text-white hover:bg-[#0c0f14]'
                        : 'border border-[#c9c5be] bg-white text-[#0c0f14] hover:border-[#0c0f14] hover:bg-[#f4f3f1]'
                    }`}
                  >
                    Selecionar plano
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Clean Add-on & Payment Methods Row */}
            <div className="mt-10 grid gap-8 rounded-2xl border border-[#dfdcd7] bg-white p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-display text-lg font-bold text-[#0c0f14]">
                  Precisa apenas de e-mail corporativo como info@echpro.com?
                </h3>
                <p className="mt-1.5 text-sm text-[#4e525b]">
                  Configuramos as suas contas profissionais com SPF, DKIM e DMARC em conjunto com qualquer plano ou de forma independente.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
                <button
                  type="button"
                  onClick={() => handleSelectPlan('E-mail Corporativo (info@suaempresa)')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0c0f14] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#102f6d] whitespace-nowrap shrink-0"
                >
                  Pedir orçamento de e-mail
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-8 text-xs text-[#6c6f77] sm:text-sm">
              Meios de pagamento aceites em Moçambique:{' '}
              <span className="font-medium text-[#0c0f14]">
                {PAYMENT_METHODS.join(' · ')}
              </span>
            </p>
          </div>
        </section>

        {/* 6. DICAS DE ENGENHARIA WEB (+20 ANOS DE EXPERIÊNCIA) & CLOUDFLARE */}
        <EngineeringTips />

        {/* 7. FAQ */}
        <FaqSection />

        {/* 8. CONTACTOS */}
        <ContactSection selectedPlan={selectedPlan} />
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#dfdcd7] bg-white py-12">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-6 px-6 text-xs text-[#6c6f77] sm:flex-row sm:items-center lg:px-10">
          <div className="flex flex-wrap items-center gap-3">
            <EchproLogo variant="light" />
            <span className="text-[#c9c5be]">·</span>
            <span>Websites e e-mails corporativos na Maxixe, Inhambane e Moçambique</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#demonstracoes" className="hover:text-[#0c0f14]">
              Demonstrações
            </a>
            <a href="#servicos" className="hover:text-[#0c0f14]">
              Serviços
            </a>
            <a href="#precos" className="hover:text-[#0c0f14]">
              Preços
            </a>
            <a href="#contactos" className="hover:text-[#0c0f14]">
              Contactos
            </a>
            <span>© {new Date().getFullYear()} ECHPRO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
