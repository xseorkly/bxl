/* Réponses des participants en direct dans le diaporama du formateur
   + bouton « Nouvel atelier » (archive les réponses et repart de zéro).
   Lit les contributions du site de l'atelier (assets/config.js). */
(function () {
  const URL_SCRIPT = window.ATELIER_SCRIPT_URL || '';
  const PERIODE = 8000;
  const DISC = ['Français', 'Mathématiques', 'Arts plastiques', 'Sciences et technologie'];
  const COUL = ['var(--fr,#3a5fa8)', 'var(--ma,#a8453a)', 'var(--ar,#7a4fa3)', 'var(--g,#1f6f5c)'];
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
    freins() {
      const p = de('pratique');
      if (!p.length) return [0, vide('Les réponses du mur des pratiques s’afficheront ici.')];
      return [p.length, '<div class="lv-cartes">' + p.map(c => `<div class="lv-carte"><b>${esc(c.donnees.frein || '—')}</b><small>${esc(c.donnees.activite || '')}${c.donnees.lien ? ' · relié à ' + esc(c.donnees.lien) : ''}</small></div>`).join('') + '</div>'];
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
          .map(c => `<p class="${c.donnees.necessaire ? 'nec' : ''}">${c.donnees.necessaire ? '◉ ' : ''}${esc(c.donnees.texte)}</p>`).join('') + '</div>').join('') + '</div>'];
    },
    stations() {
      const s = de('station');
      if (!s.length) return [0, vide('Les réponses des stations s’afficheront ici.')];
      return [s.length, '<div class="lv-cols">' + STATIONS.map((nom, k) => `<div><h4>${nom}</h4>` +
        s.filter(c => c.donnees.station === k + 1).map(c => `<p><b>${esc(c.groupe)}</b> · ${esc(c.donnees.texte)}</p>`).join('') + '</div>').join('') + '</div>'];
    },
    projets() {
      const p = de('projet'), r = de('retour');
      if (!p.length) return [0, vide('Les projets des équipes s’afficheront ici.')];
      return [p.length, '<div class="lv-cartes">' + p.map(c => { const d = c.donnees, nr = r.filter(x => x.donnees.cible === c.id).length;
        return `<div class="lv-carte"><b>${esc(d.titre || 'Projet')}</b><small>${esc(c.groupe)}${d.niveau ? ' · ' + esc(d.niveau) : ''}${nr ? ' · ' + nr + ' retour' + (nr > 1 ? 's' : '') : ''}</small>${d.probleme ? `<i>${esc(d.probleme)}</i>` : ''}</div>`; }).join('') + '</div>'];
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

  async function nouvelAtelier() {
    if (!URL_SCRIPT) {
      if (!confirm('Effacer les réponses enregistrées sur cet appareil et commencer un nouvel atelier ?')) return;
      localStorage.removeItem('atelier-contribs'); donnees = []; derniere = 0; actifPrec = null; return;
    }
    const code = prompt('Nouvel atelier : les réponses actuelles seront archivées dans la feuille Google (rien n’est perdu), et le mur repartira de zéro.\n\nCode formateur :');
    if (code === null) return;
    try {
      const r = await fetch(URL_SCRIPT, { method: 'POST', body: JSON.stringify({ action: 'nouvel_atelier', code: code.trim() }) });
      const j = await r.json();
      if (!j.ok) { alert(j.erreur || 'Opération refusée.'); return; }
      alert(j.archive ? 'C’est fait. Les réponses précédentes sont dans l’onglet « ' + j.archive + ' » de la feuille. Le mur est vide.' : 'Le mur était déjà vide.');
      donnees = []; derniere = 0; actifPrec = null;
    } catch (e) { alert('Connexion impossible : ' + e.message); }
  }
  function bouton() {
    const ctrl = document.getElementById('ctrl'); if (!ctrl) return;
    const b = document.createElement('button');
    b.id = 'b-nouvel'; b.textContent = 'Nouvel atelier'; b.title = 'Archiver les réponses et repartir de zéro';
    b.addEventListener('click', nouvelAtelier);
    ctrl.insertBefore(b, document.getElementById('b-help'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bouton); else bouton();
})();
