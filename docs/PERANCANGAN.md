# PERANCANGAN SISTEM INFORMASI AKADEMIK (SIAKAD)
## SMAN 66 Jakarta

> Dokumen ini menjelaskan rancangan dan ruang lingkup yang direncanakan; tidak
> semua modul yang disebut di dalamnya sudah diimplementasikan. Status aplikasi
> aktual dan batasan demo dijelaskan di README.md.
>
> Screenshot pada `../design/screenshots/` adalah referensi desain yang belum
> dibersihkan untuk publikasi. Gambar memuat identitas, nomor, kontak, foto,
> dan klaim integrasi bergaya nyata yang belum diverifikasi sebagai data
> fiktif atau memiliki izin penggunaan. Repository saat ini publik; aset
> tersebut tetap dikecualikan sampai sanitasi dan hak penggunaannya diverifikasi.

## 1. Deskripsi Sistem

SIAKAD SMAN 66 Jakarta adalah rancangan Admin Panel berbasis web yang digunakan untuk membantu pengelolaan informasi akademik sekolah secara terpusat.

Sistem ini dirancang untuk digunakan oleh administrator akademik dalam mengelola data siswa, guru, kelas, mata pelajaran, jadwal pelajaran, presensi, nilai, dan laporan akademik.

Pengembangan pada tugas ini berfokus pada **Client-Side Programming**, sehingga sistem tidak menggunakan backend dan database server secara langsung. Data pada tahap implementasi dapat menggunakan mock data JavaScript dan LocalStorage.

Antarmuka menggunakan konsep **Glassmorphism** dengan pendekatan desain modern berupa Academic Command Center, slim navigation rail, bento layout, dan komponen akademik yang responsif.

---

## 2. Tujuan Sistem

Tujuan perancangan SIAKAD ini adalah:

1. Membuat antarmuka administrasi akademik yang modern dan mudah digunakan.
2. Mempermudah administrator dalam melihat ringkasan kondisi akademik sekolah.
3. Mempermudah pengelolaan data siswa.
4. Menyediakan form input dan edit data siswa yang terstruktur.
5. Menampilkan informasi presensi dan hasil akademik.
6. Menyediakan laporan akademik yang dapat dilihat dan dicetak.
7. Menerapkan interaktivitas menggunakan JavaScript pada sisi client.
8. Menerapkan desain responsif agar aplikasi dapat digunakan pada berbagai ukuran layar.

---

## 3. Pengguna Sistem

Pengguna utama aplikasi adalah:

### Administrator Akademik

Administrator memiliki akses untuk:

- Melihat dashboard akademik.
- Mengelola data siswa.
- Melihat data guru.
- Mengelola data kelas.
- Melihat mata pelajaran.
- Melihat dan mengatur jadwal pelajaran.
- Mengelola presensi siswa.
- Mengelola nilai siswa.
- Melihat laporan akademik.
- Mencetak laporan.
- Mengakses pengaturan sistem.

---

## 4. Hirarki Menu

Struktur navigasi utama SIAKAD adalah sebagai berikut:

```text
SIAKAD SMAN 66 Jakarta
│
├── Dashboard
│
├── Data Master
│   ├── Data Siswa
│   ├── Guru & Pendidik
│   ├── Rombel & Kelas
│   └── Mata Pelajaran
│
├── Akademik
│   ├── Jadwal Pelajaran
│   ├── Presensi & Absensi
│   └── Nilai & Rapor Siswa
│
├── Laporan
│   └── Laporan Akademik
│
└── Pengaturan Sistem
```

Navigasi pada desain menggunakan **Slim Vertical Navigation Rail** agar area kerja utama lebih luas dan memberikan tampilan yang berbeda dari admin panel konvensional.

---

## 5. Halaman Utama Sistem

### 5.1 Dashboard

Dashboard berfungsi sebagai halaman utama yang menampilkan ringkasan kondisi akademik sekolah.

Informasi yang ditampilkan antara lain:

