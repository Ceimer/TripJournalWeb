# Contenido legal

## Estado

Los documentos están integrados desde el archivo original entregado por el equipo
(`Documento Maestro Trip Journal.docx`, Versión 1.0, mayo 2026).

| Documento | Archivo | Estado |
|---|---|---|
| Términos y Condiciones | `src/content/legal/terms.js` | Integrado (13 secciones, incluye contenido de usuarios y eliminación de cuentas) |
| Política de Privacidad | `src/content/legal/privacy.js` | Integrado (10 secciones) |

Del documento maestro **no se publican** el documento interno de manejo de incidentes, las
recomendaciones técnicas ni las notas de preparación para lanzamiento. El resumen de
onboarding ("Popup de Aceptación") es copy de la app, no documento legal público.

## Cómo entregar los documentos

Cualquiera de estas opciones:

1. **Archivos en el repo:** dejar los originales en `docs/fuente/` con nombres claros, por
   ejemplo `docs/fuente/terminos.md` y `docs/fuente/privacidad.md`.
2. **Pegados en el chat:** se transcriben respetando el texto.
3. **PDF o Word:** exportar a PDF (o `.md`) y dejarlo en `docs/fuente/`.

Al integrarlos:

- No se reescribe el contenido ni se reinterpretan cláusulas.
- Solo se normaliza formato: párrafos, listas, títulos e `id` de anclas.
- Se reportan aparte los huecos detectados (ver checklist) para que el autor decida.

## Formato de integración

Cada documento es un objeto exportado:

```js
export const terms = {
  slug: 'terminos',
  status: 'draft',            // 'published' cuando esté aprobado
  title: 'Términos y Condiciones',
  subtitle: 'Condiciones de uso de la aplicación Trip Journal Panamá.',
  version: '2026-05',         // debe coincidir con termsVersion de Firestore
  updatedAt: '2026-05-01',
  intro: [                    // opcional
    { type: 'p', text: '...' },
  ],
  sections: [
    {
      id: 'aceptacion-de-los-terminos',
      title: '1. Aceptación de los Términos',
      blocks: [
        { type: 'p', text: '...' },
        { type: 'list', items: ['...', '...'] },
      ],
    },
  ],
}
```

### Reglas para los `id`

- Minúsculas, sin acentos, palabras separadas por guiones.
- Deben ser únicos dentro del documento.
- Se usan en la URL: `/terminos#aceptacion-de-los-terminos`.
- El helper `src/lib/slug.js` puede generarlos, pero conviene fijarlos a mano para que no
  cambien si se edita el título.

### Bloques disponibles

| Tipo | Uso | Ejemplo |
|---|---|---|
| `p` | Párrafo | `{ type: 'p', text: '...' }` |
| `list` | Lista con viñetas | `{ type: 'list', items: ['...'] }` |
| `list` + `ordered` | Lista numerada | `{ type: 'list', ordered: true, items: ['...'] }` |
| `subheading` | Subtítulo interno | `{ type: 'subheading', text: '...' }` |
| `table` | Tabla comparativa | `{ type: 'table', headers: ['A'], rows: [['1']] }` |
| `callout` | Aviso destacado | `{ type: 'callout', tone: 'warn', title: '...', text: '...' }` |

Todos los bloques están implementados en `src/components/LegalSection.jsx`.

## Datos variables

Editar únicamente `src/content/site.js`:

| Campo | Uso | Estado |
|---|---|---|
| `appName` | Títulos, header, footer | `Trip Journal Panamá` |
| `contactEmail` | Contacto en documentos y footer | `tripjournalpanama@gmail.com` |
| `legalEntity` | Responsable del tratamiento | **Por definir** |
| `accountDeletionFormUrl` | Formulario de baja de cuenta | **Pendiente de pegar la URL** |
| `termsVersion` | Versión visible del documento | `2026-05` |
| `effectiveDate` | Fecha de vigencia | `2026-05-01` |
| `legalStatus` | `draft` o `published` | `published` |
| `minAge` | Edad mínima declarada | 18 |
| `usesAnalytics` | Declaración de cookies/analítica | `false` |
| `photoStorage` | Dónde viven las fotos de retos | `local` |

> **Correo:** corregido el error tipográfico anterior (`jouranl` → `journal`). El contacto
> público es `tripjournalpanama@gmail.com`.
>
> **Formulario de baja:** pegar la URL pública del formulario de Google en
> `accountDeletionFormUrl`. Mientras esté vacía, `/eliminar-cuenta` ofrece enviar la solicitud
> por correo, así el proceso nunca queda bloqueado.

## Versionado con la app

La app guarda en Firestore:

```json
{ "termsAccepted": true, "termsVersion": "..." }
```

Pasos cuando cambie el documento en la web:

1. Actualizar `version` y `updatedAt` en el archivo legal.
2. Actualizar `termsVersion` en `src/content/site.js`.
3. Actualizar la constante equivalente en la app Flutter (repositorio aparte).
4. Publicar. Los usuarios deberán aceptar la nueva versión cuando la app compare valores.

Si no se sincronizan, los usuarios no verán el aviso de nueva aceptación.

## Checklist antes de publicar

- [ ] Texto legal integrado sin cambios de sentido.
- [ ] Correo de contacto confirmado y funcional.
- [ ] Responsable del tratamiento definido en la política.
- [ ] Fecha y versión correctas.
- [ ] `legalStatus` cambiado a `published` y badge "Borrador" desaparece.
- [ ] Documentos revisados por alguien con criterio legal.
- [ ] Enlaces `mailto:` probados.
- [ ] Las URLs de producción cargan entrando directo y al recargar.

## Pendientes legales conocidos

Revisar si el documento del autor cubre estos puntos; si falta alguno, proponerlo sin
agregarlo por cuenta propia:

- Identidad y contacto del responsable del tratamiento.
- Base legal y finalidades del tratamiento.
- Retención de datos y criterios de eliminación.
- Derechos del titular (acceso, rectificación, cancelación, oposición) y cómo ejercerlos.
- Autoridad de protección de datos aplicable (en Panamá, ANTAI / Ley 81 de 2019).
- Transferencias internacionales (Firebase/Google).
- Menores de edad.
- Cookies y tecnologías de seguimiento del sitio web.
- Seguridad de la información.
- Cambios a los documentos y notificación.
- Legislación y jurisdicción aplicables.

## URLs para las tiendas

Cuando el sitio esté publicado:

| Campo | URL |
|---|---|
| Política de privacidad (Play Store / App Store) | `https://<usuario>.github.io/TripJournalWeb/privacidad` |
| Términos y Condiciones | `https://<usuario>.github.io/TripJournalWeb/terminos` |
| Eliminación de cuenta (requerido por Google Play) | `https://<usuario>.github.io/TripJournalWeb/eliminar-cuenta` |

La página `/eliminar-cuenta` explica el proceso y deriva a un formulario de Google. La URL del
formulario se configura en `src/content/site.js` (`accountDeletionFormUrl`). Si queda vacía, la
página ofrece enviar la solicitud por correo a `site.contactEmail`, así el trámite nunca queda
sin salida.
