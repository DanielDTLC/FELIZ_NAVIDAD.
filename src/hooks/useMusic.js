import { useCallback, useEffect, useRef, useState } from 'react'
import config from '../data/config'
import { asset } from '../utils/images'
import playlist from 'virtual:playlist'

/* Canciones: todas las de public/audio/, en orden por nombre (01-…, 02-…).
   Si la carpeta está vacía se usa config.music.src. */
const TRACKS = playlist.length ? playlist.map((f) => `audio/${f}`) : (config.music.src ? [config.music.src] : [])

/** "02 - Last Christmas_final.mp3" → "Last Christmas final" */
export function trackTitle(file = '') {
  const base = file.split('/').pop().replace(/\.[a-z0-9]+$/i, '')
  const clean = base.replace(/^\s*\d+\s*[-_.)]*\s*/, '').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim()
  return clean || base
}

const PREF_KEY = 'pecysnoo-music-v2'

function loadPrefs() {
  try {
    return { enabled: true, volume: config.music.defaultVolume, ...JSON.parse(localStorage.getItem(PREF_KEY)) }
  } catch {
    return { enabled: true, volume: config.music.defaultVolume }
  }
}

/* ─────────────────────────────────────────────────────────────
 * Cajita musical de respaldo: "Noche de paz" (Franz Gruber, 1818,
 * dominio público) sintetizada con Web Audio. Solo se usa si no
 * existe public/audio/christmas-music.mp3.
 * ───────────────────────────────────────────────────────────── */
const N = { C3: 130.81, D3: 146.83, E3: 164.81, F2: 87.31, G2: 98, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46 }
// [nota, duración en tiempos]
const MELODY = [
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['B4', 3], ['C5', 2], ['C5', 1], ['G4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
  ['C5', 1], ['G4', 1], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1], ['C4', 3], [null, 3],
]
const BASS = ['C3', 'C3', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'F2', 'F2', 'C3', 'C3', 'F2', 'F2', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'C3', 'G2', 'C3', 'C3']
const BEAT = 0.62

function createMusicBox() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  const ctx = new Ctx()
  const master = ctx.createGain()
  master.gain.value = 0
  // un poquito de "sala" con un delay suave
  const delay = ctx.createDelay()
  delay.delayTime.value = 0.28
  const fb = ctx.createGain()
  fb.gain.value = 0.25
  delay.connect(fb).connect(delay)
  delay.connect(master)
  master.connect(ctx.destination)

  const pluck = (freq, t, len, vol) => {
    ;[1, 2, 4.2].forEach((mult, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = 'sine'
      o.frequency.value = freq * mult
      const v = vol / (i + 1) / (i === 2 ? 3 : 1)
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(v, t + 0.012)
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(len, 0.6) * (i ? 0.6 : 1.4))
      o.connect(g)
      g.connect(master)
      g.connect(delay)
      o.start(t)
      o.stop(t + len * 1.6 + 0.5)
    })
  }

  // programación de notas por adelantado (scheduler)
  const events = []
  let beat = 0
  MELODY.forEach(([n, d]) => { if (n) events.push({ beat, freq: N[n], len: d * BEAT, vol: 0.22 }); beat += d })
  BASS.forEach((n, i) => events.push({ beat: i * 3, freq: N[n], len: 3 * BEAT, vol: 0.12 }))
  events.sort((a, b) => a.beat - b.beat)
  const loopBeats = beat

  let timer = null
  let loopStart = 0
  let idx = 0
  const tick = () => {
    const horizon = ctx.currentTime + 0.6
    for (;;) {
      if (idx >= events.length) { idx = 0; loopStart += loopBeats * BEAT }
      const ev = events[idx]
      const t = loopStart + ev.beat * BEAT
      if (t > horizon) break
      if (t >= ctx.currentTime - 0.05) pluck(ev.freq, t, ev.len, ev.vol)
      idx++
    }
  }

  return {
    async play(volume) {
      await ctx.resume()
      if (!timer) {
        loopStart = ctx.currentTime + 0.15
        idx = 0
        timer = setInterval(tick, 200)
        tick()
      }
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.4)
    },
    pause() {
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
      clearInterval(timer)
      timer = null
      setTimeout(() => { if (!timer) ctx.suspend() }, 500)
    },
    setVolume(v) { if (timer) master.gain.setTargetAtTime(v, ctx.currentTime, 0.1) },
  }
}

/**
 * Música ambiental persistente entre secciones.
 * Solo empieza tras una interacción (política de autoplay de los navegadores).
 */
