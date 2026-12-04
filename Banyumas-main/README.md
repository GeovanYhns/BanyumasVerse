# Ngapak Bae: Jelajah Banyumas dari Lereng Slamet sampai Serayu

Website eksplorasi wisata, kuliner, dan budaya Kabupaten Banyumas untuk kompetisi **Jelajah Nusantara Digital: Wisata dan Budaya Daerahku**.

## Daerah yang Diangkat

Karya ini mengangkat Kabupaten Banyumas, Jawa Tengah. Pengunjung mengikuti perjalanan dari lereng Gunung Slamet di Baturraden, melalui Purwokerto dan sentra kuliner Sokaraja, hingga kawasan Kota Lama Banyumas di tepi Sungai Serayu. Sepanjang perjalanan, pengunjung dapat mengenal kesenian Ebeg, mendengar cerita di balik sroto Sokaraja, dan berlatih kosakata khas dialek Ngapak.

## Fitur & Halaman Utama

1. **Beranda (`/`):** *Storytelling* geografis hulu ke hilir (*Lereng Gunung Slamet → Purwokerto → Sokaraja → Sungai Serayu & Kota Lama Banyumas*) dan tiga pintu masuk eksplorasi.
2. **Budaya (`/budaya`):** Katalog 8 warisan budaya Banyumas (Dialek Ngapak, Ebeg, Lengger Banyumasan, Calung, Wayang Gagrak, Begalan, Batik Banyumasan, Sejarah Kota Lama) lengkap dengan modal ulasan filosofis.
3. **Kuliner (`/kuliner`):** Katalog 6 kuliner khas (Tempe Mendoan, Sroto Sokaraja, Getuk Goreng, Nopia & Mino, Keripik Tempe, Dawet Ayu) beserta rekomendasi sentra legendaris dan integrasi *Itinerary Planner*.
4. **Wisata & Peta Interaktif (`/wisata`):** Peta interaktif Leaflet + OpenStreetMap dengan pin kategori, filter instan, dan proteksi anti-*scroll trap* di perangkat ponsel.
5. **Itinerary Planner (`/itinerary`):** Penyusun rencana perjalanan 1–3 hari dengan persistensi `localStorage`, fitur salin ringkasan, dan ekspor ramah cetak (PDF).
6. **Kamus Ngapak (`/kamus`):** Pencarian kosakata Ngapak ↔ Indonesia seketika dan mini-game interaktif *Tebak Arti Kata*.
7. **Kuis Budaya (`/kuis`):** Kuis pilihan ganda 10 soal dengan umpan balik langsung dan predikat budaya lokal.
8. **Referensi & Kredit (`/referensi`):** Daftar sumber pustaka resmi, atribusi lisensi aset foto, pustaka kode, dan pernyataan transparansi AI.

## Stack Teknologi

- **Framework:** Astro v5 (Static Site Generation)
- **Styling:** Tailwind CSS v4 dengan design token kustom (`DESIGN.md`)
- **Peta Interaktif:** Leaflet + OpenStreetMap (tanpa API key)
- **Animasi & Scroll:** GSAP + ScrollTrigger (judul per kata), Motion (animasi masuk & *hover/press*), serta Lenis (*smooth scroll*)
- **Data:** JSON terstruktur (`src/data/`) + `localStorage` sisi klien

## Cara Menjalankan secara Lokal

Gunakan Node.js 22 dengan npm 10 atau lebih baru. Dari direktori yang memuat `package.json`, jalankan perintah berikut.

```bash
npm ci
npm run dev
```

Buka alamat yang ditampilkan di terminal (biasanya `http://localhost:4321`). Untuk melihat hasil produksi secara lokal, hentikan server dengan Ctrl+C, lalu jalankan kedua perintah berikut.

```bash
npm run build
npm run preview
```

## Daftar Sumber Aset

Tabel ini merangkum kredit yang tercatat dalam katalog proyek. Rincian per gambar terdapat pada kolom `imageCredit` di [data budaya](src/data/budaya.json), [data kuliner](src/data/kuliner.json), dan [data wisata](src/data/wisata.json). Situs juga menampilkannya di halaman `/referensi`.

| Aset | Sumber tercatat | Lisensi atau keterangan |
| --- | --- | --- |
| Gambar Ebeg, Lengger, Calung, Wayang Kulit Gagrak Banyumasan, Batik Banyumasan, dan sejarah Kota Lama | Wikimedia Commons | CC BY-SA 4.0 |
| Ilustrasi Bahasa Banyumasan dan Begalan | Ngapak Bae | Ilustrasi editorial yang dibuat dengan bantuan AI |
| Gambar Tempe Mendoan dan Dawet Ayu | Wikimedia Commons | CC BY-SA 4.0 |
| Gambar Sroto Sokaraja dan Getuk Goreng Sokaraja | Wikimedia Commons | CC BY-SA 3.0 |
| Gambar Nopia dan Mino | Wikimedia Commons | CC BY 4.0 |
| Gambar Keripik Tempe Purwokerto | Wikimedia Commons | CC0 |
| Gambar Lokawisata Baturraden, Kebun Raya Baturraden, Telaga Sunyi, Curug Gomblang, Menara Pandang Teratai, dan Kawasan Kota Lama | Wikimedia Commons | CC BY-SA 4.0 |
| Gambar Curug Cipendok pada katalog wisata | Wikimedia Commons | CC BY-SA 3.0 |
| Gambar Museum BRI Purwokerto pada katalog wisata | Wikimedia Commons | Domain publik |
| Peta dasar pada halaman wisata | [Kontributor OpenStreetMap](https://www.openstreetmap.org/copyright) | Data peta berlisensi ODbL |
| Huruf untuk judul dan teks | Google Fonts | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) dan [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) |

Katalog mencatat sumber dan lisensi gambar Wikimedia secara umum. Nama pembuat dan tautan berkas asli belum tercantum. Asal maskot Si Banyu, favicon, gambar pembuka Purwokerto, dan gambar perjalanan di [folder aset](public/) juga belum terdokumentasi.

## Pernyataan Penggunaan AI (Pasal 4.2)

Tim menggunakan alat kecerdasan buatan (AI) untuk pekerjaan berikut.

- Penyusunan kerangka perencanaan teknis (`PRODUCT.md`, `DESIGN.md`, `Docs/PRD.md`, dan `tasks/`).
- Bantuan penulisan struktur awal komponen Astro, konfigurasi Tailwind CSS, serta validasi skema JSON.
- Pembuatan ilustrasi editorial untuk entri Bahasa Banyumasan dan Begalan.
- Penyuntingan bahasa dan penyusunan dokumentasi README.

Seluruh kurasi konten budaya, desain antarmuka, dan logika aplikasi telah ditinjau, disesuaikan, serta dapat dijelaskan sepenuhnya oleh pengembang.
