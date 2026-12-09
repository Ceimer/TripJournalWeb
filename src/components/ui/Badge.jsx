const tones = {
  default: 'bg-primary text-dark-2',
  muted: 'border border-line bg-surface text-ink-soft',
  alert: 'border border-primary bg-dark-2 text-on-dark',
}

export default function Badge({ tone = 'default', className = '', children }) {
  return (
    <span
      className={`clip-tag inline-flex items-center px-2.5 py-1 font-ui text-[10px] font-bold uppercase tracking-[0.18em] ${tones[tone] ?? tones.default} ${className}`}
    >
      {children}
    </span>
  )
}
