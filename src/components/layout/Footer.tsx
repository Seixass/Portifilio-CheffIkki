import { Mail } from 'lucide-react'
import Logo from '../Logo'
import InstagramIcon from '../ui/InstagramIcon'
import GoldDivider from '../ui/GoldDivider'
import Reveal from '../ui/Reveal'
import { chef } from '@/data/chef'

const links = [
  { href: '#conteudo', label: 'Conteúdo' },
  { href: '#chef', label: 'O Chef' },
  { href: '#oferta', label: 'Oferta' },
  { href: '#faq', label: 'Dúvidas' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-14 sm:pb-14">
      <Reveal className="container-x flex flex-col items-center gap-6 text-center">
        <Logo />
        <GoldDivider />
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm text-muted">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="inline-flex min-h-10 items-center hover:text-gold-hover">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
          <li>
            <a href={chef.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-ink/90 hover:text-gold-hover">
              <InstagramIcon className="h-4 w-4" /> {chef.instagramHandle}
            </a>
          </li>
          <li>
            <a href={`mailto:${chef.email}`} className="inline-flex min-h-10 items-center gap-2 text-ink/90 hover:text-gold-hover">
              <Mail className="h-4 w-4" aria-hidden /> {chef.email}
            </a>
          </li>
        </ul>
        <p className="max-w-md text-xs text-muted">
          Pagamento processado com segurança pela Hotmart. © {new Date().getFullYear()} {chef.fullName}. Todos os direitos reservados.
        </p>
      </Reveal>
    </footer>
  )
}
