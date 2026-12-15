/* Merender katalog dari catalog-config.js + engine/themes.js */
(function () {
  'use strict';
  var C = window.CATALOG_CONFIG || {};
  var T = window.INVITATION_THEMES;
  var FONT = {
    '1-jawa-klasik': "'Cormorant Garamond', serif",
    '2-batik-magenta': "'Playfair Display', serif",
    '3-modern-minimalis': "'Italiana', serif",
    '4-rustic-sage': "'Libre Baskerville', serif",
    '5-royal-navy': "'Cinzel', serif",
    '6-floral-blush': "'Marcellus', serif",
    '7-emerald-islami': "'Amiri', serif"
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function wa(text) {
    var num = String(C.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
  }

  document.querySelectorAll('[data-bind]').forEach(function (el) {
    var v = C[el.getAttribute('data-bind')];
    if (v) el.textContent = v;
  });
  if (C.brand) document.title = C.brand + ' — Katalog Undangan Digital';

  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.href = wa(el.getAttribute('data-wa'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Tema
  var grid = document.getElementById('themeGrid');
  grid.innerHTML = T.list.map(function (th, i) {
    var sw = th.swatch.map(function (c) { return '<i style="background:' + esc(c) + '"></i>'; }).join('');
    return '<article class="theme" style="--t-bg:' + esc(th.swatch[0]) + ';--t-ink:' + esc(th.swatch[1]) + ';--t-acc:' + esc(th.swatch[2]) + '">' +
      '<a class="theme__img" href="demo/' + esc(th.id) + '/" target="_blank" rel="noopener">' +
      '<img src="' + esc(th.thumb) + '" alt="Demo tema ' + esc(th.name) + '" loading="lazy">' +
      '<span class="theme__num">' + String(i + 1).padStart(2, '0') + '</span></a>' +
      '<div class="theme__body"><h3 style="font-family:' + FONT[th.id] + '">' + esc(th.name) + '</h3>' +
      '<p>' + esc(th.tagline) + '</p><div class="swatch">' + sw + '</div>' +
      '<div class="theme__cta"><a class="btn btn--sm" href="demo/' + esc(th.id) + '/" target="_blank" rel="noopener">Lihat Demo</a>' +
      '<a class="btn btn--sm btn--ghost" href="' + esc(wa('Halo, saya mau pesan undangan digital tema ' + th.name + '.')) + '" target="_blank" rel="noopener">Pesan</a></div></div>' +
      '</article>';
  }).join('');

  // Paket
  document.getElementById('packageGrid').innerHTML = (C.packages || []).map(function (p) {
    return '<article class="pkg' + (p.highlight ? ' pkg--hl' : '') + '">' +
      (p.highlight ? '<span class="pkg__badge">Rekomendasi</span>' : '') +
      '<h3>' + esc(p.name) + '</h3><p class="pkg__price">' + esc(p.price) + '</p>' +
      (p.note ? '<p class="pkg__note">' + esc(p.note) + '</p>' : '') +
      '<ul>' + (p.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn' + (p.highlight ? '' : ' btn--ghost') + '" href="' + esc(wa('Halo, saya mau pesan undangan digital paket ' + p.name + '.')) + '" target="_blank" rel="noopener">Pilih ' + esc(p.name) + '</a>' +
      '</article>';
  }).join('');

  // Langkah
  document.getElementById('stepList').innerHTML = (C.steps || []).map(function (s) {
    return '<li><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>';
  }).join('');

  if (C.googleForm) {
    document.getElementById('formNote').hidden = false;
    document.getElementById('formLink').href = C.googleForm;
  }
  if (C.instagram) {
    var ig = document.getElementById('igLink');
    ig.hidden = false;
    ig.href = 'https://instagram.com/' + String(C.instagram).replace(/^@/, '');
    ig.textContent = '@' + String(C.instagram).replace(/^@/, '');
  }
})();
