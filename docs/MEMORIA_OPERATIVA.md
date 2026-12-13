# Memoria operativa — INCOTIC

Índice único del estado del proyecto para retomar el trabajo desde cualquier chat o agente.
**No reemplaza** a GitHub: resume y enlaza Issues, PRs y commits, que siguen siendo la
evidencia. Las reglas de uso están en `AGENTS.md` (sección "Memoria y continuidad").
Decisiones confirmadas: `docs/DECISIONES.md`.

> Antes de confiar en este archivo, compara su SHA de referencia con `git log -1 origin/main`.
> Si `main` avanzó, revisa los commits nuevos y los PRs fusionados desde entonces.

---

## 1. Estado actual

**Actualizado:** 2026-12-13 · **Base:** `main` @ `8d78ccd` (merge PR #25)

| Aspecto | Estado | Evidencia |
|---|---|---|
| Publicación | GitHub Pages desde `main` (raíz). | D-01; workflow de Pages |
| Dominio | `CNAME` = `incotic.com` en `main`. Canonical, OG, JSON-LD, sitemap y robots usan `incotic.com` (PR #20 fusionado, `963e364`). DNS, *Custom domain* y HTTPS **no verificados**. | Issue #16, PR #20 |
| Riesgo dominio | Con `CNAME` activo, GitHub Pages redirige `medinacaj.github.io/incotic/` a `incotic.com`; si el DNS no está listo, el sitio puede no abrir. **No verificado.** | Issue #16 |
| Pruebas | `tests/smoke.mjs` (estático) y `tests/browser-smoke.py` (Chromium, 8 rutas, 4 anchos) en CI. | `site-qa.yml`, `browser-qa.yml` |
| Protección de `main` | `protected: false` (sin reglas de rama). | Issue #13 |
| Accesibilidad | Auditoría WCAG 2.2 AA automática y con teclado: 9 correcciones (contraste, menú móvil, modales, íconos, imágenes). Pendiente lector de pantalla físico y decisión sobre la animación de fondo (A11Y-10). | `docs/AUDITORIA_ACCESIBILIDAD.md`, rama `claude/project-thread-vvo54e` |
| Seguridad en el navegador | CSP y Referrer-Policy por `<meta>` en las 8 páginas (GitHub Pages no admite cabeceras propias). Font Awesome local en subconjunto y logo desde `logo.png` (D-17). | `docs/AUDITORIA_RENDIMIENTO_SEGURIDAD.md` |
| Plantillas de Issues | `.github/ISSUE_TEMPLATE/actualizacion-codex.yml` (PR #22, fusionado 2026-11-29). | PR #22 |
| Vercel | Proyecto eliminado por el responsable (2026-10-19). | D-01 |

## 2. Trabajo abierto (no duplicar: continuar aquí)

| Ref. | Qué es | Estado | Siguiente paso |
|---|---|---|---|
| Issue #16 | Dominio `incotic.com`. Metadatos ya alineados (PR #20 fusionado). | Falta DNS/HTTPS del responsable; no verificable desde el entorno. | El responsable configura DNS según `docs/DOMINIO_NAMECHEAP_GITHUB_PAGES.md` (no tocar MX/TXT). |
| Issue #13 | Auditoría web v3.0. Hecho: P1 inventario (PR #21), imágenes (PR #24), CWV estático y cabeceras (PR #25), WCAG 2.2 AA automático + teclado (`claude/project-thread-vvo54e`). | Abierta. | Fusionar el PR de accesibilidad; prueba con lector de pantalla; CWV reales cuando haya dominio. |

**Ramas antiguas sin PR abierto** (ya fusionadas o descartadas; no reutilizar): `fix/*`, `feat/sombras`,
`feat/paginas-servicios`, `preview/temas`, `mejora-integral-web-2026-10` (PR #4 cerrado, referencia),
`claude/beautiful-maxwell-9ac2m2`, `codex/fix-footer-modal-accessibility-20261114` (supersedida por PR #14),
`codex/incotic-browser-regression-20261115` (supersedida por PR #15), `governance/legal-tech-review-20261018`,
`chore/multi-ai-handoff-2026-10`, `docs/readme-continuidad-20261121` (PR #18, fusionado vía #19),
`docs/memoria-operativa` (PR #19, fusionado), `feat/incotic-gh-pages-custom-domain` (PR #17, reemplazado por PR #20),
`claude/jolly-mccarthy-mdxlgp` (PR #21 y #24, fusionados), `chore/registro-actualizaciones-codex-20261129` (PR #23 cerrado: duplicaba PR #22, D-17).

## 3. Bloqueos y pendientes del responsable

- [ ] **DNS de `incotic.com`** (Namecheap u otro): registros A/CNAME, *Custom domain* y *Enforce HTTPS* en GitHub Pages (Issue #16).
- [ ] **ID real de GA4** (`G-…`) y aviso de cookies/consentimiento antes de activarlo.
- [ ] Confirmar facturación y licitaciones (D-06).
- [ ] Testimonios reales o retirar la sección (D-16).
- [ ] Fotos reales de proyectos y logos de marcas con permiso de uso.
- [ ] Titular del hero más concreto (servicio a destacar).
- [ ] Política de privacidad acorde a la Ley 21.719 (vigencia 1-dic-2026) — requiere validación profesional.
- [ ] Activar protección de la rama `main` (Issue #13).
- [ ] Confirmar autoría de `logo.png` y `og-image.jpg`; decidir fotos reales vs. Unsplash (`docs/AUDITORIA_IMAGENES.md`).
- [ ] Decidir la animación de fondo sin control de pausa (A11Y-10, WCAG 2.2.2): botón de pausa, detenerla a los ~5 s o mantenerla.
- [ ] Probar el sitio con un lector de pantalla (NVDA o VoiceOver), o autorizar que se contrate esa prueba.
- [ ] Perfil de Google Business y Search Console (enviar `sitemap.xml` cuando el dominio esté activo).

## 4. Siguiente acción concreta

1. **Responsable:** configurar el DNS de `incotic.com` siguiendo
   `docs/DOMINIO_NAMECHEAP_GITHUB_PAGES.md`; luego activar *Enforce HTTPS* en Settings → Pages.
2. **Agente siguiente:** verificar en navegador real `https://incotic.com/`, las 7 rutas de servicio y la redirección
   de `www`; registrar la evidencia en el Issue #16 y cerrarlo si cumple. El inventario P1 estático del Issue #13 ya está hecho (bitácora 2026-11-28); CWV (estático) y cabeceras auditados en `docs/AUDITORIA_RENDIMIENTO_SEGURIDAD.md`; con el dominio activo, medir CWV reales y revisar la consola sin avisos de CSP (sección 3 de ese documento). WCAG 2.2 AA automático y con teclado hecho (`docs/AUDITORIA_ACCESIBILIDAD.md`); queda la prueba con lector de pantalla y la decisión A11Y-10.

## 5. Verificación rápida

```bash
git fetch origin && git log --oneline -5 origin/main   # ¿cambió la base?
node tests/smoke.mjs                                   # pruebas estáticas (sin dependencias)
python3 -m http.server 8765 & python3 tests/browser-smoke.py   # navegador (requiere Playwright)
```

---

## 6. Bitácora (la más reciente arriba)

Formato obligatorio de cada entrada — copiar y completar:

```
### AAAA-MM-DD · agente · rama → PR #n (SHA corto)
- Objetivo:
- Cambios:
- Pruebas (comando → resultado; o NO EJECUTADAS + motivo):
- Bloqueos:
- Pendiente / cambios sin fusionar:
- Siguiente acción:
```

### 2026-12-13 · Claude Code · `claude/project-thread-vvo54e` → PR pendiente de número
- Objetivo: Issue #13 — revisión WCAG 2.2 AA (autorizada por el responsable).
- Cambios: `docs/AUDITORIA_ACCESIBILIDAD.md` (11 hallazgos, 9 corregidos). En `index.html`: token `--blue-btn` para botones con texto blanco; texto oscuro en etiquetas, avatares y botones WhatsApp; píldoras de marcas al 70 %; menú móvil con Escape y cierre al perder el foco; "Volver arriba" no enfocable mientras está oculto; cuerpo de modales largos desplazable con teclado; `aria-hidden` en 108 íconos y en el canvas; `alt=""` en fotos de tarjetas y logos junto al texto; footer `h4`→`h3`; botones flotantes en `<aside>` (DIVs 293 → 292). 6 comprobaciones nuevas en `tests/smoke.mjs` y 1 caso nuevo en `tests/browser-smoke.py`. `CLAUDE.md` con reglas de accesibilidad.
- Pruebas: `node tests/smoke.mjs` → OK. `tests/browser-smoke.py` → OK. axe-core 4 (WCAG 2.0/2.1/2.2 A-AA + buenas prácticas) en 8 páginas × 1280/390 px → 0 violaciones (antes: 4 reglas, 22 nodos de contraste en portada); en los 38 modales → 0 (antes: 36 contraste + 1 desplazamiento). Recorrido con Tab: foco visible y no tapado en todos los elementos. NO EJECUTADO: lector de pantalla físico; fotos Unsplash sin red.
- Bloqueos: ninguno nuevo.
- Pendiente: fusión del PR (D-14); decisión A11Y-10.
- Siguiente acción: sección 4.

### 2026-12-12 (2) · Claude Code · `claude/project-thread-5igihn` → PR #25
- Objetivo: aplicar lo recomendado (autorización del responsable): CWV-02, CWV-03 y cierre del PR #23.
- Cambios: Font Awesome pasa de cdnjs a subconjunto local (`fonts/`, 45 íconos, `scripts/fa-subset.py` para regenerar, licencia incluida); cdnjs fuera de la CSP; logo desde `logo.png` (`index.html` 172 → 134 KB); D-17; `CLAUDE.md` actualizado; 3 comprobaciones nuevas en smoke (reemplazan la de SRI). PR #23 cerrado.
- Pruebas: `node tests/smoke.mjs` → OK. `tests/browser-smoke.py` → OK. Playwright ad hoc → 0 violaciones CSP en 8 páginas; 71 íconos con glifo, fuentes FA `loaded`; logo 56×80 en nav y footer; capturas revisadas.
- Bloqueos: ninguno nuevo.
- Pendiente: fusión del PR #25 (D-14).
- Siguiente acción: sección 4.

### 2026-12-12 · Claude Code · `claude/project-thread-5igihn` → PR #25
- Objetivo: sincronizar la memoria tras PR #22 y #24; Issue #13 — revisar Core Web Vitals y cabeceras de seguridad desde el código.
- Cambios: memoria con base `1cbd3c9`, PR #22/#24 fusionados y PR #23 (borrador) anotado. `docs/AUDITORIA_RENDIMIENTO_SEGURIDAD.md` (14 controles). En el sitio: CSP y Referrer-Policy por `<meta>` en las 8 páginas; SRI en Font Awesome; Unsplash con `auto=format` y `decoding="async"`; scroll agrupado con `requestAnimationFrame`. 5 comprobaciones nuevas en `tests/smoke.mjs`.
- Pruebas: `node tests/smoke.mjs` → OK (DIVs 293/293). `tests/browser-smoke.py` (Chromium preinstalado) → OK, 8 rutas y 320–1280 px. Script Playwright ad hoc → 0 violaciones CSP en 8 páginas; script y `<object>` de dominio ajeno inyectados → bloqueados. SRI: `sha512` del paquete npm 6.5.1 coincide con el de cdnjs. NO EJECUTADO: medición CWV real y cabeceras de producción (sin red hacia incotic.com, Unsplash ni cdnjs).
- Bloqueos: DNS/HTTPS (Issue #16); decisiones CWV-02 y CWV-03 del responsable.
- Pendiente: fusión del PR de esta rama (D-14).
- Siguiente acción: sección 4.

### 2026-11-29 · Claude Code · `claude/jolly-mccarthy-mdxlgp` → PR #24 (fusionado `1cbd3c9`)
- Objetivo: tarea P2 del Issue #13 — licencias de imágenes; intento de protección de `main`.
- Cambios: `docs/AUDITORIA_IMAGENES.md` (19 fotos Unsplash hotlinkeadas, logo y og-image sin evidencia de autoría).
- Pruebas: inspección estática con grep/file → hallazgos en el documento. Protección de `main`: `gh api PUT .../protection` → 403 (el proxy no permite escritura); NO aplicada, `protected: false` sigue vigente.
- Bloqueos: el responsable debe activar la protección (ver sección 3) y confirmar autoría de logo/og-image; sin red hacia Unsplash.
- Pendiente: ninguno; PR #24 fusionado el 2026-12-05. En paralelo se fusionó PR #22 (plantilla de Issue para Codex, `8c3c202`).
- Siguiente acción: sección 4.

### 2026-11-28 · Claude Code · `claude/jolly-mccarthy-mdxlgp` → PR #21
- Objetivo: reanudar el proyecto; contrastar memoria con GitHub; avanzar la tarea P1 del Issue #13 (inventario de flujos/CTAs).
- Cambios: memoria alineada con la realidad (PR #20 ya fusionado, `main` @ `963e364`; sin PRs abiertos; Issues abiertos: #13 y #16). Solo documentación.
- Pruebas: `node tests/smoke.mjs` → OK. Inventario estático (script ad hoc) de 8 páginas → 0 formularios, 0 `javascript:`, 53 enlaces WhatsApp, 9 `tel:`, LinkedIn/Instagram 1 c/u, 92 enlaces relativos y 28 anclas sin rotos (único hallazgo = plantilla JS `SERVICE_PAGES`, falso positivo); 38 IDs de `openModal` existen en `MD`; 41 `target="_blank"` de portada con `rel` noopener. `curl` a incotic.com y github.io → sin respuesta (sin red hacia esos hosts). Navegador NO EJECUTADO: sin cambios en HTML.
- Bloqueos: DNS/HTTPS y verificación del sitio publicado (responsable / red).
- Pendiente: P2 del Issue #13; cambios de esta rama sin fusionar.
- Siguiente acción: sección 4.

### 2026-11-28 · Claude Code · `fix/dominio-incotic` → PR #20
- **Objetivo:** siguiente acción registrada: alinear el dominio `incotic.com` (Issue #16) sin el conflicto del PR #17.
- **Cambios:** cherry-pick del commit `fca8eae` del PR #17 (conserva autoría) sobre `main`; conflictos resueltos conservando `CNAME` y la referencia a la memoria en `CLAUDE.md`; canonical, OG, JSON-LD, robots, sitemap y 7 servicios con `https://incotic.com`; 5 comprobaciones nuevas en `tests/smoke.mjs`; guía DNS actualizada (Vercel ya eliminado).
- **Pruebas:** `node tests/smoke.mjs` → 41/41 OK. `tests/browser-smoke.py` (Chromium local, ejecutado con el Chromium preinstalado del entorno) → OK: 8 rutas, CTA, teclado/diálogo, menú móvil, SEO, 320–1280 px. `grep www.incotic.com` en el sitio → 0 resultados.
- **Bloqueos:** DNS, *Custom domain* y HTTPS dependen del responsable; no verificables desde el entorno (sin acceso a github.io ni a incotic.com).
- **Pendiente:** fusión del PR #20 (D-14). PR #17 cerrado como reemplazado.
- **Siguiente acción:** sección 4.

### 2026-11-28 · Claude Code · `docs/memoria-operativa` → PR #19
- **Objetivo:** sistema permanente de memoria y continuidad (pedido del responsable).
- **Cambios:** crea `docs/MEMORIA_OPERATIVA.md` y `docs/DECISIONES.md`; protocolo obligatorio en `AGENTS.md`; README con arranque rápido (incluye el commit de PR #18); `docs/agent-workflow.md` y `CLAUDE.md` apuntan a la memoria en vez de duplicar pendientes; `tests/smoke.mjs` verifica que la memoria exista y esté enlazada.
- **Pruebas:** `node tests/smoke.mjs` → OK, 36/36 comprobaciones (3 nuevas de memoria). `browser-smoke.py` NO EJECUTADO: no hay cambios en `index.html` ni en `servicios/`. Sin cambios funcionales en el sitio.
- **Bloqueos:** no se pudo comprobar DNS ni el sitio publicado (sin acceso de red a github.io desde el entorno).
- **Pendiente:** ninguno; PR #19 fusionado (`2d915f6`), cerró también el PR #18.
- **Siguiente acción:** la de la sección 4.

### 2026-11-15 · Codex/ChatGPT · PR #14, #15; `CNAME`
- Botones semánticos y foco en diálogos legales (PR #14, `334aba1`); QA Chromium de 8 rutas (PR #15, `e6dfed9`); `CNAME` `incotic.com` (`c098b2a`, `c42fddb`). PR #17 abierto y en conflicto. Detalle en Issues #13 y #16.

### 2026-10-18/19 · Claude Code · PR #2–#11
- Auditoría y correcciones (#2, #3), UI/UX y móvil (#5), tema oscuro suave (#7, #9), páginas de servicio y QA (#8), sombras (#10), gobernanza legal (#11), protocolo multi-IA (`3eb3e92`). PR #4 cerrado (Vercel/arquitectura dividida). Decisiones D-01 a D-14.
