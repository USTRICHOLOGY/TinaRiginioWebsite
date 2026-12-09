// Hair growth cycle: tap a phase to show its details
(function () {
  var buttons = document.querySelectorAll('.phase-btn');
  var nameEl = document.getElementById('phase-name');
  var lengthEl = document.getElementById('phase-length');
  var bodyEl = document.getElementById('phase-body');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      nameEl.textContent = btn.dataset.name;
      lengthEl.textContent = btn.dataset.length;
      bodyEl.textContent = btn.dataset.body;
    });
  });
})();

// Before and after: the "after" photo wipes in behind the pointer
(function () {
  document.querySelectorAll('.ba-card').forEach(function (card) {
    var after = card.querySelector('.ba-after');
    var line = card.querySelector('.ba-line');

    function set(pct) {
      after.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
      line.style.left = pct + '%';
      line.style.opacity = pct > 0 && pct < 100 ? 1 : 0;
    }
    function move(clientX) {
      var box = card.getBoundingClientRect();
      var pct = Math.max(0, Math.min(100, ((clientX - box.left) / box.width) * 100));
      card.classList.add('is-live');
      set(pct);
    }
    var touch = window.matchMedia('(hover: none)').matches;
    function reset() {
      card.classList.remove('is-live');
      set(touch && card.dataset.shown ? 50 : 0);
    }
    // On touch screens there is no hover, so each pair opens to a half-and-half split as it scrolls into view
    if (touch && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { card.dataset.shown = '1'; setTimeout(function () { if (!card.classList.contains('is-live')) set(50); }, 250); io.disconnect(); }
        });
      }, { threshold: 0.6 });
      io.observe(card);
    }

    card.addEventListener('mousemove', function (e) { move(e.clientX); });
    card.addEventListener('mouseleave', reset);
    card.addEventListener('touchmove', function (e) { move(e.touches[0].clientX); }, { passive: true });
    card.addEventListener('touchstart', function (e) { move(e.touches[0].clientX); }, { passive: true });
    card.addEventListener('touchend', function () { setTimeout(reset, 1200); });
  });
})();

// Scroll reveal fallback for browsers without CSS scroll-linked animation
(function () {
  if (window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('rv-js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.rv, .rv-zoom').forEach(function (el) { io.observe(el); });
})();

// Phone: call and book bar appears after the hero and hides at the booking form
(function () {
  var bar = document.querySelector('.m-bar');
  var hero = document.querySelector('.hero-body');
  var book = document.getElementById('book');
  if (!bar || !hero || !book || !('IntersectionObserver' in window)) return;
  var pastHero = false, atBook = false;
  function update() { bar.classList.toggle('is-on', pastHero && !atBook); }
  new IntersectionObserver(function (e) { pastHero = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; update(); }).observe(hero);
  new IntersectionObserver(function (e) { atBook = e[0].isIntersecting; update(); }, { threshold: 0.15 }).observe(book);
})();
