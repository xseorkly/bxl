# -*- coding: utf-8 -*-
"""Générateur du site fete-techno/. Lancer : python3 build.py (depuis ce dossier)."""
import os, html
from data import *

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
E = html.escape

NAV = [("index", "Accueil", ""), ("projets", "Les 6 projets", ""), ("edubit", "La carte EDU:BIT", ""),
       ("parcours", "Parcours du livre", ""), ("demarrer", "Démarrer", ""), ("organiser", "Organiser la fête", "")]


def page(name, title, body, root="", desc="", sub=False, color=None):
    links = "".join(
        f'<a href="{root}{k}.html"{" class=\"on\"" if (k == name or (sub and k == "projets")) else ""}>{E(t)}</a>'
        for k, t, _ in NAV)
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)} · Fête de la techno</title>
<meta name="description" content="{E(desc or 'Six projets EDU:BIT et micro:bit pour une fête de la science et de la technologie, avec fiches élève, fiches professeur et parcours de formation.')}">
<link rel="stylesheet" href="{root}assets/style.css">
</head>
<body data-root="{root}" data-page="{name}"{f' style="--c:{color}"' if color else ""}>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top"><div class="wrap bar">
<a class="brand" href="{root}index.html"><span class="logo" aria-hidden="true"></span>Fête de la techno</a>
<button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="nav">Menu</button>
<nav class="nav" id="nav" aria-label="Navigation principale">{links}</nav>
</div></header>
<main id="main">
{body}
</main>
<footer class="foot"><div class="wrap">
<p><a href="{root}../index.html">← Toutes les formations Bruxelles</a></p>
<p>EF2D Technologie Fehmi KLABI – Groupe EducFi AEFE</p>
</div></footer>
<script src="{root}assets/app.js"></script>
</body>
</html>
"""


def write(path, content):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)
    print("écrit", path)


def chips(mods, root=""):
    return "".join(f'<span class="chip m-{m}">{E(MOD_NOM[m])}</span>' for m in mods)


def yt(vid, titre):
    return (f'<div class="yt" data-id="{vid}" style="background-image:url(https://i.ytimg.com/vi/{vid}/hqdefault.jpg)">'
            f'<button type="button" aria-label="Lire la vidéo : {E(titre)}"><span>▶</span></button></div>')


def mc_url(code):
    return f"https://makecode.microbit.org/{code if code.startswith('_') else code}"


def card(p, root=""):
    return f"""<a class="pcard" href="{root}projets/{p['slug']}.html" style="--c:{p['couleur']}" data-mods="{' '.join(p['modules'])}">
<div class="thumb" style="background-image:url(https://i.ytimg.com/vi/{p['video']}/hqdefault.jpg)"><span class="num">{p['num']}</span></div>
<div class="pbody"><small>{E(p['niveau'])} · {E(p['duree'])}</small>
<h3>{p['emoji']} {E(p['titre'])}</h3><p>{E(p['accroche'])}</p>
<div class="chips">{chips([m for m in p['modules'] if m != 'microbit'])}</div>
<span class="go">Ouvrir le projet →</span></div></a>"""


# ------------------------------------------------------------------ accueil
def accueil():
    cards = "".join(card(p) for p in PROJETS[:3])
    body = f"""
<section class="hero"><div class="wrap hero-in">
<div><div class="k">Fête de la science &amp; de la technologie · cycle 3 et cycle 4</div>
<h1>Six objets intelligents à construire, programmer et présenter</h1>
<p class="lead">Un piège qui se referme tout seul, un lavabo qui chronomètre le lavage, une plante qui s'arrose elle-même… Six projets réalisés avec la carte <b>EDU:BIT</b> et le <b>micro:bit</b>, pensés pour être exposés le jour de la fête.</p>
<div class="btns"><a class="btn" href="projets.html">Voir les 6 projets</a><a class="btn alt" href="organiser.html">Organiser la fête</a></div></div>
<div class="stats"><div><b>6</b><span>projets avec vidéo et programme</span></div><div><b>10</b><span>modules EDU:BIT</span></div><div><b>11</b><span>chapitres du livre pour se former</span></div><div><b>2</b><span>fiches par projet : élève et professeur</span></div></div>
</div></section>

