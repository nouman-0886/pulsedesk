import { memo } from 'react'

/**
 * Soft aurora lighting behind the whole app. Pure CSS (radial gradients that
 * drift with GPU-composited transforms), so it costs almost nothing.
 */
export const AmbientBackground = memo(function AmbientBackground() {
  return (
    <div className="pd-ambient" aria-hidden="true">
      <div className="pd-ambient__blob pd-ambient__blob--1" />
      <div className="pd-ambient__blob pd-ambient__blob--2" />
      <div className="pd-ambient__blob pd-ambient__blob--3" />
      <div className="pd-ambient__grid" />
      <div className="pd-ambient__noise" />
    </div>
  )
})
