/* Homepage interactions — vanilla JS, no dependencies.
   Relies on Scripts/i18n.js (window.tKey / setLang / 'langchange' event). */
(function () {
  'use strict';

  var root = document.documentElement;
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = motion.matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
  function qsa(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function t(key, fallback) {
    var v = window.tKey ? window.tKey(key) : undefined;
    return v === undefined || v === key ? (fallback || key) : v;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function lang() { return root.lang === 'fr' ? 'fr' : 'en'; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ------------------------------------------------------------------
     Year
     ------------------------------------------------------------------ */
  qsa('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ------------------------------------------------------------------
     Nav: scrolled state, progress bar, timeline progress (one rAF)
     ------------------------------------------------------------------ */
  var nav = qs('#site-nav');
  var progressBar = qs('.scroll-progress');
  var timeline = qs('#timeline');
  var tlItems = timeline ? qsa('.tl-item', timeline) : [];
  var ticking = false;
  var paintEngraving = initEngraving(qs('.hero-art'));

  function onScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var max = root.scrollHeight - window.innerHeight;
    paintEngraving();
    if (nav) nav.classList.toggle('is-scrolled', y > 24);
    if (progressBar) progressBar.style.setProperty('--p', max > 0 ? clamp(y / max, 0, 1) : 0);

    if (timeline) {
      var rect = timeline.getBoundingClientRect();
      var anchor = window.innerHeight * 0.62;
      timeline.style.setProperty('--progress', clamp((anchor - rect.top) / rect.height, 0, 1));
      tlItems.forEach(function (item) {
        var node = item.querySelector('.tl-node');
        if (node) item.classList.toggle('is-passed', node.getBoundingClientRect().top < anchor);
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  var navToggle = qs('.nav-toggle');
  function setMenu(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (navToggle) {
    navToggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    qsa('.nav-links a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 980) setMenu(false); });
  }

  /* ------------------------------------------------------------------
     Scrollspy
     ------------------------------------------------------------------ */
  var spyLinks = {};
  qsa('.nav-links a[href^="#"]').forEach(function (a) { spyLinks[a.getAttribute('href').slice(1)] = a; });
  function setActive(id) {
    Object.keys(spyLinks).forEach(function (k) {
      var on = k === id;
      spyLinks[k].classList.toggle('is-active', on);
      if (on) spyLinks[k].setAttribute('aria-current', 'true'); else spyLinks[k].removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'projects', 'about', 'experience', 'education', 'skills', 'contact'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll (staggered per batch)
     ------------------------------------------------------------------ */
  var revealEls = qsa('[data-reveal]');
  function settle(el, delay) {
    // once the entrance is over, drop the reveal hook so the element's own
    // hover transitions apply again (keeps .is-in for child animations)
    setTimeout(function () { el.removeAttribute('data-reveal'); el.style.removeProperty('--d'); }, 1100 + delay * 1000);
  }
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (en) { return en.isIntersecting; }).map(function (en) { return en.target; });
      batch.sort(function (a, b) { return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; });
      batch.forEach(function (el, i) {
        var delay = Math.min(i, 6) * 0.08;
        el.style.setProperty('--d', delay + 's');
        el.classList.add('is-in');
        revealer.unobserve(el);
        settle(el, delay);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 30px 0px' });
    revealEls.forEach(function (el) { revealer.observe(el); });
  }

  /* ------------------------------------------------------------------
     Count-up numbers  (data-count, data-decimals, data-prefix, data-suffix)
     ------------------------------------------------------------------ */
  var counters = qsa('[data-count]');
  function fmt(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var l = lang();
    var num = new Intl.NumberFormat(l === 'fr' ? 'fr-FR' : 'en-US', {
      minimumFractionDigits: dec, maximumFractionDigits: dec
    }).format(v);
    var suffix = el.getAttribute('data-suffix') || '';
    if (suffix === '%' && l === 'fr') suffix = ' %';
    return (el.getAttribute('data-prefix') || '') + num + suffix;
  }
  function renderCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    el.textContent = fmt(el, el._state === 'idle' ? 0 : target);
  }
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dur = 1800, t0 = performance.now();
    el._state = 'run';
    (function step(now) {
      var p = clamp((now - t0) / dur, 0, 1);
      var eased = 1 - Math.pow(2, -10 * p);
      el.textContent = fmt(el, p >= 1 ? target : target * eased);
      if (p < 1) requestAnimationFrame(step); else el._state = 'done';
    })(t0);
  }
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        countIO.unobserve(en.target);
        setTimeout(function () { runCounter(en.target); }, 250);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { el._state = 'idle'; renderCounter(el); countIO.observe(el); });
  } else {
    counters.forEach(function (el) { el._state = 'done'; renderCounter(el); });
  }

  /* ------------------------------------------------------------------
     Pointer effects: spotlight cards, tilt
     ------------------------------------------------------------------ */
  if (finePointer) {
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.spot');
      if (!el) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  // large pointer-driven movement stays off with "Reduce motion"
  if (finePointer && !reduceMotion) {
    qsa('.tilt').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(1100px) rotateX(' + (-py * 3).toFixed(2) + 'deg) rotateY(' + (px * 4).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  // Follow the scroll position, including reverse scroll and anchor jumps.
  // The original engraving remains usable without canvas or a readable SVG.
  function initEngraving(art) {
    var image = qs('img', art);
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    var plates, lastProgress, lastTheme;
    var loading = false;
    var stacked = window.matchMedia('(max-width: 760px)');
    if (!ctx || location.protocol === 'file:') return function () {};

    // Read the fixed-width rows once. Each print has its own shading and
    // a separate half-scale grid for the face. Keep only a few loose glyphs.
    function sample(plate, width, height) {
      var glyphs = [];
      var seed = 41;
      function random() {
        seed = seed * 16807 % 2147483647;
        return seed / 2147483647;
      }
      qsa('g[transform]', plate).forEach(function (grid) {
        var matrix = grid.transform.baseVal.consolidate().matrix;
        qsa('text', grid).forEach(function (line) {
          var row = line.textContent;
          var step = Number(line.getAttribute('textLength')) / row.length;
          var y = (matrix.f + Number(line.getAttribute('y')) * matrix.d) / height;
          for (var i = 0; i < row.length; i++) {
            if (row[i] === ' ' || random() > .1 * matrix.a) continue;
            var x = (matrix.e + (i + .5) * step * matrix.a) / width;
            // Match the diagonal sweep of the CSS mask, with a broken edge.
            glyphs.push({
              char: row[i], x: x, y: y,
              start: (1 - x + 2 * y) / 3 - random() * .13,
              dx: (random() - .28) * .32, dy: (random() - .25) * .26,
              size: 8 + Math.floor(random() * 4)
            });
          }
        });
      });
      // Draw equal sizes together to avoid changing fonts for every glyph.
      return glyphs.sort(function (a, b) { return a.size - b.size; });
    }

    function prepare() {
      if (motion.matches || plates || loading) return;
      loading = true;
      fetch(image.currentSrc || image.src, { cache: 'force-cache' })
        .then(function (response) {
          if (!response.ok) throw new Error('Artwork unavailable');
          return response.text();
        })
        .then(function (source) {
          var svg = new DOMParser().parseFromString(source, 'image/svg+xml').documentElement;
          var box = svg.viewBox.baseVal;
          var dark = sample(qs('.night', svg), box.width, box.height);
          var light = sample(qs('.paper', svg), box.width, box.height);
          if (!dark.length || !light.length) return;
          plates = { dark: dark, light: light };
          canvas.setAttribute('aria-hidden', 'true');
          image.after(canvas);
          paint();
        })
        .catch(function () { /* Keep the static print if the SVG cannot be sampled. */ })
        .finally(function () { loading = false; });
    }

    function paint() {
      if (!plates) return;
      var rect = art.getBoundingClientRect();
      var theme = root.dataset.theme;
      // On phones the artwork starts below the introduction. Let it enter
      // the viewport before the first feathers break into type.
      var start = Math.min(rect.top + window.scrollY, window.innerHeight * .38);
      var progress = motion.matches ? 0 : clamp((start - rect.top) / (start + rect.height - nav.offsetHeight), 0, 1);
      var size = Math.round(rect.width * Math.min(window.devicePixelRatio || 1, 2));
      if (progress === lastProgress && theme === lastTheme && canvas.width === size) return;
      lastProgress = progress;
      if (canvas.width !== size || theme !== lastTheme) {
        if (canvas.width !== size) canvas.width = canvas.height = size;
        ctx.fillStyle = getComputedStyle(art).getPropertyValue('--accent-2');
        ctx.textAlign = 'center';
        lastTheme = theme;
      }
      ctx.clearRect(0, 0, size, size);
      art.style.setProperty('--turn', progress * 35 + 'deg');
      if (!progress || progress === 1) {
        art.style.removeProperty('--edge');
        art.classList.remove('scattering');
        return;
      }

      // In the side-by-side layout the wing exits sooner, so release earlier.
      var edge = progress * 1.33 - .12;
      if (!stacked.matches) edge += .2 * Math.sin(progress * Math.PI);
      art.classList.add('scattering');
      art.style.setProperty('--edge', edge * 100 + '%');
      var fontSize;
      plates[theme].forEach(function (glyph) {
        var t = (edge - glyph.start) / .32;
        if (t <= 0 || t >= 1) return;
        var lift = Math.sin(t * Math.PI);
        var x = glyph.x + glyph.dx * t + .025 * lift;
        var y = glyph.y + glyph.dy * t - .035 * lift;
        ctx.globalAlpha = lift;
        if (fontSize !== glyph.size) {
          fontSize = glyph.size;
          ctx.font = Math.round(fontSize * size / 540) + 'px monospace';
        }
        ctx.fillText(glyph.char, x * size, y * size);
      });
    }

    motion.addEventListener('change', function () { prepare(); paint(); });
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    if ('ResizeObserver' in window) new ResizeObserver(paint).observe(qs('.hero-inner'));
    if (image.complete) prepare();
    else image.addEventListener('load', prepare, { once: true });
    return paint;
  }

  // Magnify the tapped point. The icon and keyboard default to the face.
  var engraving = qs('.engraving');
  function moveLens(e) {
    var rect = engraving.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width;
    var y = (e.clientY - rect.top) / rect.height;
    engraving.style.setProperty('--x', clamp(x, .18, .82) * 100 + '%');
    engraving.style.setProperty('--y', clamp(y, .18, .82) * 100 + '%');
  }
  function closeLens() {
    engraving.setAttribute('aria-pressed', 'false');
  }
  engraving.addEventListener('click', function (e) {
    if (engraving.getAttribute('aria-pressed') === 'true') return closeLens();
    if (e.detail && !e.target.closest('.lens-icon')) {
      moveLens(e);
    } else {
      engraving.style.removeProperty('--x');
      engraving.style.removeProperty('--y');
    }
    engraving.setAttribute('aria-pressed', 'true');
  });
  engraving.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'mouse' && engraving.getAttribute('aria-pressed') === 'true') moveLens(e);
  });
  engraving.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLens(); });
  engraving.addEventListener('blur', closeLens);

  /* ------------------------------------------------------------------
     Experience: collapse long highlight lists
     ------------------------------------------------------------------ */
  var collapsibles = [];
  qsa('.tl-points[data-collapse]').forEach(function (list, n) {
    var keep = parseInt(list.getAttribute('data-collapse'), 10);
    var extra = list.children.length - keep;
    if (extra < 2) return;
    if (!list.id) list.id = 'tl-points-' + n;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tl-more';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', list.id);
    list.classList.add('is-collapsed');
    list.parentNode.insertBefore(btn, list.nextSibling);
    var item = { list: list, btn: btn, extra: extra };
    collapsibles.push(item);
    labelCollapsible(item);
    btn.addEventListener('click', function () {
      var open = list.classList.toggle('is-collapsed') === false;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      Array.prototype.slice.call(list.children, keep).forEach(function (li) { li.classList.toggle('is-new', open); });
      labelCollapsible(item);
      if (!open) {
        var top = list.closest('.tl-card').getBoundingClientRect().top;
        if (top < 0) window.scrollBy({ top: top - 110, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  });
  function labelCollapsible(item) {
    var open = !item.list.classList.contains('is-collapsed');
    item.btn.textContent = open ? t('exp.less', 'Show less') : t('exp.more', 'Show {n} more').replace('{n}', item.extra);
  }

  /* ------------------------------------------------------------------
     Clipboard + toast
     ------------------------------------------------------------------ */
  var toastEl = qs('#toast'), toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('is-on'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { if (document.execCommand('copy')) resolve(); else reject(); } catch (err) { reject(err); }
      document.body.removeChild(ta);
    });
  }
  var EMAIL = 'alexandrebredillot@gmail.com';
  function copyEmail(btn) {
    return copyText(EMAIL).then(function () {
      toast(t('contact.copied', 'Email address copied to clipboard'));
      if (btn) {
        btn.classList.add('is-copied');
        setTimeout(function () { btn.classList.remove('is-copied'); }, 2000);
      }
    }, function () { window.location.href = 'mailto:' + EMAIL; });
  }
  qsa('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () { copyEmail(btn); });
  });

  /* ------------------------------------------------------------------
     Project art: deterministic candlestick chart (decorative)
     ------------------------------------------------------------------ */
  var candles = qs('#art-candles');
  if (candles) {
    var seed = 20260;
    var rand = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var N = 32, Wv = 400, Hv = 160, step = Wv / N;
    var price = 50, series = [];
    for (var i = 0; i < N; i++) {
      var open = price;
      price = price + (rand() - 0.42) * 9;
      var hi = Math.max(open, price) + rand() * 5, lo = Math.min(open, price) - rand() * 5;
      series.push({ o: open, c: price, h: hi, l: lo });
    }
    var min = Infinity, max = -Infinity;
    series.forEach(function (s) { min = Math.min(min, s.l); max = Math.max(max, s.h); });
    var Y = function (v) { return 18 + (1 - (v - min) / (max - min)) * (Hv - 36); };
    var html = '<defs><linearGradient id="candle-area" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="var(--accent-2)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent-2)" stop-opacity="0"/></linearGradient></defs>';
    var pts = [];
    series.forEach(function (s, k) {
      var x = step * k + step / 2, up = s.c >= s.o, cls = up ? 'up' : 'down';
      var top = Y(Math.max(s.o, s.c)), bot = Y(Math.min(s.o, s.c));
      html += '<g class="c ' + cls + '" style="--cd:' + (k * 0.025).toFixed(3) + 's">' +
        '<line class="wick" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + Y(s.h).toFixed(1) + '" y2="' + Y(s.l).toFixed(1) + '"/>' +
        '<rect x="' + (x - 3).toFixed(1) + '" y="' + top.toFixed(1) + '" width="6" height="' + Math.max(1.5, bot - top).toFixed(1) + '" rx="1"/></g>';
      pts.push([x, Y((s.o + s.c) / 2)]);
    });
    var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
    html = html.replace('</defs>', '</defs><path class="area" d="' + d + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + Hv + ' L' + pts[0][0].toFixed(1) + ' ' + Hv + ' Z"/>');
    html += '<path class="trend" d="' + d + '"/>';
    candles.innerHTML = html;
    var trend = candles.querySelector('.trend');
    if (trend && trend.getTotalLength) trend.style.setProperty('--len', Math.ceil(trend.getTotalLength()));
  }

  /* ------------------------------------------------------------------
     Command palette (⌘K / Ctrl+K / "/")
     ------------------------------------------------------------------ */
  var isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  qsa('[data-cmd-key]').forEach(function (k) { k.textContent = isMac ? '⌘K' : 'Ctrl K'; });

  function openUrl(url) { window.open(url, '_blank', 'noopener'); }
  function goTo(hash) {
    var target = document.querySelector(hash);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', hash);
  }
  var COMMANDS = [
    { g: 'nav', icon: 'i-arrow', key: 'nav.projects', kw: 'projects projets thesis trading bot n3gh folio dailynews kindle', run: function () { goTo('#projects'); } },
    { g: 'nav', icon: 'i-arrow', key: 'nav.about', kw: 'about summary profile a propos', run: function () { goTo('#about'); } },
    { g: 'nav', icon: 'i-arrow', key: 'nav.experience', kw: 'experience work jobs loreal banque postale sienna', run: function () { goTo('#experience'); } },
    { g: 'nav', icon: 'i-arrow', key: 'nav.education', kw: 'education formation edhec essca msc', run: function () { goTo('#education'); } },
    { g: 'nav', icon: 'i-arrow', key: 'nav.skills', kw: 'skills competences stack python sql certifications languages', run: function () { goTo('#skills'); } },
    { g: 'nav', icon: 'i-arrow', key: 'nav.contact', kw: 'contact email hire', run: function () { goTo('#contact'); } },
    { g: 'act', icon: 'i-download', key: 'contact.cv', kw: 'cv resume pdf', run: function () { openUrl('Images/CV_Alexandre_Bredillot.pdf'); } },
    { g: 'act', icon: 'i-copy', key: 'cmd.copy', kw: 'email mail copy copier', run: function () { copyEmail(); } },
    { g: 'act', icon: 'i-file', key: 'cmd.thesis', kw: 'thesis these pdf finbert msc', run: function () { openUrl('Images/Bredillot_Thesis_EDHEC_v3.pdf'); } },
    { g: 'act', icon: 'i-linkedin', key: 'cmd.linkedin', kw: 'linkedin network', run: function () { openUrl('https://www.linkedin.com/in/alexandre-bredillot'); } },
    { g: 'act', icon: 'i-github', key: 'cmd.github', kw: 'github code repositories', run: function () { openUrl('https://github.com/McJack3d'); } },
    { g: 'act', icon: 'i-globe', key: 'cmd.travel', kw: 'travel blog voyage globe', run: function () { window.location.href = 'travel.html'; } },
    { g: 'act', icon: 'i-lang', key: 'cmd.lang', kw: 'language langue french english francais anglais', run: function () { window.setLang(lang() === 'fr' ? 'en' : 'fr'); } }
  ];

  var cmd, cmdInput, cmdList, cmdResults = [], cmdActive = 0, cmdReturnFocus = null;

  function norm(s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function buildPalette() {
    cmd = document.createElement('div');
    cmd.className = 'cmd';
    cmd.id = 'cmd';
    cmd.innerHTML =
      '<div class="cmd-panel" role="dialog" aria-modal="true">' +
        '<div class="cmd-search">' +
          '<svg class="ico" aria-hidden="true"><use href="#i-search"/></svg>' +
          '<input class="cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list" autocomplete="off" spellcheck="false">' +
          '<kbd class="cmd-esc">ESC</kbd>' +
        '</div>' +
        '<div class="cmd-list" id="cmd-list" role="listbox"></div>' +
        '<div class="cmd-foot" aria-hidden="true">' +
          '<span><kbd>↑</kbd><kbd>↓</kbd><span data-cmd-t="cmd.hint_nav"></span></span>' +
          '<span><kbd>↵</kbd><span data-cmd-t="cmd.hint_run"></span></span>' +
          '<span><kbd>esc</kbd><span data-cmd-t="cmd.hint_close"></span></span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(cmd);
    cmdInput = qs('.cmd-input', cmd);
    cmdList = qs('.cmd-list', cmd);

    cmd.addEventListener('mousedown', function (e) { if (e.target === cmd) closePalette(); });
    cmdInput.addEventListener('input', function () { cmdActive = 0; renderPalette(); });
    cmdInput.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); runActive(); }
      else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
      else if (e.key === 'Tab') { e.preventDefault(); moveActive(e.shiftKey ? -1 : 1); }
    });
    cmdList.addEventListener('mousemove', function (e) {
      var opt = e.target.closest('[role="option"]');
      if (!opt) return;
      var i = parseInt(opt.getAttribute('data-i'), 10);
      if (i !== cmdActive) { cmdActive = i; paintActive(); }
    });
    cmdList.addEventListener('click', function (e) {
      var opt = e.target.closest('[role="option"]');
      if (!opt) return;
      cmdActive = parseInt(opt.getAttribute('data-i'), 10);
      runActive();
    });
    localizePalette();
  }
  function localizePalette() {
    if (!cmd) return;
    qs('.cmd-panel', cmd).setAttribute('aria-label', t('cmd.title', 'Command menu'));
    cmdInput.setAttribute('placeholder', t('cmd.placeholder', 'Type a command or search…'));
    cmdInput.setAttribute('aria-label', t('cmd.placeholder', 'Type a command or search…'));
    qsa('[data-cmd-t]', cmd).forEach(function (el) { el.textContent = t(el.getAttribute('data-cmd-t')); });
  }
  function renderPalette() {
    var q = norm(cmdInput.value).trim().split(/\s+/).filter(Boolean);
    cmdResults = COMMANDS.filter(function (c) {
      var hay = norm(t(c.key) + ' ' + c.kw);
      return q.every(function (w) { return hay.indexOf(w) !== -1; });
    });
    cmdActive = clamp(cmdActive, 0, Math.max(0, cmdResults.length - 1));
    if (!cmdResults.length) {
      cmdList.innerHTML = '<p class="cmd-empty">' + esc(t('cmd.empty', 'No results')) + '</p>';
      cmdInput.removeAttribute('aria-activedescendant');
      return;
    }
    var html = '', lastGroup = null;
    cmdResults.forEach(function (c, i) {
      if (c.g !== lastGroup) {
        if (lastGroup !== null) html += '</div>';
        var label = t(c.g === 'nav' ? 'cmd.nav' : 'cmd.actions');
        html += '<div role="group" aria-label="' + esc(label) + '"><p class="cmd-group" aria-hidden="true">' + esc(label) + '</p>';
        lastGroup = c.g;
      }
      html += '<div class="cmd-item" role="option" id="cmd-opt-' + i + '" data-i="' + i + '" aria-selected="false">' +
        '<svg class="ico" aria-hidden="true"><use href="#' + c.icon + '"/></svg>' +
        '<span>' + esc(t(c.key)) + '</span><span class="cmd-go" aria-hidden="true">↵</span></div>';
    });
    cmdList.innerHTML = html + '</div>';
    paintActive();
  }
  function paintActive() {
    qsa('[role="option"]', cmdList).forEach(function (el) {
      var on = parseInt(el.getAttribute('data-i'), 10) === cmdActive;
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        cmdInput.setAttribute('aria-activedescendant', el.id);
        var lr = cmdList.getBoundingClientRect(), er = el.getBoundingClientRect();
        if (er.bottom > lr.bottom) cmdList.scrollTop += er.bottom - lr.bottom + 8;
        else if (er.top < lr.top) cmdList.scrollTop -= lr.top - er.top + 8;
      }
    });
  }
  function moveActive(dir) {
    if (!cmdResults.length) return;
    cmdActive = (cmdActive + dir + cmdResults.length) % cmdResults.length;
    paintActive();
  }
  function runActive() {
    var c = cmdResults[cmdActive];
    if (!c) return;
    closePalette(true);
    c.run();
  }
  function openPalette() {
    if (!cmd) buildPalette();
    cmdReturnFocus = document.activeElement;
    cmdInput.value = '';
    cmdActive = 0;
    renderPalette();
    cmd.classList.add('is-open');
    root.classList.add('cmd-lock');
    setMenu(false);
    // focus synchronously so keystrokes typed right after ⌘K aren't lost
    cmdInput.focus({ preventScroll: true });
  }
  function closePalette(keepScroll) {
    if (!cmd || !cmd.classList.contains('is-open')) return;
    cmd.classList.remove('is-open');
    root.classList.remove('cmd-lock');
    if (cmdReturnFocus && cmdReturnFocus.focus) cmdReturnFocus.focus({ preventScroll: !!keepScroll });
  }
  document.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'k') {
      e.preventDefault();
      if (cmd && cmd.classList.contains('is-open')) closePalette(); else openPalette();
      return;
    }
    if (k === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.target.isContentEditable) return;
      e.preventDefault();
      openPalette();
    }
  });
  qsa('[data-cmd-open]').forEach(function (b) { b.addEventListener('click', openPalette); });

  /* ------------------------------------------------------------------
     Language changes: refresh everything rendered from JS
     ------------------------------------------------------------------ */
  document.addEventListener('langchange', function () {
    counters.forEach(function (el) { if (el._state !== 'run') renderCounter(el); });
    collapsibles.forEach(labelCollapsible);
    localizePalette();
    if (cmd && cmd.classList.contains('is-open')) renderPalette();
  });
})();