<section class="wrap sec">
<h2>Comment utiliser ce site</h2>
<div class="steps4">
<a href="edubit.html"><b>1</b><h3>Découvrir la carte</h3><p>Les dix modules de l'EDU:BIT : capteurs, voyants, moteurs.</p></a>
<a href="parcours.html"><b>2</b><h3>Se former pas à pas</h3><p>Les 11 chapitres du livre EDU:BIT, du « Bonjour, monde ! » à la radio.</p></a>
<a href="projets.html"><b>3</b><h3>Choisir un projet</h3><p>Fiche élève pour avancer en autonomie, fiche professeur pour les attendus.</p></a>
<a href="organiser.html"><b>4</b><h3>Exposer le jour J</h3><p>Calendrier sur 6 semaines, rôles, stand, grille d'évaluation.</p></a>
</div>
</section>

<section class="wrap sec">
<div class="head-row"><h2>Les projets</h2><a href="projets.html">Les 6 projets →</a></div>
<div class="pgrid">{cards}</div>
</section>

<section class="wrap sec">
<div class="split">
<div class="box">
<h2>La démarche, en une phrase</h2>
<p>Chaque projet part d'un <b>besoin réel</b> (hygiène, environnement, loisirs, apprentissage) et se lit avec la même grille : <b>acquérir</b> une information, la <b>traiter</b>, <b>communiquer</b> un état, <b>agir</b> sur le monde.</p>
<div class="chain"><span class="a">Acquérir</span><i>→</i><span class="t">Traiter</span><i>→</i><span class="c">Communiquer</span><i>→</i><span class="g">Agir</span></div>
</div>
<div class="box soft">
<h2>Sans EDU:BIT ?</h2>
<p>Les projets fonctionnent aussi avec un micro:bit seul et quelques composants (servomoteur, LEDs, buzzer). Le projet n° 6 n'utilise presque que la carte micro:bit.</p>
<p><a href="../microbit/index.html">Pour débuter avec le micro:bit : le site Micro:Lab →</a></p>
</div>
</div>
</section>
"""
    write("index.html", page("index", "Accueil", body))


# ------------------------------------------------------------------ liste projets
def liste():
    filt = "".join(f'<button type="button" data-f="{m[0]}">{E(m[1])}</button>' for m in MODULES if m[0] != "microbit")
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Les projets</div><h1>Six projets pour la fête</h1>
<p class="lead">Chaque projet a sa vidéo, son programme MakeCode, une fiche élève et une fiche professeur. Filtre par module pour trouver un projet qui utilise le matériel dont tu disposes.</p></div></section>
<section class="wrap sec">
<div class="filters" role="group" aria-label="Filtrer par module"><button type="button" data-f="" class="on">Tous</button>{filt}</div>
<div class="pgrid" id="pgrid">{''.join(card(p) for p in PROJETS)}</div>
<p class="empty" id="empty" hidden>Aucun projet n'utilise ce module.</p>
</section>
<section class="wrap sec">
<h2>Tableau de synthèse</h2>
<div class="tablewrap"><table class="syn"><thead><tr><th>Projet</th><th>Capteurs</th><th>Actionneurs et voyants</th><th>Notion phare</th><th>Niveau</th></tr></thead><tbody>
{''.join(f"<tr><td><a href='projets/{p['slug']}.html'>{p['emoji']} {E(p['titre'])}</a></td><td>{E(p['fonctions'][0][1])}</td><td>{E(p['fonctions'][3][1])}</td><td>{E(p['notions'][0])}</td><td>{E(p['niveau'])}</td></tr>" for p in PROJETS)}
</tbody></table></div>
</section>
"""
    write("projets.html", page("projets", "Les 6 projets", body))


