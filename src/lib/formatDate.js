const dateFormatter = new Intl.DateTimeFormat('es-PA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/**
 * Formatea una fecha ISO (YYYY-MM-DD) en español.
 * Devuelve el valor original si la fecha no es válida.
 */
export function formatDate(isoDate) {
  if (!isoDate) return ''
  const date = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return isoDate
  return dateFormatter.format(date)
}
