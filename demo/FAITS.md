# Fiche de faits · Openspace Plugin (pour les sous-titres)

## La marque
- Nom complet : **Openspace Plugin** (titres, génériques). Dans le texte courant : **Openspace**. Compte : **@openspaceplugin**.
- Ne jamais présenter le produit comme « Claude » et ne jamais montrer le logo d'Anthropic. On peut dire qu'il fonctionne avec Claude Code.

## Les 8 thèmes de village et leurs monuments (noms exacts)
| Thème | Monument |
|---|---|
| Travail | la Tour de l'horloge |
| Créations | la Statue de l'artiste |
| Jeux | l'Arène |
| Sciences et tech | la Fusée |
| Musique | le Kiosque-orgue |
| Nature | l'Arbre-maison |
| Sport | la Coupe géante |
| Commerce | la Grande Halle |

Le village **« Tout »** rassemble toutes les discussions et porte le monument le plus prestigieux : il grandit avec tous les trophées, et sa dernière étape demande des trophées majeurs. Chaque monument a 5 étapes, au moins une semaine par étape.

## Les 6 cartes
- **Campus central** : la place et ses pavillons, fanions aux couleurs des groupes.
- **Parc technologique** : tours vitrées allumées la nuit, monorail, drones, éoliennes, panneaux solaires.
- **Vieille faculté** : brique et lierre, tour de l'horloge à l'heure réelle, cloître, bibliothèque, arbres d'automne.
- **Île principale** : plage, cabanes, ponton, mouettes et voilier.
- **Archipel et port** : îlots et ponts de corde, phare dont le faisceau balaie la mer la nuit, port et bateaux.
- **Île volcanique** : volcan fumant, lave, falaises et cascades, sources chaudes, torches.

Chaque village tire sa propre disposition : deux villages sur la même carte ne se ressemblent pas.

## La zone libre
Dans **Réglages → Mes groupes**, chaque groupe (un projet) a un interrupteur **Surveiller**. Éteint, le groupe passe en **zone libre** :
- le quartier reste debout, avec un panneau « Zone libre » ;
- ses discussions deviennent des **ouvriers du village** (casque jaune) qui construisent et entretiennent ; on ne leur répond plus depuis la page, elles disent juste : « Notre zone n'est pas sous surveillance : on s'occupe entièrement du village ! » ;
- **pourquoi c'est moins cher** : le régisseur ne relit plus ces discussions en détail (aucune lecture de leur état ni de leurs messages). Chaque lecture qu'il fait consomme de l'usage Claude ; moins de discussions à relire, c'est moins de lectures à chaque passage. Il note seulement l'arrivée d'une nouvelle discussion dans ce groupe.
- On rallume l'interrupteur et tout redevient normal au passage suivant.

## Le régisseur, en une phrase
Une discussion Claude Code qui travaille en arrière-plan : elle passe toutes les 2 heures (6 h–22 h), répond « RAS » si rien n'a changé, sinon met à jour seulement les lignes concernées du Suivi (étiquette « nouveau »). Elle ne fait que ce que le client coche dans ses Pouvoirs, ne supprime et ne paie jamais rien, et se renouvelle toute seule chaque semaine. Environ 2 à 5 $ d'usage par jour.

## Le Musée
Une carte à part, à côté de « Tout » : une rotonde avec les 6 dernières œuvres, puis une aile par groupe. Il rassemble les artefacts (pages, documents, présentations, tableaux), images et vidéos produits par les discussions. On les ouvre en direct dans la page.

