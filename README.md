# SIAKAD Admin — SMAN 66 Jakarta

Prototype antarmuka Sistem Informasi Akademik untuk tugas/demonstrasi pengelolaan
data akademik. Aplikasi berjalan seluruhnya di browser dan belum terhubung ke
backend maupun basis data server.

## Tujuan

Mendemonstrasikan alur kerja admin akademik dengan halaman yang saling
terhubung, formulir CRUD, pencarian/filter, laporan, dan pratinjau cetak.
Aplikasi ini bukan sistem resmi sekolah dan tidak ditujukan untuk mengelola
data nyata.

## Fitur

- Login dan logout mode demo.
- Dashboard dengan ringkasan yang dihitung dari data lokal.
- CRUD dan pencarian/filter untuk data siswa, guru/tenaga kependidikan,
  rombongan belajar, dan mata pelajaran.
- Laporan akademik dengan filter tahun ajaran dan semester.
- Pratinjau/cetak laporan serta ekspor CSV.
- Validasi formulir, notifikasi, dialog konfirmasi, dan penyimpanan browser.
- Tata letak responsif.

Jadwal, presensi, nilai, dan pengaturan hanya ditampilkan sebagai elemen
konseptual pada dashboard; modul-modul tersebut belum memiliki alur kerja
fungsional yang lengkap.

## Teknologi

- HTML, CSS, dan JavaScript vanilla.
- Tailwind CSS, Chart.js, Google Fonts, dan Material Symbols yang dimuat dari
  CDN.
- `LocalStorage` dan `sessionStorage` browser.

Tidak ada `package.json`, lockfile, atau skrip build/test Node.js. Karena itu
Node.js/npm dan `npm audit` tidak diperlukan untuk menjalankan source saat ini.
Aset CDN memerlukan koneksi internet.

## Menjalankan

1. Buka website yang dipublikasikan di
   [GitHub Pages](https://revanzarifadil-ops.github.io/siakad-admin-sman66-jakarta/),
   atau sajikan folder proyek melalui server web statis (misalnya ekstensi Live
   Server di VS Code) dan buka `index.html`.
2. Pada halaman login, gunakan username `admin` dan isi kolom kata sandi dengan
   teks apa pun untuk masuk ke mode demo.
3. Setelah masuk, navigasikan melalui menu samping.

Login hanya membuat penanda sesi di `sessionStorage`; username dan kata sandi
tidak divalidasi oleh layanan autentikasi. Jangan gunakan pola ini untuk
autentikasi produksi. Repository dan website Pages bersifat PUBLIC; siapa pun
dapat melihat source code dan membuka website. Login demo bukan pembatas akses.

## Data dan batasan

- Data awal sepenuhnya berupa data simulasi dengan nama dan kontak placeholder.
- Perubahan disimpan di browser yang sedang digunakan, tidak tersinkron ke
  perangkat lain, tidak terenkripsi, dan dapat hilang saat data situs dihapus.
- Seed hanya dimuat ketika key penyimpanan modul belum ada. LocalStorage lama
  pada browser yang sudah pernah menjalankan versi sebelumnya tidak otomatis
  diganti; periksa dan hapus data demo lama dari penyimpanan browser sebelum
  menggunakannya atau membagikan screenshot.
- Jangan memasukkan data pribadi siswa/guru, kredensial, atau rahasia lain.

## Struktur

```text
.
├── index.html              # Entry point GitHub Pages, mengarah ke src/login.html
├── design/                 # Referensi lokal, dikecualikan sampai aset diverifikasi
├── docs/                   # Perancangan, status proyek, dan roadmap
└── src/
    ├── assets/
    │   ├── img/            # Ikon akademik generik, bukan logo resmi sekolah
    │   └── js/             # Data lokal, guard sesi, dan utilitas CSV
    ├── dashboard.html
    ├── data-siswa.html
    ├── form-siswa.html
    ├── data-guru.html
    ├── data-kelas.html
    ├── data-mapel.html
    ├── laporan.html
    ├── print-laporan.html
    └── login.html
```

Folder `SIAKAD-Admin/` bertingkat adalah salinan proyek, bukan bagian dari
struktur aplikasi utama, dan dikecualikan dari Git oleh `.gitignore`.

## Status keamanan dan pengembangan

Prototype/tugas akademik; belum siap produksi. Tidak ada backend, kontrol akses
server, audit trail, sinkronisasi Dapodik, atau penyimpanan aman. Semua logika
dan data client-side dapat diperiksa atau diubah pengguna browser.

Screenshot dan aset referensi desain tidak disertakan pada snapshot publik;
beberapa aset lokal belum diverifikasi untuk publikasi. Aplikasi memakai ikon
akademik generik, bukan logo resmi sekolah. Snapshot `main` dimulai dari root
commit baru dan tidak membawa riwayat lama. Branch `master` lokal yang memuat
metadata penulis dan aset historis tetap dipertahankan lokal, tidak diunggah;
jangan push atau menggabungkan riwayat tersebut sebelum ditinjau. `.gitignore`
mencegah aset baru di `/design/` ikut ter-stage secara tidak sengaja, tetapi
tidak menghapus file yang sudah tracked.

Belum ada file lisensi; hak penggunaan ulang source dan aset belum dinyatakan.
