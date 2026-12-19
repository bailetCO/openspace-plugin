# Démo de tournage · Openspace Plugin

Page autonome (aucun compte, aucune base) avec 5 projets fictifs, 4 villages de démonstration et 14 œuvres fictives au Musée.

## Lancer
Servir ce dossier (par exemple `python3 -m http.server 8000`) puis ouvrir `http://127.0.0.1:8000/index.html`.
- Bouton **Tournage** : les 30 scènes ; « Masquer / montrer l'interface » pour un plan propre.
- Par l'adresse : `index.html#scene=<id>&clean=1` (liste des id dans `SCENES.md`), `&monde=ile` pour démarrer sur l'Île.

## Rendu image par image
- `window.__osReady` passe à `true` quand la démo est prête.
- `window.__osPause(true)` fige le temps ; `window.__osStep(1/30)` avance animations et caméra d'une image (1/30 s), sans requestAnimationFrame ; `window.__osPause(false)` reprend.
- `window.__osScenes()` renvoie la liste des scènes, `window.__osScene(id)` en lance une.

Exemple : lancer la scène, attendre 6 à 8 secondes que la caméra arrive, puis `__osPause(true)` et appeler `__osStep(1/30)` avant chaque capture.

## Contenu
- `captures/` : les 3 gestes de l'installation en 16:9 et 9:16, prénom fictif.
- `FAITS.md` : la fiche de faits pour les sous-titres.
- `three.min.js` : three.js r128 (licence MIT, voir `THREE-LICENSE`).


## Version anglaise
Ajoute `lang=en` à l'adresse pour filmer en anglais (interface et projets fictifs traduits) : `index.html#lang=en`, ou avec une scène `index.html#scene=<id>&clean=1&lang=en`.
