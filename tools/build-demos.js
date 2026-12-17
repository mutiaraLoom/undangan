#!/usr/bin/env node
/*
 * Membuat ulang folder /demo/<tema>/ (index.html + config.js) dan contoh klien.
 * Jalankan dari root repo:  node tools/build-demos.js
 * Hanya perlu dijalankan kalau Anda menambah tema baru atau mengubah isi demo.
 */
'use strict';
var fs = require('fs');
var path = require('path');
var THEMES = require('../engine/themes.js');
var Page = require('../engine/page-template.js');

var ROOT = path.resolve(__dirname, '..');
var M = '../../media/demo/';
// Ganti dengan URL GitHub Pages Anda agar preview link (og:image) muncul di WhatsApp.
var BASE_URL = process.env.BASE_URL || 'https://mutiaraloom.github.io/undangan';

var couples = [
  ['Arya', 'Raden Arya Wicaksana, S.T.', 'Laras', 'Larasati Ayu Pramesti, S.Pd.'],
  ['Galih', 'Galih Pratama, S.Hut.', 'Ratna', 'Ratna Sari Dewi, S.P.'],
  ['Bima', 'Bima Adiputra', 'Nadia', 'Nadia Kirana Putri'],
  ['Reza', 'Muhammad Reza Pahlevi, M.M.', 'Alya', 'Alya Rahmadani, S.H.'],
  ['Dimas', 'Dimas Arya Nugraha, S.Kom.', 'Sekar', 'Sekar Ayu Kinanti, S.Ds.']
];
var covers = ['couple-1.webp', 'couple-2.webp', 'couple-3.webp'];

function demoConfig(theme, i) {
  var c = couples[i];
  var cover = M + covers[i % 3];
  var hero = M + covers[(i + 1) % 3];
  var day = String(6 + i * 3).padStart(2, '0');
  return {
    theme: theme.id,
    slug: 'demo-' + theme.id,
    baseUrl: BASE_URL,
    locale: 'id-ID',
    meta: { title: 'The Wedding of ' + c[0] + ' & ' + c[2] + ' — Demo ' + theme.name, description: 'Demo tema ' + theme.name + '. ' + theme.tagline },
    couple: {
      groom: { nickname: c[0], fullName: c[1], childOrder: 'Putra pertama dari', father: 'XXX', mother: 'XXX', instagram: '', photo: M + 'groom.webp' },
      bride: { nickname: c[2], fullName: c[3], childOrder: 'Putri kedua dari', father: 'XXX', mother: 'XXX', instagram: '', photo: M + 'bride.webp' }
    },
    events: [
      { name: 'Akad Nikah', date: '2027-03-' + day, start: '08:00', end: '10:00', timezone: 'WIB', venue: 'Pendopo Agung', address: 'Jl. Malioboro No. 1, Yogyakarta', mapsUrl: '' },
      { name: 'Resepsi', date: '2027-03-' + day, start: '11:00', end: '14:00', timezone: 'WIB', venue: 'Pendopo Agung', address: 'Jl. Malioboro No. 1, Yogyakarta', mapsUrl: '' }
    ],
    quote: {
      text: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.',
      source: 'QS. Ar-Rum : 21'
    },
    media: { cover: cover, hero: hero, closing: M + covers[(i + 2) % 3], gallery: [M + 'couple-1.webp', M + 'couple-2.webp', M + 'couple-3.webp', M + 'groom.webp', M + 'bride.webp'], music: M + 'music.mp3', video: '' },
    loveStory: [
      { year: '2019', title: 'Pertama Bertemu', text: 'Kami dipertemukan di sebuah acara kampus yang sederhana.' },
      { year: '2023', title: 'Menjalin Komitmen', text: 'Setelah lama berteman, kami memutuskan melangkah lebih serius.' },
      { year: '2026', title: 'Lamaran', text: 'Dengan restu kedua keluarga, kami resmi bertunangan.' }
    ],
    gift: {
      enabled: true,
      title: 'Wanna give us some gifts?',
      intro: '',
      accounts: [
        { label: 'Mempelai Pria', bank: 'Bank XXX', number: '1234567890', holder: c[1].split(',')[0] },
        { label: 'Mempelai Wanita', bank: 'Bank XXX', number: '0987654321', holder: c[3].split(',')[0] }
      ],
      address: { recipient: c[0] + ' & ' + c[2], phone: '', text: 'XXX (alamat pengiriman kado)' }
    },
    style: {},
    rsvp: { enabled: true, endpoint: '', maxGuests: 5 },
    closing: { text: '', family: 'Keluarga Besar Kedua Mempelai' },
    labels: {},
    sections: {},
    credit: { text: '', url: '' },
    demoWishes: [
      { name: 'Ade Fitriyani', attendance: 'Hadir', message: 'Wishing you both a lifetime of happiness!', time: '2026-12-10T08:00:00Z' },
      { name: 'Budi Santoso', attendance: 'Hadir', message: 'Selamat menempuh hidup baru, semoga sakinah mawaddah warahmah.', time: '2026-12-09T08:00:00Z' }
    ]
  };
}

function write(rel, content) {
  var file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log('  ✓ ' + rel);
}

console.log('Membuat demo…');
fs.rmSync(path.join(ROOT, 'demo'), { recursive: true, force: true });
var SCENES = {
  '1-jawa': 'jawa-joglo'
};
// Demo tema yang memakai karakter 2D (tanpa foto pribadi).
var ART = {
  '1-jawa': 'theme/jawa/'
};

THEMES.list.forEach(function (theme, i) {
  var cfg = demoConfig(theme, i);
  if (SCENES[theme.id]) {
    cfg.media.sceneBg = '../../media/scene/' + SCENES[theme.id] + '-bg.webp';
    cfg.media.sceneFg = '../../media/scene/' + SCENES[theme.id] + '-fg.webp';
  }
  if (ART[theme.id]) {
    var A = '../../media/' + ART[theme.id];
    cfg.media.cover = '';
    cfg.media.hero = '';
    cfg.media.coupleArt = A + 'couple.webp';
    cfg.media.closing = A + 'backdrop.webp';
    cfg.media.countdown = cfg.media.sceneBg;
    cfg.media.gallery = [A + 'couple.webp', A + 'groom.webp', A + 'bride.webp', cfg.media.sceneBg, A + 'backdrop.webp'];
    cfg.media.bg = { couple: A + 'backdrop.webp', events: cfg.media.sceneBg, gift: A + 'backdrop.webp' };
    cfg.couple.groom.photo = A + 'groom.webp';
    cfg.couple.bride.photo = A + 'bride.webp';
  }
  // Tema berlatar lukisan: latar bagian memakai lukisan tema agar warnanya tetap cerah.
  if (theme.art && theme.art.fauna) {
    var L = '../../media/' + theme.art.backdrop;
    cfg.media.bg = { quote: L, couple: L, events: L, gift: L };
  }
  write('demo/' + theme.id + '/config.js', Page.buildConfigFile(cfg));
  write('demo/' + theme.id + '/index.html', Page.buildInvitationPage(cfg, { themes: THEMES, folder: 'demo' }));
});

console.log('Selesai.');