## La Salle du Conseil (nouveau, version 1.2.0)
- Un bâtiment du village « Tout » : une rotonde à coupole violette avec une table ronde.
- Chaque groupe a une **fiche de méthodes** (skills, outils et connecteurs, méthode de test, production vidéo et photo, pièges connus), tenue à jour au fil de l'eau par le régisseur ; le client peut y ajouter ses lignes.
- **Convoquer le Conseil** : un sujet et jusqu'à 6 groupes. Le régisseur lit les fiches à jour et ne réveille un représentant que si sa fiche manque ou a plus de 30 jours : une réunion coûte quelques dizaines de centimes.
- Les représentants se réunissent environ 5 minutes autour de la table, puis vient le **compte rendu** : bonnes pratiques communes, qui devrait adopter quoi, résumé par groupe, questions ouvertes.
- Le client **répond aux questions ouvertes dans le compte rendu**, puis **Diffuser aux participants** : ses réponses partent avec, mot pour mot.
- Rien n'est appliqué tout seul : une méthode passe d'une discussion à une autre seulement avec le bouton « Envoyer à… ».

## L'installation
1. Ouvrir une nouvelle session Claude Code sur le dépôt du pack.
2. Coller ce message :

```
Installe l'Openspace Plugin à partir de ce dépôt. Suis exactement ces étapes, sans rien faire d'autre, et dis-moi en une ligne où tu en es après chacune.

1. Lis page/kit/regisseur.md en entier (ce sont les consignes du régisseur) et GUIDE.md.
2. Crée l'artefact de la page avec publish_files : titre « Openspace », icône « map », fichiers : page/index.html → index.html, page/img/logo.png → img/logo.png, page/img/parchemin.png → img/parchemin.png, page/img/recrue.png → img/recrue.png, page/kit/regisseur.md → kit/regisseur.md, page/kit/suivi-client.md → kit/suivi-client.md. Note son identifiant (slug) : c'est <page>.
3. Déclare ses capacités avec declare_capabilities (après read_declaration) : {"db":{"rules":[{"path":"","read":"owner","write":"owner"}]},"mcp":{"servers":[{"server":"Claude Code Remote","tools":["fire_trigger"]}]}}. La base de la page n'est lisible et modifiable que par moi.
4. Crée la discussion du régisseur avec create_session : titre « Openspace · Régisseur (<jour mois>) », modèle sonnet, tags ["openspace"], append_system_prompt = le bloc « Prompt système du régisseur » de regisseur.md, en remplaçant « <page : recopie ici l'identifiant de ta propre page> » par <page>, prompt = « Installation en cours. Réponds seulement « Prêt. », sans rien faire d'autre. » (son premier vrai passage viendra quand j'appuierai sur Actualiser)
5. Crée sa tâche planifiée avec create_trigger : nom « Openspace · Régisseur (passages) », cron « CRON_TZ=<mon fuseau IANA> 0 6-22/2 * * * » (demande-moi mon fuseau si tu ne le connais pas), prompt « Passage du régisseur. », persistent_session_id = la discussion du régisseur, initiation human_request.
6. Écris dans la base de la page (db_write, artefact <page>) le document config/regisseur : {session: <discussion du régisseur>, routine: <tâche planifiée>, depuis: <maintenant ISO>, taille: 0}.
7. Donne-moi le lien de la page (https://claude.ai/artifact/<page>) et rappelle-moi les 3 gestes du guide : ouvrir la page, renseigner mon prénom et cocher les pouvoirs dans Plus → Réglages, puis appuyer sur Actualiser.

Règles : tu ne crées qu'un artefact, une discussion et une tâche planifiée. Tu ne supprimes rien, tu ne paies rien, tu ne partages rien. Si une étape échoue, arrête-toi et explique-moi l'erreur en une phrase.
```

3. Les 3 gestes dans la page :
   - **Réglages → Pouvoirs du régisseur → Ton prénom** (capture : `captures/geste1-prenom-*.png`, prénom fictif « Alex ») ;
   - **cocher les pouvoirs**, puis appuyer **deux fois** sur « Confirmer ces pouvoirs » (`captures/geste2-pouvoirs-*.png`) ;
   - **Actualiser** (en haut à droite sur ordinateur, ou Plus → Actualiser sur téléphone) : le village se remplit en 1 à 2 minutes (`captures/geste3-actualiser-*.png`).

Tout ce que montre la démo est fictif : projets, discussions, œuvres du Musée, prénom.
