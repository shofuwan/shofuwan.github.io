import { evaluateLogic, wavePath } from './circuits/math.js';
import { otaMarkup, logicMarkup } from './circuits/markup.js';

export function initSkillIllustrations() {
  const ota = document.querySelector('[data-circuit="ota"]');
  const logic = document.querySelector('[data-circuit="logic"]');
  const embedded = document.querySelector('.embedded-art');
  ota.innerHTML = otaMarkup();
  logic.innerHTML = logicMarkup();
  const input = ota.querySelector('[data-wave="input"]');
  const output = ota.querySelector('[data-wave="output"]');
  const nets = [...logic.querySelectorAll('[data-net]')];
  const led = logic.querySelector('[data-led]');
  const status = logic.querySelector('[data-logic-status]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // Gray code changes just one input at a time so the state transitions are legible.
  const sequence = [0, 1, 3, 2, 6, 7, 5, 4];
  let previousStep = -1;
  let frame;
  let lastPaint = 0;
  const visible = new Set();

  function paint(time) {
    input.setAttribute('d', wavePath(8, 110, 7, time * .0018));
    output.setAttribute('d', wavePath(244, 110, 21, time * .0018));
    const step = Math.floor(time / 1400) % sequence.length;
    if (step === previousStep) return;
    previousStep = step;
    const bits = sequence[step];
    const state = evaluateLogic(Boolean(bits & 4), Boolean(bits & 2), Boolean(bits & 1));
    nets.forEach(net => { net.dataset.active = String(Number(state[net.dataset.net])); });
    led.dataset.active = String(Number(state.y));
    status.textContent = `A ${Number(state.a)} · B ${Number(state.b)} · C ${Number(state.c)}   LED ${Number(state.y)}`;
  }
  function animate(time) {
    if (time - lastPaint >= 33) { paint(time); lastPaint = time; }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    const canAnimate = !reducedMotion.matches && !document.hidden;
    embedded.dataset.running = String(canAnimate && visible.has(embedded));
    if (canAnimate && (visible.has(ota) || visible.has(logic))) frame = requestAnimationFrame(animate);
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
    sync();
  });
  observer.observe(ota);
  observer.observe(logic);
  observer.observe(embedded);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  paint(0);
}
