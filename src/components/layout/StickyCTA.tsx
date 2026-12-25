import { useEffect, useState } from 'react'
import Button from '../ui/Button'
import { product } from '@/data/product'

/** Barra de compra fixa só no mobile: aparece após o hero e some quando a oferta está na tela. */
export default function StickyCTA() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const hero = document.getElementById('topo')
    const offer = document.getElementById('oferta')
    if (!hero || !offer) return
    let pastHero = false, offerVisible = false
    const update = () => setShow(pastHero && !offerVisible)
    const a = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update() })
    const b = new IntersectionObserver(([e]) => { offerVisible = e.isIntersecting; update() })
    a.observe(hero); b.observe(offer)
    return () => { a.disconnect(); b.disconnect() }
  }, [])
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur-md transition duration-500 sm:hidden ${show ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-4">
        <div className="leading-tight">
          <p className="text-xs text-muted">Por apenas</p>
          <p className="font-serif text-2xl font-bold">{product.price}</p>
        </div>
        <Button href={product.checkoutUrl} block tabIndex={show ? 0 : -1}>{product.cta}</Button>
      </div>
    </div>
  )
}
