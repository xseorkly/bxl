# -*- coding: utf-8 -*-
"""Pages de contenu de Micro:Lab (accueil, comprendre, activités, préparer, ressources)."""
from build import (layout, write, head, src_link, E, DEFIS, DEFI, LABOS, LABO, PROJETS, PROJ, PARCOURS,
                   DEBRANCHE, DEB, SOURCES, defi_url, defi_card, tags_niveaux, CYCLE)


def video(yt, title, caption, who="Fondation micro:bit"):
    return (f'<div class="card"><div class="video" data-yt="{yt}" data-title="{E(title)}"><button type="button" aria-label="Lire la vidéo : {E(title)}"><span>▶</span>{E(title)}</button></div>'
            f'<p><b>{E(title)}</b><br><span class="meta">{E(who)} · {E(caption)}</span></p></div>')


def mx_board():
    return ('<div class="mb" id="demoBoard"><div class="row"><span style="font-size:.75rem;opacity:.8">micro:bit</span><span style="font-size:.75rem;opacity:.8">maquette</span></div>'
            '<div class="row" style="margin:12px 0"><button class="btnmb" id="demoA" type="button">A</button><div class="mx"></div><button class="btnmb" id="demoB" type="button">B</button></div>'
            '<div class="pins"><span>0</span><span>1</span><span>2</span><span>3V</span><span>GND</span></div></div>')


# ------------------------------------------------------------------ Accueil
def p_index():
    starters = [d for d in DEFIS if d.get("debut")]
    body = f"""
<section class="hero" style="margin:0 -20px 20px;padding-left:20px;padding-right:20px">
<div class="start">
<div><p class="eyebrow">Former · Comprendre · Faire programmer</p>
<h1>Petites cartes,<span>grandes idées.</span></h1>
<p class="lead">Un site pour enseigner la pensée informatique de la maternelle à la 6e, avec ou sans carte micro:bit : des activités sans écran, 31 défis avec leur solution MakeCode, des laboratoires, des projets et des ressources pour se former en autonomie.</p>
<div class="actions"><a class="btn" href="pensee-informatique.html">Comprendre la pensée informatique</a><a class="btn alt" href="debranche.html">Activités sans écran</a><a class="btn alt" href="defis.html">Les 31 défis</a></div></div>
<div class="startbox"><p class="eyebrow">Vous n’avez jamais utilisé de micro:bit ?</p><h2 style="margin-top:0">Commencez ici</h2>
<p>Un parcours en 5 étapes, environ 1 h 30 au total, pour être prêt à mener votre première séance.</p>
<a class="btn sun" href="debuter.html">Je débute →</a></div>
</div></section>

<h2>Quatre façons d’entrer</h2>
<div class="grid">
<a class="card" href="pensee-informatique.html"><div class="ico">✺</div><h3>Comprendre</h3><p>Pourquoi enseigner la pensée informatique, ce que disent les programmes du cycle 1 au cycle 3, et dans quelles disciplines.</p></a>
<a class="card" href="debranche.html"><div class="ico">✋</div><h3>Faire sans écran</h3><p>{len(DEBRANCHE)} activités débranchées classées par cycle : motifs, robot humain, gobelets, crêpier, IA à la main…</p></a>
<a class="card" href="defis.html"><div class="ico">▦</div><h3>Programmer la carte</h3><p>{len(DEFIS)} défis filtrables par niveau, notion et discipline, chacun avec sa solution en blocs MakeCode.</p></a>
<a class="card" href="parcours.html"><div class="ico">⇢</div><h3>Construire une séquence</h3><p>{len(PARCOURS)} parcours qui enchaînent débranché, défi, laboratoire et projet sur un même thème.</p></a>
</div>

<h2>Cinq défis pour une première séance</h2>
<p>Ils fonctionnent sur toutes les cartes et dans le simulateur, sans matériel.</p>
<div class="grid">{''.join(defi_card(d, '') for d in starters)}</div>

<h2>Aussi sur ce site</h2>
<div class="grid">
<a class="card" href="labos.html"><div class="ico">°C</div><h3>Laboratoires</h3><p>{len(LABOS)} expériences avec simulation : lumière, température, son, radio, hasard, IA…</p></a>
<a class="card" href="projets.html"><div class="ico">⌂</div><h3>Projets de classe</h3><p>{len(PROJETS)} projets de 4 à 5 séances partant d’un vrai besoin.</p></a>
<a class="card" href="materiel.html"><div class="ico">🔌</div><h3>Matériel</h3><p>Ce qu’il faut acheter, V1 ou V2, ordinateurs, tablettes et kits.</p></a>
<a class="card" href="videos.html"><div class="ico">▶</div><h3>Vidéos</h3><p>Courtes vidéos pour voir la carte et MakeCode en action.</p></a>
<a class="card" href="evaluer.html"><div class="ico">✓</div><h3>Évaluer</h3><p>Grille d’observation, questions de sortie, trace écrite.</p></a>
<a class="card" href="formateurs.html"><div class="ico">✥</div><h3>Espace formateurs</h3><p>Formats de stage, atelier « codage dans ma discipline », argumentaire.</p></a>
</div>

<div class="notice g" style="margin-top:26px"><p><b>Vos notes restent chez vous.</b> Sur chaque page, le bouton jaune <b>« ✎ Mes notes »</b> permet d’écrire une note pour vous : une adaptation, une idée, un point à vérifier. Elle est enregistrée dans ce navigateur, sur cet appareil, et vous pouvez la modifier ou l’effacer à tout moment. Retrouvez-les toutes dans <a href="carnet.html">Mon carnet</a>.</p></div>
<div class="notice"><p><b>Le principe de Micro:Lab :</b> avant d’utiliser la carte, déterminez ce que l’élève doit apprendre. Pendant l’activité, faites-le expliquer ses choix. Après, vérifiez qu’il peut réutiliser la notion dans un autre problème.</p></div>
"""
    write("index", layout("index", "Accueil", body))


# ------------------------------------------------------------------ Je débute
def p_debuter():
    body = f"""
{head('Parcours débutant · environ 1 h 30', 'Je débute avec micro:bit', 'Cinq étapes, dans l’ordre, pour passer de « je n’ai jamais vu la carte » à « je mène ma première séance ». Vous pouvez faire les étapes 1 à 3 sans carte, avec le simulateur.')}
<ol class="steps">
<li><h3 style="margin-top:0">Comprendre ce qu’est la carte (10 min)</h3><p>Regardez la vidéo ci-dessous, puis manipulez la maquette de la page <a href="carte.html">Découvrir la carte</a> : boutons A et B, écran de 25 LED, capteurs.</p>
<div class="grid two">{video('u2u7UJSRuko', 'Présentation de la micro:bit', 'page « Premiers pas » de la Fondation')}</div></li>
<li><h3 style="margin-top:0">Mon premier programme dans le simulateur (20 min)</h3><p>Suivez <a href="makecode.html">Premiers pas dans MakeCode</a> : un cœur au démarrage, un sourire quand on appuie sur A. Aucun matériel n’est nécessaire : le simulateur à gauche de l’écran se comporte comme la carte.</p></li>
<li><h3 style="margin-top:0">Transférer sur une vraie carte (15 min)</h3><p>Reliez la carte avec un câble USB <b>de données</b>, cliquez sur « Télécharger ». Si cela bloque, la page <a href="depannage.html">Dépannage</a> règle 90 % des cas. Vérifiez votre matériel avec <a href="materiel.html">la liste du matériel</a>.</p></li>
<li><h3 style="margin-top:0">Comprendre ce que l’on enseigne (20 min)</h3><p>Lisez <a href="pensee-informatique.html">la pensée informatique du cycle 1 au cycle 3</a> : pourquoi, ce que disent les programmes, quelles notions. Puis la page <a href="didactique.html">Enseigner l’algorithmique</a> pour les obstacles des élèves.</p></li>
<li><h3 style="margin-top:0">Ma première séance clé en main (25 min de préparation)</h3>
<div class="tablewrap"><table><tr><th>Votre classe</th><th>Séance 1 (sans écran)</th><th>Séance 2 (avec la carte)</th></tr>
<tr><td>Maternelle</td><td><a href="debranche/motifs-organises.html">Les colliers à motifs</a> puis <a href="debranche/parcours-code.html">le parcours codé</a></td><td>Pas de carte : robot de sol si l’école en a un</td></tr>
<tr><td>CP – CE1</td><td><a href="debranche/robot-humain.html">Le robot humain</a></td><td><a href="{defi_url(1)}.html">Défi 1 · Le cœur lumineux</a> (démonstration collective possible)</td></tr>
<tr><td>CE2 – CM1</td><td><a href="debranche/pixels-codes.html">Les images en 0 et 1</a></td><td><a href="{defi_url(3)}.html">Défi 3 · Le visage joyeux</a> puis <a href="{defi_url(8)}.html">défi 8</a></td></tr>
<tr><td>CM2 – 6e</td><td><a href="debranche/boite-variable.html">La boîte « score »</a></td><td><a href="{defi_url(10)}.html">Défi 10 · Le dé électronique</a> puis <a href="{defi_url(12)}.html">défi 12</a></td></tr>
</table></div>
<p>Préparez la séance avec <a href="preparer.html">le configurateur</a> et notez vos idées avec le bouton « ✎ Mes notes ».</p></li>
</ol>
<div class="notice g"><p><b>Et ensuite ?</b> Choisissez un <a href="parcours.html">parcours thématique</a> (lumière, mouvement, radio, musique, IA…) pour construire une séquence complète de 4 à 6 séances.</p></div>
"""
    write("debuter", layout("debuter", "Je débute", body, [("Je débute", None)]))


