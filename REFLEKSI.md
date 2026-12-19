# Refleksi Kritis

## Klaim

Klaim Awal: Saya menduga pengunjung yang melihat cerita proses pembuatan perhiasan dari limbah kaca (How It's Made) sebelum menjelajahi katalog akan lebih tertarik pada produk Artistica Jewelry dibandingkan pengunjung yang langsung melihat katalog. Klaim Akhir: Saya menduga pengunjung yang dapat menjelajahi proses pengolahan limbah kaca, melihat koleksi perhiasan kaca (Glass Collection), dan menggunakan filter berdasarkan jenis perhiasan akan lebih tertarik pada produk Artistica Jewelry dibandingkan pengunjung yang menggunakan situs dasar tanpa fitur tersebut.

## Bukti

Prototipe mencatat sendiri kode peserta, kondisi, skenario, halaman, jenis kejadian, jumlah klik, dan durasi, lalu mengekspornya sebagai CSV. Pada uji P01 dan P02, sesi Kondisi B berdurasi 70,2 detik (P01) dan 72,6 detik (P02), sedangkan Kondisi A 68,1 detik (P02). Selisih beberapa detik itu belum membuktikan apa pun. Yang terbukti hanya bahwa pencatatan berjalan di kedua kondisi. Bahwa B lebih menarik masih sebatas dugaan.

## Keterbatasan prototipe

* Hanya dua peserta dengan urutan kondisi ditukar, sehingga efek urutan mungkin ada.
* Kondisi A tidak punya fitur penjelajahan limbah kaca sedangkan B punya, tetapi kedua situs masih memuat konten yang sama dan hanya berbeda pada fiturnya
* Produk, harga, dan foto adalah rekaan.

## Peran AI

Agen menulis seluruh kode; saya merumuskan klaim dan desain A/B, menguji di browser, dan memutuskan perubahan. Agen salah paham pada Entri 4 saat menjadikan How It's Made permanen di kedua kondisi, sehingga perbedaan A dan B hilang. Saya baru menyadarinya di Entri 11. Pada Entri 10 agen dua kali menaruh menu di tempat salah. Bug log dan tautan produk (Entri 7) saya temukan dari pengujian sendiri. Kemudian, agent melakukan analisis final untuk projek ini.

## Implikasi desain

Pada prototipe ini, situs A dan B memuat konten yang sama dan hanya berbeda pada fitur. Karena itu, kalau nanti ada perbedaan ketertarikan, saya tidak tahu penyebabnya: apakah isi cerita limbah kaca, atau fitur yang membuat cerita itu mudah ditemukan.



## Langkah berikutnya

1. Uji ulang dengan lebih banyak peserta dan acak urutan A dan B, supaya skor ketertarikan, durasi membuka produk, dan jumlah favorit bisa dibandingkan dengan lebih adil.