import { Link } from 'react-router-dom'

const variants = {
  primary: 'clip-tag bg-primary text-dark-2 hover:bg-dark-2 hover:text-on-dark',
  secondary:
    'border border-line-strong bg-surface/70 text-ink hover:border-dark-2 hover:bg-dark-2 hover:text-on-dark',
}

const base =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 font-ui text-xs font-bold uppercase tracking-[0.18em] transition-colors'

/**
 * Botón de navegación interna. Con `href` renderiza un enlace externo,
 * manteniendo el mismo aspecto y las mismas áreas táctiles.
 */
export default function ButtonLink({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} className={classes} {...rest}>
      {children}
    </Link>
  )
}
