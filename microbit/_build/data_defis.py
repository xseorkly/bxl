# -*- coding: utf-8 -*-
"""Les 31 défis de Micro:Lab.
Chaque défi produit une page defis/<num>-<slug>.html.
- code : programme MakeCode (onglet JavaScript). Collé dans MakeCode, il s'affiche en blocs.
- algo : la même solution en langage naturel (pour la verbalisation).
"""

DEFIS = [
dict(n=1, slug="coeur-lumineux", titre="Le cœur lumineux", niveaux=["CP", "CE1"], duree=15, notion="Affichage", disc="Sciences", ico="♥",
 debut=True, version="V1 et V2",
 probleme="Comment faire apparaître un cœur sur un petit écran ?",
 mission="Dessine un cœur sur un quadrillage de 5 cases sur 5. Allume les mêmes cases dans le bloc « montrer LEDs ». Observe la carte.",
 materiel="Quadrillage 5 × 5 imprimé, crayon, carte micro:bit ou simulateur",
 reussite="Le dessin affiché correspond case par case au dessin papier.",
 objectif="Représenter une information sur une matrice de 25 points et expliquer la correspondance avec son dessin.",
 obstacle="L’élève confond une case allumée avec une case coloriée sur le papier, ou décale une ligne. Faire pointer chaque case sur les deux supports, ligne par ligne.",
 indice="Commence par la ligne du haut : combien de cases sont coloriées sur ton papier ? Allume les mêmes dans le bloc, puis passe à la ligne suivante.",
 diff="Aide : donner un quadrillage déjà numéroté (lignes 1 à 5). Défi : dessiner un motif symétrique et le faire deviner à un camarade.",
 prolong="Inventer un autre symbole reconnaissable (étoile, maison, lettre).",
 code="""basic.showLeds(`
    . # . # .
    # # # # #
    # # # # #
    . # # # .
    . . # . .
    `)""",
 algo=["Au démarrage", "montrer les LEDs du motif cœur"], src="cm", parcours=None, deb="pixels-codes"),

dict(n=2, slug="robot-humain", titre="Le robot humain", niveaux=["CP", "CE1", "CE2"], duree=25, notion="Séquence", disc="Mathématiques", ico="✧",
 debut=True, version="Sans carte (débranché)",
 probleme="Comment guider un camarade sans lui montrer le chemin ?",
 mission="Trace un trajet sur un quadrillage au sol. Prépare des cartes « avancer », « tourner à gauche », « tourner à droite ». Ton camarade-robot exécute les cartes dans l’ordre, sans improviser.",
 materiel="Quadrillage au sol (ruban adhésif) ou grand papier, cartes-instructions, objet-cible",
 reussite="Le robot atteint la case cible en suivant exactement les cartes.",
 objectif="Ordonner des instructions et expliquer comment leur ordre détermine le résultat.",
 obstacle="Les élèves confondent leur gauche avec celle du robot. Faire tourner physiquement le « programmeur » dans le sens du robot avant de choisir une carte.",
 indice="Place-toi derrière le robot, regarde dans la même direction que lui, puis choisis la carte suivante.",
 diff="Aide : n’utiliser que « avancer » et « tourner à droite ». Défi : ajouter un obstacle et chercher le chemin le plus court.",
 prolong="Trouver deux programmes différents qui mènent à la même case, puis comparer leur longueur.",
 code=None, algo=["avancer", "avancer", "tourner à droite", "avancer"], src="gobelets", parcours="robot", deb="robot-humain"),

dict(n=3, slug="visage-joyeux", titre="Le visage joyeux", niveaux=["CE1", "CE2", "CM1"], duree=20, notion="Événement", disc="Sciences", ico="☺",
 debut=True, version="V1 et V2",
 probleme="Comment commander un écran avec un bouton ?",
 mission="Avant de programmer, prédis ce que la carte affichera. Programme un sourire quand A est pressé et un visage triste quand B est pressé. Teste.",
 materiel="Carte micro:bit ou simulateur",
 reussite="A affiche un sourire, B un visage triste, et rien ne s’affiche avant l’appui.",
 objectif="Identifier le signal déclencheur (l’événement) et l’action associée.",
 obstacle="L’élève place l’icône dans « au démarrage » : elle s’affiche tout de suite. Faire comparer les deux emplacements et dire « quand… alors… ».",
 indice="Cherche dans la catégorie Entrées le bloc qui commence par « lorsque le bouton… ». Ce qui est à l’intérieur n’arrive qu’après l’appui.",
 diff="Aide : programme déjà commencé avec le bloc A. Défi : ajouter un troisième visage avec A+B.",
 prolong="Ajouter un troisième motif quand on appuie sur A et B en même temps.",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Sad)
})""",
 algo=["Lorsque le bouton A est pressé : montrer l’icône sourire", "Lorsque le bouton B est pressé : montrer l’icône triste"], src="cm", parcours=None, deb=None),

dict(n=4, slug="badge-numerique", titre="Mon badge numérique", niveaux=["CE1", "CE2", "CM1"], duree=25, notion="Événement", disc="Français", ico="ABC",
 debut=False, version="V1 et V2",
 probleme="Comment présenter un personnage avec deux boutons ?",
 mission="Choisis un prénom fictif court. Programme A pour afficher ce prénom et B pour afficher un symbole. Explique à un camarade comment utiliser ton badge.",
 materiel="Carte micro:bit, bloc piles, ruban pour porter la carte",
 reussite="Un camarade utilise le badge sans aide grâce à ton explication.",
 objectif="Associer chaque événement (bouton) à une action et rédiger un mode d’emploi précis.",
 obstacle="Le texte défile trop vite ou l’élève tape un prénom réel. Rappeler la règle du prénom fictif et faire relire le mode d’emploi par un pair.",
 indice="Le bloc « montrer texte » est dans la catégorie Base. Mets-le dans « lorsque le bouton A est pressé ».",
 diff="Aide : mode d’emploi à trous. Défi : un message d’accueil avec A+B et une animation avec « secouer ».",
 prolong="Écrire le mode d’emploi du badge en trois phrases (texte procédural).",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showString("LEO")
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
})""",
 algo=["Lorsque A est pressé : montrer le texte « LEO » (prénom fictif)", "Lorsque B est pressé : montrer l’icône choisie"], src="d1", parcours=None, deb=None),

