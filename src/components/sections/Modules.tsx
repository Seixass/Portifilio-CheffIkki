import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { product } from '@/data/product'
import { EASE } from '@/lib/motion'

export default function Modules() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="conteudo" aria-labelledby="mod-title" className="section-y">
      <div className="container-x max-w-4xl">
        <div id="mod-title"><SectionTitle eyebrow="Sobre o conteúdo" title={product.modulesTitle} subtitle="Tudo o que você precisa para sair da receita e chegar à venda, sem complicação." /></div>
        <ul className="mt-14 space-y-4">
          {product.modules.map(({ icon: Icon, title, text }, i) => {
            const isOpen = open === i
            return (
              <li key={title}>
                <Reveal delay={i * 0.08}>
                  <div data-open={isOpen} className="glass-metal rounded-xl2 transition duration-300 hover:-translate-y-0.5">
                    <h3>
                      <button
                        type="button"
                        id={`mod-btn-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`mod-panel-${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex min-h-[5rem] w-full items-center gap-4 px-5 py-4 text-left sm:gap-6 sm:px-8"
                      >
                        <span className={`font-serif text-4xl font-extrabold tabular-nums transition duration-500 sm:text-5xl ${isOpen ? 'bg-gold-gradient bg-clip-text text-transparent' : 'text-white/15'}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1 font-serif text-xl font-bold sm:text-2xl">{title}</span>
                        <span className="hidden h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold sm:inline-flex"><Icon className="h-5 w-5" aria-hidden /></span>
                        <ChevronDown className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`mod-panel-${i}`}
                          role="region"
                          aria-labelledby={`mod-btn-${i}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-7 text-muted sm:px-8 sm:pl-[7.5rem]">{text}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
