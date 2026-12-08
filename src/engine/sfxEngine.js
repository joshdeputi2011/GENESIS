import gsap from 'gsap';

/**
 * Triggers a decaying mechanical/impact camera shake on a target container.
 * Always resets cleanly to x: 0, y: 0.
 *
 * @param {HTMLElement} targetEl
 * @param {{ intensity?: number, durationMs?: number, horizontalOnly?: boolean }} [opts]
 */
export function triggerImpactShake(
  targetEl,
  { intensity = 6, durationMs = 140, horizontalOnly = false } = {}
) {
  if (!targetEl) return;

  const steps = 6;
  const stepDur = durationMs / 1000 / steps;
  const tl = gsap.timeline();

  for (let i = 0; i < steps - 1; i++) {
    const decay = 1 - i / steps;
    const mag = intensity * decay;
    const dx = (i % 2 === 0 ? 1 : -1) * mag;
    const dy = horizontalOnly ? 0 : (i % 3 === 0 ? -1 : 1) * mag * 0.65;

    tl.to(targetEl, {
      x: dx,
      y: dy,
      duration: stepDur,
      ease: 'none'
    });
  }

  tl.to(targetEl, {
    x: 0,
    y: 0,
    duration: stepDur,
    ease: 'power2.out'
  });

  return tl;
}

/**
 * Animates "...HAAH" breathing ink typography with letter-spacing expansion.
 */
export function playBreathSfx(el, { duration = 0.9 } = {}) {
  if (!el) return;
  return gsap.fromTo(
    el,
    { opacity: 0, letterSpacing: '0.08em', scale: 0.94 },
    {
      opacity: 0.92,
      letterSpacing: '0.28em',
      scale: 1,
      duration,
      ease: 'power2.out'
    }
  );
}

/**
 * Slams kinetic impact manga lettering ("CRUNCH!" / "CRACK!") with overshoot spring.
 */
export function playImpactSfx(
  el,
  {
    startScale = 2.4,
    rotation = -8,
    ease = 'back.out(1.7)',
    duration = 0.34,
    shakeTarget = null,
    shakeIntensity = 6,
    shakeDurationMs = 140,
    horizontalOnly = false
  } = {}
) {
  if (!el) return;

  gsap.killTweensOf(el);
  const tl = gsap.timeline();
  tl.fromTo(
    el,
    { opacity: 0, scale: startScale, rotation: rotation - 6 },
    { opacity: 1, scale: 1, rotation, duration, ease }
  );

  if (shakeTarget) {
    triggerImpactShake(shakeTarget, {
      intensity: shakeIntensity,
      durationMs: shakeDurationMs,
      horizontalOnly
    });
  }

  return tl;
}
