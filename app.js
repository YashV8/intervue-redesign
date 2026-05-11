// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile menu
const hamburger = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger?.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mobile-link,.mobile-cta').forEach(el =>
  el.addEventListener('click', () => mobileMenu.classList.remove('open'))
);

// Scroll reveal with stagger
const revealEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 90);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => obs.observe(el));

// Hero entrance animation
window.addEventListener('DOMContentLoaded', () => {
  const items = [
    '#hero-badge', '#hero-headline', '#hero-sub',
    '#hero-actions', '#hero-proof', '#hero-mockup'
  ];
  items.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.cssText += 'opacity:0;transform:translateY(32px);transition:opacity .8s ease,transform .8s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }, 200 + i * 120);
  });
});

// Count-up for impact numbers
function countUp(el, target, suffix, isFloat) {
  const dur = 1800, start = performance.now();
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = (isFloat ? (eased * target).toFixed(1) : Math.round(eased * target)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const triggered = new Set();
const statObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || triggered.has(entry.target)) return;
    triggered.add(entry.target);
    const el = entry.target.querySelector('.impact-num');
    if (!el) return;
    const t = parseFloat(el.dataset.target);
    const s = el.dataset.suffix || '';
    countUp(el, t, s, String(t).includes('.'));
  });
}, { threshold: 0.5 });
document.querySelectorAll('.impact-stat').forEach(el => statObs.observe(el));

// Parallax on hero glow orbs
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const l = document.querySelector('.glow-left');
  const r = document.querySelector('.glow-right');
  if (l) l.style.transform = `translateY(${sy * 0.15}px)`;
  if (r) r.style.transform = `translateY(${sy * 0.1}px)`;
}, { passive: true });

// Animate score bars on scroll into view
const scoreObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.score-fill').forEach(bar => {
        const w = bar.style.width;
        bar.style.width = '0';
        requestAnimationFrame(() => {
          bar.style.transition = 'width 1.2s ease';
          bar.style.width = w;
        });
      });
      scoreObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
const mockup = document.querySelector('.hero-mockup');
if (mockup) scoreObs.observe(mockup);
