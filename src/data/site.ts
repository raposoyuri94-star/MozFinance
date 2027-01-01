import type { MarkStage } from '../components/mark';

export const site = {
  name: 'MOZ FINANCE',
  tagline: 'Consultoria Financeira',
  url: 'https://www.mozfinance.co.mz/',
  domain: 'mozfinance.co.mz',
  title: 'MOZ FINANCE | Consultoria Financeira & Crédito para Funcionários Públicos',
  description:
    'A MOZ FINANCE ajuda funcionários públicos em Moçambique a obter crédito com rapidez, segurança e transparência.',
} as const;

const street = 'Rua Marconi 134 R/C';

export const contact = {
  email: 'geral@mozfinance.co.mz',
  phone: { display: '+258\u00a085\u00a0709\u00a01788', e164: '+258857091788' },
  address: { street, city: 'Maputo', country: 'Moçambique' },
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, Maputo, Moçambique`)}`,
} as const;

export interface NavItem {
  readonly label: string;
  readonly href: `#${string}`;
}

export const navigation: readonly NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Crédito Já', href: '#credito' },
  { label: 'Contacto', href: '#contacto' },
];

export interface TextItem {
  readonly title: string;
  readonly text: string;
}

export const support: readonly TextItem[] = [
  {
    title: 'Atendimento corporativo',
    text: 'Soluções claras, com foco em agilidade e documentação simplificada.',
  },
  { title: 'Segurança', text: 'Processos protegidos e transparentes.' },
  { title: 'Acompanhamento', text: 'Suporte em cada etapa do processo.' },
];

export interface Service extends TextItem {
  /** How much of the brand mark is drawn: it completes as the request advances. */
  readonly stage: MarkStage;
}

/** The four services that follow a credit request from first contact to approval. */
export const services: readonly Service[] = [
  {
    stage: 'dot',
    title: 'Atendimento próximo',
    text: 'Estamos ao seu lado em cada etapa para esclarecer dúvidas e orientar o processo.',
  },
  {
    stage: 'half',
    title: 'Consultoria especializada',
    text: 'Análise personalizada para encontrar a melhor solução de crédito para o seu perfil.',
  },
  {
    stage: 'ring',
    title: 'Documentação simplificada',
    text: 'Menos papéis, mais agilidade. Processo de candidatura descomplicado e com suporte.',
  },
  {
    stage: 'complete',
    title: 'Crédito rápido',
    text: 'Aprovação em poucas horas. Burocracia mínima e acompanhamento personalizado para funcionários públicos.',
  },
];

/** Services that apply to the whole process. */
export const guarantees: readonly TextItem[] = [
  {
    title: 'Segurança garantida',
    text: 'Processos transparentes e protegidos. Dados tratados com máximo rigor.',
  },
  {
    title: 'Presença em Moçambique',
    text: 'Conhecemos a realidade local e adaptamos as soluções às necessidades dos moçambicanos.',
  },
];
