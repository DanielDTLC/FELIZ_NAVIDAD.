import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cp } from 'node:fs/promises'
import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'

/**
 * Las carpetas originales (img/ y "snoopy navideño/") viven en la raíz del proyecto.
 * En desarrollo Vite las sirve directamente (/img/...).
 * Al compilar, este plugin las copia tal cual a dist/ para que las rutas sigan funcionando.
 */
const ORIGINAL_FOLDERS = ['img', 'snoopy navideño']

function copyOriginalImages() {
  let outDir = 'dist'
  return {
    name: 'copy-original-images',
    apply: 'build',
    configResolved(cfg) { outDir = cfg.build.outDir },
    async closeBundle() {
      for (const dir of ORIGINAL_FOLDERS) {
        if (existsSync(dir)) await cp(dir, path.join(outDir, dir), { recursive: true })
      }
    },
  }
}

/**
 * Lista de canciones: todas las de public/audio/ (mp3, m4a, ogg, wav), en orden por nombre.
 * Se importa como `virtual:playlist`. En desarrollo, al agregar o quitar una canción
 * la página se recarga sola.
 */
const AUDIO_DIR = 'public/audio'
const AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|wav)$/i

function audioPlaylist() {
  const id = 'virtual:playlist'
  const resolved = '\0' + id
  const list = () => (existsSync(AUDIO_DIR) ? readdirSync(AUDIO_DIR) : [])
    .filter((f) => AUDIO_EXT.test(f))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric: true, sensitivity: 'base' }))
  return {
    name: 'audio-playlist',
    resolveId(source) { return source === id ? resolved : null },
    load(source) { return source === resolved ? `export default ${JSON.stringify(list())}` : null },
    configureServer(server) {
      const dir = path.resolve(AUDIO_DIR)
      server.watcher.add(dir)
      const refresh = (file) => {
        if (!path.resolve(file).startsWith(dir) || !AUDIO_EXT.test(file)) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), copyOriginalImages(), audioPlaylist()],
  server: { host: true },
})