# ------------------------------------------------------------------ fiche projet
def fiche(p, i):
    r = "../"
    prev = PROJETS[i - 1] if i > 0 else None
    nxt = PROJETS[i + 1] if i < len(PROJETS) - 1 else None
    chaps = "".join(
        f'<li><a href="{r}parcours.html#ch{c}">Chapitre {c} : {E([x for x in CHAPITRES if x[0] == c][0][1])}</a> <small>({E([x for x in CHAPITRES if x[0] == c][0][2])})</small></li>'
        for c in p["chapitres"])
    fonctions = "".join(
        f'<div class="fn f{k}"><b>{E(a)}</b><p>{E(b)}</p></div>' for k, (a, b) in enumerate(p["fonctions"]))
    url = mc_url(p["makecode"])
    body = f"""
<section class="phead" style="--c:{p['couleur']}"><div class="wrap">
<p class="crumb"><a href="{r}projets.html">Les projets</a> › Projet {p['num']}</p>
<div class="k">Projet {p['num']} · {E(p['niveau'])} · {E(p['duree'])}</div>
<h1>{p['emoji']} {E(p['titre'])}</h1>
<p class="lead">{E(p['accroche'])}</p>
<div class="chips">{chips(p['modules'])}</div>
</div></section>

<section class="wrap sec">
<div class="split v">
<div>{yt(p['video'], p['titre'])}<p class="cap">Le prototype en fonctionnement.</p></div>
<div class="box">
<h2>Le besoin</h2><p>{E(p['besoin'])}</p>
<h3>Le programme</h3>
<p>Le programme complet est partagé sur MakeCode. Tu peux l'ouvrir, le tester dans le simulateur et le modifier.</p>
<div class="btns"><a class="btn" href="{url}" target="_blank" rel="noopener">Ouvrir dans MakeCode ↗</a>
<button type="button" class="btn alt" data-sim="{p['makecode']}">Voir le simulateur</button></div>
<div class="sim" hidden></div>
</div>
</div>
</section>

<section class="wrap sec">
<h2>Comment ça marche : la chaîne d'information</h2>
<div class="fns">{fonctions}</div>
</section>

<section class="wrap sec">
<div class="tabs" role="tablist">
<button role="tab" aria-selected="true" data-tab="eleve">Fiche élève</button>
<button role="tab" aria-selected="false" data-tab="prof">Fiche professeur</button>
<button type="button" class="print" onclick="window.print()">Imprimer</button>
</div>

<div class="panel" data-panel="eleve">
<div class="sheet">
<div class="sheet-h"><div><small>Fiche élève · Projet {p['num']}</small><h2>{E(p['titre'])}</h2></div><div class="name">Nom : ……………………… Classe : ………</div></div>
<div class="mission"><b>Ta mission</b><p>{E(p['besoin'])} Construis et programme un prototype qui répond à ce besoin, puis présente-le le jour de la fête.</p></div>
<h3>Matériel</h3><div class="chips">{chips(p['modules'])}</div>
<h3>Étapes</h3>
<ol class="check" data-key="{p['slug']}">{''.join(f'<li><label><input type="checkbox"> <span>{E(e)}</span></label></li>' for e in p['etapes'])}</ol>
<h3>Ce que fait le programme, en français</h3>
<ol class="algo">{''.join(f'<li>{E(a)}</li>' for a in p['algo'])}</ol>
<h3>Défis bonus</h3>
<ul class="bonus">{''.join(f'<li>{E(d)}</li>' for d in p['defis'])}</ul>
<div class="selfcheck"><b>Avant de dire « j'ai fini »</b>
<ul><li>Mon prototype fonctionne trois fois de suite sans aide.</li><li>Je sais expliquer ce que détecte le capteur et ce que fait l'actionneur.</li><li>J'ai enregistré mon programme (fichier .hex ou lien MakeCode).</li><li>Je peux présenter mon projet en 2 minutes.</li></ul></div>
</div>
</div>

<div class="panel" data-panel="prof" hidden>
<div class="sheet prof">
<div class="sheet-h"><div><small>Fiche professeur · Projet {p['num']}</small><h2>{E(p['titre'])}</h2></div><div class="name">{E(p['niveau'])} · {E(p['duree'])}</div></div>
<div class="cols2">
<div><h3>Notions travaillées</h3><ul>{''.join(f'<li>{E(n)}</li>' for n in p['notions'])}</ul></div>
<div><h3>Pour s'y préparer : chapitres du livre</h3><ul>{chaps}</ul></div>
</div>
<h3>Attendus</h3>
<ul>
<li>L'élève décrit le besoin et la fonction de l'objet avec ses mots.</li>
<li>Il identifie, pour chaque composant, s'il acquiert, traite, communique ou agit.</li>
<li>Il produit un programme qui fonctionne et sait en expliquer chaque partie.</li>
<li>Il teste, repère un dysfonctionnement et propose une correction.</li>
<li>Il présente l'objet à un public non spécialiste.</li>
</ul>
<h3>Points de vigilance</h3>
<ul class="warn">{''.join(f'<li>{E(v)}</li>' for v in p['vigilance'])}</ul>
<h3>Différencier</h3>
<div class="cols2">
<div class="soft-box"><b>Pour aider</b><p>Donner le programme d'origine à ouvrir dans MakeCode et faire annoter chaque bloc, plutôt que de partir d'une page blanche.</p></div>
<div class="soft-box"><b>Pour aller plus loin</b><p>Faire réaliser un des défis bonus, ou demander une version en Python dans MakeCode.</p></div>
</div>
</div>
</div>
</section>

<section class="wrap sec">
<div class="box notes">
<h2>Mes notes sur ce projet</h2>
<p class="small">Enregistrées uniquement dans ce navigateur. Rien n'est envoyé.</p>
<textarea id="notes" data-key="{p['slug']}" rows="5" placeholder="Matériel à commander, groupe d'élèves, idées d'amélioration…"></textarea>
<div class="btns"><span class="saved" id="saved"></span><button type="button" class="btn alt small" id="clearNotes">Effacer mes notes</button></div>
</div>
</section>

<nav class="wrap pager" aria-label="Projets précédent et suivant">
{f'<a href="{prev["slug"]}.html">← {prev["emoji"]} {E(prev["titre"])}</a>' if prev else '<span></span>'}
{f'<a href="{nxt["slug"]}.html">{nxt["emoji"]} {E(nxt["titre"])} →</a>' if nxt else '<span></span>'}
</nav>
"""
    write(f"projets/{p['slug']}.html", page(p["slug"], p["titre"], body, root=r, desc=p["accroche"], sub=True, color=p["couleur"]))


