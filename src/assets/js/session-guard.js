(function () {
  'use strict';

  if (sessionStorage.getItem('siakad_admin') !== 'true') {
    window.location.replace('login.html');
  }
})();
