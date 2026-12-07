# -*- coding: utf-8 -*-
"""Générateur du site fete-techno/. Lancer : python3 build.py (depuis ce dossier)."""
import os, html
from data import *
from data2 import *
PROJETS = PROJETS + PROJETS_REKA
MOD_NOM.update({m[0]: m[1] for m in MODULES_REKA})
CARTE = {p["slug"]: ("REKA:BIT" if "rekabit" in p["modules"] else "EDU:BIT") for p in PROJETS}

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
E = html.escape

NAV = [("index", "Accueil", ""), ("projets", "Projets", ""), ("makey", "Makey Makey", ""),
       ("defis", "Défis", ""), ("objets", "Objets techniques", ""), ("edubit", "Cartes et livre", ""),
       ("organiser", "La fête", "")]
SUBOF = {"parcours": "edubit", "demarrer": "edubit"}


def page(name, title, body, root="", desc="", sub=False, color=None, section=None):
    sec = section or SUBOF.get(name) or ("projets" if sub else name)
    links = "".join(
        f'<a href="{root}{k}.html"{" class=\"on\"" if k == sec else ""}>{E(t)}</a>'
        for k, t, _ in NAV)
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)} · Fête de la techno</title>
<meta name="description" content="{E(desc or 'Projets EDU:BIT, REKA:BIT et micro:bit, activités Makey Makey, défis sciences et technologie du cycle 1 au cycle 3 et étude d\'objets techniques pour une fête de la science et de la technologie.')}">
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
<p class="flinks"><a href="{root}parcours.html">Parcours du livre EDU:BIT</a> · <a href="{root}demarrer.html">Démarrer avec MakeCode</a> · <a href="{root}defis.html">Défis</a> · <a href="{root}makey.html">Makey Makey</a></p>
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
<div class="pbody"><small>{CARTE[p['slug']]} · {E(p['niveau'])} · {E(p['duree'])}</small>
<h3>{p['emoji']} {E(p['titre'])}</h3><p>{E(p['accroche'])}</p>
<div class="chips">{chips([m for m in p['modules'] if m != 'microbit'])}</div>
<span class="go">Ouvrir le projet →</span></div></a>"""


# ------------------------------------------------------------------ accueil
def accueil():
    fam = [
        ("projets.html", "#E8590C", "Projets programmés", f"{len(PROJETS)} objets intelligents avec EDU:BIT ou REKA:BIT : vidéo, programme MakeCode, maquette, fiche élève et fiche professeur.", "Cycle 3 · cycle 4"),
        ("makey.html", "#E11D48", "Makey Makey", f"{len(MAKEY)} activités pour transformer bananes, pâte à modeler ou carton en touches de clavier.", "Tout public · dès le cycle 2"),
        ("defis.html", "#2563EB", "Défis sciences et technologie", f"{len(DEFIS)} défis : fusée à eau, chute, avion, véhicule, OFNI, robot… avec la démarche d'investigation.", "Cycles 1 à 3"),
        ("objets.html", "#0D9488", "Objets techniques", "Analyser, démonter, modéliser, fabriquer : de l'objet du quotidien au prototype.", "Cycles 2 à 4"),
    ]
    fams = "".join(f'<a class="fam" href="{h}" style="--c:{c}"><small>{E(n)}</small><h3>{E(t)}</h3><p>{E(d)}</p><span>Explorer →</span></a>' for h, c, t, d, n in fam)
    cards = "".join(card(p) for p in PROJETS[:3])
    body = f"""
