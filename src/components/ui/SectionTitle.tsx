import Reveal from './Reveal'
import GoldDivider from './GoldDivider'

interface Props { eyebrow?: string; title: string; subtitle?: string; align?: 'center' | 'left' }

export default function SectionTitle({ eyebrow, title, subtitle, align = 'center' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="mb-4 text-eyebrow font-semibold uppercase text-gold">{eyebrow}</p>}
      <h2 className="text-h2 font-bold">{title}</h2>
      <GoldDivider className={`mt-6 ${center ? 'mx-auto' : ''}`} />
      {subtitle && <p className="mt-6 text-muted">{subtitle}</p>}
    </Reveal>
  )
}
