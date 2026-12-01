# Planning Website Lomba Web Development: BanyumasLoka

**Event:** Festival Teknologi Jawa Tengah — Lomba Web Development (Himatif UMPKU / Permikomnas Jateng)  
**Tema Lomba:** *"Jelajah Nusantara Digital: Wisata dan Budaya Daerahku"*  
**Daerah yang Diangkat:** Kabupaten Banyumas, Jawa Tengah  
**Batas Pengumpulan & Deploy:** 1 Desember 2026, pukul 23.59 WIB  

---

## 1. Konsep & Identitas Website

- **Nama Website:** **BanyumasLoka** *(alternatif: DolanBanyumas)*
- **Tagline:** *"Jelajah Alam Lereng Slamet, Hangatnya Budaya Ngapak."*
- **Angle Storytelling (Bobot 20%):**
  Mengangkat karakter masyarakat Banyumas yang **Cablaka** (apa adanya, hangat, egaliter) dan semangat **Satria**. Website dirancang bukan sekadar daftar tempat wisata, melainkan panduan pengalaman perjalanan 1–3 hari yang memadukan alam, kesenian tradisi, dan kuliner khas Banyumas.
- **Konsep Visual & UI/UX (Bobot 30%):**
  - **Primary Color:** Hijau Hutan Lereng Slamet (`#1B4332`)
  - **Accent Color:** Emas/Sogan Batik (`#D4A373`)
  - **Background:** Krem Hangat (`#FAF7F2`)
  - **Text Color:** Charcoal (`#1F2937`)
  - **Tipografi:** `Plus Jakarta Sans` / `Playfair Display` (Heading) + `Inter` (Body)
  - **Ornamen:** Aksen motif Batik Banyumas (seperti motif *Lumbon* atau *Jonasan*) sebagai pemisah seksi atau latar belakang halus.

---

## 2. Struktur Halaman (Sitemap)

Sesuai **Pasal 4.1 Syarat Wajib**:

1. **Beranda (`/`):**
   - Hero section dengan visual ikonik Banyumas (Baturraden/Gunung Slamet) + CTA *"Mulai Jelajah"* dan *"Susun Itinerary"*.
   - Pengenalan singkat Kabupaten Banyumas dan tujuan website.
   - Ringkasan 3 pilar utama: Wisata Alam, Budaya & Kesenian, serta Kuliner Khas.
2. **Eksplorasi Wisata & Budaya (`#jelajah`):**
   - Fitur **Filter Kategori** (*Semua*, *Wisata Alam*, *Budaya & Tradisi*, *Kuliner*) dan **Pencarian**.
   - Kartu destinasi/budaya berisi gambar, deskripsi singkat, lokasi, fakta unik, tombol **"Lihat Detail"** (modal/drawer), dan tombol **"+ Tambah ke Itinerary"**.
3. **Penyusun Itinerary 1–3 Hari (`#itinerary`):** *(Fitur Interaktif 1)*
   - Pengunjung memilih durasi perjalanan (1, 2, atau 3 hari).
   - Menambahkan/menghapus destinasi dan kuliner ke dalam jadwal harian (tersimpan di `localStorage`).
   - Menampilkan ringkasan rencana perjalanan yang siap dipakai saat berkunjung ke Banyumas.
4. **Pojok Budaya & Kuis Ngapak (`#budaya`):** *(Fitur Interaktif 2)*
   - Pengenalan singkat kesenian dan filosofi lokal Banyumas.
   - **Kuis Mini / Kamus Interaktif Bahasa Ngapak** (contoh kosakata: *inyong, rika, madang, kepenak, cablaka*) dengan umpan balik skor langsung.
5. **Halaman Referensi & Kredit (`#kredit` / `/kredit`):** *(Wajib)*
   - Daftar lengkap sumber teks, kredit fotografer/lisensi gambar (Creative Commons / Wikimedia Commons / Unsplash / dokumentasi pribadi), serta daftar library/aset yang digunakan.

---

## 3. Kurasi Konten Banyumas (Minimal 3, Target 6–9 Item)

