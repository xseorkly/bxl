# -*- coding: utf-8 -*-
"""Générateur du site Micro:Lab.

Usage (depuis le dossier microbit/_build) :
    python3 build.py
Toutes les pages HTML du dossier microbit/ sont recréées à partir des fichiers data_*.py,
sources.py et pages.py. Modifier le contenu dans ces fichiers, puis relancer la commande.
"""
import os, html, re, shutil
from sources import SOURCES
from data_defis import DEFIS
from data_activites import LABOS, PROJETS, PARCOURS
from data_debranche import DEBRANCHE

OUT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
E = html.escape
DEFI = {d["n"]: d for d in DEFIS}
LABO = {l["slug"]: l for l in LABOS}
PROJ = {p["slug"]: p for p in PROJETS}
DEB = {d["slug"]: d for d in DEBRANCHE}
PARC = {p["id"]: p for p in PARCOURS}

NAV = [
    ("Débuter", "debuter", None),
    ("Comprendre", None, [
        ("carte", "Découvrir la carte", "Boutons, capteurs, V1 ou V2"),
        ("pensee-informatique", "Pensée informatique C1 → C3", "Pourquoi, quoi, comment, de la maternelle à la 6e"),
        ("programmes", "Ce que disent les programmes", "Textes en vigueur par classe"),
        ("didactique", "Enseigner l’algorithmique", "Notions, obstacles, démarches"),
        ("glossaire", "Glossaire", "Les mots de l’informatique expliqués"),
    ]),
    ("Activités", None, [
        ("debranche", "Activités débranchées", "Sans écran, du cycle 1 au cycle 3"),
        ("defis", "Les 31 défis micro:bit", "Fiches avec solution MakeCode"),
        ("labos", "Laboratoires", "Mesurer, simuler, expérimenter"),
        ("projets", "Projets de classe", "4 à 5 séances autour d’un besoin"),
        ("parcours", "Parcours thématiques", "Débranché → défi → labo → projet"),
    ]),
    ("Préparer", None, [
        ("makecode", "Premiers pas dans MakeCode", "Créer, tester, transférer"),
        ("materiel", "Matériel et installation", "Ce qu’il faut, V1/V2, tablettes, kits"),
        ("depannage", "Dépannage", "Quand ça ne marche pas"),
        ("preparer", "Préparer ma séance", "Organisation de classe et configurateur"),
        ("evaluer", "Évaluer", "Grille d’observation, questions de sortie"),
        ("formateurs", "Espace formateurs", "Formats de stage, ateliers, argumentaire"),
    ]),
    ("Ressources", None, [
        ("videos", "Vidéos", "Regarder avant d’expérimenter"),
        ("ressources", "Ressources et liens", "Officiel, séquences, outils, documents"),
        ("carnet", "Mon carnet", "Mes notes, favoris, activités testées"),
    ]),
]


def rel(depth):
    return "../" * depth


def nav_html(page, root):
    out = []
    for label, link, sub in NAV:
        if sub is None:
            on = ' on' if page == link else ''
            out.append(f'<a class="{on.strip()}" href="{root}{link}.html">{label}</a>')
        else:
            on = any(page == s[0] or page.startswith(s[0] + "/") for s in sub)
            items = "".join(
                f'<a href="{root}{s[0]}.html" class="{"on" if page == s[0] or page.startswith(s[0] + "/") else ""}">{s[1]}<small>{s[2]}</small></a>'
                for s in sub)
            out.append(f'<div class="grp"><button type="button" aria-expanded="false" class="{"on" if on else ""}">{label} ▾</button><div class="sub">{items}</div></div>')
    return "".join(out)


