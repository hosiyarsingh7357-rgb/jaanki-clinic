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
   GLOBAL ANIMATION ENGINE — consolidated rAF
   ───────────────────────────────────────────── */
(function initAnimationEngine() {
  const glow = document.getElementById('cursor-glow') || document.createElement('div');
  if (!glow.id) { glow.id = 'cursor-glow'; document.body.appendChild(glow); }

  const badge1 = document.querySelector('.floating-badge.badge-1');
  const badge2 = document.querySelector('.floating-badge.badge-2');

  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let glowX = mouseX, glowY = mouseY;
  let pMouseX = 0, pMouseY = 0;
  let b1X = 0, b1Y = 0, b2X = 0, b2Y = 0;

  const EASE_GLOW = 0.08;
  const EASE_PARALLAX = 0.05;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    pMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    pMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  function animate() {
    // 1. Cursor Glow
    glowX += (mouseX - glowX) * EASE_GLOW;
    glowY += (mouseY - glowY) * EASE_GLOW;
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;

    // 2. Parallax (if elements exist)
    if (badge1 && badge2) {
      b1X += (pMouseX * 14 - b1X) * EASE_PARALLAX;
      b1Y += (pMouseY * 14 - b1Y) * EASE_PARALLAX;
      b2X += (-pMouseX * 10 - b2X) * EASE_PARALLAX;
      b2Y += (-pMouseY * 10 - b2Y) * EASE_PARALLAX;
      
      badge1.style.transform = `translate3d(${b1X}px, ${b1Y}px, 0)`;
      badge2.style.transform = `translate3d(${b2X}px, ${b2Y}px, 0)`;
    }

    requestAnimationFrame(animate);
  }

  // Only start if not prefers-reduced-motion
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(animate);
  }

  // Grow glow on interactive elements
  const interactiveSelectors = 'a, button, .glass-card, .service-card, .btn, .qr-chip, .facility-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) glow.classList.add('glow-active');
  }, { passive: true });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) glow.classList.remove('glow-active');
  }, { passive: true });
})();

/* ─────────────────────────────────────────────
   2. HERO ENTRANCE ANIMATION — staggered sequence
   ───────────────────────────────────────────── */
(function initHeroEntrance() {
  const sequence = [
    { sel: '.hero-badge',    delay: 100  },
    { sel: '.hero-title',    delay: 280  },
    { sel: '.hero-subtitle', delay: 460  },
    { sel: '.hero-actions',  delay: 620  },
    { sel: '.hero-visual',   delay: 400  },
  ];

  window.addEventListener('load', () => {
    sequence.forEach(({ sel, delay }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translate3d(0,0,0)';
      }, delay);
    });
  });
})();

/* ─────────────────────────────────────────────
   3. MAGNETIC BUTTONS (Optimized)
   ───────────────────────────────────────────── */
(function initMagneticButtons() {
  if (window.matchMedia('(max-width: 768px)').matches) return; // Disable on mobile
  
  const STRENGTH = 0.35;
  document.querySelectorAll('.btn-gold, .btn-whatsapp').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * STRENGTH;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * STRENGTH;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.04)`;
    }, { passive: true });

    btn.addEventListener('mouseleave', () => {
      btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
      btn.style.transform  = 'translate3d(0,0,0) scale(1)';
    }, { passive: true });
  });
})();

/* ─────────────────────────────────────────────
   4. 3D CARD TILT (Optimized)
   ───────────────────────────────────────────── */
(function initCardTilt() {
  if (window.matchMedia('(max-width: 1024px)').matches) return;

  const tiltTargets = document.querySelectorAll('.service-card, .testimonial-card, .stat-card, .contact-item, .facility-item');
  tiltTargets.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const tiltX = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
      const tiltY = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    }, { passive: true });
  });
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
