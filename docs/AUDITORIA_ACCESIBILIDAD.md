# Auditoría de accesibilidad WCAG 2.2 AA — Issue #13

**Fecha:** 2026-12-13 · **Base:** `main` @ `8d78ccd` · **Alcance:** las 8 páginas (`index.html` y
`servicios/*.html`) y los 38 modales de la portada.
**Método:** Chromium local (`python3 -m http.server`) con Playwright, a 1280 px y 390 px:

1. **axe-core 4** (reglas `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa` y `best-practice`) en las 8 páginas y en cada modal abierto.
2. **Teclado:** recorrido completo con Tab en portada y servicios; por cada foco se comprobó contorno visible
   y que nada lo tape (2.4.7, 2.4.11); menú móvil, tarjetas, FAQ y modales con Enter, Espacio y Escape.
3. **Tamaño de objetivos (2.5.8):** medición de todos los enlaces y botones, aplicando la excepción de espaciado de 24 px.
4. **Espaciado de texto (1.4.12)** con los valores de la norma, y **reflujo** a 320 px (`tests/browser-smoke.py`).
5. Árbol de accesibilidad (nombres de botones) y contraste calculado con la fórmula WCAG.

**Límites:** no se probó con lector de pantalla físico (NVDA, VoiceOver, TalkBack) ni con usuarios; las fotos
de Unsplash no cargaron (sin red), así que el contraste del texto sobre fotos se evaluó con el degradado de
respaldo. Las pruebas automáticas detectan ≈30–40 % de los problemas: esto **no** acredita conformidad total.

Estados según Issue #13: **Verificado**, **Implementado sin verificar**, **Pendiente**, **Bloqueado**, **No aplicable**.

## 1. Hallazgos y correcciones

| ID | Criterio | Hallazgo | Acción | Prueba | Estado | Riesgo |
|---|---|---|---|---|---|---|
| A11Y-01 | 1.4.3 Contraste | Texto blanco sobre azul `#2997ff` (3.0:1) en "Contacto", "Ver Soluciones" y CTA final de WhatsApp. | Nuevo token `--blue-btn:#0071e3` (4.7:1) solo para fondos de botón; `--blue` sigue igual para textos sobre fondo oscuro. | axe: 0 fallos. | Verificado (local) | Bajo |
| A11Y-02 | 1.4.3 Contraste | Etiquetas de las 7 tarjetas de soluciones y avatares de testimonios: blanco sobre colores vivos (2.0–3.5:1). | Texto oscuro (`var(--bg)`) sobre el mismo color: 5.4–11:1. | axe: 0 fallos. | Verificado (local) | Bajo |
| A11Y-03 | 1.4.3 Contraste | Píldoras de marcas: texto al 45 % de opacidad (3.4–4.4:1). | Opacidad 70 % (7.0–8.6:1). | axe: 0 fallos. | Verificado (local) | Bajo |
| A11Y-04 | 1.4.3 / 1.4.11 | Botón "Cotizar por WhatsApp" de los 36 modales y botón flotante: blanco sobre `#25d366` (2.0:1). | Texto e ícono oscuros sobre el mismo verde (≈9:1). | axe en los 38 modales: 0 fallos. | Verificado (local) | Bajo |
| A11Y-05 | 2.1.2 / 2.4.11 | Menú móvil: Escape no lo cerraba y, al salir con Tab, quedaba abierto tapando el contenido enfocado. | Escape cierra y devuelve el foco al botón "Menú"; se cierra cuando el foco sale del menú. | `tests/browser-smoke.py` (nuevo caso) y recorrido con Tab. | Verificado (local) | Bajo |
| A11Y-06 | 2.4.7 / 2.4.11 | El botón "Volver arriba" invisible (opacidad 0) seguía siendo enfocable: foco sin nada visible. | `visibility:hidden` hasta que aparece. | Recorrido con Tab. | Verificado (local) | Bajo |
| A11Y-07 | 2.1.1 Teclado | Modales de Términos y Privacidad: texto largo desplazable sin elementos enfocables; con teclado no se podía desplazar. | Si el cuerpo del modal tiene desplazamiento, recibe `tabindex="0"` y nombre. | axe `scrollable-region-focusable`: 0. | Verificado (local) | Bajo |
| A11Y-08 | 1.1.1 / 4.1.2 | Nombres repetidos ("Hogares Hogares +"): la foto y el ícono `+` se leían dentro de cada tarjeta. 108 íconos decorativos expuestos. | Fotos de tarjetas y logos junto al texto "INCOTIC" con `alt=""`; todos los `<i class="fa…">` con `aria-hidden="true"`; canvas oculto. | Árbol de accesibilidad: "Hogares"; axe `image-redundant-alt`: 0. | Verificado (local) | Bajo |
| A11Y-09 | 1.3.1 Estructura | El footer saltaba de `h2` a `h4`; botones flotantes fuera de toda región. | Footer con `h3`; botones flotantes en `<aside aria-label="Accesos rápidos">`. | axe `heading-order` y `region`: 0. | Verificado (local) | Bajo |
| A11Y-10 | 2.2.2 Pausar, detener, ocultar | Fondo animado (partículas y orbes) y anillo del botón WhatsApp se mueven sin fin y no tienen control de pausa. Se desactivan con "reducir movimiento" del sistema y el canvas se pausa con la pestaña oculta. | **Aplicado** (decisión del responsable, 2026-12-13, D-18): botón flotante "Pausar animaciones" (`aria-pressed`) que detiene el canvas y todas las animaciones CSS; la preferencia se recuerda en `localStorage`. Se oculta con "reducir movimiento". | Chromium: el canvas deja de cambiar, el anillo de WhatsApp queda en pausa, la preferencia persiste al recargar; `browser-smoke.py`. | Verificado (local) | Bajo |
| A11Y-11 | 4.1.2 / 1.3.1 | Las tarjetas son `div` con `role="button"` (asignado por JS): funcionan con Enter y Espacio, pero el lector anuncia todo el texto de la tarjeta como nombre y el `h3` interno deja de ser encabezado navegable. | Ninguna ahora (cambio de estructura amplio). Opción futura: título como `<button>` real y resto como texto. Validar con lector de pantalla. | Árbol de accesibilidad. | Pendiente (lector de pantalla) | Bajo |

