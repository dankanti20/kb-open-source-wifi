/* KB Open Source - fills brand text, support number and packages from config.js.
   Note: never write a dollar sign followed by "(" in this file - the router
   would treat it as one of its own variables. */
(function () {
  var C = window.KB_CONFIG || {};

  function each(sel, fn) {
    var list = document.querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  each('[data-kb="brand"]', function (el) { el.textContent = C.brandName || el.textContent; });
  each('[data-kb="tagline"]', function (el) { el.textContent = C.tagline || el.textContent; });
  each('[data-kb="support"]', function (el) {
    var phone = C.supportPhone || '';
    var digits = phone.replace(/[^0-9+]/g, '');
    el.innerHTML = 'Need help? ' + (digits.length > 5
      ? 'Call <a href="tel:' + esc(digits) + '">' + esc(phone) + '</a>'
      : 'Call ' + esc(phone));
  });
  if (C.brandName) document.title = document.title.replace('KB Open Source', C.brandName);

  var box = document.getElementById('packages');
  if (box && C.packages) {
    var html = '';
    for (var i = 0; i < C.packages.length; i++) {
      var p = C.packages[i];
      var href = C.buyUrl ? C.buyUrl.replace('{package}', encodeURIComponent(p.id)) : '#buy-help';
      html += '<a class="pkg" href="' + esc(href) + '">' +
        '<div class="pkg-info"><div class="pkg-name">' + esc(p.name) +
        (p.popular ? ' <span class="tag">Popular</span>' : '') + '</div>' +
        '<div class="pkg-detail">' + esc(p.detail) + '</div></div>' +
        '<span class="pkg-price">' + esc(p.price) + '</span>' +
        '<span class="pkg-buy">Buy</span></a>';
    }
    box.innerHTML = html;
    var note = document.getElementById('buy-note');
    if (note) {
      note.textContent = C.buyUrl
        ? 'Pay with mobile money or card. Your code arrives instantly by SMS.'
        : 'To buy, visit any of our agents or call ' + (C.supportPhone || 'us') + '. Then type your code above.';
    }
  }
})();
