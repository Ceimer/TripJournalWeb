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
    'clip-tag flex min-h-10 w-full items-center justify-center gap-1.5 px-2 py-2 font-ui text-[11px] font-bold uppercase tracking-[0.16em] transition-colors sm:min-h-0 sm:w-auto sm:justify-start sm:px-3',
    isActive
      ? 'bg-primary text-dark-2'
      : 'text-on-dark/80 hover:bg-dark-2 hover:text-on-dark',
  ].join(' ')
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-dark-2 bg-dark/95 backdrop-blur print:hidden">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2.5 sm:h-16 sm:flex-nowrap sm:gap-3 sm:py-0">
          <Link to="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="clip-tag grid size-8 shrink-0 place-items-center bg-primary font-display text-lg leading-none text-dark-2 sm:size-9 sm:text-xl">
              TJ
            </span>
            <span className="min-w-0 leading-none">
              <span className="block whitespace-nowrap font-display text-base uppercase tracking-wide text-on-dark sm:text-lg">
                {site.shortName}
              </span>
              <span className="mt-1 hidden font-ui text-[9px] font-semibold uppercase tracking-[0.28em] text-accent sm:block">
                Legal // Panamá
              </span>
            </span>
          </Link>

          <span
            aria-hidden="true"
            className="font-ui text-[9px] font-semibold uppercase tracking-[0.22em] text-accent sm:hidden"
          >
            Legal // Panamá
          </span>

          <nav aria-label="Navegación principal" className="w-full sm:w-auto">
            <ul className="grid grid-cols-3 items-center gap-1 sm:flex">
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