dict(n=5, slug="dessin-pixelise", titre="Le dessin pixelisé", niveaux=["CE1", "CE2", "CM1"], duree=25, notion="Affichage", disc="Mathématiques", ico="▦",
 debut=False, version="V1 et V2",
 probleme="Comment représenter un dessin avec seulement 25 points ?",
 mission="Dessine une lettre sur un quadrillage 5 × 5. Reproduis-la dans MakeCode. Un camarade doit la reconnaître sur la carte.",
 materiel="Quadrillages 5 × 5, carte ou simulateur",
 reussite="La lettre est reconnue par un camarade du premier coup.",
 objectif="Coder une image en cases allumées ou éteintes et repérer une case par sa ligne et sa colonne.",
 obstacle="Certaines lettres (M, W) sont difficiles à lire en 5 × 5. Faire comparer plusieurs versions et choisir la plus lisible.",
 indice="Commence par les lettres faites de traits droits : L, T, H, E.",
 diff="Aide : lettres déjà tracées en pointillé. Défi : coder la lettre avec des 0 et des 1, ligne par ligne, et la faire décoder.",
 prolong="Créer le symétrique d’un motif simple (axe vertical).",
 code="""basic.showLeds(`
    . # # # .
    # . . . #
    # # # # #
    # . . . #
    # . . . #
    `)""",
 algo=["Au démarrage", "montrer les LEDs qui dessinent la lettre A"], src="cm", parcours=None, deb="pixels-codes"),

dict(n=6, slug="robot-gobelets", titre="Le robot des gobelets", niveaux=["CE2", "CM1", "CM2"], duree=45, notion="Séquence", disc="Mathématiques", ico="▤",
 debut=False, version="Sans carte (débranché)",
 probleme="Comment faire construire une pile de gobelets par un « robot » ?",
 mission="Choisis une disposition de gobelets. Écris la suite de symboles (prendre, avancer, reculer, poser, retourner). Un camarade exécute exactement tes instructions, puis vous corrigez le programme ensemble.",
 materiel="10 gobelets par binôme, fiche de symboles, photos de configurations",
 reussite="La construction obtenue est identique à la photo.",
 objectif="Écrire, exécuter et corriger (déboguer) une suite d’instructions dans un langage commun.",
 obstacle="Le robot « devine » au lieu d’exécuter. Instaurer la règle : le robot fait seulement ce qui est écrit, même si c’est faux.",
 indice="Écris une instruction à la fois et fais-la exécuter tout de suite par ton robot pour vérifier.",
 diff="Aide : pyramides de 3 gobelets. Défi : repérer une suite qui se répète et la remplacer par une boucle « × n ».",
 prolong="Repérer une répétition et la remplacer par une boucle.",
 code=None, algo=["prendre un gobelet", "avancer d’un demi-gobelet", "poser", "reculer", "…"], src="gobelets", parcours=None, deb="gobelets"),

dict(n=7, slug="feu-pieton", titre="Le feu piéton", niveaux=["CE2", "CM1"], duree=35, notion="Séquence", disc="Sciences", ico="🚦",
 debut=False, version="V1 et V2",
 probleme="Comment reproduire l’alternance d’un feu pour piétons ?",
 mission="Dessine deux symboles : « arrêt » et « passage ». Programme leur alternance avec des pauses. La maquette ne sert jamais à un vrai carrefour.",
 materiel="Carte, carton pour la maquette, figurines",
 reussite="Les deux symboles alternent sans fin, avec des durées choisies et justifiées.",
 objectif="Ordonner des actions dans le temps et utiliser une répétition infinie (« toujours »).",
 obstacle="Sans pause, l’élève ne voit qu’un symbole. Faire mesurer les durées d’un vrai feu (en observation) avant de programmer.",
 indice="Le bloc « toujours » répète ce qu’il contient. Pense à mettre une pause après chaque symbole.",
 diff="Aide : symboles déjà dessinés. Défi : ajouter un clignotement avant le passage à l’arrêt.",
 prolong="Ajouter un compte à rebours avant l’arrêt.",
 code="""basic.forever(function () {
    basic.showLeds(`
        . # # # .
        # # # # #
        # # # # #
        # # # # #
        . # # # .
        `)
    basic.pause(3000)
    basic.showLeds(`
        . . # . .
        . # # # .
        # . # . #
        . . # . .
        . # . # .
        `)
    basic.pause(2000)
})""",
 algo=["Toujours :", "montrer le symbole ARRÊT", "pause 3000 ms", "montrer le symbole PASSAGE", "pause 2000 ms"], src="original", parcours="ville", deb=None),

dict(n=8, slug="coeur-qui-bat", titre="Le cœur qui bat", niveaux=["CE2", "CM1"], duree=25, notion="Boucle", disc="Sciences", ico="♥",
 debut=True, version="V1 et V2",
 probleme="Comment créer une animation qui se répète ?",
 mission="Prépare un grand cœur et un petit cœur. Programme leur alternance toutes les demi-secondes, sans fin.",
 materiel="Carte ou simulateur",
 reussite="Le cœur « bat » régulièrement et l’élève peut changer la vitesse.",
 objectif="Reconnaître une action répétée et utiliser une structure de répétition.",
 obstacle="L’élève empile dix fois les mêmes blocs. Lui demander : « et pour 1 000 battements ? »",
 indice="Deux images + deux pauses suffisent. Le bloc « toujours » fait le reste.",
 diff="Aide : programme avec un seul cœur à compléter. Défi : mesurer le pouls d’un élève et régler la vitesse sur ce rythme (lien sciences).",
 prolong="Modifier la vitesse du battement pour imiter un cœur après une course.",
 code="""basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.pause(500)
    basic.showIcon(IconNames.SmallHeart)
    basic.pause(500)
})""",
 algo=["Toujours :", "montrer le grand cœur", "pause 500 ms", "montrer le petit cœur", "pause 500 ms"], src="cm", parcours=None, deb="danse-boucles"),

