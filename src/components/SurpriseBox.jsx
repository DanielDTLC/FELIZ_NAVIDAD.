import { useEffect, useRef, useState } from 'react'
import { Check, Lock, RotateCcw } from 'lucide-react'
import { loveReasons } from '../data/surprises'
import useReducedMotion from '../hooks/useReducedMotion'
import HeartBurst from './HeartBurst'
import { GiftBox } from './SceneArt'

/* ── Tarjeta que aparece al abrir una sorpresa ─────────────── */
function Note({ title, message, onReplay, replayLabel = 'Cerrar' }) {
  return (
    <div className="sb-note" role="status">
      <p className="sb-note-title">{title}</p>
      <p className="sb-note-text">{message}</p>
      <button type="button" className="sb-note-replay" onClick={onReplay}>
        <RotateCcw size={14} aria-hidden="true" /> {replayLabel}
      </button>
    </div>
  )
}

/* ── Raspa la nieve: canvas que se borra con el dedo ───────── */
function ScratchCard({ message, onDone, done }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const doneRef = useRef(done)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const paint = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      const g = ctx.createLinearGradient(0, 0, width, height)
      g.addColorStop(0, '#f6f9ff')
      g.addColorStop(1, '#d9e4f5')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)
      for (let i = 0; i < 70; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.5 + Math.random() * 0.5})`
        ctx.beginPath()
        ctx.arc(Math.random() * width, Math.random() * height, 1 + Math.random() * 3, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.fillStyle = '#7b8db0'
      ctx.font = '600 15px Nunito, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('❄ raspa aquí ❄', width / 2, height / 2 + 5)
    }
    paint()
    doneRef.current = false
  }, [])

  const scratch = (e) => {
    if (!drawing.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const r = canvas.getBoundingClientRect()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 20, 0, Math.PI * 2)
    ctx.fill()
  }

  const check = () => {
    drawing.current = false
    if (doneRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++
    if (clear / (data.length / 64) > 0.45) {
      doneRef.current = true
      canvas.classList.add('is-cleared')
      onDone()
    }
  }

  return (
    <div className="scratch">
      <p className="scratch-msg">{message}</p>
      <canvas
        ref={canvasRef}
        className="scratch-canvas"
        aria-label="Capa de nieve: desliza para raspar y descubrir el mensaje"
        role="img"
        onPointerDown={(e) => { drawing.current = true; try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* sin captura */ } scratch(e) }}
        onPointerMove={scratch}
        onPointerUp={check}
        onPointerCancel={check}
      />
      <button type="button" className="scratch-skip" onClick={() => { canvasRef.current.classList.add('is-cleared'); doneRef.current = true; onDone() }}>
        Derretir la nieve
      </button>
    </div>
  )
}

/* ── Sorpresa individual ───────────────────────────────────── */
export default function SurpriseBox({ surprise, discovered, onOpen, secretsFound = 0 }) {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [burst, setBurst] = useState(0)
  const [reason, setReason] = useState(null)
  const [wiggle, setWiggle] = useState(false)
  const reasonIdx = useRef(Math.floor(Math.random() * loveReasons.length))

  const { type, title, message, label, hint } = surprise
  const locked = type === 'locked' && secretsFound < (surprise.requiredSecrets || 0)

  const reveal = (delay = 700) => {
    if (busy) return
    setBusy(true)
    setTimeout(() => {
      setOpen(true)
      setBusy(false)
      setBurst((b) => b + 1)
      onOpen(surprise.id)
    }, reduced ? 0 : delay)
  }

  const shakeJar = () => {
    if (busy) return
    setBusy(true)
    setReason(null)
    setTimeout(() => {
      reasonIdx.current = (reasonIdx.current + 1) % loveReasons.length
      setReason(loveReasons[reasonIdx.current])
      setBusy(false)
      setBurst((b) => b + 1)
      onOpen(surprise.id)
    }, reduced ? 0 : 750)
  }

  const tryChest = () => {
    if (locked) {
      setWiggle(true)
      setTimeout(() => setWiggle(false), 600)
      return
    }
    reveal(900)
  }

  const reset = () => { setOpen(false); setReason(null) }

  let object
  switch (type) {
    case 'gift':
      object = (
        <button type="button" className={`sb-object sb-gift ${busy || open ? 'is-opening' : ''}`} onClick={() => reveal(750)} aria-label="Abrir el regalo">
          <GiftBox color="#A83D43" ribbon="#D6B56D" />
        </button>
      )
      break
    case 'envelope':
      object = (
        <button type="button" className={`sb-object sb-envelope ${busy || open ? 'is-opening' : ''}`} onClick={() => reveal(800)} aria-label="Abrir el sobre secreto">
          <span className="env-back" />
          <span className="env-paper">♥</span>
          <span className="env-front" />
          <span className="env-flap" />
          <span className="env-seal">❤</span>
        </button>
      )
      break
    case 'ornament':
      object = (
        <button type="button" className={`sb-object sb-ornament ${busy ? 'is-spinning' : ''} ${open ? 'is-open' : ''}`} onClick={() => reveal(1100)} aria-label="Hacer girar la esfera mágica">
          <span className="orn-string" />
          <span className="orn-cap" />
          <span className="orn-ball">
            <span className="orn-band" />
            <span className="orn-shine" />
          </span>
        </button>
      )
      break
    case 'jar':
      object = (
        <button type="button" className={`sb-object sb-jar ${busy ? 'is-shaking' : ''}`} onClick={shakeJar} aria-label="Sacudir el frasco de razones">
          <span className="jar-lid" />
          <span className="jar-body">
            {Array.from({ length: 9 }, (_, i) => <i key={i} style={{ '--k': i, left: 8 + ((i * 37) % 74) }} />)}
          </span>
          <span className="jar-label">razones</span>
        </button>
      )
      break
    case 'locked':
      object = (
        <button
          type="button"
          className={`sb-object sb-chest ${locked ? 'is-locked' : 'is-unlocked'} ${wiggle ? 'is-wiggling' : ''} ${busy || open ? 'is-opening' : ''}`}
          onClick={tryChest}
          aria-label={locked ? `Cofre cerrado: llevas ${secretsFound} de ${surprise.requiredSecrets} secretos` : 'Abrir el cofre'}
        >
          <span className="chest-glow" />
          <span className="chest-lid" />
          <span className="chest-body" />
          <span className="chest-lock">{locked ? <Lock size={14} /> : '❤'}</span>
        </button>
      )
      break
    default:
      object = null
  }

  return (
    <article className={`surprise-tile surprise-tile--${type} ${open ? 'is-open' : ''}`}>
      <HeartBurst trigger={burst} count={10} />
      <header className="sb-head">
        <h3>{label}</h3>
        {discovered && (
          <span className="sb-badge"><Check size={12} aria-hidden="true" /> descubierto</span>
        )}
      </header>

      <div className="sb-stage">
        {type === 'scratch' ? (
          <ScratchCard message={message} done={discovered} onDone={() => { setBurst((b) => b + 1); onOpen(surprise.id) }} />
        ) : (
          object
        )}
        {type === 'jar' && reason && (
          <div className="jar-paper" role="status" key={reason}>
            <span>{reason}</span>
          </div>
        )}
        {open && type !== 'jar' && <Note title={title} message={message} onReplay={reset} replayLabel="Volver a cerrar" />}
      </div>

      <p className="sb-hint">
        {type === 'locked' && locked
          ? `${hint} · llevas ${secretsFound}/${surprise.requiredSecrets}`
          : type === 'jar' && reason
            ? 'Sacúdelo otra vez para otra razón'
            : hint}
      </p>
    </article>
  )
}
