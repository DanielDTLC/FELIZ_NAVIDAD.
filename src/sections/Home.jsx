import { useState } from 'react'
import { ArrowRight, Lightbulb } from 'lucide-react'
import config from '../data/config'
import { worldSecrets, secretHints } from '../data/surprises'
import ChristmasWorld from '../components/ChristmasWorld'

export default function Home({ progress, onNavigate }) {
  const firstTime = progress.visited.length <= 1
  const total = Object.keys(worldSecrets).length
  const count = progress.secrets.filter((s) => s in worldSecrets).length
  const missing = Object.keys(worldSecrets).filter((id) => !progress.secrets.includes(id))
  const [hintIdx, setHintIdx] = useState(null)
  const hintId = hintIdx == null ? null : missing[hintIdx % missing.length]
  const showHintButton = missing.length > 0 && missing.length <= 3
  return (
    <div className="section section-home">
      <ChristmasWorld progress={progress} />
      <aside className="home-welcome">
        <p className="eyebrow eyebrow--gold">Capítulo I</p>
        <h1>
          {firstTime ? 'Bienvenida a tu pueblito navideño,' : 'De vuelta en tu pueblito,'}{' '}
          <span className="script">{config.recipientName}</span>
        </h1>
        <p className="hw-text">Cada cosa que brilla <span aria-hidden="true">✦</span> esconde algo para ti. Explora con calma… y cuando quieras, sigue la historia.</p>
        <div className="hw-meter" aria-live="polite">
          <span className="hw-meter-bar" aria-hidden="true"><i style={{ width: `${(count / total) * 100}%` }} /></span>
          <span>{count === total ? '¡Encontraste todos los secretos! 🎉' : `${count} de ${total} secretos descubiertos`}</span>
        </div>
        {showHintButton && (
          <div className="hw-hint">
            <button
              type="button"
              className="hw-hint-btn"
              onClick={() => setHintIdx((i) => (i == null ? 0 : i + 1))}
            >
              <Lightbulb size={15} aria-hidden="true" />
              {hintId ? (missing.length > 1 ? 'Otra pista' : 'Ver la pista otra vez') : '¿Una pista?'}
            </button>
            {hintId && <p className="hw-hint-text" role="status">{secretHints[hintId] || 'Sigue explorando, algo brilla por ahí ✨'}</p>}
          </div>
        )}
        <button type="button" className="btn btn-primary" onClick={() => onNavigate('story')}>
          {firstTime ? 'Comenzar el recorrido' : 'Seguir la historia'} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </aside>
    </div>
  )
}
