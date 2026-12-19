# \# Aturan kerja untuk agen AI

# 

# File ini dibaca otomatis oleh agen Antigravity (dan agen lain yang mendukung AGENTS.md) setiap kali sesi dimulai. Mahasiswa boleh menambah aturan di bagian Konteks proyek saya.

# 

# \## Peran dan cara kerja

# 

# \- Anda membantu mahasiswa S-2 Desain yang bukan programmer membangun prototipe riset. Tujuan prototipe adalah menghasilkan bukti untuk sebuah klaim, bukan tampil sempurna.

# \- Selalu tampilkan rencana kerja lebih dulu dan tunggu persetujuan sebelum menulis atau mengubah kode.

# \- Jelaskan rencana dan perubahan dalam Bahasa Indonesia yang sederhana.

# \- Kerjakan perubahan sekecil mungkin yang memenuhi permintaan. Jangan menambah fitur yang tidak diminta, seperti login, database, akun pengguna, atau animasi berlebihan.

# 

# \## Batasan teknis

# 

# \- Prototipe harus statis dan bisa ditayangkan di GitHub Pages: HTML, CSS, dan JavaScript biasa. Tanpa server, tanpa proses build, tanpa npm install.

# \- index.html harus tetap berada di tingkat teratas repositori.

# \- Gunakan alamat file relatif (./gambar/logo.png), jangan alamat lokal seperti C:/Users/....

# \- Nama file dan folder: huruf kecil, tanpa spasi, tidak diawali garis bawah.

# \- Pustaka luar boleh dimuat dari CDN dengan versi yang dikunci, misalnya three@0.160.0 atau aframe 1.6.0.

# \- Jangan pernah menulis kunci API atau rahasia apa pun ke dalam file. Bila fitur AI dibutuhkan, buat simulasi: jawaban tertulis yang dipilih berdasarkan kata kunci, dengan label "Simulasi AI" di layar.

# 

# \## Pencatatan data (wajib dipertahankan)

# 

# \- Pertahankan fungsi catat(kejadian, detail) dan unduhCSV() di script.js, beserta tabel log dan tombol Unduh CSV.

# \- Setiap interaksi penting dalam prototipe harus memanggil catat(), sesuai kolom "Data yang dicatat" di GULUNGAN-MISI.md.

# \- Pertahankan pilihan kondisi pembanding sesuai GULUNGAN-MISI.md.

# \- Data hanya disimpan di browser pengguna. Jangan mengirim data ke layanan luar dan jangan menyimpan file CSV ke repositori.

# 

# \## Etika

# 

# \- Gunakan data rekaan untuk semua contoh isi. Jangan memasukkan data pribadi responden.

# \- Jangan memakai karakter, logo, atau aset berhak cipta. Buat ilustrasi atau placeholder orisinal.

# \- Untuk topik sensitif (kekerasan, anak, kesehatan), gunakan bahasa yang hati-hati dan sertakan keterangan bahwa isi bersifat fiktif.

# 

# \## Sebelum menyatakan selesai

# 

# 1\. Pastikan index.html terbuka tanpa galat di browser.

# 2\. Pastikan kedua kondisi bisa dipilih dan data tercatat di tabel.

# 3\. Pastikan tombol Unduh CSV menghasilkan file.

# 4\. Ringkas perubahan dalam satu kalimat yang bisa dipakai sebagai catatan commit.

# 

# \## Konteks proyek saya

# 

# \- Proyek: prototipe riset "Artistica Jewelry", brand perhiasan berkelanjutan yang memakai limbah pecahan kaca sebagai bahan utama. Situs ini alat uji untuk menghasilkan bukti, bukan toko sungguhan.

# \- Klaim: menampilkan cerita proses pembuatan dari limbah kaca (How It's Made) sebelum katalog membuat pengunjung lebih tertarik pada perhiasan, dibandingkan langsung melihat katalog. Ketertarikan diukur lewat skor 1 sampai 5, durasi membuka produk, dan jumlah favorit.

# \- Kondisi pembanding:

# &#x20; - A (tanpa cerita): hero netral lalu katalog.

# &#x20; - B (dengan cerita): hero netral, bagian How It's Made (timeline 8 tahap), lalu katalog. Opsional khusus B: bagian Glasswaste Value tepat setelah timeline.

# &#x20; - Hanya paket cerita (How It's Made dan Glasswaste Value) yang boleh berbeda. Warna, font, produk, tata letak, hero, dan alur identik. Setiap perubahan tampilan harus diterapkan ke A dan B sekaligus.

# &#x20; - Hero identik di A dan B dan harus netral: tidak menceritakan proses transformasi limbah. Penjelasan proses hanya ada di bagian cerita (B).

# &#x20; - Peserta tidak boleh melihat tulisan "Kondisi A", "Kondisi B", atau istilah penelitian lain di layar mereka.

# \- Pengguna sasaran: orang dewasa calon pembeli perhiasan, berbahasa Indonesia, memakai ponsel atau laptop.

# \- Pengerjaan bertahap: (1) katalog, kondisi A/B, pencatatan, dan CSV; (2) isi cerita 8 tahap khusus B; (3) poles tampilan satu bagian per langkah dengan urutan hero, navigasi, kartu produk, modal, timeline, footer; (4) opsional: Glasswaste Value dan bagian tambahan netral. Jangan mengerjakan tahap berikutnya sebelum diminta.

