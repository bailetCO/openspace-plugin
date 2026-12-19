# Produit js/02-dictionnaire-en.js à partir de i18n/en.py
import json, re, os, importlib.util
ici=os.path.dirname(os.path.abspath(__file__))
spec=importlib.util.spec_from_file_location('en',os.path.join(ici,'en.py'));m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def cle(s): return re.sub(r'\s+',' ',s).strip()
exact=[];pats=[]
for fr,en in m.EN.items():
    if '\\n' in fr: continue
    k=cle(fr)
    if not re.search(r'\{\d+\}',k):
        exact.append((k,en.strip()));continue
    parts=re.split(r'(\{\d+\})',k);rx='';idx=[]
    for p in parts:
        mm=re.fullmatch(r'\{(\d+)\}',p)
        if mm: rx+='([\\s\\S]*?)';idx.append(int(mm[1]))
        else: rx+=re.sub(r'[.*+?^${}()|\[\]\\/]',lambda c:'\\'+c[0],p)
    # ordre des groupes = ordre d'apparition ; {n} -> $(position)
    pos={n:i+1 for i,n in enumerate(idx)}
    def rep(c):
        n=int(c[1]);return '$'+str(pos[n]) if n in pos else ''
    tpl=re.sub(r'\{(\d+)\}',rep,en.strip().replace('$','$$'))
    pats.append((len(k),'^'+rx+'$',tpl))
pats.sort(key=lambda x:-x[0])
out=['/* ---------- dictionnaire anglais (généré par i18n/generer.py, ne pas modifier à la main) ---------- */']
out.append('['+','.join(json.dumps([a,b],ensure_ascii=False) for a,b in exact)+'].forEach(([f,e])=>EN.set(f,e));')
out.append('['+','.join(json.dumps([r,t],ensure_ascii=False) for _,r,t in pats)+'].forEach(([r,t])=>ENPAT.push([new RegExp(r),t]));')
out.append(open(os.path.join(ici,'motifs.js')).read().strip())
open(os.path.join(ici,'..','js','02-dictionnaire-en.js'),'w').write('\n'.join(out)+'\n')
print(len(exact),'exactes',len(pats),'modèles')
