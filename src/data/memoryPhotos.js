/**
 * Fotos de la línea del tiempo, detectadas automáticamente.
 * Guarda en img/recuerdos/ un archivo llamado recuerdo-1.jpg, recuerdo-2.png, …
 * (el número es la posición del recuerdo en memories.js). Si existe, reemplaza al dibujo.
 */
const files = import.meta.glob('/img/recuerdos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  query: '?url', import: 'default', eager: true,
})

const byNumber = {}
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/recuerdo[-_ ]?(\d+)\.[a-z]+$/i)
  if (m) byNumber[Number(m[1])] = url
}

/** URL de la foto para el recuerdo n (empezando en 1), o null. */
export const memoryPhotoFor = (n) => byNumber[n] || null

/* Videos: img/recuerdos/recuerdo-N.mp4 (o .webm / .mov). Si hay video, tiene prioridad sobre la foto. */
const videoFiles = import.meta.glob('/img/recuerdos/*.{mp4,webm,mov,MP4,WEBM,MOV}', {
  query: '?url', import: 'default', eager: true,
})
const videoByNumber = {}
for (const [path, url] of Object.entries(videoFiles)) {
  const m = path.match(/recuerdo[-_ ]?(\d+)\.[a-z0-9]+$/i)
  if (m) videoByNumber[Number(m[1])] = url
}

/** URL del video para el recuerdo n (empezando en 1), o null. */
export const memoryVideoFor = (n) => videoByNumber[n] || null
