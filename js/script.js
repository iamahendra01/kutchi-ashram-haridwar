/* -------  PAGE LOADER  ------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('page-loader').classList.add('hidden');
  }, 2000);
});
setTimeout(() => document.getElementById('page-loader').classList.add('hidden'), 4000);

/* -------  NAVBAR SCROLL  ------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* -------  MOBILE MENU  ------- */
const hamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('navMobile');
const mobileClose = document.getElementById('navClose');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});
mobileClose.addEventListener('click', closeMobileMenu);
document.querySelectorAll('.nav-m-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

/* -------  SCROLL REVEAL  ------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* -------  GALLERY FILTER  ------- */
document.querySelectorAll('.gf-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const cat = this.dataset.cat; document.getElementById('galleryGrid').dataset.filter = cat;
    document.querySelectorAll('.gallery-item').forEach(item => {
      if (cat === 'all' || item.dataset.cat === cat) {
        item.style.display = 'block';
        item.style.animation = 'fadeIn 0.4s ease';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* -------  LIGHTBOX  ------- */
let lbList = [], lbIdx = 0;
function visibleItems(){ return [...document.querySelectorAll('.gallery-item')].filter(i => i.style.display !== 'none'); }
function openLightbox(i){ lbList = visibleItems().map(x => x.querySelector('img').src); lbIdx = i; updateLightboxImg();
  document.getElementById('lightbox').classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeLightbox(){ document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow = ''; }
function changeLightbox(d){ lbIdx = (lbIdx + d + lbList.length) % lbList.length; updateLightboxImg(); }
function updateLightboxImg(){ document.getElementById('lightboxImg').src = lbList[lbIdx]; }
document.querySelectorAll('.gallery-item').forEach(it => it.addEventListener('click', () => openLightbox(visibleItems().indexOf(it))));
document.getElementById('lightbox').addEventListener('click', e => { if (e.target === e.currentTarget) closeLightbox(); });
document.addEventListener('keydown', e => { if (!document.getElementById('lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox(); if (e.key === 'ArrowRight') changeLightbox(1); if (e.key === 'ArrowLeft') changeLightbox(-1); });

/* -------  SMOOTH ACTIVE NAV HIGHLIGHT  ------- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = navbar.classList.contains('scrolled') ? 'var(--gold)' : 'var(--gold-pale)';
    }
  });
});
