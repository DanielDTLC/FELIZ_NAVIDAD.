/**
 * Lee la dedicatoria final desde dedicatoria.txt (raíz del proyecto).
 * - Párrafos separados por una línea en blanco.
 * - Si el archivo no existe o está vacío, usa config.finalGift.dedication.
 */
import config from './config'

const files = import.meta.glob('/dedicatoria.txt', { query: '?raw', import: 'default', eager: true })
const raw = (Object.values(files)[0] || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim()

export const dedicationFromFile = raw.length > 0

export const dedicationParagraphs = dedicationFromFile
  ? raw.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean)
  : config.finalGift.dedication

// Si el texto del archivo ya incluye su propio "Feliz Navidad", no repetimos la línea final.
export const showClosingLine = !(dedicationFromFile && /feliz navidad/i.test(raw))