# ------------------------------------------------------------------ Découvrir la carte
def p_carte():
    comps = [
        ("ABC", "Boutons A et B", "Ils détectent un appui (A, B, ou A+B ensemble). Le programme peut réagir à cet événement."),
        ("▦", "Écran de 25 LED", "Affiche un nombre, une icône, un dessin ou un texte qui défile. Il sert aussi à estimer la lumière."),
        ("↔", "Accéléromètre", "Détecte les mouvements : secouer, incliner, retourner, chute."),
        ("✥", "Boussole (magnétomètre)", "Donne un cap de 0 à 359° après un petit jeu d’étalonnage."),
        ("°C", "Température", "Estimation par le processeur, souvent un peu au-dessus de la température de l’air."),
        ("☀", "Lumière", "Niveau relatif de 0 à 255 mesuré par les LED (pas en lux)."),
        ("⌁", "Radio", "Deux cartes échangent des messages courts à quelques mètres. Le groupe radio trie les messages mais ne les protège pas."),
        ("♫", "Microphone et haut-parleur (V2)", "Mesure un niveau sonore relatif (sans enregistrer) et joue des sons."),
        ("♥", "Logo tactile (V2)", "Le logo doré du dessus réagit au toucher."),
        ("⚡", "Broches et alimentation", "Connecter des accessoires 3 V (capteurs, LED, écouteurs). Jamais de moteur en direct."),
    ]
    cards = "".join(f'<div class="card"><div class="ico">{i}</div><h3 style="margin-top:0">{t}</h3><p>{d}</p></div>' for i, t, d in comps)
    body = f"""
{head('Comprendre · la carte', 'Découvrir la carte micro:bit', 'La micro:bit est un petit ordinateur programmable : elle reçoit des informations (entrées), exécute un programme et produit des effets visibles ou sonores (sorties).')}
<div class="sim" style="grid-template-columns:minmax(220px,320px) 1fr">{mx_board()}
<div><h2 style="margin-top:0">Essayez</h2><p>Appuyez sur A, puis sur B. Cliquez sur les petites cases pour composer votre propre motif. Au démarrage, le « programme » affiche un cœur.</p>
<p class="out" id="demoMsg" aria-live="polite">Au démarrage : le cœur s’affiche.</p><button class="btn alt small" id="demoClear" type="button">Effacer l’écran</button>
<p class="meta" style="margin-top:10px;font-size:.85rem">Cette maquette illustre la logique « entrée → programme → sortie ». Pour programmer vraiment, utilisez <a href="makecode.html">MakeCode</a>.</p></div></div>
<h2>Ce que contient la carte</h2>
<div class="grid">{cards}</div>
<h2>V1 ou V2 : comment les reconnaître ?</h2>
<div class="cols"><div class="card"><h3 style="margin-top:0">Ce qui est commun</h3><p>Boutons, écran de 25 LED, accéléromètre, boussole, température, lumière et radio. Tous les défis marqués « V1 et V2 » fonctionnent sur les deux.</p></div>
<div class="card"><h3 style="margin-top:0">Ce qui distingue la V2</h3><p>Un logo doré <b>tactile</b> en haut, un <b>microphone</b> (petit trou et LED à côté du logo) et un <b>haut-parleur</b> au dos. La V2 est nécessaire pour les défis 25 (logo), 27 (son) et recommandée pour le 31 (IA).</p></div></div>
<div class="notice o"><p><b>Sécurité :</b> ne branchez jamais un moteur ou un appareil puissant directement sur les broches ; utilisez une carte d’extension prévue pour cela. Coupez l’alimentation avant de câbler.</p></div>
<h2>Voir la carte en vidéo</h2>
<div class="grid two">{video('u2u7UJSRuko', 'Présentation de la micro:bit', 'page « Premiers pas »')}{video('lH1Gu20qpHA', 'Faire connaissance avec la micro:bit', 'projet « Meet your micro:bit », introduction')}</div>
<p>Pour aller plus loin : {src_link('intro')} · {src_link('meet')}</p>
"""
    write("carte", layout("carte", "Découvrir la carte", body, [("Comprendre", None), ("Découvrir la carte", None)]))


