import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { ReactNode } from 'react'
import useFinePointer from '@/hooks/useFinePointer'

/** O botão segue levemente o cursor (só com mouse e sem reduced-motion). */
export default function MagneticButton({ children, className = '', strength = 0.28 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const active = fine && !reduce
  return (
    <motion.div
      className={`inline-block ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={
        active
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect()
              // desconta o deslocamento atual para não "fugir" do cursor
              const cx = r.left + r.width / 2 - x.get()
              const cy = r.top + r.height / 2 - y.get()
              x.set(Math.max(-14, Math.min(14, (e.clientX - cx) * strength)))
              y.set(Math.max(-10, Math.min(10, (e.clientY - cy) * strength)))
            }
          : undefined
      }
      onMouseLeave={() => { x.set(0); y.set(0) }}
    >
      {children}
    </motion.div>
  )
}
