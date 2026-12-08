'use client'

import { useEffect } from 'react'

export function SectionReveal() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (
      !('IntersectionObserver' in window) ||
      !('animate' in Element.prototype)
    )
      return

    const desktop = window.matchMedia('(min-width: 761px)')
    const desktopTargets = document.querySelectorAll('.editorial-home :is(.services,.results,.courses,.contact) > .container')
    const targets = document.querySelectorAll(
      '.benefits-grid, #servicos > .container, .results-heading, .results-copy, .image-carousel--results, .courses .section-heading, .courses-content, .contact .eyebrow, .contact h2, .contact-copy > p, .contact-form, .footer-inner',
    )
    const active = new Set<Animation>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || motion.matches) continue

          observer.unobserve(entry.target)
          const direction = entry.target.closest('#resultados, #contato')
            ? 1
            : -1
          const distance = window.matchMedia('(max-width: 760px)').matches
            ? 6
            : 12
          const services = entry.target.matches('#servicos > .container')
          const offset = `translateX(${services ? -8 : direction * distance}px)`
          // Desktop: one gentle entrance for the whole section content; background stays fixed.
          const editorialDesktop = desktop.matches && entry.target.matches('.editorial-home :is(.services,.results,.courses,.contact) > .container')
          const keyframes = editorialDesktop ? [
            { opacity: .78, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ] : [
            {
              opacity: services ? 0.92 : 0.82,
              transform: offset,
            },
            { opacity: 1, transform: 'translateX(0)' },
          ]
          const animation = entry.target.animate(keyframes, {
            duration: editorialDesktop ? 650 : entry.target.matches('.contact h2') ? 550 : 460,
            delay: entry.target.matches('.contact h2') ? 80 : 0,
            easing: 'cubic-bezier(.22, 1, .36, 1)',
            fill: 'backwards',
          })
          active.add(animation)
          const clear = () => {
            active.delete(animation)
          }
          animation.onfinish = clear
          animation.oncancel = clear
        }
      },
      { threshold: 0.12 },
    )

    function syncMotion() {
      observer.disconnect()
      if (motion.matches) {
        active.forEach((animation) => animation.cancel())
      } else {
        const selected = desktop.matches && desktopTargets.length ? desktopTargets : targets
        selected.forEach((target) => observer.observe(target))
      }
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    desktop.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      desktop.removeEventListener('change', syncMotion)
      observer.disconnect()
      active.forEach((animation) => animation.cancel())
    }
  }, [])

  return null
}