<section class="hero"><div class="wrap hero-in">
<div><div class="k">Fête de la science &amp; de la technologie · cycles 1 à 4</div>
<h1>Construire, programmer, relever des défis, puis exposer</h1>
<p class="lead">Des objets intelligents avec <b>EDU:BIT</b>, <b>REKA:BIT</b> et le <b>micro:bit</b>, des activités <b>Makey Makey</b>, des <b>défis scientifiques et technologiques</b> de la maternelle au CM2 et l'étude d'<b>objets techniques</b> : tout ce qu'il faut pour préparer une fête de la science et de la techno.</p>
<div class="btns"><a class="btn" href="projets.html">Voir les projets</a><a class="btn alt" href="defis.html">Les défis</a><a class="btn alt" href="organiser.html">Organiser la fête</a></div></div>
<div class="stats"><div><b>{len(PROJETS)}</b><span>projets programmés</span></div><div><b>{len(MAKEY)}</b><span>activités Makey Makey</span></div><div><b>{len(DEFIS)}</b><span>défis du cycle 1 au cycle 3</span></div><div><b>{len(OBJETS)}</b><span>études d'objets techniques</span></div></div>
</div></section>

<section class="wrap sec">
<h2>Quatre familles d'activités</h2>
<div class="fams">{fams}</div>
</section>

<section class="wrap sec">
<div class="head-row"><h2>À la une : les projets programmés</h2><a href="projets.html">Tous les projets →</a></div>
<div class="pgrid">{cards}</div>
</section>

