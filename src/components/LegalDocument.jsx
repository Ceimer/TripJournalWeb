import { Link } from 'react-router-dom'
import Badge from './ui/Badge.jsx'
import Container from './ui/Container.jsx'
import LegalBlocks from './LegalBlocks.jsx'
import LegalSection from './LegalSection.jsx'
import TableOfContents from './TableOfContents.jsx'
import { site } from '../content/site.js'
import { formatDate } from '../lib/formatDate.js'
import { usePageMeta } from '../lib/seo.js'

export default function LegalDocument({ doc }) {
  usePageMeta({
    title: `${doc.title} — ${site.appName}`,
    description: doc.subtitle,
    path: doc.slug,
  })

  const docCode = doc.slug === 'terminos' ? '01' : '02'

  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="border-b border-line pb-8 print:border-none">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Documento legal</Badge>
            <Badge tone="muted">DOC // {docCode}</Badge>
            {doc.status === 'draft' && <Badge tone="alert">Borrador</Badge>}
          </div>

          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.9] tracking-tight text-ink sm:text-6xl">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-2xl text-ink-soft">{doc.subtitle}</p>

          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 font-ui text-[10px] font-semibold uppercase tracking-[0.18em]">
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Versión</dt>
              <dd className="text-heading">{doc.version}</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-soft">Última actualización</dt>
              <dd className="text-ink">
                <time dateTime={doc.updatedAt}>{formatDate(doc.updatedAt)}</time>
              </dd>
            </div>
          </dl>
        </header>

        <div className="grid gap-10 pt-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <TableOfContents sections={doc.sections} />

          <article className="legal-prose min-w-0">
            {doc.intro?.length > 0 && (
              <div className="mb-10 border-l-2 border-primary bg-surface/60 py-4 pl-5 pr-4 text-ink">
                <LegalBlocks blocks={doc.intro} />
              </div>
            )}

            {doc.sections.map((section, index) => (
              <LegalSection key={section.id} section={section} index={index} />
            ))}

            <footer className="clip-corner mt-12 border border-line bg-surface p-5 print:border-none print:bg-transparent">
              <p className="!mb-1 font-ui text-[10px] font-bold uppercase tracking-[0.25em] text-heading">
                ¿Tenés dudas sobre este documento?
              </p>
              <p className="!mb-0 text-sm">
                Escribinos a{' '}
                <a className="inline-block break-all py-1" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>{' '}
                y te respondemos a la brevedad.
              </p>
              <p className="!mb-0 mt-2 text-sm">
                ¿Querés eliminar tu cuenta?{' '}
                <Link
                  className="inline-block py-1 font-medium text-heading underline decoration-heading/40 underline-offset-4 transition-colors hover:text-ink"
                  to="/eliminar-cuenta"
                >
                  Enviá la solicitud acá
                </Link>
                .
              </p>
            </footer>
          </article>
        </div>
      </div>
    </Container>
  )
}
