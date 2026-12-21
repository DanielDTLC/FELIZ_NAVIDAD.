import { ArrowRight } from 'lucide-react'
import sections from '../data/sections'
import { LightString } from './SceneArt'

export function SectionHeader({ id, title, subtitle, tone = 'light', lights = true }) {
  const meta = sections.find((s) => s.id === id)
  return (
    <header className={`section-header section-header--${tone}`}>
      {lights && <LightString count={12} className="sh-lights" />}
      <p className="eyebrow">{meta?.chapter}</p>
      <h2>{title || meta?.title}</h2>
      {subtitle && <p className="section-sub">{subtitle}</p>}
      <span className="flourish" aria-hidden="true">❦</span>
    </header>
  )
}

/** Botón para seguir la historia guiada al siguiente capítulo. */
export function NextChapter({ current, onNavigate, tone = 'light' }) {
  const idx = sections.findIndex((s) => s.id === current)
  const next = sections[idx + 1]
  if (!next) return null
  return (
    <div className={`next-chapter next-chapter--${tone}`}>
      <p>Siguiente: <em>{next.chapter}</em></p>
      <button type="button" className="btn btn-primary" onClick={() => onNavigate(next.id)}>
        {next.title} <ArrowRight size={18} aria-hidden="true" />
      </button>
    </div>
  )
}
