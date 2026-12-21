import { useCallback, useEffect, useState } from 'react'
import { Expand, Play } from 'lucide-react'
import { Lightbox } from './MemoryGallery'
import memories from '../data/memories'
import config from '../data/config'
import useInView from '../hooks/useInView'
import SmartImage from './SmartImage'
import { originalSrc, webSrc } from '../utils/images'
import { memoryPhotoFor, memoryVideoFor } from '../data/memoryPhotos'

/* ── Contador de tiempo juntos ─────────────────────────────── */
function diffParts(startStr, now) {
  const [y, m, d] = startStr.split('-').map(Number)
  const start = new Date(y, m - 1, d)
  let years = now.getFullYear() - start.getFullYear()
  let months = now.getMonth() - start.getMonth()
  let days = now.getDate() - start.getDate()
  if (days < 0) {
    months -= 1
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate() // días del mes anterior
  }
  if (months < 0) { years -= 1; months += 12 }
  const totalDays = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - start) / 86400000)
  return { years, months, days, totalDays, hours: now.getHours(), minutes: now.getMinutes(), seconds: now.getSeconds() }
}

export function LoveCounter() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const p = diffParts(config.relationshipStart, now)
  const pad = (n) => String(n).padStart(2, '0')
  const [sy, sm, sd] = config.relationshipStart.split('-').map(Number)
  const startLabel = new Date(sy, sm - 1, sd).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })
  const units = [
    [p.years, p.years === 1 ? 'año' : 'años'],
    [p.months, p.months === 1 ? 'mes' : 'meses'],
    [p.days, p.days === 1 ? 'día' : 'días'],
  ]
  return (
    <div className="love-counter">
      <p className="eyebrow">Juntos desde el {startLabel}</p>
      <div className="lc-units">
        {units.map(([n, label]) => (
          <div className="lc-unit" key={label}>
            <span className="lc-num">{n}</span>
            <span className="lc-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="lc-sub">
        <strong>{p.totalDays.toLocaleString('es')}</strong> días contigo · y contando{' '}
        <span className="lc-clock" aria-hidden="true">{pad(p.hours)}:{pad(p.minutes)}:{pad(p.seconds)}</span>
      </p>
    </div>
  )
}

/* ── Ilustraciones de cada recuerdo ─────────────────────────── */
function MemoryArt({ icon }) {
  const common = { viewBox: '0 0 160 110', preserveAspectRatio: 'xMidYMid slice', className: `memory-art memory-art--${icon}`, 'aria-hidden': true }
  switch (icon) {
    case 'beach':
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#DDF1E9" />
          <circle className="ma-sun" cx="118" cy="34" r="16" fill="#f6c768" />
          <path className="ma-wave" d="M0 66 q20 -10 40 0 t40 0 t40 0 t40 0 V110 H0Z" fill="#7cc1c6" />
          <path className="ma-wave ma-wave--2" d="M0 76 q20 -8 40 0 t40 0 t40 0 t40 0 V110 H0Z" fill="#4b9ea8" />
          <path d="M0 92 Q80 80 160 94 V110 H0Z" fill="#f2dfb8" />
          <path d="M46 92 l4 -10 M54 92 l-4 -10" stroke="#A83D43" strokeWidth="2" />
          <path d="M40 92 q10 -4 20 0" fill="#e05a63" />
        </svg>
      )
    case 'kiss':
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#f7e3e1" />
          <path className="ma-heart ma-heart--l" d="M62 78 C40 62 34 50 40 40 A12 12 0 0 1 62 40 A12 12 0 0 1 84 40 C90 50 84 62 62 78Z" fill="#e05a63" />
          <path className="ma-heart ma-heart--r" d="M98 74 C80 61 76 52 80 44 A10 10 0 0 1 98 44 A10 10 0 0 1 116 44 C120 52 116 61 98 74Z" fill="#A83D43" />
          <text x="80" y="100" textAnchor="middle" fontSize="12" fill="#A83D43" fontFamily="Dancing Script, cursive">mua</text>
        </svg>
      )
    case 'malecon':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id="dusk" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#f7b6a0" />
              <stop offset="1" stopColor="#f6dcb8" />
            </linearGradient>
          </defs>
          <rect width="160" height="110" fill="url(#dusk)" />
          <circle cx="80" cy="66" r="18" fill="#f6c768" opacity=".9" />
          <rect y="66" width="160" height="44" fill="#6e8fb0" />
          <path d="M0 84 H160" stroke="#bcd2e6" strokeWidth="1" strokeDasharray="10 8" />
          <rect y="92" width="160" height="18" fill="#c7a984" />
          <path d="M0 92 H160 M0 86 H160" stroke="#5d4637" strokeWidth="2" />
          {[16, 46, 76, 106, 136].map((x) => <path key={x} d={`M${x} 86 V92`} stroke="#5d4637" strokeWidth="2" />)}
          <path d="M128 92 V36" stroke="#285844" strokeWidth="3" />
          <circle className="ma-lamp" cx="128" cy="32" r="6" fill="#ffe7a6" />
        </svg>
      )
    case 'cinema':
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#2a1b2f" />
          <rect x="30" y="16" width="100" height="52" rx="3" fill="#f4ebdd" className="ma-screen" />
          <path d="M16 10 Q30 50 22 100 H6 V10Z M144 10 Q130 50 138 100 H154 V10Z" fill="#A83D43" />
          {[40, 64, 88, 112].map((x) => <circle key={x} cx={x} cy="92" r="8" fill="#1a1020" />)}
          <path d="M70 72 l4 22 h12 l4 -22z" fill="#fff" stroke="#A83D43" strokeWidth="2" />
          <circle cx="74" cy="70" r="4" fill="#fff4c9" />
          <circle cx="80" cy="67" r="4.5" fill="#fff4c9" />
          <circle cx="86" cy="70" r="4" fill="#fff4c9" />
        </svg>
      )
    case 'drawing':
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#F4EBDD" />
          <rect x="22" y="14" width="56" height="80" rx="6" fill="#fff" stroke="#285844" strokeWidth="2" />
          <rect x="84" y="14" width="56" height="80" rx="6" fill="#fff" stroke="#A83D43" strokeWidth="2" />
          <path className="ma-scribble" d="M32 60 q8 -20 16 0 t16 0" fill="none" stroke="#285844" strokeWidth="2.5" strokeLinecap="round" />
          <path className="ma-scribble ma-scribble--2" d="M100 44 l8 12 l8 -12 l8 12" fill="none" stroke="#A83D43" strokeWidth="2.5" strokeLinecap="round" />
          <text x="80" y="58" textAnchor="middle" fontSize="12" fill="#D6B56D" fontWeight="700">vs</text>
          <path d="M60 84 l18 -18 l5 5 l-18 18 l-7 2z" fill="#D6B56D" />
        </svg>
      )
    case 'crazy':
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#DDF1E9" />
          {[[30, 30, '#e05a63'], [124, 26, '#D6B56D'], [52, 82, '#285844'], [112, 80, '#A83D43'], [80, 50, '#D6B56D']].map(([x, y, c], i) => (
            <path key={i} className="ma-spark" style={{ animationDelay: `${i * 0.3}s` }} d={`M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3}Z`} fill={c} />
          ))}
          <path d="M60 60 q20 -40 40 0" fill="none" stroke="#A83D43" strokeWidth="2" strokeDasharray="3 4" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <rect width="160" height="110" fill="#f7e3e1" />
          <path d="M80 86 C56 70 48 56 54 44 A14 14 0 0 1 80 42 A14 14 0 0 1 106 44 C112 56 104 70 80 86Z" fill="#e05a63" />
        </svg>
      )
  }
}

