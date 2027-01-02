/**
* Template Name: Story
* Template URL: https://bootstrapmade.com/story-bootstrap-blog-template/
* Updated: Aug 11 2025 with Bootstrap v5.3.7
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

/* Site search: shows matching pages first, opens one only when it is chosen.
   To add a page, copy a line below: [title, type, link, extra keywords] */
(function () {
  'use strict';
  var PAGES = [
    ['Concrete Precast Joint Mold Ring', 'Product', 'mold-ring.html', 'MPC201 MPC202 MPC203 MPC204 MPC205 MPC206 MPC207 MPC208 MPC209 MPC210 mould joint ring casting precast manhole'],
    ['TMT Frames/Rings', 'Product', 'tmt-frames-rings.html', 'MPC220 frame ring'],
    ['Concrete Reinforcement Wire & Mesh', 'Product', 'concrete-reinforcement-wire-mesh.html', '321 339 rebar steel wire mesh'],
    ['Lid Handle', 'Product', 'lid-handle.html', 'MPC330 cover handle'],
    ['Manhole Ladder Rung', 'Product', 'manhole-ladder-rung.html', 'MPC390 step'],
    ['Manhole Ladder Rung Setting Pin', 'Product', 'manhole-ladder-rung-setting-pin.html', 'MPC398 pin'],
    ['Jacket Lock Assembly Complete', 'Product', 'jacket-lock-assembly-complete.html', 'MPC410 locking'],
    ['Drainage Wall Head Grill & Railing', 'Product', 'drainage-wall-head-grill-railing.html', 'MPC450 headwall grate guard rail drain'],
    ['Underground Chamber Vault Covers', 'Product', 'underground-chamber-vault-covers.html', 'MPC470 lid manhole cover'],
    ['T-Bar for Trench', 'Product', 't-bar-for-trench.html', 'MPC480 tbar'],
    ['Our Foundry & Manufacturing Process', 'Service', 'index.html#manufacturing', 'melting mould making pouring fettling finishing machining casting'],
    ['Product Gallery', 'Page', 'index.html#gallery-slider', 'photos pictures images'],
    ['About Us', 'Page', 'about.html', 'company magma supply'],
    ['Contact Us', 'Page', 'contact.html', 'quote price enquiry inquiry phone email address']
  ];

  function clean(s) { return s.toLowerCase().replace(/-/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }

  function find(term) {
    var words = clean(term).split(' ').filter(Boolean);
    if (!words.length) return [];
    return PAGES.map(function (p) {
      var title = ' ' + clean(p[0]), all = title + ' ' + clean(p[3]);
      var ok = words.every(function (w) { return all.indexOf(' ' + w) !== -1; });
      var score = words.filter(function (w) { return title.indexOf(' ' + w) !== -1; }).length;
      return ok ? { page: p, score: score } : null;
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).map(function (r) { return r.page; });
  }

  function init() {
    var bar = document.getElementById('nav-search-full');
    var input = document.getElementById('nav-search-input');
    if (!bar || !input) return;
    var list = document.createElement('div');
    list.className = 'search-suggestions';
    list.id = 'search-suggestions';
    list.hidden = true;
    bar.appendChild(list);
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-controls', list.id);
    var active = -1;

    function link(title, type, href) {
      var a = document.createElement('a'), name = document.createElement('span'), tag = document.createElement('small');
      a.href = href; name.textContent = title; tag.textContent = type;
      a.append(name, tag);
      a.addEventListener('click', close);
      return a;
    }
    function close() { list.hidden = true; active = -1; }
    function render() {
      var term = input.value.trim();
      bar.classList.toggle('has-value', term !== '');
      list.textContent = ''; active = -1;
      if (!term) return close();
      var results = find(term);
      results.slice(0, 7).forEach(function (p) { list.appendChild(link(p[0], p[1], p[2])); });
      if (!results.length) list.appendChild(link('No match found. Ask us about it', 'Contact', 'contact.html'));
      list.hidden = false;
    }
    function move(step) {
      var items = list.querySelectorAll('a');
      if (!items.length) return;
      active = active < 0 ? (step > 0 ? 0 : items.length - 1) : (active + step + items.length) % items.length;
      items.forEach(function (a, i) { a.classList.toggle('active', i === active); });
      items[active].scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.hidden) render(); move(e.key === 'ArrowDown' ? 1 : -1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        var chosen = list.querySelector('a.active');
        if (chosen) chosen.click(); else { render(); move(1); }
      } else if (e.key === 'Escape') close();
    });
    var submit = document.getElementById('nav-search-submit');
    if (submit) submit.addEventListener('click', function () { input.focus(); render(); });
    var clear = document.getElementById('nav-search-close');
    if (clear) clear.addEventListener('click', function () { input.value = ''; render(); input.focus(); });
    document.addEventListener('click', function (e) { if (!bar.contains(e.target)) close(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

})();