/* ═══════════════════════════════════════════
   NAVBAR — scroll shadow + active link highlight
═══════════════════════════════════════════ */
const navbar  = document.getElementById('navbar');
const burger  = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('.nav-links a');

/* shadow on scroll */
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
  highlightNav();
});

/* hamburger toggle */
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

/* close menu when a link is clicked */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK (highlight section in view)
═══════════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');

function highlightNav() {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

/* ═══════════════════════════════════════════
   SCROLL REVEAL (IntersectionObserver)
═══════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      /* stagger siblings slightly */
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((el, idx) => { if (el === entry.target) delay = idx * 80; });
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));

/* ═══════════════════════════════════════════
   SKILL BARS ANIMATION
═══════════════════════════════════════════ */
const bars = document.querySelectorAll('.bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      setTimeout(() => { el.style.width = (el.dataset.width || 0) + '%'; }, 150);
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

bars.forEach(b => barObserver.observe(b));

/* ═══════════════════════════════════════════
   CONTACT FORM
═══════════════════════════════════════════ */
const form   = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = document.getElementById('f-name').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const msg   = document.getElementById('f-msg').value.trim();

    if (!name || !email || !msg) {
      status.textContent = 'Please fill in all fields.';
      status.style.color = '#e88';
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      status.textContent = '✦ Thank you, ' + name + '! Your message has been received.';
      status.style.color = 'var(--accent)';
      form.reset();
      btn.textContent = 'Send Message ✦';
      btn.disabled = false;
    }, 1400);
  });
}

/* ═══════════════════════════════════════════
   SMOOTH SCROLL for anchor links
   (CSS scroll-behavior handles most of it,
    this ensures offset for fixed navbar)
═══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