/** Foto que se muestra en la tarjeta n (0-based): la de img/recuerdos/ o la de memories.js. */
function photoOf(item, index) {
  const video = memoryVideoFor(index + 1)
  if (video) return { video, position: item.photoPosition }
  const own = memoryPhotoFor(index + 1)
  if (own) return { src: own, position: item.photoPosition }
  if (item.photo) return { src: webSrc(item.photo, 640), fallback: originalSrc(item.photo), big: webSrc(item.photo, 1600), file: item.photo }
  return null
}

function TimelineItem({ item, index, onOpen }) {
  const [ref, inView] = useInView()
  const side = index % 2 === 0 ? 'left' : 'right'
  const photo = photoOf(item, index)
  return (
    <li ref={ref} className={`tl-item tl-item--${side} ${inView ? 'is-in' : ''}`} style={{ '--i': index }}>
      <span className="tl-dot" aria-hidden="true">❤</span>
      <article className="tl-card">
        {photo ? (
          <button type="button" className="tl-media tl-media--zoom" onClick={() => onOpen(index)} aria-label={`${photo.video ? 'Ver video' : 'Ver foto completa'}: ${item.title}`}>
            {photo.video ? (
              // Vista previa silenciosa en la tarjeta; el video con sonido se abre al tocar.
              <video className="tl-video" src={photo.video} style={{ objectPosition: photo.position || 'center' }} muted loop autoPlay playsInline preload="metadata" />
            ) : (
              <SmartImage src={photo.src} fallback={photo.fallback} alt={item.title} className="tl-photo" style={{ '--pos': photo.position || 'center' }} />
            )}
            <span className="tl-zoom" aria-hidden="true">
              {photo.video ? <><Play size={16} /> Ver video</> : <><Expand size={16} /> Ver foto</>}
            </span>
          </button>
        ) : (
          <div className="tl-media">
            <MemoryArt icon={item.icon} />
          </div>
        )}
        <div className="tl-body">
          <p className="tl-chapter">{item.date || `Recuerdo ${index + 1}`}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      </article>
    </li>
  )
}

export default function Timeline() {
  // Solo los recuerdos con foto entran al visor; se navega entre ellos con las flechas.
  const withPhotos = memories
    .map((m, i) => ({ m, i, p: photoOf(m, i) }))
    .filter((x) => x.p)
  const list = withPhotos.map(({ m, i, p }) => ({
    src: p.big || p.src,
    video: p.video,
    fallback: p.fallback,
    caption: m.title,
    note: m.date || `Recuerdo ${i + 1}`,
  }))
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback((d) => setOpen((o) => (o + d + list.length) % list.length), [list.length])
  const openFor = (memoryIndex) => setOpen(withPhotos.findIndex((x) => x.i === memoryIndex))

  return (
    <>
      <ol className="timeline">
        {memories.map((m, i) => <TimelineItem key={m.title} item={m} index={i} onOpen={openFor} />)}
        <li className="tl-end" aria-hidden="true">
          <span>…y todo lo que nos falta por vivir</span>
        </li>
      </ol>
      {open != null && <Lightbox list={list} index={open} onClose={close} onNav={nav} />}
    </>
  )
}
