import { useState } from 'react';
import { ArrowRight, Building2, Check, Smartphone } from 'lucide-react';
import { PAYMENT_SYSTEMS, type PaymentSystem } from '../data/echproData';

interface PaymentSystemsSectionProps {
  onSelectPayment: (paymentName: string) => void;
}

type CategoryFilter = 'todos' | 'Carteira móvel' | 'Banco';

export function PaymentSystemsSection({ onSelectPayment }: PaymentSystemsSectionProps) {
  const [filter, setFilter] = useState<CategoryFilter>('todos');
  const [activeId, setActiveId] = useState<PaymentSystem['id']>('mpesa');

  const visibleSystems =
    filter === 'todos'
      ? PAYMENT_SYSTEMS
      : PAYMENT_SYSTEMS.filter((item) => item.category === filter);

  const activeSystem =
    visibleSystems.find((item) => item.id === activeId) ??
    visibleSystems[0] ??
    PAYMENT_SYSTEMS[0];

  function handleFilterChange(next: CategoryFilter) {
    setFilter(next);
    const nextList =
      next === 'todos'
        ? PAYMENT_SYSTEMS
        : PAYMENT_SYSTEMS.filter((item) => item.category === next);
    if (nextList.length > 0 && !nextList.some((item) => item.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  }

  return (
    <section
      id="pagamentos"
      className="border-t border-[#dfdcd7] bg-white py-24 lg:py-32 dark:border-[#242a35] dark:bg-[#0f131b]"
    >
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
              Sistemas de pagamento online · Moçambique
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl dark:text-[#f2f0ec]">
              Pague e receba pelos canais usados todos os dias.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
              Suporte completo para carteiras móveis e transferências bancárias — tanto para adjudicar o seu projecto na ECHPRO como para integrar na sua própria loja online.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar sistemas de pagamento"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#f4f3f1] p-1 dark:bg-[#141923]"
          >
            {(['todos', 'Carteira móvel', 'Banco'] as const).map((option) => {
              const isSelected = filter === option;
              const label =
                option === 'todos'
                  ? 'Todos (5)'
                  : option === 'Carteira móvel'
                  ? 'Carteiras móveis'
                  : 'Bancos';
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleFilterChange(option)}
                  aria-pressed={isSelected}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7] ${
                    isSelected
                      ? 'bg-white text-[#0c0f14] shadow-xs dark:bg-[#1f4ca8] dark:text-white'
                      : 'text-[#4e525b] hover:text-[#0c0f14] dark:text-[#b9bcc4] dark:hover:text-[#f2f0ec]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Split: Channel List + Active Details Panel */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-3 lg:col-span-5">
            {visibleSystems.map((system) => {
              const isActive = activeSystem.id === system.id;
              const Icon = system.category === 'Carteira móvel' ? Smartphone : Building2;
              return (
                <button
                  key={system.id}
                  type="button"
                  onClick={() => setActiveId(system.id)}
                  aria-pressed={isActive}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-colors duration-150 sm:px-5 sm:py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7] ${
                    isActive
                      ? 'border-[#102f6d] bg-[#f4f3f1]/80 dark:border-[#5b8ef7] dark:bg-[#141923]'
                      : 'border-[#dfdcd7] bg-white hover:border-[#c9c5be] hover:bg-[#f4f3f1]/40 dark:border-[#242a35] dark:bg-[#0a0d12]/60 dark:hover:border-[#2f3644] dark:hover:bg-[#141923]/60'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive
                          ? 'text-[#102f6d] dark:text-[#6a9bff]'
                          : 'text-[#6e5544] dark:text-[#c9ab94]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-[#0c0f14] truncate dark:text-[#f2f0ec]">
                        {system.name}
                      </p>
                      <p className="text-xs text-[#6c6f77] truncate dark:text-[#8d929e]">
                        {system.operator}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-xs whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'font-semibold text-[#102f6d] dark:text-[#7aa6ff]'
                        : 'text-[#6c6f77] dark:text-[#8d929e]'
                    }`}
                  >
                    {system.category}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detail Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dfdcd7] bg-[#f4f3f1]/60 p-7 sm:p-10 lg:col-span-7 dark:border-[#242a35] dark:bg-[#141923]">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#dfdcd7] pb-5 dark:border-[#242a35]">
                <div>
                  <p className="text-xs font-medium text-[#6e5544] dark:text-[#c9ab94]">
                    {activeSystem.category} · {activeSystem.operator}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0c0f14] sm:text-3xl dark:text-[#f2f0ec]">
                    {activeSystem.name}
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium text-[#102f6d] whitespace-nowrap dark:text-[#7aa6ff]">
                  {activeSystem.confirmation}
                </span>
              </div>

              <p className="mt-6 max-w-[56ch] text-sm leading-relaxed text-[#4e525b] sm:text-base dark:text-[#b9bcc4]">
                {activeSystem.description}
              </p>

              <div className="mt-8">
                <p className="text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                  Como funciona o pagamento
                </p>
                <ol className="mt-4 space-y-3 text-sm text-[#262930] dark:text-[#d5d8de]">
                  {activeSystem.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#6e5544] pt-0.5 dark:text-[#c9ab94]">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="mt-7 flex items-start gap-2.5 border-t border-[#dfdcd7] pt-5 text-xs leading-relaxed text-[#4e525b] dark:border-[#242a35] dark:text-[#b9bcc4]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                <span>{activeSystem.integrationNote}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onSelectPayment(activeSystem.name)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#102f6d] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0c0f14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2] dark:focus-visible:outline-[#5b8ef7]"
              >
                Solicitar dados de {activeSystem.name}
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="text-xs text-[#6c6f77] dark:text-[#8d929e]">
                Por segurança, os dados oficiais são enviados na proposta.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
