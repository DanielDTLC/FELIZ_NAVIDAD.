/**
 * Utilidades de rutas de imágenes.
 * - originalSrc(): la imagen original dentro de img/ (o de otra carpeta)
 * - webSrc(): la copia optimizada generada por `npm run optimize-images`
 * El componente SmartImage intenta primero la versión optimizada y,
 * si no existe, usa automáticamente la original.
 */
const BASE = import.meta.env.BASE_URL || '/'

// Debe coincidir con scripts/optimize-images.mjs
export const slugify = (file) =>
  file.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()

export const originalSrc = (file, folder = 'img') =>
  `${BASE}${encodeURIComponent(folder)}/${encodeURIComponent(file)}`

export const webSrc = (file, size = 640) => `${BASE}img-web/${slugify(file)}-${size}.webp`

export const asset = (p) => `${BASE}${p.replace(/^\//, '')}`

export const SNOOPY = { file: 'Snoopy y Woodstock Celebran la Navidad.png', folder: 'snoopy navideño' }
