import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { faq } from '@/data/faq'
import { EASE } from '@/lib/motion'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-x max-w-3xl">
        <div id="faq-title"><SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" /></div>
        <Reveal className="mt-12 border-t border-line">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q} className="relative border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-[4rem] w-full items-center justify-between gap-4 py-4 text-left font-sans text-lg font-semibold transition hover:text-gold-hover"
                  >
                    {item.q}
                    <Plus className={`h-5 w-5 shrink-0 text-gold transition-transform duration-500 ${isOpen ? 'rotate-[135deg]' : ''}`} aria-hidden />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      role="region"
                      aria-labelledby={`faq-btn-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-muted">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {/* linha dourada que preenche embaixo do item aberto */}
                <motion.span
                  aria-hidden
                  className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-gold-gradient"
                  initial={false}
                  animate={{ scaleX: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                />
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
