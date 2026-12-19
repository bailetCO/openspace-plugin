"""Refuse un pack qui contient des données personnelles ou des identifiants réels."""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
MOTIFS = [r"session_01[0-9A-Za-z]{20,}", r"trig_01[0-9A-Za-z]{20,}", r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}",
          r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", r"sk-[A-Za-z0-9]{20,}", r"ghp_[A-Za-z0-9]{20,}", r"claude\.ai/(?:code/)?artifact/[A-Za-z0-9]{22}"]
AUTORISES = {"noreply@anthropic.com"}
erreurs = []
for f in ROOT.rglob("*"):
    if not f.is_file() or ".git" in f.parts or f.suffix not in {".html", ".md", ".js", ".json", ".txt", ".py"} or f.name == "three.min.js":
        continue
    texte = f.read_text(encoding="utf-8", errors="ignore")
    for m in MOTIFS:
        for x in re.findall(m, texte):
            if x not in AUTORISES:
                erreurs.append(f"{f.relative_to(ROOT)} : {x[:40]}")
if erreurs:
    print("Données à retirer :\n" + "\n".join(erreurs)); sys.exit(1)
print("Aucune donnée personnelle trouvée.")
