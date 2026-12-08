import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const DEFAULT_WEIGHT = {
  lerp: 0.075,
  wheelMultiplier: 0.9
};

let lenisInstance = null;
let tickerCallback = null;

/**
 * Initialize Lenis smooth inertial scrolling and bind it cleanly to GSAP ScrollTrigger.
 * @returns {Lenis}
 */
export function initScrollEngine() {
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    lerp: DEFAULT_WEIGHT.lerp,
    wheelMultiplier: DEFAULT_WEIGHT.wheelMultiplier,
    smoothWheel: true,
    touchMultiplier: 1.4
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  tickerCallback = (time) => {
    lenisInstance.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

/**
 * Mutates Lenis scroll physics in-place without recreating the instance,
 * keeping all ScrollTrigger pins and scrub timelines synchronized.
 * @param {{ lerp?: number, wheelMultiplier?: number }} weight
 */
export function setScrollWeight({ lerp, wheelMultiplier } = {}) {
  if (!lenisInstance) return;

  if (typeof lerp === 'number') {
    lenisInstance.options.lerp = lerp;
  }
  if (typeof wheelMultiplier === 'number') {
    lenisInstance.options.wheelMultiplier = wheelMultiplier;
    if (lenisInstance.virtualScroll?.options) {
      lenisInstance.virtualScroll.options.wheelMultiplier = wheelMultiplier;
    }
  }
}

/**
 * Smoothly scroll to a target selector, element, or Y offset via Lenis.
 * @param {string|number|HTMLElement} target
 * @param {object} [options]
 */
export function scrollTo(target, options = {}) {
  if (!lenisInstance) return;
  lenisInstance.scrollTo(target, {
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    ...options
  });
}

export function getLenis() {
  return lenisInstance;
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
