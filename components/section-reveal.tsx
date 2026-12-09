'use client'

import { useEffect } from 'react'

export function SectionReveal() {
  // Keep the desktop shortcut below the banner and clear of the footer.
  useEffect(() => {
    const button = document.querySelector<HTMLElement>('.floating-whatsapp')
    const hero = document.querySelector<HTMLElement>('.editorial-home .hero')
    const footer = document.querySelector<HTMLElement>('footer')
    if (!button || !hero || !footer) return
    let frame = 0
    const update = () => {
      const bottom = Math.max(12, window.innerHeight - footer.getBoundingClientRect().top + 12)
      button.style.setProperty('--whatsapp-bottom', `${Math.ceil(bottom)}px`)
      button.dataset.obscured = String(hero.getBoundingClientRect().bottom > window.innerHeight - bottom - 54 - 4)
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(hero)
    observer.observe(footer)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [])
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('animate' in Element.prototype)) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobile = window.matchMedia('(max-width: 760px)')
    const desktopGroups = [
      ['.benefits-grid', 0, -1],
      ['#servicos > .container', 0, 1],
      ['#resultados .image-carousel--results', -1, 0],
      ['#resultados .results-copy', 1, 0],
      ['#cursos > .container', 0, 1],
      ['#contato > .container', 0, -1],
      ['.footer-inner', 0, 0],
    ] as const
    const mobileGroups = [
      ['.benefits-grid', 0, -1],
      ['#servicos .section-heading', 0, 1],
      ['#resultados .results-copy', 0, -1],
      ['#cursos > .container', 0, 1],
      ['#contato > .container', 0, -1],
      ['.footer-inner', 0, 0],
    ] as const
    const groups = mobile.matches ? mobileGroups : desktopGroups
    const directions = new Map<Element, readonly [number, number]>()
    for (const [selector, x, y] of groups) {
      document.querySelectorAll(selector).forEach(el => directions.set(el, [x, y]))
    }
    const seen = new Set<Element>()
    const active = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || motion.matches || seen.has(entry.target)) continue
        observer.unobserve(entry.target)
        seen.add(entry.target)
        const [x, y] = directions.get(entry.target) ?? [0, 0]
        const distance = mobile.matches ? 14 : 18
        const animation = entry.target.animate([
          { opacity: mobile.matches ? .78 : .82, transform: `translate(${x * distance}px, ${y * distance}px)` },
          { opacity: 1, transform: 'translate(0, 0)' },
        ], { duration: mobile.matches ? 1050 : 650, easing: mobile.matches ? 'ease-in-out' : 'cubic-bezier(.22, 1, .36, 1)' })
        active.add(animation)
        const clear = () => { active.delete(animation) }
        animation.onfinish = clear
        animation.oncancel = clear
      }
    }, { threshold: .08, rootMargin: '0px 0px -8% 0px' })
    const syncMotion = () => {
      observer.disconnect()
      if (motion.matches) active.forEach(animation => animation.cancel())
      else directions.forEach((_, target) => { if (!seen.has(target)) observer.observe(target) })
    }
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      observer.disconnect()
      active.forEach(animation => animation.cancel())
    }
  }, [])

  return null
}
