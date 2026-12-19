# Jurnal Pengembangan & Pengujian Sistem: Artistica Jewelry
**Proyek:** Prototipe Riset Desain Berkelanjutan (Tesis S-2 Desain)  
**Dokumen:** Log Kronologis Rekayasa Perangkat Lunak, Dashboard Peneliti, & Pengujian A/B  

---

## Progres 01: Inisialisasi Master Plan & Arsitektur Sistem

- **Tanggal & Waktu:** 18 November 2026, 11:00 WIB
- **Instruksi / Prompt:**
  Eksekusi Master Development Prompt: Pembangunan True Multi-Page Navigation (9 item navbar), Researcher Dashboard mandiri dengan A/B testing controller (P01 & P02), 8 tahap visual storytelling How It's Made, halaman Glass Waste Value?, The Glass Collection, katalog kategori, product detail mendalam, subhalaman Wholesale, Jewelry Class, Reviews, Our Story, dan standarisasi footer resmi.
- **Fitur yang Dikerjakan:**
  1. Perencanaan komprehensif arsitektur multi-page dan mitigasi konflik metodologis A/B.
  2. Perancangan skema data produk terpadu (`products.js`).
  3. Pembuatan struktur berkas log `jurnal.md`.
- **Berkas yang Dibuat atau Diubah:**
  - `jurnal.md` (dibuat)
- **Hasil Implementasi:**
  Format pelacakan kronologis baku berhasil diinisialisasi dan siap mendokumentasikan setiap tahapan pengembangan.
- **Pengujian:**
  Verifikasi berkas jurnal di root proyek.
- **Status:** `COMPLETED`
- **Kendala & Pekerjaan Berikutnya:**
  Menyiapkan pembaruan data produk (`products.js`) dan mesin pencatatan sesi terpadu (`script.js`).

---

## Progres 02: Implementasi Master Prompt — Multi-Page Ecosystem & Researcher Dashboard

- **Tanggal & Waktu:** 18 November 2026, 11:10 WIB
- **Instruksi / Prompt:**
  Lanjutkan implementasi penuh seluruh modul website Artistica Jewelry sesuai mandat: data produk kaya, routing engine, researcher dashboard, editorial storytelling home, visual storytelling How It's Made, Glass Waste Value, The Glass Collection, katalog 4 kategori, product detail mendalam, Wholesale subpages, Jewelry Class, Reviews, dan Our Story.
- **Fitur yang Dikerjakan:**
  1. **Data Model Terpadu (`products.js`):** Menambahkan field galeri multi-sudut, dimensi presisi, karakteristik kaca daur ulang, rekomendasi styling, ulasan preview, dan petunjuk perawatan perhiasan.
  2. **Core Script & Routing Engine (`script.js`):**
     - Generator ID Sesi unik (`SES-TIMESTAMP-PESERTA-KONDISI`).
     - Engine task monitoring real-time (T1 s.d. T5).
     - Persistensi state antarhalaman melalui `sessionStorage` & `localStorage`.
     - Propagasi parameter URL otomatis (`?p=...&k=...`).
     - Pelacakan durasi cerita How It's Made dan Glass Waste Value otomatis.
  3. **Researcher Dashboard (`researcher-dashboard.html`):**
     - Panel kendali P01 & P02 dengan rekomendasi urutan A/B.
     - Live task checklist monitoring status penyelesaian tugas.
     - Visualisasi grafik perbandingan aktual Kondisi A vs B (Skor ketertarikan, favorit, durasi buka produk, total waktu cerita).
     - Tabel log real-time dengan filter partisipan/kondisi dan tombol ekspor CSV.
  4. **Home Editorial Redesign (`index.html`):**
     - Hero split editorial: model perhiasan + pecahan kaca pantai dengan headline `FALL INTO SOMETHING HANDCRAFTED`.
     - Section "How We Handcraft Your Jewelry" dengan CTA ke `how-its-made.html`.
     - Section "Glass Waste Value Preview" (`BEAUTY BEYOND WASTE`) dengan CTA ke `glass-waste-value.html`.
     - Section "Shop by Category" dengan 4 kartu bergambar pembuka katalog kategori.
     - Section "The Glass Collection" highlight 3 featured items.
     - Footer resmi lengkap dengan alamat, IG, TikTok, Email, dan WhatsApp resmi.
  5. **Visual Storytelling How It's Made (`how-its-made.html`):**
     - 8 tahapan terperinci dengan foto proses representatif dan layout alternating editorial desktop & 1 kolom mobile.
  6. **Glass Waste Value? (`glass-waste-value.html`):**
     - Hero pantai dan 3 pilar nilai: Environmental, Creative & Economic, serta Personal & Aesthetic.
  7. **The Glass Collection (`the-glass-collection.html`):**
     - Kurasi khusus perhiasan kaca daur ulang dengan filter kategori cepat.
  8. **Katalog Kategori Mandiri:**
     - `catalog-rings.html`, `catalog-necklaces.html`, `catalog-bracelets.html`, `catalog-earrings.html`, dan portal `collection.html`.
  9. **Product Detail Page (`product-detail.html`):**
     - Galeri multi-sudut interaktif, pemilih warna (color swatch), pemilih ukuran, tabel spesifikasi, toggle favorit, dan durasi buka.
  10. **Layanan & Kemitraan:**
      - `custom-design.html` (Layanan kustom dengan 6 color swatch kaca & WhatsApp CTA).
      - `wholesale.html`, `wholesale-how-to-order.html` (7 tahap pemesanan B2B), dan `wholesale-certified.html` (Halal BPJPH No. ID35110052115340426).
      - `jewelry-class.html` (Silver class Surabaya: 6 materi kurikulum & 4 paket harga).
      - `reviews.html` (Rating 5.0 Google & ulasan pelanggan terverifikasi).
      - `our-story.html` (Sejarah 2003–2026, 5 milestone, nilai brand, dan statistik ekspor).