def layout(page, title, body, crumbs=None, desc="", extra_attrs=""):
    depth = page.count("/")
    root = rel(depth)
    crumb = ""
    if crumbs:
        parts = [f'<a href="{root}index.html">Accueil</a>'] + [
            (f'<a href="{root}{u}.html">{E(t)}</a>' if u else E(t)) for t, u in crumbs]
        crumb = '<nav class="crumb" aria-label="Fil d’Ariane">' + " › ".join(parts) + "</nav>"
    full_title = f"{title} · Micro:Lab" if page != "index" else "Micro:Lab — micro:bit et pensée informatique, du cycle 1 au cycle 3"
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(full_title)}</title>
<meta name="description" content="{E(desc or 'Micro:Lab : se former à la carte micro:bit et à la pensée informatique, du cycle 1 au cycle 3. Activités débranchées, défis avec solutions MakeCode, projets, ressources.')}">
<link rel="stylesheet" href="{root}assets/style.css">
</head>
<body data-root="{root}" data-page="{page}" data-title="{E(title)}"{extra_attrs}>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top"><div class="wrap bar">
<a class="brand" href="{root}index.html">micro<span>:</span>lab ✦</a>
<nav class="nav" id="nav" aria-label="Navigation principale">{nav_html(page, root)}</nav>
<div class="tools"><button class="pill hide-s" id="modeBtn" type="button" aria-pressed="false" title="Masquer les parties réservées à l’enseignant (pour projeter en classe)">Vue enseignant</button>
<a class="pill" href="{root}carnet.html">✎ Carnet</a>
<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>
</div></header>
<main id="main" class="wrap">{crumb}{body}</main>
<footer class="foot"><div class="wrap cols">
<div><b>Micro:Lab · Explorer, programmer, inventer</b><p>Site de formation et de ressources pour enseigner la pensée informatique et la carte micro:bit, du cycle 1 au cycle 3. Édition 2026-2027.</p>
<p>Vos notes, favoris et préparations restent dans votre navigateur : rien n’est envoyé ni collecté. Les ressources externes restent la propriété de leurs auteurs.</p></div>
<div><b>Naviguer</b><p><a href="{root}debuter.html">Je débute</a><br><a href="{root}pensee-informatique.html">Pensée informatique</a><br><a href="{root}defis.html">Les défis</a><br><a href="{root}carnet.html">Mon carnet</a></p></div>
<div><b>Formations BXL</b><p><a href="{root}../index.html">Accueil des formations</a><br><a href="{root}../c2c3/index.html">Sciences et technologie C2-C3</a><br><a href="{root}../SNT/index.html">SNT</a></p></div>
</div>
<div class="wrap credits">
<div class="logos"><img src="{root}assets/img/logo-aefe.png" alt="AEFE – Agence pour l’enseignement français à l’étranger"><img src="{root}assets/img/logo-zeco.png" alt="AEFE – Institut régional de formation, zone Europe centrale et orientale"><img src="{root}assets/img/logo-zese.png" alt="AEFE – Zone Europe du Sud-Est"></div>
<p><b>Fehmi KLABI</b> · Enseignant formateur du second degré (EF2D) en technologie<br>Zone Europe centrale et orientale (ZECO) · Zone Europe du Sud-Est (ZESE)<br><a href="mailto:fehmi.klabi@aefe.fr">fehmi.klabi@aefe.fr</a></p>
<p class="made">Site réalisé avec <span aria-label="cœur">♥</span> à l’aide de Claude.ai</p>
</div></footer>
<script src="{root}assets/app.js"></script>
</body>
</html>
"""


def write(page, html_text):
    path = os.path.join(OUT, page + ".html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html_text)


def src_link(key, label=None):
    s = SOURCES.get(key)
    if not s:
        return ""
    if not s[1]:
        return E(label or s[0])
    return f'<a href="{s[1]}" target="_blank" rel="noopener">{E(label or s[0])} ↗</a>'


def head(eyebrow, title, lead):
    return f'<div class="pagehead"><p class="eyebrow">{eyebrow}</p><h1>{title}</h1><p class="lead">{lead}</p></div>'


def defi_url(n):
    d = DEFI[n]
    return f"defis/{n:02d}-{d['slug']}"


def tags_niveaux(lv):
    return "".join(f'<span class="tag">{E(x)}</span>' for x in lv)


CYCLE = {"CP": "C2", "CE1": "C2", "CE2": "C2", "CM1": "C3", "CM2": "C3", "6e": "C3"}


def defi_card(d, root):
    cyc = " ".join(sorted({CYCLE[x] for x in d["niveaux"]}))
    text = f"{d['titre']} {d['probleme']} {d['notion']} {d['disc']}"
    return (f'<a class="card" data-item data-card-id="defi-{d["n"]}" data-niveau="{" ".join(d["niveaux"])}" data-cycle="{cyc}" data-notion="{E(d["notion"])}" '
            f'data-disc="{E(d["disc"])}" data-text="{E(text)}" href="{root}{defi_url(d["n"])}.html">'
            f'<div class="ico">{d["ico"]}</div><div class="meta">Défi {d["n"]:02d} · {d["duree"]} min{" · ★ pour débuter" if d.get("debut") else ""}</div>'
            f'<h3 style="margin:.2em 0 .4em">{E(d["titre"])}</h3><p>{E(d["probleme"])}</p>'
            f'{tags_niveaux(d["niveaux"])}<span class="tag g">{E(d["notion"])}</span><span class="tag o">{E(d["disc"])}</span></a>')


def code_block(cid, code, label="Programme MakeCode (onglet JavaScript)"):
    return (f'<div class="blocks-img" id="{cid}-img" data-code="{cid}"><span class="wait">Chargement de l’aperçu des blocs MakeCode…</span></div>'
            f'<details><summary>{label} — à copier dans MakeCode</summary><div class="code"><pre id="{cid}">{E(code)}</pre></div>'
            f'<div class="actions"><button class="btn small" type="button" data-copy="{cid}">Copier le code</button>'
            f'<a class="btn alt small" href="https://makecode.microbit.org/#lang=fr" target="_blank" rel="noopener">Ouvrir MakeCode ↗</a></div>'
            '<p class="meta" style="font-size:.85rem">Dans MakeCode : <b>Nouveau projet</b> → onglet <b>JavaScript</b> (en haut) → tout sélectionner, coller → revenir sur <b>Blocs</b>. Le programme apparaît en blocs.</p></details>')


# ------------------------------------------------------------------ Défis
def build_defis():
    for d in DEFIS:
        page = defi_url(d["n"])
        root = rel(1)
        n = d["n"]
        prev_n, next_n = (n - 1 if n > 1 else None), (n + 1 if n < len(DEFIS) else None)
        algo = "".join(f"<li>{E(a)}</li>" for a in d["algo"])
        sol = ""
        if d.get("bug"):
            sol += "<h3>Le programme bogué à donner aux élèves</h3>" + code_block(f"bug{n}", d["bug"], "Programme bogué")
            sol += "<h3>Le programme corrigé</h3>"
        if d["code"]:
            sol += code_block(f"code{n}", d["code"])
        elif d["notion"] == "IA":
            sol += f'<p>Ce défi se fait dans {src_link("createai", "micro:bit CreateAI")} : un assistant guide l’enregistrement des gestes, l’entraînement et l’export vers MakeCode. Leçons prêtes à l’emploi : {src_link("createai_lessons")}.</p>'
        else:
            sol += '<p>Ce défi se joue sans carte : la « solution » est le programme écrit avec les cartes-instructions.</p>'
        parcours = ""
        if d.get("parcours") and d["parcours"] in PARC:
            p = PARC[d["parcours"]]
            parcours = f'<p><b>Parcours thématique :</b> <a href="{root}parcours.html#{p["id"]}">{E(p["titre"])}</a></p>'
        deb = ""
        if d.get("deb") and d["deb"] in DEB:
            a = DEB[d["deb"]]
            deb = f'<p><b>Activité débranchée à faire avant :</b> <a href="{root}debranche/{a["slug"]}.html">{E(a["titre"])}</a></p>'
        src = SOURCES.get(d["src"])
        prov = (src_link(d["src"]) + " · adaptation pédagogique") if src and src[1] else "Activité originale Micro:Lab, à tester en classe."
        body = f"""