<section class="wrap sec">
<div class="split">
<div class="box">
<h2>Une même démarche partout</h2>
<p>Partir d'un <b>besoin</b> ou d'un <b>défi</b>, imaginer et dessiner, fabriquer et tester, puis <b>présenter</b> au public. Pour les objets programmés, la même grille de lecture :</p>
<div class="chain"><span class="a">Acquérir</span><i>→</i><span class="t">Traiter</span><i>→</i><span class="c">Communiquer</span><i>→</i><span class="g">Agir</span></div>
</div>
<div class="box soft">
<h2>Se former</h2>
<p>Le <a href="parcours.html">parcours du livre EDU:BIT</a> en 11 chapitres, la page <a href="demarrer.html">Démarrer avec MakeCode</a>, et pour débuter avec le micro:bit au primaire, le site <a href="../microbit/index.html">Micro:Lab</a>.</p>
</div>
</div>
</section>
"""
    write("index.html", page("index", "Accueil", body))


# ------------------------------------------------------------------ liste projets
def liste():
    used = set(m for p in PROJETS for m in p["modules"])
    allmods = [m for m in MODULES + MODULES_REKA if m[0] in used and m[0] != "microbit"]
    filt = "".join(f'<button type="button" data-f="{m[0]}">{E(m[1])}</button>' for m in allmods)
    edu = "".join(card(p) for p in PROJETS if CARTE[p["slug"]] == "EDU:BIT")
    rek = "".join(card(p) for p in PROJETS if CARTE[p["slug"]] == "REKA:BIT")
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Projets programmés</div><h1>{len(PROJETS)} objets intelligents pour la fête</h1>
<p class="lead">Chaque projet a sa vidéo, son programme MakeCode, une fiche élève et une fiche professeur. Filtre par module pour trouver un projet qui utilise le matériel dont tu disposes.</p></div></section>
<section class="wrap sec">
<div class="filters" role="group" aria-label="Filtrer par module"><button type="button" data-f="" class="on">Tous</button>{filt}</div>
<div id="pgrid">
<h2 class="gh0">Avec la carte EDU:BIT</h2><div class="pgrid">{edu}</div>
<h2 class="gh">Avec la carte REKA:BIT : maquettes en carton</h2><div class="pgrid">{rek}</div>
</div>
<p class="empty" id="empty" hidden>Aucun projet n'utilise ce module.</p>
</section>
<section class="wrap sec">
<h2>Tableau de synthèse</h2>
<div class="tablewrap"><table class="syn"><thead><tr><th>Projet</th><th>Carte</th><th>Capteurs et entrées</th><th>Actionneurs</th><th>Notion phare</th><th>Niveau</th></tr></thead><tbody>
{''.join(f"<tr><td><a href='projets/{p['slug']}.html'>{p['emoji']} {E(p['titre'])}</a></td><td>{CARTE[p['slug']]}</td><td>{E(p['fonctions'][0][1])}</td><td>{E(p['fonctions'][3][1])}</td><td>{E(p['notions'][0])}</td><td>{E(p['niveau'])}</td></tr>" for p in PROJETS)}
</tbody></table></div>
</section>
<section class="wrap sec"><div class="box soft">
<h2>Une idée pour le cycle 3 : le monstre animé</h2>
<p>Le RÉCIT (Québec) propose un projet d'écriture « Monstre à l'école » : les élèves décrivent un monstre, puis l'animent avec un micro:bit programmé dans MakeCode et racontent son histoire dans un livre numérique.</p>
<div class="btns"><a class="btn alt" href="{RECIT_MONSTRE}" target="_blank" rel="noopener">Voir le projet sur le campus RÉCIT ↗</a></div>
</div></section>
"""
    write("projets.html", page("projets", "Projets programmés", body))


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
    if p.get("versions"):
        prog = "".join(f'<div class="ver"><b>{E(t)}</b><div class="btns"><a class="btn" href="{mc_url(c)}" target="_blank" rel="noopener">Ouvrir dans MakeCode ↗</a><button type="button" class="btn alt" data-sim="{c}">Voir le simulateur</button></div></div>' for t, c in p["versions"])
    else:
        prog = f'<div class="btns"><a class="btn" href="{url}" target="_blank" rel="noopener">Ouvrir dans MakeCode ↗</a><button type="button" class="btn alt" data-sim="{p["makecode"]}">Voir le simulateur</button></div>'
    gab = f'<h3>Le gabarit de la maquette</h3><p>À imprimer en A4 et coller sur du carton.</p><div class="btns"><a class="btn alt" href="{p["gabarit"]}" target="_blank" rel="noopener">Télécharger le gabarit ↗</a></div>' if p.get("gabarit") else ""
    vid2 = f'<div class="split v" style="margin-top:22px"><div>{yt(p["video2"], p["titre"] + " : branchements")}<p class="cap">Le branchement des composants.</p></div><div class="box soft"><h2>Brancher les composants</h2><p>La vidéo montre où brancher chaque élément sur la carte REKA:BIT. Le capteur d\'humidité va sur P2, la pompe sur la sortie moteur 2.</p></div></div>' if p.get("video2") else ""
    montage = (f'<section class="wrap sec"><h2>Construire la maquette</h2><ol class="build">' + "".join(f"<li>{E(m)}</li>" for m in p["montage"]) + "</ol></section>") if p.get("montage") else ""
    body = f"""
<section class="phead" style="--c:{p['couleur']}"><div class="wrap">
<p class="crumb"><a href="{r}projets.html">Les projets</a> › Projet {p['num']}</p>
<div class="k">Projet {p['num']} · {CARTE[p['slug']]} · {E(p['niveau'])} · {E(p['duree'])}</div>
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
{prog}
<div class="sim" hidden></div>
{gab}
</div>
</div>
{vid2}
</section>
{montage}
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
<div><h3>Pour s'y préparer : chapitres du livre EDU:BIT</h3><ul>{chaps}</ul></div>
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
    used = {m[0]: [p for p in PROJETS if m[0] in p["modules"]] for m in MODULES + MODULES_REKA}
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
    rk = ""
    for k, nom, role, typ, quoi, idee in MODULES_REKA:
        pr = "".join(f'<a href="projets/{p["slug"]}.html">{p["emoji"]} {E(p["titre"])}</a>' for p in used[k])
        rk += f"""<article class="mod m-{k}"><div class="mh"><h3>{E(nom)}</h3><span class="tag">{E(role)} · {E(typ)}</span></div>
<p>{E(quoi)}</p><p class="idee"><b>Idée :</b> {E(idee)}</p>{f'<div class="used"><small>Utilisé dans</small>{pr}</div>' if pr else ''}</article>"""
    body = f"""
