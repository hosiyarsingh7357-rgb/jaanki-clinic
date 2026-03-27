/**
 * JAANKI SKIN & LASER CLINIC — ADVANCED ANIMATIONS
 * ==================================================
 * Layered on top of the existing site with zero conflicts.
 *
 * Effects included:
 *  1. Mouse cursor glow (radial spotlight)
 *  2. Hero staggered entrance sequence
 *  3. Magnetic button pull effect
 *  4. 3D card tilt on hover
 *  5. Animated number counters (scroll-triggered)
 *  6. Smooth page-load fade-in
 *  7. Parallax depth on hero visual floating badges
 */

'use strict';

/* ─────────────────────────────────────────────
   1. MOUSE CURSOR GLOW — premium spotlight effect
   ───────────────────────────────────────────── */
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.id = 'cursor-glow';
  document.body.appendChild(glow);

  // Physics: current position vs target position
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX  = mouseX;
  let glowY  = mouseY;
  const EASE = 0.08; // lag factor — lower = more lag

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Use rAF for smooth 60fps tracking
  function animateGlow() {
    // Spring easing toward mouse
    glowX += (mouseX - glowX) * EASE;
    glowY += (mouseY - glowY) * EASE;

    glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateGlow);
  }

  animateGlow();

  // Grow glow on interactive elements
  const interactiveSelectors = 'a, button, .glass-card, .service-card, .btn, .qr-chip, .facility-item';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      glow.classList.add('glow-active');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      glow.classList.remove('glow-active');
    }
  });
})();

/* ─────────────────────────────────────────────
   2. HERO ENTRANCE ANIMATION — staggered sequence
   ───────────────────────────────────────────── */
(function initHeroEntrance() {
  // Elements to animate in sequence
  const sequence = [
    { sel: '.hero-badge',    delay: 100  },
    { sel: '.hero-title',    delay: 280  },
    { sel: '.hero-subtitle', delay: 460  },
    { sel: '.hero-actions',  delay: 620  },
    { sel: '.hero-stats',    delay: 780  },
    { sel: '.hero-visual',   delay: 400  },
  ];

  // Hide all immediately (before paint)
  sequence.forEach(({ sel }) => {
    const el = document.querySelector(sel);
    if (el) {
      el.style.opacity = '0';
      el.style.transform = sel === '.hero-visual' ? 'translateX(30px)' : 'translateY(24px)';
      el.style.transition = 'opacity 0.7s cubic-bezier(0.25,0.8,0.25,1), transform 0.7s cubic-bezier(0.25,0.8,0.25,1)';
    }
  });

  // Animate in after paint settled
  window.addEventListener('load', () => {
    sequence.forEach(({ sel, delay }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translate(0,0)';
      }, delay);
    });
  });
})();

/* ─────────────────────────────────────────────
   3. MAGNETIC BUTTONS — pull toward cursor
   ───────────────────────────────────────────── */
(function initMagneticButtons() {
  const STRENGTH = 0.35; // 0 = no pull, 1 = full follow

  document.querySelectorAll('.btn-gold, .btn-whatsapp').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * STRENGTH;
      const dy   = (e.clientY - cy) * STRENGTH;
      btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease';
      btn.style.transform  = 'translate(0,0) scale(1)';
      setTimeout(() => { btn.style.transition = ''; }, 500);
    });

    btn.addEventListener('mouseenter', () => {
      btn.style.transition = 'transform 0.1s linear, box-shadow 0.3s ease';
    });
  });
})();

/* ─────────────────────────────────────────────
   4. 3D CARD TILT — perspective tilt on hover
   ───────────────────────────────────────────── */
(function initCardTilt() {
  const TILT_MAX  = 12; // degrees
  const SCALE_MAX = 1.03;

  const tiltTargets = document.querySelectorAll(
    '.service-card, .testimonial-card, .stat-card, .contact-item, .facility-item'
  );

  tiltTargets.forEach((card) => {
    card.style.willChange     = 'transform';
    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const relX  = (e.clientX - rect.left) / rect.width;   // 0→1
      const relY  = (e.clientY - rect.top)  / rect.height;  // 0→1
      const tiltX = (relY - 0.5) * -TILT_MAX; // negative = tilt top toward viewer
      const tiltY = (relX - 0.5) *  TILT_MAX;

      card.style.transition = 'transform 0.1s linear, box-shadow 0.3s ease';
      card.style.transform  = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${SCALE_MAX})`;
      card.style.boxShadow  = `
        ${-tiltY * 1.5}px ${tiltX * 1.5}px 40px rgba(201,169,110,0.18),
        0 20px 60px rgba(0,0,0,0.3)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s ease';
      card.style.transform  = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
      card.style.boxShadow  = '';
    });
  });
})();

