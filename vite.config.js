import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cp } from 'node:fs/promises'
import { existsSync } from 'node:fs'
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

export default defineConfig({
  base: './',
  plugins: [react(), copyOriginalImages()],
  server: { host: true },
})
