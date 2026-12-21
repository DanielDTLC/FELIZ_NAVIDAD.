import { useEffect, useState } from 'react'
import { House, BookHeart, Images, Gift, Mail, Sparkles, Menu, X, Check } from 'lucide-react'
import sections from '../data/sections'
import config from '../data/config'

const ICONS = { home: House, story: BookHeart, memories: Images, surprises: Sparkles, letter: Mail, final: Gift }

function ProgressRing({ percent }) {
  const r = 17
  const c = 2 * Math.PI * r
  return (
    <div className="progress-ring" role="img" aria-label={`Has explorado el ${percent}% de tu sorpresa`} title={`Has explorado el ${percent}%`}>
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r={r} className="pr-track" />
        <circle cx="21" cy="21" r={r} className="pr-fill" strokeDasharray={c} strokeDashoffset={c - (c * percent) / 100} />
      </svg>
      <span>{percent}<small>%</small></span>
    </div>
  )
}

export default function Navigation({ current, onNavigate, progress }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => { onNavigate(id); setOpen(false) }

  return (
    <>
      <header className="topbar">
        <button type="button" className="brand" onClick={() => go('home')} aria-label="Ir al inicio">
          <span className="brand-star" aria-hidden="true">✦</span>
          <span className="brand-text">Pecysnoo&apos;s <em>Christmas</em></span>
        </button>

        <nav className="nav-desktop" aria-label="Capítulos">
          {sections.map((s) => {
            const Icon = ICONS[s.id]
            const visited = progress.visited.includes(s.id)
            return (
              <button
                key={s.id}
                type="button"
                className={`nav-pill ${current === s.id ? 'is-active' : ''} ${visited ? 'is-visited' : ''}`}
                onClick={() => go(s.id)}
                aria-current={current === s.id ? 'page' : undefined}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{s.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="topbar-right">
          <ProgressRing percent={progress.percent} />
          <button type="button" className="icon-btn nav-burger" onClick={() => setOpen(true)} aria-label="Abrir menú de capítulos" aria-expanded={open}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      {open && (
        <div className="nav-sheet-backdrop" onClick={() => setOpen(false)}>
          <nav className="nav-sheet" aria-label="Capítulos" onClick={(e) => e.stopPropagation()}>
            <div className="nav-sheet-head">
              <div>
                <p className="eyebrow">{config.siteName}</p>
                <p className="nav-sheet-progress">Has descubierto el {progress.percent}% de tu sorpresa</p>
              </div>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Cerrar menú">
                <X size={20} />
              </button>
            </div>
            <div className="nav-sheet-bar" aria-hidden="true"><span style={{ width: `${progress.percent}%` }} /></div>
            <ul>
              {sections.map((s) => {
                const Icon = ICONS[s.id]
                const visited = progress.visited.includes(s.id)
                return (
                  <li key={s.id}>
                    <button type="button" className={`nav-sheet-item ${current === s.id ? 'is-active' : ''}`} onClick={() => go(s.id)} aria-current={current === s.id ? 'page' : undefined}>
                      <span className="nsi-icon"><Icon size={18} aria-hidden="true" /></span>
                      <span className="nsi-text">
                        <small>{s.chapter}</small>
                        {s.label}
                      </span>
                      {visited && <Check size={16} className="nsi-check" aria-label="visitado" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      )}
    </>
  )
}
