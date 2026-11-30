// forms.ts — Swapnil Advertising
// AJAX lead form submission with UTM capture, honeypot, Turnstile, busy state, success/error

(() => {
  'use strict';

  const forms = document.querySelectorAll('[data-lead-form]');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const msgEl = form.querySelector('.form-msg');
      const btn = form.querySelector('button[type=submit]');

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Honeypot check
      const honeypot = form.querySelector('[name=hp]') as HTMLInputElement;
      if (honeypot && honeypot.value) {
        // Silently succeed but don't actually submit
        if (msgEl) {
          msgEl.className = 'form-msg ok';
          msgEl.textContent = msgEl.dataset.ok || 'Thanks! We\'ll be in touch.';
        }
        form.reset();
        return;
      }

      // Turnstile check (if configured)
      const turnstileToken = (form.querySelector('[name=cf-turnstile-response]') as HTMLInputElement)?.value;
      if (turnstileToken === '' && form.querySelector('.cf-turnstile')) {
        // Turnstile widget exists but token not ready - wait a bit
        await new Promise((r) => setTimeout(r, 500));
      }

      const originalLabel = btn?.innerHTML || '';
      const busyLabel = btn?.dataset.busy || 'Sending…';

      if (btn) {
        btn.disabled = true;
        btn.innerHTML = busyLabel;
      }
      if (msgEl) {
        msgEl.className = 'form-msg';
        msgEl.textContent = '';
      }

      try {
        const formData = new FormData(form);
        // Add UTM from sessionStorage
        try {
          const utm = sessionStorage.getItem('utm') || '';
          if (utm && !formData.get('utm')) {
            formData.append('utm', utm);
          }
        } catch {}

        const response = await fetch(form.action, {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'content-type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams(formData)
        });

        const json = await response.json();

        if (!json.ok) throw new Error(json.error || msgEl?.dataset.err || 'Submission failed');

        form.reset();
        if (msgEl) {
          msgEl.classList.add('ok');
          msgEl.textContent = msgEl.dataset.ok || 'Thanks! We\'ll be in touch soon.';
        }

        // Analytics events
        const source = form.querySelector('[name=source]')?.value || '';
        const svc = form.querySelector('[name=service]')?.value || '';
        const eventId = json.eventId;

        if (window.gtag) {
          gtag('event', 'generate_lead', { form_source: source, service: svc });
        }
        if (window.dataLayer) {
          dataLayer.push({ event: 'lead_submit', lead_id: json.id, service: svc, source });
        }
        if (window.fbq && eventId) {
          fbq('track', 'Lead', { content_name: svc || source }, { eventID: eventId });
        }
      } catch (err) {
        if (msgEl) {
          msgEl.classList.add('err');
          msgEl.textContent = err.message || msgEl.dataset.err || 'Something went wrong. Please try again.';
        }
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = originalLabel;
        }
      }
    });
  });
})();