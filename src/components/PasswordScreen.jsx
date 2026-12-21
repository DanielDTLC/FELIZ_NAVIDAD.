import { useRef, useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import config from '../data/config'
import Snowfall from './Snowfall'
import { StarField, Moon, Hills, House, ChristmasTree, SnowGlobe, LightString, Bird } from './SceneArt'

const normalize = (s) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s/.-]+/g, ' ').trim().toLowerCase()

/**
 * Pantalla de acceso secreto.
 * Nota: es una protección visual del lado del navegador, no una autenticación segura.
 */
export default function PasswordScreen({ onUnlock }) {
  const [value, setValue] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const inputRef = useRef(null)

  const submit = (e) => {
    e.preventDefault()
    if (leaving) return
    const ok = config.passwords.some((p) => normalize(p) === normalize(value) || normalize(p).replace(/ /g, '') === normalize(value).replace(/ /g, ''))
    if (ok) {
      setError('')
      setLeaving(true)
      onUnlock({ fromGesture: true })
      return
    }
    const msgs = config.wrongPasswordMessages
    setError(msgs[attempts % msgs.length])
    setAttempts((a) => a + 1)
    setShake(false)
    requestAnimationFrame(() => requestAnimationFrame(() => setShake(true)))
    inputRef.current?.focus()
  }

  return (
    <div className={`password-screen ${leaving ? 'is-leaving' : ''}`}>
      <div className="ps-sky">
        <StarField count={110} seed={3} />
        <div className="ps-moon"><Moon /></div>
      </div>
      <Hills variant="back" />
      <div className="ps-house"><House /></div>
      <div className="ps-tree ps-tree--1"><ChristmasTree /></div>
      <div className="ps-tree ps-tree--2"><ChristmasTree glow={false} /></div>
      <div className="ps-bird"><Bird /></div>
      <Hills variant="front" />
      <Snowfall density={0.9} />
      <LightString count={16} className="ps-lights" />

      <main className="ps-center">
        <div className="ps-globe" aria-hidden="true"><SnowGlobe /></div>
        <form className={`ps-card ${shake ? 'shake' : ''}`} onSubmit={submit} onAnimationEnd={(e) => { if (e.animationName === 'shake') setShake(false) }} noValidate>
          <div className="ps-card-flap" aria-hidden="true" />
          <p className="eyebrow">Una sorpresa navideña</p>
          <h1 className="ps-title">
            <span>PECYSNOO&apos;S</span>
            <span className="ps-title-script">Christmas</span>
          </h1>
          <p className="ps-welcome">“{config.welcomeMessage}”</p>

          <label htmlFor="secret" className="ps-label">
            <Lock size={14} aria-hidden="true" /> Palabra secreta
          </label>
          <div className="ps-input-wrap">
            <input
              ref={inputRef}
              id="secret"
              type={show ? 'text' : 'password'}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              value={value}
              onChange={(e) => { setValue(e.target.value); if (error) setError('') }}
              aria-invalid={Boolean(error)}
              aria-describedby="secret-help"
              placeholder="••••••••"
            />
            <button type="button" className="ps-eye" onClick={() => setShow((s) => !s)} aria-label={show ? 'Ocultar lo que escribí' : 'Mostrar lo que escribí'}>
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <p id="secret-help" className={`ps-help ${error ? 'is-error' : ''}`} aria-live="polite">
            {error || config.passwordHint}
          </p>

          <button type="submit" className="btn btn-primary ps-submit" disabled={leaving}>
            {config.enterButton}
          </button>
        </form>
      </main>
      <div className="ps-flash" aria-hidden="true" />
    </div>
  )
}