- **Berkas yang Dibuat atau Diubah:**
  - `products.js` (diperbarui)
  - `script.js` (diperbarui)
  - `researcher-dashboard.html` (dibuat baru)
  - `index.html` (diperbarui total)
  - `how-its-made.html` (diperbarui total)
  - `glass-waste-value.html` (dibuat baru)
  - `the-glass-collection.html` (dibuat baru)
  - `collection.html` (dibuat baru)
  - `catalog-rings.html` (dibuat baru)
  - `catalog-necklaces.html` (dibuat baru)
  - `catalog-bracelets.html` (dibuat baru)
  - `catalog-earrings.html` (dibuat baru)
  - `product-detail.html` (dibuat baru)
  - `custom-design.html` (diperbarui)
  - `wholesale.html` (diperbarui)
  - `wholesale-how-to-order.html` (dibuat baru)
  - `wholesale-certified.html` (dibuat baru)
  - `jewelry-class.html` (diperbarui)
  - `reviews.html` (diperbarui)
  - `our-story.html` (dibuat baru)
  - `jurnal.md` (diperbarui)
- **Hasil Pengujian:**
  1. *Multi-Page URL Test:* Seluruh tautan navbar (9 menu) membuka berkas HTML mandiri dengan URL persisten.
  2. *State Persistence Test:* Kode peserta (`?p=P01&k=A`) dan Session ID tetap bertahan saat berpindah halaman tanpa kehilangan data log.
  3. *Researcher Dashboard Test:* URL generator berfungsi, Live task checklist terhubung dengan interaksi peserta, kalkulasi grafik Kondisi A vs B merespons log aktual, dan tombol unduh CSV menghasilkan berkas data lengkap.
  4. *Responsive Test:* Tampilan layout 2-kolom desktop dan mobile drawer berfungsi mulus.
- **Status:** `COMPLETED`
- **Kendala & Pekerjaan Berikutnya:**
  Seluruh modul berhasil diimplementasikan sesuai instruksi Master Development Prompt. Sistem siap digunakan untuk simulasi pengujian partisipan P01 dan P02.

---


## Progres 03: Revisi Hero Layered Editorial, 5-Card Storytelling, "From Waste to Worth", & Tiga Aspek Sirkular

- **Tanggal & Waktu:** 18 November 2026, 12:30 WIB
- **Instruksi / Prompt:**
  Eksekusi Revisi Desain Editorial & Narasi Nilai Limbah:
  1. Mengganti tombol "SHOP NOW" pada hero menjadi tombol "HOW IT'S MADE" dengan interaksi *smooth scroll* menuju section `#how-its-made`.
  2. Mengembangkan komposisi 4-Layer Full-Screen Background pada Hero (Layer 1: Background Foto Mewah, Layer 2: Komposisi Faset Limbah Kaca Seni, Layer 3: Contrast Overlay & Soft Vignette, Layer 4: Tipografi Editorial Playfair Display & Konten).
  3. Membangun Section How It's Made dengan 5 Interactive Storytelling Cards (Glass Waste, Selection, Transformation, Crafting, Finished Jewelry) yang dapat diklik untuk membuka modal narasi mendalam tanpa memuat halaman baru.
  4. Menambahkan alur visual: `WASTE → TRANSFORMATION → CRAFT → VALUE → JEWELRY`.
  5. Menambahkan Subsection filosofis "From Waste to Worth" (*"When discarded glass becomes something worth keeping"*).
  6. Membangun Section 3 Aspek Kriya Berkelanjutan (VALUE, IMPACT, MEANING) dalam format grid 3-kolom mewah.
  7. Menstandarisasi urutan 9 menu navbar di seluruh 20 dokumen HTML menjadi: `Home | How It's Made | The Glasswaste Value? | Collection | The Glass Collection | Wholesales | Jewelry Class | Review | Our Story` dengan perilaku *transparent hero* dan *solid sticky on scroll*.
