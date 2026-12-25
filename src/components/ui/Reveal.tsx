import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE } from '@/lib/motion'

interface Props { children: ReactNode; delay?: number; className?: string; y?: number }

/** Fade + slide ao rolar, com curva suave. Use `delay` para escalonar (stagger). */
export default function Reveal({ children, delay = 0, className, y = 28 }: Props) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}
