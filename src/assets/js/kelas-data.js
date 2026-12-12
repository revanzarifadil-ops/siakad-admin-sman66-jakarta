/*!
 * SIAKAD SMAN 66 Jakarta — Data Kelas & Rombel (client-side store)
 *
 * Layer penyimpanan data Rombongan Belajar berbasis LocalStorage + mock data seed.
 * Murni JavaScript vanilla, tanpa backend dan tanpa dependency eksternal.
 *
 * Key LocalStorage: siakad_kelas
 */
(function (global) {
  'use strict';

  var STORE_KEY = 'siakad_kelas';

  /* MOCK DATA SEED (6 Rombel SMAN 66 Jakarta sesuai acuan) */
  var SEED = [
    {
      id: 1,
      nama: 'X-1',
      tingkat: 'Kelas X',
      jurusan: 'Umum (Fase E)',
      waliKelasId: 1,
      kapasitas: 36,
      ruang: 'Ruang Teori R.101',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Unggulan Kurikulum Merdeka'
    },
    {
      id: 2,
      nama: 'X-2',
      tingkat: 'Kelas X',
      jurusan: 'Umum (Fase E)',
      waliKelasId: 2,
      kapasitas: 36,
      ruang: 'Ruang Teori R.102',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Kurikulum Merdeka'
    },
    {
      id: 3,
      nama: 'XI-1',
      tingkat: 'Kelas XI',
      jurusan: 'MIPA (Fase F)',
      waliKelasId: 3,
      kapasitas: 36,
      ruang: 'Ruang Teori R.201',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Peminatan MIPA'
    },
    {
      id: 4,
      nama: 'XI-2',
      tingkat: 'Kelas XI',
      jurusan: 'IPS (Fase F)',
      waliKelasId: 4,
      kapasitas: 36,
      ruang: 'Ruang Teori R.202',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Peminatan IPS'
    },
    {
      id: 5,
      nama: 'XII-1',
      tingkat: 'Kelas XII',
      jurusan: 'MIPA (Fase F)',
      waliKelasId: 6,
      kapasitas: 36,
      ruang: 'Ruang Teori R.301',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Tingkat Akhir MIPA'
    },
    {
      id: 6,
      nama: 'XII-2',
      tingkat: 'Kelas XII',
      jurusan: 'IPS (Fase F)',
      waliKelasId: '',
      kapasitas: 36,
      ruang: 'Ruang Teori R.302',
      tahunAjaran: '2026/2027',
      semester: 'Ganjil',
      status: 'Aktif',
      keterangan: 'Tingkat Akhir IPS'
    }
  ];

  var FIELD_DEFAULTS = {
    id: null,
    nama: '',
    tingkat: 'Kelas X',
    jurusan: 'Umum (Fase E)',
    waliKelasId: '',
    kapasitas: 36,
    ruang: '',
    tahunAjaran: '2026/2027',
    semester: 'Ganjil',
    status: 'Aktif',
    keterangan: ''
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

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
      throw new Error('Gagal menyimpan data kelas ke LocalStorage: ' + e.message);
    }
  }

  function all() {
    var data;
    var raw;
    try {
      raw = global.localStorage.getItem(STORE_KEY);
    } catch (e) {
      throw new Error('Gagal membaca data kelas dari LocalStorage: ' + e.message);
    }

    if (raw === null) {
      data = clone(SEED);
      persist(data);
      return data;
    }

    try {
      data = JSON.parse(raw);
    } catch (e) {
      throw new Error('Data kelas di LocalStorage tidak valid. Data tidak diubah; bersihkan atau perbaiki penyimpanan secara manual.');
    }

    if (!Array.isArray(data)) {
      throw new Error('Format data kelas di LocalStorage tidak valid. Data tidak diubah.');
    }
    return data.map(normalize);
  }

  function getById(id) {
    var list = all();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) return list[i];
    }
    return null;
  }

  function nextId(list) {
    var max = 0;
    list.forEach(function (r) {
      var n = parseInt(r.id, 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return max + 1;
  }

  function checkDuplicate(payload, excludeId) {
    var list = all();
    var errors = [];
    var nama = (payload.nama || '').trim().toLowerCase();
    var tahunAjaran = (payload.tahunAjaran || '').trim();
    var semester = (payload.semester || '').trim();

    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (excludeId != null && String(item.id) === String(excludeId)) continue;
      if (item.nama.trim().toLowerCase() === nama &&
          item.tahunAjaran.trim() === tahunAjaran &&
          item.semester.trim() === semester) {
        errors.push('Rombel "' + payload.nama + '" untuk tahun ajaran ' + tahunAjaran + ' (' + semester + ') sudah terdaftar.');
      }
    }
    return errors;
  }

  function insert(rec) {
    var list = all();
    var record = normalize(rec);
    record.id = nextId(list);
    list.push(record);
    if (!persist(list)) {
      throw new Error('Gagal menyimpan data rombel ke LocalStorage');
    }
    return record;
  }

  function update(id, patch) {
    var list = all();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) {
        var merged = normalize(Object.assign({}, list[i], patch));
        merged.id = list[i].id;
        list[i] = merged;
        if (!persist(list)) {
          throw new Error('Gagal memperbarui data rombel di LocalStorage');
        }
        return merged;
      }
    }
    return null;
  }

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
    if (removed) {
      if (!persist(next)) {
        throw new Error('Gagal menghapus data rombel di LocalStorage');
      }
    }
    return removed;
  }

  function resetToSeed() {
    var data = clone(SEED);
    persist(data);
    return data;
  }

  /* Helper hitung jumlah siswa dari SiswaDB berdasarkan pencocokan nama kelas */
  function countSiswa(rombelNama) {
    try {
      if (global.SiswaDB && typeof global.SiswaDB.all === 'function') {
        var siswaList = global.SiswaDB.all();
        var match = rombelNama.trim().toLowerCase();
        return siswaList.filter(function (s) {
          return String(s.kelas || '').trim().toLowerCase() === match;
        }).length;
      }
    } catch (e) {
      // fallback
    }
    return 0;
  }

  global.KelasDB = {
    STORE_KEY: STORE_KEY,
    all: all,
    getById: getById,
    insert: insert,
    update: update,
    remove: remove,
    checkDuplicate: checkDuplicate,
    resetToSeed: resetToSeed,
    countSiswa: countSiswa
  };

})(typeof window !== 'undefined' ? window : this);
