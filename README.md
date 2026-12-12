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

1. Sajikan folder proyek melalui server web statis (misalnya ekstensi Live
   Server di VS Code) atau buka `src/login.html` langsung di browser.
2. Pada halaman login, gunakan username `admin` dan isi kolom kata sandi dengan
   teks apa pun untuk masuk ke mode demo.
3. Setelah masuk, navigasikan melalui menu samping.

Login hanya membuat penanda sesi di `sessionStorage`; username dan kata sandi
tidak divalidasi oleh layanan autentikasi. Jangan gunakan pola ini untuk
autentikasi produksi.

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

Screenshot tidak ditampilkan di README karena aset desain belum layak untuk
publikasi. Beberapa gambar referensi memuat identitas, nomor, kontak, foto, dan
klaim integrasi bergaya nyata yang belum diverifikasi sebagai data fiktif atau
memiliki izin penggunaan. Aplikasi menggunakan ikon akademik generik; gambar
sekolah dan logo asli tetap lokal. `.gitignore` mencegah aset baru di
`/design/` ikut ter-stage secara tidak sengaja, tetapi tidak mengeluarkan file
yang sudah tracked. Beberapa gambar referensi sudah tercatat di riwayat Git;
file asli tetap dipertahankan. Tinjau index dan riwayat sebelum commit/push,
dan jangan jadikan repository publik sebelum semua aset serta hak penggunaannya
terverifikasi.

Belum ada file lisensi; hak penggunaan ulang source dan aset belum dinyatakan.
