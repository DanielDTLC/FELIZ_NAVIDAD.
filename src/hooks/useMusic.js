import { useCallback, useEffect, useRef, useState } from 'react'
import { songs, sectionSongs, musicSettings, songById } from '../data/music'
import { asset } from '../utils/images'

const PREF_KEY = 'pecysnoo-music-v3'
const clamp = (v) => Math.min(1, Math.max(0, v))

function loadPrefs() {
  const base = { enabled: true, volume: musicSettings.defaultVolume }
  try { return { ...base, ...JSON.parse(localStorage.getItem(PREF_KEY)) } } catch { return base }
}

/** ¿Existe el archivo? true / false, o null si no se pudo saber (se intenta igual). */
async function songExists(song) {
  try {
    const r = await fetch(asset(song.file), { method: 'HEAD', cache: 'no-store' })
    // En desarrollo, un archivo que falta devuelve la página HTML con 200: eso cuenta como "falta".
    return r.ok && !/text\/html/i.test(r.headers.get('content-type') || '')
  } catch {
    return null
  }
}

/**
 * Música de la página: una sola instancia de audio para todo el sitio.
 *
 *  - Automático: cada sección tiene su canción (src/data/music.js → sectionSongs).
 *    Cambiar de canción hace un fundido: baja la actual, la detiene, empieza la nueva y la sube.
 *    Nunca suenan dos a la vez. Si la canción de la sección ya suena, no se reinicia.
 *  - Manual: si ella elige una canción, se respeta mientras siga en el mismo "momento";
 *    al pasar a un momento distinto (p. ej. al regalo final) vuelve lo automático.
 *  - Solo suena después de un toque (política de los navegadores). Recuerda volumen y
 *    si la dejó apagada (localStorage).
 *
 * @param {{ section: string, active: boolean }} opts  active = ya está dentro del mundo navideño
 */