# ------------------------------------------------------------------ Pensée informatique C1 → C3
def p_pensee():
    gestes = [
        ("Décomposer", "Découper un problème en petites étapes que l’on sait résoudre.", "Ranger la classe : d’abord les livres, puis les crayons, puis les chaises.", "Construire une pyramide de gobelets étage par étage.", "Un projet de station météo : mesurer, afficher, relever, représenter."),
        ("Repérer des régularités", "Voir ce qui se répète, ce qui se ressemble, ce qui suit une règle.", "Prolonger un collier rouge-rouge-bleu.", "Une chorégraphie où trois gestes reviennent.", "Remplacer dix blocs identiques par « répéter 10 fois »."),
        ("Abstraire et représenter", "Garder l’essentiel et le représenter par des symboles.", "Représenter un trajet par des flèches.", "Coder une image en 0 et 1.", "Une variable « score » : une boîte nommée dont seul le contenu compte."),
        ("Écrire un algorithme", "Donner une suite d’instructions précises, sans ambiguïté, qui marche à tous les coups.", "Dicter le parcours à un camarade.", "Programmer le robot humain.", "Trier une pile de crêpes ; programmer un dé."),
        ("Tester et corriger", "Vérifier, trouver l’erreur (le « bug »), la corriger, retester.", "Le camarade n’arrive pas au trésor : quelle flèche est fausse ?", "Déboguer un programme de gobelets.", "Le programme qui bugue (défi 30), démarche PRIMM."),
    ]
    gtab = "".join(f"<tr><th>{g}</th><td>{d}</td><td>{c1}</td><td>{c2}</td><td>{c3}</td></tr>" for g, d, c1, c2, c3 in gestes)
    disc = [
        ("Mathématiques", "Repérage et déplacements, motifs et suites, programmes de calcul, programmes de construction, données, hasard", "debranche/parcours-code.html", "Le parcours codé"),
        ("Français", "Consignes précises, textes procéduraux, vocabulaire (algorithme, instruction, condition), oral argumenté", "debranche/sequences-images.html", "Remettre les étapes dans l’ordre"),
        ("Sciences et technologie", "Objets techniques, capteurs, mesures, démarche d’investigation, chaîne entrée → traitement → sortie", "labos.html", "Les laboratoires"),
        ("EPS", "Parcours, orientation, chorégraphies, mesures de durée et de mouvements", "debranche/danse-boucles.html", "La danse des boucles"),
        ("Arts et musique", "Motifs, pixels, rythmes, phrases musicales, création", "debranche/pixels-codes.html", "Les images en 0 et 1"),
        ("Géographie", "Plans, orientation, points cardinaux, itinéraires", "debranche/plus-court-chemin.html", "Le plus court chemin"),
        ("EMC et éducation aux médias", "Données personnelles, fonctionnement de l’IA, esprit critique face aux technologies", "debranche/ia-a-la-main.html", "Entraîner une IA à la main"),
        ("Langues vivantes", "Consignes en anglais, ressources de la Fondation micro:bit en anglais", "ressources.html", "Ressources en anglais"),
    ]
    dtab = "".join(f'<tr><th>{a}</th><td>{b}</td><td><a href="{u}">{t}</a></td></tr>' for a, b, u, t in disc)
    c1 = [d for d in DEBRANCHE if "C1" in d["cycles"]]
    c1links = ", ".join(f'<a href="debranche/{d["slug"]}.html">{E(d["titre"])}</a>' for d in c1)
    body = f"""
{head('Comprendre · cycles 1, 2 et 3', 'La pensée informatique, de la maternelle à la 6e', 'Pourquoi l’enseigner, ce que disent les programmes, comment la faire vivre dans toutes les disciplines, avec ou sans écran. Cette page sert à l’enseignant qui se forme et au formateur qui anime.')}
<div class="notice g"><p><b>En bref.</b> La pensée informatique, c’est apprendre à résoudre un problème de façon si précise qu’une machine pourrait exécuter la solution. Elle commence dès la maternelle avec les motifs et les déplacements, se construit au cycle 2 avec le codage de déplacements et le robot humain, et devient au cycle 3 un domaine du programme de mathématiques. La carte micro:bit n’est qu’un outil parmi d’autres : la moitié du travail se fait sans écran.</p></div>
<nav class="card" aria-label="Sommaire"><b>Sur cette page :</b> <a href="#definir">Définir</a> · <a href="#gestes">Les cinq gestes</a> · <a href="#programmes">Les programmes</a> · <a href="#progression">Progression C1 → C3</a> · <a href="#pourquoi">Pourquoi ?</a> · <a href="#disciplines">Disciplines</a> · <a href="#modalites">Débranché, robot, écran</a> · <a href="#idees">Idées reçues</a> · <a href="#formateur">Côté formateur</a> · <a href="#ressources">Pour aller plus loin</a></nav>

<h2 id="definir">Définir les mots</h2>
<p>Le programme de mathématiques du cycle 3 (2025) présente la pensée informatique comme « une attitude intellectuelle et un ensemble de compétences » utiles pour comprendre le monde numérique, y compris l’intelligence artificielle. Elle relève de l’algorithmique, de la logique et de la résolution de problèmes, et se travaille avec ou sans machine.</p>
<div class="tablewrap"><table>
<tr><th>Mot</th><th>Ce que cela veut dire</th><th>Exemple en classe</th></tr>
<tr><td><b>Algorithme</b></td><td>Une suite finie d’instructions précises qui résout un problème. Il existe sans ordinateur.</td><td>Une recette, le trajet dicté au robot humain.</td></tr>
<tr><td><b>Langage</b></td><td>Un ensemble de symboles et de règles partagés pour écrire l’algorithme.</td><td>Les flèches du parcours, les blocs MakeCode.</td></tr>
<tr><td><b>Programme</b></td><td>L’algorithme écrit dans un langage qu’une machine sait exécuter.</td><td>Les blocs envoyés sur la carte.</td></tr>
<tr><td><b>Bug et débogage</b></td><td>Une erreur dans le programme ; la démarche pour la trouver et la corriger.</td><td>Le robot ne s’arrête pas sur la bonne case : quelle instruction est fausse ?</td></tr>
<tr><td><b>Pensée algorithmique</b></td><td>La part de la pensée informatique qui consiste à concevoir des algorithmes.</td><td>Trouver une méthode qui marche pour toutes les piles de crêpes.</td></tr>
</table></div>
<p>Voir aussi le <a href="glossaire.html">glossaire complet</a>.</p>

<h2 id="gestes">Les cinq gestes de la pensée informatique, cycle par cycle</h2>
<p>Ces gestes, décrits par la recherche en didactique de l’informatique, sont à la portée des élèves dès la maternelle s’ils sont travaillés avec des objets et le corps.</p>
<div class="tablewrap"><table><tr><th>Geste</th><th>Définition</th><th>Cycle 1</th><th>Cycle 2</th><th>Cycle 3</th></tr>{gtab}</table></div>

<h2 id="programmes">Ce que disent les programmes</h2>
<div class="frise">
<div><h3>Cycle 1 · maternelle</h3>
<p>Le programme de mathématiques (BO du 31 octobre 2024, en vigueur depuis 2025) contient un domaine « <b>se familiariser avec les motifs organisés</b> » : reproduire, prolonger et décrire des motifs visuels, sonores ou corporels, et verbaliser la règle de prolongement. Les motifs répétitifs (AABAAB) sont travaillés d’abord ; les motifs évolutifs (AB, AAB, AAAB) à partir de cinq ans.</p>
<p>Le repérage dans l’espace, les jeux de construction et les déplacements préparent le codage de déplacements. Le programme de maternelle consolidé (BO n° 19 du 7 mai 2026) s’applique en 2026-2027.</p>
<p><b>Activités :</b> {c1links}.</p></div>
<div><h3>Cycle 2 · CP, CE1, CE2</h3>
<p>Le programme de mathématiques (BO du 31 octobre 2024) travaille le <b>repérage dans l’espace</b> et la résolution de problèmes : c’est le cadre pour décrire, <b>coder et décoder des déplacements</b> sur quadrillage, puis avec un robot ou un logiciel adapté.</p>
<p>En « Questionner le monde » (programme 2020 en CE1-CE2, nouveau programme de sciences et technologie au CP depuis 2026), les élèves observent des objets simples et leur fonctionnement.</p>
<p><b>Activités :</b> <a href="debranche/robot-humain.html">robot humain</a>, <a href="debranche/parcours-code.html">parcours codé</a>, <a href="debranche/danse-boucles.html">danse des boucles</a>, <a href="{defi_url(1)}.html">défi 1</a>, <a href="{defi_url(3)}.html">défi 3</a>.</p></div>
<div><h3>Cycle 3 · CM1, CM2, 6e</h3>
<p>Le programme de mathématiques (BO n° 16 du 17 avril 2025) contient un domaine « <b>Initiation à la pensée informatique</b> », avec ou sans machine :</p>
<ul><li><b>CM1</b> : coder des déplacements dans des espaces plus larges (quartier, ville), programmer un robot si l’école en a, suites évolutives avec un logiciel par blocs ou un tableur, programmes de calcul et de construction.</li>
<li><b>CM2</b> : mêmes activités avec des programmes plus longs.</li>
<li><b>6e</b> : instructions, séquences, entrées, sorties et répétitions, avec un robot ou un logiciel par blocs.</li></ul>
<p>En sciences et technologie, l’étude des objets techniques complète ce travail (voir <a href="programmes.html">le tableau par classe</a>).</p></div>
</div>
<p class="meta" style="font-size:.9rem">Textes : {src_link('math2')} · {src_link('math3pdf')} · {src_link('bo26')} · {src_link('edc1')}. Lisez toujours le texte en vigueur pour votre classe : <a href="programmes.html">tableau des programmes 2026-2027 et 2027-2028</a>.</p>

<h2 id="progression">Une progression de la maternelle à la 6e</h2>
<div class="tablewrap"><table>
<tr><th>Notion</th><th>Cycle 1</th><th>Cycle 2</th><th>Cycle 3</th></tr>
<tr><td><b>Séquence</b> (l’ordre compte)</td><td>Remettre des images dans l’ordre, dicter un trajet</td><td>Robot humain, programmes de flèches</td><td>Programmes de calcul et de construction, blocs</td></tr>
<tr><td><b>Répétition</b> (boucle)</td><td>Motifs répétitifs, comptines</td><td>Danse des boucles, « × 3 » dans un trajet</td><td>« répéter n fois », boucles imbriquées</td></tr>
<tr><td><b>Condition</b></td><td>Jeux à règle « si… alors »</td><td>Jacques a dit… si, tri d’objets</td><td>« si… alors… sinon » avec un capteur</td></tr>
<tr><td><b>Événement</b></td><td>Réagir à un signal (sifflet, couleur)</td><td>Bouton A → une action</td><td>Plusieurs événements, radio</td></tr>
<tr><td><b>Codage de l’information</b></td><td>Symboles, pictogrammes</td><td>Images en 0 et 1, messages codés</td><td>Binaire, compression, messages radio</td></tr>
<tr><td><b>Variable</b></td><td>—</td><td>Compter des points avec des jetons</td><td>La boîte « score », compteurs, minuteries</td></tr>
<tr><td><b>Débogage</b></td><td>« Le robot s’est trompé : pourquoi ? »</td><td>Trouver la carte fausse</td><td>PRIMM, programme qui bugue</td></tr>
<tr><td><b>Données et IA</b></td><td>Trier, classer</td><td>Classer selon un critère</td><td>Entraîner une IA à la main, CreateAI</td></tr>
</table></div>

<h2 id="pourquoi">Pourquoi enseigner la pensée informatique ?</h2>
<div class="grid">
<div class="card"><div class="ico">🌍</div><h3 style="margin-top:0">Comprendre le monde numérique</h3><p>Les programmes font partie de la vie quotidienne. Comprendre comment ils fonctionnent, y compris l’IA, aide à devenir un citoyen éclairé et exigeant face aux technologies.</p></div>
<div class="card"><div class="ico">🧩</div><h3 style="margin-top:0">Résoudre des problèmes</h3><p>Programmer oblige à analyser, essayer, évaluer et créer. Il y a plusieurs solutions possibles : la démarche compte plus que le résultat.</p></div>
<div class="card"><div class="ico">💬</div><h3 style="margin-top:0">Maîtriser les langages</h3><p>Une machine n’interprète pas : il faut une consigne précise. Cela développe le langage oral et écrit, le vocabulaire et les langages mathématiques et scientifiques.</p></div>
<div class="card"><div class="ico">🐞</div><h3 style="margin-top:0">Changer le statut de l’erreur</h3><p>Le « bug » se voit tout de suite et se corrige : c’est le programme qui valide, pas l’enseignant. L’erreur devient une étape normale, sans sentiment de sanction.</p></div>
<div class="card"><div class="ico">🤝</div><h3 style="margin-top:0">Coopérer</h3><p>Rôles tournants (programmeur, robot, vérificateur), projets d’équipe, explication à un pair : la programmation se pratique à plusieurs.</p></div>
<div class="card"><div class="ico">⚖</div><h3 style="margin-top:0">Ouvrir les sciences à tous</h3><p>Imaginer, construire et programmer donne le goût des sciences aux filles comme aux garçons, et une approche concrète redonne confiance à des élèves en difficulté.</p></div>
</div>

<h2 id="disciplines">Dans quelles disciplines ?</h2>
<p>La pensée informatique n’est pas une matière de plus : elle se travaille à l’intérieur des disciplines existantes.</p>
<div class="tablewrap"><table><tr><th>Discipline</th><th>Ce que l’on travaille</th><th>Une activité pour commencer</th></tr>{dtab}</table></div>

<h2 id="modalites">Débranché, robot, écran : trois modalités complémentaires</h2>
<div class="grid">
<div class="card"><h3 style="margin-top:0">✋ Débranché</h3><p>Sans écran : le corps, des objets, du papier. Idéal pour découvrir une notion sans être « ébloui » par l’écran, et indispensable en maternelle. <a href="debranche.html">Voir les {len(DEBRANCHE)} activités</a>.</p></div>
<div class="card"><h3 style="margin-top:0">🤖 Objets tangibles</h3><p>Robots de sol, cartes programmables : l’effet du programme est visible dans le monde réel, l’erreur aussi. La micro:bit, du CE1 à la 6e.</p></div>
<div class="card"><h3 style="margin-top:0">💻 Écran</h3><p>Logiciels par blocs (ScratchJr, Scratch, MakeCode, Vittascience) : pour écrire des programmes plus longs et les tester vite, avec un simulateur.</p></div>
</div>
<div class="notice"><p><b>Peu de matériel ?</b> Organisez trois ateliers tournants : un atelier débranché, un atelier simulateur, un atelier avec les cartes. Tous les groupes n’ont pas besoin d’outils numériques en même temps.</p></div>

<h2 id="idees">Idées reçues et réponses</h2>
<details><summary>« Je ne suis pas informaticien, je ne saurai pas faire. »</summary><p>Les activités du cycle 1 au cycle 3 ne demandent aucune connaissance technique préalable. Commencez par le débranché, puis le <a href="debuter.html">parcours débutant</a> : 1 h 30 suffit pour mener une première séance. Les solutions de tous les défis sont fournies.</p></details>
<details><summary>« Je n’ai pas de matériel. »</summary><p>La moitié des activités se fait sans écran. Le simulateur MakeCode fonctionne sur n’importe quel ordinateur sans carte. Une carte pour deux ou trois élèves suffit.</p></details>
<details><summary>« Des écrans en maternelle ? »</summary><p>Non : au cycle 1, tout passe par le corps, les objets et le langage (motifs, parcours, jeux à règle). Un robot de sol peut venir en prolongement.</p></details>
<details><summary>« C’est du temps pris sur les fondamentaux. »</summary><p>Au contraire : coder un déplacement, c’est du repérage ; écrire une consigne précise, c’est du français ; un programme de calcul, ce sont des mathématiques. Le cycle 3 l’inscrit dans le programme de mathématiques.</p></details>
<details><summary>« Coder, c’est apprendre un langage informatique. »</summary><p>Non : l’objectif est de raisonner (décomposer, généraliser, vérifier). Le langage (flèches, blocs) n’est qu’un moyen et change d’un outil à l’autre.</p></details>

<h2 id="formateur">Côté formateur : expliquer la pensée informatique aux enseignants</h2>
<div class="cols">
<div class="card"><h3 style="margin-top:0">Messages clés à faire passer</h3><ol>
<li>La pensée informatique est dans les programmes, du cycle 1 (motifs organisés) au cycle 3 (domaine de mathématiques).</li>
<li>Elle se travaille d’abord sans écran ; le matériel vient ensuite.</li>
<li>Elle sert les disciplines (mathématiques, français, sciences, EPS) au lieu de les concurrencer.</li>
<li>Le but est de faire raisonner et verbaliser, pas de faire « coder pour coder ».</li>
<li>L’erreur (bug) est une ressource : on la cherche, on l’explique, on la corrige.</li></ol></div>
<div class="card"><h3 style="margin-top:0">Une intervention type de 3 h</h3><ol>
<li><b>Accroche (20 min)</b> : « Pourquoi programmer ? » en nuage de mots, puis la vidéo « Un algorithme, qu’est-ce que c’est ? ».</li>
<li><b>Vivre une activité débranchée (40 min)</b> : <a href="debranche/crepier-psychorigide.html">le crêpier psychorigide</a> ou <a href="debranche/gobelets.html">les gobelets</a>, les enseignants en position d’élèves.</li>
<li><b>Apport (30 min)</b> : définitions, programmes C1 → C3, progression (cette page).</li>
<li><b>Prise en main (45 min)</b> : <a href="debuter.html">parcours débutant</a>, défis 1, 3 et 10.</li>
<li><b>Atelier (35 min)</b> : <a href="formateurs.html#atelier">« codage dans ma discipline »</a>, en groupes.</li>
<li><b>Mutualisation (10 min)</b> : chacun repart avec une séance préparée (<a href="preparer.html">configurateur</a>).</li></ol></div>
</div>
<p>Supports : {src_link('algo_intro')} · <a href="formateurs.html">Espace formateurs</a> (formats de stage de 2 h à 2 jours, atelier, documents).</p>
<div class="grid two">{video('hG9Jty7P6Es', 'Un algorithme, qu’est-ce que c’est ?', 'vidéo d’accroche utilisée dans les formations', 'Ressource vidéo')}</div>

<h2 id="ressources">Pour aller plus loin</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">Textes et ressources officielles</h3><ul><li>{src_link('math3pdf')}</li><li>{src_link('edmath')}</li><li>{src_link('edc1')}</li><li>{src_link('c3')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Se former</h3><ul><li>{src_link('lamap')}</li><li>{src_link('classcode')}</li><li>{src_link('algo_intro')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Activités débranchées</h3><ul><li>{src_link('unplugged')}</li><li>{src_link('quinson')}</li><li>{src_link('gobelets')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Pour les élèves</h3><ul><li>{src_link('castor')}</li><li>{src_link('algorea')}</li><li>{src_link('scratchjr')}</li></ul></div>
</div>
"""
    write("pensee-informatique", layout("pensee-informatique", "La pensée informatique du cycle 1 au cycle 3", body, [("Comprendre", None), ("Pensée informatique", None)],
                                        "Pourquoi et comment enseigner la pensée informatique de la maternelle à la 6e : programmes, progression, disciplines, activités débranchées, côté formateur."))


