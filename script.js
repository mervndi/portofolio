// ===========================
// NAVBAR SCROLL EFFECT
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 30) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===========================
// HAMBURGER MENU
// ===========================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===========================
// SCROLL REVEAL
// ===========================
const revealEls = document.querySelectorAll(
  '.skill-card, .tl-content, .kontak-card, .galeri-item, .info-card, .quote-block, .stat-item, .float-card'
);

// Add reveal class
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (Array.from(revealEls).indexOf(entry.target) % 6));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// ===========================
// ACTIVE NAV LINK
// ===========================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#2563eb' : '';
    a.style.fontWeight = a.getAttribute('href') === '#' + current ? '700' : '';
  });
});

// ===========================
// SMOOTH COUNTER ANIMATION
// ===========================
function animateCount(el, target, suffix = '') {
  let current = 0;
  const step = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 30);
}

const statNums = document.querySelectorAll('.stat-num');
let counted = false;
const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    const targets = [6, 180, 10];
    const suffixes = ['', '+', '+'];
    statNums.forEach((el, i) => {
      if (i < targets.length) animateCount(el, targets[i], suffixes[i]);
    });
  }
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);

// ===========================
// GALERI PLACEHOLDER CLICK
// ===========================
document.querySelectorAll('.galeri-placeholder').forEach(el => {
  el.addEventListener('click', () => {
    alert('💡 Tip: Ganti elemen ini dengan tag <img> dan foto kegiatan PKL kamu!');
  });
});

// ===========================
// AVATAR CLICK
// ===========================
document.querySelector('.avatar-placeholder')?.addEventListener('click', () => {
  alert('📸 Ganti placeholder ini dengan foto profil kamu menggunakan tag <img>!');
});