- Total siswa aktif.
- Total guru dan tenaga pendidik.
- Jumlah rombongan belajar.
- Jumlah mata pelajaran.
- Persentase kehadiran siswa.
- Progress semester.
- Jadwal akademik hari ini.
- Aktivitas akademik terbaru.
- Quick Action.

Dashboard menggunakan konsep **Academic Command Center** dengan layout Bento Grid.

---

### 5.2 Data Siswa

Halaman Data Siswa digunakan untuk melihat dan mengelola data peserta didik.

Fitur utama:

- Pencarian siswa.
- Filter kelas.
- Filter jenis kelamin.
- Filter status siswa.
- Filter tahun masuk.
- Status tab siswa.
- Tabel data siswa.
- Tambah siswa.
- Edit siswa.
- Hapus siswa.
- Detail siswa.
- Pagination.
- Bulk selection.

Contoh data yang ditampilkan:

- NISN.
- Nama siswa.
- Kelas.
- Jenis kelamin.
- Tahun masuk.
- Status siswa.

---

### 5.3 Form Siswa

Halaman Form Siswa digunakan untuk menambahkan atau mengubah data siswa.

Form dibagi menjadi beberapa kelompok:

#### Identitas Siswa

- NISN.
- NIS.
- Nama lengkap.
- Jenis kelamin.
- Tempat lahir.
- Tanggal lahir.
- Agama.
- Status siswa.

#### Data Akademik

- Kelas.
- Rombongan belajar.
- Tahun masuk.
- Tahun ajaran.
- Semester.

#### Kontak dan Alamat

- Nomor telepon.
- Email.
- Alamat.
- Provinsi.
- Kota/Kabupaten.
- Kecamatan.

#### Data Orang Tua / Wali

- Nama ayah/wali.
- Nama ibu.
- Nomor telepon orang tua.
- Pekerjaan orang tua/wali.

Form akan menggunakan JavaScript untuk melakukan validasi input.

Contoh validasi:

- NISN wajib terdiri dari angka.
- NISN memiliki panjang tertentu.
- Nama siswa wajib diisi.
- Kelas wajib dipilih.
- Email harus menggunakan format email yang valid.

---

### 5.4 Laporan Akademik

Halaman Laporan Akademik digunakan untuk melihat rangkuman data akademik berdasarkan filter tertentu.

Filter laporan:

- Jenis laporan.
- Tahun ajaran.
- Semester.
- Kelas.
- Mata pelajaran.

Informasi ringkasan:

- Total siswa.
- Rata-rata nilai.
- Persentase kehadiran.
- Persentase siswa tuntas.

Halaman juga menyediakan:

- Grafik performa akademik.
- Tabel rekap akademik.
- Export Excel.
- Export PDF.
- Cetak laporan.

---

### 5.5 Print Preview

Print Preview merupakan halaman khusus untuk menampilkan dokumen laporan sebelum dicetak.

Print Preview dibuat terpisah dari halaman Laporan Akademik agar layout Admin Panel tidak berubah atau mengalami horizontal overflow.

Dokumen cetak berisi:

- Logo sekolah.
- Nama sekolah.
- Tahun ajaran.
- Semester.
- Tanggal cetak.
- Tabel akademik siswa.
- Status akademik.
- Area tanda tangan.

Pada tahap implementasi, proses cetak dapat menggunakan:

```javascript
window.print();
```

serta CSS:

```css
@media print {
    .no-print {
        display: none;
    }
}
```

---

## 6. User Flow

Alur utama penggunaan sistem:

```mermaid
flowchart TD

A[Dashboard SIAKAD] --> B[Data Siswa]
A --> C[Akademik]
A --> D[Laporan Akademik]

B --> E[Lihat Data Siswa]
E --> F[Tambah Siswa]
E --> G[Edit Siswa]
E --> H[Hapus Siswa]

F --> I[Validasi Form]
G --> I

I --> J{Data Valid?}

J -->|Tidak| K[Tampilkan Pesan Error]
K --> I

J -->|Ya| L[Simpan Data Client-Side]
L --> E

C --> M[Jadwal Pelajaran]
C --> N[Presensi]
C --> O[Nilai Siswa]

D --> P[Filter Laporan]
P --> Q[Tampilkan Rekap Akademik]
Q --> R[Cetak Laporan]
R --> S[Print Preview]
S --> T[Print / Save PDF]
```

