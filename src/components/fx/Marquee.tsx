import { Diamond } from 'lucide-react'

/** Faixa infinita. Pausa no hover/foco; com reduced-motion vira lista estática. */
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:flex-wrap motion-reduce:justify-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap font-serif text-xl italic text-ink/90 sm:text-2xl">
          {t}
          <Diamond className="h-3 w-3 text-gold" fill="currentColor" aria-hidden />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group relative overflow-hidden border-y border-line bg-white/[.02] py-5" role="region" aria-label="Destaques do guia">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
        {row(false)}
        <div className="flex motion-reduce:hidden">{row(true)}</div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent sm:w-32" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent sm:w-32" />
    </div>
  )
}
