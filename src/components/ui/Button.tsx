import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  variant?: 'primary' | 'ghost'
  arrow?: boolean
  block?: boolean
}

const base =
  'group relative inline-flex min-h-[3.25rem] items-center justify-center overflow-hidden rounded-full px-7 text-[0.95rem] font-semibold tracking-wide transition duration-300'
const variants = {
  // Texto #080808 sobre o gradiente dourado: contraste ≥ 5,5:1 mesmo no tom mais escuro.
  primary:
    'bg-gold-gradient text-bg shadow-gold hover:shadow-[0_14px_40px_-8px_rgba(209,174,85,.6)] ' +
    // shimmer: faixa de luz cruzando o botão no hover/foco
    "before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-translate-x-full before:skew-x-[-20deg] before:bg-gradient-to-r before:from-transparent before:via-white/55 before:to-transparent before:content-[''] hover:before:translate-x-[460%] focus-visible:before:translate-x-[460%] before:transition-transform before:duration-[900ms] before:ease-out",
  ghost: 'border border-line text-ink hover:border-gold hover:text-gold-hover',
}

export default function Button({ children, variant = 'primary', arrow, block, className = '', ...rest }: Props) {
  return (
    <a className={`${base} ${variants[variant]} ${block ? 'w-full' : ''} ${className}`} {...rest}>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {arrow && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />}
      </span>
    </a>
  )
}
