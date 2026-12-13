# AGENTS.md — Trip Journal Web

Guía para agentes de IA que trabajen en este repositorio. Leer completa antes de tocar código.

## Contexto

Este repo es el **sitio legal público** de Trip Journal Panamá, una app móvil Flutter de retos
turísticos gamificados (Firebase Auth + Firestore, GPS, cámara, QR). La app vive en otro
repositorio (`Flutter_Proyects/Trip_Journal`) y **no se modifica desde acá**.

El sitio publica dos documentos obligatorios para las tiendas: Términos y Condiciones y
Política de Privacidad. Es 100 % estático, sin backend, sin autenticación y sin base de datos.

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 (JavaScript, sin TypeScript) |
| Bundler | Vite 8 |
| Estilos | Tailwind CSS v4 (plugin `@tailwindcss/vite`) |
| Routing | react-router-dom 7 (BrowserRouter) |
| Deploy | GitHub Pages + GitHub Actions |
| Backend | Ninguno |

## Comandos

```bash
npm install     # instalar dependencias
npm run dev     # dev en http://localhost:5173/TripJournalWeb/
npm run build   # build de producción + dist/404.html
npm run preview # probar el build localmente
```

No hay test runner configurado. La verificación mínima es: `npm run build` sin errores,
navegación manual por las 4 rutas y revisión responsive.

## Arquitectura: monolito modular

Un solo artefacto desplegable, módulos con responsabilidades claras y dependencias en una
dirección. Reglas **obligatorias**:

```
pages/  →  components/  →  components/ui/
   ↓            ↓
content/       lib/
```

1. `src/content/` **no importa React**. Es data pura y serializable.
2. `src/components/` **nunca importa `src/pages/`**.
3. Las páginas consumen contenido solo a través de `src/content/index.js`.
4. `src/lib/` es JavaScript puro, sin JSX.
5. `components/ui/` no conoce el dominio: no importa contenido ni router salvo `ButtonLink`
   (que encapsula `Link`).
6. Ningún componente define colores hex: se usan los tokens de `src/styles/index.css`.

Detalle completo en `docs/ARQUITECTURA.md`.

## Reglas del contenido legal

- **El texto legal es del autor.** No inventar cláusulas, no reinterpretar obligaciones y no
  "mejorar" el sentido jurídico de un párrafo sin pedirlo.
- Solo se permite normalizar formato: separar párrafos y listas, asignar `id` a las secciones,
  corregir títulos para el índice.
- Si detectás un hueco (falta retención, cookies, contacto, base legal), **reportarlo como
  sugerencia**; no agregarlo por cuenta propia.
- Todo dato variable (nombre, correo, fechas, versión) vive en `src/content/site.js`. Nunca
  hardcodear esos valores en componentes.
- `site.termsVersion` debe coincidir con el campo `termsVersion` que la app guarda en Firestore
  (`users/{uid}.termsVersion`). Si cambia el documento, avisar que hay que bumpear la app.
- Mientras los documentos no estén aprobados, `site.legalStatus` debe ser `'draft'` (la UI
  muestra el badge "Borrador").
- No publicar correos ni datos personales de prueba.

### Formato de los documentos

`src/content/legal/*.js` exporta un objeto:

```js
{
  slug: 'terminos',        // usado en la ruta /terminos
  status: 'published',
  title: 'Términos y Condiciones',
  subtitle: '...',
  version: 'YYYY-MM',
  updatedAt: 'YYYY-MM-DD',
  intro: [                 // opcional, bloques antes de las secciones
    { type: 'p', text: '...' },
  ],
  sections: [
    {
      id: 'ancla-sin-acentos',
      title: '1. Título de la sección',
      blocks: [
        { type: 'p', text: '...' },
        { type: 'list', items: ['...'] },
        { type: 'list', ordered: true, items: ['...'] },
        { type: 'subheading', text: '...' },
        { type: 'table', headers: ['A', 'B'], rows: [['1', '2']] },
        { type: 'callout', tone: 'info', title: '...', text: '...' },
      ],
    },
  ],
}
```

## Convenciones

- JavaScript moderno (ESM), sin TypeScript.
- Componentes en `PascalCase.jsx`, utilidades en `camelCase.js`.
- Textos de interfaz en español neutro con voseo panameño cuando aplique ("escribinos",
  "podés"). Mantener coherencia con el contenido existente.
- Tailwind directo en JSX; estilos globales solo para tokens, base y `.legal-prose`.
- Paleta oficial: beige (`base`, `surface`, `surface-2`), naranja (`primary`,
  `primary-hover`), turquesa (`heading`, `accent`), negro (`dark`, `dark-2`), texto
  `ink`/`ink-soft`, texto sobre oscuro `on-dark` y bordes `line`/`line-strong`.
- Tipografía: `font-display` (Anton) para títulos, `font-ui` (Chakra Petch) para etiquetas y
  `font-sans` (Inter) para cuerpo de los documentos.
- Motivos visuales: cortes diagonales (`clip-corner`, `clip-tag`), grillas (`bg-grid`),
  marquee y numeración `01/02`; usarlos sin sacrificar legibilidad ni contraste.
- Accesibilidad: HTML semántico, `aria-label` en navegación, foco visible, contraste AA.
  No quitar el skip link ni los `aria-current` del índice.

## Restricciones (no violar)

1. No agregar backend, API, base de datos ni autenticación.
2. No agregar dependencias sin aprobación explícita. Evitar librerías de UI, animación o i18n.
3. No migrar a TypeScript, Next.js, Astro ni otro framework.
4. No usar `HashRouter`: las URLs limpias son requisito para las tiendas.
5. No romper el deploy de Pages: mantener `base` en `vite.config.js`, el `basename` del router
   y la generación de `dist/404.html`.
6. No editar archivos de la app Flutter desde este repo.
7. No borrar `public/.nojekyll`.

## Checklist antes de cerrar una tarea

- [ ] `npm run build` termina sin errores ni warnings nuevos.
- [ ] `/`, `/terminos`, `/privacidad`, `/eliminar-cuenta` renderizan sin errores de consola.
- [ ] El índice del documento navega a las anclas correctas.
- [ ] Se ve bien en mobile (375 px) y desktop.
- [ ] El texto legal no cambió de sentido.
- [ ] `site.js` sigue siendo la única fuente de datos variables.
- [ ] No se agregaron colores hex fuera de `src/styles/index.css`.

## Formato de reporte al terminar

1. **Archivos modificados** — lista.
2. **Qué cambió** — descripción concisa.
3. **Por qué cambió** — justificación técnica.
4. **Riesgos / casos borde**.
5. **Pruebas manuales recomendadas**.
