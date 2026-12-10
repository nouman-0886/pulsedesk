import { useEffect } from 'react'

const SURFACE_SELECTOR = '.pd-card, .pd-surface, .pd-tilt'
const MAX_TILT_DEG = 7

/**
 * One delegated pointer listener drives every interactive surface:
 * - `.pd-card` / `.pd-surface` get a cursor-following spotlight (--mx/--my)
 * - `.pd-tilt` additionally rotates in 3D (--rx/--ry)
 *
 * Using a single listener + requestAnimationFrame keeps this cheap no matter
 * how many cards are on screen. Disabled for touch and reduced-motion users.
 */
export function useSurfaceEffects() {
  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches) return

    let frame = 0
    let active: HTMLElement | null = null
    let lastEvent: PointerEvent | null = null

    const release = (element: HTMLElement) => {
      element.removeAttribute('data-lit')
      element.style.removeProperty('--rx')
      element.style.removeProperty('--ry')
    }

    const update = () => {
      frame = 0
      if (!lastEvent) return

      const target = (lastEvent.target as Element | null)?.closest<HTMLElement>(SURFACE_SELECTOR) ?? null

      if (active && active !== target) release(active)
      active = target
      if (!target) return

      const rect = target.getBoundingClientRect()
      const x = lastEvent.clientX - rect.left
      const y = lastEvent.clientY - rect.top

      target.setAttribute('data-lit', '')
      target.style.setProperty('--mx', `${x}px`)
      target.style.setProperty('--my', `${y}px`)

      if (target.classList.contains('pd-tilt') && !reducedMotion.matches) {
        const px = x / rect.width - 0.5
        const py = y / rect.height - 0.5
        target.style.setProperty('--ry', `${(px * MAX_TILT_DEG * 2).toFixed(2)}deg`)
        target.style.setProperty('--rx', `${(-py * MAX_TILT_DEG * 2).toFixed(2)}deg`)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      lastEvent = event
      if (!frame) frame = requestAnimationFrame(update)
    }

    const onPointerLeave = () => {
      if (active) release(active)
      active = null
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeave)

    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeave)
      if (active) release(active)
    }
  }, [])
}
