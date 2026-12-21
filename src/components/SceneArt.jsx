/**
 * Ilustraciones vectoriales reutilizables del mundo navideño.
 * Todo es SVG/CSS ligero: escala perfecto en cualquier pantalla.
 */
import { useMemo } from 'react'
import { originalSrc, webSrc, SNOOPY } from '../utils/images'
import SmartImage from './SmartImage'

// PRNG determinista para que las estrellas no "salten" entre renders
export function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function StarField({ count = 90, seed = 7, className = '' }) {
  const stars = useMemo(() => {
    const r = seeded(seed)
    return Array.from({ length: count }, () => ({
      left: r() * 100,
      top: r() * 70,
      size: r() < 0.85 ? 1 + r() * 1.5 : 2.5 + r() * 1.5,
      delay: r() * 6,
      dur: 2.5 + r() * 4,
    }))
  }, [count, seed])
  return (
    <div className={`starfield ${className}`} aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className="star-dot"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
        />
      ))}
    </div>
  )
}

export function Moon() {
  return (
    <svg viewBox="0 0 120 120" className="moon-svg" aria-hidden="true">
      <defs>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#fff6dc" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff6dc" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#moonGlow)" />
      <circle cx="60" cy="60" r="32" fill="#fbf1d6" />
      <circle cx="50" cy="52" r="6" fill="#efe0b8" opacity=".7" />
      <circle cx="70" cy="70" r="4" fill="#efe0b8" opacity=".6" />
      <circle cx="68" cy="48" r="2.6" fill="#efe0b8" opacity=".6" />
    </svg>
  )
}

export function Hills({ variant = 'back' }) {
  if (variant === 'back') {
    return (
      <svg className="hills hills-back" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 190 C 180 120 330 140 480 170 C 640 200 760 110 940 130 C 1110 150 1260 90 1440 140 L1440 320 L0 320Z" fill="#1d2f57" />
        {Array.from({ length: 26 }, (_, i) => {
          const x = i * 57 + (i % 3) * 9
          const y = 150 + Math.sin(i * 1.7) * 22
          const s = 0.7 + ((i * 37) % 10) / 22
          return <path key={i} d={`M${x} ${y - 46 * s} L${x - 15 * s} ${y + 4} L${x + 15 * s} ${y + 4}Z`} fill="#16264a" />
        })}
        <path d="M0 230 C 220 180 420 220 620 210 C 860 196 1040 240 1440 200 L1440 320 L0 320Z" fill="#c9d6ec" />
      </svg>
    )
  }
  return (
    <svg className="hills hills-front" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 80 C 240 30 480 60 720 70 C 980 80 1200 30 1440 60 L1440 200 L0 200Z" fill="#eef3fb" />
      <path d="M0 120 C 300 90 600 125 900 110 C 1150 98 1300 120 1440 110 L1440 200 L0 200Z" fill="#ffffff" />
    </svg>
  )
}

