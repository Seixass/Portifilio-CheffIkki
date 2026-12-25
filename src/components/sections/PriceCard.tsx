import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import MagneticButton from '../fx/MagneticButton'
import BookMockup from './BookMockup'
import { product } from '@/data/product'
import { EASE } from '@/lib/motion'

const fmt = (n: number) => n.toFixed(2).replace('.', ',')

export default function PriceCard() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [val, setVal] = useState<number>(reduce ? product.priceValue : 0)

  // contagem rápida 0 → 4,99 quando o card aparece
  useEffect(() => {
    if (!inView || reduce) { setVal(product.priceValue); return }
    const c = animate(0, product.priceValue, { duration: 1.4, ease: EASE, onUpdate: setVal })
    return () => c.stop()
  }, [inView, reduce])

  return (
    <section id="oferta" aria-labelledby="oferta-title" className="section-y relative overflow-hidden bg-white/[.02]">
      <div className="container-x relative">
        <Reveal className="mx-auto max-w-4xl" y={40}>
          <div className="conic-border rounded-[1.7rem] p-[2px] shadow-soft">
            <div className="grid items-center gap-8 rounded-[1.65rem] bg-card p-8 sm:p-12 md:grid-cols-[.8fr_1.2fr]">
              <div className="hidden md:block"><BookMockup size="sm" /></div>
              <div className="text-center md:text-left">
                <p className="text-eyebrow font-semibold uppercase text-gold">Por apenas</p>
                <h2 id="oferta-title" className="sr-only">Oferta: {product.name}</h2>
                <p ref={ref} className="mt-3 font-serif text-6xl font-extrabold tabular-nums sm:text-7xl" aria-label={product.price}>
                  <span aria-hidden>R$ {fmt(val)}</span>
                </p>
                <p className="mt-2 text-sm text-muted">Valor acessível para começar hoje.</p>
                <ul className="mt-6 space-y-2 text-left text-ink/90">
                  {product.modules.map((b, i) => (
                    <Reveal key={b.title} delay={0.15 + i * 0.1}>
                      <li className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden /> {b.title}
                      </li>
                    </Reveal>
                  ))}
                </ul>
                <MagneticButton className="mt-8 w-full">
                  <Button href={product.checkoutUrl} arrow block>{product.cta}</Button>
                </MagneticButton>
                <p className="mt-4 text-center text-xs uppercase tracking-widest text-muted md:text-left">{product.priceNote}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