# ------------------------------------------------------------------ Programmes
def p_programmes():
    body = f"""
{head('Comprendre · cadre institutionnel', 'Ce que disent les programmes', 'Les programmes fixent les savoirs à construire. La carte micro:bit est un outil possible, jamais une obligation. Plusieurs programmes changent en 2026 et 2027 : voici lequel s’applique dans votre classe.')}
<h2>Année 2026-2027</h2>
<div class="tablewrap"><table>
<tr><th>Classe</th><th>Sciences et technologie / Questionner le monde</th><th>Mathématiques (dont pensée informatique)</th></tr>
<tr><td>Maternelle</td><td>Programme de maternelle consolidé (BO n° 19 du 7 mai 2026)</td><td>BO du 31 octobre 2024 : motifs organisés</td></tr>
<tr><td>CP</td><td><b>Nouveau programme</b>, BO n° 24 du 11 juin 2026</td><td>BO du 31 octobre 2024</td></tr>
<tr><td>CE1, CE2</td><td>Questionner le monde, programme de 2020</td><td>BO du 31 octobre 2024</td></tr>
<tr><td>CM1</td><td><b>Nouveau programme</b>, BO n° 24 du 11 juin 2026</td><td>BO n° 16 du 17 avril 2025 : initiation à la pensée informatique</td></tr>
<tr><td>CM2, 6e</td><td>Sciences et technologie, programme de 2023</td><td>BO n° 16 du 17 avril 2025</td></tr>
</table></div>
<h2>Année 2027-2028</h2>
<p>Le nouveau programme de sciences et technologie (BO du 11 juin 2026) s’étend au CE1, au CE2, au CM2 et à la 6e. Les programmes de mathématiques ne changent pas.</p>
<h2>Où se trouve la programmation dans les textes ?</h2>
<div class="cols">
<div class="card"><h3 style="margin-top:0">Mathématiques</h3><p>Cycle 1 : motifs organisés, repérage. Cycle 2 : repérage dans l’espace, codage de déplacements. Cycle 3 : domaine « Initiation à la pensée informatique » détaillé pour le CM1, le CM2 et la 6e, avec ou sans machine.</p><p><a href="pensee-informatique.html#programmes">Le détail par cycle →</a></p></div>
<div class="card"><h3 style="margin-top:0">Sciences et technologie</h3><p>Objets techniques, fonctionnement, mesures et démarche d’investigation : les capteurs de la carte (lumière, température, mouvement) s’y prêtent bien. Consultez la partie « objets » du texte de votre classe.</p></div>
</div>
<h2>Une progression possible du CP à la 6e</h2>
<div class="grid">
<a class="card" href="defis.html?niveau=CP"><div class="ico">✧</div><h3 style="margin-top:0">CP · observer et ordonner</h3><p>Manipuler des flèches, reproduire un motif. Démonstration collective de la carte.</p></a>
<a class="card" href="defis.html?niveau=CE1"><div class="ico">ABC</div><h3 style="margin-top:0">CE1 · commander</h3><p>Associer un bouton à un effet.</p></a>
<a class="card" href="defis.html?niveau=CE2"><div class="ico">♥</div><h3 style="margin-top:0">CE2 · enchaîner et répéter</h3><p>Créer une animation, expliquer une séquence.</p></a>
<a class="card" href="defis.html?niveau=CM1"><div class="ico">°C</div><h3 style="margin-top:0">CM1 · mesurer et tester</h3><p>Comparer des mesures, prévoir une réaction.</p></a>
<a class="card" href="defis.html?niveau=CM2"><div class="ico">▦</div><h3 style="margin-top:0">CM2 · modifier et concevoir</h3><p>Variable, seuil, condition.</p></a>
<a class="card" href="defis.html?niveau=6e"><div class="ico">⌂</div><h3 style="margin-top:0">6e · transférer et argumenter</h3><p>Instructions, répétitions, projet collectif.</p></a>
</div>
<p><b>Textes :</b> {src_link('bo26')} · {src_link('bo23')} · {src_link('math2')} · {src_link('math3')} · {src_link('c2')} · {src_link('c3')} · {src_link('edmath')}</p>
"""
    write("programmes", layout("programmes", "Ce que disent les programmes", body, [("Comprendre", None), ("Programmes", None)]))


# ------------------------------------------------------------------ Didactique
NOTIONS = [
    ("affichage", "Affichage", "Représenter une information sur l’écran de 25 LED.", "Dessiner un motif sur un quadrillage 5 × 5.", "Faire comparer case par case le papier et l’écran.", "L’élève explique la correspondance entre son dessin et l’écran."),
    ("séquence", "Séquence", "Une suite d’instructions exécutées dans un ordre défini.", "Mélanger des cartes-instructions et observer le résultat.", "Faire prévoir le résultat avant d’exécuter.", "L’élève explique pourquoi l’ordre change le résultat."),
    ("événement", "Événement", "Un signal (bouton, secousse, message) qui déclenche une action.", "Observer la carte sans appuyer, puis en appuyant sur A.", "Comparer « au démarrage » et « lorsque A est pressé ».", "L’élève distingue le déclencheur et l’action."),
    ("boucle", "Boucle", "Une structure qui répète des instructions.", "Frapper trois fois dans les mains puis lever les bras.", "Faire entourer uniquement les actions répétées.", "L’élève précise ce qui est répété et combien de fois."),
    ("condition", "Condition", "Une question vraie ou fausse qui choisit l’action.", "Si la carte penche à gauche, montrer une flèche gauche.", "Tester un cas vrai, un cas faux et la valeur limite.", "L’élève justifie quelle branche est exécutée."),
    ("variable", "Variable", "Une donnée mémorisée dont la valeur peut changer.", "Déposer des jetons dans une boîte nommée « score ».", "Faire noter la valeur après chaque instruction.", "L’élève prévoit la valeur après plusieurs actions."),
    ("mesure", "Mesure (capteur)", "Un composant qui transforme une grandeur physique en nombre.", "Placer la carte à l’ombre puis à la lumière.", "Distinguer ce que mesure le capteur et ce que décide le programme.", "L’élève identifie la donnée mesurée et son unité (ou son absence)."),
    ("hasard", "Hasard", "Un résultat qu’on ne connaît pas avant le tirage.", "Lancer un dé en bois et un dé programmé.", "Comparer des séries et dire qu’un résultat peut se répéter.", "L’élève décrit les issues possibles et relève des effectifs."),
    ("communication", "Communication", "Échanger un message entre un émetteur et un récepteur.", "Messages codés avec une table de correspondance.", "Faire échouer un message sans convention commune.", "L’élève nomme émetteur, récepteur, message et canal."),
    ("débogage", "Débogage", "Une démarche pour trouver et corriger une erreur.", "Un programme qui réagit au mauvais bouton.", "Faire formuler une hypothèse, modifier un bloc, retester.", "L’élève explique la cause de l’erreur et vérifie la correction."),
    ("ia", "Intelligence artificielle", "Un programme qui apprend à partir d’exemples (données).", "Classer des cartes-images à partir d’exemples.", "Montrer qu’avec de mauvais exemples, le modèle se trompe.", "L’élève relie une erreur de l’IA à ses données d’entraînement."),
]


