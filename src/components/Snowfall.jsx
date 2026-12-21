import { useEffect, useRef } from 'react'
import useReducedMotion from '../hooks/useReducedMotion'

/**
 * Nieve en canvas con 3 capas de profundidad (velocidades y tamaños distintos).
 * Se pausa cuando la pestaña no está visible y se reduce en móviles.
 */
export default function Snowfall({ density = 1, className = '', color = '255,255,255' }) {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let flakes = []
    let raf = 0
    let last = performance.now()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const makeFlake = (randomY = true) => {
      const layer = Math.random()
      const depth = layer < 0.55 ? 0 : layer < 0.88 ? 1 : 2 // lejos, medio, cerca
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -10,
        r: [0.8, 1.6, 2.8][depth] + Math.random() * [0.7, 1, 1.4][depth],
        vy: [14, 30, 52][depth] + Math.random() * 12,
        drift: Math.random() * Math.PI * 2,
        sway: [6, 12, 20][depth],
        alpha: [0.45, 0.7, 0.9][depth],
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const base = (w * h) / (w < 640 ? 9000 : 7000)
      const count = Math.round(Math.min(220, base) * density * (reduced ? 0.35 : 1))
      flakes = Array.from({ length: count }, () => makeFlake(true))
      if (reduced) draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        ctx.beginPath()
        ctx.fillStyle = `rgba(${color},${f.alpha})`
        ctx.arc(f.x + Math.sin(f.drift) * f.sway, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const step = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      for (const f of flakes) {
        f.y += f.vy * dt
        f.drift += dt * 0.8
        if (f.y > h + 10) Object.assign(f, makeFlake(false))
      }
      draw()
      raf = requestAnimationFrame(step)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) { last = performance.now(); raf = requestAnimationFrame(step) }
    }

    resize()
    if (reduced) draw() // nieve quieta, sin movimiento
    else raf = requestAnimationFrame(step)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [density, reduced, color])

  return <canvas ref={canvasRef} className={`snowfall ${className}`} aria-hidden="true" />
}
