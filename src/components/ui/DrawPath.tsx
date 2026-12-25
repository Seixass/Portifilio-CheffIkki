import type { SVGProps } from 'react'

interface Props extends Omit<SVGProps<SVGPathElement>, 'ref'> { d: string; drawn: boolean; delay?: number; duration?: number }

/** Traço que se desenha (stroke-dashoffset). `drawn` vem de useInView. */
export default function DrawPath({ d, drawn, delay = 0, duration = 1.1, style, ...rest }: Props) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      style={{
        strokeDashoffset: drawn ? 0 : 1,
        opacity: drawn ? 1 : 0,
        transition: `stroke-dashoffset ${duration}s cubic-bezier(.22,1,.36,1) ${delay}s, opacity .2s ${delay}s`,
        ...style,
      }}
      {...rest}
    />
  )
}
