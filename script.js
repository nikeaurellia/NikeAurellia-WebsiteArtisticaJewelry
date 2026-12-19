// ==========================================================================
// Core Script: Artistica Jewelry Research Platform
// Engine Navigasi Multi-Page, Persistensi Data, Tracker Riset, & A/B Engine
// ==========================================================================

const KUNCI_SIMPAN = 'vibe-coding-log';
const KUNCI_FAVORIT = 'artistica_favorit';
const KUNCI_SESI_AKTIF = 'artistica_sesi_aktif';
const KUNCI_SESSION_ID = 'artistica_session_id';
const KUNCI_WAKTU_MULAI = 'artistica_waktu_mulai_epoch';
const KUNCI_KODE_PESERTA = 'artistica_kode_peserta';
const KUNCI_KONDISI = 'artistica_kondisi';
const KUNCI_TOTAL_CERITA = 'artistica_total_durasi_cerita';
const KUNCI_ADMIN = 'artistica_is_admin';
const KUNCI_TASKS = 'artistica_tasks_status';
const KUNCI_SKENARIO = 'artistica_skenario';
const KUNCI_KLIK = 'artistica_jumlah_klik';
const KUNCI_ACTIVE_CONFIG = 'artistica_active_session_config';

// Teks logo di navbar semua halaman. Ubah di sini saja, otomatis berlaku di seluruh halaman.
const MEREK = {
  nama: 'ARTISTICA',
  tagline: 'Sustainable Jewelry'
};

// State Global Aplikasi
let kodePeserta = 'P01';
let kondisi = 'A';
let sessionId = 'SES-DEFAULT';
let isAdmin = false;
let isAutoMode = false;
let skenario = '';
let waktuAwalEpoch = null;
let setFavorit = muatFavorit();
let log = muatLog();
let totalDurasiCerita = parseInt(sessionStorage.getItem(KUNCI_TOTAL_CERITA) || '0', 10);

// ==========================================================================
// 1. SISTEM PENCATATAN DATA RISET (LOGGING ENGINE)
// ==========================================================================

function catat(kejadian, detail = '', taskId = '') {
  // Perbarui status tugas lebih dulu supaya baris ini sudah memuat status terbaru
  sinkronkanTaskOtomatis(kejadian, detail);

  const sekarangEpoch = Date.now();
  const awalEpoch = waktuAwalEpoch || parseInt(sessionStorage.getItem(KUNCI_WAKTU_MULAI) || '0', 10);
  const msSekarang = awalEpoch ? Math.max(0, sekarangEpoch - awalEpoch) : 0;
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  const baris = {
    waktu: new Date().toISOString(),
    waktu_wib: formatWIB(new Date().toISOString()),
    session_id: sessionId,
    peserta: kodePeserta || 'tanpa-kode',
    kondisi: kondisi,
    skenario: skenario || '',
    halaman: currentPath,
    kejadian: kejadian,
    detail: String(detail), // dipakai internal untuk metrik dashboard, tidak ditampilkan/diekspor
    task_id: taskId || '',
    jumlah_klik: hitungKlik(),
    durasi_detik: Math.round(msSekarang / 100) / 10
  };

  // Baca ulang log terbaru dari penyimpanan agar log yang sudah dihapus tidak muncul lagi
  log = muatLog();
  log.push(baris);
  simpanLog();
  tambahBarisTabel(baris);
  perbaruiStatPeneliti();
}
window.catat = catat;

// Jumlah klik pengunjung pada sesi aktif (dihitung otomatis dari setiap klik di halaman)
function hitungKlik() {
  return parseInt(sessionStorage.getItem(KUNCI_KLIK) || '0', 10);
}

// Detik dari baris log; baris lama masih menyimpan milidetik
function detikBaris(b) {
  if (b.durasi_detik !== undefined) return b.durasi_detik;
  const ms = b.durasi_waktu !== undefined ? b.durasi_waktu : b.ms;
  return ms === undefined ? '' : Math.round(ms / 100) / 10;
}
window.detikBaris = detikBaris;

