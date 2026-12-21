/* ==========================================================================
   Adcall24 — Minimalist Vanilla JS Enhancements (dev branch)
   Zero dependencies | Accessible | Progressive Enhancement
   ========================================================================== */

(function () {
  'use strict';

  const GOOGLE_FORM_URL =
    'https://docs.google.com/forms/d/1mLbqOaxcltOstmWEyx9BbGNG58SMw3gjtx-ts55KtfM/viewform';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll State: Sticky Header, Back-to-Top, and Top Progress Bar */
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');
  const progressBar = document.querySelector('.scroll-progress');

  function updateScrollState() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 440);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* 2. Accessible Mobile Drawer Navigation */
  const menuToggle = document.querySelector('.menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const drawerClose = document.querySelector('.drawer-close');
  const backdrop = document.querySelector('.drawer-backdrop');

  function openDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    menuToggle.focus();
  }

  if (menuToggle && drawer && backdrop) {
    menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* 3. Scroll Reveal Animations */
  const revealItems = document.querySelectorAll('.reveal');

  if (revealItems.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
      );

      revealItems.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* 4. Animated KPI Counters (e.g., 8+, 150%) */
  const counters = document.querySelectorAll('[data-count-target]');

  function animateCounter(el) {
    const target = Number(el.getAttribute('data-count-target'));
    const suffix = el.getAttribute('data-count-suffix') || '';
    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }

    const duration = 850;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  if (counters.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach(function (el) {
        el.textContent =
          el.getAttribute('data-count-target') + (el.getAttribute('data-count-suffix') || '');
      });
    } else {
      const counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      counters.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* 5. Single-open FAQ Accordion Behavior */
  document.querySelectorAll('.faq-list').forEach(function (list) {
    const items = list.querySelectorAll('details.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      });
    });
  });

  /* 6. Accessible Form Validation + Google Form Redirect */
  const forms = document.querySelectorAll('form[data-redirect-form]');

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  forms.forEach(function (form) {
    const fields = form.querySelectorAll('[required]');
    const statusBox = form.querySelector('.form-status');

    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        const err = form.querySelector('[data-error-for="' + field.id + '"]');
        if (err) err.classList.remove('is-visible');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      let firstInvalid = null;

      fields.forEach(function (field) {
        const value = field.value.trim();
        const err = form.querySelector('[data-error-for="' + field.id + '"]');
        let valid = value.length > 0;
        if (valid && field.type === 'email') valid = isValidEmail(value);

        if (!valid) {
          field.classList.add('is-invalid');
          if (err) err.classList.add('is-visible');
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.classList.remove('is-invalid');
          if (err) err.classList.remove('is-visible');
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (statusBox) statusBox.classList.add('is-visible');
      window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer');
    });
  });
})();
