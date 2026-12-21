import { useMemo } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { YEAR_END_PROMOS } from '../data/echproData';

interface YearEndSectionProps {
  onSelectPromo: (formValue: string) => void;
}

function getDaysUntilYearEnd(): number | null {
  const deadline = new Date('2026-12-31T23:59:59+02:00').getTime();
  const diff = deadline - Date.now();
  if (diff <= 0) return null;
  return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function YearEndSection({ onSelectPromo }: YearEndSectionProps) {
  const daysLeft = useMemo(() => getDaysUntilYearEnd(), []);

  return (
    <section
      id="promocao"
      className="border-t border-[#dfdcd7] bg-white py-20 lg:py-28 dark:border-[#242a35] dark:bg-[#0f131b]"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Feliz Natal e Próspero 2027 — Minimalist Editorial Message */}
        <div className="grid gap-10 border-b border-[#dfdcd7] pb-16 lg:grid-cols-12 lg:items-end dark:border-[#242a35]">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
              Mensagem de Festas · Maxixe &amp; Moçambique
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1] dark:text-[#f2f0ec]">
              Feliz Natal e um Próspero Ano Novo de 2027.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#4e525b] sm:text-base dark:text-[#b9bcc4]">
              A equipa da ECHPRO agradece a confiança de cada cliente, parceiro e empreendedor ao longo de 2026. Desejamos festas com saúde, união e um 2027 de crescimento digital sólido para o seu negócio.
            </p>
          </div>
        </div>

        {/* Promoção de Final de Ano Header */}
        <div className="mt-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#102f6d] dark:text-[#6a9bff]">
              Campanha de Final de Ano · 2026 → 2027
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0c0f14] sm:text-3xl dark:text-[#f2f0ec]">
              Condições especiais para lançar o seu projecto antes de Janeiro.
            </h3>
          </div>

          <p className="font-mono text-xs font-medium tabular-nums text-[#6e5544] dark:text-[#c9ab94] whitespace-nowrap">
            {daysLeft !== null
              ? `Válida até 31 Dez 2026 · Faltam ${daysLeft} ${daysLeft === 1 ? 'dia' : 'dias'}`
              : 'Consulte condições vigentes para 2027'}
          </p>
        </div>

        {/* Three Promotional Offers */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {YEAR_END_PROMOS.map((offer) => (
            <article
              key={offer.id}
              className={`flex flex-col justify-between rounded-2xl p-7 transition-colors duration-150 sm:p-8 ${
                offer.featured
                  ? 'border-2 border-[#102f6d] bg-[#f4f3f1]/60 dark:border-[#5b8ef7] dark:bg-[#141923]'
                  : 'border border-[#dfdcd7] bg-[#f4f3f1]/40 dark:border-[#242a35] dark:bg-[#141923]/80'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="font-mono text-[#6e5544] dark:text-[#c9ab94]">
                    {offer.label}
                  </span>
                  <span className="font-semibold text-[#102f6d] dark:text-[#7aa6ff] whitespace-nowrap">
                    {offer.savings}
                  </span>
                </div>

                <h4 className="mt-3 font-display text-xl font-bold text-[#0c0f14] dark:text-[#f2f0ec]">
                  {offer.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
                  {offer.description}
                </p>

                <div className="mt-6 flex items-baseline gap-3 border-y border-[#dfdcd7] py-4 dark:border-[#242a35]">
                  <span className="font-display text-2xl font-extrabold tabular-nums text-[#0c0f14] sm:text-3xl dark:text-[#f2f0ec]">
                    {offer.promoPrice}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[#6c6f77] line-through dark:text-[#8d929e]">
                    {offer.originalPrice}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-[#262930] dark:text-[#d5d8de]">
                  {offer.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPromo(offer.formValue)}
                className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7] ${
                  offer.featured
                    ? 'bg-[#102f6d] text-white hover:bg-[#0c0f14] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2]'
                    : 'border border-[#c9c5be] bg-white text-[#0c0f14] hover:border-[#102f6d] hover:text-[#102f6d] dark:border-[#2f3644] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:hover:border-[#5b8ef7] dark:hover:text-[#7aa6ff]'
                }`}
              >
                Aproveitar oferta
                <ArrowRight className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6c6f77] dark:text-[#8d929e]">
          Reserva garantida mediante sinal de 50% por M-Pesa, e-Mola, mKesh ou Transferência BCI até 31 de Dezembro de 2026. Vagas limitadas à capacidade de entrega de Janeiro de 2027.
        </p>
      </div>
    </section>
  );
}
