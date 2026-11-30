// header.ts — Swapnil Advertising
// Progressive enhancement: header scroll state, mobile drawer, dropdown menus, scroll progress

(() => {
  'use strict';

  // ============================================================
  // Scroll progress bar (CSS-driven where supported, JS fallback)
  // ============================================================
  const progressBar = document.querySelector('.scroll-progress');
  if (progressBar) {
    // Check for CSS scroll timeline support
    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    if (supportsScrollTimeline) {
      progressBar.hidden = false; // CSS handles it
    } else {
      // JS fallback
      progressBar.hidden = false;
      const updateProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        progressBar.style.transform = `scaleX(${progress})`;
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }
  }

  // ============================================================
  // Header scroll state (scrolled + shrink classes)
  // ============================================================
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 8);
      header.classList.toggle('shrink', y > 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================================
  // Mobile navigation drawer
  // ============================================================
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('nav');

  if (toggle && nav) {
    const closeDrawer = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
      toggle.focus();
    };

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeDrawer();
      }
    });

    // Close on link click (navigation)
    nav.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 1080px)').matches) {
          closeDrawer();
        }
      });
    });

    // Close on outside click (but not on dropdown toggles)
    document.addEventListener('click', (e) => {
      if (
        nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        closeDrawer();
      }
    });
  }

  // ============================================================
  // Dropdown menus: click/tap toggles (hover handles desktop via CSS)
  // ============================================================
  document.querySelectorAll('.has-sub > .sub-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const li = btn.parentElement;
      const open = !li.classList.contains('open');

      // Close other dropdowns
      document.querySelectorAll('.has-sub.open').forEach((x) => {
        if (x !== li) {
          x.classList.remove('open');
          x.firstElementChild?.setAttribute('aria-expanded', 'false');
        }
      });

      li.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // Close dropdowns on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-sub')) {
      document.querySelectorAll('.has-sub.open').forEach((x) => {
        x.classList.remove('open');
        x.firstElementChild?.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // ============================================================
  // UTM parameter capture into sessionStorage
  // ============================================================
  try {
    const qs = new URLSearchParams(location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => qs.get(k))
      .filter(Boolean)
      .join(' / ');

    if (utm) sessionStorage.setItem('utm', utm);

    let saved = '';
    try { saved = sessionStorage.getItem('utm') || ''; } catch {}
    const value = utm || saved;

    document.querySelectorAll('[data-utm]').forEach((input) => {
      input.value = value;
    });
  } catch {}
})();