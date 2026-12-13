# Arquitectura

## Objetivo

Publicar dos documentos legales en la web con mínimo costo operativo: sitios estáticos,
sin backend, fáciles de desplegar y de mantener por una sola persona.

El proyecto se organiza como un **monolito modular**: un único artefacto desplegable
(`dist/`) construido a partir de módulos con responsabilidades separadas y reglas de
dependencia explícitas. No hay microfrontends, no hay API, no hay capa de servicios remotos.

## Capas y reglas de dependencia

```
┌──────────────────────────────────────────────┐
│ pages/        composición por ruta           │
└───────────┬──────────────────────┬───────────┘
            │                      │
            ▼                      ▼
┌──────────────────────┐   ┌──────────────────┐
│ components/          │   │ content/         │
│ presentación         │   │ datos puros      │
└──────────┬───────────┘   └──────────────────┘
           ▼
┌──────────────────────┐   ┌──────────────────┐
│ components/ui/       │   │ lib/             │
│ átomos sin dominio   │   │ utilidades puras │
└──────────────────────┘   └──────────────────┘
```

| Regla | Motivo |
|---|---|
| `content/` no importa React ni componentes | El contenido debe poder moverse a un CMS o a un JSON sin tocar la UI |
| `components/` no importa `pages/` | Evita dependencias circulares y acoplamiento a rutas |
| Las páginas solo leen contenido desde `content/index.js` | Punto único de acceso, facilita cambiar la fuente |
| `lib/` es JS puro sin JSX | Reutilizable y testeable sin render |
| `components/ui/` no conoce el dominio | Átomos estables, sin dependencia de documentos legales |
| Ningún hex fuera de `styles/index.css` | La paleta se cambia en un solo lugar |

El router vive en `src/router/routes.jsx` y es el único lugar que conoce las URLs.

## Estructura de módulos

```
src/
├─ router/routes.jsx       # árbol de rutas + basename
├─ layouts/
│  └─ RootLayout.jsx       # skip link, header, <Outlet/>, footer
├─ pages/
│  ├─ HomePage.jsx         # landing con accesos a documentos
│  ├─ TermsPage.jsx        # /terminos  → <LegalDocument doc={terms}/>
│  ├─ PrivacyPage.jsx      # /privacidad → <LegalDocument doc={privacy}/>
│  ├─ DeleteAccountPage.jsx # /eliminar-cuenta → solicitud de baja de cuenta
│  └─ NotFoundPage.jsx     # catch-all y errorElement
├─ components/
│  ├─ LegalDocument.jsx    # encabezado + TOC + artículo + contacto
│  ├─ LegalSection.jsx     # sección + render de bloques
│  ├─ TableOfContents.jsx  # índice desktop (scroll-spy) y mobile (<details>)
│  ├─ ScrollManager.jsx    # restaura scroll y resuelve anclas entre rutas
│  ├─ SiteHeader.jsx
│  ├─ SiteFooter.jsx
│  └─ ui/
│     ├─ Container.jsx
│     ├─ Badge.jsx
│     └─ ButtonLink.jsx
├─ content/
│  ├─ site.js              # datos variables del proyecto
│  ├─ index.js             # barrel público
│  └─ legal/
│     ├─ terms.js
│     └─ privacy.js
├─ lib/
│  ├─ seo.js               # title, description, canonical, OG por ruta
│  ├─ formatDate.js        # fechas ISO → español
│  └─ slug.js              # normalización de anclas
└─ styles/index.css        # Tailwind v4 + tokens + .legal-prose
```

## Flujo de datos

```
content/site.js ──┐
                  ├─► LegalDocument ──► LegalSection ──► Block (p/list/table/callout)
content/legal/* ──┘         │
                            └─► TableOfContents (ids de secciones)

ruta (router) ──► page ──► usePageMeta() ──► document.title + meta tags
```

No hay estado global. El único estado local relevante es la sección activa del índice,
resuelta con `IntersectionObserver` dentro de `TableOfContents`.

## Modelo de contenido

Los documentos son **data estructurada**, no HTML. Ventajas:

- El índice se genera solo a partir de `sections[].id` y `sections[].title`.
- Los anchors son estables (`/terminos#geolocalizacion`).
- No hay riesgo de HTML mal cerrado ni de estilos inline.
- Si mañana se agrega i18n o un CMS, solo cambia la fuente de `content/`.

