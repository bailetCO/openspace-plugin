# Tests

- `python3 tests/verif-confidentialite.py` : refuse le pack s'il contient un identifiant de discussion, de tâche, d'artefact, une adresse e-mail ou une clé.
- `node tests/fumee.js` : charge la page (ordinateur et téléphone) et ouvre le Suivi, les Réglages, Mes groupes, la Carte du monde, la Galerie, le Musée, puis revient à « Tout », sans aucune erreur ; une troisième passe le fait avec une base simulée (`base-simulee.js`) remplie de données fictives : groupes, zone libre, un village, une discussion qui attend, une œuvre.

Les deux tournent à chaque envoi sur GitHub (`.github/workflows/tests.yml`).