def p_didactique():
    cards = "".join(
        f'<div class="card" id="{i}"><h3 style="margin-top:0">{t}</h3><p>{d}</p><p><b>Situation :</b> {s}</p><p><b>Geste professionnel :</b> {g}</p><p><b>Observable :</b> {o}</p>'
        f'<a href="defis.html?notion={E(t.split(" (")[0])}">Défis sur cette notion →</a></div>' for i, t, d, s, g, o in NOTIONS)
    body = f"""
{head('Comprendre · didactique', 'Enseigner l’algorithmique', 'Une activité réussie ne garantit pas que l’élève a compris. Voici les notions, les obstacles et les démarches pour faire apprendre, et pas seulement faire coder.')}
<h2>Du concret à l’abstrait</h2>
<div class="chain"><span class="tag">1. Manipuler</span><span class="arrow">→</span><span class="tag">2. Verbaliser</span><span class="arrow">→</span><span class="tag">3. Représenter</span><span class="arrow">→</span><span class="tag">4. Programmer</span><span class="arrow">→</span><span class="tag">5. Transférer</span></div>
<p>Ce chemin n’est pas figé : faites revenir les élèves au dessin ou à la manipulation dès que le programme devient difficile à comprendre.</p>
<h2>Les notions, une par une</h2>
<div class="grid two">{cards}</div>
<h2>PRIMM : lire avant d’écrire</h2>
<p>Cette démarche, proposée par Sue Sentance et ses collègues, structure la lecture et la modification d’un programme. Adaptez-la à l’âge des élèves.</p>
<ol class="steps"><li><b>Prédire</b> : que va faire ce programme ?</li><li><b>Exécuter</b> : testons notre idée.</li><li><b>Investiguer</b> : quel bloc explique le résultat ?</li><li><b>Modifier</b> : changeons un seul élément.</li><li><b>Créer</b> : construisons une nouvelle solution.</li></ol>
<p>{src_link('primm')} · Exemples : <a href="{defi_url(30)}.html">défi 30</a>, <a href="debranche/programme-papier.html">le programme mystère sur papier</a>.</p>
<h2>Choisir la démarche</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">Enseignement explicite</h3><p>Montrer comment lire un bloc, puis faire pratiquer avec un guidage de moins en moins présent.</p></div>
<div class="card"><h3 style="margin-top:0">Investigation</h3><p>Hypothèse, protocole, mesures, conclusion. Voir <a href="labos.html">les laboratoires</a>.</p></div>
<div class="card"><h3 style="margin-top:0">Résolution de problèmes</h3><p>Donner le résultat attendu, laisser chercher, proposer des indices progressifs.</p></div>
<div class="card"><h3 style="margin-top:0">Projet</h3><p>Partir d’un besoin, imaginer plusieurs solutions, prototyper, tester. Voir <a href="projets.html">les projets</a>.</p></div>
</div>
<h2>Différencier sans baisser les objectifs</h2>
<p>Blocs préassemblés, pictogrammes, fiche de vocabulaire, explication orale acceptée. Un élève manipule pendant qu’un autre lit la consigne, puis les rôles tournent. Pour aller plus loin : retirer les aides et ajouter une contrainte. Ne réservez pas la programmation aux élèves déjà à l’aise.</p>
<h2>Vérifier sa compréhension</h2>
<div class="quiz card" data-why="Le résultat technique est correct, mais il faut encore vérifier la compréhension (explication, prédiction, transfert)."><p><b>Un programme fonctionne après avoir été recopié. Que peut-on affirmer ?</b></p><div class="actions"><button class="btn alt" type="button">L’élève a compris tous les blocs.</button><button class="btn alt" type="button" data-ok>Le résultat est correct ; il reste à vérifier la compréhension.</button></div><p class="fb" aria-live="polite"></p></div>
<div class="quiz card" data-why="La lumière est un niveau relatif de 0 à 255, sans unité." style="margin-top:12px"><p><b>Le capteur de lumière indique 150. Quelle est l’unité ?</b></p><div class="actions"><button class="btn alt" type="button" data-ok>Aucune : niveau relatif de 0 à 255.</button><button class="btn alt" type="button">150 lux.</button></div><p class="fb" aria-live="polite"></p></div>
<div class="quiz card" data-why="L’élève apprend en formulant son hypothèse et en retestant lui-même." style="margin-top:12px"><p><b>Un élève a trouvé une erreur. Que faire ?</b></p><div class="actions"><button class="btn alt" type="button">La corriger à sa place pour gagner du temps.</button><button class="btn alt" type="button" data-ok>Lui faire expliquer son hypothèse, puis retester.</button></div><p class="fb" aria-live="polite"></p></div>
"""
    write("didactique", layout("didactique", "Enseigner l’algorithmique", body, [("Comprendre", None), ("Didactique", None)]))


# ------------------------------------------------------------------ Glossaire
def p_glossaire():
    mots = [
        ("Accéléromètre", "Capteur qui mesure les mouvements et l’inclinaison de la carte."),
        ("Algorithme", "Suite finie d’instructions précises qui résout un problème. Il peut exister sans ordinateur."),
        ("Binaire", "Façon d’écrire les nombres avec seulement 0 et 1. Les ordinateurs codent tout ainsi."),
        ("Bloc", "Instruction de MakeCode représentée par une pièce de puzzle colorée."),
        ("Boucle", "Structure qui répète des instructions : « répéter n fois », « toujours »."),
        ("Bug (bogue)", "Erreur dans un programme. Le mot viendrait d’un insecte trouvé dans un ordinateur en 1947."),
        ("Capteur", "Composant qui transforme une grandeur physique (lumière, température, mouvement) en nombre."),
        ("Code", "Algorithme traduit dans un langage de programmation."),
        ("Condition", "Question dont la réponse est vraie ou fausse, qui décide de l’action (« si… alors… sinon »)."),
        ("Débogage", "Démarche pour trouver et corriger un bug : hypothèse, modification, nouveau test."),
        ("Débranché", "Activité d’informatique sans ordinateur, avec le corps ou des objets."),
        ("Entrée / sortie", "Ce que la carte reçoit (bouton, capteur) / ce qu’elle produit (affichage, son)."),
        ("Événement", "Signal qui déclenche une partie du programme (appui sur A, secousse, message reçu)."),
        ("Fichier .hex", "Fichier du programme, prêt à être copié sur la carte."),
        ("Instruction", "Ordre élémentaire que la machine sait exécuter."),
        ("Intelligence artificielle (IA)", "Programmes capables d’effectuer des tâches comme reconnaître un geste ; beaucoup apprennent à partir d’exemples."),
        ("Langage de programmation", "Ensemble de symboles et de règles pour écrire des programmes (blocs, Python…)."),
        ("MakeCode", "Éditeur gratuit de Microsoft pour programmer la micro:bit par blocs, avec simulateur."),
        ("Motif organisé", "Suite d’éléments qui suit une règle (répétitive ou évolutive). Notion du cycle 1."),
        ("Programme", "Algorithme écrit dans un langage que la machine exécute."),
        ("Seuil", "Valeur limite choisie pour décider (« si lumière < seuil »)."),
        ("Simulateur", "Carte virtuelle à l’écran qui exécute le programme sans matériel."),
        ("Variable", "Boîte nommée qui mémorise une valeur pouvant changer (score, nombre de pas)."),
    ]
    rows = "".join(f'<tr id="{E(m.lower())}"><th>{m}</th><td>{d}</td></tr>' for m, d in mots)
    body = f"""{head('Comprendre · vocabulaire', 'Glossaire', 'Les mots de la pensée informatique et de la micro:bit, expliqués simplement. Utilisable comme trace écrite.')}
<div class="tablewrap"><table><tr><th>Mot</th><th>Définition</th></tr>{rows}</table></div>"""
    write("glossaire", layout("glossaire", "Glossaire", body, [("Comprendre", None), ("Glossaire", None)]))


# ------------------------------------------------------------------ Listes
def p_debranche():
    def card(a):
        text = f"{a['titre']} {a['notion']} {a['disc']} {a['objectif']}"
        return (f'<a class="card" data-item data-card-id="deb-{a["slug"]}" data-cycle="{" ".join(a["cycles"])}" data-text="{E(text)}" href="debranche/{a["slug"]}.html">'
                f'<div class="ico">{a["ico"]}</div><div class="meta">{E(a["niveaux"])} · {E(a["duree"])}</div><h3 style="margin:.2em 0 .4em">{E(a["titre"])}</h3>'
                f'<p>{E(a["objectif"])}</p>{"".join(f"<span class=tag>{c}</span>" for c in a["cycles"])}<span class="tag g">{E(a["notion"])}</span></a>')
    body = f"""{head('Activités · sans écran', 'Activités débranchées, du cycle 1 au cycle 3', 'Faire vivre les notions d’informatique avec le corps, des objets et du papier, avant (ou à la place) de l’écran. Chaque activité a une <b>fiche élève imprimable</b> (fiche atelier en maternelle) et une <b>fiche professeur</b> : déroulé minuté, attendus, erreurs fréquentes, critères de réussite, trace écrite.')}
<div class="notice"><p><b>Pourquoi commencer sans écran ?</b> Les élèves construisent la notion (séquence, boucle, condition, variable) sans être captés par l’aspect visuel de l’ordinateur. C’est aussi la solution quand le matériel manque. <a href="pensee-informatique.html#modalites">En savoir plus</a>.</p></div>
<div class="filters" data-filter-for="debList"><select data-key="cycle" aria-label="Cycle"><option value="">Tous les cycles</option><option value="C1">Cycle 1 (maternelle)</option><option value="C2">Cycle 2</option><option value="C3">Cycle 3</option></select>
<input data-key="text" type="search" placeholder="Rechercher (boucle, tri, IA…)" aria-label="Rechercher"><button class="btn alt small" type="button" data-reset>Tout afficher</button></div>
<p class="count"></p>
<div class="grid" id="debList">{''.join(card(a) for a in DEBRANCHE)}</div>
<h2>Une séquence débranchée en quatre séances (cycle 2 et début de cycle 3)</h2>
<ol class="steps"><li><b>Le robot humain</b> : un élève programme, un autre exécute ; on compare trajet prévu et trajet réalisé.</li><li><b>Les gobelets</b> : inventer un langage commun et écrire une suite de symboles.</li><li><b>Les répétitions</b> : repérer une suite identique et l’écrire « répéter n fois ».</li><li><b>Du papier à la carte</b> : représenter un motif lumineux, puis le programmer et justifier la correspondance.</li></ol>
<p>Ressources : {src_link('gobelets')} · {src_link('lamap')} · {src_link('unplugged')} · {src_link('quinson')}</p>"""
    write("debranche", layout("debranche", "Activités débranchées", body, [("Activités", None), ("Débranché", None)]))


