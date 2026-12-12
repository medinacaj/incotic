"""Regenera el subconjunto local de Font Awesome Free 6.5.1 usado por index.html.

Uso (desde la raíz del repo, requiere `pip install fonttools brotli`):
  curl -sSL -o /tmp/fa.tgz https://registry.npmjs.org/@fortawesome/fontawesome-free/-/fontawesome-free-6.5.1.tgz
  mkdir -p /tmp/fa && tar xzf /tmp/fa.tgz -C /tmp/fa
  python3 scripts/fa-subset.py /tmp/fa/package
Escribe fonts/*.woff2 e imprime el bloque CSS para reemplazar el de index.html.
"""
import re, subprocess, sys
pkg = sys.argv[1]
css = open(f'{pkg}/css/all.min.css').read()
html = open('index.html', encoding='utf-8').read()
used = sorted(set(re.findall(r'\bfa[sb] fa-([a-z0-9-]+)\b', html)))
brands = set(re.findall(r'\bfab fa-([a-z0-9-]+)\b', html))
cp = {}
for sel, c in re.findall(r'([^{}]+)\{content:"\\([0-9a-f]+)"\}', css):
    for n in re.findall(r'\.fa-([a-z0-9-]+):before', sel):
        cp[n] = c
missing = [u for u in used if u not in cp]
if missing:
    sys.exit(f'Íconos inexistentes en Font Awesome: {missing}')
for out, icons, src in [('fa-solid-subset', [u for u in used if u not in brands], 'fa-solid-900'),
                        ('fa-brands-subset', sorted(brands), 'fa-brands-400')]:
    subprocess.run(['pyftsubset', f'{pkg}/webfonts/{src}.ttf',
                    '--unicodes=' + ','.join('U+' + cp[i].upper() for i in icons),
                    '--flavor=woff2', '--no-hinting', '--layout-features=',
                    f'--output-file=fonts/{out}.woff2'], check=True)
print(''.join('.fa-%s:before{content:"\\%s"}' % (i, cp[i]) for i in used))
