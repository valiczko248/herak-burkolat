document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav ---------- */
  var burger = document.getElementById('burger');
  var mainNav = document.getElementById('mainNav');
  var navOverlay = document.getElementById('navOverlay');
  var navClose = document.getElementById('navClose');

  function closeNav() {
    mainNav.classList.remove('open');
    navOverlay.classList.remove('show');
    burger.classList.remove('active');
  }
  function openNav() {
    mainNav.classList.add('open');
    navOverlay.classList.add('show');
    burger.classList.add('active');
  }

  burger.addEventListener('click', function () {
    if (mainNav.classList.contains('open')) closeNav(); else openNav();
  });
  if (navClose) navClose.addEventListener('click', closeNav);
  navOverlay.addEventListener('click', closeNav);
  mainNav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  /* ---------- Hero slideshow ---------- */
  var slides = document.querySelectorAll('.hero-slide');
  var dotsWrap = document.getElementById('heroDots');
  var current = 0;

  slides.forEach(function (_, i) {
    var dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', function () { goToSlide(i); });
    dotsWrap.appendChild(dot);
  });
  var dots = dotsWrap.querySelectorAll('span');

  function goToSlide(i) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  setInterval(function () {
    goToSlide((current + 1) % slides.length);
  }, 5000);

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    q.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById('header');
  var backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function () {
    var scrolled = window.scrollY > 40;
    header.style.boxShadow = scrolled ? '0 4px 20px -8px rgba(22,22,22,.2)' : 'none';
    backToTop.classList.toggle('show', window.scrollY > 500);
  });

  /* ---------- Contact form (demo submit, no backend) ---------- */
  var form = document.getElementById('bidForm');
  var note = document.getElementById('formNote');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    note.textContent = 'Köszönöm a megkeresését! Hamarosan felveszem Önnel a kapcsolatot.';
    form.reset();
  });

});
