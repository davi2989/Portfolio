/* ===========================
   PORTFOLIO — main.js
   Davi Kleemann
=========================== */

/* Marca que o JS carregou — ativa animações de reveal */
document.body.classList.add('js-loaded');

/* ---------- NAV SCROLL ---------- */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

/* ---------- DARK / LIGHT TOGGLE ---------- */
const html         = document.documentElement;
const themeToggle  = document.getElementById('themeToggle');
const themeIcon    = document.getElementById('themeIcon');

// Carrega preferência salva (ou do sistema)
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
  html.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
} else if (!prefersDark) {
  html.setAttribute('data-theme', 'light');
  themeIcon.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('theme', next);
});

/* ---------- BURGER MENU ---------- */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

/* ---------- SCROLL REVEAL ---------- */
const revealItems = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Pequeno delay em cascata para cards filhos
      const delay = entry.target.closest('.services__grid, .projects__grid')
        ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 120
        : 0;

      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach(el => revealObserver.observe(el));

/* ---------- SKILL BARS ---------- */
const skillBars = document.querySelectorAll('.skill-bar__fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => barObserver.observe(bar));

/* ---------- FORMULÁRIO DE CONTATO ---------- */
const contactForm   = document.getElementById('contactForm');
const formFeedback  = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    // Simulação de envio (substitua pela sua integração real)
    setTimeout(() => {
      formFeedback.textContent = '✅ Mensagem enviada! Retornarei em breve.';
      formFeedback.style.color = '#4ade80';
      contactForm.reset();
      btn.disabled = false;
      btn.textContent = 'Enviar mensagem 🚀';

      setTimeout(() => {
        formFeedback.textContent = '';
      }, 5000);
    }, 1200);
  });
}

/* ---------- SMOOTH ACTIVE NAV LINK ---------- */
const sections    = document.querySelectorAll('section[id]');
const navAnchors  = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === '#' + entry.target.id
          ? 'var(--accent)'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));