import { DependencyList, RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies GSAP entrance and ScrollTrigger animations to hero, gallery, and
 * editorial pictures inside `containerRef`, respecting reduced-motion preferences.
 */
export function usePictureAnimations(
  containerRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
  options: { skipHeroEntrance?: boolean; loaderActive?: boolean } = {}
): void {
  const { skipHeroEntrance = false, loaderActive = false } = options;

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero background images: calm zoom-settle on mount + subtle scroll parallax
      const heroImages = gsap.utils.toArray<HTMLElement>('[data-picture-animate="hero"]');
      heroImages.forEach((img) => {
        if (loaderActive && img.hasAttribute('data-vsk-hero-img')) {
          return;
        }
        const section = img.closest('section') ?? img.parentElement;

        if (!skipHeroEntrance) {
          gsap.fromTo(
            img,
            { scale: 1.16, opacity: 0.85 },
            {
              scale: 1.1,
              opacity: 1,
              duration: 1.35,
              ease: 'power2.out',
              clearProps: 'opacity',
            }
          );

          if (section) {
            gsap.fromTo(
              img,
              { yPercent: -4 },
              {
                yPercent: 4,
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        } else if (section) {
          // Seamless parallax starting from scale 1 / yPercent 0 after loader zoom
          gsap.fromTo(
            img,
            { scale: 1, yPercent: 0 },
            {
              scale: 1.1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });

      // 2. Gallery grids: staggered card rise + inner image settle on scroll
      const galleries = gsap.utils.toArray<HTMLElement>('[data-picture-gallery]');
      galleries.forEach((grid) => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-picture-card]', grid);
        const imgs = gsap.utils.toArray<HTMLElement>('[data-picture-animate="gallery"]', grid);

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: grid,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        if (imgs.length > 0) {
          gsap.fromTo(
            imgs,
            { scale: 1.09 },
            {
              scale: 1,
              duration: 1.0,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: grid,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // 3. Editorial / portrait images: smooth clip-path curtain reveal + scale settle
      const editorialImages = gsap.utils.toArray<HTMLElement>('[data-picture-animate="editorial"]');
      editorialImages.forEach((img) => {
        const frame = img.parentElement ?? img;

        gsap.fromTo(
          frame,
          { opacity: 0, y: 24, clipPath: 'inset(8% 0% 0% 0%)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'transform,clipPath,opacity',
            scrollTrigger: {
              trigger: frame,
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1,
            duration: 1.15,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: frame,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, root);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
