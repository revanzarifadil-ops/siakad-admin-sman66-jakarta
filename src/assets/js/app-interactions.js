(function () {
  'use strict';

  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('tabindex', '-1');
    link.title = link.title || 'Modul belum tersedia dalam demo';
    link.classList.add('cursor-not-allowed', 'opacity-60');
    Array.prototype.slice.call(link.classList).forEach(function (className) {
      if (className.indexOf('hover:') === 0) link.classList.remove(className);
    });
    link.addEventListener('click', function (event) {
      event.preventDefault();
    });
  });

  var globalSearch = document.querySelector('input[aria-label="Pencarian global"]');
  if (!globalSearch || globalSearch.id === 'global-search') return;

  var pageSearch = document.getElementById('search-input');
  if (pageSearch) {
    function syncSearch() {
      if (pageSearch.value === globalSearch.value) return;
      pageSearch.value = globalSearch.value;
      pageSearch.dispatchEvent(new Event('input', { bubbles: true }));
    }

    globalSearch.addEventListener('input', syncSearch);
    pageSearch.addEventListener('input', function () {
      globalSearch.value = pageSearch.value;
    });

    var query = new URLSearchParams(window.location.search).get('search');
    if (query) {
      globalSearch.value = query;
      syncSearch();
    }
    return;
  }

  globalSearch.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter') return;
    var query = globalSearch.value.trim();
    if (query) {
      window.location.href = 'data-siswa.html?search=' + encodeURIComponent(query);
    }
  });
})();
