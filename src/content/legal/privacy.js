import { site } from '../site.js'

/**
 * Política de Privacidad de Trip Journal Panamá.
 * Texto tomado de "Política de Privacidad Pública — Trip Journal Panamá"
 * (última actualización: mayo 2026). No alterar el sentido del contenido.
 */
export const privacy = {
  slug: 'privacidad',
  status: site.legalStatus,
  title: 'Política de Privacidad',
  subtitle: 'Cómo Trip Journal Panamá recopila, usa y protege tus datos.',
  version: site.termsVersion,
  updatedAt: site.effectiveDate,
  intro: [
    { type: 'p', text: 'Bienvenido a Trip Journal Panamá.' },
    {
      type: 'p',
      text: 'Esta Política de Privacidad explica de forma simple cómo recopilamos, usamos y protegemos la información de los usuarios dentro de la aplicación.',
    },
  ],
  sections: [
    {
      id: 'informacion-que-recopilamos',
      title: 'Información que recopilamos',
      blocks: [
        { type: 'p', text: 'Trip Journal Panamá puede recopilar:' },
        {
          type: 'list',
          items: [
            'Nombre asociado a tu cuenta de Google.',
            'Correo electrónico.',
            'Foto de perfil.',
            'Nombre de usuario dentro de la aplicación.',
            'Código de amigo.',
            'Progreso, niveles y retos completados.',
            'Datos opcionales como rango de edad y género.',
          ],
        },
      ],
    },
    {
      id: 'uso-de-ubicacion',
      title: 'Uso de ubicación',
      blocks: [
        {
          type: 'p',
          text: 'La aplicación solicita acceso a tu ubicación únicamente para validar retos turísticos y verificar que te encuentras dentro del área permitida del reto.',
        },
        { type: 'p', text: 'Trip Journal Panamá:' },
        {
          type: 'list',
          items: [
            'No realiza seguimiento continuo de ubicación.',
            'No monitorea tu ubicación en segundo plano.',
            'Puede eliminar automáticamente la ubicación utilizada para validación una vez completado el reto.',
          ],
        },
      ],
    },
    {
      id: 'fotografias',
      title: 'Fotografías',
      blocks: [
        {
          type: 'p',
          text: 'Las fotografías tomadas durante los retos permanecen almacenadas localmente en tu dispositivo.',
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no almacena fotografías personales en sus servidores salvo que futuras funciones lo indiquen expresamente.',
        },
      ],
    },
    {
      id: 'como-usamos-tus-datos',
      title: 'Cómo usamos tus datos',
      blocks: [
        { type: 'p', text: 'Utilizamos la información para:' },
        {
          type: 'list',
          items: [
            'Crear y administrar cuentas.',
            'Validar retos.',
            'Gestionar progreso y recompensas.',
            'Mejorar la experiencia de usuario.',
            'Prevenir fraude y abuso.',
            'Generar estadísticas generales y anónimas.',
            'Brindar soporte técnico.',
          ],
        },
        {
          type: 'p',
          text: 'Trip Journal Panamá no comercializa información personal identificable de sus usuarios.',
        },
      ],
    },
    {
      id: 'servicios-de-terceros',
      title: 'Servicios de terceros',
      blocks: [
        { type: 'p', text: 'La aplicación utiliza servicios como:' },
        {
          type: 'list',
          items: ['Google Sign-In', 'Firebase Authentication', 'Firebase Firestore', 'Google Cloud Services'],
        },
        {
          type: 'p',
          text: 'Algunos datos pueden ser procesados fuera de Panamá mediante infraestructura administrada por dichos proveedores.',
        },
      ],
    },
    {
      id: 'seguridad',
      title: 'Seguridad',
      blocks: [
        {
          type: 'p',
          text: 'Implementamos medidas razonables de seguridad para proteger la información de los usuarios. Sin embargo, ningún sistema es completamente invulnerable.',
        },
      ],
    },
    {
      id: 'derechos-del-usuario',
      title: 'Derechos del usuario',
      blocks: [
        { type: 'p', text: 'Puedes:' },
        {
          type: 'list',
          items: [
            'Solicitar acceso a tus datos.',
            'Solicitar correcciones.',
            'Solicitar eliminación de tu cuenta.',
            'Revocar permisos otorgados.',
          ],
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
      ],
    },
    {
      id: 'contacto',
      title: 'Contacto',
      blocks: [
        {
          type: 'p',
          text: 'Para consultas relacionadas con privacidad o datos personales, puedes utilizar los canales oficiales de soporte disponibles dentro de la aplicación.',
        },
      ],
    },
  ],
}
