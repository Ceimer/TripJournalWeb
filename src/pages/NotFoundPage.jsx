import ButtonLink from '../components/ui/ButtonLink.jsx'
import Container from '../components/ui/Container.jsx'
import { site } from '../content/site.js'
import { usePageMeta } from '../lib/seo.js'

export default function NotFoundPage() {
  usePageMeta({
    title: `Página no encontrada — ${site.appName}`,
    description: 'La página que buscás no existe o fue movida.',
    path: '',
  })

  return (
    <Container className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50" />

      <div className="relative mx-auto max-w-2xl text-center">
        <p className="font-ui text-[10px] font-bold uppercase tracking-[0.4em] text-heading">
          // Error 404
        </p>
        <p className="mt-4 font-display text-[clamp(6rem,22vw,12rem)] leading-none text-heading">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl uppercase leading-none text-ink sm:text-4xl">
          Página no encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          La dirección que abriste no existe o cambió de lugar. Podés volver al inicio y buscar el
          documento desde ahí.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink to="/">Volver al inicio</ButtonLink>
          <ButtonLink to="/terminos" variant="secondary">
            Ver Términos
          </ButtonLink>
        </div>
      </div>
    </Container>
  )
}
