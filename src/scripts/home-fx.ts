// home-fx.ts — homepage effects (progressive enhancement; the page works without it)
// 1) count-up numbers that keep their prefix/suffix  2) cursor spotlight on tiles
// 3) hero parallax + cursor glow                     4) work-rail arrows

(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1) Count-up. The server renders the final value, so no-JS visitors see real numbers.
  const counters = document.querySelectorAll<HTMLElement>('[data-hx-count]');
  if (counters.length && !reduce) {
    const fmt = (n: number, d: number) =>
      n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

    const run = (el: HTMLElement) => {
      const target = parseFloat(el.dataset.hxCount || '0');
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const start = performance.now();
      const duration = 1800;
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = fmt(target * eased, decimals);
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = fmt(0, decimals);
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => io.observe(el));
  }

  // 2) Spotlight: sets --mx/--my so the CSS radial glow follows the cursor
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  // 3) Hero parallax (orbs + console tilt) and cursor glow
  const hero = document.querySelector<HTMLElement>('.hx');
  if (hero && finePointer && !reduce) {
    let raf = 0;
    hero.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        hero.style.setProperty('--px', (x - 0.5).toFixed(3));
        hero.style.setProperty('--py', (y - 0.5).toFixed(3));
        hero.style.setProperty('--cx', `${(x * 100).toFixed(1)}%`);
        hero.style.setProperty('--cy', `${(y * 100).toFixed(1)}%`);
      });
    });
  }

  // 4) Work rail arrows
  document.querySelectorAll<HTMLElement>('[data-rail]').forEach((rail) => {
    const step = () => Math.min(rail.clientWidth * 0.8, 460);
    document
      .querySelector('[data-rail-prev]')
      ?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
    document
      .querySelector('[data-rail-next]')
      ?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  });
})();
