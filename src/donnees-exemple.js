const AG=[
 {id:'d01',t:'Boutique · Lancement de la boutique',s:'Lancement boutique',r:'BTQ',st:'work',ctx:62,cp:1,sum:'Coordonne le paiement, les fiches produits et la livraison.'},
 {id:'d02',t:'Boutique · Paiement en ligne',s:'Paiement',r:'BTQ',st:'wait',k:'relais',ctx:41,cp:0,p:'d01',sum:'Le paiement test fonctionne, reste à choisir le prestataire.',q:'Je branche le paiement par carte seulement, ou aussi le virement ?',ch:['Carte seulement','Carte et virement','On en parle demain']},
 {id:'d03',t:'Boutique · Fiches produits',s:'Fiches produits',r:'BTQ',st:'todo',ctx:28,cp:0,p:'d01',sum:'12 fiches rédigées, photos à ajouter.',todo:'Envoyer les photos des 12 produits.'},
 {id:'d04',t:'Boutique · Calcul des frais de port',s:'Frais de port',r:'BTQ',st:'work',ctx:19,cp:0,p:'d01',an:true,sum:'Annexe : compare les grilles de tarifs.'},
 {id:'d05',t:'Boutique · Page d\'accueil',s:'Page d\'accueil',r:'BTQ',st:'sleep',ctx:91,cp:3,sum:'Page d\'accueil livrée et en ligne.'},
 {id:'d06',t:'Météo · Appli principale',s:'Appli météo',r:'MET',st:'work',ctx:73,cp:2,sum:'Écran d\'accueil et prévisions à 7 jours en cours.'},
 {id:'d07',t:'Météo · Alertes de pluie',s:'Alertes pluie',r:'MET',st:'wait',k:'relais',ctx:33,cp:0,p:'d06',sum:'Les alertes arrivent bien sur le téléphone de test.',q:'J\'envoie l\'alerte 30 minutes ou 1 heure avant la pluie ?',ch:['30 minutes','1 heure','Laisse le choix']},
 {id:'d08',t:'Météo · Radar animé',s:'Radar',r:'MET',st:'review',ctx:55,cp:0,p:'d06',sum:'Radar terminé, à relire avant publication.'},
 {id:'d09',t:'Météo · Icônes du ciel',s:'Icônes',r:'MET',st:'sleep',ctx:12,cp:0,p:'d06',an:true,sum:'Annexe : 24 icônes dessinées.'},
 {id:'d10',t:'Blog · Recettes de Noël',s:'Recettes de Noël',r:'BLG',st:'todo',ctx:47,cp:0,sum:'Six recettes rédigées.',todo:'Relire et valider les six recettes.'},
 {id:'d11',t:'Blog · Newsletter',s:'Newsletter',r:'BLG',st:'sleep',ctx:22,cp:0,sum:'Newsletter de décembre envoyée.'},
 {id:'d12',t:'Blog · Référencement',s:'Référencement',r:'BLG',st:'work',ctx:84,cp:2,sum:'Optimise les titres et descriptions de 40 articles.'},
 {id:'d13',t:'Blog · Photos des plats',s:'Photos',r:'BLG',st:'todo',ctx:16,cp:0,sum:'Liste des photos manquantes prête.',todo:'Prendre les photos des desserts.'},
 {id:'d14',t:'Jeu · Niveau 3 : la forêt',s:'Niveau forêt',r:'JEU',st:'work',ctx:58,cp:1,sum:'Plateformes et ennemis du niveau 3.'},
 {id:'d15',t:'Jeu · Sons et musique',s:'Sons',r:'JEU',st:'wait',k:'relais',ctx:24,cp:0,p:'d14',sum:'Trois ambiances proposées pour la forêt.',q:'Quelle ambiance pour la forêt ?',ch:['Calme et magique','Rythmée','Mystérieuse']},
 {id:'d16',t:'Jeu · Boss final',s:'Boss final',r:'JEU',st:'todo',ctx:66,cp:1,sum:'Le boss est jouable, à tester.',todo:'Tester le boss et noter sa difficulté.'},
 {id:'d17',t:'Jeu · Menus',s:'Menus',r:'JEU',st:'fail',ctx:38,cp:0,sum:'Le test des menus a échoué, à relancer.'},
 {id:'d18',t:'Jeu · Sauvegarde',s:'Sauvegarde',r:'JEU',st:'sleep',ctx:95,cp:4,sum:'Sauvegarde automatique terminée.'},
 {id:'d19',t:'Podcast · Épisode 12',s:'Épisode 12',r:'POD',st:'work',ctx:44,cp:0,sum:'Montage et notes de l\'épisode 12.'},
 {id:'d20',t:'Podcast · Invités du mois',s:'Invités',r:'POD',st:'todo',ctx:31,cp:0,sum:'Trois invités contactés.',todo:'Confirmer la date avec l\'invitée de janvier.'},
 {id:'d21',t:'Podcast · Transcriptions',s:'Transcriptions',r:'POD',st:'sleep',ctx:8,cp:0,p:'d19',an:true,sum:'Annexe : transcription de l\'épisode 11.'},
 {id:'d22',t:'Podcast · Jingle',s:'Jingle',r:'POD',st:'sleep',ctx:52,cp:0,sum:'Nouveau jingle prêt.'},
 {id:'d23',t:'Boutique · Avis clients',s:'Avis clients',r:'BTQ',st:'sleep',ctx:76,cp:1,p:'d30',sum:'Module d\'avis terminé.'}
];
const ARCH=[
 {id:'d30',t:'Boutique · Première version (archivée)',r:'BTQ'},
 {id:'d31',t:'Météo · Prototype',r:'MET'},
 {id:'d32',t:'Blog · Ancien thème',r:'BLG'},
 {id:'d33',t:'Jeu · Niveau 1',r:'JEU'},
 {id:'d34',t:'Jeu · Niveau 2',r:'JEU'},
 {id:'d35',t:'Podcast · Saison 1',r:'POD'}
];
