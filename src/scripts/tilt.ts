// tilt.ts — Swapnil Advertising
// Subtle 3D tilt for portfolio cards (desktop pointers only)

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isHover = window.matchMedia('(hover: hover)').matches;

  if (prefersReducedMotion || isCoarsePointer || !isHover) return;

  const tiltElements = document.querySelectorAll('[data-tilt]');
  if (!tiltElements.length) return;

  const maxTilt = 4; // degrees
  const perspective = 800; // px

  tiltElements.forEach((el) => {
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);
      const rotateY = deltaX * maxTilt;
      const rotateX = -deltaY * maxTilt;

      el.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const onMouseLeave = () => {
      el.style.transition = 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)';
      el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
      rafId = requestAnimationFrame(() => {
        el.style.transition = '';
      });
    };

    el.addEventListener('mousemove', onMouseMove);
    el.addEventListener('mouseleave', onMouseLeave);
  });
})();