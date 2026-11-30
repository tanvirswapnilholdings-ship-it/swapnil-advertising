// counters.ts — Swapnil Advertising
// Animated number counters for stat tiles

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target as HTMLElement;
        const target = parseFloat(el.dataset.counter || '0');
        const duration = 1600; // ms
        const startTime = performance.now();
        const isInt = Number.isInteger(target);
        const decimals = (el.dataset.counter || '').split('.')[1]?.length || 0;

        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const current = target * eased;
          el.textContent = isInt
            ? Math.floor(current).toLocaleString()
            : current.toFixed(decimals);
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = target.toLocaleString(undefined, { minimumFractionDigits: decimals });
        };

        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.4, rootMargin: '0px' });

  counters.forEach((el) => observer.observe(el));
})();