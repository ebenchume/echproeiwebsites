import { ENGINEERING_TIPS } from '../data/echproData';

export function EngineeringTips() {
  return (
    <section className="border-t border-[#dfdcd7] bg-[#0c0f14] py-24 text-[#f4f3f1] lg:py-32 dark:border-[#242a35] dark:bg-[#080a0e]">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#c7b3a1]">
              Boas práticas · +20 anos de engenharia web
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              O que distingue um site amador de uma plataforma profissional.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#b9b6b0] lg:col-span-5 sm:text-base">
            Recomendações técnicas aplicadas em todos os projectos Echpro — incluindo preparação directa para publicação na rede global Cloudflare.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {ENGINEERING_TIPS.map((tip) => (
            <article
              key={tip.number}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#131720] p-8"
            >
              <div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#8c6d56]">
                  {tip.number}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {tip.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c6c3bd]">
                  {tip.advice}
                </p>
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-[#7aa6ff]">
                {tip.metric}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
