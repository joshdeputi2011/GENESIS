var Rl=Object.defineProperty;var Fl=(s,t,i)=>t in s?Rl(s,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):s[t]=i;var A=(s,t,i)=>Fl(s,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))e(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&e(a)}).observe(document,{childList:!0,subtree:!0});function i(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function e(r){if(r.ep)return;r.ep=!0;const n=i(r);fetch(r.href,n)}})();const Il=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;">
  <defs>
    <!-- Primary Vertical Woodcut Hatching -->
    <pattern id="hatch-vertical" width="8" height="16" patternUnits="userSpaceOnUse">
      <path d="M2 0 L2 16 M6 2 L6 14" stroke="#0D0D0D" stroke-width="1.15" stroke-linecap="round" />
    </pattern>

    <!-- Dense Oppressive Vertical Ink Hatching -->
    <pattern id="hatch-vertical-dense" width="5" height="14" patternUnits="userSpaceOnUse">
      <path d="M1.5 0 L1.5 14 M4 1 L4 13" stroke="#0D0D0D" stroke-width="1.5" stroke-linecap="square" />
    </pattern>

    <!-- Parchment Vertical Hatching (for dark backgrounds) -->
    <pattern id="hatch-vertical-light" width="7" height="16" patternUnits="userSpaceOnUse">
      <path d="M2 0 L2 16 M5.5 2 L5.5 14" stroke="#F2EFE9" stroke-width="1" stroke-linecap="round" opacity="0.45" />
    </pattern>

    <!-- Cross-Hatching India Ink -->
    <pattern id="hatch-cross" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M0 10 L10 0 M-2 2 L2 -2 M8 12 L12 8" stroke="#0D0D0D" stroke-width="1.1" />
      <path d="M0 0 L10 10 M-2 8 L2 12 M8 -2 L12 2" stroke="#0D0D0D" stroke-width="0.9" opacity="0.82" />
    </pattern>

    <!-- Muted Ochre Earth Cross-Hatch -->
    <pattern id="hatch-cross-ochre" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M0 12 L12 0 M-2 2 L2 -2 M10 14 L14 10" stroke="#B89643" stroke-width="1.2" />
      <path d="M0 4 L12 4 M0 9 L12 9" stroke="#0D0D0D" stroke-width="0.7" opacity="0.45" />
    </pattern>

    <!-- Diagonal Engraving Hatch -->
    <pattern id="hatch-diagonal" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
      <line x1="0" y1="0" x2="0" y2="9" stroke="#0D0D0D" stroke-width="1.35" />
      <line x1="4.5" y1="1" x2="4.5" y2="8" stroke="#0D0D0D" stroke-width="0.8" />
    </pattern>

    <!-- Classic Manga Screen Tone Halftone Dots -->
    <pattern id="halftone-dots" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.45" fill="#0D0D0D" />
      <circle cx="6" cy="6" r="1.45" fill="#0D0D0D" />
    </pattern>

    <!-- Fine Highlight Halftone -->
    <pattern id="halftone-dots-light" width="10" height="10" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.1" fill="#F2EFE9" opacity="0.35" />
      <circle cx="7.5" cy="7.5" r="1.1" fill="#F2EFE9" opacity="0.35" />
    </pattern>

    <!-- Animated Curse Halftone Pattern (scrubbed via patternTransform in Chapter 6) -->
    <pattern id="halftone-curse" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(15) scale(1)">
      <circle cx="2.75" cy="2.75" r="2.2" fill="#070707" opacity="0.78" />
      <circle cx="8.25" cy="8.25" r="1.6" fill="#A30B10" opacity="0.52" />
    </pattern>

    <!-- Crimson Woodcut Bark Texture -->
    <pattern id="woodcut-crimson" width="14" height="28" patternUnits="userSpaceOnUse">
      <rect width="14" height="28" fill="#C40E14" />
      <path d="M2 0 C3 9 1 18 2 28 M7 0 C6 11 8 20 7 28 M12 0 C13 8 11 19 12 28" stroke="#0D0D0D" stroke-width="1.2" fill="none" opacity="0.55" />
      <path d="M4.5 3 L4.5 14 M9.5 13 L9.5 25" stroke="#7A0609" stroke-width="1" opacity="0.7" />
    </pattern>

    <!-- Radial Speed-Lines Pattern -->
    <pattern id="radial-speed-lines" width="240" height="240" patternUnits="userSpaceOnUse">
      <g stroke="#0D0D0D" stroke-linecap="round">
        <line x1="120" y1="120" x2="120" y2="0" stroke-width="2.2" />
        <line x1="120" y1="120" x2="240" y2="30" stroke-width="1.5" />
        <line x1="120" y1="120" x2="240" y2="120" stroke-width="2.2" />
        <line x1="120" y1="120" x2="220" y2="230" stroke-width="1.4" />
        <line x1="120" y1="120" x2="120" y2="240" stroke-width="2" />
        <line x1="120" y1="120" x2="10" y2="210" stroke-width="1.6" />
        <line x1="120" y1="120" x2="0" y2="120" stroke-width="2.2" />
        <line x1="120" y1="120" x2="20" y2="20" stroke-width="1.4" />
      </g>
    </pattern>

    <!-- Woodcut / Distressed Engraved Filter for Monumental Display Typography -->
    <filter id="woodcut-edge" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
    </filter>

    <!-- Ink Bleed Filter -->
    <filter id="ink-bleed" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="turbulence" baseFrequency="0.025" numOctaves="2" seed="3" result="turb" />
      <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
    </filter>

    <!-- Shared Gradients -->
    <radialGradient id="crimson-aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#D9161C" />
      <stop offset="68%" stop-color="#C40E14" />
      <stop offset="100%" stop-color="#580407" />
    </radialGradient>

    <radialGradient id="ochre-dust-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F2EFE9" stop-opacity="0.95" />
      <stop offset="55%" stop-color="#B89643" stop-opacity="0.45" />
      <stop offset="100%" stop-color="#0D0D0D" stop-opacity="0" />
    </radialGradient>

    <linearGradient id="divine-shaft-grad" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98" />
      <stop offset="65%" stop-color="#FFFFFF" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0" />
    </linearGradient>
  </defs>
