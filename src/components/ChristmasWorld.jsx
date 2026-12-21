import { useCallback, useEffect, useRef, useState } from 'react'
import { worldSecrets, starPhrases } from '../data/surprises'
import useReducedMotion from '../hooks/useReducedMotion'
import Snowfall from './Snowfall'
import StoryCard from './StoryCard'
import { StarField, Moon, Hills, House, ChristmasTree, GiftBox, Bird, Snowman, SnowGlobe, LightString } from './SceneArt'

const ICONS = {
  tree: '🎄', house: '🏡', snoopy: '🐶', bird: '🐤', moon: '🌙', gift1: '🎁', gift2: '🎁', gift3: '🎁',
  lights: '💡', shootingStar: '🌠', snowman: '⛄', star: '⭐',
}

// Lugares donde el pajarito se posa (en % del escenario)
const PERCHES = [
  { x: 58, y: 70, flip: false }, // cerca del árbol
  { x: 30, y: 58, flip: true }, // techo de la casa
  { x: 80, y: 36, flip: false }, // sobre la bola de nieve
  { x: 12, y: 30, flip: true }, // junto al muñeco de nieve
]

/** Botón invisible que envuelve un elemento del escenario y lo hace descubrible. */
function Hotspot({ id, label, found, onClick, className = '', children, style }) {
  return (
    <button
      type="button"
      className={`hotspot ${className} ${found ? 'is-found' : 'is-new'}`}
      onClick={() => onClick(id)}
      aria-label={`${label}${found ? ' (ya descubierto)' : ''}`}
      title={label}
      style={style}
    >
      {children}
      <span className="hs-sparkle" aria-hidden="true">✦</span>
      <span className="hs-label" aria-hidden="true">{label}</span>
    </button>
  )
}

