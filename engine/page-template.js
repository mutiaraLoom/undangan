/*!
 * Pembuat file index.html untuk satu undangan (demo atau klien).
 * Dipakai oleh generator.html (browser) dan tools/build-demos.js (Node).
 * Meta tag Open Graph ditulis statis supaya preview link di WhatsApp tampil benar.
 */
(function (root) {
  'use strict';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function joinUrl(base, path) {
    if (!base) return '';
    return base.replace(/\/+$/, '') + '/' + String(path).replace(/^\/+/, '');
  }

  /**
   * @param {object} cfg     isi config undangan
   * @param {object} opts    { themes, folder: 'klien'|'demo', version }
   */
  function buildInvitationPage(cfg, opts) {
    opts = opts || {};
    var themes = opts.themes;
    var theme = themes ? themes.get(cfg.theme) : { id: cfg.theme, fonts: '' };
    var v = opts.version || '2.1.0';
    var folder = opts.folder || 'klien';
    var g = (cfg.couple && cfg.couple.groom && cfg.couple.groom.nickname) || 'XXX';
    var b = (cfg.couple && cfg.couple.bride && cfg.couple.bride.nickname) || 'XXX';
    var title = (cfg.meta && cfg.meta.title) || ('The Wedding of ' + g + ' & ' + b);
    var desc = (cfg.meta && cfg.meta.description) || ('Kami mengundang Anda untuk hadir di hari bahagia ' + g + ' & ' + b + '.');
    var pageUrl = cfg.baseUrl && cfg.slug ? joinUrl(cfg.baseUrl, folder + '/' + cfg.slug + '/') : '';
    var cover = cfg.media && (cfg.media.og || cfg.media.cover) || '';
    var ogImage = '';
    if (/^https?:/i.test(cover)) ogImage = cover;
    else if (cover && pageUrl) ogImage = new URL(cover, pageUrl).href;
    var fonts = themes ? themes.fontsUrl(themes.resolveStyle ? themes.resolveStyle(cfg).font : theme) : '';

    return [
      '<!DOCTYPE html>',
      '<html lang="id" data-theme="' + esc(theme.id) + '">',
      '<head>',
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
      '<title>' + esc(title) + '</title>',
      '<meta name="description" content="' + esc(desc) + '">',
      '<meta name="robots" content="noindex, nofollow">',
      '<meta name="theme-color" content="' + esc(themes && themes.resolveStyle ? themes.resolveStyle(cfg).colors.dark : '#333') + '">',
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="' + esc(title) + '">',
      '<meta property="og:description" content="' + esc(desc) + '">',
      pageUrl ? '<meta property="og:url" content="' + esc(pageUrl) + '">' : '',
      ogImage ? '<meta property="og:image" content="' + esc(ogImage) + '">' : '',
      '<meta name="twitter:card" content="summary_large_image">',
      '<link rel="preconnect" href="https://fonts.googleapis.com">',
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
      fonts ? '<link rel="stylesheet" id="theme-fonts" href="' + esc(fonts) + '">' : '',
      '<link rel="stylesheet" href="../../engine/invitation.css?v=' + v + '">',
      '<link rel="stylesheet" id="theme-css" data-theme="' + esc(theme.id) + '" href="../../themes/' + esc(theme.id) + '.css?v=' + v + '">',
      cover ? '<link rel="preload" as="image" href="' + esc(cover) + '">' : '',
      '<script src="config.js?v=' + Date.now().toString(36) + '"></script>',
      '<script src="../../engine/themes.js?v=' + v + '"></script>',
      '<script src="../../engine/invitation.js?v=' + v + '" defer></script>',
      '</head>',
      '<body>',
      '<div id="app"></div>',
      '<noscript><p style="padding:40px;text-align:center">Aktifkan JavaScript untuk membuka undangan ini.</p></noscript>',
      '</body>',
      '</html>',
      ''
    ].filter(function (l) { return l !== ''; }).join('\n') + '\n';
  }

  function buildConfigFile(cfg) {
    return '/*\n' +
      ' * Data undangan: ' + ((cfg.couple && cfg.couple.groom && cfg.couple.groom.nickname) || '') + ' & ' + ((cfg.couple && cfg.couple.bride && cfg.couple.bride.nickname) || '') + '\n' +
      ' * Dibuat dengan generator.html. Untuk mengubah, buka generator.html lalu "Buka config.js".\n' +
      ' */\n' +
      'window.INVITATION_CONFIG = ' + JSON.stringify(cfg, null, 2) + ';\n';
  }

  function parseConfigFile(text) {
    var start = text.indexOf('{');
    var end = text.lastIndexOf('}');
    if (start < 0 || end < start) throw new Error('Format config.js tidak dikenali');
    return JSON.parse(text.slice(start, end + 1));
  }

  var api = { buildInvitationPage: buildInvitationPage, buildConfigFile: buildConfigFile, parseConfigFile: parseConfigFile };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.InvitationPage = api;
})(typeof self !== 'undefined' ? self : this);
