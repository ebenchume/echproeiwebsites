export const WHATSAPP_NUMBER = '258827473434';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_studio_showcase_1796129739885.jpg';

export interface ShowcaseItem {
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  alt: string;
}

export const DEMO_SHOWCASES: ShowcaseItem[] = [
  {
    number: '01',
    title: 'Presença Institucional & Corporativa',
    category: 'Empresas · Clínicas · Consultoria',
    description:
      'Layout limpo com leitura hierárquica, localização na Maxixe ou qualquer província e conversão directa para pedido de proposta.',
    image: '/src/assets/images/demo_institutional_site_1796129739443.jpg',
    alt: 'Demonstração de site institucional moderno num tablet sobre superfície de pedra cinza e couro castanho',
  },
  {
    number: '02',
    title: 'Comércio Electrónico com M-Pesa',
    category: 'Lojas Virtuais · Catálogos Mobile',
    description:
      'Fluxo de compra optimizado para o telemóvel em Moçambique, com pagamento M-Pesa, e-Mola e confirmação imediata de encomenda.',
    image: '/src/assets/images/demo_ecommerce_mpesa_1796129740118.jpg',
    alt: 'Demonstração de loja virtual e checkout móvel em smartphone sobre madeira castanha e pedra cinza',
  },
  {
    number: '03',
    title: 'Arquitectura Web & Performance Edge',
    category: 'Cloudflare Ready · SEO Técnico',
    description:
      'Código leve com carregamento instantâneo na rede global Cloudflare, pensado para abrir depressa mesmo em dados móveis.',
    image: '/src/assets/images/demo_cloud_architecture_1796129740648.jpg',
    alt: 'Estúdio de arquitectura web minimalista com monitor exibindo sistema de grelha tipográfica',
  },
];

export interface WebService {
  number: string;
  title: string;
  description: string;
  scope: string;
}

export const WEB_SERVICES: WebService[] = [
  {
    number: '01',
    title: 'Landing Pages',
    description:
      'Páginas de venda directas para campanhas, lançamentos ou promoção de um serviço específico na Maxixe e noutros distritos.',
    scope: 'Foco em conversão · Botão WhatsApp directo',
  },
  {
    number: '02',
    title: 'Sites Institucionais',
    description:
      'Presença digital sóbria para empresas, clínicas, escritórios e prestadores de serviços apresentarem a sua equipa e portfólio.',
    scope: 'Até 5 páginas · Mapa e formulário',
  },
  {
    number: '03',
    title: 'Lojas Virtuais',
    description:
      'Venda online 24 horas por dia com gestão simples de catálogo, carrinho e pagamentos móveis integrados.',
    scope: 'M-Pesa e e-Mola · Gestão de stock',
  },
  {
    number: '04',
    title: 'Turismo e Restauração',
    description:
      'Galerias leves, ementas digitais e pedidos de reserva pensados para hotéis, lodges e restaurantes de Inhambane.',
    scope: 'Reservas WhatsApp · Menu digital',
  },
  {
    number: '05',
    title: 'Catálogos Online',
    description:
      'Os seus produtos organizados por categoria com pedido imediato no WhatsApp, sem complicações de checkout.',
    scope: 'Leve em dados móveis · Pesquisa rápida',
  },
  {
    number: '06',
    title: 'Portfólios e Blogs',
    description:
      'Espaço editorial limpo para arquitectos, fotógrafos, consultores e criadores de conteúdo em Moçambique.',
    scope: 'Optimizado para Google · Leitura clara',
  },
];

export interface EmailTier {
  title: string;
  description: string;
  example: string;
}

export const EMAIL_TIERS: EmailTier[] = [
  {
    title: 'Executivo Individual',
    description:
      'Para empresários, consultores e profissionais independentes que querem assinar propostas com autoridade.',
    example: 'info@echpro.com · nome@empresa.co.mz',
  },
  {
    title: 'Equipas e Departamentos',
    description:
      'Separe o atendimento, a facturação e a área comercial em caixas de correio dedicadas e organizadas.',
    example: 'geral@ · vendas@ · contas@',
  },
  {
    title: 'Google Workspace e Microsoft 365',
    description:
      'Configuração completa com armazenamento na nuvem, calendário partilhado e acesso no telemóvel ou computador.',
    example: 'SPF, DKIM e DMARC verificados',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  featured?: boolean;
  features: string[];
  formValue: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'inicial',
    name: 'Plano Inicial',
    subtitle: 'Landing Page / One-Page',
    price: '10.000 MT',
    features: [
      'Design minimalista e responsivo',
      'Botão directo para WhatsApp',
      'Formulário de contacto validado',
      'Optimização técnica inicial para Google',
    ],
    formValue: 'Landing Page (a partir de 10.000 MT)',
  },
  {
    id: 'empresarial',
    name: 'Plano Empresarial',
    subtitle: 'Site institucional completo',
    price: '18.000 MT',
    featured: true,
    features: [
      'Até 5 páginas estruturadas',
      'Galeria optimizada para carga rápida',
      'Mapa de localização (Maxixe / MZ)',
      'Ligação com redes sociais e WhatsApp',
    ],
    formValue: 'Site Institucional (a partir de 18.000 MT)',
  },
  {
    id: 'loja',
    name: 'Plano Loja Virtual',
    subtitle: 'E-commerce com M-Pesa',
    price: '30.000 MT',
    features: [
      'Catálogo e gestão de produtos',
      'Carrinho de compras intuitivo',
      'Integração com M-Pesa e e-Mola',
      'Painel simples de encomendas',
    ],
    formValue: 'Loja Virtual com M-Pesa (a partir de 30.000 MT)',
  },
];

