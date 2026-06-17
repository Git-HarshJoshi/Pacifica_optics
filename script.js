/* ============================================
   PACIFICA OPTICALS — GSAP ANIMATIONS
   ============================================ */

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, CustomEase);

// Custom easing curves
CustomEase.create("luxuryEase", "0.16, 1, 0.3, 1");
CustomEase.create("smoothOut", "0.25, 0.46, 0.45, 0.94");

/* ===========================
   1. PRELOADER
   =========================== */
const preloader = document.getElementById('preloader');

window.addEventListener('load', () => {
  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = 'none';
      document.body.style.overflow = 'auto';
      initHeroAnimation();
    }
  });

  document.body.style.overflow = 'hidden';

  tl.to('.lens', {
    duration: 0.8,
    scale: 1.15,
    borderColor: '#e8c97a',
    stagger: 0.1,
    ease: 'power2.inOut',
    yoyo: true,
    repeat: 1
  })
  .to('.preload-text', {
    duration: 0.4,
    opacity: 0,
    y: -10,
    ease: 'power2.in'
  }, '-=0.3')
  .to('.lens-anim', {
    duration: 0.6,
    scale: 0,
    opacity: 0,
    ease: 'power3.in'
  }, '-=0.2')
  .to(preloader, {
    duration: 0.8,
    clipPath: 'inset(0 0 100% 0)',
    ease: 'luxuryEase'
  });
});

/* ===========================
   2. HERO ANIMATION
   =========================== */
function initHeroAnimation() {
  const heroTl = gsap.timeline({ delay: 0.1 });

  heroTl
    .to('#hero-eyebrow', {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: 'luxuryEase'
    })
    .to('.ht-line', {
      duration: 1.2,
      y: '0%',
      opacity: 1,
      stagger: 0.15,
      ease: 'luxuryEase'
    }, '-=0.5')
    .to('#hero-sub', {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: 'luxuryEase'
    }, '-=0.6')
    .to('#hero-actions', {
      duration: 1,
      opacity: 1,
      y: 0,
      ease: 'luxuryEase'
    }, '-=0.6')
    .to('#hero-rating', {
      duration: 1,
      opacity: 1,
      x: 0,
      ease: 'luxuryEase'
    }, '-=0.8')
    .to('#scroll-ind', {
      duration: 0.8,
      opacity: 1,
      ease: 'power2.out'
    }, '-=0.4');

  // Hero background parallax
  gsap.to('.hero-bg', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    }
  });
}

/* ===========================
   3. NAVBAR
   =========================== */
ScrollTrigger.create({
  start: 'top -80',
  onEnter: () => document.getElementById('navbar').classList.add('scrolled'),
  onLeaveBack: () => document.getElementById('navbar').classList.remove('scrolled')
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ===========================
   4. CUSTOM CURSOR
   =========================== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  gsap.to(cursor, {
    duration: 0.1,
    x: mouseX,
    y: mouseY,
    ease: 'none'
  });
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  gsap.set(follower, { x: followerX, y: followerY });
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effects
document.querySelectorAll('a, button, .feature-card, .brand-item, .gallery-item, .review-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursor, { duration: 0.2, scale: 2, background: '#c9a84c' });
    gsap.to(follower, { duration: 0.3, scale: 1.5, borderColor: '#c9a84c', opacity: 0.3 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursor, { duration: 0.2, scale: 1, background: '#c9a84c' });
    gsap.to(follower, { duration: 0.3, scale: 1, borderColor: '#c9a84c', opacity: 0.6 });
  });
});

/* ===========================
   5. SCROLL REVEAL UTILITY
   =========================== */
function revealOnScroll(selector, options = {}) {
  const defaults = {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: 'luxuryEase',
    stagger: 0,
    start: 'top 85%'
  };
  const config = { ...defaults, ...options };

  gsap.fromTo(selector,
    { y: config.y, opacity: 0 },
    {
      duration: config.duration,
      y: 0,
      opacity: 1,
      ease: config.ease,
      stagger: config.stagger,
      scrollTrigger: {
        trigger: selector,
        start: config.start,
        once: true
      }
    }
  );
}

/* ===========================
   6. ABOUT SECTION
   =========================== */
// Left content reveal
gsap.fromTo('#about-tag',
  { x: -40, opacity: 0 },
  {
    duration: 1,
    x: 0, opacity: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#about', start: 'top 75%', once: true }
  }
);

gsap.fromTo('#about-title',
  { y: 60, opacity: 0 },
  {
    duration: 1.2,
    y: 0, opacity: 1,
    ease: 'luxuryEase',
    delay: 0.1,
    scrollTrigger: { trigger: '#about', start: 'top 75%', once: true }
  }
);

gsap.fromTo(['#about-p1', '#about-p2'],
  { y: 30, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.2,
    ease: 'luxuryEase',
    delay: 0.2,
    scrollTrigger: { trigger: '#about', start: 'top 75%', once: true }
  }
);

// Stats counter animation
ScrollTrigger.create({
  trigger: '#about-stats',
  start: 'top 80%',
  once: true,
  onEnter: () => {
    gsap.fromTo('#about-stats',
      { opacity: 0, y: 30 },
      { duration: 0.8, opacity: 1, y: 0, ease: 'luxuryEase' }
    );
  }
});

// About image reveal
gsap.fromTo('#about-img-wrap',
  { x: 80, opacity: 0, scale: 0.96 },
  {
    duration: 1.4,
    x: 0, opacity: 1, scale: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#about', start: 'top 70%', once: true }
  }
);

/* ===========================
   7. FEATURES SECTION
   =========================== */
gsap.fromTo('#why-tag, #why-title',
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#why-us', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.feature-card',
  { y: 60, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.12,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#features-grid', start: 'top 80%', once: true }
  }
);

