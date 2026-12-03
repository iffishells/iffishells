// Page switching, theme toggle, mobile menu, back-to-top and BibTeX copy.
// Without JavaScript every section shows as one long page.
(function () {
  var root = document.documentElement;
  var header = document.querySelector('.site-header');

  /* ---------- Theme ---------- */
  var themeBtn = document.querySelector('.theme-toggle');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? 'dark' : 'light');
  }
  function syncThemeButton() {
    var dark = currentTheme() === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.querySelector('i').className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  themeBtn.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
    syncThemeButton();
  });
  if (darkQuery.addEventListener) darkQuery.addEventListener('change', syncThemeButton);
  syncThemeButton();

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-toggle');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
    menuBtn.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!header.classList.contains('menu-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menuBtn.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (header.classList.contains('menu-open') && !header.contains(e.target)) setMenu(false);
  });

  /* ---------- Pages ---------- */
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
  // Anchors from the previous version of the site, so old links still land somewhere.
  var aliases = { pubs: 'publications', edu: 'education', exp: 'experience' };
  var firstRun = true;

  function route() {
    var id = decodeURIComponent(location.hash.slice(1));
    id = aliases[id] || id;
    var target = id ? document.getElementById(id) : null;
    var page = target ? target.closest('.page') : null;
    if (!page) { page = pages[0]; target = null; }

    pages.forEach(function (p) { p.classList.toggle('is-active', p === page); });
    navLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + page.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (page.dataset.title) document.title = page.dataset.title;
    setMenu(false);

    if (target && target !== page) {
      target.scrollIntoView();
    } else if (!firstRun || location.hash) {
      window.scrollTo(0, 0);
    }
    if (!firstRun) {
      var heading = page.querySelector('h1');
      if (heading) heading.focus({ preventScroll: true });
    }
    firstRun = false;
  }
  window.addEventListener('hashchange', route);
  route();

  /* ---------- Back to top ---------- */
  var toTop = document.querySelector('.to-top');
  function syncToTop() { toTop.classList.toggle('is-visible', window.scrollY > 600); }
  window.addEventListener('scroll', syncToTop, { passive: true });
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  syncToTop();

  /* ---------- Copy BibTeX ---------- */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent).then(function () {
        var label = btn.innerHTML;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.innerHTML = label; }, 1500);
      });
    });
  });
})();
