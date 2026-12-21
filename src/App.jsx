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
  const music = useMusic()
  const progress = useProgress()
  const [phase, setPhase] = useState(() => {
    if (isLockedUntilChristmas()) return 'countdown' // todavía no es Navidad
    try { return sessionStorage.getItem(SESSION_KEY) ? 'world' : 'locked' } catch { return 'locked' }
  })
  const [current, setCurrent] = useState(readHash)
  const { visit } = progress

  // La música arranca con el primer toque o tecla en cualquier pantalla (también en la
  // cuenta regresiva y la clave). Los navegadores no permiten sonido antes de eso.
  // Si ella la apagó antes, se respeta (startIfEnabled).
  // En celular solo cuentan como permiso el toque completo (touchend / click), no el
  // primer contacto del dedo. Se sigue escuchando hasta que la música suene de verdad.
  const { startIfEnabled, playing } = music
  useEffect(() => {
    if (playing) return
    const events = ['touchend', 'click', 'keydown']
    const off = () => events.forEach((e) => window.removeEventListener(e, onTap, true))
    function onTap(e) {
      if (e.target?.closest?.('.music-player')) { off(); return } // ese toque ya maneja la música
      startIfEnabled()
    }
    events.forEach((e) => window.addEventListener(e, onTap, true))
    return off
  }, [startIfEnabled, playing])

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
    music.startIfEnabled() // dentro del gesto del usuario → el navegador permite el audio
    setPhase('entering')
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* sin almacenamiento */ }
    setTimeout(() => setPhase('world'), reduced ? 200 : 2100)
  }, [music, reduced])

  if (phase === 'countdown') {
    return (
      <>
        <ChristmasCountdown onUnlocked={() => setPhase('locked')} />
        <MusicPlayer music={music} />
      </>
    )
  }

  if (phase !== 'world') {
    return (
      <>
        <PasswordScreen onUnlock={unlock} />
        <MusicPlayer music={music} />
      </>
    )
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
