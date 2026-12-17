# Undangan Digital: Sistem Vendor (100% Statis)

Satu repository GitHub Pages untuk **semua klien**. Tidak perlu server berbayar, login, atau database user.
Data RSVP dan ucapan masuk ke **Google Sheets** lewat Google Apps Script (gratis).

```
https://<username>.github.io/<repo>/                      → katalog 4 tema + paket
https://<username>.github.io/<repo>/demo/1-jawa-klasik/    → demo live tiap tema
https://<username>.github.io/<repo>/klien/dimas-sekar/     → undangan klien
https://<username>.github.io/<repo>/klien/dimas-sekar/?to=Bapak%20Joko  → link tamu personal
```

---

## 1. Struktur folder

```
/
├── index.html              Katalog (4 demo + paket). Isi diatur di catalog-config.js
├── catalog-config.js       ← EDIT: nama brand, WhatsApp, harga paket, Google Form
├── generator.html          ← ALAT KERJA ANDA: buka lokal di browser, hasilkan file klien
├── preview.html            Dipakai generator untuk live preview (jangan dihapus)
├── engine/
│   ├── invitation.js       Mesin undangan (render semua bagian, RSVP, countdown, dll.)
│   ├── invitation.css      Layout dasar semua tema
│   ├── themes.js           Daftar tema (nama, font, warna, ornamen)
│   └── page-template.js    Pembuat index.html klien (dipakai generator)
├── themes/                 5 file CSS tema (1-jawa, 2-sunda, 3-genz, 4-elegan, 5-jawa-taman)
├── demo/<tema>/            4 demo live (index.html + config.js)
├── klien/<slug>/           Satu folder per klien: index.html + config.js + foto + musik
├── media/demo/             Foto & musik contoh untuk demo
├── apps-script/Code.gs     Kode backend RSVP (ditempel ke Google Apps Script)
└── tools/build-demos.js    Membuat ulang folder demo (opsional, butuh Node.js)
```

Prinsipnya: **engine & tema dipakai bersama**, sedangkan setiap klien hanya punya `config.js` (data) dan aset miliknya.
Perbaikan di engine otomatis berlaku untuk semua klien.

---

## 2. Setup sekali saja

### 2a. GitHub Pages
1. Buat repository baru di GitHub (Public), misalnya `undangan`.
2. Upload seluruh isi folder ini ke repo (pakai GitHub Desktop: *File → Add local repository*, lalu **Publish repository**).
3. Di GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / folder **/ (root)** → **Save**
4. Tunggu 1–2 menit. Website aktif di `https://<username>.github.io/undangan/`.

> File `.nojekyll` sudah disertakan agar GitHub Pages menyajikan file apa adanya.

