import { createPortal } from 'react-dom'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { photos as basePhotos, photoCategories } from '../data/photos'
import memories from '../data/memories'
import { memoryPhotoFor, memoryVideoFor } from '../data/memoryPhotos'

// Fotos y videos propios de la línea del tiempo (img/recuerdos/), al inicio del álbum.
const storyItems = memories.flatMap((m, i) => {
  const video = memoryVideoFor(i + 1)
  const src = video ? null : memoryPhotoFor(i + 1)
  if (!video && !src) return []
  return [{ video, src, category: 'historia', caption: m.title, note: m.text, position: m.photoPosition }]
})
const photos = [...storyItems, ...basePhotos]
const itemKey = (p) => p.file || p.video || p.src
import { originalSrc, webSrc } from '../utils/images'
import useInView from '../hooks/useInView'
import SmartImage from './SmartImage'
import { seeded } from './SceneArt'

const TAPES = ['#f2c6c2', '#cfe6dc', '#f1e0b0', '#d8d2ef']

function Polaroid({ photo, index, onOpen }) {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const look = useMemo(() => {
    const r = seeded(index * 97 + 13)
    return { rot: (r() - 0.5) * 7, tape: TAPES[index % TAPES.length], tapeRot: (r() - 0.5) * 14, heart: r() > 0.6 }
  }, [index])
  return (
    <li ref={ref} className={`polaroid-wrap ${inView ? 'is-in' : ''}`} style={{ '--rot': `${look.rot}deg`, '--i': index % 6 }}>
      <button type="button" className="polaroid" onClick={() => onOpen(index)} aria-label={`${photo.video ? 'Ver video' : 'Ampliar foto'}: ${photo.caption}`}>
        <span className="tape" style={{ background: look.tape, transform: `translateX(-50%) rotate(${look.tapeRot}deg)` }} aria-hidden="true" />
        {photo.video ? (
          <div className="polaroid-photo polaroid-photo--video">
            <video src={photo.video} style={{ objectPosition: photo.position || 'center' }} muted loop autoPlay playsInline preload="metadata" />
            <span className="polaroid-play" aria-hidden="true">▶</span>
          </div>
        ) : (
          <SmartImage
            src={photo.src || webSrc(photo.file, 640)}
            fallback={photo.src ? undefined : originalSrc(photo.file)}
            alt={photo.caption}
            className="polaroid-photo"
            style={{ '--pos': photo.position || 'center' }}
          />
        )}
        <span className="polaroid-caption">{photo.caption}</span>
        {look.heart && <span className="polaroid-heart" aria-hidden="true">❤</span>}
      </button>
    </li>
  )
}

const signal = (name) => window.dispatchEvent(new Event(name))

/** Video del visor: pausa la música ambiental mientras suena y la retoma al cerrar o terminar. */
function LightboxVideo({ src, label }) {
  useEffect(() => () => signal('pecysnoo:video-stop'), [])
  return (
    <video
      className="lb-video"
      src={src}
      controls
      autoPlay
      playsInline
      aria-label={label}
      onPlay={() => signal('pecysnoo:video-play')}
      onPause={() => signal('pecysnoo:video-stop')}
      onEnded={() => signal('pecysnoo:video-stop')}
    />
  )
}

// Cada elemento puede traer { file } (foto de img/) o { src, fallback } (URL directa).
const bigSrc = (p) => p.src || webSrc(p.file, 1600)
const bigFallback = (p) => (p.src ? p.fallback : originalSrc(p.file))

export function Lightbox({ list, index, onClose, onNav }) {
  const photo = list[index]
  const closeRef = useRef(null)
  const touch = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
      prev?.focus?.()
    }
  }, [onClose, onNav])

  // precarga la siguiente
  useEffect(() => {
    const next = list[(index + 1) % list.length]
    if (next && !next.video) { const img = new Image(); img.src = bigSrc(next) }
  }, [index, list])

  if (!photo) return null
  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Foto: ${photo.caption}`}
      onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <button ref={closeRef} type="button" className="icon-btn lb-close" onClick={onClose} aria-label="Cerrar foto">
        <X size={22} />
      </button>
      {list.length > 1 && (
        <>
          <button type="button" className="icon-btn lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); onNav(-1) }} aria-label="Foto anterior">
            <ChevronLeft size={26} />
          </button>
          <button type="button" className="icon-btn lb-nav lb-next" onClick={(e) => { e.stopPropagation(); onNav(1) }} aria-label="Foto siguiente">
            <ChevronRight size={26} />
          </button>
        </>
      )}
      <figure key={photo.file || photo.video || photo.src} className="lb-figure" onClick={(e) => e.stopPropagation()}>
        {photo.video ? (
          <LightboxVideo src={photo.video} label={photo.caption} />
        ) : (
          <SmartImage src={bigSrc(photo)} fallback={bigFallback(photo)} alt={photo.caption} className="lb-img" loading="eager" />
        )}
        <figcaption>
          <strong>{photo.caption}</strong>
          {photo.note && <span>{photo.note}</span>}
          <small>{index + 1} / {list.length}</small>
        </figcaption>
      </figure>
    </div>,
    document.body,
  )
}

export default function MemoryGallery() {
  const [filter, setFilter] = useState('todas')
  const [open, setOpen] = useState(null)

  const categories = useMemo(
    () => photoCategories.filter((c) => c.id === 'todas' || photos.some((p) => p.category === c.id)),
    [],
  )
  const list = useMemo(() => (filter === 'todas' ? photos : photos.filter((p) => p.category === filter)), [filter])

  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback((dir) => setOpen((i) => (i == null ? i : (i + dir + list.length) % list.length)), [list.length])

  return (
    <div className="gallery">
      <div className="gallery-filters" role="tablist" aria-label="Momentos">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={filter === c.id}
            className={`chip ${filter === c.id ? 'is-active' : ''}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
            <span className="chip-count">{c.id === 'todas' ? photos.length : photos.filter((p) => p.category === c.id).length}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="gallery-empty">Aún no hay fotos en este momento. ¡Pronto habrá más recuerdos aquí! 📸</p>
      ) : (
        <ul key={filter} className="polaroid-board">
          {list.map((p, i) => <Polaroid key={itemKey(p)} photo={p} index={i} onOpen={setOpen} />)}
        </ul>
      )}

      {open != null && <Lightbox list={list} index={open} onClose={close} onNav={nav} />}
    </div>
  )
}