# ------------------------------------------------------------------ edubit
def edubit():
    groups = {"Entrée": [], "Sortie": [], "Actionneur": [], "Cerveau": []}
    for m in MODULES:
        groups[m[2]].append(m)
    used = {m[0]: [p for p in PROJETS if m[0] in p["modules"]] for m in MODULES}
    lab = {"Entrée": "Entrées : ce qui capte", "Sortie": "Sorties : ce qui informe",
           "Actionneur": "Actionneurs : ce qui agit", "Cerveau": "Le cerveau"}
    out = ""
    for g, ms in groups.items():
        out += f'<h2 class="gh">{lab[g]}</h2><div class="mgrid">'
        for k, nom, role, typ, quoi, idee in ms:
            pr = "".join(f'<a href="projets/{p["slug"]}.html">{p["emoji"]} {E(p["titre"])}</a>' for p in used[k])
            out += f"""<article class="mod m-{k}"><div class="mh"><h3>{E(nom)}</h3><span class="tag">{E(typ)}</span></div>
<p>{E(quoi)}</p><p class="idee"><b>Idée :</b> {E(idee)}</p>{f'<div class="used"><small>Utilisé dans</small>{pr}</div>' if pr else ''}</article>"""
        out += "</div>"
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Le matériel</div><h1>La carte EDU:BIT</h1>
<p class="lead">Une carte d'extension conçue par Cytron pour le micro:bit. Ses modules sont précâblés : pas de fils, pas de plaque d'essai. On peut aussi les détacher (modules sécables) pour les placer dans une maquette.</p></div></section>
<section class="wrap sec">
<div class="split">
<div class="box"><h2>Pourquoi l'EDU:BIT pour une fête de la techno ?</h2>
<ul><li><b>Tout est sur la carte</b> : capteurs, voyants, moteurs. On passe tout de suite au projet.</li>
<li><b>Pas d'erreur de câblage</b> : on se concentre sur le besoin et le programme.</li>
<li><b>Modules sécables</b> : le capteur se place là où la maquette en a besoin.</li>
<li><b>Un livre complet</b> pour se former, chapitre par chapitre.</li></ul></div>
<div class="box soft"><h2>Le livre EDU:BIT en français</h2>
<p>Onze chapitres guidés, chacun autour d'un jeu et d'un défi pour la classe. Traduction française de la version 1.1.</p>
<div class="btns"><a class="btn" href="{PDF_LIVRE}" target="_blank" rel="noopener">Ouvrir le livre (PDF) ↗</a><a class="btn alt" href="parcours.html">Voir le parcours</a></div></div>
</div>
{out}
</section>
"""
    write("edubit.html", page("edubit", "La carte EDU:BIT", body))


# ------------------------------------------------------------------ parcours
def parcours():
    rows = ""
    for n, titre, module, notion, jeu, defi, mods in CHAPITRES:
        pr = [p for p in PROJETS if n in p["chapitres"]]
        prs = "".join(f'<a href="projets/{p["slug"]}.html">{p["emoji"]} {E(p["titre"])}</a>' for p in pr)
        rows += f"""<li id="ch{n}" class="ch"><div class="chn">{n if n != 'Bonus' else '★'}</div>
