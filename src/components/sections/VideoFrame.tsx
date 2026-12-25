import { useState } from 'react'
import { Play } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'
import Reveal from '../ui/Reveal'
import { product } from '@/data/product'

const corner = 'pointer-events-none absolute h-6 w-6 border-gold-hover/80'

/** Moldura "alta tecnologia": borda luminosa girando, marcas de enquadramento e play pulsante. */
export default function VideoFrame() {
  const [on, setOn] = useState(false)
  const { youtubeId, title } = product.video
  return (
    <section aria-labelledby="video-title" className="section-y">
      <div className="container-x">
        <div id="video-title"><SectionTitle eyebrow="Na prática" title="Veja o Chef Ikki em ação" subtitle="Uma receita de cookies para você sentir o estilo do conteúdo." /></div>
        <Reveal className="mx-auto mt-12 max-w-3xl" y={40}>
          <div className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-caramel/20 blur-3xl" />
            <div className="conic-border relative rounded-[1.7rem] p-[2px] shadow-soft">
              <div className="relative rounded-[1.65rem] bg-bg p-2 sm:p-3">
                <div className="relative aspect-video overflow-hidden rounded-[1.1rem] bg-card">
                  {on ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                      title={title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                    />
                  ) : (
                    <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 w-full" aria-label={`Reproduzir vídeo: ${title}`}>
                      <img
                        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                      />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <span aria-hidden className="absolute inset-0 animate-ring rounded-full border border-gold-hover/70" />
                        <span aria-hidden className="absolute inset-0 animate-ring rounded-full border border-gold-hover/50 [animation-delay:1.2s]" />
                        <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gold-gradient text-bg shadow-gold transition duration-300 group-hover:scale-110 sm:h-24 sm:w-24">
                          <Play className="ml-1 h-8 w-8" fill="currentColor" aria-hidden />
                        </span>
                      </span>
                    </button>
                  )}
                  {/* marcas de enquadramento */}
                  <span aria-hidden className={`${corner} left-3 top-3 border-l-2 border-t-2`} />
                  <span aria-hidden className={`${corner} right-3 top-3 border-r-2 border-t-2`} />
                  <span aria-hidden className={`${corner} bottom-3 left-3 border-b-2 border-l-2`} />
                  <span aria-hidden className={`${corner} bottom-3 right-3 border-b-2 border-r-2`} />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
