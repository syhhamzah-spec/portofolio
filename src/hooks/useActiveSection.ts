import { useEffect, useState } from 'react';
import type { SectionId } from '@/types/portfolio';

const SECTION_IDS: readonly SectionId[] = [
  'tentang',
  'rekam-jejak',
  'proyek',
  'sertifikasi',
  'kontak',
];

/**
 * Tracks which portfolio section is currently most prominent in the viewport
 * so the floating dark header capsule can highlight the active destination.
 */
export function useActiveSection(): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const ratios = new Map<SectionId, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          ratios.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let best: SectionId | null = null;
        let bestRatio = 0;
        for (const id of SECTION_IDS) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            best = id;
          }
        }
        setActive(bestRatio > 0.08 ? best : null);
      },
      {
        rootMargin: '-18% 0px -42% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return active;
}