<div class="chb"><small>{'Chapitre ' + str(n) if n != 'Bonus' else 'Chapitre bonus'} · {E(module)}</small><h3>{E(titre)}</h3>
<p class="notion">{E(notion)}</p>
<div class="cols2"><p><b>On joue :</b> {E(jeu)}</p><p><b>Défi pour la classe :</b> {E(defi)}</p></div>
{f'<div class="used"><small>Prépare au projet</small>{prs}</div>' if prs else ''}
<label class="done"><input type="checkbox" data-ch="{n}"> Chapitre fait</label></div></li>"""
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Se former</div><h1>Le parcours du livre EDU:BIT</h1>
<p class="lead">Onze chapitres, chacun introduit un module et une notion de programmation à travers un jeu. Idéal pour se former soi-même, ou pour les premières séances avec les élèves avant de lancer les projets.</p>
<div class="btns"><a class="btn" href="{PDF_LIVRE}" target="_blank" rel="noopener">Ouvrir le livre (PDF) ↗</a></div>
<div class="progress"><div class="bar"><span id="pbar"></span></div><small id="ptxt"></small></div>
</div></section>
<section class="wrap sec"><ol class="chs">{rows}</ol>
<p class="small">Ta progression est enregistrée dans ce navigateur uniquement.</p></section>
"""
    write("parcours.html", page("parcours", "Parcours du livre", body))