dict(n=9, slug="compte-a-rebours", titre="Le compte à rebours", niveaux=["CE2", "CM1", "CM2"], duree=35, notion="Boucle", disc="Mathématiques", ico="◷",
 debut=False, version="V1 et V2",
 probleme="Comment annoncer le départ d’une course dans cinq secondes ?",
 mission="Avec le bouton A, affiche les nombres de 5 à 0, environ une seconde entre chaque. À la fin, affiche un symbole de départ.",
 materiel="Carte, chronomètre pour vérifier",
 reussite="Les nombres 5, 4, 3, 2, 1, 0 s’affichent dans l’ordre puis le symbole apparaît.",
 objectif="Utiliser une répétition un nombre de fois connu et une variable qui diminue.",
 obstacle="Répéter 5 fois au lieu de 6 (on oublie le 0). Faire écrire la liste des nombres affichés avant de choisir le nombre de répétitions.",
 indice="Crée une variable « n » qui vaut 5. À chaque tour : montre n, attends, puis enlève 1 à n.",
 diff="Aide : boucle déjà placée, il faut seulement compléter. Défi : partir d’un nombre choisi avec le bouton B.",
 prolong="Comparer la durée réelle avec un chronomètre et corriger la pause (l’affichage prend aussi du temps).",
 code="""input.onButtonPressed(Button.A, function () {
    n = 5
    for (let index = 0; index < 6; index++) {
        basic.showNumber(n)
        basic.pause(1000)
        n += -1
    }
    basic.showIcon(IconNames.Yes)
})
let n = 0""",
 algo=["Lorsque A est pressé :", "définir n à 5", "répéter 6 fois : montrer n, pause 1000 ms, modifier n de −1", "montrer le symbole de départ"], src="d2", parcours=None, deb=None),

dict(n=10, slug="de-electronique", titre="Le dé électronique", niveaux=["CM1", "CM2", "6e"], duree=40, notion="Hasard", disc="Mathématiques", ico="⚄",
 debut=True, version="V1 et V2",
 probleme="Comment remplacer un dé classique par un objet programmable ?",
 mission="Quand on secoue la carte, elle affiche un nombre entier de 1 à 6. Réalise 30 tirages et note les effectifs. Compare avec un dé en bois.",
 materiel="Carte, bloc piles, dé classique, tableau des effectifs",
 reussite="Aucun résultat hors de 1 à 6 et les effectifs totalisent 30.",
 objectif="Identifier les issues possibles d’un tirage et constater qu’on ne peut pas prévoir le suivant.",
 obstacle="L’élève pense que six lancers donnent forcément six résultats différents. Comparer plusieurs séries de la classe.",
 indice="Le bloc « choisir au hasard de … à … » est dans la catégorie Maths. L’événement « lorsque secouer » est dans Entrées.",
 diff="Aide : tableau d’effectifs pré-rempli avec les 6 issues. Défi : regrouper les résultats de toute la classe et tracer un diagramme en barres.",
 prolong="Représenter les effectifs par un diagramme ; programmer un dé à 12 faces.",
 code="""input.onGesture(Gesture.Shake, function () {
    basic.showNumber(randint(1, 6))
})""",
 algo=["Lorsque la carte est secouée :", "montrer un nombre choisi au hasard entre 1 et 6"], src="d3", parcours="hasard", deb=None),

dict(n=11, slug="pierre-feuille-ciseaux", titre="Pierre-feuille-ciseaux", niveaux=["CM1", "CM2"], duree=40, notion="Condition", disc="Mathématiques", ico="✂",
 debut=False, version="V1 et V2",
 probleme="Comment la carte peut-elle choisir un signe de jeu ?",
 mission="Associe 0, 1 et 2 aux trois signes. Quand on secoue la carte, elle tire un nombre au hasard et affiche le signe correspondant.",
 materiel="Carte, bloc piles",
 reussite="Les trois signes apparaissent et aucun autre affichage n’est possible.",
 objectif="Exprimer une condition et prévoir le comportement dans chaque cas (si… sinon si… sinon).",
 obstacle="L’élève écrit trois « si » indépendants et oublie un cas. Faire compléter un tableau « valeur tirée → signe affiché ».",
 indice="Mets le nombre tiré dans une variable, puis compare-la avec 0, puis avec 1. Le dernier cas va dans « sinon ».",
 diff="Aide : bloc « si / sinon si / sinon » déjà posé. Défi : jouer en duel et compter les manches gagnées.",
 prolong="Créer une règle de score avec un camarade.",
 code="""input.onGesture(Gesture.Shake, function () {
    signe = randint(0, 2)
    if (signe == 0) {
        basic.showIcon(IconNames.SmallSquare)
    } else if (signe == 1) {
        basic.showIcon(IconNames.Square)
    } else {
        basic.showIcon(IconNames.Scissors)
    }
})
let signe = 0""",
 algo=["Lorsque secoué : signe ← nombre au hasard de 0 à 2", "si signe = 0 : montrer PIERRE", "sinon si signe = 1 : montrer FEUILLE", "sinon : montrer CISEAUX"], src="original", parcours="hasard", deb="si-alors-eps"),

dict(n=12, slug="compteur-de-points", titre="Le compteur de points", niveaux=["CM1", "CM2"], duree=30, notion="Variable", disc="Mathématiques", ico="123",
 debut=False, version="V1 et V2",
 probleme="Comment mémoriser le score d’un jeu ?",
 mission="A ajoute un point, B retire un point sans descendre sous zéro, A+B remet le score à zéro. Le score s’affiche après chaque action.",
 materiel="Carte, un jeu de classe (questions, lancer…)",
 reussite="Le score est juste après une suite d’actions annoncée à l’avance.",
 objectif="Utiliser une variable : lui donner une valeur, la modifier, l’afficher.",
 obstacle="L’élève crée une nouvelle variable à chaque bouton. Faire jouer la boîte « score » avec des jetons (activité débranchée « la boîte variable »).",
 indice="Une seule variable « score » pour tout le programme. Elle vaut 0 au démarrage.",
 diff="Aide : seulement A (+1) et A+B (remise à zéro). Défi : ajouter un son quand on atteint 10.",
 prolong="Adapter le compteur à un jeu de classe ou à l’EPS.",
 code="""input.onButtonPressed(Button.A, function () {
    score += 1
    basic.showNumber(score)
})
input.onButtonPressed(Button.AB, function () {
    score = 0
    basic.showNumber(score)
})
input.onButtonPressed(Button.B, function () {
    if (score > 0) {
        score += -1
    }
    basic.showNumber(score)
})
let score = 0
basic.showNumber(score)""",
 algo=["Au démarrage : score ← 0, montrer score", "A : ajouter 1 à score, montrer score", "B : si score > 0 alors retirer 1, montrer score", "A+B : score ← 0, montrer score"], src="counter", parcours=None, deb="boite-variable"),

