import { ShieldCheck, Zap, Lock } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import PulseBadge from '../ui/PulseBadge'
import MagneticButton from '../fx/MagneticButton'
import MaskedHeading from '../fx/MaskedHeading'
import BookMockup from './BookMockup'
import { product } from '@/data/product'

const icons = [<ShieldCheck key="a" className="h-4 w-4" aria-hidden />, <Zap key="b" className="h-4 w-4" aria-hidden />, <Lock key="c" className="h-4 w-4" aria-hidden />]

export default function Hero() {
  return (
    <section id="topo" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.2fr_.8fr]">
        <div className="order-2 lg:order-1">
          <Reveal y={12}>
            <p className="mb-5 text-eyebrow font-semibold uppercase text-gold">E-book · Confeitaria</p>
          </Reveal>
          <MaskedHeading
            id="hero-title"
            delay={0.15}
            className="text-h1 font-extrabold"
            lines={[
              { text: 'Do forno ao lucro.' },
              { text: 'Cookies que vendem.', className: 'font-medium italic text-shimmer' },
            ]}
          />
          <Reveal delay={0.55}>
            <p className="mt-6 max-w-xl text-lg text-muted">{product.subheadline}</p>
          </Reveal>
          <Reveal delay={0.7} className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <MagneticButton className="w-full sm:w-auto">
              <Button href={product.checkoutUrl} arrow block>{product.cta} · {product.price}</Button>
            </MagneticButton>
            <Button href="#conteudo" variant="ghost" className="w-full sm:w-auto">Ver o que está incluso</Button>
          </Reveal>
          <Reveal delay={0.85}>
            <ul className="mt-9 flex flex-wrap gap-3">
              {product.trust.map((t, i) => <PulseBadge key={t} icon={icons[i]} delay={i * 0.6}>{t}</PulseBadge>)}
            </ul>
          </Reveal>
        </div>
        <Reveal className="order-1 lg:order-2" y={50} delay={0.2}>
          <BookMockup />
        </Reveal>
      </div>
    </section>
  )
}
