import { useEffect, useState } from 'react'

export interface Countdown { d: number; h: number; m: number; s: number; expired: boolean }

/** Contagem até uma data FIXA (igual para todos os visitantes). */
export default function useCountdown(endsAt: string): Countdown {
  const end = new Date(endsAt).getTime()
  const calc = (): Countdown => {
    const diff = Math.max(0, end - Date.now())
    return {
      d: Math.floor(diff / 86_400_000),
      h: Math.floor((diff / 3_600_000) % 24),
      m: Math.floor((diff / 60_000) % 60),
      s: Math.floor((diff / 1000) % 60),
      expired: diff === 0,
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    if (t.expired) return
    const id = window.setInterval(() => setT(calc()), 1000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.expired, end])
  return t
}
