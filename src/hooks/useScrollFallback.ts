import { useEffect } from 'react';

/**
 * Lightweight fallbacks for browsers that do not yet support CSS scroll-driven
 * animations (`scroll()` and `view()` with `animation-range: entry`).
 * Native CSS implementation always takes priority when supported.
 */
export function useScrollFallback() {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof CSS === 'undefined') return;
    const prefersNoMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersNoMotion) return;

    const cleanups: Array<() => void> = [];

    if (!CSS.supports('animation-timeline', 'scroll()')) {
      const progressBar = document.querySelector<HTMLElement>('.scroll-progress');
      if (progressBar) {
        const onScroll = () => {
          const scrollable = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
          progressBar.style.transform = `scaleX(${ratio})`;
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener('scroll', onScroll));
      }
    }

    if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
      const targets = Array.from(document.querySelectorAll<HTMLElement>('.reveal-on-scroll'));
      if (targets.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add('io-visible');
                observer.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.12 }
        );
        for (const el of targets) {
          el.classList.add('io-pending');
          observer.observe(el);
        }
        cleanups.push(() => observer.disconnect());
      }
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, []);
}
