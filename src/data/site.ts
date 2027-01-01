import type { MarkStage } from '../components/mark';

export const site = {
  name: 'MOZ FINANCE',
  tagline: 'Consultoria financeira',
  url: 'https://www.mozfinance.co.mz/',
  title: 'MOZ FINANCE | Crédito para funcionários públicos em Moçambique',
  description:
    'Consultoria financeira em Maputo especializada em crédito para funcionários públicos. Acompanhamos o seu pedido do início ao fim, com rapidez, segurança e transparência.',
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
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contacto', href: '#contacto' },
];

export interface Service {
  readonly title: string;
  readonly text: string;
  /** How much of the brand mark is drawn: it completes as the request advances. */
  readonly stage: MarkStage;
}

export const services: readonly Service[] = [
  {
    stage: 'dot',
    title: 'Atendimento próximo',
    text: 'Conte-nos o que precisa. Estamos ao seu lado em cada etapa para esclarecer dúvidas e orientar o processo.',
  },
  {
    stage: 'half',
    title: 'Consultoria especializada',
    text: 'Fazemos uma análise personalizada para encontrar a melhor solução de crédito para o seu perfil.',
  },
  {
    stage: 'ring',
    title: 'Documentação simplificada',
    text: 'Menos papéis, mais agilidade. Prepara a candidatura com o nosso apoio, sem complicações.',
  },
  {
    stage: 'complete',
    title: 'Crédito rápido',
    text: 'Aprovação em poucas horas, com burocracia mínima e acompanhamento personalizado.',
  },
];

export interface Principle {
  readonly title: string;
  readonly text: string;
}

export const principles: readonly Principle[] = [
  {
    title: 'Missão',
    text: 'Descomplicar o acesso ao crédito, com condições justas e um atendimento personalizado.',
  },
  {
    title: 'Segurança garantida',
    text: 'Os processos são transparentes e protegidos. Os seus dados são tratados com o máximo rigor.',
  },
  {
    title: 'Presença em Moçambique',
    text: 'Conhecemos a realidade local e adaptamos as soluções às necessidades dos moçambicanos.',
  },
];
