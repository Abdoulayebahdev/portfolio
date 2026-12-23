// =========================================================
// Portfolio — Abdoulaye Bah : interactions
// =========================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Thème clair / sombre ----------
const root = document.documentElement;
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ---------- Menu mobile ----------
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

// ---------- Bordure de l'en-tête au défilement ----------
const header = document.querySelector('.top');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ---------- Texte tapé (rôles) ----------
const roles = [
  'Futur ingénieur en cybersécurité',
  'Étudiant en Développement Logiciel',
  'Major de promotion — 1er / 89',
  'Développeur Python · C · Java · C++',
];
const typed = document.getElementById('typed');
if (!reduceMotion) {
  let r = 0, i = roles[0].length, deleting = true;
  const tick = () => {
    const word = roles[r];
    typed.textContent = word.slice(0, i);
    let delay = deleting ? 35 : 70;
    if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
    else if (!deleting && i === roles[r].length) { deleting = true; delay = 2200; }
    i += deleting ? -1 : 1;
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2500);
}

// ---------- Compteurs animés ----------
function animateCount(el) {
  const to = parseFloat(el.dataset.to);
  const dec = parseInt(el.dataset.dec || '0', 10);
  if (reduceMotion) { el.textContent = to.toFixed(dec); return; }
  const dur = 1400;
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * eased).toFixed(dec);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---------- Apparition au défilement ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add('in');
    el.querySelectorAll('.count').forEach(animateCount);
    el.querySelectorAll('.bar').forEach(b => b.classList.add('go'));
    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

// Petit décalage pour les éléments voisins
document.querySelectorAll('.reveal').forEach(el => {
  const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
  el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 5) * 0.08}s`);
  io.observe(el);
});

// ---------- Lien actif dans la navigation ----------
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

// ---------- Halo qui suit la souris sur les projets ----------
document.querySelectorAll('.project').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// ---------- Copier l'e-mail ----------
const toast = document.getElementById('toast');
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove('show'), 2200);
}
document.getElementById('copyMail').addEventListener('click', async e => {
  const mail = e.currentTarget.dataset.mail;
  try {
    await navigator.clipboard.writeText(mail);
    showToast('✓ Adresse e-mail copiée');
  } catch {
    showToast(mail);
  }
});

// ---------- Année du pied de page ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Galerie Supermarché Pro ----------
const smMain = document.getElementById('sm-main');
document.querySelectorAll('.shot-thumbs button').forEach(btn => {
  btn.addEventListener('click', () => {
    smMain.src = btn.dataset.src;
    smMain.alt = btn.dataset.alt;
    document.querySelectorAll('.shot-thumbs button').forEach(b => b.classList.toggle('active', b === btn));
  });
});
