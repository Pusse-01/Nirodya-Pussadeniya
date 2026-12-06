/* nirodya.com — progressive enhancement only */
(function () {
  'use strict';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* staggered reveal */
  var items = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e, i) {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = Math.min(i, 4) * 55 + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* journey spine: light the node of the entry being read */
  var entries = document.querySelectorAll('.entry');
  if (entries.length && 'IntersectionObserver' in window) {
    var ci = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('lit', e.isIntersecting); });
    }, { rootMargin: '-20% 0px -55% 0px' });
    entries.forEach(function (c) { ci.observe(c); });
  }

  /* article contents rail */
  var links = Array.prototype.slice.call(document.querySelectorAll('nav.toc a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var targets = links.map(function (a) {
      try { return document.querySelector(a.getAttribute('href')); } catch (e) { return null; }
    }).filter(Boolean);
    var seen = new Set();
    var si = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) seen.add(e.target.id); else seen.delete(e.target.id);
      });
      var cur = targets.filter(function (t) { return seen.has(t.id); })[0];
      links.forEach(function (a) {
        a.classList.toggle('on', !!cur && a.getAttribute('href') === '#' + cur.id);
      });
    }, { rootMargin: '-12% 0px -70% 0px' });
    targets.forEach(function (t) { si.observe(t); });
  }
})();
