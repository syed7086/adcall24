/* ==========================================================================
   Adcall24 — Minimal Interactive JS (Zero Dependencies)
   ========================================================================== */

(function () {
  'use strict';

  const GOOGLE_FORM_URL =
    'https://docs.google.com/forms/d/1mLbqOaxcltOstmWEyx9BbGNG58SMw3gjtx-ts55KtfM/viewform';

  /* 1. Header Border on Scroll */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Accessible Mobile Drawer */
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

  function closeDrawer(restoreFocus) {
    if (!drawer || !backdrop || !menuToggle) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
    if (restoreFocus !== false) menuToggle.focus();
  }

  if (menuToggle && drawer && backdrop) {
    menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', function () { closeDrawer(true); });
    backdrop.addEventListener('click', function () { closeDrawer(true); });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(true);
    });
  }

  /* 3. Simple Hero Before / After Toggle */
  const snapshot = document.querySelector('[data-snapshot]');
  if (snapshot) {
    const views = {
      before: {
        cost: '41%',
        costClass: 'is-bad',
        returnVal: '2.4x',
        returnClass: '',
        items: [
          { title: '"cheap earbuds under 10"', sub: 'Wrong buyers clicking your ad', chip: 'Wasted spend', cls: 'status-bad' },
          { title: '"earbuds case only"', sub: 'People not looking for your product', chip: '0 orders', cls: 'status-bad' },
          { title: '"wireless earbuds"', sub: 'Too broad, high cost per click', chip: 'Too expensive', cls: 'status-bad' },
        ],
      },
      after: {
        cost: '19%',
        costClass: 'is-good',
        returnVal: '5.2x',
        returnClass: 'is-good',
        items: [
          { title: '"cheap earbuds under 10"', sub: 'Blocked from showing your ads', chip: 'Stopped', cls: 'status-good' },
          { title: '"anc bluetooth earbuds"', sub: 'Shown to ready-to-buy shoppers', chip: 'Selling well', cls: 'status-good' },
          { title: '"noise cancelling earbuds"', sub: 'Focused budget on your best product', chip: 'Profitable', cls: 'status-good' },
        ],
      },
    };

    const btns = snapshot.querySelectorAll('[data-snap-mode]');
    const costEl = snapshot.querySelector('[data-snap-cost]');
    const retEl = snapshot.querySelector('[data-snap-return]');
    const listEl = snapshot.querySelector('[data-snap-list]');

    function render(mode) {
      const data = views[mode];
      if (!data) return;
      btns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-snap-mode') === mode ? 'true' : 'false');
      });
      if (costEl) {
        costEl.textContent = data.cost;
        costEl.className = 'snap-stat-val ' + data.costClass;
      }
      if (retEl) {
        retEl.textContent = data.returnVal;
        retEl.className = 'snap-stat-val ' + data.returnClass;
      }
      if (listEl) {
        listEl.innerHTML = data.items
          .map(function (it) {
            return (
              '<div class="snapshot-item">' +
              '<div><strong>' + it.title + '</strong><small>' + it.sub + '</small></div>' +
              '<span class="status-chip ' + it.cls + '">' + it.chip + '</span>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        render(b.getAttribute('data-snap-mode'));
      });
    });

    render('after');
  }

  /* 4. Accessible Marketplace Tabs */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    const tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    const panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));

    function select(next, focus) {
      const id = next.getAttribute('aria-controls');
      tabs.forEach(function (t) {
        const active = t === next;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.tabIndex = active ? 0 : -1;
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== id;
      });
      if (focus) next.focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        let next = null;
        if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          select(tabs[next], true);
        }
      });
    });
  });

  /* 5. Friendly Form Validation + Google Form Redirect */
  document.querySelectorAll('form[data-redirect-form]').forEach(function (form) {
    const fields = form.querySelectorAll('[required]');
    const statusBox = form.querySelector('.form-status');

    fields.forEach(function (field) {
      field.addEventListener('input', function () {
        field.classList.remove('is-invalid');
        const err = form.querySelector('[data-error-for="' + field.id + '"]');
        if (err) err.classList.remove('is-visible');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let firstInvalid = null;

      fields.forEach(function (field) {
        const val = field.value.trim();
        const err = form.querySelector('[data-error-for="' + field.id + '"]');
        let ok = val.length > 0;
        if (ok && field.type === 'email') {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        }
        field.classList.toggle('is-invalid', !ok);
        if (err) err.classList.toggle('is-visible', !ok);
        if (!ok && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (statusBox) statusBox.classList.add('is-visible');
      window.open(GOOGLE_FORM_URL, '_blank', 'noopener,noreferrer');
    });
  });

  /* 6. Single-Open FAQ */
  document.querySelectorAll('.faq-list').forEach(function (list) {
    const items = list.querySelectorAll('details.faq-item');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
  });

  /* 7. Smooth Page Transitions Fallback (non-View-Transition browsers) */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsCrossDocVT = 'onpageswap' in window;

  if (!supportsCrossDocVT && !prefersReducedMotion) {
    document.documentElement.classList.add('no-vt');

    window.addEventListener('pageshow', function (event) {
      if (event.persisted) {
        document.documentElement.classList.remove('is-leaving');
      }
    });

    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.charAt(0) === '#') return;
      if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }

      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
        return;
      }

      event.preventDefault();
      document.documentElement.classList.add('is-leaving');
      window.setTimeout(function () {
        window.location.href = dest.href;
      }, 150);
    });
  }
})();
