import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hatchCurtainSvg from '../assets/manga/ch3-hatch-curtain.svg?raw';
import fracturedPanelsSvg from '../assets/manga/ch6-fractured-panels.svg?raw';
import debrisShardsSvg from '../assets/manga/ch6-debris-shards.svg?raw';
import { bindCaptionParallax, createCaptionElement } from '../engine/captionSystem.js';
import { playImpactSfx } from '../engine/sfxEngine.js';
import { scrollTo, setScrollWeight } from '../engine/scrollEngine.js';

function extractDebrisLayerSvg(rawSvg, layerId) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const layer = doc.getElementById(layerId);
  const inner = layer ? layer.outerHTML : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}

export function mountChapter6(sectionEl) {
  const debrisBgSvg = extractDebrisLayerSvg(debrisShardsSvg, 'debris-bg');
  const debrisMidSvg = extractDebrisLayerSvg(debrisShardsSvg, 'debris-mid');
  const debrisFgSvg = extractDebrisLayerSvg(debrisShardsSvg, 'debris-fg');

  sectionEl.innerHTML = `
    <div class="chapter-stage ch6-stage">
      <!-- Beat 1: Fractured Panel Borders & Shattering Eden Pillars -->
      <div class="ch6-fracture-wrap" style="position:absolute;inset:0;z-index:var(--z-mid);pointer-events:none;opacity:0;">
        <div class="manga-art-slot" data-art-slot="ch6-fractured-panels">
          ${fracturedPanelsSvg}
        </div>
      </div>

      <!-- Skewed Impact SFX ("CRACK!") Strictly Scoped to Beat 1 -->
      <div class="manga-sfx manga-sfx--crack ch6-sfx-crack" style="top:18vh;right:12vw;opacity:0;visibility:hidden;pointer-events:none;">
        CRACK!
      </div>

      <!-- Beat 2: Threefold Curse Triptych With Clean Raster Panels & Shifting Halftones -->
      <div class="ch6-triptych-wrap" style="position:absolute;inset:0;z-index:var(--z-subject);display:grid;place-items:center;padding:6vh 4vw;pointer-events:none;opacity:0;">
        <!-- Undulating Vertical Ink-Striation Moire Backdrop -->
        <svg viewBox="0 0 1440 760" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.42;pointer-events:none;">
          <rect x="0" y="0" width="1440" height="760" fill="url(#hatch-vertical-light)" />
          <path
            d="M 0 120 Q 360 70 720 120 T 1440 120 M 0 380 Q 360 330 720 380 T 1440 380 M 0 640 Q 360 590 720 640 T 1440 640"
            fill="none"
            stroke="#A30B10"
            stroke-width="1.6"
            opacity="0.45"
          />
        </svg>

        <div class="ch6-triptych-grid" style="position:relative;z-index:2;">
          <!-- Panel I: Serpent (Warm Dust-Ochre Parchment Base) -->
          <div class="ch6-curse-card" style="background-color:#DDD2B8;">
            <img
              src="${import.meta.env.BASE_URL}art/ch6-curse-serpent.webp"
              alt="The Serpent cursed to crawl upon its belly in dust"
              loading="lazy"
              decoding="async"
              style="width:100%;height:100%;object-fit:cover;transform:scale(1.12);mix-blend-mode:multiply;filter:contrast(1.08);display:block;"
            />
            <svg viewBox="0 0 300 400" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;">
              <rect width="300" height="400" fill="url(#halftone-curse)" opacity="0.24" />
            </svg>
          </div>

          <!-- Panel II: Eve (Muted Sorrow-Crimson Parchment Base) -->
          <div class="ch6-curse-card" style="background-color:#DFB4B4;">
            <img
              src="${import.meta.env.BASE_URL}art/ch6-curse-eve.webp"
              alt="Eve in sorrow under descending rain"
              loading="lazy"
              decoding="async"
              style="width:100%;height:100%;object-fit:cover;transform:scale(1.12);mix-blend-mode:multiply;filter:contrast(1.08);display:block;"
            />
            <svg viewBox="0 0 300 400" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;">
              <rect width="300" height="400" fill="url(#halftone-curse)" opacity="0.28" />
            </svg>
          </div>

          <!-- Panel III: Adam (Bruised Ash-Slate Parchment Base) -->
          <div class="ch6-curse-card" style="background-color:#D2CFC8;">
            <img
              src="${import.meta.env.BASE_URL}art/ch6-curse-adam.webp"
              alt="Adam amidst thorns and thistles on cracked earth"
              loading="lazy"
              decoding="async"
              style="width:100%;height:100%;object-fit:cover;transform:scale(1.12);mix-blend-mode:multiply;filter:contrast(1.08);display:block;"
            />
            <svg viewBox="0 0 300 400" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;">
              <rect width="300" height="400" fill="url(#halftone-curse)" opacity="0.28" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Beat 3: Blood-Crimson-to-Void Backdrop + 3-Plane Debris Over Monumental Title -->
      <div class="ch6-fall-backdrop"></div>

      <div class="ch6-debris-layer--bg" style="position:absolute;inset:-8%;z-index:5;pointer-events:none;opacity:0;will-change:transform;">
        <div class="manga-art-slot" data-art-slot="ch6-debris-bg">${debrisBgSvg}</div>
      </div>

      <div class="ch6-fall-title-wrap" style="opacity:0;">
        <h2 class="display-woodcut ch6-fall-title">THE FALL</h2>
        <p class="display-subtitle ch6-fall-subtitle">CAST OUT OF EDEN</p>
      </div>

      <div class="ch6-debris-layer--mid" style="position:absolute;inset:-8%;z-index:10;pointer-events:none;opacity:0;will-change:transform;">
        <div class="manga-art-slot" data-art-slot="ch6-debris-mid">${debrisMidSvg}</div>
      </div>

      <div class="ch6-debris-layer--fg" style="position:absolute;inset:-10%;z-index:25;pointer-events:none;opacity:0;will-change:transform;">
        <div class="manga-art-slot" data-art-slot="ch6-debris-fg">${debrisFgSvg}</div>
      </div>

      <!-- Beat 4: Final Stark Exile Panel — Widescreen Panorama Cast Out Into a Barren World -->
      <div
        class="ch6-exile-frame"
        style="position:absolute;inset:0;display:grid;place-items:center;padding:8vh 4vw;z-index:var(--z-bleed);opacity:0;pointer-events:none;"
      >
        <div
          class="ch6-exile-panel"
          style="position:relative;width:min(92vw, 1280px);aspect-ratio:16 / 9;max-height:76vh;border:4px solid #070707;outline:1.5px solid rgba(242,239,233,0.45);overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.85);background-color:#F2EFE9;"
        >
          <img
            src="${import.meta.env.BASE_URL}art/ch6-exile-figures.webp"
            alt="Adam and Eve cast out from the Eden gate guarded by the flaming sword"
            class="ch6-exile-img"
            loading="lazy"
            decoding="async"
            style="width:100%;height:100%;object-fit:cover;display:block;will-change:transform;"
          />
          <!-- Subtle crimson radial glow over the flaming sword center -->
          <div
            style="position:absolute;inset:0;background:radial-gradient(circle at 50% 42%, rgba(201,13,18,0.28), transparent 42%);mix-blend-mode:multiply;pointer-events:none;"
          ></div>
          <div class="ch6-exile-cta" style="position:absolute;bottom:24px;right:24px;z-index:35;pointer-events:none;">
            <button type="button" class="ch6-return-btn">RETURN TO CHAPTER I</button>
          </div>
        </div>
      </div>

      <!-- Top-Down Aggressive Ink-Hatch Collapse Curtain -->
      <div class="ch6-collapse-curtain" style="position:absolute;inset:0;z-index:var(--z-curtain);pointer-events:none;">
        <div class="manga-art-slot" data-art-slot="ch6-collapse-curtain">
          ${hatchCurtainSvg}
        </div>
      </div>

      <!-- Tightening Ink Vignette & Heavy Encroaching Letterbox Bars -->
      <div class="ch6-vignette"></div>
      <div class="ch6-letterbox-top"></div>
      <div class="ch6-letterbox-bot"></div>
    </div>
  `;

  const stage = sectionEl.querySelector('.ch6-stage');
  const vignette = sectionEl.querySelector('.ch6-vignette');
  const lbTop = sectionEl.querySelector('.ch6-letterbox-top');
  const lbBot = sectionEl.querySelector('.ch6-letterbox-bot');

  const collapseCurtain = sectionEl.querySelector('.ch6-collapse-curtain');
  const collapseTopBars = collapseCurtain.querySelectorAll('#hatch-top-group rect, #hatch-top-group line');
  const collapseBotBars = collapseCurtain.querySelectorAll('#hatch-bot-group rect');

  const fractureWrap = sectionEl.querySelector('.ch6-fracture-wrap');
  const fractureLeft = sectionEl.querySelector('#fracture-left');
  const fractureRight = sectionEl.querySelector('#fracture-right');
  const crackPaths = Array.from(sectionEl.querySelectorAll('#panel-crack-path path'));
  const sfxCrack = sectionEl.querySelector('.ch6-sfx-crack');

  const triptychWrap = sectionEl.querySelector('.ch6-triptych-wrap');

  const fallBackdrop = sectionEl.querySelector('.ch6-fall-backdrop');
  const fallTitleWrap = sectionEl.querySelector('.ch6-fall-title-wrap');
  const debrisBg = sectionEl.querySelector('.ch6-debris-layer--bg');
  const debrisMid = sectionEl.querySelector('.ch6-debris-layer--mid');
  const debrisFg = sectionEl.querySelector('.ch6-debris-layer--fg');

  const exileFrame = sectionEl.querySelector('.ch6-exile-frame');
  const exileImg = sectionEl.querySelector('.ch6-exile-img');
  const exileCta = sectionEl.querySelector('.ch6-exile-cta');
  const returnBtn = sectionEl.querySelector('.ch6-return-btn');

  // Curse Captions (z-index: var(--z-caption) = 30 > triptych)
  const capSerpent = createCaptionElement('UPON YOUR BELLY YOU SHALL GO.', {
    variant: 'dark',
    className: 'ch6-cap-serpent'
  });
  capSerpent.style.bottom = '13vh';
  capSerpent.style.left = '7vw';
  capSerpent.style.opacity = '0';

  const capEve = createCaptionElement('IN PAIN YOU SHALL BRING FORTH CHILDREN.', {
    variant: 'dark',
    className: 'ch6-cap-eve'
  });
  capEve.style.top = '13vh';
  capEve.style.left = '38vw';
  capEve.style.opacity = '0';

  const capAdam = createCaptionElement('CURSED IS THE GROUND BECAUSE OF YOU.', {
    variant: 'dark',
    className: 'ch6-cap-adam'
  });
  capAdam.style.bottom = '13vh';
  capAdam.style.right = '7vw';
  capAdam.style.opacity = '0';

  const capExile = createCaptionElement('HE DROVE OUT THE MAN.', {
    variant: 'dark',
    className: 'ch6-cap-exile'
  });
  capExile.style.bottom = '13vh';
  capExile.style.left = '7vw';
  capExile.style.opacity = '0';

  stage.appendChild(capSerpent);
  stage.appendChild(capEve);
  stage.appendChild(capAdam);
  stage.appendChild(capExile);

  crackPaths.forEach((p) => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
  });

  gsap.set(collapseTopBars, { scaleY: 0, transformOrigin: '50% 0%' });
  gsap.set(collapseBotBars, { scaleY: 0, transformOrigin: '50% 100%' });

  returnBtn.addEventListener('click', () => {
    setScrollWeight({ lerp: 0.075, wheelMultiplier: 0.9 });
    scrollTo(0, { duration: 1.9 });
  });

  const halftoneCurse = document.getElementById('halftone-curse');
  if (halftoneCurse) {
    ScrollTrigger.create({
      trigger: sectionEl,
      start: '24% top',
      end: '58% bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        const angle = 15 + self.progress * 52;
        const sc = 1 + self.progress * 0.4;
        halftoneCurse.setAttribute(
          'patternTransform',
          `rotate(${angle.toFixed(2)}) scale(${sc.toFixed(3)})`
        );
      }
    });
  }

  let crackFired = false;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        // Confine CRACK! strictly to Beat 1 (0% - 22%) and restore cleanly on reverse scroll
        if (p >= 0.13 && p < 0.21) {
          if (!crackFired) {
            crackFired = true;
            gsap.set(sfxCrack, { autoAlpha: 1 });
            playImpactSfx(sfxCrack, {
              startScale: 1.8,
              rotation: -5,
              ease: 'back.out(1.6)',
              duration: 0.3,
              shakeTarget: stage,
              shakeIntensity: 5,
              shakeDurationMs: 100,
              horizontalOnly: true
            });
          }
        } else {
          if (crackFired) {
            crackFired = false;
            gsap.killTweensOf(sfxCrack);
          }
          gsap.set(sfxCrack, { autoAlpha: 0 });
        }

        exileCta.style.pointerEvents = p >= 0.84 ? 'auto' : 'none';
      }
    }
  });

  // Global Ch.6 oppressive vignette tightening (85% -> 42%) & encroaching 7vh letterbox bars
  tl.fromTo(
    vignette,
    { '--vignette-inner': '85%' },
    { '--vignette-inner': '42%', ease: 'none', duration: 0.9 },
    0.05
  )
    .to(lbTop, { y: '0%', ease: 'power1.out', duration: 0.22 }, 0.04)
    .to(lbBot, { y: '0%', ease: 'power1.out', duration: 0.22 }, 0.04);

  // 1. Crushing Ink-Hatch Collapse & Cracked Panel Borders (0% - 24%)
  tl.to(
    collapseTopBars,
    { scaleY: 1, stagger: { each: 0.001, from: 'edges' }, ease: 'power2.in', duration: 0.08 },
    0
  )
    .to(
      collapseBotBars,
      { scaleY: 1, stagger: { each: 0.001, from: 'center' }, ease: 'power2.in', duration: 0.08 },
      0.01
    )
    .to(fractureWrap, { opacity: 1, duration: 0.04 }, 0.07)
    .to(collapseCurtain, { opacity: 0, duration: 0.06 }, 0.09)
    .to(fractureLeft, { rotation: -11, xPercent: -4, ease: 'power2.in', duration: 0.14 }, 0.10)
    .to(fractureRight, { rotation: 13, xPercent: 4, ease: 'power2.in', duration: 0.14 }, 0.10)
    .to(crackPaths, { strokeDashoffset: 0, stagger: 0.015, ease: 'none', duration: 0.12 }, 0.09)
    .to(fractureWrap, { autoAlpha: 0, duration: 0.04 }, 0.21);

  // 2. Threefold Curse Triptych (24% - 56%)
  tl.to(triptychWrap, { opacity: 1, duration: 0.07 }, 0.24)
    .fromTo(triptychWrap, { scale: 0.97 }, { scale: 1.03, ease: 'none', duration: 0.30 }, 0.24)
    .to(capSerpent, { opacity: 1, duration: 0.05 }, 0.27)
    .to(capEve, { opacity: 1, duration: 0.05 }, 0.32)
    .to(capAdam, { opacity: 1, duration: 0.05 }, 0.37);

  bindCaptionParallax(capSerpent, { timeline: tl, speed: 1.2, position: 0.27, duration: 0.27 });
  bindCaptionParallax(capEve, { timeline: tl, speed: 1.26, position: 0.31, duration: 0.23 });
  bindCaptionParallax(capAdam, { timeline: tl, speed: 1.32, position: 0.35, duration: 0.19 });

  tl.to([triptychWrap, capSerpent, capEve, capAdam], { opacity: 0, duration: 0.06 }, 0.53);

  // 3. 3-Plane Floating Debris Over Monumental Title ("THE FALL") (54% - 82%)
  tl.to(fallBackdrop, { opacity: 1, duration: 0.07 }, 0.54)
    .to([debrisBg, fallTitleWrap, debrisMid, debrisFg], { opacity: 1, duration: 0.06 }, 0.55)
    .fromTo(
      fallTitleWrap,
      { scale: 1.18, yPercent: 6 },
      { scale: 0.96, yPercent: -6, ease: 'power1.out', duration: 0.24 },
      0.55
    )
    .fromTo(
      debrisBg,
      { yPercent: 8, rotation: 3 },
      { yPercent: -12, rotation: -5, ease: 'none', duration: 0.26 },
      0.55
    )
    .fromTo(
      debrisMid,
      { yPercent: 22, xPercent: -3 },
      { yPercent: -24, xPercent: 3, ease: 'none', duration: 0.26 },
      0.55
    )
    .fromTo(
      debrisFg,
      { yPercent: 42, scale: 0.94 },
      { yPercent: -48, scale: 1.12, ease: 'none', duration: 0.26 },
      0.55
    )
    .to([fallBackdrop, debrisBg, fallTitleWrap, debrisMid, debrisFg], { opacity: 0, duration: 0.07 }, 0.79);

  // 4. Final Stark Exile Panel — Slow Heavy Camera Pullback (scale: 1.10 -> 1.0) (79% - 100%)
  tl.to(exileFrame, { opacity: 1, duration: 0.08 }, 0.79)
    .fromTo(
      exileImg,
      { scale: 1.10, transformOrigin: '50% 45%' },
      { scale: 1.0, ease: 'none', duration: 0.21 },
      0.79
    )
    .to(capExile, { opacity: 1, duration: 0.06 }, 0.83);

  bindCaptionParallax(capExile, { timeline: tl, speed: 1.22, position: 0.83, duration: 0.17 });
}