</svg>
`;var vo="1.3.30";function ca(s,t,i){return Math.max(s,Math.min(t,i))}function Bl(s,t,i){return(1-i)*s+i*t}function Nl(s,t,i,e){return Bl(s,t,1-Math.exp(-i*e))}function zl(s,t){return(s%t+t)%t}const Hl=.05;var ql=class{constructor(){A(this,"isRunning",!1);A(this,"value",0);A(this,"from",0);A(this,"to",0);A(this,"currentTime",0);A(this,"lerp");A(this,"duration");A(this,"easing");A(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;const i=ca(0,this.currentTime/this.duration,1);t=i>=1;const e=t?1:this.easing(i);this.value=this.from+(this.to-this.from)*e}else this.lerp?(this.value=Nl(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<Hl&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:i,duration:e,easing:r,onStart:n,onUpdate:a}){this.from=this.value=s,this.to=t,this.lerp=i,this.duration=e,this.easing=r,this.currentTime=0,this.isRunning=!0,n?.(),this.onUpdate=a}};function Yl(s,t){let i;return function(...e){clearTimeout(i),i=setTimeout(()=>{i=void 0,s.apply(this,e)},t)}}var Wl=class{constructor(s,t,{autoResize:i=!0,debounce:e=250}={}){A(this,"wrapper");A(this,"content");A(this,"width",0);A(this,"height",0);A(this,"scrollHeight",0);A(this,"scrollWidth",0);A(this,"debouncedResize");A(this,"wrapperResizeObserver");A(this,"contentResizeObserver");A(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});A(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});A(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,i&&(this.debouncedResize=Yl(this.resize,e),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ha=class{constructor(){A(this,"events",{})}emit(s,...t){const i=this.events[s]||[];for(let e=0,r=i.length;e<r;e++)i[e]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(i=>t!==i)}}off(s,t){this.events[s]=this.events[s]?.filter(i=>t!==i)}destroy(){this.events={}}};const Ul=100/6,vi={passive:!1};function wo(s,t){return s===1?Ul:s===2?t:1}var Gl=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){A(this,"element");A(this,"options");A(this,"touchStart",{x:0,y:0});A(this,"lastDelta",{x:0,y:0});A(this,"window",{width:0,height:0});A(this,"emitter",new ha);A(this,"onTouchStart",s=>{const{clientX:t,clientY:i}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});A(this,"onTouchMove",s=>{const{clientX:t,clientY:i}=s.targetTouches?s.targetTouches[0]:s,e=-(t-this.touchStart.x)*this.options.touchMultiplier,r=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=i,this.lastDelta={x:e,y:r},this.emitter.emit("scroll",{deltaX:e,deltaY:r,event:s})});A(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});A(this,"onWheel",s=>{let{deltaX:t,deltaY:i,deltaMode:e}=s;const r=wo(e,this.window.width),n=wo(e,this.window.height);t*=r,i*=n,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:s})});A(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vi),this.element.addEventListener("touchstart",this.onTouchStart,vi),this.element.addEventListener("touchmove",this.onTouchMove,vi),this.element.addEventListener("touchend",this.onTouchEnd,vi)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vi),this.element.removeEventListener("touchstart",this.onTouchStart,vi),this.element.removeEventListener("touchmove",this.onTouchMove,vi),this.element.removeEventListener("touchend",this.onTouchEnd,vi)}};const xo=s=>Math.min(1,1.001-2**(-10*s)),Ar=new WeakMap;var $l=class ua{constructor({wrapper:t=window,content:i=document.documentElement,eventsTarget:e=t,smoothWheel:r=!0,syncTouch:n=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:p=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:d=1,autoResize:y=!0,prevent:_,virtualScroll:w,overscroll:k=!0,autoRaf:v=!1,anchors:T=!1,autoToggle:M=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:E=!1,naiveDimensions:S=E,stopInertiaOnNavigate:b=!1,respectReducedMotion:L=!0}={}){A(this,"_isScrolling",!1);A(this,"_isStopped",!1);A(this,"_isLocked",!1);A(this,"_isManuallyLocked",!1);A(this,"_preventNextNativeScrollEvent",!1);A(this,"_resetVelocityTimeout",null);A(this,"_rafId",null);A(this,"_isDraggingSelection",!1);A(this,"nestedInstances",new Set);A(this,"_nestedSweepFrame",0);A(this,"_adopter",null);A(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));A(this,"isTouching");A(this,"isIos");A(this,"time",0);A(this,"userData",{});A(this,"lastVelocity",0);A(this,"velocity",0);A(this,"direction",0);A(this,"options");A(this,"targetScroll");A(this,"animatedScroll");A(this,"animate",new ql);A(this,"emitter",new ha);A(this,"dimensions");A(this,"virtualScroll");A(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});A(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});A(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});A(this,"onClick",t=>{const i=t.composedPath().filter(r=>r instanceof HTMLAnchorElement&&r.href).map(r=>new URL(r.href)),e=new URL(window.location.href);if(this.options.anchors){const r=i.find(n=>e.host===n.host&&e.pathname===n.pathname&&n.hash);if(r){const n=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,a=decodeURIComponent(r.hash);this.scrollTo(a,n);return}}if(this.options.stopInertiaOnNavigate&&i.some(r=>e.host===r.host&&e.pathname!==r.pathname)){this.internalReset();return}});A(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});A(this,"onVirtualScroll",t=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;const{deltaX:i,deltaY:e,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:e,event:r}),r.ctrlKey||r.lenisStopPropagation)return;const n=r.type.includes("touch"),a=r.type.includes("wheel");if(n&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";const o=i===0&&e===0;if(this.options.syncTouch&&n&&r.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&i===0,c=this.options.allowNestedScroll==="smooth";if(o||l&&!c)return;const h=Math.abs(i)>=Math.abs(e)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let p=r.composedPath();p=p.slice(0,p.indexOf(this.rootElement));const f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||n&&v.hasAttribute?.("data-lenis-prevent-touch")||a&&v.hasAttribute?.("data-lenis-prevent-wheel"),g=p.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:i,deltaY:e})));if(g){c&&(a&&this.options.smoothWheel||n&&this.options.syncTouch)&&!p.slice(p.indexOf(g)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,t);return}if(l)return;const d=this.options.syncTouch&&n||this.options.smoothWheel&&a,y=!d&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let _=e;this.options.gestureOrientation==="both"?_=Math.abs(e)>Math.abs(i)?e:i:this.options.gestureOrientation==="horizontal"&&(_=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:e)>0||this.animatedScroll===this.limit&&(this._adopter?_:e)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();const w=n&&this.options.syncTouch,k=n&&r.type==="touchend";k&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...w?{lerp:k?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});A(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});A(this,"raf",t=>{const i=this.time||t;if(this.time=t,this.animate.advance((t-i)*.001),this.nestedInstances.size>0){for(const e of this.nestedInstances)e.time=i,e.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=vo,window.lenis||(window.lenis={}),window.lenis.version=vo,f==="horizontal"&&(window.lenis.horizontal=!0),n===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=xo:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:i,eventsTarget:e,smoothWheel:r,syncTouch:n,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:p,gestureOrientation:u,orientation:f,touchMultiplier:g,wheelMultiplier:d,autoResize:y,prevent:_,virtualScroll:w,overscroll:k,autoRaf:v,anchors:T,autoToggle:M,allowNestedScroll:x,naiveDimensions:S,stopInertiaOnNavigate:b,respectReducedMotion:L},this.dimensions=new Wl(t,i,{autoResize:y}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Gl(e,{touchMultiplier:g,wheelMultiplier:d}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ar.set(this.rootElement,this)}static get(t){return Ar.get(t)}destroy(){for(const t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),Ar.get(this.rootElement)===this&&Ar.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,i){return this.emitter.on(t,i)}off(t,i){return this.emitter.off(t,i)}get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const e=t.targetTouches[0]??t.changedTouches[0];if(!e)return!1;const r=i.getRangeAt(0).getClientRects();if(r.length===0)return!1;const n=r[0],a=r[r.length-1],o=40,l=Math.hypot(e.clientX-n.left,e.clientY-n.top)<=o,c=Math.hypot(e.clientX-a.right,e.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:i=0,immediate:e=!1,lock:r=!1,programmatic:n=!0,lerp:a=n?this.options.lerp:void 0,duration:o=n?this.options.duration:void 0,easing:l=n?this.options.easing:void 0,onStart:c,onComplete:h,force:p=!1,userData:f}={}){if(this.prefersReducedMotion&&(n?e=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!p)return;let u=t,g=i;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let d=null;if(typeof u=="string"?(d=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),d||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(d=u),d){if(this.options.wrapper!==window){const T=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?T.left:T.top}const y=d.getBoundingClientRect(),_=getComputedStyle(d),w=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),k=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(k.scrollPaddingLeft):Number.parseFloat(k.scrollPaddingTop);u=(this.isHorizontal?y.left:y.top)+this.animatedScroll-(Number.isNaN(w)?0:w)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=g,this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;const d=u-this.animatedScroll;d>this.limit/2?u-=this.limit:d<-this.limit/2&&(u+=this.limit)}}else u=ca(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},e){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}n||(this.targetScroll=u),typeof o=="number"&&typeof l!="function"?l=xo:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,u,{duration:o,easing:l,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(d,y)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),n&&(this.targetScroll=d),y||this.emit(),y&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(Ar.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,i){const e=getComputedStyle(t),r=["auto","overlay","scroll"].includes(e.overflowX)&&t.scrollWidth>t.clientWidth,n=["auto","overlay","scroll"].includes(e.overflowY)&&t.scrollHeight>t.clientHeight,a=r&&!n?"horizontal":"vertical",o=window.lenis?.horizontal,l=new ua({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),i.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(i)}hasNestedScroll(t,{deltaX:i,deltaY:e}){const r=Date.now();t._lenis||(t._lenis={});const n=t._lenis;let a,o,l,c,h,p,f,u,g,d;if(r-(n.time??0)>2e3){n.time=Date.now();const x=window.getComputedStyle(t);if(n.computedStyle=x,a=["auto","overlay","scroll"].includes(x.overflowX),o=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),p=["auto"].includes(x.overscrollBehaviorY),n.hasOverflowX=a,n.hasOverflowY=o,!(a||o))return!1;f=t.scrollWidth,u=t.scrollHeight,g=t.clientWidth,d=t.clientHeight,l=f>g,c=u>d,n.isScrollableX=l,n.isScrollableY=c,n.scrollWidth=f,n.scrollHeight=u,n.clientWidth=g,n.clientHeight=d,n.hasOverscrollBehaviorX=h,n.hasOverscrollBehaviorY=p}else l=n.isScrollableX,c=n.isScrollableY,a=n.hasOverflowX,o=n.hasOverflowY,f=n.scrollWidth,u=n.scrollHeight,g=n.clientWidth,d=n.clientHeight,h=n.hasOverscrollBehaviorX,p=n.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;const y=Math.abs(i)>=Math.abs(e)?"horizontal":"vertical";let _,w,k,v,T,M;if(y==="horizontal")_=Math.round(t.scrollLeft),w=f-g,k=i,v=a,T=l,M=h;else if(y==="vertical")_=Math.round(t.scrollTop),w=u-d,k=e,v=o,T=c,M=p;else return!1;return!M&&(_>=w||_<=0)?!0:(k>0?_<w:_>0)&&v&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?zl(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(const t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};function oi(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function da(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ce={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},rn={duration:.5,overwrite:!1,delay:0},Gs,zt,ct,Ae=1e8,nt=1/Ae,bs=Math.PI*2,Vl=bs/4,Xl=0,fa=Math.sqrt,Zl=Math.cos,jl=Math.sin,Rt=function(t){return typeof t=="string"},mt=function(t){return typeof t=="function"},ui=function(t){return typeof t=="number"},$s=function(t){return typeof t>"u"},ti=function(t){return typeof t=="object"},he=function(t){return t!==!1},Vs=function(){return typeof window<"u"},mn=function(t){return mt(t)||Rt(t)},pa=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jt=Array.isArray,Kl=/random\([^)]+\)/g,Ql=/,\s*/g,bo=/(?:-?\.?\d|\.)+/gi,ga=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ss=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ya=/[+-]=-?[.\d]+/,Jl=/[^,'"\[\]\s]+/gi,tc=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,Xe,Ss,Xs,De={},qn={},_a,ma=function(t){return(qn=Sr(t,De))&&pe},Zs=function(t,i){return console.warn("Invalid property",t,"set to",i,"Missing plugin? gsap.registerPlugin()")},nn=function(t,i){return!i&&console.warn(t)},va=function(t,i){return t&&(De[t]=i)&&qn&&(qn[t]=i)||De},sn=function(){return 0},ec={suppressEvents:!0,isStart:!0,kill:!1},Pn={suppressEvents:!0,kill:!1},ic={suppressEvents:!0},js={},Ci=[],ks={},wa,we={},os={},So=30,On=[],Ks="",Qs=function(t){var i=t[0],e,r;if(ti(i)||mt(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=On.length;r--&&!On[r].targetTest(i););e=On[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Ya(t[r],e)))||t.splice(r,1);return t},Vi=function(t){return t._gsap||Qs(Re(t))[0]._gsap},xa=function(t,i,e){return(e=t[i])&&mt(e)?t[i]():$s(e)&&t.getAttribute&&t.getAttribute(i)||e},ue=function(t,i){return(t=t.split(",")).forEach(i)||t},bt=function(t){return Math.round(t*1e5)/1e5||0},ut=function(t){return Math.round(t*1e7)/1e7||0},yr=function(t,i){var e=i.charAt(0),r=parseFloat(i.substr(2));return t=parseFloat(t),e==="+"?t+r:e==="-"?t-r:e==="*"?t*r:t/r},rc=function(t,i){for(var e=i.length,r=0;t.indexOf(i[r])<0&&++r<e;);return r<e},Yn=function(){var t=Ci.length,i=Ci.slice(0),e,r;for(ks={},Ci.length=0,e=0;e<t;e++)r=i[e],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Js=function(t){return!!(t._initted||t._startAt||t.add)},ba=function(t,i,e,r){Ci.length&&!zt&&Yn(),t.render(i,e,!!(zt&&i<0&&Js(t))),Ci.length&&!zt&&Yn()},Sa=function(t){var i=parseFloat(t);return(i||i===0)&&(t+"").match(Jl).length<2?i:Rt(t)?t.trim():t},ka=function(t){return t},Me=function(t,i){for(var e in i)e in t||(t[e]=i[e]);return t},nc=function(t){return function(i,e){for(var r in e)r in i||r==="duration"&&t||r==="ease"||(i[r]=e[r])}},Sr=function(t,i){for(var e in i)t[e]=i[e];return t},ko=function s(t,i){for(var e in i)e!=="__proto__"&&e!=="constructor"&&e!=="prototype"&&(t[e]=ti(i[e])?s(t[e]||(t[e]={}),i[e]):i[e]);return t},Wn=function(t,i){var e={},r;for(r in t)r in i||(e[r]=t[r]);return e},Gr=function(t){var i=t.parent||dt,e=t.keyframes?nc(jt(t.keyframes)):Me;if(he(t.inherit))for(;i;)e(t,i.vars.defaults),i=i.parent||i._dp;return t},sc=function(t,i){for(var e=t.length,r=e===i.length;r&&e--&&t[e]===i[e];);return e<0},Ta=function(t,i,e,r,n){var a=t[r],o;if(n)for(o=i[n];a&&a[n]>o;)a=a._prev;return a?(i._next=a._next,a._next=i):(i._next=t[e],t[e]=i),i._next?i._next._prev=i:t[r]=i,i._prev=a,i.parent=i._dp=t,i},ts=function(t,i,e,r){e===void 0&&(e="_first"),r===void 0&&(r="_last");var n=i._prev,a=i._next;n?n._next=a:t[e]===i&&(t[e]=a),a?a._prev=n:t[r]===i&&(t[r]=n),i._next=i._prev=i.parent=null},Li=function(t,i){t.parent&&(!i||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Xi=function(t,i){if(t&&(!i||i._end>t._dur||i._start<0))for(var e=t;e;)e._dirty=1,e=e.parent;return t},oc=function(t){for(var i=t.parent;i&&i.parent;)i._dirty=1,i.totalDuration(),i=i.parent;return t},Ts=function(t,i,e,r){return t._startAt&&(zt?t._startAt.revert(Pn):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(i,!0,r))},ac=function s(t){return!t||t._ts&&s(t.parent)},To=function(t){return t._repeat?kr(t._tTime,t=t.duration()+t._rDelay)*t:0},kr=function(t,i){var e=Math.floor(t=ut(t/i));return t&&e===t?e-1:e},Un=function(t,i){return(t-i._start)*i._ts+(i._ts>=0?0:i._dirty?i.totalDuration():i._tDur)},es=function(t){return t._end=ut(t._start+(t._tDur/Math.abs(t._ts||t._rts||nt)||0))},is=function(t,i){var e=t._dp;return e&&e.smoothChildTiming&&t._ts&&(t._start=ut(e._time-(t._ts>0?i/t._ts:((t._dirty?t.totalDuration():t._tDur)-i)/-t._ts)),es(t),e._dirty||Xi(e,t)),t},Ca=function(t,i){var e;if((i._time||!i._dur&&i._initted||i._start<t._time&&(i._dur||!i.add))&&(e=Un(t.rawTime(),i),(!i._dur||pn(0,i.totalDuration(),e)-i._tTime>nt)&&i.render(e,!0)),Xi(t,i)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(e=t;e._dp;)e.rawTime()>=0&&e.totalTime(e._tTime),e=e._dp;t._zTime=-nt}},je=function(t,i,e,r){return i.parent&&Li(i),i._start=ut((ui(e)?e:!e&&Gn(i)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:e||t!==dt?Le(t,e,i):t._time)+i._delay),i._end=ut(i._start+(i.totalDuration()/Math.abs(i.timeScale())||0)),Ta(t,i,"_first","_last",t._sort?"_start":0),Gn(i)||(t._recent=i),r||Ca(t,i),t._ts<0&&is(t,t._tTime),t},Da=function(t,i){return(De.ScrollTrigger||Zs("scrollTrigger",i))&&De.ScrollTrigger.create(i,t)},Ma=function(t,i,e,r,n){if(eo(t,i,n),!t._initted)return 1;if(!e&&t._pt&&!zt&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&wa!==Se.frame)return Ci.push(t),t._lazy=[n,r],1},lc=function s(t){var i=t.parent;return i&&i._ts&&i._initted&&!i._lock&&(i.rawTime()<0||s(i))},Gn=function(t){var i=t.data;return i==="isFromStart"||i==="isStart"},cc=function(t,i,e,r){var n=t.ratio,a=i<0||!i&&(!t._start&&lc(t)&&!(!t._initted&&Gn(t))||(t._ts<0||t._dp._ts<0)&&!Gn(t))?0:1,o=t._rDelay,l=0,c,h,p;if(o&&t._repeat&&(l=pn(0,t._tDur,i),h=kr(l,o),t._yoyo&&h&1&&(a=1-a),h!==kr(t._tTime,o)&&(n=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==n||zt||r||t._zTime===nt||!i&&t._zTime){if(!t._initted&&Ma(t,i,r,e,l))return;for(p=t._zTime,t._zTime=i||(e?nt:0),e||(e=i&&!p),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;i<0&&Ts(t,i,e,!0),t._onUpdate&&!e&&ke(t,"onUpdate"),l&&t._repeat&&!e&&t.parent&&ke(t,"onRepeat"),(i>=t._tDur||i<0)&&t.ratio===a&&(a&&Li(t,1),!e&&!zt&&(ke(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=i)},hc=function(t,i,e){var r;if(e>i)for(r=t._first;r&&r._start<=e;){if(r.data==="isPause"&&r._start>i)return r;r=r._next}else for(r=t._last;r&&r._start>=e;){if(r.data==="isPause"&&r._start<i)return r;r=r._prev}},Tr=function(t,i,e,r){var n=t._repeat,a=ut(i)||0,o=t._tTime/t._tDur;return o&&!r&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:ut(a*(n+1)+t._rDelay*n):a,o>0&&!r&&is(t,t._tTime=t._tDur*o),t.parent&&es(t),e||Xi(t.parent,t),t},Co=function(t){return t instanceof le?Xi(t):Tr(t,t._dur)},uc={_start:0,endTime:sn,totalDuration:sn},Le=function s(t,i,e){var r=t.labels,n=t._recent||uc,a=t.duration()>=Ae?n.endTime(!1):t._dur,o,l,c;return Rt(i)&&(isNaN(i)||i in r)?(l=i.charAt(0),c=i.substr(-1)==="%",o=i.indexOf("="),l==="<"||l===">"?(o>=0&&(i=i.replace(/=/,"")),(l==="<"?n._start:n.endTime(n._repeat>=0))+(parseFloat(i.substr(1))||0)*(c?(o<0?n:e).totalDuration()/100:1)):o<0?(i in r||(r[i]=a),r[i]):(l=parseFloat(i.charAt(o-1)+i.substr(o+1)),c&&e&&(l=l/100*(jt(e)?e[0]:e).totalDuration()),o>1?s(t,i.substr(0,o-1),e)+l:a+l)):i==null?a:+i},$r=function(t,i,e){var r=ui(i[1]),n=(r?2:1)+(t<2?0:1),a=i[n],o,l;if(r&&(a.duration=i[1]),a.parent=e,t){for(o=a,l=e;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=he(l.vars.inherit)&&l.parent;a.immediateRender=he(o.immediateRender),t<2?a.runBackwards=1:a.startAt=i[n-1]}return new Ct(i[0],a,i[n+1])},Ri=function(t,i){return t||t===0?i(t):i},pn=function(t,i,e){return e<t?t:e>i?i:e},Xt=function(t,i){return!Rt(t)||!(i=tc.exec(t))?"":i[1]},dc=function(t,i,e){return Ri(e,function(r){return pn(t,i,r)})},Cs=[].slice,Ea=function(t,i){return t&&ti(t)&&"length"in t&&(!i&&!t.length||t.length-1 in t&&ti(t[0]))&&!t.nodeType&&t!==Xe},fc=function(t,i,e){return e===void 0&&(e=[]),t.forEach(function(r){var n;return Rt(r)&&!i||Ea(r,1)?(n=e).push.apply(n,Re(r)):e.push(r)})||e},Re=function(t,i,e){return ct&&!i&&ct.selector?ct.selector(t):Rt(t)&&!e&&(Ss||!Cr())?Cs.call((i||Xs).querySelectorAll(t),0):jt(t)?fc(t,e):Ea(t)?Cs.call(t,0):t?[t]:[]},Ds=function(t){return t=Re(t)[0]||nn("Invalid scope")||{},function(i){var e=t.current||t.nativeElement||t;return Re(i,e.querySelectorAll?e:e===t?nn("Invalid scope")||Xs.createElement("div"):t)}},La=function(t){return t.sort(function(){return .5-Math.random()})},Pa=function(t){if(mt(t))return t;var i=ti(t)?t:{each:t},e=Zi(i.ease),r=i.from||0,n=parseFloat(i.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=i.axis,h=r,p=r;return Rt(r)?h=p={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(h=r[0],p=r[1]),function(f,u,g){var d=(g||i).length,y=a[d],_,w,k,v,T,M,x,E,S;if(!y){if(S=i.grid==="auto"?0:(i.grid||[1,Ae])[1],!S){for(x=-Ae;x<(x=g[S++].getBoundingClientRect().left)&&S<d;);S<d&&S--}for(y=a[d]=[],_=l?Math.min(S,d)*h-.5:r%S,w=S===Ae?0:l?d*p/S-.5:r/S|0,x=0,E=Ae,M=0;M<d;M++)k=M%S-_,v=w-(M/S|0),y[M]=T=c?Math.abs(c==="y"?v:k):fa(k*k+v*v),T>x&&(x=T),T<E&&(E=T);r==="random"&&La(y),y.max=x-E,y.min=E,y.v=d=(parseFloat(i.amount)||parseFloat(i.each)*(S>d?d-1:c?c==="y"?d/S:S:Math.max(S,d/S))||0)*(r==="edges"?-1:1),y.b=d<0?n-d:n,y.u=Xt(i.amount||i.each)||0,e=e&&d<0?Cc(e):e}return d=(y[f]-y.min)/y.max||0,ut(y.b+(e?e(d):d)*y.v)+y.u}},Ms=function(t){var i=Math.pow(10,((t+"").split(".")[1]||"").length);return function(e){var r=ut(Math.round(parseFloat(e)/t)*t*i);return(r-r%1)/i+(ui(e)?0:Xt(e))}},Oa=function(t,i){var e=jt(t),r,n;return!e&&ti(t)&&(r=e=t.radius||Ae,t.values?(t=Re(t.values),(n=!ui(t[0]))&&(r*=r)):t=Ms(t.increment)),Ri(i,e?mt(t)?function(a){return n=t(a),Math.abs(n-a)<=r?n:a}:function(a){for(var o=parseFloat(n?a.x:a),l=parseFloat(n?a.y:0),c=Ae,h=0,p=t.length,f,u;p--;)n?(f=t[p].x-o,u=t[p].y-l,f=f*f+u*u):f=Math.abs(t[p]-o),f<c&&(c=f,h=p);return h=!r||c<=r?t[h]:a,n||h===a||ui(a)?h:h+Xt(a)}:Ms(t))},Aa=function(t,i,e,r){return Ri(jt(t)?!i:e===!0?!!(e=0):!r,function(){return jt(t)?t[~~(Math.random()*t.length)]:(e=e||1e-5)&&(r=e<1?Math.pow(10,(e+"").length-2):1)&&Math.floor(Math.round((t-e/2+Math.random()*(i-t+e*.99))/e)*e*r)/r})},pc=function(){for(var t=arguments.length,i=new Array(t),e=0;e<t;e++)i[e]=arguments[e];return function(r){return i.reduce(function(n,a){return a(n)},r)}},gc=function(t,i){return function(e){return t(parseFloat(e))+(i||Xt(e))}},yc=function(t,i,e){return Fa(t,i,0,1,e)},Ra=function(t,i,e){return Ri(e,function(r){return t[~~i(r)]})},_c=function s(t,i,e){var r=i-t;return jt(t)?Ra(t,s(0,t.length),i):Ri(e,function(n){return(r+(n-t)%r)%r+t})},mc=function s(t,i,e){var r=i-t,n=r*2;return jt(t)?Ra(t,s(0,t.length-1),i):Ri(e,function(a){return a=(n+(a-t)%n)%n||0,t+(a>r?n-a:a)})},on=function(t){return t.replace(Kl,function(i){var e=i.indexOf("[")+1,r=i.substring(e||7,e?i.indexOf("]"):i.length-1).split(Ql);return Aa(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})},Fa=function(t,i,e,r,n){var a=i-t,o=r-e;return Ri(n,function(l){return e+((l-t)/a*o||0)})},vc=function s(t,i,e,r){var n=isNaN(t+i)?0:function(u){return(1-u)*t+u*i};if(!n){var a=Rt(t),o={},l,c,h,p,f;if(e===!0&&(r=1)&&(e=null),a)t={p:t},i={p:i};else if(jt(t)&&!jt(i)){for(h=[],p=t.length,f=p-2,c=1;c<p;c++)h.push(s(t[c-1],t[c]));p--,n=function(g){g*=p;var d=Math.min(f,~~g);return h[d](g-d)},e=i}else r||(t=Sr(jt(t)?[]:{},t));if(!h){for(l in i)to.call(o,t,l,"get",i[l]);n=function(g){return no(g,o)||(a?t.p:t)}}}return Ri(e,n)},Do=function(t,i,e){var r=t.labels,n=Ae,a,o,l;for(a in r)o=r[a]-i,o<0==!!e&&o&&n>(o=Math.abs(o))&&(l=a,n=o);return l},ke=function(t,i,e){var r=t.vars,n=r[i],a=ct,o=t._ctx,l,c,h;if(n)return l=r[i+"Params"],c=r.callbackScope||t,e&&Ci.length&&Yn(),o&&(ct=o),h=l?n.apply(c,l):n.call(c),ct=a,h},Nr=function(t){return Li(t),t.scrollTrigger&&t.scrollTrigger.kill(!!zt),t.progress()<1&&ke(t,"onInterrupt"),t},pr,Ia=[],Ba=function(t){if(t)if(t=!t.name&&t.default||t,Vs()||t.headless){var i=t.name,e=mt(t),r=i&&!e&&t.init?function(){this._props=[]}:t,n={init:sn,render:no,add:to,kill:Ic,modifier:Fc,rawVars:0},a={targetTest:0,get:0,getSetter:ro,aliases:{},register:0};if(Cr(),t!==r){if(we[i])return;Me(r,Me(Wn(t,n),a)),Sr(r.prototype,Sr(n,Wn(t,a))),we[r.prop=i]=r,t.targetTest&&(On.push(r),js[i]=1),i=(i==="css"?"CSS":i.charAt(0).toUpperCase()+i.substr(1))+"Plugin"}va(i,r),t.register&&t.register(pe,r,de)}else Ia.push(t)},ot=255,zr={aqua:[0,ot,ot],lime:[0,ot,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ot],navy:[0,0,128],white:[ot,ot,ot],olive:[128,128,0],yellow:[ot,ot,0],orange:[ot,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ot,0,0],pink:[ot,192,203],cyan:[0,ot,ot],transparent:[ot,ot,ot,0]},as=function(t,i,e){return t+=t<0?1:t>1?-1:0,(t*6<1?i+(e-i)*t*6:t<.5?e:t*3<2?i+(e-i)*(2/3-t)*6:i)*ot+.5|0},Na=function(t,i,e){var r=t?ui(t)?[t>>16,t>>8&ot,t&ot]:0:zr.black,n,a,o,l,c,h,p,f,u,g;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),zr[t])r=zr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(n=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+n+n+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&ot,r&ot,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&ot,t&ot]}else if(t.substr(0,3)==="hsl"){if(r=g=t.match(bo),!i)l=+r[0]%360/360,c=+r[1]/100,h=+r[2]/100,a=h<=.5?h*(c+1):h+c-h*c,n=h*2-a,r.length>3&&(r[3]*=1),r[0]=as(l+1/3,n,a),r[1]=as(l,n,a),r[2]=as(l-1/3,n,a);else if(~t.indexOf("="))return r=t.match(ga),e&&r.length<4&&(r[3]=1),r}else r=t.match(bo)||zr.transparent;r=r.map(Number)}return i&&!g&&(n=r[0]/ot,a=r[1]/ot,o=r[2]/ot,p=Math.max(n,a,o),f=Math.min(n,a,o),h=(p+f)/2,p===f?l=c=0:(u=p-f,c=h>.5?u/(2-p-f):u/(p+f),l=p===n?(a-o)/u+(a<o?6:0):p===a?(o-n)/u+2:(n-a)/u+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(h*100+.5)),e&&r.length<4&&(r[3]=1),r},za=function(t){var i=[],e=[],r=-1;return t.split(Di).forEach(function(n){var a=n.match(fr)||[];i.push.apply(i,a),e.push(r+=a.length+1)}),i.c=e,i},Mo=function(t,i,e){var r="",n=(t+r).match(Di),a=i?"hsla(":"rgba(",o=0,l,c,h,p;if(!n)return t;if(n=n.map(function(f){return(f=Na(f,i,1))&&a+(i?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),e&&(h=za(t),l=e.c,l.join(r)!==h.c.join(r)))for(c=t.replace(Di,"1").split(fr),p=c.length-1;o<p;o++)r+=c[o]+(~l.indexOf(o)?n.shift()||a+"0,0,0,0)":(h.length?h:n.length?n:e).shift());if(!c)for(c=t.split(Di),p=c.length-1;o<p;o++)r+=c[o]+n[o];return r+c[p]},Di=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in zr)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),wc=/hsl[a]?\(/,Ha=function(t){var i=t.join(" "),e;if(Di.lastIndex=0,Di.test(i))return e=wc.test(i),t[1]=Mo(t[1],e),t[0]=Mo(t[0],e,za(t[1])),!0},an,Se=(function(){var s=Date.now,t=500,i=33,e=s(),r=e,n=1e3/240,a=n,o=[],l,c,h,p,f,u,g=function d(y){var _=s()-r,w=y===!0,k,v,T,M;if((_>t||_<0)&&(e+=_-i),r+=_,T=r-e,k=T-a,(k>0||w)&&(M=++p.frame,f=T-p.time*1e3,p.time=T=T/1e3,a+=k+(k>=n?0:n-k),v=1),w||(l=c(d)),v)for(u=0;u<o.length;u++)o[u](T,f,M,y)};return p={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(y){return f/(1e3/(y||60))},wake:function(){_a&&(!Ss&&Vs()&&(Xe=Ss=window,Xs=Xe.document||{},De.gsap=pe,(Xe.gsapVersions||(Xe.gsapVersions=[])).push(pe.version),ma(qn||Xe.GreenSockGlobals||!Xe.gsap&&Xe||{}),Ia.forEach(Ba)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&p.sleep(),c=h||function(y){return setTimeout(y,a-p.time*1e3+1|0)},an=1,g(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),an=0,c=sn},lagSmoothing:function(y,_){t=y||1/0,i=Math.min(_||33,t)},fps:function(y){n=1e3/(y||240),a=p.time*1e3+n},add:function(y,_,w){var k=_?function(v,T,M,x){y(v,T,M,x),p.remove(k)}:y;return p.remove(y),o[w?"unshift":"push"](k),Cr(),k},remove:function(y,_){~(_=o.indexOf(y))&&o.splice(_,1)&&u>=_&&u--},_listeners:o},p})(),Cr=function(){return!an&&Se.wake()},Q={},xc=/^[\d.\-M][\d.\-,\s]/,bc=/["']/g,Sc=function(t){for(var i={},e=t.substr(1,t.length-3).split(":"),r=e[0],n=1,a=e.length,o,l,c;n<a;n++)l=e[n],o=n!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),i[r]=isNaN(c)?c.replace(bc,"").trim():+c,r=l.substr(o+1).trim();return i},kc=function(t){var i=t.indexOf("(")+1,e=t.indexOf(")"),r=t.indexOf("(",i);return t.substring(i,~r&&r<e?t.indexOf(")",e+1):e)},Tc=function(t){var i=(t+"").split("("),e=Q[i[0]];return e&&i.length>1&&e.config?e.config.apply(null,~t.indexOf("{")?[Sc(i[1])]:kc(t).split(",").map(Sa)):Q._CE&&xc.test(t)?Q._CE("",t):e},Cc=function(t){return function(i){return 1-t(1-i)}},Zi=function(t,i){return t&&(mt(t)?t:Q[t]||Tc(t))||i},rr=function(t,i,e,r){e===void 0&&(e=function(l){return 1-i(1-l)}),r===void 0&&(r=function(l){return l<.5?i(l*2)/2:1-i((1-l)*2)/2});var n={easeIn:i,easeOut:e,easeInOut:r},a;return ue(t,function(o){Q[o]=De[o]=n,Q[a=o.toLowerCase()]=e;for(var l in n)Q[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Q[o+"."+l]=n[l]}),n},qa=function(t){return function(i){return i<.5?(1-t(1-i*2))/2:.5+t((i-.5)*2)/2}},ls=function s(t,i,e){var r=i>=1?i:1,n=(e||(t?.3:.45))/(i<1?i:1),a=n/bs*(Math.asin(1/r)||0),o=function(h){return h===1?1:r*Math.pow(2,-10*h)*jl((h-a)*n)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:qa(o);return n=bs/n,l.config=function(c,h){return s(t,c,h)},l},cs=function s(t,i){i===void 0&&(i=1.70158);var e=function(a){return a?--a*a*((i+1)*a+i)+1:0},r=t==="out"?e:t==="in"?function(n){return 1-e(1-n)}:qa(e);return r.config=function(n){return s(t,n)},r};ue("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var i=t<5?t+1:t;rr(s+",Power"+(i-1),t?function(e){return Math.pow(e,i)}:function(e){return e},function(e){return 1-Math.pow(1-e,i)},function(e){return e<.5?Math.pow(e*2,i)/2:1-Math.pow((1-e)*2,i)/2})});Q.Linear.easeNone=Q.none=Q.Linear.easeIn;rr("Elastic",ls("in"),ls("out"),ls());(function(s,t){var i=1/t,e=2*i,r=2.5*i,n=function(o){return o<i?s*o*o:o<e?s*Math.pow(o-1.5/t,2)+.75:o<r?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};rr("Bounce",function(a){return 1-n(1-a)},n)})(7.5625,2.75);rr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});rr("Circ",function(s){return-(fa(1-s*s)-1)});rr("Sine",function(s){return s===1?1:-Zl(s*Vl)+1});rr("Back",cs("in"),cs("out"),cs());Q.SteppedEase=Q.steps=De.SteppedEase={config:function(t,i){t===void 0&&(t=1);var e=1/t,r=t+(i?0:1),n=i?1:0,a=1-nt;return function(o){return((r*pn(0,a,o)|0)+n)*e}}};rn.ease=Q["quad.out"];ue("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Ks+=s+","+s+"Params,"});var Ya=function(t,i){this.id=Xl++,t._gsap=this,this.target=t,this.harness=i,this.get=i?i.get:xa,this.set=i?i.getSetter:ro},ln=(function(){function s(i){this.vars=i,this._delay=+i.delay||0,(this._repeat=i.repeat===1/0?-2:i.repeat||0)&&(this._rDelay=i.repeatDelay||0,this._yoyo=!!i.yoyo||!!i.yoyoEase),this._ts=1,Tr(this,+i.duration,1,1),this.data=i.data,ct&&(this._ctx=ct,ct.data.push(this)),an||Se.wake()}var t=s.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Tr(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,r){if(Cr(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(is(this,e),!n._dp||n.parent||Ca(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&je(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===nt||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),ba(this,e,r)),this},t.time=function(e,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+To(this))%(this._dur+this._rDelay)||(e?this._dur:0),r):this._time},t.totalProgress=function(e,r){return arguments.length?this.totalTime(this.totalDuration()*e,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+To(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(e,r){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,r):this._repeat?kr(this._tTime,n)+1:1},t.timeScale=function(e,r){if(!arguments.length)return this._rts===-nt?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?Un(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-nt?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||n>0&&n<o)&&this.totalTime(pn(-Math.abs(this._delay),o,n),r!==!1),es(this),oc(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e)if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Cr(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==nt,a;if(n)for(this._tTime-=nt,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+nt){n=!1;break}a=a._next}this.totalTime(r,n)}return this},t.startTime=function(e){if(arguments.length){this._start=ut(e);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&je(r,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(he(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var r=this.parent||this._dp;return r?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Un(r.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=ic);var r=zt;return zt=e,Js(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!=="nested"&&e.kill!==!1&&this.kill(),zt=r,this},t.globalTime=function(e){for(var r=this,n=arguments.length?e:r.rawTime();r;)n=r._start+n/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,Co(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var r=this._time;return this._rDelay=e,Co(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,r){return this.totalTime(Le(this,e),he(r))},t.restart=function(e,r){return this.play().totalTime(e?-this._delay:0,he(r)),this._dur||(this._zTime=-nt),this},t.play=function(e,r){return e!=null&&this.seek(e,r),this.reversed(!1).paused(!1)},t.reverse=function(e,r){return e!=null&&this.seek(e||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(e,r){return e!=null&&this.seek(e,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-nt:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-nt,this},t.isActive=function(){var e=this.parent||this._dp,r=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=r&&n<this.endTime(!0)-nt)},t.eventCallback=function(e,r,n){var a=this.vars;return arguments.length>1?(r?(a[e]=r,n&&(a[e+"Params"]=n),e==="onUpdate"&&(this._onUpdate=r)):delete a[e],this):a[e]},t.then=function(e){var r=this,n=r._prom;return new Promise(function(a){var o=mt(e)?e:ka,l=function(){var h=r.then;r.then=null,n&&n(),mt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=h),a(o),r.then=h};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){Nr(this)},s})();Me(ln.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-nt,_prom:0,_ps:!1,_rts:1});var le=(function(s){da(t,s);function t(e,r){var n;return e===void 0&&(e={}),n=s.call(this,e)||this,n.labels={},n.smoothChildTiming=!!e.smoothChildTiming,n.autoRemoveChildren=!!e.autoRemoveChildren,n._sort=he(e.sortChildren),dt&&je(e.parent||dt,oi(n),r),e.reversed&&n.reverse(),e.paused&&n.paused(!0),e.scrollTrigger&&Da(oi(n),e.scrollTrigger),n}var i=t.prototype;return i.to=function(r,n,a){return $r(0,arguments,this),this},i.from=function(r,n,a){return $r(1,arguments,this),this},i.fromTo=function(r,n,a,o){return $r(2,arguments,this),this},i.set=function(r,n,a){return n.duration=0,n.parent=this,Gr(n).repeatDelay||(n.repeat=0),n.immediateRender=!!n.immediateRender,new Ct(r,n,Le(this,a),1),this},i.call=function(r,n,a){return je(this,Ct.delayedCall(0,r,n),a)},i.staggerTo=function(r,n,a,o,l,c,h){return a.duration=n,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ct(r,a,Le(this,l)),this},i.staggerFrom=function(r,n,a,o,l,c,h){return a.runBackwards=1,Gr(a).immediateRender=he(a.immediateRender),this.staggerTo(r,n,a,o,l,c,h)},i.staggerFromTo=function(r,n,a,o,l,c,h,p){return o.startAt=a,Gr(o).immediateRender=he(o.immediateRender),this.staggerTo(r,n,o,l,c,h,p)},i.render=function(r,n,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=r<=0?0:ut(r),p=this._zTime<0!=r<0&&(this._initted||!c),f,u,g,d,y,_,w,k,v,T,M,x;if(this!==dt&&h>l&&r>=0&&(h=l),h!==this._tTime||a||p){if(o!==this._time&&c&&(h+=this._time-o,r+=this._time-o),f=h,v=this._start,k=this._ts,_=!k,p&&(c||(o=this._zTime),(r||!n)&&(this._zTime=r)),this._repeat){if(M=this._yoyo,y=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(y*100+r,n,a);if(f=ut(h%y),h===l?(d=this._repeat,f=c):(T=ut(h/y),d=~~T,d&&d===T&&(f=c,d--),f>c&&(f=c)),T=kr(this._tTime,y),!o&&this._tTime&&T!==d&&this._tTime-T*y-this._dur<=0&&(T=d),M&&d&1&&(f=c-f,x=1),d!==T&&!this._lock){var E=M&&T&1,S=E===(M&&d&1);if(d<T&&(E=!E),o=E?0:h%c?c:h,this._lock=1,this.render(o||(x?0:ut(d*y)),n,!c)._lock=0,this._tTime=h,!n&&this.parent&&ke(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=d),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,o=E?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=hc(this,ut(o),ut(f)),w&&(h-=f-(f=w._start))),this._tTime=h,this._time=f,this._act=!!k,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&h&&c&&!n&&!T&&(ke(this,"onStart"),this._tTime!==h))return this;if(f>=o&&r>=0)for(u=this._first;u;){if(g=u._next,(u._act||f>=u._start)&&u._ts&&w!==u){if(u.parent!==this)return this.render(r,n,a);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,n,a),f!==this._time||!this._ts&&!_){w=0,g&&(h+=this._zTime=-nt);break}}u=g}else{u=this._last;for(var b=r<0?r:f;u;){if(g=u._prev,(u._act||b<=u._end)&&u._ts&&w!==u){if(u.parent!==this)return this.render(r,n,a);if(u.render(u._ts>0?(b-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(b-u._start)*u._ts,n,a||zt&&Js(u)),f!==this._time||!this._ts&&!_){w=0,g&&(h+=this._zTime=b?-nt:nt);break}}u=g}}if(w&&!n&&(this.pause(),w.render(f>=o?0:-nt)._zTime=f>=o?1:-1,this._ts))return this._start=v,es(this),this.render(r,n,a);this._onUpdate&&!n&&ke(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(k)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Li(this,1),!n&&!(r<0&&!o)&&(h||o||!l)&&(ke(this,h===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},i.add=function(r,n){var a=this;if(ui(n)||(n=Le(this,n,r)),!(r instanceof ln)){if(jt(r))return r.forEach(function(o){return a.add(o,n)}),this;if(Rt(r))return this.addLabel(r,n);if(mt(r))r=Ct.delayedCall(0,r);else return this}return this!==r?je(this,r,n):this},i.getChildren=function(r,n,a,o){r===void 0&&(r=!0),n===void 0&&(n=!0),a===void 0&&(a=!0),o===void 0&&(o=-Ae);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ct?n&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,n,a)))),c=c._next;return l},i.getById=function(r){for(var n=this.getChildren(1,1,1),a=n.length;a--;)if(n[a].vars.id===r)return n[a]},i.remove=function(r){return Rt(r)?this.removeLabel(r):mt(r)?this.killTweensOf(r):(r.parent===this&&ts(this,r),r===this._recent&&(this._recent=this._last),Xi(this))},i.totalTime=function(r,n){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ut(Se.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),s.prototype.totalTime.call(this,r,n),this._forcing=0,this):this._tTime},i.addLabel=function(r,n){return this.labels[r]=Le(this,n),this},i.removeLabel=function(r){return delete this.labels[r],this},i.addPause=function(r,n,a){var o=Ct.delayedCall(0,n||sn,a);return o.data="isPause",this._hasPause=1,je(this,o,Le(this,r))},i.removePause=function(r){var n=this._first;for(r=Le(this,r);n;)n._start===r&&n.data==="isPause"&&Li(n),n=n._next},i.killTweensOf=function(r,n,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)xi!==o[l]&&o[l].kill(r,n);return this},i.getTweensOf=function(r,n){for(var a=[],o=Re(r),l=this._first,c=ui(n),h;l;)l instanceof Ct?rc(l._targets,o)&&(c?(!xi||l._initted&&l._ts)&&l.globalTime(0)<=n&&l.globalTime(l.totalDuration())>n:!n||l.isActive())&&a.push(l):(h=l.getTweensOf(o,n)).length&&a.push.apply(a,h),l=l._next;return a},i.tweenTo=function(r,n){n=n||{};var a=this,o=Le(a,r),l=n,c=l.startAt,h=l.onStart,p=l.onStartParams,f=l.immediateRender,u,g=Ct.to(a,Me({ease:n.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:n.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||nt,onStart:function(){if(a.pause(),!u){var y=n.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==y&&Tr(g,y,0,1).render(g._time,!0,!0),u=1}h&&h.apply(g,p||[])}},n));return f?g.render(0):g},i.tweenFromTo=function(r,n,a){return this.tweenTo(n,Me({startAt:{time:Le(this,r)}},a))},i.recent=function(){return this._recent},i.nextLabel=function(r){return r===void 0&&(r=this._time),Do(this,Le(this,r))},i.previousLabel=function(r){return r===void 0&&(r=this._time),Do(this,Le(this,r),1)},i.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+nt)},i.shiftChildren=function(r,n,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=ut(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(n)for(c in l)l[c]>=a&&(l[c]+=r);return Xi(this)},i.invalidate=function(r){var n=this._first;for(this._lock=0;n;)n.invalidate(r),n=n._next;return s.prototype.invalidate.call(this,r)},i.clear=function(r){r===void 0&&(r=!0);for(var n=this._first,a;n;)a=n._next,this.remove(n),n=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Xi(this)},i.totalDuration=function(r){var n=0,a=this,o=a._last,l=Ae,c,h,p;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(p=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,je(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(n-=h,(!p&&!a._dp||p&&p.smoothChildTiming)&&(a._start+=ut(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>n&&o._ts&&(n=o._end),o=c;Tr(a,a===dt&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(r){if(dt._ts&&(ba(dt,Un(r,dt)),wa=Se.frame),Se.frame>=So){So+=Ce.autoSleep||120;var n=dt._first;if((!n||!n._ts)&&Ce.autoSleep&&Se._listeners.length<2){for(;n&&!n._ts;)n=n._next;n||Se.sleep()}}},t})(ln);Me(le.prototype,{_lock:0,_hasPause:0,_forcing:0});var Dc=function(t,i,e,r,n,a,o){var l=new de(this._pt,t,i,0,1,Va,null,n),c=0,h=0,p,f,u,g,d,y,_,w;for(l.b=e,l.e=r,e+="",r+="",(_=~r.indexOf("random("))&&(r=on(r)),a&&(w=[e,r],a(w,t,i),e=w[0],r=w[1]),f=e.match(ss)||[];p=ss.exec(r);)g=p[0],d=r.substring(c,p.index),u?u=(u+1)%5:d.substr(-5)==="rgba("&&(u=1),g!==f[h++]&&(y=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:d||h===1?d:",",s:y,c:g.charAt(1)==="="?yr(y,g)-y:parseFloat(g)-y,m:u&&u<4?Math.round:0},c=ss.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(ya.test(r)||_)&&(l.e=0),this._pt=l,l},to=function(t,i,e,r,n,a,o,l,c,h){mt(r)&&(r=r(n||0,t,a));var p=t[i],f=e!=="get"?e:mt(p)?c?t[i.indexOf("set")||!mt(t["get"+i.substr(3)])?i:"get"+i.substr(3)](c):t[i]():p,u=mt(p)?c?Oc:Ga:io,g;if(Rt(r)&&(~r.indexOf("random(")&&(r=on(r)),r.charAt(1)==="="&&(g=yr(f,r)+(Xt(f)||0),(g||g===0)&&(r=g))),!h||f!==r||Es)return!isNaN(f*r)&&r!==""?(g=new de(this._pt,t,i,+f||0,r-(f||0),typeof p=="boolean"?Rc:$a,0,u),c&&(g.fp=c),o&&g.modifier(o,this,t),this._pt=g):(!p&&!(i in t)&&Zs(i,r),Dc.call(this,t,i,f,r,u,l||Ce.stringFilter,c))},Mc=function(t,i,e,r,n){if(mt(t)&&(t=Vr(t,n,i,e,r)),!ti(t)||t.style&&t.nodeType||jt(t)||pa(t))return Rt(t)?Vr(t,n,i,e,r):t;var a={},o;for(o in t)a[o]=Vr(t[o],n,i,e,r);return a},Wa=function(t,i,e,r,n,a){var o,l,c,h;if(we[t]&&(o=new we[t]).init(n,o.rawVars?i[t]:Mc(i[t],r,n,a,e),e,r,a)!==!1&&(e._pt=l=new de(e._pt,n,t,0,1,o.render,o,0,o.priority),e!==pr))for(c=e._ptLookup[e._targets.indexOf(n)],h=o._props.length;h--;)c[o._props[h]]=l;return o},xi,Es,eo=function s(t,i,e){var r=t.vars,n=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,h=r.runBackwards,p=r.yoyoEase,f=r.keyframes,u=r.autoRevert,g=t._dur,d=t._startAt,y=t._targets,_=t.parent,w=_&&_.data==="nested"?_.vars.targets:y,k=t._overwrite==="auto"&&!Gs,v=t.timeline,T=r.easeReverse||p,M,x,E,S,b,L,D,P,R,F,I,B,q;if(v&&(!f||!n)&&(n="none"),t._ease=Zi(n,rn.ease),t._rEase=T&&(Zi(T)||t._ease),t._from=!v&&!!r.runBackwards,t._from&&(t.ratio=1),!v||f&&!r.stagger){if(P=y[0]?Vi(y[0]).harness:0,B=P&&r[P.prop],M=Wn(r,js),d&&(d._zTime<0&&d.progress(1),i<0&&h&&o&&!u?d.render(-1,!0):d.revert(h&&g?Pn:ec),d._lazy=0),a){if(Li(t._startAt=Ct.set(y,Me({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!d&&he(l),startAt:null,delay:0,onUpdate:c&&function(){return ke(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,i<0&&(zt||!o&&!u)&&t._startAt.revert(Pn),o&&g&&i<=0&&e<=0){i&&(t._zTime=i);return}}else if(h&&g&&!d){if(i&&(o=!1),E=Me({overwrite:!1,data:"isFromStart",lazy:o&&!d&&he(l),immediateRender:o,stagger:0,parent:_},M),B&&(E[P.prop]=B),Li(t._startAt=Ct.set(y,E)),t._startAt._dp=0,t._startAt._sat=t,i<0&&(zt?t._startAt.revert(Pn):t._startAt.render(-1,!0)),t._zTime=i,!o)s(t._startAt,nt,nt);else if(!i)return}for(t._pt=t._ptCache=0,l=g&&he(l)||l&&!g,x=0;x<y.length;x++){if(b=y[x],D=b._gsap||Qs(y)[x]._gsap,t._ptLookup[x]=F={},ks[D.id]&&Ci.length&&Yn(),I=w===y?x:w.indexOf(b),P&&(R=new P).init(b,B||M,t,I,w)!==!1&&(t._pt=S=new de(t._pt,b,R.name,0,1,R.render,R,0,R.priority),R._props.forEach(function(J){F[J]=S}),R.priority&&(L=1)),!P||B)for(E in M)we[E]&&(R=Wa(E,M,t,I,b,w))?R.priority&&(L=1):F[E]=S=to.call(t,b,E,"get",M[E],I,w,0,r.stringFilter);t._op&&t._op[x]&&t.kill(b,t._op[x]),k&&t._pt&&(xi=t,dt.killTweensOf(b,F,t.globalTime(i)),q=!t.parent,xi=0),t._pt&&l&&(ks[D.id]=1)}L&&Xa(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!q,f&&i<=0&&v.render(Ae,!0,!0)},Ec=function(t,i,e,r,n,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[i],h,p,f,u;if(!c)for(c=t._ptCache[i]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][i],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==i&&h.fp!==i;)h=h._next;if(!h)return Es=1,t.vars[i]="+=0",eo(t,o),Es=0,l?nn(i+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)p=c[u],h=p._pt||p,h.s=(r||r===0)&&!n?r:h.s+(r||0)+a*h.c,h.c=e-h.s,p.e&&(p.e=bt(e)+Xt(p.e)),p.b&&(p.b=h.s+Xt(p.b))},Lc=function(t,i){var e=t[0]?Vi(t[0]).harness:0,r=e&&e.aliases,n,a,o,l;if(!r)return i;n=Sr({},i);for(a in r)if(a in n)for(l=r[a].split(","),o=l.length;o--;)n[l[o]]=n[a];return n},Pc=function(t,i,e,r){var n=i.ease||r||"power1.inOut",a,o;if(jt(i))o=e[t]||(e[t]=[]),i.forEach(function(l,c){return o.push({t:c/(i.length-1)*100,v:l,e:n})});else for(a in i)o=e[a]||(e[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:i[a],e:n})},Vr=function(t,i,e,r,n){return mt(t)?t.call(i,e,r,n):Rt(t)&&~t.indexOf("random(")?on(t):t},$n=Ks+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ua={};ue($n+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Ua[s]=1});$n=$n.split(",");var Ct=(function(s){da(t,s);function t(e,r,n,a){var o;typeof r=="number"&&(n.duration=r,r=n,n=null),o=s.call(this,a?r:Gr(r))||this;var l=o.vars,c=l.duration,h=l.delay,p=l.immediateRender,f=l.stagger,u=l.overwrite,g=l.keyframes,d=l.defaults,y=l.scrollTrigger,_=r.parent||dt,w=(jt(e)||pa(e)?ui(e[0]):"length"in r)?[e]:Re(e),k,v,T,M,x,E,S,b;if(o._targets=w.length?Qs(w):nn("GSAP target "+e+" not found. https://gsap.com",!Ce.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=u,g||f||mn(c)||mn(h)){r=o.vars;var L=r.easeReverse||r.yoyoEase;if(k=o.timeline=new le({data:"nested",defaults:d||{},targets:_&&_.data==="nested"?_.vars.targets:w}),k.kill(),k.parent=k._dp=oi(o),k._start=0,f||mn(c)||mn(h)){if(M=w.length,S=f&&Pa(f),ti(f))for(x in f)~$n.indexOf(x)&&(b||(b={}),b[x]=f[x]);for(v=0;v<M;v++)T=Wn(r,Ua),T.stagger=0,L&&(T.easeReverse=L),b&&Sr(T,b),E=w[v],T.duration=+Vr(c,oi(o),v,E,w),T.delay=(+Vr(h,oi(o),v,E,w)||0)-o._delay,!f&&M===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),k.to(E,T,S?S(v,E,w):0),k._ease=Q.none;k.duration()?c=h=0:o.timeline=0}else if(g){Gr(Me(k.vars.defaults,{ease:"none"})),k._ease=Zi(g.ease||r.ease||"none");var D=0,P,R,F;if(jt(g))g.forEach(function(I){return k.to(w,I,">")}),k.duration();else{T={};for(x in g)x==="ease"||x==="easeEach"||Pc(x,g[x],T,g.easeEach);for(x in T)for(P=T[x].sort(function(I,B){return I.t-B.t}),D=0,v=0;v<P.length;v++)R=P[v],F={ease:R.e,duration:(R.t-(v?P[v-1].t:0))/100*c},F[x]=R.v,k.to(w,F,D),D+=F.duration;k.duration()<c&&k.to({},{duration:c-k.duration()})}}c||o.duration(c=k.duration())}else o.timeline=0;return u===!0&&!Gs&&(xi=oi(o),dt.killTweensOf(w),xi=0),je(_,oi(o),n),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(p||!c&&!g&&o._start===ut(_._time)&&he(p)&&ac(oi(o))&&_.data!=="nested")&&(o._tTime=-nt,o.render(Math.max(0,-h)||0)),y&&Da(oi(o),y),o}var i=t.prototype;return i.render=function(r,n,a){var o=this._time,l=this._tDur,c=this._dur,h=r<0,p=r>l-nt&&!h?l:r<nt?0:r,f,u,g,d,y,_,w,k;if(!c)cc(this,r,n,a);else if(p!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=p,k=this.timeline,this._repeat){if(d=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(d*100+r,n,a);if(f=ut(p%d),p===l?(g=this._repeat,f=c):(y=ut(p/d),g=~~y,g&&g===y?(f=c,g--):f>c&&(f=c)),_=this._yoyo&&g&1,_&&(f=c-f),y=kr(this._tTime,d),f===o&&!a&&this._initted&&g===y)return this._tTime=p,this;g!==y&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==d&&this._initted&&(this._lock=a=1,this.render(ut(d*g),!0).invalidate()._lock=0)}if(!this._initted){if(Ma(this,h?r:f,a,n,p))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==y))return this;if(c!==this._dur)return this.render(r,n,a)}if(this._rEase){var v=f<o;if(v!==this._inv){var T=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=T?(v?-1:1)/T:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=w=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=w=this._ease(f/c);if(this._from&&(this.ratio=w=1-w),this._tTime=p,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&p&&!n&&!y&&(ke(this,"onStart"),this._tTime!==p))return this;for(u=this._pt;u;)u.r(w,u.d),u=u._next;k&&k.render(r<0?r:k._dur*k._ease(f/this._dur),n,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!n&&(h&&Ts(this,r,n,a),ke(this,"onUpdate")),this._repeat&&g!==y&&this.vars.onRepeat&&!n&&this.parent&&ke(this,"onRepeat"),(p===this._tDur||!p)&&this._tTime===p&&(h&&!this._onUpdate&&Ts(this,r,!0,!0),(r||!c)&&(p===this._tDur&&this._ts>0||!p&&this._ts<0)&&Li(this,1),!n&&!(h&&!o)&&(p||o||_)&&(ke(this,p===l?"onComplete":"onReverseComplete",!0),this._prom&&!(p<l&&this.timeScale()>0)&&this._prom()))}return this},i.targets=function(){return this._targets},i.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),s.prototype.invalidate.call(this,r)},i.resetTo=function(r,n,a,o,l){an||Se.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||eo(this,c),h=this._ease(c/this._dur),Ec(this,r,n,a,o,h,c,l)?this.resetTo(r,n,a,o,1):(is(this,0),this.parent||Ta(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},i.kill=function(r,n){if(n===void 0&&(n="all"),!r&&(!n||n==="all"))return this._lazy=this._pt=0,this.parent?Nr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!zt),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,n,xi&&xi.vars.overwrite!==!0)._first||Nr(this),this.parent&&a!==this.timeline.totalDuration()&&Tr(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Re(r):o,c=this._ptLookup,h=this._pt,p,f,u,g,d,y,_;if((!n||n==="all")&&sc(o,l))return n==="all"&&(this._pt=0),Nr(this);for(p=this._op=this._op||[],n!=="all"&&(Rt(n)&&(d={},ue(n,function(w){return d[w]=1}),n=d),n=Lc(o,n)),_=o.length;_--;)if(~l.indexOf(o[_])){f=c[_],n==="all"?(p[_]=n,g=f,u={}):(u=p[_]=p[_]||{},g=n);for(d in g)y=f&&f[d],y&&((!("kill"in y.d)||y.d.kill(d)===!0)&&ts(this,y,"_pt"),delete f[d]),u!=="all"&&(u[d]=1)}return this._initted&&!this._pt&&h&&Nr(this),this},t.to=function(r,n){return new t(r,n,arguments[2])},t.from=function(r,n){return $r(1,arguments)},t.delayedCall=function(r,n,a,o){return new t(n,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:n,onReverseComplete:n,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(r,n,a){return $r(2,arguments)},t.set=function(r,n){return n.duration=0,n.repeatDelay||(n.repeat=0),new t(r,n)},t.killTweensOf=function(r,n,a){return dt.killTweensOf(r,n,a)},t})(ln);Me(Ct.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ue("staggerTo,staggerFrom,staggerFromTo",function(s){Ct[s]=function(){var t=new le,i=Cs.call(arguments,0);return i.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,i)}});var io=function(t,i,e){return t[i]=e},Ga=function(t,i,e){return t[i](e)},Oc=function(t,i,e,r){return t[i](r.fp,e)},Ac=function(t,i,e){return t.setAttribute(i,e)},ro=function(t,i){return mt(t[i])?Ga:$s(t[i])&&t.setAttribute?Ac:io},$a=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e6)/1e6,i)},Rc=function(t,i){return i.set(i.t,i.p,!!(i.s+i.c*t),i)},Va=function(t,i){var e=i._pt,r="";if(!t&&i.b)r=i.b;else if(t===1&&i.e)r=i.e;else{for(;e;)r=e.p+(e.m?e.m(e.s+e.c*t):Math.round((e.s+e.c*t)*1e4)/1e4)+r,e=e._next;r+=i.c}i.set(i.t,i.p,r,i)},no=function(t,i){for(var e=i._pt;e;)e.r(t,e.d),e=e._next},Fc=function(t,i,e,r){for(var n=this._pt,a;n;)a=n._next,n.p===r&&n.modifier(t,i,e),n=a},Ic=function(t){for(var i=this._pt,e,r;i;)r=i._next,i.p===t&&!i.op||i.op===t?ts(this,i,"_pt"):i.dep||(e=1),i=r;return!e},Bc=function(t,i,e,r){r.mSet(t,i,r.m.call(r.tween,e,r.mt),r)},Xa=function(t){for(var i=t._pt,e,r,n,a;i;){for(e=i._next,r=n;r&&r.pr>i.pr;)r=r._next;(i._prev=r?r._prev:a)?i._prev._next=i:n=i,(i._next=r)?r._prev=i:a=i,i=e}t._pt=n},de=(function(){function s(i,e,r,n,a,o,l,c,h){this.t=e,this.s=n,this.c=a,this.p=r,this.r=o||$a,this.d=l||this,this.set=c||io,this.pr=h||0,this._next=i,i&&(i._prev=this)}var t=s.prototype;return t.modifier=function(e,r,n){this.mSet=this.mSet||this.set,this.set=Bc,this.m=e,this.mt=n,this.tween=r},s})();ue(Ks+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return js[s]=1});De.TweenMax=De.TweenLite=Ct;De.TimelineLite=De.TimelineMax=le;dt=new le({sortChildren:!1,defaults:rn,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ce.stringFilter=Ha;var ji=[],An={},Nc=[],Eo=0,zc=0,hs=function(t){return(An[t]||Nc).map(function(i){return i()})},cn=function(){var t=Date.now(),i=[];t-Eo>2&&(hs("matchMediaInit"),ji.forEach(function(e){var r=e.queries,n=e.conditions,a,o,l,c;for(o in r)a=Xe.matchMedia(r[o]).matches,a&&(l=1),a!==n[o]&&(n[o]=a,c=1);c&&(e.revert(),l&&i.push(e))}),hs("matchMediaRevert"),i.forEach(function(e){return e.onMatch(e,function(r){return e.add(null,r)})}),Eo=t,hs("matchMedia"))},Za=(function(){function s(i,e){this.selector=e&&Ds(e),this.data=[],this._r=[],this.isReverted=!1,this.id=zc++,i&&this.add(i)}var t=s.prototype;return t.add=function(e,r,n){mt(e)&&(n=r,r=e,e=mt);var a=this,o=function(){var c=ct,h=a.selector,p;return c&&c!==a&&c.data.push(a),n&&(a.selector=Ds(n)),ct=a,p=r.apply(a,arguments),mt(p)&&a._r.push(p),ct=c,a.selector=h,a.isReverted=!1,p};return a.last=o,e===mt?o(a,function(l){return a.add(null,l)}):e?a[e]=o:o},t.ignore=function(e){var r=ct;ct=null,e(this),ct=r},t.getTweens=function(){var e=[];return this.data.forEach(function(r){return r instanceof s?e.push.apply(e,r.getTweens()):r instanceof Ct&&!(r.parent&&r.parent.data==="nested")&&e.push(r)}),e},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,r){var n=this;if(e?(function(){for(var o=n.getTweens(),l=n.data.length,c;l--;)c=n.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,p){return p.g-h.g||-1/0}).forEach(function(h){return h.t.revert(e)}),l=n.data.length;l--;)c=n.data[l],c instanceof le?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ct)&&c.revert&&c.revert(e);n._r.forEach(function(h){return h(e,n)}),n.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=ji.length;a--;)ji[a].id===this.id&&ji.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(cn):o.removeEventListener("change",cn)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},s})(),Hc=(function(){function s(i){this.contexts=[],this.scope=i,ct&&ct.data.push(this)}var t=s.prototype;return t.add=function(e,r,n){ti(e)||(e={matches:e});var a=new Za(0,n||this.scope),o=a.conditions={},l,c,h;ct&&!a.selector&&(a.selector=ct.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=e;for(c in e)c==="all"?h=1:(l=Xe.matchMedia(e[c]),l&&(ji.indexOf(a)<0&&ji.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(cn):l.addEventListener("change",cn),(a._mqs||(a._mqs=[])).push(l)));return h&&r(a,function(p){return a.add(null,p)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(r){return r.kill(e,!0)})},s})(),Vn={registerPlugin:function(){for(var t=arguments.length,i=new Array(t),e=0;e<t;e++)i[e]=arguments[e];i.forEach(function(r){return Ba(r)})},timeline:function(t){return new le(t)},getTweensOf:function(t,i){return dt.getTweensOf(t,i)},getProperty:function(t,i,e,r){Rt(t)&&(t=Re(t)[0]);var n=Vi(t||{}).get,a=e?ka:Sa;return e==="native"&&(e=""),t&&(i?a((we[i]&&we[i].get||n)(t,i,e,r)):function(o,l,c){return a((we[o]&&we[o].get||n)(t,o,l,c))})},quickSetter:function(t,i,e){if(t=Re(t),t.length>1){var r=t.map(function(h){return pe.quickSetter(h,i,e)}),n=r.length;return function(h){for(var p=n;p--;)r[p](h)}}t=t[0]||{};var a=we[i],o=Vi(t),l=o.harness&&(o.harness.aliases||{})[i]||i,c=a?function(h){var p=new a;pr._pt=0,p.init(t,e?h+e:h,pr,0,[t]),p.render(1,p),pr._pt&&no(1,pr)}:o.set(t,l);return a?c:function(h){return c(t,l,e?h+e:h,o,1)}},quickTo:function(t,i,e){var r,n=pe.to(t,Me((r={},r[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{})),a=function(l,c,h){return n.resetTo(i,l,c,h)};return a.tween=n,a},isTweening:function(t){return dt.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Zi(t.ease,rn.ease)),ko(rn,t||{})},config:function(t){return ko(Ce,t||{})},registerEffect:function(t){var i=t.name,e=t.effect,r=t.plugins,n=t.defaults,a=t.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!we[o]&&!De[o]&&nn(i+" effect requires "+o+" plugin.")}),os[i]=function(o,l,c){return e(Re(o),Me(l||{},n),c)},a&&(le.prototype[i]=function(o,l,c){return this.add(os[i](o,ti(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,i){Q[t]=Zi(i)},parseEase:function(t,i){return arguments.length?Zi(t,i):Q},getById:function(t){return dt.getById(t)},exportRoot:function(t,i){t===void 0&&(t={});var e=new le(t),r,n;for(e.smoothChildTiming=he(t.smoothChildTiming),dt.remove(e),e._dp=0,e._time=e._tTime=dt._time,r=dt._first;r;)n=r._next,(i||!(!r._dur&&r instanceof Ct&&r.vars.onComplete===r._targets[0]))&&je(e,r,r._start-r._delay),r=n;return je(dt,e,0),e},context:function(t,i){return t?new Za(t,i):ct},matchMedia:function(t){return new Hc(t)},matchMediaRefresh:function(){return ji.forEach(function(t){var i=t.conditions,e,r;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||cn()},addEventListener:function(t,i){var e=An[t]||(An[t]=[]);~e.indexOf(i)||e.push(i)},removeEventListener:function(t,i){var e=An[t],r=e&&e.indexOf(i);r>=0&&e.splice(r,1)},utils:{wrap:_c,wrapYoyo:mc,distribute:Pa,random:Aa,snap:Oa,normalize:yc,getUnit:Xt,clamp:dc,splitColor:Na,toArray:Re,selector:Ds,mapRange:Fa,pipe:pc,unitize:gc,interpolate:vc,shuffle:La},install:ma,effects:os,ticker:Se,updateRoot:le.updateRoot,plugins:we,globalTimeline:dt,core:{PropTween:de,globals:va,Tween:Ct,Timeline:le,Animation:ln,getCache:Vi,_removeLinkedListItem:ts,reverting:function(){return zt},context:function(t){return t&&ct&&(ct.data.push(t),t._ctx=ct),ct},suppressOverwrites:function(t){return Gs=t}}};ue("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Vn[s]=Ct[s]});Se.add(le.updateRoot);pr=Vn.to({},{duration:0});var qc=function(t,i){for(var e=t._pt;e&&e.p!==i&&e.op!==i&&e.fp!==i;)e=e._next;return e},Yc=function(t,i){var e=t._targets,r,n,a;for(r in i)for(n=e.length;n--;)a=t._ptLookup[n][r],a&&(a=a.d)&&(a._pt&&(a=qc(a,r)),a&&a.modifier&&a.modifier(i[r],t,e[n],r))},us=function(t,i){return{name:t,headless:1,rawVars:1,init:function(r,n,a){a._onInit=function(o){var l,c;if(Rt(n)&&(l={},ue(n,function(h){return l[h]=1}),n=l),i){l={};for(c in n)l[c]=i(n[c]);n=l}Yc(o,n)}}}},pe=Vn.registerPlugin({name:"attr",init:function(t,i,e,r,n){var a,o,l;this.tween=e;for(a in i)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",i[a],r,n,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,i){for(var e=i._pt;e;)zt?e.set(e.t,e.p,e.b,e):e.r(t,e.d),e=e._next}},{name:"endArray",headless:1,init:function(t,i){for(var e=i.length;e--;)this.add(t,e,t[e]||0,i[e],0,0,0,0,0,1)}},us("roundProps",Ms),us("modifiers"),us("snap",Oa))||Vn;Ct.version=le.version=pe.version="3.15.1";_a=1;Vs()&&Cr();Q.Power0;Q.Power1;Q.Power2;Q.Power3;Q.Power4;Q.Linear;Q.Quad;Q.Cubic;Q.Quart;Q.Quint;Q.Strong;Q.Elastic;Q.Back;Q.SteppedEase;Q.Bounce;Q.Sine;Q.Expo;Q.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Lo,bi,_r,so,Gi,Po,oo,Wc=function(){return typeof window<"u"},di={},Yi=180/Math.PI,mr=Math.PI/180,ar=Math.atan2,Oo=1e8,ao=/([A-Z])/g,Uc=/(left|right|width|margin|padding|x)/i,Gc=/[\s,\(]\S/,Ke={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ls=function(t,i){return i.set(i.t,i.p,Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},$c=function(t,i){return i.set(i.t,i.p,t===1?i.e:Math.round((i.s+i.c*t)*1e4)/1e4+i.u,i)},Vc=function(t,i){return i.set(i.t,i.p,t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},Xc=function(t,i){return i.set(i.t,i.p,t===1?i.e:t?Math.round((i.s+i.c*t)*1e4)/1e4+i.u:i.b,i)},Zc=function(t,i){var e=i.s+i.c*t;i.set(i.t,i.p,~~(e+(e<0?-.5:.5))+i.u,i)},ja=function(t,i){return i.set(i.t,i.p,t?i.e:i.b,i)},Ka=function(t,i){return i.set(i.t,i.p,t!==1?i.b:i.e,i)},jc=function(t,i,e){return t.style[i]=e},Kc=function(t,i,e){return t.style.setProperty(i,e)},Qc=function(t,i,e){return t._gsap[i]=e},Jc=function(t,i,e){return t._gsap.scaleX=t._gsap.scaleY=e},th=function(t,i,e,r,n){var a=t._gsap;a.scaleX=a.scaleY=e,a.renderTransform(n,a)},eh=function(t,i,e,r,n){var a=t._gsap;a[i]=e,a.renderTransform(n,a)},ft="transform",fe=ft+"Origin",ih=function s(t,i){var e=this,r=this.target,n=r.style,a=r._gsap;if(t in di&&n){if(this.tfm=this.tfm||{},t!=="transform")t=Ke[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return e.tfm[o]=ai(r,o)}):this.tfm[t]=a.x?a[t]:ai(r,t),t===fe&&(this.tfm.zOrigin=a.zOrigin);else return Ke.transform.split(",").forEach(function(o){return s.call(e,o,i)});if(this.props.indexOf(ft)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(fe,i,"")),t=ft}(n||i)&&this.props.push(t,i,n[t])},Qa=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},rh=function(){var t=this.props,i=this.target,e=i.style,r=i._gsap,n,a;for(n=0;n<t.length;n+=3)t[n+1]?t[n+1]===2?i[t[n]](t[n+2]):i[t[n]]=t[n+2]:t[n+2]?e[t[n]]=t[n+2]:e.removeProperty(t[n].substr(0,2)==="--"?t[n]:t[n].replace(ao,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),n=oo(),(!n||!n.isStart)&&!e[ft]&&(Qa(e),r.zOrigin&&e[fe]&&(e[fe]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Ja=function(t,i){var e={target:t,props:[],revert:rh,save:ih};return t._gsap||pe.core.getCache(t),i&&t.style&&t.nodeType&&i.split(",").forEach(function(r){return e.save(r)}),e},tl,Ps=function(t,i){var e=bi.createElementNS?bi.createElementNS((i||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):bi.createElement(t);return e&&e.style?e:bi.createElement(t)},Te=function s(t,i,e){var r=getComputedStyle(t);return r[i]||r.getPropertyValue(i.replace(ao,"-$1").toLowerCase())||r.getPropertyValue(i)||!e&&s(t,Dr(i)||i,1)||""},Ao="O,Moz,ms,Ms,Webkit".split(","),Dr=function(t,i,e){var r=i||Gi,n=r.style,a=5;if(t in n&&!e)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Ao[a]+t in n););return a<0?null:(a===3?"ms":a>=0?Ao[a]:"")+t},Os=function(){Wc()&&window.document&&(Lo=window,bi=Lo.document,_r=bi.documentElement,Gi=Ps("div")||{style:{}},Ps("div"),ft=Dr(ft),fe=ft+"Origin",Gi.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",tl=!!Dr("perspective"),oo=pe.core.reverting,so=1)},Ro=function(t){var i=t.ownerSVGElement,e=Ps("svg",i&&i.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),n;r.style.display="block",e.appendChild(r),_r.appendChild(e);try{n=r.getBBox()}catch{}return e.removeChild(r),_r.removeChild(e),n},Fo=function(t,i){for(var e=i.length;e--;)if(t.hasAttribute(i[e]))return t.getAttribute(i[e])},el=function(t){var i,e;try{i=t.getBBox()}catch{i=Ro(t),e=1}return i&&(i.width||i.height)||e||(i=Ro(t)),i&&!i.width&&!i.x&&!i.y?{x:+Fo(t,["x","cx","x1"])||0,y:+Fo(t,["y","cy","y1"])||0,width:0,height:0}:i},il=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&el(t))},Pi=function(t,i){if(i){var e=t.style,r;i in di&&i!==fe&&(i=ft),e.removeProperty?(r=i.substr(0,2),(r==="ms"||i.substr(0,6)==="webkit")&&(i="-"+i),e.removeProperty(r==="--"?i:i.replace(ao,"-$1").toLowerCase())):e.removeAttribute(i)}},Si=function(t,i,e,r,n,a){var o=new de(t._pt,i,e,0,1,a?Ka:ja);return t._pt=o,o.b=r,o.e=n,t._props.push(e),o},Io={deg:1,rad:1,turn:1},nh={grid:1,flex:1},Oi=function s(t,i,e,r){var n=parseFloat(e)||0,a=(e+"").trim().substr((n+"").length)||"px",o=Gi.style,l=Uc.test(i),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),p=100,f=r==="px",u=r==="%",g,d,y,_;if(r===a||!n||Io[r]||Io[a])return n;if(a!=="px"&&!f&&(n=s(t,i,e,"px")),_=t.getCTM&&il(t),(u||a==="%")&&(di[i]||~i.indexOf("adius")))return g=_?t.getBBox()[l?"width":"height"]:t[h],bt(u?n/g*p:n/100*g);if(o[l?"width":"height"]=p+(f?a:r),d=r!=="rem"&&~i.indexOf("adius")||r==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(d=(t.ownerSVGElement||{}).parentNode),(!d||d===bi||!d.appendChild)&&(d=bi.body),y=d._gsap,y&&u&&y.width&&l&&y.time===Se.time&&!y.uncache)return bt(n/y.width*p);if(u&&(i==="height"||i==="width")){var w=t.style[i];t.style[i]=p+r,g=t[h],w?t.style[i]=w:Pi(t,i)}else(u||a==="%")&&!nh[Te(d,"display")]&&(o.position=Te(t,"position")),d===t&&(o.position="static"),d.appendChild(Gi),g=Gi[h],d.removeChild(Gi),o.position="absolute";return l&&u&&(y=Vi(d),y.time=Se.time,y.width=d[h]),bt(f?g*n/p:g&&n?p/g*n:0)},ai=function(t,i,e,r){var n;return so||Os(),i in Ke&&i!=="transform"&&(i=Ke[i],~i.indexOf(",")&&(i=i.split(",")[0])),di[i]&&i!=="transform"?(n=un(t,r),n=i!=="transformOrigin"?n[i]:n.svg?n.origin:Zn(Te(t,fe))+" "+n.zOrigin+"px"):(n=t.style[i],(!n||n==="auto"||r||~(n+"").indexOf("calc("))&&(n=Xn[i]&&Xn[i](t,i,e)||Te(t,i)||xa(t,i)||(i==="opacity"?1:0))),e&&!~(n+"").trim().indexOf(" ")?Oi(t,i,n,e)+e:n},sh=function(t,i,e,r){if(!e||e==="none"){var n=Dr(i,t,1),a=n&&Te(t,n,1);a&&a!==e?(i=n,e=a):i==="borderColor"&&(e=Te(t,"borderTopColor"))}var o=new de(this._pt,t.style,i,0,1,Va),l=0,c=0,h,p,f,u,g,d,y,_,w,k,v,T;if(o.b=e,o.e=r,e+="",r+="",r.substring(0,6)==="var(--"&&(r=Te(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(d=t.style[i],t.style[i]=r,r=Te(t,i)||r,d?t.style[i]=d:Pi(t,i)),h=[e,r],Ha(h),e=h[0],r=h[1],f=e.match(fr)||[],T=r.match(fr)||[],T.length){for(;p=fr.exec(r);)y=p[0],w=r.substring(l,p.index),g?g=(g+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(g=1),y!==(d=f[c++]||"")&&(u=parseFloat(d)||0,v=d.substr((u+"").length),y.charAt(1)==="="&&(y=yr(u,y)+v),_=parseFloat(y),k=y.substr((_+"").length),l=fr.lastIndex-k.length,k||(k=k||Ce.units[i]||v,l===r.length&&(r+=k,o.e+=k)),v!==k&&(u=Oi(t,i,d,k)||0),o._pt={_next:o._pt,p:w||c===1?w:",",s:u,c:_-u,m:g&&g<4||i==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=i==="display"&&r==="none"?Ka:ja;return ya.test(r)&&(o.e=0),this._pt=o,o},Bo={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},oh=function(t){var i=t.split(" "),e=i[0],r=i[1]||"50%";return(e==="top"||e==="bottom"||r==="left"||r==="right")&&(t=e,e=r,r=t),i[0]=Bo[e]||e,i[1]=Bo[r]||r,i.join(" ")},ah=function(t,i){if(i.tween&&i.tween._time===i.tween._dur){var e=i.t,r=e.style,n=i.u,a=e._gsap,o,l,c;if(n==="all"||n===!0)r.cssText="",l=1;else for(n=n.split(","),c=n.length;--c>-1;)o=n[c],di[o]&&(l=1,o=o==="transformOrigin"?fe:ft),Pi(e,o);l&&(Pi(e,ft),a&&(a.svg&&e.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",un(e,1),a.uncache=1,Qa(r)))}},Xn={clearProps:function(t,i,e,r,n){if(n.data!=="isFromStart"){var a=t._pt=new de(t._pt,i,e,0,0,ah);return a.u=r,a.pr=-10,a.tween=n,t._props.push(e),1}}},hn=[1,0,0,1,0,0],rl={},nl=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},No=function(t){var i=Te(t,ft);return nl(i)?hn:i.substr(7).match(ga).map(bt)},lo=function(t,i){var e=t._gsap||Vi(t),r=t.style,n=No(t),a,o,l,c;return e.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,n=[l.a,l.b,l.c,l.d,l.e,l.f],n.join(",")==="1,0,0,1,0,0"?hn:n):(n===hn&&!t.offsetParent&&t!==_r&&!e.svg&&(l=r.display,r.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,_r.appendChild(t)),n=No(t),l?r.display=l:Pi(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):_r.removeChild(t))),i&&n.length>6?[n[0],n[1],n[4],n[5],n[12],n[13]]:n)},As=function(t,i,e,r,n,a){var o=t._gsap,l=n||lo(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,p=o.xOffset||0,f=o.yOffset||0,u=l[0],g=l[1],d=l[2],y=l[3],_=l[4],w=l[5],k=i.split(" "),v=parseFloat(k[0])||0,T=parseFloat(k[1])||0,M,x,E,S;e?l!==hn&&(x=u*y-g*d)&&(E=v*(y/x)+T*(-d/x)+(d*w-y*_)/x,S=v*(-g/x)+T*(u/x)-(u*w-g*_)/x,v=E,T=S):(M=el(t),v=M.x+(~k[0].indexOf("%")?v/100*M.width:v),T=M.y+(~(k[1]||k[0]).indexOf("%")?T/100*M.height:T)),r||r!==!1&&o.smooth?(_=v-c,w=T-h,o.xOffset=p+(_*u+w*d)-_,o.yOffset=f+(_*g+w*y)-w):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=T,o.smooth=!!r,o.origin=i,o.originIsAbsolute=!!e,t.style[fe]="0px 0px",a&&(Si(a,o,"xOrigin",c,v),Si(a,o,"yOrigin",h,T),Si(a,o,"xOffset",p,o.xOffset),Si(a,o,"yOffset",f,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+T)},un=function(t,i){var e=t._gsap||new Ya(t);if("x"in e&&!i&&!e.uncache)return e;var r=t.style,n=e.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Te(t,fe)||"0",h,p,f,u,g,d,y,_,w,k,v,T,M,x,E,S,b,L,D,P,R,F,I,B,q,J,m,at,Kt,Be,pt,Ft;return h=p=f=d=y=_=w=k=v=0,u=g=1,e.svg=!!(t.getCTM&&il(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[ft]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ft]!=="none"?l[ft]:"")),r.scale=r.rotate=r.translate="none"),x=lo(t,e.svg),e.svg&&(e.uncache?(q=t.getBBox(),c=e.xOrigin-q.x+"px "+(e.yOrigin-q.y)+"px",B=""):B=!i&&t.getAttribute("data-svg-origin"),As(t,B||c,!!B||e.originIsAbsolute,e.smooth!==!1,x)),T=e.xOrigin||0,M=e.yOrigin||0,x!==hn&&(L=x[0],D=x[1],P=x[2],R=x[3],h=F=x[4],p=I=x[5],x.length===6?(u=Math.sqrt(L*L+D*D),g=Math.sqrt(R*R+P*P),d=L||D?ar(D,L)*Yi:0,w=P||R?ar(P,R)*Yi+d:0,w&&(g*=Math.abs(Math.cos(w*mr))),e.svg&&(h-=T-(T*L+M*P),p-=M-(T*D+M*R))):(Ft=x[6],Be=x[7],m=x[8],at=x[9],Kt=x[10],pt=x[11],h=x[12],p=x[13],f=x[14],E=ar(Ft,Kt),y=E*Yi,E&&(S=Math.cos(-E),b=Math.sin(-E),B=F*S+m*b,q=I*S+at*b,J=Ft*S+Kt*b,m=F*-b+m*S,at=I*-b+at*S,Kt=Ft*-b+Kt*S,pt=Be*-b+pt*S,F=B,I=q,Ft=J),E=ar(-P,Kt),_=E*Yi,E&&(S=Math.cos(-E),b=Math.sin(-E),B=L*S-m*b,q=D*S-at*b,J=P*S-Kt*b,pt=R*b+pt*S,L=B,D=q,P=J),E=ar(D,L),d=E*Yi,E&&(S=Math.cos(E),b=Math.sin(E),B=L*S+D*b,q=F*S+I*b,D=D*S-L*b,I=I*S-F*b,L=B,F=q),y&&Math.abs(y)+Math.abs(d)>359.9&&(y=d=0,_=180-_),u=bt(Math.sqrt(L*L+D*D+P*P)),g=bt(Math.sqrt(I*I+Ft*Ft)),E=ar(F,I),w=Math.abs(E)>2e-4?E*Yi:0,v=pt?1/(pt<0?-pt:pt):0),e.svg&&(B=t.getAttribute("transform"),e.forceCSS=t.setAttribute("transform","")||!nl(Te(t,ft)),B&&t.setAttribute("transform",B))),Math.abs(w)>90&&Math.abs(w)<270&&(n?(u*=-1,w+=d<=0?180:-180,d+=d<=0?180:-180):(g*=-1,w+=w<=0?180:-180)),i=i||e.uncache,e.x=h-((e.xPercent=h&&(!i&&e.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*e.xPercent/100:0)+a,e.y=p-((e.yPercent=p&&(!i&&e.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-p)?-50:0)))?t.offsetHeight*e.yPercent/100:0)+a,e.z=f+a,e.scaleX=bt(u),e.scaleY=bt(g),e.rotation=bt(d)+o,e.rotationX=bt(y)+o,e.rotationY=bt(_)+o,e.skewX=w+o,e.skewY=k+o,e.transformPerspective=v+a,(e.zOrigin=parseFloat(c.split(" ")[2])||!i&&e.zOrigin||0)&&(r[fe]=Zn(c)),e.xOffset=e.yOffset=0,e.force3D=Ce.force3D,e.renderTransform=e.svg?ch:tl?sl:lh,e.uncache=0,e},Zn=function(t){return(t=t.split(" "))[0]+" "+t[1]},ds=function(t,i,e){var r=Xt(i);return bt(parseFloat(i)+parseFloat(Oi(t,"x",e+"px",r)))+r},lh=function(t,i){i.z="0px",i.rotationY=i.rotationX="0deg",i.force3D=0,sl(t,i)},Hi="0deg",Rr="0px",qi=") ",sl=function(t,i){var e=i||this,r=e.xPercent,n=e.yPercent,a=e.x,o=e.y,l=e.z,c=e.rotation,h=e.rotationY,p=e.rotationX,f=e.skewX,u=e.skewY,g=e.scaleX,d=e.scaleY,y=e.transformPerspective,_=e.force3D,w=e.target,k=e.zOrigin,v="",T=_==="auto"&&t&&t!==1||_===!0;if(k&&(p!==Hi||h!==Hi)){var M=parseFloat(h)*mr,x=Math.sin(M),E=Math.cos(M),S;M=parseFloat(p)*mr,S=Math.cos(M),a=ds(w,a,x*S*-k),o=ds(w,o,-Math.sin(M)*-k),l=ds(w,l,E*S*-k+k)}y!==Rr&&(v+="perspective("+y+qi),(r||n)&&(v+="translate("+r+"%, "+n+"%) "),(T||a!==Rr||o!==Rr||l!==Rr)&&(v+=l!==Rr||T?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+qi),c!==Hi&&(v+="rotate("+c+qi),h!==Hi&&(v+="rotateY("+h+qi),p!==Hi&&(v+="rotateX("+p+qi),(f!==Hi||u!==Hi)&&(v+="skew("+f+", "+u+qi),(g!==1||d!==1)&&(v+="scale("+g+", "+d+qi),w.style[ft]=v||"translate(0, 0)"},ch=function(t,i){var e=i||this,r=e.xPercent,n=e.yPercent,a=e.x,o=e.y,l=e.rotation,c=e.skewX,h=e.skewY,p=e.scaleX,f=e.scaleY,u=e.target,g=e.xOrigin,d=e.yOrigin,y=e.xOffset,_=e.yOffset,w=e.forceCSS,k=parseFloat(a),v=parseFloat(o),T,M,x,E,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=mr,c*=mr,T=Math.cos(l)*p,M=Math.sin(l)*p,x=Math.sin(l-c)*-f,E=Math.cos(l-c)*f,c&&(h*=mr,S=Math.tan(c-h),S=Math.sqrt(1+S*S),x*=S,E*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),T*=S,M*=S)),T=bt(T),M=bt(M),x=bt(x),E=bt(E)):(T=p,E=f,M=x=0),(k&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(k=Oi(u,"x",a,"px"),v=Oi(u,"y",o,"px")),(g||d||y||_)&&(k=bt(k+g-(g*T+d*x)+y),v=bt(v+d-(g*M+d*E)+_)),(r||n)&&(S=u.getBBox(),k=bt(k+r/100*S.width),v=bt(v+n/100*S.height)),S="matrix("+T+","+M+","+x+","+E+","+k+","+v+")",u.setAttribute("transform",S),w&&(u.style[ft]=S)},hh=function(t,i,e,r,n){var a=360,o=Rt(n),l=parseFloat(n)*(o&&~n.indexOf("rad")?Yi:1),c=l-r,h=r+c+"deg",p,f;return o&&(p=n.split("_")[1],p==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),p==="cw"&&c<0?c=(c+a*Oo)%a-~~(c/a)*a:p==="ccw"&&c>0&&(c=(c-a*Oo)%a-~~(c/a)*a)),t._pt=f=new de(t._pt,i,e,r,c,$c),f.e=h,f.u="deg",t._props.push(e),f},zo=function(t,i){for(var e in i)t[e]=i[e];return t},uh=function(t,i,e){var r=zo({},e._gsap),n="perspective,force3D,transformOrigin,svgOrigin",a=e.style,o,l,c,h,p,f,u,g;r.svg?(c=e.getAttribute("transform"),e.setAttribute("transform",""),a[ft]=i,o=un(e,1),Pi(e,ft),e.setAttribute("transform",c)):(c=getComputedStyle(e)[ft],a[ft]=i,o=un(e,1),a[ft]=c);for(l in di)c=r[l],h=o[l],c!==h&&n.indexOf(l)<0&&(u=Xt(c),g=Xt(h),p=u!==g?Oi(e,l,c,g):parseFloat(c),f=parseFloat(h),t._pt=new de(t._pt,o,l,p,f-p,Ls),t._pt.u=g||0,t._props.push(l));zo(o,r)};ue("padding,margin,Width,Radius",function(s,t){var i="Top",e="Right",r="Bottom",n="Left",a=(t<3?[i,e,r,n]:[i+n,i+e,r+e,r+n]).map(function(o){return t<2?s+o:"border"+o+s});Xn[t>1?"border"+s:s]=function(o,l,c,h,p){var f,u;if(arguments.length<4)return f=a.map(function(g){return ai(o,g,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},a.forEach(function(g,d){return u[g]=f[d]=f[d]||f[(d-1)/2|0]}),o.init(l,u,p)}});var ol={name:"css",register:Os,targetTest:function(t){return t.style&&t.nodeType},init:function(t,i,e,r,n){var a=this._props,o=t.style,l=e.vars.startAt,c,h,p,f,u,g,d,y,_,w,k,v,T,M,x,E,S;so||Os(),this.styles=this.styles||Ja(t),E=this.styles.props,this.tween=e;for(d in i)if(d!=="autoRound"&&(h=i[d],!(we[d]&&Wa(d,i,e,r,t,n)))){if(u=typeof h,g=Xn[d],u==="function"&&(h=h.call(e,r,t,n),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=on(h)),g)g(this,t,d,h,e)&&(x=1);else if(d.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(d)+"").trim(),h+="",Di.lastIndex=0,Di.test(c)||(y=Xt(c),_=Xt(h),_?y!==_&&(c=Oi(t,d,c,_)+_):y&&(h+=y)),this.add(o,"setProperty",c,h,r,n,0,0,d),a.push(d),E.push(d,0,o[d]);else if(u!=="undefined"){if(l&&d in l?(c=typeof l[d]=="function"?l[d].call(e,r,t,n):l[d],Rt(c)&&~c.indexOf("random(")&&(c=on(c)),Xt(c+"")||c==="auto"||(c+=Ce.units[d]||Xt(ai(t,d))||""),(c+"").charAt(1)==="="&&(c=ai(t,d))):c=ai(t,d),f=parseFloat(c),w=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),w&&(h=h.substr(2)),p=parseFloat(h),d in Ke&&(d==="autoAlpha"&&(f===1&&ai(t,"visibility")==="hidden"&&p&&(f=0),E.push("visibility",0,o.visibility),Si(this,o,"visibility",f?"inherit":"hidden",p?"inherit":"hidden",!p)),d!=="scale"&&d!=="transform"&&(d=Ke[d],~d.indexOf(",")&&(d=d.split(",")[0]))),k=d in di,k){if(this.styles.save(d),S=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=Te(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=t.style.perspective;t.style.perspective=h,h=Te(t,"perspective"),b?t.style.perspective=b:Pi(t,"perspective")}p=parseFloat(h)}if(v||(T=t._gsap,T.renderTransform&&!i.parseTransform||un(t,i.parseTransform),M=i.smoothOrigin!==!1&&T.smooth,v=this._pt=new de(this._pt,o,ft,0,1,T.renderTransform,T,0,-1),v.dep=1),d==="scale")this._pt=new de(this._pt,T,"scaleY",T.scaleY,(w?yr(T.scaleY,w+p):p)-T.scaleY||0,Ls),this._pt.u=0,a.push("scaleY",d),d+="X";else if(d==="transformOrigin"){E.push(fe,0,o[fe]),h=oh(h),T.svg?As(t,h,0,M,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&Si(this,T,"zOrigin",T.zOrigin,_),Si(this,o,d,Zn(c),Zn(h)));continue}else if(d==="svgOrigin"){As(t,h,1,M,0,this);continue}else if(d in rl){hh(this,T,d,f,w?yr(f,w+h):h);continue}else if(d==="smoothOrigin"){Si(this,T,"smooth",T.smooth,h);continue}else if(d==="force3D"){T[d]=h;continue}else if(d==="transform"){uh(this,h,t);continue}}else d in o||(d=Dr(d)||d);if(k||(p||p===0)&&(f||f===0)&&!Gc.test(h)&&d in o)y=(c+"").substr((f+"").length),p||(p=0),_=Xt(h)||(d in Ce.units?Ce.units[d]:y),y!==_&&(f=Oi(t,d,c,_)),this._pt=new de(this._pt,k?T:o,d,f,(w?yr(f,w+p):p)-f,!k&&(_==="px"||d==="zIndex")&&i.autoRound!==!1?Zc:Ls),this._pt.u=_||0,k&&S!==h?(this._pt.b=c,this._pt.e=S,this._pt.r=Xc):y!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=Vc);else if(d in o)sh.call(this,t,d,c,w?w+h:h);else if(d in t)this.add(t,d,c||t[d],w?w+h:h,r,n);else if(d!=="parseTransform"){Zs(d,h);continue}k||(d in o?E.push(d,0,o[d]):typeof t[d]=="function"?E.push(d,2,t[d]()):E.push(d,1,c||t[d])),a.push(d)}}x&&Xa(this)},render:function(t,i){if(i.tween._time||!oo())for(var e=i._pt;e;)e.r(t,e.d),e=e._next;else i.styles.revert()},get:ai,aliases:Ke,getSetter:function(t,i,e){var r=Ke[i];return r&&r.indexOf(",")<0&&(i=r),i in di&&i!==fe&&(t._gsap.x||ai(t,"x"))?e&&Po===e?i==="scale"?Jc:Qc:(Po=e||{})&&(i==="scale"?th:eh):t.style&&!$s(t.style[i])?jc:~i.indexOf("-")?Kc:ro(t,i)},core:{_removeProperty:Pi,_getMatrix:lo}};pe.utils.checkPrefix=Dr;pe.core.getStyleSaver=Ja;(function(s,t,i,e){var r=ue(s+","+t+","+i,function(n){di[n]=1});ue(t,function(n){Ce.units[n]="deg",rl[n]=1}),Ke[r[13]]=s+","+t,ue(e,function(n){var a=n.split(":");Ke[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ue("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Ce.units[s]="px"});pe.registerPlugin(ol);var Y=pe.registerPlugin(ol)||pe;Y.core.Tween;function dh(s,t){for(var i=0;i<t.length;i++){var e=t[i];e.enumerable=e.enumerable||!1,e.configurable=!0,"value"in e&&(e.writable=!0),Object.defineProperty(s,e.key,e)}}function fh(s,t,i){return t&&dh(s.prototype,t),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nt,Rn,ce,ki,Ti,vr,al,Wi,wr,ll,ci,We,cl,hl=function(){return Nt||typeof window<"u"&&(Nt=window.gsap)&&Nt.registerPlugin&&Nt},ul=1,gr=[],Z=[],Je=[],Xr=Date.now,Rs=function(t,i){return i},ph=function(){var t=wr.core,i=t.bridge||{},e=t._scrollers,r=t._proxies;e.push.apply(e,Z),r.push.apply(r,Je),Z=e,Je=r,Rs=function(a,o){return i[a](o)}},Mi=function(t,i){return~Je.indexOf(t)&&Je[Je.indexOf(t)+1][i]},Zr=function(t){return!!~ll.indexOf(t)},ee=function(t,i,e,r,n){return t.addEventListener(i,e,{passive:r!==!1,capture:!!n})},te=function(t,i,e,r){return t.removeEventListener(i,e,!!r)},vn="scrollLeft",wn="scrollTop",Fs=function(){return ci&&ci.isPressed||Z.cache++},jn=function(t,i){var e=function r(n){if(n||n===0){ul&&ce.history.scrollRestoration!=="manual"&&(ce.history.scrollRestoration="manual");var a=ci&&ci.isPressed;n=r.v=Math.round(n)||(ci&&ci.iOS?1:0),t(n),r.cacheID=Z.cache,a&&Rs("ss",n)}else(i||Z.cache!==r.cacheID||Rs("ref"))&&(r.cacheID=Z.cache,r.v=t());return r.v+r.offset};return e.offset=0,t&&e},se={s:vn,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:jn(function(s){return arguments.length?ce.scrollTo(s,Et.sc()):ce.pageXOffset||ki[vn]||Ti[vn]||vr[vn]||0})},Et={s:wn,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:se,sc:jn(function(s){return arguments.length?ce.scrollTo(se.sc(),s):ce.pageYOffset||ki[wn]||Ti[wn]||vr[wn]||0})},ae=function(t,i){return(i&&i._ctx&&i._ctx.selector||Nt.utils.toArray)(t)[0]||(typeof t=="string"&&Nt.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},gh=function(t,i){for(var e=i.length;e--;)if(i[e]===t||i[e].contains(t))return!0;return!1},Ai=function(t,i){var e=i.s,r=i.sc;Zr(t)&&(t=ki.scrollingElement||Ti);var n=Z.indexOf(t),a=r===Et.sc?1:2;!~n&&(n=Z.push(t)-1),Z[n+a]||ee(t,"scroll",Fs);var o=Z[n+a],l=o||(Z[n+a]=jn(Mi(t,e),!0)||(Zr(t)?r:jn(function(c){return arguments.length?t[e]=c:t[e]})));return l.target=t,o||(l.smooth=Nt.getProperty(t,"scrollBehavior")==="smooth"),l},Is=function(t,i,e){var r=t,n=t,a=Xr(),o=a,l=i||50,c=Math.max(500,l*3),h=function(g,d){var y=Xr();d||y-a>l?(n=r,r=g,o=a,a=y):e?r+=g:r=n+(g-n)/(y-o)*(a-o)},p=function(){n=r=e?0:r,o=a=0},f=function(g){var d=o,y=n,_=Xr();return(g||g===0)&&g!==r&&h(g),a===o||_-o>c?0:(r+(e?y:-y))/((e?_:a)-d)*1e3};return{update:h,reset:p,getVelocity:f}},Fr=function(t,i){return i&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Ho=function(t){var i=Math.max.apply(Math,t),e=Math.min.apply(Math,t);return Math.abs(i)>=Math.abs(e)?i:e},dl=function(){wr=Nt.core.globals().ScrollTrigger,wr&&wr.core&&ph()},fl=function(t){return Nt=t||hl(),!Rn&&Nt&&typeof document<"u"&&document.body&&(ce=window,ki=document,Ti=ki.documentElement,vr=ki.body,ll=[ce,ki,Ti,vr],Nt.utils.clamp,cl=Nt.core.context||function(){},Wi="onpointerenter"in vr?"pointer":"mouse",al=St.isTouch=ce.matchMedia&&ce.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ce||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,We=St.eventTypes=("ontouchstart"in Ti?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ti?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ul=0},500),Rn=1),wr||dl(),Rn};se.op=Et;Z.cache=0;var St=(function(){function s(i){this.init(i)}var t=s.prototype;return t.init=function(e){Rn||fl(Nt)||console.warn("Please gsap.registerPlugin(Observer)"),wr||dl();var r=e.tolerance,n=e.dragMinimum,a=e.type,o=e.target,l=e.lineHeight,c=e.debounce,h=e.preventDefault,p=e.onStop,f=e.onStopDelay,u=e.ignore,g=e.wheelSpeed,d=e.event,y=e.onDragStart,_=e.onDragEnd,w=e.onDrag,k=e.onPress,v=e.onRelease,T=e.onRight,M=e.onLeft,x=e.onUp,E=e.onDown,S=e.onChangeX,b=e.onChangeY,L=e.onChange,D=e.onToggleX,P=e.onToggleY,R=e.onHover,F=e.onHoverEnd,I=e.onMove,B=e.ignoreCheck,q=e.isNormalizer,J=e.onGestureStart,m=e.onGestureEnd,at=e.onWheel,Kt=e.onEnable,Be=e.onDisable,pt=e.onClick,Ft=e.scrollSpeed,Ht=e.capture,gt=e.allowClicks,Qt=e.lockAxis,qt=e.onLockAxis;this.target=o=ae(o)||Ti,this.vars=e,u&&(u=Nt.utils.toArray(u)),r=r||1e-9,n=n||0,g=g||1,Ft=Ft||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ce.getComputedStyle(vr).lineHeight)||22);var fi,Yt,Jt,tt,vt,oe,ge,C=this,ye=0,ei=0,pi=e.passive||!h&&e.passive!==!1,yt=Ai(o,se),ii=Ai(o,Et),gi=yt(),Fi=ii(),Lt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&We[0]==="pointerdown",yi=Zr(o),wt=o.ownerDocument||ki,Ne=[0,0,0],Ee=[0,0,0],ri=0,Er=function(){return ri=Xr()},kt=function(H,et){return(C.event=H)&&u&&gh(H.target,u)||et&&Lt&&H.pointerType!=="touch"||B&&B(H,et)},gn=function(){C._vx.reset(),C._vy.reset(),Yt.pause(),p&&p(C)},ni=function(){var H=C.deltaX=Ho(Ne),et=C.deltaY=Ho(Ee),O=Math.abs(H)>=r,W=Math.abs(et)>=r;L&&(O||W)&&L(C,H,et,Ne,Ee),O&&(T&&C.deltaX>0&&T(C),M&&C.deltaX<0&&M(C),S&&S(C),D&&C.deltaX<0!=ye<0&&D(C),ye=C.deltaX,Ne[0]=Ne[1]=Ne[2]=0),W&&(E&&C.deltaY>0&&E(C),x&&C.deltaY<0&&x(C),b&&b(C),P&&C.deltaY<0!=ei<0&&P(C),ei=C.deltaY,Ee[0]=Ee[1]=Ee[2]=0),(tt||Jt)&&(I&&I(C),Jt&&(y&&Jt===1&&y(C),w&&w(C),Jt=0),tt=!1),oe&&!(oe=!1)&&qt&&qt(C),vt&&(at(C),vt=!1),fi=0},nr=function(H,et,O){Ne[O]+=H,Ee[O]+=et,C._vx.update(H),C._vy.update(et),c?fi||(fi=requestAnimationFrame(ni)):ni()},sr=function(H,et){Qt&&!ge&&(C.axis=ge=Math.abs(H)>Math.abs(et)?"x":"y",oe=!0),ge!=="y"&&(Ne[2]+=H,C._vx.update(H,!0)),ge!=="x"&&(Ee[2]+=et,C._vy.update(et,!0)),c?fi||(fi=requestAnimationFrame(ni)):ni()},_i=function(H){if(!kt(H,1)){H=Fr(H,h);var et=H.clientX,O=H.clientY,W=et-C.x,z=O-C.y,U=C.isDragging;C.x=et,C.y=O,(U||(W||z)&&(Math.abs(C.startX-et)>=n||Math.abs(C.startY-O)>=n))&&(Jt||(Jt=U?2:1),U||(C.isDragging=!0),sr(W,z))}},Ii=C.onPress=function($){kt($,1)||$&&$.button||(C.axis=ge=null,Yt.pause(),C.isPressed=!0,$=Fr($),ye=ei=0,C.startX=C.x=$.clientX,C.startY=C.y=$.clientY,C._vx.reset(),C._vy.reset(),ee(q?o:wt,We[1],_i,pi,!0),C.deltaX=C.deltaY=0,k&&k(C))},j=C.onRelease=function($){if(!kt($,1)){te(q?o:wt,We[1],_i,!0);var H=!isNaN(C.y-C.startY),et=C.isDragging,O=et&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),W=Fr($);!O&&H&&(C._vx.reset(),C._vy.reset(),h&&gt&&Nt.delayedCall(.08,function(){if(Xr()-ri>300&&!$.defaultPrevented){if($.target.click)$.target.click();else if(wt.createEvent){var z=wt.createEvent("MouseEvents");z.initMouseEvent("click",!0,!0,ce,1,W.screenX,W.screenY,W.clientX,W.clientY,!1,!1,!1,!1,0,null),$.target.dispatchEvent(z)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,p&&et&&!q&&Yt.restart(!0),Jt&&ni(),_&&et&&_(C),v&&v(C,O)}},Bi=function(H){return H.touches&&H.touches.length>1&&(C.isGesturing=!0)&&J(H,C.isDragging)},ze=function(){return(C.isGesturing=!1)||m(C)},He=function(H){if(!kt(H)){var et=yt(),O=ii();nr((et-gi)*Ft,(O-Fi)*Ft,1),gi=et,Fi=O,p&&Yt.restart(!0)}},qe=function(H){if(!kt(H)){H=Fr(H,h),at&&(vt=!0);var et=(H.deltaMode===1?l:H.deltaMode===2?ce.innerHeight:1)*g;nr(H.deltaX*et,H.deltaY*et,0),p&&!q&&Yt.restart(!0)}},Ni=function(H){if(!kt(H)){var et=H.clientX,O=H.clientY,W=et-C.x,z=O-C.y;C.x=et,C.y=O,tt=!0,p&&Yt.restart(!0),(W||z)&&sr(W,z)}},or=function(H){C.event=H,R(C)},si=function(H){C.event=H,F(C)},Lr=function(H){return kt(H)||Fr(H,h)&&pt(C)};Yt=C._dc=Nt.delayedCall(f||.25,gn).pause(),C.deltaX=C.deltaY=0,C._vx=Is(0,50,!0),C._vy=Is(0,50,!0),C.scrollX=yt,C.scrollY=ii,C.isDragging=C.isGesturing=C.isPressed=!1,cl(this),C.enable=function($){return C.isEnabled||(ee(yi?wt:o,"scroll",Fs),a.indexOf("scroll")>=0&&ee(yi?wt:o,"scroll",He,pi,Ht),a.indexOf("wheel")>=0&&ee(o,"wheel",qe,pi,Ht),(a.indexOf("touch")>=0&&al||a.indexOf("pointer")>=0)&&(ee(o,We[0],Ii,pi,Ht),ee(wt,We[2],j),ee(wt,We[3],j),gt&&ee(o,"click",Er,!0,!0),pt&&ee(o,"click",Lr),J&&ee(wt,"gesturestart",Bi),m&&ee(wt,"gestureend",ze),R&&ee(o,Wi+"enter",or),F&&ee(o,Wi+"leave",si),I&&ee(o,Wi+"move",Ni)),C.isEnabled=!0,C.isDragging=C.isGesturing=C.isPressed=tt=Jt=!1,C._vx.reset(),C._vy.reset(),gi=yt(),Fi=ii(),$&&$.type&&Ii($),Kt&&Kt(C)),C},C.disable=function(){C.isEnabled&&(gr.filter(function($){return $!==C&&Zr($.target)}).length||te(yi?wt:o,"scroll",Fs),C.isPressed&&(C._vx.reset(),C._vy.reset(),te(q?o:wt,We[1],_i,!0)),te(yi?wt:o,"scroll",He,Ht),te(o,"wheel",qe,Ht),te(o,We[0],Ii,Ht),te(wt,We[2],j),te(wt,We[3],j),te(o,"click",Er,!0),te(o,"click",Lr),te(wt,"gesturestart",Bi),te(wt,"gestureend",ze),te(o,Wi+"enter",or),te(o,Wi+"leave",si),te(o,Wi+"move",Ni),C.isEnabled=C.isPressed=C.isDragging=!1,Be&&Be(C))},C.kill=C.revert=function(){C.disable();var $=gr.indexOf(C);$>=0&&gr.splice($,1),ci===C&&(ci=0)},gr.push(C),q&&Zr(o)&&(ci=C),C.enable(d)},fh(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();St.version="3.15.1";St.create=function(s){return new St(s)};St.register=fl;St.getAll=function(){return gr.slice()};St.getById=function(s){return gr.filter(function(t){return t.vars.id===s})[0]};hl()&&Nt.registerPlugin(St);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var N,ur,X,rt,xe,it,co,Kn,dn,jr,Hr,xn,$t,rs,Bs,re,qo,Yo,dr,pl,fs,gl,ie,Ns,yl,_l,wi,zs,ho,xr,uo,Ei,Hs,ps,bn=1,Vt=Date.now,gs=Vt(),Ie=0,qr=0,Wo=function(t,i,e){var r=ve(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return e["_"+i+"Clamp"]=r,r?t.substr(6,t.length-7):t},Uo=function(t,i){return i&&(!ve(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},yh=function s(){return qr&&requestAnimationFrame(s)},Go=function(){return rs=1},$o=function(){return rs=0},Ze=function(t){return t},Yr=function(t){return Math.round(t*1e5)/1e5||0},ml=function(){return typeof window<"u"},vl=function(){return N||ml()&&(N=window.gsap)&&N.registerPlugin&&N},tr=function(t){return!!~co.indexOf(t)},wl=function(t){return(t==="Height"?uo:X["inner"+t])||xe["client"+t]||it["client"+t]},xl=function(t){return Mi(t,"getBoundingClientRect")||(tr(t)?function(){return zn.width=X.innerWidth,zn.height=uo,zn}:function(){return li(t)})},_h=function(t,i,e){var r=e.d,n=e.d2,a=e.a;return(a=Mi(t,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(i?wl(n):t["client"+n])||0}},mh=function(t,i){return!i||~Je.indexOf(t)?xl(t):function(){return zn}},Qe=function(t,i){var e=i.s,r=i.d2,n=i.d,a=i.a;return Math.max(0,(e="scroll"+r)&&(a=Mi(t,e))?a()-xl(t)()[n]:tr(t)?(xe[e]||it[e])-wl(r):t[e]-t["offset"+r])},Sn=function(t,i){for(var e=0;e<dr.length;e+=3)(!i||~i.indexOf(dr[e+1]))&&t(dr[e],dr[e+1],dr[e+2])},ve=function(t){return typeof t=="string"},Zt=function(t){return typeof t=="function"},Wr=function(t){return typeof t=="number"},Ui=function(t){return typeof t=="object"},Ir=function(t,i,e){return t&&t.progress(i?0:1)&&e&&t.pause()},lr=function(t,i,e){if(t.enabled){var r=t._ctx?t._ctx.add(function(){return i(t,e)}):i(t,e);r&&r.totalTime&&(t.callbackAnimation=r)}},cr=Math.abs,bl="left",Sl="top",fo="right",po="bottom",Ki="width",Qi="height",Kr="Right",Qr="Left",Jr="Top",tn="Bottom",Tt="padding",Pe="margin",Mr="Width",go="Height",Mt="px",Oe=function(t){return X.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},vh=function(t){var i=Oe(t).position;t.style.position=i==="absolute"||i==="fixed"?i:"relative"},Vo=function(t,i){for(var e in i)e in t||(t[e]=i[e]);return t},li=function(t,i){var e=i&&Oe(t)[Bs]!=="matrix(1, 0, 0, 1, 0, 0)"&&N.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return e&&e.progress(0).kill(),r},Qn=function(t,i){var e=i.d2;return t["offset"+e]||t["client"+e]||0},kl=function(t){var i=[],e=t.labels,r=t.duration(),n;for(n in e)i.push(e[n]/r);return i},wh=function(t){return function(i){return N.utils.snap(kl(t),i)}},yo=function(t){var i=N.utils.snap(t),e=Array.isArray(t)&&t.slice(0).sort(function(r,n){return r-n});return e?function(r,n,a){a===void 0&&(a=.001);var o;if(!n)return i(r);if(n>0){for(r-=a,o=0;o<e.length;o++)if(e[o]>=r)return e[o];return e[o-1]}else for(o=e.length,r+=a;o--;)if(e[o]<=r)return e[o];return e[0]}:function(r,n,a){a===void 0&&(a=.001);var o=i(r);return!n||Math.abs(o-r)<a||o-r<0==n<0?o:i(n<0?r-t:r+t)}},xh=function(t){return function(i,e){return yo(kl(t))(i,e.direction)}},kn=function(t,i,e,r){return e.split(",").forEach(function(n){return t(i,n,r)})},At=function(t,i,e,r,n){return t.addEventListener(i,e,{passive:!r,capture:!!n})},Ot=function(t,i,e,r){return t.removeEventListener(i,e,!!r)},Tn=function(t,i,e){e=e&&e.wheelHandler,e&&(t(i,"wheel",e),t(i,"touchmove",e))},Xo={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Cn={toggleActions:"play",anticipatePin:0},Jn={top:0,left:0,center:.5,bottom:1,right:1},Fn=function(t,i){if(ve(t)){var e=t.indexOf("="),r=~e?+(t.charAt(e-1)+1)*parseFloat(t.substr(e+1)):0;~e&&(t.indexOf("%")>e&&(r*=i/100),t=t.substr(0,e-1)),t=r+(t in Jn?Jn[t]*i:~t.indexOf("%")?parseFloat(t)*i/100:parseFloat(t)||0)}return t},Dn=function(t,i,e,r,n,a,o,l){var c=n.startColor,h=n.endColor,p=n.fontSize,f=n.indent,u=n.fontWeight,g=rt.createElement("div"),d=tr(e)||Mi(e,"pinType")==="fixed",y=t.indexOf("scroller")!==-1,_=d?it:e.tagName==="IFRAME"?e.contentDocument.body:e,w=t.indexOf("start")!==-1,k=w?c:h,v="border-color:"+k+";font-size:"+p+";color:"+k+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((y||l)&&d?"fixed;":"absolute;"),(y||l||!d)&&(v+=(r===Et?fo:po)+":"+(a+parseFloat(f))+"px;"),o&&(v+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=w,g.setAttribute("class","gsap-marker-"+t+(i?" marker-"+i:"")),g.style.cssText=v,g.innerText=i||i===0?t+"-"+i:t,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+r.op.d2],In(g,0,r,w),g},In=function(t,i,e,r){var n={display:"block"},a=e[r?"os2":"p2"],o=e[r?"p2":"os2"];t._isFlipped=r,n[e.a+"Percent"]=r?-100:0,n[e.a]=r?"1px":0,n["border"+a+Mr]=1,n["border"+o+Mr]=0,n[e.p]=i+"px",N.set(t,n)},V=[],qs={},fn,Zo=function(){return Vt()-Ie>34&&(fn||(fn=requestAnimationFrame(hi)))},hr=function(){(!ie||!ie.isPressed||ie.startX>it.clientWidth)&&(Z.cache++,ie?fn||(fn=requestAnimationFrame(hi)):hi(),Ie||ir("scrollStart"),Ie=Vt())},ys=function(){_l=X.innerWidth,yl=X.innerHeight},Ur=function(t){Z.cache++,(t===!0||!$t&&!gl&&!rt.fullscreenElement&&!rt.webkitFullscreenElement&&(!Ns||_l!==X.innerWidth||Math.abs(X.innerHeight-yl)>X.innerHeight*.25))&&Kn.restart(!0)},er={},bh=[],Tl=function s(){return Ot(G,"scrollEnd",s)||$i(!0)},ir=function(t){return er[t]&&er[t].map(function(i){return i()})||bh},me=[],Cl=function(t){for(var i=0;i<me.length;i+=5)(!t||me[i+4]&&me[i+4].query===t)&&(me[i].style.cssText=me[i+1],me[i].getBBox&&me[i].setAttribute("transform",me[i+2]||""),me[i+3].uncache=1)},Dl=function(){Z.cache++,Z.forEach(function(t){return Zt(t)&&(t.rec=t())})},_o=function(t,i){var e;for(re=0;re<V.length;re++)e=V[re],e&&(!i||e._ctx===i)&&(t?e.kill(1):e.revert(!0,!0));Ei=!0,i&&Cl(i),i||ir("revert")},Ml=function(t,i){Z.cache++,(i||!ne)&&Z.forEach(function(e){return Zt(e)&&e.cacheID++&&(e.rec=0)}),ve(t)&&(ho=t,X.history.scrollRestoration!==t&&(X.history.scrollRestoration=t))},ne,Ji=0,jo,Sh=function(){if(jo!==Ji){var t=jo=Ji;requestAnimationFrame(function(){return t===Ji&&$i(!0)})}},El=function(){it.appendChild(xr),uo=!ie&&xr.offsetHeight||X.innerHeight,it.removeChild(xr)},Ko=function(t){return dn(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(i){return i.style.display=t?"none":"block"})},$i=function(t,i){if(xe=rt.documentElement,it=rt.body,co=[X,rt,xe,it],Ie&&!t&&!Ei){At(G,"scrollEnd",Tl);return}El(),ne=G.isRefreshing=!0,Ei||Dl();var e=ir("refreshInit");pl&&G.sort(),i||_o(),Z.forEach(function(r){Zt(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),V.slice(0).forEach(function(r){return r.refresh()}),Ei=!1,V.forEach(function(r){if(r._subPinOffset&&r.pin){var n=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[n];r.revert(!0,1),r.adjustPinSpacing(r.pin[n]-a),r.refresh()}}),Hs=1,Ko(!0),V.forEach(function(r){var n=Qe(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>n,o=r._startClamp&&r.start>=n;(a||o)&&r.setPositions(o?n-1:r.start,a?Math.max(o?n:r.start+1,n):r.end,!0)}),Ko(!1),Hs=0,e.forEach(function(r){return r&&r.render&&r.render(-1)}),Z.forEach(function(r){Zt(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Ml(ho,1),Kn.pause(),Ji++,ne=2,hi(2),V.forEach(function(r){return Zt(r.vars.onRefresh)&&r.vars.onRefresh(r)}),ne=G.isRefreshing=!1,ir("refresh")},Ys=0,Bn=1,en,hi=function(t){if(t===2||!ne&&!Ei){G.isUpdating=!0,en&&en.update(0);var i=V.length,e=Vt(),r=e-gs>=50,n=i&&V[0].scroll();if(Bn=Ys>n?-1:1,ne||(Ys=n),r&&(Ie&&!rs&&e-Ie>200&&(Ie=0,ir("scrollEnd")),Hr=gs,gs=e),Bn<0){for(re=i;re-- >0;)V[re]&&V[re].update(0,r);Bn=1}else for(re=0;re<i;re++)V[re]&&V[re].update(0,r);G.isUpdating=!1}fn=0},Ws=[bl,Sl,po,fo,Pe+tn,Pe+Kr,Pe+Jr,Pe+Qr,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nn=Ws.concat([Ki,Qi,"boxSizing","max"+Mr,"max"+go,"position",Pe,Tt,Tt+Jr,Tt+Kr,Tt+tn,Tt+Qr]),kh=function(t,i,e){br(e);var r=t._gsap;if(r.spacerIsNative)br(r.spacerState);else if(t._gsap.swappedIn){var n=i.parentNode;n&&(n.insertBefore(t,i),n.removeChild(i))}t._gsap.swappedIn=!1},_s=function(t,i,e,r){if(!t._gsap.swappedIn){for(var n=Ws.length,a=i.style,o=t.style,l;n--;)l=Ws[n],a[l]=e[l];a.position=e.position==="absolute"?"absolute":"relative",e.display==="inline"&&(a.display="inline-block"),o[po]=o[fo]="auto",a.flexBasis=e.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Ki]=Qn(t,se)+Mt,a[Qi]=Qn(t,Et)+Mt,a[Tt]=o[Pe]=o[Sl]=o[bl]="0",br(r),o[Ki]=o["max"+Mr]=e[Ki],o[Qi]=o["max"+go]=e[Qi],o[Tt]=e[Tt],t.parentNode!==i&&(t.parentNode.insertBefore(i,t),i.appendChild(t)),t._gsap.swappedIn=!0}},Th=/([A-Z])/g,br=function(t){if(t){var i=t.t.style,e=t.length,r=0,n,a;for((t.t._gsap||N.core.getCache(t.t)).uncache=1;r<e;r+=2)a=t[r+1],n=t[r],a?i[n]=a:i[n]&&i.removeProperty(n.replace(Th,"-$1").toLowerCase())}},Mn=function(t){for(var i=Nn.length,e=t.style,r=[],n=0;n<i;n++)r.push(Nn[n],e[Nn[n]]);return r.t=t,r},Ch=function(t,i,e){for(var r=[],n=t.length,a=e?8:0,o;a<n;a+=2)o=t[a],r.push(o,o in i?i[o]:t[a+1]);return r.t=t.t,r},zn={left:0,top:0},Qo=function(t,i,e,r,n,a,o,l,c,h,p,f,u,g){Zt(t)&&(t=t(l)),ve(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Fn("0"+t.substr(3),e):0));var d=u?u.time():0,y,_,w;if(u&&u.seek(0),isNaN(t)||(t=+t),Wr(t))u&&(t=N.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),o&&In(o,e,r,!0);else{Zt(i)&&(i=i(l));var k=(t||"0").split(" "),v,T,M,x;w=ae(i,l)||it,v=li(w)||{},(!v||!v.left&&!v.top)&&Oe(w).display==="none"&&(x=w.style.display,w.style.display="block",v=li(w),x?w.style.display=x:w.style.removeProperty("display")),T=Fn(k[0],v[r.d]),M=Fn(k[1]||"0",e),t=v[r.p]-c[r.p]-h+T+n-M,o&&In(o,M,r,e-M<20||o._isStart&&M>20),e-=e-M}if(g&&(l[g]=t||-.001,t<0&&(t=0)),a){var E=t+e,S=a._isStart;y="scroll"+r.d2,In(a,E,r,S&&E>20||!S&&(p?Math.max(it[y],xe[y]):a.parentNode[y])<=E+1),p&&(c=li(o),p&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+Mt))}return u&&w&&(y=li(w),u.seek(f),_=li(w),u._caScrollDist=y[r.p]-_[r.p],t=t/u._caScrollDist*f),u&&u.seek(d),u?t:Math.round(t)},Dh=/(webkit|moz|length|cssText|inset)/i,Jo=function(t,i,e,r){if(t.parentNode!==i){var n=t.style,a,o;if(i===it){t._stOrig=n.cssText,o=Oe(t);for(a in o)!+a&&!Dh.test(a)&&o[a]&&typeof n[a]=="string"&&a!=="0"&&(n[a]=o[a]);n.top=e,n.left=r}else n.cssText=t._stOrig;N.core.getCache(t).uncache=1,i.appendChild(t)}},Ll=function(t,i,e){var r=i,n=r;return function(a){var o=Math.round(t());return o!==r&&o!==n&&Math.abs(o-r)>3&&Math.abs(o-n)>3&&(a=o,e&&e()),n=r,r=Math.round(a),r}},En=function(t,i,e){var r={};r[i.p]="+="+e,N.set(t,r)},ta=function(t,i){var e=Ai(t,i),r="_scroll"+i.p2,n=function a(o,l,c,h,p){var f=a.tween,u=l.onComplete,g={};c=c||e();var d=Ll(e,c,function(){f.kill(),a.tween=0});return p=h&&p||0,h=h||o-c,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=g,g[r]=function(){return d(c+h*f.ratio+p*f.ratio*f.ratio)},l.onUpdate=function(){Z.cache++,a.tween&&hi()},l.onComplete=function(){a.tween=0,u&&u.call(f)},f=a.tween=N.to(t,l),f};return t[r]=e,e.wheelHandler=function(){return n.tween&&n.tween.kill()&&(n.tween=0)},At(t,"wheel",e.wheelHandler),G.isTouch&&At(t,"touchmove",e.wheelHandler),n},G=(function(){function s(i,e){ur||s.register(N)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),zs(this),this.init(i,e)}var t=s.prototype;return t.init=function(e,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!qr){this.update=this.refresh=this.kill=Ze;return}e=Vo(ve(e)||Wr(e)||e.nodeType?{trigger:e}:e,Cn);var n=e,a=n.onUpdate,o=n.toggleClass,l=n.id,c=n.onToggle,h=n.onRefresh,p=n.scrub,f=n.trigger,u=n.pin,g=n.pinSpacing,d=n.invalidateOnRefresh,y=n.anticipatePin,_=n.onScrubComplete,w=n.onSnapComplete,k=n.once,v=n.snap,T=n.pinReparent,M=n.pinSpacer,x=n.containerAnimation,E=n.fastScrollEnd,S=n.preventOverlaps,b=e.horizontal||e.containerAnimation&&e.horizontal!==!1?se:Et,L=!p&&p!==0,D=ae(e.scroller||X),P=N.core.getCache(D),R=tr(D),F=("pinType"in e?e.pinType:Mi(D,"pinType")||R&&"fixed")==="fixed",I=[e.onEnter,e.onLeave,e.onEnterBack,e.onLeaveBack],B=L&&e.toggleActions.split(" "),q="markers"in e?e.markers:Cn.markers,J=R?0:parseFloat(Oe(D)["border"+b.p2+Mr])||0,m=this,at=e.onRefreshInit&&function(){return e.onRefreshInit(m)},Kt=_h(D,R,b),Be=mh(D,R),pt=0,Ft=0,Ht=0,gt=Ai(D,b),Qt,qt,fi,Yt,Jt,tt,vt,oe,ge,C,ye,ei,pi,yt,ii,gi,Fi,Lt,yi,wt,Ne,Ee,ri,Er,kt,gn,ni,nr,sr,_i,Ii,j,Bi,ze,He,qe,Ni,or,si;if(m._startClamp=m._endClamp=!1,m._dir=b,y*=45,m.scroller=D,m.scroll=x?x.time.bind(x):gt,Yt=gt(),Ei&&gt.rec==null&&(gt.rec=Yt),m.vars=e,r=r||e.animation,"refreshPriority"in e&&(pl=1,e.refreshPriority===-9999&&(en=m)),P.tweenScroll=P.tweenScroll||{top:ta(D,Et),left:ta(D,se)},m.tweenTo=Qt=P.tweenScroll[b.p],m.scrubDuration=function(O){Bi=Wr(O)&&O,Bi?j?j.duration(O):j=N.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Bi,paused:!0,onComplete:function(){return _&&_(m)}}):(j&&j.progress(1).kill(),j=0)},r&&(r.vars.lazy=!1,r._initted&&!m.isReverted||r.vars.immediateRender!==!1&&e.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),m.animation=r.pause(),r.scrollTrigger=m,m.scrubDuration(p),_i=0,l||(l=r.vars.id)),v&&((!Ui(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in it.style&&N.set(R?[it,xe]:D,{scrollBehavior:"auto"}),Z.forEach(function(O){return Zt(O)&&O.target===(R?rt.scrollingElement||xe:D)&&(O.smooth=!1)}),fi=Zt(v.snapTo)?v.snapTo:v.snapTo==="labels"?wh(r):v.snapTo==="labelsDirectional"?xh(r):v.directional!==!1?function(O,W){return yo(v.snapTo)(O,Vt()-Ft<500?0:W.direction)}:N.utils.snap(v.snapTo),ze=v.duration||{min:.1,max:2},ze=Ui(ze)?jr(ze.min,ze.max):jr(ze,ze),He=N.delayedCall(v.delay||Bi/2||.1,function(){var O=gt(),W=Vt()-Ft<500,z=Qt.tween;if((W||Math.abs(m.getVelocity())<10)&&!z&&!rs&&pt!==O){var U=(O-tt)/yt,Pt=r&&!L?r.totalProgress():U,K=W?0:(Pt-Ii)/(Vt()-Hr)*1e3||0,xt=N.utils.clamp(-U,1-U,cr(K/2)*K/.185),Wt=U+(v.inertia===!1?0:xt),_t,lt,st=v,Ye=st.onStart,ht=st.onInterrupt,_e=st.onComplete;if(_t=fi(Wt,m),Wr(_t)||(_t=Wt),lt=Math.max(0,Math.round(tt+_t*yt)),O<=vt&&O>=tt&&lt!==O){if(z&&!z._initted&&z.data<=cr(lt-O))return;v.inertia===!1&&(xt=_t-U),Qt(lt,{duration:ze(cr(Math.max(cr(Wt-Pt),cr(_t-Pt))*.185/K/.05||0)),ease:v.ease||"power3",data:cr(lt-O),onInterrupt:function(){return He.restart(!0)&&ht&&lr(m,ht)},onComplete:function(){m.update(),pt=gt(),r&&!L&&(j?j.resetTo("totalProgress",_t,r._tTime/r._tDur):r.progress(_t)),_i=Ii=r&&!L?r.totalProgress():m.progress,w&&w(m),_e&&lr(m,_e)}},O,xt*yt,lt-O-xt*yt),Ye&&lr(m,Ye,Qt.tween)}}else m.isActive&&pt!==O&&He.restart(!0)}).pause()),l&&(qs[l]=m),f=m.trigger=ae(f||u!==!0&&u),si=f&&f._gsap&&f._gsap.stRevert,si&&(si=si(m)),u=u===!0?f:ae(u),ve(o)&&(o={targets:f,className:o}),u&&(g===!1||g===Pe||(g=!g&&u.parentNode&&u.parentNode.style&&Oe(u.parentNode).display==="flex"?!1:Tt),m.pin=u,qt=N.core.getCache(u),qt.spacer?ii=qt.pinState:(M&&(M=ae(M),M&&!M.nodeType&&(M=M.current||M.nativeElement),qt.spacerIsNative=!!M,M&&(qt.spacerState=Mn(M))),qt.spacer=Lt=M||rt.createElement("div"),Lt.classList.add("pin-spacer"),l&&Lt.classList.add("pin-spacer-"+l),qt.pinState=ii=Mn(u)),e.force3D!==!1&&N.set(u,{force3D:!0}),m.spacer=Lt=qt.spacer,sr=Oe(u),Er=sr[g+b.os2],wt=N.getProperty(u),Ne=N.quickSetter(u,b.a,Mt),_s(u,Lt,sr),Fi=Mn(u)),q){ei=Ui(q)?Vo(q,Xo):Xo,C=Dn("scroller-start",l,D,b,ei,0),ye=Dn("scroller-end",l,D,b,ei,0,C),yi=C["offset"+b.op.d2];var Lr=ae(Mi(D,"content")||D);oe=this.markerStart=Dn("start",l,Lr,b,ei,yi,0,x),ge=this.markerEnd=Dn("end",l,Lr,b,ei,yi,0,x),x&&(or=N.quickSetter([oe,ge],b.a,Mt)),!F&&!(Je.length&&Mi(D,"fixedMarkers")===!0)&&(vh(R?it:D),N.set([C,ye],{force3D:!0}),gn=N.quickSetter(C,b.a,Mt),nr=N.quickSetter(ye,b.a,Mt))}if(x){var $=x.vars.onUpdate,H=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){m.update(0,0,1),$&&$.apply(x,H||[])})}if(m.previous=function(){return V[V.indexOf(m)-1]},m.next=function(){return V[V.indexOf(m)+1]},m.revert=function(O,W){if(!W)return m.kill(!0);var z=O!==!1||!m.enabled,U=$t;z!==m.isReverted&&(z&&(qe=Math.max(gt(),m.scroll.rec||0),Ht=m.progress,Ni=r&&r.progress()),oe&&[oe,ge,C,ye].forEach(function(Pt){return Pt.style.display=z?"none":"block"}),z&&($t=m,m.update(z)),u&&(!T||!m.isActive)&&(z?kh(u,Lt,ii):_s(u,Lt,Oe(u),kt)),z||m.update(z),$t=U,m.isReverted=z)},m.refresh=function(O,W,z,U){if(!(($t||!m.enabled)&&!W)){if(u&&O&&Ie){At(s,"scrollEnd",Tl);return}!ne&&at&&at(m),$t=m,Qt.tween&&!z&&(Qt.tween.kill(),Qt.tween=0),j&&j.pause(),d&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(mi){return mi.vars.immediateRender&&mi.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),m.isReverted||m.revert(!0,!0),m._subPinOffset=!1;var Pt=Kt(),K=Be(),xt=x?x.duration():Qe(D,b),Wt=yt<=.01||!yt,_t=0,lt=U||0,st=Ui(z)?z.end:e.end,Ye=e.endTrigger||f,ht=Ui(z)?z.start:e.start||(e.start===0||!f?0:u?"0 0":"0 100%"),_e=m.pinnedContainer=e.pinnedContainer&&ae(e.pinnedContainer,m),Ge=f&&Math.max(0,V.indexOf(m))||0,It=Ge,Bt,Ut,zi,yn,Gt,Dt,$e,ns,mo,Pr,Ve,Or,_n;for(q&&Ui(z)&&(Or=N.getProperty(C,b.p),_n=N.getProperty(ye,b.p));It-- >0;)Dt=V[It],Dt.end||Dt.refresh(0,1)||($t=m),$e=Dt.pin,$e&&($e===f||$e===u||$e===_e)&&!Dt.isReverted&&(Pr||(Pr=[]),Pr.unshift(Dt),Dt.revert(!0,!0)),Dt!==V[It]&&(Ge--,It--);for(Zt(ht)&&(ht=ht(m)),ht=Wo(ht,"start",m),tt=Qo(ht,f,Pt,b,gt(),oe,C,m,K,J,F,xt,x,m._startClamp&&"_startClamp")||(u?-.001:0),Zt(st)&&(st=st(m)),ve(st)&&!st.indexOf("+=")&&(~st.indexOf(" ")?st=(ve(ht)?ht.split(" ")[0]:"")+st:(_t=Fn(st.substr(2),Pt),st=ve(ht)?ht:(x?N.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,tt):tt)+_t,Ye=f)),st=Wo(st,"end",m),vt=Math.max(tt,Qo(st||(Ye?"100% 0":xt),Ye,Pt,b,gt()+_t,ge,ye,m,K,J,F,xt,x,m._endClamp&&"_endClamp"))||-.001,_t=0,It=Ge;It--;)Dt=V[It]||{},$e=Dt.pin,$e&&Dt.start-Dt._pinPush<=tt&&!x&&Dt.end>0&&(Bt=Dt.end-(m._startClamp?Math.max(0,Dt.start):Dt.start),($e===f&&Dt.start-Dt._pinPush<tt||$e===_e)&&isNaN(ht)&&(_t+=Bt*(1-Dt.progress)),$e===u&&(lt+=Bt));if(tt+=_t,vt+=_t,m._startClamp&&(m._startClamp+=_t),m._endClamp&&!ne&&(m._endClamp=vt||-.001,vt=Math.min(vt,Qe(D,b))),yt=vt-tt||(tt-=.01)&&.001,Wt&&(Ht=N.utils.clamp(0,1,N.utils.normalize(tt,vt,qe))),m._pinPush=lt,oe&&_t&&(Bt={},Bt[b.a]="+="+_t,_e&&(Bt[b.p]="-="+gt()),N.set([oe,ge],Bt)),u&&!(Hs&&m.end>=Qe(D,b)))Bt=Oe(u),yn=b===Et,zi=gt(),Ee=parseFloat(wt(b.a))+lt,!xt&&vt>1&&(Ve=(R?rt.scrollingElement||xe:D).style,Ve={style:Ve,value:Ve["overflow"+b.a.toUpperCase()]},R&&Oe(it)["overflow"+b.a.toUpperCase()]!=="scroll"&&(Ve.style["overflow"+b.a.toUpperCase()]="scroll")),_s(u,Lt,Bt),Fi=Mn(u),Ut=li(u,!0),ns=F&&Ai(D,yn?se:Et)(),g?(kt=[g+b.os2,yt+lt+Mt],kt.t=Lt,It=g===Tt?Qn(u,b)+yt+lt:0,It&&(kt.push(b.d,It+Mt),Lt.style.flexBasis!=="auto"&&(Lt.style.flexBasis=It+Mt)),br(kt),_e&&V.forEach(function(mi){mi.pin===_e&&mi.vars.pinSpacing!==!1&&(mi._subPinOffset=!0)}),F&&gt(qe)):(It=Qn(u,b),It&&Lt.style.flexBasis!=="auto"&&(Lt.style.flexBasis=It+Mt)),F&&(Gt={top:Ut.top+(yn?zi-tt:ns)+Mt,left:Ut.left+(yn?ns:zi-tt)+Mt,boxSizing:"border-box",position:"fixed"},Gt[Ki]=Gt["max"+Mr]=Math.ceil(Ut.width)+Mt,Gt[Qi]=Gt["max"+go]=Math.ceil(Ut.height)+Mt,Gt[Pe]=Gt[Pe+Jr]=Gt[Pe+Kr]=Gt[Pe+tn]=Gt[Pe+Qr]="0",Gt[Tt]=Bt[Tt],Gt[Tt+Jr]=Bt[Tt+Jr],Gt[Tt+Kr]=Bt[Tt+Kr],Gt[Tt+tn]=Bt[Tt+tn],Gt[Tt+Qr]=Bt[Tt+Qr],gi=Ch(ii,Gt,T),ne&&gt(0)),r?(mo=r._initted,fs(1),r.render(r.duration(),!0,!0),ri=wt(b.a)-Ee+yt+lt,ni=Math.abs(yt-ri)>1,F&&ni&&gi.splice(gi.length-2,2),r.render(0,!0,!0),mo||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),fs(0)):ri=yt,Ve&&(Ve.value?Ve.style["overflow"+b.a.toUpperCase()]=Ve.value:Ve.style.removeProperty("overflow-"+b.a));else if(f&&gt()&&!x)for(Ut=f.parentNode;Ut&&Ut!==it;)Ut._pinOffset&&(tt-=Ut._pinOffset,vt-=Ut._pinOffset),Ut=Ut.parentNode;Pr&&Pr.forEach(function(mi){return mi.revert(!1,!0)}),m.start=tt,m.end=vt,Yt=Jt=ne?qe:gt(),!x&&!ne&&!Ei&&(Yt<qe&&gt(qe),m.scroll.rec=0),m.revert(!1,!0),Ft=Vt(),He&&(pt=-1,He.restart(!0)),$t=0,r&&L&&(r._initted||Ni)&&r.progress()!==Ni&&r.progress(Ni||0,!0).render(r.time(),!0,!0),(Wt||Ht!==m.progress||x||d||r&&!r._initted)&&(r&&!L&&(r._initted||Ht||r.vars.immediateRender!==!1)&&r.totalProgress(x&&tt<-.001&&!Ht?N.utils.normalize(tt,vt,0):Ht,!0),m.progress=Wt||(Yt-tt)/yt===Ht?0:Ht),u&&g&&(Lt._pinOffset=Math.round(m.progress*ri)),j&&j.invalidate(),isNaN(Or)||(Or-=N.getProperty(C,b.p),_n-=N.getProperty(ye,b.p),En(C,b,Or),En(oe,b,Or-(U||0)),En(ye,b,_n),En(ge,b,_n-(U||0))),Wt&&!ne&&m.update(),h&&!ne&&!pi&&(pi=!0,h(m),pi=!1)}},m.getVelocity=function(){return(gt()-Jt)/(Vt()-Hr)*1e3||0},m.endAnimation=function(){Ir(m.callbackAnimation),r&&(j?j.progress(1):r.paused()?L||Ir(r,m.direction<0,1):Ir(r,r.reversed()))},m.labelToScroll=function(O){return r&&r.labels&&(tt||m.refresh()||tt)+r.labels[O]/r.duration()*yt||0},m.getTrailing=function(O){var W=V.indexOf(m),z=m.direction>0?V.slice(0,W).reverse():V.slice(W+1);return(ve(O)?z.filter(function(U){return U.vars.preventOverlaps===O}):z).filter(function(U){return m.direction>0?U.end<=tt:U.start>=vt})},m.update=function(O,W,z){if(!(x&&!z&&!O)){var U=ne===!0?qe:m.scroll(),Pt=O?0:(U-tt)/yt,K=Pt<0?0:Pt>1?1:Pt||0,xt=m.progress,Wt,_t,lt,st,Ye,ht,_e,Ge;if(W&&(Jt=Yt,Yt=x?gt():U,v&&(Ii=_i,_i=r&&!L?r.totalProgress():K)),y&&u&&!$t&&!bn&&Ie&&(!K&&tt<U+(U-Jt)/(Vt()-Hr)*y?K=1e-4:K===1&&vt>U+(U-Jt)/(Vt()-Hr)*y&&(K=.9999)),K!==xt&&m.enabled){if(Wt=m.isActive=!!K&&K<1,_t=!!xt&&xt<1,ht=Wt!==_t,Ye=ht||!!K!=!!xt,m.direction=K>xt?1:-1,m.progress=K,Ye&&!$t&&(lt=K&&!xt?0:K===1?1:xt===1?2:3,L&&(st=!ht&&B[lt+1]!=="none"&&B[lt+1]||B[lt],Ge=r&&(st==="complete"||st==="reset"||st in r))),S&&(ht||Ge)&&(Ge||p||!r)&&(Zt(S)?S(m):m.getTrailing(S).forEach(function(zi){return zi.endAnimation()})),L||(j&&!$t&&!bn?(j._dp._time-j._start!==j._time&&j.render(j._dp._time-j._start),j.resetTo?j.resetTo("totalProgress",K,r._tTime/r._tDur):(j.vars.totalProgress=K,j.invalidate().restart())):r&&r.totalProgress(K,!!($t&&(Ft||O)))),u){if(O&&g&&(Lt.style[g+b.os2]=Er),!F)Ne(Yr(Ee+ri*K));else if(Ye){if(_e=!O&&K>xt&&vt+1>U&&U+1>=Qe(D,b),T)if(!O&&(Wt||_e)){var It=li(u,!0),Bt=U-tt;Jo(u,it,It.top+(b===Et?Bt:0)+Mt,It.left+(b===Et?0:Bt)+Mt)}else Jo(u,Lt);br(Wt||_e?gi:Fi),ni&&K<1&&Wt||Ne(Ee+(K===1&&!_e?ri:0))}}v&&!Qt.tween&&!$t&&!bn&&He.restart(!0),o&&(ht||k&&K&&(K<1||!ps))&&dn(o.targets).forEach(function(zi){return zi.classList[Wt||k?"add":"remove"](o.className)}),a&&!L&&!O&&a(m),Ye&&!$t?(L&&(Ge&&(st==="complete"?r.pause().totalProgress(1):st==="reset"?r.restart(!0).pause():st==="restart"?r.restart(!0):r[st]()),a&&a(m)),(ht||!ps)&&(c&&ht&&lr(m,c),I[lt]&&lr(m,I[lt]),k&&(K===1?m.kill(!1,1):I[lt]=0),ht||(lt=K===1?1:3,I[lt]&&lr(m,I[lt]))),E&&!Wt&&Math.abs(m.getVelocity())>(Wr(E)?E:2500)&&(Ir(m.callbackAnimation),j?j.progress(1):Ir(r,st==="reverse"?1:!K,1))):L&&a&&!$t&&a(m)}if(nr){var Ut=x?U/x.duration()*(x._caScrollDist||0):U;gn(Ut+(C._isFlipped?1:0)),nr(Ut)}or&&or(-U/x.duration()*(x._caScrollDist||0))}},m.enable=function(O,W){m.enabled||(m.enabled=!0,At(D,"resize",Ur),R||At(D,"scroll",hr),at&&At(s,"refreshInit",at),O!==!1&&(m.progress=Ht=0,Yt=Jt=pt=gt()),W!==!1&&m.refresh())},m.getTween=function(O){return O&&Qt?Qt.tween:j},m.setPositions=function(O,W,z,U){if(x){var Pt=x.scrollTrigger,K=x.duration(),xt=Pt.end-Pt.start;O=Pt.start+xt*O/K,W=Pt.start+xt*W/K}m.refresh(!1,!1,{start:Uo(O,z&&!!m._startClamp),end:Uo(W,z&&!!m._endClamp)},U),m.update()},m.adjustPinSpacing=function(O){if(kt&&O){var W=kt.indexOf(b.d)+1;kt[W]=parseFloat(kt[W])+O+Mt,kt[1]=parseFloat(kt[1])+O+Mt,br(kt)}},m.disable=function(O,W){if(O!==!1&&m.revert(!0,!0),m.enabled&&(m.enabled=m.isActive=!1,W||j&&j.pause(),qe=0,qt&&(qt.uncache=1),at&&Ot(s,"refreshInit",at),He&&(He.pause(),Qt.tween&&Qt.tween.kill()&&(Qt.tween=0)),!R)){for(var z=V.length;z--;)if(V[z].scroller===D&&V[z]!==m)return;Ot(D,"resize",Ur),R||Ot(D,"scroll",hr)}},m.kill=function(O,W){m.disable(O,W),j&&!W&&j.kill(),l&&delete qs[l];var z=V.indexOf(m);z>=0&&V.splice(z,1),z===re&&Bn>0&&re--,z=0,V.forEach(function(U){return U.scroller===m.scroller&&(z=1)}),z||ne||Ei||(m.scroll.rec=0),r&&(r.scrollTrigger=null,O&&r.revert({kill:!1}),W||r.kill()),oe&&[oe,ge,C,ye].forEach(function(U){return U.parentNode&&U.parentNode.removeChild(U)}),en===m&&(en=0),u&&(qt&&(qt.uncache=1),z=0,V.forEach(function(U){return U.pin===u&&z++}),z||(qt.spacer=0)),e.onKill&&e.onKill(m)},V.push(m),m.enable(!1,!1),si&&si(m),r&&r.add&&!yt){var et=m.update;m.update=function(){m.update=et,Z.cache++,tt||vt||m.refresh()},N.delayedCall(.01,m.update),yt=.01,tt=vt=0}else m.refresh();u&&Sh()},s.register=function(e){return ur||(N=e||vl(),ml()&&window.document&&s.enable(),ur=qr),ur},s.defaults=function(e){if(e)for(var r in e)Cn[r]=e[r];return Cn},s.disable=function(e,r){qr=0,V.forEach(function(a){return a[r?"kill":"disable"](e)}),Ot(X,"wheel",hr),Ot(rt,"scroll",hr),clearInterval(xn),Ot(rt,"touchcancel",Ze),Ot(it,"touchstart",Ze),kn(Ot,rt,"pointerdown,touchstart,mousedown",Go),kn(Ot,rt,"pointerup,touchend,mouseup",$o),Kn.kill(),Sn(Ot);for(var n=0;n<Z.length;n+=3)Tn(Ot,Z[n],Z[n+1]),Tn(Ot,Z[n],Z[n+2])},s.enable=function(){if(X=window,rt=document,xe=rt.documentElement,it=rt.body,N){if(dn=N.utils.toArray,jr=N.utils.clamp,zs=N.core.context||Ze,fs=N.core.suppressOverwrites||Ze,ho=X.history.scrollRestoration||"auto",Ys=X.pageYOffset||0,N.core.globals("ScrollTrigger",s),it){qr=1,xr=document.createElement("div"),xr.style.height="100vh",xr.style.position="absolute",El(),yh(),St.register(N),s.isTouch=St.isTouch,wi=St.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ns=St.isTouch===1,At(X,"wheel",hr),co=[X,rt,xe,it],N.matchMedia?(s.matchMedia=function(h){var p=N.matchMedia(),f;for(f in h)p.add(f,h[f]);return p},N.addEventListener("matchMediaInit",function(){Dl(),_o()}),N.addEventListener("matchMediaRevert",function(){return Cl()}),N.addEventListener("matchMedia",function(){$i(0,1),ir("matchMedia")}),N.matchMedia().add("(orientation: portrait)",function(){return ys(),ys})):console.warn("Requires GSAP 3.11.0 or later"),ys(),At(rt,"scroll",hr);var e=it.hasAttribute("style"),r=it.style,n=r.borderTopStyle,a=N.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=li(it),Et.m=Math.round(o.top+Et.sc())||0,se.m=Math.round(o.left+se.sc())||0,n?r.borderTopStyle=n:r.removeProperty("border-top-style"),e||(it.setAttribute("style",""),it.removeAttribute("style")),xn=setInterval(Zo,250),N.delayedCall(.5,function(){return bn=0}),At(rt,"touchcancel",Ze),At(it,"touchstart",Ze),kn(At,rt,"pointerdown,touchstart,mousedown",Go),kn(At,rt,"pointerup,touchend,mouseup",$o),Bs=N.utils.checkPrefix("transform"),Nn.push(Bs),ur=Vt(),Kn=N.delayedCall(.2,$i).pause(),dr=[rt,"visibilitychange",function(){var h=X.innerWidth,p=X.innerHeight;rt.hidden?(qo=h,Yo=p):(qo!==h||Yo!==p)&&Ur()},rt,"DOMContentLoaded",$i,X,"load",$i,X,"resize",Ur],Sn(At),V.forEach(function(h){return h.enable(0,1)}),l=0;l<Z.length;l+=3)Tn(Ot,Z[l],Z[l+1]),Tn(Ot,Z[l],Z[l+2])}else if(rt){var c=function h(){s.enable(),rt.removeEventListener("DOMContentLoaded",h)};rt.addEventListener("DOMContentLoaded",c)}}},s.config=function(e){"limitCallbacks"in e&&(ps=!!e.limitCallbacks);var r=e.syncInterval;r&&clearInterval(xn)||(xn=r)&&setInterval(Zo,r),"ignoreMobileResize"in e&&(Ns=s.isTouch===1&&e.ignoreMobileResize),"autoRefreshEvents"in e&&(Sn(Ot)||Sn(At,e.autoRefreshEvents||"none"),gl=(e.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(e,r){var n=ae(e),a=Z.indexOf(n),o=tr(n);~a&&Z.splice(a,o?6:2),r&&(o?Je.unshift(X,r,it,r,xe,r):Je.unshift(n,r))},s.clearMatchMedia=function(e){V.forEach(function(r){return r._ctx&&r._ctx.query===e&&r._ctx.kill(!0,!0)})},s.isInViewport=function(e,r,n){var a=(ve(e)?ae(e):e).getBoundingClientRect(),o=a[n?Ki:Qi]*r||0;return n?a.right-o>0&&a.left+o<X.innerWidth:a.bottom-o>0&&a.top+o<X.innerHeight},s.positionInViewport=function(e,r,n){ve(e)&&(e=ae(e));var a=e.getBoundingClientRect(),o=a[n?Ki:Qi],l=r==null?o/2:r in Jn?Jn[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return n?(a.left+l)/X.innerWidth:(a.top+l)/X.innerHeight},s.killAll=function(e){if(V.slice(0).forEach(function(n){return n.vars.id!=="ScrollSmoother"&&n.kill()}),e!==!0){var r=er.killAll||[];er={},r.forEach(function(n){return n()})}},s})();G.version="3.15.1";G.saveStyles=function(s){return s?dn(s).forEach(function(t){if(t&&t.style){var i=me.indexOf(t);i>=0&&me.splice(i,5),me.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),N.core.getCache(t),zs())}}):me};G.revert=function(s,t){return _o(!s,t)};G.create=function(s,t){return new G(s,t)};G.refresh=function(s){return s?Ur(!0):(ur||G.register())&&$i(!0)};G.update=function(s){return++Z.cache&&hi(s===!0?2:0)};G.clearScrollMemory=Ml;G.maxScroll=function(s,t){return Qe(s,t?se:Et)};G.getScrollFunc=function(s,t){return Ai(ae(s),t?se:Et)};G.getById=function(s){return qs[s]};G.getAll=function(){return V.filter(function(s){return s.vars.id!=="ScrollSmoother"})};G.isScrolling=function(){return!!Ie};G.snapDirectional=yo;G.addEventListener=function(s,t){var i=er[s]||(er[s]=[]);~i.indexOf(t)||i.push(t)};G.removeEventListener=function(s,t){var i=er[s],e=i&&i.indexOf(t);e>=0&&i.splice(e,1)};G.batch=function(s,t){var i=[],e={},r=t.interval||.016,n=t.batchMax||1e9,a=function(c,h){var p=[],f=[],u=N.delayedCall(r,function(){h(p,f),p=[],f=[]}).pause();return function(g){p.length||u.restart(!0),p.push(g.trigger),f.push(g),n<=p.length&&u.progress(1)}},o;for(o in t)e[o]=o.substr(0,2)==="on"&&Zt(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return Zt(n)&&(n=n(),At(G,"refresh",function(){return n=t.batchMax()})),dn(s).forEach(function(l){var c={};for(o in e)c[o]=e[o];c.trigger=l,i.push(G.create(c))}),i};var ea=function(t,i,e,r){return i>r?t(r):i<0&&t(0),e>r?(r-i)/(e-i):e<0?i/(i-e):1},ms=function s(t,i){i===!0?t.style.removeProperty("touch-action"):t.style.touchAction=i===!0?"auto":i?"pan-"+i+(St.isTouch?" pinch-zoom":""):"none",t===xe&&s(it,i)},Ln={auto:1,scroll:1},Mh=function(t){var i=t.event,e=t.target,r=t.axis,n=(i.changedTouches?i.changedTouches[0]:i).target,a=n._gsap||N.core.getCache(n),o=Vt(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;n&&n!==it&&(n.scrollHeight<=n.clientHeight&&n.scrollWidth<=n.clientWidth||!(Ln[(l=Oe(n)).overflowY]||Ln[l.overflowX]));)n=n.parentNode;a._isScroll=n&&n!==e&&!tr(n)&&(Ln[(l=Oe(n)).overflowY]||Ln[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(i.stopPropagation(),i._gsapAllow=!0)},Pl=function(t,i,e,r){return St.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:i,onWheel:r=r&&Mh,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return e&&At(rt,St.eventTypes[0],ra,!1,!0)},onDisable:function(){return Ot(rt,St.eventTypes[0],ra,!0)}})},Eh=/(input|label|select|textarea)/i,ia,ra=function(t){var i=Eh.test(t.target.tagName);(i||ia)&&(t._gsapAllow=!0,ia=i)},Lh=function(t){Ui(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var i=t,e=i.normalizeScrollX,r=i.momentum,n=i.allowNestedScroll,a=i.onRelease,o,l,c=ae(t.target)||xe,h=N.core.globals().ScrollSmoother,p=h&&h.get(),f=wi&&(t.content&&ae(t.content)||p&&t.content!==!1&&!p.smooth()&&p.content()),u=Ai(c,Et),g=Ai(c,se),d=1,y=(St.isTouch&&X.visualViewport?X.visualViewport.scale*X.visualViewport.width:X.outerWidth)/X.innerWidth,_=0,w=Zt(r)?function(){return r(o)}:function(){return r||2.8},k,v,T=Pl(c,t.type,!0,n),M=function(){return v=!1},x=Ze,E=Ze,S=function(){l=Qe(c,Et),E=jr(wi?1:0,l),e&&(x=jr(0,Qe(c,se))),k=Ji},b=function(){f._gsap.y=Yr(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},L=function(){if(v){requestAnimationFrame(M);var q=Yr(o.deltaY/2),J=E(u.v-q);if(f&&J!==u.v+u.offset){u.offset=J-u.v;var m=Yr((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+m+", 0, 1)",f._gsap.y=m+"px",u.cacheID=Z.cache,hi()}return!0}u.offset&&b(),v=!0},D,P,R,F,I=function(){S(),D.isActive()&&D.vars.scrollY>l&&(u()>l?D.progress(1)&&u(l):D.resetTo("scrollY",l))};return f&&N.set(f,{y:"+=0"}),t.ignoreCheck=function(B){return wi&&B.type==="touchmove"&&L()||d>1.05&&B.type!=="touchstart"||o.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){v=!1;var B=d;d=Yr((X.visualViewport&&X.visualViewport.scale||1)/y),D.pause(),B!==d&&ms(c,d>1.01?!0:e?!1:"x"),P=g(),R=u(),S(),k=Ji},t.onRelease=t.onGestureStart=function(B,q){if(u.offset&&b(),!q)F.restart(!0);else{Z.cache++;var J=w(),m,at;e&&(m=g(),at=m+J*.05*-B.velocityX/.227,J*=ea(g,m,at,Qe(c,se)),D.vars.scrollX=x(at)),m=u(),at=m+J*.05*-B.velocityY/.227,J*=ea(u,m,at,Qe(c,Et)),D.vars.scrollY=E(at),D.invalidate().duration(J).play(.01),(wi&&D.vars.scrollY>=l||m>=l-1)&&N.to({},{onUpdate:I,duration:J})}a&&a(B)},t.onWheel=function(){D._ts&&D.pause(),Vt()-_>1e3&&(k=0,_=Vt())},t.onChange=function(B,q,J,m,at){if(Ji!==k&&S(),q&&e&&g(x(m[2]===q?P+(B.startX-B.x):g()+q-m[1])),J){u.offset&&b();var Kt=at[2]===J,Be=Kt?R+B.startY-B.y:u()+J-at[1],pt=E(Be);Kt&&Be!==pt&&(R+=pt-Be),u(pt)}(J||q)&&hi()},t.onEnable=function(){ms(c,e?!1:"x"),G.addEventListener("refresh",I),At(X,"resize",I),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=g.smooth=!1),T.enable()},t.onDisable=function(){ms(c,!0),Ot(X,"resize",I),G.removeEventListener("refresh",I),T.kill()},t.lockAxis=t.lockAxis!==!1,o=new St(t),o.iOS=wi,wi&&!u()&&u(1),wi&&N.ticker.add(Ze),F=o._dc,D=N.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:e?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ll(u,u(),function(){return D.pause()})},onUpdate:hi,onComplete:F.vars.onComplete}),o};G.sort=function(s){if(Zt(s))return V.sort(s);var t=X.pageYOffset||0;return G.getAll().forEach(function(i){return i._sortY=i.trigger?t+i.trigger.getBoundingClientRect().top:i.start+X.innerHeight}),V.sort(s||function(i,e){return(i.vars.refreshPriority||0)*-1e6+(i.vars.containerAnimation?1e6:i._sortY)-((e.vars.containerAnimation?1e6:e._sortY)+(e.vars.refreshPriority||0)*-1e6)})};G.observe=function(s){return new St(s)};G.normalizeScroll=function(s){if(typeof s>"u")return ie;if(s===!0&&ie)return ie.enable();if(s===!1){ie&&ie.kill(),ie=s;return}var t=s instanceof St?s:Lh(s);return ie&&ie.target===t.target&&ie.kill(),tr(t.target)&&(ie=t),t};G.core={_getVelocityProp:Is,_inputObserver:Pl,_scrollers:Z,_proxies:Je,bridge:{ss:function(){Ie||ir("scrollStart"),Ie=Vt()},ref:function(){return $t}}};vl()&&N.registerPlugin(G);Y.registerPlugin(G);G.config({ignoreMobileResize:!0});const na={lerp:.075,wheelMultiplier:.9};let be=null,sa=null;function Ph(){return be||(be=new $l({lerp:na.lerp,wheelMultiplier:na.wheelMultiplier,smoothWheel:!0,touchMultiplier:1.4}),be.on("scroll",G.update),sa=s=>{be.raf(s*1e3)},Y.ticker.add(sa),Y.ticker.lagSmoothing(0),be)}function Hn({lerp:s,wheelMultiplier:t}={}){be&&(typeof s=="number"&&(be.options.lerp=s),typeof t=="number"&&(be.options.wheelMultiplier=t,be.virtualScroll?.options&&(be.virtualScroll.options.wheelMultiplier=t)))}function Us(s,t={}){be&&be.scrollTo(s,{duration:1.4,easing:i=>Math.min(1,1.001-Math.pow(2,-10*i)),...t})}function Oh(){G.refresh()}const Br={1:{lerp:.075,wheelMultiplier:.9},2:{lerp:.075,wheelMultiplier:.9},3:{lerp:.075,wheelMultiplier:.9},4:{lerp:.075,wheelMultiplier:.9},5:{lerp:.06,wheelMultiplier:.85},6:{lerp:.045,wheelMultiplier:.68}};function Ah(){const s=document.getElementById("manga-hud"),t=document.getElementById("hud-chapter-label"),i=document.getElementById("hud-progress-fill"),e=document.getElementById("hud-emblem-btn"),r=Array.from(document.querySelectorAll(".hud-dot")),n=Array.from(document.querySelectorAll(".manga-chapter"));if(!s||!t||!i||n.length===0)return;const a=(o,l=!1)=>{const c=Number(o.dataset.chapter||1),h=o.dataset.roman||"I",p=o.dataset.title||"ADAM";let f=o.dataset.theme||"dark";c===1&&l&&(f="light"),s.setAttribute("data-theme",f),t.textContent=`${h} · ${p}`,r.forEach(g=>{const d=g.dataset.target;g.classList.toggle("is-active",d===o.id)});const u=Br[c]||Br[1];Hn(u)};n.forEach(o=>{G.create({trigger:o,start:"top 45%",end:"bottom 45%",onEnter:()=>a(o,!1),onEnterBack:()=>a(o,!0)})}),G.create({trigger:"#manga-root",start:"top top",end:"bottom bottom",onUpdate:o=>{Y.set(i,{scaleX:o.progress})}}),e&&e.addEventListener("click",o=>{o.preventDefault(),Hn(Br[1]),Us(0,{duration:1.5})}),r.forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.target,c=document.getElementById(l);if(!c)return;const h=Number(c.dataset.chapter||1);Hn(Br[h]||Br[1]),Us(c,{duration:1.35})})}),a(n[0])}function Rh(s){const t=document.getElementById("manga-hud");t&&s&&t.setAttribute("data-theme",s)}const Fh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" style="overflow:visible;">
  <!-- Transparent sky above y~490 lets full-100vh #0D0D0D black void fill every valley cleanly -->

  <!-- Left parting cumulus mass (billowing up cleanly from bottom-left, zero top clip) -->
  <g id="cloud-ridge-left">
    <path
      d="M -140 920 L -140 545
         C -55 485, 75 495, 145 570
         C 215 500, 345 510, 410 595
         C 485 555, 595 585, 650 675
         C 695 745, 695 835, 675 920 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="3"
      stroke-linecap="round"
    />
    <!-- Hand-inked woodcut contour curls inside cloud domes -->
    <path
      d="M -45 605 C 25 555, 105 575, 148 632 M 195 620 C 265 568, 345 588, 395 660 M 445 662 C 510 635, 575 678, 610 745"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="2"
      stroke-linecap="round"
    />
    <path
      d="M 20 715 C 135 668, 285 700, 380 765 C 475 725, 575 775, 628 855 L 628 920 L -80 920 Z"
      fill="url(#hatch-vertical)"
      opacity="0.32"
    />
    <path
      d="M 75 795 C 170 760, 275 790, 355 845"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="1.6"
      stroke-dasharray="8 5"
    />
  </g>

  <!-- Right parting cumulus mass (billowing up cleanly from bottom-right, zero top clip) -->
  <g id="cloud-ridge-right">
    <path
      d="M 1580 920 L 1580 535
         C 1485 475, 1345 495, 1275 575
         C 1200 500, 1065 515, 1005 600
         C 920 555, 810 595, 755 680
         C 710 750, 715 840, 745 920 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="3"
      stroke-linecap="round"
    />
    <path
      d="M 1465 598 C 1390 552, 1305 572, 1265 635 M 1215 618 C 1140 568, 1055 592, 1005 665 M 955 665 C 885 640, 820 685, 790 755"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="2"
      stroke-linecap="round"
    />
    <path
      d="M 1410 708 C 1290 662, 1145 698, 1055 770 C 958 730, 855 780, 802 860 L 802 920 L 1510 920 Z"
      fill="url(#hatch-vertical)"
      opacity="0.32"
    />
  </g>

  <!-- Central foreground cumulus bridge tucked cleanly below center valley -->
  <g id="cloud-ridge-center">
    <path
      d="M 415 920 C 445 775, 565 705, 675 748 C 725 675, 845 672, 908 745 C 1000 715, 1095 785, 1118 920 Z"
      fill="#F7F4EE"
      stroke="#0D0D0D"
      stroke-width="2.6"
    />
    <path
      d="M 540 830 C 612 768, 708 788, 765 840 M 782 805 C 848 758, 940 778, 1002 845"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <path
      d="M 480 865 C 585 820, 705 845, 790 885 C 880 845, 995 860, 1065 920 L 460 920 Z"
      fill="url(#hatch-cross)"
      opacity="0.2"
    />
  </g>
</svg>
`,Ih=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <!-- Plane 1: Background Eden Hills, River & Canopy (0.65x) -->
  <g id="ch1-bg-eden">
    <!-- Radiant woodcut sun halo -->
    <circle cx="720" cy="275" r="195" fill="none" stroke="#B89643" stroke-width="1.3" stroke-dasharray="14 8" opacity="0.7" />
    <circle cx="720" cy="275" r="142" fill="#F7F4EE" stroke="#B89643" stroke-width="1.6" opacity="0.85" />
    <g stroke="#B89643" stroke-width="1.1" opacity="0.45">
      <line x1="720" y1="55" x2="720" y2="115" />
      <line x1="555" y1="115" x2="600" y2="160" />
      <line x1="885" y1="115" x2="840" y2="160" />
      <line x1="485" y1="265" x2="555" y2="265" />
      <line x1="955" y1="265" x2="885" y2="265" />
    </g>

    <!-- Distant rolling hills with ochre earth wash & ink hatching -->
    <path
      d="M-60 540 Q 220 435 510 510 T 1040 490 T 1500 535 L 1500 940 L -60 940 Z"
      fill="#EAE2CE"
      stroke="#0D0D0D"
      stroke-width="1.8"
    />
    <path
      d="M-60 540 Q 220 435 510 510 T 1040 490 T 1500 535 L 1500 620 L -60 620 Z"
      fill="url(#hatch-cross-ochre)"
      opacity="0.42"
    />

    <!-- Eden botanical tree canopy silhouettes on far flanks -->
    <g fill="#0D0D0D" opacity="0.86">
      <path d="M-40 530 C 40 430, 125 360, 145 245 C 80 265, 25 225, -40 245 Z" />
      <path d="M105 515 C 125 430, 150 375, 195 315 C 245 340, 295 310, 325 265 C 285 215, 220 190, 155 215 C 95 235, 65 300, 75 515 Z" />
      <path d="M1490 520 C 1410 420, 1345 320, 1315 215 C 1380 235, 1445 190, 1490 210 Z" />
      <path d="M1325 505 C 1300 415, 1260 355, 1210 295 C 1165 315, 1110 295, 1090 245 C 1150 200, 1240 215, 1295 265 C 1350 315, 1365 405, 1355 505 Z" />
    </g>

    <!-- Winding river ribbon in valley -->
    <path
      d="M 650 510 C 600 545, 760 570, 680 615 C 610 650, 780 685, 720 740"
      fill="none"
      stroke="#B89643"
      stroke-width="3"
      opacity="0.65"
    />
  </g>

  <!-- Plane 2: Mid-ground Dust-Swirl Horizon & Rising Motes (0.85x) -->
  <g id="ch1-mid-dust">
    <path
      d="M-60 660 Q 340 595 720 635 T 1500 650 L 1500 940 L -60 940 Z"
      fill="#DFD4BC"
      stroke="#0D0D0D"
      stroke-width="2"
    />
    <path
      d="M-60 660 Q 340 595 720 635 T 1500 650 L 1500 770 L -60 770 Z"
      fill="url(#hatch-vertical)"
      opacity="0.22"
    />

    <!-- Swirling ochre & ink dust ribbons spiraling up around Adam -->
    <ellipse cx="720" cy="645" rx="330" ry="72" fill="url(#ochre-dust-glow)" opacity="0.6" />
    <path
      d="M 420 680 C 490 615, 620 660, 720 615 C 835 565, 920 635, 1020 590"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="1.6"
      stroke-dasharray="10 6"
      opacity="0.65"
    />
    <path
      d="M 480 610 C 570 545, 650 575, 715 510 C 785 445, 865 480, 940 420"
      fill="none"
      stroke="#B89643"
      stroke-width="2.2"
      stroke-linecap="round"
      opacity="0.72"
    />
    <!-- Stippled rising earth motes -->
    <g fill="#0D0D0D" opacity="0.75">
      <circle cx="545" cy="590" r="2.2" />
      <circle cx="595" cy="520" r="1.8" />
      <circle cx="635" cy="450" r="2.4" />
      <circle cx="810" cy="575" r="2" />
      <circle cx="855" cy="495" r="2.5" />
      <circle cx="785" cy="410" r="1.6" />
      <circle cx="675" cy="360" r="1.8" />
      <circle cx="760" cy="335" r="2" />
    </g>
    <g fill="#B89643" opacity="0.85">
      <circle cx="570" cy="555" r="2.5" />
      <circle cx="660" cy="490" r="2" />
      <circle cx="825" cy="530" r="2.2" />
      <circle cx="735" cy="390" r="2.4" />
    </g>
  </g>

  <!-- Plane 3: Heroic Full-Body Adam Rising From Dust (1.0x) -->
  <g id="ch1-adam-figure">
    <!-- Ground shadow & dust base -->
    <ellipse cx="720" cy="742" rx="145" ry="24" fill="#0D0D0D" opacity="0.28" />

    <!-- Dust particles dissolving upward from ankles and calves -->
    <path
      d="M 655 740 C 640 705, 655 670, 678 640 M 775 738 C 792 700, 775 665, 755 635"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="2"
      stroke-dasharray="4 4"
    />

    <!-- Adam anatomical silhouette & cross-hatched shading -->
    <!-- Back / trailing left leg kneeling-rising -->
    <path
      d="M 686 588 L 656 670 L 664 736 L 692 738 L 694 672 L 716 604 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="2.6"
      stroke-linejoin="round"
    />
    <path d="M 670 672 L 675 734 L 690 735 L 690 672 Z" fill="url(#hatch-cross)" opacity="0.72" />

    <!-- Forward planted right leg -->
    <path
      d="M 728 585 L 748 665 L 742 742 L 774 742 L 774 662 L 758 582 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="2.6"
      stroke-linejoin="round"
    />
    <path d="M 748 648 L 746 738 L 764 738 L 762 648 Z" fill="url(#hatch-diagonal)" opacity="0.6" />

    <!-- Muscular Torso & Ribcage with Woodcut Hatching -->
    <path
      d="M 684 588 C 682 548, 692 500, 676 452 C 670 426, 682 406, 706 402 L 742 402 C 768 406, 780 428, 772 456 C 756 502, 762 548, 758 586 Z"
      fill="#F4F1EA"
      stroke="#0D0D0D"
      stroke-width="2.8"
      stroke-linejoin="round"
    />
    <!-- Shadowed left side of torso -->
    <path
      d="M 686 586 C 685 544, 695 500, 680 452 C 677 432, 686 414, 705 408 L 718 408 C 710 465, 712 525, 718 585 Z"
      fill="url(#hatch-cross)"
      opacity="0.78"
    />
    <!-- Anatomical chest & abdominal ink linework -->
    <path
      d="M 690 452 C 708 462, 725 458, 730 444 M 734 444 C 742 460, 758 460, 770 450
         M 712 492 C 722 496, 736 496, 746 492
         M 714 522 C 723 526, 735 526, 744 522
         M 728 452 L 728 552"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="1.6"
      stroke-linecap="round"
    />

    <!-- Left Arm Reaching Back Toward Earth -->
    <path
      d="M 680 416 C 655 446, 632 486, 616 534 C 608 556, 612 574, 624 576 C 632 572, 636 552, 646 532 C 660 496, 678 468, 690 444 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="2.5"
      stroke-linejoin="round"
    />
    <path
      d="M 678 424 C 656 452, 636 490, 622 536 L 634 544 C 648 504, 666 472, 684 446 Z"
      fill="url(#hatch-vertical)"
      opacity="0.75"
    />

    <!-- Right Arm Lifted Gently in Wonder -->
    <path
      d="M 768 416 C 796 436, 822 465, 838 504 C 848 524, 862 528, 868 516 C 864 498, 850 478, 832 452 C 814 426, 792 406, 766 404 Z"
      fill="#F4F1EA"
      stroke="#0D0D0D"
      stroke-width="2.5"
      stroke-linejoin="round"
    />

    <!-- Neck & Upward-Tilted Head -->
    <path
      d="M 710 404 L 712 376 L 738 378 L 736 404 Z"
      fill="#F2EFE9"
      stroke="#0D0D0D"
      stroke-width="2.2"
    />
    <!-- Profile Head facing upper right -->
    <path
      d="M 702 362 C 698 335, 712 312, 738 312 C 756 312, 766 325, 766 342 L 774 352 L 765 358 L 764 368 L 758 376 L 736 382 C 718 384, 705 376, 702 362 Z"
      fill="#F7F4EE"
      stroke="#0D0D0D"
      stroke-width="2.6"
      stroke-linejoin="round"
    />
    <!-- Wind-swept ink hair locks -->
    <path
      d="M 702 366 C 686 355, 684 332, 698 318 C 708 302, 732 296, 754 304 C 766 308, 772 320, 762 328 C 744 322, 725 326, 718 342 C 714 352, 718 368, 706 376 C 696 376, 694 370, 702 366 Z"
      fill="#0D0D0D"
    />
    <path
      d="M 696 344 C 676 348, 668 358, 662 366 M 698 328 C 678 326, 668 332, 660 338"
      fill="none"
      stroke="#0D0D0D"
      stroke-width="2"
      stroke-linecap="round"
    />
    <!-- Delicate closed-to-opening eye & brow -->
    <path d="M 744 340 Q 752 336 758 340" fill="none" stroke="#0D0D0D" stroke-width="1.8" stroke-linecap="round" />
  </g>

  <!-- Plane 4: Subtle Perimeter Botanical Edge Framing (kept strictly at outer corners) -->
  <g id="ch1-fg-reeds" fill="#181512" opacity="0.58">
    <!-- Far lower-left corner accent -->
    <path d="M -20 940 C 0 845, 22 775, 48 725 C 34 795, 24 865, 22 940 Z" />
    <path d="M 18 940 C 38 868, 62 820, 88 785 C 66 840, 50 890, 44 940 Z" />
    <!-- Far lower-right corner accent -->
    <path d="M 1460 940 C 1440 840, 1412 765, 1384 715 C 1400 790, 1412 865, 1416 940 Z" />
    <path d="M 1414 940 C 1392 865, 1368 815, 1338 782 C 1362 840, 1380 890, 1388 940 Z" />
    <!-- Subtle bottom earth vignette border -->
    <path d="M -40 940 L -40 890 Q 350 865 720 886 T 1480 884 L 1480 940 Z" opacity="0.72" />
  </g>
