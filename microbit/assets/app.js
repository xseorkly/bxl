/* Micro:Lab — scripts communs à toutes les pages.
   Tout ce qui est enregistré (notes, favoris, défis testés, préparation, mode)
   reste dans le navigateur de l'utilisateur (localStorage) : rien n'est envoyé. */
(function () {
  'use strict';
  var PREFIX = 'microlab:';
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(t) { try { return new Date(t).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return ''; } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'text/plain;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  var B = document.body;
  var ROOT = B.getAttribute('data-root') || './';
  var PAGE = B.getAttribute('data-page') || 'index';
  var TITLE = B.getAttribute('data-title') || document.title;

  /* ---------- Menu ---------- */
  var nav = $('#nav'), burger = $('#menuBtn');
  if (burger && nav) burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
  });
  $$('.nav .grp>button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var g = b.parentNode, was = g.classList.contains('open');
      $$('.nav .grp').forEach(function (x) { x.classList.remove('open'); x.firstElementChild.setAttribute('aria-expanded', 'false'); });
      if (!was) { g.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.nav')) $$('.nav .grp').forEach(function (x) { x.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $$('.nav .grp').forEach(function (x) { x.classList.remove('open'); }); closeNotes(); } });

  /* ---------- Affichage enseignant / élève ---------- */
  var modeBtn = $('#modeBtn');
  function setMode(m) {
    B.classList.toggle('eleve', m === 'eleve');
    if (modeBtn) { modeBtn.setAttribute('aria-pressed', m === 'eleve'); modeBtn.textContent = m === 'eleve' ? 'Vue élève' : 'Vue enseignant'; }
    LS.set('mode', m);
  }
  setMode(LS.get('mode', 'prof'));
  if (modeBtn) modeBtn.addEventListener('click', function () { setMode(B.classList.contains('eleve') ? 'prof' : 'eleve'); });

  /* ---------- Notes personnelles ---------- */
  function getNotes() { return LS.get('notes', []); }
  function saveNotes(n) {
    if (!LS.set('notes', n)) { alert('Impossible d’enregistrer : le stockage local est désactivé ou plein dans ce navigateur.'); return false; }
    return true;
  }
  var fab = document.createElement('button');
  fab.className = 'notes-fab no-print'; fab.type = 'button'; fab.setAttribute('aria-controls', 'notesPanel'); fab.setAttribute('aria-expanded', 'false');
  var panel = document.createElement('section');
  panel.className = 'notes-panel no-print'; panel.id = 'notesPanel'; panel.setAttribute('aria-label', 'Mes notes sur cette page');
  B.appendChild(panel); B.appendChild(fab);
  function pageNotes() { return getNotes().filter(function (n) { return n.page === PAGE; }); }
  function renderFab() { var c = pageNotes().length; fab.innerHTML = '✎ Mes notes' + (c ? '<b>' + c + '</b>' : ''); }
  function noteHTML(n) {
    return '<div class="note" data-id="' + n.id + '"><div class="when">' + (n.u && n.u !== n.c ? 'Modifiée le ' + fmt(n.u) : 'Écrite le ' + fmt(n.c)) +
      '</div><div class="txt">' + esc(n.text) + '</div><div class="bt"><button class="linkbtn" data-act="edit">Modifier</button><button class="linkbtn del" data-act="del">Supprimer</button></div></div>';
  }
  function renderPanel() {
    var list = pageNotes().sort(function (a, b) { return b.c - a.c; });
    panel.innerHTML = '<h2>Mes notes</h2><p class="meta" style="font-size:.85rem;color:var(--muted)">Sur la page « ' + esc(TITLE) + ' ». Enregistrées uniquement dans ce navigateur, sur cet appareil.</p>' +
      '<label for="noteNew">Nouvelle note</label><textarea id="noteNew" placeholder="Une idée, une adaptation pour ma classe, un point à vérifier…"></textarea>' +
      '<div class="actions"><button class="btn small" data-act="add">Enregistrer la note</button><button class="btn alt small" data-act="close">Fermer</button></div>' +
      (list.length ? list.map(noteHTML).join('') : '<p style="color:var(--muted)">Aucune note sur cette page pour l’instant.</p>') +
      '<p style="margin-top:12px"><a href="' + ROOT + 'carnet.html">Voir toutes mes notes (Mon carnet) →</a></p>';
  }
  function openNotes() { renderPanel(); panel.classList.add('open'); fab.setAttribute('aria-expanded', 'true'); var t = $('#noteNew'); if (t) t.focus(); }
  function closeNotes() { panel.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); }
  fab.addEventListener('click', function () { panel.classList.contains('open') ? closeNotes() : openNotes(); });
  function addNote(text, page, title) {
    text = (text || '').trim(); if (!text) return false;
    var n = getNotes(); var now = Date.now();
    n.push({ id: uid(), page: page, title: title, text: text, c: now, u: now });
    return saveNotes(n);
  }
  function editNote(id, text) {
    var n = getNotes(); n.forEach(function (x) { if (x.id === id) { x.text = text.trim(); x.u = Date.now(); } }); return saveNotes(n);
  }
  function delNote(id) { return saveNotes(getNotes().filter(function (x) { return x.id !== id; })); }
  function wireNoteActions(root, after) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.getAttribute('data-act'), box = b.closest('.note'), id = box && box.getAttribute('data-id');
      if (act === 'add') { if (addNote($('#noteNew').value, PAGE, TITLE)) { after(); renderFab(); } }
      else if (act === 'close') closeNotes();
      else if (act === 'del') { if (confirm('Supprimer définitivement cette note ?')) { delNote(id); after(); renderFab(); } }
      else if (act === 'edit') {
        var cur = getNotes().filter(function (x) { return x.id === id; })[0]; if (!cur) return;
        box.innerHTML = '<div class="note-edit"><textarea aria-label="Modifier la note">' + esc(cur.text) + '</textarea><div class="actions"><button class="btn small" data-act="save">Enregistrer</button><button class="btn alt small" data-act="cancel">Annuler</button></div></div>';
        box.querySelector('textarea').focus();
      }
      else if (act === 'save') { var v = box.querySelector('textarea').value; if (v.trim()) { editNote(id, v); after(); renderFab(); } }
      else if (act === 'cancel') after();
    });
  }
  wireNoteActions(panel, renderPanel);
  renderFab();

  /* ---------- Favoris et défis testés ---------- */
  function toggleList(key, item) {
    var l = LS.get(key, []), i = l.map(function (x) { return x.id; }).indexOf(item.id);
    if (i >= 0) l.splice(i, 1); else l.push(item);
    LS.set(key, l); return i < 0;
  }
  function inList(key, id) { return LS.get(key, []).some(function (x) { return x.id === id; }); }
  $$('[data-fav],[data-done]').forEach(function (b) {
    var key = b.hasAttribute('data-fav') ? 'favs' : 'done';
    var item = { id: b.getAttribute('data-id'), title: b.getAttribute('data-title'), url: b.getAttribute('data-url') };
    function paint() {
      var on = inList(key, item.id); b.setAttribute('aria-pressed', on);
      b.textContent = key === 'favs' ? (on ? '★ Dans mes favoris' : '☆ Ajouter aux favoris') : (on ? '✓ Testé en classe' : 'Marquer comme testé');
    }
    paint(); b.addEventListener('click', function () { toggleList(key, item); paint(); });
  });
  $$('[data-card-id]').forEach(function (c) {
    var id = c.getAttribute('data-card-id');
    if (inList('favs', id)) c.insertAdjacentHTML('afterbegin', '<span class="tag o" style="position:absolute;right:12px;top:12px">★</span>');
    if (inList('done', id)) c.insertAdjacentHTML('afterbegin', '<span class="tag g" style="position:absolute;right:' + (inList('favs', id) ? '48' : '12') + 'px;top:12px">✓</span>');
  });

  /* ---------- Mon carnet ---------- */
  var carnet = $('#carnet');
  if (carnet) {
    var q = $('#carnetSearch');
    var renderCarnet = function () {
      var all = getNotes(), term = (q && q.value || '').toLowerCase();
      var notes = all.filter(function (n) { return !term || (n.text + ' ' + n.title).toLowerCase().indexOf(term) >= 0; });
      var groups = {};
      notes.forEach(function (n) { (groups[n.page] = groups[n.page] || { title: n.title, list: [] }).list.push(n); });
      var keys = Object.keys(groups).sort(function (a, b) { return groups[a].title.localeCompare(groups[b].title, 'fr'); });
      $('#carnetCount').textContent = all.length + (all.length > 1 ? ' notes enregistrées' : ' note enregistrée') + (term ? ' — ' + notes.length + ' affichée(s)' : '');
      carnet.innerHTML = keys.length ? keys.map(function (k) {
        var g = groups[k];
        return '<div class="card" style="margin:12px 0"><h3 style="margin-top:0"><a href="' + ROOT + k + '.html">' + esc(g.title) + '</a></h3>' +
          g.list.sort(function (a, b) { return b.c - a.c; }).map(noteHTML).join('') + '</div>';
      }).join('') : '<p style="color:var(--muted)">' + (term ? 'Aucune note ne correspond à cette recherche.' : 'Vous n’avez encore écrit aucune note. Sur chaque page, le bouton jaune « Mes notes » en bas à droite permet d’en ajouter.') + '</p>';
      var favs = LS.get('favs', []), done = LS.get('done', []);
      var fl = $('#favList'); if (fl) fl.innerHTML = favs.length ? favs.map(function (f) { return '<li><a href="' + ROOT + esc(f.url) + '">' + esc(f.title) + '</a></li>'; }).join('') : '<li style="list-style:none;margin-left:-20px;color:var(--muted)">Aucun favori. Utilisez « Ajouter aux favoris » sur une fiche.</li>';
      var dl = $('#doneList'); if (dl) dl.innerHTML = done.length ? done.map(function (f) { return '<li><a href="' + ROOT + esc(f.url) + '">' + esc(f.title) + '</a></li>'; }).join('') : '<li style="list-style:none;margin-left:-20px;color:var(--muted)">Aucune activité marquée comme testée.</li>';
      var total = +(B.getAttribute('data-total-defis') || 0), nb = done.filter(function (d) { return d.url && d.url.indexOf('defis/') === 0; }).length;
      var p = $('#doneProgress'); if (p && total) { p.querySelector('span').style.width = Math.min(100, 100 * nb / total) + '%'; $('#doneTxt').textContent = nb + ' défi(s) testé(s) sur ' + total; }
    };
    wireNoteActions(carnet, renderCarnet);
    if (q) q.addEventListener('input', renderCarnet);
    renderCarnet();
    $('#exportJson').addEventListener('click', function () {
      download('mes-notes-microlab.json', JSON.stringify({ app: 'microlab', version: 1, exported: new Date().toISOString(), notes: getNotes(), favs: LS.get('favs', []), done: LS.get('done', []), plan: LS.get('plan', {}) }, null, 2), 'application/json');
    });
    $('#exportTxt').addEventListener('click', function () {
      var out = 'Mes notes Micro:Lab — exportées le ' + fmt(Date.now()) + '\n\n';
      var g = {}; getNotes().forEach(function (n) { (g[n.title] = g[n.title] || []).push(n); });
      Object.keys(g).forEach(function (t) { out += '=== ' + t + ' ===\n'; g[t].forEach(function (n) { out += '- [' + fmt(n.c) + '] ' + n.text + '\n'; }); out += '\n'; });
      download('mes-notes-microlab.txt', out);
    });
    $('#importJson').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result); if (!d || !Array.isArray(d.notes)) throw new Error('format');
          var cur = getNotes(), ids = {}; cur.forEach(function (n) { ids[n.id] = 1; });
          var added = 0; d.notes.forEach(function (n) { if (n && n.id && n.text && !ids[n.id]) { cur.push(n); added++; } });
          saveNotes(cur);
          ['favs', 'done'].forEach(function (k) { if (Array.isArray(d[k])) { var l = LS.get(k, []); d[k].forEach(function (x) { if (!l.some(function (y) { return y.id === x.id; })) l.push(x); }); LS.set(k, l); } });
          alert(added + ' note(s) importée(s). Les notes déjà présentes ont été conservées.'); renderCarnet(); renderFab();
        } catch (err) { alert('Ce fichier n’est pas une sauvegarde Micro:Lab valide.'); }
        e.target.value = '';
      };
      r.readAsText(f);
    });
    $('#clearAll').addEventListener('click', function () {
      if (!getNotes().length) return;
      if (confirm('Effacer TOUTES vos notes de ce navigateur ? Pensez à exporter une sauvegarde avant.') && confirm('Confirmez-vous l’effacement définitif de toutes les notes ?')) { saveNotes([]); renderCarnet(); renderFab(); }
    });
    $('#clearLists').addEventListener('click', function () {
      if (confirm('Vider la liste des favoris et des activités testées ?')) { LS.set('favs', []); LS.set('done', []); renderCarnet(); }
    });
  }

  /* ---------- Filtres de listes ---------- */
  $$('[data-filter-for]').forEach(function (bar) {
    var list = document.getElementById(bar.getAttribute('data-filter-for'));
    var items = $$('[data-item]', list), counter = $('.count', bar.parentNode);
    function apply() {
      var shown = 0;
      items.forEach(function (it) {
        var ok = true;
        $$('[data-key]', bar).forEach(function (f) {
          var v = (f.value || '').trim().toLowerCase(); if (!v) return;
          var k = f.getAttribute('data-key');
          if (k === 'text') ok = ok && it.getAttribute('data-text').toLowerCase().indexOf(v) >= 0;
          else ok = ok && (' ' + (it.getAttribute('data-' + k) || '').toLowerCase() + ' ').indexOf(' ' + v + ' ') >= 0;
        });
        it.hidden = !ok; if (ok) shown++;
      });
      if (counter) counter.textContent = shown + ' résultat(s)';
    }
    $$('[data-key]', bar).forEach(function (f) { f.addEventListener('input', apply); f.addEventListener('change', apply); });
    var reset = $('[data-reset]', bar); if (reset) reset.addEventListener('click', function () { $$('[data-key]', bar).forEach(function (f) { f.value = ''; }); apply(); });
    var params = new URLSearchParams(location.search);
    $$('[data-key]', bar).forEach(function (f) { var p = params.get(f.getAttribute('data-key')); if (p) f.value = p; });
    apply();
  });

  /* ---------- Copier le code ---------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.getElementById(b.getAttribute('data-copy')).textContent;
      var ok = function () { var o = b.textContent; b.textContent = '✓ Copié'; setTimeout(function () { b.textContent = o; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { fallback(t); ok(); }); else { fallback(t); ok(); }
    });
  });
  function fallback(t) { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); }

  /* ---------- Rendu des blocs MakeCode (moteur officiel, en français) ---------- */
  var blockBoxes = $$('.blocks-img[data-code]');
  if (blockBoxes.length) {
    var MC = 'https://makecode.microbit.org/', pending = [], ready = false, frame;
    var send = function (box) {
      frame.contentWindow.postMessage({ type: 'renderblocks', id: box.id, code: document.getElementById(box.getAttribute('data-code')).textContent, options: {} }, MC.replace(/\/$/, ''));
    };
    window.addEventListener('message', function (ev) {
      var m = ev.data; if (!m || m.source !== 'makecode') return;
      if (m.type === 'renderready') { ready = true; pending.forEach(send); pending = []; }
      if (m.type === 'renderblocks') {
        var box = document.getElementById(m.id); if (!box || !m.uri) return;
        box.innerHTML = '<img alt="Programme en blocs MakeCode" src="' + m.uri + '" width="' + m.width + '" height="' + m.height + '">';
        box.setAttribute('data-ok', '1');
      }
    });
    frame = document.createElement('iframe');
    frame.title = 'Moteur de rendu MakeCode'; frame.setAttribute('aria-hidden', 'true'); frame.tabIndex = -1;
    frame.style.cssText = 'position:absolute;width:1px;height:1px;left:-10px;bottom:0;border:0;opacity:0';
    frame.src = MC + '--docs?render=1&lang=fr';
    document.body.appendChild(frame);
    blockBoxes.forEach(function (b) { if (ready) send(b); else pending.push(b); });
    setTimeout(function () {
      blockBoxes.forEach(function (b) { if (!b.getAttribute('data-ok')) b.innerHTML = '<span class="wait">L’aperçu des blocs n’a pas pu être chargé (connexion ou réseau filtré). Utilisez le code ci-dessous : il s’affiche en blocs dès qu’on le colle dans MakeCode.</span>'; });
    }, 25000);
  }

  /* ---------- Vidéos (chargées seulement au clic, sans cookie) ---------- */
  $$('.video[data-yt]').forEach(function (v) {
    var b = v.querySelector('button'); if (!b) return;
    b.addEventListener('click', function () {
      v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.getAttribute('data-yt') + '?autoplay=1&rel=0&cc_load_policy=1&hl=fr&cc_lang_pref=fr" title="' + esc(v.getAttribute('data-title') || 'Vidéo') + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  });

  /* ---------- Matrice 5 × 5 ---------- */
  var P = {
    vide: '0000000000000000000000000', coeur: '0101011111111110111000100', petitcoeur: '0000001010011100010000000',
    sourire: '0000001010000001000101110', triste: '0000001010000000111010001', soleil: '1010101110111110111010101',
    nord: '0010001110101010010000100', est: '0010000010111110001000100', sud: '0010000100101010111000100', ouest: '0010001000111110100000100',
    point: '0000000000001000000000000', ok: '0000000001000101010001000', alerte: '0010000100001000000000100', note: '0011000101001010110011000',
    plein: '1111111111111111111111111', goutte: '0010001110111111111101110'
  };
  function grid(el, clickable) {
    if (!el.children.length) for (var i = 0; i < 25; i++) el.appendChild(document.createElement('i'));
    if (clickable) $$('i', el).forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); }); });
    return function (p) { var s = P[p] || p; $$('i', el).forEach(function (c, i) { c.classList.toggle('on', s[i] === '1'); }); };
  }
  window.MicroLab = { pattern: P };

  /* Maquette de la page « Découvrir la carte » */
  var demo = $('#demoBoard');
  if (demo) {
    var dm = grid($('.mx', demo), true), msg = $('#demoMsg');
    dm('coeur');
    $('#demoA').addEventListener('click', function () { dm('sourire'); msg.textContent = 'Événement : bouton A pressé → le programme affiche un sourire.'; });
    $('#demoB').addEventListener('click', function () { dm('triste'); msg.textContent = 'Événement : bouton B pressé → le programme affiche un visage triste.'; });
    $('#demoClear').addEventListener('click', function () { dm('vide'); msg.textContent = 'Écran effacé. Cliquez sur les cases pour dessiner votre motif.'; });
  }

  /* ---------- Simulations des laboratoires ---------- */
  $$('.sim[data-sim]').forEach(function (s) {
    var type = s.getAttribute('data-sim'), mxEl = $('.mx', s), draw = mxEl ? grid(mxEl) : function () { }, out = $('.out', s);
    var val = $('[data-v=value]', s), thr = $('[data-v=threshold]', s), lab = s.getAttribute('data-label') || 'Valeur';
    function sayVal() { var e = $('.val', s); if (e && val) e.textContent = val.value; var t = $('.thr', s); if (t && thr) t.textContent = thr.value; }
    if (type === 'seuil' || type === 'seuil-haut') {
      var icon = s.getAttribute('data-icon') || 'soleil';
      var up = function () {
        sayVal(); var v = +val.value, th = +thr.value, on = type === 'seuil' ? v < th : v > th;
        draw(on ? icon : 'point');
        out.textContent = lab + ' = ' + v + ', seuil = ' + th + ' : la condition « ' + lab.toLowerCase() + (type === 'seuil' ? ' < ' : ' > ') + 'seuil » est ' + (on ? 'VRAIE, le symbole s’affiche.' : 'FAUSSE, seul un point reste allumé.');
      };
      val.addEventListener('input', up); thr.addEventListener('input', up); up();
    } else if (type === 'valeur') {
      var upv = function () { sayVal(); draw('point'); out.textContent = 'La carte afficherait : ' + val.value + ' ' + (s.getAttribute('data-unit') || '') + '. Comparez avec votre thermomètre de référence.'; };
      val.addEventListener('input', upv); upv();
    } else if (type === 'angle') {
      var upa = function () { sayVal(); var a = +val.value, n = a < 45 || a >= 315; draw(n ? 'nord' : 'point'); out.textContent = 'Cap = ' + a + '°. ' + (n ? 'Le cap est entre 315° et 45° : la flèche indique le nord.' : 'Hors du secteur nord : un point s’affiche.'); };
      val.addEventListener('input', upa); upa();
    } else if (type === 'des') {
      var counts = [0, 0, 0, 0, 0, 0], bars = $('.bars', s), faces = ['0000000000001000000000000', '1000000000000000000000001', '1000000000001000000000001', '1000100000000000000010001', '1000100000001000000010001', '1000110001000001000110001'];
      var paint = function () { var m = Math.max.apply(null, counts) || 1, tot = counts.reduce(function (a, b) { return a + b; }, 0); bars.innerHTML = counts.map(function (c, i) { return '<div style="height:' + (100 * c / m) + '%"><b>' + c + '</b><span>' + (i + 1) + '</span></div>'; }).join(''); out.textContent = tot + ' lancer(s). ' + (tot >= 30 ? 'Les effectifs ne sont jamais parfaitement égaux : c’est normal avec le hasard.' : 'Faites au moins 30 lancers avant de comparer.'); };
      $('[data-act=roll]', s).addEventListener('click', function () { var r = 1 + Math.floor(Math.random() * 6); counts[r - 1]++; draw(faces[r - 1]); paint(); });
      $('[data-act=roll10]', s).addEventListener('click', function () { var r; for (var i = 0; i < 10; i++) { r = 1 + Math.floor(Math.random() * 6); counts[r - 1]++; } draw(faces[r - 1]); paint(); });
      $('[data-act=reset]', s).addEventListener('click', function () { counts = [0, 0, 0, 0, 0, 0]; draw('vide'); paint(); });
      paint();
    } else if (type === 'compte') {
      var n = 0, upc = function () { out.textContent = 'Secousses détectées : ' + n + '. Comparez avec le nombre de pas réellement faits.'; draw(n ? 'ok' : 'vide'); };
      $('[data-act=plus]', s).addEventListener('click', function () { n++; upc(); });
      $('[data-act=parasite]', s).addEventListener('click', function () { n += 1 + Math.floor(Math.random() * 3); upc(); });
      $('[data-act=reset]', s).addEventListener('click', function () { n = 0; upc(); });
      upc();
    } else if (type === 'radio') {
      var upr = function () { sayVal(); out.textContent = 'Émetteur réglé sur le groupe 3, récepteur sur le groupe ' + val.value + '.'; };
      val.addEventListener('input', upr); upr();
      $('[data-act=send]', s).addEventListener('click', function () {
        if (+val.value === 3) { draw('ok'); out.textContent = 'Message « OK » reçu : les deux cartes sont dans le même groupe.'; }
        else { draw('vide'); out.textContent = 'Rien ne s’affiche : le récepteur écoute le groupe ' + val.value + ', le message part sur le groupe 3.'; }
      });
    } else if (type === 'musique') {
      var upm = function () { sayVal(); draw('note'); out.textContent = 'Fréquence : ' + val.value + ' Hz. Plus la fréquence est grande, plus le son est aigu (et non plus fort).'; };
      val.addEventListener('input', upm); upm();
      $('[data-act=play]', s).addEventListener('click', function () {
        try { var C = window.AudioContext || window.webkitAudioContext, ctx = new C(), o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = +val.value; g.gain.value = .08; o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .6); o.onended = function () { ctx.close(); }; } catch (e) { out.textContent = 'Le son n’est pas disponible dans ce navigateur.'; }
      });
    } else if (type === 'robot') {
      var R = { x: 0, y: 5, d: 0 }, goal = { x: 4, y: 1 }, log = [], dirs = ['↑', '→', '↓', '←'], dx = [0, 1, 0, -1], dy = [-1, 0, 1, 0], g = $('.robot', s);
      var upr2 = function () {
        var h = ''; for (var y = 0; y < 6; y++) for (var x = 0; x < 6; x++) h += '<i class="' + (x === goal.x && y === goal.y ? 'goal' : '') + '">' + (x === R.x && y === R.y ? dirs[R.d] : (x === goal.x && y === goal.y ? '★' : '')) + '</i>';
        g.innerHTML = h; out.textContent = (log.length ? 'Programme : ' + log.join(', ') + '. ' : 'Programme vide. ') + (R.x === goal.x && R.y === goal.y ? 'Cible atteinte !' : '');
      };
      $('[data-act=av]', s).addEventListener('click', function () { var nx = R.x + dx[R.d], ny = R.y + dy[R.d]; log.push('avancer'); if (nx >= 0 && nx < 6 && ny >= 0 && ny < 6) { R.x = nx; R.y = ny; } else log[log.length - 1] += ' (mur !)'; upr2(); });
      $('[data-act=g]', s).addEventListener('click', function () { R.d = (R.d + 3) % 4; log.push('tourner à gauche'); upr2(); });
      $('[data-act=d]', s).addEventListener('click', function () { R.d = (R.d + 1) % 4; log.push('tourner à droite'); upr2(); });
      $('[data-act=reset]', s).addEventListener('click', function () { R = { x: 0, y: 5, d: 0 }; log = []; upr2(); });
      upr2();
    }
  });

  /* ---------- Quiz d'autoévaluation ---------- */
  $$('.quiz').forEach(function (qz) {
    qz.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var fb = qz.querySelector('.fb'); var ok = b.hasAttribute('data-ok');
      $$('button', qz).forEach(function (x) { x.classList.remove('sun'); });
      b.classList.add(ok ? 'sun' : 'alt');
      fb.textContent = ok ? '✓ ' + qz.getAttribute('data-why') : 'Pas tout à fait. Relisez la question et essayez une autre réponse.';
    });
  });

  /* ---------- Configurateur de séance ---------- */
  var plan = $('#plan');
  if (plan) {
    var fields = $$('[name]', plan), saved = LS.get('plan', {});
    fields.forEach(function (f) { if (saved[f.name] != null) f.value = saved[f.name]; f.addEventListener('input', store); });
    var stamp = $('#planSaved');
    function store() { var d = {}; fields.forEach(function (f) { d[f.name] = f.value; }); if (LS.set('plan', d) && stamp) stamp.textContent = 'Enregistré dans ce navigateur à ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }); }
    $('#planTxt').addEventListener('click', function () {
      var t = 'PRÉPARATION DE SÉANCE — Micro:Lab\n\n'; fields.forEach(function (f) { var l = plan.querySelector('label[for="' + f.id + '"]'); t += (l ? l.textContent : f.name).toUpperCase() + '\n' + (f.value || '—') + '\n\n'; });
      download('preparation-seance.txt', t);
    });
    $('#planPrint').addEventListener('click', function () { window.print(); });
    $('#planClear').addEventListener('click', function () { if (confirm('Effacer cette préparation ?')) { fields.forEach(function (f) { f.value = f.tagName === 'SELECT' ? f.options[0].value : ''; }); LS.set('plan', {}); if (stamp) stamp.textContent = ''; } });
  }

  /* ---------- Bouton imprimer ---------- */
  $$('[data-print]').forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
})();