/* ===========================
   8. BRANDS SECTION
   =========================== */
gsap.fromTo(['#brands-tag', '#brands-title', '#brands-sub'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.12,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#brands', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.brands-track-wrap',
  { opacity: 0, scaleX: 0.95 },
  {
    duration: 1,
    opacity: 1, scaleX: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '.brands-track-wrap', start: 'top 85%', once: true }
  }
);

/* ===========================
   9. GALLERY SECTION
   =========================== */
gsap.fromTo(['#gallery-tag', '#gallery-title'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#gallery', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.gallery-item',
  { y: 60, opacity: 0, scale: 0.97 },
  {
    duration: 1.2,
    y: 0, opacity: 1, scale: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#gallery-grid', start: 'top 80%', once: true }
  }
);

/* ===========================
   10. SERVICES SECTION
   =========================== */
gsap.fromTo(['#services-tag', '#services-title'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#services', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.service-item',
  { x: -40, opacity: 0 },
  {
    duration: 0.9,
    x: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#services-list', start: 'top 80%', once: true }
  }
);

// Service number highlight on scroll
document.querySelectorAll('.service-item').forEach((item) => {
  item.addEventListener('mouseenter', () => {
    gsap.to(item.querySelector('.si-num'), {
      duration: 0.3,
      scale: 1.2,
      color: '#e8c97a',
      ease: 'power2.out'
    });
  });
  item.addEventListener('mouseleave', () => {
    gsap.to(item.querySelector('.si-num'), {
      duration: 0.3,
      scale: 1,
      color: '#c9a84c',
      ease: 'power2.in'
    });
  });
});

/* ===========================
   11. REVIEWS SECTION
   =========================== */
gsap.fromTo(['#reviews-tag', '#reviews-title'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#reviews', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.review-card',
  { y: 60, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.15,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#reviews-grid', start: 'top 80%', once: true }
  }
);

gsap.fromTo('#reviews-cta',
  { y: 20, opacity: 0 },
  {
    duration: 0.8,
    y: 0, opacity: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#reviews-cta', start: 'top 90%', once: true }
  }
);

/* ===========================
   12. CTA BANNER
   =========================== */
gsap.fromTo(['#cta-ey', '#cta-title'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.15,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#cta-banner', start: 'top 80%', once: true }
  }
);

gsap.fromTo('#cta-actions',
  { x: 40, opacity: 0 },
  {
    duration: 1,
    x: 0, opacity: 1,
    ease: 'luxuryEase',
    delay: 0.2,
    scrollTrigger: { trigger: '#cta-banner', start: 'top 80%', once: true }
  }
);

/* ===========================
   13. CONTACT SECTION
   =========================== */
gsap.fromTo(['#contact-tag', '#contact-title'],
  { y: 40, opacity: 0 },
  {
    duration: 1,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#contact', start: 'top 80%', once: true }
  }
);

gsap.fromTo('#contact-info',
  { x: -60, opacity: 0 },
  {
    duration: 1.2,
    x: 0, opacity: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#contact-info', start: 'top 80%', once: true }
  }
);

gsap.fromTo('#map-container',
  { x: 60, opacity: 0, scale: 0.96 },
  {
    duration: 1.2,
    x: 0, opacity: 1, scale: 1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#map-container', start: 'top 80%', once: true }
  }
);

gsap.fromTo('.contact-block',
  { y: 20, opacity: 0 },
  {
    duration: 0.8,
    y: 0, opacity: 1,
    stagger: 0.08,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#contact-info', start: 'top 80%', once: true }
  }
);

gsap.fromTo('#social-row',
  { y: 20, opacity: 0 },
  {
    duration: 0.8,
    y: 0, opacity: 1,
    delay: 0.4,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#social-row', start: 'top 90%', once: true }
  }
);

/* ===========================
   14. FOOTER ANIMATION
   =========================== */
gsap.fromTo('#footer .footer-inner > *',
  { y: 30, opacity: 0 },
  {
    duration: 0.9,
    y: 0, opacity: 1,
    stagger: 0.1,
    ease: 'luxuryEase',
    scrollTrigger: { trigger: '#footer', start: 'top 90%', once: true }
  }
);

/* ===========================
   15. GSAP FLOATING ELEMENTS
   =========================== */
// Badge gentle float
gsap.to('.about-badge', {
  y: -8,
  duration: 2.5,
  ease: 'power1.inOut',
  yoyo: true,
  repeat: -1
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      gsap.to(window, {
        duration: 1.4,
        scrollTo: { y: target, offsetY: 70 },
        ease: 'luxuryEase'
      });
    }
  });
});

/* ===========================
   16. SECTION PINNED TITLE
   =========================== */
// Pin service number
ScrollTrigger.create({
  trigger: '#services',
  start: 'top top',
  end: 'bottom bottom',
  pin: false
});

/* ===========================
   17. GALLERY HOVER TILT
   =========================== */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    gsap.to(item, {
      duration: 0.4,
      rotationX: -y,
      rotationY: x,
      transformPerspective: 800,
      ease: 'power1.out'
    });
  });

  item.addEventListener('mouseleave', () => {
    gsap.to(item, {
      duration: 0.6,
      rotationX: 0,
      rotationY: 0,
      ease: 'elastic.out(1, 0.5)'
    });
  });
});

/* ===========================
   18. GSAP ScrollTo Plugin fallback
   =========================== */
if (typeof gsap.to(window, { scrollTo: 0 }) === 'undefined') {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

console.log('%c Pacifica Opticals — Premium Eyewear, Ahmedabad ', 
  'background: #c9a84c; color: #000; font-size: 14px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
