# Jurnal Prompt

Catat setiap prompt penting dan keputusan Anda atas rencana agen. Jurnal ini menunjukkan bahwa Anda yang mengarahkan agen, bukan sebaliknya, menjadi bahan untuk `REFLEKSI.md`, dan dinilai sebagai jejak proses (komponen A3).

Salin blok di bawah untuk setiap entri baru. Entri terbaru di atas.

**Pengakuan peran AI:** seluruh kode prototipe Artistica Jewelry ditulis oleh agen AI (Entri 1 sampai 4 dengan agen AI lain, nama alatnya tercatat di tiap entri; Entri 5 sampai 11 dengan Claude). Peran saya: merumuskan klaim riset dan desain eksperimen A/B, menguji hasil di browser, menemukan bug, menolak atau mengoreksi hasil yang salah, dan memutuskan apa yang boleh diubah.

---

### Entri 10

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai, agen dengan akses file dan browser uji)
- **Prompt:**

```
menu glasswaste valuenya jadikan satu di collection. Jadi di menu collection ada glasswaste value, trus glasswaste value ya ada isinya kayak sekarang.
-> (dikoreksi) glass collection yg seharusnya didalam collection. Jadi didalam collection itu ada section pencetan yg namanya glass collection, nah didalamnya itu ya produk2 glass collection itu sendiri
-> (dikoreksi lagi) glasswaste value? nya tetap di navbar, dan didalam collection itu baru ada yg glass collection
-> saya hendak ganti ukuran "glass collection" agar ukurannya sama kayak kotak yg rings dkk
```

- **Ringkasan rencana agen:** Awalnya agen mengusulkan sub-menu dropdown di bawah Collection, lalu membuat panel buka-tutup "The Glass Collection" di dalam `collection.html` berisi produk kaca dan filter, serta mengubah `the-glass-collection.html` menjadi redirect ke panel tersebut.
- **Keputusan saya:** koreksi
- **Alasan dan koreksi yang saya berikan:** Saya mengoreksi dua kali. Agen salah menempatkan menu. Menu Glasswaste Value? harus tetap di navbar, dan hanya Glass Collection yang pindah ke dalam Collection. Setelah itu saya minta ukuran panel Glass Collection disamakan dengan kartu kategori Rings, Necklaces, dan lainnya, dan saya hanya minta dituntun baris kodenya.
- **Hasil:** Navbar tinggal 8 menu. Glass Collection menjadi panel di halaman Collection. Link lama `the-glass-collection.html` tetap bekerja lewat redirect.
- **Hal yang disalahpahami agen:** Agen mengira Glasswaste Value? yang harus dipindah, padahal Glass Collection. Halaman sempat tampil tanpa gaya karena `style.css` gagal dimuat di sisi saya, jadi file CSS dikirim ulang dan saya cek lewat tab Network.
- **Catatan commit:** `Pindahkan Glass Collection ke dalam halaman Collection sebagai panel buka-tutup`

---

### Entri 9

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai)
- **Prompt:**

```
ini kenapa di setiap page tulisannya berbeda ya?
aku hanya perlu anda tuntun untuk line code yang perlu diubah saja
```

- **Ringkasan rencana agen:** Teks logo diseragamkan di 20 halaman HTML, lalu diganti dengan satu konstanta `MEREK` dan fungsi `terapkanMerek()` di `script.js` supaya teks logo dikontrol dari satu tempat.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** Mengedit 20 file satu per satu rawan salah dan tidak konsisten. Saya minta pengendalian terpusat lewat handler.
- **Hasil:** Teks logo identik di semua halaman dan cukup diubah di `MEREK`.
- **Hal yang disalahpahami agen:** Tidak ada yang signifikan.
- **Catatan commit:** `Kontrol teks logo dari satu konstanta MEREK di script.js`

---

### Entri 8

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai)
- **Prompt:**

```
aku diminta untuk membuat dua kondisi
```

- **Ringkasan rencana agen:** Halaman How It's Made diberi dua panel buka-tutup. Panel Limbah Kaca memuat timeline 8 tahap, dan panel Non Limbah Kaca memuat tiga kartu (Emas, Perak, Perunggu) dengan lima langkah masing-masing. Setiap pembukaan panel dicatat sebagai kejadian `how_its_made_expand`.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** Konten non-kaca dan isi How It's Made saya tentukan sendiri. Saya mengirim teks sendiri supaya isinya sesuai bisnis Artistica. Agen juga menyampaikan bahwa Kondisi A dan B belum benar-benar berbeda, karena How It's Made dan Glasswaste Value? tampil di kedua kondisi.
- **Hasil:** How It's Made punya dua jalur bahan dan pembukaan panel tercatat di log riset.
- **Hal yang disalahpahami agen:** Teks hero masih bernuansa khusus kaca, tidak cocok dengan jalur non-kaca. Ini belum saya putuskan untuk diubah.
- **Catatan commit:** `Pecah How It's Made menjadi dua expand: limbah kaca dan non limbah kaca`

