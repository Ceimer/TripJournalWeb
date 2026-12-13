import { site } from '../site.js'

/**
 * Política de Privacidad de Trip Journal Panamá.
 * Texto tomado de "Documento Maestro Trip Journal" (Versión 1.0, mayo 2026),
 * sección 1. Solo se normalizó el formato (párrafos, listas y títulos);
 * no se alteró el sentido del contenido.
 */
export const privacy = {
  slug: 'privacidad',
  status: site.legalStatus,
  title: 'Política de Privacidad',
  subtitle: 'Cómo Trip Journal Panamá recopila, usa y protege tus datos.',
  version: site.termsVersion,
  updatedAt: site.effectiveDate,
  intro: [
    {
      type: 'p',
      text: 'Trip Journal Panamá es una aplicación móvil de retos turísticos y gamificación enfocada en promover la exploración de lugares, actividades y experiencias dentro de Panamá.',
    },
    {
      type: 'p',
      text: 'Trip Journal Panamá busca aumentar la visibilidad, descubrimiento e interacción de usuarios con establecimientos aliados mediante experiencias gamificadas.',
    },
    {
      type: 'p',
      text: 'La presente Política de Privacidad explica cómo recopilamos, utilizamos, almacenamos y protegemos la información de los usuarios de conformidad con la Ley 81 de 2019 sobre Protección de Datos Personales de la República de Panamá y demás normativas aplicables.',
    },
    {
      type: 'p',
      text: 'Al utilizar Trip Journal Panamá, el usuario acepta las prácticas descritas en esta política.',
    },
  ],
  sections: [
    {
      id: 'datos-que-recopilamos',
      title: 'Datos que recopilamos',
      blocks: [
        { type: 'p', text: 'Trip Journal Panamá puede recopilar los siguientes datos:' },
        { type: 'subheading', text: 'Datos de cuenta' },
        {
          type: 'list',
          items: [
            'Nombre asociado a la cuenta de Google.',
            'Correo electrónico.',
            'Foto de perfil proporcionada por Google.',
            'Identificador único de usuario (UID).',
            'Nombre de usuario dentro de la aplicación.',
            'Código de amigo.',
          ],
        },
        { type: 'subheading', text: 'Datos opcionales' },
        { type: 'list', items: ['Rango de edad.', 'Género.'] },
        { type: 'subheading', text: 'Datos de uso' },
        {
          type: 'list',
          items: [
            'Retos completados.',
            'Nivel y experiencia.',
            'Fechas de progreso.',
            'Estadísticas generales de uso.',
          ],
        },
        { type: 'subheading', text: 'Datos de geolocalización' },
        {
          type: 'p',
          text: 'La aplicación solicita acceso a la ubicación únicamente para validar retos turísticos y verificar que el usuario se encuentre dentro del área permitida del reto.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no realiza seguimiento continuo de ubicación ni monitoreo en segundo plano.',
        },
        {
          type: 'p',
          text: 'La ubicación utilizada para validación podrá ser eliminada automáticamente una vez validado el reto.',
        },
      ],
    },
    {
      id: 'fotografias',
      title: 'Fotografías',
      blocks: [
        {
          type: 'p',
          text: 'Las fotografías tomadas durante los retos permanecen almacenadas localmente en el dispositivo del usuario.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no almacena fotografías personales de los usuarios en sus servidores salvo que en futuras versiones se indique expresamente.',
        },
        {
          type: 'p',
          text: 'El usuario es responsable del contenido visual que capture o comparta mediante la aplicación.',
        },
      ],
    },
    {
      id: 'finalidad-del-tratamiento-de-datos',
      title: 'Finalidad del tratamiento de datos',
      blocks: [
        { type: 'p', text: 'Los datos recopilados son utilizados para:' },
        {
          type: 'list',
          items: [
            'Crear y administrar cuentas.',
            'Validar retos turísticos.',
            'Gestionar progreso, niveles y recompensas.',
            'Mejorar la experiencia de usuario.',
            'Generar estadísticas agregadas y anónimas.',
            'Prevenir fraude y abuso de la plataforma.',
            'Brindar soporte técnico.',
            'Cumplir obligaciones legales.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no comercializa información personal identificable de sus usuarios.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá generar estadísticas agregadas, anónimas y no identificables relacionadas con el uso de la plataforma, retos turísticos o actividades generales para fines analíticos, comerciales, promocionales o de colaboración con aliados y patrocinadores.',
        },
      ],
    },
    {
      id: 'servicios-de-terceros',
      title: 'Servicios de terceros',
      blocks: [
        { type: 'p', text: 'Trip Journal Panamá utiliza servicios tecnológicos de terceros, incluyendo:' },
        {
          type: 'list',
          items: [
            'Firebase Authentication.',
            'Firebase Firestore.',
            'Google Sign-In.',
            'Google Cloud Services.',
          ],
        },
        {
          type: 'p',
          text: 'Algunos datos podrán ser procesados o almacenados fuera de Panamá mediante infraestructura internacional administrada por dichos proveedores.',
        },
      ],
    },
    {
      id: 'seguridad-de-la-informacion',
      title: 'Seguridad de la información',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá implementa medidas razonables de seguridad para proteger la información de los usuarios, incluyendo:',
        },
        {
          type: 'list',
          items: [
            'Autenticación mediante Google.',
            'Reglas de acceso restringido.',
            'Control de permisos.',
            'Protección de bases de datos.',
            'Restricción de acceso administrativo.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá utiliza reglas de seguridad y autenticación proporcionadas por Firebase para restringir accesos no autorizados.',
        },
        { type: 'p', text: 'No obstante, ningún sistema es completamente invulnerable.' },
      ],
    },
    {
      id: 'derechos-del-usuario',
      title: 'Derechos del usuario',
      blocks: [
        { type: 'p', text: 'El usuario podrá:' },
        {
          type: 'list',
          items: [
            'Solicitar acceso a sus datos.',
            'Solicitar corrección de información.',
            'Solicitar eliminación de su cuenta.',
            'Revocar permisos otorgados.',
            'Solicitar información sobre el tratamiento de sus datos.',
          ],
        },
        {
          type: 'p',
          text: 'Las solicitudes podrán realizarse mediante los canales oficiales de contacto de Trip Journal Panamá.',
        },
      ],
    },
    {
      id: 'conservacion-de-datos',
      title: 'Conservación de datos',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá conservará los datos únicamente durante el tiempo necesario para cumplir las finalidades descritas en esta política.',
        },
        {
          type: 'p',
          text: 'Las cuentas inactivas por períodos prolongados podrán ser eliminadas junto con su información asociada.',
        },
      ],
    },
    {
      id: 'usuarios-mayores-de-edad',
      title: 'Usuarios mayores de edad',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá está destinada exclusivamente para usuarios mayores de 18 años.',
        },
        { type: 'p', text: 'No se recopilan intencionalmente datos de menores de edad.' },
      ],
    },
    {
      id: 'cambios-en-esta-politica',
      title: 'Cambios en esta política',
      blocks: [
        {
          type: 'p',
          text: 'Trip Journal Panamá podrá actualizar esta Política de Privacidad en cualquier momento.',
        },
        {
          type: 'p',
          text: 'Las modificaciones relevantes serán notificadas mediante la aplicación o medios razonables.',
        },
      ],
    },
    {
      id: 'contacto',
      title: 'Contacto',
      blocks: [
        {
          type: 'p',
          text: 'Para consultas relacionadas con privacidad, soporte o solicitudes sobre datos personales, los usuarios podrán contactar a Trip Journal Panamá mediante los canales oficiales disponibles.',
        },
      ],
    },
  ],
}