export default function useMusic({ section, active }) {
  const [prefs, setPrefs] = useState(loadPrefs)
  const [playing, setPlaying] = useState(false)
  const [currentId, setCurrentId] = useState(() => sectionSongs[section] || songs[0].id)
  const [missing, setMissing] = useState([])
  const [manualId, setManualId] = useState(null)
  const [toast, setToast] = useState(null) // { song, key }
  const [blocked, setBlocked] = useState(false) // el navegador no dejó sonar sin un toque

  const audioRef = useRef(null)
  const loadedRef = useRef(null) // canción cargada en el <audio>
  const announcedRef = useRef(null) // última canción anunciada con "Ahora suena para ti"
  const desiredRef = useRef(currentId) // la que debería sonar
  const wantRef = useRef(false) // queremos que suene (también durante un fundido)
  const missingRef = useRef(new Set())
  const manualRef = useRef(null) // { id, moment }
  const momentRef = useRef(sectionSongs[section] || null)
  const sectionRef = useRef(section)
  const prefsRef = useRef(prefs)
  const fadeRef = useRef({ timer: 0, dir: null })
  const toastTimer = useRef(0)
  const activeRef = useRef(active)
  const pendingToastRef = useRef(null) // aviso que espera a que el mundo esté en pantalla
  sectionRef.current = section
  activeRef.current = active
  prefsRef.current = prefs

  const isAvailable = (id) => Boolean(id) && !missingRef.current.has(id)
  /** La canción pedida, o la que ya suena, o la primera que exista. */
  const resolve = (id) => {
    if (isAvailable(id)) return id
    if (isAvailable(loadedRef.current)) return loadedRef.current
    return songs.find((s) => isAvailable(s.id))?.id || null
  }

  const stopFade = () => { clearInterval(fadeRef.current.timer); fadeRef.current = { timer: 0, dir: null } }

  /** Lleva el volumen a `to` en `ms`. En iPhone el volumen no se puede cambiar: el fundido se salta. */
  const fade = (to, ms, done) => {
    const a = audioRef.current
    stopFade()
    if (!a) return
    const from = a.volume
    const start = performance.now()
    if (ms <= 0 || Math.abs(to - from) < 0.01) { a.volume = clamp(to); done?.(); return }
    const timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / ms)
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
      a.volume = clamp(from + (to - from) * eased)
      if (t >= 1) { stopFade(); done?.() }
    }, 40)
    fadeRef.current = { timer, dir: to > from ? 'in' : 'out' }
  }

  const showToast = (id) => {
    const song = songById(id)
    if (!song) return
    if (!activeRef.current) { pendingToastRef.current = id; return } // aún en la animación de entrada
    clearTimeout(toastTimer.current)
    setToast({ song, key: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), musicSettings.toastMs)
  }

  /** Corazón del sistema: hace sonar `id`, con fundido si ya sonaba otra. */
  const playSong = useCallback((wanted) => {
    const a = audioRef.current
    const id = resolve(wanted)
    if (!a || !id) { setPlaying(false); return }
    desiredRef.current = id
    setCurrentId(id)
    wantRef.current = true

    const startNew = () => {
      if (loadedRef.current !== id) {
        a.src = asset(songById(id).file)
        loadedRef.current = id
      }
      a.volume = 0
      Promise.resolve(a.play())
        .then(() => {
          if (!wantRef.current || loadedRef.current !== id) return
          setBlocked(false)
          setPlaying(true)
          fade(prefsRef.current.volume, musicSettings.fadeInMs)
          // Se anuncia cuando de verdad empieza a sonar una canción distinta
          // (no al retomar tras una pausa, y sí después de un intento bloqueado)
          if (announcedRef.current !== id) { announcedRef.current = id; showToast(id) }
        })
        .catch((err) => {
          if (err?.name === 'AbortError') return // la reemplazó otro cambio de canción
          wantRef.current = false // sin permiso todavía: se intenta con el próximo toque
          if (err?.name === 'NotAllowedError') setBlocked(true)
          setPlaying(false)
        })
    }

    if (loadedRef.current === id && !a.paused) {
      // Ya suena esta misma: no reiniciar, solo asegurar el volumen
      setPlaying(true)
      fade(prefsRef.current.volume, musicSettings.fadeInMs)
      return
    }
    if (!a.paused) {
      fade(0, musicSettings.fadeOutMs, () => { a.pause(); startNew() })
    } else {
      startNew() // dentro del toque: play() se llama ya mismo
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  /** Pausa (con un fundido corto). `byUser` recuerda que ella la apagó. */
  const pause = useCallback((byUser = true) => {
    const a = audioRef.current
    wantRef.current = false
    setPlaying(false)
    if (byUser) setPrefs((p) => ({ ...p, enabled: false }))
    if (!a) return
    fade(0, 350, () => { if (!wantRef.current) a.pause() })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const play = useCallback(() => {
    setPrefs((p) => ({ ...p, enabled: true }))
    playSong(desiredRef.current)
  }, [playSong])

  const toggle = useCallback(() => {
    if (wantRef.current) pause(true)
    else play()
  }, [play, pause])

  /** Elección manual desde el reproductor. */
  const select = useCallback((id) => {
    if (!isAvailable(id)) return
    manualRef.current = { id, moment: momentRef.current }
    setManualId(id)
    setPrefs((p) => ({ ...p, enabled: true }))
    playSong(id)
  }, [playSong]) // eslint-disable-line react-hooks/exhaustive-deps

  const setVolume = useCallback((v) => {
    const vol = clamp(v)
    setPrefs((p) => ({ ...p, volume: vol }))
    const a = audioRef.current
    if (!a || fadeRef.current.dir === 'out') return // no estorbar un cambio de canción
    stopFade()
    if (wantRef.current) a.volume = vol
  }, [])

  /** Para llamar dentro de un toque (al entrar, o el primer toque si ya había entrado). */
  const startIfEnabled = useCallback(() => {
    if (!prefsRef.current.enabled || wantRef.current) return
    const auto = sectionSongs[sectionRef.current]
    playSong(manualRef.current?.id || auto || desiredRef.current)
  }, [playSong])

  // Una única instancia de audio, creada una vez
  useEffect(() => {
    const a = new Audio()
    a.loop = true // cada momento repite su canción mientras ella siga ahí
    a.preload = 'auto'
    a.volume = 0
    audioRef.current = a

    const onError = () => {
      const bad = loadedRef.current
      if (!bad || !a.getAttribute('src')) return
      missingRef.current.add(bad)
      setMissing([...missingRef.current])
      loadedRef.current = null
      if (wantRef.current) {
        const other = resolve(sectionSongs[sectionRef.current])
        if (other) playSong(other)
        else { wantRef.current = false; setPlaying(false) }
      }
    }
    a.addEventListener('error', onError)

    // Comprueba qué archivos existen (sin bloquear nada)
    let alive = true
    songs.forEach((s) => {
      songExists(s).then((ok) => {
        if (!alive || ok !== false) return
        missingRef.current.add(s.id)
        setMissing([...missingRef.current])
      })
    })

    return () => {
      alive = false
      a.removeEventListener('error', onError)
      stopFade()
      clearTimeout(toastTimer.current)
      a.pause()
      a.removeAttribute('src')
      a.load()
      audioRef.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Automático: la canción de cada sección
  useEffect(() => {
    if (!active) return
    if (pendingToastRef.current) {
      const id = pendingToastRef.current
      pendingToastRef.current = null
      if (id === loadedRef.current && wantRef.current) setTimeout(() => showToast(id), 600) // tras aparecer el mundo
    }
    const auto = sectionSongs[section]
    if (!auto) return // sección sin canción propia: sigue la que venía
    momentRef.current = auto
    if (manualRef.current) {
      if (manualRef.current.moment === auto) return // mismo momento: respetar su elección
      manualRef.current = null
      setManualId(null)
    }
    if (wantRef.current) playSong(auto)
    else {
      const id = resolve(auto)
      if (id) { desiredRef.current = id; setCurrentId(id) } // sonará esta cuando le dé play
    }
  }, [section, active, playSong]) // eslint-disable-line react-hooks/exhaustive-deps

  // Un video con sonido pide silencio: pausa la música y la retoma al terminar
  useEffect(() => {
    let resumeAfter = false
    const hush = () => { if (wantRef.current) { resumeAfter = true; pause(false) } }
    const resume = () => { if (resumeAfter) { resumeAfter = false; playSong(desiredRef.current) } }
    window.addEventListener('pecysnoo:video-play', hush)
    window.addEventListener('pecysnoo:video-stop', resume)
    return () => {
      window.removeEventListener('pecysnoo:video-play', hush)
      window.removeEventListener('pecysnoo:video-stop', resume)
    }
  }, [pause, playSong])

  useEffect(() => {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)) } catch { /* sin almacenamiento */ }
  }, [prefs])

  const list = songs.map((s) => ({ ...s, available: !missing.includes(s.id) }))
  return {
    playing,
    enabled: prefs.enabled,
    volume: prefs.volume,
    current: songById(currentId),
    manualId,
    songs: list,
    hasMusic: list.some((s) => s.available),
    toast,
    blocked,
    play,
    pause,
    toggle,
    select,
    setVolume,
    startIfEnabled,
  }
}
