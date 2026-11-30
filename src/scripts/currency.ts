// currency.ts — Swapnil Advertising
// Client-side BDT/USD currency toggle (single URL, localStorage persisted)

(() => {
  'use strict';

  const STORAGE_KEY = 'swapnil_currency';
  const DEFAULT_CURRENCY = 'BDT'; // Bangladesh audience default

  // Initialize from localStorage or default
  let currentCurrency = (localStorage.getItem(STORAGE_KEY) as 'BDT' | 'USD') || DEFAULT_CURRENCY;

  const toggles = document.querySelectorAll('[data-currency-toggle]');
  const priceElements = document.querySelectorAll('[data-price-bdt][data-price-usd]');

  const formatPrice = (amount: number, currency: 'BDT' | 'USD') => {
    if (currency === 'BDT') {
      return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
    }
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
  };

  const updatePrices = () => {
    priceElements.forEach((el) => {
      const bdt = parseFloat(el.dataset.priceBdt || '0');
      const usd = parseFloat(el.dataset.priceUsd || '0');
      const amount = currentCurrency === 'BDT' ? bdt : usd;
      el.textContent = formatPrice(amount, currentCurrency);
      // Cross-fade animation
      el.style.transition = 'opacity 200ms ease-out';
      el.style.opacity = '0';
      requestAnimationFrame(() => {
        el.style.opacity = '1';
      });
    });

    // Update toggle buttons
    toggles.forEach((btn) => {
      const isActive = btn.dataset.currency === currentCurrency;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.classList.toggle('active', isActive);
    });
  };

  // Click handlers
  toggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currency = btn.dataset.currency as 'BDT' | 'USD';
      if (currency && currency !== currentCurrency) {
        currentCurrency = currency;
        localStorage.setItem(STORAGE_KEY, currency);
        updatePrices();
      }
    });
  });

  // Initial render
  updatePrices();

  // Listen for storage changes (other tabs)
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      currentCurrency = e.newValue as 'BDT' | 'USD';
      updatePrices();
    }
  });
})();