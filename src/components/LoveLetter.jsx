import { useEffect, useRef, useState } from 'react'
import { RotateCcw, FastForward } from 'lucide-react'
import config from '../data/config'
import useReducedMotion from '../hooks/useReducedMotion'
import HeartBurst from './HeartBurst'

/**
 * Sobre navideño → se abre → sale la hoja → la carta se despliega
 * y cada párrafo aparece con calma.
 */
export default function LoveLetter({ onOpened }) {
  const reduced = useReducedMotion()
  const { letter } = config
  const lines = [letter.greeting, ...letter.paragraphs]
  const [stage, setStage] = useState('closed') // closed | opening | rising | reading
  const [shown, setShown] = useState(0)
  const [burst, setBurst] = useState(0)
  const paperRef = useRef(null)

  const open = () => {
    if (stage !== 'closed') return
    onOpened?.()
    if (reduced) { setStage('reading'); setShown(lines.length + 1); return }
    setStage('opening')
    setTimeout(() => setStage('rising'), 900)
    setTimeout(() => setStage('reading'), 1900)
  }

  // revela párrafo por párrafo
  useEffect(() => {
    if (stage !== 'reading' || shown > lines.length) return
    const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 300 : 1500)
    return () => clearTimeout(t)
  }, [stage, shown, lines.length])

  useEffect(() => {
    if (shown === lines.length + 1) setBurst((b) => b + 1)
  }, [shown, lines.length])

  useEffect(() => {
    if (stage === 'reading') paperRef.current?.focus({ preventScroll: true })
  }, [stage])

  const reset = () => { setStage('closed'); setShown(0) }

  return (
    <div className={`love-letter stage-${stage}`}>
      {stage !== 'reading' && (
        <button type="button" className="ll-envelope" onClick={open} aria-label="Abrir la carta" disabled={stage !== 'closed'}>
          <span className="ll-back" />
          <span className="ll-sheet" />
          <span className="ll-front">
            <span className="ll-to">Para: {config.recipientName}</span>
          </span>
          <span className="ll-flap" />
          <span className="ll-seal" aria-hidden="true">❤</span>
          <span className="ll-holly" aria-hidden="true">
            <i /><i /><b />
          </span>
        </button>
      )}
      {stage === 'closed' && <p className="ll-cta">Toca el sobre para abrir tu carta 💌</p>}

      {stage === 'reading' && (
        <article className="ll-paper" ref={paperRef} tabIndex={-1} aria-label="Carta para ti">
          <HeartBurst trigger={burst} count={18} mode="rise" />
          <span className="ll-paper-stamp" aria-hidden="true">🎄</span>
          {lines.map((l, i) => (
            <p key={i} className={`${i === 0 ? 'll-greeting' : 'll-par'} ${shown > i ? 'is-shown' : ''}`}>{l}</p>
          ))}
          <div className={`ll-sign ${shown > lines.length - 1 ? 'is-shown' : ''}`}>
            <span>{letter.closing}</span>
            <strong>{letter.signature}</strong>
          </div>
          <div className="ll-actions">
            {shown <= lines.length ? (
              <button type="button" className="btn btn-ghost-dark" onClick={() => setShown(lines.length + 1)}>
                <FastForward size={16} aria-hidden="true" /> Mostrar toda la carta
              </button>
            ) : (
              <button type="button" className="btn btn-ghost-dark" onClick={reset}>
                <RotateCcw size={16} aria-hidden="true" /> Guardar la carta en su sobre
              </button>
            )}
          </div>
        </article>
      )}
    </div>
  )
}
