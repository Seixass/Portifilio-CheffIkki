import { useEffect, useState } from 'react'
import Logo from '../Logo'
import Button from '../ui/Button'
import AnnouncementBar from './AnnouncementBar'
import { product } from '@/data/product'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="fixed inset-x-0 top-0 z-50">
      <AnnouncementBar />
      <header className={`transition duration-300 ${scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="container-x flex h-16 items-center justify-between sm:h-20">
          <Logo />
          <Button href={product.checkoutUrl} className="!min-h-10 whitespace-nowrap !px-4 !text-sm sm:!px-5">{product.cta}</Button>
        </div>
      </header>
    </div>
  )
}