</svg>
`;function Bh(s,t){const e=new DOMParser().parseFromString(s,"image/svg+xml");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${t.map(n=>e.getElementById(n)?.outerHTML||"").join(`
`)}</svg>`}function Nh(s){const t=Bh(Ih,["ch1-bg-eden","ch1-mid-dust","ch1-fg-reeds"]);s.innerHTML=`
    <div class="chapter-stage ch1-stage">
      <!-- Awakening Parchment Scene (hidden until black sky/clouds start parting on scroll) -->
      <div class="ch1-awakening-scene" style="position:absolute;inset:0;z-index:1;opacity:0;">
        <!-- Radiant Warm Parchment Sky (#EAE3D2) -->
        <div class="ch1-sky"></div>

        <!-- Decorative SVG Layer (Gold Halo, Horizon Curves & Subtle Corner Framing) Strictly z-index: 1 -->
        <div class="ch1-parallax-plane" style="z-index: 1;">
          <div class="manga-art-slot" data-art-slot="ch1-decorative-backdrop">
            ${t}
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
            src="/GENESIS/art/ch1-adam.webp"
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
                src="/GENESIS/art/ch1-hand.webp"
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
                  src="/GENESIS/art/ch1-breath.webp"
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
          ${Fh}
        </div>
      </div>
    </div>
  `;const i=s.querySelector(".ch1-awakening-scene"),e=s.querySelector(".ch1-void-cover"),r=s.querySelector(".ch1-title-lockup"),n=s.querySelector(".ch1-clouds-layer"),a=s.querySelector("#cloud-ridge-left"),o=s.querySelector("#cloud-ridge-right"),l=s.querySelector("#ch1-bg-eden"),c=s.querySelector("#ch1-mid-dust"),h=s.querySelector(".ch1-adam-layer"),p=s.querySelector("#ch1-fg-reeds"),f=s.querySelector(".ch1-beat-hand"),u=s.querySelector(".ch1-beat-breath"),g=s.querySelector(".ch1-cap-hand"),d=s.querySelector(".ch1-cap-breath"),y=s.querySelector(".ch1-sfx-haah"),_=Y.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.6,onUpdate:w=>{Rh(w.progress>=.22?"light":"dark")}}});_.to(i,{opacity:1,ease:"none",duration:.16},.08).to(r,{yPercent:-34,autoAlpha:0,ease:"none",duration:.24},.04).to(e,{autoAlpha:0,ease:"none",duration:.22},.14).to(n,{scale:1.35,yPercent:-42,ease:"none",duration:.36},0).to(a,{xPercent:-18,ease:"none",duration:.36},.02).to(o,{xPercent:18,ease:"none",duration:.36},.02).to(n,{autoAlpha:0,ease:"none",duration:.14},.28),_.fromTo(l,{yPercent:-4},{yPercent:10,ease:"none",duration:.78},.22).fromTo(c,{yPercent:4},{yPercent:-6,ease:"none",duration:.78},.22).fromTo(h,{yPercent:7,scale:.96,transformOrigin:"50% 62%"},{yPercent:-6,scale:1.04,ease:"none",duration:.78},.22).fromTo(p,{yPercent:10},{yPercent:-12,ease:"none",duration:.78},.22),_.to(f,{opacity:1,duration:.08,ease:"power1.out"},.32).fromTo(f,{y:12},{y:-12,ease:"none",duration:.66},.32).fromTo(g,{y:8},{y:0,ease:"none",duration:.66},.32),_.to(u,{opacity:1,duration:.08,ease:"power1.out"},.42).fromTo(u,{y:20},{y:-10,ease:"none",duration:.58},.42).fromTo(d,{y:8},{y:0,ease:"none",duration:.58},.42),_.fromTo(y,{opacity:0,letterSpacing:"0.08em",scale:.94,rotation:-4},{opacity:.96,letterSpacing:"0.24em",scale:1,rotation:-4,ease:"power2.out",duration:.16},.48)}const zh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420">
  <!-- Outer golden aura rings -->
  <circle cx="210" cy="210" r="192" fill="url(#ochre-dust-glow)" opacity="0.55" />
  <circle cx="210" cy="210" r="168" fill="none" stroke="#0D0D0D" stroke-width="1.4" stroke-dasharray="10 6" />
  <circle cx="210" cy="210" r="144" fill="none" stroke="#B89643" stroke-width="2" />

  <!-- Cross-hatched celestial orb body -->
  <g id="rib-orb-core">
    <circle cx="210" cy="210" r="122" fill="#F7F4EE" stroke="#0D0D0D" stroke-width="3" />
    <!-- Crescent woodcut shadow -->
    <path
      d="M 210 88 A 122 122 0 1 0 210 332 A 84 122 0 1 1 210 88 Z"
      fill="url(#hatch-cross)"
      opacity="0.72"
    />
    <path
      d="M 210 88 A 122 122 0 1 0 210 332 A 100 122 0 1 1 210 88 Z"
      fill="url(#halftone-dots)"
      opacity="0.28"
    />

    <!-- Luminous Curved Rib Bone Silhouette Inside Orb -->
    <path
      d="M 164 148 C 212 124, 276 154, 276 212 C 276 266, 224 294, 170 278 C 206 270, 236 248, 238 212 C 240 174, 206 152, 164 148 Z"
      fill="#FFFFFF"
      stroke="#0D0D0D"
      stroke-width="2.4"
      stroke-linejoin="round"
    />
    <path
      d="M 186 154 C 228 148, 260 178, 258 212 C 256 246, 226 270, 186 272"
      fill="none"
      stroke="#B89643"
      stroke-width="2"
      stroke-linecap="round"
    />

    <!-- Orbiting engraving arcs -->
    <ellipse cx="210" cy="210" rx="158" ry="52" transform="rotate(-24 210 210)" fill="none" stroke="#0D0D0D" stroke-width="1.6" />
    <ellipse cx="210" cy="210" rx="158" ry="52" transform="rotate(28 210 210)" fill="none" stroke="#B89643" stroke-width="1.4" stroke-dasharray="14 6" />
  </g>
