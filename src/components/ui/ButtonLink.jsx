import { Link } from 'react-router-dom'

const variants = {
  primary: 'clip-tag bg-primary text-dark-2 hover:bg-dark-2 hover:text-on-dark',
  secondary:
    'border border-line-strong bg-surface/70 text-ink hover:border-dark-2 hover:bg-dark-2 hover:text-on-dark',
}

export default function ButtonLink({ to, variant = 'primary', className = '', children }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 font-ui text-xs font-bold uppercase tracking-[0.18em] transition-colors ${variants[variant] ?? variants.primary} ${className}`}
    >
      {children}
    </Link>
  )
}
