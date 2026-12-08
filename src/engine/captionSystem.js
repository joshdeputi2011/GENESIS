import gsap from 'gsap';

/**
 * Applies authentic 1.18x–1.35x parallax drift to manga narration caption boxes
 * so they float crisply above the ink layer.
 *
 * Can be attached to an existing scrubbed timeline (recommended for sticky stages)
 * or standalone ScrollTrigger.
 *
 * @param {HTMLElement|string} target
 * @param {object} options
 * @param {gsap.core.Timeline} [options.timeline]
 * @param {number} [options.speed=1.24] Multiplier between 1.18 and 1.35
 * @param {number|string} [options.position=0] Timeline position
 * @param {number} [options.duration=1] Timeline span
 * @param {HTMLElement|string} [options.trigger] Optional standalone ScrollTrigger element
 * @param {string} [options.start='top bottom']
 * @param {string} [options.end='bottom top']
 */
export function bindCaptionParallax(
  target,
  {
    timeline = null,
    speed = 1.24,
    position = 0,
    duration = 1,
    trigger = null,
    start = 'top bottom',
    end = 'bottom top'
  } = {}
) {
  const clampedSpeed = Math.max(1.18, Math.min(1.35, speed));
  // Convert speed multiplier (1.18..1.35) to vertical translation range (-18% to -35%)
  const travelPercent = Math.round((clampedSpeed - 1) * 100);
  const startY = Math.round(travelPercent * 0.45);
  const endY = -travelPercent;

  if (timeline) {
    timeline.fromTo(
      target,
      { yPercent: startY },
      { yPercent: endY, ease: 'none', duration },
      position
    );
    return null;
  }

  return gsap.fromTo(
    target,
    { yPercent: startY },
    {
      yPercent: endY,
      ease: 'none',
      scrollTrigger: {
        trigger: trigger || target,
        start,
        end,
        scrub: true
      }
    }
  );
}

/**
 * Helper to create a structured manga caption DOM element.
 */
export function createCaptionElement(textHtml, { variant = 'light', className = '' } = {}) {
  const box = document.createElement('div');
  const variantClass =
    variant === 'dark'
      ? 'manga-caption--dark'
      : variant === 'blinding'
        ? 'manga-caption--blinding'
        : '';

  box.className = `manga-caption ${variantClass} ${className}`.trim();
  box.innerHTML = textHtml;
  return box;
}