</svg>
`;function Fe(s,{timeline:t=null,speed:i=1.24,position:e=0,duration:r=1,trigger:n=null,start:a="top bottom",end:o="bottom top"}={}){const l=Math.max(1.18,Math.min(1.35,i)),c=Math.round((l-1)*100),h=Math.round(c*.45),p=-c;return t?(t.fromTo(s,{yPercent:h},{yPercent:p,ease:"none",duration:r},e),null):Y.fromTo(s,{yPercent:h},{yPercent:p,ease:"none",scrollTrigger:{trigger:n||s,start:a,end:o,scrub:!0}})}function Ue(s,{variant:t="light",className:i=""}={}){const e=document.createElement("div"),r=t==="dark"?"manga-caption--dark":t==="blinding"?"manga-caption--blinding":"";return e.className=`manga-caption ${r} ${i}`.trim(),e.innerHTML=s,e}function Hh(s){s.innerHTML=`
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
            src="/GENESIS/art/ch2-adam-sleep.webp"
            alt="Adam in deep sleep"
            decoding="async"
            style="width:100%;height:100%;object-fit:cover;object-position:center top;mix-blend-mode:multiply;display:block;"
          />
        </div>
      </div>

      <!-- Beat 2: Cross-Hatched Celestial Orb & Swirling Ink Ribbons -->
      <div class="ch2-orb-layer" style="opacity: 0;">
        <div class="manga-art-slot" data-art-slot="ch2-rib-orb">
          ${zh}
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
                src="/GENESIS/art/ch2-eve-iris.webp"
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
  `;const t=s.querySelector(".ch2-stage"),i=s.querySelector(".ch2-sleep-panel"),e=s.querySelector(".ch2-sleep-bleed"),r=s.querySelector(".ch2-orb-layer"),n=s.querySelector(".ch2-flank-trunks"),a=s.querySelector(".ch2-aperture-portal"),o=s.querySelector(".ch2-aperture-ring"),l=s.querySelector(".ch2-eve-iris-img"),c=[s.querySelector("#ch2-ribbon-1"),s.querySelector("#ch2-ribbon-2"),s.querySelector("#ch2-ribbon-3")].filter(Boolean);c.forEach(g=>{const d=g.getTotalLength();Y.set(g,{strokeDasharray:d,strokeDashoffset:d,opacity:1})});const h=Ue("SO THE LORD GOD CAUSED A DEEP SLEEP TO FALL UPON THE MAN...",{className:"ch2-cap-sleep-left"});h.style.top="28vh",h.style.left="var(--gutter)",h.style.opacity="0";const p=Ue("...AND WHILE HE SLEPT TOOK ONE OF HIS RIBS AND CLOSED UP ITS PLACE.",{className:"ch2-cap-sleep-right"});p.style.bottom="24vh",p.style.right="var(--gutter)",p.style.opacity="0";const f=Ue("AND THE RIB THAT THE LORD GOD HAD TAKEN FROM THE MAN HE MADE INTO A WOMAN.",{className:"ch2-cap-eve"});f.style.bottom="14vh",f.style.left="var(--gutter)",f.style.opacity="0",t.appendChild(h),t.appendChild(p),t.appendChild(f);const u=Y.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.65}});u.fromTo(i,{yPercent:10},{yPercent:-12,ease:"none",duration:.48},0).fromTo(e,{yPercent:6},{yPercent:-10,ease:"none",duration:.48},0).to(h,{opacity:1,duration:.08},.04).to(p,{opacity:1,duration:.08},.14),Fe(h,{timeline:u,speed:1.18,position:.02,duration:.44}),Fe(p,{timeline:u,speed:1.3,position:.08,duration:.44}),u.to([h,p],{opacity:0,duration:.1},.46).to(i,{opacity:0,scale:.94,duration:.14},.5),u.to(r,{opacity:1,duration:.1},.34).fromTo(r,{yPercent:20,scale:.82,rotation:0},{yPercent:-10,scale:1.12,rotation:24,ease:"none",duration:.38},.34).to(c,{strokeDashoffset:0,stagger:.04,ease:"power1.inOut",duration:.3},.38).to(c,{opacity:0,duration:.1},.72).to(r,{opacity:0,scale:1.24,duration:.12},.72),u.to(n,{opacity:1,duration:.14},.64).to(o,{opacity:1,duration:.08},.66).fromTo(a,{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(12% at 50% 50%)",ease:"power1.out",duration:.08},.66).fromTo(o,{scale:.04},{scale:.2857,ease:"power1.out",duration:.08},.66).to(a,{clipPath:"circle(42% at 50% 50%)",ease:"power2.inOut",duration:.24},.74).to(o,{scale:1,ease:"power2.inOut",duration:.24},.74).fromTo(l,{scale:1.08,opacity:.65},{scale:1,opacity:1,ease:"power2.out",duration:.24},.74).to(f,{opacity:1,duration:.08},.78),Fe(f,{timeline:u,speed:1.24,position:.76,duration:.24})}const Ol=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="none">
  <!-- 136+ staggered vertical ink-stroke striations bleeding from top and bottom -->
  <g id="hatch-top-group" fill="#0A0A0A">
    <!-- Left to right dense staggered vertical ink curtains descending from y=0 -->
    <rect x="-10" y="0" width="24" height="720" />
    <rect x="10" y="0" width="20" height="840" />
    <rect x="28" y="0" width="22" height="650" />
    <rect x="48" y="0" width="26" height="900" />
    <rect x="72" y="0" width="18" height="760" />
    <rect x="88" y="0" width="24" height="880" />
    <rect x="110" y="0" width="22" height="690" />
    <rect x="130" y="0" width="24" height="900" />
    <rect x="152" y="0" width="20" height="780" />
    <rect x="170" y="0" width="26" height="860" />
    <rect x="194" y="0" width="18" height="710" />
    <rect x="210" y="0" width="24" height="900" />
    <rect x="232" y="0" width="20" height="670" />
    <rect x="250" y="0" width="26" height="845" />
    <rect x="274" y="0" width="22" height="900" />
    <rect x="294" y="0" width="18" height="740" />
    <rect x="310" y="0" width="24" height="870" />
    <rect x="332" y="0" width="22" height="685" />
    <rect x="352" y="0" width="26" height="900" />
    <rect x="376" y="0" width="20" height="795" />
    <rect x="394" y="0" width="24" height="860" />
    <rect x="416" y="0" width="20" height="715" />
    <rect x="434" y="0" width="26" height="900" />
    <rect x="458" y="0" width="18" height="660" />
    <rect x="474" y="0" width="24" height="840" />
    <rect x="496" y="0" width="22" height="900" />
    <rect x="516" y="0" width="20" height="750" />
    <rect x="534" y="0" width="24" height="890" />
    <rect x="556" y="0" width="22" height="700" />
    <rect x="576" y="0" width="26" height="900" />
    <rect x="600" y="0" width="18" height="770" />
    <rect x="616" y="0" width="24" height="875" />
    <rect x="638" y="0" width="22" height="695" />
    <rect x="658" y="0" width="24" height="900" />
    <rect x="680" y="0" width="20" height="780" />
    <rect x="698" y="0" width="26" height="860" />
    <rect x="722" y="0" width="20" height="730" />
    <rect x="740" y="0" width="24" height="900" />
    <rect x="762" y="0" width="22" height="675" />
    <rect x="782" y="0" width="24" height="850" />
    <rect x="804" y="0" width="20" height="900" />
    <rect x="822" y="0" width="22" height="755" />
    <rect x="842" y="0" width="26" height="885" />
    <rect x="866" y="0" width="18" height="695" />
    <rect x="882" y="0" width="24" height="900" />
    <rect x="904" y="0" width="20" height="790" />
    <rect x="922" y="0" width="26" height="870" />
    <rect x="946" y="0" width="20" height="710" />
    <rect x="964" y="0" width="24" height="900" />
    <rect x="986" y="0" width="20" height="665" />
    <rect x="1004" y="0" width="26" height="845" />
    <rect x="1028" y="0" width="22" height="900" />
    <rect x="1048" y="0" width="18" height="745" />
    <rect x="1064" y="0" width="24" height="880" />
    <rect x="1086" y="0" width="22" height="690" />
    <rect x="1106" y="0" width="24" height="900" />
    <rect x="1128" y="0" width="20" height="775" />
    <rect x="1146" y="0" width="26" height="865" />
    <rect x="1170" y="0" width="18" height="720" />
    <rect x="1186" y="0" width="24" height="900" />
    <rect x="1208" y="0" width="22" height="680" />
    <rect x="1228" y="0" width="24" height="850" />
    <rect x="1250" y="0" width="20" height="900" />
    <rect x="1268" y="0" width="24" height="760" />
    <rect x="1290" y="0" width="22" height="885" />
    <rect x="1310" y="0" width="22" height="700" />
    <rect x="1330" y="0" width="26" height="900" />
    <rect x="1354" y="0" width="20" height="790" />
    <rect x="1372" y="0" width="24" height="860" />
    <rect x="1394" y="0" width="22" height="730" />
    <rect x="1414" y="0" width="36" height="900" />
    <!-- Fine leading ink needle striations -->
    <g stroke="#0A0A0A" stroke-width="2.5">
      <line x1="20" y1="0" x2="20" y2="890" />
      <line x1="120" y1="0" x2="120" y2="895" />
      <line x1="240" y1="0" x2="240" y2="885" />
      <line x1="342" y1="0" x2="342" y2="895" />
      <line x1="466" y1="0" x2="466" y2="880" />
      <line x1="566" y1="0" x2="566" y2="895" />
      <line x1="648" y1="0" x2="648" y2="885" />
      <line x1="772" y1="0" x2="772" y2="895" />
      <line x1="874" y1="0" x2="874" y2="885" />
      <line x1="996" y1="0" x2="996" y2="890" />
      <line x1="1096" y1="0" x2="1096" y2="895" />
      <line x1="1218" y1="0" x2="1218" y2="885" />
      <line x1="1320" y1="0" x2="1320" y2="895" />
    </g>
  </g>

  <!-- Rising bottom vertical ink striations interlocking with top strokes -->
  <g id="hatch-bot-group" fill="#0A0A0A">
    <rect x="-10" y="180" width="26" height="720" />
    <rect x="14" y="290" width="22" height="610" />
    <rect x="34" y="140" width="24" height="760" />
    <rect x="56" y="250" width="20" height="650" />
    <rect x="74" y="90" width="24" height="810" />
    <rect x="96" y="220" width="20" height="680" />
    <rect x="114" y="130" width="24" height="770" />
    <rect x="136" y="275" width="22" height="625" />
    <rect x="156" y="105" width="22" height="795" />
    <rect x="176" y="235" width="24" height="665" />
    <rect x="198" y="150" width="20" height="750" />
    <rect x="216" y="280" width="26" height="620" />
    <rect x="240" y="110" width="20" height="790" />
    <rect x="258" y="245" width="24" height="655" />
    <rect x="280" y="135" width="22" height="765" />
    <rect x="300" y="260" width="24" height="640" />
    <rect x="322" y="95" width="20" height="805" />
    <rect x="340" y="215" width="24" height="685" />
    <rect x="362" y="145" width="22" height="755" />
    <rect x="382" y="270" width="24" height="630" />
    <rect x="404" y="115" width="22" height="785" />
    <rect x="424" y="240" width="22" height="660" />
    <rect x="444" y="100" width="26" height="800" />
    <rect x="468" y="230" width="20" height="670" />
    <rect x="486" y="155" width="24" height="745" />
    <rect x="508" y="275" width="22" height="625" />
    <rect x="528" y="120" width="22" height="780" />
    <rect x="548" y="235" width="24" height="665" />
    <rect x="570" y="140" width="22" height="760" />
    <rect x="590" y="265" width="24" height="635" />
    <rect x="612" y="95" width="22" height="805" />
    <rect x="632" y="220" width="24" height="680" />
    <rect x="654" y="130" width="20" height="770" />
    <rect x="672" y="255" width="24" height="645" />
    <rect x="694" y="110" width="22" height="790" />
    <rect x="714" y="240" width="24" height="660" />
    <rect x="736" y="145" width="20" height="755" />
    <rect x="754" y="270" width="24" height="630" />
    <rect x="776" y="100" width="22" height="800" />
    <rect x="796" y="225" width="24" height="675" />
    <rect x="818" y="135" width="20" height="765" />
    <rect x="836" y="260" width="26" height="640" />
    <rect x="860" y="115" width="20" height="785" />
    <rect x="878" y="245" width="24" height="655" />
    <rect x="900" y="140" width="22" height="760" />
    <rect x="920" y="275" width="22" height="625" />
    <rect x="940" y="105" width="24" height="795" />
    <rect x="962" y="230" width="22" height="670" />
    <rect x="982" y="150" width="24" height="750" />
    <rect x="1004" y="280" width="22" height="620" />
    <rect x="1024" y="110" width="22" height="790" />
    <rect x="1044" y="240" width="24" height="660" />
    <rect x="1066" y="125" width="22" height="775" />
    <rect x="1086" y="260" width="24" height="640" />
    <rect x="1108" y="95" width="22" height="805" />
    <rect x="1128" y="220" width="22" height="680" />
    <rect x="1148" y="145" width="24" height="755" />
    <rect x="1170" y="270" width="22" height="630" />
    <rect x="1190" y="105" width="24" height="795" />
    <rect x="1212" y="235" width="20" height="665" />
    <rect x="1230" y="140" width="24" height="760" />
    <rect x="1252" y="265" width="22" height="635" />
    <rect x="1272" y="115" width="24" height="785" />
    <rect x="1294" y="240" width="22" height="660" />
    <rect x="1314" y="135" width="24" height="765" />
    <rect x="1336" y="275" width="22" height="625" />
    <rect x="1356" y="100" width="24" height="800" />
    <rect x="1378" y="230" width="22" height="670" />
    <rect x="1398" y="155" width="24" height="745" />
    <rect x="1420" y="180" width="30" height="720" />
  </g>
</svg>
`,qh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <!-- Plane 1: Deep Background Canopy Glow & Distant Twisted Trunks (0.62x) -->
  <g id="foliage-bg-canopy">
    <ellipse cx="720" cy="360" rx="460" ry="270" fill="#1E1914" opacity="0.72" />
    <circle cx="720" cy="340" r="180" fill="#B89643" opacity="0.09" />
    <!-- Vertical shadowed trunk silhouettes in background -->
    <g fill="#0A0A0A" opacity="0.88">
      <path d="M 180 0 L 245 0 C 232 280, 260 610, 295 900 L 155 900 C 175 610, 175 290, 180 0 Z" />
      <path d="M 410 0 L 452 0 C 446 310, 425 600, 440 900 L 380 900 C 392 600, 405 310, 410 0 Z" />
      <path d="M 995 0 L 1045 0 C 1035 310, 1055 610, 1075 900 L 975 900 C 990 610, 995 310, 995 0 Z" />
      <path d="M 1190 0 L 1265 0 C 1255 290, 1285 600, 1300 900 L 1165 900 C 1180 600, 1185 290, 1190 0 Z" />
    </g>
    <!-- Fine pale ink canopy highlights -->
    <path d="M 240 240 Q 720 120 1195 230" fill="none" stroke="#B89643" stroke-width="1.2" stroke-dasharray="14 8" opacity="0.35" />
  </g>

  <!-- Plane 2: Mid-ground Gnarled Botanical Branches (1.0x) -->
  <g id="foliage-mid-branches">
    <path
      d="M -60 110 C 180 155, 360 120, 560 220 C 740 295, 920 165, 1180 190 C 1320 202, 1420 165, 1500 140
         L 1500 -40 L -60 -40 Z"
      fill="#0B0B0B"
      stroke="#2B2620"
      stroke-width="2"
    />
    <!-- Hanging dark vines & thorny tendrils -->
    <g stroke="#0D0D0D" stroke-width="3.5" fill="none" stroke-linecap="round">
      <path d="M 280 145 C 295 270, 265 390, 288 525" />
      <path d="M 355 155 C 332 250, 368 335, 345 430" stroke-width="2.2" />
      <path d="M 1125 175 C 1105 295, 1145 410, 1118 545" />
      <path d="M 1030 185 C 1052 280, 1020 355, 1038 450" stroke-width="2.2" />
    </g>
    <!-- Leaf clusters hanging down -->
    <g fill="#0A0A0A" stroke="#2D2720" stroke-width="1.2">
      <path d="M 225 140 C 205 185, 225 235, 250 265 C 268 230, 275 182, 248 140 Z" />
      <path d="M 300 152 C 288 200, 315 245, 336 272 C 350 232, 346 185, 318 152 Z" />
      <path d="M 1140 182 C 1122 232, 1145 278, 1172 308 C 1185 268, 1185 220, 1162 182 Z" />
      <path d="M 1218 170 C 1200 218, 1218 265, 1244 295 C 1258 258, 1256 208, 1236 170 Z" />
    </g>
  </g>

  <!-- Plane 3a: Outermost Foreground Left Botanical Silhouette (1.35x + outward spread) -->
  <g id="foliage-fg-left" fill="#050505">
    <path d="M -80 -40 L 220 -40 C 175 185, 195 450, 145 710 C 185 770, 220 840, 260 940 L -80 940 Z" />
    <path d="M 165 260 C 265 235, 365 268, 425 322 C 345 310, 252 315, 165 348 Z" stroke="#1E1A16" stroke-width="1.5" />
    <path d="M 145 480 C 255 445, 360 470, 442 532 C 348 520, 245 528, 140 572 Z" stroke="#1E1A16" stroke-width="1.5" />
    <path d="M 155 680 C 265 650, 355 675, 420 738 C 335 724, 248 730, 155 770 Z" stroke="#1E1A16" stroke-width="1.5" />
  </g>

  <!-- Plane 3b: Outermost Foreground Right Botanical Silhouette (1.35x + outward spread) -->
  <g id="foliage-fg-right" fill="#050505">
    <path d="M 1520 -40 L 1220 -40 C 1265 185, 1245 450, 1295 710 C 1255 770, 1220 840, 1180 940 L 1520 940 Z" />
    <path d="M 1275 245 C 1175 220, 1075 255, 1015 308 C 1095 295, 1188 300, 1275 335 Z" stroke="#1E1A16" stroke-width="1.5" />
    <path d="M 1295 465 C 1185 430, 1080 458, 998 520 C 1092 508, 1195 516, 1300 560 Z" stroke="#1E1A16" stroke-width="1.5" />
    <path d="M 1285 675 C 1175 645, 1085 670, 1020 732 C 1105 718, 1192 725, 1285 765 Z" stroke="#1E1A16" stroke-width="1.5" />
  </g>
