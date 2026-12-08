// BEGIN VSK LETTER-MASK LOADER JS & MARKUP
import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsapFallback from 'gsap';

export const VSK_LOADER_SESSION_KEY = 'vsk_loader_seen';

export function shouldPlayVskLoader(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(VSK_LOADER_SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

interface SpineMetrics {
  relX: number;
  relY: number;
  spineHalfRatio: number;
}

/**
 * Samples the rendered "S" glyph on an offscreen canvas so transform-origin
 * lands directly inside the thick central diagonal spine rather than an empty gap.
 */
function findSStrokeSpineMetrics(): SpineMetrics {
  const fallback: SpineMetrics = { relX: 0.5, relY: 0.49, spineHalfRatio: 0.06 };
  if (typeof document === 'undefined') return fallback;

  const size = 220;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return fallback;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 130px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('S', size / 2, size / 2);

  const { data } = ctx.getImageData(0, 0, size, size);
  let minX = size;
  let minY = size;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (data[(y * size + x) * 4 + 3] > 100) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) return fallback;

  const glyphWidth = maxX - minX;
  const glyphHeight = maxY - minY;
  const midY = Math.round(minY + glyphHeight * 0.5);

  let bestStart = -1;
  let bestEnd = -1;
  let curStart = -1;

  for (let x = minX; x <= maxX; x++) {
    const alpha = data[(midY * size + x) * 4 + 3];
    if (alpha > 100) {
      if (curStart === -1) curStart = x;
    } else if (curStart !== -1) {
      if (x - 1 - curStart > bestEnd - bestStart) {
        bestStart = curStart;
        bestEnd = x - 1;
      }
      curStart = -1;
    }
  }
  if (curStart !== -1 && maxX - curStart > bestEnd - bestStart) {
    bestStart = curStart;
    bestEnd = maxX;
  }

  if (bestStart === -1 || bestEnd <= bestStart) return fallback;

  const spineCenterX = (bestStart + bestEnd) / 2;
  const runHalfWidth = (bestEnd - bestStart) / 2;

  return {
    relX: (spineCenterX - minX) / glyphWidth,
    relY: (midY - minY) / glyphHeight,
    spineHalfRatio: Math.max(0.035, runHalfWidth / glyphHeight),
  };
}

/**
 * Splits a responsive headline element into its rendered visual lines so each
 * line can animate in sequentially, then restores the original DOM markup.
 */
function splitHeadlineIntoLines(heading: HTMLElement): {
  lines: HTMLElement[];
  restore: () => void;
} {
  const originalHTML = heading.innerHTML;
  const wordNodes: HTMLSpanElement[] = [];
  const fragment = document.createDocumentFragment();

  const appendWords = (text: string, italic: boolean) => {
    const parts = text.split(/(\s+)/);
    parts.forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(' '));
        return;
      }
      const span = document.createElement('span');
      span.textContent = part;
      span.style.display = 'inline-block';
      if (italic) {
        span.className = 'italic font-normal';
      }
      wordNodes.push(span);
      fragment.appendChild(span);
    });
  };

  Array.from(heading.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      appendWords(node.textContent ?? '', false);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as HTMLElement;
      appendWords(el.textContent ?? '', el.tagName.toLowerCase() === 'em');
    }
  });

  heading.innerHTML = '';
  heading.appendChild(fragment);

  const lineGroups: HTMLSpanElement[][] = [];
  let currentTop: number | null = null;

  wordNodes.forEach((word) => {
    const top = word.getBoundingClientRect().top;
    if (currentTop === null || Math.abs(top - currentTop) > 6) {
      lineGroups.push([word]);
      currentTop = top;
    } else {
      lineGroups[lineGroups.length - 1].push(word);
    }
  });

  heading.innerHTML = '';
  const lineElements: HTMLElement[] = lineGroups.map((group) => {
    const lineSpan = document.createElement('span');
    lineSpan.style.display = 'block';
    group.forEach((word, idx) => {
      if (idx > 0) lineSpan.appendChild(document.createTextNode(' '));
      lineSpan.appendChild(word);
    });
    heading.appendChild(lineSpan);
    return lineSpan;
  });

  return {
    lines: lineElements,
    restore: () => {
      heading.innerHTML = originalHTML;
    },
  };
}

