import './styles/tokens.css';
import './styles/layout.css';
import './styles/effects.css';

import sharedDefsRaw from './assets/manga/shared-defs.svg?raw';
import { initScrollEngine, refreshScroll } from './engine/scrollEngine.js';
import { initHudController } from './engine/hudController.js';
import { mountChapter1 } from './scenes/Chapter1.js';
import { mountChapter2 } from './scenes/Chapter2.js';
import { mountChapter3 } from './scenes/Chapter3.js';
import { mountChapter4 } from './scenes/Chapter4.js';
import { mountChapter5 } from './scenes/Chapter5.js';
import { mountChapter6 } from './scenes/Chapter6.js';

function mountSharedSvgDefs() {
  const host = document.getElementById('svg-shared-defs');
  if (host) {
    host.innerHTML = sharedDefsRaw;
  }
}

async function bootstrap() {
  mountSharedSvgDefs();
  initScrollEngine();

  const chapters = [
    ['chapter-1', mountChapter1],
    ['chapter-2', mountChapter2],
    ['chapter-3', mountChapter3],
    ['chapter-4', mountChapter4],
    ['chapter-5', mountChapter5],
    ['chapter-6', mountChapter6]
  ];

  chapters.forEach(([id, mountFn]) => {
    const el = document.getElementById(id);
    if (el) mountFn(el);
  });

  initHudController();

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }
  refreshScroll();
}

bootstrap();
