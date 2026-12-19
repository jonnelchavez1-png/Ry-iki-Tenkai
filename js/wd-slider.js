/* Website design & build: each website card has a screenshot slider with < > buttons.
   The row is a normal scrolling list (CSS scroll-snap), so swipe, trackpad and keyboard work too.
   Without JavaScript the screenshots still scroll sideways and the buttons stay hidden. */
(function () {
  'use strict';
  var sliders = [].slice.call(document.querySelectorAll('.wd-slider'));
  sliders.forEach(function (root) {
    var track = root.querySelector('.wd-track'), slides = [].slice.call(track.children),
        prev = root.querySelector('.wd-prev'), next = root.querySelector('.wd-next'),
        count = root.querySelector('.wd-count'), dots = root.querySelector('.wd-dots'),
        reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (slides.length < 2) { root.classList.add('is-single'); return; }
    slides.forEach(function (s, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'wd-dot'; d.setAttribute('aria-label', 'Go to screen ' + (i + 1));
      d.addEventListener('click', function () { to(i); });
      dots.appendChild(d);
    });
    function w() { return track.clientWidth; }
    var cur = 0, lock = false, lockTimer = 0;
    function index() { return lock ? cur : Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / w()))); }
    function to(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * w(), behavior: reduce && reduce.matches ? 'auto' : 'smooth' });
    }
    function ui() {
      var i = index(); cur = i;
      count.textContent = (i + 1) + ' / ' + slides.length;
      [].forEach.call(dots.children, function (d, k) { d.className = 'wd-dot' + (k === i ? ' on' : ''); if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
    }
    prev.addEventListener('click', function () { to(index() - 1); });
    next.addEventListener('click', function () { to(index() + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); to(index() - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); to(index() + 1); }
    });
    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; ui(); });
    }, { passive: true });
    /* When the size changes (rotating a phone, resizing the window) stay on the same slide. */
    var lastW = w();
    if ('ResizeObserver' in window) new ResizeObserver(function () {
      if (w() === lastW) return; lastW = w();
      lock = true; track.scrollTo({ left: cur * w(), behavior: 'auto' }); ui();
      clearTimeout(lockTimer); lockTimer = setTimeout(function () { lock = false; ui(); }, 200);
    }).observe(track);
    ui();
  });
  /* Phone view strips: a row of phone screenshots, arrows move by one phone. */
  [].forEach.call(document.querySelectorAll('.wd-phones'), function (root) {
    var track = root.querySelector('.wd-ptrack'), prev = root.querySelector('.wd-pprev'), next = root.querySelector('.wd-pnext');
    var items = track.children;
    if (items.length < 2) { root.classList.add('is-single'); return; }
    function step() { var a = items[0], b = items[1]; return b.offsetLeft - a.offsetLeft; }
    function ui() {
      var max = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2; next.disabled = track.scrollLeft >= max;
    }
    function go(dir) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: track.scrollLeft + dir * step(), behavior: reduce ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    });
    track.addEventListener('scroll', function () { requestAnimationFrame(ui); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(ui).observe(track);
    ui();
  });
})();
