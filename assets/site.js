/* Cleaning Subcontracts navigation and registration interactions */
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const toggle = header?.querySelector('.menu-toggle');
  const nav = header?.querySelector('.navlinks');
  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  if (toggle && nav) {
    toggle.setAttribute('aria-controls', 'primary-navigation');
    nav.id = 'primary-navigation';
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) closeMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1180) closeMenu(); });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
  const form = document.querySelector('[data-multistep]');
  if (form) {
    const steps = [...form.querySelectorAll('.formstep')];
    const bar = form.querySelector('.progress span');
    const label = form.querySelector('[data-step-label]');
    const prev = form.querySelector('[data-prev]');
    const next = form.querySelector('[data-next]');
    const submit = form.querySelector('[data-submit]');
    let current = 0;
    const show = () => {
      steps.forEach((step, index) => step.classList.toggle('active', index === current));
      if (bar) bar.style.width = `${((current + 1) / steps.length) * 100}%`;
      if (label) label.textContent = `Step ${current + 1} of ${steps.length}`;
      if (prev) prev.style.visibility = current === 0 ? 'hidden' : 'visible';
      if (next) next.style.display = current === steps.length - 1 ? 'none' : 'inline-flex';
      if (submit) submit.style.display = current === steps.length - 1 ? 'inline-flex' : 'none';
    };
    if (steps.length && prev && next && submit) {
      next.addEventListener('click', () => {
        for (const field of steps[current].querySelectorAll('[required]')) if (!field.reportValidity()) return;
        current = Math.min(current + 1, steps.length - 1); show();
      });
      prev.addEventListener('click', () => { current = Math.max(current - 1, 0); show(); });
      show();
    }
  }

  // Web3Forms submission handler for static GitHub Pages hosting.
  document.querySelectorAll('form.web3form').forEach(form => {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const submitButton = form.querySelector('[type=submit]');
      const responseBox = form.querySelector('.form-response');
      if (!responseBox) return;
      if (submitButton) { submitButton.disabled = true; submitButton.dataset.originalText = submitButton.textContent; submitButton.textContent = 'Sending…'; }
      responseBox.hidden = false;
      responseBox.className = 'form-response';
      responseBox.textContent = 'Sending your information securely…';
      try {
        const payload = {};
        for (const [key, value] of new FormData(form).entries()) {
          if (Object.prototype.hasOwnProperty.call(payload, key)) {
            payload[key] = Array.isArray(payload[key]) ? [...payload[key], value] : [payload[key], value];
          } else payload[key] = value;
        }
        const result = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await result.json();
        if (!result.ok || !data.success) throw new Error(data.message || 'Your submission could not be sent. Please try again.');
        responseBox.classList.add('success');
        responseBox.textContent = 'Thank you. Your information has been submitted successfully. Our team will review your enquiry and contact you if further information is required.';
        form.querySelectorAll(':scope > :not(.form-response)').forEach(el => { el.hidden = true; });
      } catch (error) {
        responseBox.classList.add('error');
        responseBox.textContent = error.message || 'Something went wrong. Please try again or contact us directly.';
        if (submitButton) { submitButton.disabled = false; submitButton.textContent = submitButton.dataset.originalText || 'Submit'; }
      }
    });
  });
});
