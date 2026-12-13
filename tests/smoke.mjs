// Comprobaciones estáticas del sitio INCOTIC. Ejecutar: node tests/smoke.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (p) => readFileSync(p, 'utf8');
const html = read('index.html');
const xml = read('sitemap.xml');
const count = (s, re) => (s.match(re) || []).length;
const check = (label, ok) => { assert.ok(ok, label); console.log('✓ ' + label); };
const SLUGS = ['infraestructura-ti', 'redes-y-conectividad', 'seguridad-electronica', 'automatizacion', 'domotica', 'inteligencia-artificial', 'informatica'];

check('DIVs balanceados', count(html, /<div\b/g) === count(html, /<\/div>/g));
check('Un solo <main> y un solo <h1>', count(html, /<main\b/g) === 1 && count(html, /<h1\b/g) === 1);
check('Sin IDs duplicados', (() => { const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]); return new Set(ids).size === ids.length; })());
check('Email nunca en texto plano', !html.includes('contacto@incotic.com'));
check('Regla crítica de FAQ presente', html.includes('.faq-item.open .faq-a{display:block}'));
check('.sec-title con peso 800', /\.sec-title\{[^}]*font-weight:800/.test(html));
check('Responsive en orden md → sm → xs', html.indexOf('/* md ≤ 900px */') < html.indexOf('/* sm ≤ 640px */') && html.indexOf('/* sm ≤ 640px */') < html.indexOf('/* xs ≤ 400px */'));
check('JSON-LD válido', (() => { JSON.parse(html.match(/ld\+json">([\s\S]*?)<\/script>/)[1]); return true; })());
check('Imágenes con alt', [...html.matchAll(/<img\b[^>]*>/g)].every(m => /\balt="/.test(m[0])));
check('Logo e imagen OG existen', existsSync('logo.png') && existsSync('og-image.jpg'));

// Memoria operativa: el repositorio debe permitir retomar el trabajo sin depender de un chat
const MEM = 'docs/MEMORIA_OPERATIVA.md', DEC = 'docs/DECISIONES.md';
check('Memoria operativa y registro de decisiones existen', existsSync(MEM) && existsSync(DEC));
check('AGENTS.md obliga a usar la memoria', /MEMORIA_OPERATIVA\.md/.test(read('AGENTS.md')) && /DECISIONES\.md/.test(read('AGENTS.md')));
check('Memoria con estado, siguiente acción y bitácora', ['## 1. Estado actual', '## 4. Siguiente acción concreta', '## 6. Bitácora'].every(h => read(MEM).includes(h)));
check('Los controles de privacidad son botones, no enlaces javascript:', !html.includes('href="javascript:void(0)"') &&
  count(html, /class="footer-modal-action" onclick="openModal\('/g) === 4);
check('Los diálogos tienen título accesible y trampa de foco Tab/Escape', html.includes("el.setAttribute('aria-labelledby','incotic-modal-title')") &&
  html.includes('<h2 id="incotic-modal-title">') && html.includes("if(e.key!=='Tab')return;") &&
  html.includes("if(e.key==='Escape'){e.preventDefault();closeModal();return;}"));

for (const slug of SLUGS) {
  const file = `servicios/${slug}.html`;
  check(`Página ${slug} existe`, existsSync(file));
  const s = read(file);
  check(`${slug}: enlazada desde index, en sitemap y con <h1>`, html.includes(`href="${file}"`) && xml.includes(`/${file}</loc>`) && s.includes('<h1'));
  // Las rutas relativas sirven tanto en github.io/incotic/ como en incotic.com.
  check(`${slug}: sin rutas absolutas a la raíz`, !/(href|src)="\/(?!\/)/.test(s));
}
check('CNAME apunta al dominio raíz', existsSync('CNAME') && read('CNAME').trim() === 'incotic.com');
check('Canonical y og:url usan incotic.com', html.includes('rel="canonical" href="https://incotic.com/"') && html.includes('property="og:url" content="https://incotic.com/"'));
check('Sitemap y robots usan incotic.com', xml.includes('<loc>https://incotic.com/</loc>') && read('robots.txt').includes('Sitemap: https://incotic.com/sitemap.xml'));
check('Metadatos sin www antiguo', ![html, xml, read('robots.txt'), ...SLUGS.map(slug => read(`servicios/${slug}.html`))].some(s => s.includes('https://www.incotic.com')));
check('Los 7 servicios usan canonical de incotic.com', SLUGS.every(slug => read(`servicios/${slug}.html`).includes(`<link rel="canonical" href="https://incotic.com/servicios/${slug}.html">`)));
// Endurecimiento sin cabeceras HTTP (GitHub Pages no permite cabeceras propias): CSP y Referrer-Policy por <meta>
const PAGES = ['index.html', ...SLUGS.map(slug => `servicios/${slug}.html`)];
check('CSP <meta> en las 8 páginas, antes de cualquier recurso', PAGES.every(f => { const s = read(f); const i = s.indexOf('http-equiv="Content-Security-Policy"'); return i > 0 && i < s.indexOf('<link') && i < s.indexOf('<script'); }));
check('CSP bloquea plugins y <base> ajenos', PAGES.every(f => /object-src 'none'; base-uri 'self'/.test(read(f))));
check('Referrer-Policy en las 8 páginas', PAGES.every(f => read(f).includes('<meta name="referrer" content="strict-origin-when-cross-origin">')));
check('Sin Font Awesome desde CDN: subconjunto local presente', !html.includes('cdnjs.cloudflare.com') && ['fonts/fa-solid-subset.woff2', 'fonts/fa-brands-subset.woff2', 'fonts/LICENSE-fontawesome.txt'].every(existsSync));
check('Cada ícono fa-* usado tiene su regla en el subconjunto', (() => { const used = new Set([...html.matchAll(/\bfa[sb] fa-([a-z0-9-]+)\b/g)].map(m => m[1])); return [...used].every(i => html.includes(`.fa-${i}:before{content:`)); })());
check('Logo servido desde logo.png (sin base64)', !html.includes('data:image/png;base64') && count(html, /src="logo\.png"/g) === 2);
check('Fotos Unsplash con formato automático y decodificación asíncrona', [...html.matchAll(/<img src="https:\/\/images\.unsplash\.com[^>]*>/g)].every(m => m[0].includes('auto=format') && m[0].includes('decoding="async"')));
// Accesibilidad (docs/AUDITORIA_ACCESIBILIDAD.md): regresiones detectadas por axe-core y revisión con teclado
check('A11Y: íconos Font Awesome ocultos a lectores de pantalla', count(html, /<i class="/g) === 0 && count(html, /<i aria-hidden="true" class="/g) > 0);
check('A11Y: botones azules con texto blanco usan --blue-btn (contraste 4.7:1)', html.includes('--blue-btn:#0071e3') && /\.btn-primary\{[^}]*background:var\(--blue-btn\)/.test(html) && /\.nav-cta\{[^}]*background:var\(--blue-btn\)/.test(html));
check('A11Y: sin texto blanco sobre verde WhatsApp (#25d366)', !html.includes('background:#25d366;color:#fff'));
check('A11Y: fotos de tarjetas decorativas (alt vacío; el texto visible nombra la tarjeta)', [...html.matchAll(/<img src="https:\/\/images\.unsplash\.com[^>]*>/g)].every(m => m[0].includes('alt=""')));
check('A11Y: menú móvil se cierra con Escape y al salir el foco', html.includes("if(e.key==='Escape'&&navMobile.classList.contains('open'))") && html.includes("navMobile.addEventListener('focusout'"));
check('A11Y: encabezados del footer sin saltar nivel (h3)', count(html, /<h4\b/g) === 0 && html.includes('.footer-col h3{'));
check('A11Y: botón para pausar animaciones (WCAG 2.2.2)', html.includes('id="animToggle" aria-pressed="false"') && html.includes('.anim-paused *') && html.includes('window.setCanvasPaused'));
console.log('Comprobaciones INCOTIC completadas.');
