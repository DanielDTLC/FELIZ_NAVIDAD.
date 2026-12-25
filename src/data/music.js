/**
 * ════════════════════════════════════════════════════════════════
 *  MÚSICA · tres canciones, tres momentos
 * ════════════════════════════════════════════════════════════════
 *  Los archivos viven en public/audio/.
 *  Si falta alguno, la página sigue funcionando con los demás.
 */

export const songs = [
  {
    id: 'snow-flower',
    title: 'Snow Flower (feat. Peakboy)',
    artist: 'V',
    file: 'audio/snow-flower.mp3',
    moment: 'La magia de entrar a nuestro mundo navideño',
  },
  {
    id: 'close-to-you',
    title: '(They Long To Be) Close To You',
    artist: 'Carpenters',
    file: 'audio/close-to-you.mp3',
    moment: 'Nuestros recuerdos y sentimientos',
  },
  {
    id: 'snowman',
    title: 'Snowman',
    artist: 'Sia',
    file: 'audio/snowman.mp3',
    moment: 'La carta y el regalo final',
  },
  {
    id: 'time-is-tearing-us-apart',
    title: 'Time Is Tearing Us Apart',
    artist: '', // el archivo no trae artista: agrégalo aquí si quieres que se muestre
    file: 'audio/time-is-tearing-us-apart.mp3',
    moment: 'La espera hasta Navidad',
    onlyCountdown: true, // solo en la cuenta regresiva: no aparece en la lista del mundo navideño
  },
]

/**
 * Qué canción acompaña cada sección.
 * null = la sección no cambia la música (sigue la que venía sonando).
 * "Sorpresas" está entre los recuerdos y la carta, así que deja seguir Close To You.
 * Snowman empieza en la carta y sigue, sin reiniciarse, hasta el regalo final.
 * La cuenta regresiva tiene su propia canción; la pantalla de la clave va en silencio.
 */
export const sectionSongs = {
  countdown: 'time-is-tearing-us-apart', // pantalla de la cuenta regresiva (antes de Navidad)
  home: 'snow-flower',
  story: 'snow-flower',
  memories: 'close-to-you',
  surprises: null,
  letter: 'snowman',
  final: 'snowman',
}

export const musicSettings = {
  defaultVolume: 0.45,
  fadeOutMs: 1200, // bajar la canción que suena
  fadeInMs: 1500, // subir la nueva (en total, unos 2,7 s)
  toastMs: 4500, // cuánto se ve "Ahora suena para ti ❤️"
  toastLabel: 'Ahora suena para ti ❤️',
}

export const songById = (id) => songs.find((s) => s.id === id) || null
