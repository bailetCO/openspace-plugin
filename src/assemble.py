"""Assemble la page à partir des sources découpées (src/).

- page_unique(donnees) : la page en un seul fichier (CSS et JS en ligne), pour la démo et les tests.
- decouper(html) : sépare une page unique en index.html, css/openspace.css, js/openspace.js.
Le JS est réassemblé en un seul bloc, dans l'ordre de js/ORDRE.txt : le comportement est identique
à celui d'avant le découpage (une seule portée, fonctions disponibles partout).
"""
import pathlib, re
SRC = pathlib.Path(__file__).resolve().parent

EDITIONS = ('pro', 'gratuit')

def fichiers(edition='pro'):
    """Fichiers JS de l'édition, dans l'ordre. Une ligne « fichier.js:pro » n'entre que dans le Pro, « :gratuit » que dans le gratuit."""
    out = []
    for ligne in (SRC / 'js' / 'ORDRE.txt').read_text(encoding='utf-8').split():
        nom, _, tag = ligne.partition(':')
        if not tag or tag == edition: out.append(nom)
    return out

def filtrer(texte, edition='pro'):
    """Retire les zones /*PRO{*/ … /*}PRO*/ du gratuit et ouvre les zones /*GRATUIT{ … }GRATUIT*/ (et l'inverse pour le Pro).
    Même chose dans le Markdown avec <!--PRO{--> … <!--}PRO-->."""
    if edition == 'gratuit':
        texte = re.sub(r'/\*PRO\{\*/.*?/\*\}PRO\*/', '', texte, flags=re.S)
        texte = re.sub(r'<!--PRO\{-->.*?<!--\}PRO-->\n?', '', texte, flags=re.S)
        texte = re.sub(r'/\*GRATUIT\{(.*?)\}GRATUIT\*/', r'\1', texte, flags=re.S)
        texte = texte.replace("const EDITION='pro';", "const EDITION='gratuit';")
    else:
        texte = re.sub(r'/\*GRATUIT\{.*?\}GRATUIT\*/', '', texte, flags=re.S)
        texte = texte.replace('/*PRO{*/', '').replace('/*}PRO*/', '').replace('<!--PRO{-->\n', '').replace('<!--}PRO-->\n', '').replace('<!--PRO{-->', '').replace('<!--}PRO-->', '')
    for m in ('/*PRO{*/', '/*}PRO*/', '/*GRATUIT{', '}GRATUIT*/', '<!--PRO{-->', '<!--}PRO-->'):
        assert m not in texte, ('marqueur orphelin', m)
    return texte

def js_source(edition='pro'):
    return ''.join(filtrer((SRC / 'js' / f).read_text(encoding='utf-8'), edition) for f in fichiers(edition))

def page_unique(donnees='/*DATA*/', edition='pro'):
    html = (SRC / 'index.html').read_text(encoding='utf-8')
    css = filtrer((SRC / 'css' / 'openspace.css').read_text(encoding='utf-8'), edition)
    js = js_source(edition)
    assert js.count('/*DATA*/') == 1
    js = js.replace('/*DATA*/', donnees)
    html = html.replace('<link rel="stylesheet" href="css/openspace.css">', '<style>\n' + css + '</style>', 1)
    html = html.replace('<script src="js/openspace.js"></script>', '<script>\n{\n' + js + '}\n</script>', 1)
    return html

def decouper(html):
    m = re.search(r'<style>\n(.*?)</style>', html, re.S)
    css = m.group(1)
    html = html[:m.start()] + '<link rel="stylesheet" href="css/openspace.css">' + html[m.end():]
    m = re.search(r'<script>\n\{\n(.*)\}\n</script>', html, re.S)
    js = '{\n' + m.group(1) + '}\n'
    html = html[:m.start()] + '<script src="js/openspace.js"></script>' + html[m.end():]
    return html, css, js

def ecrire(html, dossier):
    d = pathlib.Path(dossier); (d / 'css').mkdir(parents=True, exist_ok=True); (d / 'js').mkdir(parents=True, exist_ok=True)
    h, c, j = decouper(html)
    (d / 'index.html').write_text(h, encoding='utf-8'); (d / 'css' / 'openspace.css').write_text(c, encoding='utf-8'); (d / 'js' / 'openspace.js').write_text(j, encoding='utf-8')
