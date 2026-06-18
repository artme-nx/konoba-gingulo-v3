/**
 * Konoba Gingulo — V3 Rustic Traditional
 * main.js
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     1. DOM REFERENCES
  ══════════════════════════════════════════════ */
  const nav          = document.getElementById('nav');
  const navBurger    = document.getElementById('navBurger');
  const mobileMenu   = document.getElementById('mobileMenu');
  const mobileClose  = document.getElementById('mobileMenuClose');
  const mobileLinks  = mobileMenu ? mobileMenu.querySelectorAll('.mobile-menu__link') : [];
  const allNavLinks  = document.querySelectorAll('a[href^="#"]');
  const footerYear   = document.getElementById('footerYear');

  /* ══════════════════════════════════════════════
     2. FOOTER YEAR
  ══════════════════════════════════════════════ */
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  /* ══════════════════════════════════════════════
     3. NAV SCROLL BEHAVIOUR
  ══════════════════════════════════════════════ */
  function handleNavScroll() {
    if (window.scrollY > 48) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  /* ══════════════════════════════════════════════
     4. MOBILE MENU
  ══════════════════════════════════════════════ */
  function openMobileMenu() {
    mobileMenu.classList.add('is-open');
    navBurger.classList.add('is-open');
    navBurger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    // Focus first link
    const firstLink = mobileMenu.querySelector('.mobile-menu__link');
    if (firstLink) firstLink.focus();
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('is-open');
    navBurger.classList.remove('is-open');
    navBurger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    navBurger.focus();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      if (mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', closeMobileMenu);
  }

  // Close on link click
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  // Close on overlay click (click outside menu content)
  mobileMenu.addEventListener('click', function (e) {
    if (e.target === mobileMenu) {
      closeMobileMenu();
    }
  });

  /* ══════════════════════════════════════════════
     5. SMOOTH SCROLL WITH NAV OFFSET
  ══════════════════════════════════════════════ */
  function getNavHeight() {
    return nav ? nav.offsetHeight : 72;
  }

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = href.slice(1);
      const target   = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const offset  = getNavHeight() + 16;
      const topPos  = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: topPos, behavior: 'smooth' });
    });
  });

  /* ══════════════════════════════════════════════
     6. INTERSECTION OBSERVER — REVEAL ON SCROLL
  ══════════════════════════════════════════════ */
  // Respect prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // Instantly reveal everything
    document.querySelectorAll('.reveal').forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px'
      }
    );

    // Observe all .reveal elements EXCEPT those in the hero (handled separately)
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (!el.closest('.hero')) {
        revealObserver.observe(el);
      }
    });
  }

  /* ══════════════════════════════════════════════
     7. HERO — IMMEDIATE STAGGERED REVEAL
  ══════════════════════════════════════════════ */
  function revealHero() {
    const heroElements = [
      document.querySelector('.hero__ornament'),
      document.querySelector('.hero__title'),
      document.querySelector('.hero__rule'),
      document.querySelector('.hero__location'),
      document.querySelector('.hero__tagline'),
      document.querySelector('.hero .btn'),
    ];

    heroElements.forEach(function (el, i) {
      if (!el) return;
      setTimeout(function () {
        el.classList.add('is-visible');
      }, 150 + i * 130);
    });
  }

  // Run hero reveal after fonts have had a moment to load
  if (document.readyState === 'complete') {
    revealHero();
  } else {
    window.addEventListener('load', revealHero);
    // Fallback: also trigger on DOMContentLoaded with slight delay
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(revealHero, 100);
    });
  }

  /* ══════════════════════════════════════════════
     8. ACTIVE NAV LINK — HIGHLIGHT ON SCROLL
  ══════════════════════════════════════════════ */
  const sections     = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

  if (sections.length && desktopLinks.length && !prefersReducedMotion) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            desktopLinks.forEach(function (link) {
              const href = link.getAttribute('href');
              if (href && href.slice(1) === id) {
                link.style.color = 'rgba(255,255,255,0.95)';
              } else {
                link.style.color = '';
              }
            });
          }
        });
      },
      {
        threshold: 0.35,
        rootMargin: '-80px 0px -35% 0px'
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

})();
