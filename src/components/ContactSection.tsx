import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/echproData';

interface ContactSectionProps {
  selectedPlan: string;
  selectedPayment?: string;
}

const PAYMENT_OPTIONS = ['A definir', 'M-Pesa', 'e-Mola', 'mKesh', 'BCI', 'FNB'];

const SERVICE_OPTIONS = [
  'Promoção Final de Ano — Landing Page + E-mail (10.000 MT)',
  'Promoção Final de Ano — Site Institucional (-15%: 15.300 MT)',
  'Promoção Final de Ano — Loja Virtual + Bónus (30.000 MT)',
  'Landing Page (a partir de 10.000 MT)',
  'Site Institucional (a partir de 18.000 MT)',
  'Loja Virtual com M-Pesa (a partir de 30.000 MT)',
  'E-mail Corporativo (info@suaempresa)',
  'Website + E-mail Corporativo',
];

export function ContactSection({ selectedPlan, selectedPayment = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[1]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPlan) {
      setService(selectedPlan);
    }
  }, [selectedPlan]);

  useEffect(() => {
    if (selectedPayment && PAYMENT_OPTIONS.includes(selectedPayment)) {
      setPaymentMethod(selectedPayment);
    }
  }, [selectedPayment]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedWhatsapp = whatsapp.trim();

    if (!trimmedName) {
      setError('Indique o seu nome para prepararmos a proposta.');
      return;
    }

    const digits = trimmedWhatsapp.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('Introduza um número de WhatsApp válido (ex: 84 000 0000).');
      return;
    }

    setError('');

    const messageParts = [
      `Olá, Echpro! Sou ${trimmedName}`,
      company.trim() ? `da empresa ${company.trim()}` : '',
      `. Pretendo orçamento para: ${service}.`,
      paymentMethod !== 'A definir' ? `Meio de pagamento preferido: ${paymentMethod}.` : '',
      `O meu WhatsApp: ${trimmedWhatsapp}.`,
      notes.trim() ? `Detalhes: ${notes.trim()}` : '',
    ].filter(Boolean);

    const url = buildWhatsAppUrl(messageParts.join(' '));
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="contactos" className="border-t border-[#dfdcd7] bg-[#f4f3f1] py-24 lg:py-36 dark:border-[#242a35] dark:bg-[#0a0d12]">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#6e5544] dark:text-[#c9ab94]">
              Contacto directo
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0c0f14] sm:text-4xl dark:text-[#f2f0ec]">
              Vamos conversar sobre o seu projecto.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4e525b] dark:text-[#b9bcc4]">
              Preencha os dados ao lado e enviamos uma proposta clara pelo WhatsApp — sem compromisso.
            </p>

            <dl className="mt-12 space-y-6 border-t border-[#dfdcd7] pt-8 text-sm dark:border-[#242a35]">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                <div>
                  <dt className="font-semibold text-[#0c0f14] dark:text-[#f2f0ec]">Localização</dt>
                  <dd className="mt-0.5 text-[#4e525b] dark:text-[#b9bcc4]">
                    Cidade da Maxixe, Inhambane · Atendimento remoto em todo Moçambique
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                <div>
                  <dt className="font-semibold text-[#0c0f14] dark:text-[#f2f0ec]">E-mail</dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:ebenchume@echpro.mz"
                      className="font-mono text-[#262930] underline-offset-4 hover:text-[#102f6d] hover:underline dark:text-[#d5d8de] dark:hover:text-[#7aa6ff]"
                    >
                      ebenchume@echpro.mz
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                <div>
                  <dt className="font-semibold text-[#0c0f14] dark:text-[#f2f0ec]">Telefone / WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+258827473434"
                      className="font-mono tabular-nums text-[#262930] underline-offset-4 hover:text-[#102f6d] hover:underline dark:text-[#d5d8de] dark:hover:text-[#7aa6ff]"
                    >
                      +258 82 747 3434
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#102f6d] dark:text-[#6a9bff]" />
                <div>
                  <dt className="font-semibold text-[#0c0f14] dark:text-[#f2f0ec]">Horário</dt>
                  <dd className="mt-0.5 text-[#4e525b] dark:text-[#b9bcc4]">
                    Segunda a sexta, 08h–17h · Sábado, 08h–12h
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column: Minimalist Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#dfdcd7] bg-white p-7 sm:p-10 dark:border-[#242a35] dark:bg-[#141923]"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    Nome completo
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="O seu nome"
                    className="mt-2 w-full rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 text-sm text-[#0c0f14] placeholder:text-[#8f9299] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:placeholder:text-[#6f7480] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  />
                </div>

                <div>
                  <label htmlFor="quote-company" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    Empresa ou projecto <span className="font-normal text-[#787b82] dark:text-[#8d929e]">(opcional)</span>
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nome da empresa"
                    className="mt-2 w-full rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 text-sm text-[#0c0f14] placeholder:text-[#8f9299] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:placeholder:text-[#6f7480] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  />
                </div>

                <div>
                  <label htmlFor="quote-service" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    Serviço pretendido
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 text-sm text-[#0c0f14] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-whatsapp" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    O seu WhatsApp
                  </label>
                  <input
                    id="quote-whatsapp"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="84 000 0000"
                    className="mt-2 w-full rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 font-mono text-sm tabular-nums text-[#0c0f14] placeholder:font-sans placeholder:text-[#8f9299] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:placeholder:text-[#6f7480] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  />
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-payment" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    Pagamento preferido
                  </label>
                  <select
                    id="quote-payment"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 text-sm text-[#0c0f14] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  >
                    {PAYMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quote-notes" className="block text-xs font-semibold text-[#262930] dark:text-[#d5d8de]">
                    Breve descrição <span className="font-normal text-[#787b82] dark:text-[#8d929e]">(opcional)</span>
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Conte-nos em poucas linhas o que o seu negócio precisa..."
                    className="mt-2 w-full resize-none rounded-lg border border-[#dfdcd7] bg-[#f4f3f1]/60 px-4 py-3 text-sm text-[#0c0f14] placeholder:text-[#8f9299] transition-colors focus:border-[#102f6d] focus:bg-white focus:outline-none dark:border-[#2a3140] dark:bg-[#0f131b] dark:text-[#f2f0ec] dark:placeholder:text-[#6f7480] dark:focus:border-[#5b8ef7] dark:focus:bg-[#0a0d12]"
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 text-xs font-medium text-red-700 dark:text-red-400">
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#102f6d] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0c0f14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2] dark:focus-visible:outline-[#5b8ef7]"
                >
                  Enviar pedido pelo WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <span className="text-xs text-[#6c6f77] dark:text-[#8d929e]">
                  Resposta habitual no mesmo dia útil.
                </span>
              </div>

              {submittedUrl && (
                <div
                  role="status"
                  className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#102f6d]/25 bg-[#102f6d]/[0.04] px-4 py-3.5 text-xs text-[#0c0f14] dark:border-[#5b8ef7]/40 dark:bg-[#5b8ef7]/10 dark:text-[#f2f0ec]"
                >
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-[#102f6d] dark:text-[#7aa6ff]" />
                    Pedido preparado para o WhatsApp.
                  </span>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#102f6d] underline underline-offset-4 dark:text-[#7aa6ff]"
                  >
                    Abrir conversa agora
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
