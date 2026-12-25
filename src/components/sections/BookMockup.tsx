import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import useFinePointer from '@/hooks/useFinePointer'
import { product } from '@/data/product'

/**
 * Mockup 3D do e-book (CSS puro) com tilt em perspectiva:
 * - mouse: gira acompanhando o cursor e o brilho segue a luz;
 * - toque: gira suavemente conforme a rolagem;
 * - reduced-motion: parado.
 */
export default function BookMockup({ size = 'lg' }: { size?: 'lg' | 'sm' }) {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const ref = useRef<HTMLDivElement>(null)

  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 110, damping: 15 })
  const sy = useSpring(my, { stiffness: 110, damping: 15 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  const mouseY = useTransform(sx, [-0.5, 0.5], [-36, -10])
  const mouseX = useTransform(sy, [-0.5, 0.5], [16, -6])
  const scrollRotY = useTransform(scrollYProgress, [0, 1], [-34, -12])
  const rotateY = reduce ? -22 : fine ? mouseY : scrollRotY
  const rotateX = reduce || !fine ? 5 : mouseX

  const gx = useTransform(sx, [-0.5, 0.5], ['15%', '85%'])
  const gy = useTransform(sy, [-0.5, 0.5], ['10%', '90%'])
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,.3), transparent 55%)`

  useEffect(() => {
    if (!fine || reduce) return
    const on = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', on, { passive: true })
    return () => window.removeEventListener('mousemove', on)
  }, [fine, reduce, mx, my])

  const dim = size === 'lg' ? 'w-[min(78vw,22rem)] sm:w-[26rem]' : 'w-56'
  return (
    <div ref={ref} className="relative mx-auto flex justify-center">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel opacity-30 blur-[90px]" />
      {/* a perspectiva fica no pai direto do elemento rotacionado */}
      <div className={`relative ${dim} ${reduce ? '' : 'animate-floatY'}`} style={{ perspective: '1400px' }}>
        <motion.div className="relative aspect-square w-full" style={{ transformStyle: 'preserve-3d', rotateY, rotateX }}>
          <img
            src={product.cover.small}
            alt={product.cover.alt}
            width={560}
            height={560}
            fetchPriority={size === 'lg' ? 'high' : 'auto'}
            className="absolute inset-0 h-full w-full rounded-r-md rounded-l-sm object-cover shadow-soft ring-1 ring-white/10"
          />
          <div aria-hidden className="absolute inset-y-0 left-0 w-4 rounded-l-sm bg-gradient-to-r from-black/70 to-transparent" />
          <div
            aria-hidden
            className="absolute inset-y-[1.5%] right-0 w-6 origin-right rounded-r-sm"
            style={{ transform: 'rotateY(90deg) translateX(0.75rem)', background: 'repeating-linear-gradient(90deg,#f5f2ea 0 2px,#cfc9b8 2px 3px)' }}
          />
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-r-md mix-blend-soft-light" style={{ backgroundImage: glare }} />
        </motion.div>
      </div>
      <div aria-hidden className="absolute -bottom-8 left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-full bg-black/70 blur-xl" />
    </div>
  )
}
