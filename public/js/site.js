// NDI BRAIN WEBJE — small progressive enhancements. Every page works without them.
(function () {
  'use strict';
  var root = document.documentElement;

  // Light / dark: the toggle stores the choice; until then the system decides.
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#0A0A0A' : '#FFFFFF');
    });
  });

  // EN / FR: remember the choice for a year, then reload in that language.
  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.cookie = 'lang=' + btn.getAttribute('data-lang-toggle') + '; path=/; max-age=31536000; samesite=lax';
      location.reload();
    });
  });

  // Phone menu.
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // The capsule tightens once the page has scrolled.
  var capsule = document.querySelector('[data-capsule]');
  if (capsule) {
    var onScroll = function () { capsule.classList.toggle('compact', window.scrollY > 80); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Selected-work strip: counter and progress bar follow the scroll.
  document.querySelectorAll('[data-strip]').forEach(function (strip) {
    var section = strip.closest('section');
    var count = section && section.querySelector('[data-strip-count]');
    var bar = section && section.querySelector('[data-strip-bar]');
    var items = strip.querySelectorAll('li');
    var total = items.length;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var update = function () {
      var max = strip.scrollWidth - strip.clientWidth;
      var ratio = max > 0 ? strip.scrollLeft / max : 0;
      var index = Math.min(total, Math.round(ratio * (total - 1)) + 1);
      if (count) count.textContent = pad(index) + ' / ' + pad(total);
      if (bar) bar.style.width = Math.max(100 / total, ratio * 100) + '%';
    };
    strip.addEventListener('scroll', update, { passive: true });
    update();
  });
})();
