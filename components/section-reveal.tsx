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

    const targets = document.querySelectorAll(
      '.benefits-grid, .services .section-heading, .services .image-carousel, .services-cta, .results-heading, .results-copy, .image-carousel--results, .courses .section-heading, .courses-content, .contact .eyebrow, .contact h2, .contact-inner > p, .contact-action, .footer-inner',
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
          const keyframes = [
            {
              opacity: 0.82,
              transform: `translateX(${direction * distance}px)`,
            },
            { opacity: 1, transform: 'translateX(0)' },
          ]
          const animation = entry.target.animate(keyframes, {
            duration: entry.target.matches('.contact h2') ? 550 : 460,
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
        targets.forEach((target) => observer.observe(target))
      }
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      observer.disconnect()
      active.forEach((animation) => animation.cancel())
    }
  }, [])

  return null
}
