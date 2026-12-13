import { Link } from 'react-router-dom'
import Badge from '../components/ui/Badge.jsx'
import ButtonLink from '../components/ui/ButtonLink.jsx'
import Container from '../components/ui/Container.jsx'
import { site } from '../content/site.js'
import { usePageMeta } from '../lib/seo.js'

const deletedData = [
  'Información de perfil.',
  'Progreso, nivel y experiencia.',
  'Retos completados y fechas de progreso.',
  'Estadísticas asociadas a la cuenta.',
  'Datos internos vinculados a la cuenta.',
]

const retainedData = [
  'Registros técnicos mínimos.',
  'Información que debamos conservar por obligaciones legales.',
  'Datos necesarios para investigaciones de seguridad o prevención de fraude.',
]

const steps = [
  {
    title: 'Iniciá la solicitud',
    text: 'Usá el botón de solicitud: abre el formulario en una pestaña nueva o, si el formulario no está disponible, un correo ya redactado. No hace falta iniciar sesión.',
  },
  {
    title: 'Identificá tu cuenta',
    text: 'Indicá el correo de Google con el que te registraste en la app. Si usaste otro correo, aclaralo en el formulario.',
  },
  {
    title: 'Confirmá el envío',
    text: 'Revisá los datos antes de enviar. El formulario registra la solicitud con fecha y hora.',
  },
  {
    title: 'Esperá la respuesta',
    text: 'Te escribimos al correo indicado para confirmar que la cuenta fue eliminada o para pedirte información adicional.',
  },
]

const meta = [
  { label: 'Canal', value: 'Formulario' },
  { label: 'Respuesta', value: 'Por correo' },
  { label: 'Costo', value: 'Sin costo' },
]

const requestSubject = 'Solicitud de eliminación de cuenta — Trip Journal Panamá'
const requestBody = [
  'Hola, quiero solicitar la eliminación de mi cuenta de Trip Journal Panamá.',
  '',
  'Correo con el que me registré:',
  'Nombre de usuario o perfil:',
  'Comentarios (opcional):',
].join('\n')

