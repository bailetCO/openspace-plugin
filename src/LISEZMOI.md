# Sources de la page

La page est découpée en fichiers lisibles : `index.html`, `css/openspace.css` et un fichier JavaScript par fonctionnalité dans `js/` (l'ordre est dans `js/ORDRE.txt`).

`python3 src/construire.py` reconstruit `page/` (index.html, css/openspace.css, js/openspace.js). Le JavaScript est réassemblé en un seul bloc, dans l'ordre de `ORDRE.txt` : toutes les fonctions restent disponibles partout, comme dans une page unique.

Traductions : le dictionnaire anglais est dans `i18n/en.py` (et les motifs dans `i18n/motifs.js`) ; `python3 src/i18n/generer.py` régénère `js/02-dictionnaire-en.js`. Le contenu des discussions n'est jamais traduit, seulement l'interface.

`donnees-exemple.js` contient les discussions fictives affichées tant que le régisseur n'a pas fait son premier passage.
