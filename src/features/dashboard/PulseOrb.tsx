import { useEffect, useRef } from 'react'

type Point = { x: number; y: number; z: number }

const SPHERE_POINTS = 520
const RING_POINTS = 140
const TAU = Math.PI * 2

/** Evenly distributed points on a sphere (Fibonacci lattice). */
function fibonacciSphere(count: number): Point[] {
  const points: Point[] = []
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = golden * i
    points.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius })
  }

  return points
}

function ring(count: number, radius: number, tilt: number): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * TAU
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    return { x, y: z * Math.sin(tilt), z: z * Math.cos(tilt) }
  })
}

/**
 * A live 3D "pulse" globe drawn on a 2D canvas: no WebGL library needed,
 * so it adds ~2 KB instead of ~600 KB. It:
 * - follows the pointer with eased rotation
 * - pauses when scrolled out of view or the tab is hidden
 * - renders a single still frame for reduced-motion users
 */
export function PulseOrb({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sphere = fibonacciSphere(SPHERE_POINTS)
    const rings = [ring(RING_POINTS, 1.42, 1.15), ring(RING_POINTS, 1.7, -0.5)]
    const satellites = [
      { ring: 0, offset: 0, speed: 0.55, color: '#ff9163' },
      { ring: 0, offset: Math.PI, speed: 0.55, color: '#c6ffe3' },
      { ring: 1, offset: 1.2, speed: -0.35, color: '#8d9bff' },
    ]

    let width = 0
    let height = 0
    let frame = 0
    let visible = true
    let pointerX = 0
    let pointerY = 0
    let tiltX = 0
    let tiltY = 0
    const start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      const t = (now - start) / 1000
      tiltX += (pointerY * 0.5 - tiltX) * 0.06
      tiltY += (pointerX * 0.7 - tiltY) * 0.06

      const spin = t * 0.22 + tiltY
      const cosY = Math.cos(spin)
      const sinY = Math.sin(spin)
      const pitch = -0.35 + tiltX
      const cosX = Math.cos(pitch)
      const sinX = Math.sin(pitch)

      const radius = Math.min(width, height) * 0.3
      const cx = width / 2
      const cy = height / 2
      const breathe = 1 + Math.sin(t * 1.6) * 0.015
      const perspective = 3.2

      const project = (p: Point, scale = 1) => {
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.x * sinY + p.z * cosY
        const y2 = p.y * cosX - z1 * sinX
        const z2 = p.y * sinX + z1 * cosX
        const f = perspective / (perspective + z2)
        return {
          x: cx + x1 * radius * scale * f * breathe,
          y: cy + y2 * radius * scale * f * breathe,
          z: z2,
          f,
        }
      }

      context.clearRect(0, 0, width, height)

      // Core glow
      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.5)
      glow.addColorStop(0, 'rgba(62, 240, 161, 0.32)')
      glow.addColorStop(0.45, 'rgba(62, 240, 161, 0.08)')
      glow.addColorStop(1, 'rgba(62, 240, 161, 0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      // Rings (back half drawn first, so the sphere occludes it)
      const drawRings = (front: boolean) => {
        rings.forEach((points) => {
          for (const p of points) {
            const q = project(p)
            if (front !== q.z < 0) continue
            const alpha = front ? 0.55 : 0.16
            context.fillStyle = `rgba(198, 255, 227, ${alpha * q.f})`
            context.fillRect(q.x, q.y, 1.4 * q.f, 1.4 * q.f)
          }
        })
      }

      drawRings(false)

      // Sphere particles, with a travelling "pulse" wave
      for (const p of sphere) {
        const q = project(p)
        const depth = (1 - q.z) / 2
        const wave = Math.max(0, Math.sin(p.y * 6 - t * 2.4)) ** 6
        const size = (0.7 + depth * 1.6 + wave * 1.4) * q.f
        const alpha = 0.18 + depth * 0.7

        if (wave > 0.35) {
          context.fillStyle = `rgba(255, 145, 99, ${alpha})`
        } else {
          const g = Math.round(200 + depth * 55)
          context.fillStyle = `rgba(${Math.round(110 + depth * 90)}, ${g}, ${Math.round(170 + depth * 40)}, ${alpha})`
        }

        context.beginPath()
        context.arc(q.x, q.y, size, 0, TAU)
        context.fill()
      }

      drawRings(true)

      // Satellites with soft halos
      for (const s of satellites) {
        const angle = s.offset + t * s.speed
        const r = s.ring === 0 ? 1.42 : 1.7
        const tilt = s.ring === 0 ? 1.15 : -0.5
        const z0 = Math.sin(angle) * r
        const q = project({ x: Math.cos(angle) * r, y: z0 * Math.sin(tilt), z: z0 * Math.cos(tilt) })
        const halo = context.createRadialGradient(q.x, q.y, 0, q.x, q.y, 14 * q.f)
        halo.addColorStop(0, s.color)
        halo.addColorStop(1, 'rgba(0,0,0,0)')
        context.globalAlpha = q.z < 0 ? 0.95 : 0.35
        context.fillStyle = halo
        context.beginPath()
        context.arc(q.x, q.y, 14 * q.f, 0, TAU)
        context.fill()
        context.fillStyle = '#ffffff'
        context.beginPath()
        context.arc(q.x, q.y, 2.4 * q.f, 0, TAU)
        context.fill()
        context.globalAlpha = 1
      }
    }

    const loop = (now: number) => {
      draw(now)
      if (visible && !document.hidden) frame = requestAnimationFrame(loop)
    }

    const startLoop = () => {
      cancelAnimationFrame(frame)
      if (reduceMotion) {
        draw(start + 2400)
        return
      }
      frame = requestAnimationFrame(loop)
    }

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }

    const onVisibility = () => {
      if (!document.hidden && visible) startLoop()
    }

    const resizeObserver = new ResizeObserver(() => {
      resize()
      if (reduceMotion) draw(start + 2400)
    })
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) startLoop()
    })

    resize()
    resizeObserver.observe(canvas)
    intersectionObserver.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    startLoop()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
