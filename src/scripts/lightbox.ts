// lightbox.ts — Swapnil Advertising
// Native <dialog> lightbox for portfolio images, galleries, and YouTube
// Links still open project page without JS

(() => {
  'use strict';

  if (!window.HTMLDialogElement) return;

  const items = [...document.querySelectorAll('[data-pf]')];
  if (!items.length) return;

  const isBn = document.documentElement.lang === 'bn';
  const L = isBn
    ? { close: 'বন্ধ', prev: 'আগের', next: 'পরের', open: 'প্রজেক্ট দেখুন →' }
    : { close: 'Close', prev: 'Previous', next: 'Next', open: 'View project →' };

  const ico = (d: string) =>
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.innerHTML = `
    <div class="lb-in">
      <span class="lb-dots" aria-hidden="true"></span>
      <div class="lb-stage"></div>
      <div class="lb-cap">
        <div><strong></strong><span></span></div>
        <a></a>
      </div>
      <button class="lb-btn lb-close" type="button" aria-label="${L.close}">${ico('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
      <button class="lb-btn lb-prev" type="button" aria-label="${L.prev}">${ico('<path d="m15 18-6-6 6-6"/>')}</button>
      <button class="lb-btn lb-next" type="button" aria-label="${L.next}">${ico('<path d="m9 18 6-6-6-6"/>')}</button>
    </div>`;
  document.body.appendChild(dlg);

  const stage = dlg.querySelector('.lb-stage')!;
  const dots = dlg.querySelector('.lb-dots')!;
  const capTitle = dlg.querySelector('.lb-cap strong')!;
  const capSub = dlg.querySelector('.lb-cap span')!;
  const capLink = dlg.querySelector('.lb-cap a')!;

  let cur = 0;
  let imgs: string[] = [];
  let idx = 0;

  const showImg = () => {
    stage.innerHTML = '';
    const im = new Image();
    im.src = imgs[idx];
    im.alt = '';
    stage.appendChild(im);
    dots.textContent = imgs.length > 1 ? `${idx + 1} / ${imgs.length}` : '';
    // Preload neighbours
    [idx + 1, idx - 1].forEach((j) => {
      if (imgs[j]) new Image().src = imgs[j];
    });
  };

  const open = (i: number) => {
    cur = (i + items.length) % items.length;
    const el = items[cur];
    const d = el.dataset;

    capTitle.textContent = d.title || '';
    capSub.textContent = d.sub || '';
    capLink.href = d.link || '#';
    capLink.textContent = L.open;

    if (d.yt) {
      imgs = [];
      dots.textContent = '';
      const vertical = d.vertical === 'true';
      stage.innerHTML = `
        <div class="lb-video${vertical ? ' vertical' : ''}">
          <iframe
            src="https://www.youtube-nocookie.com/embed/${d.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1"
            title="${(d.title || '').replace(/"/g, '"')}"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowfullscreen
          ></iframe>
        </div>`;
    } else {
      imgs = (d.images || '').split('|').filter(Boolean);
      idx = 0;
      showImg();
    }

    if (!dlg.open) dlg.showModal();
  };

  const step = (n: number) => {
    if (imgs.length > 1 && ((n > 0 && idx < imgs.length - 1) || (n < 0 && idx > 0))) {
      idx += n;
      showImg();
    } else {
      open(cur + n);
    }
  };

  const close = () => {
    stage.innerHTML = '';
    dlg.close();
  };

  items.forEach((el, i) => {
    el.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      open(i);
    });
  });

  dlg.querySelector('.lb-close')!.onclick = close;
  dlg.querySelector('.lb-prev')!.onclick = () => step(-1);
  dlg.querySelector('.lb-next')!.onclick = () => step(1);

  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.classList.contains('lb-in') || e.target === stage) {
      close();
    }
  });

  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Escape') close();
  });
})();