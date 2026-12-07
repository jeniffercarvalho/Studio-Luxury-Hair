'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useState, type CSSProperties } from 'react'

// Fotos e duração: altere esta lista para atualizar o banner.
const SLIDE_DURATION_MS = 6500
const slides = [
  { image: 'hero-luxury-enviado.webp', label: 'Mega hair loiro' },
  {
    image: 'hero-luxury-chocolate.webp',
    label: 'Mega hair castanho chocolate',
  },
  { image: 'hero-luxury-mel.webp', label: 'Mega hair castanho com mechas mel' },
  { image: 'hero-luxury-cacheado.webp', label: 'Mega hair cacheado' },
]

export function HeroCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined

    function sync() {
      window.clearInterval(timer)
      if (!motion.matches && !document.hidden) {
        timer = window.setInterval(
          () => setActive((index) => (index + 1) % slides.length),
          SLIDE_DURATION_MS,
        )
      }
    }

    sync()
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearInterval(timer)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paused])

  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className="hero-image"
            data-active={index === active}
            style={
              {
                '--slide-image': `url('/images/${slide.image}')`,
                '--slide-portrait': `url('/images/${slide.image}')`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div
        className="hero-slide-controls"
        role="group"
        aria-label="Fotos do banner"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={slide.label}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => {
              setActive(index)
              setPaused(true)
            }}
          />
        ))}
        <button
          className="hero-slide-pause"
          type="button"
          aria-label={
            paused ? 'Retomar fotos do banner' : 'Pausar fotos do banner'
          }
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? (
            <Play size={13} aria-hidden="true" />
          ) : (
            <Pause size={13} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  )
}
