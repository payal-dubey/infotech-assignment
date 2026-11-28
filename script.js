(function () {
  var root = document.documentElement;
  var openBtn = document.querySelector('[data-menu-open]');
  var closers = document.querySelectorAll('[data-menu-close]');
  var nav = document.getElementById('site-nav');

  function setOpen(open) {
    root.classList.toggle('menu-open', open);
    openBtn.setAttribute('aria-expanded', String(open));
  }

  openBtn.addEventListener('click', function () { setOpen(true); });
  closers.forEach(function (el) { el.addEventListener('click', function () { setOpen(false); }); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', function () { setOpen(false); });
})();
