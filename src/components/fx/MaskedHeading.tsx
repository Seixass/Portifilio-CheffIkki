import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '@/lib/motion'

export interface Line { text: string; className?: string }

/** Título revelado linha a linha, subindo de dentro de uma máscara. */
export default function MaskedHeading({ lines, id, className = '', delay = 0 }: { lines: Line[]; id?: string; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <h1 id={id} className={className} aria-label={lines.map((l) => l.text).join(' ')}>
      {lines.map((l, i) => (
        <span key={l.text} aria-hidden className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <motion.span
            className={`block ${l.className ?? ''}`}
            initial={reduce ? false : { y: '115%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: delay + i * 0.14, ease: EASE }}
          >
            {l.text}
          </motion.span>
        </span>
      ))}
    </h1>
  )
}