<section class="phead"><div class="wrap"><div class="k">Le matériel et la formation</div><h1>Les cartes EDU:BIT et REKA:BIT</h1>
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
<h2 class="gh">Et la carte REKA:BIT ?</h2>
<p class="lead" style="font-size:1rem">Même fabricant (Cytron), autre usage : la REKA:BIT n'a pas de modules intégrés mais des ports pour brancher servomoteurs, moteurs et capteurs. Elle se prête aux maquettes en carton (projets 7 et 8). Dans MakeCode, on ajoute son extension de la même façon.</p>
<div class="mgrid">{rk}</div>
</section>
<section class="wrap sec"><div class="split">
<a class="box link" href="parcours.html"><h2>Se former : le parcours du livre →</h2><p>Les 11 chapitres du livre EDU:BIT, avec ta progression.</p></a>
<a class="box link soft" href="demarrer.html"><h2>Démarrer avec MakeCode →</h2><p>Extension, téléversement, dépannage.</p></a>
</div></section>
"""
    write("edubit.html", page("edubit", "Cartes EDU:BIT et REKA:BIT", body))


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


# ------------------------------------------------------------------ fiches génériques (Makey, défis, objets)
def li(items):
    return "".join(f"<li>{E(x)}</li>" for x in items)


def acard(a, folder, meta):
    return f"""<a class="pcard acard" href="{folder}/{a['slug']}.html" style="--c:{a['couleur']}">
<div class="ahead"><span class="emo">{a['emoji']}</span><small>{E(meta)}</small></div>
<div class="pbody"><h3>{E(a['titre'])}</h3><p>{E(a['accroche'])}</p><span class="go">Ouvrir la fiche →</span></div></a>"""


def afiche(a, items, i, folder, section, label, kicker):
    r = "../"
    prev = items[i - 1] if i > 0 else None
    nxt = items[i + 1] if i < len(items) - 1 else None
    meta = " · ".join(x for x in [a.get("cycle") or a.get("public"), a.get("duree")] if x)
    res = list(a.get("ressources", []))
    if a.get("pdf"):
        res.insert(0, ("Fiche d'origine (PDF)", drive(a["pdf"])))
    res += a.get("liens", [])
    resl = "".join(f'<a class="btn alt" href="{u}" target="_blank" rel="noopener">{E(t)} ↗</a>' for t, u in res)
    vids = "".join(f'<div>{yt(v, a["titre"])}<p class="cap">Exemple en classe n° {k + 1}</p></div>' for k, v in enumerate(a.get("videos", [])))
    contr = a.get("contraintes")
    contr_html = f'<h3>Cahier des charges</h3><ul class="cdc">{li(contr)}</ul>' if contr else ""
    comp = a.get("competences")
    deroule = a.get("deroule")
    der_html = ('<h3>Déroulé proposé</h3><div class="phases">' + "".join(f'<div><b>{E(t)}</b><p>{E(d)}</p></div>' for t, d in deroule) + '</div>') if deroule else ""
    body = f"""
<section class="phead" style="--c:{a['couleur']}"><div class="wrap">
<p class="crumb"><a href="{r}{section}.html">{E(label)}</a> › {E(a['titre'])}</p>
<div class="k">{E(kicker)}{(' · ' + E(a['theme'])) if a.get('theme') else ''}</div>
<h1>{a['emoji']} {E(a['titre'])}</h1>
<p class="lead">{E(a['accroche'])}</p>
<div class="chips"><span class="chip">{E(meta)}</span></div>
</div></section>

<section class="wrap sec">
<div class="mission big"><b>Le défi</b><p>{E(a['mission'])}</p></div>
{f'<div class="vids">{vids}</div>' if vids else ''}
</section>