dict(n=13, slug="nombre-mystere", titre="Le nombre mystère", niveaux=["CM2", "6e"], duree=45, notion="Condition", disc="Mathématiques", ico="?",
 debut=False, version="V1 et V2",
 probleme="Comment trouver un nombre secret choisi par la carte ?",
 mission="La carte choisit un nombre de 1 à 10. A fait avancer ta proposition, B la valide. La carte répond : gagné, plus grand ou plus petit.",
 materiel="Carte, feuille pour noter les essais",
 reussite="Le jeu répond correctement dans les trois cas (égal, trop petit, trop grand).",
 objectif="Comparer deux valeurs et organiser trois cas avec des conditions.",
 obstacle="Les flèches « plus grand / plus petit » sont inversées. Tester volontairement une valeur trop petite puis trop grande.",
 indice="Il faut deux variables : « secret » (tirée au hasard au démarrage) et « proposition » (qui change avec A).",
 diff="Aide : fixer le secret à 7 pour tester. Défi : compter le nombre d’essais et chercher la meilleure stratégie.",
 prolong="Comparer des stratégies de recherche (au hasard, une par une, par moitiés).",
 code="""input.onButtonPressed(Button.A, function () {
    proposition += 1
    if (proposition > 10) {
        proposition = 1
    }
    basic.showNumber(proposition)
})
input.onButtonPressed(Button.B, function () {
    if (proposition == secret) {
        basic.showIcon(IconNames.Yes)
    } else if (proposition < secret) {
        basic.showArrow(ArrowNames.North)
    } else {
        basic.showArrow(ArrowNames.South)
    }
})
let secret = randint(1, 10)
let proposition = 1
basic.showNumber(proposition)""",
 algo=["Au démarrage : secret ← hasard de 1 à 10 ; proposition ← 1", "A : proposition + 1 (après 10, revenir à 1), montrer proposition", "B : si égal → ✓ ; sinon si plus petit → flèche vers le haut (« c’est plus ») ; sinon → flèche vers le bas"], src="formation", parcours="hasard", deb=None),

dict(n=14, slug="matrice-scintillante", titre="La matrice scintillante", niveaux=["CM2", "6e"], duree=40, notion="Boucle", disc="Mathématiques", ico="▦",
 debut=False, version="V1 et V2",
 probleme="Comment allumer les 25 LED sans écrire 25 instructions ?",
 mission="Allume les LED une par une, ligne après ligne. Essaie d’utiliser deux répétitions emboîtées.",
 materiel="Carte ou simulateur, quadrillage repéré (x de 0 à 4, y de 0 à 4)",
 reussite="Les 25 LED s’allument dans l’ordre de lecture avec moins de 10 blocs.",
 objectif="Utiliser des boucles imbriquées et repérer une case par ses coordonnées.",
 obstacle="L’élève inverse x et y : la matrice se remplit en colonnes. Faire jouer la situation sur un quadrillage avec un pion.",
 indice="La boucle extérieure choisit la ligne (y), la boucle intérieure parcourt les colonnes (x).",
 diff="Aide : une seule boucle pour une ligne. Défi : éteindre les LED dans l’ordre inverse.",
 prolong="Éteindre les LED dans l’ordre inverse ; dessiner une diagonale.",
 code="""for (let y = 0; y <= 4; y++) {
    for (let x = 0; x <= 4; x++) {
        led.plot(x, y)
        basic.pause(100)
    }
}""",
 algo=["Pour y de 0 à 4 :", "pour x de 0 à 4 : allumer la LED (x, y), pause 100 ms"], src="formation", parcours=None, deb=None),