export default function useMusic() {
  const [prefs, setPrefs] = useState(loadPrefs)
  const [playing, setPlaying] = useState(false)
  const [source, setSource] = useState('loading') // 'file' | 'musicbox' | 'none' | 'loading'
  const audioRef = useRef(null)
  const boxRef = useRef(null)
  const sourceRef = useRef('loading')
  const prefsRef = useRef(prefs)
  prefsRef.current = prefs

  const setSrc = (s) => { sourceRef.current = s; setSource(s) }
  const fallback = () => setSrc(config.music.useMusicBoxFallback ? 'musicbox' : 'none')

  const [track, setTrack] = useState(0)
  const trackRef = useRef(0)
  const failsRef = useRef(0)

  // Prepara la lista de canciones sin bloquear nada
  useEffect(() => {
    if (!TRACKS.length) { fallback(); return }
    const audio = new Audio()
    audio.loop = TRACKS.length === 1
    audio.preload = 'auto'
    audio.volume = prefsRef.current.volume
    const load = (i) => {
      trackRef.current = i
      setTrack(i)
      audio.src = asset(TRACKS[i])
    }
    // Pasa a la siguiente (y vuelve a la primera después de la última)
    const advance = () => {
      load((trackRef.current + 1) % TRACKS.length)
      if (playingRef.current) audio.play().catch(() => {})
    }
    audioRef.current = audio
    audioRef.current.next = advance
    const ok = () => { failsRef.current = 0; if (sourceRef.current === 'loading') setSrc('file') }
    const bad = () => {
      // Una canción dañada no detiene la lista: se salta a la siguiente
      if (TRACKS.length > 1 && failsRef.current < TRACKS.length) { failsRef.current++; advance(); return }
      if (sourceRef.current === 'file' && !audio.paused) return
      if (sourceRef.current !== 'musicbox') {
        const wasPlaying = playingRef.current
        fallback()
        if (wasPlaying && config.music.useMusicBoxFallback) startBox()
      }
    }
    audio.addEventListener('canplay', ok)
    audio.addEventListener('error', bad)
    audio.addEventListener('ended', advance)
    load(0)
    return () => { audio.pause(); audio.removeAttribute('src'); audio.load() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const playingRef = useRef(false)
  playingRef.current = playing

  const startBox = useCallback(async () => {
    if (!boxRef.current) boxRef.current = createMusicBox()
    if (!boxRef.current) { setSrc('none'); setPlaying(false); return }
    await boxRef.current.play(prefsRef.current.volume * 0.9)
    setPlaying(true)
  }, [])

  const play = useCallback(async () => {
    const audio = audioRef.current
    try {
      // Con la cajita apagada, siempre se intenta la canción (en celular a veces
      // tarda en cargar y no avisa que está lista hasta que se toca play).
      if (audio && sourceRef.current !== 'musicbox') {
        await audio.play()
        setPlaying(true)
        if (sourceRef.current !== 'file') setSrc('file')
      } else if (sourceRef.current === 'musicbox') {
        await startBox()
      }
    } catch (err) {
      // El navegador todavía no da permiso (p. ej. el toque no contó): no es culpa del
      // archivo, así que se queda la canción y se vuelve a intentar en el próximo toque.
      if (err?.name === 'NotAllowedError' || err?.name === 'AbortError') { setPlaying(false); return }
      // archivo inexistente o formato no soportado → cajita musical (si está activada)
      if (config.music.useMusicBoxFallback) { setSrc('musicbox'); await startBox().catch(() => setPlaying(false)) }
      else { setSrc('none'); setPlaying(false) }
    }
  }, [startBox])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    boxRef.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (playingRef.current) { pause(); setPrefs((p) => ({ ...p, enabled: false })) }
    else { play(); setPrefs((p) => ({ ...p, enabled: true })) }
  }, [play, pause])

  const setVolume = useCallback((v) => {
    setPrefs((p) => ({ ...p, volume: v }))
    if (audioRef.current) audioRef.current.volume = v
    boxRef.current?.setVolume(v * 0.9)
  }, [])

  /** Llamar tras una interacción del usuario (p. ej. al entrar). Respeta su preferencia. */
  /** Salta a la siguiente canción. */
  const next = useCallback(() => {
    if (TRACKS.length < 2 || !audioRef.current?.next) return
    if (!playingRef.current) setPrefs((p) => ({ ...p, enabled: true }))
    playingRef.current = true
    audioRef.current.next()
    setPlaying(true)
  }, [])

  const startIfEnabled = useCallback(() => { if (prefsRef.current.enabled) play() }, [play])

  // Un video con sonido pide silencio: pausa la música y la retoma al terminar.
  useEffect(() => {
    let resumeAfter = false
    const hush = () => { if (playingRef.current) { resumeAfter = true; pause() } }
    const resume = () => { if (resumeAfter) { resumeAfter = false; play() } }
    window.addEventListener('pecysnoo:video-play', hush)
    window.addEventListener('pecysnoo:video-stop', resume)
    return () => {
      window.removeEventListener('pecysnoo:video-play', hush)
      window.removeEventListener('pecysnoo:video-stop', resume)
    }
  }, [play, pause])

  useEffect(() => {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)) } catch { /* sin almacenamiento */ }
  }, [prefs])

  return {
    playing, source, volume: prefs.volume, enabled: prefs.enabled, play, pause, toggle, setVolume, startIfEnabled,
    next, trackCount: TRACKS.length, trackIndex: track, trackName: TRACKS.length ? trackTitle(TRACKS[track]) : '',
  }
}
