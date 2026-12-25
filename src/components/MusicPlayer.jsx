import { useEffect, useRef, useState } from 'react'
import { ListMusic, Music, Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react'
import { musicSettings } from '../data/music'

/** Barritas que se mueven mientras suena. */
const Eq = ({ small = false }) => (
  <span className={`eq ${small ? 'eq--sm' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>
)

/**
 * Reproductor flotante: botón principal (play/pausa), panel con la canción actual,
 * las tres canciones para elegir y el volumen. Además, el aviso "Ahora suena para ti ❤️"
 * cada vez que cambia la canción.
 */
export default function MusicPlayer({ music }) {
  const { playing, toggle, volume, setVolume, current, songs, select, manualId, toast, hasMusic, blocked } = music
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!hasMusic) return null

  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  const label = current ? `${current.title}${current.artist ? ` — ${current.artist}` : ''}` : 'Música'
  // La canción de la espera solo aparece en la lista mientras es la que suena
  const listed = songs.filter((s) => !s.onlyCountdown || s.id === current?.id)

  return (
    <div className={`music-player ${playing ? 'is-playing' : ''}`} ref={wrapRef}>
      {toast && !open && (
        <div key={toast.key} className="music-toast" role="status" aria-live="polite">
          <span className="music-toast-label">{musicSettings.toastLabel}</span>
          <strong>{toast.song.title}</strong>
          {toast.song.artist && <span className="music-toast-artist">{toast.song.artist}</span>}
        </div>
      )}

      {blocked && !playing && !open && (
        <p className="music-hint" role="status">
          <span aria-hidden="true">🔊</span> Toca la pantalla para escuchar la música
        </p>
      )}

      {open && (
        <div className="music-panel" role="group" aria-label="Música">
          <p className="music-now">
            {playing ? <Eq small /> : <Music size={13} aria-hidden="true" />}
            <span>{playing ? 'Sonando ahora' : 'En pausa'}</span>
          </p>
          <p className="music-title">
            <span className="music-title-name">{current?.title}</span>
            {current?.artist && <small>{current.artist}</small>}
          </p>

          <ul className="music-songs" aria-label="Elegir canción">
            {listed.map((s) => {
              const isCurrent = current?.id === s.id
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`music-song ${isCurrent ? 'is-current' : ''}`}
                    onClick={() => select(s.id)}
                    disabled={!s.available}
                    aria-current={isCurrent ? 'true' : undefined}
                    aria-label={`${s.title}${s.artist ? `, ${s.artist}` : ''}${s.available ? '' : ' (no disponible)'}`}
                  >
                    <span className="music-song-icon" aria-hidden="true">
                      {isCurrent && playing ? <Eq small /> : <Play size={12} />}
                    </span>
                    <span className="music-song-text">
                      <span className="music-song-title">{s.title}</span>
                      <span className="music-song-artist">
                        {s.available ? s.artist : 'No disponible'}
                        {isCurrent && manualId === s.id && ' · elegida por ti'}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="music-volume">
            <button
              type="button"
              className="icon-btn icon-btn--sm"
              onClick={() => setVolume(volume === 0 ? musicSettings.defaultVolume : 0)}
              aria-label={volume === 0 ? 'Activar sonido' : 'Silenciar'}
            >
              <VolIcon size={16} />
            </button>
            <input
              type="range" min="0" max="1" step="0.01" value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volumen" style={{ '--val': `${volume * 100}%` }}
            />
          </div>
        </div>
      )}

      <button
        type="button"
        className="music-volume-toggle icon-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Canciones y volumen"
        aria-expanded={open}
        title="Canciones y volumen"
      >
        <ListMusic size={17} />
      </button>
      <button
        type="button"
        className="music-main"
        onClick={toggle}
        aria-label={playing ? `Pausar música: ${label}` : `Reproducir música: ${label}`}
        title={label}
      >
        {playing ? <Eq /> : <Music size={20} aria-hidden="true" />}
        <span className="music-main-pause" aria-hidden="true">{playing ? <Pause size={12} /> : <Play size={12} />}</span>
      </button>
    </div>
  )
}