// Fungsi untuk memperbarui variabel sesi aktif secara paksa dari dashboard peneliti.
// Dipanggil setelah sessionStorage diset, agar catat() langsung memakai nilai baru.
function setSesiVariables(p, k, s) {
  kodePeserta = p || kodePeserta;
  kondisi     = k || kondisi;
  skenario    = (s !== undefined && s !== null) ? String(s) : skenario;
  // Muat session ID & waktu mulai yang sudah diset dashboard ke sessionStorage
  const newSesId = sessionStorage.getItem(KUNCI_SESSION_ID);
  if (newSesId) sessionId = newSesId;
  const newEpoch = parseInt(sessionStorage.getItem(KUNCI_WAKTU_MULAI) || '0', 10);
  if (newEpoch) waktuAwalEpoch = newEpoch;
  perbaruiStatPeneliti();
}
window.setSesiVariables = setSesiVariables;

function formatWIB(isoStr) {
  try {
    const d = new Date(isoStr);
    return d.toLocaleTimeString('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(/\./g, ':');
  } catch (e) {
    return isoStr && isoStr.length >= 19 ? isoStr.slice(11, 19) : String(isoStr);
  }
}

function muatLog() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI_SIMPAN)) || [];
  } catch (e) {
    return [];
  }
}

function simpanLog() {
  try {
    localStorage.setItem(KUNCI_SIMPAN, JSON.stringify(log));
  } catch (e) {}
}

function muatFavorit() {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_FAVORIT));
    return Array.isArray(data) ? new Set(data) : new Set();
  } catch (e) {
    return new Set();
  }
}

function simpanFavorit() {
  try {
    localStorage.setItem(KUNCI_FAVORIT, JSON.stringify(Array.from(setFavorit)));
  } catch (e) {}
}

function perbaruiBadgeFavorit() {
  document.querySelectorAll('.badge-jumlah-favorit, #badge-jumlah-favorit').forEach(badge => {
    badge.textContent = String(setFavorit.size);
  });
}

