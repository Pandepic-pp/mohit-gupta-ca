/* =============================================================================
   RKS & Co. — Chartered Accountants
   script.js
   ============================================================================= */

(function () {
  'use strict';

  /* ── Nav: scroll shadow ────────────────────────────────────────────────── */
  var header = document.getElementById('site-header');

  function onScroll() {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── Nav: mobile toggle ────────────────────────────────────────────────── */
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
      if (!header.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Smooth scroll for anchor links ────────────────────────────────────── */
  var navHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72',
    10
  );

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });

  /* ── Reveal on scroll ───────────────────────────────────────────────────── */
  var revealSelectors = [
    '.section-head',
    '.hero-text',
    '.hero-media',
    '.about-img-wrap',
    '.about-content',
    '.svc-card',
    '.why-content',
    '.why-features',
    '.feat',
    '.process-step',
    '.testi-card',
    '.achieve-item',
    '.faq-intro',
    '.faq-item',
    '.contact-info',
    '.contact-form-wrap'
  ];

  var revealEls = document.querySelectorAll(revealSelectors.join(','));

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

    revealEls.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });

    /* stagger service cards */
    document.querySelectorAll('.svc-card').forEach(function (card, i) {
      card.style.transitionDelay = (i % 3) * 0.08 + 's';
    });

    /* stagger feat blocks */
    document.querySelectorAll('.feat').forEach(function (f, i) {
      f.style.transitionDelay = i * 0.07 + 's';
    });

    /* stagger testimonials */
    document.querySelectorAll('.testi-card').forEach(function (t, i) {
      t.style.transitionDelay = i * 0.1 + 's';
    });
  } else {
    /* fallback: just show everything */
    revealEls.forEach(function (el) { el.style.opacity = '1'; });
  }

  /* ── Counter animation ──────────────────────────────────────────────────── */
  function animateCount(el) {
    var target   = parseInt(el.getAttribute('data-target'), 10);
    var duration = 1800;
    var start    = null;

    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      el.textContent = Math.floor(easeOut(progress) * target).toLocaleString('en-IN');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll('.counter[data-target], .stat-num[data-target]');

  if ('IntersectionObserver' in window && counters.length) {
    var counterObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counters.forEach(function (c) { counterObs.observe(c); });
  }

  /* ── FAQ accordion ──────────────────────────────────────────────────────── */
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var btn    = item.querySelector('.faq-q');
    var answer = item.querySelector('.faq-a');
    if (!btn || !answer) return;

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      /* close all */
      faqItems.forEach(function (other) {
        var ob = other.querySelector('.faq-q');
        var oa = other.querySelector('.faq-a');
        if (ob && oa) {
          ob.setAttribute('aria-expanded', 'false');
          oa.style.maxHeight = '0';
        }
      });

      /* open clicked if it was closed */
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ── Contact form: basic feedback ──────────────────────────────────────── */
  var form = document.getElementById('inquiry-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name  = (form.querySelector('#f-name')  || {}).value || '';
      var email = (form.querySelector('#f-email') || {}).value || '';

      if (!name.trim() || !email.trim()) {
        var first = form.querySelector(':invalid');
        if (first) first.focus();
        return;
      }

      var btn      = form.querySelector('[type="submit"]');
      var original = btn.textContent;

      btn.textContent  = 'Inquiry Sent ✓';
      btn.disabled     = true;
      btn.style.opacity = '.7';

      setTimeout(function () {
        btn.textContent  = original;
        btn.disabled     = false;
        btn.style.opacity = '1';
        form.reset();
      }, 3500);
    });
  }

})();