<article class="sheet">
<div class="actions no-print"><a class="btn alt small" href="{root}defis.html">← Tous les défis</a>
<button class="fav btn alt small" type="button" data-fav data-id="defi-{n}" data-title="Défi {n:02d} · {E(d['titre'])}" data-url="{page}.html">☆ Ajouter aux favoris</button>
<button class="btn alt small" type="button" data-print>Imprimer</button></div>
<p class="eyebrow">Défi {n:02d} · {E(d['notion'])}</p>
<h1>{d['ico']} {E(d['titre'])}</h1>
<p>{tags_niveaux(d['niveaux'])}<span class="tag g">{d['duree']} minutes</span><span class="tag o">{E(d['disc'])}</span><span class="tag r">{E(d['version'])}</span></p>
<p class="lead">{E(d['probleme'])}</p>
<section class="mission">
<h2>Ta mission</h2>
<p>{E(d['mission'])}</p>
<p><b>Matériel :</b> {E(d['materiel'])}.</p>
<p><b>Pour réussir :</b> {E(d['reussite'])}</p>
<details><summary>Besoin d’un coup de pouce ?</summary><p>{E(d['indice'])}</p></details>
<div class="actions no-print"><a class="btn" href="https://makecode.microbit.org/#lang=fr" target="_blank" rel="noopener">Programmer dans MakeCode ↗</a></div>
</section>
<div class="fiches-btns no-print"><a class="btn sun" href="{root}{page}-eleve.html">📄 Fiche élève imprimable</a><a class="btn prof" href="{root}{page}-prof.html">📘 Fiche professeur</a></div>
<section class="prof">
<h2>Guide enseignant</h2>
<div class="cols">
<div class="card"><h3>Ce que l’élève apprend</h3><p>{E(d['objectif'])}</p><p><b>Notion :</b> <a href="{root}didactique.html#{E(d['notion'].lower())}">{E(d['notion'])}</a> · <b>Discipline :</b> {E(d['disc'])}. Le niveau est indicatif : voir <a href="{root}programmes.html">les programmes</a>.</p>{deb}{parcours}</div>
<div class="card"><h3>Obstacle fréquent</h3><p>{E(d['obstacle'])}</p><h3>Différencier</h3><p>{E(d['diff'])}</p></div>
</div>
<h2>Solution</h2>
<div class="algo"><b>L’algorithme en mots</b> (pour faire verbaliser les élèves)<ol>{algo}</ol></div>
{sol}
<p class="meta" style="font-size:.85rem">Plusieurs solutions sont possibles. Testez le programme avant la séance.</p>
<h2>Pour aller plus loin</h2><p>{E(d['prolong'])}</p>
<h3>Évaluer</h3><p>{E(d['reussite'])} Demandez aussi à chaque élève d’expliquer une étape de sa solution (voir <a href="{root}evaluer.html">la grille d’observation</a>).</p>
<p><b>Provenance :</b> {prov}</p>
<div class="actions no-print"><button class="btn alt done" type="button" data-done data-id="defi-{n}" data-title="Défi {n:02d} · {E(d['titre'])}" data-url="{page}.html">Marquer comme testé</button></div>
</section>
<nav class="actions no-print" aria-label="Défis voisins">{f'<a class="btn alt small" href="{root}{defi_url(prev_n)}.html">← Défi {prev_n:02d}</a>' if prev_n else ''}{f'<a class="btn alt small" href="{root}{defi_url(next_n)}.html">Défi {next_n:02d} →</a>' if next_n else ''}</nav>
</article>"""
        write(page, layout(page, f"Défi {n:02d} · {d['titre']}", body, [("Défis", "defis"), (d["titre"], None)], d["probleme"]))


# ------------------------------------------------------------------ Débranché
def build_debranche():
    root = rel(1)
    for a in DEBRANCHE:
        page = f"debranche/{a['slug']}"
        steps = "".join(f"<li>{E(s)}</li>" for s in a["deroule"])
        branche = ""
        if a.get("branche"):
            d = DEFI[a["branche"]]
            branche = f'<p><b>Prolongement sur la carte :</b> <a href="{root}{defi_url(d["n"])}.html">Défi {d["n"]:02d} · {E(d["titre"])}</a></p>'
        doc = ""
        if a.get("lien_doc"):
            doc = f'<p><b>Document à télécharger :</b> {src_link(a["lien_doc"])}</p>'
        body = f"""