---

### Entri 7

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai)
- **Prompt:**

```
oke sudah bener, tapi lognya kenapa tak bisa dihapus?
ini kenapa setiap aku klik "detail produk" nyambungnya selalu ke tempat yg ga sesuai, bahkan untuk setiap item
```

- **Ringkasan rencana agen:** Penyebab bug log: array `log` di memori sudah usang, sehingga sebuah tab menimpa log yang sudah dihapus tab lain. Perbaikannya membaca ulang log dari `localStorage` di dalam `catat()`. Penyebab bug detail produk: fungsi `perbaruiTautanNavigasi()` membuang parameter `?id=` saat menulis ulang link. Perbaikannya menggabungkan parameter lama dengan parameter sesi.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** Dua-duanya bug yang saya temukan sendiri saat menguji di browser: log yang sudah dihapus muncul lagi, dan semua tombol "detail produk" membuka produk yang sama.
- **Hasil:** Log bisa dihapus dan tetap terhapus. Setiap tombol detail produk membuka produk yang benar.
- **Hal yang disalahpahami agen:** Tidak ada.
- **Catatan commit:** `Perbaiki log yang muncul kembali setelah dihapus dan parameter id hilang di link detail produk`

---

### Entri 6

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai)
- **Prompt:**

```
Seharusnya kolom detail interaksi dihapus, dan diganti bisa ngerecord jumlah klik dan status tugas berhasil atau tidaknya. Buat kolomnya jumlah klik dan status tugas. Untuk waktunya ubah ke detik ya.
-> oke sudah benar. Namun untuk status tugas dihapus ajadeh
-> salah. gausah sentuh index lagi. untuk hapus live monitoring bagaimana? tuntun aku
```

- **Ringkasan rencana agen:** Kolom detail interaksi diganti Jumlah Klik (dihitung lewat listener klik) dan durasi dalam detik. Setelah revisi, kolom Status Tugas dan kartu Live Task Monitoring dihapus dari dashboard peneliti.
- **Keputusan saya:** koreksi
- **Alasan dan koreksi yang saya berikan:** Data yang saya butuhkan hanya jumlah klik dan waktu dalam detik, jadi Status Tugas dan Live Task Monitoring tidak perlu. Saya juga melarang agen mengubah `index.html` lagi setelah hasilnya salah, dan hanya minta dituntun.
- **Hasil:** Log dan tabel dashboard memakai kolom Waktu (WIB), Session ID, Peserta, Kondisi, Skenario, Halaman, Kejadian, Jumlah Klik, dan Durasi (detik).
- **Hal yang disalahpahami agen:** Agen sempat menganggap panel dashboard peneliti terpisah dari landing page, padahal di landing page memang ada panel peneliti di bagian paling bawah. Agen juga hampir merusak dashboard karena menghapus Live Task Monitoring tanpa menghapus baris JavaScript `labelLiveSession` yang bergantung padanya.
- **Catatan commit:** `Ganti detail interaksi dengan jumlah klik dan durasi detik, hapus Live Task Monitoring`

---

### Entri 5

- **Tanggal:** 19 November 2026
- **Alat:** Claude (claude.ai)
- **Prompt:**

```
perhatikan dengan seksama… terdapat bug, saat aku menggunakan sesi lain untuk skenario lain dengan user lain, kenapa tidak ke record? harusnya auto record kan. Harusnya, apabila sudah dipencet akhiri sesi, maka yasudah, untuk sesi itu sudah berakhir. Dan kalo mulai sesi baru ya mulai lagi dengan siapa saja yg memulai. UBAH ITU SAJA, JANGAN lainnya
```

- **Ringkasan rencana agen:** Agen menelusuri `script.js` dan menemukan bahwa data sesi per tab (`sessionStorage`) dan log bersama (`localStorage`) tidak sinkron antar tab. Perbaikan tahap pertama: log dibaca ulang sebelum setiap penulisan.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** Saya menyetujui dengan batasan ketat ("ubah itu saja"). Saya membatasi lingkup perubahan supaya fitur lain yang sudah benar tidak ikut berubah. Saya minta hanya file yang berubah dikirim, bukan seluruh proyek.
- **Hasil:** Sesi yang dijalankan di tab lain untuk peserta dan skenario berbeda kini tercatat di log.
- **Hal yang disalahpahami agen:** Beberapa skrip patch hanya sebagian berhasil, jadi agen memecahnya dan menjalankan ulang. Sinkronisasi akhir sesi lintas tab secara menyeluruh belum dikirim dan masih terbuka.
- **Catatan commit:** `Perbaiki pencatatan sesi lain yang tidak masuk ke log`

---

### Entri 4

- **Tanggal:** 18 November 2026
- **Alat:** Gemini 3.8 Flash
- **Prompt:**

