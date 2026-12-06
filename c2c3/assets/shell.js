/* Structure « Animer » autour du diaporama C2-C3 (même organisation que la page Animer de la formation SNT)
   Barre du haut avec minuteur par temps, sommaire par temps à gauche, navigation en bas, vue stagiaire à droite. */
(function () {
  const TEMPS = [
    {titre: "Accueil", de: 1, a: 3, duree: 0, c: "#2563EB", l: "#E8F0FF"},
    {titre: "1 · Le défi de la chute", de: 4, a: 17, duree: 45, c: "#0D9488", l: "#E0F5F2"},
    {titre: "2 · Où en est-on ?", de: 18, a: 25, duree: 20, c: "#7C3AED", l: "#F1EBFF"},
    {titre: "Pause", de: 26, a: 26, duree: 10, c: "#D97706", l: "#FEF3DC"},
    {titre: "3 · Montée en compétences", de: 27, a: 36, duree: 45, c: "#0284C7", l: "#E3F4FC"},
    {titre: "4 · Concevoir", de: 37, a: 40, duree: 40, c: "#EA580C", l: "#FFEDE2"},
    {titre: "5 · Partage", de: 41, a: 45, duree: 20, c: "#DB2777", l: "#FDE9F3"}
  ];
  const slides = [...document.querySelectorAll('.slide')];
  const tempsDe = i => TEMPS.find(t => i + 1 >= t.de && i + 1 <= t.a) || TEMPS[TEMPS.length - 1];
  const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  function libelle(s) {
    const k = txt(s.querySelector('.kicker')).replace(/^Temps\s*\d+[ab]?\s*·\s*/i, '').replace(/\s*·\s*\d+\s*min$/i, '');
    const t = txt(s.querySelector('h1,h2'));
    if (!k || /^(bilan|transition|pause)$/i.test(k) || k.length < 3) return t.length > 46 ? t.slice(0, 44) + '…' : t;
    return k;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  /* ---------- barre du haut ---------- */
  const top = document.createElement('header'); top.id = 'top';
  top.innerHTML = `<span class="ttl">Sciences et technologie C2-C3 · Animer</span>
    <span class="timer" id="timer">—</span><button id="play">Démarrer</button>
    <button id="t-side">Sommaire</button><button id="t-notes">Notes</button>
    <button id="t-panel">Vue stagiaire</button><button id="t-mur" title="Le mur commun de tous les stagiaires (M)">Mur</button><button id="t-full">Plein écran</button><button id="t-nouvelle" class="dan" title="Vider le mur et les réponses de la session précédente (elles sont archivées dans la feuille Google)">Nouvelle session</button>
    <a href="atelier.html" target="_blank" rel="noopener">Site stagiaire</a><a href="index.html">Accueil du site</a>`;
  document.body.prepend(top);
  /* ---------- sommaire ---------- */
  const side = document.createElement('nav'); side.id = 'side'; side.setAttribute('aria-label', 'Sommaire de la séance');
  document.body.appendChild(side);
  /* ---------- navigation du bas ---------- */
  const nav = document.createElement('footer'); nav.id = 'nav';
  nav.innerHTML = `<span class="pos" id="pos"></span><button id="n-prev">← Précédent</button><button class="next" id="n-next">Suivant →</button>`;
  document.body.appendChild(nav);
  document.body.classList.add('shell');

  const visites = new Set();
  function drawSide() {
    let h = '';
    TEMPS.forEach(T => {
      h += `<h3><span><i style="background:${T.c}"></i>${esc(T.titre)}</span><span>${T.duree ? T.duree + ' min' : ''}</span></h3>`;
      for (let n = T.de; n <= T.a; n++) { const i = n - 1; if (!slides[i]) continue;
        h += `<a href="#${n}" data-i="${i}" class="${i === cur ? 'on' : ''} ${visites.has(i) && i !== cur ? 'done' : ''}">${esc(libelle(slides[i]))}</a>`; }
    });
    side.innerHTML = h;
    side.querySelectorAll('a').forEach(a => a.onclick = e => { e.preventDefault(); go(+a.dataset.i); document.body.classList.remove('side-open'); });
    const on = side.querySelector('a.on'); if (on) on.scrollIntoView({block: 'nearest'});
  }
  /* ---------- minuteur par temps ---------- */
  let left = 0, running = false, tId = null, tempsCourant = null;
  function showT() {
    const el = document.getElementById('timer');
    if (!tempsCourant || !tempsCourant.duree) { el.textContent = '—'; el.classList.remove('over'); }
    else { const n = Math.abs(left); el.textContent = (left < 0 ? '+' : '') + Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); el.classList.toggle('over', left < 0); }
    document.getElementById('play').textContent = running ? 'Pause' : 'Démarrer';
  }
  document.getElementById('play').onclick = () => { running = !running; clearInterval(tId); if (running) tId = setInterval(() => { left--; showT(); }, 1000); showT(); };

  function maj() {
    visites.add(cur);
    const T = tempsDe(cur);
    if (T !== tempsCourant) { tempsCourant = T; left = T.duree * 60; showT(); }
    document.body.style.setProperty('--t', T.c); document.body.style.setProperty('--tl', T.l);
    document.getElementById('pos').innerHTML = `<b>${esc(T.titre)}</b> · diapositive ${cur + 1} / ${slides.length}`;
    drawSide();
  }
  const goDeck = go;
  go = function (n) { goDeck(n); maj(); };

  /* ---------- boutons ---------- */
  document.getElementById('n-prev').onclick = () => go(cur - 1);
  document.getElementById('n-next').onclick = () => go(cur + 1);
  document.getElementById('t-notes').onclick = () => document.getElementById('notes').classList.toggle('on');
  document.getElementById('t-full').onclick = full;
  document.getElementById('t-side').onclick = () => { if (innerWidth <= 900) document.body.classList.toggle('side-open'); else { document.body.classList.toggle('noside'); dispatchEvent(new Event('resize')); } };
  document.getElementById('t-mur').onclick = () => { const b = document.getElementById('b-mur'); if (b) b.click(); };
  document.getElementById('t-nouvelle').onclick = () => { const b = document.getElementById('b-nouvel'); if (b) b.click(); };
  document.getElementById('t-panel').onclick = () => { const b = document.getElementById('b-panel'); if (b) b.click(); };
  setInterval(() => document.getElementById('t-panel').classList.toggle('on', document.body.classList.contains('panel-on')), 300);

  /* ---------- mise à l'échelle des diapositives dans la zone centrale ---------- */
  const stage = document.getElementById('stage'), vp = document.getElementById('viewport');
  function fit2() { const s = Math.min((vp.clientWidth - 40) / 1280, (vp.clientHeight - 40) / 720); stage.style.transform = `scale(${s})`; }
  addEventListener('resize', fit2);
  new ResizeObserver(fit2).observe(vp);

  maj(); fit2();
})();
