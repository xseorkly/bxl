# -*- coding: utf-8 -*-
"""Fiches élève (imprimables A4) et fiches professeur."""
from build import layout, write, E, rel, DEFIS, DEFI, DEBRANCHE, LABOS, PROJETS, defi_url, code_block, src_link, SOURCES
from data_fiches_defis import F as FD
from data_fiches_debranche import F as FB

CAT_COLORS = {"Base": "#1e90ff", "Entrées": "#d400d4", "Musique": "#e63022", "LED": "#5c2d91", "Radio": "#e3008c",
              "Boucles": "#00a000", "Logique": "#00a4a6", "Variables": "#dc143c", "Maths": "#9400d3", "CreateAI": "#6543ba"}


def zone(z):
    if not z:
        return ""
    if z.startswith("L"):
        n = int(z[1:] or 1)
        return '<div class="z-lines">' + '<div class="z-line"></div>' * n + "</div>"
    if z.startswith("G"):
        spec = z[1:]
        count = 2 if spec.endswith("x2") else 1
        n = int(spec.replace("x2", ""))
        g = f'<div class="z-grid" style="grid-template-columns:repeat({n},26px)">' + "<i></i>" * (n * n) + "</div>"
        return '<div class="z-grids">' + g * count + "</div>"
    if z == "B":
        return '<div class="z-box"></div>'
    if z == "P":
        return '<div class="z-pred"><div><b>Je prédis</b></div><div><b>J’observe</b></div></div>'
    if z == "PERLES":
        model = "".join(f'<i style="background:{c}"></i>' for c in ["#e53935", "#e53935", "#1e88e5"] * 2)
        return '<div class="z-perles">' + model + "<i></i>" * 9 + "</div>"
    if z.startswith("T:"):
        _, cols, rows = z.split(":")
        cols = cols.split("|")
        head = "".join(f"<th>{E(c)}</th>" for c in cols)
        body = ("<tr>" + "<td></td>" * len(cols) + "</tr>") * int(rows)
        return f'<table class="z-table"><tr>{head}</tr>{body}</table>'
    return ""


def eleve_head(kind, title, probleme, apprendre, materiel, c1=False):
    mat = [m.strip() for m in materiel.replace(" ou ", ", ").split(",") if m.strip()]
    mats = "".join(f"<li>☐ {E(m[0].upper() + m[1:])}</li>" for m in mat)
    who = ('<div class="f-who"><span>Prénom : ……………………</span><span>Date : ……………</span></div>' if c1 else
           '<div class="f-who"><span>Nom : ……………………………</span><span>Prénom : ……………………</span><span>Classe : ………</span><span>Date : ……………</span></div>')
    return f"""<div class="f-band">{E(kind)}</div>{who}
<h1 class="f-title">{E(title)}</h1>
<p class="f-pb">{E(probleme)}</p>
<div class="f-two"><div class="f-box"><h2>🎯 Je vais apprendre à</h2><p>{E(apprendre)}</p></div>
<div class="f-box"><h2>🧰 Mon matériel</h2><ul class="f-check">{mats}</ul></div></div>"""


def eleve_steps(etapes):
    out = "".join(f'<li><p>{E(t)}</p>{zone(z)}</li>' for t, z in etapes)
    return f'<h2 class="f-h">✏️ Je fais</h2><ol class="f-steps">{out}</ol>'


def eleve_end(verifier, bonus, pouce=None, c1=False):
    v = "".join(f"<li>☐ {E(x)}</li>" for x in verifier)
    rows = ('<tr><td>J’ai réussi.</td><td>○</td><td>○</td><td>○</td></tr><tr><td>J’ai dit la règle.</td><td>○</td><td>○</td><td>○</td></tr>' if c1 else
            '<tr><td>J’ai réussi la mission.</td><td>○</td><td>○</td><td>○</td></tr><tr><td>Je peux l’expliquer à un camarade.</td><td>○</td><td>○</td><td>○</td></tr><tr><td>J’ai bien travaillé avec mon groupe.</td><td>○</td><td>○</td><td>○</td></tr>')
    p = f'<div class="f-pouce"><b>🤝 Coup de pouce</b> <i>(à lire seulement si tu bloques)</i><p>{E(pouce)}</p></div>' if pouce else ""
    return f"""{p}
<div class="f-two"><div class="f-box"><h2>✅ Je vérifie</h2><ul class="f-check">{v}</ul></div>
<div class="f-box"><h2>🙂 Je fais le point</h2><table class="f-self"><tr><th></th><th>☹</th><th>😐</th><th>☺</th></tr>
{rows}</table></div></div>
<div class="f-bonus"><b>🚀 Pour aller plus loin :</b> {E(bonus)}</div>"""


