import { Flame } from 'lucide-react'
import useCountdown from '@/hooks/useCountdown'
import { product } from '@/data/product'

const pad = (n: number) => String(n).padStart(2, '0')

export default function AnnouncementBar() {
  const t = useCountdown(product.offer.endsAt)
  const cell = (v: number, l: string) => (
    <span className="flex items-baseline gap-0.5">
      <b className="min-w-[1.6ch] rounded bg-black/40 px-1 text-center font-semibold tabular-nums text-gold-hover">{pad(v)}</b>
      <span className="text-[0.65rem] uppercase text-muted">{l}</span>
    </span>
  )
  return (
    <div className="flex h-10 items-center justify-center gap-3 border-b border-gold/20 bg-gradient-to-r from-[#1a1407] via-[#241b08] to-[#1a1407] px-3 text-xs sm:text-sm">
      {t.expired ? (
        <p className="text-ink/90">{product.offer.afterLabel}</p>
      ) : (
        <>
          <p className="flex items-center gap-1.5 text-ink/90">
            <Flame className="h-3.5 w-3.5 text-gold" aria-hidden />
            <span className="hidden sm:inline">{product.offer.label}</span>
            <span className="sm:hidden">Oferta limitada</span>
          </p>
          <div role="timer" aria-label={`Faltam ${t.d} dias, ${t.h} horas e ${t.m} minutos para o fim da oferta`} className="flex items-center gap-2">
            {cell(t.d, 'd')}{cell(t.h, 'h')}{cell(t.m, 'm')}{cell(t.s, 's')}
          </div>
        </>
      )}
    </div>
  )
}
