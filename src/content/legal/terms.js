import { site } from '../site.js'

/**
 * Términos y Condiciones de Trip Journal Panamá.
 * Texto tomado de "Documento Maestro Trip Journal" (Versión 1.0, mayo 2026),
 * secciones 2, 3 y 4. Solo se normalizó el formato (párrafos, listas y títulos);
 * no se alteró el sentido del contenido.
 */
export const terms = {
  slug: 'terminos',
  status: site.legalStatus,
  title: 'Términos y Condiciones',
  subtitle: 'Condiciones de uso de la aplicación Trip Journal Panamá.',
  version: site.termsVersion,
  updatedAt: site.effectiveDate,
  intro: [
    {
      type: 'p',
      text: 'Al utilizar Trip Journal Panamá, el usuario acepta cumplir los presentes Términos y Condiciones.',
    },
    {
      type: 'p',
      text: 'Si el usuario no está de acuerdo con alguna disposición, deberá abstenerse de utilizar la aplicación.',
    },
  ],
  sections: [
    {
      id: 'descripcion-del-servicio',
      title: 'Descripción del servicio',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá es una plataforma digital de retos turísticos gamificados que permite a los usuarios:',
        },
        {
          type: 'list',
          items: [
            'Descubrir lugares.',
            'Completar retos.',
            'Obtener experiencia y niveles.',
            'Desbloquear medallas.',
            'Participar en actividades de exploración.',
          ],
        },
        {
          type: 'p',
          text: 'La aplicación puede incluir funciones gratuitas y funciones premium en futuras versiones.',
        },
      ],
    },
    {
      id: 'registro-y-cuentas',
      title: 'Registro y cuentas',
      blocks: [
        {
          type: 'p',
          text: 'El acceso a ciertas funciones requiere autenticación mediante Google Sign-In.',
        },
        { type: 'p', text: 'El usuario es responsable de:' },
        {
          type: 'list',
          items: [
            'Mantener la seguridad de su cuenta.',
            'Proteger el acceso a su dispositivo.',
            'Utilizar información veraz.',
            'No compartir credenciales.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá suspender cuentas que incumplan estas condiciones.',
        },
      ],
    },
    {
      id: 'reglas-de-uso',
      title: 'Reglas de uso',
      blocks: [
        { type: 'p', text: 'El usuario se compromete a:' },
        {
          type: 'list',
          items: [
            'Utilizar la aplicación de forma legal.',
            'No alterar el funcionamiento del sistema.',
            'No realizar fraude de ubicación.',
            'No intentar manipular retos o recompensas.',
            'No usar software automatizado o hacks.',
            'No utilizar la plataforma para actividades ilegales.',
          ],
        },
        {
          type: 'p',
          text: 'El incumplimiento de estas reglas podrá resultar en medidas por parte de Trip Journal Panamá, incluyendo la suspensión temporal o eliminación permanente de la cuenta, restricción de acceso a funciones, eliminación de progreso o cualquier otra acción necesaria para proteger la integridad de la plataforma y la experiencia de los usuarios.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá se reserva el derecho de investigar actividades sospechosas relacionadas con manipulación de ubicación, automatización, exploits, ingeniería inversa o cualquier intento de alterar el funcionamiento normal de la plataforma.',
        },
      ],
    },
    {
      id: 'geolocalizacion',
      title: 'Geolocalización',
      blocks: [
        {
          type: 'p',
          text: 'La ubicación se utiliza únicamente para validar retos turísticos.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no garantiza precisión absoluta de GPS ni funcionamiento continuo de servicios de ubicación.',
        },
        {
          type: 'p',
          text: 'El usuario es responsable de verificar las condiciones de seguridad física del lugar antes de participar en cualquier reto.',
        },
        {
          type: 'p',
          text: 'En caso de detectar errores de ubicación, zonas peligrosas, accesos restringidos, obstáculos geográficos, propiedades privadas o condiciones que hagan imposible o insegura la realización de un reto, el usuario deberá reportarlo mediante los canales oficiales de la plataforma para su revisión.',
        },
      ],
    },
    {
      id: 'seguridad-fisica-y-responsabilidad',
      title: 'Seguridad física y responsabilidad',
      blocks: [
        { type: 'p', text: 'Los retos turísticos pueden involucrar desplazamientos físicos.' },
        { type: 'p', text: 'El usuario acepta participar bajo su propia responsabilidad.' },
        { type: 'p', text: 'Trip Journal Panamá no será responsable por:' },
        {
          type: 'list',
          items: [
            'Accidentes.',
            'Lesiones.',
            'Daños físicos.',
            'Robos.',
            'Situaciones climáticas.',
            'Riesgos derivados de terceros.',
            'Ingreso no autorizado a propiedades privadas.',
            'Consecuencias derivadas de actividades realizadas bajo riesgo propio, incluyendo daños graves o pérdida de vida.',
          ],
        },
        {
          type: 'p',
          text: 'El usuario deberá actuar con prudencia y respetar leyes locales, normas de tránsito, señalizaciones, advertencias de seguridad y propiedad privada.',
        },
      ],
    },
    {
      id: 'propiedad-intelectual',
      title: 'Propiedad intelectual',
      blocks: [
        { type: 'p', text: 'Todo el contenido de Trip Journal Panamá, incluyendo:' },
        {
          type: 'list',
          items: [
            'Diseño.',
            'Logotipos.',
            'Medallas.',
            'Interfaces.',
            'Textos.',
            'Elementos gráficos.',
            'Sistemas de gamificación.',
          ],
        },
        {
          type: 'p',
          text: 'Este contenido pertenece a Trip Journal Panamá o sus respectivos titulares.',
        },
        { type: 'p', text: 'Queda prohibida la reproducción no autorizada.' },
        {
          type: 'p',
          text: 'Algunas marcas, nombres comerciales o elementos visuales utilizados en retos pueden pertenecer a sus respectivos titulares.',
        },
      ],
    },
    {
      id: 'uso-comunitario-y-contenido-derivado',
      title: 'Uso comunitario y contenido derivado',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá permitir ciertos usos no comerciales o de pequeña escala relacionados con fan art, contenido comunitario, coleccionables artesanales, impresiones 3D, accesorios, material creativo o merchandising inspirado en la plataforma, siempre que:',
        },
        {
          type: 'list',
          items: [
            'No exista producción masiva o industrial.',
            'No se genere confusión respecto a una afiliación oficial.',
            'Se respeten los lineamientos de marca y contenido.',
            'No se utilice el contenido para actividades ilegales o perjudiciales.',
            'Se solicite autorización previa cuando corresponda.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá se reserva el derecho de aprobar, restringir o revocar permisos relacionados con el uso de su propiedad intelectual.',
        },
      ],
    },
    {
      id: 'futuras-funciones-de-pago',
      title: 'Futuras funciones de pago',
      blocks: [
        { type: 'p', text: 'Trip Journal Panamá podrá incorporar en el futuro:' },
        {
          type: 'list',
          items: [
            'Suscripciones.',
            'Contenido premium.',
            'Monedas virtuales.',
            'Productos digitales.',
            'Merchandising.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá desarrollar programas de colaboración comunitaria relacionados con merchandising, contenido creativo o coleccionables inspirados en la plataforma.',
        },
        {
          type: 'p',
          text: 'Las condiciones económicas serán notificadas antes de cualquier compra.',
        },
      ],
    },
    {
      id: 'modificaciones-del-servicio',
      title: 'Modificaciones del servicio',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá modificar, suspender o eliminar funciones de la aplicación en cualquier momento.',
        },
        {
          type: 'p',
          text: 'Algunas funciones descritas en este documento podrán cambiar, ampliarse o eliminarse conforme evolucione la plataforma.',
        },
      ],
    },
    {
      id: 'terminacion-de-cuentas',
      title: 'Terminación de cuentas',
      blocks: [
        { type: 'p', text: 'Trip Journal Panamá podrá suspender o eliminar cuentas por:' },
        {
          type: 'list',
          items: [
            'Fraude.',
            'Manipulación de ubicación.',
            'Acoso.',
            'Uso indebido.',
            'Incumplimiento de estos términos.',
          ],
        },
      ],
    },
    {
      id: 'disponibilidad-del-servicio',
      title: 'Disponibilidad del servicio',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá se ofrece “tal cual” y según disponibilidad.',
        },
        {
          type: 'p',
          text: 'La plataforma no garantiza funcionamiento ininterrumpido, ausencia de errores, disponibilidad permanente de retos, precisión absoluta de información o compatibilidad con todos los dispositivos.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá realizar mantenimientos, actualizaciones o modificaciones técnicas en cualquier momento.',
        },
      ],
    },
    {
      id: 'politica-de-contenido-de-usuarios',
      title: 'Política de contenido de usuarios',
      blocks: [
        { type: 'subheading', text: 'Responsabilidad del usuario' },
        {
          type: 'p',
          text: 'Queda estrictamente prohibido el uso de Trip Journal Panamá para almacenar, distribuir, promover o compartir contenido ilícito, pornográfico, violento, discriminatorio, ofensivo o que vulnere derechos de terceros.',
        },
        {
          type: 'p',
          text: 'Asimismo, se prohíbe cualquier contenido relacionado con explotación infantil, abuso de menores, material sexual que involucre menores de edad, trata de personas o cualquier actividad contraria a la legislación nacional e internacional.',
        },
        {
          type: 'p',
          text: 'También se prohíbe el uso de la plataforma para actividades, publicaciones o conductas que puedan perjudicar, dañar o comprometer la imagen pública, reputación o integridad de Trip Journal Panamá, sus usuarios o colaboradores.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá suspender, restringir o eliminar cuentas que incumplan estas disposiciones y colaborar con las autoridades competentes cuando la situación lo requiera.',
        },
        { type: 'subheading', text: 'Contenido prohibido' },
        { type: 'p', text: 'Está prohibido:' },
        {
          type: 'list',
          items: [
            'Contenido ilegal.',
            'Acoso.',
            'Amenazas.',
            'Material discriminatorio.',
            'Pornografía.',
            'Violencia explícita.',
            'Contenido relacionado con explotación infantil o abuso de menores.',
            'Contenido que promueva actividades ilícitas.',
            'Contenido que viole derechos de terceros.',
            'Fotografías invasivas de privacidad.',
            'Publicación de información personal de terceros sin autorización.',
            'Suplantación de identidad.',
            'Uso de software automatizado, exploits o manipulación de la plataforma.',
            'Queda prohibido intentar descompilar, realizar ingeniería inversa, extraer código o vulnerar mecanismos técnicos de la plataforma.',
            'Contenido o conductas que puedan perjudicar, dañar o comprometer la imagen pública, reputación o integridad de Trip Journal Panamá, sus usuarios o colaboradores bajo ciertos criterios.',
          ],
        },
        { type: 'subheading', text: 'Propiedad privada' },
        { type: 'p', text: 'Los usuarios deberán respetar:' },
        {
          type: 'list',
          items: [
            'Propiedad privada.',
            'Señalizaciones.',
            'Restricciones de acceso.',
            'Normas de seguridad.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no promueve el ingreso ilegal a propiedades privadas.',
        },
        { type: 'subheading', text: 'Moderación' },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá, cuando considere que existe incumplimiento de las políticas:',
        },
        {
          type: 'list',
          items: ['Eliminar contenido.', 'Suspender usuarios.', 'Investigar reportes.', 'Restringir funciones.'],
        },
        { type: 'subheading', text: 'Reportes' },
        {
          type: 'p',
          text: 'Los usuarios podrán reportar contenido o comportamientos inapropiados mediante los canales oficiales de soporte.',
        },
      ],
    },
    {
      id: 'politica-de-eliminacion-de-cuentas-y-datos',
      title: 'Política de eliminación de cuentas y datos',
      blocks: [
        { type: 'subheading', text: 'Eliminación de cuenta' },
        {
          type: 'p',
          text: 'Los usuarios podrán solicitar la eliminación de su cuenta en cualquier momento.',
        },
        { type: 'p', text: 'La eliminación podrá realizarse mediante:' },
        { type: 'list', items: ['Función dentro de la aplicación.', 'Solicitud por soporte.'] },
        { type: 'subheading', text: 'Datos eliminados' },
        { type: 'p', text: 'Al eliminar una cuenta podrán eliminarse:' },
        {
          type: 'list',
          items: [
            'Información de perfil.',
            'Progreso.',
            'Retos.',
            'Estadísticas asociadas.',
            'Datos internos vinculados a la cuenta.',
          ],
        },
        {
          type: 'p',
          text: 'Algunos registros mínimos podrán conservarse temporalmente por razones:',
        },
        {
          type: 'list',
          items: ['Técnicas.', 'Legales.', 'Seguridad.', 'Prevención de fraude.'],
        },
        { type: 'p', text: 'La eliminación de una cuenta puede ser irreversible.' },
        { type: 'subheading', text: 'Tiempo de procesamiento' },
        {
          type: 'p',
          text: 'Las solicitudes de eliminación podrán procesarse dentro de un período razonable.',
        },
        { type: 'subheading', text: 'Cuentas inactivas' },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá eliminar cuentas inactivas por períodos prolongados.',
        },
      ],
    },
  ],
}
