// reveal.ts — Swapnil Advertising
// Scroll-reveal using IntersectionObserver (fallback) and CSS scroll timeline (progressive enhancement)
// Adds .is-visible to elements with .reveal when they enter viewport

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Instant reveal for reduced motion
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    document.querySelectorAll('.stagger > *').forEach((el) => el.style.opacity = '1');
    return;
  }

  // CSS scroll-driven animations (where supported)
  const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
  if (supportsScrollTimeline) {
    // CSS handles reveal via animation-timeline: view()
    // We just need to ensure elements are initially hidden
    // The CSS in motion.css handles the rest
    return;
  }

  // Fallback: IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -15% 0px', // Trigger at 15% from bottom
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Stagger observer for grouped elements
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const container = entry.target;
        const children = container.querySelectorAll(':scope > *');
        children.forEach((child, i) => {
          child.style.transitionDelay = `${i * 70}ms`;
          child.style.opacity = '1';
          child.style.transform = 'none';
        });
        staggerObserver.unobserve(container);
      }
    });
  }, observerOptions);

  // Observe reveal elements
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Observe stagger containers
  document.querySelectorAll('.stagger').forEach((el) => staggerObserver.observe(el));

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    revealObserver.disconnect();
    staggerObserver.disconnect();
  });
})();