</svg>
`;function Yh(s){s.innerHTML=`
    <div class="chapter-stage ch3-stage">
      <!-- Pitch Ink Backdrop Revealed Once Striation Curtain Closes -->
      <div class="ch3-dark-canvas"></div>

      <!-- 3-Plane Darkened Botanical Colonnade -->
      <div class="ch3-foliage-layer" style="z-index: var(--z-mid); opacity: 0;">
        <div class="manga-art-slot" data-art-slot="ch3-eden-foliage-layers">
          ${qh}
        </div>
      </div>

      <!-- Mid-Ground Coiled Serpent Raster Woodcut With Elliptical Dark Vignette Mask -->
      <div
        class="ch3-serpent-wrap"
        style="display:grid;place-items:center;opacity:0;"
      >
        <img
          src="/GENESIS/art/ch3-serpent-coil.webp"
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
          src="/GENESIS/art/ch3-serpent-eyes.webp"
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
          ${Ol}
        </div>
      </div>
    </div>
  `;const t=s.querySelector(".ch3-stage"),i=s.querySelector(".ch3-dark-canvas"),e=s.querySelector(".ch3-hatch-curtain"),r=s.querySelectorAll("#hatch-top-group rect, #hatch-top-group line"),n=s.querySelectorAll("#hatch-bot-group rect"),a=s.querySelector(".ch3-foliage-layer"),o=s.querySelector("#foliage-bg-canopy"),l=s.querySelector("#foliage-mid-branches"),c=s.querySelector("#foliage-fg-left"),h=s.querySelector("#foliage-fg-right"),p=s.querySelector(".ch3-serpent-wrap"),f=s.querySelector(".ch3-eye-strip"),u=s.querySelector(".ch3-eyes-img"),g=s.querySelector(".ch3-sfx-hiss"),d=s.querySelector("#ch3-hiss-textpath"),y=Ue("&ldquo;DID GOD ACTUALLY SAY, &lsquo;YOU SHALL NOT EAT OF ANY TREE IN THE GARDEN&rsquo;?&rdquo;",{variant:"dark",className:"ch3-cap-whisper-1"});y.style.top="20vh",y.style.left="var(--gutter)",y.style.opacity="0";const _=Ue("&ldquo;YOU WILL NOT SURELY DIE... <em>YOUR EYES SHALL BE OPENED</em>.&rdquo;",{variant:"dark",className:"ch3-cap-whisper-2"});_.style.bottom="22vh",_.style.right="var(--gutter)",_.style.opacity="0",t.appendChild(y),t.appendChild(_),Y.set(r,{scaleY:.04,transformOrigin:"50% 0%"}),Y.set(n,{scaleY:.04,transformOrigin:"50% 100%"});const w=Y.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.5}});w.to(r,{scaleY:1,stagger:{each:.0014,from:"random"},ease:"power1.in",duration:.16},.02).to(n,{scaleY:1,stagger:{each:.0014,from:"center"},ease:"power1.in",duration:.16},.03).to(i,{opacity:1,duration:.08},.19).to(a,{opacity:1,duration:.08},.2).to(e,{opacity:0,duration:.1},.24),w.fromTo(o,{yPercent:-6,scale:.96},{yPercent:10,scale:1.05,ease:"none",duration:.68},.22).fromTo(l,{scale:1},{scale:1.12,transformOrigin:"50% 30%",ease:"none",duration:.68},.22).fromTo(c,{xPercent:0,yPercent:10,scale:1},{xPercent:-14,yPercent:-16,scale:1.25,transformOrigin:"0% 50%",ease:"none",duration:.68},.22).fromTo(h,{xPercent:0,yPercent:10,scale:1},{xPercent:14,yPercent:-16,scale:1.25,transformOrigin:"100% 50%",ease:"none",duration:.68},.22),w.to(p,{opacity:1,duration:.1},.26).fromTo(p,{xPercent:-4,scale:.96},{xPercent:4,scale:1.04,ease:"sine.inOut",duration:.56},.28),w.to(f,{opacity:1,duration:.06},.48).fromTo(f,{y:"38vh"},{y:"-36vh",ease:"none",duration:.42},.48).fromTo(u,{scale:1.1},{scale:1.2,ease:"none",duration:.36},.5).to(f,{opacity:0,duration:.06},.88),w.to(y,{opacity:1,duration:.08},.6).to(_,{opacity:1,duration:.08},.72),Fe(y,{timeline:w,speed:1.22,position:.58,duration:.4}),Fe(_,{timeline:w,speed:1.3,position:.68,duration:.32}),w.to(g,{opacity:.95,duration:.08},.66).fromTo(d,{attr:{startOffset:"82%"}},{attr:{startOffset:"12%"},ease:"none",duration:.34},.66)}const Wh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <!-- Massive Circular Crimson Backdrop (0.72x) -->
  <g id="ch4-crimson-portal-circle">
    <circle cx="720" cy="432" r="290" fill="url(#crimson-aura)" stroke="#0D0D0D" stroke-width="4" />
    <circle cx="720" cy="432" r="272" fill="none" stroke="#F4F1EA" stroke-width="1.5" stroke-dasharray="14 8" opacity="0.45" />
    <circle cx="720" cy="432" r="244" fill="url(#halftone-dots)" opacity="0.16" />
  </g>

  <!-- Twin Dark Branches & Gnarled Eden Roots Framing the Portal (1.15x) -->
  <g id="ch4-roots-layer">
    <!-- Left gnarled trunk & sweeping upper branch -->
    <path
      d="M -60 920 C 40 760, 185 655, 295 520 C 370 425, 345 305, 455 215 C 515 168, 605 190, 680 265
         L 655 295 C 585 245, 515 245, 472 295 C 402 375, 435 495, 355 610 C 265 740, 155 835, 95 920 Z"
      fill="#0D0D0D"
    />
    <!-- Right gnarled trunk & sweeping upper branch -->
    <path
      d="M 1500 920 C 1400 760, 1255 655, 1145 520 C 1070 425, 1095 305, 985 215 C 925 168, 835 190, 760 265
         L 785 295 C 855 245, 925 245, 968 295 C 1038 375, 1005 495, 1085 610 C 1175 740, 1285 835, 1345 920 Z"
      fill="#0D0D0D"
    />
    <!-- Ascending knotted foreground roots bottom left & right -->
    <path d="M 110 920 C 235 810, 385 745, 545 720 C 415 785, 305 845, 240 920 Z" fill="#0D0D0D" />
    <path d="M 1330 920 C 1205 810, 1055 745, 895 720 C 1025 785, 1135 845, 1200 920 Z" fill="#0D0D0D" />

    <!-- Fine white woodcut bark striations on dark branches -->
    <g stroke="#F4F1EA" stroke-width="1.4" fill="none" opacity="0.45" stroke-linecap="round">
      <path d="M 125 835 C 225 725, 315 625, 385 495" />
      <path d="M 415 355 C 465 265, 545 220, 625 255" />
      <path d="M 1315 835 C 1215 725, 1125 625, 1055 495" />
      <path d="M 1025 355 C 975 265, 895 220, 815 255" />
    </g>

    <!-- Hanging branchlet directly suspending the central fruit -->
    <path d="M 650 130 C 685 185, 712 230, 720 278 C 728 230, 755 185, 790 130 Z" fill="#0D0D0D" />
    <!-- Crisp black leaf silhouettes -->
    <path d="M 720 218 C 675 185, 625 192, 595 225 C 635 238, 682 238, 720 218 Z" fill="#0D0D0D" />
    <path d="M 720 218 C 765 185, 815 192, 845 225 C 805 238, 758 238, 720 218 Z" fill="#0D0D0D" />
  </g>
</svg>
`,oa=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <!-- Razor-Sharp Radial B&W Speed Lines Exploding Outward -->
  <g id="vortex-speed-lines">
    <!-- Dense radial black ink wedges centered at (720, 432) -->
    <g fill="#0D0D0D">
      <polygon points="720,432 692,-40 748,-40" />
      <polygon points="720,432 820,-40 872,-40" />
      <polygon points="720,432 955,-40 1020,-40" />
      <polygon points="720,432 1120,-40 1195,-40" />
      <polygon points="720,432 1320,-40 1440,-40" />
      <polygon points="720,432 1490,75 1490,145" />
      <polygon points="720,432 1490,235 1490,305" />
      <polygon points="720,432 1490,398 1490,466" />
      <polygon points="720,432 1490,565 1490,635" />
      <polygon points="720,432 1490,735 1490,820" />
      <polygon points="720,432 1380,940 1280,940" />
      <polygon points="720,432 1170,940 1095,940" />
      <polygon points="720,432 995,940 935,940" />
      <polygon points="720,432 840,940 785,940" />
      <polygon points="720,432 702,940 650,940" />
      <polygon points="720,432 565,940 505,940" />
      <polygon points="720,432 415,940 335,940" />
      <polygon points="720,432 235,940 145,940" />
      <polygon points="720,432 -50,830 -50,745" />
      <polygon points="720,432 -50,645 -50,575" />
      <polygon points="720,432 -50,475 -50,405" />
      <polygon points="720,432 -50,315 -50,245" />
      <polygon points="720,432 -50,150 -50,75" />
      <polygon points="720,432 120,-40 215,-40" />
      <polygon points="720,432 325,-40 405,-40" />
      <polygon points="720,432 515,-40 578,-40" />
    </g>
    <!-- Crisp white counter-wedges for high-velocity impact flash -->
    <g fill="#FFFFFF">
      <polygon points="720,432 764,-20 798,-20" />
      <polygon points="720,432 1045,-20 1090,-20" />
      <polygon points="720,432 1470,175 1470,210" />
      <polygon points="720,432 1470,492 1470,535" />
      <polygon points="720,432 1235,920 1195,920" />
      <polygon points="720,432 618,920 582,920" />
      <polygon points="720,432 -30,520 -30,490" />
      <polygon points="720,432 250,-20 295,-20" />
    </g>
  </g>

  <!-- Centered Jagged White Core Impact Burst -->
  <g id="vortex-white-core">
    <polygon
      points="720,215 765,325 885,250 835,365 985,365 865,432 995,505 840,495 895,620 765,535 720,665 675,535 545,620 600,495 445,505 575,432 455,365 605,365 555,250 675,325"
      fill="#FFFFFF"
      stroke="#0D0D0D"
      stroke-width="4"
      stroke-linejoin="miter"
    />
  </g>

  <!-- Diagonal 18deg Slash Seam & Exploding Crimson Juice Streak -->
  <g id="slash-seam">
    <line x1="-20" y1="690" x2="1460" y2="210" stroke="#FFFFFF" stroke-width="14" />
    <line x1="-20" y1="690" x2="1460" y2="210" stroke="#C90D12" stroke-width="6" />
    <path
      d="M 410 550 C 560 495, 720 432, 990 362 C 885 408, 765 444, 595 498 Z"
      fill="#C90D12"
      stroke="#0D0D0D"
      stroke-width="2"
    />
  </g>

  <!-- Flying Crimson Splatter Droplets on Fast Parallax Vectors -->
  <g id="vortex-crimson-splatter" fill="#C90D12" stroke="#0D0D0D" stroke-width="1.8">
    <path d="M 520 355 C 465 315, 425 270, 395 245 C 435 280, 472 325, 495 365 Z" />
    <path d="M 935 340 C 995 290, 1055 245, 1110 215 C 1060 255, 1005 305, 955 352 Z" />
    <path d="M 480 515 C 405 555, 335 605, 280 650 C 345 612, 415 568, 498 532 Z" />
    <path d="M 945 505 C 1020 550, 1095 605, 1160 660 C 1090 618, 1015 568, 932 522 Z" />
    <circle cx="365" cy="235" r="14" />
    <circle cx="1135" cy="205" r="16" />
    <circle cx="255" cy="672" r="12" />
    <circle cx="1185" cy="678" r="15" />
    <circle cx="620" cy="195" r="9" />
    <circle cx="835" cy="655" r="11" />
  </g>