# ------------------------------------------------------------------ démarrer
def demarrer():
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Préparer</div><h1>Démarrer avec MakeCode et l'EDU:BIT</h1>
<p class="lead">Ce qu'il faut faire une fois, avant la première séance, pour que tout fonctionne en classe.</p></div></section>
<section class="wrap sec">
<ol class="big-steps">
<li><h3>Ouvrir MakeCode</h3><p>Aller sur <a href="https://makecode.microbit.org/" target="_blank" rel="noopener">makecode.microbit.org</a> avec Chrome ou Edge, puis « Nouveau projet ». Rien à installer.</p></li>
<li><h3>Ajouter l'extension EDU:BIT</h3><p>Dans la boîte à outils : <b>Extensions</b>, chercher <b>edubit</b>, cliquer sur la carte EDU:BIT. De nouvelles catégories de blocs apparaissent (feux, servo, moteur, IR, RVB…). Les programmes des six projets l'incluent déjà. <a href="{EXTENSION}" target="_blank" rel="noopener">Page de l'extension ↗</a></p></li>
<li><h3>Brancher et allumer</h3><p>Insérer le micro:bit dans l'EDU:BIT, brancher le câble USB, mettre l'interrupteur sur <b>ON</b>. Pour les moteurs, utiliser l'alimentation de l'EDU:BIT : l'USB seul ne suffit pas.</p></li>
<li><h3>Téléverser (flasher) le programme</h3><p>Bouton <b>Télécharger</b> : le fichier .hex se copie sur le lecteur MICROBIT. La LED au dos clignote pendant le transfert, puis le programme démarre. Encore plus simple : roue dentée › « Appairer l'appareil » pour téléverser en un clic.</p></li>
<li><h3>Partager</h3><p>Bouton <b>Partager</b> › « Publier » : on obtient un lien que l'élève colle dans son compte rendu, ou que le professeur ouvre pour corriger.</p></li>
</ol>
</section>
<section class="wrap sec">
<h2>Quand ça ne marche pas</h2>
<div class="faq">
<details><summary>Rien ne se passe après le téléversement</summary><p>Vérifier l'interrupteur ON de l'EDU:BIT, puis appuyer sur RESET au dos du micro:bit. Recommencer le téléversement si la LED n'a pas clignoté.</p></details>
<details><summary>Le moteur ou le servo ne bouge pas, ou la carte redémarre</summary><p>Alimentation trop faible : brancher l'alimentation de l'EDU:BIT. Vérifier aussi le numéro du port (M1 ou M2, S1 à S3) dans le bloc.</p></details>
<details><summary>Le capteur IR détecte tout le temps, ou jamais</summary><p>Régler sa sensibilité avec le petit potentiomètre au dos du module, puis tester avec la main à différentes distances.</p></details>
<details><summary>Les blocs EDU:BIT ont disparu</summary><p>L'extension n'est pas chargée dans ce projet : la rajouter (étape 2). Les projets ouverts depuis un lien de partage la contiennent déjà.</p></details>
<details><summary>Le simulateur n'affiche pas les modules EDU:BIT</summary><p>Le simulateur ne représente pas tous les modules. Il sert à vérifier la logique ; le test final se fait toujours sur la vraie carte.</p></details>
</div>
<p><a href="../microbit/depannage.html">Plus de dépannage micro:bit sur Micro:Lab →</a></p>
</section>
"""
    write("demarrer.html", page("demarrer", "Démarrer", body))


# ------------------------------------------------------------------ organiser
def organiser():
    semaines = [
        ("Semaine 1", "Le besoin", "Présentation de la fête, constitution des équipes, choix d'un projet. Chaque équipe écrit le besoin et dessine une première idée."),
        ("Semaine 2", "Découvrir les modules", "Chapitres du livre utiles au projet (voir la fiche professeur). Chaque élève teste au moins un module."),
        ("Semaine 3", "Algorithme et premier essai", "Écrire le scénario en français, puis programmer la première fonction (détecter, puis agir)."),
        ("Semaine 4", "Programmer et tester", "Compléter le programme, tester, corriger. Noter les problèmes rencontrés et leurs solutions."),
        ("Semaine 5", "Maquette", "Construire l'habillage (carton, bois, impression 3D), fixer la carte et les modules, tester sur la maquette."),
        ("Semaine 6", "Préparer le stand", "Affiche, pitch de 2 minutes, répétition devant une autre équipe. Le jour J : démonstration au public."),
    ]
    sem = "".join(f'<li><small>{a}</small><h3>{b}</h3><p>{c}</p></li>' for a, b, c in semaines)
    roles = [("Chef de projet", "Tient le planning, répartit les tâches, vérifie la fiche « avant de dire j'ai fini »."),
             ("Programmeur", "Écrit et teste le programme, garde le lien MakeCode à jour."),
             ("Concepteur", "Imagine et construit la maquette, intègre la carte et les modules."),
             ("Communicant", "Prépare l'affiche et le pitch, accueille les visiteurs le jour J.")]
    rl = "".join(f'<div class="role"><h3>{a}</h3><p>{b}</p></div>' for a, b in roles)
    check = ["Une carte micro:bit + EDU:BIT par équipe, et une de réserve",
             "Piles ou alimentation pour les projets avec moteur",
             "Câbles USB et ordinateurs avec MakeCode accessible",
             "Lien MakeCode de chaque équipe enregistré",
             "Matériel de maquette : carton, colle chaude, attaches, bac pour l'eau",
             "Une affiche A3 par stand",
             "Une prise électrique et une table par stand",
             "Un planning de passage des visiteurs ou des classes",
             "Grille d'évaluation imprimée pour le jury"]
    ck = "".join(f'<li><label><input type="checkbox"> <span>{E(c)}</span></label></li>' for c in check)
    crit = [("Fonctionnement", "Le prototype ne fonctionne pas", "Il fonctionne avec de l'aide", "Il fonctionne seul", "Il fonctionne et a été amélioré"),
            ("Démarche", "Pas de trace du besoin", "Besoin écrit", "Besoin, algorithme et tests notés", "Choix justifiés et problèmes résolus"),
            ("Explication", "Ne sait pas expliquer", "Nomme les composants", "Explique acquérir / traiter / agir", "Explique le programme bloc par bloc"),
            ("Présentation", "Lit ses notes", "Présente avec aide", "Pitch clair en 2 minutes", "Répond aux questions du public"),
            ("Équipe", "Une seule personne travaille", "Tâches partagées", "Rôles tenus", "Entraide et rôles échangés")]
    grid = "".join(f"<tr><th>{a}</th><td>{b}</td><td>{c}</td><td>{d}</td><td>{e}</td></tr>" for a, b, c, d, e in crit)
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Le jour J</div><h1>Organiser la fête de la science et de la techno</h1>
<p class="lead">Un déroulé en six semaines, des rôles pour chaque élève, une liste de matériel et une grille d'évaluation pour le jour de l'exposition.</p></div></section>
<section class="wrap sec"><h2>Le calendrier en 6 semaines</h2><ol class="timeline">{sem}</ol></section>
<section class="wrap sec"><h2>Les rôles dans l'équipe</h2><p>Équipes de 3 ou 4 élèves. Les rôles peuvent tourner d'une séance à l'autre.</p><div class="roles">{rl}</div></section>
<section class="wrap sec"><div class="split">
<div class="box"><h2>Le stand</h2>
<ul><li><b>L'objet en fonctionnement</b>, que le visiteur peut déclencher lui-même.</li>
<li><b>Une affiche A3</b> : le besoin, une photo, la chaîne acquérir › traiter › communiquer › agir, le lien ou QR code MakeCode.</li>
<li><b>Un pitch de 2 minutes</b> : le problème, notre solution, comment ça marche, ce qu'on améliorerait.</li>
<li><b>La vidéo</b> du projet en boucle sur une tablette, si possible.</li></ul></div>
<div class="box soft"><h2>Liste de matériel</h2><ul class="check" data-key="organiser">{ck}</ul><p class="small">Cochée dans ce navigateur uniquement.</p></div>
</div></section>
<section class="wrap sec"><h2>Grille d'évaluation</h2>
<div class="tablewrap"><table class="grid"><thead><tr><th>Critère</th><th>Débutant</th><th>En progrès</th><th>Atteint</th><th>Dépassé</th></tr></thead><tbody>{grid}</tbody></table></div>
<div class="btns"><button type="button" class="btn alt" onclick="window.print()">Imprimer la page</button></div></section>
"""
    write("organiser.html", page("organiser", "Organiser la fête", body))


if __name__ == "__main__":
    accueil(); liste(); edubit(); parcours(); demarrer(); organiser()
    for i, p in enumerate(PROJETS):
        fiche(p, i)
