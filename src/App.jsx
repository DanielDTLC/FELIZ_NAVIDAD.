import { useCallback, useEffect, useState } from 'react'
import PasswordScreen from './components/PasswordScreen'
import ChristmasCountdown, { isLockedUntilChristmas } from './components/ChristmasCountdown'
import Navigation from './components/Navigation'
import MusicPlayer from './components/MusicPlayer'
import Home from './sections/Home'
import Story from './sections/Story'
import Memories from './sections/Memories'
import Surprises from './sections/Surprises'
import Letter from './sections/Letter'
import Final from './sections/Final'
import useMusic from './hooks/useMusic'
import useProgress, { SECTION_IDS } from './hooks/useProgress'
import useReducedMotion from './hooks/useReducedMotion'

const SESSION_KEY = 'pecysnoo-unlocked-v2'
const PAGES = { home: Home, story: Story, memories: Memories, surprises: Surprises, letter: Letter, final: Final }

const readHash = () => {
  const id = window.location.hash.replace('#', '')
  return SECTION_IDS.includes(id) ? id : 'home'
}

export default function App() {
  const reduced = useReducedMotion()
  const progress = useProgress()
  const [phase, setPhase] = useState(() => {
    if (isLockedUntilChristmas()) return 'countdown' // todavía no es Navidad
    try { return sessionStorage.getItem(SESSION_KEY) ? 'world' : 'locked' } catch { return 'locked' }
  })
  const [current, setCurrent] = useState(readHash)
  const { visit } = progress
  // Música: Snowman en la cuenta regresiva, silencio en la clave y la de cada sección en el mundo
  const withMusic = phase === 'world' || phase === 'countdown'
  const music = useMusic({ section: phase === 'countdown' ? 'countdown' : current, active: withMusic })

  // Si ya había entrado antes (misma pestaña), la música espera su primer toque dentro del mundo.
  // En celular solo cuenta como permiso el toque completo (touchend / click).
  const { startIfEnabled, playing, pause } = music
  useEffect(() => {
    if (!withMusic || playing) return
    const events = ['touchend', 'click', 'keydown']
    const off = () => events.forEach((e) => window.removeEventListener(e, onTap, true))
    function onTap(e) {
      if (e.target?.closest?.('.music-player')) { off(); return } // ese toque ya maneja la música
      startIfEnabled()
    }
    events.forEach((e) => window.addEventListener(e, onTap, true))
    return off
  }, [withMusic, startIfEnabled, playing])

  // Al abrir (cuenta regresiva o mundo) intenta sonar sola, sin esperar el toque.
  // Si el navegador lo bloquea, el reproductor muestra un aviso y suena con el primer toque.
  useEffect(() => {
    if (withMusic) startIfEnabled()
  }, [withMusic, startIfEnabled])

  // Al terminar la cuenta regresiva, la pantalla de la clave va en silencio (fundido corto)
  useEffect(() => {
    if (phase === 'locked') pause(false)
  }, [phase, pause])

  // Navegación con #hash para que funcione el botón "atrás" del celular
  useEffect(() => {
    const onHash = () => setCurrent(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (phase !== 'world') return
    visit(current)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [current, phase, visit])

  const navigate = useCallback((id) => {
    if (id === readHash() && window.location.hash) return
    window.location.hash = id
  }, [])

  const unlock = useCallback(() => {
    startIfEnabled() // Snow Flower: dentro del mismo toque que la clave, así el navegador lo permite
    setPhase('entering')
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* sin almacenamiento */ }
    setTimeout(() => setPhase('world'), reduced ? 200 : 2100)
  }, [startIfEnabled, reduced])

  if (phase === 'countdown') {
    return (
      <>
        <ChristmasCountdown onUnlocked={() => setPhase('locked')} />
        <MusicPlayer music={music} />
      </>
    )
  }

  if (phase !== 'world') {
    return <PasswordScreen onUnlock={unlock} />
  }

  const Page = PAGES[current]
  return (
    <div className={`app app--${current}`}>
      <button type="button" className="skip-link" onClick={() => document.getElementById('main')?.focus()}>Saltar al contenido</button>
      <Navigation current={current} onNavigate={navigate} progress={progress} />
      <main id="main" key={current} className="page" tabIndex={-1}>
        <Page progress={progress} onNavigate={navigate} />
      </main>
      <MusicPlayer music={music} />
    </div>
  )
}
