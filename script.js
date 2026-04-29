/* ── script.js ── */

// ─── YEAR ───
document.getElementById('year').textContent = new Date().getFullYear();

// ─── DARK / LIGHT TOGGLE ───
const html = document.documentElement;
const toggleBtn = document.getElementById('themeToggle');

const savedTheme = localStorage.getItem('pj-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

toggleBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('pj-theme', next);
});

// ─── HAMBURGER MENU ───
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileNav.setAttribute('aria-hidden', !isOpen);
  // Prevent body scroll when menu open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile nav when a link is clicked
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

// ─── NAVBAR BORDER ON SCROLL ───
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.style.borderBottomColor = window.scrollY > 20 ? '' : 'transparent';
}, { passive: true });

// ─── ACTIVE NAV LINK (Intersection Observer) ───
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const matches = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('active', matches);
      });
    }
  });
}, {
  rootMargin: `-${64 + 40}px 0px -55% 0px`
});

sections.forEach(s => navObserver.observe(s));

// ─── SCROLL REVEAL ───
const revealTargets = document.querySelectorAll(
  '.wcard, .about-layout, .contact-body, .contact-hdr, .section-heading, .about-hdr'
);

revealTargets.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = [...(entry.target.parentElement?.querySelectorAll('.reveal') || [])];
      const delay = siblings.indexOf(entry.target) * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, Math.min(delay, 300));
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  rootMargin: '-40px 0px',
  threshold: 0.06
});

revealTargets.forEach(el => revealObserver.observe(el));

// ─── SMOOTH ANCHOR SCROLLING (offset for fixed nav) ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = 64 + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── MARQUEE PAUSE ON REDUCED MOTION ───
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function applyMotionPreferences() {
  document.querySelectorAll('.marquee-track').forEach(t => {
    t.style.animationPlayState = prefersReducedMotion.matches ? 'paused' : 'running';
  });
}

applyMotionPreferences();
prefersReducedMotion.addEventListener('change', applyMotionPreferences);
