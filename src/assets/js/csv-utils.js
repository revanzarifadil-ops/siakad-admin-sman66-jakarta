(function (global) {
  'use strict';

  function cell(value) {
    var text = String(value == null ? '' : value);
    if (/^[\u0000-\u0020]*[=+\-@]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function encode(rows) {
    return '\uFEFF' + rows.map(function (row) {
      return row.map(cell).join(',');
    }).join('\r\n');
  }

  global.SiakadCsv = { cell: cell, encode: encode };
})(typeof window !== 'undefined' ? window : this);
