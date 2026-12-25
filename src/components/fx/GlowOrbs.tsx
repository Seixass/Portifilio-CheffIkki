import { motion, useScroll, useTransform } from 'framer-motion'

const orbs = [
  { cls: '-left-[20vmax] -top-[15vmax] h-[60vmax] w-[60vmax]', color: 'rgba(175,97,44,.30)', speed: -120, delay: '0s' },
  { cls: '-right-[25vmax] top-[40vh] h-[55vmax] w-[55vmax]', color: 'rgba(212,175,55,.14)', speed: -260, delay: '-4s' },
  { cls: 'left-[10vw] top-[110vh] h-[50vmax] w-[50vmax]', color: 'rgba(226,140,60,.16)', speed: -180, delay: '-7s' },
]

/** Esferas difusas de calor (forno / bistrô): gradiente radial barato, pulsação lenta e parallax. */
export default function GlowOrbs() {
  const { scrollY } = useScroll()
  const y0 = useTransform(scrollY, [0, 3000], [0, orbs[0].speed])
  const y1 = useTransform(scrollY, [0, 3000], [0, orbs[1].speed])
  const y2 = useTransform(scrollY, [0, 3000], [0, orbs[2].speed])
  const ys = [y0, y1, y2]
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {orbs.map((o, i) => (
        <motion.div key={i} className={`absolute ${o.cls}`} style={{ y: ys[i] }}>
          <div
            className="h-full w-full animate-orb rounded-full"
            style={{ background: `radial-gradient(circle, ${o.color} 0%, transparent 65%)`, animationDelay: o.delay }}
          />
        </motion.div>
      ))}
    </div>
  )
}