</svg>
`;function Uh({label:s="HOLD TO BITE",hint:t="PRESS & HOLD · OR SCROLL",holdDurationMs:i=1150,onProgress:e=()=>{},onComplete:r=()=>{}}={}){const a=2*Math.PI*30,o=document.createElement("div");o.className="hold-reticle";const l=s.split(" "),c=l.length>=3?`${l[0]}<br>${l.slice(1).join(" ")}`:s;o.innerHTML=`
    <button type="button" class="hold-reticle-btn" aria-label="${s}">
      <svg class="hold-reticle-ring" viewBox="0 0 66 66" aria-hidden="true">
        <circle class="hold-reticle-track" cx="33" cy="33" r="30" />
        <circle
          class="hold-reticle-progress"
          cx="33"
          cy="33"
          r="30"
          stroke-dasharray="${a}"
          stroke-dashoffset="${a}"
        />
      </svg>
      <span class="hold-reticle-inner">${c}</span>
    </button>
    <span class="hold-reticle-hint">${t}</span>
  `;const h=o.querySelector(".hold-reticle-btn"),p=o.querySelector(".hold-reticle-progress"),f=o.querySelector(".hold-reticle-hint");let u=0,g=0,d=!1,y=!1,_=!1,w=null,k=0;const v=()=>{const b=Math.max(u,g),L=a*(1-b);p.setAttribute("stroke-dashoffset",L.toFixed(2)),e(b),b>=1&&!_&&(_=!0,d=!1,h.classList.remove("is-holding"),h.classList.add("is-complete"),f&&(f.textContent="BITTEN"),r())},T=b=>{k||(k=b);const L=b-k;k=b,d&&!_?(u=Math.min(1,u+L/i),v()):!d&&!_&&u>0&&(u=Math.max(0,u-L/(i*.65)),v()),(d||u>0)&&!_?w=requestAnimationFrame(T):(w=null,k=0)},M=()=>{_||(d=!0,h.classList.add("is-holding"),w||(k=0,w=requestAnimationFrame(T)))},x=()=>{d&&(d=!1,h.classList.remove("is-holding"),!_&&u>0&&!w&&(k=0,w=requestAnimationFrame(T)))};h.addEventListener("pointerdown",b=>{b.preventDefault(),h.setPointerCapture?.(b.pointerId),M()}),h.addEventListener("pointerup",x),h.addEventListener("pointercancel",x),h.addEventListener("pointerleave",x);const E=b=>{if(!(!y||_)&&b.code==="Space"&&!b.repeat){const L=document.activeElement?.tagName;if(L==="INPUT"||L==="TEXTAREA")return;b.preventDefault(),M()}},S=b=>{b.code==="Space"&&x()};return window.addEventListener("keydown",E),window.addEventListener("keyup",S),{element:o,setActive(b){y=b,b||x()},setScrollProgress(b){g=Y.utils.clamp(0,1,b),_||v()},isDone(){return _},reset(){_=!1,d=!1,u=0,g=0,w&&(cancelAnimationFrame(w),w=null),h.classList.remove("is-holding","is-complete"),f&&(f.textContent=t),p.setAttribute("stroke-dashoffset",a.toFixed(2)),e(0)},destroy(){w&&cancelAnimationFrame(w),window.removeEventListener("keydown",E),window.removeEventListener("keyup",S)}}}const vs=new Map;async function aa(s,t=220,i={}){const e=Math.min(t,220),r=`${s}::${e}`;if(vs.has(r))return vs.get(r);const n=(async()=>{try{const a=await Gh(s),o=a.naturalWidth||a.width,l=a.naturalHeight||a.height;if(!o||!l)return s;const c=document.createElement("canvas");c.width=o,c.height=l;const h=c.getContext("2d",{willReadFrequently:!0});if(!h)return s;h.drawImage(a,0,0,o,l);const p=h.getImageData(0,0,o,l),f=p.data,u=o*l,g=new Uint8Array(u),d=new Int32Array(u);let y=0,_=0;const w=i.skipSeed!==void 0?i.skipSeed:s.includes("ch4-hand-reach")?(S,b,L,D)=>S>=L*.93&&b<=D*.33:null,k=S=>{const b=S*4;return Math.min(f[b],f[b+1],f[b+2])>=e},v=(S,b)=>{if(w&&w(S,b,o,l))return;const L=b*o+S;g[L]||k(L)&&(g[L]=1,d[_++]=L)};for(let S=0;S<o;S++)v(S,0),v(S,l-1);for(let S=1;S<l-1;S++)v(0,S),v(o-1,S);for(;y<_;){const S=d[y++],b=S*4;f[b+3]=0;const L=S%o,D=(S-L)/o;if(L>0){const P=S-1;!g[P]&&k(P)&&(g[P]=1,d[_++]=P)}if(L<o-1){const P=S+1;!g[P]&&k(P)&&(g[P]=1,d[_++]=P)}if(D>0){const P=S-o;!g[P]&&k(P)&&(g[P]=1,d[_++]=P)}if(D<l-1){const P=S+o;!g[P]&&k(P)&&(g[P]=1,d[_++]=P)}}const T=175,M=e,x=new Uint8Array(u);for(let S=1;S<l-1;S++){const b=S*o;for(let L=1;L<o-1;L++){const D=b+L;if(g[D]||!(g[D-1]||g[D+1]||g[D-o]||g[D+o]||g[D-o-1]||g[D-o+1]||g[D+o-1]||g[D+o+1]))continue;const R=D*4,F=f[R],I=f[R+1],B=f[R+2],q=Math.min(F,I,B),J=.299*F+.587*I+.114*B;if(q>=T){const m=Math.max(0,Math.min(1,(M-q)/(M-T)));f[R+3]=Math.round(f[R+3]*m),x[D]=1}J>150&&(f[R+3]=Math.round(f[R+3]*.4),f[R]=Math.round(13+(F-13)*.35),f[R+1]=Math.round(13+(I-13)*.35),f[R+2]=Math.round(13+(B-13)*.35),x[D]=1)}}for(let S=1;S<l-1;S++){const b=S*o;for(let L=1;L<o-1;L++){const D=b+L;if(!(g[D]||x[D])&&(x[D-1]||x[D+1]||x[D-o]||x[D+o])){const P=D*4,R=f[P],F=f[P+1],I=f[P+2];.299*R+.587*F+.114*I>150&&(f[P+3]=Math.round(f[P+3]*.4),f[P]=Math.round(13+(R-13)*.42),f[P+1]=Math.round(13+(F-13)*.42),f[P+2]=Math.round(13+(I-13)*.42))}}}return h.putImageData(p,0,0),await new Promise(S=>{c.toBlob(b=>{S(b?URL.createObjectURL(b):c.toDataURL("image/png"))},"image/png")})}catch{return s}})();return vs.set(r,n),n}function Gh(s){return new Promise((t,i)=>{const e=new Image;try{new URL(s,window.location.href).origin!==window.location.origin&&(e.crossOrigin="anonymous")}catch{}e.onload=()=>t(e),e.onerror=i,e.src=s})}function $h(s,{intensity:t=6,durationMs:i=140,horizontalOnly:e=!1}={}){if(!s)return;const r=6,n=i/1e3/r,a=Y.timeline();for(let o=0;o<r-1;o++){const l=1-o/r,c=t*l,h=(o%2===0?1:-1)*c,p=e?0:(o%3===0?-1:1)*c*.65;a.to(s,{x:h,y:p,duration:n,ease:"none"})}return a.to(s,{x:0,y:0,duration:n,ease:"power2.out"}),a}function Al(s,{startScale:t=2.4,rotation:i=-8,ease:e="back.out(1.7)",duration:r=.34,shakeTarget:n=null,shakeIntensity:a=6,shakeDurationMs:o=140,horizontalOnly:l=!1}={}){if(!s)return;Y.killTweensOf(s);const c=Y.timeline();return c.fromTo(s,{opacity:0,scale:t,rotation:i-6},{opacity:1,scale:1,rotation:i,duration:r,ease:e}),n&&$h(n,{intensity:a,durationMs:o,horizontalOnly:l}),c}function la(s,t){const e=new DOMParser().parseFromString(s,"image/svg+xml");return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${t.map(n=>e.getElementById(n)?.outerHTML||"").join(`
