# Gulungan Misi (Kartu Prototipe)

Isi keenam kolom sebelum meminta agen menulis kode. Kolom 4 adalah jantungnya: data harus *tercatat oleh layar*, bukan dicatat manual oleh peneliti.

| No | Kolom | Isi Anda |
| --- | --- | --- |
| 1 | Klaim | Menampilkan cerita proses pembuatan perhiasan dari limbah kaca (How It's Made) sebelum katalog membuat pengunjung lebih tertarik pada perhiasan Artistica Jewelry, dibandingkan pengunjung yang langsung melihat katalog tanpa cerita. Ketertarikan diukur lewat skor 1 sampai 5, durasi membuka produk, dan jumlah favorit. |
| 2 | Interaksi inti | Pengunjung membuka tautan peserta, menjelajahi hero dan katalog tanpa tugas khusus, memilih kategori perhiasan (cincin, kalung, gelang, anting), membuka detail produk, menandai favorit, lalu menekan "Selesai" dan memberi skor ketertarikan 1 sampai 5. Peserta tidak diberi tahu kondisi yang mereka lihat. |
| 3 | Kondisi pembanding | A (tanpa cerita): hero netral lalu katalog produk.<br>B (dengan cerita): hero netral, bagian How It's Made (timeline 8 tahap limbah kaca), lalu katalog yang sama persis.<br>Warna, font, hero, produk, dan alur identik. Satu-satunya perbedaan adalah bagian cerita. |
| 4 | Data yang dicatat | Kode peserta, kondisi (A/B), kategori dan produk yang dibuka beserta durasi dibuka, produk yang ditandai favorit, durasi bagian cerita terlihat (hanya B), skor ketertarikan 1 sampai 5, dan timestamp tiap kejadian. Semuanya dicatat oleh layar dan diunduh sebagai CSV. |
| 5 | Yang boleh palsu | Produk, nama, harga, dan ilustrasi produk (SVG placeholder). Tanpa checkout, pembayaran, formulir, login, atau backend. Bagian tambahan seperti Custom Design, Wholesale, Jewelry Class, Reviews, dan Contact bila ada hanya berisi contoh dan identik di A dan B. |
| 6 | Prompt pertama | Ubah starter menjadi prototipe single-page Artistica Jewelry dengan kondisi A (hero lalu katalog) dan B (hero, How It's Made 8 tahap, lalu katalog). Katalog 4 kategori dengan 8 produk rekaan di products.js. Input kode peserta lewat tautan ?p=...&k=..., pencatatan kejadian (buka dan tutup produk, favorit, durasi bagian cerita, skor 1 sampai 5) dengan timestamp, dan tombol unduh CSV. Tanpa backend. Teks lengkap setiap prompt ada di JURNAL-PROMPT.md. |

## Lima pertanyaan Penjaga Segel

Ajukan sebelum menyetujui rencana agen:

1. Apakah interaksi inti dari klaim ada di rencana?
2. Apakah kedua kondisi bisa dipilih dan benar-benar berbeda?
3. Apakah setiap data di kolom 4 tercatat oleh layar dan bisa diunduh?
4. Apakah agen menambahkan fitur yang tidak diminta?
5. Apa satu hal yang disalahpahami agen dari klaim?

## Contoh terisi (contoh rekaan, sesuai starter)

| Kolom | Isi |
| --- | --- |
| Klaim | Cerita asal bahan meningkatkan kepercayaan konsumen pada jamu kemasan |
| Interaksi inti | Peserta mencari asal bahan utama, lalu memberi skor kepercayaan |
| Kondisi pembanding | A: halaman ringkas. B: halaman dengan cerita asal bahan |
| Data yang dicatat | Kondisi, waktu sampai menemukan, membuka detail bahan atau tidak, skor kepercayaan 1 sampai 5 |
| Yang boleh palsu | Foto produk, harga, pembayaran |
| Prompt pertama | Lihat prompts/templat-prompt.md |

## Catatan rancangan uji coba

- Dua peserta menjalani kedua kondisi dengan urutan ditukar: P01 mencoba A lalu B, P02 mencoba B lalu A.
- Hero dan kartu produk di A tetap menyebut bahan kaca daur ulang. B menambahkan cerita proses. Ini keterbatasan yang dibahas di REFLEKSI.md.
- Dengan dua peserta, hasilnya temuan sementara, bukan bukti statistik. Produk yang sama dilihat dua kali, sehingga efek urutan mungkin muncul.