# PROJECT STATUS — SIAKAD SMAN 66 JAKARTA

> Audit terbaru: fitur data siswa, guru, kelas/rombel, mata pelajaran, laporan,
> dan pratinjau cetak berjalan client-side. Jadwal, presensi, nilai, dan
> pengaturan belum menjadi alur fungsional. QA browser untuk alur utama selesai.
> GitHub Pages telah dibangun dari `main:/` dan tersedia di
> https://revanzarifadil-ops.github.io/siakad-admin-sman66-jakarta/. Repository
> dan website bersifat publik atas persetujuan pemilik. Lihat README untuk
> batasan dan status keamanan.

## PROJECT

SIAKAD SMAN 66 Jakarta

Catatan:
Project ini berbeda dari SIMSARPRAS UNPAM.

---

## MILESTONE 1 — PERENCANAAN & UI

Status: SELESAI

Sudah tersedia:

- Struktur project
- PERANCANGAN.md
- Hirarki menu
- User Flow
- ER-D Mermaid
- Google Stitch
- Figma
- Design System awal
- Dashboard
- Data Siswa
- Form Siswa
- Laporan Akademik
- Print Preview
- Screenshot final
- Link Stitch
- Link Figma

Screenshot berada di:

design/screenshots/

---

## MILESTONE 2 — SLICING & LAYOUTING

Status: BELUM DIMULAI

Target utama:

src/layout.html

Komponen:

- Navigation Rail
- Header / Command Bar
- Main Content
- Responsive Layout
- Footer bila diperlukan

Milestone 2 dikerjakan setelah audit hasil export Stitch.

---

## MILESTONE 3 — IMPLEMENTASI

Status: BERJALAN

Target:

- Dashboard interaktif
- Data Siswa
- Tambah/Edit siswa
- Hapus siswa
- Modal konfirmasi
- Search/filter
- LocalStorage
- Form validation
- Chart.js
- Laporan
- Print Preview
- Responsive UI
- GitHub
- Vercel

### Modul Guru & Tenaga Kependidikan — SELESAI

Modul Guru & Tenaga Kependidikan sudah diimplementasikan (client-side, tanpa backend).

File:

- src/data-guru.html — halaman daftar, search, filter, pagination, CRUD, modal detail/form/hapus
- src/assets/js/guru-data.js — layer data LocalStorage (key: siakad_guru)

Fitur yang dicapai:

- List pegawai dengan stat cards (Total, Guru, Tendik, Keaktifan)
- Tambah pegawai (modal form + validasi)
- Detail pegawai (modal read-only)
- Edit pegawai (prefill, ID stabil, tidak bertabrakan dengan record lain)
- Hapus pegawai (modal konfirmasi)
- Search (lokal & global), filter Jenis / Kepegawaian (ASN) / Keaktifan
- Pagination (10/25/50 baris per halaman) + penyesuaian halaman setelah filter/hapus
- Empty state: data kosong dan hasil pencarian tidak ditemukan
- Cek duplikasi NIP / NUPTK / Email (pengecualian record sendiri saat edit)
- NIP & NUPTK opsional (tidak wajib untuk seluruh pegawai)
- Render teks aman (escaping HTML) untuk seluruh input user
- Export CSV daftar pegawai
- Kategori: Guru & Tenaga Kependidikan; status: Aktif / Nonaktif (Cuti)
- Integrasi minimal: navigasi Dashboard ke data-guru.html

Model data (src/assets/js/guru-data.js):

- id (numerik, unik, stabil, tidak berubah saat edit)
- nama, nip, nuptk, email, telepon
- jenisPegawai (Guru / Tenaga Kependidikan)
- mapelJabatan, statusAsn (PNS / PPPK / Non-ASN), golongan
- statusKeaktifan (Aktif / Nonaktif), keterangan

Catatan teknis:

- Storage key terpisah: siakad_guru (tidak bertabrakan dengan siakad_siswa)
- Seed 8 data fiktif hanya diisi saat storage belum diinisialisasi
- Array kosong setelah seluruh data dihapus tetap kosong setelah refresh
- Dashboard membaca ringkasan pegawai dari GuruDB; jadwal dan presensi tetap
  berupa data demonstrasi.

### Modul Kelas & Rombel — SELESAI

Modul Kelas & Rombongan Belajar sudah diimplementasikan (client-side, tanpa backend).

File:

- src/data-kelas.html — halaman daftar, search, filter, pagination, CRUD, modal detail/form/hapus
- src/assets/js/kelas-data.js — layer data LocalStorage (key: siakad_kelas)