`)}</svg>`}function Vh(s){const t=la(oa,["vortex-speed-lines","vortex-white-core","vortex-crimson-splatter"]),i=la(oa,["slash-seam"]);s.innerHTML=`
    <div class="ch4-stage" id="ch4-pin-stage">
      <!-- Beat 1: Red-Portal Dolly Zoom (Trees + Crimson Circle) -->
      <div class="ch4-portal-wrap" style="position:absolute;inset:0;z-index:var(--z-bg);pointer-events:none;will-change:transform,opacity;">
        <div class="manga-art-slot" data-art-slot="ch4-tree-portal">
          ${Wh}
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
          src="/GENESIS/art/ch4-hand-reach.webp"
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
          ${t}
        </div>
        <div
          class="ch4-bitten-core-wrap"
          style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;"
        >
          <img
            src="/GENESIS/art/ch4-bitten-core.webp"
            alt="Bitten apple core"
            class="ch4-bitten-core-img"
            loading="lazy"
            decoding="async"
            style="width:clamp(165px, 21vw, 275px);height:clamp(165px, 21vw, 275px);object-fit:contain;mix-blend-mode:multiply;display:block;transform:translateY(-2%);"
          />
        </div>
        <div class="manga-art-slot" data-art-slot="ch4-impact-slash-seam" style="position:absolute;inset:0;">
          ${i}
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
          src="/GENESIS/art/ch4-apple.webp"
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
          src="/GENESIS/art/ch4-shocked-eyes.webp"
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
  `;const e=s.querySelector("#ch4-pin-stage"),r=s.querySelector(".ch4-portal-wrap"),n=s.querySelector("#ch4-roots-layer"),a=s.querySelector("#ch4-crimson-portal-circle"),o=s.querySelector(".ch4-crimson-backdrop"),l=s.querySelector(".ch4-apple-vignette"),c=s.querySelector(".ch4-shutter-gutter"),h=s.querySelector(".ch4-hand-wrap"),p=s.querySelector(".ch4-hand-img"),f=s.querySelector(".ch4-apple-slot"),u=s.querySelector(".ch4-apple-img"),g=s.querySelector(".ch4-slash-half-top"),d=s.querySelector(".ch4-slash-half-bot"),y=s.querySelector(".ch4-vortex-layer"),_=s.querySelector("#vortex-crimson-splatter"),w=s.querySelector(".ch4-shocked-pip"),k=s.querySelector(".ch4-sfx-crunch"),v=s.querySelector(".ch4-reticle-anchor");let T=!1;const M=()=>{T||(T=!0,aa("/GENESIS/art/ch4-apple.webp",220).then(F=>{u.src=F,u.style.visibility="visible"}),aa("/GENESIS/art/ch4-hand-reach.webp",220).then(F=>{p.src=F,p.style.visibility="visible"}))};if(typeof IntersectionObserver<"u"){const F=new IntersectionObserver(I=>{I.some(B=>B.isIntersecting)&&(M(),F.disconnect())},{rootMargin:"150% 0px"});F.observe(s)}else M();const x=Ue("SO WHEN THE WOMAN SAW THAT THE TREE WAS GOOD FOR FOOD, AND A DELIGHT TO THE EYES...",{className:"ch4-cap-tempt"});x.style.top="22vh",x.style.left="var(--gutter)",x.style.opacity="0";const E=Ue("...SHE TOOK OF ITS FRUIT AND ATE, AND SHE ALSO GAVE SOME TO HER HUSBAND.",{className:"ch4-cap-bite"});E.style.bottom="14vh",E.style.left="var(--gutter)",E.style.opacity="0",e.appendChild(x),e.appendChild(E),Y.set(f,{yPercent:-50});let S=!1,b=null;const L=(F="scroll")=>{S||(S=!0,b=F,h.style.visibility="hidden",x.style.visibility="hidden",l.style.visibility="hidden",Y.to(f,{autoAlpha:0,duration:.05,overwrite:"auto"}),Y.to(v,{autoAlpha:0,duration:.05,overwrite:"auto",onComplete:()=>{v.style.pointerEvents="none"}}),v.style.pointerEvents="none",Y.fromTo([g,d],{opacity:0},{opacity:1,duration:.08}),Y.fromTo(g,{x:0,y:0},{x:-12,y:-14,duration:.22,ease:"expo.out"}),Y.fromTo(d,{x:0,y:0},{x:12,y:14,duration:.22,ease:"expo.out"}),Y.fromTo(y,{opacity:0,scale:.75,transformOrigin:"50% 48%"},{opacity:1,scale:1.32,duration:.42,ease:"expo.out"}),Y.fromTo(_,{scale:.65,transformOrigin:"50% 48%"},{scale:1.24,duration:.48,ease:"expo.out"}),Y.fromTo(w,{opacity:0,scale:.86,yPercent:12},{opacity:1,scale:1,yPercent:0,duration:.24,ease:"power3.out"}),Al(k,{startScale:2.4,rotation:-8,ease:"back.out(1.7)",duration:.34,shakeTarget:e,shakeIntensity:6,shakeDurationMs:140}))},D=()=>{S&&(S=!1,b=null,h.style.visibility="visible",x.style.visibility="visible",l.style.visibility="visible",Y.killTweensOf([g,d,y,_,w,k,f,p,v]),Y.set(f,{autoAlpha:1,x:0,yPercent:-50,rotation:0,scale:1}),Y.set(p,{x:0,rotation:0,scale:1}),Y.set([g,d],{opacity:0,x:0,y:0}),Y.set(y,{opacity:0,scale:.75}),Y.set(_,{scale:1}),Y.set(w,{opacity:0}),Y.set(k,{opacity:0}))},P=Uh({label:"HOLD TO BITE",hint:"HOLD BUTTON · SPACE · OR SCROLL",holdDurationMs:1050,onProgress:F=>{if(S)return;const I=F>.08?Math.sin(F*48)*2.5*F:0;Y.set(f,{rotation:-14*F,x:I}),Y.set(p,{x:`${(-1.6*F).toFixed(2)}vw`,rotation:-2*F,scale:1+.03*F,transformOrigin:"85% 50%"})},onComplete:()=>{L(P.isDone()?"hold":"scroll")}});v.appendChild(P.element);const R=Y.timeline({scrollTrigger:{trigger:e,start:"top top",end:"+=380%",pin:!0,pinSpacing:!0,scrub:.55,onToggle:F=>{P.setActive(F.isActive&&!S)},onUpdate:F=>{const I=F.progress;if(I>=.34&&I<.61&&!S?(Y.set(v,{autoAlpha:1,pointerEvents:"auto"}),P.setActive(!0)):(Y.set(v,{autoAlpha:0,pointerEvents:"none"}),P.setActive(!1)),I>=.38&&!S){const m=(I-.38)/.22999999999999998;m>=1&&L("scroll"),P.setScrollProgress(m)}else I<.38&&!S&&P.setScrollProgress(0);const q=b==="scroll"&&I<.54,J=b==="hold"&&I<.32;S&&(q||J)&&(D(),P.reset())}}});R.fromTo(r,{scale:1,transformOrigin:"50% 48%"},{scale:2.2,ease:"power1.inOut",duration:.25},0).fromTo(n,{yPercent:6},{yPercent:-10,ease:"none",duration:.25},0).fromTo(a,{scale:.92,transformOrigin:"50% 48%"},{scale:1.08,ease:"none",duration:.25},0).fromTo(f,{scale:.86},{scale:1.08,ease:"power1.inOut",duration:.25},0),R.fromTo(c,{y:"-20vh"},{y:"115vh",ease:"none",duration:.14},.23).to(o,{opacity:1,duration:.05},.28).to(l,{opacity:1,duration:.06},.29).to(r,{opacity:0,duration:.05},.29),R.to(h,{opacity:1,duration:.05},.3).fromTo(h,{x:"10vw"},{x:"-4vw",ease:"power2.out",duration:.26},.3).to(x,{opacity:1,duration:.06},.32),Fe(x,{timeline:R,speed:1.22,position:.3,duration:.28}),R.to(x,{opacity:0,duration:.06},.58).to(h,{opacity:0,x:"12vw",duration:.07},.6),R.to(E,{opacity:1,duration:.08},.66).to(_,{yPercent:-12,ease:"none",duration:.32},.66),Fe(E,{timeline:R,speed:1.28,position:.66,duration:.34})}const Xh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice">
  <!-- Five Soft Luminous White Divine Light Shafts (no dark strokes or wireframe lines) -->
  <g id="god-ray-1" style="transform-origin: 720px -90px;">
    <polygon points="720,-90 100,940 310,940" fill="rgba(255, 255, 255, 0.55)" stroke="none" />
  </g>

  <g id="god-ray-2" style="transform-origin: 720px -90px;">
    <polygon points="720,-90 350,940 550,940" fill="rgba(255, 255, 255, 0.55)" stroke="none" />
  </g>

  <g id="god-ray-3" style="transform-origin: 720px -90px;">
    <polygon points="720,-90 580,940 860,940" fill="rgba(255, 255, 255, 0.55)" stroke="none" />
  </g>

  <g id="god-ray-4" style="transform-origin: 720px -90px;">
    <polygon points="720,-90 890,940 1090,940" fill="rgba(255, 255, 255, 0.55)" stroke="none" />
  </g>

  <g id="god-ray-5" style="transform-origin: 720px -90px;">
    <polygon points="720,-90 1130,940 1340,940" fill="rgba(255, 255, 255, 0.55)" stroke="none" />
  </g>

  <!-- Soft Overhead Radiant Flare -->
  <ellipse cx="720" cy="10" rx="520" ry="140" fill="rgba(255, 255, 255, 0.72)" />
