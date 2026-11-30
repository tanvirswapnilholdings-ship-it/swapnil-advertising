// magnetic.ts — Swapnil Advertising
// Magnetic hover effect for primary CTAs (desktop pointers only)

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isHover = window.matchMedia('(hover: hover)').matches;

  if (prefersReducedMotion || isCoarsePointer || !isHover) return;

  const magneticElements = document.querySelectorAll('[data-magnetic]');
  if (!magneticElements.length) return;

  magneticElements.forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || '8'); // max pull in px
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * 0.15;
      const deltaY = (e.clientY - centerY) * 0.15;
      const distance = Math.hypot(deltaX, deltaY);
      const clampedX = Math.max(-strength, Math.min(strength, deltaX));
      const clampedY = Math.max(-strength, Math.min(strength, deltaY));

      el.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
    };

    const onMouseLeave = () => {
      el.style.transition = 'transform 400ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'translate(0, 0)';
      rafId = requestAnimationFrame(() => {
        el.style.transition = '';
      });
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);
  });
})();