import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import HeartBurst from './HeartBurst'

/**
 * Tarjeta tipo cuento que aparece al descubrir algo.
 * Escritorio: tarjeta centrada · Móvil: hoja inferior.
 */
export default function StoryCard({ open, title, message, icon = '✨', onClose, children }) {
  const closeRef = useRef(null)
  const lastFocus = useRef(null)
  const [burst, setBurst] = useState(0)
  const closeCb = useRef(onClose)
  closeCb.current = onClose

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    setBurst((n) => n + 1)
    const t = setTimeout(() => closeRef.current?.focus(), 60)
    const onKey = (e) => { if (e.key === 'Escape') closeCb.current() }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      lastFocus.current?.focus?.()
    }
  }, [open])

  if (!open) return null
  return createPortal(
    <div className="story-card-backdrop" onClick={onClose}>
      <div className="story-card" role="dialog" aria-modal="true" aria-labelledby="story-card-title" onClick={(e) => e.stopPropagation()}>
        <HeartBurst trigger={burst} count={12} />
        <button ref={closeRef} type="button" className="icon-btn story-card-close" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>
        <div className="story-card-icon" aria-hidden="true">{icon}</div>
        <h3 id="story-card-title">{title}</h3>
        <p>{message}</p>
        {children}
        <button type="button" className="btn btn-soft story-card-ok" onClick={onClose}>
          Seguir explorando
        </button>
      </div>
    </div>,
    document.body,
  )
}