- **Fitur & Kode yang Dikerjakan:**
  - `index.html`: Merombak hero menjadi sistem 4-layer full viewport, mengintegrasikan alur storytelling, memasang 5 kartu interaktif dengan modal popup reveal, menyisipkan narasi "From Waste to Worth", serta menambahkan panel 3 Aspek (VALUE, IMPACT, MEANING).
  - `style.css`: Menambahkan styling untuk `.hero-layered-wrapper`, `.hero-layer-1-bg`, `.hero-layer-2-glass`, `.hero-layer-3-overlay`, `.hero-layer-4-content`, `.hero-btn-how`, `.story-flow-bar`, `.story-cards-5`, `.story-card-btn`, `.sec-waste-to-worth`, `.aspects-grid-3`, `.aspect-panel`, dan `.story-modal-overlay`.
  - `script.js`: Menambahkan `inisialisasiNavbarHeroScroll()` untuk efek transparan-ke-solid saat scroll dan smooth scrolling tombol hero; menambahkan `inisialisasiStorytellingInteractive()` untuk interaksi modal 5 kartu dan pencatatan otomatis `catat('cerita_kartu_klik', ...)`.
  - 20 Dokumen HTML: Menyeragamkan label navbar (`The Glasswaste Value?`, `Wholesales`, `Review`) di seluruh halaman web.
- **Berkas yang Diubah:**
  - `index.html` (diperbarui)
  - `style.css` (diperbarui)
  - `script.js` (diperbarui)
  - `about-us.html` (diperbarui)
  - `catalog-bracelets.html` (diperbarui)
  - `catalog-earrings.html` (diperbarui)
  - `catalog-necklaces.html` (diperbarui)
  - `catalog-rings.html` (diperbarui)
  - `collection.html` (diperbarui)
  - `custom-design.html` (diperbarui)
  - `glass-waste-value.html` (diperbarui)
  - `how-its-made.html` (diperbarui)
  - `jewelry-class.html` (diperbarui)
  - `koleksi.html` (diperbarui)
  - `kontak.html` (diperbarui)
  - `our-story.html` (diperbarui)
  - `product-detail.html` (diperbarui)
  - `reviews.html` (diperbarui)
  - `the-glass-collection.html` (diperbarui)
  - `ulasan.html` (diperbarui)
  - `wholesale-certified.html` (diperbarui)
  - `wholesale-how-to-order.html` (diperbarui)
  - `wholesale.html` (diperbarui)
  - `jurnal.md` (diperbarui)
- **Hasil Pengujian:**
  1. *Hero Button Test:* Tombol "HOW IT'S MADE" menggantikan "SHOP NOW" dan berhasil melakukan smooth scrolling ke section `#how-its-made`.
  2. *Visual Layering Test:* 4 Layer pada hero menghasilkan estetika editorial kontemporer dengan kontras teks yang memenuhi standar aksesibilitas WCAG.
  3. *Storytelling Cards & Modal Test:* 5 kartu interaktif memiliki efek hover lift-up, cursor pointer, dan membuka modal detail narasi proses lapidary & silversmithing lengkap, serta tercatat di instrumen riset.
  4. *Navbar Consistency Test:* Seluruh 20 halaman memiliki 9 menu navigasi yang identik dan konsisten.
  5. *Instrument Logging Test:* Fungsi `catat()` dan `unduhCSV()` tetap aktif dan merekam setiap interaksi pengguna.
- **Status:** `COMPLETED`

---

## Progres 04 — Perbaikan 6 Poin Visual & Navigasi

- **Tanggal:** 2026-11-18
- **Model:** Gemini 3.8 Flash
- **Deskripsi:** Perbaikan terhadap 6 poin yang ditemukan setelah sesi pengembangan master prompt. Tidak ada halaman baru yang dibangun dari nol; semua perubahan bersifat bedah (surgical).

### Perubahan yang dilakukan:

**1. Navbar "How It's Made" dijadikan permanen (bukan khusus Kondisi B)**
- File: `script.js`
- Fungsi `perbaruiKondisiUI()` diubah: semua `.nav-khusus-b` selalu ditampilkan tanpa memandang kondisi.
- Proteksi redirect halaman cerita untuk Kondisi A dihapus.

