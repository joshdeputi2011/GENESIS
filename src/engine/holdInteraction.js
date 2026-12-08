import gsap from 'gsap';

/**
 * Creates a reusable 48px circular tactile "HOLD" reticle with:
 * - SVG radial stroke progress ring
 * - Pointer press-and-hold + touch hold + Spacebar hold support
 * - Smooth external scroll-through sync & reset for reverse scroll
 *
 * @param {object} config
 * @param {string} [config.label='HOLD TO BITE']
 * @param {string} [config.hint='HOLD OR SCROLL']
 * @param {number} [config.holdDurationMs=1150]
 * @param {(progress: number) => void} [config.onProgress]
 * @param {() => void} [config.onComplete]
 * @returns {object} controller
 */
export function createHoldReticle({
  label = 'HOLD TO BITE',
  hint = 'PRESS & HOLD · OR SCROLL',
  holdDurationMs = 1150,
  onProgress = () => {},
  onComplete = () => {}
} = {}) {
  const RADIUS = 30;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  const root = document.createElement('div');
  root.className = 'hold-reticle';

  const words = label.split(' ');
  const innerHtml = words.length >= 3
    ? `${words[0]}<br>${words.slice(1).join(' ')}`
    : label;

  root.innerHTML = `
    <button type="button" class="hold-reticle-btn" aria-label="${label}">
      <svg class="hold-reticle-ring" viewBox="0 0 66 66" aria-hidden="true">
        <circle class="hold-reticle-track" cx="33" cy="33" r="${RADIUS}" />
        <circle
          class="hold-reticle-progress"
          cx="33"
          cy="33"
          r="${RADIUS}"
          stroke-dasharray="${CIRCUMFERENCE}"
          stroke-dashoffset="${CIRCUMFERENCE}"
        />
      </svg>
      <span class="hold-reticle-inner">${innerHtml}</span>
    </button>
    <span class="hold-reticle-hint">${hint}</span>
  `;

  const btn = root.querySelector('.hold-reticle-btn');
  const ring = root.querySelector('.hold-reticle-progress');
  const hintEl = root.querySelector('.hold-reticle-hint');

  let holdProgress = 0;
  let scrollProgress = 0;
  let isHolding = false;
  let isActiveInViewport = false;
  let isCompleted = false;
  let rafId = null;
  let lastTs = 0;

  const renderProgress = () => {
    const effective = Math.max(holdProgress, scrollProgress);
    const offset = CIRCUMFERENCE * (1 - effective);
    ring.setAttribute('stroke-dashoffset', offset.toFixed(2));
    onProgress(effective);

    if (effective >= 1 && !isCompleted) {
      isCompleted = true;
      isHolding = false;
      btn.classList.remove('is-holding');
      btn.classList.add('is-complete');
      if (hintEl) hintEl.textContent = 'BITTEN';
      onComplete();
    }
  };

  const stepHold = (ts) => {
    if (!lastTs) lastTs = ts;
    const dt = ts - lastTs;
    lastTs = ts;

    if (isHolding && !isCompleted) {
      holdProgress = Math.min(1, holdProgress + dt / holdDurationMs);
      renderProgress();
    } else if (!isHolding && !isCompleted && holdProgress > 0) {
      holdProgress = Math.max(0, holdProgress - dt / (holdDurationMs * 0.65));
      renderProgress();
    }

    if ((isHolding || holdProgress > 0) && !isCompleted) {
      rafId = requestAnimationFrame(stepHold);
    } else {
      rafId = null;
      lastTs = 0;
    }
  };

  const startHold = () => {
    if (isCompleted) return;
    isHolding = true;
    btn.classList.add('is-holding');
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(stepHold);
    }
  };

  const stopHold = () => {
    if (!isHolding) return;
    isHolding = false;
    btn.classList.remove('is-holding');
    if (!isCompleted && holdProgress > 0 && !rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(stepHold);
    }
  };

  btn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    btn.setPointerCapture?.(e.pointerId);
    startHold();
  });

  btn.addEventListener('pointerup', stopHold);
  btn.addEventListener('pointercancel', stopHold);
  btn.addEventListener('pointerleave', stopHold);

  const onKeyDown = (e) => {
    if (!isActiveInViewport || isCompleted) return;
    if (e.code === 'Space' && !e.repeat) {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
      startHold();
    }
  };

  const onKeyUp = (e) => {
    if (e.code === 'Space') {
      stopHold();
    }
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    element: root,
    setActive(active) {
      isActiveInViewport = active;
      if (!active) stopHold();
    },
    setScrollProgress(val) {
      scrollProgress = gsap.utils.clamp(0, 1, val);
      if (!isCompleted) {
        renderProgress();
      }
    },
    isDone() {
      return isCompleted;
    },
    reset() {
      isCompleted = false;
      isHolding = false;
      holdProgress = 0;
      scrollProgress = 0;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      btn.classList.remove('is-holding', 'is-complete');
      if (hintEl) hintEl.textContent = hint;
      ring.setAttribute('stroke-dashoffset', CIRCUMFERENCE.toFixed(2));
      onProgress(0);
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
}
