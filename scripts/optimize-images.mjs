/**
 * Genera copias ligeras (WebP) de las imágenes originales para la web.
 * - NO modifica, mueve ni renombra los archivos originales.
 * - Lee de:  img/  y  "snoopy navideño/"
 * - Escribe en: public/img-web/<nombre>-640.webp y <nombre>-1600.webp
 *
 * Uso:  npm run optimize-images
 * Ejecútalo de nuevo cada vez que agregues fotos nuevas a img/.
 */
import { readdir, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = ['img', 'snoopy navideño']
const OUT = path.join(ROOT, 'public', 'img-web')
const SIZES = [640, 1600]
const EXT = /\.(jpe?g|png|webp)$/i

// Debe coincidir con slugify() de src/utils/images.js
export const slugify = (file) =>
  file.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()

await mkdir(OUT, { recursive: true })
let count = 0
for (const dir of SOURCES) {
  const abs = path.join(ROOT, dir)
  let files = []
  try { files = await readdir(abs) } catch { continue }
  for (const file of files.filter((f) => EXT.test(f))) {
    const input = path.join(abs, file)
    for (const size of SIZES) {
      const out = path.join(OUT, `${slugify(file)}-${size}.webp`)
      try {
        const [a, b] = await Promise.all([stat(input), stat(out)])
        if (b.mtimeMs >= a.mtimeMs) continue // ya está al día
      } catch { /* no existe todavía */ }
      await sharp(input).rotate()
        .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: size > 1000 ? 82 : 76 }).toFile(out)
      count++
    }
    console.log('✓', path.join(dir, file))
  }
}
console.log(`Listo: ${count} archivos generados en public/img-web/`)
