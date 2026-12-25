import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../ui/Reveal'
import DrawPath from '../ui/DrawPath'
import { chef } from '@/data/chef'
import { EASE } from '@/lib/motion'

export default function ChefSection() {
  const p = chef.portrait
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const lineIn = useInView(lineRef, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])
  return (
    <section id="chef" aria-labelledby="chef-title" className="section-y bg-white/[.02]">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div ref={ref}>
          <Reveal y={50}>
            <motion.div className="relative mx-auto max-w-md" style={{ y: reduce ? 0 : y }}>
              {/* o fundo do retrato (#070707) é igual ao da página; a máscara dissolve as bordas */}
              <img
                src={p.small}
                srcSet={`${p.small} 700w, ${p.src} 1168w`}
                sizes="(min-width:1024px) 28rem, 90vw"
                width={p.width}
                height={p.height}
                alt={p.alt}
                loading="lazy"
                className="w-full [mask-image:linear-gradient(to_bottom,transparent_0%,#000_14%,#000_62%,transparent_100%),linear-gradient(to_right,transparent,#000_14%,#000_86%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
              />
            </motion.div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="mb-4 text-eyebrow font-semibold uppercase text-gold">{chef.title}</p>
          <h2 id="chef-title" className="text-h2 font-bold">{chef.nickname}</h2>
          <p className="mt-1 text-muted">{chef.fullName}</p>
          {/* linha dourada que se desenha ao rolar */}
          <div ref={lineRef} className="my-6 w-32"><svg viewBox="0 0 120 4" className="h-1 w-full overflow-visible" aria-hidden><DrawPath d="M1 2 H119" drawn={lineIn} delay={0.3} duration={1.2} stroke="var(--gold-primary)" strokeWidth={1.5} strokeLinecap="round" fill="none" /></svg></div>
          <div className="space-y-4 text-ink/90">
            {chef.bio.map((t) => <p key={t}>{t}</p>)}
          </div>
          <ul className="mt-7 flex flex-wrap gap-3">
            {chef.tags.map((t, i) => (
              <motion.li
                key={t}
                className="rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold-hover"
                initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.5 + i * 0.1 }}
              >
                {t}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
