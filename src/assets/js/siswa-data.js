/*!
 * SIAKAD SMAN 66 Jakarta — Data Siswa (client-side store)
 *
 * Layer penyimpanan data siswa berbasis LocalStorage + mock data seed.
 * Murni JavaScript vanilla, tanpa backend dan tanpa dependency eksternal.
 *
 * Key LocalStorage: siakad_siswa
 */
(function (global) {
  'use strict';

  /* Nama key LocalStorage — jelas & spesifik untuk modul ini */
  var STORE_KEY = 'siakad_siswa';

  /* ==================================================================
   * MOCK DATA SEED
   * Data simulasi tanpa identitas pribadi, dipakai saat LocalStorage kosong.
   * ================================================================== */
  var SEED = [
    { id: 1, jenisKelamin: 'Laki-laki', status: 'Aktif', kelas: 'XII MIPA 1', rombel: 'Rombel 1', tahunMasuk: '2024', program: 'Reguler' },
    { id: 2, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'XI MIPA 2', rombel: 'Rombel 1', tahunMasuk: '2025', program: 'Reguler' },
    { id: 3, jenisKelamin: 'Laki-laki', status: 'Aktif', kelas: 'X-1', rombel: 'Rombel 1', tahunMasuk: '2026', program: 'Afirmasi' },
    { id: 4, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'XII IPS 1', rombel: 'Rombel 2', tahunMasuk: '2024', program: 'Reguler' },
    { id: 5, jenisKelamin: 'Laki-laki', status: 'Pindah', kelas: 'XI IPS 2', rombel: 'Rombel 2', tahunMasuk: '2025', program: 'Reguler', keterangan: 'Data simulasi status pindah' },
    { id: 6, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'X-4', rombel: 'Rombel 2', tahunMasuk: '2026', program: 'Prestasi' },
    { id: 7, jenisKelamin: 'Laki-laki', status: 'Aktif', kelas: 'XII MIPA 3', rombel: 'Rombel 1', tahunMasuk: '2024', program: 'Reguler' },
    { id: 8, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'XI MIPA 1', rombel: 'Rombel 1', tahunMasuk: '2025', program: 'Reguler' },
    { id: 9, jenisKelamin: 'Laki-laki', status: 'Aktif', kelas: 'XII IPS 2', rombel: 'Rombel 2', tahunMasuk: '2024', program: 'Reguler' },
    { id: 10, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'X-2', rombel: 'Rombel 1', tahunMasuk: '2026', program: 'Reguler' },
    { id: 11, jenisKelamin: 'Laki-laki', status: 'Aktif', kelas: 'XI IPS 1', rombel: 'Rombel 2', tahunMasuk: '2025', program: 'Reguler' },
    { id: 12, jenisKelamin: 'Perempuan', status: 'Nonaktif', kelas: 'X-3', rombel: 'Rombel 2', tahunMasuk: '2026', program: 'Reguler' },
    { id: 13, jenisKelamin: 'Laki-laki', status: 'Lulus', kelas: 'XII MIPA 2', rombel: 'Rombel 1', tahunMasuk: '2024', program: 'Reguler' },
    { id: 14, jenisKelamin: 'Perempuan', status: 'Aktif', kelas: 'XI MIPA 3', rombel: 'Rombel 1', tahunMasuk: '2025', program: 'Reguler' }
  ].map(function (record) {
    var suffix = String(record.id).padStart(2, '0');
    return Object.assign({
      nisn: '00000000' + String(record.id).padStart(2, '0'),
      nis: 'D-' + suffix,
      nama: 'Siswa Demo ' + suffix,
      tempatLahir: 'Kota Contoh',
      tanggalLahir: '2007-01-01',
      agama: 'Tidak ditentukan',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      telepon: '0000000000',
      email: 'siswa.demo' + suffix + '@example.invalid',
      alamat: 'Alamat Demo ' + suffix,
      provinsi: 'Wilayah Contoh',
      kota: 'Kota Contoh',
      kecamatan: 'Kecamatan Contoh',
      namaAyah: 'Wali Demo ' + suffix,
      namaIbu: 'Wali Alternatif Demo ' + suffix,
      teleponOrtu: '0000000000',
      pekerjaanOrtu: 'Tidak ditentukan',
      keterangan: ''
    }, record);
  });

  /* Default setiap field — mencegah undefined pada data versi lama */
  var FIELD_DEFAULTS = {
    id: null, nisn: '', nis: '', nama: '', jenisKelamin: '', tempatLahir: '',
    tanggalLahir: '', agama: '', status: 'Aktif', kelas: '', rombel: '',
    tahunMasuk: '', tahunAjaran: '2026/2027', semester: 'Ganjil', telepon: '',
    email: '', alamat: '', provinsi: '', kota: '', kecamatan: '', namaAyah: '',
    namaIbu: '', teleponOrtu: '', pekerjaanOrtu: '', program: 'Reguler', keterangan: ''
  };

  /* ================= UTILITIES ================= */

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /* Pastikan setiap record memiliki seluruh field yang dikenal */
  function normalize(rec) {
    var out = {};
    Object.keys(FIELD_DEFAULTS).forEach(function (k) {
      var v = (rec && rec[k] !== undefined && rec[k] !== null) ? rec[k] : FIELD_DEFAULTS[k];
      out[k] = (typeof v === 'string') ? v.trim() : v;
    });
    return out;
  }

  function persist(list) {
    try {
      global.localStorage.setItem(STORE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      throw new Error('Gagal menyimpan data siswa ke LocalStorage: ' + e.message);
    }
  }

  /* ================= CORE LAYER ================= */

  /* Ambil seluruh data siswa. Seed otomatis dipakai jika storage kosong */
  function all() {
    var data;
    var raw;
    try {
      raw = global.localStorage.getItem(STORE_KEY);
    } catch (e) {
      throw new Error('Gagal membaca data siswa dari LocalStorage: ' + e.message);
    }

    if (raw === null) {
      data = clone(SEED);
      persist(data);
      return data;
    }

    try {
      data = JSON.parse(raw);
    } catch (e) {
      throw new Error('Data siswa di LocalStorage tidak valid. Data tidak diubah; bersihkan atau perbaiki penyimpanan secara manual.');
    }

    if (!Array.isArray(data)) {
      throw new Error('Format data siswa di LocalStorage tidak valid. Data tidak diubah.');
    }
    return data.map(normalize);
  }

  /* Ambil satu siswa berdasarkan id */
  function getById(id) {
    var list = all();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) return list[i];
    }
    return null;
  }

  /* Tentukan id berikutnya */
  function nextId(list) {
    var max = 0;
    list.forEach(function (r) {
      var n = parseInt(r.id, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return max + 1;
  }

  /* Tambah siswa baru */
  function insert(rec) {
    var list = all();
    var record = normalize(rec);
    record.id = nextId(list);
    list.push(record);
    persist(list);
    return record;
  }

  /* Perbarui siswa berdasarkan id */
  function update(id, patch) {
    var list = all();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) {
        var merged = normalize(Object.assign({}, list[i], patch));
        merged.id = list[i].id;
        list[i] = merged;
        persist(list);
        return merged;
      }
    }
    return null;
  }

  /* Hapus siswa berdasarkan id */
  function remove(id) {
    var list = all();
    var removed = null;
    var next = [];
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) {
        removed = list[i];
      } else {
        next.push(list[i]);
      }
    }
    if (removed) persist(next);
    return removed;
  }

  /* Kembalikan storage ke seed (opsional, untuk keperluan demo) */
  function reset() {
    var data = clone(SEED);
    persist(data);
    return data;
  }

  /* Cek duplikasi nilai field (NISN/NIS) terhadap siswa lain */
  function isDuplicate(field, value, excludeId) {
    if (!value) return false;
    var list = all();
    var v = String(value).trim().toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(excludeId)) continue;
      if (String(list[i][field] || '').trim().toLowerCase() === v) return true;
    }
    return false;
  }

  /* ================= EXPORT ================= */
  var api = {
    STORE_KEY: STORE_KEY,
    all: all,
    getById: getById,
    insert: insert,
    update: update,
    remove: remove,
    reset: reset,
    isDuplicate: isDuplicate
  };

  global.SiswaDB = api;

  /* dukungan pengujian CommonJS (Node) — tidak dipakai di browser */
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
