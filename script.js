/* =============================================
   JOHN A. NYALLU — PERSONAL WEBSITE v3
   script.js
   ============================================= */

/* ── 1. NAV SCROLL STATE ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── 2. MOBILE NAV TOGGLE ── */
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  const open = navMobile.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

// Close mobile nav when a link is clicked
navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

/* ── 3. SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Stagger sibling .reveal elements inside the same parent
    const siblings = [...entry.target.parentElement.children]
      .filter(el => el.classList.contains('reveal'));
    const idx = siblings.indexOf(entry.target);

    setTimeout(() => entry.target.classList.add('visible'), idx * 100);
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ── 4. STAT COUNTER ANIMATION ── */
function runCounter(el) {
  const target  = parseFloat(el.dataset.target) || 0;
  const suffix  = el.dataset.suffix || '';
  const prefix  = el.dataset.prefix || '';
  const duration = 1800;
  const startTime = performance.now();

  // Ease-out cubic
  const ease = t => 1 - Math.pow(1 - t, 3);

  // Format: add commas for thousands
  const fmt = val => {
    const n = Math.round(val);
    return n >= 1000 ? n.toLocaleString() : n.toString();
  };

  function tick(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const current  = target * ease(progress);

    el.textContent = `${prefix}${fmt(current)}${suffix}`;

    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const statFigures = document.querySelectorAll('.stat-figure[data-target]');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

statFigures.forEach(el => counterObs.observe(el));

/* ── 5. ACTIVE NAV LINK HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--forest)' : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObs.observe(sec));

/* ── 6. SMOOTH SCROLL for anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 75;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── 7. DRAG-AND-DROP PROFILE PHOTO ──
   Drop an image file anywhere on the page to update the profile photo.
   Or just replace images/profile.jpg with your own photo. */
const profilePhoto = document.getElementById('profilePhoto');
if (profilePhoto) {
  document.addEventListener('dragover', e => e.preventDefault());
  document.addEventListener('drop', e => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = ev => {
        profilePhoto.src = ev.target.result;
        profilePhoto.style.border = '3px solid var(--gold)';
      };
      reader.readAsDataURL(file);
    }
  });
}
