/*
 * Pengaturan halaman katalog (index.html).
 * Ganti nilai XXX di bawah ini dengan data bisnis Anda. Tidak perlu menyentuh file lain.
 */
window.CATALOG_CONFIG = {
  brand: 'Mutiara Loom Invitation',
  tagline: 'Undangan Pernikahan Digital Premium',
  intro: 'Undangan website yang elegan, cepat, dan mudah dibagikan lewat WhatsApp. Lengkap dengan RSVP, ucapan tamu, hitung mundur, peta lokasi, dan amplop digital.',

  // Nomor WhatsApp format internasional tanpa + dan spasi, contoh: 6281234567890
  whatsapp: '6282217166837',
  instagram: '',            // contoh: 'namabrand.invitation'
  googleForm: '',           // link Google Form untuk paket "isi data mandiri"

  packages: [
    {
      name: 'Paket Isi Mandiri',
      price: 'Rp 79.000',
      note: 'Isi data mandiri via Google Form',
      features: ['Pilih 1 dari 4 tema (warna bebas disesuaikan)', 'Nama tamu personal (link ?to=)', 'Hitung mundur & Save the Date', 'Peta Google Maps', 'RSVP + ucapan ke Google Sheets', 'Musik latar', 'Aktif 6 bulan'],
      highlight: false
    },
    {
      name: 'Paket Terima Beres',
      price: 'Rp 99.000',
      note: 'Paling banyak dipilih',
      features: ['Semua fitur Paket Isi Mandiri', 'Galeri foto hingga 10 foto', 'Love story / perjalanan cinta', 'Amplop digital & alamat kado', 'Revisi data 2x', 'Daftar link tamu siap kirim', 'Aktif 1 tahun'],
      highlight: true
    },
    {
      name: 'Template Wedding Planner',
      price: 'Rp 49.000',
      note: 'Dikerjakan penuh oleh tim kami',
      features: ['Semua fitur Paket Terima Beres', 'Video prewedding', 'Penyesuaian warna tema', 'Galeri foto tanpa batas', 'Revisi tanpa batas', 'Rekap RSVP siap cetak', 'Aktif selamanya'],
      highlight: false
    }
  ],

  steps: [
    { title: 'Pilih Tema', text: 'Lihat 4 demo live lalu pilih yang paling sesuai.' },
    { title: 'Kirim Data', text: 'Kirim data mempelai, acara, dan foto lewat WhatsApp atau Google Form.' },
    { title: 'Kami Kerjakan', text: 'Undangan selesai 1–2 hari kerja, lengkap dengan link untuk setiap tamu.' },
    { title: 'Bagikan', text: 'Kirim link ke tamu. RSVP dan ucapan langsung masuk ke Google Sheets Anda.' }
  ],

  footer: '© Mutiara Loom Invitation'
};