## 2. Controles sin hallazgos

| Criterio | Resultado | Prueba |
|---|---|---|
| 2.4.1 Saltar bloques | Enlace "Saltar al contenido" en las 8 páginas, visible al enfocar. | Tab inicial. |
| 2.4.3 / 2.4.7 Orden y foco visible | 76 focos (1280 px) y 70 (390 px) en portada, 16 en servicios; orden lógico; todos con contorno azul de 2 px. | Recorrido con Tab. |
| 2.4.11 Foco no tapado (nuevo 2.2) | Ningún foco queda bajo la barra fija (`scroll-padding-top` = alto de la barra). | Recorrido con Tab, `elementFromPoint`. |
| 2.5.8 Tamaño del objetivo (nuevo 2.2) | Los enlaces menores de 24 px (menú de escritorio, listas del footer) cumplen por la excepción de espaciado. | Medición de todos los objetivos. |
| 1.4.10 Reflujo | Sin desplazamiento horizontal a 320 px en las 8 páginas. | `tests/browser-smoke.py`. |
| 1.4.12 Espaciado de texto | Sin texto recortado ni desplazamiento horizontal con los valores de la norma (solo se recortan orbes decorativos). | Estilo inyectado a 1280 y 390 px. |
| 2.3.3 / movimiento reducido | Con `prefers-reduced-motion` se desactivan animaciones, transiciones y canvas. | Lectura de CSS/JS. |
| Modales (diálogo) | `role="dialog"`, `aria-modal`, título asociado, foco al abrir, Tab contenido, Escape y retorno del foco. | Teclado y `browser-smoke.py`. |
| FAQ | Botones con `aria-expanded` que cambia al abrir. | Teclado y árbol de accesibilidad. |
| 3.1.1 Idioma, 2.4.2 Títulos | `lang="es"` y título propio en las 8 páginas. | axe. |
| 3.2.6 Ayuda coherente (nuevo 2.2) | WhatsApp y teléfono presentes en todas las páginas. | Lectura de HTML. |
| 3.3.x Formularios, 3.3.8 Autenticación | El sitio no tiene formularios ni inicio de sesión. | — | 

## 3. Pendiente (fuera del alcance automático)

1. **Lector de pantalla físico:** NVDA + Firefox/Chrome en Windows y VoiceOver en iPhone, sobre tarjetas, modales y FAQ (A11Y-11).
2. Repetir axe con red real cuando el dominio esté activo, para medir texto sobre fotos (Issue #16).
3. Al cambiar colores: los botones con texto blanco usan `--blue-btn`; las etiquetas sobre colores vivos llevan texto oscuro. `tests/smoke.mjs` vigila estas reglas.
