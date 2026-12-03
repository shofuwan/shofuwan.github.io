export function initPronunciation() {
  const wrapper = document.querySelector('.pronunciation');
  const trigger = wrapper.querySelector('.mandarin-name');
  const tooltip = wrapper.querySelector('[role="tooltip"]');
  let pinned = false;

  function show(visible) {
    tooltip.hidden = !visible;
    trigger.setAttribute('aria-expanded', String(visible));
  }

  wrapper.addEventListener('pointerenter', () => show(true));
  wrapper.addEventListener('pointerleave', () => {
    if (!pinned && document.activeElement !== trigger) show(false);
  });
  trigger.addEventListener('focus', () => show(true));
  trigger.addEventListener('blur', () => {
    if (!pinned) show(false);
  });
  trigger.addEventListener('click', () => {
    pinned = !pinned;
    show(pinned);
  });
  document.addEventListener('click', event => {
    if (!wrapper.contains(event.target)) {
      pinned = false;
      show(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      pinned = false;
      show(false);
    }
  });
}
