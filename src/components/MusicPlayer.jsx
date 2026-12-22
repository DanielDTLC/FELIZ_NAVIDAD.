import { useEffect, useRef, useState } from 'react'
import { Music, Pause, SkipForward, Volume2, VolumeX, Volume1 } from 'lucide-react'
import config from '../data/config'

/** Botón flotante de música con control de volumen. */
export default function MusicPlayer({ music }) {
  const { playing, toggle, volume, setVolume, source, next, trackCount, trackIndex, trackName } = music
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => { if (!wrapRef.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])

  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  const sourceLabel = source === 'musicbox' ? 'Cajita musical · Noche de paz' : (trackName || config.music.title)

  return (
    <div className={`music-player ${playing ? 'is-playing' : ''}`} ref={wrapRef}>
      {open && (
        <div className="music-panel" role="group" aria-label="Volumen de la música">
          <p className="music-title">
            <span className="music-title-name">{sourceLabel}</span>
            {trackCount > 1 && <small>Canción {trackIndex + 1} de {trackCount}</small>}
          </p>
          <div className="music-volume">
            <button type="button" className="icon-btn icon-btn--sm" onClick={() => setVolume(volume === 0 ? config.music.defaultVolume : 0)} aria-label={volume === 0 ? 'Activar sonido' : 'Silenciar'}>
              <VolIcon size={16} />
            </button>
            <input
              type="range" min="0" max="1" step="0.01" value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volumen" style={{ '--val': `${volume * 100}%` }}
            />
            {trackCount > 1 && (
              <button type="button" className="icon-btn icon-btn--sm" onClick={next} aria-label="Siguiente canción" title="Siguiente canción">
                <SkipForward size={16} />
              </button>
            )}
          </div>
        </div>
      )}
      <button type="button" className="music-volume-toggle icon-btn" onClick={() => setOpen((o) => !o)} aria-label="Ajustar volumen" aria-expanded={open}>
        <VolIcon size={16} />
      </button>
      <button
        type="button"
        className="music-main"
        onClick={toggle}
        disabled={trackCount === 0 && source === 'none'}
        aria-label={playing ? 'Pausar música' : 'Reproducir música'}
        title={sourceLabel}
      >
        {playing ? (
          <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
        ) : (
          <Music size={20} aria-hidden="true" />
        )}
        {playing && <Pause size={12} className="music-main-pause" aria-hidden="true" />}
      </button>
    </div>
  )
}
