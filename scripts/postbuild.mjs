// GitHub Pages no reescribe rutas de una SPA.
// Copiamos index.html a 404.html para que /terminos y /privacidad
// funcionen al entrar directo o al recargar la página.
import { copyFile, access } from 'node:fs/promises'
import { constants } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const indexFile = resolve(dist, 'index.html')
const fallbackFile = resolve(dist, '404.html')

try {
  await access(indexFile, constants.R_OK)
} catch {
  console.error('[postbuild] No se encontró dist/index.html. Ejecutá "npm run build".')
  process.exit(1)
}

await copyFile(indexFile, fallbackFile)
console.log('[postbuild] dist/404.html generado para el fallback de rutas de GitHub Pages.')
