# Installer l'Openspace Plugin

## Ce qu'il te faut
- Un compte Claude avec Claude Code dans le cloud (claude.ai/code).
- Une nouvelle session Claude Code ouverte sur ce dépôt.

## Le message à coller dans la session
Copie tout le bloc ci-dessous, colle-le dans la session, puis envoie-le.

```
Installe l'Openspace Plugin à partir de ce dépôt. Suis exactement ces étapes, sans rien faire d'autre, et dis-moi en une ligne où tu en es après chacune.

1. Lis page/kit/regisseur.md en entier (ce sont les consignes du régisseur) et GUIDE.md.
2. Crée l'artefact de la page avec publish_files : titre « Openspace », icône « map », fichiers : page/index.html → index.html, page/css/openspace.css → css/openspace.css, page/js/openspace.js → js/openspace.js, page/img/logo.png → img/logo.png, page/img/parchemin.png → img/parchemin.png, page/img/recrue.png → img/recrue.png, page/kit/regisseur.md → kit/regisseur.md, page/kit/suivi-client.md → kit/suivi-client.md. Note son identifiant (slug) : c'est <page>.
3. Déclare ses capacités avec declare_capabilities (après read_declaration) : {"db":{"rules":[{"path":"","read":"owner","write":"owner"}]},"mcp":{"servers":[{"server":"Claude Code Remote","tools":["fire_trigger"]}]},"downloads":true}. La base de la page n'est lisible et modifiable que par moi.
4. Crée la discussion du régisseur avec create_session : titre « Openspace · Régisseur (<jour mois>) », modèle sonnet, tags ["openspace"], append_system_prompt = le bloc « Prompt système du régisseur » de regisseur.md, en remplaçant « <page : recopie ici l'identifiant de ta propre page> » par <page>, prompt = « Installation en cours. Réponds seulement « Prêt. », sans rien faire d'autre. » (son premier vrai passage viendra quand j'appuierai sur Actualiser)
5. Crée sa tâche planifiée avec create_trigger : nom « Openspace · Régisseur (passages) », cron « CRON_TZ=<mon fuseau IANA> 0 6-22/2 * * * » (demande-moi mon fuseau si tu ne le connais pas), prompt « Passage du régisseur. », persistent_session_id = la discussion du régisseur, initiation human_request.
6. Écris dans la base de la page (db_write, artefact <page>) le document config/regisseur : {session: <discussion du régisseur>, routine: <tâche planifiée>, depuis: <maintenant ISO>, taille: 0}.
7. Donne-moi le lien de la page (https://claude.ai/artifact/<page>) et rappelle-moi les 3 gestes du guide : ouvrir la page, renseigner mon prénom et cocher les pouvoirs dans Plus → Réglages, puis appuyer sur Actualiser.

Règles : tu ne crées qu'un artefact, une discussion et une tâche planifiée. Tu ne supprimes rien, tu ne paies rien, tu ne partages rien. Si une étape échoue, arrête-toi et explique-moi l'erreur en une phrase.
```

## Ensuite (2 minutes)
1. Ouvre le lien de la page donné à la fin.
2. Sur téléphone : **Plus → Réglages** ; sur ordinateur : **Réglages** en haut à droite. Descends jusqu'à **Pouvoirs du régisseur**, écris ton prénom, coche ce que tu acceptes, puis appuie **deux fois** sur **Confirmer ces pouvoirs**.
3. Appuie sur **Actualiser** : le régisseur fait son premier vrai passage et ton village se remplit de tes discussions.
