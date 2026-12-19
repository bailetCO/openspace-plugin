# Mettre à jour l'Openspace Plugin

Ta page garde tout : villages, groupes, Musée, pouvoirs, trophées et réglages sont dans sa base, qui n'est pas touchée. Seuls la page et les consignes du régisseur changent.

## Le message à coller
Ouvre une nouvelle session Claude Code sur le dépôt du pack (version à jour), colle ce bloc et envoie-le.

```
Mets à jour mon Openspace Plugin à partir de ce dépôt. Suis exactement ces étapes, sans rien faire d'autre, et dis-moi en une ligne où tu en es après chacune.

1. Lis VERSION, CHANGELOG.md et page/kit/regisseur.md.
2. Retrouve ma page Openspace parmi mes artefacts (titre « Openspace »). Si tu en trouves plusieurs ou aucune, demande-moi son lien. Note son identifiant : c'est <page>.
3. list_files sur <page>, puis publish_files sur <page> (mode patch, base_version = la version lue) avec : page/index.html → index.html, page/css/openspace.css → css/openspace.css, page/js/openspace.js → js/openspace.js, page/kit/regisseur.md → kit/regisseur.md, page/kit/suivi-client.md → kit/suivi-client.md, page/img/logo.png → img/logo.png, page/img/parchemin.png → img/parchemin.png, page/img/recrue.png → img/recrue.png. Ne retire aucun autre fichier.
4. read_declaration sur <page> : elle doit contenir la base (lecture et écriture réservées au propriétaire) le connecteur « Claude Code Remote » avec fire_trigger, et les téléchargements (pour la sauvegarde). Si ce n'est pas le cas, déclare exactement {"db":{"rules":[{"path":"","read":"owner","write":"owner"}]},"mcp":{"servers":[{"server":"Claude Code Remote","tools":["fire_trigger"]}]},"downloads":true}.
5. Ne touche pas à la base de données, ni à la discussion du régisseur, ni à sa tâche planifiée : le régisseur lit ses nouvelles consignes tout seul à son prochain passage.
6. Dis-moi la version installée et résume CHANGELOG.md en 5 lignes.

Règles : tu ne crées, ne supprimes et ne partages rien. Si une étape échoue, arrête-toi et explique-moi l'erreur en une phrase.
```

## Ensuite
Ouvre ta page et vérifie dans **Réglages** la ligne « Openspace Plugin · version … ». Appuie sur **Actualiser** : au passage suivant, le régisseur affiche la même version.