<section class="wrap sec">
<div class="tabs" role="tablist">
<button role="tab" aria-selected="true" data-tab="eleve">Fiche élève</button>
<button role="tab" aria-selected="false" data-tab="prof">Fiche professeur</button>
<button type="button" class="print" onclick="window.print()">Imprimer</button>
</div>
<div class="panel" data-panel="eleve">
<div class="sheet">
<div class="sheet-h"><div><small>Fiche élève</small><h2>{E(a['titre'])}</h2></div><div class="name">Nom : ……………………… Classe : ………</div></div>
<div class="mission"><b>Ta mission</b><p>{E(a['mission'])}</p></div>
{contr_html}
<h3>Matériel</h3><ul>{li(a['materiel'])}</ul>
<h3>Étapes</h3>
<ol class="check" data-key="{folder}-{a['slug']}">{''.join(f'<li><label><input type="checkbox"> <span>{E(e)}</span></label></li>' for e in a['etapes'])}</ol>
<div class="selfcheck"><b>Mon carnet de chercheur</b>
<ul><li>J'ai écrit mon idée et je l'ai dessinée avec des légendes.</li><li>J'ai noté mes essais et leurs résultats.</li><li>J'ai expliqué ce que j'ai changé et pourquoi.</li><li>Je sais dire ce que j'ai appris.</li></ul></div>
</div>
</div>
<div class="panel" data-panel="prof" hidden>
<div class="sheet prof">
<div class="sheet-h"><div><small>Fiche professeur</small><h2>{E(a['titre'])}</h2></div><div class="name">{E(meta)}</div></div>
{f'<h3>Compétences travaillées</h3><div class="chips">' + ''.join(f'<span class="chip">{E(c)}</span>' for c in comp) + '</div>' if comp else ''}
{der_html}
<h3>Ce que les élèves doivent retenir</h3><ul>{li(a['retenir'])}</ul>
{f'<h3>Points de vigilance</h3><ul class="warn">{li(a["vigilance"])}</ul>' if a.get('vigilance') else ''}
{f'<p class="small credit">{E(a["credit"])}</p>' if a.get('credit') else ''}
</div>
</div>
</section>

{f'<section class="wrap sec"><h2>Ressources</h2><div class="btns">{resl}</div></section>' if resl else ''}

<section class="wrap sec">
<div class="box notes">
<h2>Mes notes</h2>
<p class="small">Enregistrées uniquement dans ce navigateur. Rien n'est envoyé.</p>
<textarea id="notes" data-key="{folder}-{a['slug']}" rows="4" placeholder="Matériel à préparer, groupes, adaptations…"></textarea>
<div class="btns"><span class="saved" id="saved"></span><button type="button" class="btn alt small" id="clearNotes">Effacer mes notes</button></div>
</div>
</section>

<nav class="wrap pager" aria-label="Fiche précédente et suivante">
{f'<a href="{prev["slug"]}.html">← {prev["emoji"]} {E(prev["titre"])}</a>' if prev else '<span></span>'}
{f'<a href="{nxt["slug"]}.html">{nxt["emoji"]} {E(nxt["titre"])} →</a>' if nxt else '<span></span>'}
</nav>
"""
    write(f"{folder}/{a['slug']}.html", page(a["slug"], a["titre"], body, root=r, desc=a["accroche"], color=a["couleur"], section=section))


def makey():
    for i, a in enumerate(MAKEY):
        afiche(a, MAKEY, i, "makey", "makey", "Makey Makey", f"Makey Makey · activité {a['n']}")
    cards = "".join(acard(a, "makey", f"{a['duree']}") for a in MAKEY)
    docs = "".join(f'<a class="btn alt" href="{drive(i)}" target="_blank" rel="noopener">{E(t)} ↗</a>' for t, i in MAKEY_DOCS)
    plus = "".join(f'<li><a href="{drive(i)}" target="_blank" rel="noopener">{E(t)}</a></li>' for t, i in MAKEY_PLUS)
    body = f"""
