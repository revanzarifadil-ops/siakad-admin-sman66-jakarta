/*!
 * SIAKAD SMAN 66 Jakarta — Data Mata Pelajaran (client-side store)
 *
 * Layer penyimpanan data Mata Pelajaran berbasis LocalStorage + mock data seed.
 * Murni JavaScript vanilla, tanpa backend dan tanpa dependency eksternal.
 *
 * Key LocalStorage: siakad_mapel
 */
(function (global) {
  'use strict';

  var STORE_KEY = 'siakad_mapel';

  /* MOCK DATA SEED (6 Mata Pelajaran SMAN 66 Jakarta sesuai acuan) */
  var SEED = [
    {
      id: 1,
      kode: 'MAT-W',
      nama: 'Matematika',
      inisial: 'MT',
      kelompok: 'Wajib',
      tingkat: 'X, XI, XII',
      jp: 4,
      menit: 180,
      guruPengampu: 'Guru Demo 01',
      guruPengampuId: 1,
      pengampuTambahan: 2,
      status: 'Aktif',
      keterangan: 'Fase E & F • Umum'
    },
    {
      id: 2,
      kode: 'IND-W',
      nama: 'Bahasa Indonesia',
      inisial: 'BI',
      kelompok: 'Wajib',
      tingkat: 'X, XI, XII',
      jp: 4,
      menit: 180,
      guruPengampu: 'Guru Demo 02',
      guruPengampuId: 2,
      pengampuTambahan: 1,
      status: 'Aktif',
      keterangan: 'Literasi Kebangsaan'
    },
    {
      id: 3,
      kode: 'ING-W',
      nama: 'Bahasa Inggris',
      inisial: 'EN',
      kelompok: 'Wajib',
      tingkat: 'X, XI, XII',
      jp: 3,
      menit: 135,
      guruPengampu: 'Guru Demo 06',
      guruPengampuId: 6,
      pengampuTambahan: 0,
      status: 'Aktif',
      keterangan: 'Komunikasi Global'
    },
    {
      id: 4,
      kode: 'FIS-P',
      nama: 'Fisika',
      inisial: 'FS',
      kelompok: 'Pilihan',
      tingkat: 'XI, XII',
      jp: 5,
      menit: 225,
      guruPengampu: 'Guru Demo 03',
      guruPengampuId: 3,
      pengampuTambahan: 0,
      status: 'Aktif',
      keterangan: 'Peminatan MIPA / Saintek'
    },
    {
      id: 5,
      kode: 'BIO-P',
      nama: 'Biologi',
      inisial: 'BL',
      kelompok: 'Pilihan',
      tingkat: 'XI, XII',
      jp: 5,
      menit: 225,
      guruPengampu: 'Guru Demo 04',
      guruPengampuId: 4,
      pengampuTambahan: 0,
      status: 'Aktif',
      keterangan: 'Peminatan MIPA / Saintek'
    },
    {
      id: 6,
      kode: 'PLBJ-M',
      nama: 'Pendidikan Lingkungan & Budaya Jakarta (PLBJ)',
      inisial: 'PJ',
      kelompok: 'Muatan Lokal',
      tingkat: 'X',
      jp: 2,
      menit: 90,
      guruPengampu: 'Guru Demo 01',
      guruPengampuId: 1,
      pengampuTambahan: 0,
      status: 'Aktif',
      keterangan: 'Kearifan Budaya Lokal DKI'
    }
  ];

  var FIELD_DEFAULTS = {
    id: null,
    kode: '',
    nama: '',
    inisial: '',
    kelompok: 'Wajib',
    tingkat: '',
    jp: 0,
    menit: 0,
    guruPengampu: '',
    guruPengampuId: '',
    pengampuTambahan: 0,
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
      throw new Error('Gagal menyimpan data mata pelajaran ke LocalStorage: ' + e.message);
    }
  }

  function all() {
    var data;
    var raw;
    try {
      raw = global.localStorage.getItem(STORE_KEY);
    } catch (e) {
      throw new Error('Gagal membaca data mata pelajaran dari LocalStorage: ' + e.message);
    }

    if (raw === null) {
      data = clone(SEED);
      persist(data);
      return data;
    }

    try {
      data = JSON.parse(raw);
    } catch (e) {
      throw new Error('Data mata pelajaran di LocalStorage tidak valid. Data tidak diubah; bersihkan atau perbaiki penyimpanan secara manual.');
    }

    if (!Array.isArray(data)) {
      throw new Error('Format data mata pelajaran di LocalStorage tidak valid. Data tidak diubah.');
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

  function insert(rec) {
    var list = all();
    var record = normalize(rec);
    record.id = nextId(list);
    list.push(record);
    if (!persist(list)) {
      throw new Error('Gagal menyimpan data mata pelajaran ke LocalStorage');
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
          throw new Error('Gagal memperbarui data mata pelajaran di LocalStorage');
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
        throw new Error('Gagal menghapus data mata pelajaran di LocalStorage');
      }
    }
    return removed;
  }

  function resetToSeed() {
    var data = clone(SEED);
    persist(data);
    return data;
  }

  global.MapelDB = {
    STORE_KEY: STORE_KEY,
    all: all,
    getById: getById,
    insert: insert,
    update: update,
    remove: remove,
    resetToSeed: resetToSeed
  };

})(typeof window !== 'undefined' ? window : this);