</svg>
`;function Zh(s){s.innerHTML=`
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
          src="/GENESIS/art/ch5-hiding-figures.webp"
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
          ${Xh}
        </div>
      </div>

      <!-- High-Key Light Exposure Reveal Vignette (Dark Ink Periphery Expanding to Pure White) -->
      <div class="ch5-exposure-vignette"></div>

      <!-- Terrified Eyes Horizontal B&W Letterbox Cut-In (1.45x) -->
      <div class="eye-strip-panel ch5-eye-strip" style="left: 0; right: 0; margin: 0 auto; top: 40vh; width: 54vw; height: 20vh; border-color: #0A0A0A; outline-color: #FFFFFF; opacity: 0;">
        <img
          src="/GENESIS/art/ch5-terrified-eyes.webp"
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
  `;const t=s.querySelector(".ch5-bloom-flash"),i=s.querySelector(".ch5-exposure-vignette"),e=s.querySelector(".ch5-rays-wrap"),r=[1,2,3,4,5].map(d=>s.querySelector(`#god-ray-${d}`)).filter(Boolean),n=s.querySelector(".ch5-figures-wrap"),a=s.querySelector(".ch5-hiding-img"),o=s.querySelector(".ch5-eye-strip"),l=s.querySelector(".ch5-echo-primary"),c=s.querySelector(".ch5-echo-wave-1"),h=s.querySelector(".ch5-echo-wave-2"),p=s.querySelector(".ch5-fear-caption"),f=Y.to(a,{x:1.2,duration:.08,repeat:-1,yoyo:!0,ease:"none"}),u=Y.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.55,onUpdate:d=>{const y=d.progress,_=y>.25&&y<.85?1+(y-.25)*1.4:.7;f.timeScale(_)}}});u.fromTo(t,{opacity:0},{opacity:.92,duration:.08,ease:"power2.out"},0).to(t,{opacity:.14,duration:.16,ease:"power2.inOut"},.08).fromTo(i,{scale:1,opacity:1,transformOrigin:"50% 45%"},{scale:1.85,opacity:0,ease:"power2.out",duration:.45},.04).to(e,{opacity:1,duration:.08},.05).fromTo(e,{yPercent:-6},{yPercent:10,ease:"none",duration:.85},.05);const g=[-22,-11,0,11,22];r.forEach((d,y)=>{u.fromTo(d,{scaleY:.2,opacity:.35,rotation:g[y]*.45},{scaleY:1.35,opacity:1,rotation:g[y],ease:"power1.out",duration:.42},.04+y*.02)}),u.fromTo(n,{scale:.96,transformOrigin:"50% 65%"},{scale:1.06,ease:"none",duration:.8},.1),u.to(o,{opacity:1,duration:.06},.4).fromTo(o,{y:"34vh",scale:.96},{y:"-38vh",scale:1.04,ease:"none",duration:.32},.4).to(o,{opacity:0,duration:.06},.7),u.to(l,{opacity:1,duration:.06},.66).fromTo(l,{yPercent:-35,scale:1.36,letterSpacing:"0.20em"},{yPercent:0,scale:1,letterSpacing:"0.04em",ease:"power3.out",duration:.28},.66),u.fromTo(c,{opacity:.45,yPercent:-18,scale:1},{opacity:.08,yPercent:-44,scale:1.24,ease:"none",duration:.3},.68).fromTo(h,{opacity:.45,yPercent:10,scale:1},{opacity:.08,yPercent:40,scale:1.24,ease:"none",duration:.3},.68),u.to(p,{opacity:1,duration:.08},.72),Fe(p,{timeline:u,speed:1.25,position:.7,duration:.3})}const jh=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <rect width="1440" height="900" fill="#070707" />

  <!-- Left Shattering Eden Pillar & Tilted Manga Panel Frame (rotates -11deg) -->
  <g id="fracture-left" style="transform-origin: 360px 680px;">
    <polygon
      points="95,120 635,140 605,780 65,750"
      fill="#CFCBC2"
      stroke="#070707"
      stroke-width="6"
    />
    <polygon points="95,120 635,140 605,780 65,750" fill="url(#hatch-cross)" opacity="0.32" />
    <!-- Broken classical Eden pillar inside left frame -->
    <path
      d="M 215 760 L 235 280 L 205 255 L 430 268 L 415 305 L 465 340 L 425 465 L 445 765 Z"
      fill="#0D0D0D"
      stroke="#F2EFE9"
      stroke-width="2"
    />
    <!-- Pillar fluting lines -->
    <g stroke="#CFCBC2" stroke-width="1.6" opacity="0.55">
      <line x1="275" y1="280" x2="262" y2="755" />
      <line x1="330" y1="282" x2="322" y2="758" />
      <line x1="382" y1="295" x2="376" y2="760" />
    </g>
    <!-- Flying stone chips -->
    <polygon points="485,240 530,225 512,272" fill="#0D0D0D" />
    <polygon points="518,315 568,302 548,348" fill="#A30B10" />
  </g>

  <!-- Right Shattering Eden Pillar & Tilted Manga Panel Frame (rotates +13deg) -->
  <g id="fracture-right" style="transform-origin: 1080px 680px;">
    <polygon
      points="805,140 1345,120 1375,750 835,780"
      fill="#CFCBC2"
      stroke="#070707"
      stroke-width="6"
    />
    <polygon points="805,140 1345,120 1375,750 835,780" fill="url(#hatch-vertical)" opacity="0.38" />
    <!-- Shattered right Eden gate pillar -->
    <path
      d="M 975 765 L 995 435 L 965 375 L 1030 295 L 995 255 L 1225 250 L 1210 295 L 1225 760 Z"
      fill="#0D0D0D"
      stroke="#F2EFE9"
      stroke-width="2"
    />
    <g stroke="#CFCBC2" stroke-width="1.6" opacity="0.55">
      <line x1="1055" y1="275" x2="1050" y2="762" />
      <line x1="1115" y1="270" x2="1112" y2="760" />
      <line x1="1175" y1="268" x2="1174" y2="758" />
    </g>
    <polygon points="895,255 948,238 928,288" fill="#A30B10" />
    <polygon points="865,338 912,322 895,368" fill="#0D0D0D" />
  </g>

  <!-- Central Jagged Fracture Crack Lightning Lines (strokeDashoffset scrubbed) -->
  <g id="panel-crack-path" fill="none" stroke-linecap="square" stroke-linejoin="miter">
    <path
      d="M 720 40 L 685 175 L 748 255 L 672 390 L 758 495 L 664 620 L 732 745 L 690 885"
      stroke="#F2EFE9"
      stroke-width="7"
    />
    <path
      d="M 720 40 L 685 175 L 748 255 L 672 390 L 758 495 L 664 620 L 732 745 L 690 885"
      stroke="#A30B10"
      stroke-width="2.5"
    />
    <!-- Branching lateral fracture cracks breaking across left & right panels -->
    <path
      d="M 672 390 L 545 342 L 420 398 L 285 352 L 155 412"
      stroke="#070707"
      stroke-width="4.5"
    />
    <path
      d="M 758 495 L 892 442 L 1035 492 L 1165 445 L 1315 510"
      stroke="#070707"
      stroke-width="4.5"
    />
    <path
      d="M 748 255 L 885 215 L 1015 268"
      stroke="#A30B10"
      stroke-width="3"
    />
    <path
      d="M 664 620 L 515 662 L 365 618"
      stroke="#A30B10"
      stroke-width="3"
    />
  </g>
</svg>
`,ws=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
  <!-- Background Ash Splinters (0.82x, z-index 5 — BEHIND title) -->
  <g id="debris-bg" fill="#1C1917" stroke="#CFCBC2" stroke-width="1">
    <polygon points="180,140 212,126 196,172" />
    <polygon points="410,95 446,112 422,148" />
    <polygon points="645,165 676,152 662,196" />
    <polygon points="890,115 925,134 898,172" />
    <polygon points="1160,155 1198,142 1180,192" />
    <polygon points="295,695 332,680 315,728" />
    <polygon points="565,745 598,732 582,780" />
    <polygon points="875,715 912,700 895,748" />
    <polygon points="1220,665 1256,650 1238,702" />
    <path d="M 350 380 L 385 352 M 1040 420 L 1085 395 M 740 265 L 775 238" stroke="#A30B10" stroke-width="2" />
  </g>

  <!-- Midground Jagged Stone Fragments (1.18x, z-index 10 — CROSSING THROUGH LETTERS) -->
  <g id="debris-mid" fill="#0D0D0D" stroke="#F2EFE9" stroke-width="1.8">
    <polygon points="120,310 198,275 224,352 146,388" />
    <polygon points="475,245 548,218 575,286 502,312" />
    <polygon points="835,280 912,248 935,318 855,342" />
    <polygon points="1215,295 1295,265 1318,342 1232,368" />
    <polygon points="245,565 322,538 345,608 265,632" />
    <polygon points="675,585 752,555 774,625 692,648" />
    <polygon points="1035,545 1118,518 1138,595 1054,618" />
    <!-- Woodcut hatching inside mid stone shards -->
    <polygon points="475,245 548,218 575,286 502,312" fill="url(#hatch-vertical-light)" opacity="0.35" stroke="none" />
    <polygon points="1035,545 1118,518 1138,595 1054,618" fill="url(#hatch-vertical-light)" opacity="0.35" stroke="none" />
  </g>

  <!-- Foreground Large Ink Boulders & Thorns (1.65x, z-index 25 — DIRECTLY IN FRONT OF TITLE) -->
  <g id="debris-fg" fill="#070707" stroke="#A30B10" stroke-width="2.4">
    <!-- Left sweeping foreground boulder + thorn -->
    <path d="M -30 470 L 145 385 L 225 465 L 185 595 L 25 635 L -40 545 Z" />
    <!-- Central upper-right jagged rock & thorn passing directly over "THE FALL" -->
    <path d="M 885 110 L 1015 65 L 1068 158 L 985 235 L 875 198 Z" />
    <!-- Lower center splintered thorn boulder -->
    <path d="M 520 670 L 655 612 L 735 695 L 665 812 L 505 785 Z" />
    <!-- Right edge colossal ink shard -->
    <path d="M 1245 455 L 1470 390 L 1485 595 L 1315 655 L 1225 565 Z" />
    <!-- Sharp crimson-tipped thorns protruding from foreground boulders -->
    <path d="M 185 430 L 295 375 L 215 475 M 995 195 L 1115 245 L 965 225 M 685 655 L 805 602 L 718 708" fill="#070707" stroke="#F2EFE9" stroke-width="1.6" />
  </g>
</svg>
`;function xs(s,t){const r=new DOMParser().parseFromString(s,"image/svg+xml").getElementById(t);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">${r?r.outerHTML:""}</svg>`}function Kh(s){const t=xs(ws,"debris-bg"),i=xs(ws,"debris-mid"),e=xs(ws,"debris-fg");s.innerHTML=`
    <div class="chapter-stage ch6-stage">
      <!-- Beat 1: Fractured Panel Borders & Shattering Eden Pillars -->
      <div class="ch6-fracture-wrap" style="position:absolute;inset:0;z-index:var(--z-mid);pointer-events:none;opacity:0;">
        <div class="manga-art-slot" data-art-slot="ch6-fractured-panels">
          ${jh}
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
              src="/GENESIS/art/ch6-curse-serpent.webp"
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
              src="/GENESIS/art/ch6-curse-eve.webp"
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
              src="/GENESIS/art/ch6-curse-adam.webp"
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
        <div class="manga-art-slot" data-art-slot="ch6-debris-bg">${t}</div>
      </div>

      <div class="ch6-fall-title-wrap" style="opacity:0;">
        <h2 class="display-woodcut ch6-fall-title">THE FALL</h2>
        <p class="display-subtitle ch6-fall-subtitle">CAST OUT OF EDEN</p>
      </div>

      <div class="ch6-debris-layer--mid" style="position:absolute;inset:-8%;z-index:10;pointer-events:none;opacity:0;will-change:transform;">
        <div class="manga-art-slot" data-art-slot="ch6-debris-mid">${i}</div>
      </div>

      <div class="ch6-debris-layer--fg" style="position:absolute;inset:-10%;z-index:25;pointer-events:none;opacity:0;will-change:transform;">
        <div class="manga-art-slot" data-art-slot="ch6-debris-fg">${e}</div>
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
            src="/GENESIS/art/ch6-exile-figures.webp"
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
          ${Ol}
        </div>
      </div>

      <!-- Tightening Ink Vignette & Heavy Encroaching Letterbox Bars -->
      <div class="ch6-vignette"></div>
      <div class="ch6-letterbox-top"></div>
      <div class="ch6-letterbox-bot"></div>
    </div>
  `;const r=s.querySelector(".ch6-stage"),n=s.querySelector(".ch6-vignette"),a=s.querySelector(".ch6-letterbox-top"),o=s.querySelector(".ch6-letterbox-bot"),l=s.querySelector(".ch6-collapse-curtain"),c=l.querySelectorAll("#hatch-top-group rect, #hatch-top-group line"),h=l.querySelectorAll("#hatch-bot-group rect"),p=s.querySelector(".ch6-fracture-wrap"),f=s.querySelector("#fracture-left"),u=s.querySelector("#fracture-right"),g=Array.from(s.querySelectorAll("#panel-crack-path path")),d=s.querySelector(".ch6-sfx-crack"),y=s.querySelector(".ch6-triptych-wrap"),_=s.querySelector(".ch6-fall-backdrop"),w=s.querySelector(".ch6-fall-title-wrap"),k=s.querySelector(".ch6-debris-layer--bg"),v=s.querySelector(".ch6-debris-layer--mid"),T=s.querySelector(".ch6-debris-layer--fg"),M=s.querySelector(".ch6-exile-frame"),x=s.querySelector(".ch6-exile-img"),E=s.querySelector(".ch6-exile-cta"),S=s.querySelector(".ch6-return-btn"),b=Ue("UPON YOUR BELLY YOU SHALL GO.",{variant:"dark",className:"ch6-cap-serpent"});b.style.bottom="13vh",b.style.left="7vw",b.style.opacity="0";const L=Ue("IN PAIN YOU SHALL BRING FORTH CHILDREN.",{variant:"dark",className:"ch6-cap-eve"});L.style.top="13vh",L.style.left="38vw",L.style.opacity="0";const D=Ue("CURSED IS THE GROUND BECAUSE OF YOU.",{variant:"dark",className:"ch6-cap-adam"});D.style.bottom="13vh",D.style.right="7vw",D.style.opacity="0";const P=Ue("HE DROVE OUT THE MAN.",{variant:"dark",className:"ch6-cap-exile"});P.style.bottom="13vh",P.style.left="7vw",P.style.opacity="0",r.appendChild(b),r.appendChild(L),r.appendChild(D),r.appendChild(P),g.forEach(B=>{const q=B.getTotalLength();Y.set(B,{strokeDasharray:q,strokeDashoffset:q})}),Y.set(c,{scaleY:0,transformOrigin:"50% 0%"}),Y.set(h,{scaleY:0,transformOrigin:"50% 100%"}),S.addEventListener("click",()=>{Hn({lerp:.075,wheelMultiplier:.9}),Us(0,{duration:1.9})});const R=document.getElementById("halftone-curse");R&&G.create({trigger:s,start:"24% top",end:"58% bottom",scrub:.4,onUpdate:B=>{const q=15+B.progress*52,J=1+B.progress*.4;R.setAttribute("patternTransform",`rotate(${q.toFixed(2)}) scale(${J.toFixed(3)})`)}});let F=!1;const I=Y.timeline({scrollTrigger:{trigger:s,start:"top top",end:"bottom bottom",scrub:.6,onUpdate:B=>{const q=B.progress;q>=.13&&q<.21?F||(F=!0,Y.set(d,{autoAlpha:1}),Al(d,{startScale:1.8,rotation:-5,ease:"back.out(1.6)",duration:.3,shakeTarget:r,shakeIntensity:5,shakeDurationMs:100,horizontalOnly:!0})):(F&&(F=!1,Y.killTweensOf(d)),Y.set(d,{autoAlpha:0})),E.style.pointerEvents=q>=.84?"auto":"none"}}});I.fromTo(n,{"--vignette-inner":"85%"},{"--vignette-inner":"42%",ease:"none",duration:.9},.05).to(a,{y:"0%",ease:"power1.out",duration:.22},.04).to(o,{y:"0%",ease:"power1.out",duration:.22},.04),I.to(c,{scaleY:1,stagger:{each:.001,from:"edges"},ease:"power2.in",duration:.08},0).to(h,{scaleY:1,stagger:{each:.001,from:"center"},ease:"power2.in",duration:.08},.01).to(p,{opacity:1,duration:.04},.07).to(l,{opacity:0,duration:.06},.09).to(f,{rotation:-11,xPercent:-4,ease:"power2.in",duration:.14},.1).to(u,{rotation:13,xPercent:4,ease:"power2.in",duration:.14},.1).to(g,{strokeDashoffset:0,stagger:.015,ease:"none",duration:.12},.09).to(p,{autoAlpha:0,duration:.04},.21),I.to(y,{opacity:1,duration:.07},.24).fromTo(y,{scale:.97},{scale:1.03,ease:"none",duration:.3},.24).to(b,{opacity:1,duration:.05},.27).to(L,{opacity:1,duration:.05},.32).to(D,{opacity:1,duration:.05},.37),Fe(b,{timeline:I,speed:1.2,position:.27,duration:.27}),Fe(L,{timeline:I,speed:1.26,position:.31,duration:.23}),Fe(D,{timeline:I,speed:1.32,position:.35,duration:.19}),I.to([y,b,L,D],{opacity:0,duration:.06},.53),I.to(_,{opacity:1,duration:.07},.54).to([k,w,v,T],{opacity:1,duration:.06},.55).fromTo(w,{scale:1.18,yPercent:6},{scale:.96,yPercent:-6,ease:"power1.out",duration:.24},.55).fromTo(k,{yPercent:8,rotation:3},{yPercent:-12,rotation:-5,ease:"none",duration:.26},.55).fromTo(v,{yPercent:22,xPercent:-3},{yPercent:-24,xPercent:3,ease:"none",duration:.26},.55).fromTo(T,{yPercent:42,scale:.94},{yPercent:-48,scale:1.12,ease:"none",duration:.26},.55).to([_,k,w,v,T],{opacity:0,duration:.07},.79),I.to(M,{opacity:1,duration:.08},.79).fromTo(x,{scale:1.1,transformOrigin:"50% 45%"},{scale:1,ease:"none",duration:.21},.79).to(P,{opacity:1,duration:.06},.83),Fe(P,{timeline:I,speed:1.22,position:.83,duration:.17})}function Qh(){const s=document.getElementById("svg-shared-defs");s&&(s.innerHTML=Il)}async function Jh(){Qh(),Ph(),[["chapter-1",Nh],["chapter-2",Hh],["chapter-3",Yh],["chapter-4",Vh],["chapter-5",Zh],["chapter-6",Kh]].forEach(([t,i])=>{const e=document.getElementById(t);e&&i(e)}),Ah(),document.fonts?.ready&&await document.fonts.ready,Oh()}Jh();