### 2b. Google Sheets & Apps Script (backend RSVP gratis)
1. Buka [sheets.new](https://sheets.new) dan beri nama, misalnya **RSVP Undangan**.
2. Menu **Extensions → Apps Script**. Hapus isi `Code.gs`, lalu tempel seluruh isi `apps-script/Code.gs`. Simpan.
3. Pilih fungsi **setup** di toolbar lalu klik **Run**. Google akan meminta izin; pilih akun Anda, lalu **Advanced → Go to … (unsafe) → Allow**. Ini normal untuk script buatan sendiri.
4. Klik **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Klik **Deploy**, lalu salin **Web app URL** (berakhiran `/exec`).
5. Buka `generator.html`, tempel URL tersebut di bagian **RSVP & Ucapan**, lalu klik **Tes**. Hasilnya harus *✓ Terhubung*.
   URL ini tersimpan otomatis untuk semua klien berikutnya.

**Struktur Google Sheets.** Setiap klien otomatis mendapat tab sendiri dengan nama sesuai slug:

| Waktu | Nama | Kehadiran | Jumlah Tamu | Ucapan | Tampilkan | Halaman |
|---|---|---|---|---|---|---|
| 15/12/2026 20:30 | Ade Fitriyani | Hadir | 2 | Wishing you both… | ☑ | https://…/klien/dimas-sekar/ |

- **Tampilkan**: hilangkan centang untuk menyembunyikan ucapan yang tidak pantas. Data tetap tersimpan.
- **Export**: *File → Download → Excel/CSV*, atau bagikan tab tersebut ke klien.
- **Kalau Code.gs diubah**: *Deploy → Manage deployments → ✎ → Version: New version → Deploy*. URL tetap sama.

### 2d. Memakai RSVP sehari-hari (admin)

**Cara kerjanya:** tamu mengisi form RSVP di undangan → jawaban otomatis masuk ke Google Sheets Anda (satu tab per klien, nama tab = slug) → Anda melihat rekapnya di generator.

1. Buka generator → tab **RSVP**.
2. Sekali saja: isi **Link Google Sheets RSVP** (salin dari alamat browser saat sheet terbuka) dan **URL Apps Script**, lalu **Simpan & tes**.
3. Ketik slug klien → **Lihat rekap**. Tampil jumlah hadir, total orang, tidak hadir, dan daftar tamu beserta ucapannya.
4. **Kirim rekap ke klien (WhatsApp)**, **Salin rekap**, atau **Unduh Excel (CSV)**.

**Perbarui Apps Script (sekali, untuk fitur rekap):** di tab RSVP buka *Perbarui Apps Script* → **Salin kode Apps Script** → di Google Sheets: **Ekstensi → Apps Script** → hapus isi `Code.gs`, tempel → Simpan → **Terapkan → Kelola deployment → ✎ → Versi baru → Terapkan**. URL tidak berubah.

### 2c. Katalog
Edit `catalog-config.js`: nama brand, nomor WhatsApp (format `628xxxx`), harga paket, link Google Form, dan Instagram.

---

## 3. Alur kerja per klien (tanpa coding)

1. **Buka `generator.html`** dengan klik dua kali (berjalan lokal di browser, tanpa server).
2. Klik **Baru**, atau pilih **Mulai dari demo…** sesuai tema pilihan klien.
3. Isi data per bagian:
   - **Tema & Link**: pilih tema, lalu klik **Dari nama** untuk membuat slug (alamat undangan).
     URL GitHub Pages dan URL Apps Script cukup diisi sekali; generator mengingatnya untuk klien berikutnya.
   - **Mempelai, Acara**: nama, orang tua, tanggal, jam, dan alamat.
   - **Foto, Musik & Video**: klik **Pilih file** pada *Musik latar* (MP3, sebaiknya < 3 MB).
     Tanpa file musik, undangan tidak memutar lagu.
   - **Sampul — Bingkai Lengkung**: unggah foto pengantin, lalu atur posisinya:
     geser **Zoom**, geser foto langsung di bingkai, atau pakai slider kiri-kanan / atas-bawah.
     **Reset posisi** mengembalikan posisi awal. Teks di atas foto, latar sampul,
     dan 3 warna (bingkai, nama & tanggal, teks atas & "&") bisa diganti.
   - **Latar Foto / Video per Bagian** (opsional): latar untuk pembuka, kutipan, mempelai,
     tanggal, acara, love story, dan hadiah. Kosong = otomatis; isi `-` untuk tanpa latar.
   - **Hadiah**: isi dua rekening (mempelai pria & wanita). Kolom *Untuk* tampil sebagai judul kecil.
   - Foto otomatis **dikompres ke WebP**. Preview di kanan langsung berubah saat data diisi.
4. **Cek di preview**: centang **Tampilkan cover**, lalu klik **Buka Undangan** di preview.
   Musik ikut berbunyi, jadi Anda bisa mengecek lagunya sekalian.
5. Buka tab **Export & Cek**. Tanda ✕ merah wajib dibereskan; tanda kuning hanya pengingat.
6. Klik **Download ZIP Klien** untuk mendapatkan `<slug>.zip`
   (berisi `index.html`, `config.js`, foto, dan musik).
7. **Ekstrak ZIP ke folder `klien/`** sehingga menjadi `klien/<slug>/index.html`.
8. Di GitHub Desktop klik **Commit**, lalu **Push origin**. Tunggu 1–2 menit,
   lalu buka `https://<akun>.github.io/<repo>/klien/<slug>/` untuk memastikan.
9. Buka tab **Link Tamu**: tempel daftar nama (satu per baris), lalu salin pesan atau kirim langsung lewat WhatsApp.
   Setiap link berisi `?to=Nama+Tamu`, sehingga nama tamu tampil di sampul.

**Paket isi mandiri:** klien mengisi Google Form, lalu Anda menyalin jawabannya ke generator.

> **Kenapa musik tidak bunyi?** Browser HP hanya mengizinkan suara setelah tamu menyentuh layar.
> Musik mulai saat tamu menekan **Buka Undangan**. Kalau masih diam, pastikan file musik sudah dipilih
> dan HP tidak dalam mode senyap. Tamu juga bisa menekan ikon piringan di pojok kanan bawah.

### Kerja dari HP (tanpa laptop)

Generator bisa dibuka langsung dari browser HP: **https://mutiaraloom.github.io/undangan/generator.html**.
Isi data, unggah foto/musik, lalu terbitkan langsung, tanpa ZIP dan tanpa GitHub Desktop.

**Sekali saja: buat kunci GitHub**
1. Di GitHub: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Nama bebas (mis. "Generator HP"), masa berlaku mis. 1 tahun.
3. **Repository access → Only select repositories** → pilih repo `undangan` saja.
4. **Repository permissions → Contents → Read and write**. Izin lain biarkan.
5. **Generate token**, salin, lalu di generator buka tab **Export & Cek** → tempel di **Kunci GitHub** → **Simpan & cek kunci**.

Kunci hanya tersimpan di browser HP itu. Kunci layar HP Anda; kalau HP hilang, hapus kunci di halaman GitHub yang sama.

**Setiap klien:** isi data → tombol hijau **Terbitkan** → tunggu tulisan "Sudah live ✓" (1–2 menit) → tab **Link Tamu**.

**Revisi dari HP:** tab **Export & Cek** → **Revisi klien yang sudah terbit** → ketik slug → **Buka** → ubah → **Terbitkan**. Foto lama tetap dipakai kecuali diganti.

> Draf di HP dan di laptop terpisah. Kalau pernah menerbitkan dari HP lalu mau lanjut di laptop, lakukan **git pull** (GitHub Desktop: **Fetch origin → Pull**) dulu sebelum mengubah apa pun.

### Revisi data klien
1. Buka `generator.html`, klik **Buka config.js**, lalu pilih `klien/<slug>/config.js`.
   Foto lama tetap terbaca dari folder klien.
2. Ubah data. Kalau tidak ada foto baru, cukup unduh **config.js saja** lalu timpa file lama.
3. Commit, lalu Push.

> Generator menyimpan draft otomatis di browser. Foto yang baru dipilih hanya tersimpan selama tab terbuka,
> jadi unduh ZIP sebelum menutup tab.

---

## 4. Fitur setiap undangan

- **Sampul**: foto pengantin dalam bingkai lengkung emas (bisa di-zoom dan digeser), "THE WEDDING OF" di atas,
  nama & tanggal di bawah, nama tamu dari `?to=`, tombol *Buka Undangan*, lalu musik mulai berputar.
- **Pembuka berlapis (tema Jawa)**: gunungan membesar memenuhi layar, lalu tirai, tiang, gapura, wayang,
  dan bunga muncul satu per satu. Semuanya bergoyang halus dan ikut bergerak saat HP dimiringkan.
  Halaman ini hanya berisi tulisan (tanpa foto).
- **Animasi intro** saat *Buka Undangan* (dibuat dari kode, tanpa video, jadi tetap ringan):
  pintu gebyok Jawa yang berayun terbuka (3D), gunungan wayang, siger Sunda dengan tirai, atau tirai netral.
  Teks bawaan "Sugeng Rawuh" / "Wilujeng Sumping" bisa diganti. Tamu bisa mengetuk layar untuk melewati.
- **Video pembuka** (opsional): video MP4 vertikal diputar layar penuh setelah tamu klik *Buka Undangan*,
  lalu nama mempelai muncul menjelang akhir video. Lihat bagian 4a.
- **Efek berjatuhan**: bunga melati, kelopak bunga, atau daun.
  Setiap tema punya pilihan bawaan, dan bisa diganti per klien di generator (bagian *Tema & Link*).
- **Mempelai**: foto, nama lengkap, orang tua, dan Instagram.
- **Hitung mundur**: hari, jam, menit, dan detik ke acara pertama.
- **Save the Date**: tanggal bisa diklik dan membuka Google Calendar yang sudah terisi judul, waktu, lokasi, dan deskripsi.
- **Detail acara**: bisa lebih dari satu acara. Alamat bisa diklik dan membuka Google Maps.
- **Peta**: Google Maps embed (tanpa API key). Mati secara bawaan; aktifkan di generator bila perlu.
- **Love story, galeri** (dengan lightbox), dan **video** YouTube (dimuat saat diklik). Semua opsional.
- **RSVP**: nama, hadir/tidak, jumlah tamu, dan ucapan. Data masuk ke Google Sheets sebagai baris baru.
- **Ucapan**: tampil di bawah RSVP dan diperbarui otomatis setiap 30 detik.
- **Hadiah**: dua rekening dalam bentuk teks (bank, nomor, atas nama) dengan tombol salin, plus alamat kirim kado.
- **Halaman terakhir**: tanda "Undangan digital oleh Mutiara Loom" dengan ikon website dan WhatsApp.
- **Penutup**, tombol musik melayang, animasi fade-in, dan dukungan `prefers-reduced-motion`.
- Preview link WhatsApp (Open Graph) dengan foto cover, karena URL GitHub Pages diisi di generator.

Teks bawaan berbahasa Indonesia. Untuk mengganti label tertentu, isi objek `labels` di `config.js`
(daftar kunci ada di bagian `LABELS` pada `engine/invitation.js`).

### Mengubah tampilan per klien (tanpa coding)

Di `generator.html`, bagian **2. Tampilan (warna, huruf, ornamen)**:

- **Warna**: klik salah satu preset (Cokelat Emas, Maroon Emas, Navy Emas, Pink Coquette, dll.) atau ubah 4 warna dasar
  (utama, aksen/emas, latar terang, teks). Tombol, kartu, ornamen bunga, dan kartu rekening ikut berubah otomatis.
  Kombinasi favorit bisa disimpan dengan **Simpan warna ini sebagai preset** (tersimpan di browser ini).
- **Pasangan huruf**, **ornamen bunga** (Jawa / Sunda / Gen-Z / Elegan / tanpa), **latar belakang**
  (slideshow foto, gambar ilustrasi, atau polos), **efek berjatuhan**, dan **animasi pembuka**.
- **Klien tanpa foto**: isi *Karakter 2D pasangan* (PNG transparan) untuk cover, dan isi foto mempelai dengan gambar karakter 2D.
- **Ornamen kustom**: upload PNG ornamen yang digambar di pojok kiri-atas; sudut lain dibalik otomatis.

Semua pilihan tersimpan di `config.js` klien (`style: { palette, colors, font, ornament, backdrop }`).

## 4a. Adegan 2.5D (gratis, tanpa video)

Alternatif hemat untuk video pembuka. Cukup 2 gambar vertikal 9:16:
- **Latar** (`scene-bg`): suasana tempat, misalnya pendopo, taman keraton, atau rumah adat.
- **Bingkai depan** (`scene-fg`): gapura, pintu gebyok, atau lengkungan bunga, dengan **bagian tengah transparan** (PNG).

Setelah *Buka Undangan*, bingkai depan membesar melewati "kamera", latar ikut maju lebih pelan, cahaya hangat
muncul, lalu nama mempelai tampil. Hasilnya terasa seperti kamera masuk melewati gerbang.

Pakai per klien lewat generator (*Foto, Musik & Video* → *Adegan 2.5D*), atau simpan sekali di `media/scene/`
lalu isi kolomnya dengan `../../media/scene/nama-file.webp` untuk semua klien bertema sama.

Kalau generator gambar AI tidak bisa membuat PNG transparan, minta bagian tengah bingkai diisi **hijau polos (#00FF00)**,
lalu buang warnanya dengan ffmpeg:

```
ffmpeg -i bingkai.png -vf "colorkey=0x00FF00:0.3:0.1,scale=1080:1920" -c:v libwebp -lossless 0 -q:v 85 scene-fg.webp
```

### 4b. Video pembuka

Ini fitur seperti undangan "3D" yang sedang viral: setelah *Buka Undangan*, video sinematik diputar
(misalnya gapura keraton, pendopo, atau taman), lalu nama mempelai muncul di atasnya.

**Spesifikasi video:**
- Vertikal 9:16 (720×1280 sudah cukup tajam di HP), durasi 8–20 detik, **tanpa suara** (musik latar tetap dari MP3).
- Format MP4 (H.264). Usahakan **di bawah 5 MB** agar cepat dimuat lewat data seluler.
- Bagian tengah-bawah video sebaiknya tidak terlalu ramai, karena nama mempelai tampil di sana.

**Mengecilkan video dengan ffmpeg** (gratis):

```
ffmpeg -i video-asli.mp4 -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30" -c:v libx264 -crf 27 -preset slow -an -movflags +faststart opening.mp4
```

Naikkan `-crf` (misalnya 30) kalau file masih terlalu besar.

**Dua cara memakai video:**
1. **Per klien:** di generator, bagian *Foto, Musik & Video* → *Video pembuka* → *Pilih file*. Video ikut masuk ZIP sebagai `opening.mp4`.
2. **Satu video untuk banyak klien (lebih hemat):** simpan video tema di `media/intro/`, misalnya
   `media/intro/jawa-gapura.mp4`, lalu push. Di generator, isi *Video pembuka* dengan `../../media/intro/jawa-gapura.mp4`.

**Sumber video:**
- Buat sendiri dengan tool video AI (image-to-video), Canva, After Effects, atau Blender.
- Beli dari situs stok dengan lisensi yang mengizinkan pemakaian komersial.
- Jangan mengambil video dari undangan vendor lain, karena itu karya berhak cipta mereka.

Kalau video pembuka diisi, animasi intro tema (gebyok/gunungan/siger) otomatis tidak dipakai,
kecuali dipilih manual di *Animasi saat buka undangan*.

---

## 5. Perawatan

| Tugas | Caranya |
|---|---|
| Ganti harga / WA di katalog | Edit `catalog-config.js` |
| Revisi data klien | Generator → Buka config.js → download config.js → Commit dan Push |
| Hapus undangan klien kedaluwarsa | Hapus folder `klien/<slug>/` → Commit dan Push (tab Sheet tetap ada sebagai arsip) |
| Sembunyikan ucapan | Hilangkan centang kolom **Tampilkan** di Sheet |
| Ganti URL Apps Script | Isi URL baru di generator, lalu download config.js tiap klien yang aktif |
| Perbarui engine/tema | Edit file di `engine/` atau `themes/`, lalu naikkan versi `?v=` di `engine/page-template.js` dan `VERSION` di `engine/invitation.js` agar cache browser diperbarui |
| Tambah tema ke-8 | Tambah entri di `engine/themes.js` + file `themes/8-nama.css`, lalu jalankan `node tools/build-demos.js` |
| Buat ulang demo | `node tools/build-demos.js` (set `BASE_URL=https://…` untuk og:image) |

### Ukuran & performa
- Foto WebP hasil generator berukuran 60–250 KB per foto.
- Musik: sebaiknya MP3 96–128 kbps, di bawah 3 MB.
- Video sebaiknya di YouTube. File MP4 besar akan memperlambat undangan dan memenuhi kuota repo GitHub (1 GB).

### Batasan yang perlu diketahui
- GitHub Pages bersifat publik: siapa pun yang tahu URL bisa membuka undangan. `noindex` sudah dipasang agar tidak muncul di Google.
- Kuota Apps Script gratis (sekitar 20.000 request/hari) jauh lebih dari cukup untuk undangan.
- Ucapan tampil "hampir real-time" (diperbarui setiap 30 detik). Ucapan milik tamu sendiri langsung muncul setelah dikirim.

---

## 6. Uji lokal (opsional)

`generator.html` bisa dibuka langsung. Untuk menguji undangan seperti di internet:

```powershell
python -m http.server 5500
```

Lalu buka `http://localhost:5500/`.

---

## 7. Checklist kebutuhan

- [x] Form RSVP: nama, hadir/tidak, jumlah tamu, ucapan
- [x] Sinkron ke Google Sheets, satu baris baru per kiriman, mudah di-export
- [x] Ucapan tampil otomatis di bawah RSVP (nama + pesan), diperbarui berkala
- [x] Countdown hari, jam, menit, detik
- [x] Alamat bisa diklik dan membuka Google Maps
- [x] Tanggal & waktu bisa diklik dan membuka Google Calendar (judul, tanggal, waktu, lokasi, deskripsi)
- [x] Placeholder `XXX` untuk data mempelai, orang tua, alamat, dan tanggal, mudah diganti lewat generator
- [x] Bagian hadiah "Wanna give us some gifts?" dengan rekening & alamat kado
- [x] Cover, mempelai, countdown, acara, peta, RSVP, ucapan, hadiah, penutup
- [x] Mobile-first, responsif, smooth scroll, animasi halus, tombol musik melayang
- [x] 100% statis, hosting gratis di GitHub Pages, satu repo untuk semua klien
- [x] Generator lokal: tanpa login, tanpa coding, keluaran ZIP siap pakai
- [x] Katalog 7 demo + paket + pemesanan via WhatsApp
