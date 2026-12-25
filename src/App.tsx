import { MotionConfig } from 'framer-motion'
import NoiseOverlay from './components/fx/NoiseOverlay'
import GlowOrbs from './components/fx/GlowOrbs'
import Marquee from './components/fx/Marquee'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import StickyCTA from './components/layout/StickyCTA'
import Hero from './components/sections/Hero'
import Modules from './components/sections/Modules'
import VideoFrame from './components/sections/VideoFrame'
import ChefSection from './components/sections/ChefSection'
import Guarantee from './components/sections/Guarantee'
import PriceCard from './components/sections/PriceCard'
import FAQ from './components/sections/FAQ'
import { product } from './data/product'

export default function App() {
  return (
    // reducedMotion="user": respeita prefers-reduced-motion em todas as animações do Framer Motion
    <MotionConfig reducedMotion="user">
      <GlowOrbs />
      <NoiseOverlay />
      <div className="relative z-10">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2 focus:text-bg">
          Ir para o conteúdo
        </a>
        <Header />
        <main>
          <Hero />
          <Marquee items={product.marquee} />
          <Modules />
          <VideoFrame />
          <ChefSection />
          <PriceCard />
          <Guarantee />
          <FAQ />
        </main>
        <Footer />
        <StickyCTA />
      </div>
    </MotionConfig>
  )
}