export const PAYMENT_METHODS = ['M-Pesa', 'e-Mola', 'mKesh', 'Transferência BCI'];

export const ENGINEERING_TIPS = [
  {
    number: '01',
    title: 'Menos peso, mais clientes em 3G/4G',
    advice:
      'Em Moçambique a maioria acede pelo telemóvel com dados limitados. Mantenha o pacote inicial leve, comprima imagens em formatos modernos e evite bibliotecas pesadas sem uso real.',
    metric: 'Objectivo: carregamento inicial abaixo de 1.5s',
  },
  {
    number: '02',
    title: 'Cloudflare Edge e HTTPS estrito',
    advice:
      'Publicar ficheiros estáticos na rede Cloudflare coloca o seu website em servidores próximos do utilizador, com SSL automático, cache imutável de activos e protecção contra picos de tráfego.',
    metric: 'Cache imutável + cabeçalhos de segurança HTTP',
  },
  {
    number: '03',
    title: 'SPF, DKIM e DMARC no e-mail corporativo',
    advice:
      'Criar info@echpro.com é apenas metade do trabalho. Sem registos DNS autenticados (SPF, DKIM e DMARC), os seus orçamentos correm o risco de cair directamente na pasta de Spam.',
    metric: 'Entrega verificada na Caixa Principal',
  },
  {
    number: '04',
    title: 'Hierarquia visual antes de efeitos',
    advice:
      'Em mais de 20 anos na web, uma regra nunca mudou: quem visita decide em 4 segundos se confia em si. Título claro, prova visual e um botão único valem mais do que dez animações.',
    metric: 'Clareza de leitura acima da dobra',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Quanto custa um website profissional na Maxixe?',
    answer:
      'Uma Landing Page começa a partir de 10.000 MT. Um site institucional completo a partir de 18.000 MT e uma loja virtual a partir de 30.000 MT. Todos os valores são em Meticais e incluem design responsivo.',
  },
  {
    question: 'Vocês fazem sites com pagamento M-Pesa e e-Mola?',
    answer:
      'Sim. As nossas lojas virtuais integram M-Pesa e e-Mola para que os seus clientes possam pagar directamente a partir do telemóvel, de forma simples e segura.',
  },
  {
    question: 'O e-mail corporativo funciona em todo Moçambique?',
    answer:
      'Sim. Configuramos contas profissionais (ex: info@echpro.com ou geral@suaempresa.co.mz) que funcionam em qualquer ponto de Moçambique e no estrangeiro, no telemóvel e no computador.',
  },
  {
    question: 'O projecto fica pronto para publicar na Cloudflare?',
    answer:
      'Sim. Entregamos o código preparado com cabeçalhos de segurança, regras de cache e encaminhamento SPA para publicação imediata em Cloudflare Pages ou Cloudflare Workers.',
  },
  {
    question: 'Quanto tempo demora a entrega de um website?',
    answer:
      'Uma Landing Page fica pronta em poucos dias úteis após a entrega dos textos e logótipo. Sites institucionais e lojas virtuais demoram entre 1 e 3 semanas.',
  },
];

export interface PromoOffer {
  id: string;
  label: string;
  title: string;
  originalPrice: string;
  promoPrice: string;
  savings: string;
  description: string;
  includes: string[];
  formValue: string;
  featured?: boolean;
}

export const YEAR_END_PROMOS: PromoOffer[] = [
  {
    id: 'promo-arranque',
    label: 'Oferta 01 · Arranque 2027',
    title: 'Landing Page + E-mail Corporativo',
    originalPrice: '13.500 MT',
    promoPrice: '10.000 MT',
    savings: 'Poupa 3.500 MT',
    description:
      'Ideal para começar 2027 com página de vendas leve no telemóvel e endereço profissional autenticado.',
    includes: [
      'Landing Page responsiva e SEO local',
      '1 conta de e-mail @suaempresa.co.mz',
      'Configuração SPF, DKIM e DMARC',
      'Ligação directa para WhatsApp',
    ],
    formValue: 'Promoção Final de Ano — Landing Page + E-mail (10.000 MT)',
  },
  {
    id: 'promo-empresarial',
    label: 'Oferta 02 · -15% até 31 Dez',
    title: 'Site Institucional Empresarial',
    originalPrice: '18.000 MT',
    promoPrice: '15.300 MT',
    savings: 'Poupa 2.700 MT',
    description:
      'Estrutura completa de até 5 páginas com publicação Cloudflare Edge e identidade visual alinhada.',
    includes: [
      'Desconto directo de 15% na adjudicação',
      'Até 5 páginas estruturadas com mapa',
      '2 contas de e-mail no 1.º trimestre',
      'Preparação pronta para Cloudflare Pages',
    ],
    formValue: 'Promoção Final de Ano — Site Institucional (-15%: 15.300 MT)',
    featured: true,
  },
  {
    id: 'promo-loja',
    label: 'Oferta 03 · Bónus Inclusos',
    title: 'Loja Virtual M-Pesa & e-Mola',
    originalPrice: '34.500 MT',
    promoPrice: '30.000 MT',
    savings: 'Bónus de 4.500 MT',
    description:
      'Mantém o valor base da loja online e acrescenta contas corporativas e aceleração de entrega.',
    includes: [
      'Integração M-Pesa e e-Mola incluída',
      '3 contas de e-mail corporativo gratuitas',
      'Optimização inicial de cache Cloudflare',
      'Prioridade de arranque em Janeiro de 2027',
    ],
    formValue: 'Promoção Final de Ano — Loja Virtual + Bónus (30.000 MT)',
  },
];

