import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { EchproLogo } from './components/EchproLogo';
import { DemoImage } from './components/DemoImage';
import { EmailSimulator } from './components/EmailSimulator';
import { EngineeringTips } from './components/EngineeringTips';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ThemeToggle } from './components/ThemeToggle';
import { VisitorCounter } from './components/VisitorCounter';
import { YearEndSection } from './components/YearEndSection';
import { PaymentSystemsSection } from './components/PaymentSystemsSection';
import {
  HERO_IMAGE,
  DEMO_SHOWCASES,
  WEB_SERVICES,
  PRICING_PLANS,
  PAYMENT_METHODS,
  buildWhatsAppUrl,
} from './data/echproData';

function getInitialDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('echpro-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', isDark ? '#0a0d12' : '#f4f3f1');
    }
  }, [isDark]);

  function toggleTheme() {
    setIsDark((prev) => !prev);
  }

  function handleSelectPlan(planFormValue: string) {
    setSelectedPlan(planFormValue);
    const contactEl = document.getElementById('contactos');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleSelectPayment(paymentName: string) {
    setSelectedPayment(paymentName);
    const contactEl = document.getElementById('contactos');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Echpro! Gostaria de pedir um orçamento para o meu negócio.'
  );

  return (
    <div className="min-h-screen bg-[#f4f3f1] text-[#0c0f14] transition-colors duration-200 dark:bg-[#0a0d12] dark:text-[#f2f0ec]">
      {/* Non-sticky Seasonal Greeting & Theme Bar */}
      <div className="bg-[#0c0f14] text-[#f2f0ec] dark:border-b dark:border-white/10 dark:bg-[#07090d]">
        <div className="mx-auto flex min-h-[42px] max-w-[1160px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2 lg:px-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-medium text-[#f2f0ec]">
              Feliz Natal e Próspero 2027
            </span>
            <span aria-hidden="true" className="text-white/25">·</span>
            <a
              href="#promocao"
              className="text-[#c9ab94] underline-offset-4 transition-colors hover:text-white hover:underline whitespace-nowrap"
            >
              Ver promoção de final de ano
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <VisitorCounter tone="bar" />
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} variant="bar" />
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Sticky Header */}
      <Navbar />

      <main>
        {/* 1. HERO — Generous Negative Space + Studio Visual */}
        <section id="inicio" className="pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
                  Maxixe, Inhambane · Todo Moçambique · A partir de{' '}
                  <span className="font-mono font-semibold tabular-nums text-[#0c0f14] dark:text-[#f2f0ec]">
                    10.000 MT
                  </span>
                </p>

                <h1 className="mt-5 font-display text-[2.35rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0c0f14] sm:text-5xl lg:text-[3.5rem] dark:text-[#f2f0ec]">
                  Websites e e-mails que dão autoridade ao seu negócio.
                </h1>

                <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#4e525b] sm:text-lg dark:text-[#b9bcc4]">
                  Criamos websites leves para telemóvel, lojas virtuais com M-Pesa e e-mails corporativos{' '}
                  <span className="font-mono text-sm font-medium text-[#102f6d] dark:text-[#7aa6ff]">info@echpro.com</span>. Baseados na Maxixe, com atendimento em todo o país.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <a
                    href="#promocao"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#102f6d] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0c0f14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2] dark:focus-visible:outline-[#5b8ef7]"
                  >
                    Ver promoção 2027
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 px-2 py-3 text-sm font-semibold text-[#0c0f14] underline-offset-4 transition-colors hover:text-[#102f6d] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:text-[#f2f0ec] dark:hover:text-[#7aa6ff] dark:focus-visible:outline-[#5b8ef7]"
                  >
                    Falar no WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <figure className="overflow-hidden rounded-2xl border border-[#dfdcd7] bg-[#0c0f14] shadow-[0_24px_60px_-28px_rgba(12,15,20,0.3)] dark:border-[#242a35] dark:shadow-none">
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
                    <span className="font-mono text-[#c9ab94]">Cloudflare Ready</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FELIZ NATAL, PRÓSPERO 2027 & PROMOÇÃO DE FINAL DE ANO */}
        <YearEndSection onSelectPromo={handleSelectPlan} />

        {/* 3. DEMONSTRAÇÕES VISUAIS — Bespoke Visual Showcase */}
        <section id="demonstracoes" className="border-t border-[#dfdcd7] bg-[#f4f3f1] py-24 lg:py-32 dark:border-[#242a35] dark:bg-[#0a0d12]">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
                  Imagens demonstrativas
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl dark:text-[#f2f0ec]">
                  Interfaces pensadas para clareza e resultado.
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#4e525b] lg:col-span-5 sm:text-base dark:text-[#b9bcc4]">
                Cada projecto combina leitura confortável em ecrãs móveis, identidade sóbria e caminhos curtos para o cliente fechar contacto.
              </p>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {DEMO_SHOWCASES.map((item) => (
                <article
                  key={item.number}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#dfdcd7] bg-white dark:border-[#242a35] dark:bg-[#141923]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#dfdcd7] bg-[#0c0f14] dark:border-[#242a35]">
                    <DemoImage
                      src={item.image}
                      alt={item.alt}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium tabular-nums text-[#6e5544] dark:text-[#c9ab94]">
                          {item.number}
                        </span>
                        <span className="text-[#6c6f77] dark:text-[#8d929e]">{item.category}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-[#0c0f14] dark:text-[#f2f0ec]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SERVIÇOS DE WEB — Editorial Numbered Grid */}
        <section id="servicos" className="border-t border-[#dfdcd7] bg-white py-24 lg:py-36 dark:border-[#242a35] dark:bg-[#0f131b]">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
                  Serviços de web
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl dark:text-[#f2f0ec]">
                  Soluções digitais para o mercado moçambicano.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#4e525b] sm:text-base dark:text-[#b9bcc4]">
                  Cada formato é desenhado com foco na clareza, rapidez em redes móveis e conversão directa por WhatsApp ou M-Pesa.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
                  {WEB_SERVICES.map((service) => (
                    <article
                      key={service.number}
                      className="border-t border-[#d6d2cc] pt-6 dark:border-[#2a3140]"
                    >
                      <span className="font-mono text-xs font-medium tabular-nums text-[#6e5544] dark:text-[#c9ab94]">
                        {service.number}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-semibold text-[#0c0f14] dark:text-[#f2f0ec]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
                        {service.description}
                      </p>
                      <p className="mt-4 text-xs font-medium text-[#102f6d] dark:text-[#7aa6ff]">
                        {service.scope}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. E-MAIL CORPORATIVO — Video Simulation of info@echpro.com + Domain Tester */}
        <EmailSimulator />

        {/* 6. PREÇOS REGULARES EM METICAIS */}
        <section id="precos" className="bg-[#f4f3f1] py-24 lg:py-36 dark:bg-[#0a0d12]">
          <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
                Tabela regular · Investimento transparente
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] dark:text-[#f2f0ec]">
                Preços claros em Meticais, sem custos escondidos.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
                Valores base para o resto do ano. Aproveite as{' '}
                <a
                  href="#promocao"
                  className="font-medium text-[#102f6d] underline underline-offset-4 dark:text-[#7aa6ff]"
                >
                  ofertas de final de ano
                </a>{' '}
                enquanto vigoram até 31 de Dezembro.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {PRICING_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl p-8 transition-colors duration-150 sm:p-9 ${
                    plan.featured
                      ? 'border-2 border-[#102f6d] bg-white shadow-[0_20px_50px_-26px_rgba(16,47,109,0.22)] dark:border-[#5b8ef7] dark:bg-[#141923] dark:shadow-none'
                      : 'border border-[#dfdcd7] bg-white dark:border-[#242a35] dark:bg-[#141923]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-bold text-[#0c0f14] dark:text-[#f2f0ec]">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="text-xs font-semibold text-[#102f6d] whitespace-nowrap dark:text-[#7aa6ff]">
                          Mais procurado
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-sm text-[#6c6f77] dark:text-[#8d929e]">{plan.subtitle}</p>

                    <div className="mt-8 border-y border-[#eceae6] py-5 dark:border-[#242a35]">
                      <span className="block text-xs text-[#6c6f77] dark:text-[#8d929e]">A partir de</span>
                      <span className="mt-1 block font-display text-3xl font-extrabold tracking-tight tabular-nums text-[#0c0f14] dark:text-[#f2f0ec]">
                        {plan.price}
                      </span>
                    </div>

                    <ul className="mt-7 space-y-3.5 text-sm text-[#262930] dark:text-[#d5d8de]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.formValue)}
                    className={`mt-9 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7] ${
                      plan.featured
                        ? 'bg-[#102f6d] text-white hover:bg-[#0c0f14] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2]'
                        : 'border border-[#c9c5be] bg-white text-[#0c0f14] hover:border-[#0c0f14] hover:bg-[#f4f3f1] dark:border-[#2f3644] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:hover:border-[#5b8ef7] dark:hover:text-[#7aa6ff]'
                    }`}
                  >
                    Selecionar plano
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Clean Add-on & Payment Methods Row */}
            <div className="mt-10 grid gap-8 rounded-2xl border border-[#dfdcd7] bg-white p-8 lg:grid-cols-12 lg:items-center dark:border-[#242a35] dark:bg-[#141923]">
              <div className="lg:col-span-7">
                <h3 className="font-display text-lg font-bold text-[#0c0f14] dark:text-[#f2f0ec]">
                  Precisa apenas de e-mail corporativo como info@echpro.com?
                </h3>
                <p className="mt-1.5 text-sm text-[#4e525b] dark:text-[#b9bcc4]">
                  Configuramos as suas contas profissionais com SPF, DKIM e DMARC em conjunto com qualquer plano ou de forma independente.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
                <button
                  type="button"
                  onClick={() => handleSelectPlan('E-mail Corporativo (info@suaempresa)')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0c0f14] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#102f6d] whitespace-nowrap shrink-0 dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2]"
                >
                  Pedir orçamento de e-mail
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <p className="mt-8 text-xs text-[#6c6f77] sm:text-sm dark:text-[#8d929e]">
              Meios de pagamento aceites em Moçambique:{' '}
              <a
                href="#pagamentos"
                className="font-medium text-[#0c0f14] underline underline-offset-4 hover:text-[#102f6d] dark:text-[#f2f0ec] dark:hover:text-[#7aa6ff]"
              >
                {PAYMENT_METHODS.join(' · ')}
              </a>
            </p>
          </div>
        </section>

        {/* 7. SISTEMAS DE PAGAMENTO ONLINE — M-Pesa, e-Mola, mKesh, BCI & FNB */}
        <PaymentSystemsSection onSelectPayment={handleSelectPayment} />

        {/* 8. DICAS DE ENGENHARIA WEB (+20 ANOS DE EXPERIÊNCIA) & CLOUDFLARE */}
        <EngineeringTips />

        {/* 9. FAQ */}
        <FaqSection />

        {/* 10. CONTACTOS */}
        <ContactSection selectedPlan={selectedPlan} selectedPayment={selectedPayment} />
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[#dfdcd7] bg-white py-12 dark:border-[#242a35] dark:bg-[#0f131b]">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-6 px-6 text-xs text-[#6c6f77] lg:flex-row lg:items-center lg:px-10 dark:text-[#8d929e]">
          <div className="flex flex-wrap items-center gap-3">
            <EchproLogo variant="auto" />
            <span className="text-[#c9c5be] dark:text-[#2f3644]">·</span>
            <span>Websites e e-mails corporativos na Maxixe, Inhambane e Moçambique</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <VisitorCounter />
            <span aria-hidden="true" className="text-[#c9c5be] dark:text-[#2f3644]">·</span>
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <span aria-hidden="true" className="hidden text-[#c9c5be] sm:inline dark:text-[#2f3644]">·</span>
            <a href="#promocao" className="hover:text-[#0c0f14] dark:hover:text-[#f2f0ec]">
              Promoção
            </a>
            <a href="#precos" className="hover:text-[#0c0f14] dark:hover:text-[#f2f0ec]">
              Preços
            </a>
            <a href="#contactos" className="hover:text-[#0c0f14] dark:hover:text-[#f2f0ec]">
              Contactos
            </a>
            <span>© {new Date().getFullYear()} ECHPRO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
