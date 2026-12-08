import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollTo, setScrollWeight } from './scrollEngine.js';

const CHAPTER_WEIGHTS = {
  1: { lerp: 0.075, wheelMultiplier: 0.9 },
  2: { lerp: 0.075, wheelMultiplier: 0.9 },
  3: { lerp: 0.075, wheelMultiplier: 0.9 },
  4: { lerp: 0.075, wheelMultiplier: 0.9 },
  5: { lerp: 0.06, wheelMultiplier: 0.85 },
  6: { lerp: 0.045, wheelMultiplier: 0.68 }
};

/**
 * Initializes the adaptive minimal HUD:
 * - Auto-inverts theme polarity (light | dark | crimson | blinding) per chapter
 * - Updates active chapter Roman numeral + title
 * - Tracks global scroll progress hairline
 * - Adjusts Lenis scroll weight dynamically across chapters
 */
export function initHudController() {
  const hud = document.getElementById('manga-hud');
  const chapterLabel = document.getElementById('hud-chapter-label');
  const progressFill = document.getElementById('hud-progress-fill');
  const emblemBtn = document.getElementById('hud-emblem-btn');
  const dots = Array.from(document.querySelectorAll('.hud-dot'));
  const chapters = Array.from(document.querySelectorAll('.manga-chapter'));

  if (!hud || !chapterLabel || !progressFill || chapters.length === 0) return;

  const activateChapter = (chapterEl, isBack = false) => {
    const num = Number(chapterEl.dataset.chapter || 1);
    const roman = chapterEl.dataset.roman || 'I';
    const title = chapterEl.dataset.title || 'ADAM';
    let theme = chapterEl.dataset.theme || 'dark';
    if (num === 1 && isBack) {
      theme = 'light';
    }

    hud.setAttribute('data-theme', theme);
    chapterLabel.textContent = `${roman} · ${title}`;

    dots.forEach((dot) => {
      const targetId = dot.dataset.target;
      dot.classList.toggle('is-active', targetId === chapterEl.id);
    });

    const weight = CHAPTER_WEIGHTS[num] || CHAPTER_WEIGHTS[1];
    setScrollWeight(weight);
  };

  chapters.forEach((chapterEl) => {
    ScrollTrigger.create({
      trigger: chapterEl,
      start: 'top 45%',
      end: 'bottom 45%',
      onEnter: () => activateChapter(chapterEl, false),
      onEnterBack: () => activateChapter(chapterEl, true)
    });
  });

  // Global scroll progress hairline
  ScrollTrigger.create({
    trigger: '#manga-root',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      gsap.set(progressFill, { scaleX: self.progress });
    }
  });

  // Emblem click returns cleanly to Chapter I with fluid weight reset
  if (emblemBtn) {
    emblemBtn.addEventListener('click', (e) => {
      e.preventDefault();
      setScrollWeight(CHAPTER_WEIGHTS[1]);
      scrollTo(0, { duration: 1.5 });
    });
  }

  // Chapter navigation pips
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const targetId = dot.dataset.target;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      const num = Number(targetEl.dataset.chapter || 1);
      setScrollWeight(CHAPTER_WEIGHTS[num] || CHAPTER_WEIGHTS[1]);
      scrollTo(targetEl, { duration: 1.35 });
    });
  });

  // Initialize state with Chapter 1
  activateChapter(chapters[0]);
}

export function setHudTheme(theme) {
  const hud = document.getElementById('manga-hud');
  if (hud && theme) {
    hud.setAttribute('data-theme', theme);
  }
}
