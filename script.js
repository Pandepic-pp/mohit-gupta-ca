/* =============================================================================
   RKS & Co. — Chartered Accountants  |  script.js
   ============================================================================= */

(function () {
  'use strict';

  /* ── LOADER ────────────────────────────────────────────────────────────── */
  var loader = document.getElementById('loader');

  function hideLoader() {
    if (!loader) return;
    loader.classList.add('done');
    setTimeout(function () { if (loader && loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
  }

  setTimeout(hideLoader, 1800);

  /* ── NAV: SCROLL ───────────────────────────────────────────────────────── */
  var header = document.getElementById('site-header');

  function onScroll() {
    if (!header) return;
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── NAV: MOBILE TOGGLE ────────────────────────────────────────────────── */
  var toggle   = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (header && !header.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── SMOOTH SCROLL ─────────────────────────────────────────────────────── */
  var navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72', 10);

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ── SCROLL REVEAL ─────────────────────────────────────────────────────── */
  var revealSelectors = [
    '.section-head',
    '.svc-card',
    '.edge-item',
    '.comparison-card',
    '.process-step',
    '.testi-card',
    '.stat-item',
    '.footer-brand',
    '.footer-col'
  ];

  var revealEls = document.querySelectorAll(revealSelectors.join(','));

  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) {
      el.classList.add('reveal');
      revealObs.observe(el);
    });

    /* Stagger service cards */
    document.querySelectorAll('.svc-card').forEach(function (c, i) {
      c.style.transitionDelay = (i % 3) * 0.08 + 's';
    });

    /* Stagger edge items */
    document.querySelectorAll('.edge-item').forEach(function (el, i) {
      el.style.transitionDelay = i * 0.1 + 's';
    });

    /* Stagger process steps */
    document.querySelectorAll('.process-step').forEach(function (s, i) {
      s.style.transitionDelay = i * 0.08 + 's';
    });

    /* Stagger footer cols */
    document.querySelectorAll('.footer-col').forEach(function (c, i) {
      c.style.transitionDelay = i * 0.07 + 's';
    });
  } else {
    revealEls.forEach(function (el) { el.style.opacity = '1'; });
  }

  /* ── TESTIMONIAL CAROUSEL ──────────────────────────────────────────────── */
  var track = document.getElementById('testi-track');
  var btnPrev = document.getElementById('testi-prev');
  var btnNext = document.getElementById('testi-next');

  if (track && btnPrev && btnNext) {
    var cards = track.querySelectorAll('.testi-card');
    var idx   = 0;

    function getPerPage() {
      return window.innerWidth <= 480 ? 1 : window.innerWidth <= 768 ? 1 : 2;
    }

    function slideTo(n) {
      var perPage = getPerPage();
      var max     = Math.max(0, cards.length - perPage);
      idx = Math.max(0, Math.min(n, max));

      if (cards[0]) {
        var gap       = 24; /* 1.5rem */
        var cardWidth = cards[0].offsetWidth + gap;
        track.style.transform = 'translateX(-' + (idx * cardWidth) + 'px)';
      }
    }

    btnPrev.addEventListener('click', function () { slideTo(idx - 1); });
    btnNext.addEventListener('click', function () { slideTo(idx + 1); });

    /* Reset on resize */
    window.addEventListener('resize', function () { slideTo(0); }, { passive: true });
  }

})();
