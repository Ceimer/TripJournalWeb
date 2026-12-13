import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router no restaura el scroll al cambiar de ruta:
 * - con hash, lleva al elemento (respetando `scroll-padding-top` del header);
 * - sin hash, vuelve al inicio de la página.
 *
 * Al entrar directo con hash, el navegador scrollea antes de que las fuentes
 * terminen de cargar; por eso se repite el salto cuando `document.fonts` está listo.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return undefined
    }

    const id = decodeURIComponent(hash.slice(1))
    let cancelled = false

    const scrollToTarget = () => {
      const target = document.getElementById(id)
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }

    scrollToTarget()

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) scrollToTarget()
      })
    }

    return () => {
      cancelled = true
    }
  }, [pathname, hash])

  return null
}
