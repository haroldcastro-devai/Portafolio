/* Garantiza que la foto configurada se muestre en el hero sin parpadeo. */
(function (App) {
  'use strict';

  App.initPhoto = function () {
    var config = window.SITE_CONFIG || {};
    var src = (config.foto || '').trim();
    var holder = document.getElementById('foto');

    if (!src || !holder) return;

    var existing = holder.querySelector('img');
    if (existing && existing.getAttribute('src') === src) {
      holder.className = 'foto ok';
      holder.removeAttribute('role');
      return;
    }

    var image = document.createElement('img');
    image.src = src;
    image.alt = 'Harold Castro';
    image.setAttribute('data-i18n-alt', 'photo.alt');
    image.width = 180;
    image.height = 180;
    image.decoding = 'async';

    holder.innerHTML = '';
    holder.className = 'foto ok';
    holder.removeAttribute('role');
    holder.appendChild(image);
  };
})(window.Portfolio);
