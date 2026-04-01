/* script.js — Portfolio Interactions */

/* ─── Custom Cursor ─── */
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.left = tx + 'px';
  trail.style.top = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

/* ─── Navbar scroll ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ─── Mobile menu ─── */
const ham = document.getElementById('hamburger');
const menu = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  const [s1, s2] = ham.querySelectorAll('span');
  if (open) {
    s1.style.transform = 'translateY(3.75px) rotate(45deg)';
    s2.style.transform = 'translateY(-3.75px) rotate(-45deg)';
  } else {
    s1.style.transform = s2.style.transform = '';
  }
});

menu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    const [s1, s2] = ham.querySelectorAll('span');
    s1.style.transform = s2.style.transform = '';
  });
});

/* ─── Scroll reveal ─── */
const revealItems = [
  ...document.querySelectorAll('.section-eyebrow'),
  ...document.querySelectorAll('.section-heading'),
  ...document.querySelectorAll('.about-lead'),
  ...document.querySelectorAll('.about-body'),
  ...document.querySelectorAll('.about-pills'),
  ...document.querySelectorAll('.skill-block'),
  ...document.querySelectorAll('.exp-item'),
  ...document.querySelectorAll('.proj-card'),
  ...document.querySelectorAll('.contact-body'),
  ...document.querySelectorAll('.contact-link'),
  ...document.querySelectorAll('.contact-card'),
];

revealItems.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => el.classList.add('visible'), +delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

revealItems.forEach(el => revealObserver.observe(el));

/* ─── Animate skill bars (hero art panel) ─── */
const artFills = document.querySelectorAll('.art-metric-fill');
const artObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      artFills.forEach(f => f.classList.add('animated'));
      artObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

if (artFills.length) artObserver.observe(artFills[0].closest('.art-frame'));

/* ─── Animate skill bars (skills section) ─── */
const slBars = document.querySelectorAll('.sl-bar div');
const slObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      slBars.forEach((b, i) => {
        setTimeout(() => b.classList.add('animated'), i * 80);
      });
      slObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) slObserver.observe(skillsSection);

/* ─── Counter animation ─── */
function countUp(el) {
  const target = +el.dataset.target;
  const start = performance.now();
  const dur = 1800;
  const step = now => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(eased * target);
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const counters = document.querySelectorAll('.art-stat-n');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      counters.forEach(c => countUp(c));
      counterObs.disconnect();
    }
  });
}, { threshold: 0.6 });

if (counters.length) counterObs.observe(counters[0].closest('.art-stats-row'));

/* ─── Parallax on hero name ─── */
const heroFirst = document.querySelector('.hero-first');
const heroLast = document.querySelector('.hero-last');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroFirst) heroFirst.style.transform = `translateY(${y * 0.08}px)`;
  if (heroLast) heroLast.style.transform = `translateY(${y * 0.14}px)`;
}, { passive: true });

  function switchTab(btn) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('panel-' + btn.dataset.panel).classList.add('active');
  }