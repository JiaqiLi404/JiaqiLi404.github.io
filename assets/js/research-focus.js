(() => {
  const section = document.querySelector('.home-focus');
  if (!section) return;

  const deck = section.querySelector('.focus-deck');
  const stage = deck.querySelector('.focus-stage');
  const topics = [...section.querySelectorAll('.focus-topic__name')];
  const shortcuts = document.querySelectorAll('.evidence-nav button');
  const slides = [...stage.querySelectorAll('.focus-slide')];
  const steps = [...section.querySelectorAll('.focus-steps button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const previous = section.querySelector('.focus-prev');
  const next = section.querySelector('.focus-next');
  const status = deck.querySelector('[aria-live]');

  let current = -1;
  let onscreen = !('IntersectionObserver' in window);
  let held = reduced.matches;
  let clock;
  let touch;

  // The 920 × 400 ManiSkill clip holds both objects still until the grippers close.
  // Follow the video's own frames so the guide also pauses, seeks and loops with it.
  const overlay = stage.querySelector('.grasp-overlay');
  if (overlay) {
    const video = overlay.parentElement.querySelector('video');
    const guide = overlay.querySelector('.grasp-guide');
    const route = overlay.querySelector('.grasp-route');
    const marker = overlay.querySelector('.grasp-match');
    const length = route.getTotalLength();
    const clamp = value => Math.max(0, Math.min(value, 1));
    function drawGrasp(time) {
      const opacity = clamp((4.8 - time) / 0.45);
      guide.setAttribute('opacity', opacity);
      if (!opacity) return;
      const t = clamp((time - 1) / 1.9);
      const progress = t * t * (3 - 2 * t);
      const { x, y } = route.getPointAtLength(progress * length);
      marker.setAttribute('transform', `translate(${x} ${y}) rotate(${9 + 30 * progress})`);
    }
    if (video.requestVideoFrameCallback) {
      video.requestVideoFrameCallback(function frame(_, { mediaTime }) {
        drawGrasp(mediaTime);
        video.requestVideoFrameCallback(frame);
      });
    } else {
      video.addEventListener('timeupdate', () => drawGrasp(video.currentTime));
    }
  }

  function syncPlayback() {
    const playing = onscreen && !document.hidden && !held;
    const slide = slides[current];
    if (playing) slide.setAttribute('data-started', '');
    deck.toggleAttribute('data-playing', playing);
    slide.querySelector('.focus-hold').setAttribute('aria-label',
      held ? 'Play demo' : 'Pause demo and automatic paging');
    deck.toggleAttribute('data-held', held);

    // Keep the demonstrations running while a visitor reads a link or uses the keyboard.
    const reading = section.querySelector(':focus-visible, .focus-links a:hover');
    if (playing && !reduced.matches && !reading && !touch) clock.play();
    else clock.pause();

    const video = slide.querySelector('video');
    if (!video) return;
    if (!playing) video.pause();
    else if (video.paused) {
      video.muted = true;
      video.play().catch(error => {
        // Some mobile browsers require a tap before playback.
        if (error.name === 'NotAllowedError' && slide === slides[current]) {
          held = true;
          syncPlayback();
        }
      });
    }
  }

  function show(index, direction = Math.sign(index - current), automatic = false) {
    index = (index + slides.length) % slides.length;
    if (index === current) return;
    const old = slides[current];
    current = index;
    const slide = slides[index];
    const topic = slide.dataset.topic;
    section.dataset.topic = topic;
    for (const button of topics) button.setAttribute('aria-pressed', button.parentElement.dataset.topic === topic);
    for (const button of shortcuts) button.setAttribute('aria-pressed', button.dataset.topic === topic);
    slides.forEach((item, i) => {
      item.inert = i !== index;
      item.classList.toggle('is-current', i === index);
      steps[i].setAttribute('aria-current', i === index ? 'step' : 'false');
    });

    if (old) {
      old.querySelector('video')?.pause();
      const video = slide.querySelector('video');
      if (video?.readyState && !held) video.currentTime = 0;
      if (!reduced.matches) {
        // Animate just the two visible pages, including the last-to-first wrap.
        const options = { duration: 440, easing: 'cubic-bezier(.22,.75,.22,1)' };
        const at = x => ({ transform: 'translateX(' + x + '%)', visibility: 'visible' });
        for (const page of slides) page.getAnimations().forEach(animation => animation.cancel());
        const exit = old.animate([at(0), at(-direction * 104)], options);
        exit.onfinish = exit.oncancel = () => {
          if (old !== slides[current]) old.removeAttribute('data-started');
        };
        slide.animate([at(direction * 104), at(0)], options);
      } else old.removeAttribute('data-started');
      if (!automatic) status.textContent = steps[index].getAttribute('aria-label');
    }

    // The progress line is the timer, so pausing it also preserves time remaining.
    clock?.cancel();
    clock = steps[index].firstElementChild.animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 9000, fill: 'forwards' }
    );
    clock.onfinish = () => show(current + 1, 1, true);
    syncPlayback();
  }

  function openTopic(topic) {
    if (!topic) return;
    const index = slides.findIndex(page => page.id === topic);
    if (index >= 0) show(index);
  }

  steps.forEach((step, index) => step.addEventListener('click', () => show(index)));
  for (const button of topics) button.addEventListener('click', () => openTopic(button.parentElement.dataset.topic));
  for (const button of shortcuts) button.addEventListener('click', () => openTopic(button.dataset.topic));
  window.addEventListener('hashchange', () => openTopic(location.hash.slice(1)));
  previous.addEventListener('click', () => show(current - 1, -1));
  next.addEventListener('click', () => show(current + 1, 1));
  section.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    if (event.target.matches('.focus-topic__name')) {
      const index = topics.indexOf(event.target);
      const button = topics[(index + delta + topics.length) % topics.length];
      button.focus();
      openTopic(button.parentElement.dataset.topic);
    } else {
      show(current + delta, delta);
      if (event.target !== previous && event.target !== next) steps[current].focus({ preventScroll: true });
    }
  });

  for (const button of deck.querySelectorAll('.focus-hold')) {
    button.addEventListener('click', () => {
      held = !held;
      syncPlayback();
    });
  }
  stage.addEventListener('touchstart', event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
    syncPlayback();
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (!touch) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const delta = dx < 0 ? 1 : -1;
      show(current + delta, delta);
    } else syncPlayback();
  }, { passive: true });
  stage.addEventListener('touchcancel', () => {
    touch = null;
    syncPlayback();
  });

  openTopic(location.hash.slice(1));
  if (current < 0) show(0);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      onscreen = entry.intersectionRatio >= 0.25;
      syncPlayback();
    }, { threshold: 0.25 }).observe(deck);
  }
  reduced.addEventListener('change', () => {
    held = reduced.matches;
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  section.addEventListener('focusin', syncPlayback);
  section.addEventListener('focusout', () => requestAnimationFrame(syncPlayback));
  for (const link of deck.querySelectorAll('.focus-links a')) {
    link.addEventListener('pointerenter', syncPlayback);
    link.addEventListener('pointerleave', syncPlayback);
  }
})();
