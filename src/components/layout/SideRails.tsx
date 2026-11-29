import { useEffect, useState } from 'react';
import type { Lang, SectionId } from '@/types/portfolio';

interface SideRailsProps {
  lang: Lang;
  activeSection: SectionId | null;
}

const WAYPOINTS: Array<{ id: SectionId; num: string; label: { id: string; en: string } }> = [
  { id: 'tentang', num: '01', label: { id: 'Profil', en: 'About' } },
  { id: 'rekam-jejak', num: '02', label: { id: 'Rekam Jejak', en: 'Track Record' } },
  { id: 'proyek', num: '03', label: { id: 'Project', en: 'Projects' } },
  { id: 'sertifikasi', num: '04', label: { id: 'Sertifikasi', en: 'Certifications' } },
  { id: 'kontak', num: '05', label: { id: 'Kontak', en: 'Contact' } },
];

export function SideRails({ lang, activeSection }: SideRailsProps) {
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollY(y);
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeNum =
    WAYPOINTS.find((w) => w.id === activeSection)?.num ?? '00';
  const tickOffset = -((scrollY * 0.35) % 24);
  const emblemAngle = (scrollY * 0.16) % 360;

  return (
    <>
      {/* Left Side Rail: Interactive Section Track + Moving Indicator */}
      <aside
        className="side-rail side-rail--left"
        aria-label={lang === 'id' ? 'Navigasi cepat sisi kiri' : 'Left quick section navigation'}
      >
        <span className="side-rail-vertical mono">SYAHBUDIN · ID</span>

        <nav className="side-track">
          <div className="side-track-line" aria-hidden="true">
            <span
              className="side-track-thumb"
              style={{ transform: `translateY(${(progress * 144).toFixed(1)}px)` }}
            />
          </div>

          <ul className="side-waypoint-list">
            {WAYPOINTS.map((wp) => {
              const isCurrent = activeSection === wp.id;
              return (
                <li key={wp.id}>
                  <a
                    href={`#${wp.id}`}
                    className={`side-waypoint${isCurrent ? ' side-waypoint--active' : ''}`}
                    aria-current={isCurrent ? 'location' : undefined}
                    aria-label={`${wp.num} ${wp.label[lang]}`}
                  >
                    <span className="side-waypoint-dot" aria-hidden="true" />
                    <span className="side-waypoint-tip mono">
                      {wp.num} {wp.label[lang]}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="side-signal-bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </aside>

      {/* Right Side Rail: Scroll-Reactive Rotating Pixel Emblem + Moving Ruler */}
      <aside className="side-rail side-rail--right" aria-hidden="true">
        <span className="side-rail-index mono">{activeNum}</span>

        <svg
          className="side-emblem"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="currentColor"
          style={{ transform: `rotate(${emblemAngle.toFixed(1)}deg)` }}
        >
          <rect x="9" y="1" width="4" height="6" />
          <rect x="9" y="15" width="4" height="6" />
          <rect x="1" y="9" width="6" height="4" />
          <rect x="15" y="9" width="6" height="4" />
          <rect x="9" y="9" width="4" height="4" fill="var(--accent)" />
        </svg>

        <div className="side-ruler-window">
          <div
            className="side-ruler-ticks"
            style={{ transform: `translateY(${tickOffset.toFixed(1)}px)` }}
          >
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className={`side-ruler-tick${i % 4 === 0 ? ' side-ruler-tick--major' : ''}`}
              />
            ))}
          </div>
        </div>

        <span className="side-rail-vertical mono">
          {Math.round(progress * 100).toString().padStart(2, '0')}%
        </span>
      </aside>
    </>
  );
}
