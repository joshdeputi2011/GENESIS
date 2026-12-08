import gsap from 'gsap';
import cloudsSvg from '../assets/manga/ch1-ink-clouds.svg?raw';
import adamAwakeningSvg from '../assets/manga/ch1-adam-awakening.svg?raw';
import { setHudTheme } from '../engine/hudController.js';

function extractSvgGroups(rawSvg, groupIds) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const inner = groupIds
    .map((id) => doc.getElementById(id)?.outerHTML || '')
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}

export function mountChapter1(sectionEl) {
  const decorativeSvg = extractSvgGroups(adamAwakeningSvg, [
    'ch1-bg-eden',
    'ch1-mid-dust',
    'ch1-fg-reeds'
  ]);

  sectionEl.innerHTML = `
    <div class="chapter-stage ch1-stage">
      <!-- Awakening Parchment Scene (hidden until black sky/clouds start parting on scroll) -->
      <div class="ch1-awakening-scene" style="position:absolute;inset:0;z-index:1;opacity:0;">
        <!-- Radiant Warm Parchment Sky (#EAE3D2) -->
        <div class="ch1-sky"></div>

        <!-- Decorative SVG Layer (Gold Halo, Horizon Curves & Subtle Corner Framing) Strictly z-index: 1 -->
        <div class="ch1-parallax-plane" style="z-index: 1;">
          <div class="manga-art-slot" data-art-slot="ch1-decorative-backdrop">
            ${decorativeSvg}
          </div>
        </div>

        <!-- Beat 3: Full-Body Awakened Adam Centered in Front of Gold Halo (z-index: 4), Seamless Elliptical Fade -->
        <div
          class="ch1-adam-layer"
          style="
            position:absolute;
            inset:0;
            z-index:4;
            display:grid;
            place-items:center;
            pointer-events:none;
            mix-blend-mode:multiply;
            will-change:transform;
          "
        >
          <img
            src="${import.meta.env.BASE_URL}art/ch1-adam.webp"
            alt="Adam rising from the dust of Eden"
            class="ch1-adam-img"
            fetchpriority="high"
            decoding="async"
            style="
              height:clamp(64vh, 84vh, 88vh);
              width:auto;
              max-width:90vw;
              object-fit:contain;
              filter:contrast(1.08);
              display:block;
              mask-image:radial-gradient(ellipse 46% 48% at 50% 50%, #000 68%, transparent 100%);
              -webkit-mask-image:radial-gradient(ellipse 46% 48% at 50% 50%, #000 68%, transparent 100%);
            "
          />
        </div>

        <!-- Beat 1 & Beat 2 Left Column: Top-to-Bottom Reading Order with 24px+ Breathing Room (z-index: 5-6) -->
        <div class="ch1-left-column">
          <!-- Beat 1 (Upper-Left): Hand-in-Dust Panel + Caption 14px Below -->
          <div class="ch1-beat-panel-group ch1-beat-hand" style="opacity: 0;">
            <div class="ch1-framed-panel">
              <img
                src="${import.meta.env.BASE_URL}art/ch1-hand.webp"
                alt="Hand touching the grass and dust of Eden"
                fetchpriority="high"
                decoding="async"
                style="width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;display:block;"
              />
            </div>
            <div class="manga-caption ch1-inline-caption ch1-cap-hand">
              THEN THE LORD GOD FORMED THE MAN OF DUST FROM THE GROUND...
            </div>
          </div>

          <!-- Beat 2 (Lower-Left): Breath-of-Life Portrait Panel + Caption 14px Below + "...HAAH" Right Margin >= 20px -->
          <div class="ch1-beat-panel-group ch1-beat-breath" style="opacity: 0;">
            <div style="position:relative;">
              <div class="ch1-framed-panel">
                <img
                  src="${import.meta.env.BASE_URL}art/ch1-breath.webp"
                  alt="Adam inhaling the breath of life"
                  fetchpriority="high"
                  decoding="async"
                  style="width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;display:block;"
                />
              </div>
              <div
                class="manga-sfx manga-sfx--breath ch1-sfx-haah ch1-sfx-haah-anchored"
                style="opacity: 0; color: #181512; -webkit-text-stroke: 1px #F7F4EC;"
              >
                ...HAAH
              </div>
            </div>
            <div class="manga-caption ch1-inline-caption ch1-cap-breath">
              ...AND BREATHED INTO HIS NOSTRILS THE BREATH OF LIFE.
            </div>
          </div>
        </div>
      </div>

      <!-- Opening Full-100vh Pitch-Black Sky Behind Clouds -->
      <div class="ch1-void-cover">
        <div class="ch1-title-lockup">
          <h1 class="display-woodcut ch1-title-main">GENESIS</h1>
          <p class="display-subtitle ch1-title-sub">I · THE AWAKENING</p>
        </div>
      </div>

      <!-- Billowing Cumulus Ink Clouds With Transparent Sky Valleys Above -->
      <div class="ch1-clouds-layer">
        <div class="manga-art-slot" data-art-slot="ch1-ink-clouds" style="overflow:visible;">
          ${cloudsSvg}
        </div>
      </div>
    </div>
  `;

  const awakeningScene = sectionEl.querySelector('.ch1-awakening-scene');
  const voidCover = sectionEl.querySelector('.ch1-void-cover');
  const titleLockup = sectionEl.querySelector('.ch1-title-lockup');
  const cloudsLayer = sectionEl.querySelector('.ch1-clouds-layer');
  const cloudLeft = sectionEl.querySelector('#cloud-ridge-left');
  const cloudRight = sectionEl.querySelector('#cloud-ridge-right');

  const bgEden = sectionEl.querySelector('#ch1-bg-eden');
  const midDust = sectionEl.querySelector('#ch1-mid-dust');
  const adamLayer = sectionEl.querySelector('.ch1-adam-layer');
  const fgReeds = sectionEl.querySelector('#ch1-fg-reeds');

  const beatHand = sectionEl.querySelector('.ch1-beat-hand');
  const beatBreath = sectionEl.querySelector('.ch1-beat-breath');
  const capHand = sectionEl.querySelector('.ch1-cap-hand');
  const capBreath = sectionEl.querySelector('.ch1-cap-breath');
  const sfxHaah = sectionEl.querySelector('.ch1-sfx-haah');

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        // Switch HUD cleanly to #181512 ink once the pitch-black void dissolves into warm parchment
        setHudTheme(self.progress >= 0.22 ? 'light' : 'dark');
      }
    }
  });

  // 1. Opening Title & Ink-Cloud Parting Reveal (0% - 35%)
  tl.to(awakeningScene, { opacity: 1, ease: 'none', duration: 0.16 }, 0.08)
    .to(titleLockup, { yPercent: -34, autoAlpha: 0, ease: 'none', duration: 0.24 }, 0.04)
    .to(voidCover, { autoAlpha: 0, ease: 'none', duration: 0.22 }, 0.14)
    .to(cloudsLayer, { scale: 1.35, yPercent: -42, ease: 'none', duration: 0.36 }, 0)
    .to(cloudLeft, { xPercent: -18, ease: 'none', duration: 0.36 }, 0.02)
    .to(cloudRight, { xPercent: 18, ease: 'none', duration: 0.36 }, 0.02)
    .to(cloudsLayer, { autoAlpha: 0, ease: 'none', duration: 0.14 }, 0.28);

  // 2. Multi-Plane Parallax Stack (22% - 100%)
  tl.fromTo(bgEden, { yPercent: -4 }, { yPercent: 10, ease: 'none', duration: 0.78 }, 0.22)
    .fromTo(midDust, { yPercent: 4 }, { yPercent: -6, ease: 'none', duration: 0.78 }, 0.22)
    .fromTo(
      adamLayer,
      { yPercent: 7, scale: 0.96, transformOrigin: '50% 62%' },
      { yPercent: -6, scale: 1.04, ease: 'none', duration: 0.78 },
      0.22
    )
    .fromTo(
      fgReeds,
      { yPercent: 10 },
      { yPercent: -12, ease: 'none', duration: 0.78 },
      0.22
    );

  // 3. Left Column Reading Flow (Beat 1 Upper -> Beat 2 Lower) With Divergent Parallax & Guaranteed Clear Gaps
  tl.to(beatHand, { opacity: 1, duration: 0.08, ease: 'power1.out' }, 0.32)
    .fromTo(beatHand, { y: 12 }, { y: -12, ease: 'none', duration: 0.66 }, 0.32)
    .fromTo(capHand, { y: 8 }, { y: 0, ease: 'none', duration: 0.66 }, 0.32);

  tl.to(beatBreath, { opacity: 1, duration: 0.08, ease: 'power1.out' }, 0.42)
    .fromTo(beatBreath, { y: 20 }, { y: -10, ease: 'none', duration: 0.58 }, 0.42)
    .fromTo(capBreath, { y: 8 }, { y: 0, ease: 'none', duration: 0.58 }, 0.42);

  // 4. "...HAAH" SFX Pop-In Outside Breath Panel Right Margin (>= 24px clear)
  tl.fromTo(
    sfxHaah,
    { opacity: 0, letterSpacing: '0.08em', scale: 0.94, rotation: -4 },
    { opacity: 0.96, letterSpacing: '0.24em', scale: 1, rotation: -4, ease: 'power2.out', duration: 0.16 },
    0.48
  );
}