def p_defis():
    notions = sorted({d["notion"] for d in DEFIS})
    discs = sorted({d["disc"] for d in DEFIS})
    opt = lambda l: "".join(f'<option value="{E(x)}">{E(x)}</option>' for x in l)
    body = f"""{head('Activités · avec la carte', f'Les {len(DEFIS)} défis micro:bit', 'Chaque défi a une <b>fiche élève imprimable</b> pour travailler en autonomie (boîte à outils MakeCode, étapes, zones à remplir, auto-évaluation), une <b>fiche professeur</b> (déroulé minuté, attendus, corrigé, erreurs fréquentes, trace écrite) et sa solution en blocs MakeCode. Les cinq défis marqués ★ sont parfaits pour débuter.')}
<div class="filters" data-filter-for="defiList">
<select data-key="niveau" aria-label="Niveau"><option value="">Tous les niveaux</option>{opt(['CP','CE1','CE2','CM1','CM2','6e'])}</select>
<select data-key="notion" aria-label="Notion"><option value="">Toutes les notions</option>{opt(notions)}</select>
<select data-key="disc" aria-label="Discipline"><option value="">Toutes les disciplines</option>{opt(discs)}</select>
<input data-key="text" type="search" placeholder="Rechercher" aria-label="Rechercher"><button class="btn alt small" type="button" data-reset>Réinitialiser</button></div>
<p class="count"></p>
<div class="grid" id="defiList">{''.join(defi_card(d, '') for d in DEFIS)}</div>
<div class="notice"><p><b>Comment est donnée la solution ?</b> Chaque fiche affiche les blocs MakeCode (rendus par le moteur officiel) et le code correspondant. Pour l’ouvrir dans MakeCode : <i>Nouveau projet → onglet JavaScript → coller → revenir à Blocs</i>.</p></div>"""
    write("defis", layout("defis", "Les défis micro:bit", body, [("Activités", None), ("Défis", None)]))


def p_labos():
    cards = "".join(f'<a class="card" data-card-id="labo-{l["slug"]}" href="labos/{l["slug"]}.html"><div class="ico">{l["ico"]}</div><h3 style="margin-top:0">{E(l["titre"])}</h3><p>{E(l["question"])}</p>{"<span class=tag>Simulation</span>" if l["sim"] else ""}</a>' for l in LABOS)
    body = f"""{head('Activités · investigation', 'Laboratoires', 'Chaque laboratoire part d’une question, propose une simulation pour comprendre le principe, puis un protocole pour une vraie expérience avec la carte. Les simulations n’enregistrent aucune donnée.')}
<div class="grid">{cards}</div>
<div class="notice o"><p><b>À retenir :</b> les valeurs de lumière et de son sont relatives (0 à 255), la température est celle du processeur. Ces limites sont une occasion de discuter de la fiabilité d’une mesure.</p></div>"""
    write("labos", layout("labos", "Laboratoires", body, [("Activités", None), ("Laboratoires", None)]))


def p_projets():
    cards = "".join(f'<a class="card" data-card-id="projet-{p["slug"]}" href="projets/{p["slug"]}.html"><div class="ico">{p["ico"]}</div><div class="meta">{E(p["niveaux"])} · {E(p["seances"])}</div><h3 style="margin:.2em 0 .4em">{E(p["titre"])}</h3><p>{E(p["question"])}</p></a>' for p in PROJETS)
    body = f"""{head('Activités · démarche de projet', 'Projets de classe', 'Un projet ne commence pas par le programme mais par un besoin. Les élèves imaginent plusieurs solutions, réalisent un prototype et vérifient qu’il répond au problème.')}
<div class="grid">{cards}</div>"""
    write("projets", layout("projets", "Projets de classe", body, [("Activités", None), ("Projets", None)]))


def p_parcours():
    out = []
    for p in PARCOURS:
        steps = []
        if p.get("debranche"):
            a = DEB[p["debranche"]]
            steps.append(f'<a class="btn alt small" href="debranche/{a["slug"]}.html">✋ {E(a["titre"])}</a>')
        for n in p["defis"]:
            steps.append(f'<a class="btn alt small" href="{defi_url(n)}.html">▦ Défi {n:02d} · {E(DEFI[n]["titre"])}</a>')
        if p.get("labo"):
            steps.append(f'<a class="btn alt small" href="labos/{p["labo"]}.html">°C Labo · {E(LABO[p["labo"]]["titre"])}</a>')
        if p.get("projet"):
            steps.append(f'<a class="btn small" href="projets/{p["projet"]}.html">⌂ Projet · {E(PROJ[p["projet"]]["titre"])}</a>')
        out.append(f'<div class="card" id="{p["id"]}" style="margin:12px 0"><h3 style="margin-top:0">{p["ico"]} {E(p["titre"])}</h3><div class="chain">{"<span class=arrow>→</span>".join(steps)}</div></div>')
    body = f"""{head('Activités · séquences', 'Parcours thématiques', 'Les mêmes thèmes reviennent dans les activités débranchées, les défis, les laboratoires et les projets. Ces parcours les enchaînent pour construire une séquence de 4 à 6 séances.')}
<div class="chain" style="margin:10px 0 18px"><span class="tag">1. Débranché : comprendre la notion</span><span class="arrow">→</span><span class="tag">2. Défi : programmer (1 séance)</span><span class="arrow">→</span><span class="tag">3. Laboratoire : mesurer, comparer</span><span class="arrow">→</span><span class="tag">4. Projet : répondre à un besoin</span></div>
{''.join(out)}"""
    write("parcours", layout("parcours", "Parcours thématiques", body, [("Activités", None), ("Parcours", None)]))


# ------------------------------------------------------------------ Préparer
def p_makecode():
    code1 = """basic.showIcon(IconNames.Heart)
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
})"""
    from build import code_block
    body = f"""{head('Préparer · outil', 'Premiers pas dans MakeCode', 'MakeCode est l’éditeur gratuit pour programmer la carte avec des blocs. Il fonctionne dans un navigateur, sans compte, et contient un simulateur : on peut tout essayer sans matériel.')}
<div class="grid two">{video('BJOQOfhjEKU', 'Coder son premier projet', 'guide de codage « Faire connaissance avec la micro:bit »')}{video('PI0L19vbhtc', 'Coder le compteur de pas', 'guide de codage du projet « compteur de pas »')}</div>
<h2>1. Créer un premier programme (15 min)</h2>
<ol class="steps">
<li>Ouvrez <a href="https://makecode.microbit.org/#lang=fr" target="_blank" rel="noopener">MakeCode ↗</a>. Si l’interface est en anglais : roue dentée ⚙ → Language → Français.</li>
<li>Cliquez sur <b>Nouveau projet</b> et donnez un nom explicite (« coeur-CE2 »).</li>
<li>Repérez les trois zones : le <b>simulateur</b> à gauche, les <b>catégories de blocs</b> au milieu, l’<b>espace de programmation</b> à droite.</li>
<li>Dans <b>Base</b>, prenez « montrer l’icône » et placez-le dans « au démarrage ». Choisissez le cœur. Le simulateur l’affiche aussitôt.</li>
<li>Dans <b>Entrées</b>, ajoutez « lorsque le bouton A est pressé » et placez dedans « montrer l’icône » avec un sourire. Cliquez sur A dans le simulateur.</li>
</ol>
<p>Voici le résultat attendu :</p>
{code_block('mc1', code1)}
<h2>2. Lire l’algorithme</h2>
<div class="algo"><ol><li>Au démarrage : montrer un cœur.</li><li>Lorsque le bouton A est pressé : montrer un sourire.</li></ol></div>
<p>Le cœur apparaît dès que le programme démarre. Le sourire n’apparaît que lorsque l’événement « bouton A » se produit.</p>
<h2>3. Transférer sur la carte</h2>
<ol class="steps">
<li>Reliez la carte à l’ordinateur avec un câble USB <b>de données</b> (certains câbles ne servent qu’à charger).</li>
<li>Sous Chrome ou Edge : cliquez sur les « … » à côté de Télécharger → <b>Connecter l’appareil</b>, puis <b>Télécharger</b>. Le programme est envoyé directement (WebUSB).</li>
<li>Sinon : <b>Télécharger</b> enregistre un fichier .hex ; copiez-le sur le lecteur <b>MICROBIT</b> comme sur une clé USB. La LED jaune clignote pendant la copie.</li>
<li>Débranchez, ajoutez le bloc piles : le programme reste sur la carte.</li>
</ol>
<h2>4. Toute la classe dans MakeCode avec micro:bit classroom</h2>
<p>{src_link('classroom')} permet de lancer une séance : les élèves rejoignent avec un code, sans compte, et l’enseignant récupère leurs programmes. Tutoriel : {src_link('bordeaux')}.</p>
<div class="grid two">{video('g06omb8NRkI', 'Créer et gérer sa classe avec micro:bit classroom', 'tutoriel en français', 'Académie de Bordeaux')}</div>
<h2>Si ça ne marche pas</h2>
<p>Voir la page <a href="depannage.html">Dépannage</a> : carte non reconnue, rien ne s’affiche, son absent, boussole, tablette.</p>
<p>Aller plus loin : {src_link('guide')} · {src_link('lessons')} · {src_link('vitta')}</p>"""
    write("makecode", layout("makecode", "Premiers pas dans MakeCode", body, [("Préparer", None), ("MakeCode", None)]))


