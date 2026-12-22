import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * Imagen con estado de carga elegante.
 * Intenta la versión optimizada (src) y, si no existe, la original (fallback).
 * Si ninguna carga, lo reintenta un par de veces (cortes breves de internet) y
 * solo entonces muestra un marcador visual en lugar de una imagen rota.
 */
const RETRIES = 2
const withRetry = (url, n) => `${url}${url.includes('?') ? '&' : '?'}r=${n}`
export default function SmartImage({ src, fallback, alt, className = '', style, onLoad, loading = 'lazy', ...rest }) {
  const [current, setCurrent] = useState(src)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const tries = useRef(0)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const handleError = () => {
    if (fallback && current !== fallback && !current.includes('r=')) { setCurrent(fallback); return }
    if (tries.current < RETRIES) {
      tries.current += 1
      const base = fallback || src
      timer.current = setTimeout(() => setCurrent(withRetry(base, tries.current)), 1200 * tries.current)
      return
    }
    setStatus('error')
  }

  if (status === 'error') {
    return (
      <div className={`smart-img smart-img--missing ${className}`} style={style} role="img" aria-label={alt}>
        <ImageOff size={22} aria-hidden="true" />
        <span>Foto pendiente</span>
      </div>
    )
  }

  return (
    <div className={`smart-img ${status === 'loading' ? 'is-loading' : 'is-ready'} ${className}`} style={style}>
      <img
        src={current}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={(e) => { setStatus('ready'); onLoad?.(e) }}
        onError={handleError}
        draggable="false"
        {...rest}
      />
    </div>
  )
}