def toolbar(root, back_url, back_label, other_url, other_label):
    return (f'<div class="actions no-print"><a class="btn alt small" href="{root}{back_url}.html">← {E(back_label)}</a>'
            f'<button class="btn small" type="button" data-print>🖨 Imprimer (A4)</button>'
            f'<a class="btn alt small" href="{root}{other_url}.html">{E(other_label)}</a></div>')


def prof_sheet(kind, title, meta_rows, f, corrige_html, diff, prolong, eleve_url, root):
    meta = "".join(f"<tr><th>{E(k)}</th><td>{v}</td></tr>" for k, v in meta_rows)
    phases = "".join(f"<tr><td><b>{E(d)}</b></td><td><b>{E(n)}</b></td><td>{E(t)}</td></tr>" for d, n, t in f["phases"])
    att = "".join(f"<li>{E(a)}</li>" for a in f["attendus"])
    err = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in f["erreurs"])
    crit = "".join(f"<li>☐ {E(c)}</li>" for c in f["criteres"])
    return f"""<div class="f-band prof-band">{E(kind)}</div>
<h1 class="f-title">{E(title)}</h1>
<div class="tablewrap"><table>{meta}</table></div>
<h2>🎯 Objectif et lien avec les programmes</h2>
<p><b>À la fin de la séance, l’élève sait</b> {E(f['apprendre'])}</p>
<p><b>Programmes :</b> {E(f['competences'])}</p>
<h2>⏱ Déroulé de la séance</h2>
<div class="tablewrap"><table><tr><th>Durée</th><th>Phase</th><th>Ce que font l’enseignant et les élèves</th></tr>{phases}</table></div>
<h2>📋 Ce qu’on attend des élèves</h2><ul>{att}</ul>
{corrige_html}
<h2>⚠️ Erreurs fréquentes et remédiations</h2>
<div class="tablewrap"><table><tr><th>Ce qu’on observe</th><th>Comment réagir</th></tr>{err}</table></div>
<h2>🪜 Différencier</h2><p>{E(diff)}</p>
<h2>✅ Critères de réussite observables</h2><ul class="f-check">{crit}</ul>
<p class="meta" style="font-size:.9rem">Pour observer dans la durée : <a href="{root}evaluer.html">grille d’observation formative</a>.</p>
<h2>📝 Trace écrite proposée</h2><div class="f-trace">{E(f['trace'])}</div>
<h2>🚀 Prolongement</h2><p>{E(prolong)}</p>
<div class="actions no-print"><a class="btn" href="{root}{eleve_url}.html">Voir la fiche élève</a></div>"""