<section class="phead" style="--c:#E11D48"><div class="wrap"><div class="k">Makey Makey</div><h1>Transformer n'importe quoi en touche de clavier</h1>
<p class="lead">La carte Makey Makey se branche en USB et se fait passer pour un clavier. Relie-la à un objet un peu conducteur (fruit, pâte à modeler, aluminium, eau, crayon à papier) : en le touchant, tu fermes le circuit et l'ordinateur croit qu'on a appuyé sur une touche.</p></div></section>
<section class="wrap sec"><div class="split">
<div class="box"><h2>Le principe en une image</h2>
<div class="circuit"><span>Ordinateur</span><i>→</i><span>Makey Makey</span><i>→</i><span>Objet (banane)</span><i>→</i><span>Ton corps</span><i>→</i><span>Masse (Earth)</span></div>
<p>Tu tiens le fil de <b>masse</b> d'une main et tu touches l'objet de l'autre : le courant (très faible, sans danger) traverse ton corps, le <b>circuit est fermé</b>. Tu lâches : le circuit est ouvert.</p></div>
<div class="box soft"><h2>Pour démarrer</h2><p>Aucun logiciel à installer : la carte fonctionne dès qu'elle est branchée. Les activités utilisent des pages web ou Scratch.</p><div class="btns">{docs}</div></div>
</div></section>
<section class="wrap sec"><h2>Les activités</h2><div class="pgrid">{cards}</div></section>
<section class="wrap sec"><div class="box"><h2>Autres fiches dans le dossier</h2><ul class="cols-list">{plus}</ul>
<p class="small">Les activités 2 à 7 sont des fiches conçues par Les Voyageurs du Code, sous licence Creative Commons.</p></div></section>
"""
    write("makey.html", page("makey", "Makey Makey", body))


def defis():
    for i, a in enumerate(DEFIS):
        afiche(a, DEFIS, i, "defis", "defis", "Défis sciences", f"Défi · {a['cycle']}")
    cycles = [("Cycles 1 et 2", ["defis-c1-c2", "ofni"]),
              ("Cycle 3", ["fusee-a-eau", "la-chute", "mini-defis", "avion-papier", "vehicule-ballon", "sel-et-poivre", "defis-robot"])]
    by = {d["slug"]: d for d in DEFIS}
    secs = "".join(f'<h2 class="gh">{t}</h2><div class="pgrid">' + "".join(acard(by[x], "defis", f"{by[x]['cycle']} · {by[x]['duree']}") for x in sl) + '</div>' for t, sl in cycles)
    etapes = [("1", "Comprendre le défi", "Lire, reformuler, formuler des hypothèses seul dans le cahier de sciences."),
              ("2", "Imaginer en groupe", "Se mettre d'accord sur un projet, le schématiser sur une affiche, lister le matériel."),
              ("3", "Fabriquer, expérimenter", "Réaliser ce qui est sur l'affiche. Se tromper fait partie du défi."),
              ("4", "Analyser", "Ça marche ? Pourquoi ? Photos avant / après, conclusion écrite."),
              ("5", "Améliorer", "Modifier un seul paramètre à la fois et garder la trace de l'évolution."),
              ("6", "Présenter", "Les choix du départ, les modifications, le résultat. Course ou épreuve finale."),
              ("7", "Structurer", "Ce qu'on a appris, ce qu'on a appris à faire : trace écrite commune.")]
    et = "".join(f'<li><b>{n}</b><h3>{t}</h3><p>{d}</p></li>' for n, t, d in etapes)
    body = f"""
