/* Vue stagiaire à côté du diaporama formateur.
   Chaque diapositive porte data-tab : l'onglet du site de l'atelier qui correspond à ce temps.
   Le panneau affiche le site de l'atelier et change d'onglet en même temps que les diapositives.
   Touche A ou bouton « Vue stagiaire » pour l'ouvrir ou le fermer. */
(function () {
  const NOMS = { accueil: 'Accueil', accroche: '1 · Le défi', pratiques: '2 · Pratiques', representations: '2 · Vos avis',
    stations: '3 · Stations', ateliers: '4 · Concevoir', mur: '5 · Partage', banque: 'Banque' };
  const LARGEURS = ['36vw', '50vw'];
  const lire = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const css = document.createElement('style');
  css.textContent = `
body.panel-on #viewport{right:var(--pw)}
body.panel-on #ctrl{right:calc(var(--pw) + 14px)}
#panel{position:fixed;top:0;right:0;bottom:0;width:var(--pw);display:none;flex-direction:column;background:#fff;border-left:3px solid #1f6f5c;z-index:30;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
body.panel-on #panel{display:flex}
#panel .pb{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#1f6f5c;color:#fff;font-size:14px;flex-wrap:wrap}
#panel .pb b{flex:1;min-width:140px}
#panel .pb button,#panel .pb a{background:rgba(255,255,255,.16);color:#fff;border:0;border-radius:6px;padding:5px 9px;font:inherit;font-size:13px;cursor:pointer;text-decoration:none}
#panel .pb label{display:flex;align-items:center;gap:4px;font-size:13px;cursor:pointer}
#panel iframe{flex:1;border:0;width:100%;background:#f6f7f6}`;
  document.head.appendChild(css);

  let ouvert = lire('panel-ouvert', false), large = lire('panel-large', 0), suivre = lire('panel-suivre', true), ongletActuel = null, actifPrec = null;
  document.documentElement.style.setProperty('--pw', LARGEURS[large]);

  const panel = document.createElement('aside');
  panel.id = 'panel';
  panel.innerHTML = `<div class="pb"><b>Vue stagiaire · <span id="pn-onglet"></span></b>
    <label title="L'onglet change avec les diapositives"><input type="checkbox" id="pn-suivre"> Suivre les diapos</label>
    <button id="pn-large" title="Élargir ou réduire">⇔</button>
    <a id="pn-ouvrir" target="_blank" rel="noopener" title="Ouvrir dans un nouvel onglet">↗</a>
    <button id="pn-fermer" title="Fermer (A)">✕</button></div><iframe id="pn-frame" title="Site de l'atelier, vue stagiaire"></iframe>`;
  document.body.appendChild(panel);
  const frame = panel.querySelector('#pn-frame');
  panel.querySelector('#pn-suivre').checked = suivre;

  function ongletDe(slide) { return (slide && slide.dataset.tab) || 'accueil'; }
  function afficher(tab) {
    ongletActuel = tab;
    const base = tab.split(':')[0], st = tab.split(':')[1];
    panel.querySelector('#pn-onglet').textContent = (NOMS[base] || base) + (st ? ' · station ' + st : '');
    panel.querySelector('#pn-ouvrir').href = 'atelier.html#' + tab;
    if (!ouvert) return;
    if (!frame.src) { frame.src = 'atelier.html#' + tab; return; }
    try { frame.contentWindow.location.hash = tab; } catch (e) { frame.src = 'atelier.html#' + tab; }
  }
  function basculer(etat) {
    ouvert = etat === undefined ? !ouvert : etat; ecrire('panel-ouvert', ouvert);
    document.body.classList.toggle('panel-on', ouvert);
    if (ouvert) afficher(suivre || !ongletActuel ? ongletDe(document.querySelector('.slide.active')) : ongletActuel);
    dispatchEvent(new Event('resize'));
  }
  panel.querySelector('#pn-fermer').addEventListener('click', () => basculer(false));
  panel.querySelector('#pn-large').addEventListener('click', () => {
    large = 1 - large; ecrire('panel-large', large);
    document.documentElement.style.setProperty('--pw', LARGEURS[large]); dispatchEvent(new Event('resize'));
  });
  panel.querySelector('#pn-suivre').addEventListener('change', e => {
    suivre = e.target.checked; ecrire('panel-suivre', suivre);
    if (suivre) afficher(ongletDe(document.querySelector('.slide.active')));
  });

  setInterval(() => {
    const actif = document.querySelector('.slide.active');
    if (actif === actifPrec) return;
    actifPrec = actif;
    const tab = ongletDe(actif);
    if (suivre && tab !== ongletActuel) afficher(tab);
  }, 400);

  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('textarea,select,input:not([type=checkbox])')) return;
    if ((e.key === 'a' || e.key === 'A') && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); basculer(); }
  });

  function bouton() {
    const ctrl = document.getElementById('ctrl'); if (!ctrl) return;
    const b = document.createElement('button');
    b.id = 'b-panel'; b.textContent = 'Vue stagiaire'; b.title = 'Afficher le site de l’atelier à côté des diapositives (A)';
    b.addEventListener('click', () => basculer());
    ctrl.insertBefore(b, document.getElementById('b-nouvel') || document.getElementById('b-help'));
    const m = document.createElement('button');
    m.id = 'b-mur'; m.textContent = 'Mur'; m.title = 'Afficher le mur commun de tous les stagiaires (M)';
    m.addEventListener('click', ouvrirMur);
    ctrl.insertBefore(m, b.nextSibling);
  }
  function ouvrirMur() {
    suivre = false; ecrire('panel-suivre', false); panel.querySelector('#pn-suivre').checked = false;
    ongletActuel = 'mur';
    if (!ouvert) basculer(true); else afficher('mur');
  }
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('textarea,select,input:not([type=checkbox])')) return;
    if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); ouvrirMur(); }
  });
  bouton();
  if (ouvert) basculer(true);
})();
