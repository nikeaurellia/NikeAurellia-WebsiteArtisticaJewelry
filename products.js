// ==========================================================================
// Data Produk Resmi & Terperinci: Artistica Jewelry
// Basis Data Prototipe Riset Desain Berkelanjutan
// Mendukung Katalog Kategori, The Glass Collection, & Product Detail Page
// ==========================================================================

const products = [
  // --- KATEGORI 1: RINGS (CINCIN) ---
  {
    id: 'cincin-tirta',
    kategori: 'cincin',
    kategoriSlug: 'rings',
    kategoriLabel: 'Rings',
    nama: 'Cincin Tirta',
    harga: 450000,
    isGlassCollection: true,
    foto: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: 'Silver 925 + Recycled Glass Gem',
    materialSingkat: 'Silver 925 + Glasswaste',
    karakteristikKaca: 'Limbah pecahan botol kaca bir & sirup laut yang dilebur dingin dan dipoles faset faset heksagonal mikro.',
    ukuranTersedia: ['10', '12', '14', '16'],
    warnaTersedia: [
      { nama: 'Hijau Botol', hex: '#2C5E43' },
      { nama: 'Biru Laut', hex: '#2D6A78' },
      { nama: 'Aqua Jernih', hex: '#76BDCE' }
    ],
    dimensi: 'Diameter batu 10mm x 8mm, tebal kerangka 1.8mm, berat rata-rata 3.4 gram',
    deskripsiSingkat: 'Cincin perak anggun dengan tatahan batu kaca daur ulang bernuansa laut yang tenang.',
    deskripsiLengkap: 'Cincin Tirta terinspirasi dari ketenangan riak air laut pesisir timur Jawa. Menggunakan tatahan perak sterling 925 berkadar tinggi yang dipadukan secara presisi dengan batu permata kaca daur ulang berfaset octagonal. Menghadirkan kilau zamrud laut yang mewah sekaligus menjadi wujud nyata komitmen sirkularitas material.',
    estetikaPenggunaan: 'Sempurna dikenakan sebagai statement ring pada jamuan formal maupun sentuhan artistik elegan untuk busana kerja harian.',
    rekomendasiStyling: 'Padukan dengan blus linen bernuansa krem netral atau gaun sage green untuk menonjolkan kilau bias cahaya permata kaca.',
    perawatan: 'Hindari kontak langsung dengan zat kimia keras atau parfum. Bersihkan menggunakan kain mikrofiber lembut yang disertakan.',
    ulasanPreview: [
      { nama: 'Dian S.', rating: 5, teks: 'Faset kacanya luar biasa berkilau di bawah cahaya matahari. Bangga memakai produk ramah lingkungan berkelas ini.' }
    ],
    galeriGambar: [
      { sudut: 'Front View', label: 'Tampak Atas', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Side Angle', label: 'Tampak Samping Kerangka', url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Close-up Facet', label: 'Detail Faset Permata Kaca', url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Model Wear', label: 'Tampilan Saat Dikenakan', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'cincin-rubia',
    kategori: 'cincin',
    kategoriSlug: 'rings',
    kategoriLabel: 'Rings',
    nama: 'Cincin Rubia',
    harga: 1850000,
    isGlassCollection: false,
    foto: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: '18K Yellow Gold Plated 925 Silver + Lab Ruby Stone',
    materialSingkat: 'Gold Plated + Batu Ruby',
    karakteristikKaca: 'Batu permata corundum sintetis berkualitas tinggi dengan kejernihan optik prima.',
    ukuranTersedia: ['11', '12', '13', '14'],
    warnaTersedia: [
      { nama: 'Merah Ruby', hex: '#A83A42' }
    ],
    dimensi: 'Dimensi batu permata 9mm x 7mm oval cut, berat total 3.8 gram',
    deskripsiSingkat: 'Cincin emas eksklusif berhias kilau mewah batu permata ruby merah berona hangat.',
    deskripsiLengkap: 'Cincin Rubia merepresentasikan keanggunan klasik abadi. Dibalut lapisan emas murni 18 karat di atas perak sterling 925 buatan tangan, membingkai batu permata merah delima dengan dudukan empat cakar yang kokoh dan anggun.',
    estetikaPenggunaan: 'Pilihan istimewa untuk merayakan momen berharga, cincin pertunangan alternatif, atau hadiah hari istimewa.',
    rekomendasiStyling: 'Cocok bersanding dengan gaun malam warna beludru hitam, burgundy, atau busana tenun sutra.',
    perawatan: 'Simpan di dalam kotak beludru kedap udara saat tidak digunakan untuk menjaga keutuhan lapisan emas.',
    ulasanPreview: [
      { nama: 'Rania M.', rating: 5, teks: 'Pengerjaannya sangat halus dan terasa kokoh di jemari. Warna emasnya tidak mencolok tapi mewah.' }
    ],
    galeriGambar: [
      { sudut: 'Front View', label: 'Tampak Atas Oval Cut', url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Side Setting', label: 'Dudukan Empat Cakar', url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Macro Detail', label: 'Kejernihan Kristal', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Model Wear', label: 'Pemakaian Elegan', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' }
    ]
  },

  // --- KATEGORI 2: NECKLACES (KALUNG) ---
  {
    id: 'kalung-embun',
    kategori: 'kalung',
    kategoriSlug: 'necklaces',
    kategoriLabel: 'Necklaces',
    nama: 'Kalung Embun',
    harga: 520000,
    isGlassCollection: true,
    foto: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: 'Silver 925 + Recycled Clear Glass Pendant',
    materialSingkat: 'Silver 925 + Glasswaste',
    karakteristikKaca: 'Limbah kaca jendela dan botol bening yang ditempa faset tetes air embun pagi.',
    ukuranTersedia: ['Rantai 40 cm', 'Rantai 45 cm', 'Rantai 50 cm'],
    warnaTersedia: [
      { nama: 'Bening Kristal', hex: '#EAEFF2' },
      { nama: 'Biru Samudera', hex: '#2D6A78' },
      { nama: 'Hijau Botol', hex: '#2C5E43' }
    ],
    dimensi: 'Panjang liontin 22mm x lebar 12mm, panjang rantai dapat disesuaikan',
    deskripsiSingkat: 'Kalung liontin kaca daur ulang jernih berkilau menyerupai butiran embun pagi.',
    deskripsiLengkap: 'Terinspirasi oleh butiran embun fajar di dedaunan pegunungan Arjuno. Kalung Embun memadukan liontin kaca daur ulang berbentuk pear-drop yang diasah manual dengan rantai perak halus 925 bertaut kuat. Memberikan ilusi tetesan air kristal yang membeku dalam keindahan abadi.',
    estetikaPenggunaan: 'Menghadirkan kesan minimalis kontemporer yang manis di leher untuk pemakaian sehari-hari.',
    rekomendasiStyling: 'Padankan dengan kerah kemeja terbuka V-neck atau gaun tanpa kerah untuk menonjolkan jatuhnya liontin.',
    perawatan: 'Lap perlahan rantai perak dengan kain pembersih perak secara berkala.',
    ulasanPreview: [
      { nama: 'Nadia P.', rating: 5, teks: 'Liontinnya sangat jernih dan menangkap cahaya dengan cantik sekali!' }
    ],
    galeriGambar: [
      { sudut: 'Full Necklace', label: 'Kalung & Liontin Utuh', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Pendant Close-up', label: 'Detail Liontin Pear-Drop', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Clasp Mechanism', label: 'Pengait Perak 925', url: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Model Wear', label: 'Jatuh Liontin di Dada', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'kalung-senja',
    kategori: 'kalung',
    kategoriSlug: 'necklaces',
    kategoriLabel: 'Necklaces',
    nama: 'Kalung Senja',
    harga: 2400000,
    isGlassCollection: false,
    foto: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: '18K Gold Vermeil 925 + Faceted Ruby Stone',
    materialSingkat: 'Gold Vermeil + Batu Ruby',
    karakteristikKaca: 'Permata ruby sintetis merah marun tua dengan potongan faset brilliant cut.',
    ukuranTersedia: ['Rantai 40 cm', 'Rantai 45 cm'],
    warnaTersedia: [
      { nama: 'Merah Marun Senja', hex: '#8C232A' }
    ],
    dimensi: 'Diameter liontin 14mm, berat liontin 4.2 gram',
    deskripsiSingkat: 'Liontin emas istimewa berpadu pesona ruby merah hangat seperti cahaya senja.',
    deskripsiLengkap: 'Kalung Senja menangkap kehangatan cahaya mentari terbenam di ufuk barat. Ditempa menggunakan teknik perhiasan tradisional dengan tatahan emas tebal dan batu permata ruby faset berkualitas tinggi yang memancarkan pendaran hangat mewah.',
    estetikaPenggunaan: 'Aksesoris utama untuk acara perjamuan istimewa dan perayaan formal.',
    rekomendasiStyling: 'Sangat serasi dengan busana bernuansa monokromatik gelap atau gaun sutra gading.',
    perawatan: 'Simpan terpisah dari perhiasan lain agar rantai tidak saling membelit.',
    ulasanPreview: [
      { nama: 'Helena W.', rating: 5, teks: 'Koleksi mahakarya yang sangat memukau. Kualitas emasnya sungguh luar biasa.' }
    ],
    galeriGambar: [
      { sudut: 'Pendant View', label: 'Tampak Depan Liontin', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Angle Shot', label: 'Ketebalan Lapisan Emas', url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Gem Detail', label: 'Kilau Ruby Merah', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Model Wear', label: 'Tampilan Leher', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80' }
    ]
  },

  // --- KATEGORI 3: BRACELETS (GELANG) ---
  {
    id: 'gelang-rimba',
    kategori: 'gelang',
    kategoriSlug: 'bracelets',
    kategoriLabel: 'Bracelets',
    nama: 'Gelang Rimba',
    harga: 480000,
    isGlassCollection: true,
    foto: 'https://images.unsplash.com/photo-1611591475155-4284fa2c6e7f?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: 'Silver 925 + Recycled Olive Glass Charm',
    materialSingkat: 'Silver 925 + Glasswaste',
    karakteristikKaca: 'Limbah botol kaca zaitun hijau hutan yang dihaluskan dengan teknik tumble & facet.',
    ukuranTersedia: ['S (16 cm)', 'M (18 cm)', 'L (20 cm)'],
    warnaTersedia: [
      { nama: 'Hijau Hutan', hex: '#2C5E43' },
      { nama: 'Amber Hangat', hex: '#B87333' }
    ],
    dimensi: 'Tebal rantai 2.5mm, ukuran pesona kaca 12mm x 9mm',
    deskripsiSingkat: 'Gelang rantai halus dengan sentuhan kaca daur ulang bernuansa alam rimba.',
    deskripsiLengkap: 'Simfoni harmoni antara logam mulia dan daur ulang alami. Gelang Rimba memadukan rantai ranting perak tempaan tangan dengan pesona kaca daur ulang hijau zamrud hutan yang teduh. Mengingatkan pemakainya pada komitmen pelestarian ekosistem alam.',
    estetikaPenggunaan: 'Nyaman untuk pemakaian aktif harian maupun aksen pergelangan tangan kasual-elegan.',
    rekomendasiStyling: 'Padukan bersama jam tangan kulit klasik atau kenakan bersusun (stacking) dengan gelang perak polos.',
    perawatan: 'Keringkan dengan kain lembut setelah terkena percikan air.',
    ulasanPreview: [
      { nama: 'Kartika A.', rating: 5, teks: 'Sangat nyaman di pergelangan tangan, tidak pernah tersangkut pada pakaian rajut.' }
    ],
    galeriGambar: [
      { sudut: 'Flat Lay', label: 'Tata Gelang Rata', url: 'https://images.unsplash.com/photo-1611591475155-4284fa2c6e7f?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Glass Charm', label: 'Faset Kaca Hijau Zaitun', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Clasp & Link', label: 'Mata Rantai Perak', url: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Wrist Shot', label: 'Tampilan di Pergelangan', url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'gelang-fajar',
    kategori: 'gelang',
    kategoriSlug: 'bracelets',
    kategoriLabel: 'Bracelets',
    nama: 'Gelang Fajar',
    harga: 1950000,
    isGlassCollection: false,
    foto: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: '18K Yellow Gold Vermeil + Fine Ruby Accents',
    materialSingkat: 'Gold Plated + Batu Ruby',
    karakteristikKaca: 'Tiga butir permata ruby kecil faset berderet rapi.',
    ukuranTersedia: ['S (16 cm)', 'M (18 cm)'],
    warnaTersedia: [
      { nama: 'Merah Fajar', hex: '#A83A42' }
    ],
    dimensi: 'Tebal gelang bangle 2mm dengan aksen permata 4mm x 3 baris',
    deskripsiSingkat: 'Gelang emas ramping berhiaskan aksen permata ruby yang berkilau menawan.',
    deskripsiLengkap: 'Bangle kaku fleksibel dengan sentuhan emas 18 karat yang berujung pada formasi tiga batu permata ruby berkilau halus. Merefleksikan cahaya fajar pagi yang penuh harapan dan energi positif.',
    estetikaPenggunaan: 'Aksen mewah minimalis untuk busana kerja eksekutif atau pesta makan malam.',
    rekomendasiStyling: 'Sangat anggun dipadukan dengan kemeja sutra berujung manset terlipat rapi.',
    perawatan: 'Simpan di tempat kering terhindar dari benturan benda tajam.',
    ulasanPreview: [
      { nama: 'Bella F.', rating: 5, teks: 'Bentuknya sangat ramping dan elegan. Kilau emasnya tahan lama.' }
    ],
    galeriGambar: [
      { sudut: 'Bangle View', label: 'Bentuk Gelang Bangle', url: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Accent Focus', label: 'Deretan Tiga Permata', url: 'https://images.unsplash.com/photo-1611591475155-4284fa2c6e7f?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Gold Finish', label: 'Tekstur Kilau Emas', url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Model Wrist', label: 'Tampilan Saat Dipakai', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' }
    ]
  },

  // --- KATEGORI 4: EARRINGS (ANTING) ---
  {
    id: 'anting-kristal-laut',
    kategori: 'anting',
    kategoriSlug: 'earrings',
    kategoriLabel: 'Earrings',
    nama: 'Anting Kristal Laut',
    harga: 380000,
    isGlassCollection: true,
    foto: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: 'Silver 925 + Recycled Sea Glass Drop',
    materialSingkat: 'Silver 925 + Glasswaste',
    karakteristikKaca: 'Pecahan kaca laut asli pesisir pantai tropis yang telah melalui proses faset artistik halus.',
    ukuranTersedia: ['Kecil (Drop 15mm)', 'Sedang (Drop 22mm)'],
    warnaTersedia: [
      { nama: 'Biru Laut Pesisir', hex: '#2D6A78' },
      { nama: 'Bening Kristal', hex: '#EAEFF2' }
    ],
    dimensi: 'Panjang total anting gantung 32mm, berat ringan hanya 1.6 gram per telinga',
    deskripsiSingkat: 'Anting gantung ringan berkilau dari pecahan kaca laut yang dihaluskan presisi.',
    deskripsiLengkap: 'Karya perhiasan gantung yang memikat pandangan dengan goyangan dinamisnya. Dibuat dari pecahan kaca laut yang diselamatkan dari pantai, kemudian diproses faset mikro hingga membiaskan cahaya biru kehijauan layaknya kristal laut dalam.',
    estetikaPenggunaan: 'Memberikan aksen segar dan mencerahkan siluet wajah saat bergerak santai maupun formal.',
    rekomendasiStyling: 'Tata rambut ke atas (up-do) atau selipkan rambut ke belakang telinga untuk memperlihatkan keindahan anting.',
    perawatan: 'Kait anting dilap dengan alkohol medis secara berkala untuk menjaga kebersihan higienis.',
    ulasanPreview: [
      { nama: 'Siti Sarah', rating: 5, teks: 'Sangat ringan di telinga dan tidak membuat daun telinga sakit walau dipakai seharian.' }
    ],
    galeriGambar: [
      { sudut: 'Pair View', label: 'Sepasang Anting', url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Drop Movement', label: 'Detail Liontin Gantung', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Ear Wire Hook', label: 'Kait Perak 925 Alami', url: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Ear Profile', label: 'Tampilan di Daun Telinga', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80' }
    ]
  },
  {
    id: 'anting-delima',
    kategori: 'anting',
    kategoriSlug: 'earrings',
    kategoriLabel: 'Earrings',
    nama: 'Anting Delima',
    harga: 1600000,
    isGlassCollection: false,
    foto: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
    tipeMaterial: '18K Yellow Gold Stud + Brilliant Cut Ruby',
    materialSingkat: 'Gold Stud + Batu Ruby',
    karakteristikKaca: 'Sepasang batu ruby merah delima berdiameter 6mm dengan potongan facet bundar.',
    ukuranTersedia: ['Satu Ukuran Standar (6mm)'],
    warnaTersedia: [
      { nama: 'Merah Delima', hex: '#A83A42' }
    ],
    dimensi: 'Diameter stud 6.5mm, panjang tusukan anting 10mm dengan penutup kupu-kupu emas',
    deskripsiSingkat: 'Sepasang anting stud emas dengan kilau anggun delima merah menyala.',
    deskripsiLengkap: 'Anting stud delima adalah definisi kesederhanaan mewah. Menampilkan batu ruby faset bundar berona merah membara yang dipeluk oleh enam cakar emas kuning 18 karat, menghadirkan daya pikat visual yang abadi dan tak lekang oleh waktu.',
    estetikaPenggunaan: 'Sempurna untuk segala suasana, mulai dari rapat bisnis pagi hingga perjamuan malam formal.',
    rekomendasiStyling: 'Kenakan sendiri untuk tampilan minimalis atau padukan dengan earcuff perak halus untuk gaya kontemporer.',
    perawatan: 'Pastikan penutup anting terpasang kencang saat dikenakan.',
    ulasanPreview: [
      { nama: 'Grace T.', rating: 5, teks: 'Koleksi klasik yang wajib dimiliki. Kualitas batu dan emasnya sangat memuaskan!' }
    ],
    galeriGambar: [
      { sudut: 'Stud Top View', label: 'Tampak Atas Stud', url: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Prong Setting', label: 'Enam Cakar Emas', url: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Butterfly Back', label: 'Penutup Kupu-Kupu Emas', url: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80' },
      { sudut: 'Ear Wear Shot', label: 'Tampilan Melekat di Telinga', url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80' }
    ]
  }
];

// Helper Function: Ambil Produk Berdasarkan ID
function getProductById(id) {
  return products.find(p => p.id === id) || null;
}

// Helper Function: Ambil Produk Berdasarkan Kategori
function getProductsByCategory(kategoriSlug) {
  return products.filter(p => p.kategoriSlug === kategoriSlug || p.kategori === kategoriSlug);
}

// Helper Function: Ambil Khusus Koleksi Kaca (Recycled Glass)
function getGlassCollectionProducts() {
  return products.filter(p => p.isGlassCollection === true);
}

// Helper Function: Ambil Produk Berdasarkan ID (digunakan oleh product-detail.html)
function getProductById(id) {
  return products.find(p => p.id === id) || null;
}