export function House({ lightsOn = true }) {
  const bulbs = Array.from({ length: 11 }, (_, i) => i)
  return (
    <svg viewBox="0 0 300 270" className={`house-svg ${lightsOn ? 'lights-on' : 'lights-off'}`} aria-hidden="true">
      <defs>
        <radialGradient id="winGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#fff2b8" />
          <stop offset="70%" stopColor="#ffc861" />
          <stop offset="100%" stopColor="#e89a3c" />
        </radialGradient>
        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      {/* humo de la chimenea */}
      <g className="smoke">
        <circle cx="214" cy="22" r="8" />
        <circle cx="222" cy="8" r="6" />
        <circle cx="230" cy="-4" r="4.5" />
      </g>
      <rect x="198" y="34" width="32" height="62" fill="#7b2f33" />
      <rect x="194" y="28" width="40" height="10" rx="4" fill="#fff" />
      {/* paredes */}
      <rect x="40" y="112" width="220" height="146" fill="#A83D43" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1="40" x2="260" y1={130 + i * 18} y2={130 + i * 18} stroke="#922f36" strokeWidth="2" />
      ))}
      {/* techo */}
      <polygon points="18,124 150,32 282,124" fill="#4a2326" />
      <path d="M12 126 L150 26 L288 126 Q280 138 268 130 Q256 142 242 132 Q228 142 214 132 Q200 144 186 133 Q170 144 156 134 Q140 144 126 133 Q110 144 96 132 Q82 142 70 132 Q56 142 44 130 Q30 140 18 132Z" fill="#fff" />
      {/* resplandor de ventanas */}
      <g className="window-halo" filter="url(#softGlow)">
        <rect x="62" y="150" width="56" height="50" fill="#ffcc66" opacity=".7" />
        <rect x="182" y="150" width="56" height="50" fill="#ffcc66" opacity=".7" />
      </g>
      {[66, 186].map((x) => (
        <g key={x} className="window">
          <rect x={x} y="154" width="48" height="42" rx="3" fill="url(#winGlow)" />
          <rect x={x} y="154" width="48" height="42" rx="3" fill="none" stroke="#fff4e0" strokeWidth="4" />
          <line x1={x + 24} x2={x + 24} y1="154" y2="196" stroke="#fff4e0" strokeWidth="3" />
          <line x1={x} x2={x + 48} y1="175" y2="175" stroke="#fff4e0" strokeWidth="3" />
          <path d={`M${x - 4} 198 h56 q-4 6 -10 3 q-6 5 -12 1 q-8 5 -14 0 q-8 4 -14 0 q-4 3 -6 -4z`} fill="#fff" />
        </g>
      ))}
      {/* puerta y corona */}
      <path d="M126 258 V186 Q150 160 174 186 V258Z" fill="#5c3424" />
      <circle cx="166" cy="222" r="3" fill="#D6B56D" />
      <circle cx="150" cy="192" r="13" fill="none" stroke="#285844" strokeWidth="7" />
      <circle cx="141" cy="186" r="2" fill="#e84a4f" />
      <circle cx="158" cy="198" r="2" fill="#e84a4f" />
      <path d="M144 203 l6 -5 l6 5 l-6 3z" fill="#e84a4f" />
      {/* luces del alero */}
      <path d="M20 128 Q 46 146 72 136 Q 98 148 124 138 Q 150 150 176 138 Q 202 148 228 136 Q 254 146 280 128" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />
      {bulbs.map((i) => {
        const x = 26 + i * 25
        const y = 136 + Math.sin((i / 10) * Math.PI * 4) * 3 + 4
        const colors = ['#ff6b6b', '#ffd35c', '#7ee0a8', '#7cc8ff']
        return <ellipse key={i} className="bulb" cx={x} cy={y} rx="3.6" ry="5" fill={colors[i % 4]} style={{ animationDelay: `${(i % 4) * 0.35}s` }} />
      })}
      <rect x="20" y="256" width="260" height="14" rx="7" fill="#fff" />
    </svg>
  )
}