| Kategori | Nama Konten | Poin Cerita / Informasi |
| :--- | :--- | :--- |
| **Wisata Alam** | **Lokawisata Baturraden** | Ikon wisata lereng Gunung Slamet, pemandian air panas, udara sejuk, dan cerita rakyat Baturraden. |
| **Wisata Alam** | **Curug Jenggala / Telaga Sunyi** | Air terjun di kawasan Kalipagu dengan panorama hutan pinus dan air jernih pegunungan. |
| **Wisata Alam** | **Bukit Tranggulasih** | Destinasi *sunrise* dan panorama kota Purwokerto dari ketinggian. |
| **Budaya & Seni** | **Ebeg & Calung Banyumasan** | Kesenian kuda lumping khas Banyumas yang diiringi musik bambu calung yang dinamis. |
| **Budaya & Seni** | **Batik Banyumas** | Ragam motif khas pedalaman/pesisiran bernuansa sogan gelap dengan nilai kesederhanaan. |
| **Kuliner Khas** | **Tempe Mendoan** | Kuliner ikonik Banyumas dengan filosofi *"mendo-mendo"* (digoreng setengah matang) dan disajikan hangat. |
| **Kuliner Khas** | **Soto Sokaraja** | Soto khas dengan ketupat, kerupuk cantir, dan siraman sambal kacang yang gurih manis. |

---

## 4. Rekomendasi Tech Stack

Dipilih agar cepat dikembangkan dalam sprint ~31 jam, ringan, dan mudah di-deploy:
- **Frontend:** React + Vite *(atau HTML/CSS/Vanilla JS jika ingin tanpa build step)*
- **Styling:** Tailwind CSS (mempercepat layout responsif di ponsel & desktop)
- **Ikon:** Lucide Icons (`lucide-react`)
- **Penyimpanan State Itinerary:** `localStorage` (tanpa perlu setup database/backend)
- **Peta Interaktif (Opsional):** Leaflet.js (gratis, tanpa API key)
- **Hosting / Deploy:** Vercel, Netlify, atau GitHub Pages

---

## 5. Pembagian Tugas Tim & Timeline Eksekusi

### Pembagian Peran (Tim 2–3 Orang)
- **Anggota 1 (UI/UX & Layout):** Setup repository GitHub, struktur layout, styling responsif, Hero section, dan Halaman Referensi/Kredit.
- **Anggota 2 (Fitur Interaktif & Logic):** Logika filter/pencarian destinasi, Penyusun Itinerary (`localStorage`), dan Kuis/Kamus Bahasa Ngapak.
- **Anggota 3 (Konten, Riset & QA):** Menulis deskripsi orisinal, mencari gambar berlisensi bebas + mencatat tautan sumbernya, menyusun `README.md`, serta menguji responsivitas di ponsel dan desktop.

### Timeline Sprint (30 Nov – 1 Des 2026)

| Waktu | Target Pekerjaan |
| :--- | :--- |
| **30 Nov (17.00 – 22.00 WIB)** | Inisialisasi repo GitHub, setup project, kumpulkan teks & gambar berlisensi + catat sumbernya. Bangun kerangka Beranda & Grid Konten. *(Lakukan commit berkala)* |
| **1 Des (08.00 – 14.00 WIB)** | Implementasi fitur interaktif (Filter/Pencarian, Itinerary Builder, Kuis Ngapak) dan Halaman Referensi/Kredit. |
| **1 Des (14.00 – 18.00 WIB)** | Polish UI/UX (konsistensi spacing, kontras warna, animasi ringan, cek tampilan mobile & desktop). |
| **1 Des (19.00 – 21.30 WIB)** | Lengkapi `README.md` (struktur proyek, cara menjalankan, daftar library, dan keterangan penggunaan AI), lalu deploy ke Vercel/Netlify. |
| **1 Des (21.30 – 23.00 WIB)** | Pengujian akhir semua fitur & link deploy, lalu **submit formulir pengumpulan panitia** sebelum pukul 23.59 WIB. |

---

## 6. Checklist Kepatuhan Aturan & Persiapan Penilaian

- [ ] **Riwayat Commit GitHub:** Pengembangan kode utama dilakukan pada rentang waktu lomba dan tercatat jelas di riwayat commit repository.
- [ ] **Penggunaan AI & Library di `README.md`:** Dicantumkan secara transparan; seluruh anggota tim memahami alur kode untuk sesi **Demo (5 menit) & Tanya Jawab (5 menit)** bersama dewan juri.
- [ ] **Hak Cipta Konten:** Seluruh teks ditulis ulang secara orisinal dan gambar menggunakan lisensi yang memperbolehkan penggunaan (Creative Commons / Wikimedia / Unsplash / Pexels / dokumentasi pribadi) dengan kredit jelas di halaman Referensi.
- [ ] **Responsivitas & Kualitas Kode:** Tidak ada teks terpotong, gambar pecah, atau error di console saat dibuka di layar HP maupun desktop.
- [ ] **Link Deploy Publik:** Aktif dan dapat diakses publik mulai 3 Desember 2026 hingga pengumuman pemenang.


