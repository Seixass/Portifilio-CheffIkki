# Landing page — Chef Ikki / Do Forno ao Lucro

React + TypeScript + Tailwind 3 + Framer Motion + Lucide.

## Rodar
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # gera /dist
    npm run preview

## Onde editar
- `src/data/product.ts` — nome do produto, preço, link de checkout, benefícios, vídeo, capa
- `src/data/chef.ts`    — bio, e-mail, Instagram, retrato
- `src/data/faq.ts`     — perguntas e respostas
- `src/styles/index.css` — tokens de cor (variáveis CSS) · `tailwind.config.ts` — fontes e escala
- `public/images/`      — capa e retrato (WebP)

## Pendências
- Logo oficial (hoje é texto "Teoria do Bistrô" em `components/Logo.tsx`)
- Capa vertical/páginas internas do e-book para um mockup mais fiel
- Depoimentos reais (seção ainda não existe, de propósito)
- Domínio final, og:image 1200×630 e política de privacidade