export function ChristmasTree({ glow = true }) {
  const ornaments = [
    [80, 90, '#A83D43'], [118, 100, '#D6B56D'], [62, 150, '#D6B56D'], [100, 140, '#F4EBDD'], [140, 156, '#A83D43'],
    [48, 215, '#A83D43'], [86, 205, '#D6B56D'], [126, 214, '#F4EBDD'], [160, 222, '#D6B56D'], [104, 178, '#A83D43'],
  ]
  const lights = [
    [92, 62], [108, 70], [72, 104], [130, 112], [56, 132], [90, 120], [150, 140], [40, 192], [74, 184], [116, 190], [150, 186], [30, 236], [66, 232], [142, 236], [172, 238],
  ]
  return (
    <svg viewBox="0 0 200 290" className="tree-svg" aria-hidden="true">
      <defs>
        <radialGradient id="starGlow">
          <stop offset="0%" stopColor="#fff3c4" stopOpacity=".95" />
          <stop offset="100%" stopColor="#ffd36b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="88" y="244" width="24" height="34" fill="#5c3a26" />
      {[
        { top: 112, left: 8, right: 192, base: 250 },
        { top: 64, left: 24, right: 176, base: 176 },
        { top: 24, left: 42, right: 158, base: 114 },
      ].map(({ top, left, right, base }, i) => {
        const scallops = 7 - i * 2
        const step = (right - left) / scallops
        const snow = Array.from({ length: scallops }, (_, k) => `Q ${left + step * k + step / 2} ${base + 9} ${left + step * (k + 1)} ${base}`).join(' ')
        return (
          <g key={i}>
            <polygon points={`100,${top} ${left},${base} ${right},${base}`} fill="#285844" />
            <polygon points={`100,${top} ${right},${base} 100,${base}`} fill="#1f4636" />
            <path d={`M${left} ${base} ${snow}`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          </g>
        )
      })}
      <path d="M58 98 Q100 122 146 96" fill="none" stroke="#D6B56D" strokeWidth="2.5" opacity=".9" />
      <path d="M40 160 Q100 192 164 156" fill="none" stroke="#D6B56D" strokeWidth="2.5" opacity=".9" />
      <path d="M24 226 Q100 262 180 226" fill="none" stroke="#D6B56D" strokeWidth="2.5" opacity=".9" />
      {ornaments.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="6.5" fill={c} />
          <circle cx={x - 2} cy={y - 2} r="1.8" fill="#fff" opacity=".7" />
        </g>
      ))}
      {lights.map(([x, y], i) => (
        <circle key={i} className="tree-light" cx={x} cy={y} r="2.6" fill={['#ffe28a', '#ff9e9e', '#bfffd9'][i % 3]} style={{ animationDelay: `${(i * 0.37) % 2.4}s` }} />
      ))}
      {glow && <circle cx="100" cy="22" r="30" fill="url(#starGlow)" className="tree-star-glow" />}
      <polygon className="tree-star" points="100,4 105.5,17 119,17.5 108.5,26 112.5,39 100,31.5 87.5,39 91.5,26 81,17.5 94.5,17" fill="#F7D774" stroke="#D6B56D" strokeWidth="1.5" />
    </svg>
  )
}

export function GiftBox({ color = '#A83D43', ribbon = '#D6B56D', className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={`gift-svg ${className}`} aria-hidden="true">
      <rect x="12" y="42" width="76" height="54" rx="3" fill={color} />
      <rect x="12" y="42" width="76" height="54" rx="3" fill="#000" opacity=".08" />
      <rect x="45" y="42" width="10" height="54" fill={ribbon} />
      <g className="gift-lid">
        <rect x="6" y="30" width="88" height="16" rx="3" fill={color} />
        <rect x="45" y="30" width="10" height="16" fill={ribbon} />
        <path d="M50 30 C 30 8 18 24 36 30Z" fill={ribbon} />
        <path d="M50 30 C 70 8 82 24 64 30Z" fill={ribbon} />
        <circle cx="50" cy="29" r="5" fill={ribbon} />
      </g>
    </svg>
  )
}

/** Pajarito amarillo (inspirado en el amigo de Snoopy). */
export function Bird({ hat = true, className = '' }) {
  return (
    <svg viewBox="0 0 64 56" className={`bird-svg ${className}`} aria-hidden="true">
      <path d="M22 50 l-2 5 M30 50 l1 5" stroke="#e08a1e" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="28" cy="34" rx="17" ry="15" fill="#FFD43B" />
      <path className="bird-wing" d="M18 34 Q 8 30 10 42 Q 18 44 22 38Z" fill="#f5c11a" />
      <path d="M43 30 l9 3 l-9 3z" fill="#f08c1b" />
      <path d="M33 27 q3 -3 6 0" stroke="#3a2a10" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M24 20 q-4 -8 2 -10 M28 19 q0 -9 6 -8 M31 20 q4 -7 8 -4" stroke="#f5c11a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {hat && (
        <g transform="rotate(-18 28 18)">
          <path d="M16 22 Q 26 2 42 18Z" fill="#A83D43" />
          <rect x="14" y="19" width="30" height="6" rx="3" fill="#fff" />
          <circle cx="42" cy="15" r="3.6" fill="#fff" />
        </g>
      )}
    </svg>
  )
}

