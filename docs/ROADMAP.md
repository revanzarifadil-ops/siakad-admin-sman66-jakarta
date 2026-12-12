# ROADMAP SIAKAD SMAN 66 JAKARTA

> Status saat audit: fitur data master, laporan, dan cetak tersedia sebagai
> prototype client-side. QA browser alur utama selesai. GitHub Pages dibangun
> dari branch `main` dan folder root. Repository serta website publik atas
> persetujuan pemilik. Jadwal, presensi, nilai, dan pengaturan tetap menjadi
> pekerjaan lanjutan.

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
  lama dipertahankan lokal; `main` remote memakai snapshot awal mandiri dan
  satu commit entry point Pages.
- GitHub: repository `siakad-admin-sman66-jakarta` bersifat PUBLIC atas
  persetujuan pemilik. GitHub Pages aktif dari `main:/` dan build berhasil:
  https://revanzarifadil-ops.github.io/siakad-admin-sman66-jakarta/
- Keamanan publikasi: snapshot remote mengecualikan `design/`, duplikat
  bertingkat, dan riwayat `master`; hanya ikon akademik generik yang disertakan.
  Jangan push atau gabungkan riwayat lama sebelum metadata dan asetnya ditinjau.
