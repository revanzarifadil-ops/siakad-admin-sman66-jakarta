/*!
 * SIAKAD SMAN 66 Jakarta — Data Guru & Tenaga Kependidikan (client-side store)
 *
 * Layer penyimpanan data Guru & Tendik berbasis LocalStorage + mock data seed.
 * Murni JavaScript vanilla, tanpa backend dan tanpa dependency eksternal.
 *
 * Key LocalStorage: siakad_guru
 */
(function (global) {
  'use strict';

  /* Nama key LocalStorage */
  var STORE_KEY = 'siakad_guru';

  /* ==================================================================
   * MOCK DATA SEED (data pegawai simulasi tanpa identitas pribadi)
   * Dataset awal yang dipakai ketika LocalStorage belum memiliki data.
   * ================================================================== */
  var SEED = [
    {
      id: 1,
      nama: 'Guru Demo 01',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Matematika',
      statusAsn: 'PNS',
      golongan: 'Pembina Tk. I / IV/b',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'guru.demo01@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 2,
      nama: 'Guru Demo 02',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Bahasa Indonesia',
      statusAsn: 'PNS',
      golongan: 'Penata Tk. I / III/d',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'guru.demo02@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 3,
      nama: 'Guru Demo 03',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Fisika',
      statusAsn: 'PPPK',
      golongan: 'Ahli Pertama / IX',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'guru.demo03@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 4,
      nama: 'Guru Demo 04',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Biologi',
      statusAsn: 'PNS',
      golongan: 'Pembina / IV/a',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'guru.demo04@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 5,
      nama: 'Guru Demo 05',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Kimia',
      statusAsn: 'PNS',
      golongan: 'Pembina / IV/a',
      statusKeaktifan: 'Nonaktif',
      telepon: '0000000000',
      email: 'guru.demo05@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 6,
      nama: 'Guru Demo 06',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Guru',
      mapelJabatan: 'Bahasa Inggris',
      statusAsn: 'Non-ASN',
      golongan: 'Guru Honorer Sekolah',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'guru.demo06@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 7,
      nama: 'Tenaga Demo 07',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Tenaga Kependidikan',
      mapelJabatan: 'Staf Tata Usaha',
      statusAsn: 'PPPK',
      golongan: 'Ahli Pertama / IX',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'tenaga.demo07@example.invalid',
      keterangan: 'Catatan simulasi'
    },
    {
      id: 8,
      nama: 'Tenaga Demo 08',
      nip: '',
      nuptk: '',
      jenisPegawai: 'Tenaga Kependidikan',
      mapelJabatan: 'Pustakawan',
      statusAsn: 'Non-ASN',
      golongan: 'Staf Kontrak Sekolah',
      statusKeaktifan: 'Aktif',
      telepon: '0000000000',
      email: 'tenaga.demo08@example.invalid',
      keterangan: 'Catatan simulasi'
    }
  ];

  /* Default nilai field */
  var FIELD_DEFAULTS = {
    id: null,
    nama: '',
    nip: '',
    nuptk: '',
    jenisPegawai: 'Guru',
    mapelJabatan: '',
    statusAsn: 'PNS',
    golongan: '',
    statusKeaktifan: 'Aktif',
    telepon: '',
    email: '',
    keterangan: ''
  };

  /* UTILITIES */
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
      throw new Error('Gagal menyimpan data pegawai ke LocalStorage: ' + e.message);
    }
  }

  /* CORE LAYER */
  function all() {
    var data;
    var raw;
    try {
      raw = global.localStorage.getItem(STORE_KEY);
    } catch (e) {
      throw new Error('Gagal membaca data pegawai dari LocalStorage: ' + e.message);
    }

    if (raw === null) {
      data = clone(SEED);
      persist(data);
      return data;
    }

    try {
      data = JSON.parse(raw);
    } catch (e) {
      throw new Error('Data pegawai di LocalStorage tidak valid. Data tidak diubah; bersihkan atau perbaiki penyimpanan secara manual.');
    }

    if (!Array.isArray(data)) {
      throw new Error('Format data pegawai di LocalStorage tidak valid. Data tidak diubah.');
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
    var nip = (payload.nip || '').trim();
    var nuptk = (payload.nuptk || '').trim();
    var email = (payload.email || '').trim().toLowerCase();

    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      if (excludeId != null && String(item.id) === String(excludeId)) {
        continue;
      }
      if (nip && item.nip && item.nip.trim() === nip) {
        errors.push('NIP "' + nip + '" sudah terdaftar untuk ' + item.nama + '.');
      }
      if (nuptk && item.nuptk && item.nuptk.trim() === nuptk) {
        errors.push('NUPTK "' + nuptk + '" sudah terdaftar untuk ' + item.nama + '.');
      }
      if (email && item.email && item.email.trim().toLowerCase() === email) {
        errors.push('Email "' + email + '" sudah digunakan oleh ' + item.nama + '.');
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
      throw new Error('Gagal menyimpan data ke LocalStorage');
    }
    return record;
  }

  function update(id, patch) {
    var list = all();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === String(id)) {
        var merged = normalize(Object.assign({}, list[i], patch));
        merged.id = list[i].id; // Kunci ID agar tidak berubah
        list[i] = merged;
        if (!persist(list)) {
          throw new Error('Gagal memperbarui data di LocalStorage');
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
        throw new Error('Gagal menghapus data di LocalStorage');
      }
    }
    return removed;
  }

  function resetToSeed() {
    var data = clone(SEED);
    persist(data);
    return data;
  }

  /* Expose Global Object */
  global.GuruDB = {
    STORE_KEY: STORE_KEY,
    all: all,
    getById: getById,
    insert: insert,
    update: update,
    remove: remove,
    checkDuplicate: checkDuplicate,
    resetToSeed: resetToSeed
  };

})(typeof window !== 'undefined' ? window : this);