export function Snowman() {
  return (
    <svg viewBox="0 0 100 150" className="snowman-svg" aria-hidden="true">
      <ellipse cx="50" cy="142" rx="34" ry="6" fill="#000" opacity=".12" />
      <circle cx="50" cy="114" r="30" fill="#fff" />
      <circle cx="50" cy="72" r="22" fill="#fff" />
      <circle cx="50" cy="38" r="17" fill="#fff" />
      <path d="M30 68 L6 52 M70 68 L94 50 M14 56 l-6 -8 M86 55 l6 -8" stroke="#6b4527" strokeWidth="3" strokeLinecap="round" />
      <circle cx="44" cy="35" r="2.2" fill="#222" />
      <circle cx="56" cy="35" r="2.2" fill="#222" />
      <path d="M50 40 L66 44 L50 44Z" fill="#f08c1b" />
      <path d="M43 46 q7 5 14 0" stroke="#222" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M31 52 Q50 60 69 52 L69 58 Q50 66 31 58Z" fill="#A83D43" />
      <path d="M58 58 l6 20 l-8 0z" fill="#A83D43" />
      <circle cx="50" cy="72" r="2.4" fill="#222" />
      <circle cx="50" cy="84" r="2.4" fill="#222" />
      <rect x="35" y="20" width="30" height="5" rx="2" fill="#222" />
      <rect x="39" y="2" width="22" height="20" rx="2" fill="#222" />
      <rect x="39" y="15" width="22" height="4" fill="#285844" />
    </svg>
  )
}

/** Bola de nieve con la ilustración de Snoopy y su amigo dentro. */
export function SnowGlobe({ label = 'Pecysnoo', shaking = false }) {
  const flakes = useMemo(() => {
    const r = seeded(42)
    return Array.from({ length: 18 }, () => ({ left: r() * 90 + 5, delay: r() * 5, dur: 4 + r() * 4, size: 2 + r() * 3 }))
  }, [])
  return (
    <div className={`globe ${shaking ? 'is-shaking' : ''}`}>
      <div className="globe-glass">
        <SmartImage
          src={webSrc(SNOOPY.file, 640)}
          fallback={originalSrc(SNOOPY.file, SNOOPY.folder)}
          alt="Snoopy abrazando a Woodstock en Navidad"
          className="globe-img"
        />
        <div className="globe-snow" aria-hidden="true">
          {flakes.map((f, i) => (
            <span key={i} style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDelay: `${f.delay}s`, animationDuration: `${f.dur}s` }} />
          ))}
        </div>
        <div className="globe-shine" aria-hidden="true" />
      </div>
      <div className="globe-base">
        <span>{label}</span>
      </div>
    </div>
  )
}

/** Guirnalda de luces que cuelga en la parte superior de una sección. */
export function LightString({ count = 14, className = '' }) {
  const colors = ['#ff6b6b', '#ffd35c', '#7ee0a8', '#7cc8ff', '#ff9ed2']
  const d = Array.from({ length: count }, (_, i) => `Q ${i * 100 + 50} 46 ${(i + 1) * 100} 6`).join(' ')
  return (
    <div className={`light-string ${className}`} aria-hidden="true">
      <svg viewBox={`0 0 ${count * 100} 50`} preserveAspectRatio="none">
        <path d={`M0 6 ${d}`} fill="none" stroke="#2c2c2c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="ls-bulb"
          style={{ left: `${((i + 0.5) / count) * 100}%`, '--c': colors[i % colors.length], animationDelay: `${(i % 5) * 0.4}s` }}
        />
      ))}
    </div>
  )
}

/** Corazón SVG simple */
export function Heart({ className = '', color = '#e05a63' }) {
  return (
    <svg viewBox="0 0 32 29" className={className} aria-hidden="true">
      <path d="M16 28 C 6 20 0 14 0 8 A 8 8 0 0 1 16 5 A 8 8 0 0 1 32 8 C 32 14 26 20 16 28Z" fill={color} />
    </svg>
  )
}
