import { useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import config from '../data/config'
import { dedicationParagraphs, showClosingLine } from '../data/dedication'
import useReducedMotion from '../hooks/useReducedMotion'
import Snowfall from './Snowfall'
import HeartBurst from './HeartBurst'
import { StarField, SnowGlobe, Bird, LightString } from './SceneArt'

/** Explosión de partículas doradas en canvas. */
function GoldBurst({ active }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!active || reduced) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const { width: w, height: h } = canvas.getBoundingClientRect()
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const cx = w / 2
    const cy = h * 0.55
    const colors = ['#ffe9a8', '#D6B56D', '#fff6dc', '#ff8fa3', '#f7d774']
    const parts = Array.from({ length: w < 600 ? 120 : 200 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3
      const v = 3 + Math.random() * 9
      return { x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + Math.random() * 3, life: 1, c: colors[(Math.random() * colors.length) | 0], heart: Math.random() < 0.18 }
    })
    let raf
    const step = () => {
      ctx.clearRect(0, 0, w, h)
      let alive = 0
      for (const p of parts) {
        if (p.life <= 0) continue
        alive++
        p.vy += 0.12
        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx
        p.y += p.vy
        p.life -= 0.009
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.c
        if (p.heart) {
          ctx.font = `${10 + p.r * 4}px serif`
          ctx.fillText('❤', p.x, p.y)
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      if (alive) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [active, reduced])
  return <canvas ref={ref} className="gold-burst" aria-hidden="true" />
}

export default function FinalGift({ onOpened }) {
  const reduced = useReducedMotion()
  const { finalGift } = config
  const [stage, setStage] = useState('idle') // idle | opening | open
  const [hearts, setHearts] = useState(0)

  const open = () => {
    if (stage !== 'idle') return
    onOpened?.()
    setStage('opening')
    setTimeout(() => { setStage('open'); setHearts((h) => h + 1) }, reduced ? 0 : 1300)
  }

  useEffect(() => {
    if (stage !== 'open' || reduced) return
    const t = setInterval(() => setHearts((h) => h + 1), 5200)
    return () => clearInterval(t)
  }, [stage, reduced])

  return (
    <div className={`final-gift stage-${stage}`}>
      <StarField count={140} seed={21} />
      <LightString count={14} className="fg-lights" />
      <div className="fg-aurora" aria-hidden="true" />
      <Snowfall density={1.1} />
      <GoldBurst active={stage !== 'idle'} />
      <HeartBurst trigger={hearts} count={22} mode="rise" />

      <div className="fg-content">
        <p className="eyebrow eyebrow--gold">Capítulo VI · El último regalo</p>

        {stage === 'idle' && <h2 className="fg-intro">{finalGift.intro}</h2>}

        <div className="fg-scene">
          <div className="fg-globe" aria-hidden="true"><SnowGlobe /></div>

          <div className="fg-box" aria-hidden="true">
            <div className="fg-beam" />
            <div className="fg-lid">
              <span className="fg-lid-ribbon" />
              <span className="fg-bow fg-bow--l" />
              <span className="fg-bow fg-bow--r" />
              <span className="fg-knot" />
            </div>
            <div className="fg-body">
              <span className="fg-ribbon-v" />
              <span className="fg-tag">Para mi Pecysnoo</span>
            </div>
          </div>

          <div className="fg-bird" aria-hidden="true"><Bird /></div>
        </div>

        {stage === 'idle' && (
          <button type="button" className="btn btn-gold fg-open" onClick={open}>
            {finalGift.button}
          </button>
        )}

        {stage === 'open' && (
          <div className="fg-dedication" role="status">
            {dedicationParagraphs.map((d, i) => (
              <p key={i} style={{ animationDelay: `${0.3 + i * 0.9}s` }}>{d}</p>
            ))}
            {showClosingLine && (
              <p className="fg-closing" style={{ animationDelay: `${0.6 + dedicationParagraphs.length * 0.9}s` }}>
                {finalGift.closingLine}
              </p>
            )}
            <button
              type="button"
              className="btn btn-ghost fg-replay"
              style={{ animationDelay: `${1.6 + dedicationParagraphs.length * 0.9}s` }}
              onClick={() => setStage('idle')}
            >
              <RotateCcw size={16} aria-hidden="true" /> Volver a envolver el regalo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
