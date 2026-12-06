/* Réponses des participants en direct dans le diaporama du formateur
   + bouton « Nouvelle session » (archive les réponses et repart de zéro).
   Lit les contributions du site de l'atelier (assets/config.js). */
(function () {
  const URL_SCRIPT = window.ATELIER_SCRIPT_URL || '';
  const PERIODE = 8000;
  const DISC = ['Sciences', 'Technologie', 'Mathématiques', 'Français'];
  const COUL = ['#1f6f5c', '#7a4fa3', '#a8453a', '#3a5fa8'];
  const STATIONS = ['1 · Le Monstre', '2 · micro:bit', '3 · NIRD', '4 · Nuit du Code'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let donnees = [], derniere = 0, actifPrec = null, enCours = false, erreur = '';

  async function lire() {
    if (!URL_SCRIPT) { try { return JSON.parse(localStorage.getItem('atelier-contribs')) || []; } catch (e) { return []; } }
    const r = await fetch(URL_SCRIPT + '?t=' + Date.now(), { cache: 'no-store' });
    const j = await r.json();
    if (!j.ok) throw new Error(j.erreur || 'lecture impossible');
    return j.contributions;
  }
  const de = t => donnees.filter(c => c.type === t);
  const notes = k => donnees.filter(c => c.type === 'note' && c.donnees && c.donnees.kind === k);
  const virg = x => { const n = Number(x); return String(isFinite(n) ? Math.round(n * 100) / 100 : x).replace('.', ','); };
  const vide = m => `<p class="lv-vide">${m}</p>`;

  const RENDUS = {
    mots() {
      const n = {};
      de('mot').forEach(c => { const m = (c.donnees.mot || '').toLowerCase().trim(); if (m) n[m] = (n[m] || 0) + 1; });
      const e = Object.entries(n).sort((a, b) => b[1] - a[1]);
      if (!e.length) return [0, vide('Les mots des participants s’afficheront ici.')];
      const max = e[0][1];
      return [de('mot').length, '<div class="lv-nuage">' + e.map(([m, k]) => `<span style="font-size:${(22 + 34 * k / max).toFixed(0)}px;font-weight:${k > 1 ? 800 : 600}">${esc(m)}</span>`).join('') + '</div>'];
    },
    pratiques() {
      const p = de('pratique');
      if (!p.length) return [0, vide('Les projets envoyés depuis le site s’afficheront ici, au fur et à mesure.')];
      return [p.length, '<div class="lv-cartes">' + p.slice().reverse().map(c => { const d = c.donnees || {}; return `<div class="lv-carte"><b>${esc(d.activite || 'Projet')}</b><small>${esc(c.groupe)}${d.niveau ? ' · ' + esc(d.niveau) : ''}${d.lien ? ' · relié à ' + esc(d.lien) : ''}${d.frein ? ' · frein : ' + esc(d.frein) : ''}</small></div>`; }).join('') + '</div>'];
    },
    freins() {
      const p = de('pratique');
      if (!p.length) return [0, vide('Les réponses du mur des pratiques s’afficheront ici.')];
      return [p.length, '<div class="lv-cartes">' + p.map(c => { const d = c.donnees || {}; return `<div class="lv-carte">${d.frein ? `<b>${esc(d.frein)}</b>` : '<b style="color:#8a9696;font-weight:600">Pas de frein indiqué</b>'}<small>${d.niveau ? esc(d.niveau) + ' · ' : ''}${esc(d.activite || '')}${d.lien ? ' · relié à ' + esc(d.lien) : ''}</small></div>`; }).join('') + '</div>'];
    },
    debat(el) {
      const i = +el.dataset.i || 0;
      const reps = de('representation');
      const compte = m => { const n = { accord: 0, desaccord: 0 }; reps.filter(r => (r.donnees.moment || 'debut') === m).forEach(r => { const v = (r.donnees.votes || [])[i]; if (n[v] !== undefined) n[v]++; }); return n; };
      const barre = (lib, n) => { const t = n.accord + n.desaccord; if (!t) return ''; const pa = Math.round(100 * n.accord / t);
        return `<div class="lv-ligne"><span class="lv-lib">${lib}</span><div class="lv-barre"><div class="a" style="width:${pa}%">${n.accord ? 'D’accord · ' + n.accord : ''}</div><div class="d" style="width:${100 - pa}%">${n.desaccord ? 'Pas d’accord · ' + n.desaccord : ''}</div></div></div>`; };
      const d = compte('debut'), f = compte('fin'), tot = d.accord + d.desaccord + f.accord + f.desaccord;
      if (!tot) return [0, vide('Les positions saisies sur le site s’afficheront ici.')];
      return [tot, barre('Début', d) + barre('Fin', f)];
    },
    competences() {
      const cs = de('competence');
      if (!cs.length) return [0, vide('Le tableau se remplira avec les réponses des équipes.')];
      return [cs.length, '<div class="lv-cols">' + DISC.map((d, k) => `<div style="border-top:6px solid ${COUL[k]}"><h4>${d}</h4>` +
        cs.filter(c => c.donnees.discipline === d).sort((a, b) => (b.donnees.necessaire ? 1 : 0) - (a.donnees.necessaire ? 1 : 0))
          .map(c => `<p class="${c.donnees.necessaire ? 'nec' : ''}">${c.donnees.necessaire ? '◉ ' : ''}${esc(c.donnees.texte)}${c.donnees.niveau ? ' <small>(' + esc(c.donnees.niveau.replace('Cycles 2 et 3', 'C2-C3').replace('Cycle ', 'C')) + ')</small>' : ''}</p>`).join('') + '</div>').join('') + '</div>'];
    },
    vote() {
      const v = notes('vote'); if (!v.length) return [0, vide('Votez sur le site : ça tient ou ça casse ?')];
      const t = v.filter(c => c.donnees.vote === 'tient').length, pa = Math.round(100 * t / v.length);
      return [v.length, `<div class="lv-ligne"><div class="lv-barre" style="height:56px;font-size:20px"><div class="a" style="width:${pa}%">${t ? 'Ça tient · ' + t : ''}</div><div class="d" style="width:${100 - pa}%">${v.length - t ? 'Ça casse · ' + (v.length - t) : ''}</div></div></div>` +
        '<div class="lv-cartes" style="margin-top:8px">' + v.filter(c => c.donnees.pourquoi).map(c => `<div class="lv-carte"><b>${c.donnees.vote === 'tient' ? 'Tient' : 'Casse'}</b><small>${esc(c.donnees.pourquoi)}</small></div>`).join('') + '</div>'];
    },
    essais() {
      const pr = notes('prediction'), es = notes('essai');
      const eq = [...new Set([...pr, ...es].map(c => c.groupe))];
      if (!eq.length) return [0, vide('Les prédictions et les essais des équipes s’afficheront ici.')];
      const toutes = es.map(c => +c.donnees.briques || 0), durees = es.filter(c => c.donnees.duree != null).map(c => +c.donnees.duree);
      const moy = a => a.length ? virg((a.reduce((x, y) => x + y, 0) / a.length).toFixed(2)) : '—';
      return [es.length, '<table class="lv-table"><tr><th>Équipe</th><th>Prédiction</th><th>Briques détachées</th><th>Durée (s)</th><th>Cible</th></tr>' + eq.map(g => {
        const p = pr.filter(c => c.groupe === g).pop(), e = es.filter(c => c.groupe === g);
        const ok = e.length && p ? ((p.donnees.prediction === 'tient') === (e[e.length - 1].donnees.briques == 0) ? ' ✓' : ' ✗') : '';
        return `<tr><td><b>${esc(g)}</b></td><td>${p ? (p.donnees.prediction === 'tient' ? 'Tiendra' : 'Cassera') + ok + '<br><small>' + esc(p.donnees.pourquoi) + '</small>' : '—'}</td><td>${e.map(c => esc(c.donnees.briques)).join(' · ') || '—'}</td><td>${e.filter(c => c.donnees.duree != null).map(c => virg(c.donnees.duree)).join(' · ') || '—'}</td><td>${e.map(c => c.donnees.cible ? '✓' : '✗').join(' ') || '—'}</td></tr>`;
      }).join('') + `<tr class="tot"><td colspan="2">Moyennes du groupe</td><td>${moy(toutes)}</td><td>${moy(durees)}</td><td></td></tr></table>`];
    },
    obstacles() {
      const o = notes('obstacle'); if (!o.length) return [0, vide('Les idées fausses des élèves repérées par le groupe s’afficheront ici.')];
      return [o.length, '<div class="lv-cartes">' + o.map(c => `<div class="lv-carte"><b>${esc(c.donnees.texte)}</b><small>${esc(c.groupe)}</small></div>`).join('') + '</div>'];
    },
    stations() {
      const s = de('station');
      if (!s.length) return [0, vide('Les réponses des stations s’afficheront ici.')];
      return [s.length, '<div class="lv-cols">' + STATIONS.map((nom, k) => `<div><h4>${nom}</h4>` +
        s.filter(c => c.donnees.station === k + 1).map(c => `<p><b>${esc(c.groupe)}</b> · ${esc(c.donnees.texte)}</p>`).join('') + '</div>').join('') + '</div>'];
    },
    arguments() {
      const r = de('representation').filter(c => c.donnees && c.donnees.phrase);
      if (!r.length) return [0, vide('Les arguments écrits sur le site (onglet 2 · Débat) s’afficheront ici.')];
      const bloc = (m, t) => { const l = r.filter(c => (c.donnees.moment || 'debut') === m); return l.length ? `<div><h4>${t}</h4>` + l.map(c => `<p>« ${esc(c.donnees.phrase)} » <small>${esc(c.groupe)}</small></p>`).join('') + '</div>' : ''; };
      return [r.length, '<div class="lv-cols" style="grid-template-columns:repeat(2,1fr)">' + bloc('debut', 'Début de séance') + bloc('fin', 'Fin de séance') + '</div>'];
    },
    conception() {
      const p = de('projet'), q = de('equipe');
      if (!p.length && !q.length) return [0, vide('Les projets s’afficheront ici dès qu’une équipe enregistre sa grille (onglet 4 · Concevoir).')];
      const LIB = [['question', 'Vraie question'], ['necessaire', 'Disciplines nécessaires'], ['faisable', 'Faisable']];
      const ponts = d => ['fr', 'ma', 'ar', 'au'].filter(k => d[k]).length;
      return [p.length + q.length, '<div class="lv-cartes">' + p.map(c => { const d = c.donnees || {}, cr = d.crible || [];
        return `<div class="lv-carte"><b>${esc(d.titre || 'Projet sans titre')}</b><small>${esc(c.groupe)}${d.niveau ? ' · ' + esc(d.niveau) : ''} · ${ponts(d)} pont(s) disciplinaire(s)</small><small>${LIB.map(([k, l]) => (cr.includes(k) ? '✔ ' : '○ ') + l).join(' · ')}</small></div>`; }).join('') +
        q.map(c => { const d = c.donnees || {}, n = (d.grille || []).flat().filter(Boolean).length;
        return `<div class="lv-carte"><b>Projet d’école · ${esc(d.ecole || c.groupe)}</b><small>${esc(c.groupe)}${d.cycle ? ' · ' + esc(d.cycle) : ''} · ${n} case(s) remplie(s)</small></div>`; }).join('') + '</div>'];
    },
    projets() {
      const p = de('projet'), r = de('retour'), q = de('equipe');
      if (!p.length && !q.length) return [0, vide('Les projets des équipes s’afficheront ici.')];
      return [p.length + q.length, '<div class="lv-cartes">' + p.map(c => { const d = c.donnees, nr = r.filter(x => x.donnees.cible === c.id).length;
        return `<div class="lv-carte"><b>${esc(d.titre || 'Projet')}</b><small>${esc(c.groupe)}${d.niveau ? ' · ' + esc(d.niveau) : ''}${nr ? ' · ' + nr + ' retour' + (nr > 1 ? 's' : '') : ''}</small>${d.probleme ? `<i>${esc(d.probleme)}</i>` : ''}</div>`; }).join('') +
        q.map(c => { const d = c.donnees || {}, nr = r.filter(x => x.donnees.cible === c.id).length; return `<div class="lv-carte"><b>Projet d’école · ${esc(d.ecole || c.groupe)}</b><small>${esc(c.groupe)}${d.cycle ? ' · ' + esc(d.cycle) : ''}${nr ? ' · ' + nr + ' retour' + (nr > 1 ? 's' : '') : ''}</small>${d.articuler ? `<i>${esc(d.articuler)}</i>` : ''}</div>`; }).join('') + '</div>'];
    },
    engagements() {
      const e = de('engagement');
      if (!e.length) return [0, vide('Les engagements s’afficheront ici.')];
      return [e.length, '<div class="lv-cartes">' + e.map(c => `<div class="lv-carte"><b>${esc(c.donnees.texte)}</b><small>${esc(c.groupe)}</small></div>`).join('') + '</div>'];
    }
  };

  function rendre(racine) {
    racine.querySelectorAll('.live').forEach(el => {
      const f = RENDUS[el.dataset.live]; if (!f) return;
      const [n, h] = f(el);
      el.innerHTML = `<div class="lv-tete"><span class="lv-point${erreur ? ' err' : ''}"></span>${erreur ? 'Connexion impossible : ' + esc(erreur) : 'En direct · ' + n + ' réponse' + (n > 1 ? 's' : '')}</div>` + h;
    });
  }
  async function maj(force) {
    const actif = document.querySelector('.slide.active');
    if (!actif || !actif.querySelector('.live') || enCours) return;
    if (!force && Date.now() - derniere < PERIODE) return;
    enCours = true;
    try { donnees = await lire(); erreur = ''; } catch (e) { erreur = e.message || 'erreur'; }
    derniere = Date.now(); enCours = false;
    rendre(actif);
  }
  setInterval(() => {
    const actif = document.querySelector('.slide.active');
    if (actif !== actifPrec) { actifPrec = actif; if (actif && actif.querySelector('.live')) { rendre(actif); maj(true); } }
    else maj(false);
  }, 1000);

  /* Après une nouvelle session : on oublie aussi ce que cet appareil gardait (brouillon de projet, nom d'équipe)
     et on recharge la vue stagiaire et le mur ouverts dans la page. */
  function repartir() {
    ['atelier-contribs', 'atelier-brouillon', 'atelier-mes-ids', 'atelier-groupe'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    donnees = []; derniere = 0; actifPrec = null;
    document.querySelectorAll('iframe').forEach(f => { if (f.src) { try { f.contentWindow.location.reload(); } catch (e) { f.src = f.src; } } });
  }
  async function nouvelAtelier() {
    if (!URL_SCRIPT) {
      if (!confirm('Nouvelle session : effacer les réponses enregistrées sur cet appareil et repartir d’un mur vide ?')) return;
      repartir(); alert('C’est fait. Le mur est vide.'); return;
    }
    const code = prompt('Nouvelle session : le mur et toutes les réponses de la session précédente vont être vidés.\nRien n’est perdu : elles sont archivées dans un onglet de la feuille Google.\n\nCode formateur :');
    if (code === null) return;
    try {
      const r = await fetch(URL_SCRIPT, { method: 'POST', body: JSON.stringify({ action: 'nouvel_atelier', code: code.trim() }) });
      const j = await r.json();
      if (!j.ok) { alert(j.erreur || 'Opération refusée.'); return; }
      repartir();
      alert(j.archive ? 'Nouvelle session prête. Les réponses précédentes sont dans l’onglet « ' + j.archive + ' » de la feuille. Le mur est vide.' : 'Le mur était déjà vide : la session peut commencer.');
    } catch (e) { alert('Connexion impossible : ' + e.message); }
  }
  function bouton() {
    const ctrl = document.getElementById('ctrl'); if (!ctrl) return;
    const b = document.createElement('button');
    b.id = 'b-nouvel'; b.textContent = 'Nouvelle session'; b.title = 'Vider le mur (les réponses sont archivées) et repartir de zéro';
    b.addEventListener('click', nouvelAtelier);
    ctrl.insertBefore(b, document.getElementById('b-help'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bouton); else bouton();
})();
