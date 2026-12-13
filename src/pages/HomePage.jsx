import { Link } from 'react-router-dom'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import Container from '../components/ui/Container.jsx'
import { privacy, terms } from '../content/index.js'
import { site } from '../content/site.js'
import { formatDate } from '../lib/formatDate.js'
import { usePageMeta } from '../lib/seo.js'

const tickerItems = ['Términos y Condiciones', 'Política de Privacidad', 'Trip Journal Panamá']

const features = [
  {
    title: 'Siempre disponible',
    text: 'Las páginas son estáticas y funcionan sin iniciar sesión, desde cualquier dispositivo.',
  },
  {
    title: 'Sin cookies',
    text: 'Este sitio no usa cookies de seguimiento ni herramientas de analítica.',
  },
  {
    title: 'Versión vigente',
    text: 'Cada documento indica su versión y fecha de última actualización.',
  },
]

export default function HomePage() {
  usePageMeta({
    title: `${site.appName} — Documentos legales`,
    description:
      'Términos y Condiciones y Política de Privacidad de Trip Journal Panamá, la app de retos turísticos gamificados.',
    path: '',
  })

  const docs = [terms, privacy]
  const isDraft = docs.some((doc) => doc.status === 'draft')

  const meta = [
    { label: 'Documentos', value: String(docs.length).padStart(2, '0') },
    { label: 'Versión', value: site.termsVersion },
    { label: 'Actualizado', value: formatDate(site.effectiveDate) },
    {
      label: 'Estado',
      value: site.legalStatus === 'published' ? 'Vigente' : 'Borrador',
      accent: true,
    },
  ]

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-70" />
        <div
          aria-hidden="true"
          className="absolute -right-24 top-0 hidden h-full w-40 -skew-x-12 bg-primary/10 lg:block"
        />
        <div aria-hidden="true" className="absolute right-40 top-0 hidden h-full w-px bg-line lg:block" />

        <Container className="relative py-16 sm:py-24">
          <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-primary" />
                <p className="font-ui text-[10px] font-bold uppercase tracking-[0.35em] text-heading">
                  // Documentación legal oficial
                </p>
              </div>

              <h1 className="mt-5 font-display text-[clamp(3.5rem,11vw,8.5rem)] uppercase leading-[0.82] tracking-tight text-ink">
                Trip
                <br />
                Journal
                <span className="mt-3 block text-[0.4em] leading-none tracking-[0.2em] text-heading">
                  Panamá
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-ink-soft">{site.tagline}</p>
              <p className="mt-2 max-w-lg text-sm text-ink-soft">
                Acá vas a encontrar las condiciones de uso y la política de privacidad vigentes de
                la aplicación.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/terminos">
                  Términos y Condiciones
                  <span aria-hidden="true">↗</span>
                </ButtonLink>
                <ButtonLink to="/privacidad" variant="secondary">
                  Política de Privacidad
                </ButtonLink>
              </div>
            </div>

            <aside className="clip-corner relative bg-dark p-5 text-on-dark">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
              <div className="flex items-center justify-between">
                <span className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
                  Data // Legal
                </span>
                <span aria-hidden="true" className="size-2 bg-primary" />
              </div>

              <dl className="mt-5 space-y-3 font-ui text-[10px] uppercase tracking-[0.16em]">
                {meta.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-on-dark/15 pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-on-dark/70">{item.label}</dt>
                    <dd className={item.accent ? 'font-bold text-primary' : 'text-on-dark'}>
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 text-[10px] leading-relaxed text-on-dark/60">
                URLs públicas para tiendas y para el flujo de aceptación dentro de la app.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <div className="overflow-hidden border-b border-line bg-primary py-2 text-dark-2">
        <div className="marquee-track flex w-max items-center">
          {[0, 1].map((half) => (
            <div key={half} className="flex items-center" aria-hidden={half === 1}>
              {[...tickerItems, ...tickerItems].map((item, index) => (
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

      <Container className="py-14 sm:py-20">
        <div className="flex items-end justify-between gap-6 border-b border-line pb-4">
          <h2 className="font-display text-3xl uppercase leading-none text-ink">Documentos</h2>
          <span className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-ink-soft">
            02 archivos
          </span>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {docs.map((doc, index) => (
            <article
              key={doc.slug}
              className="group clip-corner relative border border-line bg-surface p-6 transition-colors hover:border-primary"
            >
              <span
                aria-hidden="true"
                className="clip-tag absolute right-0 top-0 bg-primary px-3 py-1 font-ui text-[10px] font-bold text-dark-2"
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-heading">
                {doc.slug === 'terminos' ? 'Uso y condiciones' : 'Datos y privacidad'}
              </p>

              <h3 className="mt-3 max-w-[85%] font-display text-3xl uppercase leading-none text-ink">
                {doc.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink-soft">{doc.subtitle}</p>

              <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-4 font-ui text-[10px] uppercase tracking-[0.14em]">
                <div>
                  <dt className="text-ink-soft">Versión</dt>
                  <dd className="mt-1 text-ink">{doc.version}</dd>
                </div>
                <div>
                  <dt className="text-ink-soft">Actualizado</dt>
                  <dd className="mt-1 text-ink">{formatDate(doc.updatedAt)}</dd>
                </div>
              </dl>

              <Link
                to={`/${doc.slug}`}
                className="mt-4 inline-flex min-h-10 items-center gap-2 font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-heading transition-colors group-hover:text-ink"
              >
                Abrir documento
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </article>
          ))}
        </div>

        {isDraft && (
          <aside className="clip-corner mt-8 border-l-2 border-primary bg-primary/10 px-4 py-3 text-sm text-ink-soft">
            <span className="font-ui font-bold uppercase tracking-wider text-ink">Aviso:</span> los
            documentos están en proceso de integración y todavía no deben considerarse la versión
            publicada.
          </aside>
        )}
      </Container>

      <section className="border-y border-line bg-dark text-on-dark">
        <Container>
          <div className="grid items-center gap-6 py-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:py-12">
            <div>
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
                03 // Baja de cuenta
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase leading-none sm:text-4xl">
                ¿Querés eliminar tu cuenta?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-on-dark/70">
                Mandá la solicitud y te confirmamos por correo cuando esté procesada. También
                explicamos qué datos se eliminan y qué puede conservarse.
              </p>
            </div>

            <div className="flex flex-col items-start gap-2">
              <ButtonLink to="/eliminar-cuenta">
                Solicitar eliminación
                <span aria-hidden="true">↗</span>
              </ButtonLink>
              <Link
                to="/terminos#politica-de-eliminacion-de-cuentas-y-datos"
                className="inline-flex min-h-10 items-center font-ui text-[11px] font-bold uppercase tracking-[0.2em] text-on-dark/70 underline decoration-on-dark/30 underline-offset-4 transition-colors hover:text-on-dark"
              >
                Leer la política de eliminación
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-surface/60">
        <Container>
          <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {features.map((feature, index) => (
              <div key={feature.title} className="py-7 sm:px-6 sm:py-9 sm:first:pl-0 sm:last:pr-0">
                <span
                  aria-hidden="true"
                  className="font-ui text-[10px] font-bold tracking-[0.25em] text-heading"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-2 font-display text-xl uppercase leading-none text-ink">
                  {feature.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{feature.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
