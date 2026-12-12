# ROADMAP SIAKAD SMAN 66 JAKARTA

> Status saat audit: fitur data master, laporan, dan cetak tersedia sebagai
> prototype client-side. QA browser alur utama selesai. Publikasi GitHub
> terblokir karena Git CLI tidak tersedia dan screenshot/aset serta metadata
> riwayat belum diverifikasi. Jadwal, presensi, nilai, dan pengaturan tetap
> menjadi pekerjaan lanjutan.

PHASE 0
Design & Planning
STATUS: DONE

PHASE 1
Audit Stitch Export

PHASE 2
Master Layout
- navigation rail
- command bar
- content container
- responsive shell

PHASE 3
Dashboard

PHASE 4
Data Siswa

PHASE 5
Client-side CRUD
- add
- edit
- delete
- localStorage

PHASE 5A
Data Guru & Tenaga Kependidikan
STATUS: DONE
- src/data-guru.html (list, search, filter, pagination, CRUD, modal)
- src/assets/js/guru-data.js (localStorage key: siakad_guru)

PHASE 5B
Data Kelas & Rombel
STATUS: DONE
- src/data-kelas.html (list, search, filter, pagination, CRUD, modal detail/form/hapus)
- src/assets/js/kelas-data.js (localStorage key: siakad_kelas)
- relasi wali kelas -> ID guru (siakad_guru), bukan nama
- jumlah siswa dari SiswaDB (siakad_siswa) via pencocokan nama kelas



PHASE 6
Form Validation

PHASE 7
Laporan Akademik

PHASE 8
Print Preview

PHASE 9
Chart.js & UI Interactions

PHASE 10
Responsive QA

PHASE 11
Final QA

PHASE 12
GitHub

PHASE 13
Vercel

RULE:
Do not skip phases unless explicitly instructed.

## Release readiness

- QA browser: login/logout, CRUD master data, filter laporan/cetak, dan
  responsive smoke test selesai; lihat `PROJECT_STATUS.md`.
- Node.js/npm: tidak tersedia dan proyek tidak memiliki `package.json`; tidak
  ada build/lint/npm audit yang dapat dijalankan.
- Git: CLI dan autentikasi HTTPS tersedia. Branch `master` dengan dua commit
  lama dipertahankan lokal; publikasi memakai snapshot awal mandiri di `main`.
- GitHub: repository target PRIVATE dan remote `origin` terkonfigurasi.
  Snapshot bersih mengecualikan folder `design/` dan metadata riwayat lama;
  pertahankan PRIVATE sampai hak aset/riwayat lama diverifikasi.
- Sebelum publikasi: sanitasi screenshot yang memuat contoh identitas/kontak/
  foto dan klaim integrasi bergaya nyata; verifikasi hak aset dan metadata
  penulis commit. Lima screenshot dan satu logo sudah tracked dalam riwayat;
  `.gitignore` tidak menghapusnya. Pilih visibilitas private bila masih ada
  keraguan.
