// analytics.ts — Swapnil Advertising
// Deferred analytics loading (after first interaction or idle)
// Only loads when IDs are configured (from env via Base.astro)

(() => {
  'use strict';

  // Check if analytics IDs exist (injected by Base.astro as data attributes on body)
  const body = document.body;
  const ga4Id = body.dataset.ga4Id;
  const metaPixelId = body.dataset.metaPixelId;

  if (!ga4Id && !metaPixelId) return; // No analytics configured

  let loaded = false;

  const loadAnalytics = () => {
    if (loaded) return;
    loaded = true;

    // GA4 is loaded via gtag script in Base.astro (async)
    // Meta Pixel is loaded via fbq script in Base.astro

    // Fire page_view for SPA-like navigation (view transitions)
    if (window.gtag) {
      gtag('event', 'page_view', { page_path: location.pathname });
    }
    if (window.fbq) {
      fbq('track', 'PageView');
    }
    if (window.dataLayer) {
      dataLayer.push({ event: 'page_view', page_path: location.pathname });
    }
  };

  // Load after first user interaction
  const events = ['click', 'keydown', 'touchstart', 'wheel'];
  const onFirstInteraction = () => {
    events.forEach((evt) => window.removeEventListener(evt, onFirstInteraction, { passive: true }));
    loadAnalytics();
  };
  events.forEach((evt) => window.addEventListener(evt, onFirstInteraction, { passive: true }));

  // Fallback: requestIdleCallback or setTimeout
  const idleFallback = () => {
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(loadAnalytics, { timeout: 3000 });
    } else {
      setTimeout(loadAnalytics, 3000);
    }
  };
  if (document.readyState === 'complete') {
    idleFallback();
  } else {
    window.addEventListener('load', idleFallback, { once: true });
  }

  // Expose for view transitions
  (window as any).loadAnalytics = loadAnalytics;
})();