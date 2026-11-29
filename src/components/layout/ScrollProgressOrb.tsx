import { useEffect, useState } from 'react';
import type { Lang } from '@/types/portfolio';

interface ScrollProgressOrbProps {
  lang: Lang;
}

/**
 * Floating bottom-right circular scroll progress ring that fills smoothly as
 * the visitor scrolls and returns cleanly to the top on click.
 */
export function ScrollProgressOrb({ lang }: ScrollProgressOrbProps) {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      setPercent(Math.round(ratio * 100));
      setVisible(window.scrollY > 220);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      className={`scroll-orb${visible ? ' scroll-orb--visible' : ''}`}
      onClick={handleClick}
      aria-label={lang === 'id' ? `Kembali ke atas (${percent}% digulir)` : `Back to top (${percent}% scrolled)`}
      title={lang === 'id' ? 'Kembali ke atas' : 'Back to top'}
    >
      <svg className="scroll-orb-svg" viewBox="0 0 50 50" aria-hidden="true">
        <circle className="scroll-orb-track" cx="25" cy="25" r={radius} />
        <circle
          className="scroll-orb-fill"
          cx="25"
          cy="25"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="scroll-orb-label mono">{percent}%</span>
    </button>
  );
}
