import type { LucideIcon } from 'lucide-react'
import { Calculator, Cookie, Package, Snowflake } from 'lucide-react'

export interface Module {
  icon: LucideIcon
  title: string
  text: string
}

export const product = {
  brand: 'Teoria do Bistrô', // sem logo: exibido como texto
  name: 'Do Forno ao Lucro', // nome oficial (igual ao da capa)
  tagline: 'Cookies que vendem',
  subheadline:
    'O guia completo para uma confeitaria de sucesso: receitas testadas, armazenamento, embalagem e precificação. Transforme quilos de farinha em faturamento real.',
  price: 'R$ 4,99',
  priceValue: 4.99,
  priceNote: 'Pagamento 100% seguro com acesso imediato',
  checkoutUrl: 'https://pay.hotmart.com/R105456129D?off=q2l2nb2v&hotfeature=51',
  cta: 'Quero meu guia',

  /**
   * Oferta com prazo. ATENÇÃO: a data é FIXA para todos os visitantes.
   * Só mantenha o cronômetro se a oferta na Hotmart realmente acabar nessa data;
   * passada a data, a barra perde o cronômetro automaticamente.
   */
  offer: {
    endsAt: '2027-01-24T23:59:59-03:00',
    label: 'Oferta por tempo limitado',
    afterLabel: 'Acesso imediato · Garantia de 7 dias',
  },

  guarantee: {
    days: 7,
    title: 'Garantia incondicional de 7 dias',
    text: 'Seu dinheiro de volta, sem perguntas, em até 7 dias após a compra.',
  },
  trust: ['Garantia de 7 dias', 'Acesso imediato', 'Pagamento seguro'],
  marquee: [
    'Receitas testadas',
    'Armazenamento e congelamento',
    'Embalagem',
    'Precificação',
    'Garantia de 7 dias',
    'Acesso imediato',
  ],
  cover: {
    src: '/images/capa-ebook.webp',
    small: '/images/capa-ebook-560.webp',
    alt: 'Capa do e-book Do Forno ao Lucro, com um cookie de chocolate e a marca Teoria do Bistrô',
  },
  video: { youtubeId: 'cgTGVeFEhL0', title: 'Receita de cookies com o Chef Ikki' },

  // [EDITAR] Módulos = os 4 temas confirmados na página original. Trocar pelo sumário real quando houver.
  modulesTitle: 'O que você vai encontrar',
  modules: <Module[]>[
    { icon: Cookie, title: 'Receitas testadas', text: 'Receitas testadas para produção em grande volume, prontas para virar rotina na sua cozinha.' },
    { icon: Snowflake, title: 'Armazenamento e congelamento', text: 'Como guardar e congelar para manter sabor e textura até o produto chegar ao cliente.' },
    { icon: Package, title: 'Embalagem', text: 'Sugestões de embalagem para apresentar o seu produto com cuidado.' },
    { icon: Calculator, title: 'Precificação', text: 'Um guia básico para calcular o preço e não vender no prejuízo.' },
  ],
}
