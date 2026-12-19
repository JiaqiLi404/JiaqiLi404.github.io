// Keep the complete question available to screen readers throughout the one-time reveal.
(() => {
  const question = document.querySelector('.home-hero__lead > span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!question || reduced.matches) return;

  const text = question.textContent;
  const typing = document.createElement('span');
  const remaining = document.createElement('span');
  typing.className = 'lead-caret';
  remaining.className = 'lead-remaining';
  remaining.textContent = text;
  typing.setAttribute('aria-hidden', 'true');
  remaining.setAttribute('aria-hidden', 'true');
  question.className = 'visually-hidden';
  question.after(typing, remaining);

  let length = 0;
  function type() {
    if (reduced.matches || ++length >= text.length) {
      typing.remove();
      remaining.remove();
      question.className = 'lead-caret lead-complete';
      return;
    }
    typing.textContent = text.slice(0, length);
    remaining.textContent = text.slice(length);
    setTimeout(type, 26);
  }
  setTimeout(type, 520);
})();

(() => {
  const home = document.querySelector('.main--home');
  if (!home) return;

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  function applyMotion() {
    home.dataset.loops = motion.matches ? 'running' : 'stopped';
  }
  motion.addEventListener('change', applyMotion);

  const scenes = home.querySelectorAll('.home-hero__ink');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('home-loop-visible', entry.isIntersecting);
    });
    for (const scene of scenes) observer.observe(scene);
  } else {
    for (const scene of scenes) scene.classList.add('home-loop-visible');
  }
  applyMotion();
})();

(() => {
  const masthead = document.querySelector('.masthead');
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (!masthead || !motion.matches) return;

  const bar = document.createElement('span');
  bar.className = 'home-reading-progress';
  bar.setAttribute('aria-hidden', 'true');
  masthead.append(bar);
  let scheduled = false;

  function updateProgress() {
    scheduled = false;
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    bar.style.setProperty('--reading-progress', progress.toFixed(4));
  }

  function scheduleProgress() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', scheduleProgress, { passive: true });
  window.addEventListener('resize', scheduleProgress);
  window.addEventListener('load', scheduleProgress, { once: true });
  updateProgress();
})();

// Reveal each section once, independently of the research carousel.
(() => {
  if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;

  const content = document.querySelectorAll([
    '.home-focus',
    '.home-publications > .section-heading', '.home-publications .publication-card',
    '.home-news > h2', '.home-news .timeline__item',
    '.main--home .page__content > .home-grid',
    '.main--home .page__content > .home-card:not(.home-focus):not(.home-publications):not(.home-news)'
  ].join(', '));
  const observer = new IntersectionObserver(entries => {
    let delay = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.style.setProperty('--enter-delay', `${delay}ms`);
      entry.target.classList.add('home-section-enter');
      observer.unobserve(entry.target);
      delay = Math.min(delay + 65, 195);
    }
  }, { rootMargin: '0px 0px -32px' });

  for (const item of content) observer.observe(item);
})();