def build_fiches():
    # ---------- Défis
    for d in DEFIS:
        n = d["n"]; f = FD[n]; base = defi_url(n); root = rel(1)
        tools = ""
        if f["blocs"]:
            chips = "".join(f'<span class="f-bloc" style="--c:{CAT_COLORS.get(c, "#666")}"><small>{E(c)}</small>{E(b)}</span>' for c, b in f["blocs"])
            tools = f'<div class="f-box f-tools"><h2>🧩 Ma boîte à outils MakeCode</h2><p class="meta">Catégorie (couleur) et bloc à aller chercher :</p><div>{chips}</div></div>'
        body = (toolbar(root, base, "Retour à la fiche du défi", base + "-prof", "Fiche professeur →") +
                '<article class="fiche">' + eleve_head(f"Fiche élève · Défi {n:02d} · {d['notion']}", d["titre"], d["probleme"], f["apprendre"], d["materiel"]) +
                f'<div class="f-mission"><b>Ma mission :</b> {E(d["mission"])}</div>' + tools + eleve_steps(f["etapes"]) +
                eleve_end(f["verifier"], f["bonus"], d["indice"]) + "</article>")
        write(base + "-eleve", layout(base + "-eleve", f"Fiche élève · {d['titre']}", body, [("Défis", "defis"), (d["titre"], base), ("Fiche élève", None)]))
        algo = "".join(f"<li>{E(a)}</li>" for a in d["algo"])
        cor = f'<h3>Corrigé</h3><div class="algo"><b>L’algorithme en mots</b><ol>{algo}</ol></div>'
        if d.get("bug"):
            cor += "<p><b>Programme bogué à distribuer :</b></p>" + code_block(f"pbug{n}", d["bug"], "Programme bogué").replace("<details>", "<details open>", 1)
        if d["code"]:
            cor += code_block(f"pcode{n}", d["code"]).replace("<details>", "<details open>", 1)
        meta = [("Niveau", " · ".join(d["niveaux"])), ("Durée", f"{d['duree']} min"), ("Notion", E(d["notion"])), ("Discipline", E(d["disc"])),
                ("Matériel", E(d["materiel"])), ("Organisation", "Binômes (ou groupes de 3 aux rôles tournants)"), ("Carte", E(d["version"]))]
        body = (toolbar(root, base, "Retour à la fiche du défi", base + "-eleve", "Fiche élève →") + '<article class="fiche">' +
                prof_sheet(f"Fiche professeur · Défi {n:02d}", d["titre"], meta, f, cor, d["diff"], d["prolong"], base + "-eleve", root) + "</article>")
        write(base + "-prof", layout(base + "-prof", f"Fiche professeur · {d['titre']}", body, [("Défis", "defis"), (d["titre"], base), ("Fiche professeur", None)]))

    # ---------- Débranché
    for a in DEBRANCHE:
        f = FB[a["slug"]]; base = f"debranche/{a['slug']}"; root = rel(1)
        c1 = a["cycles"] == ["C1"]
        kind = "Fiche atelier (lue par l’adulte)" if c1 else "Fiche élève"
        body = (toolbar(root, base, "Retour à l’activité", base + "-prof", "Fiche professeur →") +
                f'<article class="fiche{" c1" if c1 else ""}">' + eleve_head(f"{kind} · Activité débranchée", a["titre"], a["objectif"], f["apprendre"], a["materiel"], c1) +
                eleve_steps(f["etapes"]) + eleve_end(f["verifier"], f["bonus"], None, c1) + "</article>")
        write(base + "-eleve", layout(base + "-eleve", f"Fiche élève · {a['titre']}", body, [("Activités débranchées", "debranche"), (a["titre"], base), ("Fiche élève", None)]))
        doc = f'<p><b>Document complet :</b> {src_link(a["lien_doc"])}</p>' if a.get("lien_doc") else ""
        cor = f'<h3>Repères pour la mise en commun</h3><p>{E(a["observer"])}</p><p><b>Lien avec l’informatique :</b> {E(a["lien"])}</p>{doc}'
        if a.get("branche"):
            dd = DEFI[a["branche"]]
            prol = f"Sur la carte : défi {dd['n']:02d} « {dd['titre']} »."
        else:
            prol = a["lien"]
        meta = [("Cycle", " · ".join(c.replace("C", "Cycle ") for c in a["cycles"])), ("Niveaux", E(a["niveaux"])), ("Durée", E(a["duree"])),
                ("Notion", E(a["notion"])), ("Discipline", E(a["disc"])), ("Matériel", E(a["materiel"])), ("Source", E(a["source"]))]
        body = (toolbar(root, base, "Retour à l’activité", base + "-eleve", "Fiche élève →") + '<article class="fiche">' +
                prof_sheet("Fiche professeur · Activité débranchée", a["titre"], meta, f, cor, a["diff"], prol, base + "-eleve", root) + "</article>")
        write(base + "-prof", layout(base + "-prof", f"Fiche professeur · {a['titre']}", body, [("Activités débranchées", "debranche"), (a["titre"], base), ("Fiche professeur", None)]))

    # ---------- Laboratoires : fiche d'investigation
    for l in LABOS:
        base = f"labos/{l['slug']}"; root = rel(1)
        steps = [(s, None) for s in l["protocole"]]
        body = (toolbar(root, base, "Retour au laboratoire", base, "Page du laboratoire") + '<article class="fiche">' +
                f'<div class="f-band">Fiche d’investigation · Laboratoire</div><div class="f-who"><span>Nom : ……………………………</span><span>Prénom : ……………………</span><span>Classe : ………</span><span>Date : ……………</span></div>'
                f'<h1 class="f-title">{l["ico"]} {E(l["titre"])}</h1>'
                f'<div class="f-box"><h2>❓ La question</h2><p>{E(l["question"])}</p></div>'
                f'<div class="f-box"><h2>💭 Mon hypothèse</h2><p class="meta">{E(l["hypothese"])}</p>{zone("L2")}</div>'
                f'<h2 class="f-h">🔬 Le protocole</h2><ol class="f-steps">{"".join(f"<li><p>{E(s)}</p></li>" for s in l["protocole"])}</ol>'
                f'<div class="f-box"><h2>📊 Mes mesures</h2>{zone("T:Situation|Mesure|Unité ou remarque:5")}</div>'
                f'<div class="f-box"><h2>🧾 Ma conclusion</h2>{zone("L3")}<p>Mon hypothèse était : ☐ juste &nbsp; ☐ fausse &nbsp; ☐ en partie juste</p></div>'
                f'<div class="f-pouce prof no-print"><b>Pour l’enseignant :</b> {E(l["limites"])}</div></article>')
        write(base + "-eleve", layout(base + "-eleve", f"Fiche d’investigation · {l['titre']}", body, [("Laboratoires", "labos"), (l["titre"], base), ("Fiche d’investigation", None)]))

    # ---------- Projets : carnet de bord
    for p in PROJETS:
        base = f"projets/{p['slug']}"; root = rel(1)
        et = "".join(f"<tr><td>☐</td><td>{E(s)}</td><td></td><td></td></tr>" for s in p["etapes"])
        body = (toolbar(root, base, "Retour au projet", base, "Page du projet") + '<article class="fiche">' +
                f'<div class="f-band">Carnet de bord · Projet</div><div class="f-who"><span>Équipe : ……………………………………………</span><span>Classe : ………</span></div>'
                f'<h1 class="f-title">{p["ico"]} {E(p["titre"])}</h1><p class="f-pb">{E(p["question"])}</p>'
                f'<div class="f-box"><h2>🎯 Le besoin</h2><p>{E(p["besoin"])}</p><p><b>Nos deux critères de réussite :</b></p>{zone("L2")}</div>'
                f'<div class="f-two"><div class="f-box"><h2>💡 Idée 1</h2>{zone("B")}</div><div class="f-box"><h2>💡 Idée 2</h2>{zone("B")}</div></div>'
                f'<div class="f-box"><h2>✔️ Notre choix et pourquoi</h2>{zone("L2")}</div>'
                f'<div class="f-box"><h2>👥 Nos rôles</h2>{zone("T:Concepteur|Programmeur|Testeur|Rapporteur:1")}</div>'
                f'<h2 class="f-h">🗓 Les étapes</h2><table class="z-table"><tr><th>Fait</th><th>Étape</th><th>Date</th><th>Remarque</th></tr>{et}</table>'
                f'<div class="f-box"><h2>🧪 Nos tests</h2>{zone("T:Essai|Ce qui s’est passé|Ce que nous décidons:4")}</div>'
                f'<div class="f-box"><h2>🎤 Notre présentation</h2><p>Notre objet répond-il au besoin ? Comment le savons-nous ?</p>{zone("L3")}</div>'
                f'<div class="f-pouce prof no-print"><b>Critères de validation (enseignant) :</b> {E(p["criteres"])}</div></article>')
        write(base + "-carnet", layout(base + "-carnet", f"Carnet de bord · {p['titre']}", body, [("Projets", "projets"), (p["titre"], base), ("Carnet de bord", None)]))