Fitur yang dicapai:

- List rombel dengan stat cards (Total, Kelas X, Kelas XI, Kelas XII)
- Tambah rombel (modal form + validasi)
- Detail rombel (modal read-only, termasuk jumlah siswa terdaftar)
- Edit rombel (prefill, ID stabil, tidak bertabrakan dengan record lain)
- Hapus rombel (modal konfirmasi + pencegahan hapus saat masih ada siswa)
- Search (lokal & global), filter Tingkat / Tahun Ajaran / Status
- Pagination (10/25/50 baris per halaman) + penyesuaian halaman setelah filter/hapus
- Empty state: data kosong dan hasil pencarian tidak ditemukan
- Validasi duplikasi nama rombel pada tahun ajaran + semester yang sama
- Validasi kapasitas (1–60) dan referensi wali kelas
- Render teks aman (escaping HTML) untuk seluruh input user
- Export CSV daftar rombel
- Status: Aktif / Nonaktif

Model data (src/assets/js/kelas-data.js):

- id (numerik, unik, stabil, tidak berubah saat edit)
- nama (mis. X-1, XI-1, XII-2), tingkat (Kelas X / XI / XII)
- jurusan (Umum Fase E, Umum/MIPA/IPS Fase F), ruang
- waliKelasId (ID guru dari siakad_guru — relasi, bukan nama)
- kapasitas, tahunAjaran, semester, status, keterangan

Relasi & batasan:

- Wali kelas bersumber dari GuruDB (hanya guru aktif), menyimpan ID guru.
- Jika guru wali kelas tidak ditemukan/dihapus, nama wali ditampilkan kosong (tidak error).
- Jumlah siswa dihitung dari SiswaDB dengan mencocokkan field `kelas` siswa terhadap
  `nama` rombel. Siswa saat ini menyimpan kelas sebagai teks (mis. "X-1", "XII MIPA 1"),
  BUKAN ID rombel — sehingga hanya rombel dengan nama yang persis sama yang terhitung.
  Tidak ada migrasi data siswa pada task ini.
- Penghapusan rombel yang masih memiliki siswa dicegah (dengan pesan jumlah siswa);
  tidak ada cascade delete.

Catatan teknis:

- Storage key terpisah: siakad_kelas (tidak bertabrakan dengan siakad_siswa / siakad_guru)
- Seed 6 rombel fiktif hanya diisi saat key belum ada (bukan saat array kosong)
- Dashboard membaca ringkasan rombel dari KelasDB; relasi siswa tetap memakai
  nama kelas berupa teks seperti dijelaskan di atas.
- Navigasi sidebar Kelas & Rombel telah disambung ke data-kelas.html di seluruh halaman

Browser QA:

- Smoke test 10 halaman HTML: tidak ditemukan JavaScript `pageerror`.
- Login/logout dan redirect ke login tanpa sesi berhasil.
- CRUD, pencarian, dan filter mapel, guru, kelas/rombel, serta siswa diuji;
  record QA sementara telah dihapus secara selektif.
- Filter periode laporan diteruskan ke pratinjau cetak; empty state dan
  predikat laporan diperiksa.
- Dashboard, mapel, dan laporan diuji pada lebar mobile 390 px tanpa overflow
  horizontal dokumen.
- Peringatan Tailwind CDN untuk penggunaan produksi muncul; ini expected untuk
  prototype yang memuat Tailwind dari CDN.
- Tidak ada runner Node.js/npm atau package manifest, sehingga build, lint,
  dan `npm audit` tidak dapat dijalankan.

---

## CURRENT TASK

Modul utama yang tersedia: siswa, guru/tendik, kelas/rombel, mata pelajaran,
laporan, dan pratinjau cetak. Jadwal, presensi, nilai, dan pengaturan belum
diimplementasikan sebagai alur fungsional.

Git dan GitHub CLI terpasang serta autentikasi HTTPS berhasil. Repository
`siakad-admin-sman66-jakarta` bersifat PUBLIC atas persetujuan pemilik; Pages
dikonfigurasi dari branch `main`, folder `/`, dan build berhasil. `index.html`
di root mengarahkan ke `src/login.html` menggunakan path relatif. Snapshot
remote berisi dua commit yang dimulai dari root commit mandiri, tanpa membawa
riwayat `master`. Branch `master` beserta dua commit lamanya tetap utuh secara
lokal; riwayat tersebut memuat email pribadi penulis serta screenshot dan logo
yang tidak diverifikasi, sehingga tidak diunggah. Snapshot remote mengecualikan
`design/` dan memakai ikon akademik generik.
