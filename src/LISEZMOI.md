# Sources de la page

La page est découpée en fichiers lisibles : `index.html`, `css/openspace.css` et un fichier JavaScript par fonctionnalité dans `js/` (l'ordre est dans `js/ORDRE.txt`).

`python3 src/construire.py` reconstruit `page/` (index.html, css/openspace.css, js/openspace.js). Le JavaScript est réassemblé en un seul bloc, dans l'ordre de `ORDRE.txt` : toutes les fonctions restent disponibles partout, comme dans une page unique.

`donnees-exemple.js` contient les discussions fictives affichées tant que le régisseur n'a pas fait son premier passage.