export default function ChristmasWorld({ progress }) {
  const { secrets, findSecret } = progress
  const reduced = useReducedMotion()
  const stageRef = useRef(null)
  const [card, setCard] = useState(null)
  const [shaking, setShaking] = useState(false)
  const [bubble, setBubble] = useState(null) // { who, text }
  const [perch, setPerch] = useState(0)
  const [flying, setFlying] = useState(false)
  const [shooting, setShooting] = useState(false)
  const [lightsMode, setLightsMode] = useState(0)
  const [openGift, setOpenGift] = useState(null)
  const starIdx = useRef(0)

  const reveal = useCallback(
    (id) => {
      const s = worldSecrets[id]
      if (!s) return
      findSecret(id)
      setCard({ ...s, icon: ICONS[id] })
    },
    [findSecret],
  )

  const closeCard = useCallback(() => { setCard(null); setOpenGift(null) }, [])

  // ── Pajarito: vuela de una percha a otra cada cierto tiempo ──
  const flyAway = useCallback(() => {
    setFlying(true)
    setPerch((p) => (p + 1 + Math.floor(Math.random() * (PERCHES.length - 1))) % PERCHES.length)
    setTimeout(() => setFlying(false), 1400)
  }, [])

  useEffect(() => {
    if (reduced) return
    const t = setInterval(flyAway, 9000)
    return () => clearInterval(t)
  }, [reduced, flyAway])

  // ── Estrella fugaz periódica ──
  useEffect(() => {
    if (reduced) { setShooting(true); return }
    let timeout
    const loop = () => {
      setShooting(true)
      timeout = setTimeout(() => {
        setShooting(false)
        timeout = setTimeout(loop, 7000 + Math.random() * 6000)
      }, 4200)
    }
    timeout = setTimeout(loop, 3500)
    return () => clearTimeout(timeout)
  }, [reduced])

  // ── Parallax suave con el puntero (solo escritorio) ──
  useEffect(() => {
    const el = stageRef.current
    if (!el || reduced || !window.matchMedia('(pointer: fine)').matches) return
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
        el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => { el.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [reduced])

  const say = (who, text, ms = 2200) => {
    setBubble({ who, text })
    setTimeout(() => setBubble((b) => (b?.who === who ? null : b)), ms)
  }

  const handle = (id) => {
    if (id === 'snoopy') {
      setShaking(true)
      say('snoopy', '¡Guau! 🐾')
      setTimeout(() => { setShaking(false); reveal('snoopy') }, 900)
      return
    }
    if (id === 'bird') {
      say('bird', '¡Pío pío! 💛', 1400)
      setTimeout(() => { flyAway(); reveal('bird') }, 500)
      return
    }
    if (id === 'lights') {
      setLightsMode((m) => (m + 1) % 3)
      reveal('lights')
      return
    }
    if (id.startsWith('gift')) {
      setOpenGift(id)
      setTimeout(() => reveal(id), 650)
      return
    }
    if (id === 'shootingStar') {
      setShooting(false)
    }
    reveal(id)
  }

  const clickStar = () => {
    const phrase = starPhrases[starIdx.current % starPhrases.length]
    starIdx.current += 1
    setCard({ title: 'Una estrella para ti', message: phrase, icon: ICONS.star })
  }

  const found = (id) => secrets.includes(id)
  const p = PERCHES[perch]

  return (
    <section className="world" aria-label="Mundo navideño interactivo">
      <div ref={stageRef} className={`world-stage lights-mode-${lightsMode}`}>
        {/* Cielo */}
        <div className="layer layer-sky" style={{ '--d': 6 }}>
          <StarField count={120} seed={11} />
          {[0, 1, 2].map((i) => (
            <button key={i} type="button" className={`sky-star sky-star--${i}`} style={{ animationDelay: `${i * 0.8}s` }} onClick={clickStar} aria-label="Una estrella brillante">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10Z" /></svg>
            </button>
          ))}
          <Hotspot id="moon" label="La luna" found={found('moon')} onClick={handle} className="w-moon">
            <Moon />
          </Hotspot>
          {shooting && (
            <button type="button" className={`shooting-star ${reduced ? 'is-static' : ''}`} onClick={() => handle('shootingStar')} aria-label="¡Una estrella fugaz! Atrápala">
              <span />
            </button>
          )}
        </div>

        <div className="layer layer-back" style={{ '--d': 12 }}>
          <Hills variant="back" />
        </div>

        <Hotspot id="lights" label="Las lucecitas" found={found('lights')} onClick={handle} className="w-lights">
          <LightString count={18} />
        </Hotspot>

        {/* Escenario medio */}
        <div className="layer layer-mid" style={{ '--d': 20 }}>
          <Hotspot id="house" label="La casita" found={found('house')} onClick={handle} className="w-house">
            <House />
          </Hotspot>
          <Hotspot id="snowman" label="El muñeco de nieve" found={found('snowman')} onClick={handle} className="w-snowman">
            <Snowman />
          </Hotspot>
        </div>

        <div className="layer layer-front" style={{ '--d': 30 }}>
          <Hills variant="front" />
          <Hotspot id="tree" label="El árbol" found={found('tree')} onClick={handle} className="w-tree">
            <ChristmasTree />
          </Hotspot>
          <div className="w-gifts">
            {[
              ['gift1', 'Regalito rojo', '#A83D43', '#D6B56D'],
              ['gift2', 'Regalito verde', '#285844', '#F4EBDD'],
              ['gift3', 'Regalito dorado', '#D6B56D', '#A83D43'],
            ].map(([id, label, c, r]) => (
              <Hotspot key={id} id={id} label={label} found={found(id)} onClick={handle} className={`w-gift w-${id} ${openGift === id ? 'is-open' : ''}`}>
                <GiftBox color={c} ribbon={r} />
              </Hotspot>
            ))}
          </div>
          <Hotspot id="snoopy" label="Snoopy" found={found('snoopy')} onClick={handle} className="w-globe">
            <SnowGlobe shaking={shaking} />
            {bubble?.who === 'snoopy' && <span className="speech" role="status">{bubble.text}</span>}
          </Hotspot>
        </div>

        {/* Pajarito */}
        <Hotspot
          id="bird"
          label="El pajarito"
          found={found('bird')}
          onClick={handle}
          className={`w-bird ${flying ? 'is-flying' : ''} ${p.flip ? 'is-flipped' : ''}`}
          style={{ left: `${p.x}%`, bottom: `${p.y}%` }}
        >
          <Bird />
          {bubble?.who === 'bird' && <span className="speech speech--small" role="status">{bubble.text}</span>}
        </Hotspot>

        <Snowfall density={1} className="world-snow" />
      </div>


      <StoryCard open={Boolean(card)} title={card?.title} message={card?.message} icon={card?.icon} onClose={closeCard} />
    </section>
  )
}
