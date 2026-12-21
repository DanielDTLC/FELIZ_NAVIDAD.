import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * Imagen con estado de carga elegante.
 * Intenta la versión optimizada (src) y, si no existe, la original (fallback).
 * Si ninguna carga, muestra un marcador visual en lugar de una imagen rota.
 */
export default function SmartImage({ src, fallback, alt, className = '', style, onLoad, loading = 'lazy', ...rest }) {
  const [current, setCurrent] = useState(src)
  const [status, setStatus] = useState('loading') // loading | ready | error

  const handleError = () => {
    if (fallback && current !== fallback) setCurrent(fallback)
    else setStatus('error')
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