def p_materiel():
    body = f"""{head('Préparer · équipement', 'Matériel et installation', 'Ce qu’il faut pour une classe, comment reconnaître les versions, quels ordinateurs et tablettes, et comment ranger le matériel.')}
<h2>Pour une classe de 24 élèves</h2>
<div class="tablewrap"><table><tr><th>Élément</th><th>Quantité conseillée</th><th>À savoir</th></tr>
<tr><td>Cartes micro:bit (V2 de préférence)</td><td>8 à 12 (une pour 2 ou 3 élèves)</td><td>La V2 ajoute le son, le micro et le logo tactile.</td></tr>
<tr><td>Câbles USB <b>de données</b></td><td>Un par carte</td><td>Micro-USB. Un câble « charge seule » ne permet pas de transférer.</td></tr>
<tr><td>Boîtiers 2 piles AAA</td><td>Un par carte + piles de rechange</td><td>Pour utiliser la carte loin de l’ordinateur (EPS, maquettes).</td></tr>
<tr><td>Ordinateurs</td><td>Un pour 2 ou 3 élèves</td><td>Navigateur récent ; Chrome ou Edge pour le transfert direct.</td></tr>
<tr><td>Accessoires (facultatif)</td><td>Selon les projets</td><td>Écouteurs à pinces (son sur V1), capteur d’humidité, carte d’extension robot.</td></tr>
</table></div>
<h2>Ordinateurs, tablettes, réseau</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">Ordinateurs</h3><p>MakeCode fonctionne en ligne dans le navigateur. Le transfert direct (WebUSB) marche sous Chrome et Edge ; sinon, on copie le fichier .hex sur le lecteur MICROBIT.</p></div>
<div class="card"><h3 style="margin-top:0">Tablettes</h3><p>L’application micro:bit (iPad, Android) permet de programmer et d’envoyer le programme en Bluetooth après appairage. Testez l’appairage avant la séance : c’est l’étape la plus délicate.</p></div>
<div class="card"><h3 style="margin-top:0">Réseau de l’école</h3><p>Vérifiez que makecode.microbit.org n’est pas filtré. Une fois la page chargée, l’éditeur continue de fonctionner si la connexion coupe.</p></div>
<div class="card"><h3 style="margin-top:0">Mise à jour de la carte</h3><p>Si le transfert direct échoue sur une vieille carte, mettez à jour son micrologiciel (firmware) en suivant le guide de la Fondation.</p></div>
</div>
<h2>Kits et cartes d’extension</h2>
<p>Certaines écoles disposent de kits qui ajoutent des capteurs ou des moteurs à la micro:bit (par exemple les kits EDU:BIT et REKA:BIT présentés dans la formation sciences et technologie C2-C3). Ils se programment dans MakeCode en ajoutant leur <b>extension</b> (bouton « Extensions » dans la liste des blocs, puis recherche du nom du kit). Commencez toujours par les exemples fournis par le fabricant.</p>
<h2>Organisation et rangement</h2>
<ul><li>Numérotez cartes, câbles et boîtiers : un même numéro par poste.</li><li>Une boîte par groupe : carte, câble, boîtier, fiche du défi.</li><li>En fin de séance : enlever les piles des boîtiers si la carte reste rangée longtemps, compter le matériel.</li><li>Prévoyez un programme de secours déjà chargé (le cœur) pour vérifier qu’une carte fonctionne.</li></ul>
<p>Voir aussi : <a href="carte.html">les composants de la carte</a> · <a href="depannage.html">dépannage</a> · {src_link('teach')}</p>"""
    write("materiel", layout("materiel", "Matériel et installation", body, [("Préparer", None), ("Matériel", None)]))


def p_depannage():
    faq = [
        ("La carte n’apparaît pas sur l’ordinateur", "Changez de câble : beaucoup de câbles ne font que charger. Essayez un autre port USB. La LED jaune au dos doit s’allumer."),
        ("« Télécharger » ne fait rien ou affiche une erreur", "Utilisez Chrome ou Edge et « Connecter l’appareil ». Sinon, enregistrez le fichier .hex et copiez-le sur le lecteur MICROBIT. Sur une vieille carte, mettez à jour le micrologiciel."),
        ("Le programme marche dans le simulateur mais pas sur la carte", "Vérifiez que le transfert est terminé (la LED jaune a fini de clignoter), puis appuyez sur le bouton reset au dos. Débranchez et rebranchez."),
        ("Rien ne s’affiche sur la carte", "Le programme commence peut-être par un événement (bouton, secousse) : appuyez sur A. Vérifiez les piles si la carte n’est plus branchée."),
        ("Le texte défile trop vite", "C’est normal pour les textes longs : préférez un mot court ou une icône."),
        ("Pas de son", "Le haut-parleur n’existe que sur la V2. Sur une V1, branchez des écouteurs entre la broche 0 et GND."),
        ("Le niveau sonore ne change pas", "Le microphone n’existe que sur la V2 : vérifiez la version de la carte (logo doré tactile)."),
        ("La carte affiche « TILT TO FILL SCREEN »", "C’est l’étalonnage de la boussole : inclinez la carte dans tous les sens jusqu’à allumer toutes les LED."),
        ("Deux groupes reçoivent les messages radio l’un de l’autre", "Donnez un numéro de groupe radio différent à chaque binôme (bloc « radio définir groupe »)."),
        ("La tablette ne trouve pas la carte", "Refaites l’appairage Bluetooth en suivant l’application micro:bit : maintenir A et B, appuyer sur reset, puis suivre le motif affiché."),
        ("L’aperçu des blocs ne s’affiche pas sur ce site", "Le réseau bloque peut-être makecode.microbit.org. Le code reste disponible : copiez-le dans MakeCode."),
    ]
    items = "".join(f'<details><summary>{q}</summary><p>{r}</p></details>' for q, r in faq)
    body = f"""{head('Préparer · aide', 'Dépannage', 'Les problèmes les plus fréquents et leur solution. Testez toujours le matériel et un programme très simple avant la séance.')}
{items}
<div class="notice"><p><b>La règle d’or :</b> avant la classe, chargez le programme du cœur (défi 1) sur chaque carte. Si le cœur s’affiche, la carte, le câble et le transfert fonctionnent.</p></div>"""
    write("depannage", layout("depannage", "Dépannage", body, [("Préparer", None), ("Dépannage", None)]))


def p_preparer():
    body = f"""{head('Préparer · ma classe', 'Préparer ma séance', 'Organiser la classe, puis rédiger sa préparation avec le configurateur : vos réponses sont enregistrées automatiquement dans ce navigateur. Vous pouvez les exporter, les imprimer ou les effacer.')}
<h2>Organiser la classe</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">Avant</h3><p>Vérifiez cartes et câbles, chargez un programme de secours, testez l’accès à MakeCode. Préparez une fiche par groupe.</p></div>
<div class="card"><h3 style="margin-top:0">Pendant</h3><p>Une carte pour deux ou trois élèves. Rôles tournants : programmeur, testeur, rapporteur. Chacun doit manipuler et expliquer.</p></div>
<div class="card"><h3 style="margin-top:0">Peu de matériel</h3><p>Trois ateliers tournants : débranché, simulateur, carte réelle.</p></div>
<div class="card"><h3 style="margin-top:0">Besoins particuliers</h3><p>Consigne illustrée, blocs partiellement assemblés, durée adaptée, restitution orale.</p></div>
</div>
<div class="notice o prof"><p><b>Projeter en classe :</b> le bouton « Vue enseignant / Vue élève » en haut de page masque les guides et les solutions.</p></div>
<h2>Mon configurateur de séance</h2>
<form id="plan" class="form card" onsubmit="return false">
<div class="cols"><div><label for="p1">Titre de la séance</label><input id="p1" name="titre"></div>
<div><label for="p2">Classe</label><select id="p2" name="classe"><option>PS</option><option>MS</option><option>GS</option><option>CP</option><option>CE1</option><option>CE2</option><option>CM1</option><option>CM2</option><option>6e</option></select></div></div>
<div class="cols"><div><label for="p3">Durée</label><input id="p3" name="duree" placeholder="45 min"></div><div><label for="p4">Lien au programme</label><input id="p4" name="programme"></div></div>
<label for="p5">Objectif d’apprentissage</label><textarea id="p5" name="objectif"></textarea>
<label for="p6">Situation de départ</label><textarea id="p6" name="situation"></textarea>
<label for="p7">Matériel et organisation</label><textarea id="p7" name="materiel"></textarea>
<label for="p8">Déroulé et consignes</label><textarea id="p8" name="deroule"></textarea>
<label for="p9">Obstacle prévu et différenciation</label><textarea id="p9" name="obstacle"></textarea>
<label for="p10">Évaluation et trace écrite</label><textarea id="p10" name="evaluation"></textarea>
<label for="p11">Transfert</label><textarea id="p11" name="transfert"></textarea>
<p class="meta" id="planSaved" aria-live="polite" style="font-size:.85rem;color:var(--teal)"></p>
<div class="actions"><button class="btn" type="button" id="planTxt">Exporter (.txt)</button><button class="btn alt" type="button" id="planPrint">Imprimer</button><button class="btn alt" type="button" id="planClear">Effacer</button></div>
</form>"""
    write("preparer", layout("preparer", "Préparer ma séance", body, [("Préparer", None), ("Ma séance", None)]))


def p_evaluer():
    body = f"""{head('Préparer · évaluation', 'Évaluer les apprentissages', 'Un programme qui fonctionne est une production. Une explication, une prédiction et un transfert renseignent sur la compréhension.')}
<h2>Grille d’observation formative</h2>
<div class="tablewrap"><table><tr><th>Dimension</th><th>Avec aide</th><th>En cours</th><th>Autonome</th><th>Transfert</th></tr>
<tr><td>Comprendre</td><td>Reconnaît un bloc avec aide</td><td>Décrit une action</td><td>Explique la relation bloc / effet</td><td>Réutilise la notion</td></tr>
<tr><td>Programmer</td><td>Reproduit un modèle</td><td>Complète des blocs</td><td>Modifie et justifie</td><td>Conçoit un programme</td></tr>
<tr><td>Tester</td><td>Suit une démonstration</td><td>Teste avec un protocole</td><td>Choisit des cas de test</td><td>Améliore et valide</td></tr>
<tr><td>Raisonner</td><td>Décrit un essai</td><td>Émet une hypothèse</td><td>Justifie le résultat</td><td>Compare des solutions</td></tr>
<tr><td>Communiquer</td><td>Montre un résultat</td><td>Reformule la consigne</td><td>Explique une démarche</td><td>Argumente un choix</td></tr>
<tr><td>Coopérer</td><td>Accepte un rôle</td><td>Accomplit un rôle</td><td>Fait tourner les rôles</td><td>Aide sans faire à la place</td></tr></table></div>
<p class="meta" style="font-size:.85rem">Outil proposé, ni référentiel officiel ni grille de notation obligatoire.</p>
<h2>Trois questions de sortie</h2><ol><li>Que devait faire votre objet ?</li><li>Quel bloc ou quelle instruction produit le résultat ?</li><li>Que faudrait-il changer pour un problème un peu différent ?</li></ol>
<h2>Une trace écrite utile</h2><p>Un dessin de l’objet, une phrase sur le rôle du capteur, l’algorithme en mots ou en blocs, un exemple de test. Faites distinguer ce que l’on a observé de ce que l’on en déduit. Le <a href="glossaire.html">glossaire</a> peut servir de trace collective.</p>
<h2>Vérifier sa préparation</h2>
<ul class="check"><li>☐ J’ai identifié un apprentissage précis.</li><li>☐ Je connais le programme applicable à ma classe.</li><li>☐ J’ai testé le matériel et le programme.</li><li>☐ J’ai prévu un temps de verbalisation.</li><li>☐ J’ai anticipé une difficulté et une aide.</li><li>☐ J’ai défini un critère de réussite et un transfert.</li></ul>"""
    write("evaluer", layout("evaluer", "Évaluer", body, [("Préparer", None), ("Évaluer", None)]))


