/**
 * JAANKI SKIN & LASER CLINIC — MAIN SCRIPTS
 * ===========================================
 * Handles: Navbar scroll, scroll reveal,
 * mobile nav, contact form, and smooth scroll.
 */

'use strict';

// ── Navbar Scroll Behaviour ─────────────────────────────────
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });
handleNavbarScroll();

// ── Mobile Nav ──────────────────────────────────────────────
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileNav = document.getElementById('mobile-nav');
const mobileClose = document.getElementById('mobile-close');

function openMobileNav() {
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
  hamburgerBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileNav() {
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
  hamburgerBtn.setAttribute('aria-expanded', 'false');
}

hamburgerBtn.addEventListener('click', openMobileNav);
mobileClose.addEventListener('click', closeMobileNav);

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMobileNav();
    closeChat?.();
  }
});

// ── Scroll Reveal Animation ─────────────────────────────────
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger sibling elements
      const siblings = entry.target.parentElement?.querySelectorAll('.reveal') || [];
      let delay = 0;
      siblings.forEach((el, i) => {
        if (el === entry.target) delay = i * 80;
      });

      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
});

revealElements.forEach(el => revealObserver.observe(el));

// ── Smooth Scroll for Nav Links ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Contact Form → WhatsApp ─────────────────────────────────
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('cf-name').value.trim();
  const phone = document.getElementById('cf-phone').value.trim();
  const concern = document.getElementById('cf-concern').value;
  const message = document.getElementById('cf-message').value.trim();

  if (!name || !phone || !concern) {
    // Simple validation highlight
    if (!name) document.getElementById('cf-name').style.borderColor = '#ff4466';
    if (!phone) document.getElementById('cf-phone').style.borderColor = '#ff4466';
    if (!concern) document.getElementById('cf-concern').style.borderColor = '#ff4466';
    setTimeout(() => {
      document.querySelectorAll('.form-control').forEach(f => f.style.borderColor = '');
    }, 2500);
    return;
  }

  const concernLabels = {
    hydrafacial: 'Hydrafacial',
    carbon_peel: 'Carbon Laser Peel',
    chemical_peel: 'Chemical Peel',
    vampire_facial: 'Vampire Facial',
    prp: 'PRP Therapy',
    cosmetic: 'Cosmetic Dermatology',
    mesotherapy: 'Mesotherapy',
    skin_care: 'Comprehensive Skin Care',
    laser_hair: 'Laser Hair Removal',
    laser_tattoo: 'Laser Tattoo Removal',
    rf_ablator: 'Radiofrequency Ablator',
    acne_scar: 'Acne Scar Removal',
    vitiligo: 'Vitiligo Treatment',
    fungal: 'Fungal Infection Care',
    urticaria: 'Urticaria Relief',
    allergy: 'Skin Allergy Care',
    hair_care: 'Advanced Hair Care',
    nail_fall: 'Nail Fall Treatment',
    other: 'Other Concern',
  };

  let text = `Hello, I would like to book an appointment at Jaanki Skin & Laser Clinic.\n\n`;
  text += `*Name:* ${name}\n`;
  text += `*Phone:* ${phone}\n`;
  text += `*Concern:* ${concernLabels[concern] || concern}\n`;
  if (message) text += `*Message:* ${message}\n`;

  const encodedText = encodeURIComponent(text);
  window.open(`https://wa.me/919257722664?text=${encodedText}`, '_blank');

  // Reset form
  contactForm.reset();

  // Show success
  const submitBtn = document.getElementById('cf-submit');
  const origText = submitBtn.innerHTML;
  submitBtn.innerHTML = '✅ Opening WhatsApp...';
  submitBtn.style.background = 'linear-gradient(135deg, #25D366, #128C7E)';
  setTimeout(() => {
    submitBtn.innerHTML = origText;
    submitBtn.style.background = '';
  }, 3000);
});

// ── Animate counter numbers on scroll ──────────────────────
function animateCounter(element, target, suffix = '', duration = 1500) {
  let start = 0;
  const isFloat = target % 1 !== 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    element.textContent = (isFloat ? start.toFixed(1) : Math.floor(start)) + suffix;
  }, 16);
}

// ── Active nav link highlighting ────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.style.color = 'var(--gold)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Expose closeMobileNav globally (used in HTML) ───────────
window.closeMobileNav = closeMobileNav;
window.handleQuickReply = window.handleQuickReply;
