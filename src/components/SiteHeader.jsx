import { Link, NavLink } from 'react-router-dom'
import Container from './ui/Container.jsx'
import { site } from '../content/site.js'

const navItems = [
  { to: '/', label: 'Inicio', code: '01', end: true },
  { to: '/terminos', label: 'Términos', code: '02' },
  { to: '/privacidad', label: 'Privacidad', code: '03' },
]

function navClassName({ isActive }) {
  return [
    'clip-tag flex items-center gap-1.5 px-2 py-2 font-ui text-[10px] font-bold uppercase tracking-[0.16em] transition-colors sm:px-3 sm:text-[11px]',
    isActive
      ? 'bg-primary text-dark-2'
      : 'text-on-dark/80 hover:bg-dark-2 hover:text-on-dark',
  ].join(' ')
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-dark-2 bg-dark/95 backdrop-blur print:hidden">
      <Container>
        <div className="flex h-16 items-center justify-between gap-3">
          <Link to="/" className="group flex min-w-0 items-center gap-3">
            <span className="clip-tag grid size-9 shrink-0 place-items-center bg-primary font-display text-xl leading-none text-dark-2">
              TJ
            </span>
            <span className="min-w-0 leading-none">
              <span className="block truncate font-display text-lg uppercase tracking-wide text-on-dark">
                {site.shortName}
              </span>
              <span className="mt-1 block font-ui text-[9px] font-semibold uppercase tracking-[0.28em] text-accent">
                Legal // Panamá
              </span>
            </span>
          </Link>

          <nav aria-label="Navegación principal">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={navClassName}>
                    <span aria-hidden="true" className="hidden text-[9px] sm:inline">
                      {item.code}
                    </span>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  )
}
