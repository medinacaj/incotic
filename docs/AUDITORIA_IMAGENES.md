# Auditoría de imágenes y licencias — INCOTIC (Issue #13, P2)

Fecha: 2026-11-29 · Base: `main` @ `75d77ee` · Método: inspección estática del código (sin red hacia Unsplash).

## Inventario
| Activo | Dónde | Origen | Licencia | Estado |
|---|---|---|---|---|
| 19 fotos `images.unsplash.com/photo-…` | `index.html` (cards de soluciones, sectores, metodología y modales; 20 referencias) | Unsplash, enlazadas directamente (hotlink) | Licencia Unsplash (uso comercial permitido, atribución no obligatoria; no cubre marcas/personas/propiedad identificables). **No verificada por imagen.** | Pendiente |
| `logo.png` (56×80) y logo base64 | raíz, `index.html` | Se asume propio de INCOTIC | **Sin evidencia de autoría/derechos** | Pendiente de confirmar |
| `og-image.jpg` (1200×630) | raíz, metadatos OG | Origen desconocido | **Sin evidencia** | Pendiente de confirmar |
| Logos de marcas (Cisco, Hikvision, etc.) | pills de texto en `#partners` (sin archivos de logo) | — | No hay logos embebidos; uso nominativo | Sin hallazgo |
| Font Awesome 6.5.1, Figtree | CDN | FA Free (CC BY 4.0 iconos / OFL fuentes), OFL | Compatibles; atribución cubierta por los archivos CDN | Sin hallazgo |

## Hallazgos
1. **Fotos de stock presentadas junto a servicios/sectores reales** (riesgo de publicidad engañosa si se leen como proyectos de INCOTIC; D-07). Mitigar: no insinuar que son trabajos propios; reemplazar progresivamente por fotos reales (pendiente del responsable).
2. **Hotlink a Unsplash**: dependencia de un tercero (disponibilidad, privacidad de IP del visitante, CWV). Mitigar: descargar, optimizar (WebP, tamaños) y servir desde el repositorio con rutas relativas.
3. **Procedencia no documentada** de las 19 fotos: guardar por cada una URL de origen, autor y fecha de descarga; verificar que no muestren marcas, rostros reconocibles ni propiedad privada identificable.
4. **Logo y `og-image.jpg`**: el responsable debe confirmar que son propios o licenciados.

## Acciones (una por PR, con autorización del responsable)
- [ ] Responsable: confirmar autoría de logo y `og-image.jpg`; decidir fotos reales vs stock.
- [ ] Agente: descargar las 19 fotos con registro de autor/URL, optimizar y servir localmente (requiere acceso de red a Unsplash, hoy no disponible).
- [ ] Agente: añadir prueba en `tests/smoke.mjs` que impida nuevas imágenes remotas sin registro.

Limitación: no se verificó la licencia individual de cada foto ni su disponibilidad actual; esto no es asesoría jurídica y no acredita cumplimiento.