const mailtoHref = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
  requestSubject,
)}&body=${encodeURIComponent(requestBody)}`

const externalButton =
  'clip-tag w-full bg-primary px-5 py-3.5 text-center font-ui text-xs font-bold uppercase tracking-[0.18em] text-dark-2 transition-colors hover:bg-dark-2 hover:text-on-dark'

function RequestButton({ hasForm, className = '' }) {
  const children = (
    <>
      {hasForm ? 'Abrir formulario' : 'Escribir la solicitud'}
      <span aria-hidden="true"> ↗</span>
      {hasForm && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
    </>
  )

  if (hasForm) {
    return (
      <a
        className={`${externalButton} ${className}`}
        href={site.accountDeletionFormUrl}
        target="_blank"
        rel="noreferrer noopener"
      >
        {children}
      </a>
    )
  }

  return (
    <a className={`${externalButton} ${className}`} href={mailtoHref}>
      {children}
    </a>
  )
}

function Section({ index, title, children }) {
  return (
    <section className="border-t border-line pt-8">
      <div className="flex items-baseline gap-3">
        <span
          aria-hidden="true"
          className="font-ui text-[10px] font-bold tracking-[0.25em] text-heading"
        >
          {String(index).padStart(2, '0')}
        </span>
        <h2 className="font-display text-2xl uppercase leading-none text-ink">{title}</h2>
      </div>
      <div className="mt-4 space-y-4 text-ink-soft">{children}</div>
    </section>
  )
}

export default function DeleteAccountPage() {
  usePageMeta({
    title: `Eliminar cuenta — ${site.appName}`,
    description:
      'Solicitá la eliminación de tu cuenta de Trip Journal Panamá: qué datos se eliminan, qué puede conservarse y cómo enviar la solicitud.',
    path: 'eliminar-cuenta',
  })

  const hasForm = Boolean(site.accountDeletionFormUrl)

  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Solicitud // Cuenta</Badge>
            <Badge tone="muted">DOC // 03</Badge>
            <Badge tone="alert">Requisito de tienda</Badge>
          </div>

          <h1 className="mt-5 font-display text-4xl uppercase leading-[0.9] tracking-tight text-ink sm:text-6xl">
            Eliminar cuenta
          </h1>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Desde acá podés pedir que eliminemos tu cuenta de {site.appName} y los datos asociados.
            {hasForm
              ? ' La solicitud se envía por un formulario y la procesa el equipo de soporte.'
              : ' La solicitud se envía por correo y la procesa el equipo de soporte.'}
          </p>

          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 font-ui text-[10px] font-semibold uppercase tracking-[0.18em]">
            {meta.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <dt className="text-ink-soft">{item.label}</dt>
                <dd className="text-heading">{item.value}</dd>
              </div>
            ))}
          </dl>

          <RequestButton hasForm={hasForm} className="mt-6 lg:hidden" />
        </header>

        <div className="grid gap-10 pt-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="space-y-8">
            <Section index={1} title="Antes de enviar la solicitud">
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  La eliminación de la cuenta puede ser <strong className="font-semibold text-ink">irreversible</strong>
                  : no se puede recuperar el progreso, el nivel ni los retos completados.
                </li>
                <li>
                  Las fotografías de los retos se guardan en tu teléfono, no en nuestros servidores.
                  Si querés conservarlas, no borres los datos de la app antes de terminar el trámite.
                </li>
                <li>
                  Eliminar la cuenta no desinstala la aplicación ni borra archivos locales del
                  dispositivo.
                </li>
              </ul>
            </Section>

            <Section index={2} title="Cómo enviar la solicitud">
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="clip-tag mt-0.5 grid size-6 shrink-0 place-items-center bg-dark-2 font-ui text-[10px] font-bold text-on-dark"
                    >
                      {index + 1}
                    </span>
                    <p className="!mb-0">
                      <strong className="font-semibold text-ink">{step.title}.</strong>{' '}
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </Section>

            <Section index={3} title="Qué datos se eliminan">
              <p>Cuando se procesa la solicitud, se eliminan de forma permanente:</p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                {deletedData.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Section>

            <Section index={4} title="Qué puede conservarse">
              <p>
                Algunos registros mínimos pueden conservarse de forma temporal por razones
                técnicas, legales, de seguridad o de prevención de fraude:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                {retainedData.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Section>

            <Section index={5} title="Tiempo de procesamiento">
              <p>
                Las solicitudes se procesan dentro de un período razonable. Si necesitás enviar
                información adicional o consultar el estado del trámite, respondé al correo de
                confirmación.
              </p>
              <p className="!mb-0">
                El detalle legal está en los{' '}
                <Link
                  className="inline-block py-1 font-medium text-heading underline decoration-heading/40 underline-offset-4 transition-colors hover:text-ink"
                  to="/terminos#politica-de-eliminacion-de-cuentas-y-datos"
                >
                  Términos y Condiciones
                </Link>{' '}
                y en la{' '}
                <Link
                  className="inline-block py-1 font-medium text-heading underline decoration-heading/40 underline-offset-4 transition-colors hover:text-ink"
                  to="/privacidad#derechos-del-usuario"
                >
                  Política de Privacidad
                </Link>
                .
              </p>
            </Section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="clip-corner relative bg-dark p-5 text-on-dark">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-primary" />
              <div className="flex items-center justify-between">
                <span className="font-ui text-[10px] font-bold uppercase tracking-[0.3em] text-accent">
                  Formulario
                </span>
                <span aria-hidden="true" className="size-2 bg-primary" />
              </div>

              <p className="mt-4 font-display text-2xl uppercase leading-none">
                Solicitud de eliminación
              </p>
              <p className="mt-3 text-sm text-on-dark/70">
                {hasForm
                  ? 'El formulario se abre en una pestaña nueva y no pide contraseña.'
                  : 'El formulario está en preparación. Mientras tanto, escribinos por correo y procesamos la solicitud igual.'}
              </p>

              <div className="mt-5">
                <RequestButton hasForm={hasForm} />
              </div>

              <p className="mt-4 font-ui text-[10px] uppercase tracking-[0.18em] text-on-dark/60">
                O escribinos a
              </p>
              <a
                className="mt-1 inline-block break-all py-1 text-sm text-on-dark underline decoration-on-dark/30 underline-offset-4 transition-colors hover:text-accent"
                href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(requestSubject)}`}
              >
                {site.contactEmail}
              </a>

              <div className="mt-5 border-t border-on-dark/15 pt-4">
                <p className="text-[11px] leading-relaxed text-on-dark/60">
                  <span className="font-ui font-bold uppercase tracking-wider text-primary">
                    Importante:
                  </span>{' '}
                  nunca compartas tu contraseña, códigos de verificación ni datos de tu cuenta de
                  Google.
                </p>
              </div>
            </div>

            <div className="clip-corner mt-4 border border-line bg-surface p-5">
              <p className="font-ui text-[10px] font-bold uppercase tracking-[0.25em] text-heading">
                ¿Necesitás otra cosa?
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Para corregir tus datos, revocar permisos o pedir información sobre el tratamiento,
                usá el mismo correo de contacto.
              </p>
              <ButtonLink to="/privacidad" variant="secondary" className="mt-4 w-full">
                Política de Privacidad
              </ButtonLink>
            </div>
          </aside>
        </div>
      </div>
    </Container>
  )
}
