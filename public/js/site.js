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
      var lang = btn.getAttribute('data-lang-toggle');
      document.cookie = 'lang=' + lang + '; path=/; max-age=31536000; samesite=lax';
      // Each language has its own address (?lang=), so the page can be shared and indexed per language.
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      location.href = url.toString();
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
  // Gallery filters: instant with JavaScript, plain links without it.
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var list = gallery.querySelector('.masonry');
    var count = gallery.querySelector('[data-count]');
    var many = list && list.getAttribute('data-count-label');
    var one = list && list.getAttribute('data-count-one');
    var param = gallery.getAttribute('data-param') || 'category';
    gallery.querySelectorAll('[data-filter]').forEach(function (pill) {
      pill.addEventListener('click', function (e) {
        e.preventDefault();
        var key = pill.getAttribute('data-filter');
        gallery.querySelectorAll('[data-filter]').forEach(function (p) {
          if (p === pill) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
        });
        var shown = 0;
        list.querySelectorAll('li[data-cat]').forEach(function (li) {
          var on = key === 'all' || li.getAttribute('data-cat') === key;
          li.hidden = !on;
          if (on) shown++;
        });
        if (count && many) count.textContent = shown === 1 ? one : many.replace(/\d+/, String(shown));
        var url = new URL(location.href);
        if (key === 'all') url.searchParams.delete(param); else url.searchParams.set(param, key);
        url.hash = '';
        history.replaceState(null, '', url);
      });
    });
  });

  // Full-screen viewer for [data-lb] tiles, in the order they are shown.
  var dialog = document.querySelector('[data-lightbox]');
  if (dialog && dialog.showModal) {
    var stage = dialog.querySelector('[data-lb-media]');
    var lbTitle = dialog.querySelector('[data-lb-title]');
    var lbCat = dialog.querySelector('[data-lb-cat]');
    var lbFacts = dialog.querySelector('[data-lb-facts]');
    var lbCount = dialog.querySelector('[data-lb-count]');
    var current = [], index = 0, opener = null;
    var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
    var visible = function () {
      return Array.prototype.filter.call(document.querySelectorAll('[data-lb]'), function (el) { return !el.closest('[hidden]'); });
    };
    var setSlug = function (slug) {
      var url = new URL(location.href);
      if (slug) url.searchParams.set('piece', slug); else url.searchParams.delete('piece');
      history.replaceState(null, '', url);
    };
    var show = function (i) {
      index = (i + current.length) % current.length;
      var el = current[index];
      var src = el.getAttribute('data-src');
      var avif = el.getAttribute('data-avif');
      var title = el.getAttribute('data-title') || '';
      stage.innerHTML = '';
      var node;
      if (avif) {
        // Large version: AVIF picked by screen size, WebP for older browsers, blurred preview meanwhile.
        node = document.createElement('picture');
        var source = document.createElement('source');
        source.type = 'image/avif';
        source.srcset = avif;
        source.sizes = '(max-width: 1040px) 100vw, calc(100vw - 600px)';
        var big = document.createElement('img');
        big.src = src;
        big.alt = title;
        big.width = Number(el.getAttribute('data-w')) || 0;
        big.height = Number(el.getAttribute('data-h')) || 0;
        var preview = el.getAttribute('data-preview');
        var backing = el.getAttribute('data-bg');
        if (preview) big.style.background = 'url(' + preview + ') center/cover no-repeat';
        else if (backing) { big.style.background = backing; big.style.padding = '6%'; }
        node.appendChild(source);
        node.appendChild(big);
      } else if (src) {
        node = document.createElement('img');
        node.src = src;
        node.alt = title;
      } else {
        node = document.createElement('div');
        node.className = 'lb-ph';
        node.style.background = el.getAttribute('data-tone') || '#333';
        node.style.aspectRatio = getComputedStyle(el).aspectRatio || '1';
        node.setAttribute('role', 'img');
        node.setAttribute('aria-label', title);
      }
      stage.appendChild(node);
      stage.style.animation = 'none'; void stage.offsetWidth; stage.style.animation = '';
      if (lbTitle) lbTitle.textContent = title;
      if (lbCat) lbCat.textContent = el.getAttribute('data-cat-label') || '';
      if (lbFacts) {
        lbFacts.innerHTML = '';
        try {
          JSON.parse(el.getAttribute('data-facts') || '[]').forEach(function (f) {
            if (!f[1]) return;
            var row = document.createElement('div');
            var dt = document.createElement('dt'); dt.textContent = f[0];
            var dd = document.createElement('dd'); dd.textContent = f[1];
            row.appendChild(dt); row.appendChild(dd); lbFacts.appendChild(row);
          });
        } catch (e) {}
      }
      if (lbCount) lbCount.textContent = pad2(index + 1) + ' / ' + pad2(current.length);
      setSlug(el.getAttribute('data-slug'));
    };
    var open = function (el) {
      current = visible();
      opener = el;
      dialog.showModal();
      show(current.indexOf(el));
    };
    document.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-lb]');
      if (el) { e.preventDefault(); open(el); }
    });
    dialog.querySelector('[data-lb-prev]').addEventListener('click', function () { show(index - 1); });
    dialog.querySelector('[data-lb-next]').addEventListener('click', function () { show(index + 1); });
    dialog.querySelector('[data-lb-close]').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    dialog.addEventListener('close', function () {
      setSlug(null);
      if (opener) opener.focus();
    });
    var wanted = new URL(location.href).searchParams.get('piece');
    if (wanted) {
      var target = document.querySelector('[data-lb][data-slug="' + wanted.replace(/[^a-z0-9-]/gi, '') + '"]');
      if (target) open(target);
    }
  }
  // Hero pointer field: doodles and frames near the pointer drift away from it,
  // then settle back. Mouse and trackpad only; off with reduced motion.
  var field = document.querySelector('[data-field]');
  if (field && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var hero = field.closest('section') || field;
    var art = field.querySelector('svg');
    var items = Array.prototype.map.call(field.querySelectorAll('.push, .frame'), function (el) {
      return { el: el, svg: el.tagName.toLowerCase() === 'g', x: 0, y: 0 };
    });
    var px = -1e4, py = -1e4, running = false;
    var RADIUS = 220, PUSH = 22, EASE = 0.12;
    var tick = function () {
      var box = art ? art.getBoundingClientRect() : null;
      var scale = box ? Math.max(box.width / 1440, box.height / 900) : 1;
      var moving = false;
      items.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        var cx = r.left + r.width / 2 - it.x, cy = r.top + r.height / 2 - it.y;
        var dx = cx - px, dy = cy - py, d = Math.sqrt(dx * dx + dy * dy);
        var tx = 0, ty = 0;
        if (d < RADIUS && d > 0.1 && !it.el.matches(':hover')) {
          var f = (1 - d / RADIUS) * PUSH;
          tx = (dx / d) * f; ty = (dy / d) * f;
        }
        it.x += (tx - it.x) * EASE; it.y += (ty - it.y) * EASE;
        if (Math.abs(tx - it.x) > 0.05 || Math.abs(ty - it.y) > 0.05) moving = true;
        if (it.svg) it.el.style.translate = (it.x / scale).toFixed(2) + 'px ' + (it.y / scale).toFixed(2) + 'px';
        else { it.el.style.setProperty('--fx', it.x.toFixed(2) + 'px'); it.el.style.setProperty('--fy', it.y.toFixed(2) + 'px'); }
      });
      if (moving) requestAnimationFrame(tick); else running = false;
    };
    var kick = function () { if (!running) { running = true; requestAnimationFrame(tick); } };
    hero.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; kick(); });
    hero.addEventListener('pointerleave', function () { px = -1e4; py = -1e4; kick(); });
  }
  // Custom cursor and magnetic buttons: mouse and trackpad only, off with reduced motion.
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fine && !calm) {
    var body = document.body;
    var cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = '<span class="cursor-inner"><span class="cursor-text"></span></span>';
    body.appendChild(cursor);
    var label = cursor.querySelector('.cursor-text');
    root.classList.add('has-cursor');

    // Which label (if any) the cursor shows over an element.
    var labelFor = function (el) {
      if (!el || !el.closest) return null;
      if (el.closest('.next-tile')) return body.dataset.cNext;
      if (el.closest('.event-tile')) return body.dataset.cOpen;
      if (el.closest('[data-lb]')) return body.dataset.cZoom;
      if (el.closest('a.tile, .portal')) return body.dataset.cView;
      return null;
    };
    var mx = -100, my = -100, cx = -100, cy = -100, pointerIn = false, moving = false;
    var follow = function () {
      cx += (mx - cx) * 0.3; cy += (my - cy) * 0.3;
      cursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      if (Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1) requestAnimationFrame(follow); else moving = false;
    };
    var setState = function (target) {
      var dialogOpen = !!document.querySelector('dialog[open]');
      var field = target && target.closest && target.closest('input, textarea, select, [contenteditable]');
      root.classList.toggle('has-cursor', !dialogOpen);
      var hide = dialogOpen || !!field || !pointerIn;
      cursor.classList.toggle('on', !hide);
      var text = labelFor(target);
      cursor.classList.toggle('label', !!text);
      cursor.classList.toggle('ring', !text && !!(target && target.closest && target.closest('a, button, label, summary, [role="button"]')));
      if (text) label.textContent = text;
    };
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      mx = e.clientX; my = e.clientY;
      if (!pointerIn) { pointerIn = true; cx = mx; cy = my; }
      setState(e.target);
      if (!moving) { moving = true; requestAnimationFrame(follow); }
    }, { passive: true });
    document.addEventListener('pointerdown', function () { cursor.classList.add('down'); });
    document.addEventListener('pointerup', function () { cursor.classList.remove('down'); });
    document.documentElement.addEventListener('pointerleave', function () { pointerIn = false; setState(null); });
    document.addEventListener('close', function () { setState(document.elementFromPoint(mx, my)); }, true);

    // Magnetic pill buttons: lean toward the pointer, spring back when it leaves.
    var magnets = Array.prototype.slice.call(document.querySelectorAll('.btn'));
    magnets.forEach(function (b) { b.classList.add('magnetic'); });
    var REACH = 28, PULL = 0.28, MAX = 10, pending = false, lx = 0, ly = 0;
    var magnetize = function () {
      pending = false;
      magnets.forEach(function (b) {
        var r = b.getBoundingClientRect();
        var ox = parseFloat(b.style.getPropertyValue('--mx')) || 0, oy = parseFloat(b.style.getPropertyValue('--my')) || 0;
        var left = r.left - ox, top = r.top - oy;
        var inside = lx > left - REACH && lx < left + r.width + REACH && ly > top - REACH && ly < top + r.height + REACH;
        if (inside) {
          var dx = Math.max(-MAX, Math.min(MAX, (lx - (left + r.width / 2)) * PULL));
          var dy = Math.max(-MAX, Math.min(MAX, (ly - (top + r.height / 2)) * PULL));
          b.classList.add('pulling');
          b.style.setProperty('--mx', dx.toFixed(1) + 'px');
          b.style.setProperty('--my', dy.toFixed(1) + 'px');
        } else if (b.classList.contains('pulling')) {
          b.classList.remove('pulling');
          b.style.setProperty('--mx', '0px');
          b.style.setProperty('--my', '0px');
        }
      });
    };
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lx = e.clientX; ly = e.clientY;
      if (!pending) { pending = true; requestAnimationFrame(magnetize); }
    }, { passive: true });
    document.addEventListener('scroll', function () { if (!pending) { pending = true; requestAnimationFrame(magnetize); } }, { passive: true });
  }
})();
