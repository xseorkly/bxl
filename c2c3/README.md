# Atelier « Faire vivre les sciences et la technologie, du CP au CM2 »

Site de formation : diaporama du formateur, dossier complet, médiathèque, et site collaboratif pour la formation de 3 h : accroche (nuage de mots), mur des pratiques, trois questions « d'accord ou pas d'accord » (début et fin de séance), tableau des compétences du Monstre, réponses aux 4 stations, grille de conception en 5 étapes, grille projet d’école, engagements, mur commun avec retours croisés et export PDF, banque de situations déclenchantes C2 et C3.

EF2D Technologie Fehmi KLABI – Groupe EducFi AEFE

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil du site |
| `diaporama.html` | Diaporama de la formation de 3 h (55 diapositives, notes, vidéos, QR code) |
| `affiches.html` | Les 4 affiches des stations du temps 4, à imprimer en A3 |
| `dossier/*.html` | Le dossier complet en 7 pages, dont le déroulé des 3 h et le guide de l'animateur |
| `mediatheque.html` | Vidéos et diaporamas de référence |
| `atelier.html` | Le site collaboratif de la formation, un onglet par temps (une seule page, aucune dépendance) |
| `Code.gs` | Le script Google qui enregistre les contributions dans un Google Sheet |

Sans configuration, le site fonctionne en **mode local** (chaque appareil garde ses propres contributions). Pour un mur partagé, suivre les étapes 1 et 2.

## 1. Créer le Google Sheet et le script (5 min)

1. Créer un Google Sheet vide, par exemple « Atelier sciences C2-C3 – contributions ».
2. Menu **Extensions > Apps Script**.
3. Effacer le contenu de `Code.gs`, coller le contenu du fichier `Code.gs` fourni, enregistrer.
4. **Déployer > Nouveau déploiement** :
   - Type : **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
5. Autoriser l'accès quand Google le demande (compte propriétaire du Sheet).
6. Copier l'**URL de l'application Web** (elle se termine par `/exec`).

La feuille « contributions » se crée automatiquement au premier envoi.

## 2. Coller l'URL dans le site

Dans `atelier.html`, vers le début du `<script>` :

```js
const SCRIPT_URL = 'https://script.google.com/macros/s/XXXXXXXX/exec';
```

## 3. Publication

Le site est publié dans le dépôt `xseorkly/bxl`, dossier `c2c3/` : **https://xseorkly.github.io/bxl/c2c3/**

Après avoir collé l'URL Apps Script dans `c2c3/atelier.html`, enregistrer (commit) : le workflow GitHub Pages du dépôt republie le site en une minute environ. Faire un QR code de l'adresse pour la séance.

## Avant et après la séance

- **Tester** : ouvrir le site sur deux appareils, envoyer une pratique sur l'un, vérifier qu'elle apparaît sur le mur de l'autre (actualisation toutes les 20 s).
- **Pendant** : projeter l'onglet « 5 · Mur » ; les réponses aux trois questions s'affichent dans l'onglet « 2 · Vos avis ».
- **Exporter** : bouton « Imprimer ou exporter en PDF » sur le mur (tout le mur) ou « Imprimer cette fiche » sous un projet. Le Google Sheet garde aussi toutes les données.
- **Remettre à zéro** pour une autre séance : dans Apps Script, exécuter la fonction `viderLesContributions`.

## Données et RGPD

- Le site ne demande qu'un nom de groupe ou un prénom : aucune adresse, aucun compte.
- Les données sont stockées dans le Google Sheet du formateur. Le mentionner aux participants et, si besoin, faire valider le traitement par le référent RGPD de l'établissement.
- Tout texte affiché est échappé (pas d'injection de code possible depuis le mur).

## Si le mur ne s'affiche pas

- Vérifier que l'URL se termine par `/exec` et que l'accès est « Tout le monde ».
- Après une modification de `Code.gs`, faire **Déployer > Gérer les déploiements > Modifier > Nouvelle version** : l'URL reste la même.
- Sans réseau pendant la séance : laisser `SCRIPT_URL` vide, le site passe en mode local, et utiliser le plan B papier.

## Réponses en direct dans le diaporama et « Nouvelle session »

- Le diaporama du formateur (`diaporama.html`) affiche en direct les réponses saisies sur le site de l'atelier : vote de l’énigme, tableau des essais du défi, concepts et idées fausses, freins, vos avis (début et fin), stations, projets, engagements. Mise à jour toutes les 8 secondes sur les diapositives concernées.
- L'adresse du script est réglée une seule fois dans `assets/config.js` (partagée par l'atelier et le diaporama).
- Le bouton **Nouvelle session** (barre du haut de la page Animer, en rouge) ouvre le panneau **Session**, organisé comme celui de la formation SNT :
  - **Démarrer cette session** (avec un nom) : la session en cours est archivée dans un onglet `archive · nom · date` de la feuille, le mur repart de zéro ;
  - **Sessions existantes** : la liste des sessions archivées, avec un bouton **reprendre** (la session en cours est archivée à son tour) ;
  - **Effacer les réponses** : efface définitivement les réponses de la session en cours, sans archive.
- Chaque action demande le code formateur : dans Apps Script, roue dentée **Paramètres du projet** → **Propriétés du script** → ajouter `CODE_FORMATEUR` avec le code de ton choix.
- Après une mise à jour de `Code.gs` : coller le nouveau code dans Apps Script, enregistrer, puis **Déployer → Gérer les déploiements → crayon → Version : Nouvelle version → Déployer**. L'adresse du script ne change pas.
- Le bouton **Vue stagiaire** (touche **A**) ouvre le site de l'atelier dans un panneau à droite du diaporama. Chaque diapositive est associée à un onglet de l'atelier (attribut `data-tab`) : le panneau change d'onglet en même temps que les diapositives. Case « Suivre les diapos » pour naviguer librement, ⇔ pour élargir, ↗ pour ouvrir dans un nouvel onglet.
