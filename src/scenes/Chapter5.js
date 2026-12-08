import gsap from 'gsap';
import divineRaysSvg from '../assets/manga/ch5-divine-rays.svg?raw';
import { bindCaptionParallax } from '../engine/captionSystem.js';

export function mountChapter5(sectionEl) {
  sectionEl.innerHTML = `
    <div class="chapter-stage ch5-stage">
      <!-- Central Exposure Layer: Adam & Eve Crouching Among Leaves Under Overhead Light -->
      <div
        class="ch5-figures-wrap"
        style="
          position:absolute;
          inset:0;
          z-index:var(--z-subject);
          display:flex;
          align-items:flex-end;
          justify-content:center;
          padding-bottom:8vh;
          pointer-events:none;
          mix-blend-mode:multiply;
          will-change:transform;
        "
      >
        <img
          src="${import.meta.env.BASE_URL}art/ch5-hiding-figures.webp"
          alt="Adam and Eve hiding behind fig leaves under divine rays"
          class="ch5-hiding-img"
          loading="lazy"
          decoding="async"
          style="width:min(74vw, 900px);height:auto;max-height:70vh;aspect-ratio:4 / 3;object-fit:contain;filter:contrast(1.1);display:block;will-change:transform;"
        />
      </div>

      <!-- Soft Translucent Volumetric White Divine Light Shafts (blur: 8px, screen) -->
      <div class="ch5-rays-wrap" style="opacity: 0;">
        <div class="manga-art-slot" data-art-slot="ch5-divine-rays">
          ${divineRaysSvg}
        </div>
      </div>

      <!-- High-Key Light Exposure Reveal Vignette (Dark Ink Periphery Expanding to Pure White) -->
      <div class="ch5-exposure-vignette"></div>

      <!-- Terrified Eyes Horizontal B&W Letterbox Cut-In (1.45x) -->
      <div class="eye-strip-panel ch5-eye-strip" style="left: 0; right: 0; margin: 0 auto; top: 40vh; width: 54vw; height: 20vh; border-color: #0A0A0A; outline-color: #FFFFFF; opacity: 0;">
        <img
          src="${import.meta.env.BASE_URL}art/ch5-terrified-eyes.webp"
          alt="Adam and Eve terrified eyes"
          loading="lazy"
          decoding="async"
          style="width:100%;height:100%;object-fit:cover;transform:scale(1.05);display:block;"
        />
      </div>

      <!-- Booming Monumental Echo Typography Elevated Above Their Heads ("WHERE ARE YOU?") -->
      <div class="ch5-echo-stack" aria-label="Where Are You?">
        <div class="ch5-echo-text ch5-echo-wave ch5-echo-wave-1" style="opacity: 0;">WHERE ARE YOU?</div>
        <div class="ch5-echo-text ch5-echo-wave ch5-echo-wave-2" style="opacity: 0;">WHERE ARE YOU?</div>
        <div class="ch5-echo-text ch5-echo-primary" style="opacity: 0;">WHERE ARE YOU?</div>
      </div>

      <!-- Blinding White Overexposure Flash -->
      <div class="ch5-bloom-flash"></div>

      <!-- Stark Anchored Narration Box (bottom: 6vh, right: 4vw, z-index: 35) -->
      <div
        class="manga-caption ch5-fear-caption"
        style="
          position:absolute;
          bottom:6vh;
          right:4vw;
          z-index:35;
          background-color:#FFFFFF;
          color:#0D0D0D;
          border:1.5px solid #0D0D0D;
          box-shadow:3px 3px 0 rgba(13, 13, 13, 0.22);
          opacity:0;
        "
      >
        &ldquo;I HEARD THE SOUND OF YOU IN THE GARDEN... AND I WAS AFRAID, BECAUSE I WAS NAKED; AND I HID MYSELF.&rdquo;
      </div>
    </div>
  `;

  const bloomFlash = sectionEl.querySelector('.ch5-bloom-flash');
  const exposureVignette = sectionEl.querySelector('.ch5-exposure-vignette');
  const raysWrap = sectionEl.querySelector('.ch5-rays-wrap');
  const rays = [1, 2, 3, 4, 5].map((n) => sectionEl.querySelector(`#god-ray-${n}`)).filter(Boolean);

  const figuresWrap = sectionEl.querySelector('.ch5-figures-wrap');
  const hidingImg = sectionEl.querySelector('.ch5-hiding-img');
  const eyeStrip = sectionEl.querySelector('.ch5-eye-strip');

  const echoPrimary = sectionEl.querySelector('.ch5-echo-primary');
  const echoWave1 = sectionEl.querySelector('.ch5-echo-wave-1');
  const echoWave2 = sectionEl.querySelector('.ch5-echo-wave-2');
  const capFear = sectionEl.querySelector('.ch5-fear-caption');

  // Subtle trembling animation on hiding figures
  const trembleTween = gsap.to(hidingImg, {
    x: 1.2,
    duration: 0.08,
    repeat: -1,
    yoyo: true,
    ease: 'none'
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.55,
      onUpdate: (self) => {
        const p = self.progress;
        const intensity = p > 0.25 && p < 0.85 ? 1 + (p - 0.25) * 1.4 : 0.7;
        trembleTween.timeScale(intensity);
      }
    }
  });

  // 1. Overexposure Flash, Dark Ink Vignette Opening Outward to Pure White & Volumetric Rays
  tl.fromTo(
    bloomFlash,
    { opacity: 0 },
    { opacity: 0.92, duration: 0.08, ease: 'power2.out' },
    0
  )
    .to(bloomFlash, { opacity: 0.14, duration: 0.16, ease: 'power2.inOut' }, 0.08)
    .fromTo(
      exposureVignette,
      { scale: 1, opacity: 1, transformOrigin: '50% 45%' },
      { scale: 1.85, opacity: 0, ease: 'power2.out', duration: 0.45 },
      0.04
    )
    .to(raysWrap, { opacity: 1, duration: 0.08 }, 0.05)
    .fromTo(
      raysWrap,
      { yPercent: -6 },
      { yPercent: 10, ease: 'none', duration: 0.85 },
      0.05
    );

  const rayAngles = [-22, -11, 0, 11, 22];
  rays.forEach((rayEl, idx) => {
    tl.fromTo(
      rayEl,
      { scaleY: 0.2, opacity: 0.35, rotation: rayAngles[idx] * 0.45 },
      {
        scaleY: 1.35,
        opacity: 1,
        rotation: rayAngles[idx],
        ease: 'power1.out',
        duration: 0.42
      },
      0.04 + idx * 0.02
    );
  });

  // 2. Subtle Slow Zoom-In (scale: 0.96 -> 1.06) on Hiding Figures
  tl.fromTo(
    figuresWrap,
    { scale: 0.96, transformOrigin: '50% 65%' },
    { scale: 1.06, ease: 'none', duration: 0.80 },
    0.10
  );

  // Terrified Eyes Letterbox Cut-In sweeping rapidly upward (1.45x)
  tl.to(eyeStrip, { opacity: 1, duration: 0.06 }, 0.40)
    .fromTo(
      eyeStrip,
      { y: '34vh', scale: 0.96 },
      { y: '-38vh', scale: 1.04, ease: 'none', duration: 0.32 },
      0.40
    )
    .to(eyeStrip, { opacity: 0, duration: 0.06 }, 0.70);

  // 3. Booming Monumental Echo Typography Elevated Above Heads ("WHERE ARE YOU?")
  tl.to(echoPrimary, { opacity: 1, duration: 0.06 }, 0.66)
    .fromTo(
      echoPrimary,
      { yPercent: -35, scale: 1.36, letterSpacing: '0.20em' },
      { yPercent: 0, scale: 1.0, letterSpacing: '0.04em', ease: 'power3.out', duration: 0.28 },
      0.66
    );

  tl.fromTo(
    echoWave1,
    { opacity: 0.45, yPercent: -18, scale: 1.0 },
    { opacity: 0.08, yPercent: -44, scale: 1.24, ease: 'none', duration: 0.30 },
    0.68
  ).fromTo(
    echoWave2,
    { opacity: 0.45, yPercent: 10, scale: 1.0 },
    { opacity: 0.08, yPercent: 40, scale: 1.24, ease: 'none', duration: 0.30 },
    0.68
  );

  // Narration box at bottom: 6vh, right: 4vw
  tl.to(capFear, { opacity: 1, duration: 0.08 }, 0.72);
  bindCaptionParallax(capFear, { timeline: tl, speed: 1.25, position: 0.70, duration: 0.30 });
}
