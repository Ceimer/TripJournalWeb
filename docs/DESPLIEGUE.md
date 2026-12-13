# Despliegue en GitHub Pages

## Cómo funciona

- Vite compila a `dist/` (HTML, JS y CSS estáticos).
- Un workflow de GitHub Actions corre en cada push a `main`: instala, buildea y publica `dist/`.
- GitHub Pages sirve el sitio en `https://<usuario>.github.io/TripJournalWeb/`.

No hay servidor, variables de entorno ni secretos.

## Configuración inicial (una sola vez)

1. Crear el repositorio `TripJournalWeb` en GitHub (público; Pages también funciona en repos
   privados con cuenta Pro, pero lo habitual es público).
2. Subir el proyecto:

   ```bash
   git add .
   git commit -m "Sitio legal de Trip Journal Panamá"
   git branch -M main
   git remote add origin https://github.com/<usuario>/TripJournalWeb.git
   git push -u origin main
   ```

3. En GitHub: **Settings → Pages**.
4. En **Build and deployment → Source**, elegir **GitHub Actions**.
5. Ir a la pestaña **Actions** y verificar que el workflow "Deploy a GitHub Pages" termine en
   verde.
6. Abrir `https://<usuario>.github.io/TripJournalWeb/`.

Desde ese momento, cada push a `main` publica automáticamente. No hay paso manual.

## Configuración del proyecto que no hay que romper

| Archivo | Qué hace |
|---|---|
| `vite.config.js` → `base: '/TripJournalWeb/'` | Hace que los assets se sirvan desde la subcarpeta del repo |
| `src/router/routes.jsx` → `basename` | Alinea el router con el base path |
| `scripts/postbuild.mjs` | Genera `dist/404.html` para que las rutas funcionen al recargar |
| `public/.nojekyll` | Evita que GitHub Pages procese el sitio con Jekyll |

Si el repositorio se renombra, actualizar `base` y el `basename` se ajusta solo porque lee
`import.meta.env.BASE_URL`.

## Rutas limpias en Pages

GitHub Pages no reescribe URLs de una SPA. Por eso el build copia `index.html` a `404.html`:

1. El usuario entra a `/TripJournalWeb/terminos`.
2. Pages no encuentra esa ruta y responde con `404.html`.
3. Ese archivo es la misma app; React Router lee la URL y renderiza `/terminos`.

Es el patrón estándar (`spa-github-pages`). Limitación: la respuesta HTTP es 404 aunque la
página se vea bien. Para documentos legales no tiene impacto práctico.

## Probar el build antes de subir

```bash
npm run build
npm run preview
```

`preview` sirve `dist/` con el mismo base path. Probar:

- `http://localhost:4173/TripJournalWeb/`
- `http://localhost:4173/TripJournalWeb/terminos`
- `http://localhost:4173/TripJournalWeb/privacidad`
- `http://localhost:4173/TripJournalWeb/eliminar-cuenta`
- recargar (F5) en cada una de ellas

## Verificación post-deploy

- [ ] La portada carga con estilos y tipografías.
- [ ] `/terminos`, `/privacidad` y `/eliminar-cuenta` cargan entrando directo.
- [ ] Recargar en esas rutas no rompe.
- [ ] El índice del documento scrollea a las secciones.
- [ ] El favicon aparece en la pestaña.
- [ ] El enlace `mailto:` del pie abre el cliente de correo.
- [ ] El botón de `/eliminar-cuenta` abre el formulario configurado.
- [ ] Se ve bien en el celular.

## Dominio propio (opcional, a futuro)

1. Comprar el dominio y crear en el DNS un `CNAME` apuntando a `<usuario>.github.io`.
2. En GitHub: **Settings → Pages → Custom domain**, cargar el dominio y activar HTTPS.
3. En `vite.config.js`, cambiar `base: '/TripJournalWeb/'` por `base: '/'`.
4. Volver a desplegar.

Agregar un archivo `public/CNAME` con el dominio evita que Pages lo pierda en cada deploy.

## Problemas comunes

| Síntoma | Causa probable | Solución |
|---|---|---|
| Página en blanco, assets 404 | `base` no coincide con el nombre del repo | Revisar `vite.config.js` |
| 404 al recargar `/terminos` | Falta `dist/404.html` | Verificar `npm run build` y el postbuild |
| El workflow falla en `npm ci` | No existe `package-lock.json` | Ejecutar `npm install` y commitear el lockfile |
| Estilos rotos | Falta el plugin de Tailwind en Vite | Verificar `plugins` y `@import "tailwindcss"` |
| Rutas con doble barra | `basename` mal formado | Usar `BASE_URL.replace(/\/$/, '')` (ya implementado) |

## Rollback

Como el deploy sale de `main`, revertir el commit y hacer push restaura la versión anterior.
También se puede reejecutar un workflow anterior desde la pestaña **Actions**.
