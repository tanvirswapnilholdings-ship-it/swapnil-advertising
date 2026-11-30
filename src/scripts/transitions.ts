// transitions.ts — Swapnil Advertising
// Cross-document view transitions (progressive enhancement)
// Persists header between pages

(() => {
  'use strict';

  // Check for View Transitions API support
  if (!document.startViewTransition) return;

  // Handle navigation within the same origin
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    // Only handle same-origin, non-external, non-anchor links
    if (href.startsWith('http') && !href.startsWith(location.origin)) return;
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('whatsapp:')) return;
    if (link.target === '_blank') return;
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;

    e.preventDefault();

    document.startViewTransition(() => {
      window.location.href = href;
    });
  });

  // Listen for page transitions to re-initialize scripts
  // This runs after the transition completes
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      // Page restored from bfcache - re-run initialization
      const event = new CustomEvent('astro:after-swap');
      document.dispatchEvent(event);
    }
  });
})();