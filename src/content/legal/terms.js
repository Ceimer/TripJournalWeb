import { site } from '../site.js'

/**
 * Términos y Condiciones de Trip Journal Panamá.
 * Texto tomado de "Términos Públicos — Trip Journal Panamá"
 * (última actualización: mayo 2026). No alterar el sentido del contenido.
 */
export const terms = {
  slug: 'terminos',
  status: site.legalStatus,
  title: 'Términos y Condiciones',
  subtitle: 'Condiciones de uso de la aplicación Trip Journal Panamá.',
  version: site.termsVersion,
  updatedAt: site.effectiveDate,
  intro: [{ type: 'p', text: 'Al utilizar Trip Journal Panamá aceptas los siguientes términos:' }],
  sections: [
    {
      id: 'uso-de-la-plataforma',
      title: 'Uso de la plataforma',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá es una aplicación de retos turísticos gamificados.',
        },
        { type: 'p', text: 'Los usuarios se comprometen a:' },
        {
          type: 'list',
          items: [
            'Utilizar la aplicación de forma legal.',
            'Respetar normas de seguridad y propiedad privada.',
            'No manipular ubicación, recompensas o sistemas de progresión.',
            'No utilizar hacks, automatización o exploits.',
            'No realizar actividades ilícitas mediante la plataforma.',
          ],
        },
      ],
    },
    {
      id: 'geolocalizacion',
      title: 'Geolocalización',
      blocks: [
        {
          type: 'list',
          items: [
            'La ubicación se utiliza únicamente para validar retos turísticos.',
            'La aplicación no garantiza precisión absoluta del GPS ni disponibilidad continua del servicio.',
          ],
        },
      ],
    },
    {
      id: 'seguridad-fisica',
      title: 'Seguridad física',
      blocks: [
        { type: 'p', text: 'Los retos pueden involucrar desplazamientos físicos.' },
        {
          type: 'p',
          text: 'Cada usuario participa bajo su propia responsabilidad y debe actuar con prudencia, respetando:',
        },
        {
          type: 'list',
          items: [
            'leyes locales,',
            'normas de tránsito,',
            'señalizaciones,',
            'advertencias de seguridad,',
            'propiedad privada.',
          ],
        },
        { type: 'p', text: 'Trip Journal Panamá no promueve actividades peligrosas o ilegales.' },
      ],
    },
    {
      id: 'conducta-y-contenido',
      title: 'Conducta y contenido',
      blocks: [
        { type: 'p', text: 'Está prohibido:' },
        {
          type: 'list',
          items: [
            'contenido ilegal,',
            'acoso,',
            'amenazas,',
            'pornografía,',
            'explotación infantil,',
            'fraude,',
            'manipulación de la plataforma,',
            'contenido que afecte la seguridad o integridad de la comunidad.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá suspender o eliminar cuentas que incumplan estas reglas.',
        },
      ],
    },
    {
      id: 'propiedad-intelectual',
      title: 'Propiedad intelectual',
      blocks: [
        {
          type: 'p',
          text: 'Los logotipos, medallas, diseños, interfaces y elementos visuales de Trip Journal Panamá pertenecen a sus respectivos titulares.',
        },
        { type: 'p', text: 'No se permite su reproducción no autorizada.' },
      ],
    },
    {
      id: 'disponibilidad-del-servicio',
      title: 'Disponibilidad del servicio',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá se ofrece según disponibilidad y podrá modificar funciones, retos o características en cualquier momento.',
        },
        { type: 'p', text: 'No se garantiza funcionamiento ininterrumpido o libre de errores.' },
      ],
    },
    {
      id: 'eliminacion-de-cuentas',
      title: 'Eliminación de cuentas',
      blocks: [
        {
          type: 'p',
          text: 'Los usuarios podrán solicitar la eliminación de su cuenta mediante los canales oficiales disponibles dentro de la aplicación.',
        },
      ],
    },
  ],
}
