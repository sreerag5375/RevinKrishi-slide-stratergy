/* Deck navigation. Slides are the <section class="slide"> elements in index.html. */
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const steps = [...document.querySelectorAll('[data-step]')];
  let current = -1;

  document.querySelector('#total').textContent = '/' + slides.length;

  function go(i) {
    if (!slides[i] || i === current) return;
    current = i;
    slides[i].scrollTop = 0;
    slides.forEach((el, k) => el.classList.toggle('is-active', k === i));
    document.querySelector('#now').textContent = String(i + 1).padStart(2, '0');
    steps.forEach((b) => { b.disabled = !slides[i + Number(b.dataset.step)]; });
    history.replaceState(null, '', '#' + (i + 1));
  }

  steps.forEach((b) => { b.onclick = () => go(current + Number(b.dataset.step)); });

  addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (['ArrowRight', 'PageDown'].includes(e.key) || (e.key === ' ' && e.target === document.body)) go(current + 1);
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) go(current - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  });

  // Swipe left or right on touch screens
  let touch = null;
  addEventListener('touchstart', (e) => { touch = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
    touch = null;
  }, { passive: true });

  const linked = parseInt(location.hash.slice(1), 10) - 1;
  go(slides[linked] ? linked : 0);
})();