/**
 * Animates the header and hero content after the VSK letter-mask loader exits.
 * Returns a cleanup function that restores split headline DOM nodes.
 */
export function runVskHeroAndHeaderReveal(): () => void {
  const gsap =
    (window as unknown as { gsap?: typeof gsapFallback }).gsap ?? gsapFallback;

  const headerEl = document.querySelector<HTMLElement>('[data-vsk-header]');
  const heroLabel = document.querySelector<HTMLElement>('[data-vsk-hero-label]');
  const heroHeadline = document.querySelector<HTMLElement>('[data-vsk-hero-headline]');
  const heroSub = document.querySelector<HTMLElement>('[data-vsk-hero-sub]');
  const heroCta = document.querySelector<HTMLElement>('[data-vsk-hero-cta]');

  const targets: HTMLElement[] = [];
  let restoreHeadline: (() => void) | null = null;

  if (heroLabel) targets.push(heroLabel);
  if (heroHeadline) {
    gsap.set(heroHeadline, { opacity: 1 });
    const split = splitHeadlineIntoLines(heroHeadline);
    restoreHeadline = split.restore;
    targets.push(...split.lines);
  }
  if (heroSub) targets.push(heroSub);
  if (heroCta) targets.push(heroCta);

  const revealTl = gsap.timeline({
    onComplete: () => {
      restoreHeadline?.();
      restoreHeadline = null;
    },
  });

  if (headerEl) {
    revealTl.fromTo(
      headerEl,
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      0
    );
  }

  if (targets.length > 0) {
    revealTl.fromTo(
      targets,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
      0
    );
  }

  return () => {
    revealTl.kill();
    restoreHeadline?.();
  };
}

interface VskPageLoaderProps {
  onComplete: (withReveal: boolean) => void;
}

