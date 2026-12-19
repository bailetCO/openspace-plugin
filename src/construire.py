import pathlib, sys
ICI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ICI)); import assemble
page = assemble.page_unique((ICI / 'donnees-exemple.js').read_text(encoding='utf-8'))
assemble.ecrire(page, ICI.parent / 'page')
print('page/ reconstruite')
