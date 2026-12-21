import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EchproLogo } from './EchproLogo';

const NAV_LINKS = [
  { label: 'Demonstrações', href: '#demonstracoes' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'E-mail', href: '#email' },
  { label: 'Preços', href: '#precos' },
  { label: 'Contactos', href: '#contactos' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfdcd7] bg-[#f4f3f1]/92 backdrop-blur-md dark:border-[#242a35] dark:bg-[#0a0d12]/92">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-6 md:h-16 lg:px-10">
        {/* Zone 1: Upgraded ECHPRO geometric logo */}
        <a
          href="#inicio"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102f6d] dark:focus-visible:outline-[#5b8ef7]"
          aria-label="ECHPRO — Início"
        >
          <EchproLogo variant="auto" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4e525b] transition-colors duration-150 hover:text-[#0c0f14] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102f6d] dark:text-[#b9bcc4] dark:hover:text-[#f2f0ec] dark:focus-visible:outline-[#5b8ef7]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contactos"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#102f6d] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0c0f14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:bg-[#1f4ca8] dark:hover:bg-[#2d5ec2] dark:focus-visible:outline-[#5b8ef7]"
          >
            Pedir Orçamento
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6d2cc] text-[#0c0f14] transition-colors hover:bg-white md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102f6d] dark:border-[#2a3140] dark:text-[#f2f0ec] dark:hover:bg-[#141923] dark:focus-visible:outline-[#5b8ef7]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="border-t border-[#dfdcd7] bg-white px-6 py-4 md:hidden dark:border-[#242a35] dark:bg-[#0f131b]"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[#3b3e46] transition-colors hover:text-[#102f6d] dark:text-[#d5d8de] dark:hover:text-[#7aa6ff]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
