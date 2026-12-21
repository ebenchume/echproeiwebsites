import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/echproData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-[#dfdcd7] bg-white py-24 lg:py-36 dark:border-[#242a35] dark:bg-[#0f131b]">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
              Perguntas frequentes
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl dark:text-[#f2f0ec]">
              Respostas claras antes de avançar.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4e525b] sm:text-base dark:text-[#b9bcc4]">
              Dúvidas comuns de empresários na Maxixe, Inhambane e noutras províncias de Moçambique.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#dfdcd7] border-t border-b border-[#dfdcd7] dark:divide-[#242a35] dark:border-[#242a35]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex min-h-[60px] w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#102f6d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:hover:text-[#7aa6ff] dark:focus-visible:outline-[#5b8ef7]"
                    >
                      <span className="font-display text-base font-semibold text-[#0c0f14] sm:text-lg dark:text-[#f2f0ec]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#6e5544] transition-transform duration-200 dark:text-[#c9ab94] ${
                          isOpen ? 'rotate-180 text-[#102f6d] dark:text-[#7aa6ff]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-sm leading-relaxed text-[#4e525b] sm:text-base dark:text-[#b9bcc4]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
