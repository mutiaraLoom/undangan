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
  ['Dimas', 'Dimas Prasetyo, S.Kom.', 'Sekar', 'Sekar Ayu Kinanti, S.E.'],
  ['Bima', 'Bima Adiputra', 'Nadia', 'Nadia Kirana Putri'],
  ['Galih', 'Galih Pratama, S.Hut.', 'Ratna', 'Ratna Sari Dewi, S.P.'],
  ['Reza', 'Muhammad Reza Pahlevi, M.M.', 'Alya', 'Alya Rahmadani, S.H.'],
  ['Fajar', 'Fajar Nugroho', 'Citra', 'Citra Ayuningtyas'],
  ['Hafidz', 'Hafidz Abdullah, Lc.', 'Zahra', 'Fatimah Az-Zahra, S.Pd.I.']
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
      accounts: [{ bank: 'Bank XXX', number: '1234567890', holder: c[1].split(',')[0] }],
      address: { recipient: c[0] + ' & ' + c[2], phone: '', text: 'XXX (alamat pengiriman kado)' }
    },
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
THEMES.list.forEach(function (theme, i) {
  var cfg = demoConfig(theme, i);
  write('demo/' + theme.id + '/config.js', Page.buildConfigFile(cfg));
  write('demo/' + theme.id + '/index.html', Page.buildInvitationPage(cfg, { themes: THEMES, folder: 'demo' }));
});

// Contoh folder klien (boleh dihapus). Placeholder XXX sesuai brief.
var sample = demoConfig(THEMES.list[1], 1);
sample.slug = 'contoh-dimas-sekar';
sample.meta = { title: '', description: '' };
delete sample.demoWishes;
write('klien/contoh-dimas-sekar/config.js', Page.buildConfigFile(sample));
write('klien/contoh-dimas-sekar/index.html', Page.buildInvitationPage(sample, { themes: THEMES, folder: 'klien' }));
console.log('Selesai.');