<section class="phead" style="--c:#2563EB"><div class="wrap"><div class="k">Défis sciences et technologie · cycles 1 à 3</div><h1>Je vous mets au défi de…</h1>
<p class="lead">Relever un défi scientifique ou technologique, c'est tenter de surmonter un problème posé par une situation, en compétition avec d'autres… ou avec soi-même. {len(DEFIS)} défis prêts à mener, avec fiche élève et fiche professeur.</p>
<div class="btns"><a class="btn" href="{INTRO_DEFIS}" target="_blank" rel="noopener">Diaporama : qu'est-ce qu'un défi ? ↗</a><a class="btn alt" href="{DOSSIER_DEFIS}" target="_blank" rel="noopener">Dossier de ressources ↗</a></div></div></section>
<section class="wrap sec"><div class="split">
<div class="box"><h2>Pour les élèves</h2><ul><li>Coopérer au sein d'un groupe.</li><li>Participer à un projet collectif.</li><li>Construire des savoirs et des savoir-faire scientifiques et technologiques.</li><li>Se mettre en position de chercheur : c'est motivant.</li></ul></div>
<div class="box soft"><h2>Pour l'enseignant</h2><ul><li>Une dynamique autour des sciences et de la technologie.</li><li>Une démarche d'investigation.</li><li>Une pratique qui intègre la langue : cahier d'expériences, débat, présentation orale.</li><li>Une situation déclenchante pour toute une séquence : les élèves ne défient plus les autres classes, ils défient leurs propres savoirs.</li></ul></div>
</div></section>
<section class="wrap sec"><h2>La démarche en 7 étapes</h2><ol class="seven">{et}</ol></section>
<section class="wrap sec">{secs}</section>
"""
    write("defis.html", page("defis", "Défis sciences et technologie", body))


def objets():
    for i, a in enumerate(OBJETS):
        afiche(a, OBJETS, i, "objets", "objets", "Objets techniques", f"Objet technique · {a['cycle']}")
    cards = "".join(acard(a, "objets", f"{a['cycle']} · {a['duree']}") for a in OBJETS)
    steps = [("Analyser", "À quel besoin répond l'objet ? Quelles sont ses fonctions ? On le regarde, on le manipule, on le démonte."),
             ("Comprendre", "Pour chaque bloc fonctionnel : quel mécanisme, quels composants, quelle solution technique ?"),
             ("Modéliser", "Prototyper et simuler sur ordinateur, par exemple avec Tinkercad, pour anticiper les problèmes avant de fabriquer."),
             ("Fabriquer", "Réaliser tout ou partie de l'objet. Si l'établissement en dispose, la découpe laser permet des pièces précises et complexes.")]
    st = "".join(f'<div class="fn f{k}"><b>{t}</b><p>{d}</p></div>' for k, (t, d) in enumerate(steps))
    body = f"""
<section class="phead" style="--c:#0D9488"><div class="wrap"><div class="k">Objets techniques</div><h1>Étudier et fabriquer des objets techniques</h1>
<p class="lead">Au programme de sciences et technologie, les élèves étudient des objets techniques et en fabriquent tout ou partie. Ils réfléchissent aux fonctions de chaque bloc et aux solutions techniques retenues, puis passent de la théorie à la modélisation et à la fabrication réelle.</p></div></section>
<section class="wrap sec"><h2>La démarche</h2><div class="fns">{st}</div></section>
<section class="wrap sec"><div class="split">
<div class="box"><h2>Questions pour analyser un objet</h2><ul>
<li>À qui rend-il service ? Sur quoi agit-il ? Dans quel but ? (le besoin)</li>
<li>Que fait-il ? (fonctions principales) Qu'est-ce qui le rend agréable ? (fonctions d'estime)</li>
<li>De quoi est-il fait ? Pourquoi ces matériaux ?</li>
<li>Quelle énergie l'alimente ? Quel mouvement produit-il ?</li>
<li>Comment est-il assemblé ? Peut-on le démonter, le réparer, le recycler ?</li></ul></div>
<div class="box soft"><h2>Lien avec les projets</h2><p>Chaque <a href="projets.html">projet programmé</a> est aussi un objet technique : on peut l'analyser avec ces questions, puis modéliser sa maquette dans Tinkercad avant de la découper.</p>
<div class="btns"><a class="btn alt" href="https://www.tinkercad.com" target="_blank" rel="noopener">Tinkercad ↗</a></div></div>
</div></section>
<section class="wrap sec"><h2>Deux études d'objets clés en main</h2><div class="pgrid">{cards}</div></section>
"""
    write("objets.html", page("objets", "Objets techniques", body))


if __name__ == "__main__":
    accueil(); liste(); edubit(); parcours(); demarrer(); organiser(); makey(); defis(); objets()
    for i, p in enumerate(PROJETS):
        fiche(p, i)
