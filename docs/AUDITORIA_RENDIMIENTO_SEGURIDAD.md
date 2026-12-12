# Auditoría de rendimiento (CWV) y cabeceras de seguridad — Issue #13

**Fecha:** 2026-12-12 · **Base:** `main` @ `1cbd3c9` · **Método:** revisión del código fuente y pruebas
locales en Chromium (servidor `python3 -m http.server`). **No** se midió el sitio publicado: el entorno
no tiene red hacia `incotic.com`, `github.io`, `images.unsplash.com` ni `cdnjs.cloudflare.com`.
Las cifras CWV reales (LCP, INP, CLS) quedan **Pendientes** de PageSpeed Insights / Search Console
cuando el dominio esté activo (Issue #16).

Estados según Issue #13: **Verificado**, **Implementado sin verificar**, **Pendiente**, **Bloqueado**, **No aplicable**.

## 1. Core Web Vitals (revisión estática)

| ID | Requisito | Hallazgo | Acción | Prueba | Estado | Riesgo |
|---|---|---|---|---|---|---|
| CWV-01 | LCP | El elemento LCP probable es el texto del hero (`.hero-h1`), no una imagen. Fuente Figtree con `display=swap`: el texto se pinta con fuente de respaldo. | Ninguna. | Lectura de código. | Pendiente de medición real | Bajo |
| CWV-02 | Recursos que bloquean el render | 2 hojas externas bloqueantes: Google Fonts y Font Awesome `all.min.css` (≈100 KB sin comprimir, más sus webfonts) para ≈45 iconos distintos. | **Recomendación** (no aplicada): subconjunto de iconos (SVG inline o kit reducido) o carga diferida sin desplazamiento. Cambia la arquitectura documentada; requiere visto bueno. | — | Pendiente (decisión) | Medio |
| CWV-03 | Peso del HTML | `index.html` pesa 172 KB; ≈41 KB son el logo en base64 repetido 4 veces (favicon, apple-touch-icon, nav y footer). `logo.png` ya existe (9 KB). | **Recomendación** (no aplicada): usar `logo.png` con ruta relativa. `CLAUDE.md` documenta el logo embebido; requiere visto bueno. | `grep` de longitudes base64. | Pendiente (decisión) | Bajo |
| CWV-04 | Peso de imágenes | 19 fotos Unsplash en JPEG fijo (`?w=500/600&q=80`), sin AVIF/WebP. | **Aplicado:** `&auto=format` (Unsplash entrega AVIF/WebP según el navegador) y `decoding="async"`. Ya tenían `loading="lazy"`. | `node tests/smoke.mjs` (nueva comprobación). | Implementado sin verificar (sin red a Unsplash) | Bajo |
| CWV-05 | CLS | Imágenes sin `width`/`height`, pero dentro de contenedores de alto fijo (`.sol-img` 190/160 px, `.meto-img` 170/140 px, `.sector-card img` absoluta): no desplazan el contenido. | Ninguna. | Lectura de CSS. | Verificado (código) | Bajo |
| CWV-06 | INP — scroll | El manejador de scroll leía y escribía layout en cada evento. | **Aplicado:** agrupado con `requestAnimationFrame` (una actualización por frame). | Chromium: barra de progreso, nav `scrolled` y botón "subir" responden tras desplazar. | Verificado (local) | Bajo |
| CWV-07 | INP — canvas | Canvas de partículas: 80 puntos (O(n²) líneas) en escritorio, 40 sin líneas en móvil; se pausa con la pestaña oculta y se desactiva con `prefers-reduced-motion`. | Ninguna; vigilar en la medición real en equipos de gama baja. | Lectura de código. | Pendiente de medición real | Bajo |
| CWV-08 | Páginas de servicio | HTML de ≈6 KB, CSS compartido de 4 KB, sin JS ni imágenes externas. | Ninguna. | Lectura de código. | Verificado (código) | Bajo |

## 2. Cabeceras de seguridad y HTTPS

GitHub Pages **no permite cabeceras HTTP propias** (CSP, HSTS propio, `X-Frame-Options`,
`Permissions-Policy`). Lo que sí se puede hacer desde el repositorio son equivalentes por `<meta>`.

| ID | Control | Hallazgo | Acción | Prueba | Estado | Riesgo |
|---|---|---|---|---|---|---|
| SEC-01 | Content-Security-Policy | No existía. | **Aplicado** en las 8 páginas por `<meta http-equiv>`: orígenes permitidos solo para Google Fonts, Font Awesome (cdnjs), Unsplash y GA4; `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`. Necesita `'unsafe-inline'` por los scripts y `onclick` inline (arquitectura D-02), así que limita orígenes externos pero **no** frena XSS inline. | Chromium: 0 violaciones en 8 páginas; un script y un `<object>` de un dominio ajeno inyectados **se bloquean**. | Verificado (local) | Bajo |
| SEC-02 | Referrer-Policy | Sin política explícita. | **Aplicado:** `strict-origin-when-cross-origin` en las 8 páginas. | `node tests/smoke.mjs`. | Verificado (código) | Bajo |
| SEC-03 | Integridad de terceros (SRI) | Font Awesome desde CDN sin `integrity`. | **Aplicado:** `integrity="sha512-DTOQ…"`. Hash calculado sobre `@fortawesome/fontawesome-free@6.5.1` de npm; coincide con el publicado por cdnjs. | `openssl dgst -sha512` sobre el paquete npm. | Implementado sin verificar (sin red a cdnjs) | Bajo: si el hash no coincidiera, solo dejarían de verse los iconos |
| SEC-04 | HTTPS / HSTS | Lo entrega GitHub Pages al activar *Enforce HTTPS*. | Responsable: activar tras el DNS (Issue #16). | — | Bloqueado (DNS) | Medio |
| SEC-05 | Anti-clickjacking (`frame-ancestors`, `X-Frame-Options`) | No se puede declarar por `<meta>` ni en GitHub Pages. | Solo con un proxy/CDN delante (p. ej. Cloudflare) — decisión del responsable; el sitio no tiene formularios ni sesiones, el impacto es bajo. | — | No aplicable en el hosting actual | Bajo |
| SEC-06 | Enlaces externos | 41 `target="_blank"` con `rel` noopener (inventario P1, 2026-11-28). | Ninguna. | Bitácora 2026-11-28. | Verificado (código) | Bajo |

**Regla de mantenimiento:** al agregar un servicio externo (script, fuente, imagen, iframe o
analítica) hay que añadir su origen a la CSP de **todas** las páginas; si no, el navegador lo bloquea.
GA4 ya está permitido para cuando se configure el ID real (D-10).

## 3. Verificación pendiente en producción
1. PageSpeed Insights (móvil y escritorio) de `https://incotic.com/` y una página de servicio.
2. `curl -sI https://incotic.com/` para confirmar HTTPS y cabeceras de GitHub Pages.
3. Consola del navegador sin avisos de CSP con red real (Unsplash, cdnjs, Google Fonts).
