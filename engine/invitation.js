/*!
 * Engine undangan digital — 100% statis.
 * Membaca window.INVITATION_CONFIG (dari config.js di folder klien) lalu merender seluruh halaman.
 * Jangan edit file ini untuk mengganti data klien: pakai generator.html.
 */
(function () {
  'use strict';

  var SCRIPT = document.currentScript;
  var BASE = SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/engine\/invitation\.js(\?.*)?$/, '') : '../../';
  var VERSION = '2.6.4';
  var TZ = { WIB: '+07:00', WITA: '+08:00', WIT: '+09:00' };
  var THEMES = window.INVITATION_THEMES;

  var LABELS = {
    coverEyebrow: 'The Wedding of',
    coverTo: 'Kepada Yth. Bapak/Ibu/Saudara/i',
    coverNote: 'Mohon maaf apabila ada kesalahan penulisan nama/gelar',
    openButton: 'Buka Undangan',
    introJawa: 'Sugeng Rawuh',
    introSunda: 'Wilujeng Sumping',
    introSkip: 'Ketuk untuk lewati',
    heroEyebrow: 'The Wedding of',
    coupleEyebrow: 'Mempelai',
    coupleTitle: 'We Are|Getting Married',
    groomLabel: 'The Groom',
    brideLabel: 'The Bride',
    coupleIntro: 'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan putra-putri kami:',
    countdownEyebrow: 'Save the Date',
    countdownTitle: 'Save The|Date',
    countdownDone: 'Hari bahagia telah tiba. Terima kasih atas doa restunya.',
    days: 'Hari', hours: 'Jam', minutes: 'Menit', seconds: 'Detik',
    saveDate: 'Save the Date',
    eventEyebrow: 'Waktu & Tempat',
    eventTitle: 'Wedding|Event',
    until: 'Selesai',
    openMap: 'Buka Google Maps',
    mapEyebrow: 'Lokasi',
    mapTitle: 'Lokasi|Acara',
    storyEyebrow: 'Our Journey',
    storyTitle: 'Our|Love Story',
    galleryEyebrow: 'Moments',
    galleryTitle: 'Our|Moments',
    videoTitle: 'Our|Video',
    rsvpEyebrow: 'RSVP',
    rsvpTitle: 'Konfirmasi|Kehadiran',
    rsvpIntro: 'Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami.',
    name: 'Nama Lengkap',
    attendance: 'Kehadiran',
    attending: 'Hadir',
    notAttending: 'Tidak Hadir',
    guests: 'Jumlah Tamu',
    person: 'orang',
    message: 'Ucapan & Doa',
    messagePlaceholder: 'Tulis ucapan dan doa untuk kedua mempelai…',
    send: 'Kirim Konfirmasi',
    sending: 'Mengirim…',
    sent: 'Terima kasih! Konfirmasi dan ucapan Anda sudah terkirim.',
    sendError: 'Maaf, gagal mengirim. Periksa koneksi lalu coba lagi.',
    nameError: 'Mohon isi nama Anda.',
    demoNote: 'Mode demo: data hanya tersimpan di perangkat ini.',
    wishesEyebrow: 'Wedding Wishes',
    wishesTitle: 'Wedding|Wishes',
    wishesCount: '{n} ucapan',
    wishesEmpty: 'Belum ada ucapan. Jadilah yang pertama!',
    giftEyebrow: 'Wedding Gift',
    giftTitle: 'Wedding|Gift',
    giftIntro: 'Doa restu Anda sudah lebih dari cukup. Namun jika ingin memberi tanda kasih, Anda dapat mengirimkannya melalui:',
    giftAddress: 'Kirim Kado',
    copy: 'Salin',
    copied: 'Berhasil disalin',
    closingEyebrow: 'Terima Kasih',
    closingText: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
    closingSign: 'Kami yang berbahagia,',
    closingTitle: 'Thank|You'
  };

  var ICON = {
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l4 6M21 9l-4 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7l9 6 9-6"/><rect x="3" y="5" width="18" height="14" rx="2"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.3-1.8-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-1.8L9 9.5z"/></svg>',
    gift: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="10" y="26" width="44" height="30" rx="2"/><rect x="7" y="18" width="50" height="9" rx="2"/><path d="M32 18v38M10 38h44" opacity=".55"/><path d="M32 18c-4-8-14-11-15-5-1 5 9 6 15 5zM32 18c4-8 14-11 15-5 1 5-9 6-15 5z"/><circle cx="32" cy="18" r="2.2" fill="currentColor"/><path d="M47 6l1 2.4L50.5 9 48 10l-1 2.4L46 10l-2.5-1L46 8.4z" fill="currentColor" stroke="none" opacity=".7"/></svg>'
  };
  // Watermark vendor di halaman terakhir (bisa ditimpa lewat cfg.brand).
  var BRAND = { name: 'Mutiara Loom', site: 'https://mutiaraloom.github.io/undangan/', wa: '6282217166837', ig: '' };

  var state = { timers: [], cfg: null, style: { backdrop: 'foto' }, orn: '', ornImg: '', L: LABELS, audio: null, wishes: [], gallery: [], globalBound: false };

  /* ======================= Utilitas ======================= */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUrl(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^(https?:|blob:|data:image\/|\.{0,2}\/)/i.test(u)) return u;
    if (/^[\w.\-\/% ]+$/.test(u)) return u; // nama file relatif, mis. cover.webp
    return '';
  }
  function cssUrl(u) { u = safeUrl(u); return u ? "url('" + u.replace(/'/g, '%27') + "')" : 'none'; }
  function enc(s) { return encodeURIComponent(s); }
  function get(o, path, d) {
    var parts = path.split('.');
    for (var i = 0; i < parts.length; i++) { if (o == null) return d; o = o[parts[i]]; }
    return o == null || o === '' ? d : o;
  }
  function t(key, vars) {
    var s = state.L[key] != null ? state.L[key] : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    return s;
  }
  function svg(name) { return (THEMES && THEMES.svg[name]) || ''; }
  function on(root, sel, ev, fn) {
    root.querySelectorAll(sel).forEach(function (el) { el.addEventListener(ev, fn); });
  }
  function every(ms, fn) { var id = setInterval(fn, ms); state.timers.push(id); return id; }
  function initials(cfg) {
    return (get(cfg, 'couple.groom.nickname', 'X').charAt(0) + get(cfg, 'couple.bride.nickname', 'X').charAt(0)).toUpperCase();
  }

  /* ======================= Tanggal ======================= */
  function offsetOf(ev, cfg) { return TZ[ev.timezone] || cfg.utcOffset || '+07:00'; }
  function eventDate(ev, cfg, which) {
    var time = ev[which] || (which === 'end' ? '' : '00:00');
    if (!ev.date || !time) return null;
    var d = new Date(ev.date + 'T' + time + ':00' + offsetOf(ev, cfg));
    return isNaN(d) ? null : d;
  }
  function fmtDay(ev, cfg) {
    if (!ev.date) return 'XXX';
    var d = new Date(ev.date + 'T12:00:00Z');
    if (isNaN(d)) return esc(ev.date);
    return new Intl.DateTimeFormat(cfg.locale || 'id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  }
  function fmtShort(ev) {
    if (!ev || !ev.date) return 'XX . XX . XXXX';
    var p = ev.date.split('-');
    return p[2] + ' . ' + p[1] + ' . ' + p[0];
  }
  function fmtTime(ev) {
    if (!ev.start) return 'XXX';
    return ev.start.replace(':', '.') + ' – ' + (ev.end ? ev.end.replace(':', '.') : t('until')) + ' ' + (ev.timezone || '');
  }
  function coupleText(cfg) { return get(cfg, 'couple.groom.nickname', 'XXX') + ' & ' + get(cfg, 'couple.bride.nickname', 'XXX'); }
  function placeText(ev) { return [ev.venue, ev.address].filter(Boolean).join(', '); }

  function mapsLink(ev) {
    if (ev.mapsUrl && /^https?:/i.test(ev.mapsUrl)) return ev.mapsUrl;
    return 'https://www.google.com/maps/search/?api=1&query=' + enc(placeText(ev) || 'XXX');
  }
  function mapsEmbed(ev) {
    return 'https://maps.google.com/maps?q=' + enc(ev.mapsQuery || placeText(ev) || 'Indonesia') + '&z=16&output=embed';
  }
  function calendarLink(ev, cfg) {
    var s = eventDate(ev, cfg, 'start');
    if (!s) return '#';
    var e = eventDate(ev, cfg, 'end');
    if (!e || e <= s) e = new Date(s.getTime() + 2 * 3600 * 1000);
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); };
    var title = (ev.name || 'Pernikahan') + ' – ' + coupleText(cfg);
    var details = (cfg.calendarDescription || 'Undangan pernikahan ' + coupleText(cfg) + '.') + '\n\n' + location.href.split('?')[0];
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + enc(title) + '&dates=' + f(s) + '/' + f(e) +
      '&details=' + enc(details) + '&location=' + enc(placeText(ev));
  }

  /* ======================= Render bagian ======================= */
  // Judul campuran: "Script|SERIF" → huruf sambung menumpuk di atas huruf kapital.
  function title(txt, cls) {
    var p = String(txt || '').split('|');
    return '<h2 class="ttl reveal' + (cls ? ' ' + cls : '') + '">' +
      (p.length > 1 ? '<span class="ttl__s">' + esc(p[0]) + '</span><span class="ttl__m">' + esc(p.slice(1).join(' ')) + '</span>'
        : '<span class="ttl__s ttl__s--solo">' + esc(p[0]) + '</span>') + '</h2>';
  }
  function head(eyebrow, ttl) {
    return '<div class="sec-head">' + (eyebrow ? '<p class="eyebrow reveal">' + esc(eyebrow) + '</p>' : '') + title(ttl) + '</div>';
  }
  function divider(theme) { return '<span class="divider reveal">' + svg(theme.divider) + '</span>'; }
  /** Ornamen sudut: SVG bawaan (sprite) atau PNG ornamen kustom dari klien. */
  function orn(pos) {
    // Sudut bawah bisa punya gambar sendiri (bunga tegak), supaya bunga tidak tampak terbalik.
    if (state.ornImgB && (pos === 'bl' || pos === 'br')) return '<span class="orn orn--img orn--up orn--' + pos + '" aria-hidden="true"><img src="' + esc(state.ornImgB) + '" alt="" decoding="async"></span>';
    if (state.ornImg) return '<span class="orn orn--img orn--' + pos + '" aria-hidden="true"><img src="' + esc(state.ornImg) + '" alt="" decoding="async"></span>';
    if (!state.orn) return '';
    return '<svg class="orn orn--' + pos + '" viewBox="0 0 200 200" aria-hidden="true"><use href="#o-corner"/></svg>';
  }
  function corners(list) { return list.split(' ').map(orn).join(''); }
  function crown() {
    var ei = state.cfg && themeArt(state.cfg, 'emblem');
    if (ei) return '<div class="crown crown--img reveal reveal--zoom" aria-hidden="true"><img src="' + esc(safeUrl(ei)) + '" alt="" decoding="async"></div>';
    if (!state.orn) return '';
    return '<div class="crown reveal reveal--zoom" aria-hidden="true">' + THEMES.ornament(state.orn, 'crown') + '</div>';
  }
  function garland() {
    var g = state.orn && !state.ornImg && THEMES.ornament(state.orn, 'garland');
    return g ? '<div class="garland" aria-hidden="true">' + g + '</div>' : '';
  }
  function panel(inner, opt) {
    opt = opt || {};
    return '<div class="panel' + (opt.arch ? ' panel--arch' : '') + (opt.crown && state.orn ? ' panel--crown' : '') + (opt.cls ? ' ' + opt.cls : '') + ' reveal' + (opt.anim ? ' reveal--' + opt.anim : '') + '">' +
      // Bunga sudut hanya untuk bingkai KOTAK; bingkai lengkung dibiarkan bersih.
      (opt.corners === false || opt.arch ? '' : corners(opt.corners || 'tl br')) + (opt.crown ? crown() : '') +
      '<div class="panel__in">' + inner + '</div></div>';
  }
  function sprite() {
    if (!state.orn || state.ornImg) return '';
    var inner = THEMES.ornament(state.orn, 'corner').replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return '<svg class="sprite" width="0" height="0" aria-hidden="true"><defs><symbol id="o-corner" viewBox="0 0 200 200">' + inner + '</symbol></defs></svg>';
  }
  function emblem(cfg, theme) {
    var ei = themeArt(cfg, 'emblem');
    if (ei) return '<div class="emblem emblem--img"><img src="' + esc(safeUrl(ei)) + '" alt="" decoding="async"></div>';
    if (theme.emblem === 'crown') return '<div class="emblem">' + THEMES.ornament(state.orn || 'elegan', 'crown') + '</div>';
    return '<div class="emblem">' + svg(theme.emblem) + '</div>';
  }
  function img(src, alt, cls) {
    var u = safeUrl(src);
    if (!u) return '<div class="ph ' + (cls || '') + '">Foto</div>';
    return '<img src="' + esc(u) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async"' + (cls ? ' class="' + cls + '"' : '') + '>';
  }
  function photos(cfg) {
    return [get(cfg, 'media.hero'), get(cfg, 'media.cover')].concat(get(cfg, 'media.gallery') || []).map(safeUrl).filter(function (u, i, a) { return u && a.indexOf(u) === i; });
  }
  /** Paket gambar bawaan tema (ornamen, latar, bunga jatuh) di folder media/. */
  function themeArt(cfg, key) {
    var a = themeOf(cfg).art || {}, v = a[key];
    if (!v) return key === 'petals' ? [] : '';
    var base = cfg.mediaBase || '../../media/';
    return Array.isArray(v) ? v.map(function (x) { return base + x; }) : base + v;
  }
  function themeLayers(cfg) {
    if (cfg.opening === 'scene' || cfg.opening === 'none') return [];
    var list = get(cfg, 'media.layers') || themeOf(cfg).art && themeOf(cfg).art.layers || [];
    var base = get(cfg, 'media.layers') ? '' : (cfg.mediaBase || '../../media/');
    return list.map(function (l) { return { src: safeUrl(base + l.src), role: String(l.role || '').replace(/[^a-z-]/g, '') }; })
      .filter(function (l) { return l.src && l.role; });
  }
  /* ---------- Bingkai lengkung (arch): kartu ivory + foto lengkung + nama + tanggal ----------
     Dipakai di SAMPUL. Semua bagian terpisah & bisa diatur: cfg.cover.eyebrow, cfg.cover.crop {x,y,z}, cfg.arch {frame,text,accent}. */
  function num(v, d) { v = parseFloat(v); return isFinite(v) ? v : d; }
  function hexOr(v) { return /^#[0-9a-f]{3,8}$/i.test(v || '') ? v : ''; }
  function archPhotoStyle(cfg) {
    var c = get(cfg, 'cover.crop') || {};
    var x = Math.max(0, Math.min(100, num(c.x, 50))), y = Math.max(0, Math.min(100, num(c.y, 15))), z = Math.max(1, Math.min(3, num(c.z, 1)));
    return 'object-position:' + x + '% ' + y + '%;transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%';
  }
  /* Sampul: bingkai lengkung sama dengan bingkai foto mempelai; teks di atas & di bawah bingkai. */
  function coverArch(cfg, photo, guest) {
    var ev = (cfg.events || [])[0] || {};
    var a = cfg.arch || {}, vars = '';
    [['frame', '--arch-frame'], ['text', '--arch-text'], ['accent', '--arch-accent']].forEach(function (k) {
      var c = hexOr(a[k[0]]); if (c) vars += k[1] + ':' + c + ';';
    });
    var eb = get(cfg, 'cover.eyebrow');
    eb = eb === '-' ? '' : (eb || t('heroEyebrow'));
    var g = get(cfg, 'couple.groom.nickname', 'XXX'), b = get(cfg, 'couple.bride.nickname', 'XXX');
    return '<div class="cover__inner cover__inner--arch"' + (vars ? ' style="' + vars + '"' : '') + '>' +
      (eb ? '<p class="eyebrow cover__eyebrow">' + esc(eb) + '</p>' : '') +
      '<div class="frame cover__frame' + (hexOr(a.frame) ? ' cover__frame--c' : '') + '"><div class="frame__arch"><span class="cover__ph">' +
      (photo ? '<img src="' + esc(photo) + '" alt="Foto ' + esc(g + ' & ' + b) + '" decoding="async" style="' + archPhotoStyle(cfg) + '">'
        : '<span class="frame__mono script">' + esc(g.charAt(0) + b.charAt(0)) + '</span>') +
      '</span></div></div>' +
      '<div class="cover__top"><h1 class="cover__names script">' + esc(g) + '<span class="amp">&amp;</span>' + esc(b) + '</h1>' +
      '<p class="cover__date">' + esc(fmtDay(ev, cfg)) + '</p></div>' +
      '<div class="cover__bottom"><div class="cover__guest"><span>' + esc(t('coverTo')) + '</span><strong>' + esc(guest || 'Tamu Undangan') + '</strong>' + (guest ? '<small>' + esc(t('coverNote')) + '</small>' : '') + '</div>' +
      '<button type="button" class="btn btn--glow btn--open" id="openBtn">' + esc(t('openButton')) + '</button></div></div>';
  }
  /* Susunan ornamen adegan (sampul / halaman awal) yang bisa diatur sendiri di generator.
     Bawaan tema: art.layout[where]; per klien: style.layout[where] (menimpa per keping).
     Tiap keping: { dx, dy (geser, % kotak), s (skala), z (lapisan), hide, src (ganti gambar) };
     keping tambahan: layout[where].add = [{ src, dx, dy, s, z, hide }]. */
  function sceneLayout(cfg, where) {
    var a = ((themeOf(cfg).art || {}).layout || {})[where] || {}, c = (get(cfg, 'style.layout') || {})[where] || {}, o = {};
    Object.keys(a).forEach(function (k) { o[k] = a[k]; });
    Object.keys(c).forEach(function (k) { o[k] = c[k]; });
    return o;
  }
  // Menempel ke tepi kotak adegan: ax l/r/c (kiri/kanan/tengah), ay t/b (atas/bawah). Titik skala ikut tepi itu.
  function anchorCss(o) {
    var s = '', ax = o.ax, ay = o.ay;
    if (ax === 'l') s += 'left:0;right:auto;margin-left:0;';
    else if (ax === 'r') s += 'right:0;left:auto;margin-right:0;';
    else if (ax === 'c') s += 'left:0;right:0;margin-left:auto;margin-right:auto;';
    if (ay === 't') s += 'top:0;bottom:auto;';
    else if (ay === 'b') s += 'bottom:0;top:auto;';
    if (s) s += 'transform-origin:' + (ax === 'l' ? '0%' : ax === 'r' ? '100%' : '50%') + ' ' + (ay === 't' ? '0%' : ay === 'b' ? '100%' : '50%') + ';';
    return s;
  }
  function arrange(cfg, where, list) {
    var L = sceneLayout(cfg, where), seen = {}, out = [], base = cfg.mediaBase || '../../media/';
    var mk = function (src, role, key, o) {
      o = o && typeof o === 'object' ? o : {};
      var st = '', dx = num(o.dx, 0), dy = num(o.dy, 0), sc = num(o.s, 1);
      if (o.hide) st += 'display:none;';
      st += anchorCss(o);
      if (dx || dy) st += '--ox:calc(' + dx + ' * 1cqw);--oy:calc(' + dy + ' * 1cqh);';
      if (sc !== 1) st += '--os:' + Math.max(0.1, Math.min(5, sc)) + ';';
      if (num(o.r, 0)) st += 'rotate:' + Math.max(-180, Math.min(180, num(o.r, 0))) + 'deg;';
      if (o.fx) st += '--fx:-1;';
      if (o.z != null && isFinite(o.z)) st += 'z-index:' + Math.round(o.z) + ';';
      var s2 = o.file ? safeUrl(o.file) : o.src ? safeUrl(base + o.src) : src;
      var fxa = /^(flap|flutter|float|sway|pulse|spin|shine)$/.test(o.a || '') ? o.a : '';
      // Efek muncul (e), mulai detik ke- (t, dihitung setelah gunungan pembuka), durasi (ed).
      var fxe = /^(fade|zoomfull|zoomin|zoomout|zoominout|zoomoutin|rise|drop|left|right|bloom|flip|pop|none)$/.test(o.e || '') ? o.e : '', et = o.t != null && isFinite(o.t) ? Math.max(0, Math.min(20, +o.t)) : null, ed = o.ed != null && isFinite(o.ed) ? Math.max(0.2, Math.min(6, +o.ed)) : null;
      if (fxe) st += '--enter:ly-e-' + fxe + ';';
      if (et != null) st += '--d:calc(' + et + 's + var(--d0, 0s));';
      if (ed != null) st += '--ed:' + ed + 's;';
      return s2 ? { src: s2, role: role, key: key, st: st, back: !!o.back, a: fxa, e: !!(fxe || et != null || ed != null) } : null;
    };
    list.forEach(function (l) {
      var r = l.role; seen[r] = (seen[r] || 0) + 1;
      var k = seen[r] > 1 ? r + seen[r] : r, p = mk(l.src, r, k, L[k]);
      if (p) out.push(p);
    });
    var fr = out.length && /frame$/.test(out[out.length - 1].role) ? out.pop() : null;
    (Array.isArray(L.add) ? L.add : []).forEach(function (o, i) { var p = o && (o.src || o.file) && mk('', 'extra', 'add' + i, o); if (p) out.push(p); });
    if (fr) out.push(fr);
    return out;
  }
  /* Efek gerak per ornamen (a): flap = kupu-kupu mengepak (gambar dibelah 2 sayap), flutter = mengepak sambil terbang kecil,
     float = melayang naik-turun, sway = bergoyang, pulse = bernapas, spin = berputar pelan, shine = berkilau. */
  function piece(cls, p, i) {
    var src = esc(p.src), inner = '<img src="' + src + '" alt="" decoding="async">';
    if (p.a === 'flap' || p.a === 'flutter') inner = '<span class="fxw"><img class="fxw-l" src="' + src + '" alt="" decoding="async"><img class="fxw-r" src="' + src + '" alt="" decoding="async"></span>';
    return '<span class="' + cls + ' ' + cls + '--' + p.role + (p.a ? ' fxa fxa--' + p.a : '') + (p.e ? ' fxe' : '') + '" data-k="' + esc(p.key) + '" style="--i:' + i + ';--src:' + cssUrl(p.src).replace(/"/g, '') + ';' + p.st + '" aria-hidden="true">' + inner + '</span>';
  }
  /* Ornamen tambahan di bagian lain (mempelai, acara, galeri, …): bawaan di depan kartu/teks; back = di belakang. */
  function decorate(app, cfg) {
    var lay = get(cfg, 'style.layout') || {}, tl = (themeOf(cfg).art || {}).layout || {}, ws = {};
    Object.keys(tl).concat(Object.keys(lay)).forEach(function (w) { if (w !== 'cover' && w !== 'hero') ws[w] = 1; });
    Object.keys(ws).forEach(function (w) {
      var sec = /^[a-z0-9-]+$/.test(w) && app.querySelector('section#' + w);
      if (!sec) return;
      var ps = arrange(cfg, w, []), back = '', front = '';
      ps.forEach(function (p, i) { if (p.back) back += piece('sd', p, i); else front += piece('sd', p, i); });
      sec.classList.add('sec--deco');
      var bgEl = sec.querySelector(':scope > .sbg'), bh = '<div class="sdeco" data-where="' + w + '" aria-hidden="true">' + back + '</div>';
      if (bgEl) bgEl.insertAdjacentHTML('afterend', bh); else sec.insertAdjacentHTML('afterbegin', bh);
      sec.insertAdjacentHTML('beforeend', '<div class="sdeco sdeco--front" data-where="' + w + '" aria-hidden="true">' + front + '</div>');
    });
  }
  /* Gaya teks per halaman: style.text[where][slot] = { font, color, s, dx, dy } → satu <style>. */
  function textStyles(cfg) {
    var T2 = get(cfg, 'style.text') || {}, css = '', fams = {}, SL = THEMES.textSlots || {};
    var clean = function (v) { return String(v || '').replace(/[^#\w\s.,()%-]/g, ''); };
    Object.keys(T2).forEach(function (w) {
      if (!/^[a-z0-9-]+$/.test(w)) return;
      var slots = SL[w] || SL.section || [];
      slots.forEach(function (sl) {
        var o = T2[w][sl[0]];
        if (!o || typeof o !== 'object') return;
        var sel = sl[2].replace('#ID', '#' + w), r = '', c = '';
        var dx = num(o.dx, 0), dy = num(o.dy, 0), sc = num(o.s, 1);
        if (dx || dy) r += 'translate:calc(' + dx + ' * 1cqw) calc(' + dy + ' * 1cqw);';
        if (sc !== 1) r += 'scale:' + Math.max(0.3, Math.min(4, sc)) + ';';
        if (o.font) { var f = clean(o.font); fams[f] = 1; c += 'font-family:"' + f + '",serif!important;'; }
        if (/^#[0-9a-f]{3,8}$/i.test(o.color || '')) c += 'color:' + o.color + '!important;-webkit-text-fill-color:' + o.color + '!important;';
        var TT = { up: 'uppercase', low: 'lowercase', cap: 'capitalize', none: 'none' };
        if (TT[o.tt]) c += 'text-transform:' + TT[o.tt] + '!important;';
        if (o.b === true) c += 'font-weight:700!important;'; else if (o.b === false) c += 'font-weight:400!important;';
        if (o.it === true) c += 'font-style:italic!important;'; else if (o.it === false) c += 'font-style:normal!important;';
        if (o.ls != null && isFinite(o.ls)) c += 'letter-spacing:' + Math.max(-0.1, Math.min(1, +o.ls)) + 'em!important;';
        if (r) css += sel + '{' + r + '}';
        if (c) css += sel + ',' + sel + ' *{' + c + '}';
      });
    });
    var st = document.getElementById('inv-text-css');
    if (!st) { st = document.createElement('style'); st.id = 'inv-text-css'; document.head.appendChild(st); }
    st.textContent = css;
    var fl = document.getElementById('inv-text-fonts'), names = Object.keys(fams);
    if (!names.length) { if (fl) fl.remove(); return; }
    var href = 'https://fonts.googleapis.com/css2?' + names.map(function (n) { return 'family=' + n.trim().replace(/\s+/g, '+'); }).join('&') + '&display=swap';
    if (!fl) { fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.id = 'inv-text-fonts'; document.head.appendChild(fl); }
    if (fl.getAttribute('href') !== href) fl.href = href;
  }
  function renderLayers(layers, cfg) {
    var over = layers.some(function (l) { return l.role === 'overture'; });
    return '<div class="layers' + (over ? ' layers--overture' : '') + '" id="layers" aria-hidden="true"><div class="layers__box" data-where="hero">' +
      arrange(cfg, 'hero', layers).map(function (p, i) { return piece('ly', p, i); }).join('') + '</div></div>';
  }
  /* Hewan bergerak dari paket tema (art.fauna): kupu-kupu mengepak (satu gambar dibelah dua sayap),
     merpati melintas, kawanan burung jauh. Hanya hiasan, tidak bisa diklik. */
  function fauna(cfg, where) {
    var f = themeOf(cfg).art && themeOf(cfg).art.fauna;
    if (!f || get(cfg, 'style.fauna') === false) return '';
    if (where === 'cover' && !f.cover) return ''; // bawaan: hewan baru muncul setelah undangan dibuka
    var base = cfg.mediaBase || '../../media/';
    var u = function (k) { return f[k] ? esc(safeUrl(base + f[k])) : ''; };
    var fly = u('fly'), bird = u('bird'), flock = u('flock'), mist = u('mist'), h = '';
    // Gerak suasana (halaman awal): kabut bergeser, kilau cahaya melayang.
    if (mist && where === 'hero') h += '<span class="fa-mist" style="--src:url(' + mist + ')"></span><span class="fa-mist fa-mist--2" style="--src:url(' + mist + ')"></span>';
    if (f.sparks && where === 'hero') for (var k = 0; k < 14; k++) h += '<i class="fa-spark" style="--k:' + k + '"></i>';
    if (flock && where === 'cover') h += '<span class="fa-flock"><img src="' + flock + '" alt=""></span>';
    if (bird) h += '<span class="fa-bird fa-bird--' + where + '"><img src="' + bird + '" alt=""></span>';
    if (fly) [1, 2, 3].forEach(function (n) {
      h += '<span class="fa-fly fa-fly--' + n + '"><span class="fa-fly__b"><img class="fa-w fa-w--l" src="' + fly + '" alt=""><img class="fa-w fa-w--r" src="' + fly + '" alt=""></span></span>';
    });
    return h ? '<div class="fauna fauna--' + where + '" aria-hidden="true">' + h + '</div>' : '';
  }
  function illustration(cfg) { return safeUrl(get(cfg, 'media.backdrop') || themeArt(cfg, 'backdrop') || get(cfg, 'media.sceneBg')); }
  /* Latar per bagian (foto atau video), bisa diatur sendiri lewat media.bg.<bagian>.
     Kosong = otomatis memakai foto galeri / gambar latar tema, jadi tidak polos. */
  var BG_PICK = { hero: -1, quote: 0, couple: 1, countdown: 2, events: 3, story: 4, gift: 0 };
  function secBgUrl(cfg, key) {
    var own = get(cfg, 'media.bg.' + key);
    if (own === '-') return '';
    if (own) return safeUrl(own);
    if (key === 'countdown' && get(cfg, 'media.countdown')) return safeUrl(cfg.media.countdown);
    var pool = photos(cfg);
    var i = BG_PICK[key];
    if (i >= 0 && pool.length) return pool[i % pool.length];
    return illustration(cfg);
  }
  function isVideo(u) { return /\.(mp4|webm|mov)(\?|#|$)/i.test(u || ''); }
  function bgMedia(u) {
    if (!u) return '';
    return '<div class="sbg" aria-hidden="true"><div class="sbg__m">' +
      (isVideo(u) ? '<video src="' + esc(u) + '" autoplay muted loop playsinline webkit-playsinline preload="metadata"></video>'
        : '<img src="' + esc(u) + '" alt="" loading="lazy" decoding="async">') +
      '</div><div class="sbg__veil"></div></div>';
  }
  function secOpen(cfg, key, cls, id) {
    var u = secBgUrl(cfg, key);
    return '<section class="sec' + (cls ? ' ' + cls : '') + (u ? ' sec--bg' : '') + '"' + (id ? ' id="' + id + '"' : '') + '>' + bgMedia(u);
  }

  /* ---------- Latar tetap di belakang seluruh undangan ---------- */
  function renderStage(cfg) {
    var mode = state.style.backdrop, list = [];
    if (mode === 'ilustrasi') list = [illustration(cfg)].filter(Boolean);
    if (mode === 'foto' || (mode === 'ilustrasi' && !list.length)) list = photos(cfg).slice(0, 6);
    if (mode === 'polos') list = [];
    return '<div class="stage stage--' + (list.length ? mode : 'polos') + '" id="stage" aria-hidden="true">' +
      list.map(function (u, i) { return '<div class="stage__slide' + (i === 0 ? ' is-on' : '') + '" style="background-image:' + cssUrl(u) + '"></div>'; }).join('') +
      '<div class="stage__tint"></div></div>';
  }

  function renderCover(cfg, theme, guest) {
    var ev = (cfg.events || [])[0] || {};
    if (get(cfg, 'cover.layout') === 'arch') {
      var cp = safeUrl(get(cfg, 'media.cover') || get(cfg, 'media.coupleArt'));
      var cb = get(cfg, 'media.bg.cover');
      cb = cb === '-' ? '' : safeUrl(cb || illustration(cfg) || photos(cfg)[0] || '');
      return '<section class="cover cover--arch" id="cover" aria-label="Sampul undangan">' +
        '<div class="cover__bg"></div>' + bgMedia(cb) + coverArch(cfg, cp, guest) + '</section>';
    }
    // Sampul klasik = TEKS SAJA di atas latar ilustrasi tema (tanpa foto/karakter pengantin).
    var own = get(cfg, 'media.bg.cover');
    var bg = own === '-' ? '' : safeUrl(own || illustration(cfg));
    // Foto klien sebagai latar sampul: posisi/zoom/lapisan terang dari style.coverPhoto { x, y, z, veil, scene }.
    var cph = own && own !== '-' ? get(cfg, 'style.coverPhoto') || {} : null, bgSt = bg ? 'background-image:' + cssUrl(bg) + ';' : '';
    if (cph) {
      var px = num(cph.x, 50), py = num(cph.y, 40), pz = num(cph.z, 1);
      bgSt += 'background-position:' + px + '% ' + py + '%;' + (pz !== 1 ? 'scale:' + pz + ';transform-origin:' + px + '% ' + py + '%;' : '');
    }
    var wd = (function () {
      if (!ev.date) return '';
      var d = new Date(ev.date + 'T12:00:00Z');
      return isNaN(d) ? '' : new Intl.DateTimeFormat(cfg.locale || 'id-ID', { weekday: 'long', timeZone: 'UTC' }).format(d);
    })();
    var ct = state.orn ? themeArt(cfg, 'coverTop') : [];
    var top = ct.length ? '<div class="ctop' + (ct.length === 1 ? ' ctop--solo' : '') + '" aria-hidden="true">' +
      (ct[1] ? '<img class="ctop__m" src="' + esc(safeUrl(ct[1])) + '" alt="">' : '') +
      '<img class="ctop__l" src="' + esc(safeUrl(ct[0])) + '" alt="">' +
      '<img class="ctop__r" src="' + esc(safeUrl(ct[0])) + '" alt="">' +
      (ct[2] ? '<img class="ctop__h" src="' + esc(safeUrl(ct[2])) + '" alt="">' : '') +
      (ct[3] ? '<img class="ctop__c" src="' + esc(safeUrl(ct[3])) + '" alt="">' : '') + '</div>' : '';
    // Adegan sampul dari paket tema (rumah, pohon, bunga) — tiap keping punya peran & posisi sendiri di CSS tema.
    var scn = state.orn && (!cph || cph.scene !== false) && themeOf(cfg).art && themeOf(cfg).art.coverScene || [];
    var base = cfg.mediaBase || '../../media/';
    // Tema tanpa adegan sampul tetap bisa diberi ornamen tambahan sendiri (style.layout.cover.add).
    var pcs = state.orn ? arrange(cfg, 'cover', scn.map(function (l) {
      return { src: safeUrl(base + l.src), role: String(l.role || '').replace(/[^a-z0-9-]/g, '') };
    })) : [];
    var scene = pcs.length ? '<div class="cscene' + (scn.length ? '' : ' cscene--extra') + '" data-where="cover" aria-hidden="true">' + pcs.map(function (p, i) { return piece('cs', p, i); }).join('') + '</div>' : '';
    if (scn.length) top = '';
    var gl = top || scn.length ? '' : garland();
    return '<section class="cover cover--text' + (cph ? ' cover--photo' : '') + (gl ? ' cover--garland' : '') + (top ? ' cover--top' : '') + (scn.length ? ' cover--scene' : '') + '" id="cover" aria-label="Sampul undangan">' +
      '<div class="cover__bg"' + (bgSt ? ' style="' + bgSt + '"' : '') + '></div>' +
      (cph ? '<div class="cover__veil" style="opacity:' + Math.max(0, Math.min(0.95, num(cph.veil, 0.2))) + '"></div>' : '') +
      '<div class="cover__shade"></div>' + scene + fauna(cfg, 'cover') + gl + top + (scene ? '' : corners(top ? 'bl br' : 'tl br')) +
      '<div class="cover__inner"><div class="cover__top">' +
      '<p class="eyebrow">' + esc(t('coverEyebrow')) + '</p>' +
      '<h1 class="cover__names script"><span class="cover__n">' + esc(get(cfg, 'couple.groom.nickname', 'XXX')) + '</span><span class="amp">&amp;</span><span class="cover__n">' + esc(get(cfg, 'couple.bride.nickname', 'XXX')) + '</span></h1>' +
      '<div class="cover__rule" aria-hidden="true"><i></i><b></b><i></i></div>' +
      '<p class="cover__date">' + (wd ? '<span>' + esc(wd) + '</span>' : '') + esc(fmtShort(ev)) + '</p></div><div class="cover__bottom">' +
      '<div class="cover__guest"><span>' + esc(t('coverTo')) + '</span><strong>' + esc(guest || 'Tamu Undangan') + '</strong>' + (guest ? '<small>' + esc(t('coverNote')) + '</small>' : '') + '</div>' +
      '<button type="button" class="btn btn--glow btn--open" id="openBtn">' + esc(t('openButton')) + '</button>' +
      '</div></div></section>';
  }

  function renderHero(cfg, theme) {
    var ev = (cfg.events || [])[0] || {};
    var vid = safeUrl(get(cfg, 'media.openingVideo'));
    var poster = safeUrl(get(cfg, 'media.hero') || get(cfg, 'media.cover'));
    var layers = !vid ? themeLayers(cfg) : [];
    var sBg = !vid && !layers.length && safeUrl(get(cfg, 'media.sceneBg'));
    var sFg = sBg && safeUrl(get(cfg, 'media.sceneFg'));
    var art = !poster && !layers.length && safeUrl(get(cfg, 'media.coupleArt'));
    if (layers.length) {
      var hb = get(cfg, 'media.bg.hero');
      hb = hb === '-' ? '' : safeUrl(hb || illustration(cfg));
      return '<section class="hero hero--layers" id="home"><div class="hero__bg"></div>' + bgMedia(hb) + renderLayers(layers, cfg) + fauna(cfg, 'hero') +
        '<div class="hero__inner"><p class="eyebrow">' + esc(t('heroEyebrow')) + '</p>' +
        '<h2 class="hero__names script">' + esc(get(cfg, 'couple.groom.nickname', 'XXX')) + '<span class="amp">&amp;</span>' + esc(get(cfg, 'couple.bride.nickname', 'XXX')) + '</h2>' +
        '<p class="hero__date">' + esc(fmtDay(ev, cfg)) + '</p></div><span class="scroll-hint" aria-hidden="true"></span></section>';
    }
    return '<section class="hero' + (vid ? ' hero--video' : sBg ? ' hero--scene' : '') + '" id="home">' +
      '<div class="hero__bg" style="background-image:' + cssUrl(poster || illustration(cfg)) + '"></div>' +
      (art && !sBg && !vid ? '<img class="hero__art" src="' + esc(art) + '" alt="">' : '') +
      (sBg ? '<div class="scene" id="scene"><div class="scene__bg" style="background-image:' + cssUrl(sBg) + '"></div>' +
        '<div class="scene__glow"></div>' +
        (sFg ? '<div class="scene__fg" style="background-image:' + cssUrl(sFg) + '"></div>' : '') + '</div>' : '') +
      (vid ? '<video class="hero__video" id="openingVideo" muted playsinline webkit-playsinline preload="auto"' +
        (get(cfg, 'media.openingLoop') ? ' loop' : '') + (poster ? ' poster="' + esc(poster) + '"' : '') +
        ' src="' + esc(vid) + '"></video>' : '') +
      '<div class="hero__shade"></div>' +
      '<div class="hero__inner"><p class="eyebrow">' + esc(t('heroEyebrow')) + '</p>' +
      '<h2 class="hero__names script">' + esc(get(cfg, 'couple.groom.nickname', 'XXX')) + '<span class="amp">&amp;</span>' + esc(get(cfg, 'couple.bride.nickname', 'XXX')) + '</h2>' +
      '<p class="hero__date">' + esc(fmtDay(ev, cfg)) + '</p></div><span class="scroll-hint" aria-hidden="true"></span></section>';
  }

  function renderQuote(cfg, theme) {
    var q = cfg.quote || {};
    if (!q.text) return '';
    return secOpen(cfg, 'quote', 'quote') + panel(emblem(cfg, theme) +
      '<p class="quote__text reveal">' + esc(q.text) + '</p>' + (q.source ? '<p class="quote__src reveal">' + esc(q.source) + '</p>' : ''), { arch: true, anim: 'zoom' }) + '</section>';
  }

  function person(p, kind) {
    p = p || {};
    var ig = (p.instagram || '').replace(/^@/, '').replace(/[^\w.]/g, '');
    var u = safeUrl(p.photo);
    var left = kind === 'groom';
    return '<section class="sec sec--person" id="' + kind + '">' +
      '<div class="frame reveal reveal--' + (left ? 'left' : 'right') + '"><div class="frame__arch">' +
      (u ? '<img src="' + esc(u) + '" alt="' + esc(p.fullName || p.nickname || '') + '" loading="lazy" decoding="async">'
        : '<span class="frame__mono script">' + esc((p.nickname || 'X').charAt(0)) + '</span>') +
      '</div></div>' +
      '<div class="person__txt reveal reveal--up"><p class="eyebrow reveal">' + esc(t(left ? 'groomLabel' : 'brideLabel')) + '</p>' +
        '<h3 class="person__name script reveal">' + esc(p.nickname || 'XXX') + '</h3>' +
        '<p class="person__full reveal">' + esc(p.fullName || 'XXX') + '</p>' +
        '<p class="person__parents reveal">' + esc(p.childOrder || (left ? 'Putra dari' : 'Putri dari')) + '<b>Bapak ' + esc(p.father || 'XXX') + '</b><b>&amp; Ibu ' + esc(p.mother || 'XXX') + '</b></p>' +
        (ig ? '<a class="btn btn--sm btn--light reveal" href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener">' + ICON.ig + '@' + esc(ig) + '</a>' : '') + '</div>' +
      '</section>';
  }
  function renderCouple(cfg, theme) {
    var u = secBgUrl(cfg, 'couple');
    return '<div class="couple-wrap' + (u ? ' sec--bg' : '') + '">' + bgMedia(u) +
      '<section class="sec" id="couple">' + panel(title(t('coupleTitle')) + divider(theme) +
      '<p class="lead reveal">' + esc(t('coupleIntro')) + '</p>', { crown: true }) + '</section>' +
      person(get(cfg, 'couple.groom'), 'groom') +
      '<div class="couple__amp script reveal reveal--zoom" aria-hidden="true">&amp;</div>' +
      person(get(cfg, 'couple.bride'), 'bride') + '</div>';
  }

  function renderCountdown(cfg, theme) {
    var ev = (cfg.events || [])[0] || {};
    var box = function (k, i) { return '<div class="countdown__box reveal reveal--zoom" style="--d:' + (i * .12) + 's"><span class="countdown__num" data-cd="' + k + '">00</span><span class="countdown__lbl">' + esc(t(k)) + '</span></div>'; };
    return secOpen(cfg, 'countdown', 'sec--photo sec--count', 'countdown') +
      '<div class="sec__in">' + title(t('countdownTitle'), 'ttl--light') +
      '<p class="countdown__date reveal">' + esc(fmtDay(ev, cfg)) + '</p>' +
      '<div class="countdown" id="countdown-grid">' + ['days', 'hours', 'minutes', 'seconds'].map(box).join('') + '</div>' +
      '<div class="btn-row reveal"><a class="btn btn--light" href="' + esc(calendarLink(ev, cfg)) + '" target="_blank" rel="noopener">' + ICON.cal + esc(t('saveDate')) + '</a></div>' +
      '</div></section>';
  }

  function dateParts(ev, cfg) {
    if (!ev.date) return { dow: 'XXX', d: 'XX', m: 'XXX', y: 'XXXX' };
    var d = new Date(ev.date + 'T12:00:00Z');
    if (isNaN(d)) return { dow: '', d: ev.date, m: '', y: '' };
    var f = function (o) { return new Intl.DateTimeFormat(cfg.locale || 'id-ID', Object.assign({ timeZone: 'UTC' }, o)).format(d); };
    return { dow: f({ weekday: 'long' }), d: f({ day: '2-digit' }), m: f({ month: 'long' }), y: f({ year: 'numeric' }) };
  }
  function renderEvents(cfg, theme) {
    var list = cfg.events || [];
    if (!list.length) return '';
    var cards = list.map(function (ev, i) {
      var p = dateParts(ev, cfg);
      return panel('<h3 class="event__name script reveal">' + esc(ev.name || 'Acara') + '</h3>' +
        '<a class="event__date reveal" href="' + esc(calendarLink(ev, cfg)) + '" target="_blank" rel="noopener" title="' + esc(t('saveDate')) + '">' +
        '<span class="event__dow">' + esc(p.dow) + '</span><span class="event__d">' + esc(p.d) + '</span><span class="event__my">' + esc(p.m) + '<br>' + esc(p.y) + '</span></a>' +
        '<p class="event__time reveal">' + esc(fmtTime(ev)) + '</p>' +
        '<div class="event__sep"></div>' +
        '<p class="event__venue reveal">' + esc(ev.venue || 'XXX') + '</p>' +
        '<a class="event__addr reveal" href="' + esc(mapsLink(ev)) + '" target="_blank" rel="noopener">' + esc(ev.address || 'XXX') + '</a>' +
        '<div class="btn-row reveal"><a class="btn btn--sm" href="' + esc(mapsLink(ev)) + '" target="_blank" rel="noopener">' + ICON.map + esc(t('openMap')) + '</a></div>',
        { arch: true, crown: i === 0, corners: i % 2 ? 'tr bl' : 'tl br', anim: i % 2 ? 'right' : 'left' });
    }).join('');
    return secOpen(cfg, 'events', '', 'event') + head('', t('eventTitle')) + '<div class="events">' + cards + '</div></section>';
  }

  function renderMap(cfg, theme) {
    var ev = (cfg.events || [])[cfg.mapEventIndex || 0] || (cfg.events || [])[0];
    if (!ev) return '';
    return '<section class="sec" id="map">' + panel(title(t('mapTitle')) +
      '<div class="map-frame reveal"><iframe title="Peta lokasi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + esc(mapsEmbed(ev)) + '"></iframe></div>' +
      '<p class="event__venue" style="margin-top:18px">' + esc(ev.venue || 'XXX') + '</p>' +
      '<a class="event__addr" href="' + esc(mapsLink(ev)) + '" target="_blank" rel="noopener">' + esc(ev.address || 'XXX') + '</a>' +
      '<div class="btn-row"><a class="btn" href="' + esc(mapsLink(ev)) + '" target="_blank" rel="noopener">' + ICON.map + esc(t('openMap')) + '</a></div>', { corners: 'tr bl' }) + '</section>';
  }

  function renderStory(cfg, theme) {
    var list = (cfg.loveStory || []).filter(function (s) { return s && (s.title || s.text); });
    if (!list.length) return '';
    return secOpen(cfg, 'story', '', 'story') + panel(title(t('storyTitle')) + '<div class="story">' +
      list.map(function (s, i) {
        return '<div class="story__item reveal" style="--d:' + (i * .1) + 's"><div class="story__year">' + esc(s.year) + '</div><h3 class="story__title">' + esc(s.title) + '</h3><p class="story__text">' + esc(s.text) + '</p></div>';
      }).join('') + '</div>', { arch: true, crown: true }) + '</section>';
  }

  function renderGallery(cfg, theme) {
    var raw = (get(cfg, 'media.gallery') || []).filter(function (g) { return safeUrl(g); });
    state.gallery = raw.map(safeUrl);
    if (!state.gallery.length) return '';
    // Posisi/zoom per foto dari generator (media.galleryCrop[nama]) supaya wajah tidak terpotong.
    var crops = get(cfg, 'media.galleryCrop') || {};
    var pst = state.gallery.map(function (u, i) {
      var c = crops[raw[i]] || crops[u] || {};
      if (c.fit === 'contain') return 'object-fit:contain';
      var x = Math.max(0, Math.min(100, num(c.x, 50))), y = Math.max(0, Math.min(100, num(c.y, 50))), z = Math.max(1, Math.min(3, num(c.z, 1)));
      return 'object-position:' + x + '% ' + y + '%' + (z > 1 ? ';transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%' : '');
    });
    var strip = state.gallery.concat(state.gallery).map(function (src, i) { return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" style="' + pst[i % pst.length] + '">'; }).join('');
    return '<section class="sec" id="gallery">' + head('', t('galleryTitle')) +
      '<div class="strip reveal" aria-hidden="true"><div class="strip__track" style="--n:' + state.gallery.length + '">' + strip + '</div></div>' +
      panel('<div class="gallery">' +
        state.gallery.map(function (src, i) { return '<button type="button" class="reveal reveal--zoom' + (pst[i] === 'object-fit:contain' ? ' is-fit' : '') + '" style="--d:' + (i % 3 * .1) + 's" data-lb="' + i + '" aria-label="Lihat foto ' + (i + 1) + '"><img src="' + esc(src) + '" alt="Galeri ' + (i + 1) + '" loading="lazy" decoding="async" style="' + pst[i] + '"></button>'; }).join('') +
        '</div>', { corners: 'tr bl', cls: 'panel--tight' }) + '</section>';
  }

  function youtubeId(u) {
    var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : '';
  }
  function renderVideo(cfg, theme) {
    var v = get(cfg, 'media.video');
    if (!v) return '';
    var id = youtubeId(v), inner;
    if (id) {
      inner = '<button type="button" class="video__play" data-yt="' + esc(id) + '" style="background-image:url(\'https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg\')" aria-label="Putar video"><span>' + ICON.play + '</span></button>';
    } else {
      inner = '<video controls playsinline preload="none" poster="' + esc(safeUrl(get(cfg, 'media.hero') || get(cfg, 'media.cover'))) + '" src="' + esc(safeUrl(v)) + '"></video>';
    }
    return '<section class="sec" id="video">' + panel(title(t('videoTitle')) + '<div class="video reveal">' + inner + '</div>', { cls: 'panel--tight' }) + '</section>';
  }

  function renderRsvp(cfg, theme, guest) {
    var max = Math.max(1, Math.min(20, parseInt(get(cfg, 'rsvp.maxGuests', 5), 10) || 5));
    var opts = '';
    for (var i = 1; i <= max; i++) opts += '<option value="' + i + '">' + i + ' ' + esc(t('person')) + '</option>';
    var demo = !get(cfg, 'rsvp.endpoint');
    return '<section class="sec" id="rsvp">' + panel(title(t('rsvpTitle')) +
      '<p class="lead reveal">' + esc(t('rsvpIntro')) + '</p>' +
      '<form class="form reveal" id="rsvpForm" novalidate>' +
      '<div class="field"><label for="f-name">' + esc(t('name')) + '</label><input class="input" id="f-name" name="name" maxlength="80" autocomplete="name" required value="' + esc(guest || '') + '"></div>' +
      '<div class="field"><span class="label">' + esc(t('attendance')) + '</span><div class="choice">' +
      '<input type="radio" id="f-yes" name="attendance" value="Hadir" checked><label for="f-yes">' + esc(t('attending')) + '</label>' +
      '<input type="radio" id="f-no" name="attendance" value="Tidak Hadir"><label for="f-no">' + esc(t('notAttending')) + '</label></div></div>' +
      '<div class="field" id="f-guests-wrap"><label for="f-guests">' + esc(t('guests')) + '</label><select class="input" id="f-guests" name="guests">' + opts + '</select></div>' +
      '<div class="field"><label for="f-msg">' + esc(t('message')) + '</label><textarea class="input" id="f-msg" name="message" maxlength="500" placeholder="' + esc(t('messagePlaceholder')) + '"></textarea></div>' +
      '<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>' +
      '<button class="btn" type="submit">' + esc(t('send')) + '</button>' +
      '<p class="form__msg" id="rsvpMsg" role="status" aria-live="polite"></p>' +
      (demo ? '<p class="note">' + esc(t('demoNote')) + '</p>' : '') +
      '</form>', { arch: true, crown: true }) + '</section>';
  }

  function renderWishes(cfg, theme) {
    return '<section class="sec" id="wishes">' + panel(title(t('wishesTitle')) +
      '<p class="wishes__count" id="wishCount"></p>' +
      '<div class="wishes" id="wishList"><div class="wishes__empty">…</div></div>', { corners: 'tr bl' }) + '</section>';
  }

  function renderGift(cfg, theme) {
    var g = cfg.gift || {};
    var accounts = (g.accounts || []).filter(function (a) { return a && (a.number || a.bank); });
    var addr = g.address || {};
    if (!accounts.length && !addr.text) return '';
    var cards = accounts.map(function (a, i) {
      return '<div class="acct reveal reveal--' + (i % 2 ? 'right' : 'left') + '">' +
        (a.label ? '<p class="eyebrow">' + esc(a.label) + '</p>' : '') +
        '<p class="acct__bank">' + esc(a.bank || 'Bank') + '</p>' +
        '<p class="acct__num">' + esc(a.number || 'XXX') + '</p><p class="acct__holder">a.n. ' + esc(a.holder || 'XXX') + '</p>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-copy="' + esc(String(a.number || '').replace(/\s/g, '')) + '">' + ICON.copy + esc(t('copy')) + '</button></div>';
    }).join('');
    if (addr.text) {
      var full = [addr.recipient, addr.phone, addr.text].filter(Boolean).join('\n');
      cards += '<div class="gift__addr-box reveal"><span class="gift__icon" aria-hidden="true">' + ICON.gift + '</span><p class="eyebrow">' + esc(t('giftAddress')) + '</p>' +
        (addr.recipient ? '<p class="event__venue">' + esc(addr.recipient) + (addr.phone ? ' · ' + esc(addr.phone) : '') + '</p>' : '') +
        '<p class="gift__addr">' + esc(addr.text) + '</p>' +
        '<button type="button" class="btn btn--sm btn--ghost" data-copy="' + esc(full) + '">' + ICON.copy + esc(t('copy')) + '</button></div>';
    }
    var ttl = g.title && g.title !== 'Wanna give us some gifts?' ? g.title : t('giftTitle');
    return secOpen(cfg, 'gift', '', 'gift') + panel(title(ttl) +
      '<p class="lead reveal">' + esc(g.intro || t('giftIntro')) + '</p>' +
      '<div class="gifts">' + cards + '</div>', { arch: true, crown: true }) + '</section>';
  }

  function renderClosing(cfg, theme) {
    var gal = get(cfg, 'media.gallery') || [];
    var photo = safeUrl(get(cfg, 'media.closing') || gal[gal.length - 1] || get(cfg, 'media.cover'));
    return '<section class="sec sec--photo sec--closing" id="closing">' +
      '<div class="sec__bg" style="background-image:' + cssUrl(photo || illustration(cfg)) + '"></div><div class="sec__shade"></div>' + garland() +
      '<div class="sec__in">' + title(t('closingTitle'), 'ttl--light') +
      '<p class="closing__text reveal">' + esc(get(cfg, 'closing.text') || t('closingText')) + '</p>' +
      '<p class="closing__sign reveal">' + esc(t('closingSign')) + '</p>' +
      '<p class="closing__names script reveal reveal--zoom">' + esc(coupleText(cfg)) + '</p>' +
      (get(cfg, 'closing.family') ? '<p class="closing__sign reveal">' + esc(cfg.closing.family) + '</p>' : '') +
      '</div></section>';
  }

  function renderFooter(cfg) {
    var b = Object.assign({}, BRAND, cfg.brand || {});
    var ig = String(b.ig || '').replace(/^@/, '').replace(/[^\w.]/g, '');
    var wa = String(b.wa || '').replace(/\D/g, '');
    var site = /^https?:/i.test(b.site || '') ? b.site : '';
    var links = [
      site ? '<a href="' + esc(site) + '" target="_blank" rel="noopener" aria-label="Website ' + esc(b.name) + '">' + ICON.link + '</a>' : '',
      ig ? '<a href="https://instagram.com/' + esc(ig) + '" target="_blank" rel="noopener" aria-label="Instagram ' + esc(b.name) + '">' + ICON.ig + '</a>' : '',
      wa ? '<a href="https://wa.me/' + esc(wa) + '?text=' + enc('Halo ' + b.name + ', saya lihat undangan digitalnya dan ingin pesan.') + '" target="_blank" rel="noopener" aria-label="WhatsApp ' + esc(b.name) + '">' + ICON.wa + '</a>' : ''
    ].join('');
    return '<footer class="footer"><p class="footer__couple">' + esc(coupleText(cfg)) + '</p>' +
      '<p class="footer__by">Undangan digital oleh</p>' +
      '<p class="footer__brand">' + (site ? '<a href="' + esc(site) + '" target="_blank" rel="noopener">' + esc(b.name) + '</a>' : esc(b.name)) + '</p>' +
      (links ? '<div class="footer__links">' + links + '</div>' : '') + '</footer>';
  }

  function render(cfg, opts) {
    var theme = THEMES ? THEMES.get(cfg.theme) : { divider: '', emblem: '' };
    var s = cfg.sections || {};
    var show = function (k) { return k === 'map' ? s.map === true : s[k] !== false; };
    var guest = opts.guest;
    var html = sprite();
    if (!opts.skipCover) html += renderCover(cfg, theme, guest);
    html += '<div class="inv" id="inv">' + renderStage(cfg) + '<main>' + renderHero(cfg, theme);
    if (show('quote')) html += renderQuote(cfg, theme);
    if (show('couple')) html += renderCouple(cfg, theme);
    if (show('countdown')) html += renderCountdown(cfg, theme);
    if (show('events')) html += renderEvents(cfg, theme);
    if (show('map')) html += renderMap(cfg, theme);
    if (show('story')) html += renderStory(cfg, theme);
    if (show('gallery')) html += renderGallery(cfg, theme);
    if (show('video')) html += renderVideo(cfg, theme);
    if (show('rsvp') && get(cfg, 'rsvp.enabled', true) !== false) html += renderRsvp(cfg, theme, guest);
    if (show('wishes')) html += renderWishes(cfg, theme);
    if (show('gift') && get(cfg, 'gift.enabled', true) !== false) html += renderGift(cfg, theme);
    if (show('closing')) html += renderClosing(cfg, theme);
    html += renderFooter(cfg) + '</main></div>';
    if (get(cfg, 'media.music')) {
      html += '<button type="button" class="music" id="musicBtn" aria-label="Putar/hentikan musik" hidden>' + ICON.music + '</button>' +
        '<audio id="bgm" loop preload="none" src="' + esc(safeUrl(cfg.media.music)) + '"></audio>';
    }
    html += '<div class="toast" id="toast" role="status"></div>';
    return html;
  }

  /* ---------- Slideshow latar (Ken Burns) ---------- */
  function setupStage(app) {
    var slides = app.querySelectorAll('.stage__slide');
    if (slides.length < 2 || reducedMotion()) return;
    var i = 0;
    every(6500, function () {
      if (document.hidden) return;
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    });
  }

  /* ======================= Interaksi ======================= */
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  function copyText(text) {
    var done = function () { toast(t('copied')); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* abaikan */ }
    document.body.removeChild(ta);
  }

  function setupMusic(app) {
    var audio = app.querySelector('#bgm');
    var btn = app.querySelector('#musicBtn');
    state.audio = audio;
    if (!audio || !btn) return;
    var wasPlaying = false;
    var sync = function () {
      var playing = !audio.paused;
      btn.classList.toggle('is-playing', playing);
      btn.innerHTML = playing ? ICON.music : ICON.mute;
    };
    audio.addEventListener('play', sync);
    audio.addEventListener('pause', sync);
    btn.addEventListener('click', function () {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    });
    state.onVisibility = function () {
      if (document.hidden) { wasPlaying = !audio.paused; audio.pause(); }
      else if (wasPlaying) audio.play().catch(function () {});
    };
  }
  function startMusic() {
    var btn = document.getElementById('musicBtn');
    if (btn) btn.hidden = false;
    if (state.audio) state.audio.play().catch(function () {});
  }

  function setupCover(app, opts) {
    var cover = app.querySelector('#cover');
    if (!cover) { document.body.classList.remove('is-locked'); return; }
    document.body.classList.add('is-locked');
    app.querySelector('#openBtn').addEventListener('click', function () {
      if (!opts.noMusic) startMusic();
      playOpeningVideo();
      if (!state.layers) setTimeout(startPetals, 1200);
      var style = introStyle(state.cfg);
      if (style === 'none' || reducedMotion()) {
        cover.classList.add('is-open');
        document.body.classList.remove('is-locked');
        window.scrollTo(0, 0);
        setTimeout(function () { cover.hidden = true; }, 1200);
        return;
      }
      playIntro(app, cover, style);
    });
  }

  /* ---------- Animasi intro (pintu gebyok, gunungan, siger, tirai) ---------- */
  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function themeOf(cfg) { return THEMES ? THEMES.get(cfg.theme) : {}; }
  function introStyle(cfg) {
    // Kalau ada video pembuka, video itulah pembukanya: animasi intro tema tidak dipakai kecuali dipilih manual.
    if ((!cfg.intro || cfg.intro === 'auto') && (get(cfg, 'media.openingVideo') || get(cfg, 'media.sceneBg') || themeLayers(cfg).length)) return 'none';
    var v = cfg.intro && cfg.intro !== 'auto' ? cfg.intro : themeOf(cfg).intro;
    return /^(gebyok|gunungan|siger|tirai)$/.test(v || '') ? v : 'none';
  }
  function petalStyle(cfg) {
    var v = cfg.petals && cfg.petals !== 'auto' ? cfg.petals : themeOf(cfg).petals;
    return /^(melati|kelopak|daun)$/.test(v || '') ? v : 'none';
  }
  function introText(cfg, style) {
    if (cfg.introText) return cfg.introText === '-' ? '' : cfg.introText;
    if (style === 'gebyok' || style === 'gunungan') return t('introJawa');
    if (style === 'siger') return t('introSunda');
    return '';
  }
  function doorHtml(side) {
    var motif = svg('batik');
    return '<div class="intro__half intro__half--' + side + '"><div class="door">' +
      '<div class="door__panel door__panel--top">' + motif + '</div>' +
      '<div class="door__panel door__panel--mid"></div>' +
      '<div class="door__panel door__panel--bot">' + motif + '</div>' +
      '<span class="door__ring"></span></div></div>';
  }
  function playIntro(app, cover, style) {
    var cfg = state.cfg;
    var center = style === 'gunungan' ? svg('gununganBig') : style === 'siger' ? svg('siger') : style === 'gebyok' ? svg('gunungan') : emblem(cfg, themeOf(cfg));
    var text = introText(cfg, style);
    var el = document.createElement('div');
    el.className = 'intro intro--' + style;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = (style === 'gebyok' ? doorHtml('l') + doorHtml('r') : '<div class="intro__half intro__half--l"></div><div class="intro__half intro__half--r"></div>') +
      '<div class="intro__center"><div class="intro__art">' + center + '</div>' +
      (text ? '<p class="intro__text">' + esc(text) + '</p>' : '') + '</div>' +
      '<span class="intro__skip">' + esc(t('introSkip')) + '</span>';
    app.appendChild(el);
    var timers = [];
    var later = function (ms, fn) { timers.push(setTimeout(fn, ms)); };
    var finished = false;
    var finish = function () {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      el.classList.add('is-open');
      setTimeout(function () { el.remove(); }, 1500);
    };
    void el.offsetWidth;
    el.classList.add('is-in');
    later(450, function () {
      cover.hidden = true;
      document.body.classList.remove('is-locked');
      window.scrollTo(0, 0);
      el.classList.add('is-play');
    });
    later(style === 'gebyok' ? 2300 : 2700, finish);
    el.addEventListener('click', function () { if (el.classList.contains('is-play')) finish(); });
  }

  /* ---------- Video pembuka (MP4 vertikal di halaman utama) ---------- */
  function setupOpeningVideo(app) {
    var v = app.querySelector('#openingVideo');
    state.video = v;
    state.videoFallback = null;
    if (!v) return;
    var hero = v.closest('.hero');
    var reveal = function () { hero.classList.add('is-text'); };
    hero.classList.add('is-wait');
    v.addEventListener('error', function () { v.remove(); state.video = null; reveal(); });
    // Nama mempelai muncul menjelang akhir video (atau saat selesai).
    v.addEventListener('timeupdate', function () {
      if (v.duration && v.currentTime >= Math.max(1.5, Math.min(v.duration * 0.6, v.duration - 2.5))) reveal();
    });
    v.addEventListener('ended', function () { reveal(); hero.classList.add('is-ended'); });
    if (reducedMotion()) { reveal(); return; }
    // Jaga-jaga bila video gagal diputar otomatis (mode hemat data, dsb.).
    state.videoFallback = function () { setTimeout(function () { if (v.paused || v.currentTime < .2) reveal(); }, 4000); };
  }
  /* ---------- Adegan 2.5D: latar + bingkai depan, kamera seolah masuk melewati gerbang ---------- */
  function setupScene(app) {
    var sc = app.querySelector('#scene');
    state.scene = sc;
    if (!sc) return;
    var hero = sc.closest('.hero');
    hero.classList.add('is-wait');
    if (reducedMotion()) { hero.classList.add('is-text'); sc.classList.add('is-done'); }
  }
  function playScene() {
    var sc = state.scene;
    if (!sc || reducedMotion() || sc.classList.contains('is-play')) return;
    var hero = sc.closest('.hero');
    void sc.offsetWidth;
    sc.classList.add('is-play');
    setTimeout(function () { hero.classList.add('is-text'); }, 2900);
  }
  /* ---------- Pembuka berlapis: ornamen muncul satu per satu + parallax 3D ---------- */
  function setupLayers(app) {
    var box = app.querySelector('#layers');
    state.layers = box;
    if (!box) return;
    var hero = box.closest('.hero');
    hero.classList.add('is-wait');
    if (reducedMotion()) { hero.classList.add('is-text'); box.classList.add('is-in', 'is-still'); return; }
    // Tanpa sampul (pratinjau / skipCover): langsung main.
    if (!app.querySelector('#cover')) setTimeout(playLayers, 300);
  }
  function playLayers() {
    var box = state.layers;
    if (!box || box.classList.contains('is-in')) return;
    var hero = box.closest('.hero');
    var n = box.querySelectorAll('.ly').length;
    void box.offsetWidth;
    box.classList.add('is-in');
    var extra = box.classList.contains('layers--overture') ? 1400 : 0;
    var cur = box.querySelector('.ly--curtain');
    if (cur) {
      var go = function (e) { if (e.target === cur) { cur.removeEventListener('animationend', go); startPetals(); } };
      cur.addEventListener('animationend', go);
      setTimeout(startPetals, extra + 4500);
    } else setTimeout(startPetals, extra + 1500);
    setTimeout(function () { hero.classList.add('is-text'); }, extra + Math.min(3400, 600 + n * 280));
    // Parallax: ikut kemiringan HP, atau gerak mouse di laptop.
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    var tick = function () {
      cx += (tx - cx) * .08; cy += (ty - cy) * .08;
      box.style.setProperty('--px', cx.toFixed(3));
      box.style.setProperty('--py', cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .002 ? requestAnimationFrame(tick) : 0;
    };
    var aim = function (x, y) {
      tx = Math.max(-1, Math.min(1, x)); ty = Math.max(-1, Math.min(1, y));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    var base = null, scrolling = 0, inView = true;
    // Saat di-scroll / halaman pertama tidak terlihat: kemiringan diabaikan & animasi ornamen dijeda (HP tetap mulus).
    window.addEventListener('scroll', function () {
      clearTimeout(scrolling);
      scrolling = setTimeout(function () { scrolling = 0; }, 220);
    }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        inView = es[0].isIntersecting;
        box.classList.toggle('is-off', !inView);
      }, { threshold: 0.02 }).observe(hero);
    }
    var onTilt = function (e) {
      if (e.gamma == null || scrolling || !inView) return;
      if (!base) base = { b: e.beta, g: e.gamma };
      aim((e.gamma - base.g) / 20, (e.beta - base.b) / 20);
    };
    var D = window.DeviceOrientationEvent;
    if (D && typeof D.requestPermission === 'function') {
      D.requestPermission().then(function (r) { if (r === 'granted') window.addEventListener('deviceorientation', onTilt); }).catch(function () {});
    } else if (D) {
      window.addEventListener('deviceorientation', onTilt);
    }
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = hero.getBoundingClientRect();
      aim((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1);
    });
    hero.addEventListener('pointerleave', function () { aim(0, 0); });
  }
  function playOpeningVideo() {
    playLayers();
    playScene();
    var v = state.video;
    if (!v || reducedMotion()) return;
    try { v.currentTime = 0; } catch (e) {}
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
    if (state.videoFallback) state.videoFallback();
  }

  /* ---------- Efek bunga / daun berjatuhan ---------- */
  function setupPetals(app, cfg) {
    state.petals = null;
    var kind = petalStyle(cfg);
    if (kind === 'none' || reducedMotion()) return;
    var auto = !cfg.petals || cfg.petals === 'auto';
    var pics = (get(cfg, 'media.petals') || (auto ? themeArt(cfg, 'petals') : [])).map(safeUrl).filter(Boolean);
    var box = document.createElement('div');
    box.className = 'petals petals--' + (pics.length ? 'img' : kind);
    box.setAttribute('aria-hidden', 'true');
    var art = svg(kind), html = '';
    var rnd = function (a, b) { return a + Math.random() * (b - a); };
    var n = pics.length ? 11 : 12;
    // Bunga hanya turun setelah undangan dibuka (bukan di sampul) & hanya selama halaman pembuka terlihat.
    var gated = !!(app.querySelector('#cover') || app.querySelector('#layers'));
    for (var i = 0; i < n; i++) {
      var dur = rnd(11, 19), size = pics.length ? rnd(18, 34) : rnd(11, 18);
      var inner = pics.length ? '<img src="' + esc(pics[i % pics.length]) + '" alt="" decoding="async">' : art;
      html += '<span class="petal" style="left:' + rnd(-2, 94).toFixed(1) + '%;width:' + size.toFixed(0) + 'px;' +
        '--dx:' + rnd(-40, 70).toFixed(0) + 'px;--r:' + rnd(160, 420).toFixed(0) + 'deg;' +
        'animation-duration:' + dur.toFixed(1) + 's;animation-delay:' + (gated ? rnd(0, 7) : -rnd(0, dur)).toFixed(1) + 's;opacity:' + rnd(.75, 1).toFixed(2) + '">' +
        '<i style="animation-duration:' + rnd(2.4, 4.2).toFixed(1) + 's;animation-delay:-' + rnd(0, 3).toFixed(1) + 's">' + inner + '</i></span>';
    }
    box.innerHTML = html;
    if (gated) box.classList.add('is-wait');
    app.appendChild(box);
    state.petals = box;
    var hero = app.querySelector('#home');
    if (hero && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) { box.classList.toggle('is-away', !en[0].isIntersecting); }, { threshold: 0.35 });
      io.observe(hero);
    }
  }
  function startPetals() {
    if (state.petals) state.petals.classList.remove('is-wait');
  }

  function setupCountdown(app, cfg) {
    var grid = app.querySelector('#countdown-grid');
    if (!grid) return;
    var target = eventDate((cfg.events || [])[0] || {}, cfg, 'start');
    var cells = {};
    grid.querySelectorAll('[data-cd]').forEach(function (el) { cells[el.getAttribute('data-cd')] = el; });
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var id = null;
    var tick = function () {
      if (!target) return true;
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        grid.outerHTML = '<p class="countdown__done">' + esc(t('countdownDone')) + '</p>';
        if (id) clearInterval(id);
        return true;
      }
      var s = Math.floor(diff / 1000);
      cells.days.textContent = pad(Math.floor(s / 86400));
      cells.hours.textContent = pad(Math.floor(s % 86400 / 3600));
      cells.minutes.textContent = pad(Math.floor(s % 3600 / 60));
      cells.seconds.textContent = pad(s % 60);
      return false;
    };
    if (!tick()) id = every(1000, tick);
  }

  /* Efek "dari layar penuh": ornamen mulai sebesar layar (di tengah), lalu mengecil mulus ke posisinya — seperti kamera mundur.
     Skala & geser awal dihitung dari ukuran asli ornamen terhadap layar. */
  function setupZoomFull(app) {
    var els = [].slice.call(app.querySelectorAll('.fxe')).filter(function (el) { return /zoomfull/.test(el.style.getPropertyValue('--enter')); });
    if (!els.length) return;
    var calc = function () {
      els.forEach(function (el) {
        var prev = el.style.animation;
        el.style.animation = 'none';
        var r = el.getBoundingClientRect(), cs = getComputedStyle(el);
        var os = Math.abs(parseFloat(String(cs.scale).split(' ')[0])) || 1;
        var og = String(cs.transformOrigin).split(' ').map(parseFloat);
        el.style.animation = prev;
        if (r.width < 2 || r.height < 2) return;
        var sec = el.closest('.layers') || el.closest('section') || app, s = sec.getBoundingClientRect();
        var cw = s.width, ch = Math.min(s.height, window.innerHeight || s.height);
        var k = Math.min(14, Math.max(cw / r.width, ch / r.height) * 1.06);
        var ovx = r.left + (og[0] || 0) * os, ovy = r.top + (og[1] || 0) * os;
        var rcx = r.left + r.width / 2, rcy = r.top + r.height / 2, ccx = s.left + cw / 2, ccy = s.top + ch / 2;
        el.style.setProperty('--zx', ((ccx - ovx - k * (rcx - ovx)) / os).toFixed(1) + 'px');
        el.style.setProperty('--zy', ((ccy - ovy - k * (rcy - ovy)) / os).toFixed(1) + 'px');
        el.style.setProperty('--zs', k.toFixed(3));
      });
    };
    calc();
    var t = 0;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(calc, 200); });
  }

  function setupReveal(app) {
    var els = app.querySelectorAll('.reveal, .sdeco');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-visible'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
    state.io = io;
  }

  function setupLightbox(app) {
    if (!state.gallery.length) return;
    var idx = 0, box = null;
    var show = function () { box.querySelector('img').src = state.gallery[idx]; };
    var close = function () { if (box) { box.remove(); box = null; } };
    var open = function (i) {
      idx = i;
      box = document.createElement('div');
      box.className = 'lightbox';
      box.setAttribute('role', 'dialog');
      box.innerHTML = '<img alt=""><button class="lb-close" aria-label="Tutup">×</button><button class="lb-prev" aria-label="Sebelumnya">‹</button><button class="lb-next" aria-label="Berikutnya">›</button>';
      box.addEventListener('click', function (e) {
        if (e.target === box || e.target.classList.contains('lb-close')) close();
        else if (e.target.classList.contains('lb-prev')) { idx = (idx - 1 + state.gallery.length) % state.gallery.length; show(); }
        else if (e.target.classList.contains('lb-next')) { idx = (idx + 1) % state.gallery.length; show(); }
      });
      document.body.appendChild(box);
      show();
    };
    state.lightboxKey = function (e) {
      if (!box) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') { idx = (idx + 1) % state.gallery.length; show(); }
      if (e.key === 'ArrowLeft') { idx = (idx - 1 + state.gallery.length) % state.gallery.length; show(); }
    };
    on(app, '[data-lb]', 'click', function () { open(parseInt(this.getAttribute('data-lb'), 10)); });
  }

  function setupVideo(app) {
    on(app, '[data-yt]', 'click', function () {
      var id = this.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      f.title = 'Video';
      this.replaceWith(f);
      if (state.audio && !state.audio.paused) state.audio.pause();
    });
  }

  /* ---------- Ucapan & RSVP ---------- */
  function slugOf(cfg) { return String(cfg.slug || 'demo').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60) || 'demo'; }
  function localKey(cfg) { return 'inv-wishes:' + slugOf(cfg); }
  function readLocal(cfg) { try { return JSON.parse(localStorage.getItem(localKey(cfg)) || '[]'); } catch (e) { return []; } }
  function writeLocal(cfg, list) { try { localStorage.setItem(localKey(cfg), JSON.stringify(list.slice(0, 200))); } catch (e) { /* penuh */ } }

  function timeAgo(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    var s = Math.max(0, (Date.now() - d.getTime()) / 1000);
    if (s < 60) return 'baru saja';
    if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
    if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
    if (s < 86400 * 30) return Math.floor(s / 86400) + ' hari lalu';
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
  }

  function drawWishes() {
    var list = document.getElementById('wishList');
    var count = document.getElementById('wishCount');
    if (!list) return;
    var w = state.wishes.filter(function (x) { return x && x.message; });
    if (count) count.textContent = w.length ? t('wishesCount', { n: w.length }) : '';
    if (!w.length) { list.innerHTML = '<div class="wishes__empty">' + esc(t('wishesEmpty')) + '</div>'; return; }
    list.innerHTML = w.map(function (x) {
      var name = String(x.name || 'Tamu');
      return '<article class="wish"><div class="wish__avatar" aria-hidden="true">' + esc(name.trim().charAt(0).toUpperCase()) + '</div><div>' +
        '<p class="wish__name">' + esc(name) + '</p>' +
        '<div class="wish__meta">' + (x.attendance ? '<span class="wish__badge">' + esc(x.attendance) + '</span>' : '') + '<span>' + esc(timeAgo(x.time)) + '</span></div>' +
        '<p class="wish__text">' + esc(x.message) + '</p></div></article>';
    }).join('');
  }

  function loadWishes(cfg) {
    var endpoint = get(cfg, 'rsvp.endpoint');
    var samples = (cfg.demoWishes || []);
    if (!endpoint) {
      state.wishes = readLocal(cfg).concat(samples);
      drawWishes();
      return;
    }
    var url = endpoint + (endpoint.indexOf('?') > -1 ? '&' : '?') + 'action=wishes&slug=' + enc(slugOf(cfg)) + '&_=' + Date.now();
    fetch(url, { method: 'GET', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error('bad');
        state.wishes = res.wishes || [];
        drawWishes();
      })
      .catch(function () { if (!state.wishes.length) drawWishes(); });
  }

  function setupRsvp(app, cfg) {
    var form = app.querySelector('#rsvpForm');
    if (!form) return;
    var msg = form.querySelector('#rsvpMsg');
    var btn = form.querySelector('button[type=submit]');
    var guestsWrap = form.querySelector('#f-guests-wrap');
    on(form, 'input[name=attendance]', 'change', function () { guestsWrap.hidden = this.value !== 'Hadir'; });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var name = String(fd.get('name') || '').trim();
      msg.className = 'form__msg'; msg.textContent = '';
      if (name.length < 2) { msg.className = 'form__msg is-err'; msg.textContent = t('nameError'); form.querySelector('#f-name').focus(); return; }
      var attendance = fd.get('attendance');
      var payload = {
        slug: slugOf(cfg),
        name: name.slice(0, 80),
        attendance: attendance,
        guests: attendance === 'Hadir' ? parseInt(fd.get('guests'), 10) || 1 : 0,
        message: String(fd.get('message') || '').trim().slice(0, 500),
        website: String(fd.get('website') || ''),
        page: location.href.split('?')[0]
      };
      var entry = { name: payload.name, attendance: payload.attendance, message: payload.message, time: new Date().toISOString() };
      var success = function () {
        msg.className = 'form__msg is-ok'; msg.textContent = t('sent');
        btn.disabled = false; btn.textContent = t('send');
        form.querySelector('#f-msg').value = '';
        if (entry.message) { state.wishes.unshift(entry); drawWishes(); }
      };
      var fail = function () {
        msg.className = 'form__msg is-err'; msg.textContent = t('sendError');
        btn.disabled = false; btn.textContent = t('send');
      };
      btn.disabled = true; btn.textContent = t('sending');

      var endpoint = get(cfg, 'rsvp.endpoint');
      if (!endpoint) {
        var list = readLocal(cfg); list.unshift(entry); writeLocal(cfg, list);
        setTimeout(success, 500);
        return;
      }
      // text/plain = "simple request", tidak memicu preflight CORS di Google Apps Script.
      fetch(endpoint, { method: 'POST', body: JSON.stringify(payload), redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' } })
        .then(function (r) { return r.json(); })
        .then(function (res) { if (res && res.ok) success(); else fail(); })
        .catch(fail);
    });

    loadWishes(cfg);
    if (get(cfg, 'rsvp.endpoint')) {
      every(30000, function () { if (!document.hidden) loadWishes(cfg); });
    }
  }

  function bindGlobal() {
    if (state.globalBound) return;
    state.globalBound = true;
    document.addEventListener('keydown', function (e) { if (state.lightboxKey) state.lightboxKey(e); });
    document.addEventListener('visibilitychange', function () { if (state.onVisibility) state.onVisibility(); });
  }

  /* ======================= Tema & mount ======================= */
  function applyTheme(cfg) {
    var theme = THEMES ? THEMES.get(cfg.theme) : null;
    if (!theme) return;
    var S = state.style = THEMES.resolveStyle(cfg);
    var href = BASE + 'themes/' + theme.id + '.css?v=' + VERSION;
    var link = document.getElementById('theme-css');
    if (!link) { link = document.createElement('link'); link.rel = 'stylesheet'; link.id = 'theme-css'; document.head.appendChild(link); }
    if (link.getAttribute('data-theme') !== theme.id) { link.href = href; link.setAttribute('data-theme', theme.id); }
    var fonts = document.getElementById('theme-fonts');
    var fUrl = THEMES.fontsUrl(S.font);
    if (!fonts) { fonts = document.createElement('link'); fonts.rel = 'stylesheet'; fonts.id = 'theme-fonts'; document.head.appendChild(fonts); }
    if (fonts.getAttribute('href') !== fUrl) fonts.href = fUrl;
    // Warna & huruf dari panel "Tampilan" → variabel CSS (menimpa bawaan tema).
    var root = document.documentElement;
    root.setAttribute('data-theme', theme.id);
    root.setAttribute('data-orn', S.ornament);
    root.style.setProperty('--p-dark', S.colors.dark);
    root.style.setProperty('--p-accent', S.colors.accent);
    root.style.setProperty('--p-light', S.colors.light);
    root.style.setProperty('--p-ink', S.colors.ink);
    root.style.setProperty('--f-display', S.font.display);
    root.style.setProperty('--f-script', S.font.script);
    root.style.setProperty('--f-body', S.font.body);
    root.style.setProperty('--f-quote', S.font.q || S.font.display);
    root.style.setProperty('--f-caps', S.font.caps || S.font.body);
    root.style.setProperty('--w-display', String(S.font.w || 500));
    state.orn = S.ornament === 'none' ? '' : S.ornament;
    var ownOrn = safeUrl(get(cfg, 'media.ornament'));
    var autoOrn = !(cfg.style && cfg.style.ornament) || cfg.style.ornament === 'auto';
    state.ornImg = state.orn ? (ownOrn || (autoOrn ? safeUrl(themeArt(cfg, 'ornament')) : '')) : '';
    state.ornImgB = state.orn && !ownOrn && autoOrn ? safeUrl(themeArt(cfg, 'ornamentBottom')) : '';
    root.setAttribute('data-orn-img', state.ornImg ? '1' : '0');
    // Bingkai garis tema untuk kartu kotak (art.frame), dipakai lewat CSS border-image.
    var frm = state.orn ? safeUrl(themeArt(cfg, 'frame')) : '';
    root.setAttribute('data-frame', frm ? '1' : '0');
    if (frm) root.style.setProperty('--frame-img', cssUrl(frm)); else root.style.removeProperty('--frame-img');
    var meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.content = S.colors.dark;
  }

  function guestFromUrl() {
    try {
      var g = new URLSearchParams(location.search).get('to');
      return g ? g.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
    } catch (e) { return ''; }
  }

  function mount(cfg, opts) {
    opts = opts || {};
    state.timers.forEach(clearInterval);
    state.timers = [];
    if (state.io) state.io.disconnect();
    if (state.audio) state.audio.pause();
    state.cfg = cfg;
    state.L = Object.assign({}, LABELS, cfg.labels || {});
    state.wishes = [];
    if (!opts.guest) opts.guest = guestFromUrl();

    applyTheme(cfg);
    var app = document.getElementById('app');
    if (!app) { app = document.createElement('div'); app.id = 'app'; document.body.appendChild(app); }
    app.innerHTML = render(cfg, opts);
    decorate(app, cfg);
    textStyles(cfg);
    if (!opts.keepTitle) document.title = (cfg.meta && cfg.meta.title) || ('The Wedding of ' + coupleText(cfg));

    setupMusic(app);
    setupStage(app);
    setupOpeningVideo(app);
    setupScene(app);
    setupLayers(app);
    setupCover(app, opts);
    if (opts.skipCover || !app.querySelector('#cover')) { startMusicButtonOnly(); playOpeningVideo(); }
    setupPetals(app, cfg);
    setupCountdown(app, cfg);
    setupZoomFull(app);
    setupReveal(app);
    setupLightbox(app);
    setupVideo(app);
    setupRsvp(app, cfg);
    on(app, '[data-copy]', 'click', function () { copyText(this.getAttribute('data-copy')); });
    bindGlobal();
  }
  function startMusicButtonOnly() {
    var btn = document.getElementById('musicBtn');
    if (btn) btn.hidden = false;
  }

  window.Invitation = { mount: mount, textCss: textStyles, version: VERSION, labels: LABELS, calendarLink: calendarLink, mapsLink: mapsLink };

  function boot() {
    if (window.INVITATION_MANUAL) return;
    if (!window.INVITATION_CONFIG) {
      document.body.innerHTML = '<p style="padding:40px;font-family:sans-serif;text-align:center">config.js tidak ditemukan.</p>';
      return;
    }
    mount(window.INVITATION_CONFIG);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
