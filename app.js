/* ============================================================
   Webstrakt - interactions
   All motion gated on prefers-reduced-motion and pointer type.
   No heavy scroll listeners: IntersectionObserver + rAF only.
   Animates transform / opacity only (emil-design-eng rules).
   ============================================================ */
(function () {
  'use strict';

  var prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- year ---------- */
  var yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- mobile menu ---------- */
  var toggle = $('#navToggle');
  var menu = $('#mobileMenu');
  if (toggle && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? '<i class="ph ph-x"></i>' : '<i class="ph ph-list"></i>';
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  /* ---------- nav stuck state (sentinel, no scroll listener) ---------- */
  var nav = $('#nav');
  if (nav && 'IntersectionObserver' in window) {
    var sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;';
    document.body.prepend(sentinel);
    new IntersectionObserver(function (e) {
      nav.classList.toggle('is-stuck', !e[0].isIntersecting);
    }).observe(sentinel);
  }

  /* ---------- kinetic hero (trigger after layout) ---------- */
  $$('[data-kinetic]').forEach(function (el) {
    if (prefersReduced) { el.classList.add('is-in'); return; }
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('is-in'); }); });
  });

  /* ---------- reveal on scroll, with stagger inside groups ---------- */
  var groups = ['.bento', '.stats', '.work-grid', '.pricing', '.trio', '.svc-feats'];
  groups.forEach(function (sel) {
    $$(sel).forEach(function (group) {
      $$('.reveal', group).forEach(function (child, i) {
        child.style.transitionDelay = Math.min(i * 0.06, 0.3) + 's';
      });
    });
  });
  if ('IntersectionObserver' in window && !prefersReduced) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(function (el) { revObs.observe(el); });
  } else {
    $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- count-up stats ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (prefersReduced || target === 0) { el.textContent = String(target); return; }
    var dur = 1200, start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3); /* ease-out cubic */
      el.textContent = String(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    var numObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { countUp(en.target); numObs.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach(function (el) { numObs.observe(el); });
  }

  /* ---------- scroll-driven process steps ---------- */
  var steps = $$('.step');
  if (steps.length && 'IntersectionObserver' in window && !prefersReduced) {
    var stepObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle('is-active', en.isIntersecting); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { stepObs.observe(s); });
  } else {
    steps.forEach(function (s) { s.classList.add('is-active'); });
  }

  /* ---------- magnetic buttons ---------- */
  if (canHover && !prefersReduced) {
    $$('[data-magnetic]').forEach(function (el) {
      var strength = 0.3;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * strength;
        var y = (e.clientY - r.top - r.height / 2) * strength;
        el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      el.addEventListener('pointerleave', function () { el.style.transform = ''; });
    });
  }

  /* ---------- tilt + spotlight ---------- */
  function bindPointerCard(el, opts) {
    el.classList.add('spotlight');
    if (opts.tilt) el.classList.add('tilt');
    if (!canHover || prefersReduced) return;
    var raf = null, rect = null;
    el.addEventListener('pointerenter', function () { rect = el.getBoundingClientRect(); });
    el.addEventListener('pointermove', function (e) {
      if (!rect) rect = el.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        el.style.setProperty('--mx', (px * 100) + '%');
        el.style.setProperty('--my', (py * 100) + '%');
        if (opts.tilt) {
          el.style.setProperty('--ry', ((px - 0.5) * 7).toFixed(2) + 'deg');
          el.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
        }
      });
    });
    el.addEventListener('pointerleave', function () {
      rect = null;
      if (opts.tilt) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); }
    });
  }
  $$('.tile').forEach(function (el) { bindPointerCard(el, { tilt: true }); });
  $$('.plan').forEach(function (el) { bindPointerCard(el, { tilt: false }); });

  /* ---------- FAQ accordion ---------- */
  $$('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(item.classList.contains('is-open')));
    });
  });

  /* ---------- button ripple ---------- */
  $$('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (prefersReduced) return;
      var r = btn.getBoundingClientRect();
      var size = Math.max(r.width, r.height);
      var s = document.createElement('span');
      s.className = 'ripple';
      s.style.width = s.style.height = size + 'px';
      s.style.left = (e.clientX - r.left - size / 2) + 'px';
      s.style.top = (e.clientY - r.top - size / 2) + 'px';
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 600);
    });
  });

  /* ---------- generated, on-brand project covers ----------
     Unique abstract cover per project, seeded by data-cover.
     Swap these <article> for real screenshots when you have them. */
  function rngFromString(s) {
    var h = 1779033703 ^ s.length;
    for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    var a = h >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function makeCover(seed) {
    var r = rngFromString(seed);
    var W = 800, H = 470;
    var pal = ['#e2613b', '#f4a584', '#8f4226', '#c9b8a3'];
    var pick = function () { return pal[Math.floor(r() * pal.length)]; };
    var rnd = function (a, b) { return a + r() * (b - a); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">';
    s += '<defs><linearGradient id="bg-' + seed + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#201b15"/><stop offset="1" stop-color="#17140f"/></linearGradient>';
    s += '<linearGradient id="acc-' + seed + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2613b"/><stop offset="1" stop-color="#8f4226"/></linearGradient>';
    s += '<pattern id="d-' + seed + '" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#f4efe8" opacity="0.12"/></pattern></defs>';
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#bg-' + seed + ')"/>';
    /* big soft accent shape, partly off-canvas */
    var bx = rnd(-80, 520), by = rnd(-60, 240), br = rnd(190, 300);
    s += '<circle cx="' + bx.toFixed(0) + '" cy="' + by.toFixed(0) + '" r="' + br.toFixed(0) + '" fill="url(#acc-' + seed + ')" opacity="0.9"/>';
    /* dot field */
    s += '<rect width="' + W + '" height="' + H + '" fill="url(#d-' + seed + ')"/>';
    /* scattered geometry */
    var shapes = 4 + Math.floor(r() * 3);
    for (var i = 0; i < shapes; i++) {
      var kind = r();
      var cx = rnd(60, W - 60), cy = rnd(60, H - 60);
      if (kind < 0.4) {
        var rad = rnd(16, 60);
        s += '<circle cx="' + cx.toFixed(0) + '" cy="' + cy.toFixed(0) + '" r="' + rad.toFixed(0) + '" fill="' + pick() + '" opacity="' + rnd(0.4, 0.85).toFixed(2) + '"/>';
      } else if (kind < 0.72) {
        var rad2 = rnd(20, 64);
        s += '<circle cx="' + cx.toFixed(0) + '" cy="' + cy.toFixed(0) + '" r="' + rad2.toFixed(0) + '" fill="none" stroke="' + pick() + '" stroke-width="' + rnd(2, 5).toFixed(1) + '" opacity="0.7"/>';
      } else {
        var w = rnd(40, 130), hh = rnd(40, 120), rot = rnd(-20, 20);
        s += '<rect x="' + (cx - w / 2).toFixed(0) + '" y="' + (cy - hh / 2).toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + hh.toFixed(0) + '" rx="' + rnd(8, 22).toFixed(0) + '" fill="' + pick() + '" opacity="' + rnd(0.35, 0.7).toFixed(2) + '" transform="rotate(' + rot.toFixed(0) + ' ' + cx.toFixed(0) + ' ' + cy.toFixed(0) + ')"/>';
      }
    }
    s += '</svg>';
    return s;
  }
  $$('.work[data-cover]').forEach(function (card) {
    var holder = $('.work-cover', card);
    if (!holder) return;
    holder.innerHTML = makeCover(card.getAttribute('data-cover'));
    if (card.getAttribute('data-sample') === 'true') {
      var tag = document.createElement('span');
      tag.className = 'ph-tag';
      tag.textContent = 'Sample';
      holder.appendChild(tag);
    }
  });

  /* ---------- multi-step brief form (start.html) ---------- */
  var form = $('#briefForm');
  if (form) {
    /* Optional: paste a Formspree / webhook URL here to POST briefs to a server.
       Left empty, the form opens the visitor's email app with the brief pre-filled. */
    var FORM_ENDPOINT = '';
    var fsteps = $$('.fstep', form);
    var total = fsteps.length;
    var current = 0;
    var fill = $('#progressFill');
    var ptext = $('#progressText');
    var done = $('#formDone');

    function showStep(i) {
      fsteps.forEach(function (s, idx) { s.classList.toggle('is-active', idx === i); });
      current = i;
      if (fill) fill.style.transform = 'scaleX(' + ((i + 1) / total) + ')';
      if (ptext) ptext.textContent = 'Step ' + (i + 1) + ' of ' + total;
    }

    function validateStep(i) {
      var ok = true, firstBad = null;
      $$('[required]', fsteps[i]).forEach(function (input) {
        var field = input.closest('.field');
        var val = input.value.trim();
        var bad = !val || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
        field.classList.toggle('invalid', bad);
        if (bad) { ok = false; if (!firstBad) firstBad = input; }
      });
      if (firstBad) firstBad.focus();
      return ok;
    }

    $$('[data-next]', form).forEach(function (btn) {
      btn.addEventListener('click', function () { if (validateStep(current)) showStep(Math.min(current + 1, total - 1)); });
    });
    $$('[data-back]', form).forEach(function (btn) {
      btn.addEventListener('click', function () { showStep(Math.max(current - 1, 0)); });
    });
    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field'); if (f) f.classList.remove('invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateStep(current)) return;
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = data[k] ? data[k] + ', ' + v : v; });

      function succeed(msg) {
        form.hidden = true;
        var prog = $('#progress'); if (prog) prog.style.display = 'none';
        if (msg && $('#doneMsg')) $('#doneMsg').textContent = msg;
        done.hidden = false;
        done.scrollIntoView({ block: 'center' });
      }

      if (FORM_ENDPOINT) {
        fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        }).then(function () {
          succeed('Thank you. A real person will read this and come back to you within one business day.');
        }).catch(function () {
          succeed('Thank you. We could not reach the server, so please email your brief to hello@webstrakt.com and we will jump on it.');
        });
      } else {
        var body = [
          'Business: ' + (data.business || ''),
          'Website: ' + (data.website || ''),
          'Industry: ' + (data.industry || ''),
          'Needs: ' + (data.needs || ''),
          'Budget: ' + (data.budget || ''),
          'Timeline: ' + (data.timeline || ''),
          '', 'Details:', (data.details || ''),
          '', 'Name: ' + (data.name || ''),
          'Email: ' + (data.email || ''),
          'Phone: ' + (data.phone || '')
        ].join('\n');
        window.location.href = 'mailto:hello@webstrakt.com?subject=' +
          encodeURIComponent('New project brief: ' + (data.business || 'Webstrakt')) +
          '&body=' + encodeURIComponent(body);
        succeed();
      }
    });
  }

})();
