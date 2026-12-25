import type { ReactNode } from 'react'

/** Selo com pulsação suave de brilho dourado. */
export default function PulseBadge({ icon, children, delay = 0 }: { icon: ReactNode; children: ReactNode; delay?: number }) {
  return (
    <li
      className="flex animate-pulseGlow items-center gap-2 rounded-full border border-gold/30 bg-gold/[.06] px-4 py-2 text-sm text-ink/90"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className="text-gold">{icon}</span> {children}
    </li>
  )
}
