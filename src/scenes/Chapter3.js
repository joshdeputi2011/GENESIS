import gsap from 'gsap';
import hatchCurtainSvg from '../assets/manga/ch3-hatch-curtain.svg?raw';
import foliageLayersSvg from '../assets/manga/ch3-eden-foliage-layers.svg?raw';
import { bindCaptionParallax, createCaptionElement } from '../engine/captionSystem.js';

export function mountChapter3(sectionEl) {
  sectionEl.innerHTML = `
    <div class="chapter-stage ch3-stage">
      <!-- Pitch Ink Backdrop Revealed Once Striation Curtain Closes -->
      <div class="ch3-dark-canvas"></div>

      <!-- 3-Plane Darkened Botanical Colonnade -->
      <div class="ch3-foliage-layer" style="z-index: var(--z-mid); opacity: 0;">
        <div class="manga-art-slot" data-art-slot="ch3-eden-foliage-layers">
          ${foliageLayersSvg}
        </div>
      </div>

      <!-- Mid-Ground Coiled Serpent Raster Woodcut With Elliptical Dark Vignette Mask -->
      <div
        class="ch3-serpent-wrap"
        style="display:grid;place-items:center;opacity:0;"
      >
        <img
          src="${import.meta.env.BASE_URL}art/ch3-serpent-coil.webp"
          alt="Serpent coiled in darkened Eden foliage"
          class="ch3-serpent-img"
          loading="lazy"
          decoding="async"
          style="
            width:min(86vw, 1220px);
            aspect-ratio:16 / 9;
            object-fit:cover;
            display:block;
            filter:contrast(1.12) brightness(0.92);
            mask-image:radial-gradient(ellipse 76% 74% at 50% 50%, #000 58%, transparent 100%);
            -webkit-mask-image:radial-gradient(ellipse 76% 74% at 50% 50%, #000 58%, transparent 100%);
          "
        />
      </div>

      <!-- High-Velocity Horizontal Letterbox Serpent Eye-Strip Cut-In -->
      <div class="eye-strip-panel ch3-eye-strip" style="left: 0; right: 0; margin: 0 auto; top: 39vh; width: 56vw; height: 22vh; opacity: 0;">
        <img
          src="${import.meta.env.BASE_URL}art/ch3-serpent-eyes.webp"
          alt="Serpent scales and glowing slit eyes"
          class="ch3-eyes-img"
          loading="lazy"
          decoding="async"
          style="width:100%;height:100%;object-fit:cover;transform:scale(1.10);display:block;will-change:transform;"
        />
      </div>

      <!-- Sinuous Curved SVG textPath SFX ("HSSSSSS...") -->
      <svg class="ch3-sfx-curve-svg" viewBox="0 0 1440 360" style="position:absolute;left:0;right:0;bottom:8vh;width:100%;height:26vh;z-index:var(--z-sfx);pointer-events:none;overflow:visible;">
        <defs>
          <path id="ch3-whisper-curve" d="M 80 230 C 380 120, 690 290, 990 155 C 1180 75, 1320 140, 1410 190" />
        </defs>
        <text
          fill="#F2EFE9"
          stroke="#C90D12"
          stroke-width="2"
          paint-order="stroke"
          font-family="Anton, Impact, sans-serif"
          font-size="78"
          font-style="italic"
          letter-spacing="10"
          opacity="0"
          class="ch3-sfx-hiss"
        >
          <textPath href="#ch3-whisper-curve" startOffset="82%" id="ch3-hiss-textpath">
            HSSSSSS...
          </textPath>
        </text>
      </svg>

      <!-- Signature Vertical Ink-Hatch Striation Curtain (120+ Staggered Strokes) -->
      <div class="ch3-hatch-curtain">
        <div class="manga-art-slot" data-art-slot="ch3-hatch-curtain">
          ${hatchCurtainSvg}
        </div>
      </div>
    </div>
  `;

  const stage = sectionEl.querySelector('.ch3-stage');
  const darkCanvas = sectionEl.querySelector('.ch3-dark-canvas');
  const hatchCurtain = sectionEl.querySelector('.ch3-hatch-curtain');
  const topHatchBars = sectionEl.querySelectorAll('#hatch-top-group rect, #hatch-top-group line');
  const botHatchBars = sectionEl.querySelectorAll('#hatch-bot-group rect');

  const foliageWrap = sectionEl.querySelector('.ch3-foliage-layer');
  const foliageBg = sectionEl.querySelector('#foliage-bg-canopy');
  const foliageMid = sectionEl.querySelector('#foliage-mid-branches');
  const foliageFgLeft = sectionEl.querySelector('#foliage-fg-left');
  const foliageFgRight = sectionEl.querySelector('#foliage-fg-right');

  const serpentWrap = sectionEl.querySelector('.ch3-serpent-wrap');
  const eyeStrip = sectionEl.querySelector('.ch3-eye-strip');
  const eyesImg = sectionEl.querySelector('.ch3-eyes-img');

  const hissText = sectionEl.querySelector('.ch3-sfx-hiss');
  const hissTextPath = sectionEl.querySelector('#ch3-hiss-textpath');

  const capWhisper1 = createCaptionElement(
    '&ldquo;DID GOD ACTUALLY SAY, &lsquo;YOU SHALL NOT EAT OF ANY TREE IN THE GARDEN&rsquo;?&rdquo;',
    { variant: 'dark', className: 'ch3-cap-whisper-1' }
  );
  capWhisper1.style.top = '20vh';
  capWhisper1.style.left = 'var(--gutter)';
  capWhisper1.style.opacity = '0';

  const capWhisper2 = createCaptionElement(
    '&ldquo;YOU WILL NOT SURELY DIE... <em>YOUR EYES SHALL BE OPENED</em>.&rdquo;',
    { variant: 'dark', className: 'ch3-cap-whisper-2' }
  );
  capWhisper2.style.bottom = '22vh';
  capWhisper2.style.right = 'var(--gutter)';
  capWhisper2.style.opacity = '0';

  stage.appendChild(capWhisper1);
  stage.appendChild(capWhisper2);

  gsap.set(topHatchBars, { scaleY: 0.04, transformOrigin: '50% 0%' });
  gsap.set(botHatchBars, { scaleY: 0.04, transformOrigin: '50% 100%' });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5
    }
  });

  // 1. Vertical Ink-Hatch Striation Curtain (0% - 25%)
  tl.to(
    topHatchBars,
    {
      scaleY: 1,
      stagger: { each: 0.0014, from: 'random' },
      ease: 'power1.in',
      duration: 0.16
    },
    0.02
  )
    .to(
      botHatchBars,
      {
        scaleY: 1,
        stagger: { each: 0.0014, from: 'center' },
        ease: 'power1.in',
        duration: 0.16
      },
      0.03
    )
    .to(darkCanvas, { opacity: 1, duration: 0.08 }, 0.19)
    .to(foliageWrap, { opacity: 1, duration: 0.08 }, 0.20)
    .to(hatchCurtain, { opacity: 0, duration: 0.10 }, 0.24);

  // 2. 2.5D Darkened Foliage Colonnade Push-In (24% - 75%)
  tl.fromTo(foliageBg, { yPercent: -6, scale: 0.96 }, { yPercent: 10, scale: 1.05, ease: 'none', duration: 0.68 }, 0.22)
    .fromTo(foliageMid, { scale: 1 }, { scale: 1.12, transformOrigin: '50% 30%', ease: 'none', duration: 0.68 }, 0.22)
    .fromTo(
      foliageFgLeft,
      { xPercent: 0, yPercent: 10, scale: 1 },
      { xPercent: -14, yPercent: -16, scale: 1.25, transformOrigin: '0% 50%', ease: 'none', duration: 0.68 },
      0.22
    )
    .fromTo(
      foliageFgRight,
      { xPercent: 0, yPercent: 10, scale: 1 },
      { xPercent: 14, yPercent: -16, scale: 1.25, transformOrigin: '100% 50%', ease: 'none', duration: 0.68 },
      0.22
    );

  // Serpent coil raster entrance & slow lateral slithering sway
  tl.to(serpentWrap, { opacity: 1, duration: 0.10 }, 0.26)
    .fromTo(
      serpentWrap,
      { xPercent: -4, scale: 0.96 },
      { xPercent: 4, scale: 1.04, ease: 'sine.inOut', duration: 0.56 },
      0.28
    );

  // 3. High-Velocity Letterbox Eye-Strip Cut-In (50% - 88%)
  tl.to(eyeStrip, { opacity: 1, duration: 0.06 }, 0.48)
    .fromTo(
      eyeStrip,
      { y: '38vh' },
      { y: '-36vh', ease: 'none', duration: 0.42 },
      0.48
    )
    .fromTo(
      eyesImg,
      { scale: 1.10 },
      { scale: 1.20, ease: 'none', duration: 0.36 },
      0.50
    )
    .to(eyeStrip, { opacity: 0, duration: 0.06 }, 0.88);

  // 4. Creeping Whisper Dialogue & Sinuous Curved textPath SFX (62% - 100%)
  tl.to(capWhisper1, { opacity: 1, duration: 0.08 }, 0.60)
    .to(capWhisper2, { opacity: 1, duration: 0.08 }, 0.72);
  bindCaptionParallax(capWhisper1, { timeline: tl, speed: 1.22, position: 0.58, duration: 0.40 });
  bindCaptionParallax(capWhisper2, { timeline: tl, speed: 1.30, position: 0.68, duration: 0.32 });

  tl.to(hissText, { opacity: 0.95, duration: 0.08 }, 0.66)
    .fromTo(
      hissTextPath,
      { attr: { startOffset: '82%' } },
      { attr: { startOffset: '12%' }, ease: 'none', duration: 0.34 },
      0.66
    );
}
