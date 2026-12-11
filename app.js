(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem('ch-theme') === 'dark') root.dataset.theme = 'dark';
  } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const theme = document.querySelector('.theme');
    const updateTheme = () => {
      const label = root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      theme.setAttribute('aria-label', label);
      theme.title = label;
    };
    updateTheme();
    theme.hidden = false;
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      updateTheme();
      try { localStorage.setItem('ch-theme', root.dataset.theme); } catch {}
    });

    const intro = document.querySelector('#intro');
    const portfolio = document.querySelector('#portfolio');
    const skip = intro.querySelector('button');
    if (!motion.matches && !location.hash) {
      intro.hidden = false;
      portfolio.inert = true;
      document.body.classList.add('opening');
      skip.focus({ preventScroll: true });

      const close = (moveFocus = false) => {
        if (intro.classList.contains('leaving')) return;
        clearTimeout(timeout);
        intro.classList.add('leaving');
        portfolio.inert = false;
        document.body.classList.remove('opening');
        if (moveFocus) portfolio.querySelector('.skip-link').focus({ preventScroll: true });
        setTimeout(() => { intro.hidden = true; }, 300);
      };
      // Keep the fully expanded name visible for two seconds.
      const timeout = setTimeout(close, 3620);
      skip.addEventListener('click', () => close(true));
      intro.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close(true);
        if (event.key === 'Tab') event.preventDefault();
      });
      motion.addEventListener('change', () => { if (motion.matches) close(); });
    }

    const gallery = document.querySelector('#certificate-track');
    const previous = document.querySelector('#previous');
    const next = document.querySelector('#next');
    const scroll = (direction) => {
      const cardWidth = gallery.firstElementChild.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(gallery).columnGap);
      gallery.scrollBy({ left: direction * (cardWidth + gap), behavior: motion.matches ? 'instant' : 'smooth' });
    };
    const updateButtons = () => {
      previous.disabled = gallery.scrollLeft < 2;
      next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
    };
    previous.parentElement.hidden = false;
    previous.addEventListener('click', () => scroll(-1));
    next.addEventListener('click', () => scroll(1));
    gallery.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  });
})();
