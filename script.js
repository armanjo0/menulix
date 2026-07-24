(function () {
  var header = document.getElementById('site-header');
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle.addEventListener('click', function () {
    var isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.innerHTML = isOpen
      ? '<svg width="22" height="22" aria-hidden="true"><use href="#icon-close"/></svg>'
      : '<svg width="22" height="22" aria-hidden="true"><use href="#icon-menu-burger"/></svg>';
  });

  mainNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.innerHTML = '<svg width="22" height="22" aria-hidden="true"><use href="#icon-menu-burger"/></svg>';
    });
  });

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- language switcher ---------- */
  var RTL_LANGS = ['ar', 'ckb'];
  var STORAGE_KEY = 'menulix-lang';
  var dict = window.MENULIX_I18N || {};

  var langSwitch = document.getElementById('lang-switch');
  var langBtn = document.getElementById('lang-switch-btn');
  var langMenu = document.getElementById('lang-switch-menu');
  var langCurrent = document.getElementById('lang-switch-current');

  function applyLanguage(lang) {
    var strings = dict[lang];
    if (!strings) return;

    var isRtl = RTL_LANGS.indexOf(lang) !== -1;
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (strings[key] != null) el.innerHTML = strings[key];
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria-label');
      if (strings[key] != null) el.setAttribute('aria-label', strings[key]);
    });

    if (strings['meta.title']) document.title = strings['meta.title'];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && strings['meta.description']) metaDesc.setAttribute('content', strings['meta.description']);

    if (strings['wa.message']) {
      document.querySelectorAll('.wa-link').forEach(function (link) {
        try {
          var url = new URL(link.href);
          url.searchParams.set('text', strings['wa.message']);
          link.href = url.toString();
        } catch (e) { /* ignore malformed URLs */ }
      });
    }

    document.querySelectorAll('.lang-switch__menu button').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
    });
    if (langCurrent) {
      var activeBtn = document.querySelector('.lang-switch__menu button[data-lang="' + lang + '"]');
      langCurrent.textContent = activeBtn ? activeBtn.getAttribute('data-code') : lang.toUpperCase();
    }

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode / disabled storage */ }
  }

  function closeLangMenu() {
    if (!langSwitch) return;
    langSwitch.classList.remove('is-open');
    langBtn.setAttribute('aria-expanded', 'false');
  }

  if (langSwitch && langBtn && langMenu) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = langSwitch.classList.toggle('is-open');
      langBtn.setAttribute('aria-expanded', String(isOpen));
    });

    langMenu.querySelectorAll('button[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang'));
        closeLangMenu();
      });
    });

    document.addEventListener('click', function (e) {
      if (!langSwitch.contains(e.target)) closeLangMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLangMenu();
    });
  }

  var savedLang = null;
  try { savedLang = localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode / disabled storage */ }
  applyLanguage(savedLang && dict[savedLang] ? savedLang : 'en');
})();
