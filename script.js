/**
 * GOOD WORK, SECRET SEVEN — script.js
 * No animations — functional interactions only:
 * scroll progress, navbar, mobile menu,
 * carousel, contact form, smooth scroll, active nav
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initCarousel();
  initContactForm();
  initSmoothScrollLinks();
  initActiveNavHighlight();
});


/* ── SCROLL PROGRESS BAR ── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
  }, { passive: true });
}


/* ── NAVBAR: transparent → dark on scroll ── */
function initNavbar() {
  const nav       = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu= document.getElementById('mobile-menu');
  const mobClose  = document.getElementById('mob-close');
  const mobLinks  = document.querySelectorAll('.mob-link');

  if (!nav) return;

  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const openMenu  = () => { mobileMenu.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { mobileMenu.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger && hamburger.addEventListener('click', openMenu);
  mobClose  && mobClose.addEventListener('click', closeMenu);
  mobLinks.forEach(l => l.addEventListener('click', closeMenu));
}


/* ── REVIEWS CAROUSEL ── */
function initCarousel() {
  const cards    = document.querySelectorAll('.review-card');
  const dotsWrap = document.getElementById('carousel-dots');
  const prevBtn  = document.getElementById('prev-btn');
  const nextBtn  = document.getElementById('next-btn');
  if (!cards.length || !dotsWrap) return;

  let current   = 0;
  let autoTimer = null;

  // Build dots
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    if (index === current) return;
    cards[current].classList.remove('active');
    document.querySelectorAll('.dot')[current].classList.remove('active');
    current = (index + cards.length) % cards.length;
    cards[current].classList.add('active');
    document.querySelectorAll('.dot')[current].classList.add('active');
    resetAuto();
  }

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 5500);
  }

  nextBtn && nextBtn.addEventListener('click', next);
  prevBtn && prevBtn.addEventListener('click', prev);

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft')  prev();
  });

  // Touch swipe
  const carousel = document.getElementById('carousel');
  let touchX = 0;
  carousel && carousel.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  carousel && carousel.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  });

  resetAuto();
}


/* ── CONTACT FORM (fake submit) ── */
function initContactForm() {
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit');
  const btnText   = document.getElementById('btn-text');
  const btnSuccess= document.getElementById('btn-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.disabled = true;
    btnText.textContent = 'Sending…';

    setTimeout(() => {
      btnText.hidden    = true;
      btnSuccess.hidden = false;
      submitBtn.style.background = 'rgba(255,255,255,0.9)';
      submitBtn.style.color      = '#1a4a1a';

      setTimeout(() => {
        form.reset();
        btnText.hidden    = false;
        btnSuccess.hidden = true;
        btnText.textContent        = 'Send Message';
        submitBtn.disabled         = false;
        submitBtn.style.background = '';
        submitBtn.style.color      = '';
      }, 4000);
    }, 1600);
  });
}


/* ── SMOOTH SCROLL ── */
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = document.getElementById('navbar')?.offsetHeight || 70;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    });
  });
}


/* ── ACTIVE NAV HIGHLIGHT ── */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  sections.forEach(section => {
    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
        }
      });
    }, { rootMargin: '-40% 0px -40% 0px' }).observe(section);
  });
}