export const VskPageLoader: React.FC<VskPageLoaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const refTextRef = useRef<SVGTextElement>(null);
  const letterVRef = useRef<SVGTextElement>(null);
  const letterKRef = useRef<SVGTextElement>(null);
  const maskSRiseRef = useRef<SVGGElement>(null);
  const maskSRef = useRef<SVGTextElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const gsap =
      (window as unknown as { gsap?: typeof gsapFallback }).gsap ?? gsapFallback;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';

    const unlockScroll = () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const headerEl = document.querySelector<HTMLElement>('[data-vsk-header]');
    const heroImg = document.querySelector<HTMLElement>('[data-vsk-hero-img]');
    const heroLabel = document.querySelector<HTMLElement>('[data-vsk-hero-label]');
    const heroHeadline = document.querySelector<HTMLElement>('[data-vsk-hero-headline]');
    const heroSub = document.querySelector<HTMLElement>('[data-vsk-hero-sub]');
    const heroCta = document.querySelector<HTMLElement>('[data-vsk-hero-cta]');

    if (!prefersReducedMotion) {
      if (headerEl) gsap.set(headerEl, { opacity: 0, y: -20 });
      if (heroImg) gsap.set(heroImg, { scale: 1.15 });
      [heroLabel, heroHeadline, heroSub, heroCta].forEach((el) => {
        if (el) gsap.set(el, { opacity: 0 });
      });
    }

    return () => {
      unlockScroll();
    };
  }, []);

  useEffect(() => {
    const gsap =
      (window as unknown as { gsap?: typeof gsapFallback }).gsap ?? gsapFallback;

    const overlay = overlayRef.current;
    const refText = refTextRef.current;
    const letterV = letterVRef.current;
    const letterK = letterKRef.current;
    const maskSRise = maskSRiseRef.current;
    const maskS = maskSRef.current;
    const label = labelRef.current;

    if (!overlay || !refText || !letterV || !letterK || !maskSRise || !maskS || !label) {
      onComplete(false);
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cancelled = false;
    let mainTimeline: ReturnType<typeof gsapFallback.timeline> | null = null;
    let imageListenerCleanup: (() => void) | null = null;
    let targetScale = 75;
    let spineOrigin = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const updatePositionsAndOrigin = () => {
      if (cancelled) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const refBox = refText.getBBox();
      const targetCenterY = vh * 0.47;
      const dy = targetCenterY - (refBox.y + refBox.height / 2);

      const posV = refText.getStartPositionOfChar(0);
      const posS = refText.getStartPositionOfChar(1);
      const posK = refText.getStartPositionOfChar(2);

      letterV.setAttribute('x', String(posV.x));
      letterV.setAttribute('y', String(posV.y + dy));

      maskS.setAttribute('x', String(posS.x));
      maskS.setAttribute('y', String(posS.y + dy));

      letterK.setAttribute('x', String(posK.x));
      letterK.setAttribute('y', String(posK.y + dy));

      label.style.top = `${Math.round(targetCenterY + refBox.height / 2 + Math.max(18, vh * 0.03))}px`;

      const bbox = maskS.getBBox();
      const metrics = findSStrokeSpineMetrics();
      const originX = bbox.x + bbox.width * metrics.relX;
      const originY = bbox.y + bbox.height * metrics.relY;
      spineOrigin = { x: originX, y: originY };

      maskS.style.transformBox = 'view-box';
      maskS.style.transformOrigin = `${originX}px ${originY}px`;

      const maxCornerDist = Math.hypot(
        Math.max(originX, vw - originX),
        Math.max(originY, vh - originY)
      );
      const perpSpineRadius = Math.max(4, bbox.height * metrics.spineHalfRatio * 0.6);
      targetScale = Math.max(65, Math.ceil((maxCornerDist / perpSpineRadius) * 1.25));
    };

    const waitForFonts = async () => {
      if (document.fonts && document.fonts.ready) {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 800)),
        ]);
      }
    };

    const finishLoader = (withReveal: boolean) => {
      if (cancelled) return;
      try {
        window.sessionStorage.setItem(VSK_LOADER_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors in restricted contexts
      }
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      onComplete(withReveal);
    };

    const start = async () => {
      await waitForFonts();
      if (cancelled) return;

      updatePositionsAndOrigin();
      window.addEventListener('resize', updatePositionsAndOrigin);

      if (prefersReducedMotion) {
        gsap.set([letterV, maskSRise, letterK, label], { opacity: 1, y: 0 });
        mainTimeline = gsap.timeline();
        mainTimeline
          .to({}, { duration: 0.6 })
          .to(overlay, {
            opacity: 0,
            duration: 0.25,
            ease: 'power1.out',
            onComplete: () => finishLoader(false),
          });
        return;
      }

      const heroImg = document.querySelector<HTMLElement>('[data-vsk-hero-img]');

      gsap.set([letterV, maskSRise, letterK], { opacity: 0, y: 20 });
      gsap.set(label, { opacity: 0 });
      gsap.set(maskS, { scale: 1, svgOrigin: `${spineOrigin.x} ${spineOrigin.y}` });

      mainTimeline = gsap.timeline();

      // 1. 0.0s – 0.8s: V, S, K fade in and rise 20px staggered 0.12s apart; label fades in after
      mainTimeline
        .to(letterV, { opacity: 1, y: 0, duration: 0.56, ease: 'power3.out' }, 0)
        .to(maskSRise, { opacity: 1, y: 0, duration: 0.56, ease: 'power3.out' }, 0.12)
        .to(letterK, { opacity: 1, y: 0, duration: 0.56, ease: 'power3.out' }, 0.24)
        .to(label, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.5)

        // 2. 0.8s – 1.4s: hold
        // 3. 1.4s – 1.8s: V slides left, K slides right, label fades out
        .to(letterV, { x: -64, opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.4)
        .to(letterK, { x: 64, opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.4)
        .to(label, { opacity: 0, duration: 0.35, ease: 'power2.in' }, 1.4)

        // Gate step 4 on hero image load so the S window never reveals a blank background
        .call(
          () => {
            updatePositionsAndOrigin();
            const imgEl = document.querySelector<HTMLElement>('[data-vsk-hero-img]');
            if (imgEl instanceof HTMLImageElement && !imgEl.complete) {
              mainTimeline?.pause();
              let settled = false;
              const resume = () => {
                if (settled || cancelled) return;
                settled = true;
                imageListenerCleanup?.();
                mainTimeline?.resume();
              };
              const timeoutId = window.setTimeout(resume, 4000);
              imgEl.addEventListener('load', resume, { once: true });
              imgEl.addEventListener('error', resume, { once: true });
              imageListenerCleanup = () => {
                window.clearTimeout(timeoutId);
                imgEl.removeEventListener('load', resume);
                imgEl.removeEventListener('error', resume);
              };
            }
          },
          [],
          1.7
        )

        // 4. 1.7s – 3.0s: S scales from 1 to cover entire viewport; hero image scales 1.15 -> 1
        .to(
          maskS,
          {
            scale: () => targetScale,
            svgOrigin: () => `${spineOrigin.x} ${spineOrigin.y}`,
            duration: 1.3,
            ease: 'expo.inOut',
          },
          1.7
        );

      if (heroImg) {
        mainTimeline.fromTo(
          heroImg,
          { scale: 1.15 },
          { scale: 1, duration: 1.3, ease: 'expo.inOut' },
          1.7
        );
      }

      // 5. 3.0s: remove loader from DOM & trigger hero + header entrance (3.0s – 3.8s)
      mainTimeline.call(
        () => {
          finishLoader(true);
        },
        [],
        3.0
      );
    };

    void start();

    return () => {
      cancelled = true;
      window.removeEventListener('resize', updatePositionsAndOrigin);
      imageListenerCleanup?.();
      mainTimeline?.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      id="vsk-loader"
      className="vsk-loader-overlay"
      aria-hidden="true"
    >
      <svg ref={svgRef} className="vsk-loader-svg" width="100%" height="100%">
        <defs>
          <mask
            id="vsk-letter-mask"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            <rect width="100%" height="100%" fill="#ffffff" />
            <g ref={maskSRiseRef} style={{ opacity: 0 }}>
              <text ref={maskSRef} className="vsk-loader-letter" fill="#000000">
                S
              </text>
            </g>
          </mask>
        </defs>

        {/* Full-screen ivory overlay with cut-out S window */}
        <rect
          width="100%"
          height="100%"
          fill="#F7F3EE"
          mask="url(#vsk-letter-mask)"
        />

        {/* Hidden reference word for exact kerning and single-baseline measurement */}
        <text
          ref={refTextRef}
          x="50%"
          y="50%"
          textAnchor="middle"
          className="vsk-loader-letter"
          style={{ visibility: 'hidden', pointerEvents: 'none' }}
        >
          VSK
        </text>

        {/* Visible charcoal V and K aligned on the exact same baseline as S */}
        <text
          ref={letterVRef}
          className="vsk-loader-letter"
          fill="#1E1E1E"
          style={{ opacity: 0 }}
        >
          V
        </text>
        <text
          ref={letterKRef}
          className="vsk-loader-letter"
          fill="#1E1E1E"
          style={{ opacity: 0 }}
        >
          K
        </text>
      </svg>

      <div ref={labelRef} className="vsk-loader-label" style={{ opacity: 0 }}>
        VIVEKANANDA SHIKYA KENDRA
      </div>
    </div>
  );
};
// END VSK LETTER-MASK LOADER JS & MARKUP
