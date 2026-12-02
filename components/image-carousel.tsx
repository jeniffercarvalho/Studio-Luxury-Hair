'use client'

import { Children, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function ImageCarousel({ children, label, variant }: { children: React.ReactNode; label: string; variant: 'services' | 'results' }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const count = Children.count(children)

  function itemWidth(track: HTMLDivElement) {
    const firstItem = track.firstElementChild as HTMLElement | null
    return (firstItem?.offsetWidth ?? track.clientWidth) + (Number.parseFloat(getComputedStyle(track).columnGap) || 0)
  }

  function goTo(index: number) {
    const track = trackRef.current
    if (!track) return
    track.scrollTo({ left: index * itemWidth(track), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  function updateActiveIndex() {
    const track = trackRef.current
    if (track) setActiveIndex(Math.min(count - 1, Math.round(track.scrollLeft / itemWidth(track))))
  }

  return <div className={`image-carousel image-carousel--${variant}`}>
    <div className="carousel-track" ref={trackRef} role="region" aria-label={label} tabIndex={0} onScroll={updateActiveIndex}>{children}</div>
    <div className="carousel-controls"><div><button type="button" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label={`Anterior: ${label}`}><ChevronLeft size={22} /></button><button type="button" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex >= count - 1} aria-label={`Próximo: ${label}`}><ChevronRight size={22} /></button></div></div>
    <div className="carousel-dots" aria-label={`Navegação: ${label}`}>{Array.from({ length: count }, (_, index) => <button key={index} type="button" aria-label={`Mostrar imagem ${index + 1} de ${count}: ${label}`} aria-current={activeIndex === index ? 'true' : undefined} onClick={() => goTo(index)}><span /></button>)}</div>
  </div>
}
