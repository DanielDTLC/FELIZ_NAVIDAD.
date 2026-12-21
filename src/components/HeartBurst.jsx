import { useEffect, useState } from 'react'
import useReducedMotion from '../hooks/useReducedMotion'

let burstId = 0

/**
 * Corazones flotantes. Cambia `trigger` (un número) para lanzar una ráfaga.
 * mode="burst" sale desde el centro; mode="rise" sube desde abajo.
 */
export default function HeartBurst({ trigger, count = 14, mode = 'burst', symbols = ['❤', '♥', '✦'] }) {
  const reduced = useReducedMotion()
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    if (!trigger || reduced) return
    const id = ++burstId
    const items = Array.from({ length: count }, (_, i) => ({
      i,
      sym: symbols[i % symbols.length],
      x: mode === 'burst' ? (Math.random() - 0.5) * 320 : Math.random() * 100,
      y: mode === 'burst' ? -(80 + Math.random() * 220) : 0,
      rot: (Math.random() - 0.5) * 60,
      delay: Math.random() * (mode === 'burst' ? 0.25 : 2.2),
      size: 14 + Math.random() * 18,
      dur: mode === 'burst' ? 1.3 + Math.random() * 0.8 : 4 + Math.random() * 3,
      hue: ['#e05a63', '#ff8fa3', '#D6B56D', '#fff1d0'][i % 4],
    }))
    setBursts((b) => [...b, { id, items }])
    const t = setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 7600)
    return () => clearTimeout(t)
  }, [trigger]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`heart-burst heart-burst--${mode}`} aria-hidden="true">
      {bursts.map((b) =>
        b.items.map((h) => (
          <span
            key={`${b.id}-${h.i}`}
            className="hb-item"
            style={{
              '--x': `${h.x}px`, '--y': `${h.y}px`, '--rot': `${h.rot}deg`, '--left': `${h.x}%`,
              animationDelay: `${h.delay}s`, animationDuration: `${h.dur}s`, fontSize: h.size, color: h.hue,
            }}
          >
            {h.sym}
          </span>
        )),
      )}
    </div>
  )
}