<article class="sheet">
<div class="actions no-print"><a class="btn alt small" href="{root}debranche.html">← Toutes les activités débranchées</a>
<button class="fav btn alt small" type="button" data-fav data-id="deb-{a['slug']}" data-title="Débranché · {E(a['titre'])}" data-url="{page}.html">☆ Ajouter aux favoris</button>
<button class="btn alt small" type="button" data-print>Imprimer</button></div>
<p class="eyebrow">Activité débranchée · {E(a['notion'])}</p>
<h1>{a['ico']} {E(a['titre'])}</h1>
<p>{''.join(f'<span class="tag">{c.replace("C", "Cycle ")}</span>' for c in a['cycles'])}<span class="tag">{E(a['niveaux'])}</span><span class="tag g">{E(a['duree'])}</span><span class="tag o">{E(a['disc'])}</span></p>
<p class="lead">{E(a['objectif'])}</p>
<div class="cols"><div class="card"><h3>Matériel</h3><p>{E(a['materiel'])}.</p></div><div class="card"><h3>Le lien avec l’informatique</h3><p>{E(a['lien'])}</p></div></div>
<div class="fiches-btns no-print"><a class="btn sun" href="{root}{page}-eleve.html">📄 Fiche {"atelier" if a["cycles"]==["C1"] else "élève"} imprimable</a><a class="btn prof" href="{root}{page}-prof.html">📘 Fiche professeur</a></div>
<h2>Déroulement</h2><ol class="steps">{steps}</ol>
<div class="cols"><div class="card"><h3>Ce que j’observe</h3><p>{E(a['observer'])}</p></div><div class="card"><h3>Différencier</h3><p>{E(a['diff'])}</p></div></div>
{branche}{doc}
<p><b>Source :</b> {E(a['source'])}</p>
<div class="actions no-print"><button class="btn alt done" type="button" data-done data-id="deb-{a['slug']}" data-title="Débranché · {E(a['titre'])}" data-url="{page}.html">Marquer comme testé</button></div>
</article>"""
        write(page, layout(page, a["titre"], body, [("Activités débranchées", "debranche"), (a["titre"], None)], a["objectif"]))


# ------------------------------------------------------------------ Laboratoires
def sim_html(sim):
    if not sim:
        return ""
    t = sim["type"]
    board = '<div class="mb"><div class="row"><span style="font-size:.75rem;opacity:.8">micro:bit</span><span style="font-size:.75rem;opacity:.8">simulation</span></div><div class="mx" style="margin:10px auto"></div><div class="pins"><span>0</span><span>1</span><span>2</span><span>3V</span><span>GND</span></div></div>'
    ctrl = ""
    if t in ("seuil", "seuil-haut"):
        ctrl = (f'<label>{E(sim["label"])} : <b class="val"></b></label><input type="range" data-v="value" min="{sim["min"]}" max="{sim["max"]}" value="{sim["value"]}">'
                f'<label>Seuil choisi : <b class="thr"></b></label><input type="range" data-v="threshold" min="{sim["min"]}" max="{sim["max"]}" value="{sim["thr"]}">')
    elif t in ("valeur", "angle", "musique", "radio"):
        ctrl = f'<label>{E(sim["label"])} : <b class="val"></b></label><input type="range" data-v="value" min="{sim["min"]}" max="{sim["max"]}" value="{sim["value"]}">'
        if t == "musique":
            ctrl += '<div class="actions"><button class="btn" type="button" data-act="play">Écouter la note</button></div>'
        if t == "radio":
            ctrl += '<p>Le groupe de l’émetteur est fixé à 3.</p><div class="actions"><button class="btn" type="button" data-act="send">Envoyer « OK »</button></div>'
    elif t == "des":
        ctrl = '<div class="actions"><button class="btn" type="button" data-act="roll">Secouer la carte</button><button class="btn alt" type="button" data-act="roll10">10 lancers</button><button class="btn alt" type="button" data-act="reset">Recommencer</button></div><div class="bars" style="margin-bottom:24px"></div>'
    elif t == "compte":
        ctrl = '<div class="actions"><button class="btn" type="button" data-act="plus">Un vrai pas (+1)</button><button class="btn alt" type="button" data-act="parasite">Secousse parasite</button><button class="btn alt" type="button" data-act="reset">Remettre à zéro</button></div>'
    elif t == "robot":
        board = '<div class="robot" aria-label="Quadrillage du robot"></div>'
        ctrl = '<div class="actions"><button class="btn" type="button" data-act="av">Avancer</button><button class="btn alt" type="button" data-act="g">Tourner à gauche</button><button class="btn alt" type="button" data-act="d">Tourner à droite</button><button class="btn alt" type="button" data-act="reset">Recommencer</button></div><p>Objectif : amener le robot (flèche) sur l’étoile.</p>'
    extra = f' data-label="{E(sim.get("label", ""))}" data-unit="{E(sim.get("unit", ""))}" data-icon="{E(sim.get("icon", ""))}"'
    return f'<div class="sim" data-sim="{t}"{extra}><div>{board}</div><div>{ctrl}<p class="out" aria-live="polite"></p></div></div>'


def build_labos():
    root = rel(1)
    for i, l in enumerate(LABOS):
        page = f"labos/{l['slug']}"
        steps = "".join(f"<li>{E(s)}</li>" for s in l["protocole"])
        links = []
        if l.get("defi"):
            d = DEFI[l["defi"]]
            links.append(f'<a class="btn alt" href="{root}{defi_url(d["n"])}.html">Défi associé : {E(d["titre"])}</a>')
        if l.get("projet"):
            p = PROJ[l["projet"]]
            links.append(f'<a class="btn alt" href="{root}projets/{p["slug"]}.html">Projet : {E(p["titre"])}</a>')
        simtxt = ("<h2>Simuler avant d’expérimenter</h2><p>La simulation aide à comprendre le principe. Elle ne remplace pas la mesure réelle.</p>" + sim_html(l["sim"])) if l["sim"] else ""
        body = f"""
