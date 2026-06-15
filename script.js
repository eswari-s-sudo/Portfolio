/* ============================================================
   ESWARI S — PORTFOLIO JAVASCRIPT
   Loader | Cursor | Particles | Counters | Reveal | Roles
   Skills Filter | Form | Scroll Spy | Scroll Top
   ============================================================ */

'use strict';

// ===== LOADER =====
const loader      = document.getElementById('loader');
const loaderFill  = document.getElementById('loader-fill');
const loaderText  = document.getElementById('loader-text');

const loadingSteps = [
  { pct: 20,  msg: 'Loading assets...' },
  { pct: 50,  msg: 'Building portfolio...' },
  { pct: 75,  msg: 'Initializing animations...' },
  { pct: 92,  msg: 'Almost ready...' },
  { pct: 100, msg: 'Welcome! 🚀' }
];

let stepIdx = 0;
const runLoader = () => {
  if (stepIdx >= loadingSteps.length) {
    setTimeout(() => loader.classList.add('hidden'), 400);
    return;
  }
  const step = loadingSteps[stepIdx++];
  loaderFill.style.width = step.pct + '%';
  loaderText.textContent = step.msg;
  setTimeout(runLoader, 280);
};
runLoader();

// ===== CUSTOM CURSOR =====
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0;
let followX = 0, followY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animateFollower() {
  followX += (mouseX - followX) * 0.1;
  followY += (mouseY - followY) * 0.1;
  follower.style.left = followX + 'px';
  follower.style.top  = followY + 'px';
  requestAnimationFrame(animateFollower);
})();

// ===== PARTICLES =====
const particleContainer = document.getElementById('particles');
const NUM_PARTICLES = 28;

for (let i = 0; i < NUM_PARTICLES; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const size = Math.random() * 3 + 1;
  p.style.cssText = `
    width: ${size}px; height: ${size}px;
    left: ${Math.random() * 100}%;
    animation-duration: ${Math.random() * 15 + 12}s;
    animation-delay: ${Math.random() * 12}s;
    opacity: ${Math.random() * 0.5 + 0.1};
  `;
  particleContainer.appendChild(p);
}

// ===== ROLE ROTATOR =====
const roles = [
  'Python Developer',
  'Data Analyst',
  'QA Enthusiast',
  'SQL Expert',
  'Power BI Analyst',
  'Problem Solver'
];
let roleIdx = 0;
const roleEl = document.getElementById('role-rotator');

function rotateRole() {
  roleEl.style.opacity = '0';
  roleEl.style.transform = 'translateY(8px)';
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleEl.textContent = roles[roleIdx];
    roleEl.style.transition = 'opacity 0.4s, transform 0.4s';
    roleEl.style.opacity = '1';
    roleEl.style.transform = 'translateY(0)';
  }, 300);
}
roleEl.style.transition = 'opacity 0.4s, transform 0.4s';
setInterval(rotateRole, 2800);

// ===== NAVBAR SCROLL + SCROLL SPY =====
const navbar     = document.getElementById('navbar');
const navLinks   = document.querySelectorAll('.nav-link');
const sections   = document.querySelectorAll('section[id]');
const scrollTop  = document.getElementById('scroll-top');
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  navbar.classList.toggle('scrolled', sy > 40);
  scrollTop.classList.toggle('visible', sy > 400);

  // Scroll spy
  let current = '';
  sections.forEach(sec => {
    if (sy >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-section') === current);
  });
});

hamburger?.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
});
navLinks.forEach(link => {
  link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});

scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== ANIMATED COUNTERS =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1800;
  const start = performance.now();

  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(update);
}

// ===== SKILL BAR ANIMATE =====
function animateSkillBars(root) {
  (root || document).querySelectorAll('.sk-bar').forEach(bar => {
    const w = bar.style.getPropertyValue('--w') ||
      getComputedStyle(bar).getPropertyValue('--w').trim();
    setTimeout(() => { bar.style.width = w; }, 100);
  });
}

// ===== INTERSECTION OBSERVER =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;

    // Reveal animations
    if (el.classList.contains('reveal-up') ||
        el.classList.contains('reveal-left') ||
        el.classList.contains('reveal-right')) {
      el.classList.add('in-view');
    }

    // Counter
    if (el.classList.contains('hero-stats-bar')) {
      el.querySelectorAll('.stat-num').forEach(animateCounter);
    }

    // Skill bars
    if (el.classList.contains('skills-grid')) {
      animateSkillBars(el);
    }

    io.unobserve(el);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => io.observe(el));
const statsBar = document.querySelector('.hero-stats-bar');
if (statsBar) io.observe(statsBar);
const skillsGrid = document.getElementById('skills-grid');
if (skillsGrid) io.observe(skillsGrid);

// Stagger reveal for grids
document.querySelectorAll('.skills-grid .skill-card').forEach((card, i) => {
  card.style.transitionDelay = `${(i % 4) * 0.07}s`;
});
document.querySelectorAll('.projects-grid .proj-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.12}s`;
});
document.querySelectorAll('.edu-item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 0.1}s`;
});

// ===== SKILLS FILTER TABS =====
const skTabs   = document.querySelectorAll('.sk-tab');
const skCards  = document.querySelectorAll('.skill-card');

skTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-tab');
    skCards.forEach(card => {
      const cat = card.getAttribute('data-cat');
      const show = filter === 'all' || cat === filter;
      card.style.display = show ? '' : 'none';
      if (show) {
        // Re-trigger bar animation
        card.querySelectorAll('.sk-bar').forEach(bar => {
          bar.style.width = '0%';
          const w = getComputedStyle(bar).getPropertyValue('--w').trim();
          setTimeout(() => { bar.style.width = w; }, 80);
        });
      }
    });
  });
});

// Init skill bars width to 0
document.querySelectorAll('.sk-bar').forEach(bar => { bar.style.width = '0%'; });

// ===== CONTACT FORM =====
const form        = document.getElementById('contact-form');
const submitBtn   = document.getElementById('form-submit-btn');
const btnText     = document.getElementById('btn-text');
const formSuccess = document.getElementById('form-success');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const msg     = document.getElementById('cf-msg').value.trim();

  if (!name || !email || !subject || !msg) {
    // Shake animation on empty
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => { form.style.animation = ''; }, 400);
    return;
  }

  // Simulate sending
  submitBtn.disabled = true;
  btnText.textContent = 'Sending...';
  submitBtn.style.opacity = '0.7';

  await new Promise(r => setTimeout(r, 1500));

  submitBtn.style.display = 'none';
  formSuccess.style.display = 'block';
  form.reset();

  setTimeout(() => {
    submitBtn.style.display = '';
    submitBtn.disabled = false;
    btnText.textContent = 'Send Message';
    submitBtn.style.opacity = '';
    formSuccess.style.display = 'none';
  }, 4000);
});

// Shake keyframe via style tag
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);

// ===== INPUT FOCUS GLOW =====
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.querySelector('label').style.color = 'var(--violet2)';
  });
  input.addEventListener('blur', () => {
    input.parentElement.querySelector('label').style.color = '';
  });
});

// ===== SMOOTH NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== CARD TILT EFFECT =====
function addTilt(selector, intensity = 8) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5);
      const y = ((e.clientY - rect.top) / rect.height - 0.5);
      card.style.transform = `translateY(-6px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
addTilt('.proj-card', 5);
addTilt('.skill-card', 6);

// ===== PAGE LOAD FADE =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.body.style.opacity = '1';
    });
  });
});
