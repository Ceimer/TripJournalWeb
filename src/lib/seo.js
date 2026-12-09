import { useEffect } from 'react'

function setMeta(attribute, key, content) {
  if (!content) return
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/**
 * Actualiza título, descripción, canonical y metadatos Open Graph de la página.
 * La URL canónica se construye con el origen actual + el base path de Vite,
 * así no hay que hardcodear el dominio de GitHub Pages.
 */
export function usePageMeta({ title, description, path = '' }) {
  useEffect(() => {
    if (title) document.title = title

    const origin = window.location.origin
    const base = import.meta.env.BASE_URL
    const canonical = `${origin}${base}${path.replace(/^\//, '')}`

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', canonical)
    setMeta('property', 'og:locale', 'es_PA')
    setCanonical(canonical)
  }, [title, description, path])
}