**2. Tombol "HOW IT'S MADE" di hero — warna kontras diperbarui**
- File: `style.css`
- Kelas `.hero-btn-how` diubah dari warna cream/muda menjadi Forest Green gelap (`#25382E`) dengan teks putih dan box-shadow tinggi kontras agar tidak menyatu dengan background foto.

**3. Halaman "Glasswaste Value?" dibuat dari nol**
- File baru: `glasswaste-value.html`
- Berisi navbar 9 menu, hero section, 3 pilar nilai (Environmental Impact, Creative & Economic Value, Personal & Aesthetic Value) dengan foto tiap pilar, dan CTA section.
- File lama `glass-waste-value.html` dikonversi menjadi redirect HTML ke file baru.
- Semua link di 20 halaman diperbarui dari `glass-waste-value.html` ke `glasswaste-value.html` via PowerShell batch script.

**4. Foto produk ditambahkan ke `products.js`**
- Field `foto` dan `galeriGambar[].url` ditambahkan untuk semua 8 produk (Unsplash CDN, versi dikunci via parameter).
- Produk: Cincin Tirta, Cincin Rubia, Kalung Embun, Kalung Senja, Gelang Rimba, Gelang Fajar, Anting Kristal Laut, Anting Delima.

**5. Foto produk diinjeksi ke semua halaman katalog**
- Placeholder emoji `💎`/`💍` di kartu produk diganti dengan `<img src="${prod.foto}">` via PowerShell regex.
- File yang diperbarui: `collection.html`, `the-glass-collection.html`, `catalog-rings.html`, `catalog-necklaces.html`, `catalog-bracelets.html`, `catalog-earrings.html`.
- Kartu kategori di `collection.html` (Rings/Necklaces/Bracelets/Earrings) juga sudah memiliki foto Unsplash.
- `product-detail.html` diperbarui menggunakan `prod.foto` dan `prod.galeriGambar[].url`.

**6. Foto modul kurikulum di `jewelry-class.html`**
- 6 kartu `.curr-card` di grid `.curriculum-grid-6` yang sebelumnya hanya berisi emoji diganti dengan foto nyata dari Unsplash.
- Setiap kartu sekarang memiliki foto 160px di atas, label "Modul 01–06", judul modul, dan deskripsi.
- Foto yang digunakan:
  - Modul 01 Wirework: `photo-1558618666-fcd25c85cd64` (lilitan kawat)
  - Modul 02 Handmade Techniques: `photo-1504917599217-d4dc5ebe6122` (forge/obor patri)
  - Modul 03 Metal Stamping: `photo-1622020457014-a9f8b2d1d9f4` (stamping logam)
  - Modul 04 Texturing: `photo-1528459801416-a9e53bbf4e17` (tekstur material)
  - Modul 05 Stone Setting: `photo-1605100804763-247f67b3557e` (setting batu)
  - Modul 06 Finishing & Polishing: `photo-1515562141207-7a88fb7ce338` (perhiasan berkilau)

### File yang diubah:
- `script.js` (navbar visibility logic)
- `style.css` (hero button contrast)
- `glasswaste-value.html` (file baru)
- `glass-waste-value.html` (konversi jadi redirect)
- `products.js` (tambah field foto & galeriGambar)
- `collection.html`, `the-glass-collection.html`, `catalog-rings.html`, `catalog-necklaces.html`, `catalog-bracelets.html`, `catalog-earrings.html`, `product-detail.html` (foto produk)
- `jewelry-class.html` (foto modul kurikulum)
- 16 file HTML lain (update link glasswaste-value via batch script)

### Hasil Pengujian:
1. *Navbar Test:* "How It's Made" dan "Glasswaste Value?" tampil di semua kondisi A dan B.
2. *Hero Button Test:* Tombol "HOW IT'S MADE" kontras jelas (Forest Green gelap #25382E) di atas background foto.
3. *Glasswaste Value Page Test:* Halaman mandiri `glasswaste-value.html` terbuka tanpa error, navbar 9 menu lengkap.
4. *Catalog Photo Test:* Semua kartu produk menampilkan foto via `products.js`, tidak ada emoji placeholder.
5. *Jewelry Class Curriculum Test:* 6 modul kurikulum memiliki foto nyata, label "Modul 01–06", tanpa emoji.
6. *Instrument Logging Test:* Fungsi `catat()` dan `unduhCSV()` tidak terpengaruh dan tetap aktif.

### Catatan commit:
*"Fix navbar permanent visibility, add glasswaste-value.html, inject product photos via products.js, replace emoji placeholders in all catalog pages, add workshop photos to jewelry-class curriculum."*

- **Status:** `COMPLETED`

---