function unduhCSV() {
  const kolom = ['waktu', 'waktu_wib', 'session_id', 'peserta', 'kondisi', 'skenario', 'halaman', 'kejadian', 'jumlah_klik', 'task_id', 'durasi_detik'];
  const aman = (v) => `"${String(v || '').replace(/"/g, '""')}"`;
  const isi = [kolom.join(',')]
    .concat(log.map((b) => kolom.map((k) => {
      // Kompatibilitas mundur: baris lama menyimpan milidetik, dikonversi ke detik
      if (k === 'durasi_detik') return aman(detikBaris(b));
      return aman(b[k]);
    }).join(',')))
    .join('\n');
  const blob = new Blob([isi], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `data-artistica-jewelry-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
window.unduhCSV = unduhCSV;

// ==========================================================================
// 2. INISIALISASI SESI, ROUTING, & PARAMETER PERSISTEN
// ==========================================================================

function inisialisasiSesi() {
  const params = new URLSearchParams(window.location.search);
  const pParam = params.get('p');
  const kParam = params.get('k');
  const sParam = params.get('s');
  const adminParam = params.get('admin');

  // Cek apakah ada konfigurasi aktif dari dashboard peneliti di localStorage
  let activeConfig = null;
  try {
    const rawConfig = localStorage.getItem(KUNCI_ACTIVE_CONFIG);
    if (rawConfig) activeConfig = JSON.parse(rawConfig);
  } catch (e) {}

  // Baca identitas peserta & kondisi: Prioritas URL -> Active Config Dashboard -> SessionStorage -> Default
  if (pParam) {
    kodePeserta = pParam.trim();
    sessionStorage.setItem(KUNCI_KODE_PESERTA, kodePeserta);
  } else if (activeConfig && activeConfig.kodePeserta) {
    kodePeserta = activeConfig.kodePeserta;
    sessionStorage.setItem(KUNCI_KODE_PESERTA, kodePeserta);
  } else if (sessionStorage.getItem(KUNCI_KODE_PESERTA)) {
    kodePeserta = sessionStorage.getItem(KUNCI_KODE_PESERTA);
  } else {
    kodePeserta = 'P01';
  }

  if (kParam) {
    kondisi = kParam.trim().toUpperCase() === 'B' ? 'B' : 'A';
    sessionStorage.setItem(KUNCI_KONDISI, kondisi);
  } else if (activeConfig && activeConfig.kondisi) {
    kondisi = activeConfig.kondisi === 'B' ? 'B' : 'A';
    sessionStorage.setItem(KUNCI_KONDISI, kondisi);
  } else if (sessionStorage.getItem(KUNCI_KONDISI)) {
    kondisi = sessionStorage.getItem(KUNCI_KONDISI);
  } else {
    kondisi = 'A';
  }

  // Baca skenario dari URL -> Active Config Dashboard -> SessionStorage
  if (sParam) {
    skenario = sParam.trim();
    sessionStorage.setItem(KUNCI_SKENARIO, skenario);
  } else if (activeConfig && activeConfig.skenario !== undefined) {
    skenario = String(activeConfig.skenario).trim();
    sessionStorage.setItem(KUNCI_SKENARIO, skenario);
  } else if (sessionStorage.getItem(KUNCI_SKENARIO)) {
    skenario = sessionStorage.getItem(KUNCI_SKENARIO);
  } else {
    skenario = '';
  }

  if (adminParam === '1' || sessionStorage.getItem(KUNCI_ADMIN) === 'true') {
    isAdmin = true;
    sessionStorage.setItem(KUNCI_ADMIN, 'true');
  }

  isAutoMode = Boolean(pParam && kParam) || Boolean(activeConfig) || Boolean(sessionStorage.getItem(KUNCI_KODE_PESERTA) && sessionStorage.getItem(KUNCI_KONDISI));

  // Ambil Session ID
  sessionId = sessionStorage.getItem(KUNCI_SESSION_ID);
  if (!sessionId) {
    if (activeConfig && activeConfig.sessionId) {
      sessionId = activeConfig.sessionId;
    } else {
      const sSuffix = skenario ? `-S${skenario}` : '';
      sessionId = `SES-${Date.now().toString(36).toUpperCase()}-${kodePeserta}-${kondisi}${sSuffix}`;
    }
    sessionStorage.setItem(KUNCI_SESSION_ID, sessionId);
  }

  // Waktu Mulai
  const disimpanEpoch = sessionStorage.getItem(KUNCI_WAKTU_MULAI);
  if (disimpanEpoch) {
    waktuAwalEpoch = parseInt(disimpanEpoch, 10);
  } else if (activeConfig && activeConfig.waktuMulai) {
    waktuAwalEpoch = activeConfig.waktuMulai;
    sessionStorage.setItem(KUNCI_WAKTU_MULAI, String(waktuAwalEpoch));
  } else {
    waktuAwalEpoch = Date.now();
    sessionStorage.setItem(KUNCI_WAKTU_MULAI, String(waktuAwalEpoch));
  }

  // Terapkan class kondisi ke body
  perbaruiKondisiUI();

  // Update badge favorit
  perbaruiBadgeFavorit();

  // Sinkronkan seluruh tautan navigasi
  perbaruiTautanNavigasi();

  // Perbarui Panel Peneliti (jika ada di halaman)
  perbaruiStatPeneliti();
}

function perbaruiKondisiUI() {
  const isB = kondisi === 'B';
  document.body.classList.toggle('kondisi-b', isB);
  document.body.classList.toggle('kondisi-a', !isB);

  // How It's Made tampil di A dan B (isinya beda). Glasswaste Value? hanya di Kondisi B.
  document.querySelectorAll('.nav-khusus-b').forEach((el) => {
    const menuKaca = (el.getAttribute('href') || '').startsWith('glasswaste-value.html');
    if (!isB && menuKaca) { el.style.display = 'none'; return; }
    el.style.display = el.classList.contains('nav-link-mobile') ? 'block' : 'inline-flex';
  });

  // Peserta Kondisi A tidak boleh masuk halaman Glasswaste Value? lewat URL langsung
  const fileSaatIni = window.location.pathname.split('/').pop();
  if (!isB && ['glasswaste-value.html', 'glass-waste-value.html'].includes(fileSaatIni)) {
    window.location.replace('index.html' + window.location.search);
  }
}

function perbaruiTautanNavigasi() {
  let path = window.location.pathname.split('/').pop() || 'index.html';
  if (!path.endsWith('.html')) path = 'index.html';

  // Tandai link menu aktif
  document.querySelectorAll('.nav-link, .nav-link-mobile').forEach((link) => {
    const rawHref = link.getAttribute('href');
    if (!rawHref) return;
    const cleanFile = rawHref.split('?')[0].split('#')[0].split('/').pop();
    const isActive = (cleanFile === path) || (path === 'index.html' && (cleanFile === '' || cleanFile === 'index.html'));
    link.classList.toggle('aktif', isActive);
  });

  // Sub-menu Collection: tandai induk dan sub-menu yang sedang dibuka
  const halamanGlass = /^glass-?waste-value\.html$/.test(path);
  const dropdownInduk = document.querySelector('.nav-dropdown > .nav-link');
  if (dropdownInduk && halamanGlass) dropdownInduk.classList.add('aktif');
  document.querySelectorAll('.nav-sublink').forEach((link) => {
    const file = link.getAttribute('href').split('?')[0].split('#')[0];
    link.classList.toggle('aktif', file === path || (halamanGlass && file === 'glasswaste-value.html'));
  });

  // Query string persisten untuk seluruh tautan internal
  const qParams = new URLSearchParams();
  if (kodePeserta) qParams.set('p', kodePeserta);
  if (kondisi) qParams.set('k', kondisi);
  if (skenario) qParams.set('s', skenario);
  if (isAdmin) qParams.set('admin', '1');
  const queryStr = qParams.toString() ? `?${qParams.toString()}` : '';

  document.querySelectorAll('a[href]').forEach((link) => {
    const rawHref = link.getAttribute('href');
    if (!rawHref) return;
    if (rawHref.startsWith('http://') || rawHref.startsWith('https://') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:') || rawHref.startsWith('#')) return;

    const [cleanPath, hash] = rawHref.split('#');
    const baseFile = cleanPath.split('?')[0];
    if (baseFile.endsWith('.html') || baseFile === './' || baseFile === '') {
      const target = (baseFile === './' || baseFile === '') ? 'index.html' : baseFile;
      // Pertahankan parameter bawaan tautan (misalnya ?id= produk), lalu tambahkan parameter sesi
      const merged = new URLSearchParams(cleanPath.includes('?') ? cleanPath.split('?')[1] : '');
      qParams.forEach((val, key) => merged.set(key, val));
      const mergedStr = merged.toString() ? `?${merged.toString()}` : '';
      link.href = `${target}${mergedStr}${hash ? '#' + hash : ''}`;
    }
  });
}

// ==========================================================================
// 3. TASK MONITORING ENGINE (USER TESTING)
// ==========================================================================

function getTasksStatus() {
  try {
    return JSON.parse(sessionStorage.getItem(KUNCI_TASKS)) || {
      t1_home: false,
      t2_category: false,
      t3_product_open: false,
      t4_inspect_material: false,
      t5_favorite: false,
      t6_evaluation: false
    };
  } catch (e) {
    return { t1_home: false, t2_category: false, t3_product_open: false, t4_inspect_material: false, t5_favorite: false, t6_evaluation: false };
  }
}

function updateTaskStatus(taskId, isDone) {
  const current = getTasksStatus();
  current[taskId] = isDone;
  sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  catat('task_update', `${taskId}=${isDone ? 'COMPLETED' : 'PENDING'}`, taskId);
}

function sinkronkanTaskOtomatis(kejadian, detail) {
  const current = getTasksStatus();
  if (kejadian === 'navigasi_klik' && detail === 'Home' && !current.t1_home) {
    current.t1_home = true;
    sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  }
  if (kejadian === 'kategori_buka' && !current.t2_category) {
    current.t2_category = true;
    sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  }
  if (kejadian === 'produk_buka' && !current.t3_product_open) {
    current.t3_product_open = true;
    sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  }
  if (kejadian === 'favorit_nyala' && !current.t5_favorite) {
    current.t5_favorite = true;
    sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  }
  if (kejadian === 'skor_ketertarikan' && !current.t6_evaluation) {
    current.t6_evaluation = true;
    sessionStorage.setItem(KUNCI_TASKS, JSON.stringify(current));
  }
}

// ==========================================================================
// 4. PELACAKAN DURASI CERITA (HOW IT'S MADE & GLASS WASTE VALUE)
// ==========================================================================

function inisialisasiHalamanCerita() {
  const path = window.location.pathname.split('/').pop();
  // How It's Made & Glasswaste Value bersifat permanen (tersedia di Kondisi A & B)
  if (path !== 'how-its-made.html' && path !== 'glasswaste-value.html' && path !== 'glass-waste-value.html') return;

  const waktuMulaiLihatCerita = Date.now();
  let durasiCeritaTercatat = false;

  function catatDurasiCeritaSelesai() {
    if (durasiCeritaTercatat) return;
    durasiCeritaTercatat = true;
    const durasi = Math.max(0, Date.now() - waktuMulaiLihatCerita);
    totalDurasiCerita += durasi;
    sessionStorage.setItem(KUNCI_TOTAL_CERITA, String(totalDurasiCerita));
    catat('cerita_terlihat', `halaman=${path} | durasi_ms=${durasi}`);
  }

  window.addEventListener('beforeunload', catatDurasiCeritaSelesai);
  window.addEventListener('pagehide', catatDurasiCeritaSelesai);

  document.querySelectorAll('.btn-lanjut-cerita, #btn-ke-koleksi, .btn-ke-koleksi').forEach(btn => {
    btn.addEventListener('click', catatDurasiCeritaSelesai);
  });
}

// ==========================================================================
// 5. NAVIGASI RESPONSIF & PENCATATAN KLIK
// ==========================================================================

function inisialisasiNavigasiGlobal() {
  // Hitung setiap klik pengunjung (bukan klik di dashboard peneliti / panel peneliti)
  if (!window.location.pathname.endsWith('researcher-dashboard.html')) {
    document.addEventListener('click', (e) => {
      if (e.target.closest && e.target.closest('.panel-peneliti-wrapper')) return;
      sessionStorage.setItem(KUNCI_KLIK, String(hitungKlik() + 1));
    }, true);
  }

  const btnHamburger = document.getElementById('btn-hamburger');
  const navDrawer = document.getElementById('nav-drawer-mobile');

  if (btnHamburger && navDrawer) {
    btnHamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = btnHamburger.classList.toggle('aktif');
      navDrawer.classList.toggle('buka', isOpen);
      btnHamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    });

    navDrawer.querySelectorAll('.nav-link-mobile').forEach((link) => {
      link.addEventListener('click', () => {
        btnHamburger.classList.remove('aktif');
        navDrawer.classList.remove('buka');
        btnHamburger.setAttribute('aria-expanded', 'false');
        navDrawer.setAttribute('aria-hidden', 'true');
      });
    });

    document.addEventListener('click', (e) => {
      if (!btnHamburger.contains(e.target) && !navDrawer.contains(e.target)) {
        btnHamburger.classList.remove('aktif');
        navDrawer.classList.remove('buka');
        btnHamburger.setAttribute('aria-expanded', 'false');
        navDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Delegasi klik tautan navigasi tunggal
  document.addEventListener('click', (e) => {
    const targetLink = e.target.closest('.nav-link, .nav-link-mobile, .nav-sublink, .brand-logo, .btn-hero-cta, .btn-nav-action');
    if (targetLink) {
      let label = targetLink.dataset.nav;
      if (!label) {
        if (targetLink.classList.contains('brand-logo')) label = 'Home';
        else label = targetLink.textContent.trim();
      }
      if (label) {
        catat('navigasi_klik', label);
      }
    }
  });
}

// ==========================================================================
// 6. PANEL STATISTIK MINI PENELITI (ASIDE ACCORDION)
// ==========================================================================

function perbaruiStatPeneliti() {
  const infoKode = document.getElementById('info-kode-peserta');
  const infoKondisi = document.getElementById('info-kondisi-aktif');
  const badgeLog = document.getElementById('badge-total-log');
  const infoWaktu = document.getElementById('info-waktu-ms');

  if (infoKode) infoKode.textContent = kodePeserta;
  if (infoKondisi) infoKondisi.textContent = `Kondisi ${kondisi}`;
  if (badgeLog) badgeLog.textContent = `${log.length} baris`;
  if (infoWaktu) {
    const awal = waktuAwalEpoch || parseInt(sessionStorage.getItem(KUNCI_WAKTU_MULAI) || '0', 10);
    infoWaktu.textContent = awal ? `${(Math.max(0, Date.now() - awal) / 1000).toFixed(1)} detik` : '0 detik';
  }
}

function inisialisasiPanelPenelitiAside() {
  const panelPenelitiWrapper = document.querySelector('.panel-peneliti-wrapper');
  if (panelPenelitiWrapper) {
    panelPenelitiWrapper.style.display = 'block'; // panel selalu tampil di landing page (untuk peneliti dan peserta)
  }

  const tombolUnduh = document.getElementById('tombol-unduh');
  if (tombolUnduh) tombolUnduh.addEventListener('click', unduhCSV);

  const tombolHapus = document.getElementById('tombol-hapus');
  if (tombolHapus) {
    tombolHapus.addEventListener('click', () => {
      if (confirm('Apakah Anda yakin ingin menghapus seluruh log pengujian yang tersimpan di browser ini?')) {
        log = [];
        simpanLog();
        const isiLog = document.getElementById('isi-log');
        if (isiLog) isiLog.innerHTML = '';
        perbaruiStatPeneliti();
      }
    });
  }

  const isiLog = document.getElementById('isi-log');
  if (isiLog) {
    isiLog.innerHTML = '';
    log.forEach(tambahBarisTabel);
  }

  setInterval(perbaruiStatPeneliti, 1000);
}

function tambahBarisTabel(b) {
  const isiLog = document.getElementById('isi-log');
  if (!isiLog) return;
  const tr = document.createElement('tr');
  const waktuWib = b.waktu_wib || formatWIB(b.waktu);
  [waktuWib, b.peserta, b.kondisi, b.kejadian, b.jumlah_klik !== undefined ? b.jumlah_klik : '-', detikBaris(b)].forEach((nilai) => {
    const td = document.createElement('td');
    td.textContent = nilai;
    tr.appendChild(td);
  });
  isiLog.prepend(tr);
}

// Inisialisasi saat dokumen siap
// The Glass Collection berada di dalam halaman Collection (panel), jadi tidak ada lagi sebagai menu sendiri di navbar.
// Menu "Glasswaste Value?" tetap menjadi menu sendiri di navbar.
function inisialisasiSubmenuCollection() {
  document.querySelectorAll('#nav-links-desktop a[href^="the-glass-collection.html"], .nav-links-mobile a[href^="the-glass-collection.html"]')
    .forEach((el) => el.remove());
}

function terapkanMerek() {
  document.querySelectorAll('.brand-nama').forEach((el) => { el.textContent = MEREK.nama; });
  document.querySelectorAll('.brand-tagline').forEach((el) => { el.textContent = MEREK.tagline; });
}

document.addEventListener('DOMContentLoaded', () => {
  terapkanMerek();
  inisialisasiSubmenuCollection();
  inisialisasiSesi();
  inisialisasiHalamanCerita();
  inisialisasiNavigasiGlobal();
  inisialisasiPanelPenelitiAside();
  inisialisasiNavbarHeroScroll();
  inisialisasiStorytellingInteractive();
});

// ==========================================================================
// 7. STORYTELLING INTERACTIVE CARDS & MODAL REVEAL
// ==========================================================================

const DATA_STORY_CARDS = {
  1: {
    badge: 'Tahap 01 · Origin',
    title: 'Glass Waste: Penyelamatan Limbah Pesisir',
    photo: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    desc: 'Diperlukan lebih dari 1.000 tahun bagi botol dan pecahan kaca untuk terurai secara alami di alam liar. Bersama komunitas pesisir dan bank sampah terakreditasi di Jawa Timur, kami mengumpulkan botol kaca tak terpakai dan pecahan kaca yang terdampar di pantai. Setiap pecahan dicuci secara higienis, dibersihkan dari kontaminan, dan disterilkan sebelum masuk ke meja studio kami sebagai batu mentah permata alternatif.'
  },
  2: {
    badge: 'Tahap 02 · Grading',
    title: 'Selection: Kurasi Warna Alami & Integritas',
    photo: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80',
    desc: 'Tidak semua kaca dapat dijadikan perhiasan mewah. Kami melakukan pemilahan manual yang ketat terhadap ketebalan, saturasi warna, dan kejernihan optik. Kami mempertahankan warna alami kaca asli: Emerald Green dari botol mineral klasik, Seafoam Blue dari kaca vintage pesisir, dan Warm Amber dari botol kaca obat tradisional. Kami tidak pernah menggunakan pewarna kimia sintetis; kemurnian warna adalah keaslian sejarah material itu sendiri.'
  },
  3: {
    badge: 'Tahap 03 · Lapidary',
    title: 'Transformation: Pemotongan Dingin & Pengasahan Faset',
    photo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    desc: 'Untuk menjaga jejak karbon tetap rendah, kami menghindari teknik peleburan ulang menggunakan tungku suhu tinggi yang boros energi. Sebaliknya, kami menggunakan teknik cold-working lapidary tradisional dengan pelumas air resirkulasi. Pengrajin ahli kami memotong kaca secara dingin dan mengasah bidang faset geometris mikro di atas piringan intan (diamond lap wheel), menghasilkan pembiasan cahaya cemerlang setara batu permata alami.'
  },
  4: {
    badge: 'Tahap 04 · Metalsmith',
    title: 'Crafting: Penempaan Perak Murni 925 Kustom',
    photo: 'https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&w=1200&q=80',
    desc: 'Karena setiap pecahan kaca memiliki geometri organik yang unik, perhiasan kami tidak dapat diproduksi secara massal dengan cetakan pabrik. Empu perak kami di Surabaya menempa rangka perak murni 925 (sterling silver) secara individu dengan teknik mangkuk tertutup (bezel setting) dan cakar halus (prong setting). Setiap dudukan dibentuk presisi mengikuti kontur kaca untuk memastikan keamanan dan kenyamanan maksimal saat dikenakan.'
  },
  5: {
    badge: 'Tahap 05 · Heirloom',
    title: 'Finished Jewelry: Pemolesan Cermin & Cap Mutu',
    photo: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
    desc: 'Tahap akhir adalah pemolesan tangan berlapis (high-mirror luster buffing) untuk memberikan kilau logam mulia yang mewah dan tahan lama. Setiap perhiasan diinspeksi secara mikroskopis terhadap kekuatan dudukan, kenyamanan sentuhan kulit, serta dibubuhi cap keaslian (hallmark) perak 925 Artistica Jewelry. Kini, sebutir pecahan kaca yang pernah terlupakan telah siap menjadi pusaka perhiasan yang menemani perjalanan hidup Anda.'
  }
};

function inisialisasiStorytellingInteractive() {
  const storyCards = document.querySelectorAll('.story-card-btn');
  const modalOverlay = document.getElementById('story-modal-overlay');
  const modalCloseBtn = document.getElementById('btn-close-story-modal');
  const modalDoneBtn = document.getElementById('btn-modal-done');
  const modalPhoto = document.getElementById('modal-story-img');
  const modalBadge = document.getElementById('modal-story-badge');
  const modalTitle = document.getElementById('modal-story-title');
  const modalDesc = document.getElementById('modal-story-desc');

  if (!modalOverlay) return;

  function bukaModalStory(stepId) {
    const data = DATA_STORY_CARDS[stepId];
    if (!data) return;

    if (modalPhoto) modalPhoto.src = data.photo;
    if (modalBadge) modalBadge.textContent = data.badge;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;

    modalOverlay.classList.add('buka');
    modalOverlay.setAttribute('aria-hidden', 'false');
    catat('cerita_kartu_klik', `Tahap ${stepId}: ${data.title}`);
  }

  function tutupModalStory() {
    modalOverlay.classList.remove('buka');
    modalOverlay.setAttribute('aria-hidden', 'true');
  }

  storyCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      const step = btn.dataset.step;
      bukaModalStory(step);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', tutupModalStory);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', tutupModalStory);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) tutupModalStory();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('buka')) {
      tutupModalStory();
    }
  });
}

function inisialisasiNavbarHeroScroll() {
  const navbar = document.getElementById('header-navbar');
  const tombolHeroHow = document.getElementById('tombol-hero-how');

  if (navbar && navbar.classList.contains('navbar-transparent')) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.remove('navbar-transparent');
        navbar.classList.add('navbar-scrolled');
      } else {
        navbar.classList.add('navbar-transparent');
        navbar.classList.remove('navbar-scrolled');
      }
    }, { passive: true });
  }

  if (tombolHeroHow) {
    tombolHeroHow.addEventListener('click', (e) => {
      e.preventDefault();
      const targetSec = document.getElementById('how-its-made');
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
        catat('navigasi_klik', "How It's Made (Hero Scroll)");
      }
    });
  }
}