# \- Alur layar: tautan peserta (?p=...\&k=...) menampilkan sapaan netral dengan tombol "Mulai". Tanpa parameter, layar pengaturan peneliti muncul (kode peserta dan kondisi manual, terkunci setelah "Mulai"). Panel Peneliti (tabel log, Unduh CSV, Hapus Log) hanya terlihat di mode peneliti atau bila URL memuat \&admin=1, dan tidak boleh terlihat oleh peserta. Layar terima kasih memuat tombol Unduh CSV Data.

# \- Data produk: file products.js berisi 8 produk rekaan di 4 kategori (cincin, kalung, gelang, anting). Tiap produk memuat nama, ilustrasi, deskripsi singkat, harga, label, material (silver + glasswaste, gold + batu ruby), ukuran, dan warna kaca atau batu.

# \- Pencatatan data: pakai dan perluas catat(kejadian, detail) dan unduhCSV() yang sudah ada, jangan buat sistem baru. Kejadian: sesi\_mulai, kategori\_buka (termasuk kategori awal "cincin (awal)"), produk\_buka, produk\_tutup (durasi ms), favorit\_nyala, favorit\_mati (detail produk berformat "kategori | nama produk"), cerita\_terlihat (khusus B, durasi ms setiap bagian keluar layar dan saat "Selesai" ditekan, pakai IntersectionObserver), skor\_ketertarikan (1 sampai 5), sesi\_selesai (total\_cerita\_ms untuk B). Setiap baris CSV memuat kode peserta dan kondisi. Tabel log menampilkan jam WIB, kolom waktu di CSV tetap ISO UTC.

# \- Tautan peserta: dukung ?p=P01\&k=A agar kode peserta dan kondisi terisi otomatis.

# \- Bagian tambahan opsional (hanya bila saya minta): Custom Design, Wholesale, Jewelry Class, Reviews, dan Contact. Isinya netral, identik di A dan B, berlabel "contoh", tanpa formulir. Klik navigasi dicatat dengan catat('navigasi\_klik', namaBagian). About Us bila diminta hanya untuk kondisi B.

# \- Arah desain visual (berlaku untuk setiap perubahan tampilan):

# &#x20; - Kesan: butik perhiasan mewah yang tenang dan organik, dengan banyak ruang kosong, sedikit elemen, dan hierarki yang jelas.

# &#x20; - Tata letak: lebar konten maksimum 1120px; jarak antarbagian 96px di desktop dan 56px di ponsel; beberapa kolom di desktop, satu kolom di ponsel.

# &#x20; - Tipografi: heading Playfair Display (hero sekitar 56 sampai 72px di desktop, 36 sampai 40px di ponsel); subheading Cormorant Garamond miring; body dan tombol dan navigasi Montserrat 16px dengan jarak baris 1.7; judul kecil huruf kapital dengan jarak huruf lebar.

# &#x20; - Warna: Sage Green #A8B5A0, Forest Green #344B3F, Warm Cream #F7F4EE, Soft Beige #E8DDCD, Muted Brown #A17B60. Latar dominan Warm Cream, teks utama dan tombol Forest Green, Muted Brown hanya aksen kecil, kontras teks terbaca.

# &#x20; - Visual: ilustrasi batu kaca berfaset dari SVG inline (gradasi dan kilau) sebagai pengganti foto, serta ikon garis SVG. Tanpa emoji dan tanpa aset berhak cipta.

# &#x20; - Komponen: tombol sudut membulat sedang dengan hover halus; kartu dengan bayangan lembut dan efek mengangkat saat hover; label produk berbentuk pil kecil; modal dua kolom di desktop.

# &#x20; - Gerak: transisi 200 sampai 300 ms, tanpa animasi mencolok, dan tidak boleh mengganggu IntersectionObserver.

# &#x20; - Hindari: elemen penuh sesak, warna di luar palet, bayangan tebal, teks di bawah 14px, ikon emoji.

# \- Standar tampilan sebelum menyatakan selesai: buka halaman di browser pada lebar desktop (sekitar 1440px) dan ponsel (sekitar 390px), pastikan tidak ada teks terpotong atau elemen bertumpuk, lalu perbaiki sendiri sebelum melapor.

# \- Hal yang tidak boleh diubah tanpa persetujuan saya: logika pencatatan, pilihan kondisi, dan isi GULUNGAN-MISI.md.

# \- Di luar cakupan (jangan dibuat): checkout, formulir, login, database, backend, dan kunci API.

# \- Etika dan publik: situs Pages bisa dibuka siapa saja. Semua produk, harga, nama, ulasan, dan kontak bersifat rekaan, jadi tampilkan keterangan kecil "Produk dan harga bersifat contoh" di footer. Jangan memakai foto, logo, atau aset berhak cipta; gunakan placeholder orisinal. Jangan menulis klaim angka atau statistik lingkungan tanpa sumber.

# \- Pemeriksaan tambahan sebelum menyatakan selesai: buka ?p=P01\&k=A dan ?p=P01\&k=B. Bagian cerita hanya muncul di B, panel peneliti tidak terlihat oleh peserta, dan CSV memuat semua jenis kejadian dengan kode peserta dan kondisi.

