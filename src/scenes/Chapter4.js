import gsap from 'gsap';
import treePortalSvg from '../assets/manga/ch4-tree-portal.svg?raw';
import impactVortexSvg from '../assets/manga/ch4-impact-vortex.svg?raw';
import { createHoldReticle } from '../engine/holdInteraction.js';
import { createInkCutoutDataURL } from '../engine/inkCutout.js';
import { bindCaptionParallax, createCaptionElement } from '../engine/captionSystem.js';
import { playImpactSfx } from '../engine/sfxEngine.js';

function extractVortexLayers(rawSvg, ids) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvg, 'image/svg+xml');
  const inner = ids.map((id) => doc.getElementById(id)?.outerHTML || '').join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
}

export function mountChapter4(sectionEl) {
  const vortexBackSvg = extractVortexLayers(impactVortexSvg, [
    'vortex-speed-lines',
    'vortex-white-core',
    'vortex-crimson-splatter'
  ]);
  const vortexSlashSvg = extractVortexLayers(impactVortexSvg, ['slash-seam']);

  sectionEl.innerHTML = `
    <div class="ch4-stage" id="ch4-pin-stage">
      <!-- Beat 1: Red-Portal Dolly Zoom (Trees + Crimson Circle) -->
      <div class="ch4-portal-wrap" style="position:absolute;inset:0;z-index:var(--z-bg);pointer-events:none;will-change:transform,opacity;">
        <div class="manga-art-slot" data-art-slot="ch4-tree-portal">
          ${treePortalSvg}
        </div>
      </div>

      <!-- Beat 2: Full Crimson Woodcut Surface (#C40E14) -->
      <div class="ch4-crimson-backdrop">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" style="width:100%;height:100%;display:block;">
          <rect width="1440" height="900" fill="url(#woodcut-crimson)" />
          <rect width="1440" height="900" fill="url(#hatch-vertical)" opacity="0.16" />
        </svg>
      </div>

      <!-- Subtle Dark Radial Vignette Directly Behind Apple on Crimson Surface -->
      <div
        class="ch4-apple-vignette"
        style="
          position:absolute;
          left:0;
          right:0;
          margin:0 auto;
          top:45%;
          width:clamp(340px, 38vw, 540px);
          height:clamp(340px, 38vw, 540px);
          transform:translateY(-50%);
          background:radial-gradient(circle, rgba(10,0,0,0.42) 0%, transparent 65%);
          z-index:20;
          pointer-events:none;
          opacity:0;
        "
      ></div>

      <!-- Hard White Shutter Architectural Gutter Bar -->
      <div class="ch4-shutter-gutter"></div>

      <!-- Beat 2: Flush-Anchored Reaching Hand & Branches Bleeding Off Top, Right & Bottom Edges -->
      <div
        class="ch4-hand-wrap"
        style="
          position:absolute;
          top:0;
          right:-8vw;
          height:100vh;
          height:100dvh;
          width:auto;
          max-width:none;
          z-index:var(--z-fg);
          pointer-events:none;
          opacity:0;
          will-change:transform,opacity;
        "
      >
        <img
          src="${import.meta.env.BASE_URL}art/ch4-hand-reach.webp"
          alt="Hand reaching toward the forbidden fruit"
          class="ch4-hand-img"
          loading="lazy"
          decoding="async"
          style="height:100%;width:auto;max-width:none;display:block;visibility:hidden;will-change:transform;"
        />
      </div>

      <!-- Beat 3: Diagonal 18deg Slash Inverted B&W Halves -->
      <div class="ch4-slash-half-top"></div>
      <div class="ch4-slash-half-bot"></div>

      <!-- Beat 3: Radial Speed-Line Vortex + Bitten Core + Crimson Slash Seam -->
      <div class="ch4-vortex-layer" style="position:absolute;inset:0;z-index:var(--z-bleed);pointer-events:none;opacity:0;will-change:transform,opacity;">
        <div class="manga-art-slot" data-art-slot="ch4-impact-vortex-back" style="position:absolute;inset:0;">
          ${vortexBackSvg}
        </div>
        <div
          class="ch4-bitten-core-wrap"
          style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;"
        >
          <img
            src="${import.meta.env.BASE_URL}art/ch4-bitten-core.webp"
            alt="Bitten apple core"
            class="ch4-bitten-core-img"
            loading="lazy"
            decoding="async"
            style="width:clamp(165px, 21vw, 275px);height:clamp(165px, 21vw, 275px);object-fit:contain;mix-blend-mode:multiply;display:block;transform:translateY(-2%);"
          />
        </div>
        <div class="manga-art-slot" data-art-slot="ch4-impact-slash-seam" style="position:absolute;inset:0;">
          ${vortexSlashSvg}
        </div>
      </div>

      <!-- Dead-Center Cutout Crimson Forbidden Apple (~18% Larger with Depth Shadow) -->
      <div
        class="ch4-apple-slot"
        style="
          position:absolute;
          left:0;
          right:0;
          margin:0 auto;
          top:45%;
          width:clamp(225px, 26vw, 365px);
          height:clamp(225px, 26vw, 365px);
          z-index:22;
          pointer-events:none;
          will-change:transform,opacity;
        "
      >
        <img
          src="${import.meta.env.BASE_URL}art/ch4-apple.webp"
          alt="The forbidden crimson apple"
          class="ch4-apple-img"
          loading="lazy"
          decoding="async"
          style="
            width:100%;
            height:100%;
            object-fit:contain;
            display:block;
            visibility:hidden;
            filter:drop-shadow(0 14px 26px rgba(15,0,0,0.78)) drop-shadow(0 0 8px rgba(10,0,0,0.55));
            will-change:transform;
          "
        />
      </div>

      <!-- Tactile Interactive HOLD TO BITE Reticle Anchor -->
      <div
        class="ch4-reticle-anchor"
        style="position:absolute;left:0;right:0;margin:0 auto;top:67vh;width:fit-content;z-index:var(--z-reticle);opacity:0;visibility:hidden;pointer-events:none;"
      ></div>

      <!-- Upper-Right Shocked Eyes PiP Inset on Impact -->
      <div class="manga-pip ch4-shocked-pip" style="top:13vh;right:var(--gutter);width:clamp(210px, 24vw, 340px);height:clamp(80px, 8.8vw, 126px);opacity:0;">
        <img
          src="${import.meta.env.BASE_URL}art/ch4-shocked-eyes.webp"
          alt="Shocked eyes after the bite"
          loading="lazy"
          decoding="async"
          style="width:100%;height:100%;object-fit:cover;transform:scale(1.08);display:block;"
        />
      </div>

      <!-- Kinetic Impact SFX ("CRUNCH!") -->
      <div class="manga-sfx manga-sfx--crunch ch4-sfx-crunch" style="left:10vw;top:24vh;opacity:0;">
        CRUNCH!
      </div>
    </div>
  `;

  const stage = sectionEl.querySelector('#ch4-pin-stage');
  const portalWrap = sectionEl.querySelector('.ch4-portal-wrap');
  const rootsLayer = sectionEl.querySelector('#ch4-roots-layer');
  const portalCircle = sectionEl.querySelector('#ch4-crimson-portal-circle');

  const crimsonBackdrop = sectionEl.querySelector('.ch4-crimson-backdrop');
  const appleVignette = sectionEl.querySelector('.ch4-apple-vignette');
  const shutterGutter = sectionEl.querySelector('.ch4-shutter-gutter');
  const handWrap = sectionEl.querySelector('.ch4-hand-wrap');
  const handImg = sectionEl.querySelector('.ch4-hand-img');

  const appleSlot = sectionEl.querySelector('.ch4-apple-slot');
  const appleImg = sectionEl.querySelector('.ch4-apple-img');

  const slashTop = sectionEl.querySelector('.ch4-slash-half-top');
  const slashBot = sectionEl.querySelector('.ch4-slash-half-bot');
  const vortexLayer = sectionEl.querySelector('.ch4-vortex-layer');
  const vortexSplatter = sectionEl.querySelector('#vortex-crimson-splatter');
  const shockedPip = sectionEl.querySelector('.ch4-shocked-pip');
  const sfxCrunch = sectionEl.querySelector('.ch4-sfx-crunch');
  const reticleAnchor = sectionEl.querySelector('.ch4-reticle-anchor');

  // Generate exterior-white cutouts lazily when Chapter 4 nears viewport (saves mobile startup memory)
  let cutoutsStarted = false;
  const startCutouts = () => {
    if (cutoutsStarted) return;
    cutoutsStarted = true;
    createInkCutoutDataURL(`${import.meta.env.BASE_URL}art/ch4-apple.webp`, 220).then((url) => {
      appleImg.src = url;
      appleImg.style.visibility = 'visible';
    });

    createInkCutoutDataURL(`${import.meta.env.BASE_URL}art/ch4-hand-reach.webp`, 220).then((url) => {
      handImg.src = url;
      handImg.style.visibility = 'visible';
    });
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCutouts();
          observer.disconnect();
        }
      },
      { rootMargin: '150% 0px' }
    );
    observer.observe(sectionEl);
  } else {
    startCutouts();
  }

  const capTempt = createCaptionElement(
    'SO WHEN THE WOMAN SAW THAT THE TREE WAS GOOD FOR FOOD, AND A DELIGHT TO THE EYES...',
    { className: 'ch4-cap-tempt' }
  );
  capTempt.style.top = '22vh';
  capTempt.style.left = 'var(--gutter)';
  capTempt.style.opacity = '0';

  const capBite = createCaptionElement(
    '...SHE TOOK OF ITS FRUIT AND ATE, AND SHE ALSO GAVE SOME TO HER HUSBAND.',
    { className: 'ch4-cap-bite' }
  );
  capBite.style.bottom = '14vh';
  capBite.style.left = 'var(--gutter)';
  capBite.style.opacity = '0';

  stage.appendChild(capTempt);
  stage.appendChild(capBite);

  // Centering transform managed natively by GSAP on appleSlot
  gsap.set(appleSlot, { yPercent: -50 });

  let impactTriggered = false;
  let impactSource = null;

  const fireBiteImpact = (source = 'scroll') => {
    if (impactTriggered) return;
    impactTriggered = true;
    impactSource = source;

    handWrap.style.visibility = 'hidden';
    capTempt.style.visibility = 'hidden';
    appleVignette.style.visibility = 'hidden';

    // Immediately hide whole apple and fully dismiss reticle + BITTEN label
    gsap.to(appleSlot, { autoAlpha: 0, duration: 0.05, overwrite: 'auto' });
    gsap.to(reticleAnchor, {
      autoAlpha: 0,
      duration: 0.05,
      overwrite: 'auto',
      onComplete: () => {
        reticleAnchor.style.pointerEvents = 'none';
      }
    });
    reticleAnchor.style.pointerEvents = 'none';

    gsap.fromTo([slashTop, slashBot], { opacity: 0 }, { opacity: 1, duration: 0.08 });
    gsap.fromTo(slashTop, { x: 0, y: 0 }, { x: -12, y: -14, duration: 0.22, ease: 'expo.out' });
    gsap.fromTo(slashBot, { x: 0, y: 0 }, { x: 12, y: 14, duration: 0.22, ease: 'expo.out' });

    gsap.fromTo(
      vortexLayer,
      { opacity: 0, scale: 0.75, transformOrigin: '50% 48%' },
      { opacity: 1, scale: 1.32, duration: 0.42, ease: 'expo.out' }
    );

    gsap.fromTo(
      vortexSplatter,
      { scale: 0.65, transformOrigin: '50% 48%' },
      { scale: 1.24, duration: 0.48, ease: 'expo.out' }
    );

    gsap.fromTo(
      shockedPip,
      { opacity: 0, scale: 0.86, yPercent: 12 },
      { opacity: 1, scale: 1, yPercent: 0, duration: 0.24, ease: 'power3.out' }
    );

    playImpactSfx(sfxCrunch, {
      startScale: 2.4,
      rotation: -8,
      ease: 'back.out(1.7)',
      duration: 0.34,
      shakeTarget: stage,
      shakeIntensity: 6,
      shakeDurationMs: 140
    });
  };

  const resetBiteImpact = () => {
    if (!impactTriggered) return;
    impactTriggered = false;
    impactSource = null;

    handWrap.style.visibility = 'visible';
    capTempt.style.visibility = 'visible';
    appleVignette.style.visibility = 'visible';
    gsap.killTweensOf([slashTop, slashBot, vortexLayer, vortexSplatter, shockedPip, sfxCrunch, appleSlot, handImg, reticleAnchor]);
    gsap.set(appleSlot, { autoAlpha: 1, x: 0, yPercent: -50, rotation: 0, scale: 1 });
    gsap.set(handImg, { x: 0, rotation: 0, scale: 1 });
    gsap.set([slashTop, slashBot], { opacity: 0, x: 0, y: 0 });
    gsap.set(vortexLayer, { opacity: 0, scale: 0.75 });
    gsap.set(vortexSplatter, { scale: 1 });
    gsap.set(shockedPip, { opacity: 0 });
    gsap.set(sfxCrunch, { opacity: 0 });
  };

  const holdReticle = createHoldReticle({
    label: 'HOLD TO BITE',
    hint: 'HOLD BUTTON · SPACE · OR SCROLL',
    holdDurationMs: 1050,
    onProgress: (p) => {
      if (impactTriggered) return;
      const tremor = p > 0.08 ? Math.sin(p * 48) * 2.5 * p : 0;
      gsap.set(appleSlot, {
        rotation: -14 * p,
        x: tremor
      });
      gsap.set(handImg, {
        x: `${(-1.6 * p).toFixed(2)}vw`,
        rotation: -2.0 * p,
        scale: 1 + 0.03 * p,
        transformOrigin: '85% 50%'
      });
    },
    onComplete: () => {
      fireBiteImpact(holdReticle.isDone() ? 'hold' : 'scroll');
    }
  });

  reticleAnchor.appendChild(holdReticle.element);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: 'top top',
      end: '+=380%',
      pin: true,
      pinSpacing: true,
      scrub: 0.55,
      onToggle: (self) => {
        holdReticle.setActive(self.isActive && !impactTriggered);
      },
      onUpdate: (self) => {
        const p = self.progress;

        const inHoldBeat = p >= 0.34 && p < 0.61;
        if (inHoldBeat && !impactTriggered) {
          gsap.set(reticleAnchor, { autoAlpha: 1, pointerEvents: 'auto' });
          holdReticle.setActive(true);
        } else {
          gsap.set(reticleAnchor, { autoAlpha: 0, pointerEvents: 'none' });
          holdReticle.setActive(false);
        }

        if (p >= 0.38 && !impactTriggered) {
          const fallback = (p - 0.38) / (0.61 - 0.38);
          if (fallback >= 1) {
            fireBiteImpact('scroll');
          }
          holdReticle.setScrollProgress(fallback);
        } else if (p < 0.38 && !impactTriggered) {
          holdReticle.setScrollProgress(0);
        }

        // Preserve hold-triggered impact while continuing forward; reset cleanly on reverse scroll
        const shouldResetFromScroll = impactSource === 'scroll' && p < 0.54;
        const shouldResetFromHold = impactSource === 'hold' && p < 0.32;
        if (impactTriggered && (shouldResetFromScroll || shouldResetFromHold)) {
          resetBiteImpact();
          holdReticle.reset();
        }
      }
    }
  });

  // 1. Red-Portal Dolly Zoom (0% - 25%)
  tl.fromTo(
    portalWrap,
    { scale: 1, transformOrigin: '50% 48%' },
    { scale: 2.2, ease: 'power1.inOut', duration: 0.25 },
    0
  )
    .fromTo(rootsLayer, { yPercent: 6 }, { yPercent: -10, ease: 'none', duration: 0.25 }, 0)
    .fromTo(
      portalCircle,
      { scale: 0.92, transformOrigin: '50% 48%' },
      { scale: 1.08, ease: 'none', duration: 0.25 },
      0
    )
    .fromTo(appleSlot, { scale: 0.86 }, { scale: 1.08, ease: 'power1.inOut', duration: 0.25 }, 0);

  // 2. Hard White Shutter Gutter -> Full Crimson Woodcut Surface (25% - 35%)
  tl.fromTo(
    shutterGutter,
    { y: '-20vh' },
    { y: '115vh', ease: 'none', duration: 0.14 },
    0.23
  )
    .to(crimsonBackdrop, { opacity: 1, duration: 0.05 }, 0.28)
    .to(appleVignette, { opacity: 1, duration: 0.06 }, 0.29)
    .to(portalWrap, { opacity: 0, duration: 0.05 }, 0.29);

  // Flush-anchored hand reaching from right viewport edge (x: 10vw -> -4vw, right edge stays >= 2vw outside viewport)
  tl.to(handWrap, { opacity: 1, duration: 0.05 }, 0.30)
    .fromTo(
      handWrap,
      { x: '10vw' },
      { x: '-4vw', ease: 'power2.out', duration: 0.26 },
      0.30
    )
    .to(capTempt, { opacity: 1, duration: 0.06 }, 0.32);

  bindCaptionParallax(capTempt, { timeline: tl, speed: 1.22, position: 0.30, duration: 0.28 });

  tl.to(capTempt, { opacity: 0, duration: 0.06 }, 0.58)
    .to(handWrap, { opacity: 0, x: '12vw', duration: 0.07 }, 0.60);

  // 3. Impact Beat Hold & Exit Caption (62% - 100%)
  tl.to(capBite, { opacity: 1, duration: 0.08 }, 0.66)
    .to(vortexSplatter, { yPercent: -12, ease: 'none', duration: 0.32 }, 0.66);

  bindCaptionParallax(capBite, { timeline: tl, speed: 1.28, position: 0.66, duration: 0.34 });
}
