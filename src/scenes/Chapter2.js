import gsap from 'gsap';
import ribOrbSvg from '../assets/manga/ch2-rib-orb.svg?raw';
import { bindCaptionParallax, createCaptionElement } from '../engine/captionSystem.js';

export function mountChapter2(sectionEl) {
  sectionEl.innerHTML = `
    <div class="chapter-stage ch2-stage chapter-stage--allow-bleed">
      <!-- Beat 1: Narrow Vertical Strip Panel + Sleeping Adam Raster Portrait -->
      <div class="ch2-sleep-panel">
        <div class="ch2-sleep-bg-clip" style="background: radial-gradient(circle at 50% 35%, #EFE9DC 0%, #DFD6C2 100%);">
          <svg viewBox="0 0 320 640" style="width:100%;height:100%;opacity:0.45;" preserveAspectRatio="xMidYMid slice">
            <rect width="320" height="640" fill="url(#hatch-vertical)" />
            <ellipse cx="160" cy="470" rx="135" ry="180" fill="url(#ochre-dust-glow)" />
          </svg>
        </div>
        <div class="ch2-sleep-bleed" style="inset: -6% 0 0 0; mix-blend-mode: multiply;">
          <img
            src="${import.meta.env.BASE_URL}art/ch2-adam-sleep.webp"
            alt="Adam in deep sleep"
            decoding="async"
            style="width:100%;height:100%;object-fit:cover;object-position:center top;mix-blend-mode:multiply;display:block;"
          />
        </div>
      </div>

      <!-- Beat 2: Cross-Hatched Celestial Orb & Swirling Ink Ribbons -->
      <div class="ch2-orb-layer" style="opacity: 0;">
        <div class="manga-art-slot" data-art-slot="ch2-rib-orb">
          ${ribOrbSvg}
        </div>
      </div>

      <svg class="ch2-ribbon-bridge" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path
          id="ch2-ribbon-1"
          d="M 745 545 C 885 520, 995 625, 1135 585 C 1225 560, 1215 440, 1085 385 C 940 325, 815 415, 720 445"
          fill="none"
          stroke="#0D0D0D"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          id="ch2-ribbon-2"
          d="M 760 570 C 920 565, 1030 680, 1180 615 C 1265 578, 1245 410, 1065 345 C 915 290, 795 385, 710 420"
          fill="none"
          stroke="#B89643"
          stroke-width="2.2"
          stroke-linecap="round"
        />
        <path
          id="ch2-ribbon-3"
          d="M 730 520 C 855 475, 965 555, 1095 510 C 1175 480, 1145 365, 995 320 C 865 282, 770 360, 720 410"
          fill="none"
          stroke="#0D0D0D"
          stroke-width="1.4"
          stroke-dasharray="10 6"
          stroke-linecap="round"
        />
      </svg>

      <!-- Beat 3: Symmetrical Inked Eden Tree Trunks + Circular Aperture Iris -->
      <div class="ch2-aperture-wrap">
        <svg class="ch2-flank-trunks" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;">
          <g fill="#0D0D0D">
            <path d="M -20 0 L 175 0 C 155 240, 185 610, 215 900 L -20 900 Z" />
            <path d="M 165 140 C 260 120, 345 165, 415 235 C 315 210, 235 205, 160 225 Z" />
            <path d="M 160 365 C 240 345, 310 380, 365 435 C 285 415, 220 415, 160 432 Z" />
          </g>
          <rect x="0" y="0" width="160" height="900" fill="url(#hatch-vertical-light)" opacity="0.22" />
          <g fill="#0D0D0D">
            <path d="M 1460 0 L 1265 0 C 1285 240, 1255 610, 1225 900 L 1460 900 Z" />
            <path d="M 1275 140 C 1180 120, 1095 165, 1025 235 C 1125 210, 1205 205, 1280 225 Z" />
            <path d="M 1280 365 C 1200 345, 1130 380, 1075 435 C 1155 415, 1220 415, 1280 432 Z" />
          </g>
          <rect x="1280" y="0" width="160" height="900" fill="url(#hatch-vertical-light)" opacity="0.22" />
        </svg>

        <div class="ch2-aperture-box">
          <div class="ch2-aperture-portal">
            <div
              class="ch2-eve-circle-mask"
              style="width:84%;height:84%;border-radius:50%;overflow:hidden;display:grid;place-items:center;background-color:var(--color-parchment);"
            >
              <img
                src="${import.meta.env.BASE_URL}art/ch2-eve-iris.webp"
                alt="Eve rising beside sleeping Adam"
                class="ch2-eve-iris-img"
                decoding="async"
                style="width:104%;height:104%;object-fit:cover;mix-blend-mode:multiply;display:block;will-change:transform;"
              />
            </div>
          </div>
          <div class="ch2-aperture-ring" style="opacity:0;transform:scale(0.15);"></div>
        </div>
      </div>
    </div>
  `;

  const stage = sectionEl.querySelector('.ch2-stage');
  const sleepPanel = sectionEl.querySelector('.ch2-sleep-panel');
  const sleepBleed = sectionEl.querySelector('.ch2-sleep-bleed');
  const orbLayer = sectionEl.querySelector('.ch2-orb-layer');
  const flankTrunks = sectionEl.querySelector('.ch2-flank-trunks');
  const aperturePortal = sectionEl.querySelector('.ch2-aperture-portal');
  const apertureRing = sectionEl.querySelector('.ch2-aperture-ring');
  const eveIrisImg = sectionEl.querySelector('.ch2-eve-iris-img');

  const ribbons = [
    sectionEl.querySelector('#ch2-ribbon-1'),
    sectionEl.querySelector('#ch2-ribbon-2'),
    sectionEl.querySelector('#ch2-ribbon-3')
  ].filter(Boolean);

  ribbons.forEach((path) => {
    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
  });

  const capSleepLeft = createCaptionElement(
    'SO THE LORD GOD CAUSED A DEEP SLEEP TO FALL UPON THE MAN...',
    { className: 'ch2-cap-sleep-left' }
  );
  capSleepLeft.style.top = '28vh';
  capSleepLeft.style.left = 'var(--gutter)';
  capSleepLeft.style.opacity = '0';

  const capSleepRight = createCaptionElement(
    '...AND WHILE HE SLEPT TOOK ONE OF HIS RIBS AND CLOSED UP ITS PLACE.',
    { className: 'ch2-cap-sleep-right' }
  );
  capSleepRight.style.bottom = '24vh';
  capSleepRight.style.right = 'var(--gutter)';
  capSleepRight.style.opacity = '0';

  const capEve = createCaptionElement(
    'AND THE RIB THAT THE LORD GOD HAD TAKEN FROM THE MAN HE MADE INTO A WOMAN.',
    { className: 'ch2-cap-eve' }
  );
  capEve.style.bottom = '14vh';
  capEve.style.left = 'var(--gutter)';
  capEve.style.opacity = '0';

  stage.appendChild(capSleepLeft);
  stage.appendChild(capSleepRight);
  stage.appendChild(capEve);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: sectionEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.65
    }
  });

  // 1. Asymmetric Vertical Strip Panel + 1.06x Vertical Parallax (0% - 45%)
  tl.fromTo(sleepPanel, { yPercent: 10 }, { yPercent: -12, ease: 'none', duration: 0.48 }, 0)
    .fromTo(sleepBleed, { yPercent: 6 }, { yPercent: -10, ease: 'none', duration: 0.48 }, 0)
    .to(capSleepLeft, { opacity: 1, duration: 0.08 }, 0.04)
    .to(capSleepRight, { opacity: 1, duration: 0.08 }, 0.14);

  bindCaptionParallax(capSleepLeft, { timeline: tl, speed: 1.18, position: 0.02, duration: 0.44 });
  bindCaptionParallax(capSleepRight, { timeline: tl, speed: 1.3, position: 0.08, duration: 0.44 });

  tl.to([capSleepLeft, capSleepRight], { opacity: 0, duration: 0.1 }, 0.46)
    .to(sleepPanel, { opacity: 0, scale: 0.94, duration: 0.14 }, 0.50);

  // 2. Cross-Hatched Celestial Orb & Swirling Ink Ribbons (36% - 72%)
  tl.to(orbLayer, { opacity: 1, duration: 0.1 }, 0.34)
    .fromTo(
      orbLayer,
      { yPercent: 20, scale: 0.82, rotation: 0 },
      { yPercent: -10, scale: 1.12, rotation: 24, ease: 'none', duration: 0.38 },
      0.34
    )
    .to(
      ribbons,
      { strokeDashoffset: 0, stagger: 0.04, ease: 'power1.inOut', duration: 0.30 },
      0.38
    )
    .to(ribbons, { opacity: 0, duration: 0.1 }, 0.72)
    .to(orbLayer, { opacity: 0, scale: 1.24, duration: 0.12 }, 0.72);

  // 3. Circular Aperture Iris Reveal (64% - 100%)
  tl.to(flankTrunks, { opacity: 1, duration: 0.14 }, 0.64)
    .to(apertureRing, { opacity: 1, duration: 0.08 }, 0.66)
    .fromTo(
      aperturePortal,
      { clipPath: 'circle(0% at 50% 50%)' },
      { clipPath: 'circle(12% at 50% 50%)', ease: 'power1.out', duration: 0.08 },
      0.66
    )
    .fromTo(
      apertureRing,
      { scale: 0.04 },
      { scale: 0.2857, ease: 'power1.out', duration: 0.08 },
      0.66
    )
    .to(
      aperturePortal,
      { clipPath: 'circle(42% at 50% 50%)', ease: 'power2.inOut', duration: 0.24 },
      0.74
    )
    .to(
      apertureRing,
      { scale: 1.0, ease: 'power2.inOut', duration: 0.24 },
      0.74
    )
    .fromTo(
      eveIrisImg,
      { scale: 1.08, opacity: 0.65 },
      { scale: 1.0, opacity: 1, ease: 'power2.out', duration: 0.24 },
      0.74
    )
    .to(capEve, { opacity: 1, duration: 0.08 }, 0.78);

  bindCaptionParallax(capEve, { timeline: tl, speed: 1.24, position: 0.76, duration: 0.24 });
}
