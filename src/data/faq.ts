import { chef } from './chef'

export interface FaqItem { q: string; a: string }

export const faq: FaqItem[] = [
  {
    q: 'Para quem é esse guia?',
    a: 'Para quem quer vender cookies e doces em casa ou dar os primeiros passos na confeitaria, com receitas testadas, noções de armazenamento e embalagem e um guia básico de precificação.',
  },
  {
    q: 'Como funciona a garantia?',
    a: 'Você tem 7 dias após a compra para pedir o reembolso. O dinheiro volta, sem perguntas.',
  },
  {
    q: 'Como eu acesso o conteúdo?',
    a: 'Depois da confirmação do pagamento, o acesso é liberado por e-mail. Entre na Hotmart, abra "Minha conta" no menu lateral e clique em "Minhas compras". Dá para aproveitar em qualquer dispositivo.',
  },
  {
    q: 'Como faço para comprar?',
    a: 'É só clicar em "Quero meu guia". Você será levado ao checkout seguro da Hotmart para concluir o pagamento.',
  },
  {
    q: 'Tenho uma dúvida. Como falo com o Chef?',
    a: `Escreva para ${chef.email} ou chame no Instagram ${chef.instagramHandle}.`,
  },
]
