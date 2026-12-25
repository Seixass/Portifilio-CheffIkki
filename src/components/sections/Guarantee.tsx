import { useRef } from 'react'
import { useInView } from 'framer-motion'
import DrawPath from '../ui/DrawPath'
import Reveal from '../ui/Reveal'
import { product } from '@/data/product'

/** Selo de segurança: o escudo se desenha por traço ao entrar na tela. */
export default function Guarantee() {
  const g = product.guarantee
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <section aria-labelledby="gar-title" className="section-y">
      <Reveal className="container-x">
        <div className="glass-metal mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-xl2 px-6 py-14 text-center sm:px-12">
          <span ref={ref} className="relative flex h-24 w-24 items-center justify-center">
            <span aria-hidden className="absolute inset-0 animate-ring rounded-full border border-gold/50" />
            <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-gold/[.06]">
              <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="var(--gold-hover)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <DrawPath d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" drawn={inView} delay={0.2} />
                <DrawPath d="m9 12 2 2 4-4" drawn={inView} delay={1.1} duration={0.6} />
              </svg>
            </span>
          </span>
          <p className="text-eyebrow font-semibold uppercase text-gold">Garantia blindada</p>
          <h2 id="gar-title" className="text-h2 font-bold">{g.title}</h2>
          <p className="max-w-md text-muted">{g.text}</p>
        </div>
      </Reveal>
    </section>
  )
}
