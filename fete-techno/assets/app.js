/* Fête de la techno — scripts communs. Ce qui est enregistré reste dans le navigateur (localStorage). */
(function () {
  'use strict';
  var P = 'fetetechno:';
  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem(P + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(P + k); } catch (e) {} }
  };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* menu mobile */
  var nav = $('#nav'), btn = $('#menuBtn');
  if (btn && nav) btn.addEventListener('click', function () { btn.setAttribute('aria-expanded', nav.classList.toggle('open')); });

  /* vidéos YouTube chargées au clic (page plus légère, pas de cookie avant le clic) */
  $$('.yt').forEach(function (y) {
    var b = $('button', y);
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + y.getAttribute('data-id') + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true; f.title = 'Vidéo du projet';
      y.innerHTML = ''; y.appendChild(f);
    });
  });

  /* simulateur MakeCode chargé à la demande */
  $$('[data-sim]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('.box').querySelector('.sim');
      if (!box.hidden) { box.hidden = true; box.innerHTML = ''; b.textContent = 'Voir le simulateur'; return; }
      box.innerHTML = '<iframe title="Simulateur MakeCode" sandbox="allow-popups allow-forms allow-scripts allow-same-origin" src="https://makecode.microbit.org/---run?id=' + b.getAttribute('data-sim') + '"></iframe>';
      box.hidden = false; b.textContent = 'Masquer le simulateur';
    });
  });

  /* onglets fiche élève / fiche professeur */
  $$('.tabs [data-tab]').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tabs [data-tab]').forEach(function (x) { x.setAttribute('aria-selected', x === t); });
      $$('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t.getAttribute('data-tab'); });
    });
  });

  /* listes à cocher mémorisées */
  $$('.check[data-key]').forEach(function (l) {
    var key = 'check:' + l.getAttribute('data-key'), st = LS.get(key, []);
    $$('input', l).forEach(function (c, i) {
      c.checked = !!st[i];
      c.addEventListener('change', function () { st[i] = c.checked; LS.set(key, st); });
    });
  });

  /* notes du professeur */
  var ta = $('#notes');
  if (ta) {
    var nk = 'notes:' + ta.getAttribute('data-key'), saved = $('#saved'), t;
    ta.value = LS.get(nk, '');
    ta.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { LS.set(nk, ta.value); saved.textContent = 'Enregistré ✓'; setTimeout(function () { saved.textContent = ''; }, 1500); }, 400);
    });
    $('#clearNotes').addEventListener('click', function () {
      if (ta.value && !confirm('Effacer tes notes sur ce projet ?')) return;
      ta.value = ''; LS.del(nk); saved.textContent = 'Notes effacées';
    });
  }

  /* filtre des projets par module */
  var grid = $('#pgrid');
  if (grid) {
    $$('.filters button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.filters button').forEach(function (x) { x.classList.toggle('on', x === b); });
        var f = b.getAttribute('data-f'), n = 0;
        $$('.pcard', grid).forEach(function (c) {
          var ok = !f || (' ' + c.getAttribute('data-mods') + ' ').indexOf(' ' + f + ' ') > -1;
          c.hidden = !ok; if (ok) n++;
        });
        $$('.pgrid', grid).forEach(function (g) {
          var vis = $$('.pcard', g).some(function (c) { return !c.hidden; });
          g.hidden = !vis; var h = g.previousElementSibling; if (h && h.tagName === 'H2') h.hidden = !vis;
        });
        $('#empty').hidden = n > 0;
      });
    });
  }

  /* progression dans le parcours du livre */
  var chk = $$('[data-ch]');
  if (chk.length) {
    var done = LS.get('parcours', {});
    function upd() {
      var n = 0;
      chk.forEach(function (c) { c.closest('.ch').classList.toggle('isdone', c.checked); if (c.checked) n++; });
      $('#pbar').style.width = (100 * n / chk.length) + '%';
      $('#ptxt').textContent = n + ' chapitre' + (n > 1 ? 's' : '') + ' fait' + (n > 1 ? 's' : '') + ' sur ' + chk.length;
    }
    chk.forEach(function (c) {
      c.checked = !!done[c.getAttribute('data-ch')];
      c.addEventListener('change', function () { done[c.getAttribute('data-ch')] = c.checked; LS.set('parcours', done); upd(); });
    });
    upd();
  }
})();
