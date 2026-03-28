/* Express Stop — Shared JavaScript */

/* ── Navbar scroll effect ─────────────────────────────────── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
})();

/* ── Mobile menu toggle ───────────────────────────────────── */
function toggleMenu() {
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileNav');
  if (!ham || !menu) return;
  ham.classList.toggle('open');
  menu.classList.toggle('open');
}

/* ── Reveal on scroll ─────────────────────────────────────── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

/* ── Pricing tabs ─────────────────────────────────────────── */
function switchTab(id, btn) {
  document.querySelectorAll('.pricing-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById(id);
  if (panel) panel.classList.add('active');
  if (btn) btn.classList.add('active');
}

/* ── Testimonial carousel ─────────────────────────────────── */
(function () {
  const track = document.getElementById('testimonialsTrack');
  if (!track) return;
  const cards   = track.querySelectorAll('.testimonial-card');
  const dots    = document.querySelectorAll('.carousel-dot');
  const perView = window.innerWidth < 720 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  let   current = 0;
  const max     = Math.max(0, cards.length - perView);

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, max));
    const cardW = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${current * cardW}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  window.carouselPrev = () => goTo(current - 1);
  window.carouselNext = () => goTo(current + 1);
  window.carouselGo   = (i) => goTo(i);

  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
  if (dots.length) dots[0].classList.add('active');

  // Auto-play
  setInterval(() => goTo(current >= max ? 0 : current + 1), 5500);
})();

/* ── Form helpers ─────────────────────────────────────────── */
function submitRepairForm() {
  const name   = document.getElementById('fName')?.value.trim();
  const phone  = document.getElementById('fPhone')?.value.trim();
  const device = document.getElementById('fDevice')?.value;
  const issue  = document.getElementById('fIssue')?.value.trim();
  if (!name || !phone || !device || !issue) {
    alert('Please fill in all required fields before submitting.');
    return;
  }
  // REPLACE: wire to Formspree / Netlify Forms / backend
  const msg = document.getElementById('formSuccess');
  if (msg) { msg.style.display = 'flex'; }
  document.getElementById('fName').value  = '';
  document.getElementById('fPhone').value = '';
  document.getElementById('fDevice').value = '';
  document.getElementById('fIssue').value = '';
}

function submitContactForm() {
  const name = document.getElementById('cName')?.value.trim();
  const phone = document.getElementById('cPhone')?.value.trim();
  if (!name || !phone) {
    alert('Please fill in your name and phone number.');
    return;
  }
  // REPLACE: wire to backend
  const msg = document.getElementById('contactSuccess');
  if (msg) { msg.style.display = 'flex'; }
}

/* ── Highlight active nav link ─────────────────────────────── */
(function () {
  const page = location.pathname.replace(/^\//, '').replace('.html', '') || 'home';
  const link = document.getElementById('nav-' + page);
  if (link) link.classList.add('active');
  const mLink = document.getElementById('mnav-' + page);
  if (mLink) mLink.classList.add('active');
})();