<article class="sheet">
<div class="actions no-print"><a class="btn alt small" href="{root}labos.html">← Tous les laboratoires</a>
<button class="fav btn alt small" type="button" data-fav data-id="labo-{l['slug']}" data-title="Laboratoire · {E(l['titre'])}" data-url="{page}.html">☆ Ajouter aux favoris</button></div>
<p class="eyebrow">Laboratoire {i + 1}</p>
<h1>{l['ico']} {E(l['titre'])}</h1>
<p class="lead">{E(l['question'])}</p>
<div class="fiches-btns no-print"><a class="btn sun" href="{root}{page}-eleve.html">📄 Fiche d’investigation imprimable</a></div>
<div class="notice"><p><b>Mon hypothèse :</b> {E(l['hypothese'])}</p></div>
{simtxt}
<h2>Protocole de l’expérience réelle</h2><ol class="steps">{steps}</ol>
<div class="notice o prof"><p><b>Limites à connaître :</b> {E(l['limites'])}</p></div>
<div class="actions">{''.join(links)}<a class="btn alt" href="https://makecode.microbit.org/#lang=fr" target="_blank" rel="noopener">Ouvrir MakeCode ↗</a></div>
<p class="prof"><b>Source :</b> {src_link(l['src'])}</p>
</article>"""
        write(page, layout(page, f"Laboratoire · {l['titre']}", body, [("Laboratoires", "labos"), (l["titre"], None)], l["question"]))


# ------------------------------------------------------------------ Projets
def build_projets():
    root = rel(1)
    for p in PROJETS:
        page = f"projets/{p['slug']}"
        steps = "".join(f"<li>{E(s)}</li>" for s in p["etapes"])
        links = []
        if p.get("defi"):
            d = DEFI[p["defi"]]
            links.append(f'<a class="btn" href="{root}{defi_url(d["n"])}.html">Défi préparatoire : {E(d["titre"])}</a>')
        if p.get("labo"):
            l = LABO[p["labo"]]
            links.append(f'<a class="btn alt" href="{root}labos/{l["slug"]}.html">Laboratoire : {E(l["titre"])}</a>')
        body = f"""