dict(n=15, slug="thermometre", titre="Le thermomètre", niveaux=["CM1", "CM2", "6e"], duree=40, notion="Mesure", disc="Sciences", ico="°C",
 debut=False, version="V1 et V2",
 probleme="La température est-elle la même près de la fenêtre et au fond de la classe ?",
 mission="Mesure la température à trois endroits, dans les mêmes conditions. Attends que la valeur se stabilise. Compare avec un thermomètre de référence.",
 materiel="Carte, bloc piles, thermomètre de classe, tableau de relevés",
 reussite="Trois mesures datées, avec unité, comparées à la référence.",
 objectif="Relever une mesure avec un capteur et discuter de sa fiabilité.",
 obstacle="La carte mesure la température de son processeur, souvent 1 à 3 °C au-dessus de l’air. Faire comparer avec le thermomètre et parler d’écart.",
 indice="Le bloc « température (°C) » est dans Entrées. Mets-le dans « montrer nombre ».",
 diff="Aide : tableau de relevés pré-rempli. Défi : mesurer toutes les heures et tracer un graphique.",
 prolong="Comparer plusieurs cartes au même endroit et discuter de l’incertitude.",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showNumber(input.temperature())
})""",
 algo=["Lorsque A est pressé : montrer la température (°C)"], src="cm", parcours="temperature", deb=None),

dict(n=16, slug="detecteur-obscurite", titre="Le détecteur d’obscurité", niveaux=["CM1", "CM2"], duree=35, notion="Condition", disc="Sciences", ico="☀",
 debut=False, version="V1 et V2",
 probleme="Comment allumer un symbole automatiquement quand il fait sombre ?",
 mission="Mesure la luminosité à la lumière puis à l’ombre. Choisis un seuil entre les deux. Programme un symbole qui s’allume sous ce seuil.",
 materiel="Carte, lampe, boîte pour faire de l’ombre",
 reussite="Le symbole s’allume à l’ombre et s’éteint à la lumière, trois fois de suite.",
 objectif="Distinguer ce que mesure le capteur (un niveau de 0 à 255) de ce que décide le programme (le seuil).",
 obstacle="Le niveau de lumière n’est pas en lux, et un seuil choisi au hasard ne marche pas. Faire relever les valeurs avant de fixer le seuil.",
 indice="Commence par afficher le niveau de lumière pour connaître tes valeurs. Ensuite seulement, écris le « si ».",
 diff="Aide : seuil donné (50). Défi : trois niveaux (nuit, pénombre, jour) avec « sinon si ».",
 prolong="Trouver un seuil adapté à un autre lieu (couloir, cour).",
 code="""basic.forever(function () {
    if (input.lightLevel() < 50) {
        basic.showIcon(IconNames.Diamond)
    } else {
        basic.clearScreen()
    }
    basic.pause(200)
})""",
 algo=["Toujours :", "si niveau de lumière < 50 : montrer le symbole", "sinon : effacer l’écran", "pause 200 ms"], src="cm", parcours="lumiere", deb="si-alors-eps"),

dict(n=17, slug="boussole", titre="La boussole numérique", niveaux=["CM1", "CM2", "6e"], duree=40, notion="Mesure", disc="Géographie", ico="✥",
 debut=False, version="V1 et V2",
 probleme="Comment retrouver le nord avec une carte micro:bit ?",
 mission="Étalonne la boussole (la carte le demande au premier lancement), éloigne-toi des objets métalliques, puis affiche une flèche quand la carte pointe à peu près vers le nord.",
 materiel="Carte, bloc piles, boussole classique",
 reussite="La flèche apparaît dans la même direction que le nord de la boussole classique.",
 objectif="Utiliser une mesure d’angle (le cap, de 0 à 359°) dans une condition.",
 obstacle="Le jeu d’étalonnage surprend (« TILT TO FILL SCREEN ») : il faut incliner la carte pour allumer tout l’écran. Le montrer avant la séance.",
 indice="Le nord correspond à un cap proche de 0°, donc soit moins de 45°, soit 315° et plus.",
 diff="Aide : afficher seulement le cap en nombre. Défi : quatre secteurs N, E, S, O avec des flèches.",
 prolong="Définir quatre secteurs cardinaux ; s’orienter dans la cour avec un plan.",
 code="""basic.forever(function () {
    cap = input.compassHeading()
    if (cap < 45 || cap >= 315) {
        basic.showArrow(ArrowNames.North)
    } else {
        basic.showIcon(IconNames.SmallDiamond)
    }
})
let cap = 0""",
 algo=["Toujours : cap ← direction de la boussole", "si cap < 45 ou cap ≥ 315 : flèche nord", "sinon : petit losange"], src="cm", parcours=None, deb=None),

dict(n=18, slug="compteur-de-pas", titre="Le compteur de pas", niveaux=["CM2", "6e"], duree=45, notion="Variable", disc="EPS", ico="↗",
 debut=False, version="V1 et V2",
 probleme="Comment estimer un nombre de pas avec un capteur de mouvement ?",
 mission="Programme un compteur qui augmente à chaque secousse. Marche dix pas et compare le nombre affiché au nombre réel.",
 materiel="Carte, bloc piles, élastique ou poche pour la fixer",
 reussite="L’écart entre pas réels et pas comptés est relevé et expliqué.",
 objectif="Faire évoluer une variable à chaque événement et critiquer une mesure.",
 obstacle="Le capteur compte des secousses, pas des pas. Faire tester en secouant sans marcher pour comprendre l’erreur.",
 indice="Une variable « pas » à 0 au démarrage ; « lorsque secouer » : ajouter 1 et afficher.",
 diff="Aide : programme du compteur de points à adapter. Défi : comparer trois positions (poignet, cheville, poche).",
 prolong="Comparer plusieurs positions de fixation, sans recueillir de données nominatives.",
 code="""input.onButtonPressed(Button.AB, function () {
    pas = 0
    basic.showNumber(pas)
})
input.onGesture(Gesture.Shake, function () {
    pas += 1
    basic.showNumber(pas)
})
let pas = 0
basic.showNumber(pas)""",
 algo=["Au démarrage : pas ← 0", "Lorsque secoué : ajouter 1 à pas, montrer pas", "A+B : pas ← 0"], src="steps", parcours="mouvement", deb="boite-variable"),

dict(n=19, slug="jeu-de-rapidite", titre="Le jeu de rapidité", niveaux=["CM2", "6e"], duree=45, notion="Événement", disc="EPS", ico="⚡",
 debut=False, version="V1 et V2",
 probleme="Comment mesurer son temps de réaction après un signal ?",
 mission="B lance le jeu : après un délai au hasard, un signal apparaît. Appuie le plus vite possible sur A : la carte affiche ton temps en millisecondes. Compare tes essais, sans classer les élèves.",
 materiel="Carte, tableau de relevés personnels",
 reussite="Le temps s’affiche seulement si A est pressé après le signal.",
 objectif="Gérer deux événements et utiliser le temps écoulé (variable « début »).",
 obstacle="Si l’on appuie avant le signal, le temps n’a pas de sens. Ajouter une variable « attente » vraie seulement après le signal.",
 indice="Note le temps (temps d’exécution) au moment du signal. Au moment de l’appui, fais la soustraction.",
 diff="Aide : programme fourni, il faut seulement expliquer chaque bloc. Défi : comparer signal visuel et signal sonore (V2).",
 prolong="Comparer l’effet d’un signal visuel et d’un signal sonore.",
 code="""input.onButtonPressed(Button.A, function () {
    if (attente) {
        attente = false
        basic.showNumber(input.runningTime() - debut)
    }
})
input.onButtonPressed(Button.B, function () {
    attente = false
    basic.clearScreen()
    basic.pause(randint(2000, 5000))
    basic.showIcon(IconNames.Target)
    debut = input.runningTime()
    attente = true
})
let debut = 0
let attente = false""",
 algo=["B : effacer, attendre 2 à 5 s au hasard, montrer le signal, debut ← temps actuel, attente ← vrai", "A : si attente est vrai, montrer (temps actuel − debut) et attente ← faux"], src="original", parcours="mouvement", deb=None),

dict(n=20, slug="chronometre", titre="Le chronomètre sportif", niveaux=["CM2", "6e"], duree=45, notion="Variable", disc="EPS", ico="◷",
 debut=False, version="V1 et V2",
 probleme="Comment mesurer la durée d’un parcours ?",
 mission="A démarre, B arrête : la carte affiche la durée en secondes. Compare avec un chronomètre classique.",
 materiel="Carte, chronomètre, parcours en EPS",
 reussite="L’écart avec le chronomètre classique est inférieur à une demi-seconde.",
 objectif="Mémoriser un instant dans une variable et calculer une durée.",
 obstacle="Le temps est en millisecondes. Faire convertir : 12 500 ms = 12,5 s.",
 indice="Au départ, range le « temps d’exécution » dans une variable. À l’arrivée, calcule la différence et divise par 1 000.",
 diff="Aide : afficher seulement en millisecondes. Défi : enregistrer trois essais et afficher le meilleur.",
 prolong="Créer un tableau de plusieurs essais et calculer une moyenne.",
 code="""input.onButtonPressed(Button.A, function () {
    depart = input.runningTime()
    enMarche = true
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    if (enMarche) {
        enMarche = false
        basic.showNumber((input.runningTime() - depart) / 1000)
    }
})
let depart = 0
let enMarche = false""",
 algo=["A : depart ← temps actuel, enMarche ← vrai", "B : si enMarche, montrer (temps actuel − depart) ÷ 1000, enMarche ← faux"], src="original", parcours="mouvement", deb=None),

dict(n=21, slug="detecteur-inclinaison", titre="Le détecteur d’inclinaison", niveaux=["CM1", "CM2"], duree=30, notion="Événement", disc="Sciences", ico="↔",
 debut=False, version="V1 et V2",
 probleme="Comment savoir si une maquette penche ?",
 mission="Incline la carte à gauche puis à droite. Programme une flèche différente pour chaque geste.",
 materiel="Carte, bloc piles, petite planche ou maquette",
 reussite="Chaque inclinaison affiche la bonne flèche, plusieurs fois de suite.",
 objectif="Associer un geste détecté par l’accéléromètre à une action.",
 obstacle="L’élève incline trop peu. Faire chercher l’angle minimal qui déclenche l’événement.",
 indice="Dans « lorsque secouer », clique sur « secouer » : la liste propose d’autres gestes (incliner à gauche, à droite…).",
 diff="Aide : un seul geste. Défi : quatre gestes (avant, arrière, gauche, droite) pour piloter un jeu.",
 prolong="Créer un jeu de parcours piloté par l’inclinaison.",
 code="""input.onGesture(Gesture.TiltLeft, function () {
    basic.showArrow(ArrowNames.West)
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showArrow(ArrowNames.East)
})""",
 algo=["Lorsque incliné à gauche : flèche vers la gauche", "Lorsque incliné à droite : flèche vers la droite"], src="original", parcours="mouvement", deb=None),

dict(n=22, slug="alarme-cartable", titre="L’alarme du cartable", niveaux=["CM2", "6e"], duree=40, notion="Événement", disc="Sciences", ico="!",
 debut=False, version="V1 et V2 (son sur V2)",
 probleme="Comment signaler qu’un objet a été déplacé ?",
 mission="Programme un signal quand la carte est secouée. Le bouton B éteint l’alarme. Teste sur une maquette, pas sur les affaires des autres.",
 materiel="Carte, bloc piles, boîte en carton",
 reussite="L’alarme se déclenche au mouvement et s’arrête avec B.",
 objectif="Associer un événement à une alerte et prévoir comment l’arrêter.",
 obstacle="L’alarme se déclenche dès qu’on pose la boîte. Faire régler la sensibilité par l’usage (poser doucement) et discuter des « fausses alertes ».",
 indice="Deux événements suffisent : « lorsque secouer » et « lorsque le bouton B est pressé ».",
 diff="Aide : signal visuel seulement. Défi : une variable « armée » activée par A.",
 prolong="Ajouter une variable armé / désarmé.",
 code="""input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . . . .
        . . # . .
        `)
    music.playTone(Note.C5, music.beat(BeatFraction.Half))
})""",
 algo=["Lorsque secoué : montrer « ! » et jouer une note courte", "Lorsque B est pressé : effacer l’écran"], src="original", parcours="mouvement", deb=None),

dict(n=23, slug="message-symboles", titre="Le message en symboles", niveaux=["CE2", "CM1", "CM2"], duree=30, notion="Événement", disc="Français", ico="✉",
 debut=False, version="V1 et V2",
 probleme="Comment transmettre une information sans écrire de mots ?",
 mission="Choisis trois messages (ex. « oui », « j’ai besoin d’aide », « j’ai fini ») et associe chacun à un symbole et à un bouton. Fabrique la table de correspondance et teste-la avec un camarade.",
 materiel="Carte, table de correspondance papier",
 reussite="Un camarade décode les trois messages sans aide, grâce à la table.",
 objectif="Coder une information par un symbole et partager une convention (table de correspondance).",
 obstacle="Sans table commune, le message est ambigu. Faire décoder avant d’avoir montré la table, puis après.",
 indice="Fais d’abord la table sur papier, puis programme A, B et A+B.",
 diff="Aide : symboles imposés. Défi : coder un message avec une suite de deux symboles.",
 prolong="Inventer une suite de deux symboles pour obtenir plus de messages (3 × 3 = 9).",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.No)
})""",
 algo=["A : symbole 1 (✓)", "B : symbole 2 (✗)", "A+B : symbole 3 (sourire)", "Table de correspondance commune à la classe"], src="original", parcours="radio", deb="message-code"),

dict(n=24, slug="telegraphe", titre="Le télégraphe numérique", niveaux=["CM2", "6e"], duree=45, notion="Communication", disc="Sciences", ico="⌁",
 debut=False, version="V1 et V2 (2 cartes)",
 probleme="Comment faire parvenir un message à une autre carte sans fil ?",
 mission="Configure deux cartes avec le même groupe radio. A envoie un mot court ; l’autre carte affiche le message reçu.",
 materiel="Deux cartes, deux blocs piles",
 reussite="Le message envoyé est affiché par l’autre carte, et seulement par les cartes du même groupe.",
 objectif="Comprendre émetteur, récepteur, message et canal (groupe radio).",
 obstacle="Tous les groupes de la classe utilisent le groupe 1 et reçoivent les messages des autres. Attribuer un numéro de groupe différent à chaque binôme.",
 indice="Le même programme va sur les deux cartes : chacune peut envoyer et recevoir.",
 diff="Aide : programme récepteur fourni. Défi : un protocole question / réponse (« ? » puis « OK »).",
 prolong="Créer un protocole de réponse avec deux messages. Rappel : la radio n’est pas chiffrée, on n’envoie aucune donnée personnelle.",
 code="""input.onButtonPressed(Button.A, function () {
    radio.sendString("OK")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
})
radio.setGroup(12)""",
 algo=["Au démarrage : groupe radio 12 (un numéro par binôme)", "A : envoyer le texte « OK »", "Quand un texte est reçu : le montrer"], src="original", parcours="radio", deb="message-code"),

dict(n=25, slug="piano", titre="Le piano numérique", niveaux=["CM1", "CM2"], duree=40, notion="Événement", disc="Musique", ico="♫",
 debut=False, version="V2 (haut-parleur) ou V1 avec écouteurs",
 probleme="Comment produire plusieurs notes avec les boutons ?",
 mission="Programme A et B pour jouer deux notes différentes, puis le logo tactile pour une troisième. Compose une phrase musicale courte avec un camarade.",
 materiel="Carte V2 (ou V1 + écouteurs reliés aux broches 0 et GND)",
 reussite="Chaque bouton joue sa note ; le binôme rejoue la même phrase deux fois.",
 objectif="Associer chaque événement à un son et organiser une séquence musicale.",
 obstacle="Le volume gêne la classe. Fixer une règle : sons courts, une carte sur deux en même temps.",
 indice="Le bloc « jouer tonalité … pendant … » est dans Musique. Choisis Do et Sol pour commencer.",
 diff="Aide : deux notes seulement. Défi : un morceau connu de quatre mesures.",
 prolong="Ajouter une troisième note via le logo tactile (V2).",
 code="""input.onButtonPressed(Button.A, function () {
    music.playTone(Note.C, music.beat(BeatFraction.Half))
})
input.onButtonPressed(Button.B, function () {
    music.playTone(Note.G, music.beat(BeatFraction.Half))
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.playTone(Note.E, music.beat(BeatFraction.Half))
})""",
 algo=["A : jouer Do (un demi-temps)", "B : jouer Sol", "Logo touché (V2) : jouer Mi"], src="original", parcours="musique", deb=None),

dict(n=26, slug="animal-virtuel", titre="Mon animal virtuel", niveaux=["CM2", "6e"], duree=50, notion="Variable", disc="Arts", ico="◉",
 debut=False, version="V1 et V2",
 probleme="Comment faire réagir un personnage virtuel à nos actions ?",
 mission="Invente un animal. Sa faim augmente toute seule avec le temps ; le bouton A le nourrit. Son visage change selon sa faim.",
 materiel="Carte, carton et crayons pour l’habiller",
 reussite="Le visage change selon les règles annoncées, et la faim reste entre 0 et 5.",
 objectif="Faire évoluer une variable dans des limites et choisir un affichage selon sa valeur.",
 obstacle="La faim devient négative ou dépasse 5. Faire écrire la règle « jamais moins de 0, jamais plus de 5 » avant de programmer.",
 indice="La boucle « toujours » attend 5 secondes puis ajoute 1 à faim. Le bouton A enlève 1, si faim est plus grand que 0.",
 diff="Aide : seulement deux états (content, triste). Défi : un deuxième besoin (sommeil) et un récit.",
 prolong="Inventer un deuxième besoin et écrire l’histoire de l’animal.",
 code="""input.onButtonPressed(Button.A, function () {
    if (faim > 0) {
        faim += -1
    }
})
let faim = 2
basic.forever(function () {
    if (faim <= 1) {
        basic.showIcon(IconNames.Happy)
    } else if (faim <= 3) {
        basic.showIcon(IconNames.Asleep)
    } else {
        basic.showIcon(IconNames.Sad)
    }
    basic.pause(5000)
    if (faim < 5) {
        faim += 1
    }
})""",
 algo=["Au démarrage : faim ← 2", "A : si faim > 0, retirer 1", "Toujours : afficher l’état selon faim (≤1 content, ≤3 endormi, sinon triste), attendre 5 s, ajouter 1 si faim < 5"], src="pet", parcours="animal", deb="boite-variable"),

dict(n=27, slug="detecteur-de-bruit", titre="Le détecteur de bruit", niveaux=["CM1", "CM2", "6e"], duree=35, notion="Condition", disc="Sciences", ico="≋",
 debut=False, version="V2 uniquement (microphone)",
 probleme="Comment indiquer que la classe devient trop bruyante, sans enregistrer les voix ?",
 mission="Observe le niveau sonore relatif (0 à 255) en silence puis en conversation douce. Choisis un seuil. Affiche un symbole quand il est dépassé.",
 materiel="Carte V2, bloc piles",
 reussite="Le symbole apparaît pour une conversation forte et pas pour un chuchotement.",
 objectif="Utiliser une condition sur une mesure et justifier un seuil.",
 obstacle="Le niveau sonore n’est pas en décibels et la carte n’enregistre aucune voix. Le dire explicitement pour rassurer les élèves.",
 indice="Affiche d’abord le niveau sonore pour connaître tes valeurs, puis écris le « si … alors … sinon ».",
 diff="Aide : seuil donné (128). Défi : trois niveaux (vert, orange, rouge) avec trois symboles.",
 prolong="Tester l’effet de la distance à une source sonore douce.",
 code="""basic.forever(function () {
    if (input.soundLevel() > 128) {
        basic.showIcon(IconNames.No)
    } else {
        basic.showIcon(IconNames.SmallDiamond)
    }
    basic.pause(200)
})""",
 algo=["Toujours :", "si niveau sonore > 128 : montrer ✗", "sinon : petit losange", "pause 200 ms"], src="environment", parcours=None, deb="si-alors-eps"),

dict(n=28, slug="jeu-de-memoire", titre="Le jeu de mémoire", niveaux=["CM2", "6e"], duree=50, notion="Séquence", disc="Mathématiques", ico="⧉",
 debut=False, version="V1 et V2",
 probleme="Comment mémoriser et reproduire une suite de symboles ?",
 mission="Quand on appuie sur A, la carte affiche trois symboles l’un après l’autre puis efface l’écran. Le joueur redessine la suite sur papier ; on vérifie.",
 materiel="Carte, fiches réponse",
 reussite="La suite s’affiche dans l’ordre prévu, puis l’écran s’efface.",
 objectif="Construire une séquence ordonnée et la faire lire à un autre.",
 obstacle="Les pauses sont trop courtes pour mémoriser. Faire régler la durée avec les joueurs.",
 indice="Symbole, pause, symbole, pause, symbole, pause, puis « effacer l’écran ».",
 diff="Aide : deux symboles. Défi : allonger la suite à chaque manche.",
 prolong="Augmenter progressivement la longueur de la suite.",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
    basic.pause(800)
    basic.showIcon(IconNames.Happy)
    basic.pause(800)
    basic.showIcon(IconNames.Square)
    basic.pause(800)
    basic.clearScreen()
})""",
 algo=["A : cœur, pause, sourire, pause, carré, pause, effacer l’écran"], src="original", parcours=None, deb=None),

dict(n=29, slug="jeu-de-piste-radio", titre="Le jeu de piste radio", niveaux=["CM2", "6e"], duree=50, notion="Communication", disc="Géographie", ico="⌖",
 debut=False, version="V1 et V2 (2 cartes)",
 probleme="Comment envoyer un indice à une autre équipe ?",
 mission="L’équipe émettrice envoie un code (A = 1, B = 2, A+B = 3). L’équipe réceptrice lit le code et retrouve la zone correspondante sur un plan de l’école.",
 materiel="Deux cartes, plan de l’école, table des codes",
 reussite="Chaque code reçu permet de retrouver la bonne zone sur le plan.",
 objectif="Envoyer et recevoir un nombre par radio et l’interpréter avec une convention.",
 obstacle="Les élèves pensent que la radio indique la distance. Préciser : la carte reçoit un message, elle ne sait pas où est l’émetteur.",
 indice="Même programme sur les deux cartes, même groupe radio. « Quand un nombre est reçu », montre-le.",
 diff="Aide : un seul code. Défi : plusieurs stations d’indices.",
 prolong="Créer plusieurs stations d’indices et un parcours complet.",
 code="""input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendNumber(3)
})
input.onButtonPressed(Button.B, function () {
    radio.sendNumber(2)
})
radio.onReceivedNumber(function (receivedNumber) {
    basic.showNumber(receivedNumber)
})
radio.setGroup(7)""",
 algo=["Au démarrage : groupe radio 7", "A envoie 1, B envoie 2, A+B envoie 3", "Quand un nombre est reçu : le montrer", "Table des codes : 1 = préau, 2 = bibliothèque, 3 = cour…"], src="workshop", parcours="radio", deb=None),

dict(n=30, slug="programme-mystere", titre="Le programme qui bugue", niveaux=["CE2", "CM1", "CM2", "6e"], duree=30, notion="Débogage", disc="Sciences", ico="🐞",
 debut=False, version="V1 et V2",
 probleme="Pourquoi la carte n’affiche-t-elle pas ce qui est demandé ?",
 mission="Consigne : « un cœur doit s’afficher quand on appuie sur A ». Voici un programme qui ne marche pas. Prédis ce qu’il fait, teste-le, puis modifie un seul bloc pour le corriger.",
 materiel="Carte ou simulateur, le programme bogué ci-dessous",
 reussite="Le cœur s’affiche avec A, pas avec B, et l’élève explique l’erreur.",
 objectif="Formuler une hypothèse sur une erreur, la corriger et retester (démarche de débogage).",
 obstacle="L’élève réécrit tout le programme. Imposer : on ne change qu’un bloc à la fois.",
 indice="Compare mot à mot la consigne et le bloc d’événement.",
 diff="Aide : entourer sur papier le bloc suspect avant de tester. Défi : inventer un bug pour un autre groupe.",
 prolong="Inventer une erreur pour un autre groupe (PRIMM : prédire, tester, investiguer, modifier).",
 code="""input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Heart)
})""",
 bug="""input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Heart)
})""",
 algo=["Programme bogué : lorsque B est pressé → cœur", "Correction : remplacer B par A dans l’événement, garder l’affichage", "Retester A puis B"], src="original", parcours=None, deb="programme-papier"),

dict(n=31, slug="geste-reconnu-ia", titre="La carte reconnaît mon geste (IA)", niveaux=["CM2", "6e"], duree=90, notion="IA", disc="Sciences", ico="✺",
 debut=False, version="V2 recommandé, ordinateur avec Chrome ou Edge",
 probleme="Comment une machine peut-elle apprendre à reconnaître un mouvement ?",
 mission="Avec micro:bit CreateAI, enregistre des exemples de deux gestes (par exemple « sauter » et « marcher »), entraîne le modèle, puis teste-le. Que se passe-t-il quand un camarade fait le geste différemment ?",
 materiel="Ordinateur, carte micro:bit (une seconde carte facilite la connexion sans fil), bracelet ou élastique",
 reussite="Le modèle reconnaît les deux gestes, et l’élève explique une erreur de reconnaissance par les exemples d’entraînement.",
 objectif="Comprendre qu’un modèle d’IA apprend à partir d’exemples (données) et que ses erreurs dépendent de ces exemples.",
 obstacle="Les élèves pensent que la carte « comprend » le geste. Montrer qu’avec peu d’exemples, ou des exemples d’une seule personne, le modèle se trompe.",
 indice="Enregistre au moins 10 exemples par geste, faits de plusieurs façons et par plusieurs personnes.",
 diff="Aide : projet prêt à l’emploi de la Fondation. Défi : ajouter un troisième geste et améliorer le modèle quand il se trompe.",
 prolong="Faire d’abord l’activité débranchée « Entraîner une IA à la main », puis exporter le modèle dans MakeCode pour afficher une icône par geste.",
 code=None, algo=["Collecter des exemples étiquetés", "Entraîner le modèle", "Tester avec de nouveaux gestes", "Améliorer les exemples quand il se trompe"], src="createai", parcours="ia", deb="ia-a-la-main"),
]
