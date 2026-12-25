import { product } from '@/data/product'

/** Sem logo oficial: marca em texto. Substituir por <img> quando existir. */
export default function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#topo" className={`inline-flex flex-col leading-none ${className}`} aria-label={`${product.brand}, ir ao topo`}>
      <span className="whitespace-nowrap font-serif text-lg font-bold text-ink sm:text-xl">{product.brand}</span>
      <span className="mt-1 text-[0.6rem] uppercase tracking-[0.3em] text-gold">Chef Ikki</span>
    </a>
  )
}