/* ─────────────────────────────────────────────
   5. ANIMATED COUNTERS — count up on scroll
   ───────────────────────────────────────────── */
(function initCounters() {
  // Map: element selector → { end value, suffix, decimal? }
  const COUNTERS = [
    { sel: '.hero-stats .stat-item:nth-child(1) .stat-num', end: 5.0, suffix: '⭐', decimal: 1 },
    { sel: '.hero-stats .stat-item:nth-child(2) .stat-num', end: 10,  suffix: 'K+', decimal: 0 },
    { sel: '.hero-stats .stat-item:nth-child(3) .stat-num', end: 6,   suffix: '+',   decimal: 0 },
  ];

  function countUp(el, end, suffix, decimal, duration = 1600) {
    let startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * end;
      el.textContent = (decimal > 0 ? value.toFixed(decimal) : Math.floor(value)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el   = entry.target;
      const data = el._counterData;
      if (!data || data.done) return;
      data.done = true;
      countUp(el, data.end, data.suffix, data.decimal);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });

  COUNTERS.forEach(({ sel, end, suffix, decimal }) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el._counterData = { end, suffix, decimal, done: false };
    // Set starting text
    el.textContent = (decimal > 0 ? (0).toFixed(decimal) : '0') + suffix;
    counterObserver.observe(el);
  });
})();

/* ─────────────────────────────────────────────
   6. SMOOTH PAGE LOAD — body fade in
   ───────────────────────────────────────────── */
(function initPageLoad() {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  window.addEventListener('load', () => {
    document.body.style.opacity = '1';
  });
})();

/* ─────────────────────────────────────────────
   7. PARALLAX — hero floating badges follow mouse
   ───────────────────────────────────────────── */
(function initParallax() {
  const badge1 = document.querySelector('.floating-badge.badge-1');
  const badge2 = document.querySelector('.floating-badge.badge-2');
  const visual  = document.querySelector('.hero-visual');
  if (!badge1 || !badge2 || !visual) return;

  let parallaxMouseX = 0;
  let parallaxMouseY = 0;
  let b1X = 0, b1Y = 0, b2X = 0, b2Y = 0;

  document.addEventListener('mousemove', (e) => {
    // Normalize -1 to +1
    parallaxMouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
    parallaxMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animateParallax() {
    const EASE  = 0.05;
    const DEPTH1 = 14; // px
    const DEPTH2 = 10;

    b1X += (parallaxMouseX * DEPTH1 - b1X) * EASE;
    b1Y += (parallaxMouseY * DEPTH1 - b1Y) * EASE;
    b2X += (-parallaxMouseX * DEPTH2 - b2X) * EASE;
    b2Y += (-parallaxMouseY * DEPTH2 - b2Y) * EASE;

    // Preserve original animation transform via CSS variable trick
    badge1.style.marginLeft = `${b1X}px`;
    badge1.style.marginTop  = `${b1Y}px`;
    badge2.style.marginLeft = `${b2X}px`;
    badge2.style.marginTop  = `${b2Y}px`;

    requestAnimationFrame(animateParallax);
  }

  animateParallax();
})();

/* ─────────────────────────────────────────────
   8. SCROLL PROGRESS BAR — thin gold line at top
   ───────────────────────────────────────────── */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrolled  = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ─────────────────────────────────────────────
   9. SECTION REVEAL — upgrade existing .reveal
       with different directions per section
   ───────────────────────────────────────────── */
(function initDirectionalReveal() {
  // Add stagger delay CSS custom property to each .reveal child
  document.querySelectorAll(
    '.services-grid, .why-features, .stats-grid, .testimonials-grid, .contact-info, .facilities-grid'
  ).forEach((parent) => {
    Array.from(parent.children).forEach((child, i) => {
      child.style.setProperty('--stagger', `${i * 90}ms`);
    });
  });
})();
