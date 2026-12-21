import { useEffect, useState } from 'react'
import { Lock } from 'lucide-react'
import config from '../data/config'
import Snowfall from './Snowfall'
import { StarField, Moon, Hills, House, ChristmasTree, SnowGlobe, LightString, Bird, GiftBox } from './SceneArt'

export const unlockDate = () => new Date(config.unlock.date)

/** ¿Debe mostrarse la cuenta regresiva ahora mismo? */
export function isLockedUntilChristmas() {
  const { unlock } = config
  if (!unlock?.enabled) return false
  const params = new URLSearchParams(window.location.search)
  if (unlock.previewKey && params.get('preview') === unlock.previewKey) return false
  const target = unlockDate()
  if (Number.isNaN(target.getTime())) return false // fecha mal escrita → no bloquear
  return Date.now() < target.getTime()
}

function remaining(target) {
  const ms = Math.max(0, target.getTime() - Date.now())
  const s = Math.floor(ms / 1000)
  return { ms, days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 }
}

/**
 * Pantalla previa: la página está "envuelta" hasta Navidad.
 * Cuando el contador llega a cero, se abre sola.
 */
export default function ChristmasCountdown({ onUnlocked }) {
  const target = unlockDate()
  const [left, setLeft] = useState(() => remaining(target))
  const [opening, setOpening] = useState(false)
  const [shake, setShake] = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      const r = remaining(target)
      setLeft(r)
      if (r.ms === 0) {
        clearInterval(t)
        setOpening(true)
        setTimeout(onUnlocked, 1600)
      }
    }, 1000)
    return () => clearInterval(t)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const pad = (n) => String(n).padStart(2, '0')
  const units = [
    [left.days, left.days === 1 ? 'día' : 'días'],
    [pad(left.hours), 'horas'],
    [pad(left.minutes), 'min'],
    [pad(left.seconds), 'seg'],
  ]
  const dateLabel = target.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })
  const timeLabel = target.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`password-screen countdown-screen ${opening ? 'is-opening' : ''}`}>
      <div className="ps-sky">
        <StarField count={110} seed={9} />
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
        <button
          type="button"
          className="ps-globe cd-globe"
          onClick={() => { setShake(true); setTimeout(() => setShake(false), 900) }}
          aria-label="Sacudir la bola de nieve"
        >
          <SnowGlobe shaking={shake} />
        </button>
        <section className="ps-card cd-card" aria-live="polite">
          <p className="eyebrow">Una sorpresa navideña</p>
          <h1 className="ps-title">
            <span>PECYSNOO&apos;S</span>
            <span className="ps-title-script">Christmas</span>
          </h1>
          <p className="cd-title">{config.unlock.title}</p>
          <p className="cd-message">{config.unlock.message}</p>

          <div className="cd-units" role="timer" aria-label={`Faltan ${left.days} días, ${left.hours} horas y ${left.minutes} minutos`}>
            {units.map(([n, label]) => (
              <div className="cd-unit" key={label}>
                <span className="cd-num">{n}</span>
                <span className="cd-label">{label}</span>
              </div>
            ))}
          </div>

          <div className="cd-gift" aria-hidden="true">
            <GiftBox color="#A83D43" ribbon="#D6B56D" />
            <span className="cd-lock">{opening ? '❤' : <Lock size={13} />}</span>
          </div>

          <p className="cd-date">
            Se abre el <strong>{dateLabel}</strong> a las <strong>{timeLabel}</strong>
          </p>
          <p className="cd-foot">{opening ? '¡Ya es Navidad! Abriendo tu sorpresa… ✨' : config.unlock.footnote}</p>
        </section>
      </main>
      <div className="ps-flash" aria-hidden="true" />
    </div>
  )
}
