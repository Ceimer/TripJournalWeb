import { Link } from 'react-router-dom'
import Container from './ui/Container.jsx'
import { site } from '../content/site.js'

const marqueeItems = [
  'Términos y Condiciones',
  'Política de Privacidad',
  'Eliminación de cuenta',
  'Trip Journal Panamá',
  'Documentación oficial',
]

const marqueeStrip = [...marqueeItems, ...marqueeItems]

export default function SiteFooter() {
  return (
    <footer className="mt-20 bg-dark-2 text-on-dark print:hidden">
      <div className="overflow-hidden bg-primary py-2 text-dark-2">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center" aria-hidden={half === 1}>
              {marqueeStrip.map((item, index) => (
                <span
                  key={`${half}-${index}`}
                  className="flex items-center gap-4 px-4 font-ui text-[11px] font-bold uppercase tracking-[0.22em]"
                >
                  {item}
                  <span aria-hidden="true" className="size-1.5 bg-dark-2" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container className="py-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl uppercase leading-[0.9] text-on-dark">
              Trip
              <br />
              Journal
            </p>
            <p className="mt-3 max-w-xs text-sm text-on-dark/70">{site.tagline}</p>
            <p className="mt-4 font-ui text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
              Panamá // Legal
            </p>
          </div>

          <nav aria-label="Documentos legales" className="font-ui text-[11px] uppercase tracking-wider">
            <p className="mb-3 font-bold text-accent">Documentos</p>
            <ul className="space-y-2">
              <li>
                <Link
                  className="inline-flex min-h-9 items-center text-on-dark/80 transition-colors hover:text-on-dark"
                  to="/terminos"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-9 items-center text-on-dark/80 transition-colors hover:text-on-dark"
                  to="/privacidad"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-9 items-center text-primary transition-colors hover:text-on-dark"
                  to="/eliminar-cuenta"
                >
                  Eliminar cuenta
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-9 items-center text-on-dark/80 transition-colors hover:text-on-dark"
                  to="/"
                >
                  Inicio
                </Link>
              </li>
            </ul>
          </nav>

          <div className="font-ui text-[11px] uppercase tracking-wider">
            <p className="mb-3 font-bold text-accent">Contacto</p>
            <a
              className="inline-block break-all py-2 text-on-dark/80 normal-case tracking-normal transition-colors hover:text-on-dark"
              href={`mailto:${site.contactEmail}`}
            >
              {site.contactEmail}
            </a>
            <p className="mt-4 text-[10px] leading-relaxed text-on-dark/60 normal-case tracking-normal">
              Para consultas sobre privacidad, términos o soporte de la aplicación.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-on-dark/15 pt-6 font-ui text-[10px] uppercase tracking-[0.18em] text-on-dark/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.appName}
          </p>
          <p>Sitio oficial de documentación legal</p>
        </div>
      </Container>
    </footer>
  )
}