---

## 7. Konsep ER-D

Walaupun sistem pada tugas ini tidak menggunakan database server, ER-D dibuat untuk menggambarkan hubungan antar data utama yang digunakan dalam sistem akademik.

```mermaid
erDiagram

    KELAS ||--o{ SISWA : memiliki
    GURU ||--o{ JADWAL : mengajar
    MATA_PELAJARAN ||--o{ JADWAL : digunakan
    KELAS ||--o{ JADWAL : memiliki
    SISWA ||--o{ PRESENSI : memiliki
    JADWAL ||--o{ PRESENSI : mencatat
    SISWA ||--o{ NILAI : memperoleh
    MATA_PELAJARAN ||--o{ NILAI : memiliki

    SISWA {
        int id_siswa
        string nisn
        string nis
        string nama
        string jenis_kelamin
        string tanggal_lahir
        int id_kelas
        int tahun_masuk
        string status
    }

    GURU {
        int id_guru
        string nip
        string nama_guru
        string email
        string status
    }

    KELAS {
        int id_kelas
        string nama_kelas
        string tingkat
        string jurusan
    }

    MATA_PELAJARAN {
        int id_mapel
        string kode_mapel
        string nama_mapel
    }

    JADWAL {
        int id_jadwal
        int id_kelas
        int id_guru
        int id_mapel
        string hari
        string jam
    }

    PRESENSI {
        int id_presensi
        int id_siswa
        int id_jadwal
        string tanggal
        string status_kehadiran
    }

    NILAI {
        int id_nilai
        int id_siswa
        int id_mapel
        float nilai
        string semester
        string tahun_ajaran
    }
```

---

## 8. Konsep Penyimpanan Data

Pada tahap Client-Side Programming, aplikasi tidak menggunakan database server.

Data dapat disimpan menggunakan:

- JavaScript Object / Array.
- JSON Mock Data.
- LocalStorage Browser.

Contoh konsep data:

```javascript
const siswa = [
    {
        id: 1,
        nisn: "0000000000",
        nama: "Siswa Demo 01",
        kelas: "XII IPA 1",
        jenisKelamin: "Laki-laki",
        tahunMasuk: 2024,
        status: "Aktif"
    }
];
```

LocalStorage dapat digunakan agar data tetap tersedia ketika halaman browser dimuat ulang.

---

## 9. Design System

### 9.1 Tema

Tema visual utama:

**Glassmorphism Academic Command Center**

Karakter desain:

- Modern.
- Profesional.
- Ringan.
- Akademik.
- Transparan.
- Responsive.
- Mudah dibaca.

---

### 9.2 Warna

Palet utama menggunakan warna yang menyesuaikan identitas SMAN 66 Jakarta.

Contoh arah warna:

| Fungsi | Warna |
|---|---|
| Primary | Blue |
| Secondary | Navy |
| Accent | Cyan |
| Success | Emerald |
| Warning | Amber |
| Danger | Red / Rose |
| Background | Light Blue / Navy Gradient |
| Glass Surface | Semi Transparent White / Blue |

Nilai HEX final mengikuti hasil Design System dari Stitch/Figma.

---

### 9.3 Typography

Typography menggunakan font sans-serif modern.

Referensi:

**Inter / typography sejenis**

Hierarki typography:

- Page Title.
- Section Title.
- Card Title.
- Body.
- Label.
- Caption.

---

### 9.4 Komponen Reusable

Komponen yang digunakan antara lain:

- Navigation Rail.
- Command Bar.
- Glass Card.
- Button.
- Form Input.
- Select.
- Badge.
- Modal.
- Data Table.
- Pagination.
- Search Bar.
- Filter.
- Chart.
- Timeline.
- Toast / Notification.

---

## 10. Konsep Glassmorphism

Glassmorphism diterapkan pada bagian antarmuka aplikasi dengan karakteristik:

- Background semi transparan.
- Backdrop blur.
- Border transparan.
- Rounded corner.
- Soft shadow.
- Layering antara background dan card.

Glassmorphism tetap memperhatikan keterbacaan sehingga form, tabel, dan teks tidak menggunakan transparansi secara berlebihan.

Halaman dokumen Print Preview tidak menggunakan Glassmorphism karena membutuhkan tampilan formal dan optimal ketika dicetak.

---

## 11. Responsive Design

Layout dirancang untuk dapat beradaptasi pada ukuran layar yang berbeda.

### Desktop

- Slim Navigation Rail.
- Multi-column content.
- Bento Grid.
- Data table penuh.
- Form dua kolom.

### Tablet

- Grid berkurang menjadi dua kolom.
- Navigation dapat diperkecil.
- Table dapat menggunakan responsive container.

### Mobile

- Layout berubah menjadi satu kolom.
- Form menjadi satu kolom.
- Menu dapat ditampilkan melalui tombol toggle.
- Table menyesuaikan dengan horizontal container apabila diperlukan.

---

## 12. Interaktivitas JavaScript

Interaksi yang direncanakan antara lain:

- Toggle navigasi.
- Search data siswa.
- Filter data.
- Tambah data siswa.
- Edit data siswa.
- Hapus data siswa.
- Modal konfirmasi hapus.
- Validasi form.
- Manipulasi DOM.
- LocalStorage.
- Pagination.
- Chart menggunakan Chart.js.
- Print laporan.
- Notifikasi sederhana.

---

## 13. Tools yang Digunakan

Tools yang digunakan pada proses pengembangan:

- Google Stitch.
- Figma.
- Visual Studio Code.
- HTML5.
- CSS3 / Tailwind CSS.
- JavaScript.
- Chart.js.
- Git.
- GitHub.
- Vercel.

---

## 14. Rancangan UI

Referensi visual lokal disimpan di `../design/`, tetapi tidak ditampilkan atau
disertakan dalam commit sampai screenshot, export, logo, foto, data contoh, dan
hak penggunaannya diverifikasi. `.gitignore` mencegah penambahan aset baru,
tetapi tidak mengeluarkan aset yang telah tracked. File asli dipertahankan;
periksa index serta riwayat Git sebelum commit atau push.

---

## 15. Link Google Stitch

Project Google Stitch:

[Klik untuk membuka Project Google Stitch](https://stitch.withgoogle.com/projects/13512938025388818677)

---

## 16. Link Figma

High-Fidelity Design dan Design System:

[Klik untuk membuka Project Figma](https://www.figma.com/design/qKUzYX7e3HQgeEW9hjBs7Q/Untitled?node-id=0-1&t=mxcSXXCsazlk4tma-1)

Pastikan pengaturan sharing Figma menggunakan:

**Anyone with the link can view**

agar rancangan dapat diperiksa oleh dosen.

---

## 17. Struktur Implementasi

Struktur source code yang direncanakan:

```text
SIAKAD-Admin/
│
├── PERANCANGAN.md
├── README.md
│
├── design/
│   ├── stitch/
│   ├── figma/
│   └── screenshots/
│
├── src/
│   ├── layout.html
│   ├── dashboard.html
│   ├── data-siswa.html
│   ├── form-siswa.html
│   ├── laporan.html
│   ├── print-laporan.html
│   │
│   └── assets/
│       ├── css/
│       ├── js/
│       ├── img/
│       └── icons/
│
└── docs/
```

---

## 18. Kesimpulan Perancangan

SIAKAD SMAN 66 Jakarta dirancang sebagai Admin Panel akademik berbasis web dengan pendekatan Glassmorphism dan Academic Command Center.

Sistem memiliki struktur navigasi yang sederhana, desain responsif, pengelolaan data siswa, form input, laporan akademik, serta fitur cetak.

Pada tahap berikutnya rancangan UI dari Google Stitch dan Figma akan diterjemahkan menjadi HTML, CSS, dan JavaScript dengan menggunakan mock data serta penyimpanan client-side.