/*!
 * Generator undangan — berjalan 100% di browser lokal.
 * Menghasilkan config.js + index.html (+ foto yang sudah dikompres) dalam satu ZIP.
 */
(function () {
  'use strict';

  var T = window.INVITATION_THEMES;
  var Page = window.InvitationPage;
  var DRAFT_KEY = 'inv-generator-draft-v1';
  var VENDOR_KEY = 'inv-generator-vendor-v1';
  var SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  // URL Apps Script (RSVP) milik vendor: otomatis terisi di perangkat mana pun. Tidak rahasia (tercantum di setiap undangan).
  var DEFAULT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbyu6g3mydTpAUrtNkEMcm70yleeQHVjju7Tffknzhjkft0UAn89mlw0cvhZFFCTp4rXJA/exec';

  var DEFAULT_TEMPLATE = 'Kepada Yth.\nBapak/Ibu/Saudara/i\n*{nama}*\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.\n\nInformasi lengkap acara dapat dilihat melalui link berikut:\n{link}\n\nMerupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nTerima kasih.';

  /* ======================= Data awal ======================= */
  function vendorDefaults() {
    try { return JSON.parse(localStorage.getItem(VENDOR_KEY) || '{}'); } catch (e) { return {}; }
  }
  function saveVendorDefaults(cfg) {
    try {
      localStorage.setItem(VENDOR_KEY, JSON.stringify({ baseUrl: cfg.baseUrl || '', endpoint: (cfg.rsvp && cfg.rsvp.endpoint) || '', credit: cfg.credit || {} }));
    } catch (e) { /* abaikan */ }
  }
  /* Dibuka dari situs GitHub Pages (mis. di HP)? Alamat situs = alamat generator ini. */
  function siteUrl() {
    var m = /^(https:\/\/[\w-]+\.github\.io\/[\w.-]+)\//i.exec(location.href);
    return m ? m[1] : '';
  }
  function blank() {
    var v = vendorDefaults();
    if (!v.baseUrl) v.baseUrl = siteUrl();
    return {
      theme: '1-jawa',
      slug: '',
      baseUrl: v.baseUrl || '',
      locale: 'id-ID',
      meta: { title: '', description: '' },
      couple: {
        groom: { nickname: '', fullName: '', childOrder: 'Putra pertama dari', father: '', mother: '', instagram: '', photo: '' },
        bride: { nickname: '', fullName: '', childOrder: 'Putri pertama dari', father: '', mother: '', instagram: '', photo: '' }
      },
      events: [
        { name: 'Akad Nikah', date: '', start: '08:00', end: '10:00', timezone: 'WIB', venue: '', address: '', mapsUrl: '' },
        { name: 'Resepsi', date: '', start: '11:00', end: '14:00', timezone: 'WIB', venue: '', address: '', mapsUrl: '' }
      ],
      // Teks bawaan: sudah terisi supaya tidak perlu mengetik ulang. Hapus/ubah bila klien minta lain.
      quote: { text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.', source: 'QS. Ar-Rum : 21' },
      media: { cover: '', hero: '', closing: '', gallery: [], music: '', video: '' },
      style: {},
      loveStory: [
        { year: '2020', title: 'Pertama Bertemu', text: 'Kami dipertemukan dalam sebuah momen sederhana yang tak pernah kami duga akan menjadi awal perjalanan bersama.' },
        { year: '2023', title: 'Menjalin Komitmen', text: 'Seiring waktu, kami saling mengenal lebih dalam dan memutuskan untuk melangkah ke jenjang yang lebih serius.' },
        { year: '2026', title: 'Lamaran', text: 'Dengan restu kedua keluarga, kami resmi bertunangan dan bersiap menuju hari bahagia.' }
      ],
      gift: { enabled: true, title: 'Wanna give us some gifts?', intro: 'Doa restu Anda sudah lebih dari cukup. Namun jika ingin memberi tanda kasih, Anda dapat mengirimkannya melalui:', accounts: [{ bank: '', number: '', holder: '' }], address: { recipient: '', phone: '', text: '' } },
      rsvp: { enabled: true, endpoint: v.endpoint || DEFAULT_ENDPOINT, maxGuests: 5 },
      closing: { text: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.', family: 'Keluarga Besar Kedua Mempelai' },
      labels: {},
      sections: {},
      credit: v.credit && v.credit.text ? v.credit : { text: '', url: '' }
    };
  }

  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function merge(base, src) {
    Object.keys(src || {}).forEach(function (k) {
      if (isObj(base[k]) && isObj(src[k])) merge(base[k], src[k]);
      else base[k] = src[k];
    });
    return base;
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var state = {
    cfg: null,
    assets: {},       // nama file -> { blob, url }
    openSections: { 0: true },
    guests: { names: '', template: DEFAULT_TEMPLATE }
  };

  function loadDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (d && d.cfg) {
        state.cfg = merge(blank(), d.cfg);
        if (d.guests) state.guests = d.guests;
        return;
      }
    } catch (e) { /* abaikan */ }
    state.cfg = blank();
  }
  var saveTimer;
  function saveDraft() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ cfg: state.cfg, guests: state.guests }));
        saveVendorDefaults(state.cfg);
        $('#draftState').textContent = 'Draft tersimpan ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      } catch (e) {
        $('#draftState').textContent = 'Draft gagal disimpan (penyimpanan penuh)';
      }
    }, 300);
  }

  /* ======================= Util ======================= */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function getPath(o, p) {
    return p.split('.').reduce(function (a, k) { return a == null ? undefined : a[k]; }, o);
  }
  function setPath(o, p, v) {
    var ks = p.split('.');
    var last = ks.pop();
    var cur = ks.reduce(function (a, k, i) {
      if (a[k] == null) a[k] = /^\d+$/.test(ks[i + 1] || last) ? [] : {};
      return a[k];
    }, o);
    cur[last] = v;
  }
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('is-show'); }, 2600);
  }
  function download(name, blob) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function copy(text) {
    if (navigator.clipboard) return navigator.clipboard.writeText(text).then(function () { toast('Tersalin'); }, function () { fallbackCopy(text); });
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Tersalin'); } catch (e) { toast('Gagal menyalin'); }
    ta.remove();
  }
  function slugify(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }
  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB'; }

  /** Ubah nama file di config menjadi URL yang bisa dibaca preview/thumbnail. */
  function resolveMedia(name) {
    if (!name) return '';
    if (state.assets[name]) return state.assets[name].url;
    if (/^(https?:|blob:|data:)/.test(name)) return name;
    if (name.indexOf('../../') === 0) return name.slice(6); // relatif dari folder demo/klien → dari root
    if (state.cfg.slug) return 'klien/' + state.cfg.slug + '/' + name;
    return '';
  }

  /* ======================= Skema form ======================= */
  var TZ_OPTS = [['WIB', 'WIB (UTC+7)'], ['WITA', 'WITA (UTC+8)'], ['WIT', 'WIT (UTC+9)']];
  var SECTION_KEYS = [
    ['quote', 'Kutipan / ayat'], ['couple', 'Mempelai'], ['countdown', 'Hitung mundur'], ['events', 'Detail acara'],
    ['map', 'Peta Google Maps (terpisah)'], ['story', 'Love story'], ['gallery', 'Galeri'], ['video', 'Video'],
    ['rsvp', 'Form RSVP'], ['wishes', 'Ucapan tamu'], ['gift', 'Hadiah'], ['closing', 'Penutup']
  ];

  function personFields(kind) {
    return [
      { p: 'nickname', label: 'Nama panggilan', ph: kind === 'groom' ? 'Dimas' : 'Sekar', half: true, req: true },
      { p: 'fullName', label: 'Nama lengkap & gelar', ph: kind === 'groom' ? 'Dimas Prasetyo, S.Kom.' : 'Sekar Ayu Kinanti, S.E.', half: true },
      { p: 'childOrder', label: 'Keterangan anak', ph: kind === 'groom' ? 'Putra pertama dari' : 'Putri kedua dari', half: true },
      { p: 'instagram', label: 'Instagram (opsional)', ph: 'username', half: true },
      { p: 'father', label: 'Nama ayah', ph: 'tanpa "Bapak"', half: true },
      { p: 'mother', label: 'Nama ibu', ph: 'tanpa "Ibu"', half: true },
      { p: 'photo', label: 'Foto ' + (kind === 'groom' ? 'mempelai pria' : 'mempelai wanita') + ' (atau karakter 2D)', type: 'image', file: kind, max: 900 }
    ];
  }

  var LISTS = {
    events: {
      label: 'Acara', add: 'Tambah acara',
      item: function () { return { name: 'Acara', date: '', start: '08:00', end: '', timezone: 'WIB', venue: '', address: '', mapsUrl: '' }; },
      fields: [
        { p: 'name', label: 'Nama acara', ph: 'Akad Nikah / Resepsi', half: true },
        { p: 'date', label: 'Tanggal', type: 'date', half: true, req: true },
        { p: 'start', label: 'Jam mulai', type: 'time', third: true },
        { p: 'end', label: 'Jam selesai (kosong = "Selesai")', type: 'time', third: true },
        { p: 'timezone', label: 'Zona waktu', type: 'select', options: TZ_OPTS, third: true },
        { p: 'venue', label: 'Nama tempat', ph: 'Gedung / Masjid / Rumah', req: true },
        { p: 'address', label: 'Alamat lengkap', type: 'textarea', rows: 2, req: true },
        { p: 'mapsUrl', label: 'Link Google Maps (opsional)', ph: 'https://maps.app.goo.gl/…', hint: 'Kosongkan untuk mencari otomatis dari nama tempat + alamat.' }
      ]
    },
    loveStory: {
      label: 'Cerita', add: 'Tambah cerita',
      item: function () { return { year: '', title: '', text: '' }; },
      fields: [
        { p: 'year', label: 'Tahun', ph: '2020', third: true },
        { p: 'title', label: 'Judul', ph: 'Pertama bertemu', twothird: true },
        { p: 'text', label: 'Cerita singkat', type: 'textarea', rows: 2 }
      ]
    },
    'gift.accounts': {
      label: 'Rekening', add: 'Tambah rekening / e-wallet',
      item: function () { return { label: '', bank: '', number: '', holder: '' }; },
      fields: [
        { p: 'label', label: 'Untuk (opsional)', ph: 'Mempelai Pria / Mempelai Wanita' },
        { p: 'bank', label: 'Bank / e-wallet', ph: 'BCA / DANA', third: true },
        { p: 'number', label: 'Nomor', ph: '1234567890', third: true },
        { p: 'holder', label: 'Atas nama', third: true }
      ]
    }
  };

  function opts(list) { return [['auto', 'Ikuti tema']].concat(list.map(function (o) { return [o.id, o.name]; })); }
  var MY_PAL_KEY = 'inv-generator-palettes-v1';
  function myPalettes() { try { return JSON.parse(localStorage.getItem(MY_PAL_KEY) || '[]'); } catch (e) { return []; } }
  var COLOR_LABELS = [['dark', 'Warna utama'], ['accent', 'Aksen / emas'], ['light', 'Latar terang'], ['ink', 'Warna teks']];

  var SCHEMA = [
    { title: 'Tema & Link', fields: [
      { p: 'theme', label: 'Tema', type: 'theme' },
      { p: 'slug', label: 'Nama folder klien (slug)', type: 'slug', req: true, hint: 'Huruf kecil, angka, dan strip. Contoh: dimas-sekar → …/klien/dimas-sekar/' },
      { p: 'baseUrl', label: 'URL GitHub Pages', ph: 'https://username.github.io/nama-repo', hint: 'Cukup diisi sekali (tersimpan otomatis untuk klien berikutnya).' },
      { p: 'meta.title', label: 'Judul preview WhatsApp (opsional)', ph: 'Otomatis: The Wedding of A & B', half: true },
      { p: 'meta.description', label: 'Deskripsi preview (opsional)', ph: 'Kami mengundang Anda…', half: true }
    ] },
    { title: 'Tampilan (warna, huruf, ornamen)', fields: [
      { p: 'style', label: 'Warna', type: 'palette' },
      { p: 'style.font', label: 'Pasangan huruf', type: 'select', half: true, options: opts(T.fonts) },
      { p: 'style.ornament', label: 'Ornamen bunga', type: 'select', half: true, options: opts(T.ornaments) },
      { p: 'style.backdrop', label: 'Latar belakang undangan', type: 'select', half: true, options: opts(T.backdrops) },
      { p: 'petals', label: 'Efek berjatuhan', type: 'select', half: true, options: opts(T.petals) },
      { p: 'intro', label: 'Animasi saat buka undangan', type: 'select', half: true, options: opts(T.intros) },
      { p: 'introText', label: 'Teks intro (opsional)', ph: 'Sugeng Rawuh / Wilujeng Sumping', half: true, hint: 'Isi - (strip) untuk menyembunyikan.' },
      { p: 'media.coupleArt', label: 'Karakter 2D pasangan (PNG transparan) — untuk klien tanpa foto', type: 'image', file: 'couple-art', max: 1200, hint: 'Tampil di cover bila foto cover kosong. Foto mempelai juga boleh diisi gambar karakter 2D.' },
      { p: 'media.backdrop', label: 'Gambar latar ilustrasi (vertikal 9:16)', type: 'image', file: 'backdrop', max: 1400, hint: 'Dipakai bila latar = "Gambar ilustrasi". Kosong = pakai gambar latar adegan 2.5D.' },
      { p: 'media.ornament', label: 'Ornamen sudut kustom (PNG transparan, opsional)', type: 'image', file: 'ornament', max: 700, hint: 'Mengganti ornamen bunga bawaan. Gambar ornamen di POJOK KIRI ATAS; sudut lain dibalik otomatis.' }
    ] },
    { title: 'Mempelai Pria', prefix: 'couple.groom', fields: personFields('groom') },
    { title: 'Mempelai Wanita', prefix: 'couple.bride', fields: personFields('bride') },
    { title: 'Acara', lists: ['events'] },
    { title: 'Tata letak ornamen (geser sendiri)', fields: [
      { p: 'style.layout', label: 'Susunan ornamen', type: 'layout' }
    ] },
    { title: 'Foto, Musik & Video', fields: [
      { p: 'media.hero', label: 'Foto halaman utama setelah dibuka (opsional, tema tanpa gapura)', type: 'image', file: 'hero', max: 1600 },
      { p: 'media.closing', label: 'Foto penutup (opsional)', type: 'image', file: 'closing', max: 1000 },
      { p: 'media.gallery', label: 'Galeri foto', type: 'gallery', max: 1400 },
      { p: 'media.music', label: 'Musik latar (MP3, disarankan < 3 MB)', type: 'audio' },
      { p: 'media.sceneBg', label: 'Adegan 2.5D: gambar latar (vertikal 9:16, opsional)', type: 'image', file: 'scene-bg', max: 1400 },
      { p: 'media.sceneFg', label: 'Adegan 2.5D: bingkai depan / gapura (PNG transparan di tengah)', type: 'image', file: 'scene-fg', max: 1400 },
      { p: 'media.openingVideo', label: 'Video pembuka (MP4 vertikal 9:16, opsional)', type: 'openvideo', hint: 'Diputar layar penuh setelah tamu klik Buka Undangan, lalu nama mempelai muncul. Video tema bersama: tulis ../../media/intro/nama-file.mp4' },
      { p: 'media.openingLoop', label: 'Ulangi video pembuka terus-menerus (default: berhenti di frame terakhir)', type: 'checkbox', off: true },
      { p: 'media.video', label: 'Video (opsional)', ph: 'Link YouTube atau nama file .mp4', hint: 'Video sebaiknya diunggah ke YouTube agar website tetap ringan.' }
    ] },
    { title: 'Sampul (teks saja / bingkai lengkung)', fields: [
      { p: 'media.cover', label: 'Foto pengantin (dipakai bila tata letak = Bingkai lengkung; juga gambar preview WhatsApp)', type: 'archphoto', file: 'cover', max: 1600 },
      { p: 'cover.layout', label: 'Tata letak sampul', type: 'select', half: true, options: [['', 'Teks saja (tanpa foto)'], ['arch', 'Bingkai lengkung + foto']] },
      { p: 'media.bg.cover', label: 'Latar sampul (di belakang lengkung)', type: 'bg', file: 'bg-cover', max: 1400, hint: 'Kosong = gambar latar tema.' },
      { p: 'cover.eyebrow', label: 'Teks di atas foto', ph: 'THE WEDDING OF', half: true, hint: 'Isi - (strip) untuk menyembunyikan.' },
      { p: 'arch.frame', label: 'Warna bingkai lengkung', type: 'color', def: '#b8925a', half: true },
      { p: 'arch.text', label: 'Warna nama & tanggal', type: 'color', def: '#ffffff', half: true },
      { p: 'arch.accent', label: 'Warna teks atas & "&"', type: 'color', def: '#e2c58f', half: true }
    ] },
    { title: 'Latar Foto / Video per Bagian', fields: [
      { p: 'media.bg.hero', label: 'Latar halaman pembuka (setelah dibuka, di belakang gapura)', type: 'bg', file: 'bg-hero', max: 1400, hint: 'Kosong = gambar latar tema.' },
      { p: 'media.bg.quote', label: 'Latar halaman kutipan / ayat', type: 'bg', file: 'bg-quote', max: 1400 },
      { p: 'media.bg.couple', label: 'Latar halaman mempelai', type: 'bg', file: 'bg-couple', max: 1400 },
      { p: 'media.bg.countdown', label: 'Latar tanggal / hitung mundur', type: 'bg', file: 'bg-countdown', max: 1400 },
      { p: 'media.bg.events', label: 'Latar detail acara', type: 'bg', file: 'bg-events', max: 1400 },
      { p: 'media.bg.story', label: 'Latar love story', type: 'bg', file: 'bg-story', max: 1400 },
      { p: 'media.bg.gift', label: 'Latar hadiah', type: 'bg', file: 'bg-gift', max: 1400, hint: 'Semua latar boleh foto (otomatis dikompres) atau video MP4 pendek. Kosong = otomatis pakai foto galeri. Isi - (strip) untuk tanpa latar.' }
    ] },
    { title: 'Kutipan & Love Story', fields: [
      { p: 'quote.text', label: 'Kutipan / ayat', type: 'textarea', rows: 3, hint: 'Sudah terisi contoh. Ubah atau hapus bila klien minta lain.' },
      { p: 'quote.source', label: 'Sumber', ph: 'QS. Ar-Rum : 21' }
    ], lists: ['loveStory'] },
    { title: 'Hadiah', fields: [
      { p: 'gift.enabled', label: 'Tampilkan bagian hadiah', type: 'checkbox' },
      { p: 'gift.title', label: 'Judul', ph: 'Wanna give us some gifts?' },
      { p: 'gift.intro', label: 'Kalimat pengantar', type: 'textarea', rows: 2, hint: 'Sudah terisi contoh, boleh diubah.' }
    ], lists: ['gift.accounts'], after: [
      { p: 'gift.address.recipient', label: 'Penerima kado', half: true },
      { p: 'gift.address.phone', label: 'No. HP penerima (opsional)', half: true },
      { p: 'gift.address.text', label: 'Alamat kirim kado', type: 'textarea', rows: 2 }
    ] },
    { title: 'RSVP & Ucapan', fields: [
      { p: 'rsvp.enabled', label: 'Aktifkan form RSVP', type: 'checkbox' },
      { p: 'rsvp.endpoint', label: 'URL Web App Google Apps Script', type: 'endpoint', ph: 'https://script.google.com/macros/s/…/exec', hint: 'Kosong = mode demo (data hanya tersimpan di HP tamu). Satu URL bisa dipakai untuk semua klien; data dipisah per tab sheet sesuai slug.' },
      { p: 'rsvp.maxGuests', label: 'Maksimal jumlah tamu per RSVP', type: 'number', min: 1, max: 20, half: true }
    ] },
    { title: 'Penutup & Lainnya', fields: [
      { p: 'closing.text', label: 'Kalimat penutup', type: 'textarea', rows: 3, hint: 'Sudah terisi contoh. Ubah atau hapus bila klien minta lain.' },
      { p: 'closing.family', label: 'Keluarga yang mengundang (opsional)', ph: 'Keluarga Besar Bpk. X & Bpk. Y' },
      { p: 'credit.text', label: 'Kredit footer', ph: 'Made with love by XXX Invitation', half: true },
      { p: 'credit.url', label: 'Link kredit', ph: 'https://instagram.com/…', half: true },
      { p: 'sections', label: 'Bagian yang ditampilkan', type: 'sections' }
    ] }
  ];

  /* ======================= Render form ======================= */
  function cls(f) {
    return 'f' + (f.half ? ' f--half' : '') + (f.third ? ' f--third' : '') + (f.twothird ? ' f--twothird' : '');
  }
  function label(f) { return '<span class="f__l">' + esc(f.label) + (f.req ? ' <i>*</i>' : '') + '</span>'; }
  function hint(f) { return f.hint ? '<small class="f__h">' + esc(f.hint) + '</small>' : ''; }

  function fieldHtml(f, prefix) {
    var p = prefix ? prefix + '.' + f.p : f.p;
    var v = getPath(state.cfg, p);
    var t = f.type || 'text';
    var ph = f.ph ? ' placeholder="' + esc(f.ph) + '"' : '';
    switch (t) {
      case 'textarea':
        return '<label class="' + cls(f) + '">' + label(f) + '<textarea class="in" rows="' + (f.rows || 3) + '" data-p="' + p + '"' + ph + '>' + esc(v) + '</textarea>' + hint(f) + '</label>';
      case 'select':
        return '<label class="' + cls(f) + '">' + label(f) + '<select class="in" data-p="' + p + '">' +
          f.options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') +
          '</select>' + hint(f) + '</label>';
      case 'checkbox':
        return '<label class="f f--check"><input type="checkbox" data-p="' + p + '" data-t="bool"' + ((f.off ? v === true : v !== false) ? ' checked' : '') + '> ' + esc(f.label) + '</label>';
      case 'number':
        return '<label class="' + cls(f) + '">' + label(f) + '<input class="in" type="number" min="' + (f.min || 0) + '" max="' + (f.max || 999) + '" data-p="' + p + '" data-t="num" value="' + esc(v) + '">' + hint(f) + '</label>';
      case 'date':
      case 'time':
        return '<label class="' + cls(f) + '">' + label(f) + '<input class="in" type="' + t + '" data-p="' + p + '" value="' + esc(v) + '">' + hint(f) + '</label>';
      case 'slug':
        return '<label class="' + cls(f) + '">' + label(f) + '<div class="in-row"><input class="in" data-p="' + p + '" data-t="slug" value="' + esc(v) + '" placeholder="dimas-sekar"><button type="button" class="btn btn--ghost btn--sm" data-act="autoslug">Dari nama</button></div>' + hint(f) + '</label>';
      case 'endpoint':
        return '<label class="' + cls(f) + '">' + label(f) + '<div class="in-row"><input class="in" data-p="' + p + '" value="' + esc(v) + '"' + ph + '><button type="button" class="btn btn--ghost btn--sm" data-act="ping">Tes</button></div><small class="f__h" id="pingResult"></small>' + hint(f) + '</label>';
      case 'palette':
        var st = state.cfg.style || {};
        var cur = T.resolveStyle(state.cfg).colors;
        var chip = function (c) { return '<span class="th__sw"><i style="background:' + c.light + '"></i><i style="background:' + c.dark + '"></i><i style="background:' + c.accent + '"></i></span>'; };
        var custom = st.colors && Object.keys(st.colors).length;
        return '<div class="f">' + label(f) + '<div class="pals">' +
          T.palettes.map(function (pl) {
            return '<button type="button" class="pal' + (!custom && (st.palette || T.get(state.cfg.theme).palette) === pl.id ? ' is-on' : '') + '" data-act="pal" data-id="' + pl.id + '">' + chip(pl.c) + '<b>' + esc(pl.name) + '</b></button>';
          }).join('') +
          myPalettes().map(function (pl, i) {
            return '<button type="button" class="pal pal--mine" data-act="mypal" data-i="' + i + '">' + chip(pl.c) + '<b>' + esc(pl.name) + '</b><span class="pal__x" data-act="mypaldel" data-i="' + i + '" title="Hapus preset">×</span></button>';
          }).join('') + '</div>' +
          '<div class="colors">' + COLOR_LABELS.map(function (c) {
            return '<label class="color"><input type="color" data-color="' + c[0] + '" value="' + esc(cur[c[0]]) + '"><span>' + esc(c[1]) + '<small>' + esc(cur[c[0]]) + '</small></span></label>';
          }).join('') + '</div>' +
          '<div class="row row--tight"><button type="button" class="btn btn--ghost btn--sm" data-act="palsave">Simpan warna ini sebagai preset</button>' +
          (custom || st.palette ? '<button type="button" class="btn btn--ghost btn--sm" data-act="palreset">Kembalikan warna tema</button>' : '') + '</div>' +
          '<small class="f__h">Klik preset, atau ubah tiap warna. Semua bagian undangan (tombol, ornamen, kartu) ikut berubah otomatis.</small></div>';
      case 'theme':
        return '<div class="f">' + label(f) + '<div class="themes">' + T.list.map(function (th) {
          return '<label class="th' + (th.id === v ? ' is-on' : '') + '"><input type="radio" name="theme" value="' + th.id + '" data-p="theme"' + (th.id === v ? ' checked' : '') + '>' +
            '<span class="th__sw">' + th.swatch.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' +
            '<b>' + esc(th.name) + '</b></label>';
        }).join('') + '</div></div>';
      case 'image':
        var src = resolveMedia(v);
        var info = v && state.assets[v] ? kb(state.assets[v].blob.size) + ' · siap di-ZIP' : (v ? 'Belum dimuat di sesi ini' : 'Belum ada foto');
        return '<div class="f img">' + label(f) +
          '<div class="img__row"><div class="img__thumb">' + (src ? '<img src="' + esc(src) + '" alt="" onerror="this.remove()">' : '') + '</div>' +
          '<div class="img__meta"><input class="in" data-p="' + p + '" value="' + esc(v) + '" placeholder="nama-file.webp">' +
          '<small class="f__h">' + esc(info) + '</small><div class="row row--tight">' +
          '<label class="btn btn--ghost btn--sm">Pilih foto<input type="file" accept="image/*" hidden data-img="' + p + '" data-file="' + f.file + '" data-max="' + f.max + '"></label>' +
          (v ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Hapus</button>' : '') +
          '</div></div></div></div>';
      case 'bg':
        var bsrc = resolveMedia(v), bvid = /\.(mp4|webm|mov)$/i.test(v || '');
        var binfo = v && state.assets[v] ? kb(state.assets[v].blob.size) + ' · siap di-ZIP' : (v ? (v === '-' ? 'Tanpa latar' : 'Belum dimuat di sesi ini') : 'Kosong = otomatis');
        return '<div class="f img">' + label(f) +
          '<div class="img__row"><div class="img__thumb">' + (bsrc && !bvid ? '<img src="' + esc(bsrc) + '" alt="" onerror="this.remove()">' : bvid ? '<span style="font-size:11px">video</span>' : '') + '</div>' +
          '<div class="img__meta"><input class="in" data-p="' + p + '" value="' + esc(v) + '" placeholder="kosong = otomatis">' +
          '<small class="f__h">' + esc(binfo) + (f.hint ? ' — ' + esc(f.hint) : '') + '</small><div class="row row--tight">' +
          '<label class="btn btn--ghost btn--sm">Foto<input type="file" accept="image/*" hidden data-img="' + p + '" data-file="' + f.file + '" data-max="' + f.max + '"></label>' +
          '<label class="btn btn--ghost btn--sm">Video<input type="file" accept="video/mp4,video/webm" hidden data-openvideo="' + p + '" data-vname="' + f.file + '"></label>' +
          (v ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Hapus</button>' : '') +
          '</div></div></div></div>';
      case 'color':
        var cv = /^#[0-9a-f]{6}$/i.test(v || '') ? v : '';
        return '<label class="' + cls(f) + '">' + label(f) + '<span class="in-row"><input type="color" class="in in--color" data-p="' + p + '" value="' + esc(cv || f.def) + '">' +
          '<small class="f__h">' + (cv ? esc(cv) : 'Ikut warna tema') + '</small>' +
          (cv ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Reset</button>' : '') + '</span></label>';
      case 'archphoto':
        var asrc = resolveMedia(v);
        var crop = getPath(state.cfg, 'cover.crop') || {};
        var ainfo = v && state.assets[v] ? kb(state.assets[v].blob.size) + ' · siap di-ZIP' : (v ? 'Belum dimuat di sesi ini' : 'Kosong = pakai foto cover / karakter 2D');
        var rng = function (k, lab, min, max, step, d) {
          return '<label class="archp__rng"><span>' + lab + '</span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" data-crop="' + k + '" value="' + esc(crop[k] != null ? crop[k] : d) + '"></label>';
        };
        return '<div class="f archp">' + label(f) + '<div class="archp__row">' +
          '<div class="archp__frame" data-archdrag title="Seret untuk menggeser foto">' + (asrc ? '<img src="' + esc(asrc) + '" alt="" draggable="false" style="' + cropStyle(crop) + '">' : '<span>Belum ada foto</span>') + '</div>' +
          '<div class="archp__ctl"><input class="in" data-p="' + p + '" value="' + esc(v) + '" placeholder="hero.webp">' +
          '<small class="f__h">' + esc(ainfo) + '</small><div class="row row--tight">' +
          '<label class="btn btn--ghost btn--sm">' + (v ? 'Ganti foto' : 'Unggah foto') + '<input type="file" accept="image/*" hidden data-img="' + p + '" data-file="' + f.file + '" data-max="' + f.max + '"></label>' +
          (v ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Hapus</button>' : '') +
          '<button type="button" class="btn btn--ghost btn--sm" data-act="cropreset">Reset posisi</button></div>' +
          rng('z', 'Zoom', 1, 3, 0.01, 1) + rng('x', 'Kiri ↔ kanan', 0, 100, 1, 50) + rng('y', 'Atas ↕ bawah', 0, 100, 1, 15) +
          '<small class="f__h">Seret foto di bingkai untuk menggeser. Bagian di luar lengkung otomatis terpotong (crop).</small>' +
          '</div></div></div>';
      case 'layout':
        return layHtml(f);
      case 'gallery':
        var list = Array.isArray(v) ? v : [];
        if (state.galEdit != null && !list[state.galEdit]) state.galEdit = null;
        return '<div class="f">' + label(f) + '<div class="gal">' + list.map(function (name, i) {
          var s = resolveMedia(name);
          return '<div class="gal__it' + (state.galEdit === i ? ' is-on' : '') + '" title="' + esc(name) + '">' +
            (s ? '<button type="button" class="gal__pick" data-act="galedit" data-i="' + i + '" aria-label="Atur posisi foto ' + (i + 1) + '"><img src="' + esc(s) + '" alt="" draggable="false" style="' + galStyle(name) + '" onerror="this.remove()"></button>' : '') +
            '<span>' + (i + 1) + (i % 3 === 0 ? ' · lebar' : ' · tegak') + '</span><button type="button" data-act="galdel" data-i="' + i + '" aria-label="Hapus">×</button></div>';
        }).join('') + '<label class="gal__add">+ Tambah<input type="file" accept="image/*" multiple hidden data-gallery="' + p + '" data-max="' + f.max + '"></label></div>' +
          (state.galEdit != null ? galEditor(list[state.galEdit], state.galEdit) : '') +
          '<small class="f__h">' + list.length + ' foto. <b>Ketuk foto</b> untuk mengatur posisi/zoom agar tidak terpotong. Foto otomatis dikompres ke WebP.</small></div>';
      case 'openvideo':
        var ov = v && state.assets[v];
        return '<div class="f">' + label(f) + '<div class="in-row"><input class="in" data-p="' + p + '" value="' + esc(v) + '" placeholder="opening.mp4">' +
          '<label class="btn btn--ghost btn--sm">Pilih file<input type="file" accept="video/mp4,video/webm" hidden data-openvideo="' + p + '"></label>' +
          (v ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Hapus</button>' : '') + '</div>' +
          '<small class="f__h">' + (ov ? kb(ov.blob.size) + (ov.blob.size > 6 * 1048576 ? ' — terlalu besar, kompres dulu (lihat README) agar tamu tidak menunggu lama' : ' · siap di-ZIP') : esc(f.hint || '')) + '</small></div>';
      case 'audio':
        var a = v && state.assets[v];
        return '<div class="f">' + label(f) + '<div class="in-row"><input class="in" data-p="' + p + '" value="' + esc(v) + '" placeholder="music.mp3">' +
          '<label class="btn btn--ghost btn--sm">Pilih file<input type="file" accept="audio/*" hidden data-audio="' + p + '"></label>' +
          (v ? '<button type="button" class="btn btn--ghost btn--sm" data-act="clear" data-target="' + p + '">Hapus</button>' : '') + '</div>' +
          '<small class="f__h">' + (a ? kb(a.blob.size) + (a.blob.size > 3 * 1048576 ? ' — terlalu besar, sebaiknya kompres dulu' : ' · siap di-ZIP') : (v ? 'Belum dimuat di sesi ini' : 'Opsional')) + '</small></div>';
      case 'sections':
        var s = state.cfg.sections || {};
        return '<div class="f">' + label(f) + '<div class="checks-grid">' + SECTION_KEYS.map(function (k) {
          var on = k[0] === 'map' ? s.map === true : s[k[0]] !== false;
          return '<label class="f--check"><input type="checkbox" data-section="' + k[0] + '"' + (on ? ' checked' : '') + '> ' + esc(k[1]) + '</label>';
        }).join('') + '</div></div>';
      default:
        return '<label class="' + cls(f) + '">' + label(f) + '<input class="in" data-p="' + p + '" value="' + esc(v) + '"' + ph + '>' + hint(f) + '</label>';
    }
  }

  function listHtml(key) {
    var L = LISTS[key];
    var arr = getPath(state.cfg, key) || [];
    return '<div class="list">' + arr.map(function (it, i) {
      return '<div class="item"><div class="item__head"><b>' + esc(L.label) + ' ' + (i + 1) + '</b><span>' +
        '<button type="button" data-act="up" data-list="' + key + '" data-i="' + i + '" aria-label="Naik">↑</button>' +
        '<button type="button" data-act="down" data-list="' + key + '" data-i="' + i + '" aria-label="Turun">↓</button>' +
        '<button type="button" data-act="del" data-list="' + key + '" data-i="' + i + '" aria-label="Hapus">×</button></span></div>' +
        '<div class="grid">' + L.fields.map(function (f) { return fieldHtml(f, key + '.' + i); }).join('') + '</div></div>';
    }).join('') + '<button type="button" class="btn btn--ghost btn--sm add" data-act="add" data-list="' + key + '">+ ' + esc(L.add) + '</button></div>';
  }

  /* ---------- Posisi foto galeri (per foto, disimpan di media.galleryCrop[nama]) ---------- */
  function galCrop(name) { return (getPath(state.cfg, 'media.galleryCrop') || {})[name] || {}; }
  function galStyle(name) {
    var c = galCrop(name);
    if (c.fit === 'contain') return 'object-fit:contain';
    var n = function (v, d) { v = parseFloat(v); return isFinite(v) ? v : d; };
    var x = n(c.x, 50), y = n(c.y, 50), z = n(c.z, 1);
    return 'object-position:' + x + '% ' + y + '%;transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%';
  }
  function galSet(name, patch) {
    var all = getPath(state.cfg, 'media.galleryCrop') || {};
    var c = all[name] || {};
    Object.keys(patch).forEach(function (k) { if (patch[k] == null) delete c[k]; else c[k] = patch[k]; });
    if (Object.keys(c).length) all[name] = c; else delete all[name];
    setPath(state.cfg, 'media.galleryCrop', all);
    var st = galStyle(name);
    $$('[data-galimg]').forEach(function (im) { if (im.getAttribute('data-galimg') === name) im.setAttribute('style', st); });
    var it = $('.gal__it.is-on img'); if (it) it.setAttribute('style', st);
  }
  function galEditor(name, i) {
    var c = galCrop(name), src = resolveMedia(name), wide = i % 3 === 0;
    var rng = function (k, lab, min, max, step, d) {
      return '<label class="archp__rng"><span>' + lab + '</span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" data-gcrop="' + k + '" value="' + esc(c[k] != null ? c[k] : d) + '"' + (c.fit === 'contain' ? ' disabled' : '') + '></label>';
    };
    return '<div class="galed"><div class="galed__frame' + (wide ? ' galed__frame--wide' : '') + '" data-galdrag="' + esc(name) + '" title="Seret untuk menggeser foto">' +
      '<img src="' + esc(src) + '" alt="" draggable="false" data-galimg="' + esc(name) + '" style="' + galStyle(name) + '"></div>' +
      '<div class="archp__ctl"><b>Foto ' + (i + 1) + '</b><small class="f__h">Bingkai ini sama dengan kotak ' + (wide ? 'lebar' : 'tegak') + ' di undangan. Seret foto untuk menggeser.</small>' +
      rng('z', 'Zoom', 1, 3, 0.01, 1) + rng('x', 'Kiri ↔ kanan', 0, 100, 1, 50) + rng('y', 'Atas ↕ bawah', 0, 100, 1, 50) +
      '<label class="f--check"><input type="checkbox" data-gfit' + (c.fit === 'contain' ? ' checked' : '') + '> Tampilkan foto utuh (tidak terpotong sama sekali)</label>' +
      '<div class="row row--tight"><button type="button" class="btn btn--ghost btn--sm" data-act="galreset" data-i="' + i + '">Reset</button><button type="button" class="btn btn--sm" data-act="galdone">Selesai</button></div>' +
      '</div></div>';
  }
  /* ======================= Tata letak ornamen & teks (seret langsung di pratinjau) =======================
     Ornamen: cfg.style.layout[where] — where: 'cover' (sampul), 'hero' (halaman awal) atau id bagian (couple, event, …).
       Tiap keping: { dx, dy (geser, % kotak), s (skala), z (lapisan), hide, src (ganti dari pustaka), file (unggahan), back (bagian lain: di belakang kartu) }.
       Keping tambahan: layout[where].add = [ {...} ]. Sama persis dengan engine (arrange / decorate).
     Teks: cfg.style.text[where][slot] = { font, color, s, dx, dy } — slot dari T.textSlots. */
  var LAY_FAV_KEY = 'inv-layout-fav-v1';
  var LAY_NAMES = {
    house: 'Rumah joglo', 'tree-l': 'Pohon depan kiri', 'tree-r': 'Pohon kanan', 'tree-far-l': 'Pohon jauh kiri', 'tree-far-r': 'Pohon jauh kanan',
    'palm-a': 'Kelapa jauh 1', 'palm-b': 'Kelapa jauh 2', 'palm-c': 'Pisang jauh', 'side-l': 'Bunga sisi kiri', 'side-r': 'Bunga sisi kanan',
    meadow: 'Hamparan bunga bawah', flourish: 'Garis emas', frame: 'Bingkai', gate: 'Gapura', 'pillar-l': 'Tiang kiri', 'pillar-r': 'Tiang kanan',
    curtain: 'Tirai', 'bloom-l': 'Bunga kiri', 'bloom-r': 'Bunga kanan', 'corner-tl': 'Sudut kiri atas', 'corner-tr': 'Sudut kanan atas', gunungan: 'Gunungan',
    'puppet-l': 'Wayang kiri', 'puppet-r': 'Wayang kanan', bed: 'Hamparan melati', icon: 'Ikon', divider: 'Pembatas'
  };
  var SEC_NAMES = {
    cover: 'Sampul', hero: 'Halaman awal', couple: 'Mempelai', groom: 'Mempelai pria', bride: 'Mempelai wanita', quote: 'Kutipan', countdown: 'Hitung mundur',
    event: 'Acara', events: 'Acara', map: 'Peta', story: 'Love story', gallery: 'Galeri', video: 'Video', rsvp: 'RSVP', wishes: 'Ucapan', gift: 'Hadiah', closing: 'Penutup'
  };
  state.lay = { on: false, where: 'cover', sel: null, tsel: null, pick: null, mine: [], fontPick: false, anim: localStorage.getItem('inv-gen-anim') !== '0' };
  /* Riwayat untuk Batalkan / Ulangi (ornamen, teks, foto sampul). */
  var layHist = { u: [], r: [], t: 0 };
  function laySnap() {
    var st = state.cfg.style || {};
    return JSON.stringify({ l: st.layout || null, t: st.text || null, p: st.coverPhoto || null, b: getPath(state.cfg, 'media.bg.cover') || null });
  }
  function layMark() {
    var now = Date.now();
    if (now - layHist.t > 800) {
      var s0 = laySnap();
      if (layHist.u[layHist.u.length - 1] !== s0) layHist.u.push(s0);
      if (layHist.u.length > 80) layHist.u.shift();
      layHist.r = [];
    }
    layHist.t = now;
  }
  function layRestore(snap) {
    var o = JSON.parse(snap);
    state.cfg.style = state.cfg.style || {};
    [['layout', 'l'], ['text', 't'], ['coverPhoto', 'p']].forEach(function (k) { if (o[k[1]]) state.cfg.style[k[0]] = o[k[1]]; else delete state.cfg.style[k[0]]; });
    setPath(state.cfg, 'media.bg.cover', o.b || '');
  }
  function layUndo(redo) {
    var from = redo ? layHist.r : layHist.u, to = redo ? layHist.u : layHist.r;
    if (!from.length) return toast(redo ? 'Tidak ada yang bisa diulangi' : 'Tidak ada yang bisa dibatalkan');
    to.push(laySnap()); layRestore(from.pop()); layHist.t = 0;
    renderForm(); changed();
    toast(redo ? 'Diulangi' : 'Dibatalkan');
  }
  function libName(src) {
    var n = '';
    (T.library || []).forEach(function (g) { g.items.forEach(function (it) { if (it[0] === src) n = it[1]; }); });
    return n;
  }
  function layTheme() { return T.get(state.cfg.theme) || {}; }
  function layIsSec(where) { return where !== 'cover' && where !== 'hero'; }
  function layBase(where) {
    var a = layTheme().art || {};
    var list = where === 'cover' ? a.coverScene || [] : where === 'hero' ? (getPath(state.cfg, 'media.layers') ? [] : a.layers || []) : [];
    return list.filter(function (l) { return l.role !== 'overture'; });
  }
  function layAll() {
    state.cfg.style = state.cfg.style || {};
    return (state.cfg.style.layout = state.cfg.style.layout || {});
  }
  function layThemeEntry(where, k) { return (((layTheme().art || {}).layout || {})[where] || {})[k]; }
  function layEff(where, k) {
    if (/^add\d+$/.test(k)) return layAdds(where, false)[+k.slice(3)] || {};
    var c = ((getPath(state.cfg, 'style.layout') || {})[where] || {});
    return c[k] || layThemeEntry(where, k) || {};
  }
  function layAdds(where, write) {
    var c = ((getPath(state.cfg, 'style.layout') || {})[where] || {});
    if (Array.isArray(c.add)) return c.add;
    var t = layThemeEntry(where, 'add');
    var arr = Array.isArray(t) ? clone(t) : [];
    if (write) { var L = layAll(); L[where] = L[where] || {}; L[where].add = arr; }
    return arr;
  }
  function layImg(o, fallback) {
    if (o.file) return resolveMedia(o.file);
    return 'media/' + (o.src || fallback);
  }
  function layPieces(where) {
    var seen = {}, out = [];
    layBase(where).forEach(function (l) {
      var r = String(l.role || '').replace(/[^a-z0-9-]/g, ''); seen[r] = (seen[r] || 0) + 1;
      var k = seen[r] > 1 ? r + seen[r] : r, o = layEff(where, k);
      out.push({ k: k, role: r, img: layImg(o, l.src), name: (LAY_NAMES[r] || r) + (seen[r] > 1 ? ' ' + seen[r] : ''), o: o });
    });
    layAdds(where, false).forEach(function (o, i) {
      if (o && (o.src || o.file)) out.push({ k: 'add' + i, role: 'extra', img: layImg(o), name: 'Tambahan: ' + (o.file ? o.file.replace(/^ornamen-|\.\w+$/g, '') : libName(o.src) || o.src.split('/').pop()), o: o, extra: true });
    });
    return out;
  }
  function layPut(where, k, patch) {
    var o;
    if (/^add\d+$/.test(k)) o = layAdds(where, true)[+k.slice(3)];
    else {
      var L = layAll(); L[where] = L[where] || {};
      o = L[where][k] = L[where][k] || clone(layThemeEntry(where, k) || {});
    }
    if (!o) return;
    Object.keys(patch).forEach(function (p) { if (patch[p] == null || patch[p] === false) delete o[p]; else o[p] = patch[p]; });
    layClean();
  }
  function layClean() {
    var st = state.cfg.style || {}, L = st.layout;
    if (L) {
      Object.keys(L).forEach(function (w) {
        Object.keys(L[w]).forEach(function (k) { if (k !== 'add' && L[w][k] && !Object.keys(L[w][k]).length && !layThemeEntry(w, k)) delete L[w][k]; });
        if (Array.isArray(L[w].add) && !L[w].add.length && !layThemeEntry(w, 'add')) delete L[w].add;
        if (!Object.keys(L[w]).length) delete L[w];
      });
      if (!Object.keys(L).length) delete st.layout;
    }
    var X = st.text;
    if (X) {
      Object.keys(X).forEach(function (w) {
        Object.keys(X[w]).forEach(function (k) { if (!X[w][k] || !Object.keys(X[w][k]).length) delete X[w][k]; });
        if (!Object.keys(X[w]).length) delete X[w];
      });
      if (!Object.keys(X).length) delete st.text;
    }
  }
  /* ---- teks ---- */
  function laySlots(where) { var S = T.textSlots || {}; return S[where] || S.section || []; }
  function laySlotSel(where, sl) { return sl[2].replace('#ID', '#' + where); }
  function layText(where, k) { return ((getPath(state.cfg, 'style.text') || {})[where] || {})[k] || {}; }
  function layTextPut(where, k, patch) {
    state.cfg.style = state.cfg.style || {};
    var X = state.cfg.style.text = state.cfg.style.text || {};
    X[where] = X[where] || {};
    var o = X[where][k] = X[where][k] || {};
    Object.keys(patch).forEach(function (p) { if (patch[p] == null || patch[p] === '') delete o[p]; else o[p] = patch[p]; });
    layClean();
  }
  function layTextLive() {
    var w = frame && frame.contentWindow, d = frame && frame.contentDocument;
    if (!w || !w.Invitation || !w.Invitation.textCss) return changed();
    $$('.inv-tslot', d).forEach(function (x) { x.style.translate = ''; });
    w.Invitation.textCss(previewConfig());
    saveDraft(); updateExport();
  }
  var genFontsLoaded = false;
  function layLoadFonts() {
    if (genFontsLoaded) return; genFontsLoaded = true;
    var fam = T.fontFamilies || [], chars = {};
    (fam.map(function (x) { return x[0]; }).join('') + 'Ikuti tema').split('').forEach(function (c) { chars[c] = 1; });
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + fam.map(function (x) { return 'family=' + x[0].replace(/\s+/g, '+'); }).join('&') + '&text=' + encodeURIComponent(Object.keys(chars).join('')) + '&display=swap';
    document.head.appendChild(l);
  }
  /* ---- pratinjau ---- */
  function layStyle(el, o) {
    var dx = +o.dx || 0, dy = +o.dy || 0, s = o.s != null ? +o.s : 1, ax = o.ax, ay = o.ay;
    ['left', 'right', 'top', 'bottom', 'margin-left', 'margin-right', 'transform-origin'].forEach(function (p) { el.style.removeProperty(p); });
    if (ax === 'l') { el.style.left = '0'; el.style.right = 'auto'; el.style.marginLeft = '0'; }
    else if (ax === 'r') { el.style.right = '0'; el.style.left = 'auto'; el.style.marginRight = '0'; }
    else if (ax === 'c') { el.style.left = '0'; el.style.right = '0'; el.style.marginLeft = 'auto'; el.style.marginRight = 'auto'; }
    if (ay === 't') { el.style.top = '0'; el.style.bottom = 'auto'; }
    else if (ay === 'b') { el.style.bottom = '0'; el.style.top = 'auto'; }
    if (ax || ay) el.style.transformOrigin = (ax === 'l' ? '0%' : ax === 'r' ? '100%' : '50%') + ' ' + (ay === 't' ? '0%' : ay === 'b' ? '100%' : '50%');
    el.style.setProperty('--ox', 'calc(' + dx + ' * 1cqw)');
    el.style.setProperty('--oy', 'calc(' + dy + ' * 1cqh)');
    el.style.setProperty('--os', String(s));
    el.style.rotate = +o.r ? o.r + 'deg' : '';
    if (o.fx) el.style.setProperty('--fx', '-1'); else el.style.removeProperty('--fx');
    el.style.zIndex = o.z != null ? String(Math.round(o.z)) : '';
  }
  function layEl(where, k) {
    var d = frame && frame.contentDocument;
    return d && d.querySelector('[data-where="' + where + '"] [data-k="' + k + '"]');
  }
  function laySections() {
    var d = frame && frame.contentDocument, out = [['cover', 'Sampul'], ['hero', 'Halaman awal']];
    var ids = d ? $$('#app section.sec[id]', d).map(function (s) { return s.id; }) : [];
    if (!ids.length) ids = ['couple', 'countdown', 'event', 'story', 'gallery', 'rsvp', 'wishes', 'gift', 'closing'];
    ids.forEach(function (id) { if (id !== 'cover' && id !== 'home') out.push([id, SEC_NAMES[id] || id]); });
    if (layIsSec(state.lay.where) && ids.indexOf(state.lay.where) < 0) out.push([state.lay.where, SEC_NAMES[state.lay.where] || state.lay.where]);
    return out;
  }
  var LAY_ENTERS = [['', 'Ikuti tema'], ['zoomfull', 'Dari layar penuh mengecil ke posisi'], ['zoominout', 'Zoom masuk lalu keluar'], ['zoomoutin', 'Zoom keluar lalu masuk'], ['zoomin', 'Zoom masuk (dari kecil)'], ['zoomout', 'Zoom keluar (dari besar)'], ['fade', 'Muncul pelan'], ['rise', 'Naik dari bawah'], ['drop', 'Turun dari atas'], ['left', 'Masuk dari kiri'], ['right', 'Masuk dari kanan'], ['bloom', 'Mekar'], ['pop', 'Meletup'], ['flip', 'Berputar'], ['none', 'Langsung tampil']];
  function layStar(where) {
    var ps = layPieces(where).filter(function (p) { return !p.o.hide; });
    var hit = ps.filter(function (p) { return p.o.t === 0 && p.o.e; })[0] || ps.filter(function (p) { return /house|rumah|joglo/.test(p.role); })[0] || ps.filter(function (p) { return p.role === 'gate'; })[0];
    return hit ? hit.k : ps[0] && ps[0].k;
  }
  function layHtml(f) {
    var L = state.lay, where = L.where, sec = layIsSec(where);
    var head = '<div class="lay__bar"><label class="lay__where"><span>Halaman</span><select class="in" data-lwhere>' +
      laySections().map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === where ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') +
      '</select></label>' +
      '<label class="f--check lay__on"><input type="checkbox" data-lon' + (L.on ? ' checked' : '') + '> Atur langsung di pratinjau</label>' +
      '<button type="button" class="btn btn--ghost btn--sm lay__anim' + (L.anim ? ' is-on' : '') + '" data-act="layanim" title="Lihat efek 3D, parallax & animasi saat mengedit">' + (L.anim ? '▶ Animasi hidup' : '⏸ Animasi dibekukan') + '</button>' +
      '<span class="lay__undo"><button type="button" class="btn btn--ghost btn--sm" data-act="layundo" title="Batalkan (Ctrl+Z)"' + (layHist.u.length ? '' : ' disabled') + '>↶ Batalkan</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="layredo" title="Ulangi (Ctrl+Y)"' + (layHist.r.length ? '' : ' disabled') + '>↷ Ulangi</button></span></div>';
    var rng = function (attr, key, lab, min, max, step, val) {
      return '<label class="archp__rng"><span>' + lab + '</span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" ' + attr + '="' + key + '" value="' + val + '"></label>';
    };
    var photo = '';
    if (where === 'cover') {
      var own = getPath(state.cfg, 'media.bg.cover'), has = own && own !== '-', cp = getPath(state.cfg, 'style.coverPhoto') || {};
      var dv = function (v, d) { return v != null ? v : d; };
      photo = '<div class="lay__h">Latar sampul</div><div class="lay__photo"><div class="lay__pthumb">' +
        (has ? '<img src="' + esc(resolveMedia(own)) + '" alt="" style="object-position:' + dv(cp.x, 50) + '% ' + dv(cp.y, 40) + '%">' : '<span>Ilustrasi tema</span>') + '</div><div class="lay__pctl">' +
        '<div class="row row--tight"><label class="btn btn--sm">' + (has ? 'Ganti foto' : 'Pakai foto klien') + '<input type="file" accept="image/*" hidden data-img="media.bg.cover" data-file="bg-cover" data-max="1800"></label>' +
        (has ? '<button type="button" class="btn btn--ghost btn--sm" data-act="layphotooff">Kembali ke ilustrasi</button>' : '') + '</div>' +
        (has ? rng('data-cph', 'x', 'Geser ↔', 0, 100, 0.5, dv(cp.x, 50)) + rng('data-cph', 'y', 'Geser ↕', 0, 100, 0.5, dv(cp.y, 40)) +
          rng('data-cph', 'z', 'Zoom', 1, 2.5, 0.01, dv(cp.z, 1)) + rng('data-cph', 'veil', 'Lapisan terang', 0, 0.9, 0.01, dv(cp.veil, 0.2)) +
          '<label class="f--check"><input type="checkbox" data-cphscene' + (cp.scene === false ? '' : ' checked') + '> Tampilkan ornamen di atas foto</label>' +
          '<small class="f__h">Tips: seret <b>area kosong</b> di pratinjau untuk menggeser foto. Lapisan terang membuat tulisan lebih terbaca.</small>'
          : '<small class="f__h">Foto dari klien (mis. foto prewedding) dijadikan latar sampul. Ornamen tetap bisa diatur.</small>') +
        '</div></div>';
    }
    var ps = layPieces(where);
    var sel = L.sel && ps.filter(function (p) { return p.k === L.sel; })[0];
    var rows = ps.map(function (p) {
      return '<div class="lay__it' + (sel && sel.k === p.k ? ' is-on' : '') + (p.o.hide ? ' is-off' : '') + '">' +
        '<button type="button" class="lay__pick" data-act="laysel" data-k="' + esc(p.k) + '"><img src="' + esc(p.img) + '" alt="" loading="lazy"><span>' + esc(p.name) + '</span></button>' +
        '<label class="lay__eye" title="Tampilkan / sembunyikan"><input type="checkbox" data-lhide="' + esc(p.k) + '"' + (p.o.hide ? '' : ' checked') + '></label></div>';
    }).join('');
    var slots = laySlots(where);
    var tsel = L.tsel && slots.filter(function (s) { return s[0] === L.tsel; })[0];
    var trows = slots.map(function (s) {
      var o = layText(where, s[0]), sw = o.color ? '<i class="lay__sw" style="background:' + esc(o.color) + '"></i>' : '';
      return '<div class="lay__it' + (tsel && tsel[0] === s[0] ? ' is-on' : '') + '"><button type="button" class="lay__pick" data-act="laytsel" data-k="' + esc(s[0]) + '">' +
        '<b class="lay__aa"' + (o.font ? ' style="font-family:\'' + esc(o.font) + '\'"' : '') + '>Aa</b><span>' + esc(s[1]) + '</span>' + sw + '</button></div>';
    }).join('');
    var anc = function (o) {
      var t = [];
      if (o.ax) t.push({ l: 'kiri', r: 'kanan', c: 'tengah' }[o.ax]);
      if (o.ay) t.push({ t: 'atas', b: 'bawah' }[o.ay]);
      return t.length ? '<small class="lay__anc">📌 Menempel ke tepi ' + t.join(' & ') + ' <button type="button" class="btn btn--ghost btn--sm" data-act="layunpin">Lepas</button></small>' : '';
    };
    var det = sel ? '<div class="lay__det"><b>' + esc(sel.name) + '</b>' + anc(sel.o) +
      rng('data-lset', 's', 'Ukuran', 0.2, 3, 0.01, sel.o.s != null ? sel.o.s : 1) +
      rng('data-lset', 'dx', 'Kiri ↔ kanan', -100, 100, 0.5, sel.o.dx || 0) +
      rng('data-lset', 'dy', 'Atas ↕ bawah', -100, 100, 0.5, sel.o.dy || 0) +
      rng('data-lset', 'r', 'Miringkan', -180, 180, 1, sel.o.r || 0) +
      '<label class="archp__rng"><span>Efek gerak</span><select class="in" data-lfx>' + [['', 'Diam (ikut tema)'], ['flap', 'Kupu-kupu mengepak'], ['flutter', 'Kupu-kupu terbang kecil'], ['float', 'Melayang naik-turun'], ['sway', 'Bergoyang'], ['pulse', 'Bernapas (membesar-mengecil)'], ['spin', 'Berputar pelan'], ['shine', 'Berkilau']].map(function (x) {
        return '<option value="' + x[0] + '"' + ((sel.o.a || '') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
      }).join('') + '</select></label>' +
      (sel.extra ? '<div class="row row--tight"><button type="button" class="btn btn--ghost btn--sm" data-act="layfxall" title="Samakan efek gerak untuk gambar yang sama di semua halaman">Efek ini ke semua halaman</button></div>' : '') +
      '<div class="lay__sub">Saat muncul</div>' +
      '<label class="archp__rng"><span>Efek muncul</span><select class="in" data-lenter>' + LAY_ENTERS.map(function (x) {
        return '<option value="' + x[0] + '"' + ((sel.o.e || '') === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
      }).join('') + '</select></label>' +
      rng('data-lanim', 't', 'Mulai detik ke-' + (sel.o.t != null ? ' (' + sel.o.t + ')' : ' (otomatis)'), 0, 8, 0.1, sel.o.t != null ? sel.o.t : 0) +
      rng('data-lanim', 'ed', 'Lama efek' + (sel.o.ed != null ? ' (' + sel.o.ed + ' dtk)' : ''), 0.3, 4, 0.1, sel.o.ed != null ? sel.o.ed : 1.3) +
      '<div class="row row--tight">' +
      '<button type="button" class="btn btn--ghost btn--sm' + (sel.o.fx ? ' is-on' : '') + '" data-act="layflip">⇋ Cerminkan</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="layrot0">Tegakkan</button>' +
      (sec ? '<button type="button" class="btn btn--ghost btn--sm' + (sel.o.back ? '' : ' is-on') + '" data-act="layback" data-v="0">Di depan kartu</button>' +
        '<button type="button" class="btn btn--ghost btn--sm' + (sel.o.back ? ' is-on' : '') + '" data-act="layback" data-v="1">Di belakang kartu</button>'
        : '<button type="button" class="btn btn--ghost btn--sm" data-act="layz" data-d="-1">Ke belakang</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-act="layz" data-d="1">Ke depan</button>') +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="laypickopen" data-k="' + esc(sel.k) + '">Ganti gambar</button>' +
      (sel.extra ? '<button type="button" class="btn btn--ghost btn--sm" data-act="laydel">Hapus</button>'
        : '<button type="button" class="btn btn--ghost btn--sm" data-act="layreset1">Reset</button>') +
      '</div></div>' : '';
    var tdet = '';
    if (tsel) {
      var to = layText(where, tsel[0]), fam = T.fontFamilies || [];
      var groups = { sambung: 'Huruf sambung', serif: 'Huruf klasik (serif)', sans: 'Huruf modern (sans)' };
      tdet = '<div class="lay__det"><b>' + esc(tsel[1]) + '</b>' +
        '<div class="archp__rng"><span>Huruf</span><button type="button" class="in lay__fbtn" data-act="layfontopen"' + (to.font ? ' style="font-family:\'' + esc(to.font) + '\',serif"' : '') + '>' + esc(to.font || 'Ikuti tema') + ' <i>▾</i></button></div>' +
        (L.fontPick ? '<div class="lay__fonts"><button type="button" class="lay__fopt' + (to.font ? '' : ' is-on') + '" data-act="layfont" data-f="">Ikuti tema</button>' +
          Object.keys(groups).map(function (g) {
            return '<div class="lay__g">' + groups[g] + '</div><div class="lay__fgrid">' + fam.filter(function (x) { return x[1] === g; }).map(function (x) {
              return '<button type="button" class="lay__fopt' + (to.font === x[0] ? ' is-on' : '') + '" data-act="layfont" data-f="' + esc(x[0]) + '" style="font-family:\'' + esc(x[0]) + '\',serif">' + esc(x[0]) + '</button>';
            }).join('') + '</div>';
          }).join('') + '</div>' : '') +
        '<label class="archp__rng"><span>Warna</span><span class="lay__col"><input type="color" data-tset="color" value="' + esc(to.color || '#8c3a50') + '">' +
        '<button type="button" class="btn btn--ghost btn--sm" data-act="laytcol">' + (to.color ? 'Kembali ke warna tema' : 'Warna tema') + '</button>' + '</span></label>' +
        '<div class="archp__rng"><span>Bentuk</span><span class="lay__tt">' +
        [['', 'Aa', 'Ikuti tema'], ['up', 'AA', 'HURUF BESAR'], ['low', 'aa', 'huruf kecil'], ['cap', 'Ab', 'Kapital Tiap Kata'], ['none', 'Ab·', 'Sesuai ketikan']].map(function (x) {
          return '<button type="button" class="btn btn--ghost btn--sm' + ((to.tt || '') === x[0] ? ' is-on' : '') + '" data-act="layttcase" data-v="' + x[0] + '" title="' + x[2] + '">' + x[1] + '</button>';
        }).join('') +
        '<button type="button" class="btn btn--ghost btn--sm' + (to.b === true ? ' is-on' : '') + '" data-act="layttb" title="Tebal"><b>B</b></button>' +
        '<button type="button" class="btn btn--ghost btn--sm' + (to.it === true ? ' is-on' : '') + '" data-act="laytti" title="Miring"><i>I</i></button></span></div>' +
        rng('data-tset', 'ls', 'Jarak huruf', -0.05, 0.6, 0.01, to.ls != null ? to.ls : 0) +
        rng('data-tset', 's', 'Ukuran', 0.4, 2.5, 0.01, to.s != null ? to.s : 1) +
        rng('data-tset', 'dx', 'Kiri ↔ kanan', -50, 50, 0.5, to.dx || 0) +
        rng('data-tset', 'dy', 'Atas ↕ bawah', -100, 100, 0.5, to.dy || 0) +
        '<div class="row row--tight"><button type="button" class="btn btn--ghost btn--sm" data-act="laytreset">Reset teks ini</button></div></div>';
    }
    var lib = function (attr) {
      return (T.library || []).map(function (g) {
        return '<div class="lay__g">' + esc(g.g) + '</div><div class="lay__grid">' + g.items.map(function (it) {
          return '<button type="button" data-act="laypick" data-src="' + esc(it[0]) + '" title="' + esc(it[1]) + '"><img src="media/' + esc(it[0]) + '" alt="" loading="lazy"><span>' + esc(it[1]) + '</span></button>';
        }).join('') + '</div>';
      }).join('');
    };
    var mine = L.mine.length ? '<div class="lay__g">Ornamen saya (unggahan)</div><div class="lay__grid">' + L.mine.map(function (m) {
      return '<div class="lay__mine"><button type="button" data-act="laypickmine" data-n="' + esc(m.name) + '" title="' + esc(m.name) + '"><img src="' + esc(m.url) + '" alt=""><span>' + esc(m.name.replace(/^ornamen-|\.\w+$/g, '')) + '</span></button>' +
        '<button type="button" class="lay__x" data-act="laymydel" data-n="' + esc(m.name) + '" aria-label="Hapus dari Ornamen saya">×</button></div>';
    }).join('') + '</div>' : '';
    var pick = L.pick ? '<div class="lay__lib"><div class="lay__libh"><b>' + (L.pick === 'add' ? 'Tambah ornamen' : 'Ganti gambar') + '</b><button type="button" class="btn btn--ghost btn--sm" data-act="laypickclose">Tutup</button></div>' +
      '<label class="btn btn--sm lay__up">Unggah dari galeri / folder<input type="file" accept="image/png,image/webp,image/*" multiple hidden data-ornup></label>' +
      '<small class="f__h">Pakai PNG/WebP <b>transparan</b> (tanpa latar). Unggahan tersimpan di <b>Ornamen saya</b> dan bisa dipakai lagi untuk klien lain.</small>' +
      mine + lib() + '</div>' : '';
    var fav = layFav()[state.cfg.theme];
    var wname = (laySections().filter(function (o) { return o[0] === where; })[0] || [0, where])[1];
    return '<div class="f lay">' + head + photo +
      '<small class="f__h">' + (L.on ? '<b>Seret ornamen atau teks di pratinjau.</b> Dekat tepi layar HP, ornamen otomatis <b>menempel</b> (garis pink). Tombol panah = geser halus, Ctrl+Z = batalkan.' : 'Centang <b>Atur langsung di pratinjau</b>, lalu seret ornamen/teks dengan jari atau mouse.') + '</small>' +
      '<div class="lay__h">Ornamen</div>' +
      (rows ? '<div class="lay__list">' + rows + '</div>' : '<small class="f__h">Belum ada ornamen di ' + esc(wname) + '. Klik <b>+ Tambah ornamen</b>.</small>') + det +
      '<div class="row row--tight lay__acts">' +
      '<button type="button" class="btn btn--sm" data-act="laypickopen" data-k="add">+ Tambah ornamen</button></div>' + pick +
      (ps.length > 1 ? '<div class="lay__order"><div class="lay__h">Urutan muncul (motion)</div>' +
        '<label class="archp__rng"><span>Tampil pertama</span><select class="in" data-lorder-k>' + ps.filter(function (p) { return !p.o.hide; }).map(function (p) {
          return '<option value="' + esc(p.k) + '"' + (p.k === layStar(where) ? ' selected' : '') + '>' + esc(p.name) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="archp__rng"><span>Dengan efek</span><select class="in" data-lorder-e>' + LAY_ENTERS.filter(function (x) { return x[0]; }).map(function (x) {
          return '<option value="' + x[0] + '"' + (x[0] === 'zoomfull' ? ' selected' : '') + '>' + x[1] + '</option>';
        }).join('') + '</select></label>' +
        '<label class="archp__rng"><span>Lainnya menyusul</span><select class="in" data-lorder-o><option value="">Efek bawaan tema</option>' + LAY_ENTERS.filter(function (x) { return x[0] && x[0] !== 'none'; }).map(function (x) {
          return '<option value="' + x[0] + '">' + x[1] + '</option>';
        }).join('') + '</select></label>' +
        '<div class="row row--tight"><button type="button" class="btn btn--sm" data-act="layorder">Terapkan urutan</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-act="layreplay">▶ Putar ulang</button>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-act="layorder0">Urutan bawaan</button></div>' +
        '<small class="f__h">' + (where === 'hero' ? 'Di tema dengan gunungan, hitungan detik dimulai setelah gunungan pembuka.' : layIsSec(where) ? 'Di halaman ini efek berjalan saat tamu menggulir sampai halaman ini.' : 'Efek berjalan saat sampul pertama kali tampil.') + ' Atur detail tiap ornamen di bagian <b>Saat muncul</b>.</small></div>' : '') +
      '<div class="lay__h">Teks</div><div class="lay__list">' + trows + '</div>' + tdet +
      '<div class="row row--tight lay__acts">' +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="layresetall">Reset ' + esc(wname) + '</button>' +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="layfavsave">Simpan sbg favorit</button>' +
      (fav ? '<button type="button" class="btn btn--ghost btn--sm" data-act="layfavuse">Pakai favorit</button>' : '') +
      '<button type="button" class="btn btn--ghost btn--sm" data-act="laycopy">Salin kode</button></div>' +
      '<small class="f__h">Susunan tersimpan untuk klien ini saja. <b>Favorit</b> = susunan (ornamen + teks, semua halaman) yang bisa dipakai lagi untuk klien lain dengan tema yang sama.</small></div>';
  }
  function layFav() { try { return JSON.parse(localStorage.getItem(LAY_FAV_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function laySetPick(src, file) {
    var L = state.lay, where = L.where;
    var autoA = /kupu|butterfl/i.test(file || src || '') ? 'flap' : /merpati|burung|bird|dove|kawanan/i.test(file || src || '') ? 'float' : /bunga|flower|buket|sudut|ranting|mawar|peon|daun|rose|floral/i.test(file || src || '') ? 'sway' : '';
    if (L.pick === 'add') {
      var arr = layAdds(where, true), o = file ? { file: file } : { src: src };
      if (autoA) o.a = autoA;
      arr.push(o); L.sel = 'add' + (arr.length - 1); L.tsel = null;
    } else if (L.pick) {
      if (autoA && !layEff(where, L.pick).a) layPut(where, L.pick, { a: autoA });
      if (file) layPut(where, L.pick, { file: file, src: null });
      else {
        var b0 = null, seen0 = {};
        layBase(where).forEach(function (l) { var r = l.role; seen0[r] = (seen0[r] || 0) + 1; if ((seen0[r] > 1 ? r + seen0[r] : r) === L.pick) b0 = l.src; });
        layPut(where, L.pick, { src: b0 === src ? null : src, file: null });
      }
    }
    L.pick = null;
  }
  function layAct(act, b) {
    var L = state.lay, where = L.where;
    if (act === 'layorder' || act === 'layorder0') {
      layMark();
      var star = act === 'layorder' && ($('[data-lorder-k]') || {}).value, se = ($('[data-lorder-e]') || {}).value || 'zoomfull', oe = ($('[data-lorder-o]') || {}).value || null;
      var gap = 0.28, n = 0, first = star ? (se === 'none' ? 0.3 : se === 'zoomfull' ? 2.5 : 1.9) : 0;
      layPieces(where).forEach(function (p) {
        if (act === 'layorder0') return layPut(where, p.k, { e: null, t: null, ed: null });
        if (p.o.hide) return;
        if (p.k === star) layPut(where, p.k, { e: se, t: 0, ed: se === 'none' ? null : se === 'zoomfull' ? 2.8 : 1.9 });
        else { layPut(where, p.k, { e: oe, t: Math.round((first + n * gap) * 100) / 100, ed: null }); n++; }
      });
      if (!L.anim) { L.anim = true; try { localStorage.setItem('inv-gen-anim', '1'); } catch (e) { /* abaikan */ } }
      toast(act === 'layorder' ? 'Urutan diterapkan — lihat di pratinjau.' : 'Kembali ke urutan bawaan tema.');
      saveDraft(); updateExport(); renderForm(); return sendPreview();
    }
    if (act === 'layfxall' && L.sel) {
      var me = layEff(where, L.sel), img = me.file || me.src, cnt = 0, LA = layAll();
      Object.keys(LA).forEach(function (w) {
        (Array.isArray(LA[w].add) ? LA[w].add : []).forEach(function (o) {
          if (o && (o.file || o.src) === img) { if (me.a) o.a = me.a; else delete o.a; cnt++; }
        });
      });
      toast('Efek gerak disamakan di ' + cnt + ' ornamen (semua halaman).');
      renderForm(); return changed();
    }
    if (act === 'layanim') {
      L.anim = !L.anim;
      try { localStorage.setItem('inv-gen-anim', L.anim ? '1' : '0'); } catch (e) { /* abaikan */ }
      renderForm(); return sendPreview();
    }
    if (act === 'layreplay') return sendPreview();
    if (act === 'layundo') return layUndo(false);
    if (act === 'layredo') return layUndo(true);
    if (act === 'layfontopen') { L.fontPick = !L.fontPick; if (L.fontPick) layLoadFonts(); return renderForm(); }
    if (act === 'layfont' && L.tsel) { layMark(); layTextPut(where, L.tsel, { font: b.getAttribute('data-f') || null }); L.fontPick = false; renderForm(); return layTextLive(); }
    if (!/^lay(sel|tsel|pickopen|pickclose|copy|favsave)$/.test(act)) layMark();
    if (act === 'layphotooff') {
      var cp0 = getPath(state.cfg, 'style.coverPhoto') || {};
      (cp0.autoHid || []).forEach(function (k) { layPut('cover', k, { hide: null }); });
      setPath(state.cfg, 'media.bg.cover', ''); if (state.cfg.style) delete state.cfg.style.coverPhoto;
      renderForm(); return changed();
    }
    if (act === 'layunpin' && L.sel) {
      var ue = layEl(where, L.sel), uo = layEff(where, L.sel);
      if (ue) {
        var R1 = ue.getBoundingClientRect(), U = (ue.closest('.layers, .cscene, .sdeco') || ue.parentElement).getBoundingClientRect();
        layStyle(ue, { s: uo.s, z: uo.z, r: uo.r, fx: uo.fx });
        var R2 = ue.getBoundingClientRect();
        layPut(where, L.sel, { ax: null, ay: null, dx: Math.round((R1.left - R2.left) / U.width * 1000) / 10 || null, dy: Math.round((R1.top - R2.top) / U.height * 1000) / 10 || null });
        layStyle(ue, layEff(where, L.sel));
      } else layPut(where, L.sel, { ax: null, ay: null });
      saveDraft(); updateExport(); return renderForm();
    }
    if (act === 'laysel') { L.sel = L.sel === b.getAttribute('data-k') ? null : b.getAttribute('data-k'); L.tsel = null; renderForm(); return layApply(); }
    if (act === 'laytsel') { L.tsel = L.tsel === b.getAttribute('data-k') ? null : b.getAttribute('data-k'); L.sel = null; renderForm(); return layApply(); }
    if (act === 'laypickopen') { L.pick = b.getAttribute('data-k'); return renderForm(); }
    if (act === 'laypickclose') { L.pick = null; return renderForm(); }
    if (act === 'laypick') laySetPick(b.getAttribute('data-src'));
    else if (act === 'laypickmine') {
      var m = L.mine.filter(function (x) { return x.name === b.getAttribute('data-n'); })[0];
      if (!m) return;
      putAsset(m.name, m.blob); laySetPick(null, m.name);
    } else if (act === 'laymydel') {
      var nm = b.getAttribute('data-n');
      if (!confirm('Hapus "' + nm + '" dari Ornamen saya? (Undangan yang sudah terbit tidak terpengaruh)')) return;
      ornDel(nm).then(ornLoad).then(function () { renderForm(); });
      return;
    } else if (act === 'layz' && L.sel) {
      var el = layEl(where, L.sel), cur = layEff(where, L.sel).z;
      if (cur == null) cur = el ? parseInt(frame.contentWindow.getComputedStyle(el).zIndex, 10) || 0 : 0;
      layPut(where, L.sel, { z: Math.max(0, Math.min(30, cur + parseInt(b.getAttribute('data-d'), 10))) });
      if (el) layStyle(el, layEff(where, L.sel));
      toast('Lapisan: ' + layEff(where, L.sel).z);
      saveDraft(); updateExport(); return;
    } else if (act === 'layback' && L.sel) {
      layPut(where, L.sel, { back: b.getAttribute('data-v') === '1' });
    } else if ((act === 'layflip' || act === 'layrot0') && L.sel) {
      layPut(where, L.sel, act === 'layflip' ? { fx: !layEff(where, L.sel).fx } : { r: null });
      var fe = layEl(where, L.sel); if (fe) layStyle(fe, layEff(where, L.sel));
      saveDraft(); updateExport(); return renderForm();
    } else if (act === 'layreset1' && L.sel) {
      var Lw = layAll()[where]; if (Lw) delete Lw[L.sel]; layClean();
    } else if (act === 'laydel' && L.sel) {
      layAdds(where, true).splice(+L.sel.slice(3), 1); L.sel = null; layClean();
    } else if ((act === 'layttcase' || act === 'layttb' || act === 'laytti') && L.tsel) {
      var tc = layText(where, L.tsel), tp2 = {};
      if (act === 'layttcase') tp2.tt = b.getAttribute('data-v') || null;
      if (act === 'layttb') tp2.b = tc.b === true ? null : true;
      if (act === 'laytti') tp2.it = tc.it === true ? null : true;
      layTextPut(where, L.tsel, tp2); renderForm(); return layTextLive();
    } else if (act === 'laytcol' && L.tsel) {
      layTextPut(where, L.tsel, { color: null }); renderForm(); return layTextLive();
    } else if (act === 'laytreset' && L.tsel) {
      var X = getPath(state.cfg, 'style.text'); if (X && X[where]) delete X[where][L.tsel]; layClean(); renderForm(); return layTextLive();
    } else if (act === 'layresetall') {
      if (!confirm('Kembalikan semua ornamen & teks di halaman ini ke bawaan tema?')) return;
      var La = getPath(state.cfg, 'style.layout'); if (La) delete La[where];
      var Xa = getPath(state.cfg, 'style.text'); if (Xa) delete Xa[where];
      L.sel = L.tsel = null; layClean();
    } else if (act === 'layfavsave') {
      var fv = layFav(); fv[state.cfg.theme] = { layout: clone(getPath(state.cfg, 'style.layout') || {}), text: clone(getPath(state.cfg, 'style.text') || {}) };
      try { localStorage.setItem(LAY_FAV_KEY, JSON.stringify(fv)); toast('Susunan favorit tema ini tersimpan'); } catch (e) { toast('Gagal menyimpan'); }
      return renderForm();
    } else if (act === 'layfavuse') {
      var f2 = layFav()[state.cfg.theme]; if (!f2) return;
      state.cfg.style = state.cfg.style || {};
      state.cfg.style.layout = clone(f2.layout || (f2.text ? {} : f2));
      state.cfg.style.text = clone(f2.text || {});
      layClean(); layRestoreFiles(); L.sel = L.tsel = null;
      toast('Susunan favorit dipakai');
    } else if (act === 'laycopy') {
      var txt = JSON.stringify({ layout: getPath(state.cfg, 'style.layout') || {}, text: getPath(state.cfg, 'style.text') || {} });
      navigator.clipboard.writeText(txt).then(function () { toast('Kode susunan disalin'); }, function () { prompt('Salin kode ini:', txt); });
      return;
    } else return;
    renderForm(); changed();
  }
  function layInput(el) {
    var L = state.lay;
    if (el.hasAttribute('data-lhide') || el.hasAttribute('data-lset') || el.hasAttribute('data-tset') || el.hasAttribute('data-cph') || el.hasAttribute('data-cphscene')) layMark();
    if (el.hasAttribute('data-cph')) {
      var ck = el.getAttribute('data-cph'), cv = Math.round(parseFloat(el.value) * 100) / 100;
      state.cfg.style = state.cfg.style || {};
      var cp = state.cfg.style.coverPhoto = state.cfg.style.coverPhoto || {};
      cp[ck] = cv;
      layPhotoLive(); saveDraft(); updateExport(); return true;
    }
    if (el.hasAttribute('data-cphscene')) {
      state.cfg.style = state.cfg.style || {};
      var cp2 = state.cfg.style.coverPhoto = state.cfg.style.coverPhoto || {};
      if (el.checked) delete cp2.scene; else cp2.scene = false;
      renderForm(); changed(); return true;
    }
    if (el.hasAttribute('data-lon')) {
      L.on = el.checked;
      if (L.on) $('#optCover').checked = L.where === 'cover';
      renderForm(); sendPreview(); return true;
    }
    if (el.hasAttribute('data-lwhere')) {
      L.where = el.value; L.sel = L.tsel = null; L.pick = null;
      if (L.on) $('#optCover').checked = L.where === 'cover';
      renderForm(); sendPreview(); return true;
    }
    if (el.hasAttribute('data-lenter') && L.sel) {
      layMark(); layPut(L.where, L.sel, { e: el.value || null });
      if (!L.anim) L.anim = true;
      renderForm(); changed(); return true;
    }
    if (el.hasAttribute('data-lanim') && L.sel) {
      layMark();
      var ak = el.getAttribute('data-lanim'), ap = {}; ap[ak] = Math.round(parseFloat(el.value) * 10) / 10;
      layPut(L.where, L.sel, ap);
      var lab = el.closest('.archp__rng'), sp = lab && lab.querySelector('span');
      if (sp) sp.textContent = ak === 't' ? 'Mulai detik ke- (' + ap[ak] + ')' : 'Lama efek (' + ap[ak] + ' dtk)';
      saveDraft(); updateExport(); schedulePreview(); return true;
    }
    if (el.hasAttribute('data-lfx') && L.sel) {
      layMark(); layPut(L.where, L.sel, { a: el.value || null }); renderForm(); changed(); return true;
    }
    if (el.hasAttribute('data-lhide')) {
      layPut(L.where, el.getAttribute('data-lhide'), { hide: !el.checked });
      renderForm(); changed(); return true;
    }
    if (el.hasAttribute('data-lset') && L.sel) {
      var p = {}, k = el.getAttribute('data-lset'), v = Math.round(parseFloat(el.value) * 100) / 100;
      p[k] = (k === 's' && v === 1) || (k !== 's' && !v) ? null : v;
      layPut(L.where, L.sel, p);
      var e2 = layEl(L.where, L.sel); if (e2) layStyle(e2, layEff(L.where, L.sel));
      saveDraft(); updateExport(); return true;
    }
    if (el.hasAttribute('data-tset') && L.tsel) {
      var tk = el.getAttribute('data-tset'), tp = {}, tv = el.value;
      if (tk === 's' || tk === 'dx' || tk === 'dy' || tk === 'ls') { tv = Math.round(parseFloat(tv) * 100) / 100; if ((tk === 's' && tv === 1) || (tk !== 's' && !tv)) tv = null; }
      tp[tk] = tv;
      layTextPut(L.where, L.tsel, tp);
      layTextLive(); return true;
    }
    return false;
  }
  function layPhotoLive() {
    var d = frame && frame.contentDocument, cp = getPath(state.cfg, 'style.coverPhoto') || {};
    var bg = d && d.querySelector('#cover .cover__bg'), v = d && d.querySelector('#cover .cover__veil');
    var x = cp.x != null ? cp.x : 50, y = cp.y != null ? cp.y : 40, z = cp.z != null ? cp.z : 1;
    if (bg) { bg.style.backgroundPosition = x + '% ' + y + '%'; bg.style.scale = String(z); bg.style.transformOrigin = x + '% ' + y + '%'; }
    if (v) v.style.opacity = String(cp.veil != null ? cp.veil : 0.2);
    var th = $('.lay__pthumb img'); if (th) th.style.objectPosition = x + '% ' + y + '%';
  }
  // Foto klien pertama kali dipasang di sampul: rumah & pohon disembunyikan supaya foto terlihat (bunga & bingkai tetap).
  function layPhotoHook() {
    if (getPath(state.cfg, 'style.coverPhoto')) return;
    state.cfg.style = state.cfg.style || {};
    var hid = [];
    layPieces('cover').forEach(function (p) { if (/^(house|tree|palm)/.test(p.role) && !p.o.hide) { layPut('cover', p.k, { hide: true }); hid.push(p.k); } });
    state.cfg.style.coverPhoto = { veil: 0.2 };
    if (hid.length) { state.cfg.style.coverPhoto.autoHid = hid; setTimeout(function () { toast('Rumah & pohon disembunyikan agar foto terlihat. Centang lagi di daftar bila ingin ditampilkan.'); }, 2700); }
  }
  /* ---- Ornamen saya: unggahan tersimpan di IndexedDB browser ini, bisa dipakai lintas klien ---- */
  function ornDb() {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error('no idb'));
      var r = indexedDB.open('inv-ornamen', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('o', { keyPath: 'name' }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function ornTx(mode, fn) {
    return ornDb().then(function (db) {
      return new Promise(function (res, rej) {
        var tx = db.transaction('o', mode), q = fn(tx.objectStore('o'));
        tx.oncomplete = function () { res(q && q.result); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function ornLoad() {
    return ornTx('readonly', function (s) { return s.getAll(); }).then(function (list) {
      state.lay.mine.forEach(function (m) { URL.revokeObjectURL(m.url); });
      state.lay.mine = (list || []).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); }).map(function (r) { return { name: r.name, blob: r.blob, url: URL.createObjectURL(r.blob) }; });
    }).catch(function () { state.lay.mine = []; });
  }
  function ornDel(name) { return ornTx('readwrite', function (s) { return s.delete(name); }).catch(function () {}); }
  function layFiles() {
    var out = [], L = getPath(state.cfg, 'style.layout') || {};
    Object.keys(L).forEach(function (w) {
      Object.keys(L[w]).forEach(function (k) {
        (k === 'add' && Array.isArray(L[w].add) ? L[w].add : [L[w][k]]).forEach(function (o) { if (o && o.file) out.push(o.file); });
      });
    });
    return out;
  }
  function layRestoreFiles() {
    var n = 0;
    layFiles().forEach(function (f) {
      if (state.assets[f]) return;
      var m = state.lay.mine.filter(function (x) { return x.name === f; })[0];
      if (m) { putAsset(m.name, m.blob); n++; }
    });
    return n;
  }
  function compressAlpha(file, max) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) {
          if (b && b.type === 'image/webp') return resolve({ blob: b, ext: 'webp' });
          c.toBlob(function (p) { p ? resolve({ blob: p, ext: 'png' }) : reject(new Error('encode')); }, 'image/png');
        }, 'image/webp', 0.9);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Gambar tidak bisa dibaca')); };
      img.src = url;
    });
  }
  function ornUpload(el) {
    var files = Array.prototype.slice.call(el.files || []);
    el.value = '';
    if (!files.length) return;
    toast('Memproses ' + files.length + ' ornamen…');
    var names = [];
    files.reduce(function (p, f) {
      return p.then(function () {
        return compressAlpha(f, 1000).then(function (r) {
          var base = 'ornamen-' + (slugify(f.name.replace(/\.[^.]+$/, '')) || 'baru').slice(0, 32), name = base + '.' + r.ext, i = 2;
          var taken = function (n) { return state.lay.mine.some(function (m) { return m.name === n; }) || names.indexOf(n) >= 0; };
          while (taken(name)) name = base + '-' + (i++) + '.' + r.ext;
          names.push(name);
          return ornTx('readwrite', function (s) { return s.put({ name: name, blob: r.blob, ts: Date.now() }); }).catch(function () {
            putAsset(name, r.blob); state.lay.mine.unshift({ name: name, blob: r.blob, url: URL.createObjectURL(r.blob) });
          });
        });
      });
    }, Promise.resolve()).then(ornLoad).then(function () {
      if (names.length && state.lay.pick) {
        var m = state.lay.mine.filter(function (x) { return x.name === names[0]; })[0];
        if (m) { putAsset(m.name, m.blob); laySetPick(null, m.name); }
        renderForm(); changed();
      } else renderForm();
      toast(names.length + ' ornamen tersimpan di Ornamen saya');
    }).catch(function (err) { toast(err.message || 'Gagal mengunggah'); });
  }
  var LAY_CSS = 'html.inv-edit .cscene,html.inv-edit .layers,html.inv-edit .layers__box{pointer-events:auto!important}' +
    'html.inv-edit [data-k]{pointer-events:auto!important;cursor:grab;touch-action:none}' +
    'html.inv-edit [data-k] img{pointer-events:auto!important;-webkit-user-drag:none;user-select:none}' +
    'html.inv-freeze [data-k],html.inv-freeze [data-k] img,html.inv-freeze [data-k] .fxw{animation:none!important}' +
    'html.inv-freeze .layers.is-in .ly,html.inv-dragging .layers.is-in .ly{translate:var(--ox,0px) var(--oy,0px)!important}' +
    'html.inv-dragging .is-drag,html.inv-dragging .is-drag *{animation-play-state:paused!important}' +
    'html.inv-edit .cs--frame,html.inv-edit .ly--frame,html.inv-edit .cs--frame img,html.inv-edit .ly--frame img{pointer-events:none!important}' +
    'html.inv-freeze .ly--overture{display:none!important}' +
    'html.inv-freeze .reveal{opacity:1!important;transform:none!important;transition:none!important}' +
    'html.inv-edit [data-k].is-sel,html.inv-edit .inv-tsel{outline:2px dashed #e0457b;outline-offset:2px;background-color:rgba(224,69,123,.08)}' +
    'html.inv-edit .inv-tslot{cursor:move}' +
    'html.inv-edit [data-k].is-drag{cursor:grabbing}' +
    'html.inv-freeze *,html.inv-freeze *::before,html.inv-freeze *::after{animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}' +
    'html.inv-freeze .fauna,html.inv-freeze .petals,html.inv-edit .scroll-hint{display:none!important}' +
    'html.inv-edit #cover.cover--photo{cursor:move}' +
    '#inv-guides{position:fixed;inset:0;pointer-events:none;z-index:2147483647}#inv-guides i{position:absolute;background:#e0457b;box-shadow:0 0 0 1px rgba(255,255,255,.7)}';
  function layGuides(d, lines) {
    var g = d.getElementById('inv-guides');
    if (!g) { g = d.createElement('div'); g.id = 'inv-guides'; d.body.appendChild(g); }
    g.innerHTML = (lines || []).map(function (l) {
      return l.v ? '<i style="left:' + (l.x - 1) + 'px;top:' + l.a + 'px;width:2px;height:' + (l.b - l.a) + 'px"></i>'
        : '<i style="top:' + (l.y - 1) + 'px;left:' + l.a + 'px;height:2px;width:' + (l.b - l.a) + 'px"></i>';
    }).join('');
  }
  function layWhereEl(d) {
    var w = state.lay.where;
    return w === 'cover' ? d.getElementById('cover') : w === 'hero' ? d.getElementById('home') : d.querySelector('section#' + w);
  }
  function layApply() {
    var d = frame && frame.contentDocument;
    if (!d || !d.documentElement) return;
    var on = state.lay.on;
    d.documentElement.classList.toggle('inv-edit', on);
    d.documentElement.classList.toggle('inv-freeze', on && !state.lay.anim);
    if (!d.getElementById('inv-edit-css')) { var st = d.createElement('style'); st.id = 'inv-edit-css'; st.textContent = LAY_CSS; d.head.appendChild(st); }
    $$('.is-sel,.inv-tsel,.inv-tslot', d).forEach(function (x) { x.classList.remove('is-sel', 'inv-tsel', 'inv-tslot'); });
    if (!on) return;
    var where = state.lay.where;
    var box = d.getElementById('layers');
    if (where === 'hero' && box && !state.lay.anim) { box.classList.add('is-in', 'is-still'); var h = box.closest('.hero'); if (h) h.classList.add('is-text'); }
    laySlots(where).forEach(function (sl) {
      $$(laySlotSel(where, sl), d).forEach(function (x) { x.classList.add('inv-tslot'); if (state.lay.tsel === sl[0]) x.classList.add('inv-tsel'); });
    });
    var s = state.lay.sel && layEl(where, state.lay.sel);
    if (s) s.classList.add('is-sel');
    var target = layWhereEl(d);
    if (where === 'cover' || where === 'hero' || !target) frame.contentWindow.scrollTo(0, 0);
    else if (!state.lay.scrolled || state.lay.scrolled !== where) { target.scrollIntoView({ block: 'start' }); }
    state.lay.scrolled = layIsSec(where) ? where : null;
  }
  function layBind() {
    var w = frame.contentWindow, d = w.document, drag = null, SNAP = 9;
    if (d._layBound) return; d._layBound = true;
    d.addEventListener('keydown', layKey);
    d.addEventListener('pointerdown', function (e) {
      if (!state.lay.on) return;
      var where = state.lay.where, seen = [], texts = [];
      laySlots(where).forEach(function (sl) {
        $$(laySlotSel(where, sl), d).forEach(function (x) {
          var r = x.getBoundingClientRect();
          if (r.width && e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) texts.push({ k: sl[0], el: x, sel: laySlotSel(where, sl) });
        });
      });
      d.elementsFromPoint(e.clientX, e.clientY).forEach(function (x) {
        var p = x.closest && x.closest('[data-k]');
        if (p && seen.indexOf(p) < 0 && p.parentElement.getAttribute('data-where') === where && !/--(frame|overture)\b/.test(p.className) && p.style.display !== 'none') seen.push(p);
      });
      d.documentElement.classList.add('inv-dragging'); void d.body.offsetWidth;
      var cur = seen.filter(function (p) { return p.getAttribute('data-k') === state.lay.sel; })[0];
      var tcur = texts.filter(function (t) { return t.k === state.lay.tsel; })[0];
      var useText = tcur || (!cur && texts.length);
      if (useText) {
        var t = tcur || texts[texts.length - 1], o = layText(where, t.k), cont = t.el.closest('#cover,#home,section.sec') || d.body;
        drag = { text: true, k: t.k, els: $$(t.sel, d), sx: e.clientX, sy: e.clientY, dx: +o.dx || 0, dy: +o.dy || 0, cw: cont.clientWidth, cont: cont, R0: t.el.getBoundingClientRect(), moved: false };
        if (state.lay.tsel !== t.k) { state.lay.tsel = t.k; state.lay.sel = null; layApply(); }
      } else if (seen.length) {
        var el = cur || seen[0], k = el.getAttribute('data-k'), o2 = layEff(where, k);
        drag = { el: el, k: k, sx: e.clientX, sy: e.clientY, o: o2, dx: +o2.dx || 0, dy: +o2.dy || 0, R0: el.getBoundingClientRect(),
          C: el.parentElement.getBoundingClientRect(), U: (el.closest('.layers, .cscene, .sdeco') || el.parentElement).getBoundingClientRect(), moved: false };
        if (state.lay.sel !== k) { state.lay.sel = k; state.lay.tsel = null; layApply(); }
        el.classList.add('is-drag');
      } else if (where === 'cover' && d.querySelector('#cover.cover--photo')) {
        var cp = getPath(state.cfg, 'style.coverPhoto') || {}, cv = d.getElementById('cover').getBoundingClientRect();
        drag = { photo: true, sx: e.clientX, sy: e.clientY, x: cp.x != null ? cp.x : 50, y: cp.y != null ? cp.y : 40, z: cp.z || 1, w: cv.width, h: cv.height, moved: false };
      } else { d.documentElement.classList.remove('inv-dragging'); return; }
      layMark();
      e.preventDefault();
    });
    d.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var mx = e.clientX - drag.sx, my = e.clientY - drag.sy;
      if (!drag.moved && Math.abs(mx) + Math.abs(my) < 3) return;
      drag.moved = true;
      if (drag.photo) {
        state.cfg.style = state.cfg.style || {};
        var cp = state.cfg.style.coverPhoto = state.cfg.style.coverPhoto || {};
        cp.x = Math.round(Math.max(0, Math.min(100, drag.x - mx / drag.w * 120 / drag.z)) * 10) / 10;
        cp.y = Math.round(Math.max(0, Math.min(100, drag.y - my / drag.h * 120 / drag.z)) * 10) / 10;
        return layPhotoLive();
      }
      if (drag.text) {
        var tx = drag.dx + mx / drag.cw * 100, ty = drag.dy + my / drag.cw * 100, lines = [];
        // menempel ke garis tengah halaman
        var cb = drag.cont.getBoundingClientRect(), mid = cb.left + cb.width / 2, tc = (drag.R0.left + drag.R0.right) / 2 + mx;
        if (Math.abs(tc - mid) < SNAP) { tx += (mid - tc) / drag.cw * 100; lines.push({ v: 1, x: mid, a: Math.max(0, cb.top), b: Math.min(w.innerHeight, cb.bottom) }); }
        drag.nx = Math.round(tx * 10) / 10; drag.ny = Math.round(ty * 10) / 10;
        drag.els.forEach(function (x) { x.style.translate = 'calc(' + drag.nx + ' * 1cqw) calc(' + drag.ny + ' * 1cqw)'; });
        return layGuides(d, lines);
      }
      var C = drag.C, U = drag.U, R = drag.R0, o = drag.o, g = [];
      var L1 = R.left + mx, R1 = R.right + mx, T1 = R.top + my, B1 = R.bottom + my, cx = (L1 + R1) / 2, ccx = C.left + C.width / 2;
      var ax, ox, ay, oy;
      if (Math.abs(L1 - C.left) < SNAP) { ax = 'l'; ox = 0; g.push({ v: 1, x: C.left + 1, a: C.top, b: C.bottom }); }
      else if (Math.abs(R1 - C.right) < SNAP) { ax = 'r'; ox = 0; g.push({ v: 1, x: C.right - 1, a: C.top, b: C.bottom }); }
      else if (Math.abs(cx - ccx) < SNAP) { ax = 'c'; ox = 0; g.push({ v: 1, x: ccx, a: C.top, b: C.bottom }); }
      else if (o.ax === 'l') { ax = 'l'; ox = (L1 - C.left) / U.width * 100; }
      else if (o.ax === 'r') { ax = 'r'; ox = (R1 - C.right) / U.width * 100; }
      else if (o.ax === 'c') { ax = 'c'; ox = (cx - ccx) / U.width * 100; }
      else { ax = null; ox = drag.dx + mx / U.width * 100; }
      if (Math.abs(T1 - C.top) < SNAP) { ay = 't'; oy = 0; g.push({ x: 0, y: C.top + 1, a: C.left, b: C.right }); }
      else if (Math.abs(B1 - C.bottom) < SNAP) { ay = 'b'; oy = 0; g.push({ x: 0, y: C.bottom - 1, a: C.left, b: C.right }); }
      else if (o.ay === 't') { ay = 't'; oy = (T1 - C.top) / U.height * 100; }
      else if (o.ay === 'b') { ay = 'b'; oy = (B1 - C.bottom) / U.height * 100; }
      else { ay = null; oy = drag.dy + my / U.height * 100; }
      drag.ax = ax; drag.ay = ay; drag.nx = Math.round(ox * 10) / 10; drag.ny = Math.round(oy * 10) / 10;
      layStyle(drag.el, { ax: ax, ay: ay, dx: drag.nx, dy: drag.ny, s: o.s, z: o.z, r: o.r, fx: o.fx });
      layGuides(d, g);
    });
    var end = function () {
      if (!drag) return;
      var g = drag; drag = null;
      layGuides(d, []);
      d.documentElement.classList.remove('inv-dragging');
      if (g.el) g.el.classList.remove('is-drag');
      if (g.moved && g.photo) { saveDraft(); updateExport(); }
      else if (g.moved && g.text) { layTextPut(state.lay.where, g.k, { dx: g.nx || null, dy: g.ny || null }); saveDraft(); updateExport(); }
      else if (g.moved) { layPut(state.lay.where, g.k, { ax: g.ax || null, ay: g.ay || null, dx: g.nx || null, dy: g.ny || null }); saveDraft(); updateExport(); }
      renderForm();
    };
    d.addEventListener('pointerup', end);
    d.addEventListener('pointercancel', end);
  }
  /* Keyboard: Ctrl+Z / Ctrl+Y, panah = geser halus (Shift = 5x). */
  function layKey(e) {
    var L = state.lay;
    if (!L.on) return;
    var tg = e.target, tag = tg && tg.tagName;
    if (tag === 'INPUT' && tg.type !== 'range' && tg.type !== 'checkbox' || tag === 'TEXTAREA' || tag === 'SELECT' || (tg && tg.isContentEditable)) return;
    var mod = e.ctrlKey || e.metaKey, key = e.key;
    if (mod && (key === 'z' || key === 'Z')) { e.preventDefault(); return layUndo(e.shiftKey); }
    if (mod && (key === 'y' || key === 'Y')) { e.preventDefault(); return layUndo(true); }
    var dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
    if (!dir || mod || (!L.sel && !L.tsel) || tag === 'INPUT') return;
    e.preventDefault(); layMark();
    var st = e.shiftKey ? 2.5 : 0.5;
    if (L.sel) {
      var o = layEff(L.where, L.sel);
      layPut(L.where, L.sel, { dx: Math.round(((+o.dx || 0) + dir[0] * st) * 10) / 10 || null, dy: Math.round(((+o.dy || 0) + dir[1] * st) * 10) / 10 || null });
      var el = layEl(L.where, L.sel); if (el) layStyle(el, layEff(L.where, L.sel));
      saveDraft(); updateExport();
    } else {
      var t = layText(L.where, L.tsel);
      layTextPut(L.where, L.tsel, { dx: Math.round(((+t.dx || 0) + dir[0] * st) * 10) / 10 || null, dy: Math.round(((+t.dy || 0) + dir[1] * st) * 10) / 10 || null });
      layTextLive();
    }
  }

  function cropStyle(c) {
    c = c || {};
    var n = function (v, d) { v = parseFloat(v); return isFinite(v) ? v : d; };
    var x = n(c.x, 50), y = n(c.y, 15), z = n(c.z, 1);
    return 'object-position:' + x + '% ' + y + '%;transform:scale(' + z + ');transform-origin:' + x + '% ' + y + '%';
  }
  function setCrop(k, v) {
    var c = getPath(state.cfg, 'cover.crop') || {};
    c[k] = Math.round(v * 100) / 100;
    setPath(state.cfg, 'cover.crop', c);
    var img = $('.archp__frame img');
    if (img) img.setAttribute('style', cropStyle(c));
    var r = $('[data-crop="' + k + '"]');
    if (r && document.activeElement !== r) r.value = c[k];
    changed();
  }
  function bindArchDrag(form) {
    var gdrag = null;
    form.addEventListener('pointerdown', function (e) {
      var fr = e.target.closest('[data-galdrag]');
      if (!fr) return;
      var name = fr.getAttribute('data-galdrag'), c = galCrop(name);
      if (c.fit === 'contain') return;
      gdrag = { fr: fr, name: name, sx: e.clientX, sy: e.clientY, x: c.x != null ? +c.x : 50, y: c.y != null ? +c.y : 50, z: +c.z || 1 };
      fr.setPointerCapture(e.pointerId); fr.classList.add('is-drag'); e.preventDefault();
    });
    form.addEventListener('pointermove', function (e) {
      if (!gdrag) return;
      var r = gdrag.fr.getBoundingClientRect(), k = 160 / gdrag.z;
      galSet(gdrag.name, {
        x: Math.round(Math.max(0, Math.min(100, gdrag.x - (e.clientX - gdrag.sx) / r.width * k))),
        y: Math.round(Math.max(0, Math.min(100, gdrag.y - (e.clientY - gdrag.sy) / r.height * k)))
      });
    });
    var gend = function () {
      if (!gdrag) return;
      gdrag.fr.classList.remove('is-drag');
      var c = galCrop(gdrag.name); gdrag = null;
      ['x', 'y'].forEach(function (k) { var r = $('[data-gcrop="' + k + '"]'); if (r) r.value = c[k]; });
      changed();
    };
    form.addEventListener('pointerup', gend);
    form.addEventListener('pointercancel', gend);
    var drag = null;
    form.addEventListener('pointerdown', function (e) {
      var fr = e.target.closest('[data-archdrag]');
      if (!fr || !fr.querySelector('img')) return;
      var c = getPath(state.cfg, 'cover.crop') || {};
      drag = { fr: fr, sx: e.clientX, sy: e.clientY, x: parseFloat(c.x) || 50, y: c.y != null ? parseFloat(c.y) : 15, z: parseFloat(c.z) || 1 };
      fr.setPointerCapture(e.pointerId);
      fr.classList.add('is-drag');
      e.preventDefault();
    });
    form.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var r = drag.fr.getBoundingClientRect();
      var k = 160 / drag.z;
      var nx = Math.max(0, Math.min(100, drag.x - (e.clientX - drag.sx) / r.width * k));
      var ny = Math.max(0, Math.min(100, drag.y - (e.clientY - drag.sy) / r.height * k));
      var c = getPath(state.cfg, 'cover.crop') || {};
      c.x = Math.round(nx); c.y = Math.round(ny);
      setPath(state.cfg, 'cover.crop', c);
      drag.fr.querySelector('img').setAttribute('style', cropStyle(c));
    });
    var end = function () {
      if (!drag) return;
      drag.fr.classList.remove('is-drag');
      drag = null;
      var c = getPath(state.cfg, 'cover.crop') || {};
      ['x', 'y'].forEach(function (k) { var r = $('[data-crop="' + k + '"]'); if (r) r.value = c[k]; });
      changed();
    };
    form.addEventListener('pointerup', end);
    form.addEventListener('pointercancel', end);
  }

  function renderForm() {
    var form = $('#form');
    var y = $('#tab-data').scrollTop;
    form.innerHTML = SCHEMA.map(function (sec, i) {
      var body = (sec.fields || []).map(function (f) { return fieldHtml(f, sec.prefix); }).join('') +
        (sec.lists || []).map(listHtml).join('') +
        (sec.after || []).map(function (f) { return fieldHtml(f, sec.prefix); }).join('');
      return '<details class="sec" data-sec="' + i + '"' + (state.openSections[i] ? ' open' : '') + '><summary>' +
        '<span class="sec__n">' + (i + 1) + '</span>' + esc(sec.title) + '</summary><div class="grid">' + body + '</div></details>';
    }).join('');
    $('#tab-data').scrollTop = y;
  }

  /* ======================= Event form ======================= */
  function onInput(e) {
    var el = e.target;
    if (el.hasAttribute('data-section')) {
      state.cfg.sections = state.cfg.sections || {};
      var sk = el.getAttribute('data-section');
      if (sk === 'map') { if (el.checked) state.cfg.sections.map = true; else delete state.cfg.sections.map; }
      else if (el.checked) delete state.cfg.sections[sk];
      else state.cfg.sections[sk] = false;
      return changed();
    }
    if (layInput(el)) return;
    if (el.hasAttribute('data-crop')) return setCrop(el.getAttribute('data-crop'), parseFloat(el.value));
    if (el.hasAttribute('data-gcrop') && state.galEdit != null) {
      var gp = {}; gp[el.getAttribute('data-gcrop')] = Math.round(parseFloat(el.value) * 100) / 100;
      galSet(state.cfg.media.gallery[state.galEdit], gp); return changed();
    }
    if (el.hasAttribute('data-gfit') && state.galEdit != null) {
      galSet(state.cfg.media.gallery[state.galEdit], { fit: el.checked ? 'contain' : null });
      $$('[data-gcrop]').forEach(function (r) { r.disabled = el.checked; });
      return changed();
    }
    if (el.hasAttribute('data-color')) {
      var stc = state.cfg.style = state.cfg.style || {};
      stc.colors = Object.assign({}, T.resolveStyle(state.cfg).colors, stc.colors || {});
      stc.colors[el.getAttribute('data-color')] = el.value;
      var sm = el.parentNode.querySelector('small');
      if (sm) sm.textContent = el.value;
      $$('.pal.is-on').forEach(function (x) { x.classList.remove('is-on'); });
      return changed();
    }
    var p = el.getAttribute('data-p');
    if (!p) return;
    var t = el.getAttribute('data-t');
    var v = el.value;
    if (t === 'bool') v = el.checked;
    else if (t === 'num') v = parseInt(v, 10) || 1;
    else if (t === 'slug') {
      var clean = slugify(v.replace(/\s+/g, '-'));
      if (e.type === 'change' && clean !== v) { el.value = clean; }
      v = e.type === 'change' ? clean : v;
    }
    setPath(state.cfg, p, v);
    if (p === 'theme') {
      $$('.th').forEach(function (x) { x.classList.toggle('is-on', x.querySelector('input').checked); });
    }
    changed();
  }

  function onClick(e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    var act = b.getAttribute('data-act');
    if (act.indexOf('lay') === 0) return layAct(act, b);
    var key = b.getAttribute('data-list');
    var i = parseInt(b.getAttribute('data-i'), 10);
    var arr = key ? (getPath(state.cfg, key) || []) : null;
    if (key && !getPath(state.cfg, key)) setPath(state.cfg, key, arr);
    if (act === 'add') arr.push(LISTS[key].item());
    else if (act === 'del') { if (!confirm('Hapus item ini?')) return; arr.splice(i, 1); }
    else if (act === 'up' && i > 0) arr.splice(i - 1, 0, arr.splice(i, 1)[0]);
    else if (act === 'down' && i < arr.length - 1) arr.splice(i + 1, 0, arr.splice(i, 1)[0]);
    else if (act === 'clear') setPath(state.cfg, b.getAttribute('data-target'), '');
    else if (act === 'cropreset') { if (state.cfg.cover) delete state.cfg.cover.crop; }
    else if (act === 'pal') { state.cfg.style = state.cfg.style || {}; state.cfg.style.palette = b.getAttribute('data-id'); delete state.cfg.style.colors; }
    else if (act === 'mypaldel') {
      e.stopPropagation();
      var lst = myPalettes(); lst.splice(i, 1);
      try { localStorage.setItem(MY_PAL_KEY, JSON.stringify(lst)); } catch (err) { /* abaikan */ }
    }
    else if (act === 'mypal') { state.cfg.style = state.cfg.style || {}; state.cfg.style.colors = Object.assign({}, myPalettes()[i].c); }
    else if (act === 'palreset') { if (state.cfg.style) { delete state.cfg.style.palette; delete state.cfg.style.colors; } }
    else if (act === 'palsave') {
      var nm = prompt('Nama preset warna (mis. "Biru Navy klien Rina"):', 'Preset ' + (myPalettes().length + 1));
      if (!nm) return;
      var all = myPalettes();
      all.push({ name: nm.slice(0, 40), c: T.resolveStyle(state.cfg).colors });
      try { localStorage.setItem(MY_PAL_KEY, JSON.stringify(all)); toast('Preset "' + nm + '" tersimpan'); } catch (err) { toast('Gagal menyimpan preset'); }
    }
    else if (act === 'galdel') {
      var gone = state.cfg.media.gallery.splice(i, 1)[0];
      if (state.cfg.media.galleryCrop && state.cfg.media.gallery.indexOf(gone) < 0) delete state.cfg.media.galleryCrop[gone];
      state.galEdit = null;
    }
    else if (act === 'galedit') state.galEdit = state.galEdit === i ? null : i;
    else if (act === 'galdone') state.galEdit = null;
    else if (act === 'galreset') { if (state.cfg.media.galleryCrop) delete state.cfg.media.galleryCrop[state.cfg.media.gallery[i]]; }
    else if (act === 'autoslug') {
      var g = getPath(state.cfg, 'couple.groom.nickname'), w = getPath(state.cfg, 'couple.bride.nickname');
      if (!g || !w) { toast('Isi nama panggilan kedua mempelai dulu'); return; }
      state.cfg.slug = slugify(g + '-' + w);
    } else if (act === 'ping') { return ping(); }
    else return;
    renderForm();
    changed();
  }

  function ping() {
    var url = getPath(state.cfg, 'rsvp.endpoint');
    var out = $('#pingResult');
    if (!/^https:\/\/script\.google\.com\//.test(url || '')) { out.textContent = 'URL harus diawali https://script.google.com/…/exec'; return; }
    out.textContent = 'Menghubungi…';
    fetch(url + '?action=ping&_=' + Date.now()).then(function (r) { return r.json(); }).then(function (res) {
      out.textContent = res && res.ok ? '✓ Terhubung. Versi script: ' + (res.version || '-') : '✗ Respons tidak dikenali';
    }).catch(function () {
      out.textContent = '✗ Gagal. Pastikan Web App di-deploy dengan akses "Anyone".';
    });
  }

  /* ======================= Foto & audio ======================= */
  function compressImage(file, max) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * s);
        c.height = Math.round(img.naturalHeight * s);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) {
          if (b && b.type === 'image/webp') return resolve({ blob: b, ext: 'webp' });
          c.toBlob(function (j) { j ? resolve({ blob: j, ext: 'jpg' }) : reject(new Error('encode')); }, 'image/jpeg', 0.85);
        }, 'image/webp', 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('Gambar tidak bisa dibaca')); };
      img.src = url;
    });
  }
  function putAsset(name, blob) {
    if (state.assets[name]) URL.revokeObjectURL(state.assets[name].url);
    state.assets[name] = { blob: blob, url: URL.createObjectURL(blob) };
  }
  function nextGalleryName(ext) {
    var used = (state.cfg.media.gallery || []).join(' ');
    for (var n = 1; n < 500; n++) {
      var name = 'gallery-' + String(n).padStart(2, '0') + '.' + ext;
      if (used.indexOf(name) < 0 && !state.assets[name]) return name;
    }
    return 'gallery-' + Date.now() + '.' + ext;
  }

  function onFile(e) {
    var el = e.target;
    var files = Array.prototype.slice.call(el.files || []);
    if (!files.length) return;
    var max = parseInt(el.getAttribute('data-max'), 10) || 1400;
    if (el.hasAttribute('data-ornup')) return ornUpload(el);

    if (el.hasAttribute('data-img')) {
      toast('Mengompres foto…');
      compressImage(files[0], max).then(function (r) {
        var name = el.getAttribute('data-file') + '.' + r.ext;
        putAsset(name, r.blob);
        if (el.getAttribute('data-img') === 'media.bg.cover') { layMark(); layPhotoHook(); }
        setPath(state.cfg, el.getAttribute('data-img'), name);
        toast('Foto siap: ' + name + ' (' + kb(r.blob.size) + ')');
        renderForm(); changed();
      }).catch(function (err) { toast(err.message); });
    } else if (el.hasAttribute('data-gallery')) {
      toast('Mengompres ' + files.length + ' foto…');
      var chain = Promise.resolve();
      files.forEach(function (f) {
        chain = chain.then(function () {
          return compressImage(f, max).then(function (r) {
            var name = nextGalleryName(r.ext);
            putAsset(name, r.blob);
            state.cfg.media.gallery = state.cfg.media.gallery || [];
            state.cfg.media.gallery.push(name);
          });
        });
      });
      chain.then(function () { toast('Galeri diperbarui'); renderForm(); changed(); }).catch(function (err) { toast(err.message); renderForm(); changed(); });
    } else if (el.hasAttribute('data-openvideo')) {
      var fv = files[0];
      var vext = /webm$/i.test(fv.name) ? 'webm' : 'mp4';
      var vname = (el.getAttribute('data-vname') || 'opening') + '.' + vext;
      putAsset(vname, fv);
      setPath(state.cfg, el.getAttribute('data-openvideo'), vname);
      toast('Video siap: ' + vname + ' (' + kb(fv.size) + ')');
      renderForm(); changed();
    } else if (el.hasAttribute('data-audio')) {
      var f = files[0];
      var ext = (f.name.split('.').pop() || 'mp3').toLowerCase().replace(/[^a-z0-9]/g, '') || 'mp3';
      var name = 'music.' + ext;
      putAsset(name, f);
      setPath(state.cfg, el.getAttribute('data-audio'), name);
      toast('Musik siap: ' + name + ' (' + kb(f.size) + ')');
      renderForm(); changed();
    }
    el.value = '';
  }

  /* ======================= Preview ======================= */
  var frame, frameReady = false, previewTimer;
  function previewConfig() {
    var c = clone(state.cfg);
    c.media = c.media || {};
    ['cover', 'hero', 'closing', 'music', 'openingVideo', 'sceneBg', 'sceneFg', 'backdrop', 'ornament', 'coupleArt', 'countdown'].forEach(function (k) { if (c.media[k]) c.media[k] = resolveMedia(c.media[k]); });
    if (c.media.galleryCrop) {
      var gc = {};
      Object.keys(c.media.galleryCrop).forEach(function (k) { var u = resolveMedia(k); if (u) gc[u] = c.media.galleryCrop[k]; });
      c.media.galleryCrop = gc;
    }
    c.media.gallery = (c.media.gallery || []).map(resolveMedia).filter(Boolean);
    var cl = getPath(c, 'style.layout');
    if (cl) Object.keys(cl).forEach(function (w) {
      Object.keys(cl[w]).forEach(function (k) {
        (k === 'add' && Array.isArray(cl[w].add) ? cl[w].add : [cl[w][k]]).forEach(function (o) { if (o && o.file) o.file = resolveMedia(o.file); });
      });
    });
    if (c.media.bg) Object.keys(c.media.bg).forEach(function (k) { if (c.media.bg[k] && c.media.bg[k] !== '-') c.media.bg[k] = resolveMedia(c.media.bg[k]); });
    if (c.media.video && !/^https?:/.test(c.media.video)) c.media.video = resolveMedia(c.media.video);
    ['groom', 'bride'].forEach(function (k) {
      var p = c.couple && c.couple[k];
      if (p && p.photo) p.photo = resolveMedia(p.photo);
    });
    if (!c.slug) c.slug = 'preview';
    c.mediaBase = 'media/'; // pratinjau dibuka dari root, bukan dari folder klien
    return c;
  }
  function sendPreview() {
    if (!frameReady) return;
    frame.contentWindow.postMessage({ type: 'inv:render', config: previewConfig(), options: { skipCover: state.lay.on ? state.lay.where !== 'cover' : !$('#optCover').checked, keepTitle: true, liveReveal: state.lay.on && state.lay.anim } }, '*');
  }
  function schedulePreview() { clearTimeout(previewTimer); previewTimer = setTimeout(sendPreview, 350); }

  function changed() {
    saveDraft();
    schedulePreview();
    updateExport();
  }

  /* ======================= Cek & export ======================= */
  function checks() {
    var c = state.cfg, out = [];
    var add = function (level, text) { out.push({ level: level, text: text }); };
    if (!c.slug) add('err', 'Slug (nama folder) belum diisi.');
    else if (!SLUG_RE.test(c.slug)) add('err', 'Slug hanya boleh huruf kecil, angka, dan tanda strip.');
    // Hanya slug yang wajib (nama folder). Data lain boleh kosong → tampil "XXX" dan bisa dilengkapi nanti.
    if (!getPath(c, 'couple.groom.nickname') || !getPath(c, 'couple.bride.nickname')) add('warn', 'Nama panggilan mempelai belum lengkap → tampil "XXX".');
    if (!(c.events || []).length) add('warn', 'Belum ada acara.');
    (c.events || []).forEach(function (ev, i) {
      if (!ev.date) add('warn', 'Acara ' + (i + 1) + ': tanggal belum diisi → hitung mundur & Save the Date tidak tampil.');
      if (!ev.address) add('warn', 'Acara ' + (i + 1) + ': alamat belum diisi.');
    });
    ['father', 'mother', 'fullName'].forEach(function (k) {
      if (!getPath(c, 'couple.groom.' + k) || !getPath(c, 'couple.bride.' + k)) add('warn', 'Data mempelai (' + k + ') belum lengkap → tampil "XXX".');
    });
    if (!getPath(c, 'media.cover')) add('warn', 'Foto cover belum ada.');
    if (c.rsvp && c.rsvp.enabled !== false && !c.rsvp.endpoint) add('warn', 'URL Apps Script kosong → RSVP mode demo (tidak masuk Google Sheets).');
    if (!c.baseUrl) add('warn', 'URL GitHub Pages kosong → preview link WhatsApp tanpa gambar & link tamu tidak bisa dibuat.');
    mediaNames().forEach(function (n) {
      if (!state.assets[n] && n.indexOf('/') < 0 && !/^https?:/.test(n)) add('info', '"' + n + '" tidak ada di sesi ini, jadi tidak ikut ZIP. Pastikan file sudah ada di folder klien.');
    });
    if (!out.length) add('ok', 'Semua data penting sudah lengkap.');
    return out;
  }
  function mediaNames() {
    var m = state.cfg.media || {}, list = [];
    ['cover', 'hero', 'closing', 'music', 'openingVideo', 'sceneBg', 'sceneFg', 'backdrop', 'ornament', 'coupleArt', 'countdown'].forEach(function (k) { if (m[k]) list.push(m[k]); });
    (m.gallery || []).forEach(function (g) { list.push(g); });
    if (m.bg) Object.keys(m.bg).forEach(function (k) { if (m.bg[k] && m.bg[k] !== '-') list.push(m.bg[k]); });
    if (m.video && !/^https?:/.test(m.video)) list.push(m.video);
    ['groom', 'bride'].forEach(function (k) { var ph = getPath(state.cfg, 'couple.' + k + '.photo'); if (ph) list.push(ph); });
    layFiles().forEach(function (f) { list.push(f); });
    return list.filter(function (v, i, a) { return a.indexOf(v) === i; });
  }
  function liveUrl() {
    var c = state.cfg;
    return c.baseUrl && c.slug ? c.baseUrl.replace(/\/+$/, '') + '/klien/' + c.slug + '/' : '';
  }
  function updateExport() {
    var list = checks();
    $('#checks').innerHTML = list.map(function (x) { return '<li class="ck ck--' + x.level + '">' + esc(x.text) + '</li>'; }).join('');
    var slug = state.cfg.slug || 'slug';
    $('#zipFolder').textContent = slug;
    $$('.slugText').forEach(function (el) { el.textContent = slug; });
    $('#liveUrl').textContent = liveUrl() || '(isi URL GitHub Pages & slug)';
    renderGhBox();
  }
  function canExport() {
    var errs = checks().filter(function (x) { return x.level === 'err'; });
    if (errs.length) {
      switchTab('export');
      toast('Perbaiki dulu: ' + errs[0].text);
      return false;
    }
    return true;
  }
  function cleanConfig() {
    var c = clone(state.cfg);
    delete c.demoWishes;
    return c;
  }
  function fileIndex() { return Page.buildInvitationPage(cleanConfig(), { themes: T, folder: 'klien' }); }
  function fileConfig() { return Page.buildConfigFile(cleanConfig()); }

  function exportZip() {
    if (!canExport()) return;
    var slug = state.cfg.slug;
    var enc = new TextEncoder();
    var files = [
      { name: slug + '/index.html', data: Promise.resolve(enc.encode(fileIndex())) },
      { name: slug + '/config.js', data: Promise.resolve(enc.encode(fileConfig())) }
    ];
    mediaNames().forEach(function (n) {
      if (state.assets[n]) files.push({ name: slug + '/' + n, data: state.assets[n].blob.arrayBuffer().then(function (b) { return new Uint8Array(b); }) });
    });
    Promise.all(files.map(function (f) { return f.data; })).then(function (datas) {
      var zip = makeZip(files.map(function (f, i) { return { name: f.name, data: datas[i] }; }));
      download(slug + '.zip', zip);
      toast('ZIP berisi ' + files.length + ' file sudah diunduh');
    });
  }

  /* ======================= Tab RSVP (rekap untuk admin) ======================= */
  var RV_KEY = 'inv-generator-rsvp-v1';
  var rvData = null;
  function rvSettings() { try { return JSON.parse(localStorage.getItem(RV_KEY) || '{}'); } catch (e) { return {}; } }
  function rvEndpoint() { return (getPath(state.cfg, 'rsvp.endpoint') || vendorDefaults().endpoint || DEFAULT_ENDPOINT || '').trim(); }
  function rvSheetId(u) { var m = /\/spreadsheets\/d\/([\w-]{20,})/.exec(u || ''); return m ? m[1] : ''; }
  function rvMsg(id, html, cls) { var el = $('#' + id); el.className = 'rv__msg' + (cls ? ' gh__status--' + cls : ''); el.innerHTML = html; }
  function renderRsvpTab() {
    if (document.activeElement !== $('#rvSlug') && !$('#rvSlug').value) $('#rvSlug').value = state.cfg.slug || '';
    if (document.activeElement !== $('#rvEndpoint')) $('#rvEndpoint').value = rvEndpoint();
    if (document.activeElement !== $('#rvSheet')) $('#rvSheet').value = rvSettings().sheet || '';
    if (!rvSettings().sheet || !rvEndpoint()) rvMsg('rvMsg', 'Isi dulu <b>Pengaturan (sekali saja)</b> di bawah.', 'warn');
  }
  function rvGet(params) {
    var ep = rvEndpoint();
    return fetch(ep + (ep.indexOf('?') > -1 ? '&' : '?') + params + '&_=' + Date.now(), { redirect: 'follow' }).then(function (r) { return r.json(); });
  }
  function rvSave() {
    var ep = $('#rvEndpoint').value.trim(), sh = $('#rvSheet').value.trim();
    if (!/^https:\/\/script\.google\.com\/.+\/exec/.test(ep)) { rvMsg('rvSetMsg', 'URL Apps Script harus seperti https://script.google.com/macros/s/…/exec', 'err'); return; }
    if (sh && !rvSheetId(sh)) { rvMsg('rvSetMsg', 'Link Google Sheets tidak dikenali. Salin dari alamat browser saat sheet terbuka.', 'err'); return; }
    state.cfg.rsvp = state.cfg.rsvp || {}; state.cfg.rsvp.endpoint = ep;
    var st = rvSettings(); st.sheet = sh; localStorage.setItem(RV_KEY, JSON.stringify(st));
    changed();
    rvMsg('rvSetMsg', 'Mengetes…');
    rvGet('action=ping').then(function (res) {
      if (!res || !res.ok) throw new Error('bad');
      var v = String(res.version || '0');
      if (v < '1.1.0') {
        $('#rvUpdate').open = true;
        rvMsg('rvSetMsg', 'Terhubung ✓, tapi script masih versi ' + esc(v) + '. Ikuti langkah <b>Perbarui Apps Script</b> di bawah agar rekap bisa tampil.', 'warn');
      } else rvMsg('rvSetMsg', 'Tersimpan &amp; terhubung ✓ (versi ' + esc(v) + ').' + (sh ? '' : ' Isi juga link Google Sheets.'), sh ? 'ok' : 'warn');
    }).catch(function () { rvMsg('rvSetMsg', 'Tidak bisa terhubung. Cek URL, dan pastikan deployment Apps Script aksesnya "Siapa saja" (Anyone).', 'err'); });
  }
  function rvLoad() {
    var slug = ($('#rvSlug').value || '').trim().toLowerCase(), key = rvSheetId(rvSettings().sheet);
    $('#rvOut').hidden = true;
    if (!SLUG_RE.test(slug)) { rvMsg('rvMsg', 'Isi slug klien, contoh: budi-sari', 'err'); return; }
    if (!rvEndpoint() || !key) { rvMsg('rvMsg', 'Isi dulu <b>Pengaturan (sekali saja)</b> di bawah.', 'err'); return; }
    rvMsg('rvMsg', 'Memuat rekap…');
    rvGet('action=summary&slug=' + encodeURIComponent(slug) + '&key=' + encodeURIComponent(key)).then(function (res) {
      if (res && res.error === 'unknown_action') { $('#rvUpdate').open = true; rvMsg('rvMsg', 'Apps Script perlu diperbarui sekali. Ikuti langkah <b>Perbarui Apps Script</b> di bawah.', 'warn'); return; }
      if (res && res.error === 'bad_key') { rvMsg('rvMsg', 'Link Google Sheets tidak cocok dengan Apps Script ini. Pastikan sheet yang sama.', 'err'); return; }
      if (!res || !res.ok) throw new Error('bad');
      rvData = res;
      $('#rvHadir').textContent = res.hadir; $('#rvOrang').textContent = res.orang; $('#rvTidak').textContent = res.tidak;
      $('#rvList').innerHTML = res.rows.length ? res.rows.map(function (r) {
        var d = new Date(r.time);
        return '<li class="rv__row' + (r.attendance === 'Hadir' ? '' : ' is-no') + '"><div><b>' + esc(r.name) + '</b><span class="rv__tag">' + (r.attendance === 'Hadir' ? 'Hadir · ' + r.guests + ' orang' : 'Tidak hadir') + '</span></div>' +
          (r.message ? '<p' + (r.shown ? '' : ' class="rv__hidden" title="Disembunyikan dari undangan"') + '>' + esc(r.message) + '</p>' : '') +
          '<small>' + (isNaN(d) ? '' : d.toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) + '</small></li>';
      }).join('') : '<li class="muted">Belum ada tamu yang mengisi RSVP.</li>';
      $('#rvOut').hidden = false;
      rvMsg('rvMsg', res.rows.length + ' tamu sudah mengisi.', 'ok');
    }).catch(function () { rvMsg('rvMsg', 'Gagal memuat. Cek koneksi internet atau tekan Simpan &amp; tes di Pengaturan.', 'err'); });
  }
  function rvText() {
    var r = rvData; if (!r) return '';
    var who = [getPath(state.cfg, 'couple.groom.nickname'), getPath(state.cfg, 'couple.bride.nickname')].filter(Boolean).join(' & ');
    var lines = ['*Rekap RSVP' + (who && state.cfg.slug === r.slug ? ' ' + who : ' ' + r.slug) + '*', 'Per ' + new Date().toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }), '',
      '✅ Hadir: ' + r.hadir + ' tamu (' + r.orang + ' orang)', '❌ Tidak hadir: ' + r.tidak + ' tamu', ''];
    var h = r.rows.filter(function (x) { return x.attendance === 'Hadir'; }), n = r.rows.filter(function (x) { return x.attendance !== 'Hadir'; });
    if (h.length) { lines.push('*Hadir*'); h.forEach(function (x, i) { lines.push((i + 1) + '. ' + x.name + ' (' + x.guests + ' orang)'); }); lines.push(''); }
    if (n.length) { lines.push('*Tidak hadir*'); n.forEach(function (x, i) { lines.push((i + 1) + '. ' + x.name); }); }
    return lines.join('\n').trim();
  }
  /* Link rekap untuk klien: kunci = HMAC-SHA256(slug, ID sheet) → base64url 22 karakter (sama dengan Apps Script). */
  function rvClientLink() {
    var slug = rvData && rvData.slug, id = rvSheetId(rvSettings().sheet);
    if (!slug || !id) return Promise.reject(new Error('Muat rekap dulu.'));
    if (!(window.crypto && crypto.subtle)) return Promise.reject(new Error('Browser tidak mendukung. Buka generator dari situs (https).'));
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(id), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
      .then(function (k) { return crypto.subtle.sign('HMAC', k, enc.encode(slug)); })
      .then(function (sig) {
        var b = new Uint8Array(sig), s = '';
        for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
        var key = btoa(s).replace(/\+/g, '-').replace(/\//g, '_').slice(0, 22);
        var base = (state.cfg.baseUrl || siteUrl() || '').replace(/\/+$/, '');
        return base + '/rekap.html?s=' + encodeURIComponent(slug) + '&k=' + encodeURIComponent(key);
      });
  }
  function rvCsv() {
    var r = rvData; if (!r) return;
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var rows = [['Waktu', 'Nama', 'Kehadiran', 'Jumlah Orang', 'Ucapan']].concat(r.rows.map(function (x) { return [new Date(x.time).toLocaleString('id-ID'), x.name, x.attendance, x.guests, x.message]; }));
    download('rsvp-' + r.slug + '.csv', new Blob(['\ufeff' + rows.map(function (a) { return a.map(q).join(';'); }).join('\r\n')], { type: 'text/csv' }));
  }
  function bindRsvpTab() {
    $('#rvLoad').addEventListener('click', rvLoad);
    $('#rvSlug').addEventListener('keydown', function (e) { if (e.key === 'Enter') rvLoad(); });
    $('#rvSave').addEventListener('click', rvSave);
    $('#rvOpen').addEventListener('click', function () { var u = rvSettings().sheet || $('#rvSheet').value.trim(); if (u) window.open(u, '_blank', 'noopener'); else rvMsg('rvSetMsg', 'Isi link Google Sheets dulu.', 'err'); });
    $('#rvCopy').addEventListener('click', function () { navigator.clipboard.writeText(rvText()).then(function () { toast('Rekap disalin'); }); });
    $('#rvWa').addEventListener('click', function () { window.open('https://wa.me/?text=' + encodeURIComponent(rvText()), '_blank', 'noopener'); });
    $('#rvCsv').addEventListener('click', rvCsv);
    var linkErr = function (e) { toast(e.message || 'Gagal membuat link'); };
    $('#rvLinkCopy').addEventListener('click', function () { rvClientLink().then(function (u) { return navigator.clipboard.writeText(u); }).then(function () { toast('Link rekap disalin'); }).catch(linkErr); });
    $('#rvLinkOpen').addEventListener('click', function () { rvClientLink().then(function (u) { window.open(u, '_blank', 'noopener'); }).catch(linkErr); });
    $('#rvLinkWa').addEventListener('click', function () {
      var w = window.open('', '_blank');
      rvClientLink().then(function (u) {
        var txt = 'Halo, berikut link untuk melihat daftar tamu yang konfirmasi hadir di undangan Anda (diperbarui otomatis):\n' + u + '\n\nMohon link ini tidak dibagikan ke tamu ya. Terima kasih 🙏';
        if (w) w.location = 'https://wa.me/?text=' + encodeURIComponent(txt);
      }).catch(function (e) { if (w) w.close(); linkErr(e); });
    });
    $('#rvCode').addEventListener('click', function () {
      fetch('apps-script/Code.gs?_=' + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (t) { return navigator.clipboard.writeText(t); })
        .then(function () { toast('Kode Apps Script disalin. Tempel di Code.gs'); })
        .catch(function () { window.open('apps-script/Code.gs', '_blank', 'noopener'); });
    });
  }

  /* ======================= Terbitkan langsung ke GitHub (bisa dari HP) =======================
     Memakai GitHub API dengan kunci (fine-grained token) milik vendor yang disimpan HANYA di browser ini.
     Semua file dikirim dalam SATU commit ke klien/<slug>/. File lama yang tidak diganti tetap ada. */
  var GH_KEY = 'inv-generator-github-v1';
  function ghSettings() { try { return JSON.parse(localStorage.getItem(GH_KEY) || '{}'); } catch (e) { return {}; } }
  function ghRepoGuess() {
    var m = /^https?:\/\/([\w-]+)\.github\.io\/([\w.-]+)/i.exec(state.cfg.baseUrl || '');
    return m ? m[1] + '/' + m[2] : '';
  }
  function ghApi(method, path, token, body) {
    return fetch('https://api.github.com' + path, {
      method: method,
      headers: { 'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { /* bukan JSON */ }
        if (!r.ok) {
          var e = new Error((j && j.message) || ('HTTP ' + r.status)); e.status = r.status; throw e;
        }
        return j;
      });
    });
  }
  function ghErr(e) {
    if (e.status === 401) return 'Kunci GitHub salah atau sudah kedaluwarsa. Buat kunci baru lalu simpan ulang.';
    if (e.status === 403) return 'Kunci tidak punya izin menulis. Pastikan izin "Contents: Read and write" untuk repo ini.';
    if (e.status === 404) return 'Repo tidak ditemukan atau kunci tidak diberi akses ke repo ini. Cek nama repo (contoh: mutiaraLoom/undangan).';
    if (e.status === 409 || e.status === 422) return 'Repo sedang berubah (mungkin ada push lain). Coba tekan Terbitkan sekali lagi.';
    if (/Failed to fetch|NetworkError/i.test(e.message)) return 'Tidak ada koneksi internet / GitHub tidak bisa dihubungi.';
    return 'Gagal: ' + e.message;
  }
  function b64(u8) {
    var s = '', CH = 0x8000;
    for (var i = 0; i < u8.length; i += CH) s += String.fromCharCode.apply(null, u8.subarray(i, i + CH));
    return btoa(s);
  }
  function ghStatus(html, cls) {
    var el = $('#ghStatus');
    if (el) { el.className = 'gh__status' + (cls ? ' gh__status--' + cls : ''); el.innerHTML = html; }
  }
  function renderGhBox() {
    var g = ghSettings();
    var repo = $('#ghRepo'); if (!repo) return;
    if (document.activeElement !== repo) repo.value = g.repo || ghRepoGuess();
    $('#ghToken').placeholder = g.token ? 'Kunci tersimpan (••••' + g.token.slice(-4) + ')' : 'github_pat_…';
    $('#ghForget').hidden = !g.token;
    $('#ghTarget').textContent = 'klien/' + (state.cfg.slug || 'slug') + '/';
  }
  function ghTokenLink() {
    var repo = ($('#ghRepo').value || ghRepoGuess() || '').split('/');
    var q = 'name=' + encodeURIComponent('Generator Undangan ' + new Date().toISOString().slice(0, 10)) +
      '&description=' + encodeURIComponent('Terbitkan undangan dari generator') +
      (repo[0] ? '&target_name=' + encodeURIComponent(repo[0]) : '') +
      '&expires_in=366&contents=write';
    return 'https://github.com/settings/personal-access-tokens/new?' + q;
  }
  function ghSave() {
    var g = ghSettings();
    var repo = $('#ghRepo').value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/, '').replace(/\/+$/, '');
    var tok = $('#ghToken').value.trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { ghStatus('Nama repo harus seperti <b>akun/nama-repo</b>, contoh: mutiaraLoom/undangan', 'err'); return Promise.reject(); }
    if (tok) g.token = tok;
    if (!g.token) { ghStatus('Tempel kunci GitHub dulu.', 'err'); return Promise.reject(); }
    g.repo = repo;
    ghStatus('Mengecek kunci…');
    return ghApi('GET', '/repos/' + repo, g.token).then(function (info) {
      if (info.permissions && !info.permissions.push) throw Object.assign(new Error('no push'), { status: 403 });
      g.branch = info.default_branch || 'main';
      localStorage.setItem(GH_KEY, JSON.stringify(g));
      $('#ghToken').value = '';
      renderGhBox();
      ghStatus('Kunci valid ✓ Repo <b>' + esc(info.full_name) + '</b>, cabang <b>' + esc(g.branch) + '</b>.', 'ok');
      return g;
    }).catch(function (e) { ghStatus(esc(ghErr(e)), 'err'); throw e; });
  }
  function ghForget() {
    if (!confirm('Hapus kunci GitHub dari browser ini?')) return;
    var g = ghSettings(); delete g.token;
    localStorage.setItem(GH_KEY, JSON.stringify(g));
    renderGhBox();
    ghStatus('Kunci sudah dihapus dari browser ini.');
  }
  /* Buka undangan klien yang sudah terbit (untuk revisi dari HP, tanpa file config.js) */
  function ghOpen() {
    var g = ghSettings();
    var slug = ($('#ghOpenSlug').value || '').trim().toLowerCase();
    if (!SLUG_RE.test(slug)) { ghStatus('Isi slug klien yang mau dibuka, contoh: budi-sari', 'err'); return; }
    if (!g.token || !g.repo) { ghStatus('Simpan kunci GitHub dulu.', 'err'); return; }
    ghStatus('Membuka klien/' + esc(slug) + '/config.js…');
    ghApi('GET', '/repos/' + g.repo + '/contents/klien/' + slug + '/config.js?ref=' + encodeURIComponent(g.branch || 'main'), g.token).then(function (f) {
      var bin = atob((f.content || '').replace(/\s/g, ''));
      var u8 = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      var obj = Page.parseConfigFile(new TextDecoder().decode(u8));
      obj.slug = obj.slug || slug;
      state.assets = {};
      loadConfigObject(obj, true);
      switchTab('data');
      toast('Undangan ' + slug + ' dibuka. Ubah lalu tekan Terbitkan.');
      ghStatus('Undangan <b>' + esc(slug) + '</b> dibuka untuk revisi. Foto lama tetap dipakai kecuali Anda ganti.', 'ok');
    }).catch(function (e) {
      ghStatus(e.status === 404 ? 'Undangan klien/' + esc(slug) + '/ tidak ditemukan di repo.' : esc(ghErr(e)), 'err');
    });
  }
  var ghBusy = false;
  function publishGithub() {
    if (ghBusy || !canExport()) return;
    switchTab('export');
    var g = ghSettings();
    if (!g.token || !g.repo || $('#ghToken').value.trim()) {
      ghSave().then(function () { publishGithub(); }).catch(function () {});
      return;
    }
    var slug = state.cfg.slug, dir = 'klien/' + slug + '/', repo = g.repo, br = g.branch || 'main', tok = g.token;
    var enc = new TextEncoder();
    var cfgText = fileConfig();
    var files = [
      { path: dir + 'index.html', data: Promise.resolve(enc.encode(fileIndex())) },
      { path: dir + 'config.js', data: Promise.resolve(enc.encode(cfgText)) }
    ];
    mediaNames().forEach(function (n) {
      if (state.assets[n]) files.push({ path: dir + n, data: state.assets[n].blob.arrayBuffer().then(function (b) { return new Uint8Array(b); }) });
    });
    ghBusy = true;
    $$('[data-gh-publish]').forEach(function (b) { b.disabled = true; });
    var done = function () { ghBusy = false; $$('[data-gh-publish]').forEach(function (b) { b.disabled = false; }); };
    ghStatus('Memeriksa folder klien…');
    ghApi('GET', '/repos/' + repo + '/contents/klien/' + encodeURIComponent(slug) + '?ref=' + encodeURIComponent(br), tok)
      .then(function () { return true; }, function (e) { if (e.status === 404) return false; throw e; })
      .then(function (exists) {
        if (exists && !state.loadedSlug && !confirm('Folder klien/' + slug + '/ sudah ada di GitHub.\n\nTimpa dengan data ini? (Foto lama yang tidak diganti tetap ada.)')) {
          throw Object.assign(new Error('Dibatalkan.'), { cancel: true });
        }
        var head;
        return ghApi('GET', '/repos/' + repo + '/git/ref/heads/' + br, tok).then(function (ref) {
          head = ref.object.sha;
          return ghApi('GET', '/repos/' + repo + '/git/commits/' + head, tok);
        }).then(function (commit) {
          var n = 0;
          return Promise.all(files.map(function (f) { return f.data; })).then(function (datas) {
            // unggah satu per satu supaya tidak kena batas GitHub & progres terlihat
            var blobs = [], chain = Promise.resolve();
            datas.forEach(function (d, i) {
              chain = chain.then(function () {
                ghStatus('Mengunggah file ' + (++n) + ' dari ' + files.length + '…');
                return ghApi('POST', '/repos/' + repo + '/git/blobs', tok, { content: b64(d), encoding: 'base64' }).then(function (b) {
                  blobs.push({ path: files[i].path, mode: '100644', type: 'blob', sha: b.sha });
                });
              });
            });
            return chain.then(function () { return blobs; });
          }).then(function (tree) {
            ghStatus('Menyimpan perubahan…');
            return ghApi('POST', '/repos/' + repo + '/git/trees', tok, { base_tree: commit.tree.sha, tree: tree });
          }).then(function (tree) {
            var who = [getPath(state.cfg, 'couple.groom.nickname'), getPath(state.cfg, 'couple.bride.nickname')].filter(Boolean).join(' & ');
            return ghApi('POST', '/repos/' + repo + '/git/commits', tok, {
              message: (exists ? 'Perbarui' : 'Tambah') + ' undangan ' + slug + (who ? ' (' + who + ')' : '') + ' dari generator',
              tree: tree.sha, parents: [head]
            });
          }).then(function (c) {
            return ghApi('PATCH', '/repos/' + repo + '/git/refs/heads/' + br, tok, { sha: c.sha });
          });
        });
      })
      .then(function () {
        state.loadedSlug = slug;
        var url = liveUrl();
        ghStatus('Terkirim ke GitHub ✓ (' + files.length + ' file). Menunggu situs diperbarui, biasanya 1–2 menit…', 'ok');
        toast('Undangan terkirim ke GitHub');
        if (url) waitLive(url + 'config.js', cfgText, url);
        done();
      })
      .catch(function (e) {
        done();
        if (e && e.cancel) { ghStatus('Dibatalkan.'); return; }
        ghStatus(esc(ghErr(e)), 'err');
      });
  }
  function waitLive(cfgUrl, expect, url) {
    var tries = 0;
    var tick = function () {
      tries++;
      fetch(cfgUrl + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (t) {
        if (t && t.trim() === expect.trim()) {
          ghStatus('Sudah live ✓ <a href="' + esc(url) + '" target="_blank" rel="noopener">Buka undangan</a> · lanjut ke tab <b>Link Tamu</b> untuk kirim ke tamu.', 'ok');
        } else if (tries < 24) setTimeout(tick, 10000);
        else ghStatus('Terkirim, tapi situs belum terlihat berubah setelah 4 menit. Coba buka <a href="' + esc(url) + '" target="_blank" rel="noopener">undangan</a> beberapa saat lagi.', 'warn');
      });
    };
    setTimeout(tick, 15000);
  }

  /* ---------- ZIP (tanpa kompresi, tanpa library) ---------- */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) {
    var enc = new TextEncoder(), parts = [], central = [], offset = 0;
    var d = new Date();
    var dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
    var dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var name = enc.encode(f.name), data = f.data, crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(lh.buffer, name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(ch.buffer, name);
      offset += 30 + name.length + data.length;
    });
    var cSize = central.reduce(function (s, b) { return s + (b.byteLength || b.length); }, 0);
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cSize, true); end.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [end.buffer]), { type: 'application/zip' });
  }

  /* ======================= Link tamu ======================= */
  function guestRows() {
    var base = liveUrl();
    return state.guests.names.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (name) {
      var link = base + '?to=' + encodeURIComponent(name);
      var msg = state.guests.template.split('{nama}').join(name).split('{link}').join(link);
      return { name: name, link: link, msg: msg };
    });
  }
  function renderGuests() {
    if (!liveUrl()) { $('#guestList').innerHTML = '<p class="box muted">Isi <b>URL GitHub Pages</b> dan <b>slug</b> di tab Data Undangan terlebih dahulu.</p>'; return; }
    var rows = guestRows();
    $('#guestList').innerHTML = rows.length ? '<div class="box"><h3>' + rows.length + ' link tamu</h3><div class="guests">' + rows.map(function (r, i) {
      return '<div class="guest"><div><b>' + esc(r.name) + '</b><small>' + esc(r.link) + '</small></div><div class="row row--tight">' +
        '<button type="button" class="btn btn--ghost btn--sm" data-gcopy="' + i + '">Salin pesan</button>' +
        '<a class="btn btn--sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(r.msg) + '">WhatsApp</a></div></div>';
    }).join('') + '</div></div>' : '';
    $$('[data-gcopy]').forEach(function (b) { b.addEventListener('click', function () { copy(rows[+b.getAttribute('data-gcopy')].msg); }); });
  }

  /* ======================= Muat config / demo ======================= */
  function loadConfigObject(obj, keepSlug) {
    state.cfg = merge(blank(), obj);
    delete state.cfg.demoWishes;
    if (!keepSlug) state.cfg.slug = '';
    state.loadedSlug = keepSlug ? state.cfg.slug : null;
    renderForm();
    changed();
  }
  function loadDemo(id) {
    var s = document.createElement('script');
    var prev = window.INVITATION_CONFIG;
    s.src = 'demo/' + id + '/config.js?_=' + Date.now();
    s.onload = function () {
      var cfg = window.INVITATION_CONFIG;
      window.INVITATION_CONFIG = prev;
      s.remove();
      if (!cfg) return toast('Demo tidak ditemukan');
      var v = vendorDefaults();
      cfg.baseUrl = v.baseUrl || '';
      cfg.rsvp = cfg.rsvp || {}; cfg.rsvp.endpoint = v.endpoint || '';
      cfg.meta = { title: '', description: '' };
      loadConfigObject(cfg, false);
      toast('Demo dimuat. Ganti data & foto, lalu isi slug.');
    };
    s.onerror = function () { toast('Gagal memuat demo'); s.remove(); };
    document.head.appendChild(s);
  }

  function switchTab(name) {
    $$('.tab').forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-tab') === name); });
    $$('.tabpane').forEach(function (p) { p.hidden = p.id !== 'tab-' + name; });
    if (name === 'guests') renderGuests();
    if (name === 'export') updateExport();
    if (name === 'rsvp') renderRsvpTab();
  }

  /* ======================= Bingkai HP pratinjau (ukuran asli, diskalakan agar muat) ======================= */
  var DEVICES = {
    iphone: { w: 393, h: 852, bz: 12, br: 62, sr: 52, sb: 54, ub: 46, nb: 30, cls: 'device--iphone' },
    android: { w: 360, h: 800, bz: 10, br: 42, sr: 34, sb: 30, ub: 56, nb: 40, cls: 'device--android' },
    tablet: { w: 768, h: 1024, bz: 18, br: 40, sr: 24, sb: 26, ub: 50, nb: 22, cls: 'device--tablet' }
  };
  var curDev = 'iphone';
  function setDevice(id) {
    var D = DEVICES[id] || DEVICES.iphone, dev = $('#device');
    if (!dev) return;
    curDev = DEVICES[id] ? id : 'iphone';
    try { localStorage.setItem('inv-gen-device', curDev); } catch (e) { /* abaikan */ }
    $$('#devSeg button').forEach(function (x) { x.classList.toggle('is-active', x.getAttribute('data-dev') === curDev); });
    dev.className = 'device ' + D.cls;
    ['w', 'h', 'bz', 'br', 'sr', 'sb', 'ub', 'nb'].forEach(function (k) { dev.style.setProperty('--d' + k, D[k] + 'px'); });
    var vp = $('#devVp'); if (vp) vp.textContent = 'Layar ' + D.w + ' x ' + (D.h - D.sb - D.ub - D.nb);
    fitDevice();
  }
  function fitDevice() {
    var D = DEVICES[curDev], box = $('#stageFrame'), wrap = $('#deviceWrap'), dev = $('#device');
    if (!D || !box || !wrap) return;
    var tw = D.w + D.bz * 2, th = D.h + D.bz * 2;
    var k = Math.min(1, (box.clientWidth - 32) / tw, (box.clientHeight - 32) / th);
    if (!(k > 0)) k = 1;
    k = Math.max(0.35, k);
    wrap.style.width = Math.round(tw * k) + 'px'; wrap.style.height = Math.round(th * k) + 'px';
    dev.style.transform = 'scale(' + k + ')';
  }

  /* ======================= Init ======================= */
  function init() {
    loadDraft();
    if (!state.cfg.baseUrl && siteUrl()) state.cfg.baseUrl = siteUrl();
    if (state.cfg.rsvp && state.cfg.rsvp.enabled !== false && !state.cfg.rsvp.endpoint) state.cfg.rsvp.endpoint = DEFAULT_ENDPOINT;
    renderForm();
    updateExport();
    ornLoad().then(function () { if (layRestoreFiles()) schedulePreview(); renderForm(); });

    var form = $('#form');
    form.addEventListener('input', onInput);
    form.addEventListener('change', function (e) {
      if (e.target.type === 'file') return onFile(e);
      onInput(e);
    });
    form.addEventListener('click', onClick);
    bindArchDrag(form);
    form.addEventListener('toggle', function (e) {
      var d = e.target.closest('details');
      if (d) state.openSections[d.getAttribute('data-sec')] = d.open;
      // Bagian tata letak dibuka -> langsung mode atur di pratinjau.
      if (d && d.open && d.querySelector('.lay') && !state.lay.on) setTimeout(function () {
        state.lay.on = true; $('#optCover').checked = state.lay.where === 'cover'; renderForm(); sendPreview();
      }, 0);
    }, true);

    $$('.tab').forEach(function (t) { t.addEventListener('click', function () { switchTab(t.getAttribute('data-tab')); }); });

    $('#demoSelect').innerHTML += T.list.map(function (th) { return '<option value="' + th.id + '">' + th.name + '</option>'; }).join('');
    $('#demoSelect').addEventListener('change', function () {
      var id = this.value; this.value = '';
      if (id && confirm('Ganti data saat ini dengan isi demo "' + T.get(id).name + '"?')) loadDemo(id);
    });
    $('#btnNew').addEventListener('click', function () {
      if (!confirm('Mulai undangan baru? Data yang sedang diisi akan dikosongkan (URL GitHub Pages & Apps Script tetap disimpan).')) return;
      state.assets = {};
      state.guests = { names: '', template: DEFAULT_TEMPLATE };
      loadConfigObject(blank(), true);
      $('#guestNames').value = ''; $('#guestTemplate').value = DEFAULT_TEMPLATE;
    });
    $('#fileConfig').addEventListener('change', function () {
      var f = this.files[0]; var input = this;
      if (!f) return;
      f.text().then(function (txt) {
        loadConfigObject(Page.parseConfigFile(txt), true);
        state.assets = {};
        toast('config.js dimuat. Foto lama dibaca dari klien/' + (state.cfg.slug || '…') + '/');
        renderForm();
      }).catch(function (err) { toast('Gagal membaca: ' + err.message); }).then(function () { input.value = ''; });
    });

    $('#btnZip').addEventListener('click', exportZip);
    $$('[data-gh-publish]').forEach(function (b) { b.addEventListener('click', publishGithub); });
    $('#ghSave').addEventListener('click', function () { ghSave().catch(function () {}); });
    $('#ghForget').addEventListener('click', ghForget);
    $('#ghOpen').addEventListener('click', ghOpen);
    bindRsvpTab();
    $('#ghMake').addEventListener('click', function () { window.open(ghTokenLink(), '_blank', 'noopener'); });
    $('#btnZip2').addEventListener('click', exportZip);
    $('#btnConfig').addEventListener('click', function () { if (canExport()) download('config.js', new Blob([fileConfig()], { type: 'text/javascript' })); });
    $('#btnIndex').addEventListener('click', function () { if (canExport()) download('index.html', new Blob([fileIndex()], { type: 'text/html' })); });

    // Link tamu
    $('#guestNames').value = state.guests.names;
    $('#guestTemplate').value = state.guests.template || DEFAULT_TEMPLATE;
    $('#guestNames').addEventListener('input', function () { state.guests.names = this.value; saveDraft(); });
    $('#guestTemplate').addEventListener('input', function () { state.guests.template = this.value; saveDraft(); });
    $('#btnGuests').addEventListener('click', renderGuests);
    $('#btnCopyAll').addEventListener('click', function () {
      var rows = guestRows();
      if (!liveUrl() || !rows.length) return toast('Isi daftar tamu, URL GitHub Pages, dan slug');
      copy(rows.map(function (r) { return r.name + '\t' + r.link; }).join('\n'));
    });
    $('#btnCsv').addEventListener('click', function () {
      var rows = guestRows();
      if (!liveUrl() || !rows.length) return toast('Isi daftar tamu, URL GitHub Pages, dan slug');
      var q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
      var csv = '﻿Nama,Link,Pesan\n' + rows.map(function (r) { return [q(r.name), q(r.link), q(r.msg)].join(','); }).join('\n');
      download('tamu-' + state.cfg.slug + '.csv', new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    });

    // Preview
    frame = $('#preview');
    window.addEventListener('message', function (e) {
      if (e.source !== frame.contentWindow || !e.data) return;
      if (e.data.type === 'inv:ready') { frameReady = true; layBind(); sendPreview(); }
      if (e.data.type === 'inv:rendered') layApply();
    });
    $('#optCover').addEventListener('change', sendPreview);
    $('#btnRefresh').addEventListener('click', function () { frameReady = false; frame.src = 'preview.html?_=' + Date.now(); });
    document.addEventListener('keydown', layKey);
    $$('#devSeg button').forEach(function (b) {
      b.addEventListener('click', function () { setDevice(b.getAttribute('data-dev')); });
    });
    setDevice(localStorage.getItem('inv-gen-device') || 'iphone');
    window.addEventListener('resize', fitDevice);
  }

  init();
})();
