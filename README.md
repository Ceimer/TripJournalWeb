# Trip Journal Panamá — Sitio legal

Sitio web estático con los **Términos y Condiciones** y la **Política de Privacidad** de
Trip Journal Panamá, la app móvil de retos turísticos gamificados.

Existe para tener URLs públicas y estables que se puedan enlazar desde la app, la ficha de
Google Play / App Store y cualquier trámite que las requiera.

- **Stack:** React 19 + JavaScript + Vite + Tailwind CSS v4
- **Backend:** ninguno (sitio 100 % estático)
- **Deploy:** GitHub Pages mediante GitHub Actions
- **Idioma:** español (`es-PA`)

## Requisitos

- Node.js 22+ (ver `.nvmrc`)
- npm 10+

## Comandos

```bash
npm install       # instalar dependencias (una vez)
npm run dev       # desarrollo en http://localhost:5173/TripJournalWeb/
npm run build     # genera dist/ + dist/404.html
npm run preview   # sirve dist/ en local para probar el build
```

`npm run build` ejecuta además `scripts/postbuild.mjs`, que copia `dist/index.html` a
`dist/404.html`. Ese archivo es lo que permite que `/terminos` y `/privacidad` funcionen al
entrar directo o recargar en GitHub Pages.

## Estructura

```
.
├─ .github/workflows/deploy.yml   # build + deploy automático a Pages
├─ docs/
│  ├─ ARQUITECTURA.md             # decisiones y reglas del proyecto
│  ├─ CONTENIDO-LEGAL.md          # cómo integrar y versionar los documentos
│  ├─ DESPLIEGUE.md               # guía paso a paso de GitHub Pages
│  └─ fuente/                     # acá se dejan los documentos originales
├─ public/                        # favicon, robots.txt, .nojekyll
├─ scripts/postbuild.mjs          # genera el fallback 404.html
├─ src/
│  ├─ components/                 # presentación reutilizable
│  │  └─ ui/                      # átomos (Container, Badge, ButtonLink)
│  ├─ content/                    # datos del sitio y documentos legales
│  │  └─ legal/
│  ├─ layouts/RootLayout.jsx      # header + contenido + footer
│  ├─ lib/                        # utilidades puras (fechas, SEO, slug)
│  ├─ pages/                      # composición por ruta
│  ├─ router/routes.jsx
│  ├─ styles/index.css            # Tailwind + tokens de marca
│  └─ main.jsx
├─ index.html
└─ vite.config.js
```

Detalle de las reglas de dependencia y el modelo de contenido en
[`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md).

## Rutas

| Ruta | Página |
|---|---|
| `/` | Portada con accesos a los documentos |
| `/terminos` | Términos y Condiciones |
| `/privacidad` | Política de Privacidad |
| `/eliminar-cuenta` | Solicitud de eliminación de cuenta |
| `*` | Página 404 |

En GitHub Pages la base es `/TripJournalWeb/`, por lo que las URLs finales quedan como
`https://<usuario>.github.io/TripJournalWeb/terminos`.

## Cómo editar contenido

- **Datos del proyecto** (nombre, correo, versión, fecha): `src/content/site.js`.
- **Texto legal**: `src/content/legal/terms.js` y `src/content/legal/privacy.js`.
- Los documentos se escriben como **datos estructurados** (secciones + bloques), no como HTML.
  El formato está documentado en [`docs/CONTENIDO-LEGAL.md`](docs/CONTENIDO-LEGAL.md).

## Deploy

Cada push a `main` dispara el workflow y publica `dist/` en GitHub Pages. La configuración
inicial del repositorio está explicada en [`docs/DESPLIEGUE.md`](docs/DESPLIEGUE.md).

## Estado actual

- [x] Base del proyecto, rutas, layout y diseño (paleta beige/naranja/turquesa, estructura referencia Zenless Zone Zero)
- [x] Motor de documentos legales (índice, anclas, tablas, avisos)
- [x] Deploy automático a GitHub Pages
- [x] Integrar el texto definitivo de Términos y Condiciones
- [x] Integrar el texto definitivo de la Política de Privacidad
- [x] Página de eliminación de cuenta en `/eliminar-cuenta` (requisito de Google Play)
- [ ] Pegar la URL del formulario de Google en `site.accountDeletionFormUrl`
- [ ] Confirmar datos del responsable legal (`site.legalEntity`)

## Documentación

- [Arquitectura](docs/ARQUITECTURA.md)
- [Contenido legal](docs/CONTENIDO-LEGAL.md)
- [Despliegue](docs/DESPLIEGUE.md)
- [Guía para agentes](AGENTS.md)
