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
});
