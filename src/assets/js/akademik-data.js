/*!
 * SIAKAD SMAN 66 Jakarta — Data Akademik (derived, deterministic)
 *
 * Menghasilkan data akademik mock (nilai per mata pelajaran + kehadiran)
 * secara DETERMINISTIK dari id siswa, sehingga:
 *  - nilai siswa tidak berubah setelah refresh halaman, dan
 *  - laporan.html dan print-laporan.html menampilkan angka yang identik.
 *
 * Data siswa diambil dari layer LocalStorage (siswa-data.js / SiswaDB).
 * Tidak ada backend / dependency eksternal.
 */
(function (global) {
  'use strict';

  var MAPEL = ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'B. Indonesia', 'B. Inggris'];

  /* ---------------- PRNG deterministik ---------------- */

  /* FNV-1a 32-bit hash -> seed dari id siswa (stabil antar reload) */
  function hashId(id) {
    var str = String(id == null ? '' : id);
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }

  /* xorshift32 -> function() menghasilkan float [0, 1) */
  function prng(seed) {
    var s = (seed >>> 0) || 0x9e3779b9;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5;  s >>>= 0;
      return s / 4294967296;
    };
  }

  /* ---------------- Generator nilai ---------------- */

  /* Bangun data akademik untuk satu siswa berdasarkan id-nya */
  function untukSiswa(siswa) {
    var r = prng(hashId(siswa && siswa.id != null ? siswa.id : (siswa && siswa.nisn)));
    var nilai = {};
    for (var i = 0; i < MAPEL.length; i++) {
      nilai[MAPEL[i]] = Math.round(62 + r() * 36); // rentang 62–98
    }
    return {
      nilai: nilai,
      kehadiran: Math.round(82 + r() * 17) // rentang 82–98 %
    };
  }

  /* Enrich seluruh list siswa dengan data akademik (immutable) */
  function enrich(list) {
    return (list || []).map(function (s) {
      var a = untukSiswa(s);
      var out = {};
      for (var k in s) { if (Object.prototype.hasOwnProperty.call(s, k)) out[k] = s[k]; }
      out.nilai = a.nilai;
      out.kehadiran = a.kehadiran;
      return out;
    });
  }

  /* ---------------- Agregat ---------------- */

  /* Nilai yang dipakai: rata-rata seluruh mapel, atau nilai mapel spesifik */
  function avgNilai(siswa, mapel) {
    if (!siswa || !siswa.nilai) return 0;
    if (mapel && mapel !== 'all') {
      var v = siswa.nilai[mapel];
      return typeof v === 'number' ? v : 0;
    }
    var t = 0, n = 0;
    for (var i = 0; i < MAPEL.length; i++) {
      var m = MAPEL[i];
      if (typeof siswa.nilai[m] === 'number') { t += siswa.nilai[m]; n++; }
    }
    return n ? t / n : 0;
  }

  function predikat(nilai) {
    if (nilai >= 90) return 'A';
    if (nilai >= 80) return 'B';
    if (nilai >= 75) return 'C';
    if (nilai >= 65) return 'D';
    return 'E';
  }

  global.AkademikData = {
    MAPEL: MAPEL,
    enrich: enrich,
    avgNilai: avgNilai,
    predikat: predikat
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.AkademikData;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