def p_formateurs():
    body = f"""{head('Préparer · formateurs', 'Espace formateurs', 'Pour animer une formation sur la pensée informatique et la micro:bit : formats de stage, atelier clé en main, argumentaire et documents.')}
<div class="notice g"><p><b>L’argumentaire complet</b> (définitions, programmes C1 → C3, bénéfices, disciplines, idées reçues, intervention type de 3 h) est sur la page <a href="pensee-informatique.html#formateur">Pensée informatique</a>.</p></div>
<h2>Formats de formation</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">2 heures</h3><p>Découvrir les notions et réaliser deux défis simples.</p><p class="meta">20 min programmes · 25 min débranché · 45 min prise en main · 30 min analyse et préparation.</p></div>
<div class="card"><h3 style="margin-top:0">Demi-journée</h3><p>Tester des défis et identifier les obstacles des élèves.</p><p class="meta">30 min programmes · 45 min débranché · 75 min défis · 30 min analyse · 30 min préparation.</p></div>
<div class="card"><h3 style="margin-top:0">Une journée</h3><p>Explorer les capteurs et construire une séance.</p><p class="meta">1 h programmes et didactique · 1 h prise en main · 2 h laboratoires · 1 h préparation · 1 h mutualisation.</p></div>
<div class="card"><h3 style="margin-top:0">Deux journées</h3><p>Construire et tester une séquence complète.</p><p class="meta">J1 : cadre, débranché, prise en main, défis, laboratoires, bilan. J2 : retour, évaluation, projets, conception, présentation, mutualisation.</p></div>
</div>
<h2 id="atelier">Atelier clé en main : « codage, algorithmique et programmation dans ma discipline »</h2>
<p><b>Durée :</b> 1 h 30 à 2 h, en groupes de 3 ou 4. <b>Objectifs :</b> identifier la place de l’algorithmique dans les programmes, la relier à sa discipline, concevoir une activité.</p>
<ol class="steps"><li><b>Réflexion (20 min)</b> : quelle place dans les programmes de ma discipline ? Quels objectifs (raisonnement, abstraction, modélisation, créativité) ? Quelles compétences du socle ? Quelles activités pour mon niveau ?</li>
<li><b>Conception (45 min)</b> : chaque groupe conçoit une séance ou un projet en précisant titre, cycle et niveau, disciplines, objectifs, compétences, déroulé et matériel, modalité (débranché, ScratchJr, micro:bit, robot), type de tâche, critères d’évaluation.</li>
<li><b>Mutualisation (20 min)</b> : 5 minutes de présentation par groupe.</li></ol>
<p><b>Pistes :</b> écrire l’algorithme d’un tri ou d’une recette, coder une danse ; faire bouger un personnage selon un algorithme ; robot ou micro:bit pour un défi de déplacement ou de mesure ; projets croisés (maths et technologie, sciences et technologie, EMI et langues).</p>
<h2>Conseils d’animation</h2>
<ul><li>Faites vivre une activité débranchée aux stagiaires en position d’élèves avant tout apport.</li><li>Montrez une erreur volontaire et la démarche de débogage.</li><li>Chaque stagiaire repart avec une séance préparée et testée (<a href="preparer.html">configurateur</a>).</li><li>Invitez les stagiaires à noter leurs idées dans « Mes notes » : elles restent sur leur appareil.</li></ul>
<h2>Documents de formation</h2>
<div class="grid two">
<div class="card"><h3 style="margin-top:0">Diaporamas</h3><ul><li>{src_link('algo_intro')}</li><li>{src_link('formation')}</li><li>{src_link('plus')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Programmes de stage</h3><ul><li>{src_link('pfp')}</li><li>{src_link('canevas')}</li><li>{src_link('folder1')}</li><li>{src_link('folder2')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Séquences et fiches</h3><ul><li>{src_link('gobelets')}</li><li>{src_link('cm')}</li><li>{src_link('escape')}</li><li>{src_link('primabord')}</li><li>{src_link('bank40')}</li><li>{src_link('bank')}</li></ul></div>
<div class="card"><h3 style="margin-top:0">Pour approfondir</h3><ul><li>{src_link('lamap')}</li><li>{src_link('classcode')}</li><li>{src_link('thesis')}</li><li>{src_link('folder3')}</li></ul></div>
</div>"""
    write("formateurs", layout("formateurs", "Espace formateurs", body, [("Préparer", None), ("Formateurs", None)]))


# ------------------------------------------------------------------ Ressources
def p_videos():
    body = f"""{head('Ressources · vidéos', 'Vidéos', 'Des vidéos courtes pour voir la carte et MakeCode en action avant d’essayer. Elles ne se chargent qu’au clic, sans cookie. Si une vidéo est en anglais, activez les sous-titres en français dans le lecteur.')}
<h2>Découvrir la carte</h2><div class="grid two">{video('u2u7UJSRuko', 'Présentation de la micro:bit', 'page « Premiers pas »')}{video('lH1Gu20qpHA', 'Faire connaissance avec la micro:bit', 'introduction du premier projet')}</div>
<h2>Programmer dans MakeCode</h2><div class="grid two">{video('BJOQOfhjEKU', 'Coder son premier projet', 'guide de codage pas à pas')}{video('g06omb8NRkI', 'micro:bit classroom', 'créer et gérer sa classe MakeCode', 'Académie de Bordeaux')}</div>
<h2>Un projet complet : le compteur de pas</h2><div class="grid two">{video('uAWc5a3PO7k', 'Compteur de pas : ce que l’on va faire', 'introduction')}{video('PI0L19vbhtc', 'Compteur de pas : le code', 'guide de codage')}</div>
<h2>Pensée algorithmique</h2><div class="grid two">{video('hG9Jty7P6Es', 'Un algorithme, qu’est-ce que c’est ?', 'vidéo d’accroche utilisée dans les formations', 'Ressource vidéo')}</div>
<h2>Autres vidéos</h2><ul><li>{src_link('library')} : chaque projet a une vidéo d’introduction et une vidéo de codage.</li><li>{src_link('c3', 'Éduscol – « Regards sur les programmes » de sciences et technologie')}</li><li>{src_link('edmath', 'Éduscol – « Regards sur le programme » de mathématiques du cycle 3')}</li></ul>"""
    write("videos", layout("videos", "Vidéos", body, [("Ressources", None), ("Vidéos", None)]))


def p_ressources():
    groups = [
        ("Textes officiels", ["bo26", "bo23", "math2", "math3", "math3pdf", "c2", "c3", "edmath", "edc1"]),
        ("Séquences clés en main", ["gobelets", "primabord", "lamap", "lessons", "createai_lessons", "cm", "bank40", "bank"]),
        ("Outils", ["make", "classroom", "vitta", "createai", "scratchjr"]),
        ("Activités débranchées", ["unplugged", "quinson", "escape"]),
        ("Projets de la Fondation micro:bit", ["intro", "guide", "teach", "meet", "counter", "steps", "environment", "light", "library", "teachtools"]),
        ("Documents de formation", ["algo_intro", "formation", "plus", "pfp", "canevas", "folder1", "folder2", "folder3", "d1", "d2", "d3", "workshop", "pet"]),
        ("Se former, concours, recherche", ["classcode", "castor", "algorea", "primm", "thesis", "bordeaux"]),
    ]
    out = []
    for t, keys in groups:
        items = "".join(f'<li>{src_link(k)} <span class="tag">{E(SOURCES[k][2])}</span><br><span class="meta" style="font-size:.85rem">{E(SOURCES[k][3])}</span></li>' for k in keys)
        out.append(f'<div class="card"><h2 style="margin-top:0;font-size:1.3rem">{t}</h2><ul>{items}</ul></div>')
    body = f"""{head('Ressources · liens', 'Ressources et liens', 'Toutes les ressources citées dans le site, classées par usage. Les documents de formation sont partagés en lecture ; les ressources externes restent la propriété de leurs auteurs.')}
<div class="grid two">{''.join(out)}</div>"""
    write("ressources", layout("ressources", "Ressources et liens", body, [("Ressources", None), ("Liens", None)]))


def p_carnet():
    body = f"""{head('Mon espace', 'Mon carnet', 'Vos notes, vos favoris et les activités testées. Tout est enregistré uniquement dans ce navigateur, sur cet appareil : rien n’est envoyé. Pour changer d’appareil, exportez une sauvegarde puis importez-la.')}
<div class="filters"><input id="carnetSearch" type="search" placeholder="Rechercher dans mes notes" aria-label="Rechercher dans mes notes">
<button class="btn small" type="button" id="exportJson">Sauvegarder (.json)</button><button class="btn alt small" type="button" id="exportTxt">Exporter en texte (.txt)</button>
<label class="btn alt small" style="margin:0">Importer une sauvegarde<input type="file" id="importJson" accept=".json,application/json" hidden></label>
<button class="btn alt small" type="button" id="clearAll" style="color:#b42318">Effacer toutes mes notes</button></div>
<p class="count" id="carnetCount"></p>
<div id="carnet" aria-live="polite"></div>
<h2>Mes favoris</h2><ul id="favList"></ul>
<h2>Activités testées en classe</h2><div class="progress" id="doneProgress"><span style="width:0"></span></div><p id="doneTxt" class="meta"></p><ul id="doneList"></ul>
<div class="actions"><button class="btn alt small" type="button" id="clearLists">Vider favoris et activités testées</button></div>
<div class="notice"><p><b>Comment ajouter une note ?</b> Sur n’importe quelle page, cliquez sur le bouton jaune « ✎ Mes notes » en bas à droite. La note est rattachée à la page. Vous pouvez la modifier ou la supprimer depuis la page ou depuis ce carnet.</p>
<p><b>Attention :</b> vider les données de navigation du navigateur efface aussi les notes. Faites une sauvegarde de temps en temps.</p></div>"""
    write("carnet", layout("carnet", "Mon carnet", body, [("Mon carnet", None)], extra_attrs=f' data-total-defis="{len(DEFIS)}"'))


def build_all():
    for f in [p_index, p_debuter, p_carte, p_pensee, p_programmes, p_didactique, p_glossaire, p_debranche, p_defis, p_labos,
              p_projets, p_parcours, p_makecode, p_materiel, p_depannage, p_preparer, p_evaluer, p_formateurs, p_videos,
              p_ressources, p_carnet]:
        f()