Tipos de bloque soportados: `p`, `list` (con `ordered`), `subheading`, `table`, `callout`.
Agregar un tipo nuevo implica tocar únicamente `LegalSection.jsx`.

## Routing y GitHub Pages

- Vite compila con `base: '/TripJournalWeb/'`.
- React Router usa `basename = BASE_URL` sin la barra final.
- `scripts/postbuild.mjs` copia `dist/index.html` → `dist/404.html`.
- GitHub Pages sirve ese `404.html` en rutas desconocidas; la SPA arranca y el router resuelve
  la ruta real.

Consecuencia asumida: los deep links devuelven HTTP 404 (aunque renderizan la página). Es la
solución estándar para SPA en Pages. Si se necesita estado 200 real, habría que migrar a
prerender estático o a otro hosting; no es necesario para documentos legales.

## SEO

`src/lib/seo.js` expone `usePageMeta({ title, description, path })`, que actualiza en cliente:

- `<title>`
- `meta[name=description]`
- `link[rel=canonical]` (origen actual + base path, sin dominio hardcodeado)
- `meta[property=og:*]`

Limitación conocida: al ser SPA, los crawlers que no ejecutan JS solo ven el HTML inicial
(que ya incluye título y descripción genéricos). Para previews sociales perfectas haría falta
prerender. Se deja como mejora futura, no como requisito.

## Diseño visual

Sistema inspirado en la estética de Zenless Zone Zero (cortes diagonales, grillas, marquee y
numeración) aplicado sobre la paleta oficial Trip Journal: fondo beige (`#EADABC`), tarjetas
beige claro (`#FAF0D6`), naranja (`#FF6431` / `#D95429`) para CTA y acentos, turquesa
(`#00B3AD` / `#0A5A59`) para vínculos y títulos, y bloques oscuros (`#272727` / `#1B1B1B`)
para header, footer y paneles. Tipografía condensada (Anton) para títulos, Chakra Petch para
etiquetas e Inter para el cuerpo de los documentos. Los motivos viven en clases utilitarias de
`src/styles/index.css` (`clip-corner`, `clip-tag`, `bg-grid`, `bg-stripes`, `marquee-track`).

El naranja se reserva para CTA, numeración y detalles; el turquesa oscuro (`heading`) se usa
para títulos de sección y enlaces. Los párrafos legales usan `ink-soft` sobre fondo beige claro
para mantener contraste y legibilidad en lecturas largas.

## Accesibilidad

- `lang="es"` en el HTML.
- Skip link al contenido.
- Navegación con `aria-label` y `aria-current` en el índice.
- Foco visible definido globalmente.
- Contraste: `ink` (#282525) e `ink-soft` (#3E3E3E) sobre `base` (#EADABC); `on-dark`
  (#FAF0D6) sobre `dark` (#272727). El naranja `primary` solo lleva texto oscuro, y el
  turquesa `accent` se usa sobre fondos oscuros.
- El documento se puede imprimir (`@media print` oculta navegación).

## Decisiones (ADRs resumidos)

| Decisión | Alternativas | Motivo |
|---|---|---|
| Vite + React SPA | Astro, Next, HTML plano | El equipo pidió React; Vite es el build más simple y el deploy es estático |
| JavaScript, sin TypeScript | TS | Menos fricción para un sitio de 4 rutas; el contenido no tiene lógica |
| Tailwind v4 sin config | CSS Modules, styled-components | Tokens en `@theme`, cero archivos extra, bundle pequeño |
| Contenido como data | Markdown/MDX | Índice y anchors automáticos, sin parser en runtime |
| BrowserRouter + 404.html | HashRouter | URLs limpias para tiendas |
| GitHub Pages | Vercel/Netlify | Elegido por el equipo; gratis y suficiente |
| Sin tests automáticos | Vitest + RTL | El riesgo real es contenido, no lógica; el build y la revisión manual alcanzan |

## Fuera de alcance

- Backend, formularios, autenticación, base de datos.
- Panel de administración de contenido.
- Multi-idioma.
- Analítica y cookies.
- Página de eliminación de cuenta (evaluada para cuando se publique en Play Store).