```
Perbaikan 6 poin visual dan navigasi: (1) How It's Made jadi menu permanen, (2) kontras tombol hero, (3) halaman Glasswaste Value? mandiri, (4) foto produk di products.js, (5) foto produk di semua halaman katalog, (6) foto modul kurikulum di jewelry-class.
```

- **Ringkasan rencana agen:** Enam perbaikan bedah tanpa membangun halaman dari nol, kecuali `glasswaste-value.html`.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** Poin-poin ini saya temukan setelah menguji hasil Entri 3 di browser.
- **Hasil:** Navbar How It's Made dan Glasswaste Value? tampil di Kondisi A dan B. Tombol hero lebih kontras. Foto produk dan foto modul kelas muncul.
- **Hal yang disalahpahami agen:** Foto memakai tautan Unsplash. Di beberapa kondisi tautan tidak termuat, sehingga kartu produk tampil kosong dan saya harus mengganti URL di field `foto` pada `products.js`.
- **Catatan commit:** `Fix navbar permanent visibility, add glasswaste-value.html, inject product photos via products.js, replace emoji placeholders in all catalog pages, add workshop photos to jewelry-class curriculum.`

---

### Entri 3

- **Tanggal:** 18 November 2026
- **Alat:** (isi: Antigravity atau AI Studio, sesuai yang dipakai)
- **Prompt:**

```
Revisi desain editorial dan narasi nilai limbah: tombol hero "SHOP NOW" jadi "HOW IT'S MADE" dengan smooth scroll; hero 4 layer; section How It's Made dengan 5 kartu storytelling berisi modal; alur WASTE → TRANSFORMATION → CRAFT → VALUE → JEWELRY; subsection "From Waste to Worth"; tiga aspek VALUE, IMPACT, MEANING; urutan 9 menu navbar seragam di 20 halaman.
```

- **Ringkasan rencana agen:** Merombak hero menjadi komposisi 4 layer, menambah 5 kartu interaktif dengan modal narasi, menyeragamkan navbar 9 menu, dan menambah fungsi `inisialisasiNavbarHeroScroll()` serta `inisialisasiStorytellingInteractive()` di `script.js`.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** (isi sendiri: alasan kamu meminta revisi desain ini)
- **Hasil:** Hero berlapis, 5 kartu storytelling dengan modal, dan navbar yang konsisten di 20 halaman. Klik kartu tercatat dengan `catat('cerita_kartu_klik', ...)`.
- **Hal yang disalahpahami agen:** (isi sendiri bila ada)
- **Catatan commit:** `Revisi hero 4 layer, 5 kartu storytelling, From Waste to Worth, dan navbar 9 menu`

---

### Entri 2

- **Tanggal:** 18 November 2026
- **Alat:** (isi: Antigravity atau AI Studio, sesuai yang dipakai)
- **Prompt:**

```
Lanjutkan implementasi penuh seluruh modul website Artistica Jewelry sesuai mandat: data produk kaya, routing engine, researcher dashboard, editorial storytelling home, visual storytelling How It's Made, Glass Waste Value, The Glass Collection, katalog 4 kategori, product detail mendalam, Wholesale subpages, Jewelry Class, Reviews, dan Our Story.
```

- **Ringkasan rencana agen:** Membangun ekosistem multi-halaman: `products.js` terpadu, mesin pencatat sesi dan routing di `script.js`, `researcher-dashboard.html` dengan kontrol P01 dan P02, serta seluruh halaman konten, katalog, dan layanan.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** (isi sendiri)
- **Hasil:** Situs multi-halaman dengan kontrol A/B, pencatatan kejadian, tabel log, dan ekspor CSV berjalan.
- **Hal yang disalahpahami agen:** (isi sendiri bila ada)
- **Catatan commit:** `Bangun ekosistem multi-halaman, researcher dashboard, dan mesin pencatat sesi`

---

### Entri 1

- **Tanggal:** 18 November 2026
- **Alat:** (isi: Antigravity atau AI Studio, sesuai yang dipakai)
- **Prompt:**

```
Eksekusi Master Development Prompt: pembangunan multi-page navigation (9 item navbar), Researcher Dashboard mandiri dengan A/B testing controller (P01 dan P02), 8 tahap visual storytelling How It's Made, halaman Glass Waste Value?, The Glass Collection, katalog kategori, product detail, subhalaman Wholesale, Jewelry Class, Reviews, Our Story, dan footer resmi.
```

- **Ringkasan rencana agen:** Perencanaan arsitektur multi-halaman, skema data produk terpadu, dan penyusunan log kronologis pengembangan.
- **Keputusan saya:** setuju
- **Alasan dan koreksi yang saya berikan:** (isi sendiri: klaim riset dan alasan memilih desain A/B)
- **Hasil:** Rencana arsitektur dan format pelacakan jurnal siap.
- **Hal yang disalahpahami agen:** (isi sendiri bila ada)
- **Catatan commit:** `Inisialisasi rencana arsitektur multi-halaman dan jurnal`