<article class="sheet">
<div class="actions no-print"><a class="btn alt small" href="{root}projets.html">← Tous les projets</a>
<button class="fav btn alt small" type="button" data-fav data-id="projet-{p['slug']}" data-title="Projet · {E(p['titre'])}" data-url="{page}.html">☆ Ajouter aux favoris</button>
<button class="btn alt small" type="button" data-print>Imprimer</button></div>
<p class="eyebrow">Projet de classe</p>
<h1>{p['ico']} {E(p['titre'])}</h1>
<p><span class="tag">{E(p['niveaux'])}</span><span class="tag g">{E(p['seances'])}</span></p>
<p class="lead">{E(p['question'])}</p>
<div class="fiches-btns no-print"><a class="btn sun" href="{root}{page}-carnet.html">📄 Carnet de bord élève imprimable</a></div>
<div class="card"><h2 style="margin-top:0">Le besoin</h2><p>{E(p['besoin'])}</p><p><b>Matériel :</b> {E(p['materiel'])}.</p></div>
<h2>Déroulé proposé</h2><ol class="steps">{steps}</ol>
<h2>Critères de validation</h2><p>{E(p['criteres'])}</p>
<div class="actions">{''.join(links)}</div>
<section class="prof card" style="margin-top:16px"><h2 style="margin-top:0">Accompagner la démarche de projet</h2>
<p>Faites écrire le besoin et deux critères mesurables. Demandez au moins deux idées avant de choisir une solution. Attribuez des rôles tournants : concepteur, programmeur, testeur, rapporteur. À chaque séance, faites noter un essai, son résultat et la décision suivante.</p>
<p><b>Production attendue :</b> une maquette ou une simulation, un programme, un carnet de tests et une courte présentation orale.</p>
<p><b>Source :</b> {src_link(p['src']) if SOURCES[p['src']][1] else 'Proposition originale Micro:Lab, à tester.'}</p>
<div class="actions no-print"><a class="btn alt" href="{root}preparer.html">Préparer ma séquence</a><button class="btn alt done" type="button" data-done data-id="projet-{p['slug']}" data-title="Projet · {E(p['titre'])}" data-url="{page}.html">Marquer comme testé</button></div></section>
</article>"""
        write(page, layout(page, f"Projet · {p['titre']}", body, [("Projets", "projets"), (p["titre"], None)], p["question"]))


if __name__ == "__main__":
    import pages
    build_defis()
    build_debranche()
    build_labos()
    build_projets()
    pages.build_all()
    import fiches
    fiches.build_fiches()
    print("Site généré dans", OUT)
